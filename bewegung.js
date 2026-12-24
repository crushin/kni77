const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Zusammengehörige Gruppen erscheinen einmal, wenn sie zum ersten Mal ins Bild kommen
if (!reduced.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      reveal.unobserve(entry.target);
      entry.target.classList.remove('wait');
    }
  }, {rootMargin: '0px 0px -8% 0px'});
  for (const el of document.querySelectorAll('article, .mosaic, .bio, .group')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('wait');
    reveal.observe(el);
  }
}
reduced.addEventListener('change', () => {
  if (!reduced.matches) return;
  document.querySelectorAll('.wait').forEach(el => el.classList.remove('wait'));
  document.getAnimations().forEach(a => a.cancel());
});

// Startseite: Die Navigation zeigt, welches Kapitel gerade zu sehen ist
const chapters = document.body.matches('.home') ? [...document.querySelectorAll('nav a[href^="#"]')].map(a => [a, document.querySelector(a.hash)]) : [];
if (chapters.length) {
  let queued = false;
  const mark = () => {
    queued = false;
    const end = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const now = end ? chapters.at(-1) : chapters.findLast(([, el]) => el.getBoundingClientRect().top < innerHeight * .4) ?? chapters[0];
    for (const [a] of chapters) a.toggleAttribute('aria-current', false);
    now[0].setAttribute('aria-current', 'true');
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(mark); } };
  addEventListener('scroll', queue, {passive: true});
  addEventListener('resize', queue);
  mark();
}

// Mosaik: Großansicht öffnet erst, wenn das Bild geladen und dekodiert ist. Bis dahin bleibt die Vorschau stehen.
const mosaic = document.querySelector('.mosaic');
const box = mosaic?.querySelector('dialog');
if (box?.showModal) {
  const link = mosaic.querySelector('.zoom');
  const image = box.querySelector('img');
  const load = () => { image.loading = 'eager'; };
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { near.disconnect(); load(); }
    }, {rootMargin: '1200px 0px'});
    near.observe(mosaic);
  }
  let top = 0;
  link.addEventListener('click', async event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.ariaBusy) return;
    link.ariaBusy = 'true';
    load();
    try { await image.decode(); } catch { location.href = link.href; return; } finally { link.ariaBusy = null; }
    top = scrollY;
    box.showModal();
  });
  box.querySelector('button').onclick = () => box.close();
  box.addEventListener('close', () => {
    link.focus({preventScroll: true});
    scrollTo({top, behavior: 'instant'});
  });
}
