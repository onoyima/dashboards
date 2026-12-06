/* Customizer: everything a person can change about how a dashboard looks, saved per version in localStorage.
   - header palette swatches with the liquid colour reveal (features.palettes)
   - light / dark toggle (features.themeToggle) and a "System" option in the panel
   - "Customize" side panel (features.customizer): mode, colour, custom colour, style preset, wallpaper,
     navigation layout, density, corner radius, font, motion and sound
   - sidebar collapse to an icon rail (features.sidebarCollapse)
   - fullscreen (features.fullscreen) and a keyboard shortcuts sheet (features.shortcuts, press ?)
   Exposes DK.customizer(api) → { apply, prefs, set, reset }. */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;

  const PRESETS = [['clean', 'Clean'], ['midnight', 'Midnight'], ['glass', 'Glass'], ['glass-dark', 'Glass dark'], ['spatial', 'Spatial'], ['clay', 'Clay'], ['skeuo', 'Skeuo'], ['sketch', 'Sketch'], ['soft', 'Soft'], ['mono', 'Mono'], ['neon', 'Neon']];
  const NATIVE_DARK = { midnight: 1, 'glass-dark': 1, spatial: 1, neon: 1 };
  const WALLPAPERS = {
    aurora: { name: 'Aurora', css: 'radial-gradient(at 12% 8%, rgba(129,140,248,.38) 0, transparent 50%), radial-gradient(at 88% 4%, rgba(244,114,182,.32) 0, transparent 46%), radial-gradient(at 50% 100%, rgba(52,211,153,.3) 0, transparent 55%)' },
    sunset: { name: 'Sunset', css: 'linear-gradient(160deg, rgba(253,186,116,.35), rgba(244,114,182,.28) 50%, rgba(167,139,250,.32))' },
    ocean: { name: 'Ocean', css: 'radial-gradient(at 0% 0%, rgba(56,189,248,.35) 0, transparent 55%), radial-gradient(at 100% 100%, rgba(37,99,235,.32) 0, transparent 55%)' },
    glow: { name: 'Accent glow', css: 'radial-gradient(at 18% 0%, color-mix(in srgb, var(--accent) 34%, transparent) 0, transparent 55%), radial-gradient(at 100% 90%, color-mix(in srgb, var(--accent-2) 30%, transparent) 0, transparent 55%)' },
    grid: { name: 'Grid', css: 'repeating-linear-gradient(0deg, var(--line) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 32px)' }
  };
  const FONTS = {
    system: { name: 'System', css: '' },
    rounded: { name: 'Rounded', css: 'ui-rounded, "SF Pro Rounded", "Nunito", "Quicksand", system-ui, sans-serif' },
    serif: { name: 'Serif', css: '"Iowan Old Style", "Palatino Linotype", Georgia, serif' },
    mono: { name: 'Mono', css: 'ui-monospace, "SF Mono", "Cascadia Code", Menlo, monospace' }
  };
  const NAVS = [['sidebar', 'Sidebar'], ['rail', 'Icon rail'], ['dock', 'Dock'], ['topbar', 'Top bar'], ['bottom', 'Bottom']];
  const DEFAULT_PALETTES = [
    { name: 'Indigo', accent: '#4f5bd5', accent2: '#8b5cf6' }, { name: 'Ocean', accent: '#0284c7', accent2: '#06b6d4' },
    { name: 'Emerald', accent: '#0e9f6e', accent2: '#14b8a6' }, { name: 'Sunset', accent: '#e8590c', accent2: '#e64980' },
    { name: 'Rose', accent: '#db2777', accent2: '#f472b6' }, { name: 'Graphite', accent: '#343a40', accent2: '#868e96' }
  ];

  const load = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };

  const swBg = (pl) => esc(pl.colors ? 'conic-gradient(' + pl.colors.map((c, i, a) => c + ' ' + (i * 100 / a.length) + '% ' + ((i + 1) * 100 / a.length) + '%').join(',') + ')' : 'linear-gradient(135deg,' + pl.accent + ',' + (pl.accent2 || pl.accent) + ')');

  function customizer(api) {
    const { root, shell, content, features, layout } = api;
    const theme = Object.assign({}, content.theme || {});
    const key = 'dk-prefs:' + (content.version || location.pathname);
    const baseNav = layout.nav;
    const palettes = (Array.isArray(features.palettes) && features.palettes.length ? features.palettes : null) ||
      [{ name: 'Default', accent: theme.accent || '#4f5bd5', accent2: theme.accent2 || theme.accent || '#8b5cf6' }].concat(DEFAULT_PALETTES.filter((p) => p.accent.toLowerCase() !== String(theme.accent || '').toLowerCase()).slice(0, 5));
    const cfg = typeof features.customizer === 'object' ? features.customizer : {};
    const sections = cfg.sections || ['mode', 'color', 'style', 'wallpaper', 'layout', 'density', 'radius', 'font', 'motion', 'sound'];
    let prefs = load(key);
    const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

    function nativeMode(preset) { return theme.mode && preset === (theme.preset || 'clean') ? theme.mode : NATIVE_DARK[preset] ? 'dark' : 'light'; }

    function placeNav(nav) {
      const navEl = shell.querySelector('.dk-nav'), head = shell.querySelector('.dk-head');
      root.dataset.nav = nav;
      if (nav === 'topbar') { if (navEl.parentNode !== head) head.insertBefore(navEl, shell.querySelector('.dk-head-a')); }
      else if (navEl.parentNode !== shell) shell.insertBefore(navEl, shell.firstChild);
      const col = shell.querySelector('.dk-collapse');
      if (col) { col.hidden = !(nav === 'sidebar' || nav === 'rail'); col.querySelector('span').textContent = nav === 'rail' ? 'Expand' : 'Collapse'; col.title = (nav === 'rail' ? 'Expand' : 'Collapse') + ' sidebar ( [ )'; }
    }

    function apply(opts) {
      const preset = prefs.preset || theme.preset || 'clean';
      if (prefs.preset && prefs.preset !== (theme.preset || 'clean')) {
        // a different style: drop the version's fine-grained colour overrides so the preset shows as designed
        ['--panel', '--text', '--nav-bg', '--nav-text', '--nav-brand', '--nav-active-bg', '--nav-active-text', '--hero-bg', '--bg-image', '--font'].forEach((v) => root.style.removeProperty(v));
      } else DK.applyTheme(root, Object.assign({}, theme, { mode: root.dataset.mode }));
      root.dataset.preset = preset;
      const mode = prefs.mode === 'system' ? (mq && mq.matches ? 'dark' : 'light') : prefs.mode || nativeMode(preset);
      root.dataset.mode = mode;
      const cols = prefs.colors || theme.colors;
      for (let i = 1; i <= 4; i++) { if (cols && cols[i - 1]) root.style.setProperty('--s' + i, cols[i - 1]); else root.style.removeProperty('--s' + i); }
      const acc = prefs.accent || theme.accent, acc2 = prefs.accent2 || (prefs.accent ? prefs.accent : theme.accent2);
      if (acc) root.style.setProperty('--accent', acc); else root.style.removeProperty('--accent');
      if (acc2) root.style.setProperty('--accent-2', acc2); else if (!theme.accent2) root.style.removeProperty('--accent-2');
      if (prefs.wallpaper && WALLPAPERS[prefs.wallpaper]) root.style.setProperty('--bg-image', WALLPAPERS[prefs.wallpaper].css);
      else if (prefs.wallpaper === 'none') root.style.setProperty('--bg-image', 'none');
      if (prefs.density) root.dataset.density = prefs.density; else if (theme.density) root.dataset.density = theme.density; else delete root.dataset.density;
      if (prefs.radius != null) root.style.setProperty('--radius', prefs.radius + 'px');
      if (prefs.font && FONTS[prefs.font] && FONTS[prefs.font].css) root.style.setProperty('--font', FONTS[prefs.font].css);
      else if (prefs.font === 'system') { if (theme.font) root.style.setProperty('--font', theme.font); else root.style.removeProperty('--font'); }
      root.dataset.motion = prefs.motion === false ? 'off' : 'on';
      placeNav(prefs.nav || baseNav);
      syncControls();
      if (!opts || opts.redraw !== false) api.redraw();
    }

    function set(patch, opts) { Object.assign(prefs, patch); Object.keys(prefs).forEach((k) => prefs[k] == null && delete prefs[k]); save(key, prefs); apply(opts); }
    function reset() { prefs = {}; save(key, prefs); root.removeAttribute('style'); apply(); api.toast('Restored this version’s default look'); }

    // liquid colour reveal from the clicked point
    function reveal(fromEl, color, fn) {
      const reduce = prefs.motion === false || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (reduce || !fromEl) { fn(); return; }
      const wipe = document.createElement('div'); wipe.className = 'dk-wipe'; wipe.style.background = color;
      const r = fromEl.getBoundingClientRect(); wipe.style.left = r.left + r.width / 2 + 'px'; wipe.style.top = r.top + r.height / 2 + 'px';
      root.appendChild(wipe); setTimeout(fn, 260); setTimeout(() => wipe.remove(), 900);
    }
    function pickPalette(i, el) {
      const pl = palettes[i]; if (!pl) return;
      reveal(el, pl.accent || (pl.colors && pl.colors[0]), () => set({ accent: i === 0 && !features.palettes ? null : pl.accent || pl.colors[0], accent2: i === 0 && !features.palettes ? null : pl.accent2 || (pl.colors ? pl.colors[1] : pl.accent), colors: pl.colors || null, preset: pl.preset || prefs.preset, palette: i }));
    }

    // ---- header controls
    const headA = shell.querySelector('.dk-head-a');
    const bell = shell.querySelector('.dk-sound') || shell.querySelector('.dk-bell');
    const before = (html) => { const t = document.createElement('template'); t.innerHTML = html; const n = t.content.firstElementChild; headA.insertBefore(n, bell); return n; };
    let pals = null, railTools = null;
    if (layout.railTools) {
      const nav = shell.querySelector('.dk-nav'), list = nav.querySelector('.dk-nav-list');
      railTools = document.createElement('div'); railTools.className = 'dk-rail-tools';
      railTools.innerHTML = '<div class="dk-rail-grp"><button type="button" class="dk-rail-b" data-mode="light" aria-label="Light mode" title="Light mode">' + I('sun', 18) + '</button><button type="button" class="dk-rail-b" data-mode="dark" aria-label="Dark mode" title="Dark mode">' + I('moon', 18) + '</button></div>' +
        (features.palettes !== false ? '<div class="dk-rail-grp"><button type="button" class="dk-rail-b dk-palbtn" aria-label="Colour palette" title="Colour palette" aria-haspopup="true"><i class="dk-flower" style="background:' + swBg(palettes[0]) + '"></i></button></div>' : '');
      nav.insertBefore(railTools, list);
      railTools.addEventListener('click', (e) => {
        const m = e.target.closest('[data-mode]'); if (m) { reveal(m, m.dataset.mode === 'dark' ? '#0f1117' : '#f5f6fa', () => set({ mode: m.dataset.mode })); return; }
        if (e.target.closest('.dk-palbtn')) { e.stopPropagation(); togglePalPop(e.target.closest('.dk-palbtn')); }
      });
    }
    let palPop = null;
    function togglePalPop(btn) {
      if (!palPop) {
        palPop = document.createElement('div'); palPop.className = 'dk-palpop'; palPop.setAttribute('role', 'menu');
        root.appendChild(palPop);
        palPop.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { pickPalette(+b.dataset.i, b); setTimeout(() => palPop.classList.remove('on'), 250); } e.stopPropagation(); });
        document.addEventListener('click', () => palPop.classList.remove('on'));
      }
      palPop.innerHTML = '<b>Colour palette</b>' + palettes.map((pl, i) => '<button type="button" role="menuitemradio" aria-checked="' + ((prefs.palette || 0) === i) + '" data-i="' + i + '"><span class="dk-dots">' + (pl.colors || [pl.accent, pl.accent2 || pl.accent]).map((c) => '<i style="background:' + esc(c) + '"></i>').join('') + '</span><span><b>' + esc(pl.name) + '</b>' + (pl.desc ? '<small>' + esc(pl.desc) + '</small>' : '') + '</span>' + ((prefs.palette || 0) === i ? I('check', 16) : '') + '</button>').join('');
      const r = btn.getBoundingClientRect(); palPop.style.left = r.right + 10 + 'px'; palPop.style.top = Math.max(10, r.top - 10) + 'px';
      palPop.classList.toggle('on');
    }
    if (features.palettes !== false && !layout.railTools) {
      pals = before('<div class="dk-palettes" role="group" aria-label="Colour palette">' + palettes.map((pl, i) => '<button class="dk-sw" data-i="' + i + '" title="' + esc(pl.name) + '" aria-label="' + esc(pl.name) + ' palette" style="background:' + swBg(pl) + '"></button>').join('') + '</div>');
      pals.addEventListener('click', (e) => { const b = e.target.closest('.dk-sw'); if (b) pickPalette(+b.dataset.i, b); });
    }
    let modeBtn = null;
    if (features.themeToggle !== false && !layout.railTools) {
      modeBtn = before('<button class="dk-icon-btn dk-mode" aria-label="Toggle dark mode"></button>');
      modeBtn.addEventListener('click', () => reveal(modeBtn, root.dataset.mode === 'dark' ? '#f5f6fa' : '#0f1117', () => set({ mode: root.dataset.mode === 'dark' ? 'light' : 'dark' })));
    }
    let fsBtn = null;
    if (features.fullscreen !== false && document.documentElement.requestFullscreen) {
      fsBtn = before('<button class="dk-icon-btn dk-fs" aria-label="Enter fullscreen" title="Fullscreen (F)">' + I('expand', 18) + '</button>');
      fsBtn.addEventListener('click', toggleFs);
      document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; fsBtn.innerHTML = I(on ? 'shrink' : 'expand', 18); fsBtn.setAttribute('aria-label', on ? 'Exit fullscreen' : 'Enter fullscreen'); });
    }
    function toggleFs() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => api.toast('Fullscreen is not allowed here')); }
    let cusBtn = null;
    if (features.customizer !== false) cusBtn = before('<button class="dk-icon-btn dk-cus" aria-label="Customize" title="Customize (,)">' + I('sliders', 18) + '</button>');

    // ---- sidebar collapse
    if (features.sidebarCollapse !== false) {
      const end = shell.querySelector('.dk-nav-end');
      end.insertAdjacentHTML('beforeend', '<button class="dk-nav-i dk-collapse" type="button">' + I('sidebar', 19) + '<span>Collapse</span></button>');
      end.querySelector('.dk-collapse').addEventListener('click', () => set({ nav: root.dataset.nav === 'rail' ? 'sidebar' : 'rail' }));
    }

    // ---- customize panel
    let panel = null;
    function seg(name, opts, cur) { return '<div class="dk-cz-seg" data-k="' + name + '">' + opts.map(([v, l]) => '<button type="button" data-v="' + esc(v) + '" class="' + (String(cur) === String(v) ? 'on' : '') + '">' + esc(l) + '</button>').join('') + '</div>'; }
    function renderPanel() {
      const cur = (k, d) => (prefs[k] != null ? prefs[k] : d);
      const sec = {
        mode: () => '<h4>Mode</h4>' + seg('mode', [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']], prefs.mode || root.dataset.mode),
        color: () => '<h4>Colour</h4><div class="dk-cz-sw">' + palettes.map((pl, i) => '<button type="button" class="dk-sw' + (cur('palette', 0) === i && !prefs.custom ? ' on' : '') + '" data-pal="' + i + '" title="' + esc(pl.name) + '" style="background:' + swBg(pl) + '"></button>').join('') + '<label class="dk-cz-pick" title="Custom colour">' + I('plus', 14) + '<input type="color" value="' + esc(prefs.accent || theme.accent || '#4f5bd5') + '" aria-label="Custom colour"></label></div>',
        style: () => '<h4>Style</h4><div class="dk-cz-grid">' + PRESETS.map(([v, l]) => '<button type="button" data-preset="' + v + '" class="dk-cz-pre p-' + v + (cur('preset', theme.preset || 'clean') === v ? ' on' : '') + '"><i></i>' + esc(l) + '</button>').join('') + '</div>',
        wallpaper: () => '<h4>Wallpaper</h4><div class="dk-cz-grid">' + [['', 'Default'], ['none', 'Plain']].concat(Object.keys(WALLPAPERS).map((k) => [k, WALLPAPERS[k].name])).map(([v, l]) => '<button type="button" data-wall="' + v + '" class="dk-cz-wall' + (cur('wallpaper', '') === v ? ' on' : '') + '" style="--w:' + esc(v && WALLPAPERS[v] ? WALLPAPERS[v].css : 'none') + '"><i></i>' + esc(l) + '</button>').join('') + '</div>',
        layout: () => '<h4>Navigation</h4>' + seg('nav', NAVS, root.dataset.nav),
        density: () => '<h4>Density</h4>' + seg('density', [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['roomy', 'Roomy']], prefs.density || theme.density || 'comfortable'),
        radius: () => '<h4>Corners <small>' + cur('radius', theme.radius != null ? theme.radius : 16) + 'px</small></h4><input class="dk-cz-range" type="range" min="0" max="32" step="2" value="' + cur('radius', theme.radius != null ? theme.radius : 16) + '" aria-label="Corner radius">',
        font: () => '<h4>Font</h4>' + seg('font', Object.keys(FONTS).map((k) => [k, FONTS[k].name]), prefs.font || 'system'),
        motion: () => '<h4>Animations</h4>' + seg('motion', [['true', 'On'], ['false', 'Off']], prefs.motion === false ? 'false' : 'true'),
        sound: () => (DK.sound && features.sound !== false ? '<h4>Click sounds</h4>' + seg('sound', [['on', 'On'], ['off', 'Off']], root.dataset.sound || 'on') : '')
      };
      panel.querySelector('.dk-cz-body').innerHTML = sections.map((s) => (sec[s] ? '<section>' + sec[s]() + '</section>' : '')).join('');
    }
    function openPanel() {
      if (!panel) {
        panel = document.createElement('div'); panel.className = 'dk-sheet dk-cz'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Customize');
        panel.innerHTML = '<div class="dk-sheet-b"><header><div><b>Customize</b><p>Saved on this device for this dashboard</p></div><button class="dk-ghost dk-sheet-x" aria-label="Close">' + I('x', 18) + '</button></header><div class="dk-cz-body"></div><footer><button type="button" class="dk-btn dk-btn-sec dk-cz-reset">' + I('undo', 15) + ' Reset to default</button></footer></div>';
        root.appendChild(panel);
        panel.addEventListener('click', (e) => {
          if (e.target === panel || e.target.closest('.dk-sheet-x')) return closePanel();
          if (e.target.closest('.dk-cz-reset')) { reset(); return renderPanel(); }
          const b = e.target.closest('button'); if (!b) return;
          const segEl = b.closest('.dk-cz-seg');
          if (segEl) {
            const k = segEl.dataset.k, v = b.dataset.v;
            if (k === 'sound') { if (api.sound) (v === 'off' ? api.sound.mute() : api.sound.unmute()); }
            else if (k === 'motion') set({ motion: v === 'true' ? null : false });
            else if (k === 'mode') reveal(b, v === 'dark' ? '#0f1117' : '#f5f6fa', () => { set({ mode: v }); renderPanel(); });
            else set({ [k]: v });
            if (k !== 'mode') renderPanel(); return;
          }
          if (b.dataset.pal != null) { pickPalette(+b.dataset.pal, b); prefs.custom = null; setTimeout(renderPanel, 300); return; }
          if (b.dataset.preset) { set({ preset: b.dataset.preset, mode: null }); return renderPanel(); }
          if (b.dataset.wall != null) { set({ wallpaper: b.dataset.wall || null }); return renderPanel(); }
        });
        panel.addEventListener('input', (e) => {
          if (e.target.type === 'color') set({ accent: e.target.value, accent2: e.target.value, custom: true }, { redraw: false });
          if (e.target.type === 'range') { set({ radius: +e.target.value }, { redraw: false }); panel.querySelector('.dk-cz-range').previousElementSibling.querySelector('small').textContent = e.target.value + 'px'; }
        });
        panel.addEventListener('change', (e) => { if (e.target.type === 'color' || e.target.type === 'range') { api.redraw(); renderPanel(); } });
      }
      renderPanel(); panel.classList.add('on');
      setTimeout(() => { const f = panel.querySelector('.dk-sheet-x'); if (f) f.focus(); }, 30);
    }
    function closePanel() { if (panel) panel.classList.remove('on'); if (cusBtn) cusBtn.focus(); }
    if (cusBtn) cusBtn.addEventListener('click', (e) => { e.stopPropagation(); panel && panel.classList.contains('on') ? closePanel() : openPanel(); });

    // ---- keyboard shortcuts
    let help = null;
    const SHORTCUTS = [['⌘K / Ctrl+K', 'Search everything', features.commandPalette], ['D', 'Light / dark mode', features.themeToggle !== false], [',', 'Customize', features.customizer !== false], ['[', 'Collapse / expand sidebar', features.sidebarCollapse !== false], ['F', 'Fullscreen', !!fsBtn], ['M', 'Mute / unmute click sounds', features.sound !== false], ['1 – 9', 'Go to page', true], ['?', 'Show this list', true], ['Esc', 'Close panels', true]].filter((s) => s[2]);
    function toggleHelp() {
      if (!help) {
        help = document.createElement('div'); help.className = 'dk-cmd dk-keys';
        help.innerHTML = '<div class="dk-cmd-b"><label>' + I('keyboard', 18) + '<b>Keyboard shortcuts</b><kbd>esc</kbd></label><ul>' + SHORTCUTS.map(([k, l]) => '<li><span>' + esc(l) + '</span><small><kbd>' + esc(k) + '</kbd></small></li>').join('') + '</ul></div>';
        help.addEventListener('click', (e) => { if (e.target === help) help.classList.remove('on'); });
        root.appendChild(help);
      }
      help.classList.toggle('on');
    }
    if (features.shortcuts !== false) document.addEventListener('keydown', (e) => {
      const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (e.key === 'Escape') { closePanel(); if (help) help.classList.remove('on'); return; }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (k === '?') toggleHelp();
      else if ((k === 'd' || k === 'D') && features.themeToggle !== false) set({ mode: root.dataset.mode === 'dark' ? 'light' : 'dark' });
      else if (k === ',' && cusBtn) openPanel();
      else if (k === '[' && features.sidebarCollapse !== false && (root.dataset.nav === 'sidebar' || root.dataset.nav === 'rail')) set({ nav: root.dataset.nav === 'rail' ? 'sidebar' : 'rail' });
      else if ((k === 'f' || k === 'F') && fsBtn) toggleFs();
      else if ((k === 'm' || k === 'M') && api.sound) (api.sound.muted ? api.sound.unmute() : api.sound.mute());
      else if (/^[1-9]$/.test(k)) { const pg = (content.pages || [])[+k - 1]; if (pg) api.go(pg.id); }
      else return;
      e.preventDefault();
    });
    if (mq && mq.addEventListener) mq.addEventListener('change', () => prefs.mode === 'system' && apply());

    function syncControls() {
      if (modeBtn) { const dark = root.dataset.mode === 'dark'; modeBtn.innerHTML = I(dark ? 'sun' : 'moon', 18); modeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode'); modeBtn.title = (dark ? 'Light' : 'Dark') + ' mode (D)'; }
      if (railTools) { railTools.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === root.dataset.mode)); const fl = railTools.querySelector('.dk-flower'); if (fl) fl.style.background = swBg(palettes[prefs.palette || 0]); }
      if (pals) pals.querySelectorAll('.dk-sw').forEach((x) => x.classList.toggle('on', +x.dataset.i === (prefs.palette || 0) && !prefs.custom));
    }

    apply({ redraw: false });
    return { apply, set, reset, get prefs() { return prefs; }, open: openPanel };
  }

  DK.customizer = customizer;
})(window.DashboardKit);
