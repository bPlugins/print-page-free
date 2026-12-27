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
 *   screen has loaded its settings (it went to "undefinedplugins.php");
 * - shows the "confirm your email" notice (and loads its script) only on the
 *   plugin's own screens, not on other admin pages;
 * - makes the Plugins screen "Opt In" / "Opt Out" link a plain link: a site
 *   that opted in before switches its permissions with one click (nonce +
 *   manage_options, the SDK's own permission_update()), so the Plugins screen
 *   loads no SDK script, style or dialog;
 * - drops the CSS rules for the licence / subscription screens the free SDK
 *   never shows, and gives the SDK's @keyframes and its link class prefixed
 *   names.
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
	css: 'build/style-opt-in-form.css',
	cssRtl: 'build/style-opt-in-form-rtl.css',
	cssForm: 'build/opt-in-form.css',
	cssFormRtl: 'build/opt-in-form-rtl.css',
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

	// 4c. The "confirm your email" notice: only on the plugin's own screens (the post type in the
	// plugin's menu slug), not on other admin pages.
	sub(
		'admin',
		/(\r?\n)(\t*)\/\* ----- admin notice ----- \*\//,
		( m, nl, indent ) =>
			nl +
			`${ indent }/**\n` +
			`${ indent } * Print Page: the "confirm your email" notice shows only on the plugin's own screens, not on\n` +
			`${ indent } * other admin pages.\n` +
			`${ indent } */\n` +
			`${ indent }private function on_notice_screen(): bool\n` +
			`${ indent }{\n` +
			`${ indent }\t$s = function_exists('get_current_screen') ? get_current_screen() : null;\n` +
			`${ indent }\tif (!$s) {\n` +
			`${ indent }\t\treturn false;\n` +
			`${ indent }\t}\n` +
			`${ indent }\t$menu = (string) (((array) ($this->config->menu ?? []))['slug'] ?? '');\n` +
			`${ indent }\tparse_str((string) wp_parse_url($menu, PHP_URL_QUERY), $query);\n` +
			`${ indent }\treturn !empty($query['post_type']) && $query['post_type'] === $s->post_type;\n` +
			`${ indent }}\n\n` +
			`${ indent }/* ----- admin notice ----- */`,
		'notice screens (method)'
	);
	sub(
		'admin',
		/if \(!\$this->has_pending_notice\(\) \|\| !current_user_can\('manage_options'\)\) \{/,
		"if (!$this->has_pending_notice() || !current_user_can('manage_options') || !$this->on_notice_screen()) {",
		'notice screens (notice)'
	);
	sub(
		'admin',
		/if \(\$this->has_pending_notice\(\) && current_user_can\('manage_options'\)\) \{/,
		"if ($this->has_pending_notice() && current_user_can('manage_options') && $this->on_notice_screen()) {",
		'notice screens (script)'
	);

	// 4d. CSS: drop the selectors for the licence, subscription and freemium-licensing screens (the free
	// SDK has no markup for them: 0 hits for licen/subscription/freemium in opt-in-form.js), and give the
	// SDK's two animations prefixed @keyframes names.
	const unusedSelector = /licen|subscription|price-increase|freemium/;
	for ( const key of [ 'css', 'cssRtl' ] ) {
		let dropped = 0;
		src[ key ] = src[ key ].replace( /([^{}@;]+)\{([^{}]*)\}/g, ( rule, selectors, body ) => {
			const all = selectors.split( ',' );
			const keep = all.filter( ( s ) => ! unusedSelector.test( s ) );
			dropped += all.length - keep.length;
			return keep.length ? `${ keep.join( ',' ) }{${ body }}` : '';
		} );
		if ( dropped < 30 ) {
			throw new Error( `${ files[ key ] }: expected 30+ licence/subscription selectors, found ${ dropped }` );
		}
		total += dropped;
		if ( unusedSelector.test( src[ key ] ) ) {
			throw new Error( `${ files[ key ] }: licence/subscription CSS left` );
		}
		sub( key, /@media\([^)]*\)\{\}/g, '', 'empty @media', 1 );
		sub( key, /\bbounce_ajaxLoader\b/g, `${ prefix }_bounce_ajaxLoader`, 'loader @keyframes', 2 );
	}
	for ( const key of [ 'cssForm', 'cssFormRtl' ] ) {
		sub( key, /\bfs-lite-spin\b/g, `${ prefix }_fs_lite_spin`, 'spinner @keyframes', 2 );
	}

	// 4e. Plugins screen: the "Opt In" / "Opt Out" link becomes a plain link, so the Plugins screen loads
	// no SDK script, style or dialog. A site that opted in before switches its permissions with one
	// click: permissions_link() checks the nonce and manage_options and calls the SDK's own
	// permission_update() for both groups (opting out is saved on the site first; opting in again needs
	// the server's answer, and on failure the admin lands on the opt-in screen). Other sites go to the
	// opt-in screen, as before. The link class gets a prefixed name.
	const action = `${ prefix }_fs_lite_permissions_`;
	sub(
		'admin',
		/(\t*)\/\/ Only enable the modal \(via slug class\)[^\n]*\r?\n[^\n]*\r?\n[^\n]*\r?\n\s*\$has_install = \$this->has_install_data\(\);\r?\n\s*\$cls = 'optInBtn'[^\n]*\r?\n\r?\n\s*\$url = admin_url\('admin\.php\?page=' \. \$this->page_slug\(\)\);/,
		( m, i ) =>
			`${ i }// Print Page: a plain link, no dialog. A site that opted in before switches its permissions with\n` +
			`${ i }// one click (permissions_link()); any other site goes to the opt-in screen.\n` +
			`${ i }$cls = '${ Pc }OptInBtn';\n` +
			`${ i }if ($this->has_install_data() && null !== $tracking) {\n` +
			`${ i }\t$action = '${ action }' . $this->config->id;\n` +
			`${ i }\t$url = add_query_arg(['action' => $action, 'enable' => $this->marketing ? '0' : '1', '_wpnonce' => wp_create_nonce($action)], admin_url('admin-post.php'));\n` +
			`${ i }} else {\n` +
			`${ i }\t$url = admin_url('admin.php?page=' . $this->page_slug());\n` +
			`${ i }}`,
		'Plugins screen link'
	);
	sub(
		'admin',
		/add_action\('admin_footer', \[\$this, 'modal'\]\);/,
		`add_action('admin_post_${ action }' . $this->config->id, [$this, 'permissions_link']);`,
		'permissions link hook'
	);
	sub(
		'admin',
		/(\t*)public function modal\(\): void\r?\n\t*\{\r?\n[\s\S]*?\r?\n\t*\}\r?\n(?=\r?\n\t*\/\* ----- redirect ----- \*\/)/,
		( m, i ) =>
			`${ i }/**\n` +
			`${ i } * Print Page: the Plugins screen "Opt In" / "Opt Out" link of a site that opted in before.\n` +
			`${ i } * Switches the user and site permissions together. Opting out is saved on the site first, then the\n` +
			`${ i } * bPlugins server is told; opting in again needs the server's answer (on failure: the opt-in screen).\n` +
			`${ i } */\n` +
			`${ i }public function permissions_link(): void\n` +
			`${ i }{\n` +
			`${ i }\tif (!current_user_can('manage_options')) {\n` +
			`${ i }\t\twp_die(esc_html__('Sorry, you are not allowed to change this setting.', '${ domain }'), '', ['response' => 403]);\n` +
			`${ i }\t}\n` +
			`${ i }\tcheck_admin_referer('${ action }' . $this->config->id);\n` +
			`${ i }\t$enable = isset($_GET['enable']) && '1' === sanitize_text_field(wp_unslash($_GET['enable']));\n` +
			`${ i }\t$api = new ${ P }_Freemius_Lite();\n` +
			`${ i }\t$ok = true;\n` +
			`${ i }\tforeach (['user', 'site'] as $permission) {\n` +
			`${ i }\t\t$this->cached_accounts = null;\n` +
			`${ i }\t\t$result = $api->permission_update($this->accounts(), $this->config, ['permissions' => $permission, 'is_enabled' => $enable]);\n` +
			`${ i }\t\tif (!is_array($result) || empty($result['success'])) {\n` +
			`${ i }\t\t\t$ok = false;\n` +
			`${ i }\t\t\tbreak;\n` +
			`${ i }\t\t}\n` +
			`${ i }\t}\n` +
			`${ i }\t$this->cached_accounts = null;\n` +
			`${ i }\twp_safe_redirect($ok ? admin_url('plugins.php') : admin_url('admin.php?page=' . $this->page_slug()));\n` +
			`${ i }\texit;\n` +
			`${ i }}\n`,
		'modal() -> permissions_link()'
	);
	sub(
		'admin',
		/if \(\$page !== \$hook && !\('plugins\.php' === \$hook && \$this->has_install_data\(\)\)\) \{/,
		'if ($page !== $hook) {',
		'no SDK assets on the Plugins screen'
	);
	sub(
		'admin',
		/email confirmation, the opt-in script on this plugin's opt-in screen, and on the Plugins\r?\n(\t*) \* screen only after an opt-in \(for the permissions modal\)\./,
		( m, i ) => `email confirmation (on Print Page's own screens), and the opt-in script on this plugin's\n${ i } * opt-in screen. Never on the Plugins screen (its Opt In / Opt Out link is a plain link).`,
		'enqueue doc comment'
	);
	sub( 'optin', /`\.optInBtn\.\$\{/g, `\`.${ Pc }OptInBtn.\${`, 'link class (JS)' );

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
