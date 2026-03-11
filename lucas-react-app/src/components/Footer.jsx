import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <>
      {/* Trust Badges Strip */}
      <div className="trust-strip text-center">
        <div className="container flex justify-center items-center flex-wrap gap-md">
          <span><span className="text-accent">★</span> 5-Star Rated</span>
          <span><span className="text-accent">✓</span> Licensed & Insured</span>
          <span><span className="text-accent">✓</span> ISA Certified</span>
          <span><span className="text-accent">✓</span> Free Estimates</span>
          <span><span className="text-accent">✓</span> 24/7 Emergency Service</span>
        </div>
      </div>

      {/* Global Footer */}
      <footer className="site-footer section-dark section">
        <div className="container">
          <div className="footer-decorative-line mb-lg"></div>
          <div className="grid footer-grid">
            {/* Col 1 */}
            <div className="footer-col brand-col">
              <Link to="/" className="logo-container mb-sm" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                 <img src="/favicon.png" alt="Lucas Landscaping Logo Mark" className="logo-img" style={{ height: '50px', width: '50px', borderRadius: '50%' }} />
                 <div className="logo-text">
                   LUCAS LANDSCAPING
                   <span className="logo-sub">Tree Services LLC</span>
                 </div>
              </Link>
              <p className="tagline mt-sm mb-xs">Quality Work, Family Owned</p>
              <p className="tagline mb-md" style={{ fontSize: '0.9rem', color: '#aaa' }}>Owned & Operated by Lucas Barrientos</p>
              <div className="social-links flex gap-sm">
                <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={20} /></a>
                <a href="https://www.facebook.com/profile.php?id=100077792155441" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook"><Facebook size={20} /></a>
                <a href="#" className="social-icon" aria-label="LinkedIn"><Linkedin size={20} /></a>
              </div>
            </div>

            {/* Col 2 */}
            <div className="footer-col">
              <h3 className="footer-heading text-accent mb-sm">Quick Links</h3>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/testimonials">Testimonials</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="footer-col">
              <h3 className="footer-heading text-accent mb-sm">Services</h3>
              <ul className="footer-links">
                <li><Link to="/services">Tree Trimming</Link></li>
                <li><Link to="/services">Tree Removal</Link></li>
                <li><Link to="/services">Landscape Design</Link></li>
                <li><Link to="/services">Lawn Care</Link></li>
                <li><Link to="/services">Irrigation</Link></li>
                <li><Link to="/services">Emergency Service</Link></li>
              </ul>
            </div>

            {/* Col 4 */}
            <div className="footer-col">
              <h3 className="footer-heading text-accent mb-sm">Contact Us</h3>
              <ul className="footer-contact">
                <li><a href="tel:14436858548">+1 443-685-8548</a></li>
                <li><a href="mailto:barrientoslucas81@icloud.com">barrientoslucas81@icloud.com</a></li>
                <li>Lothian, MD</li>
                <li className="mt-sm">7:00 AM - 7:00 PM</li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom mt-lg pt-md text-center">
            <p>&copy; 2025 Lucas Landscaping Trees Service LLC. All Rights Reserved. | <a href="#">Licensed & Insured</a> | <a href="#">Privacy Policy</a></p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
