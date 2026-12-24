// Dark mode button in the header. The site follows the system's light or dark
// setting until the button is used to pick the other one. That choice is saved,
// and dropped again when the button switches back to match the system.
// _includes/head.html applies the same rule before the page paints.
(function () {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  function systemTheme() {
    return system.matches ? 'dark' : 'light';
  }

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function apply(theme) {
    if (theme === 'dark') root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    // The aberration explorer reads its canvas colours from CSS and redraws on resize
    window.dispatchEvent(new Event('resize'));
  }

  function refresh() {
    apply(savedTheme() || systemTheme());
  }

  button.addEventListener('click', function () {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(theme);
    try {
      if (theme === systemTheme()) localStorage.removeItem('theme');
      else localStorage.setItem('theme', theme);
    } catch (e) { /* storage blocked: lasts for this page only */ }
  });

  system.addEventListener('change', refresh);

  // Keep other open tabs in step
  window.addEventListener('storage', refresh);

  refresh();
})();
