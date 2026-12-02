(function () {
  var KEY = 'xmind-theme';
  var theme = null;
  try {
    var raw = window.localStorage.getItem(KEY);
    if (raw === 'light' || raw === 'dark') theme = raw;
  } catch (e) {}
  if (!theme) {
    try {
      var query = window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: light)')
        : null;
      theme = query && query.matches ? 'light' : 'dark';
    } catch (e) {
      theme = 'dark';
    }
  }
  try {
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
