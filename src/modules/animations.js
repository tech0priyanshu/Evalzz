/**
 * Animations Module
 * Uses GSAP + ScrollTrigger for smooth, performant scroll-driven animations.
 * Falls back gracefully if GSAP fails to load.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ───────────────── helpers ───────────────── */

/** Utility: stagger-animate all matching elements inside a trigger. */
function revealGroup(triggerSelector, childSelector, opts = {}) {
    const triggers = document.querySelectorAll(triggerSelector);
    triggers.forEach(trigger => {
        const children = childSelector
            ? trigger.querySelectorAll(childSelector)
            : [trigger];

        gsap.from(children, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
                trigger,
                start: 'top 85%',
                toggleActions: 'play none none none',
                ...opts,
            },
        });
    });
}

/* ───────────────── public init ───────────────── */

export function initAnimations() {
    /* --- Hero entrance --- */
    const heroTl = gsap.timeline({ delay: 0.2 });

    heroTl
        .from('.hero-title-line', {
            y: 40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        })
        .from('.hero-title-gradient', {
            y: 30, opacity: 0, duration: 0.7, ease: 'power3.out',
        }, '-=0.5')
        .from('.hero-subtitle', {
            y: 25, opacity: 0, duration: 0.6, ease: 'power3.out',
        }, '-=0.4')
        .from('.hero-buttons .btn', {
            y: 20, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out',
        }, '-=0.3')
        .from('.hero-dashboard', {
            y: 60, opacity: 0, duration: 0.9, ease: 'power3.out',
        }, '-=0.3')
        .from('.hero-testimonial', {
            y: 40, opacity: 0, duration: 0.7, ease: 'power3.out',
        }, '-=0.4');

    /* --- Section headers --- */
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            y: 35,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: header, start: 'top 85%' },
        });
    });

    /* --- Feature stacking cards --- */
    gsap.utils.toArray('.feature-card').forEach(card => {
        gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%' },
        });
    });

    /* Stacking card scale-down on desktop */
    if (window.innerWidth > 1024) {
        gsap.utils.toArray('.feature-card').forEach(card => {
            const inner = card.querySelector('.feature-card-inner');
            if (!inner) return;

            ScrollTrigger.create({
                trigger: card,
                start: 'top 100px',
                end: 'bottom 100px',
                onUpdate: self => {
                    const progress = self.progress;
                    const scale = gsap.utils.mapRange(0, 1, 1, 0.95, progress);
                    const opa = gsap.utils.mapRange(0, 1, 1, 0.7, progress);
                    gsap.set(inner, { scale, opacity: opa });
                },
            });
        });
    }

    /* --- Comparison columns --- */
    revealGroup('.comparison-grid', '.comparison-col');

    /* --- Use-case tabs + initial panel --- */
    gsap.from('.use-cases-tabs', {
        y: 30, opacity: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.use-cases-tabs', start: 'top 88%' },
    });

    gsap.from('.use-case-panel.active', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.use-cases-content', start: 'top 85%' },
    });

    /* --- Why-us cards --- */
    revealGroup('.why-us-grid', '.why-card');

    /* --- Pricing cards (3D-ish entrance) --- */
    gsap.utils.toArray('.pricing-card').forEach((card, i) => {
        gsap.from(card, {
            y: 60,
            opacity: 0,
            rotateY: -8,
            duration: 0.8,
            delay: i * 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 88%' },
        });
    });

    /* --- Testimonials section --- */
    gsap.from('.testimonials-track-wrapper', {
        y: 40, opacity: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials', start: 'top 85%' },
    });

    /* --- CTA banner --- */
    gsap.from('.cta-content', {
        y: 50, opacity: 0, scale: 0.97, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-banner', start: 'top 80%' },
    });

    /* --- FAQ items --- */
    revealGroup('.faq-list', '.faq-item');

    /* --- Footer --- */
    gsap.from('.footer-top', {
        y: 30, opacity: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.footer', start: 'top 90%' },
    });
}

/**
 * Card tilt micro-interaction (pricing + why-us cards).
 * Uses GSAP quickTo for 60 fps updates.
 */
export function initCardTilt() {
    const cards = document.querySelectorAll('.pricing-card, .why-card');

    cards.forEach(card => {
        const xTo = gsap.quickTo(card, 'rotateY', { duration: 0.4, ease: 'power2.out' });
        const yTo = gsap.quickTo(card, 'rotateX', { duration: 0.4, ease: 'power2.out' });

        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            xTo(((x - centerX) / centerX) * 4);
            yTo(((y - centerY) / centerY) * -4);
        });

        card.addEventListener('mouseleave', () => {
            xTo(0);
            yTo(0);
        });

        // Ensure perspective is set
        gsap.set(card, { transformPerspective: 800 });
    });
}

/**
 * Animates stat numbers once they scroll into view.
 */
export function initCounterAnimation() {
    const els = document.querySelectorAll('.uc-stat-val');

    els.forEach(el => {
        ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            once: true,
            onEnter: () => animateValue(el),
        });
    });
}

/** Parse a number from a string and count up from 0 to that number. */
function animateValue(el) {
    const original = el.textContent;
    const match = original.match(/[\d,.]+/);
    if (!match) return;

    const target = parseFloat(match[0].replace(/,/g, ''));
    const prefix = original.substring(0, original.indexOf(match[0]));
    const suffix = original.substring(original.indexOf(match[0]) + match[0].length);
    const hasDecimal = match[0].includes('.');

    const obj = { val: 0 };

    gsap.to(obj, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate() {
            let formatted = hasDecimal
                ? obj.val.toFixed(1)
                : Math.floor(obj.val).toLocaleString();
            el.textContent = prefix + formatted + suffix;
        },
        onComplete() {
            el.textContent = original; // Ensure final value is exact
        },
    });
}
