// Morya Apple AI logo: built live. M slithers in like a snake, the stem drops, the apple closes, the A lands.
window.MALogo=(svg)=>{
  const q=s=>svg.querySelector(s);
  const mm=q('.mm'),ol=[q('.ol-l'),q('.ol-r')],stem=q('.stem'),node=q('.stem circle');
  [mm,...ol,q('.stem path')].forEach(p=>p.setAttribute('pathLength','1'));
  const E='cubic-bezier(.65,0,.35,1)',O='cubic-bezier(.22,1,.36,1)';
  let anims=[];
  const reset=()=>{anims.forEach(a=>a.cancel());anims=[];
    mm.style.strokeDasharray='0 1';ol.forEach(p=>{p.style.strokeDasharray='1 1';p.style.strokeDashoffset='1'});stem.style.opacity=0;svg.classList.remove('done')};
  const play=()=>{reset();const A=(el,k,o)=>{const a=el.animate(k,Object.assign({fill:'forwards'},o));anims.push(a);return a};
    // 1. one line draws itself once, like a snake: up, down through the middle, along the base, up again, down
    A(mm,[{strokeDasharray:'1 1',strokeDashoffset:'1'},{strokeDasharray:'1 1',strokeDashoffset:'0'}],{duration:2000,easing:'cubic-bezier(.45,0,.4,1)'});
    // 3. then the stem drops into place
    A(stem,[{opacity:0,transform:'translateY(-90px)'},{opacity:1,transform:'translateY(6px)',offset:.7},{opacity:1,transform:'translateY(0)'}],{duration:800,delay:2950,easing:O});
    // 2. the apple closes around it, both sides meeting at the bottom
    ol.forEach(p=>A(p,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1000,delay:1850,easing:E}));
    // 4. the AI dot blinks twice and the logo lights up
    const last=A(node,[{opacity:1},{opacity:.25},{opacity:1}],{duration:800,delay:3750,iterations:2});
    setTimeout(()=>svg.classList.add('done'),3750);
  };
  stem.style.transformBox='fill-box';reset();svg.classList.remove('pre');return {play,reset};
};
