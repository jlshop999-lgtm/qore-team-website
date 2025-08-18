import React from 'react';
import { ArrowRight, Shield, Users, Zap } from 'lucide-react';
import { companyInfo } from '../mock';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="dark-container section-padding" 
      style={{ 
        paddingTop: '160px',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative'
      }}
    >
      {/* Overlay pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 25% 25%, rgba(0, 255, 209, 0.05) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, rgba(0, 255, 209, 0.03) 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }}></div>

      <div className="dark-content-container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="text-center max-w-800 mx-auto">
          <h1 className="display-huge mb-32">
            {companyInfo.name}
          </h1>
          <p className="display-medium mb-48" style={{ color: 'var(--text-secondary)' }}>
            {companyInfo.tagline}
          </p>
          <p className="body-large mb-64 max-w-600 mx-auto">
            Global business consultancy specializing in IT solutions, management consulting, and compliance services. 
            Founded in {companyInfo.founded} with {companyInfo.principalDirector.experience} of proven international expertise.
          </p>
          
          <div className="flex flex-center flex-wrap gap-24 mb-80">
            <button className="btn-primary" onClick={scrollToContact}>
              Schedule Consultation <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={scrollToServices}>
              Our Services
            </button>
          </div>

          {/* Key Stats */}
          <div className="dark-grid grid-3" style={{ paddingTop: '60px' }}>
            <div className="text-center">
              <div className="glass-card mb-16">
                <Users size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2 mb-8">22+ Years</h3>
              <p className="body-small">Global Experience</p>
            </div>
            
            <div className="text-center">
              <div className="glass-card mb-16">
                <Shield size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2 mb-8">International</h3>
              <p className="body-small">Compliance Experts</p>
            </div>
            
            <div className="text-center">
              <div className="glass-card mb-16">
                <Zap size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2 mb-8">Comprehensive</h3>
              <p className="body-small">Global IT & Business Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;