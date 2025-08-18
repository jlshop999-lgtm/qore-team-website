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
    <section id="home" className="dark-container" style={{ paddingTop: '160px', paddingBottom: '100px' }}>
      <div className="dark-content-container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 className="display-huge" style={{ marginBottom: '32px' }}>
            {companyInfo.name}
          </h1>
          <p className="display-medium" style={{ marginBottom: '48px', color: 'var(--text-secondary)' }}>
            {companyInfo.tagline}
          </p>
          <p className="body-large" style={{ marginBottom: '60px', maxWidth: '600px', margin: '0 auto 60px' }}>
            Leading UAE freezone consultancy specializing in business management, IT solutions, and compliance services. 
            Founded in {companyInfo.founded} with {companyInfo.principalDirector.experience} of proven expertise.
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
              <div style={{ background: 'var(--bg-secondary)', padding: '24px', marginBottom: '16px' }}>
                <Users size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2">22+ Years</h3>
              <p className="body-small">Industry Experience</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: 'var(--bg-secondary)', padding: '24px', marginBottom: '16px' }}>
                <Shield size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2">UAE Freezone</h3>
              <p className="body-small">Compliance Experts</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: 'var(--bg-secondary)', padding: '24px', marginBottom: '16px' }}>
                <Zap size={32} color="var(--brand-primary)" style={{ margin: '0 auto' }} />
              </div>
              <h3 className="heading-2">Comprehensive</h3>
              <p className="body-small">IT & Business Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;