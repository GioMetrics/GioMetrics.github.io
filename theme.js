/* Light/dark theme toggle. Loaded in <head> so a saved choice applies before first paint.
   The site follows the system theme unless the visitor picks one; the choice is kept in localStorage. */
(function () {
  var root = document.documentElement;

  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  } catch (e) {}

  function current() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function label(btn) {
    btn.setAttribute('aria-label', current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  /* keep the browser chrome colour in step with the page after a manual choice */
  function themeColor() {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    var c = current() === 'dark' ? '#262320' : '#F6F1E8';
    for (var i = 0; i < metas.length; i++) {
      metas[i].setAttribute('content', c);
      metas[i].removeAttribute('media');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    label(btn);
    if (root.getAttribute('data-theme')) themeColor();
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label(btn);
      themeColor();
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () { label(btn); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  });
})();
