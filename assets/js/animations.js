document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    if(typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out-cubic',
            once: true,
            offset: 50
        });
    }

    // GSAP Animations
    if(typeof gsap !== 'undefined') {
        // Hero Section Animation
        const heroTl = gsap.timeline();
        
        heroTl.fromTo('.hero-title', 
            { y: 50, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.8 }
        )
        .fromTo('.hero-subtitle',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
            '-=0.6'
        )
        .fromTo('.hero-actions',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
            '-=0.4'
        )
        .fromTo('.trust-badges',
            { opacity: 0 },
            { opacity: 1, duration: 1 },
            '-=0.2'
        );

        // Navbar entrance
        gsap.fromTo('.navbar',
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
        );
    }
});
