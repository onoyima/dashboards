/* Component: list. Registered as widget type "list". */
(function (DK) {
  'use strict';
  const { I, esc, fmt, hashTone, avatar, badge } = DK.util;
  const W = DK.widgets;

  W.list = (w) => ({ html: '<ul class="dk-list ' + esc(w.variant || '') + '">' + (w.items || []).map((it, i) =>
    '<li class="' + (it.unread ? 'unread' : '') + '">' + (w.ranked ? '<span class="dk-rank">' + (i + 1) + '</span>' : '') +
    (it.icon ? '<span class="dk-ichip sm t' + hashTone(it.icon) + '">' + I(it.icon, 16) + '</span>' : it.avatar !== false ? avatar(it.avatar || it.title, w.variant === 'compact' ? 28 : 36) : '') +
    '<div class="dk-li-m"><b>' + esc(it.title) + '</b>' + (it.subtitle ? '<span>' + esc(it.subtitle) + '</span>' : '') + '</div>' +
    '<div class="dk-li-r">' + (it.value != null ? '<b>' + fmt(it.value, it.format || w.format) + '</b>' : '') + (it.badge ? badge(it.badge, w.badges) : '') + (it.meta ? '<small>' + esc(it.meta) + '</small>' : '') + '</div></li>').join('') + '</ul>' });
})(window.DashboardKit);
