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
    1: 'https://images.unsplash.com/photo-1565688527174-775059ac429c', // Business meeting
    2: 'https://images.unsplash.com/flagged/photo-1551135049-83f3419ef05c', // Business consultation
    3: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg', // Network/tech
    4: 'https://images.unsplash.com/photo-1606606767399-01e271823a2e', // Cybersecurity matrix
    5: 'https://images.unsplash.com/photo-1740933084056-078fac872bff' // Modern conference room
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
            const backgroundImage = backgroundImages[service.id];
            
            return (
              <div key={service.id} className="service-card dark-hover" style={{
                backgroundImage: `linear-gradient(rgba(18, 18, 18, 0.95), rgba(18, 18, 18, 0.9)), url("${backgroundImage}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative',
                overflow: 'hidden'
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

                <div style={{ position: 'relative', zIndex: 2 }}>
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;