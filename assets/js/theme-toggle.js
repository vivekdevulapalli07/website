// Dark mode button in the header. The saved choice is applied in _includes/head.html.
(function () {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');

  function apply(theme) {
    if (theme === 'dark') root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    // The aberration explorer reads its canvas colours from CSS and redraws on resize
    window.dispatchEvent(new Event('resize'));
  }

  button.addEventListener('click', function () {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked: lasts for this page only */ }
  });

  // Keep other open tabs in step
  window.addEventListener('storage', function (event) {
    if (event.key === 'theme') apply(event.newValue);
  });

  apply(root.dataset.theme);
})();
