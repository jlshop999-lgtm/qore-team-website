<?php
/**
 * The header for Qore Team theme
 *
 * @package QoreTeam
 */
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    
    <!-- Header -->
    <header id="masthead" class="dark-header site-header">
        <div class="logo-container">
            <?php if (has_custom_logo()) : ?>
                <div class="site-logo">
                    <?php the_custom_logo(); ?>
                </div>
            <?php else : ?>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 2L32 9V23L20 30L8 23V9L20 2Z" stroke="var(--brand-primary)" stroke-width="2" fill="transparent"/>
                    <circle cx="20" cy="16" r="6" fill="var(--brand-primary)" opacity="0.8"/>
                    <path d="M14 16H26M20 10V22" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
                    <rect x="18" y="28" width="4" height="8" fill="var(--brand-primary)" opacity="0.6"/>
                </svg>
                <div class="logo-text">
                    <span class="logo-primary"><?php echo esc_html(get_theme_mod('qore_company_name', 'QORE')); ?></span>
                    <span class="logo-secondary"><?php _e('TEAM', 'qore-team'); ?></span>
                </div>
            <?php endif; ?>
        </div>
        
        <nav id="site-navigation" class="dark-nav main-navigation">
            <?php
            wp_nav_menu(array(
                'theme_location' => 'primary',
                'menu_id' => 'primary-menu',
                'menu_class' => 'nav-menu',
                'container' => false,
                'fallback_cb' => 'qore_default_menu',
            ));
            ?>
            <a href="#contact" class="btn-primary nav-cta">
                <?php _e('Get Started', 'qore-team'); ?>
            </a>
        </nav><!-- #site-navigation -->
        
        <div class="mobile-menu-toggle" aria-label="<?php _e('Toggle mobile menu', 'qore-team'); ?>" role="button" tabindex="0">
            <span></span>
            <span></span>
            <span></span>
        </div>
        
    </header><!-- #masthead -->

<?php
/**
 * Default menu fallback
 */
function qore_default_menu() {
    ?>
    <ul class="nav-menu">
        <li><a href="#home" class="dark-nav-link"><?php _e('Home', 'qore-team'); ?></a></li>
        <li><a href="#services" class="dark-nav-link"><?php _e('Services', 'qore-team'); ?></a></li>
        <li><a href="#about" class="dark-nav-link"><?php _e('About', 'qore-team'); ?></a></li>
        <li><a href="#contact" class="dark-nav-link"><?php _e('Contact', 'qore-team'); ?></a></li>
    </ul>
    <?php
}
?>