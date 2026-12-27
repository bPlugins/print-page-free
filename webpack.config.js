const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
// Removes the bpl-tools component CSS this plugin never uses from build/index.css and
// build/admin-dashboard.css (list and reasons in the file).
const DropUnusedCss = require('./bin/drop-unused-css');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	// Files imported from ../bpl-tools resolve their packages from this plugin's node_modules first,
	// so `npm ci` here is all a rebuild needs (bpl-tools only has to be checked out next to this
	// folder; see readme.txt "Source Code").
	resolve: {
		...defaultConfig.resolve,
		modules: [ path.resolve( __dirname, 'node_modules' ), 'node_modules' ],
	},
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules,
			// Mark ONLY the bpl-tools Components barrel (index.js) side-effect-free, so webpack drops the
			// components this plugin never uses. Without it the barrel pulls in IconLibrary, whose icon sets
			// are emitted as ~3 MB of bpl-icons-*.js chunks that nothing here loads. The barrel's own
			// `import './style.scss'` is re-added in src/index.js so the shared panel styles stay.
			{ test: /[\\/]bpl-tools[\\/]Components[\\/]index\.js$/, sideEffects: false },
			// bpl-tools is built against Immer 11; this plugin's own code uses Immer 10. Give each the version
			// it was written for (immer-bpl-tools is an npm alias for immer@11.2.26 in package.json).
			{ include: path.resolve( __dirname, '../bpl-tools' ), resolve: { alias: { immer: 'immer-bpl-tools' } } },
		],
	},
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/bplugins-admin/dashboard.js',
		'admin-post': './src/bplugins-admin/post.js'
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new DropUnusedCss()
	],
	optimization: {}
};

