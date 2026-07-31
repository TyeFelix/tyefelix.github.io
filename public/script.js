/* ── Lucide icons ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  /* ── Header scroll behaviour ──────────────────────────── */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu ──────────────────────────────────────── */
  const toggle   = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const iconMenu = toggle?.querySelector('.icon-menu');
  const iconClose = toggle?.querySelector('.icon-close');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      if (iconMenu)  iconMenu.style.display  = open ? 'none'   : 'block';
      if (iconClose) iconClose.style.display = open ? 'block'  : 'none';
    });
  }

  /* ── Active nav links ─────────────────────────────────── */
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.site-nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href')?.replace(/\/$/, '') || '/';
    if (href === path || (href === '/' && path === '')) {
      a.classList.add('active');
    }
  });

  /* ── Fade-in on scroll ────────────────────────────────── */
  const fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show everything immediately
    fadeEls.forEach(el => el.classList.add('visible'));
  }

  /* Elements that should animate on page load immediately */
  document.querySelectorAll('.fade-in-load').forEach(el => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => el.classList.add('visible'));
    });
  });

  /* ── Contact form ─────────────────────────────────────── */
  const form = document.querySelector('#contact-form');
  const formWrap = document.querySelector('.contact-form-inner');
  const successMsg = document.querySelector('.form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      setTimeout(() => {
        if (formWrap) formWrap.style.display = 'none';
        if (successMsg) successMsg.classList.add('visible');
      }, 600);
    });
  }

  const resetBtn = document.querySelector('.form-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (form) { form.reset(); formWrap.style.display = 'block'; }
      if (successMsg) successMsg.classList.remove('visible');
    });
  }
});
