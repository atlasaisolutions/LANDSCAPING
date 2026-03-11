import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const fadeRefs = useRef([]);

  useEffect(() => {
    // Scroll to top on mount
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

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero hero-section" style={{ minHeight: '400px', height: '50vh' }}>
        <div className="hero-bg parallax" style={{ backgroundImage: `url('https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546114778_818669034069494_2378146955654289951_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=105&ccb=1-7&_nc_sid=7b2446&_nc_ohc=DlbmfkwbcvsQ7kNvwG8deAI&_nc_oc=AdlCmO3joJpQvfNEf74zvLLxIODn6GvlHfsQ1MpHtHWXI-wFh0LAX9PAUBnDLxSaKmw&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=vf29EM0u-5V6jJbI_8XIag&_nc_ss=8&oh=00_Afx_lK-MuWKmun-3YEHPBbrTkwWkPDppZzcwTWzeYvEV2g&oe=69B5245B')` }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content flex-col items-center justify-center fade-in-up" ref={addToRefs}>
          <h1 className="hero-title text-center" style={{marginTop: '4rem'}}>Our Services</h1>
          <p className="hero-subtitle text-center">Mastery across every branch, blade, and bloom.</p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="services-full section">
        <div className="container">
          <div className="grid services-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
            
            {/* 1. Tree Trimming */}
            <Link to="/contact" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546158752_818669404069457_7689155944506865696_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_ohc=q5OWfPwfgcoQ7kNvwFWu0rR&_nc_oc=AdlVNBkM3JT4OFQBqxOo27R7b6gNPPQgWW8t--488ZYU3WXYoMr6nlFefs_utM7pdFY&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=UPTZqdXASMBoGx1XZW6vtg&_nc_ss=8&oh=00_AfxE8-2HScsCMHSgaF9qNNy5xK3XJZ-sv3hrkiGgU1PyGQ&oe=69B513C9')` }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">🌲</span>
                <h3 className="card-title">Tree Trimming & Pruning</h3>
                <p>Precision care to enhance the health and majestic beauty of your trees. We specialize in aesthetic shaping and structural pruning.</p>
                <span className="card-link">Request Service &rarr;</span>
              </div>
            </Link>

            {/* 2. Tree Removal */}
            <Link to="/contact" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/546328129_818668987402832_1182692683927484173_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_ohc=x1PjFzyKJJgQ7kNvwG2yY6z&_nc_oc=AdlZqXkKqIkGyqOfjSNnDRQ-hXu7ng-b9kkYbYn20vZmrphrrVGrdGX4tZoNGRzQs4w&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=8OgdAsL8-hmR0tYNL8aJkw&_nc_ss=8&oh=00_AfwUA4BmJL9Gci1UcKQf3tgVY3Q9ouiSXEP3uL5vlJYRsw&oe=69B52367')` }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">🪓</span>
                <h3 className="card-title">Tree Removal & Stump Grinding</h3>
                <p>Safe, efficient removal of dead or hazardous trees, complete with seamless stump grinding to clear your property.</p>
                <span className="card-link">Request Service &rarr;</span>
              </div>
            </Link>

            {/* 3. Landscape Design */}
            <Link to="/contact" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/473019093_626068529988458_5855212250022336163_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=2a1932&_nc_ohc=Mh_9E8YpXNcQ7kNvwG86eYm&_nc_oc=Adkkz8FGTEml0T_8NPj31WswUc9XJqlOqhfrsPCpG6YiE8wHUUsYlmiQ0l_Yq7tQ3Cs&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=-8LsjiTkX2TaarKI4TGeqQ&_nc_ss=8&oh=00_AfyZpugflbdJHAN8siCbX4A3NDiDpGa7y9m082DVI--TrQ&oe=69B50E90')` }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">🏡</span>
                <h3 className="card-title">Landscape Design & Installation</h3>
                <p>Bespoke installations that transform your exterior into a private oasis. From concept architecture to premium planting.</p>
                <span className="card-link">Request Service &rarr;</span>
              </div>
            </Link>

            {/* 4. Lawn Care */}
            <Link to="/contact" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/545677321_818669100736154_7843680768995134348_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s552x414_tt6&_nc_cat=110&ccb=1-7&_nc_sid=5df8b4&_nc_ohc=JqyiJgjouqgQ7kNvwGE4T6r&_nc_oc=Adm2d4Te4GGmlkKCKOf5QAmD5gqe_HzLffbA9yQSEuqbgoB5fnmBx892h6IYLQCMhhc&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=-8LsjiTkX2TaarKI4TGeqQ&_nc_ss=8&oh=00_AfxVyT-oam1HHoCbcns6R1bgoPqFJa5FleDvYeIj0-5WYA&oe=69B51C70')` }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">✂️</span>
                <h3 className="card-title">Lawn Care & Maintenance</h3>
                <p>Meticulous upkeep for a flawless, vibrant, and resilient lawn year-round, utilizing premium fertilization programs.</p>
                <span className="card-link">Request Service &rarr;</span>
              </div>
            </Link>

            {/* 5. Hardscaping */}
            <Link to="/contact" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546173379_818669317402799_2395097078496679248_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_ohc=re4NqtB916MQ7kNvwGRZvxb&_nc_oc=Adm831BW_1haXKkWOJyt8-ryGx3JiyS-bazjyXyfbflryQ-yt6e06N83VYICaw_PYpg&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=wzPkSbTqlyCRrkZUr6rS-w&_nc_ss=8&oh=00_AfyDGtixXB8ln4LyEXScry77ZNkiFLLtxkV7FqSUf68jFg&oe=69B52439')` }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">🧱</span>
                <h3 className="card-title">Hardscaping & Decks</h3>
                <p>Expertly crafted outdoor living spaces tailored to your vision and built to endure.</p>
                <span className="card-link">Request Service &rarr;</span>
              </div>
            </Link>

            {/* 6. Emergency */}
            <Link to="/contact" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/546742214_818669014069496_5001948626789182371_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_ohc=NRyCWJtGVwkQ7kNvwFyM0kL&_nc_oc=AdkGNmdVibrYkPpspfsWhIBaaUquogKLX_YV7pLh8_YpzH40Py0nv_ys7wmU6m9sLaA&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=RyAiTqrzds2JptN2sBYDEA&_nc_ss=8&oh=00_AfxotAz_qQ2TnVX0PvRd_6hOUYpJnIfNoRDldq1mxSUj0g&oe=69B52A95')` }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <div className="flex items-center gap-sm mb-xs cursor-default">
                  <span className="card-icon" style={{margin:0}}>🚨</span>
                  <span className="text-accent" style={{ color: '#ff3333' }}>24/7 Response</span>
                </div>
                <h3 className="card-title">Emergency Tree Services</h3>
                <p>Rapid deployment storm damage cleanup and hazardous tree stabilization when you need it most.</p>
                <span className="card-link">Request Service &rarr;</span>
              </div>
            </Link>

          </div>
        </div>
      </section>
      
      {/* Gold Trust Banner Strip */}
      <section className="gold-banner" style={{ backgroundColor: 'var(--clr-accent)', color: 'var(--clr-light)', padding: 'var(--space-md) 0', textAlign: 'center' }}>
        <div className="container fade-in-up" ref={addToRefs}>
          <h3 style={{ color: 'var(--clr-light)', marginBottom: 0 }}>Fully Licensed, Bonded & Insured for Your Absolute Protection</h3>
        </div>
      </section>
    </>
  );
};

export default Services;
