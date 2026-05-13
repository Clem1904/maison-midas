// ============ INTRO ANIMATION ============
// Joue à chaque chargement de la page
(function handleIntro() {
  const overlay = document.getElementById('introOverlay');
  const body = document.body;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Accessibilité : on retire l'overlay et la classe intro-playing
    if (overlay) overlay.style.display = 'none';
    body.classList.remove('intro-playing');
    return;
  }

  // Lancement de l'animation
  // À 2.6s on déclenche le fade-in du contenu (juste avant le fade-out de l'overlay)
  setTimeout(() => {
    body.classList.add('intro-finishing');
  }, 2600);

  // À 3.4s on retire complètement l'overlay et la classe
  setTimeout(() => {
    if (overlay) overlay.style.display = 'none';
    body.classList.remove('intro-playing', 'intro-finishing');
  }, 3400);
})();

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
}, { passive: true });

// Form toggle
const formToggle = document.getElementById('formToggle');
const formWrapper = document.getElementById('formWrapper');
formToggle.addEventListener('click', () => {
  formWrapper.classList.toggle('open');
  formToggle.classList.toggle('open');
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('.section, .stats').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Mobile menu toggle (simple)
const mobileToggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.nav');
if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('mobile-open');
  });
}
