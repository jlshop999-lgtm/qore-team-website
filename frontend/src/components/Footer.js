import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import Logo from './Logo';
import { contactInfo, services } from '../mock';

const Footer = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ 
      background: 'var(--bg-secondary)', 
      borderTop: '1px solid var(--border-subtle)',
      position: 'relative'
    }}>
      {/* Subtle background pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 10% 20%, rgba(0, 255, 209, 0.02) 0%, transparent 50%),
          radial-gradient(circle at 90% 80%, rgba(0, 255, 209, 0.01) 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }}></div>

      <div className="dark-full-container" style={{ paddingTop: '60px', paddingBottom: '40px', position: 'relative', zIndex: 2 }}>
        <div className="dark-content-container">
          <div className="dark-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
            {/* Company Info with Logo */}
            <div>
              <div style={{ marginBottom: '24px' }}>
                <Logo size={48} />
              </div>
              <p className="body-medium" style={{ marginBottom: '24px' }}>
                We enhance your company core through comprehensive IT and management consultancy services across global markets.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  padding: '8px',
                  background: 'rgba(0, 255, 209, 0.05)',
                  borderRadius: '4px'
                }}>
                  <Mail size={16} color="var(--brand-primary)" />
                  <span className="body-small">{contactInfo.email}</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  padding: '8px',
                  background: 'rgba(0, 255, 209, 0.05)',
                  borderRadius: '4px'
                }}>
                  <Phone size={16} color="var(--brand-primary)" />
                  <span className="body-small">{contactInfo.phone}</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  padding: '8px',
                  background: 'rgba(0, 255, 209, 0.05)',
                  borderRadius: '4px'
                }}>
                  <MapPin size={16} color="var(--brand-primary)" />
                  <span className="body-small">{contactInfo.address}</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="heading-3" style={{ marginBottom: '24px', color: 'var(--brand-primary)' }}>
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
                        padding: '8px 0',
                        transition: 'all 0.3s ease',
                        position: 'relative'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.color = 'var(--brand-primary)';
                        e.target.style.paddingLeft = '8px';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = 'var(--text-secondary)';
                        e.target.style.paddingLeft = '0';
                      }}
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="heading-3" style={{ marginBottom: '24px', color: 'var(--brand-primary)' }}>
                Quick Links
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'About Us', href: '#about' },
                  { name: 'Services', href: '#services' },
                  { name: 'Contact', href: '#contact' }
                ].map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="body-small"
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'var(--text-secondary)', 
                        cursor: 'pointer',
                        textAlign: 'left',
                        padding: '8px 0',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.color = 'var(--brand-primary)';
                        e.target.style.paddingLeft = '8px';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = 'var(--text-secondary)';
                        e.target.style.paddingLeft = '0';
                      }}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Hours & CTA */}
            <div>
              <h4 className="heading-3" style={{ marginBottom: '24px', color: 'var(--brand-primary)' }}>
                Business Hours
              </h4>
              <div style={{
                background: 'rgba(0, 255, 209, 0.05)',
                padding: '20px',
                borderRadius: '4px',
                border: '1px solid rgba(0, 255, 209, 0.1)',
                marginBottom: '24px'
              }}>
                <p className="body-small" style={{ marginBottom: '12px', fontWeight: 500 }}>
                  {contactInfo.hours}
                </p>
                <p className="body-small" style={{ color: 'var(--text-muted)' }}>
                  Friday & Saturday: Closed
                </p>
              </div>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary"
                style={{ fontSize: '14px', padding: '12px 20px', minHeight: '44px', width: '100%' }}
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
              © 2025 Qore Team. All rights reserved. | Designed with precision for global business excellence.
            </p>
            <p className="body-small" style={{ color: 'var(--brand-primary)', fontWeight: 500 }}>
              Global Business Consultancy | IT Solutions | International Compliance Services
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;