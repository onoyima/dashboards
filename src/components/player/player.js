/* Component: player. Registered as widget type "player".
   A recording player: code-drawn video frame with a big play key, a scrubber with chapter marks, speed, copy link and
   "make a follow-up task", plus a Key moments list that jumps the scrubber. Nothing is actually streamed.
   Fields: title, meta, length (seconds), chapters [{ t (seconds), label }], tone */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  DK.widgets.player = (w, ctx) => {
    const L = w.length || 1800, ch = w.chapters || [];
    const id = ctx.reg((el) => {
      let t = 0, timer = null, speed = 1; const fill = el.querySelector('.dk-pl-s em'), cur = el.querySelector('.dk-pl-cur'), play = el.querySelector('.dk-pl-play');
      const set = (v) => { t = Math.max(0, Math.min(L, v)); fill.style.width = (t / L * 100) + '%'; cur.textContent = mmss(t); el.querySelectorAll('.dk-pl-ch li').forEach((li, i) => li.classList.toggle('on', t >= ch[i].t && (i === ch.length - 1 || t < ch[i + 1].t))); };
      const toggle = () => { if (timer) { clearInterval(timer); timer = null; play.innerHTML = I('play', 26); } else { timer = setInterval(() => { set(t + speed * 4); if (t >= L) toggle(); }, 250); play.innerHTML = I('pause', 26); } };
      play.addEventListener('click', toggle);
      el.querySelector('.dk-pl-s').addEventListener('click', (e) => { const r = e.currentTarget.getBoundingClientRect(); set((e.clientX - r.left) / r.width * L); });
      el.addEventListener('click', (e) => { const c = e.target.closest('[data-t]'); if (c) set(+c.dataset.t); const b = e.target.closest('[data-pl]'); if (!b) return;
        if (b.dataset.pl === 'speed') { speed = speed >= 2 ? 1 : speed + .5; b.textContent = speed + '×'; } else ctx.toast(b.dataset.pl === 'link' ? 'Link copied at ' + mmss(t) : 'Follow-up task created at ' + mmss(t)); });
      set(0);
    });
    return { html: '<div class="dk-pl" data-draw="' + id + '"><div class="dk-pl-v"><div class="dk-pl-faces"><span>' + DK.util.avatar(w.host || 'Host', 64) + '</span><span>' + DK.util.avatar(w.guest || 'Guest', 64) + '</span></div><button class="dk-pl-play" aria-label="Play">' + I('play', 26) + '</button><small class="dk-pl-live">' + I('video', 13) + ' ' + esc(w.meta || '') + '</small></div>' +
      '<div class="dk-pl-bar"><span class="dk-pl-cur">0:00</span><div class="dk-pl-s"><em></em>' + ch.map((c) => '<i style="left:' + (c.t / L * 100) + '%" title="' + esc(c.label) + '"></i>').join('') + '</div><span>' + mmss(L) + '</span><button class="dk-btn dk-btn-sec sm" data-pl="speed">1×</button><button class="dk-ghost" data-pl="link" aria-label="Copy link">' + I('send', 16) + '</button><button class="dk-btn sm" data-pl="task">' + I('plus', 14) + ' Follow-up task</button></div>' +
      (ch.length ? '<div class="dk-pl-chh">Key moments</div><ol class="dk-pl-ch">' + ch.map((c) => '<li data-t="' + c.t + '"><span>' + mmss(c.t) + '</span>' + esc(c.label) + '</li>').join('') + '</ol>' : '') + '</div>' };
  };
})(window.DashboardKit);
