<?php

namespace PrintPage;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Init {
    function __construct() {
        add_action( 'init', [ $this, 'onInit' ] );    
    }

    function onInit(){

        register_block_type( PPB_DIR_PATH  . '/build' );

        // The editor's Pro links point at the Help page's Pricing tab; the URL comes from WordPress (sub-folder installs, custom admin URLs).
        wp_add_inline_script( 'ppb-print-page-editor-script', 'window.printPageBlockEditor = ' . wp_json_encode( [ 'pricingUrl' => admin_url( 'edit.php?post_type=print_page&page=ppb_demo_page#/pricing' ) ] ) . ';', 'before' );

        register_post_type('print_page', [
            'label' => 'Print Page Button',
            'labels' => [
                'add_new' => 'Add New',
                'add_new_item' => 'Add New Print Page Button',
                'edit_item' => 'Edit Print Page Button',
                'not_found' => 'There was no Print Page Button please add one'
            ],
            'show_in_rest' => true,
            'public' => true,
            'menu_icon' => 'dashicons-printer',
            'publicly_queryable' => false,
            'item_published' => 'Print Page Button Published',
            'item_updated' => 'Print Page Button Updated',
            'template' => [['ppb/print-page']],
            'template_lock' => 'all',
        ]);
    }

}