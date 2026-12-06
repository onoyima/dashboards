/* Component: timer. Registered as widget type "timer". */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;

  W.timer = (w, ctx) => {
    const id = ctx.reg((el) => {
      let s = w.seconds || 0, run = !!w.running, t;
      const out = el.querySelector('.dk-timer-v'), btn = el.querySelector('.dk-timer-b');
      const p = () => { out.textContent = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((x) => String(x).padStart(2, '0')).join(':'); btn.innerHTML = I(run ? 'pause' : 'play', 18); };
      const tick = () => { clearInterval(t); if (run) t = setInterval(() => { s++; p(); }, 1000); };
      btn.addEventListener('click', () => { run = !run; tick(); p(); }); p(); tick();
    });
    return { html: '<div class="dk-timer" data-draw="' + id + '"><div><span class="dk-eyebrow">' + esc(w.project || 'Tracking') + '</span><b class="dk-timer-v">00:00:00</b><span>' + esc(w.task || '') + '</span></div><button class="dk-timer-b dk-btn" aria-label="Start or pause"></button></div>' };
  };
})(window.DashboardKit);
