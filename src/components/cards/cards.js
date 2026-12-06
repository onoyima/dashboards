/* Component: cards. Registered as widget type "cards".
   A grid of small record cards (notes, projects, saved items): tag chip, title, body, meta line, an optional progress bar,
   a pin star and action buttons (each shows a toast; "Delete" removes the card with undo).
   Fields: items [{ tag, title, text, meta, progress, pinned, status, actions: [labels] }], cols, filters [labels] */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  DK.widgets.cards = (w, ctx) => {
    const id = ctx.reg((el) => el.addEventListener('click', (e) => {
      const f = e.target.closest('[data-cf]'); if (f) { el.querySelectorAll('[data-cf]').forEach((x) => x.classList.toggle('on', x === f)); const k = f.dataset.cf; el.querySelectorAll('.dk-cd').forEach((c) => { c.hidden = k !== 'All' && c.dataset.s !== k && c.dataset.t !== k; }); return; }
      const p = e.target.closest('.dk-cd-pin'); if (p) { p.classList.toggle('on'); ctx.toast(p.classList.contains('on') ? 'Pinned' : 'Unpinned'); return; }
      const a = e.target.closest('[data-ca]'); if (!a) return; const card = a.closest('.dk-cd');
      if (/delete|remove/i.test(a.dataset.ca)) { card.hidden = true; ctx.toast('Deleted “' + card.querySelector('b').textContent + '”', () => { card.hidden = false; }); return; }
      const pr = card.querySelector('.dk-cd-p em'); if (pr && /\+\d+%/.test(a.dataset.ca)) { const v = Math.min(100, parseFloat(pr.style.width) + parseInt(a.dataset.ca.match(/\d+/)[0], 10)); pr.style.width = v + '%'; card.querySelector('.dk-cd-p span').textContent = v + '%'; }
      ctx.toast(a.dataset.ca + ' · ' + card.querySelector('b').textContent);
    }));
    return { html: '<div data-draw="' + id + '">' + (w.filters ? '<div class="dk-seg sm dk-cd-f">' + w.filters.map((f, i) => '<button data-cf="' + esc(f) + '" class="' + (i ? '' : 'on') + '">' + esc(f) + '</button>').join('') + '</div>' : '') +
      '<div class="dk-cds" style="--cols:' + (w.cols || 3) + '">' + (w.items || []).map((c) => '<article class="dk-cd" data-s="' + esc(c.status || '') + '" data-t="' + esc(c.tag || '') + '"><header>' + (c.tag ? '<span class="dk-chip">' + esc(c.tag) + '</span>' : '') + (c.status ? '<span class="dk-badge">' + esc(c.status) + '</span>' : '') + '<button class="dk-cd-pin' + (c.pinned ? ' on' : '') + '" aria-label="Pin">' + I('pin', 15) + '</button></header>' +
        '<b>' + esc(c.title) + '</b>' + (c.text ? '<p>' + esc(c.text) + '</p>' : '') + (c.progress != null ? '<div class="dk-cd-p"><i><em style="width:' + c.progress + '%"></em></i><span>' + c.progress + '%</span></div>' : '') +
        '<footer><small>' + esc(c.meta || '') + '</small>' + (c.actions || []).map((a) => '<button class="dk-link" data-ca="' + esc(a) + '">' + esc(a) + '</button>').join('') + '</footer></article>').join('') + '</div></div>' };
  };
})(window.DashboardKit);
