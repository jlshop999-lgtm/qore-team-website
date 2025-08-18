import React from 'react';
import { Award, Target, Users2, TrendingUp } from 'lucide-react';
import { companyInfo, testimonials } from '../mock';

const About = () => {
  return (
    <section 
      id="about" 
      className="dark-container section-padding"
      style={{ 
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
        <div className="text-center mb-80">
          <h2 className="display-large mb-24">
            About Qore Team
          </h2>
          <p className="body-large max-w-600 mx-auto">
            {companyInfo.description}
          </p>
        </div>

        {/* Company Story */}
        <div className="mb-80">
          <div className="dark-grid grid-2" style={{ alignItems: 'center' }}>
            <div className="glass-card">
              <h3 className="display-medium mb-24">
                Founded in {companyInfo.founded}
              </h3>
              <p className="body-medium mb-32">
                Qore Team was established to bridge the gap between traditional business management and modern IT solutions across global markets. 
                Our mission is to empower international businesses with comprehensive consultancy services that drive growth and ensure compliance worldwide.
              </p>
              <p className="body-medium">
                With our principal director bringing over {companyInfo.principalDirector.experience} in {companyInfo.principalDirector.expertise}, 
                we understand the unique challenges businesses face in the rapidly evolving global marketplace.
              </p>
            </div>
            
            <div className="dark-grid grid-2">
              <div className="glass-card text-center">
                <Award size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3 mb-8">Expert Leadership</h4>
                <p className="body-small">22+ years of global experience</p>
              </div>
              
              <div className="glass-card text-center">
                <Target size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3 mb-8">Globally Focused</h4>
                <p className="body-small">International market expertise</p>
              </div>
              
              <div className="glass-card text-center">
                <Users2 size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3 mb-8">Client-Centric</h4>
                <p className="body-small">Tailored solutions for global businesses</p>
              </div>
              
              <div className="glass-card text-center">
                <TrendingUp size={32} color="var(--brand-primary)" style={{ margin: '0 auto 16px' }} />
                <h4 className="heading-3 mb-8">Growth Oriented</h4>
                <p className="body-small">Strategies that scale internationally</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="display-medium text-center mb-64">
            What Our Global Clients Say
          </h3>
          
          <div className="dark-grid grid-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <p className="body-medium mb-24" style={{ fontStyle: 'italic' }}>
                  "{testimonial.text}"
                </p>
                <div>
                  <h4 className="heading-3 mb-8">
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