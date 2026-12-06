/* Component: rings. Registered as widget type "rings".
   A row of small ring gauges, each with a label and an optional change chip (e.g. studio health). */
(function (DK) {
  'use strict';
  const { esc, count, sColor } = DK.util;
  const W = DK.widgets;

  W.rings = (w) => ({ html: '<div class="dk-rings">' + w.items.map((it, i) => {
    const r = 30, C = 2 * Math.PI * r, v = Math.max(0, Math.min(100, it.value));
    const col = it.color || (w.mono ? 'var(--accent)' : sColor(i, 8));
    return '<div class="dk-ring"><div class="dk-ring-c"><svg viewBox="0 0 80 80" width="' + (w.size || 84) + '" height="' + (w.size || 84) + '"><circle cx="40" cy="40" r="' + r + '" fill="none" stroke="var(--track)" stroke-width="7"/><circle cx="40" cy="40" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (C * v / 100) + ' ' + C + '" transform="rotate(-90 40 40)"/></svg><b>' + count(v, 'number') + '%</b></div><span>' + esc(it.label) + '</span>' + (it.delta != null ? '<em class="dk-ring-d ' + (it.delta >= 0 ? 'good' : 'bad') + '">' + (it.delta >= 0 ? '↗ ' : '↘ ') + Math.abs(it.delta) + ' pts</em>' : '') + '</div>';
  }).join('') + '</div>' });
})(window.DashboardKit);
