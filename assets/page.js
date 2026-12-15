/* Smartlex demo: shared script for About, Blog and article pages */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const once = (el, fn, threshold = .15) => {
    if (!('IntersectionObserver' in window)) return fn();
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold });
    io.observe(el);
  };
  const restart = (el, ...cls) => { el.classList.remove(...cls); void el.offsetWidth; el.classList.add(...cls); };

  /* header */
  const hdr = $('#hdr');
  if (hdr) { const on = () => hdr.classList.toggle('scrolled', scrollY > 8); addEventListener('scroll', on, { passive: true }); on(); }

  /* mobile menu */
  const burger = $('#burger'), mnav = $('#mnav');
  if (burger && mnav) {
    burger.addEventListener('click', () => burger.setAttribute('aria-expanded', mnav.classList.toggle('open')));
    $$('a', mnav).forEach(a => a.addEventListener('click', e => {
    /* close instantly: the menu lives in the sticky header, so an animated close would shift the page under the scroll */
    mnav.style.transition = 'none'; mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    void mnav.offsetHeight; mnav.style.transition = '';
    const h = a.getAttribute('href') || '', i = h.indexOf('#');
    if (i < 0 || new URL(h, location.href).pathname !== location.pathname) return;
    const t = document.getElementById(h.slice(i + 1)); if (!t) return;
    e.preventDefault(); history.pushState(null, '', h.slice(i)); t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  }

  /* reveals */
  const road = $('#road'); if (road) once(road, () => road.classList.add('in'), .3);
  $$('.rv').forEach(el => once(el, () => el.classList.add('in')));

  /* blog filter */
  const posts = $$('#posts .post'), bf = $('#bfilter');
  if (bf && posts.length) $$('button', bf).forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.f; let k = 0;
    $$('button', bf).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    posts.forEach(p => {
      const show = f === 'all' || p.dataset.k === f;
      p.hidden = !show;
      p.classList.toggle('feat', show && f === 'all' && p === posts[0]);
      if (show && !reduce) { p.style.setProperty('--i', k++); restart(p, 'pop'); }
    });
  }));

  /* company documents lightbox */
  const lb = $('#lb');
  if (lb) {
    $$('.cert[href]').forEach(a => a.addEventListener('click', e => {
      if (!lb.showModal) return;
      e.preventDefault();
      const im = $('img', lb) || lb.insertBefore(new Image(), $('p', lb)); im.src = a.getAttribute('href'); im.alt = ($('img', a) || {}).alt || '';
      $('p', lb).textContent = a.dataset.cap || '';
      lb.showModal();
    }));
    lb.addEventListener('click', e => { if (e.target === lb || e.target.hasAttribute('data-close')) lb.close(); });
  }
})();
