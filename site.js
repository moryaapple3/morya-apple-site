(() => {
  const root = document.documentElement;
  const setLanguage = (lang) => {
    root.lang = lang;
    root.dir = lang === 'he' ? 'rtl' : 'ltr';
    try { localStorage.setItem('morya-lang', lang); } catch (_) {}
    document.querySelectorAll('[data-set-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
    document.querySelectorAll('[data-wa-he]').forEach((link) => {
      const text = lang === 'he' ? link.dataset.waHe : link.dataset.waEn;
      link.href = `https://wa.me/972542529332?text=${encodeURIComponent(text)}`;
    });
    document.querySelectorAll('[data-alt-he]').forEach((button) => {
      const description = lang === 'he' ? button.dataset.altHe : button.dataset.altEn;
      button.setAttribute('aria-label', description);
      const image = button.tagName === 'IMG' ? button : button.querySelector('img');
      if (image) image.alt = description;
    });
  };
  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.setLang));
  });
  setLanguage(root.lang === 'en' ? 'en' : 'he');

  const dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  let items = [];
  let index = 0;
  const display = () => {
    const button = items[index];
    if (!button) return;
    const source = button.querySelector('img');
    const image = dialog.querySelector('img');
    const description = root.lang === 'he' ? button.dataset.altHe : button.dataset.altEn;
    image.src = source.src;
    image.alt = description;
    dialog.querySelector('.lightbox-caption').textContent = `${description} · ${index + 1} / ${items.length}`;
  };
  document.querySelectorAll('[data-gallery]').forEach((button) => {
    button.addEventListener('click', () => {
      items = Array.from(document.querySelectorAll(`[data-gallery="${button.dataset.gallery}"]`));
      index = items.indexOf(button);
      display();
      dialog.showModal();
    });
  });
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => { index = (index + items.length - 1) % items.length; display(); });
  dialog.querySelector('.lightbox-next').addEventListener('click', () => { index = (index + 1) % items.length; display(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { index = (index + items.length - 1) % items.length; display(); }
    if (event.key === 'ArrowRight') { index = (index + 1) % items.length; display(); }
  });
})();
