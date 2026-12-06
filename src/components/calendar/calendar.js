/* Component: calendar. Registered as widget type "calendar". */
(function (DK) {
  'use strict';
  const { I, esc, sColor } = DK.util;
  const W = DK.widgets;

  W.calendar = (w) => {
    const [Y, M] = (w.month || (w.today || '2026-01-01').slice(0, 7)).split('-').map(Number);
    const first = new Date(Y, M - 1, 1), days = new Date(Y, M, 0).getDate(), startDow = (first.getDay() + 6) % 7;
    const evs = {}; (w.events || []).forEach((e) => { (evs[e.date] = evs[e.date] || []).push(e); });
    const name = first.toLocaleString(DK.util.locale(), { month: 'long', year: 'numeric' });
    let g = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => '<span class="dow">' + d + '</span>').join('');
    for (let i = 0; i < startDow; i++) g += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const key = Y + '-' + String(M).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const e = evs[key];
      g += '<button class="dk-day' + (key === w.today ? ' today' : '') + (e ? ' has' : '') + '"' + (e ? ' title="' + esc(e.map((x) => x.title).join(', ')) + '"' : '') + '>' + d + (e ? '<i></i>' : '') + '</button>';
    }
    const up = (w.events || []).filter((e) => !w.today || e.date >= w.today).slice(0, w.upcoming || 3);
    return { html: '<div class="dk-cal-h"><b>' + esc(name) + '</b><span>' + I('calendar', 15) + '</span></div><div class="dk-cal">' + g + '</div>' + (up.length ? '<ul class="dk-cal-up">' + up.map((e, i) => '<li><i style="background:' + sColor(i, 8) + '"></i><div><b>' + esc(e.title) + '</b><span>' + esc(new Date(e.date + 'T00:00').toLocaleDateString(DK.util.locale(), { weekday: 'short', month: 'short', day: 'numeric' })) + (e.time ? ' · ' + esc(e.time) : '') + '</span></div></li>').join('') + '</ul>' : '') };
  };
})(window.DashboardKit);
