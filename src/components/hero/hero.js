/* Component: hero. Registered as widget type "hero". */
(function (DK) {
  'use strict';
  const { I, esc, count } = DK.util;
  const W = DK.widgets;

  W.hero = (w) => ({ bare: true, html:
    '<div class="dk-hero-in"><div class="dk-hero-t">' + (w.eyebrow ? '<span class="dk-eyebrow">' + esc(w.eyebrow) + '</span>' : '') + '<h2>' + esc(w.title) + '</h2>' + (w.text ? '<p>' + esc(w.text) + '</p>' : '') +
    (w.stats ? '<div class="dk-hero-stats">' + w.stats.map((s) => '<div><b>' + count(s.value, s.format) + '</b><span>' + esc(s.label) + '</span></div>').join('') + '</div>' : '') +
    '<div class="dk-hero-a">' + (w.cta ? '<button class="dk-btn dk-btn-inv" data-toast="' + esc(w.cta.toast || w.cta.label) + '">' + esc(w.cta.label) + '</button>' : '') + (w.secondary ? '<button class="dk-btn dk-btn-ghost-inv" data-toast="' + esc(w.secondary.label) + '">' + esc(w.secondary.label) + '</button>' : '') + '</div></div>' +
    '<div class="dk-hero-art" aria-hidden="true"><span class="b1"></span><span class="b2"></span><span class="b3">' + I(w.icon || 'sparkle', 42) + '</span></div></div>' });
})(window.DashboardKit);
