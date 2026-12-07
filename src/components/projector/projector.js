/* Component: projector. Registered as widget type "projector".
   A savings projection: preset chips, sliders (starting amount, monthly contribution, annual return, years), the projected
   balance with a "× your money" chip, an area chart of contributions vs growth and a milestones list that marks the year
   each target is reached. Everything recomputes as the sliders move.
   Fields: start, monthly, rate (%), years, fromYear (2026), presets [{ label, rate, monthly }], milestones [numbers], currency */
(function (DK) {
  'use strict';
  const { esc } = DK.util;
  DK.widgets.projector = (w, ctx) => {
    const cur = w.currency || '$';
    const money = (n) => cur + Math.round(n).toLocaleString('en-US');
    const short = (n) => n >= 1e6 ? cur + (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M' : n >= 1e3 ? cur + Math.round(n / 1e3) + 'K' : cur + Math.round(n);
    const from = w.fromYear || 2026, ms = w.milestones || [100000, 250000, 500000, 1000000];
    const sliders = [['start', 'Starting amount', 0, 100000, 500, (v) => money(v)], ['monthly', 'Monthly contribution', 0, 5000, 50, (v) => money(v)], ['rate', 'Annual return', 0, 15, 0.5, (v) => v + '%'], ['years', 'Years', 1, 40, 1, (v) => v + ' yrs']];
    const id = ctx.reg((el) => {
      const st = { start: w.start || 12000, monthly: w.monthly || 800, rate: w.rate || 7, years: w.years || 15 };
      const init = { ...st };
      const calc = () => { const pts = []; let bal = st.start, put = st.start; const r = st.rate / 100 / 12; pts.push([0, bal, put]); for (let m = 1; m <= st.years * 12; m++) { bal = bal * (1 + r) + st.monthly; put += st.monthly; if (m % 12 === 0) pts.push([m / 12, bal, put]); } return pts; };
      const paint = () => {
        sliders.forEach(([k, , , , , f]) => { const i = el.querySelector('[data-k="' + k + '"]'); i.value = st[k]; el.querySelector('[data-o="' + k + '"]').textContent = f(st[k]); });
        const pts = calc(), last = pts[pts.length - 1], max = last[1] || 1, W2 = 560, H = 170;
        el.querySelector('.dk-pj-y').textContent = 'Projected balance in ' + (from + st.years);
        el.querySelector('.dk-pj-v').textContent = money(last[1]);
        el.querySelector('.dk-pj-x').textContent = (last[1] / Math.max(1, last[2])).toFixed(1) + '× your money';
        el.querySelector('.dk-pj-in b').textContent = money(last[2]); el.querySelector('.dk-pj-gr b').textContent = money(last[1] - last[2]);
        const X = (i) => (i / (pts.length - 1)) * W2, Y = (v) => H - (v / max) * (H - 8);
        const path = (k) => pts.map((p, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p[k]).toFixed(1)).join(' ');
        el.querySelector('.dk-pj-svg').innerHTML = '<path d="' + path(1) + ' L' + W2 + ' ' + H + ' L0 ' + H + 'Z" class="g"/><path d="' + path(2) + ' L' + W2 + ' ' + H + ' L0 ' + H + 'Z" class="c"/><path d="' + path(1) + '" class="l"/>' +
          pts.filter((p, i) => i % Math.max(1, Math.round(pts.length / 6)) === 0 || i === pts.length - 1).map((p) => '<text x="' + Math.min(W2 - 14, Math.max(14, X(pts.indexOf(p)))) + '" y="' + (H + 16) + '">’' + String(from + p[0]).slice(2) + '</text>').join('');
        el.querySelector('.dk-pj-ms').innerHTML = ms.map((m) => { const hit = pts.find((p) => p[1] >= m); return '<li class="' + (hit ? 'hit' : '') + '"><b>' + short(m) + '</b><span>' + (hit ? (from + hit[0]) : 'Not in range') + '</span></li>'; }).join('');
      };
      el.addEventListener('input', (e) => { const k = e.target.dataset.k; if (k) { st[k] = +e.target.value; el.querySelectorAll('[data-pp]').forEach((b) => b.classList.remove('on')); paint(); } });
      el.addEventListener('click', (e) => {
        const p = e.target.closest('[data-pp]'); if (p) { const pr = (w.presets || [])[+p.dataset.pp]; Object.assign(st, { rate: pr.rate, monthly: pr.monthly != null ? pr.monthly : st.monthly }); el.querySelectorAll('[data-pp]').forEach((b) => b.classList.toggle('on', b === p)); paint(); }
        if (e.target.closest('.dk-pj-reset')) { Object.assign(st, init); paint(); ctx.toast('Scenario reset'); }
        if (e.target.closest('.dk-pj-save')) ctx.toast('Scenario saved · ' + st.rate + '% · ' + money(st.monthly) + '/mo');
      });
      paint();
    });
    return { html: '<div class="dk-pj" data-draw="' + id + '"><div class="dk-pj-side"><div class="dk-pj-pre">' + (w.presets || []).map((p, i) => '<button class="dk-chip' + (i === 1 ? ' on' : '') + '" data-pp="' + i + '">' + esc(p.label) + '</button>').join('') + '</div>' +
      sliders.map(([k, label, mn, mx, step]) => '<label class="dk-pj-s"><span>' + esc(label) + '<output data-o="' + k + '"></output></span><input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + step + '"></label>').join('') +
      '<div class="dk-pj-act"><button class="dk-btn dk-btn-sec dk-pj-reset">Reset</button><button class="dk-btn dk-pj-save">Save scenario</button></div></div>' +
      '<div class="dk-pj-main"><p class="dk-pj-y"></p><div class="dk-pj-h"><b class="dk-pj-v"></b><span class="dk-chip dk-pj-x"></span></div><svg class="dk-pj-svg" viewBox="0 -4 560 196" preserveAspectRatio="none"></svg>' +
      '<div class="dk-pj-leg"><span class="dk-pj-in"><i></i>You put in <b></b></span><span class="dk-pj-gr"><i></i>Growth earned <b></b></span></div><p class="dk-pj-mt">Milestones</p><ul class="dk-pj-ms"></ul></div></div>' };
  };
})(window.DashboardKit);
