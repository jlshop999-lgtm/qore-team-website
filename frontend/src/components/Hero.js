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
      className="dark-container" 
      style={{ 
        paddingTop: '160px', 
        paddingBottom: '100px',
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
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 className="display-huge" style={{ marginBottom: '32px' }}>
            {companyInfo.name}
          </h1>
          <p className="display-medium" style={{ marginBottom: '48px', color: 'var(--text-secondary)' }}>
            {companyInfo.tagline}
          </p>
          <p className="body-large" style={{ marginBottom: '60px', maxWidth: '600px', margin: '0 auto 60px' }}>
            Global business consultancy specializing in IT solutions, management consulting, and compliance services. 
            Founded in {companyInfo.founded} with {companyInfo.principalDirector.experience} of proven international expertise.
          </p>
          
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '80px' }}>
            <button className="btn-primary" onClick={scrollToContact}>
              Schedule Consultation <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={scrollToServices}>
              Our Services
            </button>
          </div>

          {/* Key Stats */}
          <div className="dark-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', padding: '60px 0 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                background: 'rgba(18, 18, 18, 0.8)', 
                padding: '24px', 
                marginBottom: '16px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Users size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2">22+ Years</h3>
              <p className="body-small">Global Experience</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                background: 'rgba(18, 18, 18, 0.8)', 
                padding: '24px', 
                marginBottom: '16px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Shield size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2">International</h3>
              <p className="body-small">Compliance Experts</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                background: 'rgba(18, 18, 18, 0.8)', 
                padding: '24px', 
                marginBottom: '16px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Zap size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2">Comprehensive</h3>
              <p className="body-small">Global IT & Business Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;