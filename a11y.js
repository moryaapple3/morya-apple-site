(() => {
  const fab = document.querySelector('.a11y-fab');
  if (!fab) return;
  const KEY = 'morya-a11y';
  const D = { size: 0, line: 0, letter: 0, font: false, color: '', speak: false, magnify: false, guide: false, mask: false, still: false, links: false };
  let st = { ...D };
  try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const root = document.documentElement;
  const isHe = () => root.lang !== 'en';
  const t = (h, e) => `<span class="he" lang="he">${h}</span><span class="en" lang="en">${e}</span>`;
  const I = {
    font: '<path d="M4 19 9 5l5 14M6 14h6M15 19l3-8 3 8M16 16.5h4"/>',
    letter: '<path d="M4 6v12M20 6v12M8 12h8M10 10l-2 2 2 2M14 10l2 2-2 2"/>',
    line: '<path d="M10 6h10M10 12h10M10 18h10M5 4v16M3 6l2-2 2 2M3 18l2 2 2-2"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    dark: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    gray: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    speak: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    magnify: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/>',
    guide: '<path d="M3 10h18M3 14h18" stroke-width="3"/>',
    mask: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 14h18"/>',
    still: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    links: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[k]}</svg>`;
  const dots = (k) => `<i class="a11y-dots" data-dots="${k}"><b></b><b></b><b></b></i>`;
  const tile = (k, he, en, extra = '') => `<button type="button" class="a11y-tile" data-opt="${k}" aria-pressed="false">${ic(k)}<span>${t(he, en)}</span>${extra}</button>`;
  const statementHref = fab.getAttribute('href');

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'a11y-fab'; btn.innerHTML = fab.innerHTML;
  btn.setAttribute('aria-label', 'תפריט נגישות'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11y-panel');
  const panel = document.createElement('div');
  panel.id = 'a11y-panel'; panel.className = 'a11y-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'false'); panel.setAttribute('aria-labelledby', 'a11y-title'); panel.hidden = true;
  panel.innerHTML = `
  <div class="a11y-head"><h2 id="a11y-title">${t('התאמות נגישות', 'Accessibility')}</h2><button type="button" class="a11y-x" aria-label="סגירה"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <div class="a11y-body">
    <h3>${t('טקסט', 'Text')}</h3>
    <div class="a11y-size"><span>${t('גודל טקסט', 'Text size')}</span><div dir="ltr"><button type="button" data-act="minus" aria-label="הקטנת טקסט">−</button><b data-size-label aria-live="polite">100%</b><button type="button" data-act="plus" aria-label="הגדלת טקסט">+</button></div></div>
    <div class="a11y-grid">${tile('line', 'ריווח שורות', 'Line spacing', dots('line'))}${tile('letter', 'ריווח אותיות', 'Letter spacing', dots('letter'))}${tile('font', 'גופן קריא', 'Readable font')}</div>
    <h3>${t('צבעים', 'Colours')}</h3>
    <div class="a11y-grid">${tile('light', 'ניגודיות בהירה', 'Light contrast')}${tile('dark', 'ניגודיות כהה', 'Dark contrast')}${tile('gray', 'גווני אפור', 'Greyscale')}</div>
    <h3>${t('קריאה והקראה', 'Reading')}</h3>
    <div class="a11y-grid two">${tile('speak', 'הקראה בקול', 'Read aloud')}${tile('magnify', 'זכוכית מגדלת', 'Magnifier')}${tile('guide', 'סרגל קריאה', 'Reading guide')}${tile('mask', 'מסכת קריאה', 'Reading mask')}</div>
    <h3>${t('תנועה וניווט', 'Motion & navigation')}</h3>
    <div class="a11y-grid two">${tile('still', 'עצירת אנימציות', 'Stop animations')}${tile('links', 'הדגשת קישורים', 'Highlight links')}</div>
    <p class="a11y-hint" data-hint hidden></p>
  </div>
  <div class="a11y-foot"><button type="button" data-act="reset" class="a11y-reset"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v5h5"/></svg>${t('איפוס כל ההגדרות', 'Reset all')}</button><a class="a11y-statement" href="${statementHref}">${t('הצהרת נגישות', 'Accessibility statement')}</a></div>
  <p class="a11y-note">${t('ההגדרות נשמרות בדפדפן שלך בלבד', 'Settings are saved in your browser only')}</p>`;
  fab.replaceWith(btn);
  document.body.append(panel);

  // overlays
  const guide = document.createElement('div'); guide.className = 'a11y-guide-bar'; guide.hidden = true;
  const maskT = document.createElement('div'); maskT.className = 'a11y-mask top'; maskT.hidden = true;
  const maskB = document.createElement('div'); maskB.className = 'a11y-mask bottom'; maskB.hidden = true;
  const lens = document.createElement('div'); lens.className = 'a11y-lens'; lens.hidden = true; lens.setAttribute('aria-hidden', 'true');
  document.body.append(guide, maskT, maskB, lens);
  let lastY = innerHeight / 2;
  const placeY = (y) => {
    lastY = y;
    guide.style.top = (y - 6) + 'px';
    maskT.style.height = Math.max(0, y - 60) + 'px';
    maskB.style.top = (y + 60) + 'px';
  };
  const onMove = (e) => { const p = e.touches ? e.touches[0] : e; placeY(p.clientY); if (st.magnify) magnifyAt(p.clientX, p.clientY, e.target); };
  addEventListener('mousemove', onMove, { passive: true });
  addEventListener('touchmove', onMove, { passive: true });
  const textOf = (el) => {
    const n = el && el.closest && el.closest('p,li,h1,h2,h3,h4,h5,summary,a,button,label,figcaption,td,th,span');
    if (!n || panel.contains(n)) return '';
    return (n.innerText || '').trim().slice(0, 400);
  };
  const magnifyAt = (x, y, target) => {
    const s = textOf(target);
    if (!s) { lens.hidden = true; return; }
    lens.textContent = s; lens.hidden = false;
  };

  // read aloud
  const synth = window.speechSynthesis;
  const speak = (s) => {
    if (!synth || !s) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(s);
    u.lang = isHe() ? 'he-IL' : 'en-US';
    const v = synth.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(isHe() ? 'he' : 'en'));
    if (v) u.voice = v;
    u.rate = 0.95;
    synth.speak(u);
  };
  document.addEventListener('click', (e) => {
    if (!st.speak || panel.contains(e.target) || btn.contains(e.target)) return;
    const s = textOf(e.target);
    if (s) speak(s);
  }, true);

  const hint = panel.querySelector('[data-hint]');
  const apply = () => {
    root.style.zoom = [1, 1.15, 1.3, 1.5][st.size] || 1;
    root.dataset.a11yLine = st.line; root.dataset.a11yLetter = st.letter;
    root.classList.toggle('a11y-font', st.font);
    root.classList.toggle('a11y-light', st.color === 'light');
    root.classList.toggle('a11y-dark', st.color === 'dark');
    root.classList.toggle('a11y-gray', st.color === 'gray');
    root.classList.toggle('a11y-still', st.still);
    root.classList.toggle('a11y-links', st.links);
    if (st.still) document.querySelectorAll('video').forEach(v => v.pause());
    guide.hidden = !st.guide; maskT.hidden = maskB.hidden = !st.mask; if (!st.magnify) lens.hidden = true;
    placeY(lastY);
    if (!st.speak && synth) synth.cancel();
    const on = { line: st.line > 0, letter: st.letter > 0, font: st.font, light: st.color === 'light', dark: st.color === 'dark', gray: st.color === 'gray', speak: st.speak, magnify: st.magnify, guide: st.guide, mask: st.mask, still: st.still, links: st.links };
    panel.querySelectorAll('[data-opt]').forEach(b => b.setAttribute('aria-pressed', String(!!on[b.dataset.opt])));
    panel.querySelectorAll('[data-dots]').forEach(d => d.querySelectorAll('b').forEach((b, i) => b.classList.toggle('on', i < st[d.dataset.dots])));
    panel.querySelector('[data-size-label]').textContent = ['100%', '115%', '130%', '150%'][st.size];
    if (st.speak && !synth) { hint.hidden = false; hint.textContent = isHe() ? 'הדפדפן הזה לא תומך בהקראה.' : 'This browser does not support read aloud.'; }
    else if (st.speak) { hint.hidden = false; hint.textContent = isHe() ? 'הקראה פעילה: לחצו על טקסט כדי לשמוע אותו.' : 'Read aloud is on: tap any text to hear it.'; }
    else hint.hidden = true;
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  };
  const open = (o) => { panel.hidden = !o; btn.setAttribute('aria-expanded', String(o)); if (o) panel.querySelector('.a11y-x').focus(); else btn.focus(); };
  btn.addEventListener('click', () => open(panel.hidden));
  panel.querySelector('.a11y-x').addEventListener('click', () => open(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) open(false); });
  document.addEventListener('click', (e) => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target) && !st.speak) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.opt, a = b.dataset.act;
    if (k === 'line' || k === 'letter') st[k] = (st[k] + 1) % 4;
    else if (k === 'light' || k === 'dark' || k === 'gray') st.color = st.color === k ? '' : k;
    else if (k) st[k] = !st[k];
    if (a === 'plus') st.size = Math.min(3, st.size + 1);
    if (a === 'minus') st.size = Math.max(0, st.size - 1);
    if (a === 'reset') st = { ...D };
    apply();
  });
  document.querySelectorAll('[data-set-lang]').forEach(b => b.addEventListener('click', () => setTimeout(apply, 0)));
  apply();
})();
