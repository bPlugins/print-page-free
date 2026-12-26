// Same as @wordpress/scripts' default, plus bpl-tools' text-domain plugin: bpl-tools __() calls have no
// text domain of their own, so they get 'print-page' at build time and this plugin's translations apply
// (see ../bpl-tools/i18n/readme.md). The plugin's own src/ is left alone.
module.exports = {
	presets: [ '@wordpress/babel-preset-default' ],
	plugins: [ [ '../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'print-page' } ] ],
};
