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
    root.dataset.nav = layout.nav; if (features.formStyle) root.dataset.forms = features.formStyle;
    if (content.theme && content.theme.skin) root.dataset.skin = content.theme.skin;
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
    // brand: image logos (light + optional dark variant) or a text monogram fallback
    const logoImg = (src, dark, alt) => '<img class="dk-logo-i" src="' + esc(src) + '" alt="' + esc(alt || '') + '">' + (dark ? '<img class="dk-logo-i dk-logo-d" src="' + esc(dark) + '" alt="">' : '');
    const brandMark = brand.logoMark || brand.logo
      ? '<span class="dk-brand-img">' + logoImg(brand.logoMark || brand.logo, brand.logoMark ? brand.logoMarkDark : brand.logoDark, brand.logoMark ? '' : brand.name) + '</span>'
      : '<span class="dk-logo">' + esc(brand.mark || initials(brand.name)) + '</span>';
    if (brand.favicon) { let fav = document.querySelector('link[rel="icon"]'); if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); } fav.href = brand.favicon; }
    const tabIds = layout.tabs || [];
    const tabsHtml = tabIds.length ? '<nav class="dk-tabs" aria-label="Sections">' + tabIds.map((id) => pages.find((p) => p.id === id)).filter(Boolean).map((p) => '<a href="#' + esc(p.id) + '" class="dk-tab" data-page="' + esc(p.id) + '">' + esc((p.navLabel || p.title).replace(/\*/g, '')) + '</a>').join('') + '</nav>' : '';
    const navItems = pages.map((p) => '<a href="#' + esc(p.id) + '" class="dk-nav-i' + (tabIds.includes(p.id) && !(layout.railAlso || []).includes(p.id) ? ' dk-in-tabs' : '') + '" data-page="' + esc(p.id) + '" title="' + esc(p.title.replace(/\*/g, '')) + '">' + I(p.icon || 'grid', 19) + '<span>' + esc((p.navLabel || p.title).replace(/\*/g, '')) + '</span>' + (p.badge ? '<em>' + esc(p.badge) + '</em>' : '') + '</a>');
    let navHtml = '', lastGroup;
    pages.forEach((p, i) => { if (p.nav === false) return; if (layout.nav === 'sidebar' && p.group && p.group !== lastGroup) { navHtml += '<div class="dk-nav-g">' + esc(p.group) + '</div>'; lastGroup = p.group; } navHtml += navItems[i]; });
    const foot = (layout.navFooter || []).map((f) => '<a href="#" class="dk-nav-i dk-nav-foot" data-toast="' + esc(f.label) + '" title="' + esc(f.label) + '">' + I(f.icon || 'settings', 19) + '<span>' + esc(f.label) + '</span></a>').join('');
    const promo = layout.promo && layout.nav === 'sidebar' ? '<div class="dk-promo"><b>' + esc(layout.promo.title) + '</b><p>' + esc(layout.promo.text) + '</p><button class="dk-btn dk-btn-inv" data-toast="' + esc(layout.promo.cta) + '">' + esc(layout.promo.cta) + '</button></div>' : '';

    const shell = document.createElement('div'); shell.className = 'dk-app';
    shell.innerHTML =
      '<nav class="dk-nav" aria-label="Main"><div class="dk-brand">' + brandMark + '<b>' + esc(brand.name) + '</b></div><div class="dk-nav-list">' + navHtml + '</div><div class="dk-nav-end">' + promo + foot + (layout.nav === 'sidebar' ? '<div class="dk-nav-user">' + avatar(user.name, 34) + '<div><b>' + esc(user.name) + '</b><span>' + esc(user.role || '') + '</span></div></div>' : '') + '</div></nav>' +
      '<main class="dk-main"><header class="dk-head">' + (tabIds.length ? '<div class="dk-head-bar"><div class="dk-brand dk-brand-pill">' + brandMark + '<b>' + esc(brand.name) + '</b></div>' + tabsHtml + '</div>' : '') + '<div class="dk-head-t"><h1></h1><p></p></div><div class="dk-head-a">' +
      (layout.nav === 'topbar' ? '' : '') +
      (features.dateRange ? '<div class="dk-seg" role="tablist">' + features.dateRange.map((d, i) => '<button class="' + (i === (features.dateRangeDefault || 0) ? 'on' : '') + '">' + esc(d) + '</button>').join('') + '</div>' : '') +
      (features.commandPalette || features.search ? '<button class="dk-search">' + I('search', 16) + '<span>' + esc(features.searchPlaceholder || 'Search') + '</span>' + (features.commandPalette ? '<kbd>⌘K</kbd>' : '') + '</button>' : '') +
      (features.sound !== false ? '<button class="dk-icon-btn dk-sound" aria-label="Mute click sounds" aria-pressed="false">' + I('volume', 18) + '</button>' : '') +
      (features.messages ? '<button class="dk-icon-btn dk-msgs" aria-label="Messages">' + I('chat', 18) + (features.messages.some((m) => m.unread) ? '<i class="dk-dot-n"></i>' : '') + '</button>' : '') + '<button class="dk-icon-btn dk-bell" aria-label="Notifications">' + I('bell', 18) + ((content.notifications || []).length ? '<i class="dk-dot-n"></i>' : '') + '</button>' +
      '<div class="dk-head-user">' + avatar(user.name, 36) + '<div><b>' + esc(user.name) + '</b><span>' + esc(user.role || '') + '</span></div></div>' +
      '</div></header><div class="dk-page-actions"></div><div class="dk-pages"></div></main>';
    root.appendChild(shell);
    shell.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="dk-rough"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>');
    // layout.dock: [pageIds] adds a floating bottom dock (page keys + a round "new" key and page dots), alongside the main nav
    if (layout.dock) {
      const dk = document.createElement('nav'); dk.className = 'dk-dock'; dk.setAttribute('aria-label', 'Dock');
      dk.innerHTML = '<div class="dk-dock-b">' + layout.dock.map((id) => pages.find((p) => p.id === id)).filter(Boolean).map((p) => '<a href="#' + esc(p.id) + '" class="dk-dock-i" data-page="' + esc(p.id) + '">' + I(p.icon || 'grid', 18) + '<span>' + esc((p.navLabel || p.title).replace(/\*/g, '')) + '</span></a>').join('') + (layout.dockAdd ? '<button class="dk-dock-add" data-dock-add aria-label="' + esc(layout.dockAdd) + '">' + I('plus', 20) + '</button>' : '') + '</div><div class="dk-dock-dots">' + layout.dock.map(() => '<i></i>').join('') + '</div>';
      shell.appendChild(dk);
      dk.addEventListener('click', (e) => { if (e.target.closest('[data-dock-add]')) { const b = shell.querySelector('.dk-page-actions [data-act="form"]'); if (b) b.click(); else ctx.toast(layout.dockAdd); return; } const a = e.target.closest('[data-page]'); if (!a) return; e.preventDefault(); if (history.replaceState) history.replaceState(null, '', '#' + a.dataset.page); show(a.dataset.page); });
    }
    if (layout.nav === 'topbar') shell.querySelector('.dk-head').insertBefore(shell.querySelector('.dk-nav'), shell.querySelector('.dk-head-a'));

    // notifications popover
    const notif = document.createElement('div'); notif.className = 'dk-pop';
    notif.innerHTML = '<b>Notifications</b>' + ((content.notifications || []).map((n) => '<div class="dk-pop-i">' + avatar(n.from || n.title, 30) + '<div><b>' + esc(n.title) + '</b><span>' + esc(n.time || '') + '</span></div></div>').join('') || '<p>You’re all caught up.</p>');
    shell.querySelector('.dk-bell').after(notif);
    shell.querySelector('.dk-bell').addEventListener('click', (e) => { e.stopPropagation(); notif.classList.toggle('on'); });
    document.addEventListener('click', (e) => { if (!notif.contains(e.target)) notif.classList.remove('on'); });

    // messages popover (features.messages: [{ from, text, time, unread }])
    if (features.messages) {
      const mp = document.createElement('div'); mp.className = 'dk-pop dk-pop-m';
      const un = features.messages.filter((m) => m.unread).length;
      mp.innerHTML = '<b>Messages' + (un ? '<small>' + un + ' unread</small>' : '') + '</b>' + features.messages.map((m) => '<div class="dk-pop-i' + (m.unread ? ' unread' : '') + '" data-toast="Opened the chat with ' + esc(m.from) + '">' + avatar(m.from, 30) + '<div><b>' + esc(m.from) + '</b><span>' + esc(m.text) + '</span></div><small>' + esc(m.time || '') + (m.unread ? '<em>' + m.unread + '</em>' : '') + '</small></div>').join('');
      const mb = shell.querySelector('.dk-msgs'); mb.after(mp);
      mb.addEventListener('click', (e) => { e.stopPropagation(); notif.classList.remove('on'); mp.classList.toggle('on'); });
      document.addEventListener('click', (e) => { if (!mp.contains(e.target)) mp.classList.remove('on'); });
    }

    // pages
    const pagesEl = shell.querySelector('.dk-pages'); const built = {};
    function buildPage(p, target) {
      const sec = document.createElement('section'); sec.className = 'dk-page'; sec.dataset.page = p.id;
      sec.innerHTML = '<div class="dk-grid">' + (p.widgets || []).map((w) => {
        const fn = W[w.type];
        if (!fn) return '<section class="dk-card" style="grid-column:span ' + (w.span || 4) + '"><p class="dk-empty">Unknown widget type: ' + esc(w.type) + '</p></section>';
        const r = fn(w, ctx);
        const head = w.title && !r.bare ? '<header class="dk-card-h"><div><h3>' + esc(w.title) + '</h3>' + (w.subtitle ? '<p>' + esc(w.subtitle) + '</p>' : '') + '</div><div class="dk-card-x">' + (w.tabs ? '<div class="dk-seg sm">' + w.tabs.map((t, i) => '<button class="' + (i ? '' : 'on') + '">' + esc(t) + '</button>').join('') + '</div>' : '') + (w.action ? '<button class="dk-link" data-toast="' + esc(w.action) + '">' + esc(w.action) + '</button>' : '<button class="dk-ghost" aria-label="More">' + I('more', 16) + '</button>') + '</div></header>' : '';
        const cls = 'dk-card dk-w-' + w.type + (w.accent ? ' dk-accent' : '') + (w.variant ? ' v-' + esc(w.variant) : '') + (w.tilt ? ' dk-tilt ' + (w.tilt < 0 ? 'l' : 'r') : '') + (w.plain ? ' dk-plain' : '') + (w.dark ? ' dk-dark' : '');
        const rs = (w.rowSpan ? ';grid-row:span ' + w.rowSpan : '') + (w.color ? ';--accent:' + esc(w.color) + ';--hero-bg:linear-gradient(135deg,' + esc(w.color) + ',color-mix(in srgb,' + esc(w.color) + ' 70%,#000))' : '');
        return '<section class="' + cls + '" style="--span:' + (w.span || 4) + rs + '">' + head + '<div class="dk-card-b">' + r.html + '</div></section>';
      }).join('') + '</div>';
      (target || pagesEl).appendChild(sec);
      sec.querySelectorAll('[data-draw],[data-spark]').forEach((el) => {
        const k = el.dataset.draw || el.dataset.spark, fn = reg[k];
        if (!fn) return; fn(el);
        if (el.dataset.draw && /dk-chart/.test(el.className) && window.ResizeObserver) { let lw = el.clientWidth; new ResizeObserver(() => { if (Math.abs(el.clientWidth - lw) > 4) { lw = el.clientWidth; fn(el); } }).observe(el); }
      });
      sec.querySelectorAll('.dk-seg').forEach((seg) => seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; seg.querySelectorAll('button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); }));
      return sec;
    }
    // layout.aside: [widgets] renders a persistent right-hand column that stays put while pages change
    if (layout.aside) { const as = document.createElement('aside'); as.className = 'dk-aside'; as.setAttribute('aria-label', 'Summary'); shell.appendChild(as); shell.classList.add('has-aside'); buildPage({ id: '__aside', widgets: layout.aside.map((w) => ({ ...w, span: 12 })) }, as).className = 'dk-aside-page'; }
    if (features.countUp === 'odometer') root.dataset.counter = 'odometer';
    function animateCounts(sec) {
      if (!features.countUp || root.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      sec.querySelectorAll('.dk-count').forEach((el) => DK.util.roll(el, 0, +el.dataset.v));
    }
    function enter(sec) {
      if (features.entrance === false || root.dataset.motion === 'off') return;
      sec.querySelectorAll('.dk-grid > .dk-card').forEach((c, i) => { c.style.setProperty('--i', Math.min(i, 12)); c.classList.remove('dk-enter'); void c.offsetWidth; c.classList.add('dk-enter'); });
    }
    function show(id) {
      const p = pages.find((x) => x.id === id) || pages[0]; if (!p) return;
      if (!built[p.id]) built[p.id] = buildPage(p);
      Object.values(built).forEach((s) => s.classList.toggle('on', s === built[p.id]));
      shell.querySelectorAll('.dk-nav-i[data-page], .dk-tab[data-page], .dk-dock-i[data-page]').forEach((a) => a.classList.toggle('on', a.dataset.page === p.id || (a.dataset.page === (layout.home || '') && p.id === pages[0].id)));
      const tabsEl = shell.querySelector('.dk-tabs'); if (tabsEl) { const on = tabsEl.querySelector('.on'); tabsEl.style.setProperty('--tx', on ? on.offsetLeft + 'px' : '0px'); tabsEl.style.setProperty('--tw', on ? on.offsetWidth + 'px' : '0px'); tabsEl.classList.toggle('has-on', !!on); }
      const greet = p.greeting && user.name ? p.greeting.replace('{name}', user.name.split(' ')[0]) : p.title;
      shell.querySelector('.dk-head-t h1').innerHTML = esc(greet).replace(/\*([^*]+)\*/g, '<em>$1</em>');
      shell.querySelector('.dk-head-t p').textContent = p.subtitle || '';
      shell.querySelector('.dk-page-actions').innerHTML = (p.actions || []).map((a, i) => {
        const kind = a.form || (features.forms !== false && /^(new|add|create|invite|log|book|schedule)\b/i.test(a.label)) ? 'form' : /export|download/i.test(a.label) ? 'export' : '';
        return '<button class="dk-btn' + (i ? ' dk-btn-sec' : '') + '" ' + (kind ? 'data-act="' + kind + '" data-i="' + i + '"' : 'data-toast="' + esc(a.toast || a.label) + '"') + '>' + I(a.icon || (kind === 'export' ? 'download' : 'plus'), 16) + esc(a.label) + '</button>';
      }).join('');
      current = p;
      const dots = shell.querySelectorAll('.dk-dock-dots i'); if (dots.length) { const k = (layout.dock || []).indexOf(p.id); dots.forEach((d, j) => d.classList.toggle('on', j === k)); }
      built[p.id].querySelectorAll('.dk-chart[data-draw]').forEach((el) => { const fn = reg[el.dataset.draw]; if (fn && el.clientWidth) fn(el); });
      animateCounts(built[p.id]); enter(built[p.id]);
      shell.querySelector('.dk-main').scrollTop = 0;
    }
    const tb = shell.querySelector('.dk-tabs'); if (tb) tb.addEventListener('click', (e) => { const a = e.target.closest('[data-page]'); if (!a) return; e.preventDefault(); if (history.replaceState) history.replaceState(null, '', '#' + a.dataset.page); show(a.dataset.page); });
    shell.querySelector('.dk-nav').addEventListener('click', (e) => { const a = e.target.closest('[data-page]'); if (!a) return; e.preventDefault(); if (history.replaceState) history.replaceState(null, '', '#' + a.dataset.page); show(a.dataset.page); });
    root.addEventListener('click', (e) => { const t = e.target.closest('[data-toast]'); if (t) { e.preventDefault(); ctx.toast(t.dataset.toast); } });

    // page actions: "New …" opens a form in a side sheet and adds the record to the page's table; "Export …" downloads CSV
    let current = null;
    shell.querySelector('.dk-page-actions').addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b || !current) return;
      const a = current.actions[+b.dataset.i], sec = built[current.id];
      const tableEl = sec && [...sec.querySelectorAll('.dk-table-w')].find((t) => t.dkAdd);
      if (b.dataset.act === 'export') {
        const tw = sec && sec.querySelector('.dk-texport'); if (tw) tw.click(); else ctx.toast(a.toast || a.label);
        return;
      }
      const noun = a.label.replace(/^(new|add|create|invite|log|book|schedule)\s*/i, '') || 'item';
      const flds = Array.isArray(a.form) ? a.form : tableEl ? tableEl.dkColumns.filter((c) => c.type !== 'progress' && c.type !== 'delta').map((c) => ({
        name: c.key, label: c.label, type: c.type === 'money' || c.type === 'number' || c.type === 'percent' ? 'number' : c.type === 'badge' ? 'select' : 'text',
        options: c.type === 'badge' ? [...new Set((current.widgets.find((w) => w.type === 'table') || { rows: [] }).rows.map((r) => r[c.key]))] : undefined,
        value: c.type === 'person' ? user.name : ''
      })) : [{ name: 'title', label: 'Title', type: 'text', required: true }, { name: 'date', label: 'Date', type: 'date' }, { name: 'notes', label: 'Notes', type: 'textarea' }];
      DK.sheet({
        title: a.label, subtitle: current.title, body: DK.util.fields(flds),
        footer: '<button type="button" class="dk-btn dk-btn-sec" data-close>Cancel</button><button class="dk-btn">' + I('check', 16) + ' Create</button>',
        onSubmit: (vals) => { if (tableEl && !Array.isArray(a.form)) tableEl.dkAdd(vals); ctx.toast((a.toast || noun.charAt(0).toUpperCase() + noun.slice(1) + ' created')); }
      });
    });

    // click sounds + mute toggle
    if (features.sound !== false && DK.sound) ctx.sound = DK.sound.attach(root, shell.querySelector('.dk-sound'), typeof features.sound === 'object' ? features.sound : {});

    // customizer: palettes, light/dark, style, wallpaper, layout, density, fonts, sidebar collapse, fullscreen, shortcuts
    const redraw = () => Object.values(built).forEach((sec) => sec.querySelectorAll('.dk-chart[data-draw]').forEach((el) => { const fn = reg[el.dataset.draw]; if (fn && el.clientWidth) fn(el); }));
    const go = (id) => { if (history.replaceState) history.replaceState(null, '', '#' + id); show(id); };
    ctx.customizer = DK.customizer({ root, shell, content, features, layout, redraw, go, toast: ctx.toast, sound: ctx.sound });

    // live data: KPI numbers drift every few seconds, like a real feed
    if (features.live) {
      const every = (typeof features.live === 'object' && features.live.interval) || 6000;
      setInterval(() => {
        if (document.hidden || root.dataset.motion === 'off') return;
        const sec = Object.values(built).find((x) => x.classList.contains('on')); if (!sec) return;
        sec.querySelectorAll('.dk-w-kpi .dk-count, .dk-w-stats .dk-count').forEach((el) => {
          if (Math.random() < 0.5) return;
          const v = +el.dataset.v, nv = Number.isInteger(v) ? Math.max(0, Math.round(v * (1 + (Math.random() - 0.4) * 0.01)) + (v < 200 ? (Math.random() < 0.5 ? 1 : 0) : 0)) : +(v * (1 + (Math.random() - 0.4) * 0.008)).toFixed(2);
          el.dataset.v = nv; DK.util.roll(el, v, nv);
        });
      }, every);
    }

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

    // cinematic intro: brand logo and title, then the dashboard (features.intro: true | { title, subtitle, duration })
    if (features.intro && root.dataset.motion !== 'off' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const it = typeof features.intro === 'object' ? features.intro : {};
      const ov = document.createElement('div'); ov.className = 'dk-intro'; ov.setAttribute('aria-hidden', 'true');
      ov.innerHTML = '<div class="dk-intro-c">' + (brand.logo ? '<span class="dk-brand-img lg">' + logoImg(brand.logo, brand.logoDark, '') + '</span>' : '<span class="dk-logo lg">' + esc(brand.mark || initials(brand.name)) + '</span>') + (it.title || !brand.logo ? '<h2>' + esc(it.title || brand.name) + '</h2>' : '') + '<p>' + esc(it.subtitle || '') + '</p><i class="dk-intro-bar"></i></div>';
      root.appendChild(ov);
      const done = () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 600); };
      setTimeout(done, it.duration || 1800); ov.addEventListener('click', done);
    }

    // sign-in screen
    if (features.signIn) {
      const s = features.signIn, ov = document.createElement('div'); ov.className = 'dk-signin';
      ov.innerHTML = '<form class="dk-signin-c">' + (brand.logo ? '<span class="dk-brand-img lg">' + logoImg(brand.logo, brand.logoDark, brand.name) + '</span>' : '<span class="dk-logo lg">' + esc(brand.mark || initials(brand.name)) + '</span>') + '<h2>' + esc(s.title || 'Welcome back') + '</h2><p>' + esc(s.subtitle || 'Sign in to continue') + '</p><label>Email<input type="email" value="' + esc(s.email || '') + '"></label><label>Password<input type="password" value="demo-pass"></label><button class="dk-btn" type="submit">' + I('lock', 16) + ' Sign in</button><small>' + esc(s.note || 'Demo screen: any input works.') + '</small></form>';
      root.appendChild(ov);
      ov.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ov.classList.add('out'); setTimeout(() => { ov.remove(); show(currentId()); }, 450); });
    }
    const currentId = () => decodeURIComponent((location.hash || '').slice(1)) || (pages[0] && pages[0].id);
    show(currentId());
    return { show, toast: ctx.toast };
  }


  DK.mount = mount;
})(window.DashboardKit);
