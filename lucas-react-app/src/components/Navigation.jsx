import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container flex justify-between items-center">
          <Link to="/" className="logo-container" onClick={closeMenu}>
            <img src="/favicon.png" alt="Lucas Landscaping Logo Mark" className="logo-img" style={{ height: '60px', width: '60px', borderRadius: '50%' }} />
            <div className="logo-text">
              LUCAS LANDSCAPING
              <span className="logo-sub">Tree Services LLC</span>
            </div>
          </Link>
          
          <nav className="desktop-nav">
            <ul className="nav-links">
              <li><NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink></li>
              <li><NavLink to="/services" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Services</NavLink></li>
              <li><NavLink to="/gallery" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Gallery</NavLink></li>
              <li><NavLink to="/about" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>About</NavLink></li>
              <li><NavLink to="/testimonials" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Testimonials</NavLink></li>
              <li><NavLink to="/contact" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink></li>
            </ul>
          </nav>
          
          <div className="header-right">
            <a href="tel:5550198" className="header-phone">555.555.0198</a>
            <Link to="/contact" className="btn btn-primary nav-cta" onClick={closeMenu}>Get a Free Quote</Link>
          </div>
          
          <button 
            className="menu-toggle" 
            aria-label="Toggle menu" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="hamburger" style={{ background: menuOpen ? 'transparent' : 'var(--clr-light)', transform: menuOpen ? 'rotate(45deg)' : 'none' }}></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'is-active' : ''}`}>
        <ul className="nav-links mt-xl">
          <li><NavLink to="/" className="nav-link" onClick={closeMenu}>Home</NavLink></li>
          <li><NavLink to="/services" className="nav-link" onClick={closeMenu}>Services</NavLink></li>
          <li><NavLink to="/gallery" className="nav-link" onClick={closeMenu}>Gallery</NavLink></li>
          <li><NavLink to="/about" className="nav-link" onClick={closeMenu}>About</NavLink></li>
          <li><NavLink to="/testimonials" className="nav-link" onClick={closeMenu}>Testimonials</NavLink></li>
          <li><NavLink to="/contact" className="nav-link" onClick={closeMenu}>Contact</NavLink></li>
        </ul>
        <div className="header-right mt-lg">
          <a href="tel:5550198" className="header-phone mb-sm">555.555.0198</a>
          <Link to="/contact" className="btn btn-primary nav-cta" onClick={closeMenu}>Get a Free Quote</Link>
        </div>
      </div>
    </>
  );
};

export default Navigation;
