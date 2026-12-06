/* Component: radar. Registered as widget type "radar".
   A live radar/sonar tile: concentric rings, a rotating sweep and blips (e.g. reps or devices online) with a big count.
   Fields: label (e.g. "Reps online"), value, live (eyebrow, default "LIVE"), points: [{ x, y, name }] (0-1) */
(function (DK) {
  'use strict';
  const { esc } = DK.util;
  DK.widgets.radar = (w) => {
    const pts = w.points || [{ x: .3, y: .35, name: 'A' }, { x: .7, y: .3, name: 'B' }, { x: .58, y: .72, name: 'C' }];
    return { html: '<div class="dk-radar"><div class="dk-radar-d"><i></i><i></i><i></i><span class="dk-radar-sw"></span>' + pts.map((p, i) => '<em title="' + esc(p.name || '') + '" style="left:' + (p.x * 100) + '%;top:' + (p.y * 100) + '%;--d:' + (i * .7) + 's"></em>').join('') + '</div>' +
      '<div class="dk-radar-t"><small><i></i>' + esc(w.live || 'LIVE') + '</small><b>' + esc(String(w.value != null ? w.value : pts.length).padStart(2, '0')) + '</b><span>' + esc(w.label || 'Online') + '</span></div></div>' };
  };
})(window.DashboardKit);
