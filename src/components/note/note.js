/* Component: note. Registered as widget type "note". */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;

  W.note = (w) => ({ html: '<div class="dk-note">' + (w.icon ? '<span class="dk-ichip">' + I(w.icon) + '</span>' : '') + '<p>' + esc(w.text) + '</p>' + (w.cta ? '<button class="dk-btn" data-toast="' + esc(w.cta.label) + '">' + esc(w.cta.label) + '</button>' : '') + '</div>' });
})(window.DashboardKit);
