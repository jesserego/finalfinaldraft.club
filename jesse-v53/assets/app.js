// Menu overlay toggle
const menuToggle = document.getElementById('menuToggle');
const menuPanel = document.getElementById('menuPanel');
function syncMenu() {
  const open = menuToggle.checked;
  menuPanel.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.style.overflow = open ? 'hidden' : 'auto';
}
menuToggle.addEventListener('change', syncMenu);
syncMenu();
window.addEventListener('keydown', e => { if (e.key === 'Escape') { menuToggle.checked = false; syncMenu(); } });
menuPanel.addEventListener('click', e => { if (e.target === menuPanel) { menuToggle.checked = false; syncMenu(); } });
menuPanel.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  if (id && id.startsWith('#')) {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  menuToggle.checked = false; syncMenu();
}));

// Running text opacity timing (mimic apollo timing feel)
const vr = document.getElementById('valuesRail');
if (vr) {
  const ws = [...vr.querySelectorAll('.w')];
  const tot = ws.length;
  const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2;
  const up = () => {
    const r = vr.getBoundingClientRect();
    const vh = innerHeight;
    const p = Math.max(0, Math.min(1, (vh*.75 - r.top) / (vh*.75 + r.height*.7)));
    ws.forEach((el,i) => {
      const st = i / (tot*1.2);
      const lc = Math.max(0, Math.min(1, (p - st) / .18));
      el.style.opacity = (0.12 + ease(lc)*0.88).toFixed(3);
    });
  };
  up(); addEventListener('scroll', up, { passive: true }); addEventListener('resize', up);
}

// IntersectionObserver to reveal cards on scroll
(function(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  els.forEach(el=> io.observe(el));
})();

// Cursor-follow pill on hover (buttons)
(function(){
  const pill = document.getElementById('cursorPill');
  if(!pill) return;
  const txt = pill.querySelector('.txt');
  function setActive(on){ pill.classList.toggle('on', on); }
  function move(x,y){ pill.style.left = x+'px'; pill.style.top = y+'px'; }
  function bind(el, label){
    el.addEventListener('mouseenter', ()=>{ txt.textContent = label; setActive(true); });
    el.addEventListener('mouseleave', ()=> setActive(false));
    el.addEventListener('mousemove', (e)=> move(e.clientX, e.clientY));
    el.addEventListener('click', ()=> setActive(false));
  }
  document.querySelectorAll('.cs.card').forEach(el=> bind(el, 'View case study'));
  document.querySelectorAll('.archive-card').forEach(el=> bind(el, 'View project'));
})();