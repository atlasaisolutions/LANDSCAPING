import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [scrollY, setScrollY] = useState(0);
  const fadeRefs = useRef([]);
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    
    // Fade up animations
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
    
    // Stats animation trigger
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsVisible) {
          setStatsVisible(true);
        }
      });
    }, observerOptions);
    
    if (statsRef.current) statsObserver.observe(statsRef.current);

    return () => {
      fadeObserver.disconnect();
      statsObserver.disconnect();
    };
  }, [statsVisible]);
  
  const addToRefs = (el) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };

  // Animated Counter Component
  const AnimatedCounter = ({ end, duration = 2000, start = statsVisible }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!start) return;
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOut * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      };
      window.requestAnimationFrame(step);
    }, [end, duration, start]);

    return <span>{count}</span>;
  };

  return (
    <>
      {/* Hero Section */}
      <section className="parallax-box" style={{ minHeight: '100vh', height: '100vh' }}>
        <div 
          className="parallax-bg" 
          style={{ 
            backgroundImage: `url('https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546158752_818669404069457_7689155944506865696_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_ohc=q5OWfPwfgcoQ7kNvwFWu0rR&_nc_oc=AdlVNBkM3JT4OFQBqxOo27R7b6gNPPQgWW8t--488ZYU3WXYoMr6nlFefs_utM7pdFY&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=UPTZqdXASMBoGx1XZW6vtg&_nc_ss=8&oh=00_AfxE8-2HScsCMHSgaF9qNNy5xK3XJZ-sv3hrkiGgU1PyGQ&oe=69B513C9')`,
            transform: `translateY(${scrollY * 0.4}px)`
          }}
        ></div>
        <div className="parallax-overlay"></div>
        <div className="container hero-content flex-col items-center justify-center fade-in-up" ref={addToRefs}>
          <h1 className="hero-title">
            Crafted Landscapes.<br/>
            <span className="italic highlight">Towering Standards.</span>
          </h1>
          <p className="hero-subtitle">Premium tree & landscaping services for discerning clients</p>
          <div className="hero-ctas">
            <Link to="/gallery" className="btn btn-outline">View Our Work</Link>
            <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
          </div>
        </div>
      </section>

      {/* Trust Intro Strip */}
      <section className="intro-strip section-dark text-center py-sm">
        <div className="container flex justify-center items-center gap-lg fade-in-up" ref={addToRefs}>
          <div className="stat-item">
            <span className="stat-icon">✓</span>
            <span className="text-accent">700+ Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">✓</span>
            <span className="text-accent">Licensed & Insured</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">★</span>
            <span className="text-accent">5-Star Rated</span>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview section">
        <div className="container">
          <div className="section-header text-center fade-in-up" ref={addToRefs}>
            <span className="text-accent">Our Expertise</span>
            <h2>Mastery in Every Detail</h2>
          </div>
          <div className="grid services-grid">
            {/* Card 1 */}
            <Link to="/services" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/546328129_818668987402832_1182692683927484173_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_ohc=x1PjFzyKJJgQ7kNvwG2yY6z&_nc_oc=AdlZqXkKqIkGyqOfjSNnDRQ-hXu7ng-b9kkYbYn20vZmrphrrVGrdGX4tZoNGRzQs4w&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=8OgdAsL8-hmR0tYNL8aJkw&_nc_ss=8&oh=00_AfwUA4BmJL9Gci1UcKQf3tgVY3Q9ouiSXEP3uL5vlJYRsw&oe=69B52367')` }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">🌲</span>
                <h3 className="card-title">Tree Trimming & Pruning</h3>
                <p>Precision care to enhance the health and majestic beauty of your trees.</p>
                <span className="card-link">Learn More &rarr;</span>
              </div>
            </Link>
            {/* Card 2 */}
            <Link to="/services" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546173379_818669317402799_2395097078496679248_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_ohc=re4NqtB916MQ7kNvwGRZvxb&_nc_oc=Adm831BW_1haXKkWOJyt8-ryGx3JiyS-bazjyXyfbflryQ-yt6e06N83VYICaw_PYpg&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=wzPkSbTqlyCRrkZUr6rS-w&_nc_ss=8&oh=00_AfyDGtixXB8ln4LyEXScry77ZNkiFLLtxkV7FqSUf68jFg&oe=69B52439')`, transitionDelay: '0.1s' }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">🏡</span>
                <h3 className="card-title">Landscape Design</h3>
                <p>Bespoke installations that transform your exterior into a private oasis.</p>
                <span className="card-link">Learn More &rarr;</span>
              </div>
            </Link>
            {/* Card 3 */}
            <Link to="/services" className="service-card fade-in-up" ref={addToRefs} style={{ backgroundImage: `url('https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/546742214_818669014069496_5001948626789182371_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_ohc=NRyCWJtGVwkQ7kNvwFyM0kL&_nc_oc=AdkGNmdVibrYkPpspfsWhIBaaUquogKLX_YV7pLh8_YpzH40Py0nv_ys7wmU6m9sLaA&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=RyAiTqrzds2JptN2sBYDEA&_nc_ss=8&oh=00_AfxotAz_qQ2TnVX0PvRd_6hOUYpJnIfNoRDldq1mxSUj0g&oe=69B52A95')`, transitionDelay: '0.2s' }}>
              <div className="card-overlay"></div>
              <div className="card-content">
                <span className="card-icon">🧱</span>
                <h3 className="card-title">Hardscaping</h3>
                <p>Masterful stone and paver work ensuring durability and elegance.</p>
                <span className="card-link">Learn More &rarr;</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us section section-dark" ref={statsRef}>
        <div className="container grid split-layout-60-40 items-center">
          <div className="split-left flex-col gap-md fade-in-up" ref={addToRefs}>
            <span className="text-accent">Why Choose Us</span>
            <h2>Where Nature Meets Mastery.</h2>
            <p>We don't just maintain landscapes; we sculpt them. Trusted by homeowners who demand excellence, we bring precision and passion to every project.</p>
            
            <div className="stats-grid">
              <div className="stat-box">
                <span className="stat-number"><AnimatedCounter end={700} /></span><span className="stat-plus">+</span>
                <span className="text-accent">Projects Completed</span>
              </div>
              <div className="stat-box">
                <span className="stat-number"><AnimatedCounter end={35} /></span><span className="stat-plus"></span>
                <span className="text-accent">Years Experience</span>
              </div>
              <div className="stat-box">
                <span className="stat-number"><AnimatedCounter end={24} /></span><span className="stat-plus">hr</span>
                <span className="text-accent">Response Time</span>
              </div>
              <div className="stat-box">
                <span className="stat-number"><AnimatedCounter end={100} /></span><span className="stat-plus">%</span>
                <span className="text-accent">Client Satisfaction</span>
              </div>
            </div>
          </div>
          <div className="split-right feature-image-wrapper fade-in-up" ref={addToRefs}>
            <img src="https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/545672442_818669364069461_5827992196580216505_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=pAaCZbV5OnoQ7kNvwE9T8jO&_nc_oc=Adn2zTP8naH8d_zIjI6eSN-oAM-RqGVDdajDkxX66T3qN_SJORuz3R3paA_n8GsbS_E&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=hu0KJD4kHPhWfouW9CyTdA&_nc_ss=8&oh=00_AfyAUe6fg2ymxD8mEEYcX1me7XT4kpdebl4yBKnQafoRCw&oe=69B52629" alt="Masterful Landscaping" className="feature-image" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Testimonials Teaser */}
      <section className="testimonials-teaser section text-center">
        <div className="container fade-in-up" ref={addToRefs}>
          <span className="text-accent">Client Testimonials</span>
          <h2>Trusted by Discerning Homeowners</h2>
          <div className="testimonial-carousel mt-md">
            <div className="testimonial-slide active">
              <div className="stars text-accent mb-sm">★★★★★</div>
              <p className="quote">"Lucas Landscaping transformed our property into a true masterpiece. Their crew is professional, meticulous, and the results are simply stunning."</p>
              <p className="author mt-sm"><strong>- Sarah J., Coral Gables</strong></p>
            </div>
          </div>
          <Link to="/testimonials" className="btn btn-outline mt-md" style={{ color: 'var(--clr-primary)', borderColor: 'var(--clr-primary)' }}>Read More Reviews</Link>
        </div>
      </section>
    </>
  );
};

export default Home;
