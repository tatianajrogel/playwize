/**
 * Playwize - Interactive animations
 * Scroll-triggered reveal, counter animation, nav toggle
 */
(function () {
    'use strict';

    // ----- Scroll-triggered reveal (Intersection Observer) -----
    function initScrollAnimations() {
        var els = document.querySelectorAll('.animate-on-scroll');
        if (!els.length) return;

        // Mark elements already in view on load (avoids flash on inner pages)
        function markVisibleInView() {
            var h = window.innerHeight;
            els.forEach(function (el) {
                if (el.classList.contains('is-visible')) return;
                var rect = el.getBoundingClientRect();
                if (rect.top < h * 0.9) el.classList.add('is-visible');
            });
        }
        markVisibleInView();

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
        );

        els.forEach(function (el) {
            observer.observe(el);
        });
    }

    // ----- Counter animation (count up when section in view) -----
    function initCounterAnimation() {
        var section = document.querySelector('.counter-section');
        var counters = document.querySelectorAll('.counter-item .number[data-target]');
        if (!section || !counters.length) return;

        var counterObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    counterObserver.unobserve(entry.target);
                    entry.target.classList.add('is-visible');
                    var duration = 1800;

                    counters.forEach(function (el) {
                        var target = parseInt(el.getAttribute('data-target'), 10);
                        if (isNaN(target)) return;
                        el.textContent = '0';
                        var startTime = null;

                        function step(timestamp) {
                            if (!startTime) startTime = timestamp;
                            var progress = Math.min((timestamp - startTime) / duration, 1);
                            var easeOut = 1 - Math.pow(1 - progress, 3);
                            var current = Math.round(target * easeOut);
                            el.textContent = current;
                            if (progress < 1) requestAnimationFrame(step);
                            else el.textContent = target;
                        }
                        requestAnimationFrame(step);
                    });
                });
            },
            { threshold: 0.3 }
        );

        counterObserver.observe(section);
    }

    // ----- Nav toggle: hamburger <-> X and animate -----
    function initNavToggle() {
        var btn = document.getElementById('navToggle');
        var collapse = document.getElementById('navbarNav');
        if (!btn || !collapse) return;

        btn.addEventListener('click', function () {
            collapse.classList.toggle('show');
            btn.classList.toggle('is-open');
        });
    }

    // ----- Run on DOM ready -----
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            initScrollAnimations();
            initCounterAnimation();
            initNavToggle();
        });
    } else {
        initScrollAnimations();
        initCounterAnimation();
        initNavToggle();
    }
})();
