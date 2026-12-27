<?php

namespace PrintPage;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Enqueue {
    function __construct() {
        add_action( 'admin_enqueue_scripts', [$this, 'ppb_admin_enqueue_script']);
    }
   

    function ppb_admin_enqueue_script($screen){
        global $typenow;
        
        if ('print_page' === $typenow) {

            $post_asset = $this->asset( 'admin-post' );
            wp_enqueue_script( 'ppb-print-page-admin-post', PPB_DIR_URL . 'build/admin-post.js', $post_asset['dependencies'], $post_asset['version'], true );
            wp_enqueue_style( 'ppb-print-page-admin-post', PPB_DIR_URL . 'build/admin-post.css', [], $this->style_version( 'admin-post' ) );
            // Translations for the script's texts (language packs from translate.wordpress.org). The block editor
            // script gets them from block.json ("textdomain").
            wp_set_script_translations( 'ppb-print-page-admin-post', 'print-page' );

            // The help page only.
            if ($screen === "print_page_page_ppb_demo_page") {
                $dashboard_asset = $this->asset( 'admin-dashboard' );
                wp_enqueue_script( 'ppb-print-page-dashboard', PPB_DIR_URL . 'build/admin-dashboard.js', array_unique( array_merge( $dashboard_asset['dependencies'], [ 'react', 'react-dom', 'wp-util' ] ) ), $dashboard_asset['version'], true );
                wp_enqueue_style( 'ppb-print-page-dashboard', PPB_DIR_URL . 'build/admin-dashboard.css', [], $this->style_version( 'admin-dashboard' ) );
                wp_set_script_translations( 'ppb-print-page-dashboard', 'print-page' );
            }

        }
    }

    // Style version: changes whenever the built CSS file changes.
    private function style_version( $name ) {
        $file = PPB_DIR_PATH . 'build/' . $name . '.css';
        return file_exists( $file ) ? (string) filemtime( $file ) : PPB_VERSION;
    }

    // Script dependencies + version from the build's .asset.php file.
    private function asset( $name ) {
        $file  = PPB_DIR_PATH . 'build/' . $name . '.asset.php';
        $asset = file_exists( $file ) ? include $file : [];
        return [
            'dependencies' => isset( $asset['dependencies'] ) ? $asset['dependencies'] : [],
            'version'      => isset( $asset['version'] ) ? $asset['version'] : PPB_VERSION,
        ];
    }
}