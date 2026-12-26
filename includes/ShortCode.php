<?php

namespace PrintPage;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Shortcode {
    function __construct() {
        add_shortcode('print_page', [$this, 'ppb_shortcode']);
    }

    function ppb_shortcode($atts){
        // [print_page] with no id used to be a PHP 8 fatal error; ids the plugin creates are always numbers.
        $atts = shortcode_atts( [ 'id' => 0 ], $atts, 'print_page' );
        $post_id = absint( $atts['id'] );
        $post = $post_id ? get_post( $post_id ) : null;

        // Only Print Page buttons (the plugin only ever generates their ids), never other posts or post types.
        if ( ! $post || 'print_page' !== $post->post_type ) {
            return '';
        }

        if ( post_password_required( $post ) ) {
            return get_the_password_form( $post );
        }

        switch ( $post->post_status ) {
            case 'publish':
                return $this->displayContent( $post );
                
            case 'private':
                if (current_user_can('read_private_posts')) {
                    return $this->displayContent( $post );
                }
                return '';
                
            case 'draft':
            case 'pending':
            case 'future':
                if ( current_user_can( 'edit_post', $post_id ) ) {
                    return $this->displayContent( $post );
                }
                return '';
                
            default:
                return '';
        }
    }

    function displayContent( $post ){
        // $blocks = parse_blocks( $post->post_content );
        // return render_block( $blocks[0] );

         // Return all blocks parsed correctly, avoiding the issue where blocks[0] is empty whitespace
        return do_blocks( $post->post_content );
    }
}
