/* Component: list. Registered as widget type "list".
   live: [items] turns it into a live feed: every few seconds the next item slides in at the top (liveInterval ms). */
(function (DK) {
  'use strict';
  const { I, esc, fmt, hashTone, avatar, badge } = DK.util;
  const W = DK.widgets;

  const item = (w, it, i) => '<li class="' + (it.unread ? 'unread' : '') + '">' + (w.ranked ? '<span class="dk-rank">' + (i + 1) + '</span>' : '') +
    (it.art ? '<span class="dk-li-art">' + (DK.art ? DK.art(it.art, it.tone != null ? it.tone : i) : '') + '</span>' : it.icon ? '<span class="dk-ichip sm t' + hashTone(it.icon) + '">' + I(it.icon, 16) + '</span>' : it.avatar !== false ? avatar(it.avatar || it.title, w.variant === 'compact' ? 28 : 36) : '') +
    '<div class="dk-li-m"><b>' + esc(it.title) + (it.tag ? '<em class="dk-li-tag">' + esc(it.tag) + '</em>' : '') + '</b>' + (it.pct != null ? '<span class="dk-li-bar"><i style="width:' + Math.min(100, it.pct) + '%;background:' + (it.color || DK.util.sColor(i, 8)) + '"></i></span>' : '') + (it.subtitle ? '<span>' + esc(it.subtitle) + '</span>' : '') + '</div>' +
    '<div class="dk-li-r">' + (it.value != null ? '<b>' + fmt(it.value, it.format || w.format) + '</b>' : '') + (it.badge ? badge(it.badge, w.badges) : '') + (it.meta ? '<small>' + esc(it.meta) + '</small>' : '') + '</div></li>';

  W.list = (w, ctx) => {
    let live = '';
    if (Array.isArray(w.live) && w.live.length && ctx) {
      const id = ctx.reg((ul) => {
        if (ul.dkLive) return; let n = 0;
        ul.dkLive = setInterval(() => {
          const root = ul.closest('.dk-root');
          if (document.hidden || !ul.offsetParent || (root && root.dataset.motion === 'off')) return;
          const it = Object.assign({}, w.live[n++ % w.live.length], { meta: w.liveMeta || 'just now' });
          ul.insertAdjacentHTML('afterbegin', item(w, it, 0)); ul.firstElementChild.classList.add('dk-live-in');
          const max = w.liveMax || (w.items || []).length || 5; while (ul.children.length > max) ul.lastElementChild.remove();
        }, w.liveInterval || 5000);
      });
      live = ' data-draw="' + id + '" aria-live="polite"';
    }
    return { html: (live ? '<span class="dk-live-dot">Live</span>' : '') + '<ul class="dk-list ' + esc(w.variant || '') + '"' + live + '>' + (w.items || []).map((it, i) => item(w, it, i)).join('') + '</ul>' };
  };
})(window.DashboardKit);
