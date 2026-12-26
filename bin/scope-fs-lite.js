#!/usr/bin/env node
/**
 * Give Print Page its own private copy of the bPlugins Freemius Lite SDK
 * (https://github.com/bPlugins/freemius-lite-sdk, release v2.3.4).
 *
 * Many bPlugins plugins ship this SDK with the same class, function and
 * script names. PHP and WordPress keep only the first one loaded, so on a
 * site with several of them one plugin's (possibly older) copy ran for all of
 * them. This script renames every shared name with a plugin prefix, so this
 * copy only ever serves Print Page:
 *
 *   BPluginsFSLite, FreemiusLiteAdmin, Freemius_Lite  ->  PRINTPAGE_…
 *   fs_lite_dynamic_init(), fs_lite_uninstall()         ->  printpage_…
 *   script handles fs-lite-opt-in-* / fs-lite-admin-notice-*  ->  printpage-fs-lite-…
 *   JS handlers window.fsLiteOptInHandler / fsLiteNoticeHandler -> window.printpageFsLite…
 *
 * Stored data keeps its names (fs_lite_accounts, fs_lite_unique_id,
 * print-page-redirect), so existing sites keep their opt-in answer. The AJAX
 * actions and nonces already carry the plugin id or slug.
 *
 * It also:
 * - still reads the old unprefixed 'unique_id' option (never deletes it), as
 *   the SDK copy before 1.3.5 did, so a site keeps the same anonymous id;
 * - translates the "Opt In" / "Opt Out" links with the plugin's text domain;
 * - sends Skip to a working page even when it is clicked before the opt-in
 *   screen has loaded its settings (it went to "undefinedplugins.php").
 *
 * Usage (on a fresh, unscoped copy of the release, e.g. after an SDK update):
 *   node bin/scope-fs-lite.js vendor/freemius-lite printpage print-page
 *
 * The script stops with an error if a pattern it expects is missing (for
 * example, a new SDK version changed the code) and changes nothing then.
 */
'use strict';

const fs = require( 'fs' );
const path = require( 'path' );

const [ dir, prefix, domain ] = process.argv.slice( 2 );
if ( ! dir || ! /^[a-z][a-z0-9]{3,}$/.test( prefix || '' ) || ! domain ) {
	console.error( 'Usage: node bin/scope-fs-lite.js <sdk dir> <prefix: 4+ lowercase letters/digits> <text domain>' );
	process.exit( 1 );
}
const P = prefix.toUpperCase();
const Pc = prefix; // camelCase start for JS names: printpageFsLite…

const files = {
	start: 'start.php',
	admin: 'inc/FreemiusAdmin.php',
	uninstall: 'inc/Uninstall.php',
	optin: 'build/opt-in-form.js',
	notice: 'build/admin-notice.js',
};
const src = {};
for ( const [ key, rel ] of Object.entries( files ) ) {
	const f = path.join( dir, rel );
	if ( ! fs.existsSync( f ) ) {
		console.error( `Missing ${ f }. Is this the freemius-lite-sdk release folder?` );
		process.exit( 1 );
	}
	src[ key ] = fs.readFileSync( f, 'utf8' );
}
if ( Object.values( src ).some( ( s ) => s.includes( `${ P }_` ) || s.includes( `${ Pc }FsLite` ) ) ) {
	console.error( `Already scoped with "${ prefix }". Run this on a fresh SDK copy.` );
	process.exit( 1 );
}

let total = 0;
function sub( key, re, to, label, min = 1 ) {
	const n = ( src[ key ].match( re ) || [] ).length;
	if ( n < min ) {
		throw new Error( `${ files[ key ] }: expected ${ min }+ match(es) for ${ label }, found ${ n }` );
	}
	src[ key ] = src[ key ].replace( re, to );
	total += n;
}

try {
	const php = [ 'start', 'admin', 'uninstall' ];

	// 1. Classes and functions (PHP files).
	const names = [
		[ /\bBPluginsFSLite\b/g, `${ P }_BPluginsFSLite`, 'BPluginsFSLite', { start: 3, admin: 1 } ],
		[ /\bFreemiusLiteAdmin\b/g, `${ P }_FreemiusLiteAdmin`, 'FreemiusLiteAdmin', { start: 1, admin: 2 } ],
		[ /\bFreemius_Lite\b/g, `${ P }_Freemius_Lite`, 'Freemius_Lite', { admin: 4 } ],
		[ /\bfs_lite_dynamic_init\b/g, `${ prefix }_fs_lite_dynamic_init`, 'fs_lite_dynamic_init', { start: 2 } ],
		[ /\bfs_lite_uninstall\b/g, `${ prefix }_fs_lite_uninstall`, 'fs_lite_uninstall', { start: 2, uninstall: 2 } ],
	];
	for ( const [ re, to, label, mins ] of names ) {
		for ( const key of php ) {
			sub( key, re, to, label, mins[ key ] || 0 );
		}
	}

	// 2. Script handles and the JS handler names the inline scripts call.
	sub( 'admin', /'fs-lite-admin-notice-'/g, `'${ prefix }-fs-lite-admin-notice-'`, 'admin-notice handle' );
	sub( 'admin', /'fs-lite-opt-in-'/g, `'${ prefix }-fs-lite-opt-in-'`, 'opt-in handle' );
	sub( 'admin', /'fsLiteNoticeHandler'/g, `'${ Pc }FsLiteNoticeHandler'`, 'notice handler (PHP)' );
	sub( 'admin', /'fsLiteOptInHandler'/g, `'${ Pc }FsLiteOptInHandler'`, 'opt-in handler (PHP)' );
	sub( 'notice', /\bwindow\.fsLiteNoticeHandler\b/g, `window.${ Pc }FsLiteNoticeHandler`, 'notice handler (JS)' );
	sub( 'optin', /\bwindow\.fsLiteOptInHandler\b/g, `window.${ Pc }FsLiteOptInHandler`, 'opt-in handler (JS)' );

	// 3. Keep reading the old 'unique_id' option (never deleted: other plugins' older copies may use it).
	sub(
		'admin',
		/(\$id = get_option\('fs_lite_unique_id', ''\);\r?\n)(\s*)(if \(empty\(\$id\) \|\| !is_string\(\$id\)\) \{)/,
		( m, first, indent, cond ) =>
			first +
			`${ indent }// Print Page: copies before 1.3.5 also used the old unprefixed 'unique_id' option. It is still\n` +
			`${ indent }// read (never deleted), so the site keeps the same anonymous id.\n` +
			`${ indent }if (empty($id) || !is_string($id)) {\n` +
			`${ indent }\t$old_id = get_option('unique_id', '');\n` +
			`${ indent }\tif (!empty($old_id) && is_string($old_id)) {\n` +
			`${ indent }\t\t$id = $old_id;\n` +
			`${ indent }\t\tupdate_option('fs_lite_unique_id', $id, true);\n` +
			`${ indent }\t}\n` +
			`${ indent }}\n` +
			indent +
			cond,
		'anonymous_id()'
	);

	// 4. Translatable link labels with the plugin's text domain.
	sub(
		'admin',
		/\$label = \$this->marketing \? esc_html\('Opt Out'\) : esc_html\('Opt In'\);/,
		`$label = $this->marketing ? esc_html__('Opt Out', '${ domain }') : esc_html__('Opt In', '${ domain }');`,
		'Opt In / Opt Out labels'
	);

	// 4b. Skip clicked before the screen's info request has answered: the link was "undefinedplugins.php"
	// (a 404). Without the admin URL it is now relative ("plugins.php" from wp-admin/admin.php).
	sub( 'optin', /`\$\{(\w+)\?\.admin_url\}/g, '`${$1?.admin_url||""}', 'Skip link admin URL' );

	// 5. Nothing shared may be left.
	const left = [
		[ /(?<!_)\bBPluginsFSLite\b/, 'BPluginsFSLite' ],
		[ /(?<!_)\bFreemiusLiteAdmin\b/, 'FreemiusLiteAdmin' ],
		[ /(?<!_)\bFreemius_Lite\b/, 'Freemius_Lite' ],
		[ /(?<![a-z]_)\bfs_lite_dynamic_init\b/, 'fs_lite_dynamic_init' ],
		[ /(?<![a-z]_)\bfs_lite_uninstall\b/, 'fs_lite_uninstall' ],
		[ /\bfsLite(OptIn|Notice)Handler\b/, 'fsLite…Handler' ],
		[ /'fs-lite-(opt-in|admin-notice)-'/, 'fs-lite-… handle' ],
	];
	for ( const [ key, s ] of Object.entries( src ) ) {
		for ( const [ re, label ] of left ) {
			if ( re.test( s ) ) {
				throw new Error( `${ files[ key ] }: not scoped: ${ label }` );
			}
		}
	}
} catch ( e ) {
	console.error( `Nothing changed. ${ e.message }` );
	process.exit( 1 );
}

for ( const [ key, rel ] of Object.entries( files ) ) {
	fs.writeFileSync( path.join( dir, rel ), src[ key ] );
}
console.log( `Scoped ${ dir } with prefix "${ prefix }" (${ P }_…), text domain "${ domain }": ${ total } replacements.` );
