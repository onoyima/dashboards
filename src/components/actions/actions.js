/* Component: actions. Registered as widget type "actions". */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;

  W.actions = (w) => ({ html: '<div class="dk-qactions">' + w.items.map((a) => '<button class="dk-qa" data-toast="' + esc(a.toast || a.label) + '"><span>' + I(a.icon || 'plus') + '</span>' + esc(a.label) + '</button>').join('') + '</div>' });
})(window.DashboardKit);
