/* Component: monthgrid. Registered as widget type "monthgrid".
   Big month calendar: each day cell shows up to 3 event chips (time + title, coloured by kind) and "+N more";
   kind filter tabs, previous / next / Today buttons, today ringed, double-click a day to add an event.
   Fields: month ("2026-12"), today ("2026-12-06"), events: [{ date, time, title, kind, done }], kinds: { Kind: colour }, filters (bool), note */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;
  const pad = (n) => String(n).padStart(2, '0');

  W.monthgrid = (w, ctx) => {
    const kinds = w.kinds || {};
    const id = ctx.reg((el) => {
      let [Y, M] = (w.month || (w.today || '2026-12-01').slice(0, 7)).split('-').map(Number);
      let filter = 'All';
      const evs = (w.events || []).slice();
      const draw = () => {
        const first = new Date(Y, M - 1, 1), startDow = (first.getDay() + 6) % 7, days = new Date(Y, M, 0).getDate();
        const name = first.toLocaleString(DK.util.locale(), { month: 'short', year: 'numeric' });
        const inMonth = evs.filter((e) => e.date.startsWith(Y + '-' + pad(M)));
        let cells = '';
        const total = Math.ceil((startDow + days) / 7) * 7;
        for (let k = 0; k < total; k++) {
          const d = new Date(Y, M - 1, 1 - startDow + k);
          const key = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
          const list = evs.filter((e) => e.date === key && (filter === 'All' || e.kind === filter));
          const out = d.getMonth() !== M - 1;
          cells += '<div class="dk-mg-d' + (out ? ' out' : '') + (key === w.today ? ' today' : '') + (key < (w.today || '') ? ' past' : '') + '" data-date="' + key + '"><span class="dk-mg-n">' + d.getDate() + '</span>' +
            list.slice(0, 3).map((e) => '<span class="dk-mg-e' + (e.strong ? ' strong' : '') + '" style="--k:' + esc(kinds[e.kind] || 'var(--accent)') + '" title="' + esc((e.time || '') + ' ' + e.title) + '">' + esc((e.time ? e.time + ' ' : '') + e.title) + '</span>').join('') +
            (list.length > 3 ? '<small>+' + (list.length - 3) + ' more</small>' : '') + '</div>';
        }
        el.innerHTML = '<div class="dk-mg-h"><div><b>' + esc(name) + '</b><span>' + inMonth.length + ' events this month</span></div><div class="dk-mg-nav"><button type="button" class="dk-mg-b" data-m="-1" aria-label="Previous month">' + I('up', 16) + '</button><button type="button" class="dk-mg-t">Today</button><button type="button" class="dk-mg-b nx" data-m="1" aria-label="Next month">' + I('up', 16) + '</button></div></div>' +
          (w.filters !== false ? '<div class="dk-seg dk-mg-f">' + ['All'].concat(Object.keys(kinds)).map((k) => '<button type="button" class="' + (k === filter ? 'on' : '') + '" data-k="' + esc(k) + '">' + esc(k === 'All' ? k : k + 's') + '</button>').join('') + '</div>' : '') +
          '<div class="dk-mg">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => '<span class="dk-mg-w">' + d + '</span>').join('') + cells + '</div>';
      };
      draw();
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-m]'); if (b) { M += +b.dataset.m; if (M < 1) { M = 12; Y--; } if (M > 12) { M = 1; Y++; } draw(); return; }
        if (e.target.closest('.dk-mg-t')) { [Y, M] = (w.today || '2026-12-01').split('-').map(Number); draw(); return; }
        const f = e.target.closest('[data-k]'); if (f) { filter = f.dataset.k; draw(); }
      });
      el.addEventListener('dblclick', (e) => {
        const d = e.target.closest('.dk-mg-d'); if (!d || !DK.sheet) return;
        DK.sheet({ title: 'New event', subtitle: d.dataset.date, body: DK.util.fields ? DK.util.fields([{ name: 'title', label: 'Title', required: true }, { name: 'time', label: 'Time', value: '10:00 AM' }, { name: 'kind', label: 'Kind', type: 'select', options: Object.keys(kinds) }]) : '', submit: 'Add event',
          onSubmit: (v) => { evs.push({ date: d.dataset.date, time: v.time, title: v.title, kind: v.kind }); draw(); ctx.toast('Added “' + v.title + '”'); } });
      });
    });
    return { html: '<div class="dk-mgw" data-draw="' + id + '"></div>' };
  };
})(window.DashboardKit);
