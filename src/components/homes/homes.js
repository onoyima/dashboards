/* Component: homes. Registered as widget type "homes".
   Property cards with flat building illustrations drawn in code (no image files): status chip, star, price, address,
   area · type, beds / baths / size and the agent. Clicking a card opens a details sheet; the star toggles.
   Also exposes DK.art(kind, tone, w, h) so other widgets (list thumbnails, tables) can reuse the same artwork.
   Fields: items: [{ status, price, per, address, area, kind, art, tone, beds, baths, size, agent, starred, id }], cols, format */
(function (DK) {
  'use strict';
  const { I, esc, fmt, avatar } = DK.util;
  const W = DK.widgets;
  const SKY = [['#e9e6f5', '#f4f1f8'], ['#dfe9f1', '#eef3f6'], ['#f6e3e3', '#f8eeec'], ['#f4ead6', '#f8f2e6'], ['#e2efe6', '#eef5f0'], ['#e8eef0', '#f3f5f5']];
  const tree = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-1.5" y="0" width="3" height="14" fill="#7a5a3c"/><circle cx="0" cy="-4" r="9" fill="#8fbf95"/><circle cx="-6" cy="1" r="7" fill="#9fcaa3"/><circle cx="6" cy="1" r="6.5" fill="#86b78c"/></g>';
  const ground = '<path d="M0 108 Q60 98 120 104 T240 102 V130 H0Z" fill="#dfe8dc"/><rect x="0" y="118" width="240" height="12" fill="#d4dfd0"/>';
  const grid = (x, y, cols, rows, w, h, gx, gy, c) => { let s = ''; for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) s += '<rect x="' + (x + k * (w + gx)) + '" y="' + (y + r * (h + gy)) + '" width="' + w + '" height="' + h + '" rx="1" fill="' + c + '"/>'; return s; };
  const KINDS = {
    tower: () => '<rect x="78" y="14" width="70" height="104" fill="#d8e0e6"/><rect x="74" y="10" width="78" height="6" rx="2" fill="#4f6b7c"/>' + grid(86, 22, 3, 9, 13, 7, 7, 3, '#a9c0d0') + '<rect x="104" y="104" width="18" height="14" fill="#3f5f70"/><rect x="146" y="58" width="36" height="60" fill="#efe3cf"/>' + grid(152, 64, 2, 5, 9, 6, 6, 4, '#c9d6de') + tree(48, 104, 1.1) + tree(196, 106, .8),
    house: () => '<rect x="80" y="62" width="82" height="56" fill="#efe4cf"/><path d="M68 66 L121 22 L174 66Z" fill="#545b80"/><rect x="138" y="30" width="9" height="22" fill="#545b80"/><circle cx="121" cy="48" r="6" fill="#a9c0d0"/>' + grid(90, 74, 2, 2, 8, 6, 2, 2, '#a9c0d0') + grid(136, 74, 2, 2, 8, 6, 2, 2, '#a9c0d0') + '<rect x="112" y="86" width="18" height="32" fill="#b07a4f"/>' + tree(48, 104, 1.1) + tree(196, 106, .8),
    loft: () => '<rect x="62" y="56" width="120" height="62" fill="#d9e3e3"/><path d="M62 56 l12 -18 v18 l12 -18 v18 l12 -18 v18 l12 -18 v18 l12 -18 v18 l12 -18 v18 l12 -18 v18 l12 -18 v18 l12 -18 v18Z" fill="#3f6b51"/>' + [0, 1, 2, 3].map((i) => '<path d="M' + (78 + i * 26) + ' 110 v-26 a7 7 0 0 1 14 0 v26Z" fill="#b8cbd8"/>').join('') + '<rect x="62" y="108" width="120" height="4" fill="#9fb8a6"/>' + tree(42, 104, 1.1),
    villa: () => '<rect x="56" y="62" width="130" height="5" rx="2" fill="#2b2f33"/><rect x="62" y="67" width="118" height="46" fill="#eef1f3"/><rect x="70" y="73" width="38" height="28" fill="#b8cbd8"/><rect x="112" y="73" width="34" height="28" fill="#b8cbd8"/><path d="M80 78 l8 16 M124 78 l7 14" stroke="#eef6fa" stroke-width="2"/><rect x="150" y="80" width="20" height="33" fill="#b07a4f"/><rect x="74" y="114" width="96" height="4" rx="2" fill="#9fd3e0"/><path d="M190 118 q-2 -30 4 -50" stroke="#7a5a3c" stroke-width="3" fill="none"/><path d="M194 68 q-14 -4 -22 6 M194 68 q12 -6 22 2 M194 68 q-4 -12 -14 -14 M194 68 q8 -10 18 -8" stroke="#5f9a6a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    townhouse: () => [0, 1, 2].map((i) => '<rect x="' + (66 + i * 38) + '" y="58" width="36" height="60" fill="' + ['#efe4cf', '#e9dfe6', '#e3e9ee'][i] + '"/><path d="M' + (64 + i * 38) + ' 60 L' + (84 + i * 38) + ' 40 L' + (104 + i * 38) + ' 60Z" fill="' + ['#8a6a55', '#6f6b8f', '#5f7f8f'][i] + '"/>' + grid(72 + i * 38, 68, 2, 2, 8, 7, 8, 6, '#a9c0d0') + '<rect x="' + (79 + i * 38) + '" y="100" width="10" height="18" fill="#6b5440"/>').join('') + tree(46, 104, 1) + tree(196, 104, .9),
    office: () => '<rect x="70" y="24" width="100" height="94" fill="#dfe6ea"/><rect x="70" y="24" width="100" height="8" fill="#3f6b51"/>' + grid(78, 38, 6, 7, 10, 6, 4, 4, '#9fb7c7') + '<rect x="108" y="102" width="24" height="16" fill="#3f5f70"/>' + tree(46, 104, 1) + tree(196, 106, .8)
  };
  const ORDER = ['tower', 'house', 'tower', 'loft', 'villa', 'tower', 'townhouse', 'house', 'office'];
  DK.art = (kind, tone, w, h) => {
    const k = KINDS[kind] ? kind : ORDER[Math.abs(+tone || 0) % ORDER.length];
    const sky = SKY[Math.abs(+tone || 0) % SKY.length];
    const id = 'ha' + Math.random().toString(36).slice(2, 7);
    return '<svg class="dk-art" viewBox="0 0 240 130" ' + (w ? 'width="' + w + '" height="' + (h || w) + '" ' : '') + 'preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset="1" stop-color="' + sky[1] + '"/></linearGradient></defs><rect width="240" height="130" fill="url(#' + id + ')"/><circle cx="' + (150 + (tone || 0) * 7 % 40) + '" cy="30" r="13" fill="#fff" opacity=".8"/>' + ground + KINDS[k]() + '</svg>';
  };
  const chip = (s) => '<span class="dk-home-st ' + (/sale/i.test(s) ? 'sale' : /sold/i.test(s) ? 'sold' : 'rent') + '">' + esc(s) + '</span>';
  const price = (it, w) => '<b class="dk-home-p">' + fmt(it.price, w.format || 'currency') + (it.per ? '<small>/' + esc(it.per) + '</small>' : '') + '</b>';

  W.homes = (w, ctx) => {
    const id = ctx && ctx.reg((el) => {
      el.addEventListener('click', (e) => {
        const star = e.target.closest('.dk-home-star');
        const card = e.target.closest('.dk-home');
        if (!card) return;
        const it = w.items[+card.dataset.i];
        if (star) { e.stopPropagation(); star.classList.toggle('on'); ctx.toast && ctx.toast(star.classList.contains('on') ? 'Starred ' + it.address : 'Removed the star'); return; }
        if (!DK.sheet) return;
        DK.sheet({ title: it.address, subtitle: (it.area || '') + (it.id ? ' · ' + it.id : ''),
          body: '<div class="dk-home-sheet">' + chip(it.status) + '<div class="dk-home-big">' + DK.art(it.art || it.kind, it.tone != null ? it.tone : +card.dataset.i) + '</div><div class="dk-home-row"><div><small>' + (it.per ? 'Rent' : 'Asking price') + '</small>' + price(it, w) + '</div><button type="button" class="dk-btn dk-btn-ghost" data-toast="Reprice ' + esc(it.address) + '">' + I('edit', 14) + ' Reprice</button></div>' +
            '<div class="dk-home-facts"><span>' + I('home', 15) + esc(it.kind || 'Home') + '</span><span>' + I('bed', 15) + (it.beds || '—') + ' bed</span><span>' + I('bath', 15) + (it.baths || '—') + ' bath</span><span>' + I('expand', 15) + fmt(it.size || 0, 'number') + ' ft²</span></div>' +
            (it.agent ? '<div class="dk-home-agent">' + avatar(it.agent, 36) + '<div><b>' + esc(it.agent) + '</b><span>Listing agent</span></div><button type="button" class="dk-btn" data-toast="Viewing booked for ' + esc(it.address) + '">' + I('calendar', 14) + ' Book viewing</button></div>' : '') + '</div>' });
      });
    });
    return { html: '<div class="dk-homes" style="--cols:' + (w.cols || 3) + '"' + (id ? ' data-draw="' + id + '"' : '') + '>' + (w.items || []).map((it, i) =>
      '<article class="dk-home" data-i="' + i + '" tabindex="0"><div class="dk-home-art">' + DK.art(it.art || it.kind, it.tone != null ? it.tone : i) + chip(it.status) + '<button type="button" class="dk-home-star' + (it.starred ? ' on' : '') + '" aria-label="Star">' + I('star', 15) + '</button></div>' +
      '<div class="dk-home-b">' + price(it, w) + '<b class="dk-home-a">' + esc(it.address) + '</b><span class="dk-home-l">' + I('pin', 13) + esc([it.area, it.kind].filter(Boolean).join(' · ')) + '</span>' +
      '<div class="dk-home-f"><span>' + I('bed', 15) + (it.beds || '—') + '</span><span>' + I('bath', 15) + (it.baths || '—') + '</span><span>' + I('expand', 14) + fmt(it.size || 0, 'number') + ' ft²</span>' + (it.agent ? avatar(it.agent, 28) : '') + '</div></div></article>').join('') + '</div>' };
  };
})(window.DashboardKit);
