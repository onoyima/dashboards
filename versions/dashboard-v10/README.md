# Sentinel · `dashboard-v10`

**Auth and OTP security admin.** Near-black page with faint glass panels and hairline borders, green / amber / sky / violet status tints, a grouped admin sidebar and a range switcher; Inter.

**Best for:** Security and auth teams: payments verified by 2FA, OTP success, verification methods, live security log, edge telemetry, an OTP simulator, user credentials, a transaction audit log and keys; includes a sign-in screen.

Inspired by: [Dashboard v10](https://codexrui.com/components/dashboard-v10) (layout reference only; code, names and data are original).

## Use it

> Use dashboard version `dashboard-v10` from the dashboard kit for this project.

- Live: `index.html` (serve the kit over HTTP) · offline: `standalone.html`
- Edit `content.json` to change everything that shows. Fields: [docs/SCHEMA.md](../../docs/SCHEMA.md)

## What's inside

| | |
|---|---|
| Theme | preset `midnight`, accent `#38bdf8`, mode `dark` |
| Navigation | `sidebar` |
| Features | `commandPalette`, `themeToggle`, `customizer`, `sidebarCollapse`, `fullscreen`, `shortcuts`, `exportCsv`, `rowDetails`, `forms`, `entrance`, `live`, `sound`, `undo`, `searchPlaceholder`, `palettes` |
| Pages (7) | Overview, Analytics, OTP station, Users & auth, Transactions, Security & keys, Sign out |
| Components | [bar](../../src/components/bar/), [donut](../../src/components/donut/), [kpi](../../src/components/kpi/), [line](../../src/components/line/), [list](../../src/components/list/), [progress](../../src/components/progress/), [settings](../../src/components/settings/), [stats](../../src/components/stats/), [table](../../src/components/table/) |
