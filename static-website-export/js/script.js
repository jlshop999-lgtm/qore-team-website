// Qore Team Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSmoothScrolling();
    initActiveNavigation();
    initContactForm();
    initAnimations();
    initParallax();
    initScrollEffects();
});

// Mobile menu functionality
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.dark-nav');
    
    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', function() {
            nav.classList.toggle('mobile-active');
            mobileToggle.classList.toggle('active');
        });

        // Close menu when clicking nav links
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !mobileToggle.contains(e.target)) {
                nav.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
            }
        });
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.dark-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active navigation link highlighting
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.dark-nav-link');

    function highlightActiveLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos <= bottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveLink);
    highlightActiveLink(); // Initial call
}

// Contact form handling
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.classList.add('btn-loading');
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission (replace with actual endpoint)
            simulateFormSubmission(data)
                .then(response => {
                    if (response.success) {
                        showNotification('Thank you for your message! We will get back to you within 24 hours.', 'success');
                        this.reset();
                    } else {
                        showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
                    }
                })
                .catch(error => {
                    console.error('Form submission error:', error);
                    showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
                })
                .finally(() => {
                    // Reset button state
                    submitBtn.classList.remove('btn-loading');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                });
        });
    }
}

// Simulate form submission (replace with actual backend endpoint)
function simulateFormSubmission(data) {
    return new Promise((resolve) => {
        // Log form data for demonstration
        console.log('Form submitted with data:', data);
        
        // Create mailto link as fallback
        const mailtoLink = createMailtoLink(data);
        
        setTimeout(() => {
            // Open mailto link
            window.location.href = mailtoLink;
            resolve({ success: true });
        }, 1500);
    });
}

// Create mailto link from form data
function createMailtoLink(data) {
    const subject = encodeURIComponent('New Contact Form Submission - Qore Team');
    const body = encodeURIComponent(`
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Company: ${data.company || 'Not provided'}
Service Interest: ${data.service || 'Not specified'}

Message:
${data.message}
    `);
    
    return `mailto:info@qore.ae?subject=${subject}&body=${body}`;
}

// Show notification messages
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--brand-primary)' : '#ff4444'};
        color: ${type === 'success' ? '#000000' : '#ffffff'};
        padding: 16px 24px;
        border-radius: 0px;
        font-size: 14px;
        font-weight: 500;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Initialize scroll animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .glass-card, .testimonial-card');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Header background on scroll
function initScrollEffects() {
    const header = document.querySelector('.dark-header');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.backgroundColor = 'var(--bg-primary)';
            header.style.backdropFilter = 'blur(10px)';
        }
    }

    window.addEventListener('scroll', throttle(handleScroll, 16));
}

// Parallax effect for background images
function initParallax() {
    function parallaxScroll() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-section, .about-section, .contact-section');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.backgroundPosition = `center ${yPos}px`;
        });
    }

    // Throttle parallax for better performance
    window.addEventListener('scroll', throttle(parallaxScroll, 16));
}

// Service card hover effects
function initServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 60px rgba(0, 255, 209, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
}

// Utility function to throttle events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Utility function to debounce events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Get current year for copyright
function getCurrentYear() {
    return new Date().getFullYear();
}

// Initialize service card effects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initServiceCardEffects();
    
    // Update copyright year if element exists
    const copyrightYear = document.querySelector('.copyright-year');
    if (copyrightYear) {
        copyrightYear.textContent = getCurrentYear();
    }
});

// Handle window resize events
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on resize
    const nav = document.querySelector('.dark-nav');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    
    if (window.innerWidth > 768) {
        nav.classList.remove('mobile-active');
        mobileToggle.classList.remove('active');
    }
}, 250));

// Prevent animations on page load
window.addEventListener('load', function() {
    document.body.classList.remove('preload');
});

// Add preload class to prevent animations on page load
document.documentElement.classList.add('preload');

// Export functions for potential external use
window.QoreTeam = {
    scrollToTop,
    showNotification,
    getCurrentYear,
    throttle,
    debounce
};

// Console message for developers
console.log('%cQore Team Website', 'color: #00FFD1; font-size: 24px; font-weight: bold;');
console.log('%cWe enhance your company core', 'color: #ffffff; font-size: 14px;');
console.log('%cFor technical inquiries: info@qore.ae', 'color: #4D4D4D; font-size: 12px;');