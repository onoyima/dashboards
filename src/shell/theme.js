/* Applies theme tokens from content.theme onto the root element. */
(function (DK) {
  'use strict';

  function applyTheme(root, t) {
    t = t || {};
    root.dataset.preset = t.preset || 'clean';
    const native = { midnight: 'dark', 'glass-dark': 'dark', spatial: 'dark', neon: 'dark' };
    root.dataset.mode = t.mode || native[root.dataset.preset] || 'light';
    const map = { accent: '--accent', accent2: '--accent-2', background: '--bg-image', font: '--font', radius: '--radius', panel: '--panel', text: '--text', nav: '--nav-bg', navText: '--nav-text', navBrand: '--nav-brand', navActive: '--nav-active-bg', navActiveText: '--nav-active-text', heroBackground: '--hero-bg' };
    Object.keys(map).forEach((k) => { if (t[k] != null) root.style.setProperty(map[k], k === 'radius' ? t[k] + 'px' : t[k]); });
    if (t.density) root.dataset.density = t.density;
  }


  DK.applyTheme = applyTheme;
})(window.DashboardKit);
