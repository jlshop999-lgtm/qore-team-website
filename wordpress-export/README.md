# Qore Team Website - WordPress Export

This package contains the static HTML/CSS/JS files for the Qore Team website, ready for WordPress conversion.

## Files Included

- `index.html` - Complete static website with all sections
- `style.css` - All styling including responsive design
- `script.js` - JavaScript functionality and WordPress integration functions
- `README.md` - This documentation file

## WordPress Integration Guide

### Method 1: Custom Theme Conversion

1. **Create a new WordPress theme:**
   ```
   wp-content/themes/qore-team/
   ├── style.css
   ├── index.php
   ├── functions.php
   ├── header.php
   ├── footer.php
   ├── js/
   │   └── script.js
   └── css/
       └── style.css
   ```

2. **Convert HTML sections to PHP templates:**
   - Header → `header.php`
   - Footer → `footer.php`
   - Main content → `index.php`, `page.php`, `front-page.php`

3. **Add WordPress functions in `functions.php`:**
   ```php
   <?php
   function qore_theme_setup() {
       add_theme_support('title-tag');
       add_theme_support('post-thumbnails');
       add_theme_support('custom-logo');
   }
   add_action('after_setup_theme', 'qore_theme_setup');

   function qore_scripts() {
       wp_enqueue_style('qore-style', get_stylesheet_uri());
       wp_enqueue_script('qore-script', get_template_directory_uri() . '/js/script.js', array(), '1.0.0', true);
       
       // Localize script for AJAX
       wp_localize_script('qore-script', 'wpAjax', array(
           'ajaxurl' => admin_url('admin-ajax.php'),
           'nonce' => wp_create_nonce('qore_nonce')
       ));
   }
   add_action('wp_enqueue_scripts', 'qore_scripts');
   ?>
   ```

### Method 2: Page Builder Integration

1. **Using Elementor:**
   - Import the HTML structure into Elementor sections
   - Copy CSS classes and styling
   - Use custom CSS section for the provided styles

2. **Using Gutenberg (Block Editor):**
   - Create custom blocks for each section
   - Use Custom HTML blocks for complex layouts
   - Add CSS via Customizer or theme files

### Method 3: Plugin-Based Approach

1. **Create a custom plugin:**
   ```php
   <?php
   /*
   Plugin Name: Qore Team Website
   Description: Complete website functionality for Qore Team
   Version: 1.0
   */

   function qore_enqueue_assets() {
       wp_enqueue_style('qore-style', plugin_dir_url(__FILE__) . 'css/style.css');
       wp_enqueue_script('qore-script', plugin_dir_url(__FILE__) . 'js/script.js', array('jquery'), '1.0.0', true);
   }
   add_action('wp_enqueue_scripts', 'qore_enqueue_assets');
   ?>
   ```

## Form Handling for WordPress

### Contact Form Integration

1. **Add AJAX handler in functions.php:**
   ```php
   function handle_contact_form() {
       check_ajax_referer('qore_nonce', 'nonce');
       
       $name = sanitize_text_field($_POST['name']);
       $email = sanitize_email($_POST['email']);
       $message = sanitize_textarea_field($_POST['message']);
       
       // Send email or save to database
       $to = 'info@qore.ae';
       $subject = 'New Contact Form Submission';
       $body = "Name: $name\nEmail: $email\nMessage: $message";
       
       wp_mail($to, $subject, $body);
       
       wp_die(json_encode(array('success' => true)));
   }
   add_action('wp_ajax_contact_form', 'handle_contact_form');
   add_action('wp_ajax_nopriv_contact_form', 'handle_contact_form');
   ```

2. **Update JavaScript to use WordPress AJAX:**
   ```javascript
   // The script.js already includes wpAjaxSubmit function
   // Just ensure WordPress AJAX variables are available
   ```

## Customization Options

### Colors and Branding
- Primary brand color: `#00FFD1` (defined in CSS variables)
- All colors are centralized in CSS custom properties
- Easy to modify via WordPress Customizer

### Content Management
- Company information in `mock.js` can be converted to WordPress options
- Services can be managed as custom post types
- Testimonials can be managed as custom post types
- Contact information can be stored in WordPress options

### SEO Optimization
- Add Yoast SEO or RankMath plugin
- Ensure proper heading hierarchy (H1, H2, H3)
- Add meta descriptions and schema markup
- Optimize images with alt tags

## Performance Optimization

1. **Image Optimization:**
   - Use WebP format for better compression
   - Implement lazy loading for background images
   - Consider using a CDN for image delivery

2. **CSS/JS Optimization:**
   - Minify CSS and JS files for production
   - Use WordPress caching plugins
   - Combine and compress assets

3. **Database Optimization:**
   - Use custom post types for dynamic content
   - Implement proper caching strategies
   - Optimize database queries

## Responsive Design

The website is fully responsive with breakpoints at:
- Mobile: 480px and below
- Tablet: 768px and below
- Desktop: 1200px and above

All components adapt gracefully to different screen sizes.

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- ES6 JavaScript features used

## Maintenance

1. **Regular Updates:**
   - Keep WordPress core updated
   - Update plugins and themes
   - Monitor site performance

2. **Content Updates:**
   - Services information
   - Contact details
   - Testimonials and case studies

3. **Security:**
   - Use security plugins
   - Regular backups
   - Monitor for malware

## Support

For technical support or customization requests, contact the development team or refer to WordPress documentation for theme development best practices.

## License

This code is provided for the Qore Team website project. Please ensure proper attribution and licensing for any external libraries or assets used.