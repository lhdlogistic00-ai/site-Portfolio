// Navigation burger
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('#menu');
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Année dynamique
const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Fermer le menu après clic sur un lien (mobile)
document.querySelectorAll('.nav-list a').forEach((a) => {
  a.addEventListener('click', () => {
    navList.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});