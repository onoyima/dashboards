/* Component: gallery. Registered as widget type "gallery". */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;

  W.gallery = (w) => ({ html: '<div class="dk-gallery" style="--cols:' + (w.cols || 3) + '">' + w.items.map((it, i) => '<article class="dk-tile t' + (it.tone != null ? it.tone : i % 8) + '"><div class="dk-tile-art">' + I(it.icon || 'play', 28) + (it.badge ? '<span class="dk-tile-b">' + esc(it.badge) + '</span>' : '') + '</div><b>' + esc(it.title) + '</b><span>' + esc(it.subtitle || '') + '</span>' + (it.meta ? '<small>' + esc(it.meta) + '</small>' : '') + '</article>').join('') + '</div>' });
})(window.DashboardKit);
