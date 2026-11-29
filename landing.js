(() => {
  const controls = document.querySelector('[data-product-controls]');
  if (!controls) return;
  const input = controls.querySelector('input');
  const buttons = controls.querySelectorAll('[data-product-filter]');
  const cards = Array.from(document.querySelectorAll('[data-product-card]'));
  const wraps = Array.from(document.querySelectorAll('[data-kind-wrap]'));
  const status = controls.querySelector('[data-product-status]');
  let filter = 'skincare';
  controls.hidden = false;
  const update = () => {
    const q = input.value.trim().toLocaleLowerCase();
    const kind = filter === 'closet' ? 'closet' : 'skincare';
    wraps.forEach((w) => { w.hidden = w.dataset.kindWrap !== kind; });
    let count = 0;
    cards.forEach((card) => {
      const cardKind = card.dataset.kind || 'skincare';
      const visible = cardKind === kind && (filter !== 'repeat' || card.dataset.repeat === 'true') && (card.dataset.search || '').toLocaleLowerCase().includes(q);
      card.hidden = !visible;
      if (visible) count += 1;
    });
    const he = document.documentElement.lang !== 'en';
    status.textContent = he ? `${count} מוצרים מוצגים` : `${count} products shown`;
    input.placeholder = he ? 'חיפוש מוצר או מותג' : 'Search product or brand';
    input.setAttribute('aria-label', input.placeholder);
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.productFilter === filter)));
  };
  input.addEventListener('input', update);
  buttons.forEach((button) => button.addEventListener('click', () => { filter = button.dataset.productFilter; update(); }));
  document.querySelectorAll('[data-set-lang]').forEach((button) => button.addEventListener('click', () => setTimeout(update, 0)));
  update();
})();
(()=>{const tabs=document.querySelectorAll('[data-ba]');tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));document.querySelectorAll('[data-ba-grid]').forEach(g=>g.hidden=g.dataset.baGrid!==b.dataset.ba);}));})();
(()=>{const n=document.querySelector('[data-ba-note]');document.querySelectorAll('[data-ba]').forEach(b=>b.addEventListener('click',()=>{if(n)n.hidden=b.dataset.ba!=='lips';}));})();
document.querySelectorAll('[data-open-ba]').forEach(a=>a.addEventListener('click',()=>{const b=document.querySelector('[data-ba="'+a.dataset.openBa+'"]');if(b)b.click();}));
