# Content schema (`content.json`)

Every version is driven by one `content.json`. The engine (`dist/dashboard-kit.js`, built from `src/`) reads it and renders the whole dashboard: navigation, pages, widgets, theme. Nothing is hard-coded in the HTML, so you can generate the file from a CMS, an API, or by hand.

A machine-readable version lives in [`content.schema.json`](content.schema.json). Editors such as VS Code autocomplete fields because each file starts with `"$schema": "../../docs/content.schema.json"`.

## Top level

| Field | Type | What it does |
|---|---|---|
| `version` | string | The version id, for example `dashboard-v64`. Informational. |
| `locale` | string | Number/date formatting locale. Default `en-US`. |
| `currency` | string | ISO currency for `currency` formats. Default `USD`. |
| `brand` | `{ name, logo?, logoDark?, logoMark?, logoMarkDark?, favicon?, mark? }` | Company name and logo images (paths or URLs). `logo` is the full lockup (sign-in, intro); `logoMark` is the compact mark shown in the navigation; the `…Dark` variants show in dark mode. Without images, `mark` (1–3 letters, defaults to initials) is shown. Every version ships with the TechDSolution logo from `assets/brand/`. |
| `user` | `{ name, role? }` | Signed-in person shown in the header and sidebar. |
| `theme` | object | See **Theme**. |
| `layout` | object | See **Layout**. |
| `features` | object | See **Features**. |
| `notifications` | `[{ title, time?, from? }]` | Items in the bell popover. |
| `pages` | `Page[]` | The screens. The first one is the home page. |

## Theme

| Field | Values |
|---|---|
| `preset` | `clean`, `midnight`, `glass`, `glass-dark`, `spatial`, `clay`, `skeuo`, `sketch`, `soft`, `mono`, `neon` |
| `mode` | `light` or `dark`. Defaults to the preset’s native mode. The header toggle flips it. |
| `accent`, `accent2` | Any CSS colour. Drives buttons, charts, highlights and gradients. |
| `background` | Any CSS `background-image` (gradients or `url(...)`). |
| `font` | CSS font stack. |
| `radius` | Card corner radius in px. |
| `density` | `compact`, `comfortable` (default), `roomy`. |
| `panel`, `text`, `nav`, `navText`, `navBrand`, `navActive`, `navActiveText`, `heroBackground` | Fine-grained colour overrides. |

## Layout

| Field | Values |
|---|---|
| `nav` | `sidebar` (labels), `rail` (icons), `dock` (floating icon dock), `topbar` (tabs in the header), `bottom` (floating bottom dock). On phones every layout becomes a bottom dock. |
| `navFooter` | `[{ label, icon }]` extra links at the bottom of the sidebar. |
| `promo` | `{ title, text, cta }` upgrade card at the bottom of the sidebar. |

## Features

| Field | What it does |
|---|---|
| `commandPalette: true` | ⌘K / Ctrl+K search across pages, list items, table rows and kanban cards. |
| `search: true` | Search button without the shortcut. |
| `themeToggle` | Light/dark button. Default `true`. |
| `countUp` | Animate numbers when a page opens. Default `true`. |
| `undo: true` | Kanban moves show an Undo button in the toast. |
| `dateRange: ["7D","30D"]`, `dateRangeDefault` | Segmented range control in the header. |
| `palettes: [{ name, accent, accent2, preset? }]` | Palette switcher with an animated colour wipe. |
| `timer: { project, task, seconds }` | Floating time-tracker pill. |
| `signIn: { title, subtitle, email, note }` | Shows a sign-in screen before the dashboard. |
| `palettes` | Colour swatches in the header that switch the accent with a liquid reveal. Omit to get the version colour plus 5 standard palettes; `false` hides them. |
| `customizer` | Customize panel (sliders button, or press `,`): mode light/dark/system, colour (palettes + custom picker), style preset, wallpaper (5), navigation layout, density, corner radius, font, animations, click sounds. Saved per version in the browser. `false` hides it; `{ sections: ["mode","color",…] }` picks sections. |
| `sidebarCollapse` | Collapse button that turns the sidebar into an icon rail (press `[`). Default `true`. |
| `fullscreen` | Fullscreen button (press `F`). Default `true`. |
| `shortcuts` | Keyboard shortcuts; press `?` for the list (`D` dark mode, `M` mute, `1`–`9` pages). Default `true`. |
| `sound` | Click sounds with a volume button to mute or unmute (press `M`). `false` turns them off, `{ volume: 0.5, muted: false }` sets defaults. The mute choice is remembered. |
| `exportCsv` | "Export CSV" on every table (exports the filtered rows). Per table: `"export": false`. |
| `rowDetails` | Clicking a table row opens its details in a side sheet. Per table: `"details": false`. |
| `forms` | Page actions that start with New/Add/Create/Invite/Log/Book/Schedule open a form in a side sheet; the new record is added to the page's table. Give an action `"form": [{ name, label, type }]` for custom fields. |
| `countUp` | `true` counts numbers up when a page opens; `"odometer"` rolls each digit like a reel. |
| `live` | KPI numbers update every few seconds like a live feed (`{ interval: 6000 }`). A `list` widget with `"live": [items]` becomes a live feed. |
| `entrance` | Cards animate in, staggered, when a page opens. Default `true`. |
| `intro: { title, subtitle, duration }` | Short cinematic intro with the logo before the dashboard. |

## Page

```json
{ "id": "pipeline", "title": "Pipeline", "icon": "kanban", "subtitle": "…", "greeting": "Good morning, {name}",
  "badge": "12", "group": "Sales", "actions": [{ "label": "New deal", "icon": "plus" }], "widgets": [ … ] }
```

- `greeting` replaces the title in the header; `{name}` becomes the user’s first name.
- `group` adds a section label in the sidebar.
- `actions` are buttons under the header. Clicking shows a toast (wire them to your app later).

## Widgets

Each widget is a reusable component in `src/components/<type>/` with its own README and a real example. Overview: [COMPONENTS.md](COMPONENTS.md). Theme presets: [THEMES.md](THEMES.md).


Every widget has `type`, optional `title`, `subtitle`, `span` (1–12 grid columns, default 4), `rowSpan`, `action` (link text in the card header), `tabs` (segmented control), `color` (per-card accent) and `accent: true` (filled gradient card).

Formats used by `format` fields: `number`, `currency`, `compactCurrency`, `compact`, `percent`, `duration` (minutes).

| `type` | Fields |
|---|---|
| `kpi` | `label`, `value`, `format`, `unit`, `icon`, `delta` (%), `invert` (down is good), `deltaLabel`, `trend[]`, `trendStyle: "bars"` |
| `stats` | `items: [{ label, value, format, delta, icon }]` |
| `hero` | `eyebrow`, `title`, `text`, `stats[]`, `cta{label}`, `secondary{label}`, `icon` |
| `line` / `area` | `labels[]`, `series: [{ name, data[], dashed? }]`, `format`, `height`, `smooth`, `area` |
| `bar` | `labels[]`, `series[]`, `stacked`, `highlight` (index), `format`, `height` |
| `donut` | `items: [{ label, value }]`, `center{label,value}`, `format`, `size`, `legend: "bottom"` |
| `gauge` | `value`, `max`, `format`, `caption`, `ticks`, `needle`, `items[]` |
| `funnel` | `stages: [{ label, value }]`, `format` |
| `progress` | `items: [{ label, value, max?, meta?, icon?, format? }]`, `multicolor` |
| `table` | `columns: [{ key, label, type, align }]`, `rows[]`, `searchable`, `badges{}`. Column types: `text`, `strong`, `money`, `number`, `percent`, `badge`, `person`, `progress`, `delta`, `mono` |
| `list` | `items: [{ title, subtitle, value, format, badge, meta, icon, avatar, unread }]`, `ranked`, `variant: feed / inbox / compact` |
| `kanban` | `columns: [{ title, onDrop?, cards: [{ title, subtitle, value, owner, due, tags[] }] }]`, `format`. Cards drag between columns; `onDrop` text (with `{title}`) shows when a card lands there. |
| `calendar` | `month` (`YYYY-MM`), `today`, `events: [{ date, title, time }]`, `upcoming` |
| `agenda` | `items: [{ time, title, subtitle, people[] }]` |
| `checklist` | `items: [{ title, done, tag, due }]` |
| `bankcard` | `label`, `balance`, `last4`, `holder`, `expiry`, `network`, `actions[]` |
| `heatmap` | `rows[]`, `cols[]`, `values[][]`, `legend: [low, high]` |
| `profile` | `name`, `role`, `about`, `tags[]`, `stats[]` |
| `actions` | `items: [{ label, icon, toast? }]` quick-action buttons |
| `timer` | `project`, `task`, `seconds`, `running` |
| `dialer` | `contact{ name, company, phone }` |
| `gallery` | `items: [{ title, subtitle, meta, badge, icon, tone }]`, `cols` |
| `note` | `text`, `icon`, `cta{label}` |
| `chat` | `messages: [{ text, me? }]`, `suggestions[]`, `placeholder`, `autoReply` |
| `settings` | `fields: [{ label, help, type: text/select/toggle, value, options[] }]`, `save` |
| `iso` | `blocks: [{ x, y, w, d, h, label, color }]` isometric CSS scene |

## Icons

Use any of: `home chart analytics users user wallet card cart box calendar inbox mail settings search bell kanban phone file invoice heart activity book play clock star plus up down sun moon logout target map message zap gift folder grid send download filter more check x trophy flame tag truck tool video globe sparkle image undo pause lock transfer pie briefcase shield menu`.

## Connecting a real CMS

`index.html` fetches `content.json` next to it. To use a CMS, either:

1. Point the loader at an API: `<div data-dashboard="https://cms.example.com/api/dashboard"></div>` (must return this JSON shape), or
2. Mount it yourself: `DashboardKit.mount(element, contentObject)` after fetching from Sanity, Strapi, Contentful, Supabase, a database, etc.
