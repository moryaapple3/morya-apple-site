(() => {
  const KEY = 'morya-consent';
  const SKIM = 'https://s.skimresources.com/js/313896X1802658.skimlinks.js';
  const base = document.currentScript && document.currentScript.dataset.base || '';
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  const loadSkim = () => {
    if (document.querySelector('script[src*="skimresources"]')) return;
    const s = document.createElement('script'); s.src = SKIM; s.async = true; document.body.appendChild(s);
  };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  window.moryaResetConsent = () => { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };
  if (choice === 'all') { loadSkim(); return; }
  if (choice === 'essential') return;
  const t = (h, e) => `<span class="he" lang="he">${h}</span><span class="en" lang="en">${e}</span>`;
  const bar = document.createElement('div');
  bar.className = 'consent-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'הסכמה לעוגיות');
  bar.innerHTML = `<p>${t('האתר משתמש בעוגיות של שותף שיווקי (Skimlinks) כדי לעקוב אחרי קישורי שותפים. אפשר לאשר או להשאיר רק את ההכרחי.', 'This site uses cookies from an affiliate partner (Skimlinks) to track affiliate links. You can accept or keep only the essentials.')} <a href="${base}legal/index.html#privacy">${t('לפרטים', 'Details')}</a></p><div><button type="button" data-c="essential">${t('רק הכרחיות', 'Essentials only')}</button><button type="button" data-c="all" class="primary">${t('אישור', 'Accept')}</button></div>`;
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    save(b.dataset.c); if (b.dataset.c === 'all') loadSkim(); bar.remove();
  });
  const show = () => document.body.appendChild(bar);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
