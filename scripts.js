// =============================================
// 1. ROUTAGE SPA
// =============================================
const pages = {
    accueil: document.getElementById('page-accueil'),
    specialites: document.getElementById('page-specialites'),
    medecins: document.getElementById('page-medecins'),
    avis: document.getElementById('page-avis'),
    rdv: document.getElementById('page-rdv')
};

function navigateTo(pageId) {
    Object.values(pages).forEach(p => p.classList.remove('active'));
    if (pages[pageId]) {
        pages[pageId].classList.add('active');
        history.pushState(null, '', '#' + pageId);
    }
    document.getElementById('navLinks').classList.remove('open');
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.fontWeight = (link.dataset.page === pageId) ? '700' : '500';
    });
}

document.addEventListener('click', function (e) {
    const link = e.target.closest('[data-page]');
    if (link) {
        e.preventDefault();
        const page = link.dataset.page;
        if (page && pages[page]) {
            navigateTo(page);
        }
    }
});

function handleHash() {
    const hash = window.location.hash.replace('#', '') || 'accueil';
    if (pages[hash]) {
        navigateTo(hash);
    } else {
        navigateTo('accueil');
    }
}

window.addEventListener('hashchange', handleHash);
window.addEventListener('load', handleHash);

// =============================================
// 2. CARROUSEL
// =============================================
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dots .dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(index) {
    if (!slides.length) return;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    if (!slides.length) return;
    let next = (currentSlide + 1) % slides.length;
    goToSlide(next);
}

function startSlider() {
    if (!slides.length) return;
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

if (slides.length) {
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopSlider();
            goToSlide(index);
            startSlider();
        });
    });
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mouseenter', stopSlider);
        hero.addEventListener('mouseleave', startSlider);
    }
    startSlider();
}

// =============================================
// 3. MENU HAMBURGER
// =============================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// =============================================
// 4. FORMULAIRE RDV
// =============================================
const form = document.getElementById('rdvForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('✅ Votre demande de rendez-vous a bien été envoyée. Nous vous recontacterons sous 24h.');
        form.reset();
    });
}

