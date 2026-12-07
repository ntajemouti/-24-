<?php
/**
 * Plugin Name: Campaign 24 Institutional Fonts, Exact Title & Favicon
 * Description: Loads Cairo and Montserrat Google Fonts, enforces exact official browser tab title, and supports RTL styling.
 */
if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style(
        'campaign24-google-fonts',
        'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700&display=swap',
        [],
        null
    );
}, 5);

add_action('elementor/editor/after_enqueue_styles', function () {
    wp_enqueue_style(
        'campaign24-google-fonts-editor',
        'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700&display=swap',
        [],
        null
    );
});

// Exact official browser tab <title> on front page & campaign page (removes any site-name/tagline clutter)
add_filter('pre_get_document_title', function ($title) {
    if (is_front_page() || is_page('cnlcvef24')) {
        return 'الحملة الوطنية 24 لوقف العنف ضد النساء والفتيات';
    }
    return $title;
}, 99);
