import React from 'react';
import { Award, Target, Users2, TrendingUp } from 'lucide-react';
import { companyInfo, testimonials } from '../mock';

const About = () => {
  return (
    <section 
      id="about" 
      className="dark-container" 
      style={{ 
        paddingTop: '100px', 
        paddingBottom: '100px',
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.9)), 
          url("https://images.unsplash.com/photo-1497366216548-37526070297c")
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="dark-content-container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="display-large" style={{ marginBottom: '24px' }}>
            About Qore Team
          </h2>
          <p className="body-large" style={{ maxWidth: '600px', margin: '0 auto' }}>
            {companyInfo.description}
          </p>
        </div>

        {/* Company Story */}
        <div style={{ marginBottom: '80px' }}>
          <div className="dark-grid" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '60px' }}>
            <div style={{
              background: 'rgba(18, 18, 18, 0.9)',
              padding: '40px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h3 className="display-medium" style={{ marginBottom: '24px' }}>
                Founded in {companyInfo.founded}
              </h3>
              <p className="body-medium" style={{ marginBottom: '32px' }}>
                Qore Team was established to bridge the gap between traditional business management and modern IT solutions across global markets. 
                Our mission is to empower international businesses with comprehensive consultancy services that drive growth and ensure compliance worldwide.
              </p>
              <p className="body-medium" style={{ marginBottom: '32px' }}>
                With our principal director bringing over {companyInfo.principalDirector.experience} in {companyInfo.principalDirector.expertise}, 
                we understand the unique challenges businesses face in the rapidly evolving global marketplace.
              </p>
            </div>
            
            <div className="dark-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div style={{ 
                background: 'rgba(18, 18, 18, 0.9)', 
                padding: '32px', 
                textAlign: 'center',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Award size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3">Expert Leadership</h4>
                <p className="body-small">22+ years of global experience</p>
              </div>
              
              <div style={{ 
                background: 'rgba(18, 18, 18, 0.9)', 
                padding: '32px', 
                textAlign: 'center',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Target size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3">Globally Focused</h4>
                <p className="body-small">International market expertise</p>
              </div>
              
              <div style={{ 
                background: 'rgba(18, 18, 18, 0.9)', 
                padding: '32px', 
                textAlign: 'center',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Users2 size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3">Client-Centric</h4>
                <p className="body-small">Tailored solutions for global businesses</p>
              </div>
              
              <div style={{ 
                background: 'rgba(18, 18, 18, 0.9)', 
                padding: '32px', 
                textAlign: 'center',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <TrendingUp size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3">Growth Oriented</h4>
                <p className="body-small">Strategies that scale internationally</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="display-medium" style={{ textAlign: 'center', marginBottom: '60px' }}>
            What Our Global Clients Say
          </h3>
          
          <div className="dark-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card" style={{
                background: 'rgba(18, 18, 18, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <p className="body-medium" style={{ marginBottom: '24px', fontStyle: 'italic' }}>
                  "{testimonial.text}"
                </p>
                <div>
                  <h4 className="heading-3" style={{ marginBottom: '4px' }}>
                    {testimonial.name}
                  </h4>
                  <p className="body-small" style={{ color: 'var(--brand-primary)' }}>
                    {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;