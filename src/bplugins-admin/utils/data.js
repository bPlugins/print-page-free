import { gutenbergTabIcon, shortcodeTabIcon, elementorTabIcon } from "./icons";

const slug = 'print-page';

export const dashboardInfo = (info) => {
	const { version, deleteDataOnUninstall, uninstallNonce, adminUrl = '' } = info;

	return {
		name: 'Print Page Block',
		displayName: 'Print Page Block - Print Full Page or Specific Section',
		description: 'Add a customizable print button to your page. You can print a full page or a specific section, and choose the button style, icon and colors.',
		slug,
		version,
		deleteDataOnUninstall,
		uninstallNonce,
		adminUrl,
		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://ps.w.org/${slug}/assets/icon-256x256.png`, // the plugin's own WordPress.org icon (no request to bplugins.com)
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://bblockswp.com/docs/${slug}`,
			pricing: `https://bplugins.com/products/${slug}/pricing`,
		},
		freemius: {
			product_id: 21137,
			plan_id: 35268,
			public_key: 'pk_0009bfe45ac358eb763ddf7022975',
		},
		startButton: {
			label: 'Start Now',
			url: `${adminUrl}post-new.php?post_type=print_page`
		}
	}
}

export const demoInfo = {
	demos: [
		{
			icon: '',
			title: 'Default',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-2/'
		},
		{
			icon: '',
			title: 'Icon Focus',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-icon-focus/'
		},
		{
			icon: '',
			title: 'Rounded Pill',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-rounded-pill/'
		},
		{
			icon: '',
			title: 'Outline Style',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-outline-style/'
		},
		{
			icon: '',
			title: 'Floating Action',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-floating-action/'
		},
		{
			icon: '',
			title: 'Interactive Hover',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-interactive-hover/'
		},
		{
			icon: '',
			title: 'Retro',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-retro/'
		},
		{
			icon: '',
			title: 'Brutalist',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-brutalist/'
		},
		{
			icon: '',
			title: '3D Effect',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-3d-effect/'
		},
		{
			icon: '',
			title: 'Text Heavy',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/print-page-text-heavy/'
		},
	]
}

export const pricingInfo = {
	logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
	pluginId: 21137,
	planId: 35268,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: 'Buy Now ➜'
	},
	featured: {
		selected: 3,
	}
}

export const welcomeInfo = (adminUrl) => ({
	keywords: ['Print Page', 'Gutenberg Block', 'Shortcode', '10 Button Styles', 'Section Print'],
	keywordsLabel: 'Features',
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: 'Add the Print Page Block',
						body: 'Open the block editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or type <strong>/Print Page</strong> to insert the block.',
						link: { url: `${adminUrl}post-new.php?post_type=page`, label: 'Open Editor' }
					},
					{
						num: 2,
						title: 'Select Print Target',
						body: 'Choose whether you want the button to print the entire page or a specific section selector (like a CSS ID or class).'
					},
					{
						num: 3,
						title: 'Configure Button Styles',
						body: 'Choose a button style, icon, colors, hover colors and alignment in the block sidebar. Publish your page.'
					}
				]
			},
			{
				key: 'shortcode',
				label: 'Shortcode',
				icon: shortcodeTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a New Print Button',
						body: 'Navigate to <strong>Print Page -> Add New</strong>. Give it a title and configure your print settings and styles.',
						link: { url: `${adminUrl}post-new.php?post_type=print_page`, label: 'Add New' }
					},
					{
						num: 2,
						title: 'Configure Options',
						body: 'Choose what to print (the full page or a section), pick the colors, and click <strong>Publish</strong>.'
					},
					{
						num: 3,
						title: 'Copy & Paste Shortcode',
						body: 'Copy the generated shortcode (e.g. <code>[print_page id="123"]</code>) from the print button editor screen or list, and paste it into any post, page, or widget.'
					}
				]
			},
			{
				key: 'elementor',
				label: 'Elementor',
				icon: elementorTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a New Print Button',
						body: 'Go to <strong>Print Page -> Add New</strong>. Enter a title, configure your print settings and styles, and click <strong>Publish</strong> to generate a shortcode.',
						link: { url: `${adminUrl}post-new.php?post_type=print_page`, label: 'Add New' }
					},
					{
						num: 2,
						title: 'Open Elementor Editor',
						body: 'Open the Elementor editor on any page or post. Search for the <strong>Shortcode</strong> widget and drag it to your desired layout section.'
					},
					{
						num: 3,
						title: 'Embed Shortcode',
						body: 'Paste the generated shortcode (e.g. <code>[print_page id="123"]</code>) into the Shortcode widget content settings, and then update/publish the page.'
					}
				]
			}
		]
	},
	changelogs: [
		{
			type: 'update',
			version: '1.3.5 - 26 Dec, 2026',
			list: [
				'Security: The shortcode shows only Print Page buttons and no longer fails without an id; "Remove Elements" selectors are checked before printing.',
				'Privacy: The Help page asks no bPlugins server (plans and prices ship with the plugin), and the style previews ship with the plugin.',
				'Changed: The Help page and readme describe free and Pro features correctly; no Pro badge or Pro-only switches in the free editor. With Print Page Pro active, the free plugin stays idle and no longer switches Pro off. The Opt In / Opt Out link on the Plugins screen works with one click, without a pop-up.',
				'Fixed: Uninstalling keeps the shared posts and settings while Print Page Pro is installed.',
				'Improved: Smaller editor and Help page styles with no unused CSS, the usage-data email notice only on Print Page screens, Print Page prefixes on its own script and CSS names, every translatable text uses the print-page text domain, and the translation template is up to date.',
				'Updated: Freemius Lite SDK 2.3.4 (Print Page\'s own copy), React Router 7.18.8 and Immer 11.2.26. Requires PHP 7.4; tested up to WordPress 7.2.',
				'Removed: The ended Black Friday deal page and offer card, plugins closed on WordPress.org from Our Plugins, and empty translation files.'
			],
		},
		{
			type: 'new',
			version: '1.3.4 - 2 Dec, 2026',
			list: [
				'Added: Black Friday deal page (free sites only, while the sale runs) with live sale prices, a countdown and checkout with the coupon applied.',
				'Updated: The offer card and the Plugins-page link open the deal page; the sale runs until 7 December 2026.',
				'Improved: Smaller editor script.'
			],
		},
		{
			type: 'new',
			version: '1.3.3 - 17 Nov, 2026',
			list: [
				'Added: Black Friday & Cyber Monday campaign banner with dismiss controls.',
				'Improved: Admin dashboard user experience and action links.'
			],
		},
		{
			type: 'new',
			version: '1.3.2 - 13 Jul, 2026',
			list: ['Added: Elementor getting started instructions.'],
		},
		{
			type: 'update',
			version: '1.3.1 - 14 Jun, 2026',
			list: [
				'Updated: Modernized the admin settings dashboard layout.'
			]
		},
		{
			type: 'new',
			version: '1.3.0 - 02 Jun, 2026',
			list: [
				'Added: Added uninstall data clean-up option in the admin settings dashboard to wipe plugin configurations on deletion.',
				'Added: Added uninstall.php script to securely remove all custom post types and options if the cleanup setting is enabled.',
				'Added: Added Gulp task configurations (gulpfile.js and package.json) to automate cross-platform release packaging.',
				'Updated: Redesigned the shortcode copy-to-clipboard UI column in the print CPT admin table for a better user experience.',
				'Updated: Migrated PHP class controllers directly under the includes/ directory and refactored code to use namespace PrintPage to comply with standard coding guidelines.',
				'Improved: Removed the Pro fields from the free Gutenberg editor and added short notices that name the Pro features instead.',
				'Fixed: Fixed multiple security issues flagged by WordPress Plugin Check (PCP), including direct access checks (ABSPATH), wp_unslash sanitization for AJAX, and translation string escaping for wp_die.'
			]
		}
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: 'View More Changelogs',
	proFeatures: [
		'Custom Icon Upload', // the 10 button styles are free too, so they are not listed as Pro
		'Advanced Print Options & Layouts',
		'Elegant Modal-Based Print Preview',
		'Enhanced Print Controls',
		'Page Orientation Settings',
		'Remove Specific Elements Before Print',
		'Advanced Button Typography',
		'Responsive Padding & Spacing',
		'Dashed, Dotted & Double Borders',
		'Custom Shadow & Hover Shadow Controls' // free styles already have preset shadows and hover effects
	]
})
