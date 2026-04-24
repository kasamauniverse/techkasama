document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button, .hover-3d, .tip-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '60px';
            cursor.style.height = '60px';
            cursor.style.backgroundColor = 'rgba(247, 37, 133, 0.1)';
            cursor.style.borderStyle = 'dashed';
            cursor.style.animation = 'spin 4s linear infinite';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.backgroundColor = 'transparent';
            cursor.style.borderStyle = 'solid';
            cursor.style.animation = 'none';
        });
    });

    // Add CSS for cursor spin
    const style = document.createElement('style');
    style.innerHTML = `@keyframes spin { 100% { transform: translate(-50%, -50%) rotate(360deg); } }`;
    document.head.appendChild(style);

    // Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 3D Hover Effect
    const cards3d = document.querySelectorAll('.hover-3d');
    
    cards3d.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15; // Max 15 deg
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s ease';
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // GSAP Scroll Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animation
    gsap.from('.badge', { y: -20, opacity: 0, duration: 0.8, ease: 'back.out(1.7)' });
    gsap.from('.hero-title', { y: 30, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' });
    gsap.from('.hero-desc', { y: 20, opacity: 0, duration: 1, delay: 0.4, ease: 'power3.out' });
    gsap.from('.cta-group', { y: 20, opacity: 0, duration: 1, delay: 0.6, ease: 'power3.out' });
    gsap.from('.hero-3d', { scale: 0.8, opacity: 0, duration: 1.5, delay: 0.3, ease: 'elastic.out(1, 0.5)' });

    // Floating Elements in Hero
    gsap.from('.floating-element', {
        scale: 0,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        delay: 0.8,
        ease: 'back.out(2)'
    });

    // Social Cards Scroll Trigger
    gsap.from('.social-card', {
        scrollTrigger: {
            trigger: '.social-section',
            start: 'top 80%'
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'back.out(1.5)'
    });

    // Tips Scroll Trigger
    gsap.from('.tips-text', {
        scrollTrigger: {
            trigger: '.tips-section',
            start: 'top 70%'
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.tip-card', {
        scrollTrigger: {
            trigger: '.tips-section',
            start: 'top 70%'
        },
        x: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Services Scroll Trigger
    gsap.from('.services-box', {
        scrollTrigger: {
            trigger: '.services-section',
            start: 'top 80%'
        },
        scale: 0.9,
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.2)'
    });
});
