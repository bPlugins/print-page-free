#!/usr/bin/env node
/**
 * Refreshes src/bplugins-admin/utils/product.json: the Pro plans, prices and free vs Pro
 * feature lists shown on the Help & Demos Pricing and Feature Comparison tabs.
 *
 * The WordPress.org build ships this data instead of letting the admin's browser
 * fetch it from api.bplugins.com (no request to our servers). Only the fields the
 * pages use are kept (id, slug, title, plans). Same approach as Parallax Section
 * and Section Collection (bin/product-data.js).
 *
 * Run by hand before a release, then rebuild and commit product.json:
 *
 *   npm run product-data && npm run build
 *
 * If the API can't be reached the saved file is kept and a warning is printed.
 */

const fs = require( 'fs' );
const path = require( 'path' );

const PRODUCT_ID = '21137';
const URL = `https://api.bplugins.com/wp-json/bpl/v1/products/${ PRODUCT_ID }`;
const OUT = path.join( __dirname, '..', 'src', 'bplugins-admin', 'utils', 'product.json' );

// What the FREE plugin really does (WordPress.org guideline 9: these pages must not
// misstate the free plugin). The API's free list matched it on 24 Dec 2026; this list
// is used so a change on the sales site can't put a Pro feature into the free column.
// The Pro plan shows these plus only what Pro adds.
const FREE_FEATURES = [
	'Multiple Default Button Styles',
	'One-Click Full Page Print',
	'Print Specific Page Sections',
	'Built-In Print Icon Support',
	'Basic Button Color Options',
	'Hover Color Customization',
	'Lightweight &amp; Fast Printing',
].map( ( title ) => ( { title, description: null } ) );

// Pro lines on the sales site that would misstate the free plugin, and what to show instead.
// All 10 button styles are in free as well (Pro has the same 10), so they are not a Pro feature.
const PRO_FIXES = {
	'10 Exclusive Pro Button Styles': 'Custom Icon Upload',
	// Free styles already have preset shadows and hover effects; Pro adds the controls.
	'Button Shadow & Hover Effects': 'Custom Shadow & Hover Shadow Controls',
	'Button Shadow &amp; Hover Effects': 'Custom Shadow &amp; Hover Shadow Controls',
};

const honestFeatures = ( plans ) => {
	const free = plans.find( ( p ) => 'free' === p.name );
	const oldFree = new Set( ( free?.features || [] ).map( ( f ) => f.title ) );
	return plans.map( ( p ) => ( {
		...p,
		features: 'free' === p.name
			? FREE_FEATURES
			: [ ...FREE_FEATURES, ...( p.features || [] ).filter( ( f ) => ! oldFree.has( f.title ) && ! FREE_FEATURES.some( ( ff ) => ff.title === f.title ) ).map( ( f ) => ( PRO_FIXES[ f.title ] ? { ...f, title: PRO_FIXES[ f.title ] } : f ) ) ],
	} ) );
};

const keep = ( data ) => ( {
	id: String( data.id ),
	slug: data.slug,
	title: data.title,
	plans: ( data.plans || [] ).map( ( plan ) => {
		const out = {
			id: plan.id,
			name: plan.name,
			title: plan.title,
			description: plan.description,
		};
		if ( plan.pricing ) {
			out.pricing = plan.pricing;
		}
		out.features = ( plan.features || [] ).map( ( f ) => ( { title: f.title, description: f.description ?? null } ) );
		return out;
	} ),
} );

( async () => {
	try {
		const res = await fetch( URL, { signal: AbortSignal.timeout( 20000 ) } );
		if ( ! res.ok ) {
			throw new Error( `${ res.status } ${ res.statusText }` );
		}
		const data = keep( await res.json() );
		data.plans = honestFeatures( data.plans );
		if ( data.id !== PRODUCT_ID || ! data.plans.length ) {
			throw new Error( 'unexpected answer (wrong product or no plans)' );
		}
		const json = JSON.stringify( data, null, '\t' ) + '\n';
		const old = fs.existsSync( OUT ) ? fs.readFileSync( OUT, 'utf8' ) : '';
		fs.writeFileSync( OUT, json );
		console.log( old === json ? 'Product data unchanged.' : `Product data updated (${ data.plans.length } plans).` );
	} catch ( e ) {
		if ( ! fs.existsSync( OUT ) ) {
			console.error( `Product data: ${ e.message }, and no saved copy exists.` );
			process.exit( 1 );
		}
		console.warn( `⚠ Product data not refreshed (${ e.message }); the saved copy is used.` );
	}
} )();
