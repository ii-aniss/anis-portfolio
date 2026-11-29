(function () {
    'use strict';

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const copyButtons = document.querySelectorAll('.copy-btn');
    const avatarComposite = document.getElementById('avatarComposite');
    const taButton = document.querySelector('.badge-ta');
    const projectCards = document.querySelectorAll('.project-card');

    function initCopyButtons() {
        copyButtons.forEach(btn => {
            btn.addEventListener('click', async () => {
                const text = btn.dataset.copy;
                try {
                    await navigator.clipboard.writeText(text);
                    btn.textContent = 'Copied!';
                    btn.classList.add('copied');
                    setTimeout(() => {
                        btn.textContent = 'Copy';
                        btn.classList.remove('copied');
                    }, 2000);
                } catch (err) {
                    btn.textContent = 'Failed';
                    setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
                }
            });
        });
    }

    function initContactForm() {
        if (!contactForm) return;
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { Accept: 'application/json' }
            })
                .then(response => {
                    if (response.ok) {
                        formStatus.textContent = 'Message sent successfully!';
                        formStatus.style.color = 'var(--text-secondary)';
                        contactForm.reset();
                    } else {
                        throw new Error('Form submission failed');
                    }
                })
                .catch(() => {
                    formStatus.textContent = 'Failed to send. Please try again.';
                    formStatus.style.color = '#EF4444';
                })
                .finally(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    setTimeout(() => { formStatus.textContent = ''; }, 5000);
                });
        });
    }

    function initScrollReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        const revealElements = document.querySelectorAll('.reveal.initial-hidden');
        revealElements.forEach(el => observer.observe(el));

        // Immediately reveal elements already in viewport
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('visible');
                observer.unobserve(el);
            }
        });
    }

    function initAvatarComposite() {
        if (!avatarComposite) return;

        let mouseX = 0, mouseY = 0;
        let currentX = 0, currentY = 0;

        avatarComposite.addEventListener('mousemove', e => {
            const rect = avatarComposite.getBoundingClientRect();
            mouseX = (e.clientX - rect.left - rect.width / 2) / 20;
            mouseY = (e.clientY - rect.top - rect.height / 2) / 20;
        });

        avatarComposite.addEventListener('mouseleave', () => {
            mouseX = 0;
            mouseY = 0;
        });

        function animate() {
            currentX += (mouseX - currentX) * 0.1;
            currentY += (mouseY - currentY) * 0.1;

            const mainImg = avatarComposite.querySelector('.avatar-main');
            const logoImg = avatarComposite.querySelector('.avatar-logo');

            if (mainImg) mainImg.style.transform = `translate(${currentX}px, ${currentY}px)`;
            if (logoImg) logoImg.style.transform = `translate(${currentX * 1.5}px, ${currentY * 1.5}px)`;

            requestAnimationFrame(animate);
        }
        animate();
    }

    function initTaButton() {
        if (!taButton) return;
        taButton.addEventListener('click', e => {
            e.preventDefault();
            const originalText = taButton.textContent;
            taButton.textContent = 'Link pending...';
            taButton.style.pointerEvents = 'none';
            setTimeout(() => {
                taButton.textContent = originalText;
                taButton.style.pointerEvents = 'auto';
            }, 2000);
        });
    }

    function initProjectCardTilt() {
        projectCards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    function initNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;
            if (currentScroll > 100) {
                navbar.style.background = 'rgba(10,10,10,0.9)';
                navbar.style.borderBottomColor = 'var(--border-subtle)';
            } else {
                navbar.style.background = 'rgba(10,10,10,0.75)';
                navbar.style.borderBottomColor = 'var(--border-divider)';
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            });
        });
    }

    function addRevealClasses() {
        const elementsToReveal = [
            ...document.querySelectorAll('.project-card'),
            ...document.querySelectorAll('.about-card'),
            document.querySelector('.hero-intro'),
            document.querySelector('.contact-form'),
            document.querySelector('.contact-info')
        ].filter(Boolean);

        elementsToReveal.forEach((el, i) => {
            el.classList.add('reveal', 'initial-hidden');
            el.classList.add(`reveal-delay-${Math.min(i % 6 + 1, 6)}`);
        });
    }

    function init() {
        addRevealClasses();
        initCopyButtons();
        initContactForm();
        initScrollReveal();
        initAvatarComposite();
        initTaButton();
        initProjectCardTilt();
        initNavbarScroll();
        initSmoothScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();