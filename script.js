document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // --- Cursor Glow Effect ---
    const glowCursor = document.getElementById('glow-cursor');
    document.addEventListener('mousemove', (e) => {
        glowCursor.style.left = e.clientX + 'px';
        glowCursor.style.top = e.clientY + 'px';
        glowCursor.style.opacity = '1';
    });
    document.addEventListener('mouseleave', () => {
        glowCursor.style.opacity = '0';
    });

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Button navigation
    const seeWorkBtn = document.getElementById('see-work-btn');
    if (seeWorkBtn) {
        seeWorkBtn.addEventListener('click', () => {
            document.querySelector('#work').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const ctaNav = document.getElementById('cta-nav');
    if (ctaNav) {
        ctaNav.addEventListener('click', () => {
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // --- Contact Form ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const originalBtnText = btn.textContent;
            const data = new FormData(this);

            try {
                btn.textContent = 'Sending...';
                const response = await fetch(this.action, {
                    method: 'POST',
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    btn.textContent = 'Message Sent! ✓';
                    btn.style.background = 'var(--accent)';
                    this.reset();
                    setTimeout(() => {
                        btn.textContent = originalBtnText;
                        btn.style.background = '';
                    }, 3000);
                } else {
                    const result = await response.json();
                    alert(result.errors.map(error => error.message).join(", "));
                    btn.textContent = originalBtnText;
                }
            } catch (error) {
                alert("Oops! There was a problem submitting your form.");
                btn.textContent = originalBtnText;
            }
        });
    }

    // --- Scroll Reveal ---
    const revealElements = document.querySelectorAll('.service-card, .work-card, .pricing-card, .contact-form');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});
