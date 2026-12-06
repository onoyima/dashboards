/* DashboardKit registry: the global namespace every file plugs into. Load first. */
window.DashboardKit = window.DashboardKit || {
  version: '2.0.0',
  util: {},        // shared helpers (utils.js, tooltip.js, charts.js)
  widgets: {},     // components register here: widgets[type] = (widget, ctx) => ({ html, bare? })
  register(type, render) { this.widgets[type] = render; return this; }
};
