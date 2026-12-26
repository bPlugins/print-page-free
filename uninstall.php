<?php
/**
 * Print Page Block – Print Full Page or Specific Section Uninstall
 *
 * This file is called when the plugin is deleted from the WordPress admin dashboard.
 * It cleans up all the data stored by the plugin in the database.
 */

// If uninstall not called from WordPress, exit.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Print Page Pro uses the same posts and the same setting, and cleans up when it is deleted itself.
// While Pro is installed (active or not), deleting the free plugin keeps everything.
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}
$print_page_block_pro_installed = false;
foreach ( get_plugins() as $print_page_block_file => $print_page_block_data ) {
	$print_page_block_name = isset( $print_page_block_data['Name'] ) ? $print_page_block_data['Name'] : '';
	if ( 0 === strpos( $print_page_block_file, 'print-page-pro/' ) || ( 0 === strpos( $print_page_block_name, 'Print Page Block' ) && ' Pro' === substr( $print_page_block_name, -4 ) ) ) {
		$print_page_block_pro_installed = true;
		break;
	}
}

// Remove the usage-data opt-in record of the free plugin (Freemius Lite). Pro uses the full
// Freemius SDK with its own records, so this runs whether Pro is installed or not.
require_once __DIR__ . '/vendor/freemius-lite/inc/Uninstall.php';
if ( function_exists( 'printpage_fs_lite_uninstall' ) ) {
	printpage_fs_lite_uninstall( 'print-page' );
}

// Only delete data if user has enabled this setting
if ( ! $print_page_block_pro_installed && get_option( 'ppb_delete_data_on_uninstall', false ) ) {
	// Delete all print_page custom posts
	$print_page_posts = get_posts( array(
		'post_type'   => 'print_page',
		'numberposts' => -1,
		'post_status' => 'any',
	) );

	if ( ! empty( $print_page_posts ) ) {
		foreach ( $print_page_posts as $post ) {
			wp_delete_post( $post->ID, true ); // Force delete (bypasses trash)
		}
	}

	// Delete any options registered by the plugin in previous versions
	delete_option( 'ppbUtils' );

	// Delete the uninstall option itself
	delete_option( 'ppb_delete_data_on_uninstall' );
}
