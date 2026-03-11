import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Testimonials = () => {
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

  const reviews = [
    { id: 1, name: "Sarah J.", loc: "Coral Gables", quote: "Lucas Landscaping transformed our property into a true masterpiece. Their crew is professional, meticulous, and the results are simply stunning. Highly recommended." },
    { id: 2, name: "Michael R.", loc: "Miami Beach", quote: "We had a massive hazardous oak tree leaning near our guest house. They brought it down with surgical precision. The cleanup was so thorough you couldn't tell they were there." },
    { id: 3, name: "Elena V.", loc: "Pinecrest", quote: "Their landscape design team has an incredible eye. They took a completely overgrown, unusable backyard and built us a gorgeous stone patio surrounded by lush tropicals." },
    { id: 4, name: "David L.", loc: "Aventura", quote: "I’ve tried four different lawn care companies over the years. Lucas is the only one that delivered the 'golf course' look I was after. True professionals." },
  ];

  return (
    <>
      <section className="page-hero hero-section" style={{ minHeight: '400px', height: '50vh' }}>
        <div className="hero-bg parallax" style={{ backgroundImage: `url('https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/545672442_818669364069461_5827992196580216505_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=pAaCZbV5OnoQ7kNvwE9T8jO&_nc_oc=Adn2zTP8naH8d_zIjI6eSN-oAM-RqGVDdajDkxX66T3qN_SJORuz3R3paA_n8GsbS_E&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=hu0KJD4kHPhWfouW9CyTdA&_nc_ss=8&oh=00_AfyAUe6fg2ymxD8mEEYcX1me7XT4kpdebl4yBKnQafoRCw&oe=69B52629')` }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content flex-col items-center justify-center fade-in-up is-visible">
          <h1 className="hero-title text-center" style={{marginTop: '4rem'}}>What Our Clients Say</h1>
          <p className="hero-subtitle text-center">Don't just take our word for it.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-md)' }}>
            {reviews.map(rev => (
              <div key={rev.id} className="fade-in-up p-5" ref={addToRefs} style={{ padding: '2rem', backgroundColor: '#fff', border: '1px solid #ebebeb', borderRadius: '4px', boxShadow: 'var(--shadow-sm)' }}>
                <div className="stars text-accent mb-sm">★★★★★</div>
                <p className="mb-md">"{rev.quote}"</p>
                <div>
                  <strong>{rev.name}</strong>
                  <span style={{ display: 'block', fontSize: '0.85rem', color: '#666' }}>{rev.loc}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-xl fade-in-up" ref={addToRefs}>
            <h2 className="mb-sm">Join Our Satisfied Clients</h2>
            <Link to="/contact" className="btn btn-primary">Request a Quote Today</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
