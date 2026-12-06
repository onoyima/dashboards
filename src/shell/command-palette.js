/* ⌘K command palette: searches pages, list items, table rows and kanban cards. */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;

  function setupPalette(root, shell, pages, show) {
    const idx = [];
    pages.forEach((p) => {
      idx.push({ label: p.title, hint: 'Page', page: p.id, icon: p.icon });
      (p.widgets || []).forEach((w) => {
        (w.items || []).forEach((it) => it.title && idx.push({ label: it.title, hint: p.title + (w.title ? ' · ' + w.title : ''), page: p.id, icon: 'search' }));
        (w.rows || []).forEach((r) => { const k = (w.columns || []).find((c) => !c.type || c.type === 'text' || c.type === 'person' || c.type === 'strong'); if (k && r[k.key]) idx.push({ label: String(r[k.key]), hint: p.title + (w.title ? ' · ' + w.title : ''), page: p.id, icon: 'search' }); });
        (w.columns || []).forEach((c) => (c.cards || []).forEach((cd) => idx.push({ label: cd.title, hint: p.title + ' · ' + c.title, page: p.id, icon: 'kanban' })));
      });
    });
    const ov = document.createElement('div'); ov.className = 'dk-cmd';
    ov.innerHTML = '<div class="dk-cmd-b"><label>' + I('search', 18) + '<input placeholder="Search pages, people, deals…" aria-label="Search"><kbd>esc</kbd></label><ul></ul></div>';
    root.appendChild(ov);
    const inp = ov.querySelector('input'), ul = ov.querySelector('ul'); let sel = 0, res = [];
    const paint = () => {
      const q = inp.value.toLowerCase().trim();
      res = (q ? idx.filter((x) => x.label.toLowerCase().includes(q)) : idx.filter((x) => x.hint === 'Page')).slice(0, 9);
      sel = Math.min(sel, Math.max(0, res.length - 1));
      ul.innerHTML = res.map((r, i) => '<li class="' + (i === sel ? 'on' : '') + '" data-i="' + i + '">' + I(r.icon || 'search', 16) + '<span>' + esc(r.label) + '</span><small>' + esc(r.hint) + '</small></li>').join('') || '<li class="dk-empty">No results</li>';
    };
    const open = () => { ov.classList.add('on'); inp.value = ''; sel = 0; paint(); setTimeout(() => inp.focus(), 20); };
    const close = () => ov.classList.remove('on');
    const go = (r) => { if (!r) return; close(); history.replaceState && history.replaceState(null, '', '#' + r.page); show(r.page); };
    shell.querySelector('.dk-search').addEventListener('click', open);
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ov.classList.contains('on') ? close() : open(); }
      if (!ov.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowDown') { sel = Math.min(res.length - 1, sel + 1); paint(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); paint(); e.preventDefault(); }
      if (e.key === 'Enter') go(res[sel]);
    });
    inp.addEventListener('input', () => { sel = 0; paint(); });
    ul.addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) go(res[+li.dataset.i]); });
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
  }


  DK.commandPalette = setupPalette;
})(window.DashboardKit);
