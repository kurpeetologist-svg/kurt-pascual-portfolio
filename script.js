(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);

  const header = document.querySelector('.site-header');
  const updateScrollUI = () => {
    const root = document.documentElement;
    const total = root.scrollHeight - root.clientHeight;
    progress.style.width = `${total > 0 ? (root.scrollTop / total) * 100 : 0}%`;
    header?.classList.toggle('scrolled', root.scrollTop > 24);
  };
  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });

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

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const tabs = [...group.querySelectorAll('[data-tab]')];
    const panels = [...group.querySelectorAll('[data-panel]')];
    const activate = (button) => {
      const tab = button.dataset.tab;
      tabs.forEach((b) => {
        const active = b === button;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
        b.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const active = panel.dataset.panel === tab;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    };
    tabs.forEach((button, index) => {
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(button.classList.contains('active')));
      button.tabIndex = button.classList.contains('active') ? 0 : -1;
      button.addEventListener('click', () => activate(button));
      button.addEventListener('keydown', (event) => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        tabs[next].focus(); activate(tabs[next]);
      });
    });
    panels.forEach((panel) => { panel.setAttribute('role','tabpanel'); panel.hidden = !panel.classList.contains('active'); });
  });

  const modal = document.querySelector('.modal');
  const modalImage = modal?.querySelector('img');
  const modalClose = modal?.querySelector('.modal-close');
  let modalTrigger = null;
  if (modal && modalImage && modalClose) {
    document.querySelectorAll('[data-modal-image]').forEach((button) => {
      button.addEventListener('click', () => {
        modalTrigger = button;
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
      modalTrigger?.focus();
    };
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
  }

  const subnavLinks = [...document.querySelectorAll('.case-subnav a[href^="#"]')];
  if (subnavLinks.length && 'IntersectionObserver' in window) {
    const sections = subnavLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      subnavLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
    }, { rootMargin: '-22% 0px -68% 0px', threshold: [0,.2,.5,1] });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const board = document.querySelector('.hero-board');
  if (board && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    board.addEventListener('pointermove', (event) => {
      const rect = board.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      board.style.transform = `perspective(1100px) rotateX(${y * -2.2}deg) rotateY(${x * 2.8}deg)`;
    });
    board.addEventListener('pointerleave', () => { board.style.transform = ''; });
  }

  document.querySelectorAll('[data-year]').forEach((year) => { year.textContent = new Date().getFullYear(); });
})();
