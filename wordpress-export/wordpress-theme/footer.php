<?php
/**
 * The template for displaying the footer
 *
 * @package QoreTeam
 */
?>

    <!-- Footer -->
    <footer id="colophon" class="footer site-footer">
        <div class="dark-container section-padding-small">
            <div class="dark-content-container">
                <div class="dark-grid grid-4 mb-48">
                    <!-- Company Info -->
                    <div class="footer-column">
                        <div class="logo-container mb-24">
                            <svg width="48" height="48" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 2L32 9V23L20 30L8 23V9L20 2Z" stroke="var(--brand-primary)" stroke-width="2" fill="transparent"/>
                                <circle cx="20" cy="16" r="6" fill="var(--brand-primary)" opacity="0.8"/>
                                <path d="M14 16H26M20 10V22" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
                                <rect x="18" y="28" width="4" height="8" fill="var(--brand-primary)" opacity="0.6"/>
                            </svg>
                            <div class="logo-text">
                                <span class="logo-primary"><?php echo esc_html(get_theme_mod('qore_company_name', 'QORE')); ?></span>
                                <span class="logo-secondary"><?php _e('TEAM', 'qore-team'); ?></span>
                            </div>
                        </div>
                        <p class="body-medium mb-24">
                            <?php _e('We enhance your company core through comprehensive IT and management consultancy services across global markets.', 'qore-team'); ?>
                        </p>
                        <div class="contact-info">
                            <div class="contact-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                    <polyline points="22,6 12,13 2,6"/>
                                </svg>
                                <span class="body-small"><?php echo esc_html(get_theme_mod('qore_email', 'info@qore.ae')); ?></span>
                            </div>
                            <div class="contact-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                                </svg>
                                <span class="body-small"><?php echo esc_html(get_theme_mod('qore_phone', '+971 7 204 2000')); ?></span>
                            </div>
                            <div class="contact-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" stroke-width="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                    <circle cx="12" cy="10" r="3"/>
                                </svg>
                                <span class="body-small"><?php echo esc_html(get_theme_mod('qore_address', 'Al Shohada Road Al Hamra Industrial Zone - FZ - Ras Al Khaimah - UAE')); ?></span>
                            </div>
                        </div>
                    </div>

                    <!-- Services -->
                    <div class="footer-column">
                        <h4 class="heading-3 mb-24 brand-text"><?php _e('Our Services', 'qore-team'); ?></h4>
                        <ul class="footer-links">
                            <?php
                            $services = qore_get_services();
                            foreach ($services as $service) : ?>
                            <li><a href="#services"><?php echo esc_html($service['title']); ?></a></li>
                            <?php endforeach; ?>
                        </ul>
                    </div>

                    <!-- Quick Links -->
                    <div class="footer-column">
                        <h4 class="heading-3 mb-24 brand-text"><?php _e('Quick Links', 'qore-team'); ?></h4>
                        <?php
                        wp_nav_menu(array(
                            'theme_location' => 'footer',
                            'menu_class' => 'footer-links',
                            'container' => false,
                            'fallback_cb' => 'qore_default_footer_menu',
                        ));
                        ?>
                    </div>

                    <!-- Business Hours -->
                    <div class="footer-column">
                        <h4 class="heading-3 mb-24 brand-text"><?php _e('Business Hours', 'qore-team'); ?></h4>
                        <div class="business-hours mb-24">
                            <p class="body-small mb-12" style="font-weight: 500;">
                                <?php _e('Monday - Friday: 9:00 AM - 6:00 PM (UTC)', 'qore-team'); ?>
                            </p>
                            <p class="body-small text-muted"><?php _e('Friday & Saturday: Closed', 'qore-team'); ?></p>
                        </div>
                        <a href="#contact" class="btn-primary w-full schedule-btn">
                            <?php _e('Schedule Meeting', 'qore-team'); ?>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                                <polyline points="15,3 21,3 21,9"/>
                                <line x1="10" y1="14" x2="21" y2="3"/>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- Bottom Bar -->
                <div class="footer-bottom">
                    <p class="body-small text-muted">
                        <?php printf(__('© %s Qore Team. All rights reserved. | Designed with precision for global business excellence.', 'qore-team'), date('Y')); ?>
                    </p>
                    <p class="body-small brand-text" style="font-weight: 500;">
                        <?php _e('Global Business Consultancy | IT Solutions | International Compliance Services', 'qore-team'); ?>
                    </p>
                </div>
            </div>
        </div>
    </footer><!-- #colophon -->

</div><!-- #page -->

<?php wp_footer(); ?>

</body>
</html>

<?php
/**
 * Default footer menu fallback
 */
function qore_default_footer_menu() {
    ?>
    <ul class="footer-links">
        <li><a href="#home"><?php _e('Home', 'qore-team'); ?></a></li>
        <li><a href="#about"><?php _e('About Us', 'qore-team'); ?></a></li>
        <li><a href="#services"><?php _e('Services', 'qore-team'); ?></a></li>
        <li><a href="#contact"><?php _e('Contact', 'qore-team'); ?></a></li>
    </ul>
    <?php
}
?>