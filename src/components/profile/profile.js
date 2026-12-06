/* Component: profile. Registered as widget type "profile". */
(function (DK) {
  'use strict';
  const { esc, fmt, avatar } = DK.util;
  const W = DK.widgets;

  W.profile = (w) => ({ html: '<div class="dk-profile">' + avatar(w.name, 72) + '<b>' + esc(w.name) + '</b><span>' + esc(w.role) + '</span>' + (w.about ? '<p>' + esc(w.about) + '</p>' : '') + (w.tags ? '<div class="dk-tags">' + w.tags.map((t) => '<span class="dk-chip">' + esc(t) + '</span>').join('') + '</div>' : '') + (w.stats ? '<div class="dk-profile-s">' + w.stats.map((s) => '<div><b>' + fmt(s.value, s.format) + '</b><span>' + esc(s.label) + '</span></div>').join('') + '</div>' : '') + '</div>' });
})(window.DashboardKit);
