import React from 'react';
import { Building2, UserCheck, Monitor, Shield, FileCheck, ArrowRight } from 'lucide-react';
import { services } from '../mock';

const Services = () => {
  const iconMap = {
    1: Building2, // Business Management
    2: UserCheck, // Outsourced Director
    3: Monitor,   // IT Assessment
    4: Shield,    // Cyber Security
    5: FileCheck  // Compliance
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="dark-container" style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      <div className="dark-content-container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="display-large" style={{ marginBottom: '24px' }}>
            Our Services
          </h2>
          <p className="body-large" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Comprehensive consultancy services designed to enhance your company's performance and compliance in the UAE market.
          </p>
        </div>

        <div className="dark-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
          {services.map((service) => {
            const IconComponent = iconMap[service.id];
            return (
              <div key={service.id} className="service-card dark-hover">
                <div style={{ marginBottom: '24px' }}>
                  <IconComponent size={48} color="var(--brand-primary)" />
                </div>
                
                <h3 className="heading-1" style={{ marginBottom: '16px' }}>
                  {service.title}
                </h3>
                
                <p className="body-medium" style={{ marginBottom: '24px' }}>
                  {service.description}
                </p>
                
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '32px' }}>
                  {service.features.map((feature, index) => (
                    <li key={index} style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '4px', height: '4px', background: 'var(--brand-primary)', borderRadius: '50%' }}></div>
                      <span className="body-small">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="btn-secondary" onClick={scrollToContact}>
                  Learn More <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;