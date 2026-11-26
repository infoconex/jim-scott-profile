(() => {
  const currentYear = new Date().getFullYear();
  const year = String(currentYear);
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = year;
  });

  document.querySelectorAll('[data-years-since]').forEach((element) => {
    const startYear = Number(element.dataset.yearsSince);
    if (Number.isInteger(startYear) && startYear <= currentYear) {
      element.textContent = `${currentYear - startYear} years`;
    }
  });

  const printButton = document.querySelector('[data-print]');
  if (printButton) {
    printButton.addEventListener('click', () => window.print());
  }

  document.querySelectorAll('.mobile-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      const menu = link.closest('details');
      if (menu) menu.open = false;
    });
  });

  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('[data-back-to-top]');
  const updateScrollState = () => {
    const scrollPosition = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', scrollPosition > 12);
    if (backToTop) {
      const visible = scrollPosition > 240;
      backToTop.classList.toggle('is-visible', visible);
      backToTop.tabIndex = visible ? 0 : -1;
      backToTop.setAttribute('aria-hidden', String(!visible));
    }
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('pageshow', updateScrollState);
  updateScrollState();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      document.querySelector('.site-header .brand')?.focus({ preventScroll: true });
    });
  }
})();
