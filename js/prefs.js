// Fork addition: theme (eye-care by default) and language, applied before first paint.
(() => {
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const theme = get('theme');
  document.documentElement.dataset.theme = ['eye', 'dark', 'light'].includes(theme) ? theme : 'eye';
  window.LANG = get('lang') === 'en' ? 'en' : 'zh';
  document.addEventListener('DOMContentLoaded', () => {
    const at = document.getElementById('theme-toggle');
    if (!at) return;
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn-ghost btn-sm', textContent: LANG === 'en' ? '中文' : 'EN' });
    b.setAttribute('aria-label', LANG === 'en' ? '切換為中文' : 'Switch to English');
    b.onclick = () => {
      if (S.files.size && !confirm(LANG === 'en' ? 'Switching reloads the page and closes the open game. Continue?' : '切換語言會重新載入頁面，需重新開啟遊戲。要繼續嗎？')) return;
      try { localStorage.setItem('lang', LANG === 'en' ? 'zh' : 'en'); location.reload(); } catch {}
    };
    at.before(b);
  });
})();
