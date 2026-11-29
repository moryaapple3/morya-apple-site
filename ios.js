(() => {
  const he = () => document.documentElement.lang !== 'en';
  const LIMIT = { lips: 8, brows: 8, lashes: 12, heal: 8 };
  // collapse long before/after grids on desktop
  document.querySelectorAll('.ba-grid').forEach((grid) => {
    const cards = Array.from(grid.querySelectorAll(':scope > .ba-card'));
    const SHOW = LIMIT[grid.dataset.baGrid] || 8;
    if (cards.length > SHOW) {
      cards.slice(SHOW).forEach((c) => c.classList.add('ba-extra'));
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ba-toggle';
      const label = () => {
        const open = grid.classList.contains('ba-open');
        btn.textContent = open ? (he() ? 'הצג פחות' : 'Show less') : (he() ? `עוד ${cards.length - SHOW} עבודות` : `${cards.length - SHOW} more`);
      };
      btn.addEventListener('click', () => { grid.classList.toggle('ba-open'); label(); });
      const more = grid.querySelector(':scope > .ba-more');
      grid.insertBefore(btn, more || null);
      label();
      document.querySelectorAll('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setTimeout(label, 0)));
    }
  });
  // swipe hint for phones
  const tabs = document.querySelector('.ba-tabs');
  if (tabs) {
    const hint = document.createElement('p');
    hint.className = 'ba-swipe-hint';
    hint.innerHTML = '<span class="he" lang="he">החליקי לצדדים · לחיצה מגדילה</span><span class="en" lang="en">Swipe sideways · tap to enlarge</span>';
    tabs.after(hint);
  }
  // tap to enlarge
  const sheet = document.createElement('div');
  sheet.className = 'ios-sheet';
  sheet.innerHTML = '<img alt=""><button class="x" aria-label="סגירה">✕</button><button class="pv" aria-label="הקודם">›</button><button class="nx" aria-label="הבא">‹</button><span class="cnt"></span>';
  document.body.appendChild(sheet);
  const img = sheet.querySelector('img');
  let list = [], i = 0;
  const show = () => { img.src = list[i].src; sheet.querySelector('.cnt').textContent = `${i + 1} / ${list.length}`; };
  const close = () => sheet.classList.remove('on');
  document.querySelectorAll('.ba-card img').forEach((im) => {
    im.addEventListener('click', () => {
      list = Array.from(im.closest('.ba-grid').querySelectorAll('.ba-card img'));
      i = list.indexOf(im); show(); sheet.classList.add('on');
    });
  });
  sheet.querySelector('.x').addEventListener('click', close);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) close(); });
  sheet.querySelector('.pv').addEventListener('click', () => { i = (i + list.length - 1) % list.length; show(); });
  sheet.querySelector('.nx').addEventListener('click', () => { i = (i + 1) % list.length; show(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  let x0 = null;
  sheet.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  sheet.addEventListener('touchend', (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { i = (i + (dx > 0 ? 1 : list.length - 1)) % list.length; show(); }
  });
})();
(() => {
  const seal = document.querySelector('.ba-seal');
  if (!seal) return;
  const map = { lips: 'lips', lashes: 'lashes', brows: 'brows', heal: 'pmu' };
  document.querySelectorAll('[data-ba]').forEach((b) => b.addEventListener('click', () => {
    const k = map[b.dataset.ba] || 'pmu';
    seal.classList.add('swap');
    setTimeout(() => { seal.src = `assets/brand/seal-${k}.png`; seal.classList.remove('swap'); }, 200);
  }));
})();
