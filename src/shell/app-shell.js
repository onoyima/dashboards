/* App shell: navigation, header, pages grid, toasts, notifications, palette switcher, timer pill, sign-in. Exposes DK.mount(element, content). */
(function (DK) {
  'use strict';
  const { I, esc, fmt, initials, avatar } = DK.util;
  const W = DK.widgets;

  function mount(root, content) {
    DK.util.setLocale(content.locale, content.currency);
    const features = Object.assign({ themeToggle: true, countUp: true }, content.features || {});
    const layout = Object.assign({ nav: 'sidebar' }, content.layout || {});
    root.classList.add('dk-root'); root.innerHTML = '';
    DK.applyTheme(root, content.theme);
    root.dataset.nav = layout.nav;
    const pages = content.pages || [];
    const reg = {}; let regN = 0;
    const ctx = { content, features, reg: (fn) => { const k = 'r' + (++regN); reg[k] = fn; return k; }, toast: null };

    // toast
    const toastEl = document.createElement('div'); toastEl.className = 'dk-toast'; root.appendChild(toastEl);
    let toastT;
    ctx.toast = (msg, undo) => {
      toastEl.innerHTML = '<span>' + esc(msg) + '</span>' + (undo ? '<button>' + I('undo', 14) + ' Undo</button>' : '');
      toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 4200);
      if (undo) toastEl.querySelector('button').onclick = () => { undo(); toastEl.classList.remove('on'); };
    };

    const brand = content.brand || { name: 'Dashboard' };
    const user = content.user || { name: 'Guest' };
    const navItems = pages.map((p) => '<a href="#' + esc(p.id) + '" class="dk-nav-i" data-page="' + esc(p.id) + '" title="' + esc(p.title) + '">' + I(p.icon || 'grid', 19) + '<span>' + esc(p.navLabel || p.title) + '</span>' + (p.badge ? '<em>' + esc(p.badge) + '</em>' : '') + '</a>');
    let navHtml = '', lastGroup;
    pages.forEach((p, i) => { if (layout.nav === 'sidebar' && p.group && p.group !== lastGroup) { navHtml += '<div class="dk-nav-g">' + esc(p.group) + '</div>'; lastGroup = p.group; } navHtml += navItems[i]; });
    const foot = (layout.navFooter || []).map((f) => '<a href="#" class="dk-nav-i dk-nav-foot" data-toast="' + esc(f.label) + '" title="' + esc(f.label) + '">' + I(f.icon || 'settings', 19) + '<span>' + esc(f.label) + '</span></a>').join('');
    const promo = layout.promo && layout.nav === 'sidebar' ? '<div class="dk-promo"><b>' + esc(layout.promo.title) + '</b><p>' + esc(layout.promo.text) + '</p><button class="dk-btn dk-btn-inv" data-toast="' + esc(layout.promo.cta) + '">' + esc(layout.promo.cta) + '</button></div>' : '';

    const shell = document.createElement('div'); shell.className = 'dk-app';
    shell.innerHTML =
      '<nav class="dk-nav" aria-label="Main"><div class="dk-brand"><span class="dk-logo">' + esc(brand.mark || initials(brand.name)) + '</span><b>' + esc(brand.name) + '</b></div><div class="dk-nav-list">' + navHtml + '</div><div class="dk-nav-end">' + promo + foot + (layout.nav === 'sidebar' ? '<div class="dk-nav-user">' + avatar(user.name, 34) + '<div><b>' + esc(user.name) + '</b><span>' + esc(user.role || '') + '</span></div></div>' : '') + '</div></nav>' +
      '<main class="dk-main"><header class="dk-head"><div class="dk-head-t"><h1></h1><p></p></div><div class="dk-head-a">' +
      (layout.nav === 'topbar' ? '' : '') +
      (features.dateRange ? '<div class="dk-seg" role="tablist">' + features.dateRange.map((d, i) => '<button class="' + (i === (features.dateRangeDefault || 0) ? 'on' : '') + '">' + esc(d) + '</button>').join('') + '</div>' : '') +
      (features.commandPalette || features.search ? '<button class="dk-search">' + I('search', 16) + '<span>' + esc(features.searchPlaceholder || 'Search') + '</span>' + (features.commandPalette ? '<kbd>⌘K</kbd>' : '') + '</button>' : '') +
      (features.palettes ? '<div class="dk-palettes" role="group" aria-label="Color palette">' + features.palettes.map((pl, i) => '<button class="dk-sw' + (i ? '' : ' on') + '" data-i="' + i + '" title="' + esc(pl.name) + '" style="background:linear-gradient(135deg,' + esc(pl.accent) + ',' + esc(pl.accent2 || pl.accent) + ')"></button>').join('') + '</div>' : '') +
      (features.themeToggle ? '<button class="dk-icon-btn dk-mode" aria-label="Toggle dark mode">' + I('moon', 18) + '</button>' : '') +
      '<button class="dk-icon-btn dk-bell" aria-label="Notifications">' + I('bell', 18) + ((content.notifications || []).length ? '<i class="dk-dot-n"></i>' : '') + '</button>' +
      '<div class="dk-head-user">' + avatar(user.name, 36) + '<div><b>' + esc(user.name) + '</b><span>' + esc(user.role || '') + '</span></div></div>' +
      '</div></header><div class="dk-page-actions"></div><div class="dk-pages"></div></main>';
    root.appendChild(shell);
    shell.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="dk-rough"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>');
    if (layout.nav === 'topbar') shell.querySelector('.dk-head').insertBefore(shell.querySelector('.dk-nav'), shell.querySelector('.dk-head-a'));

    // notifications popover
    const notif = document.createElement('div'); notif.className = 'dk-pop';
    notif.innerHTML = '<b>Notifications</b>' + ((content.notifications || []).map((n) => '<div class="dk-pop-i">' + avatar(n.from || n.title, 30) + '<div><b>' + esc(n.title) + '</b><span>' + esc(n.time || '') + '</span></div></div>').join('') || '<p>You’re all caught up.</p>');
    shell.querySelector('.dk-bell').after(notif);
    shell.querySelector('.dk-bell').addEventListener('click', (e) => { e.stopPropagation(); notif.classList.toggle('on'); });
    document.addEventListener('click', (e) => { if (!notif.contains(e.target)) notif.classList.remove('on'); });

    // pages
    const pagesEl = shell.querySelector('.dk-pages'); const built = {};
    function buildPage(p) {
      const sec = document.createElement('section'); sec.className = 'dk-page'; sec.dataset.page = p.id;
      sec.innerHTML = '<div class="dk-grid">' + (p.widgets || []).map((w) => {
        const fn = W[w.type];
        if (!fn) return '<section class="dk-card" style="grid-column:span ' + (w.span || 4) + '"><p class="dk-empty">Unknown widget type: ' + esc(w.type) + '</p></section>';
        const r = fn(w, ctx);
        const head = w.title && !r.bare ? '<header class="dk-card-h"><div><h3>' + esc(w.title) + '</h3>' + (w.subtitle ? '<p>' + esc(w.subtitle) + '</p>' : '') + '</div><div class="dk-card-x">' + (w.tabs ? '<div class="dk-seg sm">' + w.tabs.map((t, i) => '<button class="' + (i ? '' : 'on') + '">' + esc(t) + '</button>').join('') + '</div>' : '') + (w.action ? '<button class="dk-link" data-toast="' + esc(w.action) + '">' + esc(w.action) + '</button>' : '<button class="dk-ghost" aria-label="More">' + I('more', 16) + '</button>') + '</div></header>' : '';
        const cls = 'dk-card dk-w-' + w.type + (w.accent ? ' dk-accent' : '') + (w.variant ? ' v-' + esc(w.variant) : '');
        const rs = (w.rowSpan ? ';grid-row:span ' + w.rowSpan : '') + (w.color ? ';--accent:' + esc(w.color) + ';--hero-bg:linear-gradient(135deg,' + esc(w.color) + ',color-mix(in srgb,' + esc(w.color) + ' 70%,#000))' : '');
        return '<section class="' + cls + '" style="--span:' + (w.span || 4) + rs + '">' + head + '<div class="dk-card-b">' + r.html + '</div></section>';
      }).join('') + '</div>';
      pagesEl.appendChild(sec);
      sec.querySelectorAll('[data-draw],[data-spark]').forEach((el) => {
        const k = el.dataset.draw || el.dataset.spark, fn = reg[k];
        if (!fn) return; fn(el);
        if (el.dataset.draw && /dk-chart/.test(el.className) && window.ResizeObserver) { let lw = el.clientWidth; new ResizeObserver(() => { if (Math.abs(el.clientWidth - lw) > 4) { lw = el.clientWidth; fn(el); } }).observe(el); }
      });
      sec.querySelectorAll('.dk-seg').forEach((seg) => seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; seg.querySelectorAll('button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); }));
      return sec;
    }
    function animateCounts(sec) {
      if (!features.countUp || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      sec.querySelectorAll('.dk-count').forEach((el) => {
        const v = +el.dataset.v, f = el.dataset.f || 'number', t0 = performance.now(), dur = 900;
        const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(k < 1 ? (Number.isInteger(v) ? Math.round(v * e) : +(v * e).toFixed(2)) : v, f); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
    }
    function show(id) {
      const p = pages.find((x) => x.id === id) || pages[0]; if (!p) return;
      if (!built[p.id]) built[p.id] = buildPage(p);
      Object.values(built).forEach((s) => s.classList.toggle('on', s === built[p.id]));
      shell.querySelectorAll('.dk-nav-i[data-page]').forEach((a) => a.classList.toggle('on', a.dataset.page === p.id));
      const greet = p.greeting && user.name ? p.greeting.replace('{name}', user.name.split(' ')[0]) : p.title;
      shell.querySelector('.dk-head-t h1').textContent = greet;
      shell.querySelector('.dk-head-t p').textContent = p.subtitle || '';
      shell.querySelector('.dk-page-actions').innerHTML = (p.actions || []).map((a, i) => '<button class="dk-btn' + (i ? ' dk-btn-sec' : '') + '" data-toast="' + esc(a.toast || a.label) + '">' + I(a.icon || 'plus', 16) + esc(a.label) + '</button>').join('');
      built[p.id].querySelectorAll('.dk-chart[data-draw]').forEach((el) => { const fn = reg[el.dataset.draw]; if (fn && el.clientWidth) fn(el); });
      animateCounts(built[p.id]);
      shell.querySelector('.dk-main').scrollTop = 0;
    }
    shell.querySelector('.dk-nav').addEventListener('click', (e) => { const a = e.target.closest('[data-page]'); if (!a) return; e.preventDefault(); if (history.replaceState) history.replaceState(null, '', '#' + a.dataset.page); show(a.dataset.page); });
    root.addEventListener('click', (e) => { const t = e.target.closest('[data-toast]'); if (t) { e.preventDefault(); ctx.toast(t.dataset.toast); } });

    // theme toggle
    const modeBtn = shell.querySelector('.dk-mode');
    if (modeBtn) { const sync = () => (modeBtn.innerHTML = I(root.dataset.mode === 'dark' ? 'sun' : 'moon', 18)); sync(); modeBtn.addEventListener('click', () => { root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark'; sync(); }); }

    // palette switcher (animated wipe)
    const pals = shell.querySelector('.dk-palettes');
    if (pals) pals.addEventListener('click', (e) => {
      const b = e.target.closest('.dk-sw'); if (!b) return;
      const pl = features.palettes[+b.dataset.i];
      const wipe = document.createElement('div'); wipe.className = 'dk-wipe'; wipe.style.background = pl.accent;
      const r = b.getBoundingClientRect(); wipe.style.left = r.left + r.width / 2 + 'px'; wipe.style.top = r.top + r.height / 2 + 'px';
      root.appendChild(wipe);
      setTimeout(() => { root.style.setProperty('--accent', pl.accent); root.style.setProperty('--accent-2', pl.accent2 || pl.accent); if (pl.preset) root.dataset.preset = pl.preset; Object.values(built).forEach((sec) => sec.querySelectorAll('.dk-chart[data-draw]').forEach((el) => reg[el.dataset.draw](el))); }, 260);
      setTimeout(() => wipe.remove(), 900);
      pals.querySelectorAll('.dk-sw').forEach((x) => x.classList.toggle('on', x === b));
    });

    // command palette
    if (features.commandPalette) DK.commandPalette(root, shell, pages, show);

    // floating timer pill
    if (features.timer) {
      const pill = document.createElement('div'); pill.className = 'dk-pill';
      root.appendChild(pill);
      const tid = ctx.reg(() => {}); void tid;
      pill.innerHTML = W.timer(Object.assign({ running: true }, features.timer), ctx).html;
      pill.querySelectorAll('[data-draw]').forEach((el) => reg[el.dataset.draw](el));
    }

    // sign-in screen
    if (features.signIn) {
      const s = features.signIn, ov = document.createElement('div'); ov.className = 'dk-signin';
      ov.innerHTML = '<form class="dk-signin-c"><span class="dk-logo lg">' + esc(brand.mark || initials(brand.name)) + '</span><h2>' + esc(s.title || 'Welcome back') + '</h2><p>' + esc(s.subtitle || 'Sign in to continue') + '</p><label>Email<input type="email" value="' + esc(s.email || '') + '"></label><label>Password<input type="password" value="demo-pass"></label><button class="dk-btn" type="submit">' + I('lock', 16) + ' Sign in</button><small>' + esc(s.note || 'Demo screen: any input works.') + '</small></form>';
      root.appendChild(ov);
      ov.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ov.classList.add('out'); setTimeout(() => { ov.remove(); show(currentId()); }, 450); });
    }
    const currentId = () => decodeURIComponent((location.hash || '').slice(1)) || (pages[0] && pages[0].id);
    show(currentId());
    return { show, toast: ctx.toast };
  }


  DK.mount = mount;
})(window.DashboardKit);
