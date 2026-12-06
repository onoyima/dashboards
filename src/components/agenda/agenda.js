/* Component: agenda. Registered as widget type "agenda". */
(function (DK) {
  'use strict';
  const { esc, avatar, sColor } = DK.util;
  const W = DK.widgets;

  W.agenda = (w) => ({ html: '<ol class="dk-agenda">' + w.items.map((it, i) => '<li><time>' + esc(it.time) + '</time><div class="dk-ag-c" style="--c:' + sColor(i, 8) + '"><b>' + esc(it.title) + '</b>' + (it.subtitle ? '<span>' + esc(it.subtitle) + '</span>' : '') + (it.people ? '<div class="dk-stack">' + it.people.map((p) => avatar(p, 24)).join('') + '</div>' : '') + '</div></li>').join('') + '</ol>' });
})(window.DashboardKit);
