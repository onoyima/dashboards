/* Component: reps. Registered as widget type "reps".
   People cards with a glow, avatar, role, presence, a quota ring and three small stats plus a Message button.
   Fields: items: [{ name, role, status (Online|Away|Offline), pct, quota, stats: [{ label, value }] }], cols */
(function (DK) {
  'use strict';
  const { I, esc, avatar } = DK.util;
  DK.widgets.reps = (w) => ({ bare: !!w.bare, html: '<div class="dk-reps" style="--cols:' + (w.cols || 3) + '">' + (w.items || []).map((r) => {
    const c = 2 * Math.PI * 26, off = c * (1 - Math.min(100, r.pct || 0) / 100);
    return '<article class="dk-rep"><header>' + avatar(r.name, 48) + '<div><b>' + esc(r.name) + '</b><span>' + esc(r.role || '') + '</span></div><em class="' + esc((r.status || 'Online').toLowerCase()) + '">' + esc(r.status || 'Online') + '</em></header>' +
      '<div class="dk-rep-q"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" class="dk-track" stroke-width="7" fill="none"/><circle cx="32" cy="32" r="26" stroke="var(--accent)" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '" transform="rotate(-90 32 32)"/><text x="32" y="36" text-anchor="middle">' + Math.round(r.pct || 0) + '%</text></svg><div><b>' + esc(r.quota || '') + '</b><span>of quota</span></div></div>' +
      '<dl>' + (r.stats || []).map((s) => '<div><dt>' + esc(s.label) + '</dt><dd>' + esc(s.value) + '</dd></div>').join('') + '</dl><button class="dk-btn dk-btn-sec" data-toast="Message sent to ' + esc(r.name) + '">' + I('message', 15) + ' Message</button></article>';
  }).join('') + '</div>' });
})(window.DashboardKit);
