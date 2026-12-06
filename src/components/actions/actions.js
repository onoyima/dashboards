/* Component: actions. Registered as widget type "actions". */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;

  W.actions = (w) => ({ bare: w.variant === 'tiles' && !w.title, html: '<div class="dk-qactions' + (w.variant ? ' v-' + esc(w.variant) : '') + '"' + (w.cols ? ' style="--cols:' + w.cols + '"' : '') + '>' + w.items.map((a) => '<button class="dk-qa" data-toast="' + esc(a.toast || a.label) + '"><span>' + I(a.icon || 'plus') + '</span>' + (a.subtitle ? '<div><b>' + esc(a.label) + '</b><small>' + esc(a.subtitle) + '</small></div>' : esc(a.label)) + '</button>').join('') + '</div>' });
})(window.DashboardKit);
