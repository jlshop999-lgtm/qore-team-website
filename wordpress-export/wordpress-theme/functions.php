<?php
/**
 * Qore Team functions and definitions
 *
 * @package QoreTeam
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Theme setup
 */
function qore_theme_setup() {
    // Add theme support for various features
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('customize-selective-refresh-widgets');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'qore-team'),
        'footer' => __('Footer Menu', 'qore-team'),
    ));
}
add_action('after_setup_theme', 'qore_theme_setup');

/**
 * Enqueue scripts and styles
 */
function qore_scripts() {
    // Enqueue styles
    wp_enqueue_style('qore-style', get_stylesheet_uri(), array(), '1.0.0');
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100;200;300;400;500;600;700;800&display=swap', array(), null);
    
    // Enqueue scripts
    wp_enqueue_script('qore-script', get_template_directory_uri() . '/js/script.js', array('jquery'), '1.0.0', true);
    
    // Localize script for AJAX
    wp_localize_script('qore-script', 'qoreAjax', array(
        'ajaxurl' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('qore_nonce'),
        'strings' => array(
            'sending' => __('Sending...', 'qore-team'),
            'success' => __('Thank you for your message! We will get back to you within 24 hours.', 'qore-team'),
            'error' => __('Sorry, there was an error sending your message. Please try again.', 'qore-team'),
        )
    ));
}
add_action('wp_enqueue_scripts', 'qore_scripts');

/**
 * Custom post types
 */
function qore_register_post_types() {
    // Services post type
    register_post_type('qore_service', array(
        'labels' => array(
            'name' => __('Services', 'qore-team'),
            'singular_name' => __('Service', 'qore-team'),
        ),
        'public' => true,
        'supports' => array('title', 'editor', 'thumbnail'),
        'menu_icon' => 'dashicons-admin-tools',
    ));
    
    // Testimonials post type
    register_post_type('qore_testimonial', array(
        'labels' => array(
            'name' => __('Testimonials', 'qore-team'),
            'singular_name' => __('Testimonial', 'qore-team'),
        ),
        'public' => true,
        'supports' => array('title', 'editor'),
        'menu_icon' => 'dashicons-format-quote',
    ));
}
add_action('init', 'qore_register_post_types');

/**
 * Add custom meta boxes
 */
function qore_add_meta_boxes() {
    // Service features meta box
    add_meta_box(
        'qore_service_features',
        __('Service Features', 'qore-team'),
        'qore_service_features_callback',
        'qore_service'
    );
    
    // Testimonial company meta box
    add_meta_box(
        'qore_testimonial_company',
        __('Company Information', 'qore-team'),
        'qore_testimonial_company_callback',
        'qore_testimonial'
    );
}
add_action('add_meta_boxes', 'qore_add_meta_boxes');

/**
 * Service features meta box callback
 */
function qore_service_features_callback($post) {
    wp_nonce_field('qore_service_features_nonce', 'qore_service_features_nonce_field');
    $features = get_post_meta($post->ID, '_qore_service_features', true);
    ?>
    <textarea name="qore_service_features" rows="5" cols="50" placeholder="<?php _e('Enter features, one per line', 'qore-team'); ?>"><?php echo esc_textarea($features); ?></textarea>
    <?php
}

/**
 * Testimonial company meta box callback
 */
function qore_testimonial_company_callback($post) {
    wp_nonce_field('qore_testimonial_company_nonce', 'qore_testimonial_company_nonce_field');
    $company = get_post_meta($post->ID, '_qore_testimonial_company', true);
    $position = get_post_meta($post->ID, '_qore_testimonial_position', true);
    ?>
    <p>
        <label for="qore_testimonial_company"><?php _e('Company Name:', 'qore-team'); ?></label>
        <input type="text" id="qore_testimonial_company" name="qore_testimonial_company" value="<?php echo esc_attr($company); ?>" />
    </p>
    <p>
        <label for="qore_testimonial_position"><?php _e('Position:', 'qore-team'); ?></label>
        <input type="text" id="qore_testimonial_position" name="qore_testimonial_position" value="<?php echo esc_attr($position); ?>" />
    </p>
    <?php
}

/**
 * Save meta box data
 */
function qore_save_meta_boxes($post_id) {
    // Service features
    if (isset($_POST['qore_service_features_nonce_field']) && wp_verify_nonce($_POST['qore_service_features_nonce_field'], 'qore_service_features_nonce')) {
        if (isset($_POST['qore_service_features'])) {
            update_post_meta($post_id, '_qore_service_features', sanitize_textarea_field($_POST['qore_service_features']));
        }
    }
    
    // Testimonial company
    if (isset($_POST['qore_testimonial_company_nonce_field']) && wp_verify_nonce($_POST['qore_testimonial_company_nonce_field'], 'qore_testimonial_company_nonce')) {
        if (isset($_POST['qore_testimonial_company'])) {
            update_post_meta($post_id, '_qore_testimonial_company', sanitize_text_field($_POST['qore_testimonial_company']));
        }
        if (isset($_POST['qore_testimonial_position'])) {
            update_post_meta($post_id, '_qore_testimonial_position', sanitize_text_field($_POST['qore_testimonial_position']));
        }
    }
}
add_action('save_post', 'qore_save_meta_boxes');

/**
 * Customizer settings
 */
function qore_customize_register($wp_customize) {
    // Company section
    $wp_customize->add_section('qore_company', array(
        'title' => __('Company Information', 'qore-team'),
        'priority' => 30,
    ));
    
    // Company name
    $wp_customize->add_setting('qore_company_name', array(
        'default' => 'Qore Team',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('qore_company_name', array(
        'label' => __('Company Name', 'qore-team'),
        'section' => 'qore_company',
        'type' => 'text',
    ));
    
    // Company tagline
    $wp_customize->add_setting('qore_tagline', array(
        'default' => 'We enhance your company core',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('qore_tagline', array(
        'label' => __('Company Tagline', 'qore-team'),
        'section' => 'qore_company',
        'type' => 'text',
    ));
    
    // Contact section
    $wp_customize->add_section('qore_contact', array(
        'title' => __('Contact Information', 'qore-team'),
        'priority' => 31,
    ));
    
    // Email
    $wp_customize->add_setting('qore_email', array(
        'default' => 'info@qore.ae',
        'sanitize_callback' => 'sanitize_email',
    ));
    $wp_customize->add_control('qore_email', array(
        'label' => __('Email Address', 'qore-team'),
        'section' => 'qore_contact',
        'type' => 'email',
    ));
    
    // Phone
    $wp_customize->add_setting('qore_phone', array(
        'default' => '+971 7 204 2000',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('qore_phone', array(
        'label' => __('Phone Number', 'qore-team'),
        'section' => 'qore_contact',
        'type' => 'text',
    ));
    
    // Address
    $wp_customize->add_setting('qore_address', array(
        'default' => 'Al Shohada Road Al Hamra Industrial Zone - FZ - Ras Al Khaimah - United Arab Emirates',
        'sanitize_callback' => 'sanitize_textarea_field',
    ));
    $wp_customize->add_control('qore_address', array(
        'label' => __('Address', 'qore-team'),
        'section' => 'qore_contact',
        'type' => 'textarea',
    ));
}
add_action('customize_register', 'qore_customize_register');

/**
 * Get services data
 */
function qore_get_services() {
    $services = get_posts(array(
        'post_type' => 'qore_service',
        'numberposts' => -1,
        'post_status' => 'publish',
    ));
    
    if (empty($services)) {
        // Return default services if none exist
        return qore_get_default_services();
    }
    
    $services_data = array();
    foreach ($services as $service) {
        $features = get_post_meta($service->ID, '_qore_service_features', true);
        $features_array = !empty($features) ? explode("\n", $features) : array();
        
        $services_data[] = array(
            'title' => $service->post_title,
            'description' => $service->post_content,
            'features' => array_filter($features_array),
            'icon' => qore_get_service_icon($service->ID),
        );
    }
    
    return $services_data;
}

/**
 * Get default services (fallback)
 */
function qore_get_default_services() {
    return array(
        array(
            'title' => __('Business Management', 'qore-team'),
            'description' => __('Comprehensive business management solutions to streamline operations and drive growth in global markets.', 'qore-team'),
            'features' => array(__('Strategic Planning', 'qore-team'), __('Process Optimization', 'qore-team'), __('Performance Management', 'qore-team'), __('International Growth Strategy', 'qore-team')),
            'icon' => '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2"><path d="M3 3h18v18H3z"/><path d="M21 9H3"/><path d="M9 21V9"/></svg>'
        ),
        array(
            'title' => __('Outsourced Director', 'qore-team'),
            'description' => __('Professional director services providing expert governance and strategic leadership for international businesses.', 'qore-team'),
            'features' => array(__('Board Representation', 'qore-team'), __('Strategic Oversight', 'qore-team'), __('Global Compliance Management', 'qore-team'), __('International Risk Assessment', 'qore-team')),
            'icon' => '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
        ),
        // Add more default services...
    );
}

/**
 * Get testimonials data
 */
function qore_get_testimonials() {
    $testimonials = get_posts(array(
        'post_type' => 'qore_testimonial',
        'numberposts' => -1,
        'post_status' => 'publish',
    ));
    
    if (empty($testimonials)) {
        return qore_get_default_testimonials();
    }
    
    $testimonials_data = array();
    foreach ($testimonials as $testimonial) {
        $company = get_post_meta($testimonial->ID, '_qore_testimonial_company', true);
        $position = get_post_meta($testimonial->ID, '_qore_testimonial_position', true);
        
        $testimonials_data[] = array(
            'name' => $testimonial->post_title,
            'content' => strip_tags($testimonial->post_content),
            'company' => $company,
            'position' => $position,
        );
    }
    
    return $testimonials_data;
}

/**
 * Get contact form
 */
function qore_contact_form() {
    ob_start();
    ?>
    <form id="qore-contact-form" method="post">
        <?php wp_nonce_field('qore_contact_form', 'qore_contact_nonce'); ?>
        
        <div class="form-group">
            <label class="form-label" for="contact_name"><?php _e('Full Name', 'qore-team'); ?></label>
            <input type="text" id="contact_name" name="contact_name" class="form-input" required>
        </div>
        
        <div class="form-group">
            <label class="form-label" for="contact_email"><?php _e('Email Address', 'qore-team'); ?></label>
            <input type="email" id="contact_email" name="contact_email" class="form-input" required>
        </div>
        
        <div class="form-group">
            <label class="form-label" for="contact_phone"><?php _e('Phone Number', 'qore-team'); ?></label>
            <input type="tel" id="contact_phone" name="contact_phone" class="form-input">
        </div>
        
        <div class="form-group">
            <label class="form-label" for="contact_company"><?php _e('Company Name', 'qore-team'); ?></label>
            <input type="text" id="contact_company" name="contact_company" class="form-input">
        </div>
        
        <div class="form-group">
            <label class="form-label" for="contact_service"><?php _e('Service Interest', 'qore-team'); ?></label>
            <select id="contact_service" name="contact_service" class="form-input">
                <option value=""><?php _e('Select a service', 'qore-team'); ?></option>
                <option value="Business Management"><?php _e('Business Management', 'qore-team'); ?></option>
                <option value="Outsourced Director"><?php _e('Outsourced Director', 'qore-team'); ?></option>
                <option value="IT Assessment & Enhancement"><?php _e('IT Assessment & Enhancement', 'qore-team'); ?></option>
                <option value="Cyber Security Assessment"><?php _e('Cyber Security Assessment', 'qore-team'); ?></option>
                <option value="Compliance"><?php _e('Compliance', 'qore-team'); ?></option>
            </select>
        </div>
        
        <div class="form-group">
            <label class="form-label" for="contact_message"><?php _e('Message', 'qore-team'); ?></label>
            <textarea id="contact_message" name="contact_message" class="form-input form-textarea" placeholder="<?php _e('Tell us about your global business needs...', 'qore-team'); ?>" required></textarea>
        </div>
        
        <button type="submit" class="btn-primary w-full">
            <?php _e('Send Message', 'qore-team'); ?>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22,2 15,22 11,13 2,9 22,2"/>
            </svg>
        </button>
    </form>
    <?php
    return ob_get_clean();
}

/**
 * Handle contact form submission
 */
function qore_handle_contact_form() {
    if (!wp_verify_nonce($_POST['qore_contact_nonce'], 'qore_contact_form')) {
        wp_die(json_encode(array('success' => false, 'message' => __('Security check failed', 'qore-team'))));
    }
    
    $name = sanitize_text_field($_POST['contact_name']);
    $email = sanitize_email($_POST['contact_email']);
    $phone = sanitize_text_field($_POST['contact_phone']);
    $company = sanitize_text_field($_POST['contact_company']);
    $service = sanitize_text_field($_POST['contact_service']);
    $message = sanitize_textarea_field($_POST['contact_message']);
    
    // Prepare email
    $to = get_theme_mod('qore_email', 'info@qore.ae');
    $subject = __('New Contact Form Submission - Qore Team', 'qore-team');
    $body = sprintf(
        __("New contact form submission:\n\nName: %s\nEmail: %s\nPhone: %s\nCompany: %s\nService Interest: %s\nMessage: %s", 'qore-team'),
        $name, $email, $phone, $company, $service, $message
    );
    
    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . $name . ' <' . $email . '>',
        'Reply-To: ' . $email
    );
    
    $sent = wp_mail($to, $subject, $body, $headers);
    
    if ($sent) {
        wp_die(json_encode(array('success' => true, 'message' => __('Thank you for your message! We will get back to you within 24 hours.', 'qore-team'))));
    } else {
        wp_die(json_encode(array('success' => false, 'message' => __('Sorry, there was an error sending your message. Please try again.', 'qore-team'))));
    }
}
add_action('wp_ajax_qore_contact_form', 'qore_handle_contact_form');
add_action('wp_ajax_nopriv_qore_contact_form', 'qore_handle_contact_form');

/**
 * Get contact information
 */
function qore_get_contact_info() {
    return array(
        array(
            'label' => __('Email', 'qore-team'),
            'value' => get_theme_mod('qore_email', 'info@qore.ae'),
            'icon' => '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="flex-shrink: 0;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
        ),
        array(
            'label' => __('Phone', 'qore-team'),
            'value' => get_theme_mod('qore_phone', '+971 7 204 2000'),
            'icon' => '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="flex-shrink: 0;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
        ),
        array(
            'label' => __('Address', 'qore-team'),
            'value' => get_theme_mod('qore_address', 'Al Shohada Road Al Hamra Industrial Zone - FZ - Ras Al Khaimah - United Arab Emirates'),
            'icon' => '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="flex-shrink: 0;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
        ),
        array(
            'label' => __('Business Hours', 'qore-team'),
            'value' => __('Monday - Friday: 9:00 AM - 6:00 PM (UTC)', 'qore-team'),
            'icon' => '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="flex-shrink: 0;"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>'
        ),
    );
}

/**
 * Get company features
 */
function qore_get_company_features() {
    return array(
        array(
            'title' => __('Expert Leadership', 'qore-team'),
            'description' => __('22+ years of global experience', 'qore-team'),
            'icon' => '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="margin: 0 auto 16px"><circle cx="12" cy="8" r="7"/><polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88"/></svg>'
        ),
        array(
            'title' => __('Globally Focused', 'qore-team'),
            'description' => __('International market expertise', 'qore-team'),
            'icon' => '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="margin: 0 auto 16px"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>'
        ),
        array(
            'title' => __('Client-Centric', 'qore-team'),
            'description' => __('Tailored solutions for global businesses', 'qore-team'),
            'icon' => '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="margin: 0 auto 16px"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        ),
        array(
            'title' => __('Growth Oriented', 'qore-team'),
            'description' => __('Strategies that scale internationally', 'qore-team'),
            'icon' => '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2" style="margin: 0 auto 16px"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>'
        ),
    );
}

/**
 * Text domain for translations
 */
function qore_textdomain() {
    load_theme_textdomain('qore-team', get_template_directory() . '/languages');
}
add_action('after_setup_theme', 'qore_textdomain');
?>