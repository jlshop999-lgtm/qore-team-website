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

  const backgroundImages = {
    1: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d', // Global business meeting
    2: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43', // International boardroom
    3: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0', // Global technology network
    4: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de', // Cybersecurity global network
    5: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40' // International compliance/documents
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="dark-container section-padding">
      <div className="dark-content-container">
        <div className="text-center mb-80">
          <h2 className="display-large mb-24">
            Our Global Services
          </h2>
          <p className="body-large max-w-600 mx-auto">
            Comprehensive consultancy services designed to enhance your company's performance and compliance across international markets.
          </p>
        </div>

        <div className="dark-grid grid-2">
          {services.map((service) => {
            const IconComponent = iconMap[service.id];
            const backgroundImage = backgroundImages[service.id];
            
            return (
              <div key={service.id} className="service-card hover-lift" style={{
                backgroundImage: `linear-gradient(rgba(18, 18, 18, 0.95), rgba(18, 18, 18, 0.9)), url("${backgroundImage}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative',
                overflow: 'hidden',
                minHeight: '400px',
                display: 'flex',
                flexDirection: 'column'
              }}>
                {/* Subtle pattern overlay */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundImage: `radial-gradient(circle at 20% 80%, rgba(0, 255, 209, 0.03) 0%, transparent 50%)`,
                  pointerEvents: 'none'
                }}></div>

                <div style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div className="mb-24">
                    <IconComponent size={48} color="var(--brand-primary)" />
                  </div>
                  
                  <h3 className="heading-1 mb-16">
                    {service.title}
                  </h3>
                  
                  <p className="body-medium mb-24" style={{ flex: 1 }}>
                    {service.description}
                  </p>
                  
                  <ul style={{ listStyle: 'none', padding: 0, marginBottom: '32px' }}>
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex gap-8 mb-8">
                        <div style={{ 
                          width: '4px', 
                          height: '4px', 
                          background: 'var(--brand-primary)', 
                          borderRadius: '50%',
                          marginTop: '8px',
                          flexShrink: 0
                        }}></div>
                        <span className="body-small">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className="btn-secondary" onClick={scrollToContact} style={{ marginTop: 'auto' }}>
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;