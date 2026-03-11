import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    propertyType: '',
    message: '',
    contactMethod: 'email'
  });

  const [status, setStatus] = useState('idle'); // idle, submitting, success
  const fadeRefs = useRef([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeRefs.current.forEach(el => {
      if (el) fadeObserver.observe(el);
    });

    return () => fadeObserver.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '', email: '', phone: '', service: '', propertyType: '', message: '', contactMethod: 'email'
      });
      // reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <>
      <section className="page-hero hero-section" style={{ minHeight: '400px', height: '50vh' }}>
        <div className="hero-bg parallax" style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/546742214_818669014069496_5001948626789182371_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_ohc=NRyCWJtGVwkQ7kNvwFyM0kL&_nc_oc=AdkGNmdVibrYkPpspfsWhIBaaUquogKLX_YV7pLh8_YpzH40Py0nv_ys7wmU6m9sLaA&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=RyAiTqrzds2JptN2sBYDEA&_nc_ss=8&oh=00_AfxotAz_qQ2TnVX0PvRd_6hOUYpJnIfNoRDldq1mxSUj0g&oe=69B52A95')` }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content flex-col items-center justify-center fade-in-up is-visible">
          <h1 className="hero-title text-center" style={{marginTop: '4rem'}}>Contact Us</h1>
          <p className="hero-subtitle text-center">Let's discuss your next project.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid split-layout-60-40">
          
          {/* Form Side */}
          <div className="split-left fade-in-up" ref={addToRefs}>
            <h2 className="mb-sm">Request a Free Estimate</h2>
            <p className="mb-md">Fill out the form below and our team will get back to you within 24 hours.</p>

            {status === 'success' ? (
              <div style={{ padding: '2rem', backgroundColor: '#e6ffe6', border: '1px solid var(--clr-secondary)', borderRadius: '4px', color: 'var(--clr-primary)', textAlign: 'center' }}>
                <h3 className="mb-sm">Thank You!</h3>
                <p>Your request has been sent successfully. We will be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label htmlFor="name" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem', fontWeight: 'bold' }}>Full Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit' }} />
                  </div>
                  <div>
                    <label htmlFor="phone" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem', fontWeight: 'bold' }}>Phone Number *</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit' }} />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem', fontWeight: 'bold' }}>Email Address *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label htmlFor="service" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem', fontWeight: 'bold' }}>Service Needed *</label>
                    <select id="service" name="service" value={formData.service} onChange={handleChange} required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit', backgroundColor: 'white' }}>
                      <option value="" disabled>Select a service</option>
                      <option value="tree-trimming">Tree Trimming & Pruning</option>
                      <option value="tree-removal">Tree Removal</option>
                      <option value="landscape-design">Landscape Design</option>
                      <option value="lawn-care">Lawn Care & Maintenance</option>
                      <option value="hardscaping">Hardscaping</option>
                      <option value="emergency">Emergency Tree Service</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="propertyType" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem', fontWeight: 'bold' }}>Property Type</label>
                    <select id="propertyType" name="propertyType" value={formData.propertyType} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit', backgroundColor: 'white' }}>
                      <option value="" disabled>Select property type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="hoa">HOA / Community</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem', fontWeight: 'bold' }}>Message / Project Details *</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Preferred Contact Method:</span>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                    <input type="radio" name="contactMethod" value="email" checked={formData.contactMethod === 'email'} onChange={handleChange} /> Email
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                    <input type="radio" name="contactMethod" value="phone" checked={formData.contactMethod === 'phone'} onChange={handleChange} /> Phone
                  </label>
                </div>

                <button type="submit" className="btn btn-primary" disabled={status === 'submitting'} style={{ marginTop: '1rem', opacity: status === 'submitting' ? 0.7 : 1 }}>
                  {status === 'submitting' ? 'Sending...' : 'Submit Request'}
                </button>
              </form>
            )}
          </div>

          {/* Info Side */}
          <div className="split-right fade-in-up section-dark" ref={addToRefs} style={{ padding: '3rem', borderRadius: '4px' }}>
            <h3 className="mb-md">Get In Touch</h3>
            
            <ul style={{ listStyle: 'none', display: 'grid', gap: '1.5rem', marginBottom: '2rem' }}>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Phone className="text-accent" style={{ marginTop: '0.25rem' }} />
                <div>
                  <strong style={{ display: 'block', fontSize: '1.1rem' }}>Phone</strong>
                  <a href="tel:14436858548" style={{ color: 'var(--clr-light)', fontSize: '1.2rem' }}>+1 443-685-8548</a>
                  <p style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '0.25rem' }}>Quality Work, Family Owned</p>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Mail className="text-accent" style={{ marginTop: '0.25rem' }} />
                <div>
                  <strong style={{ display: 'block', fontSize: '1.1rem' }}>Email</strong>
                  <a href="mailto:barrientoslucas81@icloud.com" style={{ color: 'var(--clr-light)' }}>barrientoslucas81@icloud.com</a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <MapPin className="text-accent" style={{ marginTop: '0.25rem' }} />
                <div>
                  <strong style={{ display: 'block', fontSize: '1.1rem' }}>Headquarters</strong>
                  <p style={{ color: 'var(--clr-light)', margin: 0 }}>123 Green Way<br/>Miami, FL 33101</p>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Clock className="text-accent" style={{ marginTop: '0.25rem' }} />
                <div>
                  <strong style={{ display: 'block', fontSize: '1.1rem' }}>Business Hours</strong>
                  <p style={{ color: 'var(--clr-light)', margin: 0 }}>7:00 AM - 7:00 PM<br/>Over 35 years combined experience</p>
                </div>
              </li>
            </ul>

            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '4px', borderLeft: '3px solid var(--clr-accent)' }}>
              <h4 className="text-accent mb-xs">Service Area</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>We proudly serve Lothian, Annapolis, Crofton, and PG County.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
