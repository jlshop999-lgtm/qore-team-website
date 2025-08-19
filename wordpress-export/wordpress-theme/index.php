<?php
/**
 * The main template file for Qore Team theme
 *
 * @package QoreTeam
 */

get_header(); ?>

<main id="main" class="site-main">
    
    <!-- Hero Section -->
    <section id="home" class="dark-container section-padding hero-section">
        <div class="dark-content-container">
            <div class="text-center max-w-800 mx-auto">
                <h1 class="display-huge mb-32"><?php echo get_theme_mod('qore_company_name', 'Qore Team'); ?></h1>
                <p class="display-medium mb-48 text-secondary"><?php echo get_theme_mod('qore_tagline', 'We enhance your company core'); ?></p>
                <p class="body-large mb-64 max-w-600 mx-auto">
                    <?php echo get_theme_mod('qore_hero_description', 'Global business consultancy specializing in IT solutions, management consulting, and compliance services. Founded in 2025 with 22+ years of proven international expertise.'); ?>
                </p>
                
                <div class="flex flex-center flex-wrap gap-24 mb-80">
                    <a href="#contact" class="btn-primary">
                        <?php _e('Schedule Consultation', 'qore-team'); ?>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                    </a>
                    <a href="#services" class="btn-secondary"><?php _e('Our Services', 'qore-team'); ?></a>
                </div>

                <!-- Key Stats -->
                <div class="dark-grid grid-3">
                    <div class="text-center">
                        <div class="glass-card mb-16">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                                <circle cx="9" cy="7" r="4"/>
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>
                        <h3 class="heading-2 mb-8"><?php _e('22+ Years', 'qore-team'); ?></h3>
                        <p class="body-small"><?php _e('Global Experience', 'qore-team'); ?></p>
                    </div>
                    
                    <div class="text-center">
                        <div class="glass-card mb-16">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2">
                                <path d="M9 12l2 2 4-4"/>
                                <path d="M21 12c.552 0 1-.449 1-1V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v5c0 .551.448 1 1 1"/>
                                <path d="M3 12v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6"/>
                            </svg>
                        </div>
                        <h3 class="heading-2 mb-8"><?php _e('International', 'qore-team'); ?></h3>
                        <p class="body-small"><?php _e('Compliance Experts', 'qore-team'); ?></p>
                    </div>
                    
                    <div class="text-center">
                        <div class="glass-card mb-16">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                            </svg>
                        </div>
                        <h3 class="heading-2 mb-8"><?php _e('Comprehensive', 'qore-team'); ?></h3>
                        <p class="body-small"><?php _e('Global IT & Business Solutions', 'qore-team'); ?></p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="dark-container section-padding">
        <div class="dark-content-container">
            <div class="text-center mb-80">
                <h2 class="display-large mb-24"><?php _e('Our Global Services', 'qore-team'); ?></h2>
                <p class="body-large max-w-600 mx-auto">
                    <?php _e('Comprehensive consultancy services designed to enhance your company\'s performance and compliance across international markets.', 'qore-team'); ?>
                </p>
            </div>

            <div class="dark-grid grid-2">
                <?php
                // Get services from custom post type or customizer
                $services = qore_get_services();
                foreach ($services as $service) : ?>
                <div class="service-card hover-lift">
                    <div class="service-icon mb-24">
                        <?php echo $service['icon']; ?>
                    </div>
                    <h3 class="heading-1 mb-16"><?php echo esc_html($service['title']); ?></h3>
                    <p class="body-medium mb-24"><?php echo esc_html($service['description']); ?></p>
                    <ul class="service-features mb-32">
                        <?php foreach ($service['features'] as $feature) : ?>
                        <li><?php echo esc_html($feature); ?></li>
                        <?php endforeach; ?>
                    </ul>
                    <a href="#contact" class="btn-secondary">
                        <?php _e('Learn More', 'qore-team'); ?>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                    </a>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="dark-container section-padding about-section">
        <div class="dark-content-container">
            <div class="text-center mb-80">
                <h2 class="display-large mb-24"><?php _e('About Qore Team', 'qore-team'); ?></h2>
                <p class="body-large max-w-600 mx-auto">
                    <?php echo get_theme_mod('qore_about_description', 'Global business consultancy specializing in IT solutions, management consulting, and compliance services across international markets.'); ?>
                </p>
            </div>

            <div class="mb-80">
                <div class="dark-grid grid-2">
                    <div class="glass-card">
                        <h3 class="display-medium mb-24"><?php _e('Founded in 2025', 'qore-team'); ?></h3>
                        <div class="about-content">
                            <?php 
                            $about_content = get_theme_mod('qore_about_content', 'Qore Team was established to bridge the gap between traditional business management and modern IT solutions across global markets. Our mission is to empower international businesses with comprehensive consultancy services that drive growth and ensure compliance worldwide.');
                            echo wpautop($about_content);
                            ?>
                        </div>
                    </div>
                    
                    <div class="dark-grid grid-2">
                        <?php
                        $features = qore_get_company_features();
                        foreach ($features as $feature) : ?>
                        <div class="glass-card text-center">
                            <?php echo $feature['icon']; ?>
                            <h4 class="heading-3 mb-8"><?php echo esc_html($feature['title']); ?></h4>
                            <p class="body-small"><?php echo esc_html($feature['description']); ?></p>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>

            <!-- Testimonials -->
            <div>
                <h3 class="display-medium text-center mb-64"><?php _e('What Our Global Clients Say', 'qore-team'); ?></h3>
                
                <div class="dark-grid grid-3">
                    <?php
                    $testimonials = qore_get_testimonials();
                    foreach ($testimonials as $testimonial) : ?>
                    <div class="testimonial-card">
                        <p class="body-medium mb-24" style="font-style: italic;">
                            "<?php echo esc_html($testimonial['content']); ?>"
                        </p>
                        <div>
                            <h4 class="heading-3 mb-8"><?php echo esc_html($testimonial['name']); ?></h4>
                            <p class="body-small brand-text"><?php echo esc_html($testimonial['company']); ?></p>
                        </div>
                    </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="dark-container section-padding contact-section">
        <div class="dark-content-container">
            <div class="text-center mb-80">
                <h2 class="display-large mb-24"><?php _e('Get In Touch', 'qore-team'); ?></h2>
                <p class="body-large max-w-600 mx-auto">
                    <?php _e('Ready to enhance your company\'s core? Contact us today for a consultation and discover how we can help your business thrive globally.', 'qore-team'); ?>
                </p>
            </div>

            <div class="dark-grid grid-2">
                <!-- Contact Information -->
                <div>
                    <h3 class="heading-1 mb-32"><?php _e('Contact Information', 'qore-team'); ?></h3>
                    
                    <div class="mb-32">
                        <?php
                        $contact_info = qore_get_contact_info();
                        foreach ($contact_info as $info) : ?>
                        <div class="glass-card mb-24 flex gap-16">
                            <?php echo $info['icon']; ?>
                            <div>
                                <h4 class="heading-3 mb-8"><?php echo esc_html($info['label']); ?></h4>
                                <p class="body-medium"><?php echo wp_kses_post($info['value']); ?></p>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- Contact Form -->
                <div class="glass-card">
                    <h3 class="heading-1 mb-32 flex gap-12">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        </svg>
                        <?php _e('Send Message', 'qore-team'); ?>
                    </h3>
                    
                    <?php echo qore_contact_form(); ?>
                </div>
            </div>
        </div>
    </section>

</main><!-- #main -->

<?php
get_footer();
?>