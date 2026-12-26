// Back-to-top button, the same as on the STIFF page. Loaded by every page of this site.
(() => {
  const style = document.createElement('style');
  style.textContent = `
    .to-top {
      position: fixed; right: 1.2rem; bottom: 1.2rem; z-index: 40; width: 44px; height: 44px; padding: 0; border-radius: 50%;
      border: none; background: #363636; color: #fff; font-size: 1.2rem; cursor: pointer;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25); opacity: 0; visibility: hidden; transition: opacity .2s, visibility .2s, background-color .15s;
    }
    .to-top.show { opacity: 1; visibility: visible; }
    .to-top:hover { background: #000; }
    @media print { .to-top { display: none; } }`;
  document.head.append(style);

  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '&#8593;';
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.append(toTop);

  const update = () => toTop.classList.toggle('show', window.scrollY > 900);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
