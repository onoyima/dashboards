/* Component: nowplaying. Registered as widget type "nowplaying".
   A media-player style tile that "plays" one record at a time (e.g. the deal in focus): cover art with a label, title,
   meta line, n / total counter, prev / main action / next keys and a vertical level slider.
   Fields: items: [{ cover, title, meta, value, format, stage, tone }], action (main round key label, e.g. "Call"), actionIcon,
   level (0-100), levelLabel */
(function (DK) {
  'use strict';
  const { I, esc, fmt } = DK.util;
  const TONES = [['#7c5cff', '#e14bd2'], ['#2d7bff', '#22d3ee'], ['#ff7a45', '#ffbf3c'], ['#14b87a', '#8be05a'], ['#ef4466', '#ff9a8b']];
  DK.widgets.nowplaying = (w, ctx) => {
    const items = w.items || [];
    const id = ctx.reg((el) => {
      let i = 0;
      const render = () => { const it = items[i] || {}, t = TONES[(it.tone != null ? it.tone : i) % TONES.length];
        el.querySelector('.dk-np-cover').style.background = 'linear-gradient(135deg,' + t[0] + ',' + t[1] + ')';
        el.querySelector('.dk-np-cover b').textContent = it.cover || (it.title || '').slice(0, 2).toUpperCase();
        el.querySelector('.dk-np-cover small').textContent = it.stage || '';
        el.querySelector('.dk-np-s').textContent = it.stage ? 'Stage · ' + it.stage : '';
        el.querySelector('.dk-np-t').textContent = it.title || '';
        el.querySelector('.dk-np-m').textContent = [it.value != null ? fmt(it.value, it.format || 'currency') : '', it.meta].filter(Boolean).join(' · ');
        el.querySelector('.dk-np-n').textContent = (i + 1) + ' / ' + items.length; };
      el.addEventListener('click', (e) => { const b = e.target.closest('[data-np]'); if (!b) return; const k = b.dataset.np;
        if (k === 'next') i = (i + 1) % items.length; else if (k === 'prev') i = (i - 1 + items.length) % items.length; else if (k === 'shuffle') i = Math.floor(Math.random() * items.length);
        else if (k === 'main') return ctx.toast((w.action || 'Call') + ' · ' + (items[i] || {}).title);
        else if (k === 'repeat') { b.classList.toggle('on'); return ctx.toast('Follow-up loop ' + (b.classList.contains('on') ? 'on' : 'off')); }
        render(); });
      const lv = el.querySelector('input'); if (lv) lv.addEventListener('input', () => { el.querySelector('.dk-np-lv b').textContent = lv.value + '%'; });
      render();
    });
    const lvl = w.level != null ? w.level : 64;
    return { html: '<div class="dk-np" data-draw="' + id + '"><div class="dk-np-main"><div class="dk-np-cover"><b></b><small></small></div><div class="dk-np-info"><span class="dk-np-s"></span><b class="dk-np-t"></b><p class="dk-np-m"></p><span class="dk-np-n"></span></div>' +
      '<div class="dk-np-ctl"><button data-np="repeat" aria-label="Repeat">' + I('refresh', 16) + '</button><button data-np="prev" aria-label="Previous">' + I('chevronLeft', 18) + '</button><button data-np="main" class="dk-np-go" aria-label="' + esc(w.action || 'Call') + '">' + I(w.actionIcon || 'phone', 20) + '</button><button data-np="next" aria-label="Next">' + I('chevronRight', 18) + '</button><button data-np="shuffle" aria-label="Shuffle">' + I('shuffle', 16) + '</button></div></div>' +
      '<label class="dk-np-lv"><b>' + lvl + '%</b><input type="range" min="0" max="100" value="' + lvl + '" aria-label="' + esc(w.levelLabel || 'Level') + '"><span>' + esc(w.levelLabel || 'Odds') + '</span></label></div>' };
  };
})(window.DashboardKit);
