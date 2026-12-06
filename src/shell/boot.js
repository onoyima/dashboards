/* Auto-boot: finds [data-dashboard], loads its JSON (or window.DASHBOARD_CONTENT) and mounts. */
(function (DK) {
  'use strict';
  const { esc } = DK.util;

  async function boot() {
    const root = document.querySelector('[data-dashboard]');
    if (!root) return;
    let content = window.DASHBOARD_CONTENT;
    if (!content) {
      const src = root.getAttribute('data-dashboard') || 'content.json';
      try { content = await (await fetch(src)).json(); }
      catch (e) { root.innerHTML = '<div class="dk-boot-err"><b>Could not load ' + esc(src) + '.</b><p>Serve this folder over HTTP (for example <code>npx serve .</code>) or open <code>standalone.html</code>.</p></div>'; return; }
    }
    DK.mount(root, content);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.DashboardKit);
