const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Zusammengehörige Gruppen erscheinen einmal, wenn sie zum ersten Mal ins Bild kommen
if (!reduced.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      reveal.unobserve(entry.target);
      entry.target.classList.remove('wait');
    }
  }, {rootMargin: '0px 0px -8% 0px'});
  for (const el of document.querySelectorAll('article, .bio, .group')) {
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
