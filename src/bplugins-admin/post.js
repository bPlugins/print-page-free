import { __ } from '@wordpress/i18n';

import './post.scss';

window.printPageBlockCopyShortcode = id => {
	var input = document.querySelector('#printPageShortcodeCopy-' + id + ' input');
	var tooltip = document.querySelector('#printPageShortcodeCopy-' + id + ' .tooltip');
	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.textContent = __('Copied Successfully!', 'print-page');
	setTimeout(() => {
		tooltip.textContent = __('Copy To Clipboard', 'print-page');
	}, 1500);
}