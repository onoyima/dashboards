/* Component: stats. Registered as widget type "stats". */
(function (DK) {
  'use strict';
  const { I, esc, delta, count } = DK.util;
  const W = DK.widgets;

  W.stats = (w) => ({ html: '<div class="dk-stats">' + w.items.map((s) => '<div class="dk-stat">' + (s.icon ? '<span class="dk-ichip sm">' + I(s.icon, 16) + '</span>' : '') + '<span class="dk-stat-l">' + esc(s.label) + '</span><b>' + count(s.value, s.format) + '</b>' + delta(s.delta, s.invert) + '</div>').join('') + '</div>' });

})(window.DashboardKit);
