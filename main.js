document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const hamburger = document.querySelector('.hamburger');
    
    // We will dynamically create the mobile menu from desktop nav
    const mobileMenu = document.createElement('div');
    mobileMenu.classList.add('mobile-menu');
    
    const desktopNav = document.querySelector('.desktop-nav .nav-links');
    const headerRight = document.querySelector('.header-right');
    
    if (desktopNav && headerRight) {
        const navClone = desktopNav.cloneNode(true);
        const rightClone = headerRight.cloneNode(true);
        mobileMenu.appendChild(navClone);
        mobileMenu.appendChild(rightClone);
        document.body.appendChild(mobileMenu);
    }

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('is-active');
        if (mobileMenu.classList.contains('is-active')) {
            // Animate hamburger to X (simplified here, but typically add a class)
            hamburger.style.background = 'transparent';
            hamburger.style.setProperty('--pseudo-transform', 'rotate(45deg)');
        } else {
            hamburger.style.background = 'var(--clr-light)';
        }
        
        // Staggered animation for links
        const links = mobileMenu.querySelectorAll('.nav-link');
        links.forEach((link, index) => {
            if (mobileMenu.classList.contains('is-active')) {
                link.style.transitionDelay = `${0.1 * index}s`;
            } else {
                link.style.transitionDelay = '0s';
            }
        });
    });

    // 3. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // 4. Parallax Hero
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
        });
    }

    // 5. Counter Animation
    const counters = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                let startTimestamp = null;
                
                const step = (timestamp) => {
                    if (!startTimestamp) startTimestamp = timestamp;
                    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                    // easeOutQuart
                    const easeOut = 1 - Math.pow(1 - progress, 4);
                    target.innerText = Math.floor(easeOut * endVal);
                    
                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    } else {
                        target.innerText = endVal;
                    }
                };
                window.requestAnimationFrame(step);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => counterObserver.observe(counter));
});
