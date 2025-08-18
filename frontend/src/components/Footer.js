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

      <div className="dark-container section-padding-small" style={{ position: 'relative', zIndex: 2 }}>
        <div className="dark-content-container">
          <div className="dark-grid grid-4 mb-48">
            {/* Company Info with Logo */}
            <div>
              <div className="mb-24">
                <Logo size={48} />
              </div>
              <p className="body-medium mb-24">
                We enhance your company core through comprehensive IT and management consultancy services across global markets.
              </p>
              <div className="flex flex-col gap-12">
                <div className="flex gap-12" style={{ 
                  padding: '12px',
                  background: 'rgba(0, 255, 209, 0.05)',
                  borderRadius: '4px'
                }}>
                  <Mail size={16} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span className="body-small">{contactInfo.email}</span>
                </div>
                <div className="flex gap-12" style={{ 
                  padding: '12px',
                  background: 'rgba(0, 255, 209, 0.05)',
                  borderRadius: '4px'
                }}>
                  <Phone size={16} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span className="body-small">{contactInfo.phone}</span>
                </div>
                <div className="flex gap-12" style={{ 
                  padding: '12px',
                  background: 'rgba(0, 255, 209, 0.05)',
                  borderRadius: '4px'
                }}>
                  <MapPin size={16} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span className="body-small">{contactInfo.address}</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="heading-3 mb-24" style={{ color: 'var(--brand-primary)' }}>
                Our Services
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }} className="flex flex-col gap-12">
                {services.map((service) => (
                  <li key={service.id}>
                    <button
                      onClick={() => scrollToSection('#services')}
                      className="body-small smooth-transition text-left"
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'var(--text-secondary)', 
                        cursor: 'pointer',
                        padding: '8px 0',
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
              <h4 className="heading-3 mb-24" style={{ color: 'var(--brand-primary)' }}>
                Quick Links
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }} className="flex flex-col gap-12">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'About Us', href: '#about' },
                  { name: 'Services', href: '#services' },
                  { name: 'Contact', href: '#contact' }
                ].map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="body-small smooth-transition text-left"
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'var(--text-secondary)', 
                        cursor: 'pointer',
                        padding: '8px 0',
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
              <h4 className="heading-3 mb-24" style={{ color: 'var(--brand-primary)' }}>
                Business Hours
              </h4>
              <div style={{
                background: 'rgba(0, 255, 209, 0.05)',
                padding: '20px',
                borderRadius: '4px',
                border: '1px solid rgba(0, 255, 209, 0.1)',
              }} className="mb-24">
                <p className="body-small mb-12" style={{ fontWeight: 500 }}>
                  {contactInfo.hours}
                </p>
                <p className="body-small" style={{ color: 'var(--text-muted)' }}>
                  Friday & Saturday: Closed
                </p>
              </div>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary w-full"
                style={{ fontSize: '14px', padding: '12px 20px', minHeight: '44px' }}
              >
                Schedule Meeting <ExternalLink size={14} />
              </button>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-between flex-wrap gap-16" style={{ 
            borderTop: '1px solid var(--border-subtle)', 
            paddingTop: '24px'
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