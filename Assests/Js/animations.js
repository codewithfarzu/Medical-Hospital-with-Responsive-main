// ============================================================
//  GSAP Animations — Medical Hospital
//  Requires: gsap.min.js + ScrollTrigger.min.js
// ============================================================

gsap.registerPlugin(ScrollTrigger);

// ── Helpers ──────────────────────────────────────────────────
function st(trigger, options = {}) {
    return {
        scrollTrigger: {
            trigger,
            start: 'top 85%',
            toggleActions: 'play none none none',
            ...options,
        },
    };
}

// ── Text Splitter ─────────────────────────────────────────────
// Splits [data-split="words"] or [data-split="chars"] into
// individual <span> wrappers so GSAP can animate each piece.
function splitText(el) {
    const type = el.dataset.split; // "words" | "chars"
    const original = el.innerHTML;

    // Preserve <br> tags by replacing them temporarily
    const safe = original.replace(/<br\s*\/?>/gi, '|||BR|||');
    const text = safe.replace(/<[^>]+>/g, ''); // strip other tags

    let parts;
    if (type === 'chars') {
        parts = text.split('').map(ch =>
            ch === ' ' ? '<span class="split-space"> </span>'
                : ch === '|' ? '' // skip our BR placeholder chars
                    : `<span class="split-char" style="display:inline-block">${ch}</span>`
        );
        // Rebuild BR
        el.innerHTML = parts.join('').replace(/\|\|\|BR\|\|\|/g, '<br>');
    } else {
        // words
        parts = text.split(' ').filter(w => w.length).map(w =>
            `<span class="split-word" style="display:inline-block; margin-right:0.25em">${w}</span>`
        );
        el.innerHTML = parts.join(' ').replace(/\|\|\|BR\|\|\|/g, '<br>');
    }

    return el.querySelectorAll(type === 'chars' ? '.split-char' : '.split-word');
}

// Run splitter on all marked elements and store spans
const splitMap = new Map();
document.querySelectorAll('[data-split]').forEach(el => {
    splitMap.set(el, splitText(el));
});

// Helper: animate split spans for a given element
function animateSplit(el, fromVars, scrollTriggerOptions = {}) {
    const spans = splitMap.get(el);
    if (!spans || !spans.length) return;
    gsap.from(spans, {
        ...fromVars,
        stagger: 0.03,
        scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
            ...scrollTriggerOptions,
        },
    });
}


// ════════════════════════════════════════════════════════════
//  PAGE LOAD ANIMATIONS (no scroll)
// ════════════════════════════════════════════════════════════

// ── Header ───────────────────────────────────────────────────
gsap.from('header', {
    y: -80, opacity: 0, duration: 0.9, ease: 'power3.out',
});
gsap.from('.logo', {
    x: -50, opacity: 0, duration: 0.8, delay: 0.3, ease: 'power3.out',
});
gsap.from('.contact-1 .col-4', {
    y: -30, opacity: 0, duration: 0.6, delay: 0.4, stagger: 0.15, ease: 'power2.out',
});

// ── Nav ───────────────────────────────────────────────────────
gsap.from('nav', {
    y: -20, opacity: 0, duration: 0.6, delay: 0.7, ease: 'power2.out',
});
gsap.from('nav ul li', {
    y: -15, opacity: 0, duration: 0.5, delay: 0.9, stagger: 0.08, ease: 'power2.out',
});
gsap.from('nav .social a', {
    y: -15, opacity: 0, duration: 0.5, delay: 1.1, stagger: 0.08, ease: 'power2.out',
});

// ── Banner ────────────────────────────────────────────────────
// Chars animation on the banner h2
const bannerH2 = document.querySelector('.banner h2');
const bannerP = document.querySelector('.banner p:not(.hide)');

const bannerTl = gsap.timeline({ delay: 0.6 });

if (bannerH2 && splitMap.has(bannerH2)) {
    bannerTl.from(splitMap.get(bannerH2), {
        y: 80,
        opacity: 0,
        rotateX: -90,
        transformOrigin: '50% 50% -20px',
        duration: 0.7,
        ease: 'back.out(1.5)',
        stagger: 0.025,
    });
}

if (bannerP && splitMap.has(bannerP)) {
    bannerTl.from(splitMap.get(bannerP), {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.02,
    }, '-=0.3');
}

bannerTl.from('.banner .btn', {
    y: 30, opacity: 0, scale: 0.85, duration: 0.6, ease: 'back.out(1.7)',
}, '-=0.2');


// ════════════════════════════════════════════════════════════
//  SCROLL ANIMATIONS
// ════════════════════════════════════════════════════════════

// ── Wrap-1 — Best Treat ───────────────────────────────────────
gsap.from('.best-treat', {
    y: 70, opacity: 0, duration: 0.7, stagger: 0.15,
    ease: 'power3.out', clearProps: 'transform',
    ...st('.wrap-1'),
});

// Text inside each card — words stagger after card appears
document.querySelectorAll('.best-treat').forEach((card, i) => {
    const h2 = card.querySelector('h2[data-split]');
    const p = card.querySelector('p[data-split]');
    const delay = 0.15 * i + 0.3;

    if (h2 && splitMap.has(h2)) {
        gsap.from(splitMap.get(h2), {
            y: 20, opacity: 0, duration: 0.4, stagger: 0.04,
            ease: 'power2.out', delay,
            ...st('.wrap-1'),
        });
    }
    if (p && splitMap.has(p)) {
        gsap.from(splitMap.get(p), {
            y: 15, opacity: 0, duration: 0.35, stagger: 0.02,
            ease: 'power2.out', delay: delay + 0.15,
            ...st('.wrap-1'),
        });
    }
});


// ── Wrap-2 — Why Choose Us ────────────────────────────────────
const wrap2H2 = document.querySelector('.wrap-2 h2[data-split]');
const wrap2P = document.querySelector('.wrap-2 > .container > p[data-split]');

if (wrap2H2) animateSplit(wrap2H2, { y: 40, opacity: 0, duration: 0.5, ease: 'power3.out' });
if (wrap2P) animateSplit(wrap2P, { y: 20, opacity: 0, duration: 0.4, ease: 'power2.out' });

// Left professional — slide from left word by word
document.querySelectorAll('.wrap-2 .col-4:first-child [data-split]').forEach(el => {
    animateSplit(el, { x: -40, opacity: 0, duration: 0.45, ease: 'power3.out' });
});

// Nurse image
gsap.from('.wrap-2 .nurse', {
    scale: 0.8, opacity: 0, duration: 1, ease: 'power3.out',
    ...st('.wrap-2 .nurse'),
});

// Right professional — slide from right word by word
document.querySelectorAll('.wrap-2 .col-4:last-child [data-split]').forEach(el => {
    animateSplit(el, { x: 40, opacity: 0, duration: 0.45, ease: 'power3.out' });
});


// ── Wrap-3 — Stats ────────────────────────────────────────────
gsap.from('.progress', {
    scale: 0.7, opacity: 0, duration: 0.7, stagger: 0.15,
    ease: 'back.out(1.5)', ...st('.wrap-3'),
});
gsap.from('.progress i', {
    y: -30, opacity: 0, duration: 0.6, stagger: 0.15,
    ease: 'power3.out', ...st('.wrap-3'),
});
gsap.from('.progress h3', {
    y: 20, opacity: 0, duration: 0.5, stagger: 0.15,
    ease: 'power2.out', ...st('.wrap-3'),
});


// ── Wrap-4 — How We Work ──────────────────────────────────────
const work2H2 = document.querySelector('.wrap-4 .work-2 h2[data-split]');
const work2P = document.querySelector('.wrap-4 .work-2 p[data-split]');
const creatH2 = document.querySelector('.wrap-4 .creat h2[data-split]');
const creatP = document.querySelector('.wrap-4 .creat p[data-split]');

if (work2H2) animateSplit(work2H2, { x: -50, opacity: 0, duration: 0.5, ease: 'power3.out' });
if (work2P) animateSplit(work2P, { x: -30, opacity: 0, duration: 0.4, ease: 'power2.out' });
if (creatH2) animateSplit(creatH2, { x: 50, opacity: 0, duration: 0.5, ease: 'power3.out' });
if (creatP) animateSplit(creatP, { x: 30, opacity: 0, duration: 0.4, ease: 'power2.out' });

gsap.from('.wrap-4 .image-1', {
    y: 50, opacity: 0, duration: 0.7, stagger: 0.2,
    ease: 'power3.out', ...st('.wrap-4 .two-img'),
});
gsap.from('.wrap-4 .btn', {
    y: 20, opacity: 0, duration: 0.5, ease: 'power2.out',
    ...st('.wrap-4 .btn'),
});
gsap.from('.accordian', {
    x: 60, opacity: 0, duration: 0.6, stagger: 0.12,
    ease: 'power3.out', ...st('.acc'),
});


// ── Wrap-5 — Gallery ─────────────────────────────────────────
const galleryH2 = document.querySelector('.wrap-5 .gallery h2[data-split]');
const galleryP = document.querySelector('.wrap-5 .gallery p[data-split]');

if (galleryH2) animateSplit(galleryH2, {
    y: 0, opacity: 0, scale: 0.5, rotateY: 90,
    transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)',
});
if (galleryP) animateSplit(galleryP, {
    y: 20, opacity: 0, duration: 0.4, ease: 'power2.out',
});

gsap.from('.wrap-5 .col-4', {
    scale: 0.85, opacity: 0, duration: 0.6, stagger: 0.1,
    ease: 'power3.out', ...st('.wrap-5 .row'),
});


// ── Wrap-6 — Team ─────────────────────────────────────────────
const teamH2 = document.querySelector('.wrap-6 .team h2[data-split]');
const teamP = document.querySelector('.wrap-6 .team p[data-split]');

if (teamH2) animateSplit(teamH2, {
    y: 0, opacity: 0, scale: 0.5, rotateY: 90,
    transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)',
});
if (teamP) animateSplit(teamP, {
    y: 20, opacity: 0, duration: 0.4, ease: 'power2.out',
});

gsap.from('.wrap-6 .profile', {
    y: 80, opacity: 0, rotateY: 15, duration: 0.8, stagger: 0.15,
    ease: 'power3.out', ...st('.wrap-6 .row'),
});

// Doctor names stagger after profile cards
document.querySelectorAll('.wrap-6 .text-2 h3[data-split]').forEach((el, i) => {
    animateSplit(el, {
        y: 15, opacity: 0, duration: 0.4, ease: 'power2.out',
    }, { start: 'top 85%' });
});


// ── Wrap-7 — CTA ──────────────────────────────────────────────
const offerP = document.querySelector('.wrap-7 .offer p[data-split]');
if (offerP) animateSplit(offerP, {
    x: -20, opacity: 0, duration: 0.45, ease: 'power3.out',
}, { trigger: '.wrap-7', start: 'top 85%' });

gsap.from('.wrap-7 .btn', {
    x: 80, opacity: 0, duration: 0.8, ease: 'power3.out',
    ...st('.wrap-7'),
});


// ── Wrap-8 — Contact Footer ───────────────────────────────────
gsap.from('.wrap-8 .col-3', {
    y: 60, opacity: 0, duration: 0.7, stagger: 0.15,
    ease: 'power3.out', ...st('.wrap-8'),
});

document.querySelectorAll('.wrap-8 h2[data-split]').forEach(el => {
    animateSplit(el, { x: -25, opacity: 0, duration: 0.4, ease: 'power2.out' });
});

gsap.from('.wrap-8 .link p, .wrap-8 .work-3 p', {
    x: -20, opacity: 0, duration: 0.4, stagger: 0.07,
    ease: 'power2.out', ...st('.wrap-8 .link'),
});

gsap.from('.wrap-8 .mail, .wrap-8 .call, .wrap-8 .add', {
    x: -30, opacity: 0, duration: 0.5, stagger: 0.12,
    ease: 'power2.out', ...st('.wrap-8 .contact-2'),
});

gsap.from('.wrap-8 form label, .wrap-8 form textarea', {
    y: 20, opacity: 0, duration: 0.4, stagger: 0.1,
    ease: 'power2.out', ...st('.wrap-8 .enquiry'),
});

gsap.from('.social-3 a', {
    scale: 0, opacity: 0, duration: 0.4, stagger: 0.08,
    ease: 'back.out(2)', ...st('.social-3'),
});


// ── Footer ────────────────────────────────────────────────────
gsap.from('footer p', {
    y: 20, opacity: 0, duration: 0.6, ease: 'power2.out',
    ...st('footer'),
});
