const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('[data-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    const tab = button.dataset.tab;
    const group = button.closest('[data-tab-group]');
    if (!group) return;
    group.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b === button));
    group.querySelectorAll('[data-panel]').forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === tab));
  });
});

const modal = document.querySelector('.modal');
const modalImage = modal?.querySelector('img');
const modalClose = modal?.querySelector('.modal-close');
if (modal && modalImage && modalClose) {
  document.querySelectorAll('[data-modal-image]').forEach((button) => {
    button.addEventListener('click', () => {
      modalImage.src = button.dataset.modalImage;
      modalImage.alt = button.dataset.modalAlt || '';
      modal.classList.add('open');
      document.body.classList.add('modal-open');
      modalClose.focus();
    });
  });
  const closeModal = () => {
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    modalImage.src = '';
  };
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
}

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
