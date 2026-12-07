/* Component: floor. Registered as widget type "floor".
   An isometric sales floor (2D projection, no WebGL): a tiled floor, desks with glowing screens in a grid, an upright rep token
   at each desk, speech bubbles that cycle through each rep's live actions, "+$" floaters when a deal closes, a lead token
   that walks between desks, rotate (90° steps) and zoom buttons and a command bar that answers with a toast.
   Fields: reps [{ name, tone, actions: [text] }], cols (3), lead { name, label }, hint, command (placeholder), wins [amounts] */
(function (DK) {
  'use strict';
  const { esc, I } = DK.util;
  const ini = (n) => n.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase();
  const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6);
  DK.widgets.floor = (w, ctx) => {
    const reps = w.reps || [], cols = w.cols || 3, rows = Math.ceil(reps.length / cols), CELL = 120, GW = cols * CELL, GH = rows * CELL;
    const rotP = (x, y, r) => [[x, y], [GH - y, x], [GW - x, GH - y], [y, GW - x]][r];
    const P = (x, y, z, r) => { const [a, b] = rotP(x, y, r); return [(a - b) * C, (a + b) * S - (z || 0)]; };
    const poly = (pts, cls) => '<polygon class="' + cls + '" points="' + pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ') + '"/>';
    const scene = (r) => {
      const pad = 24, fl = [[-pad, -pad], [GW + pad, -pad], [GW + pad, GH + pad], [-pad, GH + pad]].map(([x, y]) => P(x, y, 0, r));
      let svg = poly(fl, 'fl'); for (let i = 1; i < cols; i++) svg += '<line class="gl" x1="' + P(i * CELL, -pad, 0, r)[0] + '" y1="' + P(i * CELL, -pad, 0, r)[1] + '" x2="' + P(i * CELL, GH + pad, 0, r)[0] + '" y2="' + P(i * CELL, GH + pad, 0, r)[1] + '"/>';
      for (let j = 1; j < rows; j++) svg += '<line class="gl" x1="' + P(-pad, j * CELL, 0, r)[0] + '" y1="' + P(-pad, j * CELL, 0, r)[1] + '" x2="' + P(GW + pad, j * CELL, 0, r)[0] + '" y2="' + P(GW + pad, j * CELL, 0, r)[1] + '"/>';
      const desks = reps.map((_, i) => { const x = (i % cols) * CELL + 24, y = Math.floor(i / cols) * CELL + 22, dw = 72, dd = 40, h = 18;
        const top = [[x, y], [x + dw, y], [x + dw, y + dd], [x, y + dd]].map(([a, b]) => P(a, b, h, r));
        const base = [[x, y], [x + dw, y], [x + dw, y + dd], [x, y + dd]].map(([a, b]) => P(a, b, 0, r));
        const sides = [0, 1, 2, 3].map((k) => [top[k], top[(k + 1) % 4], base[(k + 1) % 4], base[k]]).sort((A, B) => (A[0][1] + A[1][1]) - (B[0][1] + B[1][1])).slice(2);
        const scr = [[x + 24, y + 8], [x + 50, y + 8], [x + 50, y + 8]].map(([a, b]) => P(a, b, h, r)); const scrTop = [P(x + 22, y + 10, h + 22, r), P(x + 52, y + 10, h + 22, r), P(x + 52, y + 10, h, r), P(x + 22, y + 10, h, r)];
        return { d: (rotP(x + dw / 2, y + dd / 2, r)[0] + rotP(x + dw / 2, y + dd / 2, r)[1]), s: sides.map((sd, k) => poly(sd, k ? 'ds2' : 'ds1')).join('') + poly(top, 'dt') + poly(scrTop, 'sc') }; void scr; });
      svg += desks.sort((a, b) => a.d - b.d).map((d) => d.s).join('');
      const all = fl.concat(desks.length ? [] : []); const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
      return { svg, box: [Math.min(...xs) - 10, Math.min(...ys) - 90, Math.max(...xs) - Math.min(...xs) + 20, Math.max(...ys) - Math.min(...ys) + 100] };
    };
    const tokPos = (i, r) => { const x = (i % cols) * CELL + 60, y = Math.floor(i / cols) * CELL + 86; const [sx, sy] = P(x, y, 0, r); const [a, b] = rotP(x, y, r); return [sx, sy, a + b]; };
    const id = ctx.reg((el) => {
      let r = 0, zoom = 1; const svg = el.querySelector('svg'), layer = el.querySelector('.dk-fl-toks'), world = el.querySelector('.dk-fl-world');
      const draw = () => { const sc = scene(r); svg.setAttribute('viewBox', sc.box.join(' ')); svg.innerHTML = sc.svg; world.style.setProperty('--zoom', zoom);
        const bw = sc.box[2], bh = sc.box[3], ww = world.clientWidth || 800, wh = world.clientHeight || 400, k = Math.min(ww / bw, wh / bh); layer.style.cssText = 'width:' + bw * k + 'px;height:' + bh * k + 'px;left:' + (ww - bw * k) / 2 + 'px;top:' + (wh - bh * k) / 2 + 'px';
        el.querySelectorAll('.dk-fl-rep').forEach((t, i) => { const p = t.classList.contains('dk-fl-lead') ? leadAt : i; const [sx, sy, d] = t.classList.contains('dk-fl-lead') ? leadPos(p) : tokPos(p, r); t.style.left = ((sx - sc.box[0]) / bw * 100) + '%'; t.style.top = ((sy - sc.box[1]) / bh * 100) + '%'; t.style.zIndex = Math.round(d); }); };
      let leadAt = 0; const leadPos = (c) => { const x = (c % cols) * CELL + 112, y = Math.floor(c / cols) * CELL + 112; const [sx, sy] = P(x, y, 0, r); const [a, b] = rotP(x, y, r); return [sx, sy, a + b + 1]; };
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-fl]'); if (b) { const a = b.dataset.fl; if (a === 'l') r = (r + 3) % 4; if (a === 'r') r = (r + 1) % 4; if (a === 'in') zoom = Math.min(1.5, zoom + .1); if (a === 'out') zoom = Math.max(.7, zoom - .1); if (a === 'reset') { r = 0; zoom = 1; } draw(); return; }
        const t = e.target.closest('.dk-fl-rep'); if (t) ctx.toast(t.dataset.n + ' · ' + t.querySelector('.dk-fl-say').textContent);
      });
      const f = el.querySelector('form'); f.addEventListener('submit', (e) => { e.preventDefault(); const v = f.q.value.trim(); if (!v) return; ctx.toast((w.lead && w.lead.name || 'Lead') + ': on it, “' + v + '”'); f.q.value = ''; });
      draw(); if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(world);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let tick = 0; const wins = w.wins || [1200, 3400, 860, 5100];
      const timer = setInterval(() => {
        if (!document.body.contains(el)) { clearInterval(timer); return; }
        tick++; const k = tick % reps.length, rep = el.querySelectorAll('.dk-fl-rep')[k], acts = reps[k].actions || ['Working'];
        const say = rep.querySelector('.dk-fl-say'); say.classList.remove('in'); void say.offsetWidth; say.textContent = acts[tick % acts.length]; say.classList.add('in');
        el.querySelectorAll('.dk-fl-rep').forEach((t) => t.classList.toggle('talk', t === rep));
        if (tick % 3 === 0) { const fl = document.createElement('i'); fl.className = 'dk-fl-win'; fl.textContent = '+$' + wins[tick % wins.length].toLocaleString('en-US'); rep.appendChild(fl); setTimeout(() => fl.remove(), 2200); }
        if (w.lead) { leadAt = (leadAt + 1) % reps.length; draw(); }
      }, 2400);
    });
    const tok = (n, say, cls, tone) => '<div class="dk-fl-rep' + cls + '" data-n="' + esc(n) + '" style="--tc:var(--s' + ((tone % 6) + 1) + ')"><span class="dk-fl-say in">' + esc(say) + '</span><span class="dk-fl-tok">' + esc(ini(n)) + '</span><em>' + esc(n.split(' ')[0]) + '</em></div>';
    return { html: '<div class="dk-fl" data-draw="' + id + '"><div class="dk-fl-world"><svg preserveAspectRatio="xMidYMid meet"></svg><div class="dk-fl-toks">' + reps.map((r, i) => tok(r.name, (r.actions || ['Working'])[0], i === 0 ? ' talk' : '', r.tone != null ? r.tone : i)).join('') + (w.lead ? tok(w.lead.name, w.lead.label || 'Walking the floor', ' dk-fl-lead', 0) : '') + '</div></div>' +
      '<div class="dk-fl-tools">' + [['l', 'undo', 'Rotate left'], ['r', 'refresh', 'Rotate right'], ['in', 'plus', 'Zoom in'], ['out', 'shrink', 'Zoom out'], ['reset', 'grid', 'Reset view']].map(([a, ic, t]) => '<button data-fl="' + a + '" title="' + t + '" aria-label="' + t + '">' + I(ic, 16) + '</button>').join('') + '</div>' +
      (w.hint ? '<p class="dk-fl-hint">' + esc(w.hint) + '</p>' : '') + '<form class="dk-fl-cmd">' + I('sparkle', 16) + '<input name="q" placeholder="' + esc(w.command || 'Give an order…') + '"><button class="dk-btn">Send</button></form></div>' };
  };
})(window.DashboardKit);
