/**
 * CLASSIFIED AVENGERS EVENT CARDS & DOSSIER EXPERIENTIAL JS SYSTEM
 * S.H.I.E.L.D. Command & Stark HUD Interactive Engine
 */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initSpotlightEffect();
        initDossierModals();
        initAccessibility();
        initScrollSpy();
    });

    /**
     * ScrollSpy for Navbar Active Section Underline & Theme Update
     */
    function initScrollSpy() {
        const sections = document.querySelectorAll('#workshop, #paperpresentation, #flagship');
        const nav = document.querySelector('.avng-desktop-nav');
        if (!sections.length || !nav) return;

        const observerOptions = {
            root: null,
            rootMargin: '-25% 0px -45% 0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    nav.setAttribute('data-active', id);
                    if (window.setCinematicTheme) {
                        window.setCinematicTheme(id);
                    }
                }
            });
        }, observerOptions);

        sections.forEach(function (sec) {
            observer.observe(sec);
        });
    }

    /**
     * 1. Interactive Cursor Color Reveal Spotlight Effect
     */
    function initSpotlightEffect() {
        const imageWraps = document.querySelectorAll('.avng-card-img-wrap');

        imageWraps.forEach(function (wrap) {
            wrap.addEventListener('mousemove', function (e) {
                const rect = wrap.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;

                wrap.style.setProperty('--mouse-x', x.toFixed(2) + '%');
                wrap.style.setProperty('--mouse-y', y.toFixed(2) + '%');
                wrap.classList.add('spotlight-active');
            });

            wrap.addEventListener('mouseenter', function () {
                wrap.classList.add('spotlight-active');
            });

            wrap.addEventListener('mouseleave', function () {
                wrap.classList.remove('spotlight-active');
            });

            // Touch support for mobile devices
            wrap.addEventListener('touchmove', function (e) {
                if (e.touches.length > 0) {
                    const touch = e.touches[0];
                    const rect = wrap.getBoundingClientRect();
                    const x = ((touch.clientX - rect.left) / rect.width) * 100;
                    const y = ((touch.clientY - rect.top) / rect.height) * 100;

                    wrap.style.setProperty('--mouse-x', x.toFixed(2) + '%');
                    wrap.style.setProperty('--mouse-y', y.toFixed(2) + '%');
                    wrap.classList.add('spotlight-active');
                }
            }, { passive: true });
        });
    }

    /**
     * 2. Inline Expanding Dossier Folder Component (No Popups / No Modals)
     */
    function initDossierModals() {
        // Intercept all VIEW MORE / Mission Dossier button clicks
        const dossierButtons = document.querySelectorAll('.btn-mission-dossier, [data-dossier-target]');

        dossierButtons.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();

                const cardCol = btn.closest('.avng-card-col');
                if (!cardCol) return;

                // Close any currently expanded folder first for clean single expansion
                document.querySelectorAll('.avng-card-col.is-expanded').forEach(function (col) {
                    if (col !== cardCol) {
                        col.classList.remove('is-expanded');
                    }
                });

                // Toggle expansion on target card
                cardCol.classList.add('is-expanded');

                // Smoothly scroll to bring the top of the expanded card folder into comfortable view
                const cardTop = cardCol.getBoundingClientRect().top + window.pageYOffset - 90;
                window.scrollTo({
                    top: cardTop,
                    behavior: 'smooth'
                });
            });
        });

        // Close button handlers inside expanded dossier panels
        document.addEventListener('click', function (e) {
            const closeBtn = e.target.closest('.btn-dossier-close');
            if (closeBtn) {
                e.preventDefault();
                e.stopPropagation();

                const cardCol = closeBtn.closest('.avng-card-col');
                if (cardCol) {
                    cardCol.classList.remove('is-expanded');
                }
            }
        });
    }

    /**
     * 3. Accessibility Controls (Keyboard ESC)
     */
    function initAccessibility() {
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' || e.keyCode === 27) {
                // Handle collapse for inline folders
                const expanded = document.querySelector('.avng-card-col.is-expanded');
                if (expanded) {
                    expanded.classList.remove('is-expanded');
                }
            }
        });
    }

    // Expose utility to global window scope for inline button fallbacks
    window.openClassifiedDossier = function (modalId) {
        // Fallback or empty logic if necessary
    };

    window.closeClassifiedDossier = function (modalId) {
        if (modal) closeDossierModal(modal);
    };

})();
