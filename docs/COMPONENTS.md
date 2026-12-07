# Components

Every widget is a self-contained folder in `src/components/<name>/` with its JavaScript, its CSS and a README. Use one in `content.json` with `{ "type": "<name>", ... }`.

All widgets also accept: `title`, `subtitle`, `span` (1–12), `rowSpan`, `action`, `tabs[]`, `color`, `accent`.

| Component | What it is | Used by |
|---|---|---|
| [`actions`](../src/components/actions/) | Grid of quick-action buttons. | 10 versions |
| [`agenda`](../src/components/agenda/) | Timeline of the day with coloured blocks and attendees. | 22 versions |
| [`balance`](../src/components/balance/) |  | 7 versions |
| [`bankcard`](../src/components/bankcard/) | Payment card visual with balance and action buttons. | 3 versions |
| [`bar`](../src/components/bar/) | Grouped or stacked bar chart with per-bar tooltips. | 42 versions |
| [`calendar`](../src/components/calendar/) | Month grid with event dots and an upcoming list. | 14 versions |
| [`cards`](../src/components/cards/) |  | 23 versions |
| [`cardstack`](../src/components/cardstack/) |  | 6 versions |
| [`chat`](../src/components/chat/) | Message thread with suggestions and an input (assistant or inbox). | 29 versions |
| [`checklist`](../src/components/checklist/) | Tickable task list; updates the “x of y done” subtitle. | 17 versions |
| [`daystrip`](../src/components/daystrip/) |  | 7 versions |
| [`dialer`](../src/components/dialer/) | Phone keypad with contact header and call button. | 4 versions |
| [`donut`](../src/components/donut/) | Donut chart with centre total and value/percent legend. | 36 versions |
| [`floor`](../src/components/floor/) |  | 1 versions |
| [`flows`](../src/components/flows/) |  | 4 versions |
| [`funnel`](../src/components/funnel/) | Conversion funnel with step-to-step rates. | 14 versions |
| [`gallery`](../src/components/gallery/) | Tiles with gradient artwork (releases, videos, files, team). | 9 versions |
| [`gauge`](../src/components/gauge/) | Semicircle gauge; optional analog ticks and needle. | 20 versions |
| [`heatmap`](../src/components/heatmap/) | Grid heatmap (habits, activity by hour). | 19 versions |
| [`hero`](../src/components/hero/) | Gradient banner with headline, text, inline stats and buttons. | 19 versions |
| [`homes`](../src/components/homes/) |  | 1 versions |
| [`invoicedoc`](../src/components/invoicedoc/) |  | 2 versions |
| [`iso`](../src/components/iso/) | Isometric CSS scene of labelled blocks (3D office). | 0 versions |
| [`kanban`](../src/components/kanban/) | Drag-and-drop board with per-column counts and totals. | 22 versions |
| [`kpi`](../src/components/kpi/) | KPI tile: label, big number, change badge and optional sparkline. | 49 versions |
| [`kpigrid`](../src/components/kpigrid/) |  | 10 versions |
| [`line`](../src/components/line/) | Line or area chart with hover crosshair and tooltip. Also registered as type "area". | 34 versions |
| [`list`](../src/components/list/) | Rows with avatar or icon, title, subtitle, value, badge and meta. Variants for feeds, inboxes and leaderboards. | 48 versions |
| [`matrix`](../src/components/matrix/) |  | 6 versions |
| [`monthgrid`](../src/components/monthgrid/) |  | 12 versions |
| [`note`](../src/components/note/) | Short insight or tip with optional button. | 12 versions |
| [`nowplaying`](../src/components/nowplaying/) |  | 1 versions |
| [`player`](../src/components/player/) |  | 4 versions |
| [`products`](../src/components/products/) |  | 2 versions |
| [`profile`](../src/components/profile/) | Person card with avatar, about, tags and stats. | 30 versions |
| [`progress`](../src/components/progress/) | Labelled progress bars (goals, limits, capacity). | 34 versions |
| [`projector`](../src/components/projector/) |  | 1 versions |
| [`quicksend`](../src/components/quicksend/) |  | 4 versions |
| [`radar`](../src/components/radar/) |  | 1 versions |
| [`reps`](../src/components/reps/) |  | 3 versions |
| [`rings`](../src/components/rings/) |  | 14 versions |
| [`segbar`](../src/components/segbar/) |  | 12 versions |
| [`settings`](../src/components/settings/) | Settings form with text, select and toggle fields. | 51 versions |
| [`slots`](../src/components/slots/) |  | 1 versions |
| [`spotlight`](../src/components/spotlight/) |  | 5 versions |
| [`stackcols`](../src/components/stackcols/) |  | 1 versions |
| [`stats`](../src/components/stats/) | A strip of small stat blocks inside one card. | 13 versions |
| [`sticky`](../src/components/sticky/) |  | 1 versions |
| [`switchtile`](../src/components/switchtile/) |  | 2 versions |
| [`table`](../src/components/table/) | Sortable table with optional filter box and typed cells. | 47 versions |
| [`targetbar`](../src/components/targetbar/) |  | 3 versions |
| [`timer`](../src/components/timer/) | Start/pause time tracker. Also used by the floating timer pill. | 2 versions |
| [`weekgrid`](../src/components/weekgrid/) |  | 6 versions |

## Adding a component

1. Create `src/components/<name>/<name>.js`:

```js
(function (DK) {
  const { esc } = DK.util;
  DK.register('<name>', (w, ctx) => ({ html: '<div class="dk-<name>">' + esc(w.text) + '</div>' }));
})(window.DashboardKit);
```

2. Optional `src/components/<name>/<name>.css`.
3. Run `node scripts/build.mjs`. It is bundled into `dist/` automatically.

`ctx.reg(fn)` returns an id; put it in `data-draw="<id>"` on an element and `fn(element)` runs after the card is in the page (charts use this to measure their width). `ctx.toast(message, undoFn?)` shows a toast.
