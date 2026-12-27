=== Print Page Block – Print Full Page or Specific Section ===
Contributors: bplugins, abuhayat, freemius, sojibislam9878
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, print page, print button, print section, Gutenberg block
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.3.5
Requires PHP: 7.4
License: GPLv3 or later
License URI: http://www.gnu.org/licenses/gpl-3.0.html

Print the entire page or part of any web page with just a single click.

== Description ==

Print the entire page or part of any web page with just a single click. Add a Print Button on any page with a simple Gutenberg block. Give easy access to print pages to your visitors. 
This plugin is for you if you want to give the option to print a specific part of your website or the whole webpage. This plugin has been developed in such a way that anyone can easily configure and use it without technical knowledge. 

= Free Features =
- **Multiple Button Variants**: Use beautifully designed default button styles.
- **Print Full Page**: Instantly print the entire webpage with a single click.
- **Print Specific Section**: Choose a specific HTML section using a CSS selector (e.g. #content, .article) and print only that part.
- **Icon Support**: Display a print icon with your button using built-in icon sets.
- **Basic Button Colors**: Customize text and background colors.
- **Hover Color Support**: Change colors on hover for better interaction.
- **Lightweight & Fast**: JavaScript-based printing with minimal performance impact.
- **Beginner Friendly UI**: No technical knowledge required.

= Pro Features =
- **Enhanced Print Controls**: Modal print, page orientation, header & footer options and more.
- **Custom Icon Upload**: Upload and use your own print icon.
- **Show / Hide Button Text**: Toggle button text visibility (except Floating Action variant).
- **Advanced Typography Control**: Customize your button text with Google Fonts, letter spacing, line height, and font weight for a perfect look.
- **Responsive Padding & Spacing**: Set different padding for desktop, tablet, and mobile views for total design control.
- **Advanced Border Styles**: Access dashed, dotted, and double border styles with custom radius per corner.
- **Custom Shadow & Hover Shadow Controls**: Set your own shadow and hover shadow for any button (the free button styles already come with their own shadows).


**[Get Pro Version](https://bplugins.com/products/print-page/pricing)**


= How to use =
- First, install the Print Page plugin
- Add the Print Page block from the block category called "Widgets" in the Gutenberg editor.
- You can change block settings from the right-side settings sidebar.
- Enjoy!

* For installation help click on Installation Tab


== External services ==

The block and the print button on your pages never contact an outside server: printing runs in the visitor's browser. Only these admin parts of the plugin connect to outside services:

= Usage data (bPlugins / Freemius), only if you opt in =
After activation an administrator (the manage_options capability) is asked whether to share usage data. Nothing is sent unless the administrator clicks "Allow & Continue"; "Skip" sends nothing.

* When the administrator clicks "Allow & Continue", the form sends their name and email, the site URL, site title, admin URL and language, the WordPress, PHP, plugin and SDK versions and an anonymous site ID to Freemius (wp.freemius.com) to create the account.
* Right after that, the plugin asks bPlugins (api.bplugins.com, which passes it to Freemius) for the new account details (name and email), using the keys Freemius returned, and saves them in the site's database.
* After opting in, the plugin tells bPlugins (api.bplugins.com, which passes it to Freemius) when it is activated or deactivated and when the sharing permission changes. It sends the site URL, site title, language, the WordPress, PHP, plugin and SDK versions and an anonymous site ID.
* To stop sharing at any time, click "Opt Out" under Print Page on the Plugins screen. It is saved on the site first, then bPlugins is told.
* Freemius: Terms https://freemius.com/terms/ and Privacy Policy https://freemius.com/privacy/
* bPlugins: Terms https://bplugins.com/terms-of-service/ and Privacy Policy https://bplugins.com/privacy-policy/

= WordPress.org images =
The Help & Demos page shows the plugin's icon and banner from ps.w.org (WordPress.org's plugin asset server). The administrator's browser loads them when that page is opened; nothing is sent beyond the normal browser request. WordPress.org Privacy Policy: https://wordpress.org/about/privacy/

= Freemius checkout, only when you click Buy =
A Buy button on the Pricing or Feature Comparison tab opens the Freemius checkout (checkout.freemius.com) in a new tab. Nothing is sent before the click; what you enter there is handled by Freemius (Terms and Privacy Policy above).

== Source Code ==

The JavaScript and CSS in the plugin's `build` folder, and the opt-in screen files in `vendor/freemius-lite/build`, are compiled. The download holds only the compiled plugin: the source code (`src`), the helper scripts (`bin`) and the build setup are not included. The human-readable source code is public on GitHub, where you can also report bugs and contribute:

* Source for this release (1.3.5): https://github.com/bPlugins/print-page-free/tree/v1.3.5
* Repository: https://github.com/bPlugins/print-page-free

In the repository, the `src` folder holds the block, its editor settings and the Help & Demos page; `package.json`, `package-lock.json`, `webpack.config.js`, `babel.config.js` (adds the `print-page` text domain to the shared library strings) and `gulpfile.js` are the build setup, and `bin` holds the helper scripts. `npm run build` also runs `bin/drop-unused-css.js`, which removes the bpl-tools component styles Print Page never uses from the built CSS. The plans and prices on the Pricing and Feature Comparison tabs are shipped in `src/bplugins-admin/utils/product.json` (refreshed with `npm run product-data`, which runs `bin/product-data.js`), so the page asks no server for them.

To build the plugin yourself (Node.js 20 or newer):

1. Clone both repositories side by side in the same folder, for example `wp-content/plugins`:
   `git clone --branch v1.3.5 https://github.com/bPlugins/print-page-free.git`
   `git clone --branch v2.3.1 https://github.com/bPlugins/bpl-tools.git`
2. In the `print-page-free` folder, run `npm ci` and then `npm run build`.

The build is written to the `build` folder. bpl-tools needs no install of its own; it uses the packages installed in `print-page-free`.

= bpl-tools =
* Source / GitHub: https://github.com/bPlugins/bpl-tools (this release was built from tag v2.3.1, commit 5e007c556effbd06b347a8d557c5407b3c9d8524)
* License: GPL-2.0-or-later – https://www.gnu.org/licenses/gpl-2.0.html
* Purpose: Shared utility library providing admin dashboard components and common Gutenberg editor controls.
* External Services: In this plugin the library requests nothing from bPlugins: product plans and prices are shipped with the plugin. A Buy button on the Pricing or Feature Comparison tab opens the Freemius checkout (checkout.freemius.com) in a new tab only when you click it. Library details: https://github.com/bPlugins/bpl-tools#external-requests--why-they-are-made

= Freemius Lite SDK =
* Source / GitHub: https://github.com/bPlugins/freemius-lite-sdk/tree/v2.3.4 (tag v2.3.4, commit 357dd5ea43f2c8e42748d4004924e2c1f2297b68). The opt-in screen's compiled files in `vendor/freemius-lite/build` are built from its `src/opt-in` folder with `npm ci` and `npm run build`.
* License: GPL-2.0-or-later – https://www.gnu.org/licenses/gpl-2.0.html
* Purpose: The optional usage-data opt-in described under External services. Nothing is sent unless the administrator clicks "Allow & Continue".
* Print Page ships its own copy: `bin/scope-fs-lite.js` adds the `printpage` prefix to the SDK's classes, functions and scripts, so it never runs another plugin's copy of the SDK. The same script makes the "Opt In" / "Opt Out" link on the Plugins screen a plain link (no SDK files load there), shows the "confirm your email" notice only on Print Page's own screens, and removes the CSS for licence and subscription screens the free plugin never shows.

= Other open-source libraries in the build =
The `build` folder also contains these npm packages. Their exact versions are pinned in `package-lock.json`.
* React Router (react-router-dom 7.18.8, the newest version) – MIT – https://github.com/remix-run/react-router. Used only on the Help & Demos admin page (`build/admin-dashboard.js`) to switch between its tabs. It is not loaded in the block editor or on the front end.
* Immer 11.2.26 (the newest version) – MIT – https://github.com/immerjs/immer. Used in the block editor (`build/index.js`) to update nested block settings. The bpl-tools editor controls use the same version, installed under the npm alias `immer-bpl-tools`. Immer is not loaded on the front end.

= Why some libraries are not the newest version =
Print Page 1.3.5 is built and tested with the versions below. The build is reproducible: the steps above give the same files as the download. We update a library in a release where we can test every block and setting with it.
* Freemius Lite SDK: v2.3.4 is the newest version.
* React Router: 7.18.8 is the newest version (`npm audit` reports no known vulnerabilities in the packages that ship).
* Immer: 11.2.26 is the newest version.
* bpl-tools v2.3.1 (newest: v3.2.0): version 3 changes the shared editor controls and Help page components. Moving to it needs a full test of existing blocks and settings, so it is planned for a later release.

= Style preview images =
The 10 pictures shown when you choose a button style (`src/images/previews` in the source repository, built to `build/images`) are screenshots of Print Page's own button styles, made by bPlugins and licensed with the plugin (GPLv3 or later). The printer icon in them is the Flat Color Icons printer credited below.

= Printer icons =
The printer icons you can pick for the button (`src/utils/icons.js` in the source repository, compiled into `build/index.js`) are inline SVGs from these open-source icon sets:
* Flat Color Icons by Icons8 (fcPrinter) – MIT – https://github.com/icons8/flat-color-icons
* Font Awesome Free 6 by Fonticons, Inc. (faPrinter, "print") – icons CC BY 4.0 – https://fontawesome.com/license/free
* Feather by Cole Bemis (fiPrinter) – MIT – https://github.com/feathericons/feather
* Ant Design Icons (aiFillPrinter, aiOutlinePrinter, aiTwotonePrinter) – MIT – https://github.com/ant-design/ant-design-icons
* Boxicons (biPrinter, "bx-printer") – MIT – https://github.com/atisawd/boxicons

= Feedback =
- Did you like this plugin? Dislike it? Do you have a feature request? [Please share your feedback with us](mailto:support@bplugins.com 'Send feedback')


### Check out our other WordPress Plugins-

[**Html5 Video Player**](https://bplugins.com/products/html5-video-player/) – Display videos as single and playlist in multiple skins.

[**PDF Poster**](https://bplugins.com/products/pdf-poster/) – Display/Embed PDF files with different styles.

[**3D Viewer**](https://bplugins.com/products/3d-viewer/) – Embed 3D models and 3D products with interaction.

### Enjoying Print Page Block?

Your support helps us improve and bring more useful blocks to the WordPress community!

👥 **[Join Our Facebook Community](https://www.facebook.com/groups/wordpress.gutenberg.block.community)**  
Connect with other users, share ideas, and get help.

⭐ **[Rate Print Page on WordPress.org](https://wordpress.org/support/plugin/print-page/reviews/#new-post)**  
Enjoying the plugin? Leave us a review. Your feedback means a lot!

== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Print Page**
3. Click on the **Print Page** block to add the block

= Download & Upload: =
1. Download the **Print Page** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`print-page.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **Print Page** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress


== Frequently Asked Questions ==

= Is Print Page free? =

Yes, Print Page is a free Gutenberg block plugin.

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/print-page/)


== Screenshots ==

1. Add Print Page Block
2. Print Button - Default
3. Print Button - Icon Focus
4. Print Button - Rounded Pill
5. Print Button - Outline Style
6. Print Button - Floating Action
7. Print Button - Interactive Hover
8. Print Button - Retro
9. Print Button - Brutalist
10. Print Button - 3D Effect
11. Print Button - Text Heavy
12. Gutenberg Settings
13. Preview
14. ShortCode Generator


== Changelog ==

= 1.3.5 - 26 Dec, 2026 =
* **Security:** The shortcode shows only Print Page buttons and no longer fails without an id; "Remove Elements" selectors are checked before printing.
* **Privacy:** The Help page asks no bPlugins server (plans and prices ship with the plugin), and the style previews ship with the plugin.
* **Changed:** The Help page and readme describe free and Pro features correctly; no Pro badge or Pro-only switches in the free editor. With Print Page Pro active, the free plugin stays idle and no longer switches Pro off. The Opt In / Opt Out link on the Plugins screen works with one click, without a pop-up.
* **Fixed:** Uninstalling keeps the shared posts and settings while Print Page Pro is installed. The Retro and 3D Effect styles now apply their shadow spread (buttons saved before keep their look).
* **Improved:** Smaller editor and Help page styles with no unused CSS, the usage-data email notice only on Print Page screens, Print Page prefixes on its own script and CSS names, every translatable text uses the print-page text domain and is translated on the Help and button list screens too, and the translation template is up to date.
* **Updated:** Freemius Lite SDK 2.3.4 (Print Page's own copy), React Router 7.18.8 and Immer 11.2.26. Requires PHP 7.4; tested up to WordPress 7.2.
* **Removed:** The ended Black Friday deal page and offer card, plugins closed on WordPress.org from Our Plugins, and empty translation files.

= 1.3.4 - 2 Dec, 2026 =
* **Added:** Black Friday deal page under Print Page Button (free sites only, while the sale runs) with live sale prices, a countdown and checkout with the coupon applied.
* **Updated:** The dashboard offer card and the Plugins-page link now open the deal page; the sale runs until 7 December 2026.
* **Improved:** Smaller editor script: unused shared components are no longer bundled.

= 1.3.3 - 17 Nov, 2026 =
* **Added:** Black Friday & Cyber Monday seasonal promotional campaign banner with dismiss controls.
* **Improved:** Admin dashboard user experience and action links.
* **Updated:** Compatibility checks and general performance optimizations.

= 1.3.2 - 13 Jul, 2026 =
* **Added:** Elementor getting started instructions.

= 1.3.1 - 14 Jun, 2026 =
* **Updated:** Modernized the admin settings dashboard layout.

= 1.3.0 - 02 Jun, 2026 =
* **Added:** Added uninstall data clean-up option in the admin settings dashboard to wipe plugin configurations on deletion.
* **Added:** Added uninstall.php script to securely remove all custom post types and options if the cleanup setting is enabled.
* **Added:** Added Gulp task configurations (gulpfile.js and package.json) to automate cross-platform release packaging.
* **Updated:** Redesigned the shortcode copy-to-clipboard UI column in the print CPT admin table for a better user experience.
* **Updated:** Migrated PHP class controllers directly under the includes/ directory and refactored code to use namespace PrintPage to comply with standard coding guidelines.
* **Improved:** Removed the Pro fields from the free Gutenberg editor and added short notices that name the Pro features instead.
* **Fixed:** Fixed multiple security issues flagged by WordPress Plugin Check (PCP), including direct access checks (ABSPATH), wp_unslash sanitization for AJAX, and translation string escaping for wp_die.

= 1.2.8 - 03 May, 2026 =
* **Fixed:** Fixed shortcode rendering & print button disappearing issue.

= 1.2.7 - 09 April, 2026 =
* **Fixed:** Class naming conflict and namespace resolution issue in LicenseActivation.

= 1.2.6 - 26 Mar 26 =
* Improved print layout and margins for modal and section printing

= 1.2.5 - 26 Feb 26 =
* Update: Added brand new dashboard with license activation support

= 1.2.4 - 08 Feb 26 =
* Updated: Updated "Show browser header/footer option in print dialog" label and help text.

= 1.2.3 - 23 Jan 26 =
* Fix: Print styles now clean up properly after the print dialog closes (prevents removed elements from sometimes staying hidden).
* Improvement: Updated “Header & Footer” label and help text for clearer guidance (site header/footer vs browser print headers/footers).

= 1.2.2 - 04 Nov 25 =
* Updated SDK

= 1.2.1 - 31 October 25 =
* Updated label for the Print Page block post type.

= 1.2.0 - 29 October 25 =
* added more advanced print controls, 10 variants of print button.

= 1.1.2 - 8 Aug 24 =
* Fix not reloading issue after print.

= 1.1.1 - 4 Aug 24 =
* Fix section print issue.

= 1.1.0 - 5 Jun 24 =
* Added several default icons, including the upload options.

= 1.0.9 - 7 Mar 24 =
* Fix security issue
* Reduce JS dependency

= 1.0.8 =
* Add support for modal

= 1.0.7 =
* Add translate feature

= 1.0.6 =
* Fix HTML Render

= 1.0.5 =
* Reduce PHP Code
* Performance Improvement

= 1.0.4 =
* Reduce PHP Code

= 1.0.3 =
* Performance upgrade

= 1.0.2 =
* Performance upgrade

= 1.0.1 =
* Update theme and Colors

= 1.0.0 =
* Initial Release.