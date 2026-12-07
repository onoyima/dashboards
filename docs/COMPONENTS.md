# Components

Every widget is a self-contained folder in `src/components/<name>/` with its JavaScript, its CSS and a README. Use one in `content.json` with `{ "type": "<name>", ... }`.

All widgets also accept: `title`, `subtitle`, `span` (1–12), `rowSpan`, `action`, `tabs[]`, `color`, `accent`.

| Component | What it is | Used by |
|---|---|---|
| [`actions`](../src/components/actions/) | Grid of quick-action buttons. | 11 versions |
| [`agenda`](../src/components/agenda/) | Timeline of the day with coloured blocks and attendees. | 18 versions |
| [`balance`](../src/components/balance/) |  | 9 versions |
| [`bankcard`](../src/components/bankcard/) | Payment card visual with balance and action buttons. | 3 versions |
| [`bar`](../src/components/bar/) | Grouped or stacked bar chart with per-bar tooltips. | 51 versions |
| [`calendar`](../src/components/calendar/) | Month grid with event dots and an upcoming list. | 10 versions |
| [`cards`](../src/components/cards/) |  | 35 versions |
| [`cardstack`](../src/components/cardstack/) |  | 8 versions |
| [`chat`](../src/components/chat/) | Message thread with suggestions and an input (assistant or inbox). | 31 versions |
| [`checklist`](../src/components/checklist/) | Tickable task list; updates the “x of y done” subtitle. | 17 versions |
| [`daystrip`](../src/components/daystrip/) |  | 7 versions |
| [`dialer`](../src/components/dialer/) | Phone keypad with contact header and call button. | 3 versions |
| [`donut`](../src/components/donut/) | Donut chart with centre total and value/percent legend. | 37 versions |
| [`floor`](../src/components/floor/) |  | 1 versions |
| [`flows`](../src/components/flows/) |  | 6 versions |
| [`funnel`](../src/components/funnel/) | Conversion funnel with step-to-step rates. | 16 versions |
| [`gallery`](../src/components/gallery/) | Tiles with gradient artwork (releases, videos, files, team). | 9 versions |
| [`gauge`](../src/components/gauge/) | Semicircle gauge; optional analog ticks and needle. | 21 versions |
| [`heatmap`](../src/components/heatmap/) | Grid heatmap (habits, activity by hour). | 17 versions |
| [`hero`](../src/components/hero/) | Gradient banner with headline, text, inline stats and buttons. | 22 versions |
| [`homes`](../src/components/homes/) |  | 1 versions |
| [`invoicedoc`](../src/components/invoicedoc/) |  | 4 versions |
| [`iso`](../src/components/iso/) | Isometric CSS scene of labelled blocks (3D office). | 0 versions |
| [`kanban`](../src/components/kanban/) | Drag-and-drop board with per-column counts and totals. | 23 versions |
| [`kpi`](../src/components/kpi/) | KPI tile: label, big number, change badge and optional sparkline. | 52 versions |
| [`kpigrid`](../src/components/kpigrid/) |  | 14 versions |
| [`line`](../src/components/line/) | Line or area chart with hover crosshair and tooltip. Also registered as type "area". | 35 versions |
| [`list`](../src/components/list/) | Rows with avatar or icon, title, subtitle, value, badge and meta. Variants for feeds, inboxes and leaderboards. | 52 versions |
| [`matrix`](../src/components/matrix/) |  | 6 versions |
| [`monthgrid`](../src/components/monthgrid/) |  | 14 versions |
| [`note`](../src/components/note/) | Short insight or tip with optional button. | 15 versions |
| [`nowplaying`](../src/components/nowplaying/) |  | 1 versions |
| [`player`](../src/components/player/) |  | 4 versions |
| [`products`](../src/components/products/) |  | 2 versions |
| [`profile`](../src/components/profile/) | Person card with avatar, about, tags and stats. | 20 versions |
| [`progress`](../src/components/progress/) | Labelled progress bars (goals, limits, capacity). | 37 versions |
| [`projector`](../src/components/projector/) |  | 1 versions |
| [`quicksend`](../src/components/quicksend/) |  | 5 versions |
| [`radar`](../src/components/radar/) |  | 1 versions |
| [`reps`](../src/components/reps/) |  | 5 versions |
| [`rings`](../src/components/rings/) |  | 22 versions |
| [`segbar`](../src/components/segbar/) |  | 19 versions |
| [`settings`](../src/components/settings/) | Settings form with text, select and toggle fields. | 49 versions |
| [`slots`](../src/components/slots/) |  | 1 versions |
| [`spotlight`](../src/components/spotlight/) |  | 9 versions |
| [`stackcols`](../src/components/stackcols/) |  | 1 versions |
| [`stats`](../src/components/stats/) | A strip of small stat blocks inside one card. | 17 versions |
| [`sticky`](../src/components/sticky/) |  | 1 versions |
| [`switchtile`](../src/components/switchtile/) |  | 2 versions |
| [`table`](../src/components/table/) | Sortable table with optional filter box and typed cells. | 50 versions |
| [`targetbar`](../src/components/targetbar/) |  | 5 versions |
| [`timer`](../src/components/timer/) | Start/pause time tracker. Also used by the floating timer pill. | 5 versions |
| [`weekgrid`](../src/components/weekgrid/) |  | 14 versions |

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
