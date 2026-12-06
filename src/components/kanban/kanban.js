/* Component: kanban. Registered as widget type "kanban". */
(function (DK) {
  'use strict';
  const { I, esc, fmt, avatar, badge, sColor } = DK.util;
  const W = DK.widgets;

  W.kanban = (w, ctx) => {
    const id = ctx.reg((el) => setupKanban(el, w, ctx));
    return { html: '<div class="dk-kanban" data-draw="' + id + '">' + w.columns.map((col, ci) =>
      '<div class="dk-kcol" data-ci="' + ci + '"><div class="dk-kcol-h"><i style="background:' + sColor(ci, 8) + '"></i><b>' + esc(col.title) + '</b><span class="dk-kc">' + col.cards.length + '</span><span class="dk-ksum"></span></div><div class="dk-kcards">' +
      col.cards.map((c) => kcard(c, w)).join('') + '</div><button class="dk-kadd">' + I('plus', 14) + ' Add</button></div>').join('') + '</div>' };
  };
  function kcard(c, w) {
    return '<div class="dk-kcard" draggable="true" data-v="' + (c.value || 0) + '" data-t="' + esc(c.title) + '">' + (c.id || c.priority ? '<div class="dk-kcard-h">' + (c.icon ? '<span class="dk-kic">' + I(c.icon, 15) + '</span>' : '') + '<small>' + esc(c.id || '') + '</small>' + (c.priority ? '<em class="dk-kpri ' + esc(String(c.priority).toLowerCase()) + '">' + esc(c.priority) + '</em>' : '') + '</div>' : '') + (c.tags ? '<div class="dk-ktags">' + c.tags.map((t) => badge(t)).join('') + '</div>' : '') + '<b>' + esc(c.title) + '</b>' + (c.subtitle ? '<span>' + esc(c.subtitle) + '</span>' : '') +
      '<div class="dk-kcard-f">' + (c.value != null ? '<strong>' + fmt(c.value, w.format || 'currency') + '</strong>' : '<span></span>') + '<span class="dk-kmeta">' + (c.due ? I('clock', 13) + esc(c.due) : '') + (c.owner ? avatar(c.owner, 24) : '') + '</span></div>' + (c.person ? '<div class="dk-kcard-p">' + avatar(c.person, 28) + '<b>' + esc(c.person) + '</b><small>' + esc(c.when || '') + '</small>' + (c.button ? '<button type="button" class="dk-kbtn' + (/done/i.test(c.button) ? ' inv' : '') + '" data-toast="' + esc(c.button + ' · ' + c.title) + '">' + esc(c.button) + '</button>' : '') + '</div>' : '') + '</div>';
  }
  function setupKanban(el, w, ctx) {
    const sums = () => el.querySelectorAll('.dk-kcol').forEach((col) => {
      const cards = col.querySelectorAll('.dk-kcard'); let s = 0; cards.forEach((c) => (s += +c.dataset.v));
      col.querySelector('.dk-kc').textContent = cards.length; col.querySelector('.dk-ksum').innerHTML = s ? fmt(s, w.format || 'compactCurrency') : '';
    });
    let drag = null, from = null, fromNext = null;
    el.addEventListener('dragstart', (e) => { drag = e.target.closest('.dk-kcard'); if (!drag) return; from = drag.parentNode; fromNext = drag.nextSibling; drag.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', drag.dataset.t); } catch (_) {} });
    el.addEventListener('dragend', () => { if (drag) drag.classList.remove('dragging'); el.querySelectorAll('.over').forEach((c) => c.classList.remove('over')); });
    el.querySelectorAll('.dk-kcards').forEach((zone) => {
      zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('over'); const after = [...zone.querySelectorAll('.dk-kcard:not(.dragging)')].find((c) => e.clientY < c.getBoundingClientRect().top + c.offsetHeight / 2); if (drag) zone.insertBefore(drag, after || null); });
      zone.addEventListener('dragleave', () => zone.classList.remove('over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault(); zone.classList.remove('over'); sums();
        if (!drag || zone === from) return;
        const card = drag, oldZone = from, oldNext = fromNext;
        const colName = zone.parentNode.querySelector('.dk-kcol-h b').textContent;
        const colDef = w.columns[+zone.parentNode.dataset.ci] || {};
        const msg = colDef.onDrop ? colDef.onDrop.replace('{title}', card.dataset.t) : 'Moved “' + card.dataset.t + '” to ' + colName;
        ctx.toast(msg, ctx.features.undo ? () => { oldZone.insertBefore(card, oldNext); sums(); } : null);
      });
    });
    el.querySelectorAll('.dk-kadd').forEach((b) => b.addEventListener('click', () => {
      const zone = b.previousElementSibling, t = 'New item';
      zone.insertAdjacentHTML('beforeend', kcard({ title: t, subtitle: 'Just added', value: 0, owner: ctx.content.user && ctx.content.user.name }, w)); sums();
    }));
    sums();
  }
})(window.DashboardKit);
