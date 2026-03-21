

const cursor = document.querySelector('.cursor');
const ring = document.querySelector('.cursor-ring');
if (cursor && ring) {
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; cursor.style.left=mx+'px'; cursor.style.top=my+'px'; });
  const animRing = () => { rx+=(mx-rx)*.12; ry+=(my-ry)*.12; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(animRing); };
  animRing();
  document.querySelectorAll('a,button,.btn,.card,.role-opt').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.transform='translate(-50%,-50%) scale(2)'; cursor.style.background='var(--pink)'; ring.style.transform='translate(-50%,-50%) scale(1.5)'; ring.style.opacity='.4'; });
    el.addEventListener('mouseleave', () => { cursor.style.transform='translate(-50%,-50%) scale(1)'; cursor.style.background='var(--neon)'; ring.style.transform='translate(-50%,-50%) scale(1)'; ring.style.opacity='1'; });
  });
}

const nav = document.getElementById('nav');
if(nav) window.addEventListener('scroll', ()=>nav.classList.toggle('scrolled', window.scrollY>40));

const ham = document.getElementById('ham');
const mob = document.getElementById('mobileMenu');
if(ham && mob){
  ham.addEventListener('click', ()=>{
    mob.classList.toggle('open');
    ham.querySelectorAll('span')[0].style.transform = mob.classList.contains('open') ? 'rotate(45deg) translate(5px,5px)' : '';
    ham.querySelectorAll('span')[1].style.opacity = mob.classList.contains('open') ? '0' : '1';
    ham.querySelectorAll('span')[2].style.transform = mob.classList.contains('open') ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
  mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mob.classList.remove('open')));
}

const allReveal = document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
if(allReveal.length){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach((e,i)=>{ if(e.isIntersecting) setTimeout(()=>e.target.classList.add('up'), i*70); });
  },{threshold:.1});
  allReveal.forEach(el=>obs.observe(el));
}

const counters = document.querySelectorAll('.counter');
if(counters.length){
  const co = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const t=+e.target.dataset.target, s=t/45;
        let c=0;
        const tm=setInterval(()=>{ c+=s; if(c>=t){c=t;clearInterval(tm);} e.target.textContent=Math.floor(c); },30);
        co.unobserve(e.target);
      }
    });
  });
  counters.forEach(c=>co.observe(c));
}

window.pickRole = (btn, role)=>{
  document.querySelectorAll('.role-opt').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
};

['loginForm','signupForm'].forEach(id=>{
  const f=document.getElementById(id);
  if(!f) return;
  f.addEventListener('submit', e=>{
    e.preventDefault();
    let ok=true;
    f.querySelectorAll('[required]').forEach(el=>{
      if(!el.value.trim()){ el.style.borderColor='#ff4444'; ok=false; }
      else el.style.borderColor='';
    });
    if(ok){
      const btn=f.querySelector('button[type=submit]');
      const orig=btn.textContent;
      btn.textContent='✓ Done!';
      btn.style.background='var(--neon)';
      btn.style.color='#000';
      setTimeout(()=>{ btn.textContent=orig; btn.style.background=''; btn.style.color=''; f.reset(); },2500);
    }
  });
});

const page = location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{ if(a.getAttribute('href')===page) a.classList.add('active'); });
