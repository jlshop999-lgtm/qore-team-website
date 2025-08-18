import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { contactInfo, services } from '../mock';

const Footer = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="dark-full-container" style={{ paddingTop: '60px', paddingBottom: '40px' }}>
        <div className="dark-content-container">
          <div className="dark-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
            {/* Company Info */}
            <div>
              <h3 className="heading-2" style={{ marginBottom: '24px', color: 'var(--brand-primary)' }}>
                Qore Team
              </h3>
              <p className="body-medium" style={{ marginBottom: '24px' }}>
                We enhance your company core through comprehensive IT and management consultancy services in the UAE freezone market.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={16} color="var(--brand-primary)" />
                  <span className="body-small">{contactInfo.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone size={16} color="var(--brand-primary)" />
                  <span className="body-small">{contactInfo.phone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={16} color="var(--brand-primary)" />
                  <span className="body-small">{contactInfo.address}</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="heading-3" style={{ marginBottom: '24px' }}>
                Our Services
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {services.map((service) => (
                  <li key={service.id}>
                    <button
                      onClick={() => scrollToSection('#services')}
                      className="body-small"
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'var(--text-secondary)', 
                        cursor: 'pointer',
                        textAlign: 'left',
                        padding: 0,
                        transition: 'color 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.color = 'var(--brand-primary)'}
                      onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="heading-3" style={{ marginBottom: '24px' }}>
                Quick Links
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li>
                  <button
                    onClick={() => scrollToSection('#home')}
                    className="body-small"
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'var(--text-secondary)', 
                      cursor: 'pointer',
                      textAlign: 'left',
                      padding: 0,
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--brand-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('#about')}
                    className="body-small"
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'var(--text-secondary)', 
                      cursor: 'pointer',
                      textAlign: 'left',
                      padding: 0,
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--brand-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('#contact')}
                    className="body-small"
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'var(--text-secondary)', 
                      cursor: 'pointer',
                      textAlign: 'left',
                      padding: 0,
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--brand-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Business Hours */}
            <div>
              <h4 className="heading-3" style={{ marginBottom: '24px' }}>
                Business Hours
              </h4>
              <p className="body-small" style={{ marginBottom: '16px' }}>
                {contactInfo.hours}
              </p>
              <p className="body-small" style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                Friday & Saturday: Closed
              </p>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-secondary"
                style={{ fontSize: '14px', padding: '10px 16px', minHeight: '40px' }}
              >
                Schedule Meeting <ExternalLink size={14} />
              </button>
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={{ 
            borderTop: '1px solid var(--border-subtle)', 
            paddingTop: '24px', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <p className="body-small" style={{ color: 'var(--text-muted)' }}>
              © 2025 Qore Team. All rights reserved.
            </p>
            <p className="body-small" style={{ color: 'var(--text-muted)' }}>
              UAE Freezone Business Consultancy | IT Solutions | Compliance Services
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;