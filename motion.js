(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const header=$('.site-header');
// progress bar
const bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
// header avatar
const portrait=$('.about-grid img');const av=document.createElement('img');av.className='hd-avatar';av.src=portrait.src;av.alt='';
$('.wordmark').prepend(av);
const fly=document.createElement('img');fly.src=portrait.src;fly.className='fly-portrait';fly.alt='';fly.setAttribute('aria-hidden','true');document.body.appendChild(fly);
// split headings into words
$$('h2 .he,h2 .en,h1 .he,h1 .en').forEach(sp=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const w=document.createElement('span');w.className='w';w.textContent=t;f.append(w)}});c.replaceWith(f)}
    else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(sp);
  sp.querySelectorAll('.w').forEach((w,i)=>w.style.transitionDelay=(i*.07)+'s');
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add(e.target.matches('h1,h2')?'words-in':'in');io.unobserve(e.target)}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
$$('h1,h2,.brand-seal').forEach(el=>io.observe(el));
const ab=$('.ai-build');if(ab&&window.MALogo){const L=MALogo(ab);const pio=new IntersectionObserver(es=>{if(es[0].isIntersecting){L.play();pio.disconnect()}},{threshold:.4});pio.observe(ab);ab.addEventListener('pointerenter',()=>{if(ab.classList.contains('done'))L.play()})}
const seal=$('.seal-anim');if(seal){const spin=()=>{if(seal.classList.contains('spin'))return;seal.classList.add('spin');setTimeout(()=>seal.classList.remove('spin'),1900)};
 const sio2=new IntersectionObserver(es=>{if(es[0].isIntersecting)setTimeout(spin,500)},{threshold:.6});sio2.observe(seal);seal.addEventListener('pointerenter',spin)}
// stagger groups
const groups=['.treatment-list details','.review-card','.product-card','.service-card','.reel-link','.worlds-bar a','.clip-card','.video-card'];
groups.forEach(g=>{const els=$$(g);els.forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--d',((i%3)*.09+Math.floor(i/3)%2*.05)+'s');io.observe(el)})});
// ba cards cascade on load + on tab switch
const cascade=grid=>{[...grid.querySelectorAll(':scope>.ba-card')].forEach((c,i)=>{c.classList.remove('pop');void c.offsetWidth;c.style.setProperty('--d',(i%8*.05)+'s');c.classList.add('pop')})};
const baio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cascade(e.target);baio.unobserve(e.target)}}),{threshold:.1});
$$('.ba-grid').forEach(g=>baio.observe(g));
$$('[data-ba]').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{const g=$(`[data-ba-grid="${b.dataset.ba}"]`);if(g)cascade(g)},20)));
// reviews: stars fill + number counts
const score=$('.reviews-score');if(score){const num=score.querySelector('b'),fg=score.querySelector('.s-fg');num.textContent='0.0';fg.style.width='0%';
 const sio=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;sio.disconnect();const t0=performance.now();
 (function f(t){const p=clamp((t-t0)/1300),e=1-Math.pow(1-p,4);num.textContent=(5*e).toFixed(1);fg.style.width=(100*e)+'%';if(p<1)requestAnimationFrame(f)})(t0)},{threshold:.5});sio.observe(score)}
// tab bar sliding pill
const tb=$('.tabbar');let pill;if(tb){pill=document.createElement('span');pill.className='pill';tb.prepend(pill)}
const movePill=()=>{if(!tb)return;const a=tb.querySelector('a.on')||tb.querySelector('a');const r=a.getBoundingClientRect(),R=tb.getBoundingClientRect();pill.style.left=(r.left-R.left)+'px';pill.style.width=r.width+'px'};
// scroll-driven frame
const hero=$('.landing-hero.split'),heroImg=hero&&hero.querySelector('img');
let base=null;
const frame=()=>{
  const y=scrollY,vh=innerHeight,doc=document.documentElement.scrollHeight-vh;
  bar.style.transform=`scaleX(${clamp(y/doc)})`;
  header.classList.toggle('compact',y>40);
  // portrait flies into the header (a fixed clone flies above the glass)
  if(portrait){
    const r=portrait.getBoundingClientRect(),t=av.getBoundingClientRect();
    const p=clamp(y/Math.max(220,r.top+y+r.height*.45));
    const e=p*p*(3-2*p);
    if(p<=0.001){fly.style.opacity=0;portrait.style.visibility='visible';av.classList.remove('on')}
    else if(p>=.999){fly.style.opacity=0;portrait.style.visibility='hidden';av.classList.add('on')}
    else{portrait.style.visibility='hidden';av.classList.remove('on');
      const w=r.width+(t.width-r.width)*e,x=r.left+(t.left-r.left)*e,yy=r.top+(t.top-r.top)*e;
      fly.style.cssText=`opacity:1;width:${w}px;height:${w}px;transform:translate(${x}px,${yy}px)`;}
  }
  // hero card opens up
  if(hero){const r=hero.getBoundingClientRect();const p=clamp(1-(r.top-80)/(vh*.8));const e=1-Math.pow(1-p,3);
    hero.style.transform=`scale(${.9+.1*e})`;hero.style.borderRadius=(56-20*e)+'px';
    if(heroImg)heroImg.style.transform=`translateY(${(1-e)*30}px) scale(${1.08-.08*e})`;}
  movePill();
};
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{frame();tick=false})}},{passive:true});
addEventListener('resize',frame);setTimeout(frame,50);setTimeout(movePill,300);
})();
(()=>{if(!matchMedia('(hover: hover)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.review-card,.service-card,.ba-card,.product-card,.worlds-bar a,.reel-link,.clip-card,.video-card,.treatment-list details').forEach(el=>{
 el.classList.add('hv');if(getComputedStyle(el).position==='static')el.style.position='relative';
 const big=el.matches('.treatment-list details');
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
  el.style.setProperty('--mx',px*100+'%');el.style.setProperty('--my',py*100+'%');
  el.style.transform=big?'scale(1.01)':`perspective(900px) rotateX(${(.5-py)*6}deg) rotateY(${(px-.5)*8}deg) translateY(-4px) scale(1.03)`});
 el.addEventListener('pointerleave',()=>{el.style.transform=''})});})();

(()=>{const nav=document.querySelector('.site-header .main-nav');if(!nav)return;
 const pill=document.createElement('span');pill.className='nav-pill';nav.prepend(pill);
 const links=[...nav.querySelectorAll('a[href^="#"]')];
 const secs=links.map(a=>[a,document.querySelector(a.getAttribute('href'))]).filter(x=>x[1]);
 let cur=null;
 const place=a=>{if(!a){pill.style.opacity=0;return}pill.style.opacity=1;const r=a.getBoundingClientRect(),R=nav.getBoundingClientRect();pill.style.left=(r.left-R.left+nav.scrollLeft)+'px';pill.style.width=r.width+'px';
   if(nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2,behavior:'smooth'})};
 const upd=()=>{let best=null,bt=-1e9;secs.forEach(([a,s])=>{const t=s.getBoundingClientRect().top;if(t<innerHeight*.45&&t>bt){bt=t;best=a}});
   if(best!==cur){cur=best;links.forEach(a=>a.classList.toggle('cur',a===cur));place(cur)}};
 addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});addEventListener('resize',()=>place(cur));setTimeout(upd,200);})();
document.querySelectorAll('.ba-tabs').forEach(bar=>{const pill=document.createElement('span');pill.className='seg-pill';bar.prepend(pill);
 const place=()=>{const b=bar.querySelector('button[aria-pressed=true]')||bar.querySelector('button');const r=b.getBoundingClientRect(),R=bar.getBoundingClientRect();
  pill.style.left=(r.left-R.left+bar.scrollLeft)+'px';pill.style.width=r.width+'px';
  if(bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:b.offsetLeft-(bar.clientWidth-b.offsetWidth)/2,behavior:'smooth'})};
 bar.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>setTimeout(place,0)));
 addEventListener('resize',place);setTimeout(place,100);new IntersectionObserver(es=>{if(es[0].isIntersecting)place()}).observe(bar);});
document.querySelectorAll('.code-chip').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.code)}catch(e){}
 const o=b.textContent;b.classList.add('copied');b.textContent=document.documentElement.lang==='en'?'Copied':'הועתק';setTimeout(()=>{b.textContent=o;b.classList.remove('copied')},1600)}));
