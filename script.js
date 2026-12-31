/* Portfolio Interactivity — Vanilla ES6 (no dependencies) */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* 1. Theme Toggle & Persistence */
    const body = document.body;
    const themeToggleBtn = document.getElementById('theme-toggle');

    function applyInitialTheme() {
        let savedTheme = null;
        try {
            savedTheme = localStorage.getItem('theme');
        } catch (err) {
            savedTheme = null;
        }

        if (savedTheme === 'dark-mode' || savedTheme === 'light-mode') {
            body.classList.remove('light-mode', 'dark-mode');
            body.classList.add(savedTheme);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
        }
    }

    applyInitialTheme();

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            const isDark = body.classList.contains('dark-mode');
            const nextTheme = isDark ? 'light-mode' : 'dark-mode';
            body.classList.remove('light-mode', 'dark-mode');
            body.classList.add(nextTheme);
            try {
                localStorage.setItem('theme', nextTheme);
            } catch (err) {
                /* ignore storage errors */
            }
        });
    }

    /* 2. Mobile Nav Drawer */
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    function closeNavDrawer() {
        if (navLinks && navToggle) {
            navLinks.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    }

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeNavDrawer);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                closeNavDrawer();
            }
        });
    }

    /* 3. Email Obfuscation */
    function setEmailLinks() {
        const user = 'rakeshnehete1';
        const domain = 'gmail.com';
        const addr = user + '@' + domain;
        const mailto = 'mailto:' + addr;

        const emailLink = document.getElementById('email-link');
        if (emailLink) {
            emailLink.setAttribute('href', mailto);
            emailLink.setAttribute('title', addr);
        }

        const footerEmail = document.getElementById('footer-email');
        if (footerEmail) {
            footerEmail.setAttribute('href', mailto);
            footerEmail.textContent = addr;
        }
    }

    /* Avoid abrupt jump-to-top when clicking unconfigured placeholder # links */
    function initPlaceholderLinks() {
        document.querySelectorAll('a[data-placeholder="true"]').forEach(function (link) {
            link.addEventListener('click', function (event) {
                if (link.getAttribute('href') === '#') {
                    event.preventDefault();
                }
            });
        });
    }

    /* 4. Animated Stat Counters (performance.now elapsed timing) */
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (Number.isNaN(target)) {
            return;
        }
        if (prefersReducedMotion) {
            el.textContent = String(target);
            return;
        }

        const duration = 1500;
        const startTime = performance.now();

        function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(target * eased));

            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                el.textContent = String(target);
            }
        }

        requestAnimationFrame(tick);
    }

    function initCounters() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        if (!counters.length) {
            return;
        }
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            counters.forEach(function (el) {
                el.textContent = el.getAttribute('data-target') || '0';
            });
            return;
        }

        const observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        counters.forEach(function (counter) {
            observer.observe(counter);
        });
    }

    /* 5–7. Class-Based Scroll Reveals (preserves CSS :hover transforms) */
    function initReveals() {
        const sections = document.querySelectorAll('.fade-in-up');
        const strengthCards = document.querySelectorAll('.strength-card');
        const timelineItems = document.querySelectorAll('.timeline-item');

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            sections.forEach(function (el) { el.classList.add('visible'); });
            strengthCards.forEach(function (el) { el.classList.add('revealed'); });
            timelineItems.forEach(function (el) { el.classList.add('revealed'); });
            return;
        }

        const sectionObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01 });

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });

        const cardObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
                    window.setTimeout(function () {
                        el.classList.add('revealed');
                    }, delay);
                    obs.unobserve(el);
                }
            });
        }, { threshold: 0.05 });

        strengthCards.forEach(function (card, idx) {
            card.setAttribute('data-delay', String(idx * 100));
            cardObserver.observe(card);
        });

        const timelineObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01 });

        timelineItems.forEach(function (item) {
            timelineObserver.observe(item);
        });
    }

    /* 8. Active Nav Scrollspy (handles short final #contact section) */
    const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll('a[href^="#"]')) : [];
    const trackedSections = navAnchors
        .map(function (anchor) {
            const id = anchor.getAttribute('href').slice(1);
            return document.getElementById(id);
        })
        .filter(Boolean);

    function highlightNav() {
        if (!navAnchors.length || !trackedSections.length) {
            return;
        }

        const scrollPos = window.scrollY + 120;
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        let activeId = trackedSections[0].id;

        if (atBottom) {
            activeId = trackedSections[trackedSections.length - 1].id;
        } else {
            trackedSections.forEach(function (section) {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                if (scrollPos >= top && scrollPos < bottom) {
                    activeId = section.id;
                }
            });
        }

        navAnchors.forEach(function (anchor) {
            const matches = anchor.getAttribute('href') === '#' + activeId;
            anchor.classList.toggle('active', matches);
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });

    document.addEventListener('DOMContentLoaded', function () {
        setEmailLinks();
        initPlaceholderLinks();
        initCounters();
        initReveals();
        highlightNav();
    });
})();
