import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Calendar } from 'lucide-react';
import { contactInfo } from '../mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [consultationData, setConsultationData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for your inquiry! We will get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: ''
    });
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    console.log('Consultation booking submitted:', consultationData);
    alert('Consultation scheduled successfully! We will send you a confirmation email shortly.');
    setConsultationData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      service: ''
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleConsultationChange = (e) => {
    setConsultationData({
      ...consultationData,
      [e.target.name]: e.target.value
    });
  };

  const services = [
    'Business Management',
    'Outsourced Director',
    'IT Assessment & Enhancement',
    'Cyber Security Assessment',
    'Compliance'
  ];

  return (
    <section 
      id="contact" 
      className="dark-container" 
      style={{ 
        paddingTop: '100px', 
        paddingBottom: '100px',
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), 
          url("https://images.unsplash.com/photo-1557804506-669a67965ba0")
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative'
      }}
    >
      {/* Subtle tech pattern overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 30% 20%, rgba(0, 255, 209, 0.05) 0%, transparent 50%),
          radial-gradient(circle at 70% 80%, rgba(0, 255, 209, 0.03) 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }}></div>

      <div className="dark-content-container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="display-large" style={{ marginBottom: '24px' }}>
            Get In Touch
          </h2>
          <p className="body-large" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Ready to enhance your company's core? Contact us today for a consultation and discover how we can help your business thrive globally.
          </p>
        </div>

        <div className="dark-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
          {/* Contact Information */}
          <div>
            <h3 className="heading-1" style={{ marginBottom: '32px' }}>
              Contact Information
            </h3>
            
            <div style={{ marginBottom: '32px' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                marginBottom: '24px',
                background: 'rgba(18, 18, 18, 0.8)',
                padding: '20px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Mail size={24} color="var(--brand-primary)" />
                <div>
                  <h4 className="heading-3">Email</h4>
                  <p className="body-medium">{contactInfo.email}</p>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                marginBottom: '24px',
                background: 'rgba(18, 18, 18, 0.8)',
                padding: '20px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Phone size={24} color="var(--brand-primary)" />
                <div>
                  <h4 className="heading-3">Phone</h4>
                  <p className="body-medium">{contactInfo.phone}</p>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                marginBottom: '24px',
                background: 'rgba(18, 18, 18, 0.8)',
                padding: '20px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <MapPin size={24} color="var(--brand-primary)" />
                <div>
                  <h4 className="heading-3">Address</h4>
                  <p className="body-medium">{contactInfo.address}</p>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                marginBottom: '24px',
                background: 'rgba(18, 18, 18, 0.8)',
                padding: '20px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <Clock size={24} color="var(--brand-primary)" />
                <div>
                  <h4 className="heading-3">Business Hours</h4>
                  <p className="body-medium">{contactInfo.hours}</p>
                </div>
              </div>
            </div>

            {/* Quick Consultation Booking */}
            <div style={{ 
              background: 'rgba(18, 18, 18, 0.9)', 
              padding: '32px', 
              marginTop: '40px',
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(0, 255, 209, 0.2)'
            }}>
              <h4 className="heading-2" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Calendar size={24} color="var(--brand-primary)" />
                Schedule Global Consultation
              </h4>
              
              <form onSubmit={handleConsultationSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={consultationData.name}
                    onChange={handleConsultationChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={consultationData.email}
                    onChange={handleConsultationChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={consultationData.phone}
                    onChange={handleConsultationChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Preferred Date</label>
                    <input
                      type="date"
                      name="date"
                      value={consultationData.date}
                      onChange={handleConsultationChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Preferred Time (UTC)</label>
                    <select
                      name="time"
                      value={consultationData.time}
                      onChange={handleConsultationChange}
                      className="form-input"
                      required
                    >
                      <option value="">Select Time</option>
                      <option value="09:00">9:00 AM UTC</option>
                      <option value="10:00">10:00 AM UTC</option>
                      <option value="11:00">11:00 AM UTC</option>
                      <option value="14:00">2:00 PM UTC</option>
                      <option value="15:00">3:00 PM UTC</option>
                      <option value="16:00">4:00 PM UTC</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Service Interest</label>
                  <select
                    name="service"
                    value={consultationData.service}
                    onChange={handleConsultationChange}
                    className="form-input"
                    required
                  >
                    <option value="">Select Service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
                
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  Schedule Consultation <Calendar size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{
            background: 'rgba(18, 18, 18, 0.9)',
            padding: '40px',
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <h3 className="heading-1" style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <MessageSquare size={28} color="var(--brand-primary)" />
              Send Message
            </h3>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Service Interest</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  placeholder="Tell us about your global business needs..."
                  required
                />
              </div>
              
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Send Message <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;