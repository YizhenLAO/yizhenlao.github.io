// A direct visit starts in English. Only this tab's navigation carries a choice.
function initSiteLanguage(render, { home = false, onSelect } = {}) {
  const key = 'site-language';
  const navigation = performance.getEntriesByType('navigation')[0]?.type;
  const internal = document.referrer &&
    new URL('.', document.referrer).href === new URL('.', location.href).href;
  const resume = navigation === 'back_forward' ||
    (navigation === 'reload' ? !home : internal);

  function readChoice() {
    try { return sessionStorage.getItem(key) === 'zh' ? 'zh' : 'en'; }
    catch { return 'en'; }
  }
  function choose(lang) {
    try { sessionStorage.setItem(key, lang); } catch {}
    render(lang);
  }
  if (resume) render(readChoice());
  else choose('en');

  document.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => {
      choose(button.dataset.lang);
      onSelect?.();
    });
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) render(readChoice());
  });
}
