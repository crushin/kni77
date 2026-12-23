const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(hover: none)');
const shots = document.querySelectorAll('article:has(.glass)');
const ease = 'cubic-bezier(.22,1,.36,1)';
if (!reduced.matches && Element.prototype.animate) {
  document.querySelectorAll('.sign path').forEach((path,i) => {
    const n = path.getTotalLength();
    path.animate([{strokeDasharray:String(n),strokeDashoffset:String(n)},{strokeDasharray:String(n),strokeDashoffset:'0'}],
      {duration:750,delay:(i%7)*34,fill:'backwards',easing:ease});
  });
  const reveal = new IntersectionObserver(entries => {
    for(const entry of entries) if(entry.isIntersecting){
      reveal.unobserve(entry.target);
      if(!reduced.matches) entry.target.animate([{opacity:.32,transform:'scale(.955)'},{opacity:1,transform:'scale(1)'}],{duration:580,easing:ease});
    }
  },{threshold:.18});
  document.querySelectorAll('.glass').forEach(el => reveal.observe(el));
}
const focusImage = new IntersectionObserver(entries=>{
  for (const e of entries) e.target.closest('article').classList.toggle('active',touch.matches && e.isIntersecting);
},{rootMargin:'-27% 0px -27% 0px'});
shots.forEach(el=>focusImage.observe(el.querySelector('.glass')));
reduced.addEventListener('change',()=>{if(reduced.matches) document.getAnimations().forEach(a=>a.cancel())});
const mosaic = document.querySelector('.mosaic');
if (mosaic) {
  const box = mosaic.querySelector('dialog');
  const link = mosaic.querySelector('.zoom');
  if (box.showModal) {
    link.addEventListener('click', event => {
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      box.showModal();
    });
    box.querySelector('button').onclick = () => box.close();
    box.addEventListener('close', () => link.focus({preventScroll:true}));
  }
}
