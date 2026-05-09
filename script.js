/* ══════════════════════════════════════════
   NIDHIN SEEMKUMAR — Portfolio Script
   ══════════════════════════════════════════ */

(function () {
    'use strict';

    /* ── Scrolled header ─────────────────── */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    /* ── Mobile menu ─────────────────────── */
    const burger      = document.getElementById('burger');
    const mobOverlay  = document.getElementById('mobOverlay');
    const mobClose    = document.getElementById('mobClose');
    const mobLinks    = document.querySelectorAll('.mob-link');

    function openMenu()  { mobOverlay.classList.add('open');  burger.classList.add('open');  document.body.style.overflow = 'hidden'; }
    function closeMenu() { mobOverlay.classList.remove('open'); burger.classList.remove('open'); document.body.style.overflow = ''; }

    burger.addEventListener('click', () => mobOverlay.classList.contains('open') ? closeMenu() : openMenu());
    mobClose.addEventListener('click', closeMenu);
    mobLinks.forEach(l => l.addEventListener('click', closeMenu));

    /* ── Active nav link ─────────────────── */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function syncNav() {
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
        });
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    }
    window.addEventListener('scroll', syncNav, { passive: true });
    syncNav();

    /* ── IntersectionObserver reveals ────── */
    const reveals = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(el => revealObs.observe(el));

    /* ── Typing effect ───────────────────── */
    const typedEl = document.getElementById('typedText');
    const phrases = [
        'scalable web apps.',
        'AI-powered solutions.',
        'beautiful interfaces.',
        'RESTful APIs.',
        'memorable experiences.'
    ];
    let pIdx = 0, cIdx = 0, deleting = false;

    function type() {
        if (!typedEl) return;
        const phrase = phrases[pIdx];
        typedEl.textContent = deleting ? phrase.slice(0, --cIdx) : phrase.slice(0, ++cIdx);

        let wait = deleting ? 42 : 75;
        if (!deleting && cIdx === phrase.length)   { wait = 2200; deleting = true; }
        else if (deleting && cIdx === 0)           { deleting = false; pIdx = (pIdx + 1) % phrases.length; wait = 380; }

        setTimeout(type, wait);
    }
    setTimeout(type, 900);

    /* ── Skill card spotlight effect ────── */
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
            card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100) + '%');
        });
    });

    /* ── Smooth scroll (offset for nav) ─── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        });
    });

    /* ── Orb parallax on mouse move ─────── */
    const orbs = document.querySelectorAll('.orb');
    window.addEventListener('mousemove', e => {
        const xFrac = (e.clientX / window.innerWidth  - 0.5);
        const yFrac = (e.clientY / window.innerHeight - 0.5);
        orbs.forEach((orb, i) => {
            const factor = (i + 1) * 14;
            orb.style.transform = `translate(${xFrac * factor}px, ${yFrac * factor}px)`;
        });
    }, { passive: true });

})();