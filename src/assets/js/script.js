/* ─── LOADER ─── */
window.addEventListener('load', () => {
setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
}, 1600);
});

/* ─── CURSOR ─── */
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animateCursor() {
rx += (mx - rx) * 0.14;
ry += (my - ry) * 0.14;
dot.style.left = mx + 'px';
dot.style.top = my + 'px';
ring.style.left = rx + 'px';
ring.style.top = ry + 'px';
requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .skill-chip, .carousel-btn, .social-item, .carousel-dot, .theme-toggle').forEach(el => {
el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ─── THEME TOGGLE ─── */
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const toggleIcon = document.getElementById('toggleIcon');
let dark = true;
themeToggle.addEventListener('click', () => {
dark = !dark;
html.setAttribute('data-theme', dark ? 'dark' : 'light');
toggleIcon.textContent = dark ? '🌙' : '☀️';
initParticles();
});

/* ─── PARTICLES ─── */
function initParticles() {
const isDark = html.getAttribute('data-theme') === 'dark';
if (window.pJSDom && window.pJSDom.length > 0) {
    window.pJSDom[0].pJS.fn.vendors.destroypJS();
    window.pJSDom = [];
}
particlesJS('particles-js', {
    particles: {
    number: { value: 60, density: { enable: true, value_area: 900 } },
    color: { value: isDark ? ['#7c3aed','#9d5cf6','#c4a3f9'] : ['#7c3aed','#6d28d9','#4c1d95'] },
    shape: { type: 'circle' },
    opacity: { value: isDark ? 0.35 : 0.25, random: true, anim: { enable: true, speed: 1, opacity_min: 0.05 } },
    size: { value: 2.5, random: true, anim: { enable: true, speed: 2, size_min: 0.3 } },
    line_linked: {
        enable: true,
        distance: 140,
        color: isDark ? '#7c3aed' : '#9d5cf6',
        opacity: isDark ? 0.15 : 0.1,
        width: 1
    },
    move: {
        enable: true, speed: 1.2, direction: 'none', random: true,
        straight: false, out_mode: 'out', bounce: false,
        attract: { enable: false }
    }
    },
    interactivity: {
    detect_on: 'canvas',
    events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: true, mode: 'push' },
        resize: true
    },
    modes: {
        grab: { distance: 180, line_linked: { opacity: isDark ? 0.5 : 0.35 } },
        push: { particles_nb: 3 }
    }
    },
    retina_detect: true
});
}
initParticles();

/* ─── HAMBURGER ─── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
hamburger.classList.toggle('open');
mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-menu a').forEach(a => {
a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
});
});

/* ─── NAV SCROLL ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
navbar.classList.toggle('scrolled', window.scrollY > 40);
updateActiveLink();
});

/* ─── ACTIVE NAV LINK ─── */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
function updateActiveLink() {
let current = '';
sections.forEach(s => {
    const top = s.offsetTop - 100;
    if (window.scrollY >= top) current = s.id;
});
navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
});
}

/* ─── REVEAL ON SCROLL ─── */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
entries.forEach((e, i) => {
    if (e.isIntersecting) {
    setTimeout(() => e.target.classList.add('visible'), i * 80);
    observer.unobserve(e.target);
    }
});
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

/* ─── SKILL CHIPS STAGGER ─── */
const chipObs = new IntersectionObserver(entries => {
entries.forEach(e => {
    if (e.isIntersecting) {
    const chips = e.target.querySelectorAll('.skill-chip');
    chips.forEach((c, i) => {
        c.style.opacity = '0';
        c.style.transform = 'translateY(20px)';
        setTimeout(() => {
        c.style.transition = 'opacity 0.4s ease, transform 0.4s ease, border-color 0.25s, box-shadow 0.25s, background 0.25s';
        c.style.opacity = '1';
        c.style.transform = 'translateY(0)';
        }, i * 60);
    });
    chipObs.unobserve(e.target);
    }
});
}, { threshold: 0.1 });
document.querySelectorAll('.skills-groups').forEach(g => chipObs.observe(g));

/* ─── TYPED EFFECT ─── */
const roles = ['Desenvolvedor Web', 'Front-End Developer', 'Back-End Developer', 'UI/UX Enthusiast', 'Full-Stack Developer'];
let roleIndex = 0, charIndex = 0, typing = true;
const typedEl = document.getElementById('typed-text');
function typeEffect() {
const current = roles[roleIndex];
if (typing) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) { typing = false; setTimeout(typeEffect, 1800); return; }
} else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) { typing = true; roleIndex = (roleIndex + 1) % roles.length; }
}
setTimeout(typeEffect, typing ? 80 : 40);
}
setTimeout(typeEffect, 2000);

/* ─── CAROUSEL ─── */
const cards = document.querySelectorAll('.project-card');
const track = document.getElementById('carouselTrack');
const dotsContainer = document.getElementById('carouselDots');
const total = cards.length;
let current = 0;

function buildDots() {
dotsContainer.innerHTML = '';
for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(d);
}
}
buildDots();

function positionCards(active) {
cards.forEach((card, i) => {
    const offset = i - active;
    const absOff = Math.abs(offset);
    const x = offset * 220;
    const z = -absOff * 120;
    const scale = absOff === 0 ? 1 : absOff === 1 ? 0.82 : 0.68;
    const opacity = absOff === 0 ? 1 : absOff === 1 ? 0.6 : 0.35;
    const rotate = offset * 6;
    card.style.transform = `translate(calc(-50% + ${x}px), -50%) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`;
    card.style.opacity = opacity;
    card.style.zIndex = total - absOff;
    card.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1), opacity 0.5s';
    card.classList.toggle('active', i === active);
});
document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === active));
}

function goTo(idx) {
current = (idx + total) % total;
positionCards(current);
}
positionCards(0);

document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));
document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));

// Touch/drag on carousel
let dragStartX = 0;
track.parentElement.addEventListener('touchstart', e => { dragStartX = e.touches[0].clientX; });
track.parentElement.addEventListener('touchend', e => {
const dx = e.changedTouches[0].clientX - dragStartX;
if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
});