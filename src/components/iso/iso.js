/* Component: iso. Registered as widget type "iso". */
(function (DK) {
  'use strict';
  const { esc, sColor } = DK.util;
  const W = DK.widgets;

  W.iso = (w) => ({ html: '<div class="dk-iso"><div class="dk-iso-floor">' + (w.blocks || []).map((b, i) => '<div class="dk-iso-b" data-toast="' + esc(b.toast || b.label) + '" style="--x:' + b.x + 'px;--y:' + b.y + 'px;--w:' + (b.w || 60) + 'px;--d:' + (b.d || 60) + 'px;--z:' + (b.h || 30) + 'px;--c:' + (b.color || sColor(i, 8)) + '">' + (b.label ? '<span>' + esc(b.label) + '</span>' : '') + '</div>').join('') + '</div></div>' });

})(window.DashboardKit);
