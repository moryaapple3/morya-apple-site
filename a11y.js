(() => {
  const fab = document.querySelector('.a11y-fab');
  if (!fab) return;
  const KEY = 'morya-a11y';
  const he = () => document.documentElement.lang !== 'en';
  let st = { size: 0, contrast: false, still: false, links: false, font: false };
  try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const root = document.documentElement;
  const apply = () => {
    root.style.zoom = [1, 1.15, 1.3][st.size] || 1;
    root.classList.toggle('a11y-contrast', st.contrast);
    root.classList.toggle('a11y-still', st.still);
    root.classList.toggle('a11y-links', st.links);
    root.classList.toggle('a11y-font', st.font);
    document.querySelectorAll('video').forEach(v => { if (st.still) { v.pause(); v.removeAttribute('autoplay'); } });
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    panel.querySelectorAll('[data-opt]').forEach(b => {
      const k = b.dataset.opt;
      b.setAttribute('aria-pressed', String(k === 'size' ? st.size > 0 : !!st[k]));
    });
    const sz = panel.querySelector('[data-size-label]');
    if (sz) sz.textContent = ['100%', '115%', '130%'][st.size];
  };
  const statementHref = fab.getAttribute('href');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'a11y-fab';
  btn.innerHTML = fab.innerHTML;
  btn.setAttribute('aria-label', 'תפריט נגישות');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'a11y-panel');
  const panel = document.createElement('div');
  panel.id = 'a11y-panel';
  panel.className = 'a11y-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'תפריט נגישות');
  panel.hidden = true;
  const t = (h, e) => `<span class="he" lang="he">${h}</span><span class="en" lang="en">${e}</span>`;
  panel.innerHTML = `
    <div class="a11y-head"><strong>${t('נגישות', 'Accessibility')}</strong><button type="button" class="a11y-x" aria-label="סגירה">✕</button></div>
    <div class="a11y-size"><span>${t('גודל טקסט', 'Text size')} <b data-size-label>100%</b></span>
      <div><button type="button" data-act="minus" dir="ltr" aria-label="הקטנת טקסט">A−</button><button type="button" data-act="plus" dir="ltr" aria-label="הגדלת טקסט">A+</button></div></div>
    <button type="button" data-opt="contrast" aria-pressed="false">${t('ניגודיות גבוהה', 'High contrast')}</button>
    <button type="button" data-opt="still" aria-pressed="false">${t('עצירת אנימציות', 'Stop animations')}</button>
    <button type="button" data-opt="links" aria-pressed="false">${t('הדגשת קישורים', 'Highlight links')}</button>
    <button type="button" data-opt="font" aria-pressed="false">${t('גופן קריא', 'Readable font')}</button>
    <button type="button" data-act="reset" class="a11y-reset">${t('איפוס', 'Reset')}</button>
    <a class="a11y-statement" href="${statementHref}">${t('הצהרת נגישות', 'Accessibility statement')}</a>`;
  fab.replaceWith(btn);
  document.body.appendChild(panel);
  const open = (o) => {
    panel.hidden = !o;
    btn.setAttribute('aria-expanded', String(o));
    if (o) panel.querySelector('button').focus(); else btn.focus();
  };
  btn.addEventListener('click', () => open(panel.hidden));
  panel.querySelector('.a11y-x').addEventListener('click', () => open(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) open(false); });
  document.addEventListener('click', (e) => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.opt && b.dataset.opt !== 'size') st[b.dataset.opt] = !st[b.dataset.opt];
    if (b.dataset.act === 'plus') st.size = Math.min(2, st.size + 1);
    if (b.dataset.act === 'minus') st.size = Math.max(0, st.size - 1);
    if (b.dataset.act === 'reset') st = { size: 0, contrast: false, still: false, links: false, font: false };
    apply();
  });
  apply();
})();
