/* ========================================
   MY MULTIMEDIA LEARNING JOURNEY — main.js
   ======================================== */

// --- Sticky nav shadow on scroll -------------------------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 10
    ? '0 1px 16px rgba(0,0,0,0.06)'
    : 'none';
});

// --- Mobile nav toggle -----------------------------------
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// --- Lightbox --------------------------------------------
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

// Attach to gallery cards
document.querySelectorAll('.gallery-card[data-src]').forEach(card => {
  card.addEventListener('click', () => openLightbox(card.dataset.src));
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') openLightbox(card.dataset.src);
  });
});

// Attach to final preview
const finalPreview = document.querySelector('.final-preview[data-src]');
if (finalPreview) {
  finalPreview.addEventListener('click', () => openLightbox(finalPreview.dataset.src));
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// --- Scroll reveal animations ----------------------------
const revealEls = document.querySelectorAll(
  'section, .gallery-card, .outcome-card, .video-card, .audio-card, .contact-item'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Slight stagger for grid children
      const delay = entry.target.classList.contains('gallery-card') ||
                    entry.target.classList.contains('outcome-card')
        ? (Array.from(entry.target.parentElement.children).indexOf(entry.target) * 60)
        : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealEls.forEach(el => observer.observe(el));

// --- Active nav link highlighting ------------------------
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = a.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--black)' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));
