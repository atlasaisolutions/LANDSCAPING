import React, { useEffect, useRef } from 'react';

const About = () => {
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

  return (
    <>
      <section className="page-hero hero-section" style={{ minHeight: '400px', height: '50vh' }}>
        <div className="hero-bg parallax" style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/545677321_818669100736154_7843680768995134348_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s552x414_tt6&_nc_cat=110&ccb=1-7&_nc_sid=5df8b4&_nc_ohc=JqyiJgjouqgQ7kNvwGE4T6r&_nc_oc=Adm2d4Te4GGmlkKCKOf5QAmD5gqe_HzLffbA9yQSEuqbgoB5fnmBx892h6IYLQCMhhc&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=-8LsjiTkX2TaarKI4TGeqQ&_nc_ss=8&oh=00_AfxVyT-oam1HHoCbcns6R1bgoPqFJa5FleDvYeIj0-5WYA&oe=69B51C70')` }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content flex-col items-center justify-center fade-in-up is-visible">
          <h1 className="hero-title text-center" style={{marginTop: '4rem'}}>About Us</h1>
          <p className="hero-subtitle text-center">Quality Work, Family Owned, over 35 years of combined experience in the industry</p>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#f0ede6', backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100\' height=\'100\' filter=\'url(%23noise)\' opacity=\'0.05\'/%3E%3C/svg%3E")' }}>
        <div className="container grid split-layout-60-40 items-center">
          <div className="split-left flex-col gap-md fade-in-up" ref={addToRefs}>
            <span className="text-accent">Our Story</span>
            <h2>Crafting Legacies in Every Landscape</h2>
            <p>Founded on a passion for the outdoors and a demanding commitment to true excellence, Lucas Landscaping Trees Service LLC was built with a singular vision: to elevate the standard of arboriculture and landscape design.</p>
            <p>We believe your property deserves more than ordinary maintenance. It demands mastery. Over the years, we have assembled a team of dedicated professionals who treat every branch and every stone with the reverence it deserves.</p>
            <p>From towering canopy management to intimate garden sanctuaries, our signature is undeniable quality, unwavering reliability, and an aesthetic sensibilities that transform the outdoors into an extension of your home.</p>
          </div>
          <div className="split-right flex-col gap-md fade-in-up" ref={addToRefs}>
            <div style={{ position: 'relative', padding: '3rem', backgroundColor: 'var(--clr-light)', borderRadius: '4px', boxShadow: 'var(--shadow-md)' }}>
              <span style={{ position: 'absolute', top: '0', left: '20px', fontSize: '6rem', color: 'var(--clr-accent)', opacity: '0.2', fontFamily: 'var(--font-display)', lineHeight: '1' }}>"</span>
              <p className="italic text-center" style={{ fontSize: '1.25rem', fontFamily: 'var(--font-subhead)' }}>"Our hands shape the earth, but our dedication shapes your experience. We accept nothing less than perfection."</p>
              <h4 className="text-accent text-center mt-sm">- Lucas Barrientos, Owner</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark text-center">
        <div className="container fade-in-up" ref={addToRefs}>
          <span className="text-accent">Our Core Values</span>
          <h2 className="mb-lg">The Pillars of Our Craft</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-lg)' }}>
            <div>
              <span style={{ fontSize: '3rem', color: 'var(--clr-accent)', display: 'block', marginBottom: '1rem' }}>📐</span>
              <h3 style={{ color: 'var(--clr-light)' }}>Precision</h3>
              <p>Meticulous attention to every micro-detail.</p>
            </div>
            <div>
              <span style={{ fontSize: '3rem', color: 'var(--clr-accent)', display: 'block', marginBottom: '1rem' }}>🤝</span>
              <h3 style={{ color: 'var(--clr-light)' }}>Reliability</h3>
              <p>Consistent, transparent, and always on schedule.</p>
            </div>
            <div>
              <span style={{ fontSize: '3rem', color: 'var(--clr-accent)', display: 'block', marginBottom: '1rem' }}>🌱</span>
              <h3 style={{ color: 'var(--clr-light)' }}>Sustainability</h3>
              <p>Eco-conscious practices that honor nature.</p>
            </div>
            <div>
              <span style={{ fontSize: '3rem', color: 'var(--clr-accent)', display: 'block', marginBottom: '1rem' }}>⚒️</span>
              <h3 style={{ color: 'var(--clr-light)' }}>Craftsmanship</h3>
              <p>Generational techniques paired with modern tools.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
