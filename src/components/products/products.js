/* Component: products. Registered as widget type "products".
   Product cards with code-drawn product art (mug, bag, candle, throw, pan, bottle, plant, box), price, stock meter and
   status; category chips filter the grid; Edit opens a sheet; Restock bumps the stock.
   Fields: items [{ name, price, stock, max, category, kind, tone, status, sold }], categories [labels], cols, format */
(function (DK) {
  'use strict';
  const { I, esc, fmt } = DK.util;
  const SKY = [['#e9eefc', '#c9d6fb'], ['#fbeee6', '#f6d3bf'], ['#eaf6ef', '#c6e8d3'], ['#f6efe0', '#ead9b4'], ['#f1ebfa', '#d9ccf2'], ['#eef3f5', '#cfdde3']];
  const ART = {
    mug: (c) => '<rect x="38" y="34" width="44" height="46" rx="8" fill="' + c + '"/><path d="M82 44h6a10 10 0 0 1 0 20h-6" fill="none" stroke="' + c + '" stroke-width="6"/><ellipse cx="60" cy="34" rx="22" ry="5" fill="rgba(0,0,0,.12)"/>',
    bag: (c) => '<path d="M40 30h40l4 52H36z" fill="' + c + '"/><path d="M40 30l6-8h28l6 8" fill="rgba(0,0,0,.12)"/><rect x="48" y="48" width="24" height="16" rx="3" fill="rgba(255,255,255,.8)"/>',
    candle: (c) => '<rect x="40" y="40" width="40" height="42" rx="6" fill="' + c + '"/><rect x="40" y="40" width="40" height="8" rx="4" fill="rgba(255,255,255,.4)"/><path d="M60 38v-8" stroke="#333" stroke-width="2"/><path d="M60 18c5 6 4 11 0 12-4-1-5-6 0-12z" fill="#f6a93b"/>',
    throw: (c) => '<rect x="30" y="34" width="60" height="44" rx="10" fill="' + c + '"/><path d="M30 46h60M30 58h60M30 70h60" stroke="rgba(255,255,255,.45)" stroke-width="3"/>',
    pan: (c) => '<ellipse cx="54" cy="58" rx="24" ry="14" fill="' + c + '"/><ellipse cx="54" cy="55" rx="18" ry="9" fill="rgba(0,0,0,.18)"/><rect x="76" y="52" width="26" height="6" rx="3" fill="#3a3a3a"/>',
    bottle: (c) => '<rect x="50" y="20" width="20" height="10" rx="2" fill="#3a3a3a"/><path d="M50 30h20v8l6 8v36H44V46l6-8z" fill="' + c + '"/><rect x="46" y="54" width="28" height="16" rx="2" fill="rgba(255,255,255,.8)"/>',
    plant: (c) => '<path d="M44 58h32l-4 24H48z" fill="' + c + '"/><path d="M60 58c-2-14-12-20-20-20 2 10 10 18 20 20zM60 58c2-16 12-24 22-24-2 12-12 22-22 24z" fill="#4c9a6a"/>',
    box: (c) => '<path d="M34 42l26-12 26 12v30L60 84 34 72z" fill="' + c + '"/><path d="M34 42l26 12 26-12M60 54v30" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="2"/>'
  };
  const art = (kind, tone, color) => { const s = SKY[(tone || 0) % SKY.length]; return '<svg viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="pg' + tone + kind + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s[0] + '"/><stop offset="1" stop-color="' + s[1] + '"/></linearGradient></defs><rect width="120" height="100" fill="url(#pg' + tone + kind + ')"/><ellipse cx="60" cy="84" rx="34" ry="5" fill="rgba(0,0,0,.08)"/>' + (ART[kind] || ART.box)(color || '#5b6b8c') + '</svg>'; };
  DK.widgets.products = (w, ctx) => {
    const items = w.items || [];
    const id = ctx.reg((el) => el.addEventListener('click', (e) => {
      const c = e.target.closest('[data-pc]'); if (c) { el.querySelectorAll('[data-pc]').forEach((x) => x.classList.toggle('on', x === c)); el.querySelectorAll('.dk-prod').forEach((p) => { p.hidden = c.dataset.pc !== 'All' && p.dataset.c !== c.dataset.pc; }); return; }
      const b = e.target.closest('[data-pa]'); if (!b) return; const card = b.closest('.dk-prod'), it = items[+card.dataset.i];
      if (b.dataset.pa === 'restock') { it.stock = it.max || 60; card.querySelector('.dk-prod-s em').style.width = '100%'; card.querySelector('.dk-prod-n').textContent = it.stock + ' in stock'; card.classList.remove('low'); ctx.toast('Restocked ' + it.name); return; }
      DK.sheet({ title: it.name, body: '<div class="dk-prod-big">' + art(it.kind, it.tone, it.color) + '</div><p>' + esc(it.category || '') + ' · ' + fmt(it.price, w.format || 'currency') + ' · ' + it.stock + ' in stock · ' + (it.sold || 0) + ' sold</p>', footer: '<button class="dk-btn dk-btn-sec" data-close>Close</button><button class="dk-btn" data-close data-toast="Saved ' + esc(it.name) + '">Save</button>' });
    }));
    const cats = w.categories;
    return { html: '<div data-draw="' + id + '">' + (cats ? '<div class="dk-chips dk-prod-c">' + ['All'].concat(cats).map((c, i) => '<button data-pc="' + esc(c) + '" class="dk-chip' + (i ? '' : ' on') + '">' + esc(c) + '</button>').join('') + '</div>' : '') +
      '<div class="dk-prods" style="--cols:' + (w.cols || 4) + '">' + items.map((it, i) => { const pct = Math.min(100, (it.stock / (it.max || 60)) * 100); return '<article class="dk-prod' + (pct < 20 ? ' low' : '') + '" data-i="' + i + '" data-c="' + esc(it.category || '') + '"><div class="dk-prod-a">' + art(it.kind, it.tone != null ? it.tone : i, it.color) + (it.status ? '<span class="dk-badge">' + esc(it.status) + '</span>' : '') + '</div>' +
        '<div class="dk-prod-t"><b>' + esc(it.name) + '</b><span>' + fmt(it.price, w.format || 'currency') + '</span></div><div class="dk-prod-s"><i><em style="width:' + pct + '%"></em></i><small class="dk-prod-n">' + it.stock + ' in stock</small></div>' +
        '<footer><button class="dk-btn dk-btn-sec sm" data-pa="edit">' + I('edit', 14) + ' Edit</button><button class="dk-link" data-pa="restock">Restock</button></footer></article>'; }).join('') + '</div></div>' };
  };
})(window.DashboardKit);
