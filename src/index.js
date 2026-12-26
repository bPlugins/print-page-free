import { registerBlockType } from '@wordpress/blocks';

// Inspector panel styles (.bPlTabPanel, .bPlPanelBody…): a local copy of bpl-tools' Components/style.scss
// with only the rules Print Page uses (the Components barrel is side-effect-free in webpack.config.js).
import './utils/bpl-panels.scss';
import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { printIcon } from './utils/icons';

registerBlockType(metadata, {
	icon: printIcon(),
	edit: Edit,
	save: () => null
});