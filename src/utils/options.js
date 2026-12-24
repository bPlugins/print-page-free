import { __ } from '@wordpress/i18n';

import { printerIcons } from './icons';

// Style previews shown in the toolbar popover: screenshots of the plugin's own buttons, shipped with
// the plugin (webpack copies them to build/images/), so the editor loads no image from another site.
import previewDefault from '../images/previews/default.png';
import previewIconFocus from '../images/previews/icon-focus.png';
import previewRoundedPill from '../images/previews/rounded-pill.png';
import previewOutline from '../images/previews/outline.png';
import previewFloating from '../images/previews/floating.png';
import previewInteractive from '../images/previews/interactive.png';
import previewRetro from '../images/previews/retro.png';
import previewBrutalist from '../images/previews/brutalist.png';
import previewEffect from '../images/previews/effect.png';
import previewTextHeavy from '../images/previews/text-heavy.png';

export const iconTypes = [
	{ label: __('Default', 'print-page'), value: 'default' },
	{ label: __('URL/Upload', 'print-page'), value: 'url' }
];

export const defaultIcons = [
	{ label: __('FC Printer', 'print-page'), value: 'fcPrinter' },
	{ label: __('FA Printer', 'print-page'), value: 'faPrinter' },
	{ label: __('FI Printer', 'print-page'), value: 'fiPrinter' },
	{ label: __('AI Fill Printer', 'print-page'), value: 'aiFillPrinter' },
	{ label: __('AI Outline Printer', 'print-page'), value: 'aiOutlinePrinter' },
	{ label: __('AI Twotone Printer', 'print-page'), value: 'aiTwotonePrinter' },
	{ label: __('BI Printer', 'print-page'), value: 'biPrinter' }
].map(item => ({ ...item, icon: printerIcons[item.value] }));

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'print-page') },
	{ name: 'style', title: __('Style', 'print-page') }
];

export const variantOptions = [
    { label: 'Default', value: 'default' },
    { label: 'Icon Focus', value: 'iconFocus' },
    { label: 'Rounded Pill', value: 'roundedPill' },
    { label: 'Outline Style', value: 'outlineStyle' },
    { label: 'Floating Action', value: 'floatingAction' },
    { label: 'Interactive Hover', value: 'interactiveHover' },
    { label: 'Retro', value: 'retro' },
    { label: 'Brutalist', value: 'brutalist' },
    { label: '3D Effect', value: 'effect' },
    { label: 'Text Heavy', value: 'textHeavy' },
];

export const toolTipPresets = [
	{
		label: "Default",
        value: "default",
		img: previewDefault,
		height: "auto",
		width: "160px",
		isPro: false
	},
	{
		label: "Icon Focus",
        value: "iconFocus",
		img: previewIconFocus,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "Rounded Pill",
        value: "roundedPill",
		img: previewRoundedPill,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "Outline Style",
        value: "outlineStyle",
		img: previewOutline,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "Floating Action",
        value: "floatingAction",
		img: previewFloating,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "Interactive Hover",
        value: "interactiveHover",
		img: previewInteractive,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "Retro",
        value: "retro",
		img: previewRetro,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "Brutalist",
        value: "brutalist",
		img: previewBrutalist,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "3D Effect",
        value: "effect",
		img: previewEffect,
		height: "auto",
		width: "160px",
		isPro: true
	},
	{
		label: "Text Heavy",
        value: "textHeavy",
		img: previewTextHeavy,
		height: "auto",
		width: "160px",
		isPro: true
	},
];