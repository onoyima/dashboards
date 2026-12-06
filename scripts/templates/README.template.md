# Dashboard Kit

{{COUNT}} ready-made frontend dashboard **versions**, built from {{COMPONENTS}} reusable components and 11 themes. Every version is driven by a CMS-style `content.json`, so you pick a version per project and tell your coding agent to use it.

The layouts are original recreations inspired by the dashboard catalogue at codexrui.com/components (one version per dashboard listed there as of December 2026). All code, copy and sample data are original; no assets were copied. Every version is branded **TechDSolution** (logo files in `assets/brand/`) with **Clinton Boniface** as the signed-in demo user.

## Built into every version

- **Colour switching**: palette swatches in the header with a liquid colour reveal, plus a custom colour picker
- **Light / dark / system mode** (button or `D`)
- **Customize panel** (sliders button or `,`): style preset (11), wallpaper (5), navigation layout, density, corner radius, font, animations, click sounds; saved per version
- **Collapsible sidebar** (`[`), **fullscreen** (`F`), **⌘K search**, **keyboard shortcuts** (`?`)
- **Click sounds** with a volume button to mute or unmute (`M`)
- **Tables**: sort, filter, **Export CSV**, click a row for a details side sheet
- **Forms**: "New …" actions open a form in a side sheet and add the record
- **Drag-and-drop boards with undo**, **live numbers and live feeds**, count-up or odometer numbers, staggered entrance

All of it is switched on or off from `features` in `content.json` ([docs/SCHEMA.md](docs/SCHEMA.md)).

## Quick start

```bash
npm run dev        # builds, then serves the kit at http://localhost:3000
npm run build      # after editing src/ or any content.json
```

Open `index.html` (the gallery) to browse every version live, switch desktop/tablet/phone, and copy the agent prompt. Each `versions/<id>/standalone.html` also opens straight from disk.

## Telling an agent which version to use

> Use dashboard version `dashboard-v64` from the dashboard kit for this project.

The agent follows [`AGENTS.md`](AGENTS.md): copy `dist/` and `versions/dashboard-v64/content.json`, keep the look, and replace the sample data with the project's real content using [`docs/SCHEMA.md`](docs/SCHEMA.md).

## Folder structure

```
dashboard-kit/
├── index.html                    gallery of every version (generated)
├── AGENTS.md                     step-by-step instructions for coding agents
├── package.json                  npm run build / dev / seed
│
├── src/                          SOURCE: edit here
│   ├── core/                     registry.js · utils.js · tooltip.js · charts.js
│   ├── icons/                    icons.js
│   ├── shell/                    app-shell.js · theme.js · command-palette.js · boot.js
│   ├── components/               one folder per reusable widget
│   │   ├── kpi/                  kpi.js · kpi.css · README.md
│   │   ├── kanban/               kanban.js · kanban.css · README.md
│   │   └── …                     {{COMPONENTS}} in total (see docs/COMPONENTS.md)
│   └── styles/
│       ├── tokens.css            all design tokens (CSS variables)
│       ├── base.css · layout.css · ui.css · charts.css · overlays.css · responsive.css
│       └── themes/               clean · midnight · glass (+ glass-dark) · spatial · clay · skeuo · sketch · soft · mono · neon
│
├── dist/                         BUILT: dashboard-kit.js + dashboard-kit.css (what apps load)
│
├── versions/                     one folder per dashboard version
│   ├── index.json                machine-readable list of all versions
│   └── <id>/
│       ├── content.json          ← the CMS input: brand, theme, nav, pages, widgets, data
│       ├── version.json          name, category, best-for, source reference
│       ├── README.md             what's inside: theme, pages, components used
│       ├── index.html            served entry (loads ../../dist)
│       └── standalone.html       single offline file
│
├── docs/                         SCHEMA.md · content.schema.json · COMPONENTS.md · THEMES.md
└── scripts/                      build.mjs · component-meta.mjs · seed/ (starter content) · templates/
```

### Where to change what

| I want to… | Edit |
|---|---|
| Change a dashboard's text, data, pages or colours | `versions/<id>/content.json` |
| Change how a widget looks or behaves everywhere | `src/components/<name>/` |
| Change a theme | `src/styles/themes/<name>.css` |
| Change the navigation or header shell | `src/shell/app-shell.js`, `src/styles/layout.css` |
| Add a new widget | a new folder in `src/components/` (see `docs/COMPONENTS.md`) |
| Add a new version | a new folder in `versions/` with `content.json` and `version.json` |

Then run `npm run build`.

## Connecting a CMS

Serve the same JSON shape from Sanity, Strapi, Contentful, Supabase or your own API, then either point `<div data-dashboard="https://…">` at it or call `DashboardKit.mount(element, json)`.

## Version index

Each version id matches the dashboard name on the inspiration site, so "Glassy Dashboard v58" there is `glassy-dashboard-v58` here.

{{INDEX}}

## Porting to a framework

The runtime is plain JavaScript with no dependencies, so any stack can load `dist/` as-is. For a React/Vue/Svelte port, keep `content.json` and the CSS variables in `src/styles/tokens.css` as the contract and re-implement each `src/components/<name>/` as a component with the same props.
