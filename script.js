'use strict';
const nav = document.getElementById('primary-nav');
const toggle = document.querySelector('.menu-toggle');
if (nav && toggle) {
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
}
const reveal = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .07, rootMargin: '0px 0px -40px 0px' });
  reveal.forEach(el => observer.observe(el));
} else reveal.forEach(el => el.classList.add('visible'));
const cases = {
  flea: { name: '613 Flea Market', label: 'BRAND IDENTITY / EVENT', image: 'assets/fleamarket.webp', alt: '613 Flea Market floral hanging banners', description: 'A community-oriented market identity that uses expressive florals, colourful graphics and playful visual communication to bring makers and neighbours together.' },
  type: { name: 'TYPE', label: 'TYPOGRAPHY / PERSONAL', image: 'assets/type-study.webp', alt: 'TYPE typography experiment using a geometric grid', description: 'A personal typographic experiment exploring visual balance, structure and the Hermann grid through carefully composed letterforms.' },
  data: { name: 'Public Data Storytelling', label: 'INFORMATION DESIGN', image: 'assets/public-data.webp', alt: 'Abstract visual interpretation of data storytelling', description: 'Information design work exploring how complex public data and information can become clearer, more accessible and more engaging.' }
};
const dialog = document.getElementById('project-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
    const item = cases[button.dataset.project]; if (!item) return;
    document.getElementById('dialog-title').textContent = item.name;
    document.getElementById('dialog-label').textContent = item.label;
    document.getElementById('dialog-description').textContent = item.description;
    const img = document.getElementById('dialog-image'); img.src = item.image; img.alt = item.alt;
    dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
}
document.getElementById('year').textContent = new Date().getFullYear();
