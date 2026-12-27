/**
 * drop-unused-css.js — webpack plugin used by webpack.config.js.
 *
 * Print Page compiles a few stylesheets from the shared bpl-tools library (checked out next to this
 * plugin; never edited). Those stylesheets also style component variants this plugin never renders
 * (video modal, multi-plan pricing, loading spinners, danger/outline buttons…). This plugin removes
 * exactly those rules from the built CSS, so the shipped files hold no dead CSS.
 *
 * How it works: after webpack has written and minified the CSS, every selector of the named file is
 * tested against that file's patterns. A selector that matches is removed; a rule left with no selector
 * is removed; @keyframes named in `keyframes` are removed; empty @media blocks are removed.
 * Nothing else changes (the remaining CSS keeps its order and formatting).
 *
 * Each pattern below names a class that the matching JavaScript bundle never outputs. When bpl-tools is
 * updated, check the lists again: `node bin/drop-unused-css.js --check` prints any listed class that the
 * built JS now uses (it must print "ok").
 *
 * postcss comes with @wordpress/scripts (no extra dependency).
 */
const postcss = require( 'postcss' );

const UNUSED = {
	// Block editor (build/index.js).
	'index.css': {
		selectors: [
			/\.bPlColorPopover\b/, // ColorControl popover: Print Page uses ColorsControl only.
			/\.bPlButton[^\s,]*\.variant-danger\b/, // Buttons are primary or secondary only.
			/\.bPlButton[^\s,]*\.(white|outline)\b/,
			/\.bPlButton[^\s,]*\.size-small\b/, // Only size "medium" is used.
			/\.bPlNotice\.(info|success|warning|danger)\b/, // Every notice is status "premium".
		],
		keyframes: [],
		tokens: [ 'bPlColorPopover', 'ColorPopover', '"danger"', '"white"', '"outline"', 'size:"small",href', 'status:"info"', 'status:"success"', 'status:"warning"', 'status:"danger"' ],
	},
	// Help page (build/admin-dashboard.js).
	'admin-dashboard.css': {
		selectors: [
			/\.bPlVideoModal\w*/, // No video modal on the Help page.
			/\.closeModal\b/,
			/\.pricingLicenseSwitcher\b/, // Multi-plan pricing parts (single pricing table only).
			/\.pricingLicenseBtn\b/,
			/\.pricingMultiPlanFeatures\b/,
			/\.pricingFeatureCheck\b/,
			/\.bPlDashboardPricingLoading\b/, // Loading states: pricing and comparison data are bundled.
			/\.pricingLoadingSpinner\b/,
			/\.bPlDashboardFeatureCompareLoading\b/,
			/\.fcSpinner\b/,
			/\.bPlDashboardDemosGallery\b/, // Demos are shown as a list, not a gallery.
			/\.bPlDashboardDemos[^,{]*\.actions\b/,
			/\.bPlDashboardButtons\b/,
			/\.bPlDashboardContainer\b/,
			/\.bPlButton[^\s,]*\.variant-(secondary|danger)\b/, // Help page buttons are all primary.
			/\.bPlButton[^\s,]*\.(white|outline)\b/,
			/\.bPlButton[^\s,]*\.size-\w+/,
			/\.(improve|fixing)\b/, // Changelog types are mapped to "improvement" and "fix".
		],
		keyframes: [ 'bPlVideoFadeIn', 'bPlVideoPop', 'bplPricingSpin', 'bplFeatureCompareSpin' ],
		tokens: [ 'bPlVideoModal', 'closeModal', 'pricingLicenseSwitcher', 'pricingLicenseBtn', 'pricingMultiPlanFeatures', 'pricingFeatureCheck', 'bPlDashboardPricingLoading', 'pricingLoadingSpinner', 'bPlDashboardFeatureCompareLoading', 'fcSpinner', 'bPlDashboardDemosGallery', '"actions"', 'bPlDashboardButtons', 'bPlDashboardContainer', 'variant:"', 'size:"', '"white"', '"outline"' ],
	},
};

function clean( css, { selectors, keyframes } ) {
	const root = postcss.parse( css );
	let removed = 0;
	root.walkAtRules( /keyframes$/i, ( at ) => {
		if ( keyframes.includes( at.params.trim() ) ) {
			at.remove();
			removed++;
		}
	} );
	root.walkRules( ( rule ) => {
		if ( rule.parent && 'atrule' === rule.parent.type && /keyframes$/i.test( rule.parent.name ) ) {
			return;
		}
		const keep = rule.selectors.filter( ( s ) => ! selectors.some( ( re ) => re.test( s ) ) );
		if ( keep.length === rule.selectors.length ) {
			return;
		}
		removed += rule.selectors.length - keep.length;
		if ( keep.length ) {
			rule.selector = keep.join( ',' );
		} else {
			rule.remove();
		}
	} );
	let again = true;
	while ( again ) {
		again = false;
		root.walkAtRules( ( at ) => {
			if ( at.nodes && 0 === at.nodes.length ) {
				at.remove();
				again = true;
			}
		} );
	}
	return { css: root.toString(), removed };
}

class DropUnusedCss {
	apply( compiler ) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap( 'DropUnusedCss', ( compilation ) => {
			compilation.hooks.processAssets.tap(
				// After CSS minification (OPTIMIZE_SIZE).
				{ name: 'DropUnusedCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 50 },
				( assets ) => {
					Object.keys( UNUSED ).forEach( ( file ) => {
						if ( ! assets[ file ] ) {
							return;
						}
						const { css } = clean( assets[ file ].source().toString(), UNUSED[ file ] );
						compilation.updateAsset( file, new sources.RawSource( css ) );
					} );
				}
			);
		} );
	}
}

module.exports = DropUnusedCss;
module.exports.clean = clean;
module.exports.UNUSED = UNUSED;

// node bin/drop-unused-css.js --check : every listed class must still be absent from the built JS.
if ( require.main === module && process.argv.includes( '--check' ) ) {
	const fs = require( 'fs' );
	const path = require( 'path' );
	let bad = 0;
	Object.entries( UNUSED ).forEach( ( [ file, { tokens } ] ) => {
		const js = fs.readFileSync( path.join( __dirname, '..', 'build', file.replace( /\.css$/, '.js' ) ), 'utf8' );
		tokens.forEach( ( t ) => {
			if ( js.includes( t ) ) {
				console.log( `${ file }: "${ t }" is used in the JS again; review the list` );
				bad++;
			}
		} );
	} );
	console.log( bad ? `${ bad } problem(s)` : 'ok' );
	process.exit( bad ? 1 : 0 );
}
