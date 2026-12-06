/* Component: targetbar. Registered as widget type "targetbar".
   A goal card: headline (with *em*), big value, a "% of target" chip, a progress bar with a flag at the target and a
   hatched remainder, then avatars with an online count and a call to action.
   Fields: headline, value, target, format, label, chip, avatars [names], online, cta */
(function (DK) {
  'use strict';
  const { esc, fmt, count, avatar } = DK.util;
  DK.widgets.targetbar = (w) => {
    const max = Math.max(w.value, w.target) * 1.12, vp = (w.value / max) * 100, tp = (w.target / max) * 100;
    return { html: '<div class="dk-tb">' + (w.headline ? '<h3 class="dk-tb-h">' + esc(w.headline).replace(/\*([^*]+)\*/g, '<em>$1</em>') + '</h3>' : '') +
      '<div class="dk-tb-v"><b>' + count(w.value, w.format) + '</b>' + (w.chip ? '<span class="dk-chip">' + esc(w.chip) + '</span>' : '') + '</div>' + (w.label ? '<p class="dk-tb-l">' + esc(w.label) + '</p>' : '') +
      '<div class="dk-tb-bar"><i style="width:' + vp + '%"></i><span class="dk-tb-flag" style="left:' + tp + '%"><small>Target ' + fmt(w.target, w.format) + '</small></span></div>' +
      '<footer>' + (w.avatars ? '<div class="dk-tb-av">' + w.avatars.slice(0, 5).map((n) => avatar(n, 30)).join('') + '</div>' : '') + (w.online != null ? '<span class="dk-tb-on"><i></i>' + esc(w.online) + ' online</span>' : '') + (w.cta ? '<button class="dk-btn" data-toast="' + esc(w.cta) + '">' + esc(w.cta) + '</button>' : '') + '</footer></div>' };
  };
})(window.DashboardKit);
