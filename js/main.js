/* ============================================
   KG STUDIO — PORTFOLIO
   Main JavaScript — Premium
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation ---
    const nav = document.getElementById('nav');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    let overlay = null;

    function createOverlay() {
        overlay = document.createElement('div');
        overlay.className = 'nav__overlay';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', closeMenu);
    }
    createOverlay();

    function toggleMenu() {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('active');
        overlay.classList.toggle('visible');
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    function closeMenu() {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        if (overlay) overlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    if (hamburger) hamburger.addEventListener('click', toggleMenu);

    navLinks?.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // --- Scroll: sticky nav ---
    function handleScroll() {
        if (window.scrollY > 20) {
            nav?.classList.add('nav--scrolled');
        } else {
            nav?.classList.remove('nav--scrolled');
        }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // --- Scroll Reveal with Stagger ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger children if they exist
                const children = entry.target.querySelectorAll('.reveal-child');
                if (children.length > 0) {
                    children.forEach((child, idx) => {
                        setTimeout(() => child.classList.add('visible'), idx * 100);
                    });
                }
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });
    revealElements.forEach(el => revealObserver.observe(el));

    // --- Typing Animation ---
    const typingEl = document.querySelector('.typing-text');
    if (typingEl) {
        const phrases = [
            'Web Developer',
            'UI/UX Designer',
            'Frontend Engineer',
            'Problem Solver'
        ];
        let phraseIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        let typeSpeed = 80;

        function typeLoop() {
            const current = phrases[phraseIdx];
            if (isDeleting) {
                typingEl.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                typeSpeed = 40;
            } else {
                typingEl.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIdx === current.length) {
                typeSpeed = 2000; // pause at end
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                typeSpeed = 400;
            }

            setTimeout(typeLoop, typeSpeed);
        }
        typeLoop();
    }

    // --- Theme Toggle (Dark/Light) ---
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // --- Work Page Filter ---
    const filterBtns = document.querySelectorAll('.filter__btn');
    const caseStudies = document.querySelectorAll('.case-study');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                caseStudies.forEach(study => {
                    if (filter === 'all' || study.dataset.category === filter) {
                        study.style.display = '';
                        setTimeout(() => study.classList.add('visible'), 50);
                    } else {
                        study.classList.remove('visible');
                        setTimeout(() => { study.style.display = 'none'; }, 300);
                    }
                });
            });
        });
    }

    // --- Counter Animation ---
    const counters = document.querySelectorAll('.stats__number[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = el.dataset.count;
                const suffix = el.dataset.suffix || '';
                const prefix = el.dataset.prefix || '';
                const duration = 1500;
                const start = 0;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
                    const current = Math.floor(eased * target);
                    el.textContent = prefix + current + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = prefix + target + suffix;
                    }
                }
                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const fields = contactForm.querySelectorAll('[required]');
        const formSuccess = document.getElementById('formSuccess');

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function showError(input, msg) {
            input.classList.add('error');
            const errorEl = input.parentElement.querySelector('.form__error');
            if (errorEl) {
                errorEl.textContent = msg;
                errorEl.classList.add('visible');
            }
        }

        function clearError(input) {
            input.classList.remove('error');
            const errorEl = input.parentElement.querySelector('.form__error');
            if (errorEl) errorEl.classList.remove('visible');
        }

        // Real-time validation
        fields.forEach(field => {
            field.addEventListener('blur', () => {
                if (field.type === 'email' && !validateEmail(field.value)) {
                    showError(field, 'Please enter a valid email');
                } else if (field.value.trim() === '') {
                    showError(field, 'This field is required');
                } else {
                    clearError(field);
                }
            });
            field.addEventListener('input', () => clearError(field));
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let hasError = false;

            fields.forEach(field => {
                if (field.type === 'email' && !validateEmail(field.value)) {
                    showError(field, 'Please enter a valid email');
                    hasError = true;
                } else if (field.value.trim() === '') {
                    showError(field, 'This field is required');
                    hasError = true;
                }
            });

            if (hasError) return;

            const submitBtn = contactForm.querySelector('[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = 'Sending...';
                submitBtn.disabled = true;
            }

            setTimeout(() => {
                if (formSuccess) {
                    formSuccess.classList.add('visible');
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                contactForm.reset();
                if (submitBtn) submitBtn.style.display = 'none';
            }, 1200);
        });
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // --- Keyboard accessibility ---
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks?.classList.contains('open')) {
            closeMenu();
            hamburger?.focus();
        }
    });

    // --- Page Transition ---
    const pageTransition = document.getElementById('pageTransition');
    if (pageTransition) {
        setTimeout(() => pageTransition.classList.add('loaded'), 100);
    }

    // --- Dynamic year ---
    document.querySelectorAll('.current-year').forEach(el => {
        el.textContent = new Date().getFullYear();
    });

});
