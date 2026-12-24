import { registerBlockType } from '@wordpress/blocks';

// Shared bpl-tools inspector styles (.bPlTabPanel, .bPlPanelBody…). The Components barrel is marked
// side-effect-free in webpack.config.js, which would otherwise drop its own import of this file.
import '../../bpl-tools/Components/style.scss';
import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { printIcon } from './utils/icons';

registerBlockType(metadata, {
	icon: printIcon(),
	edit: Edit,
	save: () => null
});