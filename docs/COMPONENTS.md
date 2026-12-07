# Components

Every widget is a self-contained folder in `src/components/<name>/` with its JavaScript, its CSS and a README. Use one in `content.json` with `{ "type": "<name>", ... }`.

All widgets also accept: `title`, `subtitle`, `span` (1–12), `rowSpan`, `action`, `tabs[]`, `color`, `accent`.

| Component | What it is | Used by |
|---|---|---|
| [`actions`](../src/components/actions/) | Grid of quick-action buttons. | 5 versions |
| [`agenda`](../src/components/agenda/) | Timeline of the day with coloured blocks and attendees. | 27 versions |
| [`balance`](../src/components/balance/) |  | 2 versions |
| [`bankcard`](../src/components/bankcard/) | Payment card visual with balance and action buttons. | 2 versions |
| [`bar`](../src/components/bar/) | Grouped or stacked bar chart with per-bar tooltips. | 32 versions |
| [`calendar`](../src/components/calendar/) | Month grid with event dots and an upcoming list. | 21 versions |
| [`cards`](../src/components/cards/) |  | 5 versions |
| [`cardstack`](../src/components/cardstack/) |  | 1 versions |
| [`chat`](../src/components/chat/) | Message thread with suggestions and an input (assistant or inbox). | 20 versions |
| [`checklist`](../src/components/checklist/) | Tickable task list; updates the “x of y done” subtitle. | 20 versions |
| [`daystrip`](../src/components/daystrip/) |  | 2 versions |
| [`dialer`](../src/components/dialer/) | Phone keypad with contact header and call button. | 3 versions |
| [`donut`](../src/components/donut/) | Donut chart with centre total and value/percent legend. | 28 versions |
| [`flows`](../src/components/flows/) |  | 1 versions |
| [`funnel`](../src/components/funnel/) | Conversion funnel with step-to-step rates. | 6 versions |
| [`gallery`](../src/components/gallery/) | Tiles with gradient artwork (releases, videos, files, team). | 7 versions |
| [`gauge`](../src/components/gauge/) | Semicircle gauge; optional analog ticks and needle. | 13 versions |
| [`heatmap`](../src/components/heatmap/) | Grid heatmap (habits, activity by hour). | 21 versions |
| [`hero`](../src/components/hero/) | Gradient banner with headline, text, inline stats and buttons. | 11 versions |
| [`homes`](../src/components/homes/) |  | 1 versions |
| [`invoicedoc`](../src/components/invoicedoc/) |  | 1 versions |
| [`iso`](../src/components/iso/) | Isometric CSS scene of labelled blocks (3D office). | 1 versions |
| [`kanban`](../src/components/kanban/) | Drag-and-drop board with per-column counts and totals. | 21 versions |
| [`kpi`](../src/components/kpi/) | KPI tile: label, big number, change badge and optional sparkline. | 44 versions |
| [`kpigrid`](../src/components/kpigrid/) |  | 4 versions |
| [`line`](../src/components/line/) | Line or area chart with hover crosshair and tooltip. Also registered as type "area". | 27 versions |
| [`list`](../src/components/list/) | Rows with avatar or icon, title, subtitle, value, badge and meta. Variants for feeds, inboxes and leaderboards. | 42 versions |
| [`matrix`](../src/components/matrix/) |  | 2 versions |
| [`monthgrid`](../src/components/monthgrid/) |  | 5 versions |
| [`note`](../src/components/note/) | Short insight or tip with optional button. | 7 versions |
| [`nowplaying`](../src/components/nowplaying/) |  | 1 versions |
| [`player`](../src/components/player/) |  | 1 versions |
| [`products`](../src/components/products/) |  | 2 versions |
| [`profile`](../src/components/profile/) | Person card with avatar, about, tags and stats. | 47 versions |
| [`progress`](../src/components/progress/) | Labelled progress bars (goals, limits, capacity). | 35 versions |
| [`quicksend`](../src/components/quicksend/) |  | 1 versions |
| [`radar`](../src/components/radar/) |  | 1 versions |
| [`reps`](../src/components/reps/) |  | 1 versions |
| [`rings`](../src/components/rings/) |  | 5 versions |
| [`segbar`](../src/components/segbar/) |  | 4 versions |
| [`settings`](../src/components/settings/) | Settings form with text, select and toggle fields. | 51 versions |
| [`slots`](../src/components/slots/) |  | 1 versions |
| [`spotlight`](../src/components/spotlight/) |  | 2 versions |
| [`stackcols`](../src/components/stackcols/) |  | 1 versions |
| [`stats`](../src/components/stats/) | A strip of small stat blocks inside one card. | 7 versions |
| [`sticky`](../src/components/sticky/) |  | 1 versions |
| [`switchtile`](../src/components/switchtile/) |  | 2 versions |
| [`table`](../src/components/table/) | Sortable table with optional filter box and typed cells. | 39 versions |
| [`targetbar`](../src/components/targetbar/) |  | 1 versions |
| [`timer`](../src/components/timer/) | Start/pause time tracker. Also used by the floating timer pill. | 3 versions |
| [`weekgrid`](../src/components/weekgrid/) |  | 2 versions |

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
