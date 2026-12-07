# Dashboard Kit

53 ready-made frontend dashboard **versions**, built from 53 reusable components and 11 themes. Every version is driven by a CMS-style `content.json`, so you pick a version per project and tell your coding agent to use it.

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
│   │   └── …                     53 in total (see docs/COMPONENTS.md)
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

### CRM & sales (15)

| Version | Name | Look | Best for |
|---|---|---|---|
| [`glassy-dashboard-v58`](versions/glassy-dashboard-v58/) | Honeycomb CRM | warm taupe page, frosted cream gradient r28 cards with an inset highlight and deep soft shadow, butter-yellow accent, dark pills, a frosted sidebar with numbered shortcuts; Plus Jakarta Sans | B2B sales teams: pipeline mix, leads with scoring, a drag-and-drop deal board, contacts, accounts with health, deal inbox, demo calendar, tasks, revenue team, commissions, reports with a forecast and integrations. |
| [`glassy-dashboard-v42`](versions/glassy-dashboard-v42/) | Dune CRM | white frosted glass (r34, no shadow) over a warm sand wallpaper, amber tint, black pills, ink #141210; Inter | Sales teams that want one calm page: goal chips, Q4 pipeline, revenue overview, deals won and win rate, pipeline performance, 14-day activity, a meeting week, plus a lead inbox, drag-and-drop deals, contact cards and sales reports. |
| [`glassy-dashboard-v31`](versions/glassy-dashboard-v31/) | Refract CRM | near-black room with large drifting type behind faint glass panes (r28), a chromatic rainbow rim, deep shadows, coral/blue/lavender/cream accents; Inter Tight | Sales teams that live in their CRM: overview with an up-next call, hot deals and leaderboard, inbox, week calendar, tasks linked to deals, pipeline board, leads, contacts, companies with health, quotes and invoices, and reports with a sell-time heatmap. |
| [`glassy-dashboard-v4`](versions/glassy-dashboard-v4/) | Goldleaf CRM | golden-honey taupe page, frosted cream gradient r28 cards with an inset highlight, honey accent, dark pills, a wide frosted sidebar; Plus Jakarta Sans | B2B sales teams: pipeline mix, leads with scoring, a drag-and-drop deal board, contacts, accounts with health, deal inbox, demo calendar, tasks, revenue team, commissions, reports with a forecast and integrations. |
| [`dashboard-v64`](versions/dashboard-v64/) | Spectra | Framed light-grey app, white pill header with tabs, round tool rail, 4-colour palettes with liquid reveal | Products that mix money movement and a sales pipeline: agencies, B2B SaaS back-offices, small-business finance + CRM in one app. |
| [`skeuomorphism-crm-dashboard`](versions/skeuomorphism-crm-dashboard/) | Ledgerhouse | Skeuomorphic desk: stitched leather sidebar, brushed-metal toolbar, cream paper cards, sticky notes, analogue quota dial, cork-board pipeline, legal-pad tasks | CRMs with personality: boutique firms, law/accounting offices, anything that should feel tactile and classic. |
| [`admin-dashboard-v25`](versions/admin-dashboard-v25/) | Nova | Dark smoked-glass device over a warm blurred backdrop: pill rail of round keys, voice search, switch tiles, a deal "now playing" tile, live radar and a floating bottom dock | Touch-first or tablet CRMs and sales cockpits that should feel like a premium device; demos that need a futuristic feel. |
| [`dashboard-v60`](versions/dashboard-v60/) | Claret | Rosy frosted glass over a blurred burgundy room: thin wine rail, claret gradient hero with an orbiting-avatar quota ring, hatched capsule columns, dark spotlight cards, dialer, recordings player | Sales CRMs and agency workspaces with many modules (14 pages): pipeline, leads, calls, meetings, projects, notes, files and recordings. |
| [`dashboard-v55`](versions/dashboard-v55/) | Fusion | Light frame with a white pill tab bar (no sidebar), Poppins, vivid orange accent, hatched bars with an orange highlight, dotted meeting-slot grid and dark floating meeting cards | Agency and studio CRMs: project deals, quotes, meeting scheduling and client accounts in one top-navigation app. |
| [`dashboard-v40`](versions/dashboard-v40/) | Closer | Framed light-grey app with a white pill header (brand, Overview/Deals/Pipeline/Accounts/Campaigns tabs, user pill), a round-key tool rail, white cards, a blue-violet gradient KPI tile and black pill buttons | Sales teams that run several pipelines: deals, kanban, key accounts, campaigns, goals, invoices and a calendar of touchpoints. |
| [`dashboard-v29`](versions/dashboard-v29/) | Quota | Off-white frame on a light-grey page, a black pill rail with a coral active key, Outfit type, flat white cards, coral gradient deal cards, black contrast cards, pale-peach tiles, hatched progress and odometer digits | Sales CRMs and agency workspaces with many modules (14 pages): pipeline, leads, calls, meetings, projects, notes, files and recordings. |
| [`dashboard-v26`](versions/dashboard-v26/) | Daybook | Lavender page, big white frame; a violet rail that flows into the frame with a wave, top tabs Dashboard / Workflows / Integrations, Light/Dark pill, black "Add new board" key; Plus Jakarta Sans, white r28 cards with violet-tinted shadows and line-art onboarding cards | Small sales teams that want a friendly CRM: deals, contacts, analytics, an activity timeline, calendar, inbox, task board, chat, automations and integrations. |
| [`dashboard-v20`](versions/dashboard-v20/) | Puffy CRM | Claymorphism: lavender page with soft glows, violet gradient sidebar with clay pills, puffy peach-cream cards with inner highlights, pastel pink / butter / sand chips, deep-violet ink; Poppins | Friendly sales CRMs for small businesses: contacts, a drag-and-drop deal board, inbox, invoices, tasks, calendar, reports and a playful settings page. |
| [`crm-dashboard-v2`](versions/crm-dashboard-v2/) | Contactly | Warm off-white page with a top navigation bar and tab row, white r28 cards with hairlines and long soft shadows, a signature lime hero card, near-black live cards, pastel mint / butter / blush / periwinkle tints and numbered section labels; Geist | B2B SaaS sales teams: pipeline KPIs, sales performance, a live sales floor, funnel, quota, leaderboard, deal board, contacts, companies with health, tasks and reports. |
| [`dashboard-v16`](versions/dashboard-v16/) | Globe CRM | Grey frame around a light app window, tab navigation inside the window, white cards with dark ink, royal blue / green / lime highlight accents with blush and mint tints; Inter | International sales teams: revenue, deals won and lost with reasons, sales targets, a sales overview, customers by country, leads today, recent deals, customers, deals, analytics and reports. |

### Finance & banking (9)

| Version | Name | Look | Best for |
|---|---|---|---|
| [`glassy-dashboard-v2`](versions/glassy-dashboard-v2/) | Saltwind Wallet | warm sand room, white glass cards (r22) with an inset highlight and warm shadow, black payment cards with grey chips, a 54px icon rail and top tabs; Inter | Personal or small-business banking: six currency wallets, cards with controls, transfers and activity, savings goals with auto-save, a bills calendar, reports, invoices, contacts with quick transfer and a rewards programme. |
| [`dashboard-v28`](versions/dashboard-v28/) | Lender | Pale blue-grey page; a rounded frame whose left side is a green gradient sidebar (white pill active, count chips, goal meter) and right side a light sheet; Montserrat, white r17 cards with green-tinted shadows, folder-shaped loan-file cards and petrol pills | Lending, mortgage servicing and tokenization desks: loan files, minting pipeline, customers, deals, users & access and reports. |
| [`dashboard-v21`](versions/dashboard-v21/) | Ledger Lite | Soft grey page with the sidebar sitting on it, white r24 cards with no shadow, royal-blue #2f6bff highlights and near-black pills; dot-grid expense chart, savings pockets; Inter | Households and couples tracking money together: income sources, spending, invoices, joint goals, a money calendar, statements, projections and savings pockets. |
| [`ai-dashboard-v2`](versions/ai-dashboard-v2/) | Piggy | Cool grey page, flat white r22 cards, a near-black balance card, grey bars with the active month in orange, peach chips; a fluffy assistant called Codi that can send money; Inter | Personal finance apps: balance and send / receive, earnings, income and expenses, savings goals, quick transfers, cards and currencies, bills and budgets. |
| [`dashboard-v14`](versions/dashboard-v14/) | Vault | Light grey page, white sidebar with two nav groups, near-flat white r22 cards, black balance and payment-card surfaces with translucent overlays, mint positive chips; Inter | Banking and money apps: total balance, multi-currency wallets, cards and controls, activity, rewards programme, reports, bill schedule, invoices with a preview, contacts with quick transfer, savings goals. |
| [`dashboard-v12`](versions/dashboard-v12/) | Payline | Cool grey page, a grey grouped sidebar with a workspace switcher, white r26 cards with a faint shadow, a dark slate credit card, emerald positive and pink highlight accents; Plus Jakarta Sans | Payment and banking apps: payment goal card, weekly revenue, engagement, balance with send / receive, payment history, credit and mandatory payments, plus reports, documents, contacts, wallet and mail. |
| [`dashboard-v11`](versions/dashboard-v11/) | Obsidian | A near-black room lit by blurred orange and teal light, glass r24 cards with a warm inner glow and a hairline highlight, teal and amber accents, a slim glass icon rail, emoji page titles; Plus Jakarta Sans | Premium money apps: balances and statistics, top spending sources, savings goals, cards and limits, a crypto portfolio with instant swap, documents and statements, security settings. |
| [`dashboard-v5`](versions/dashboard-v5/) | FinOS | Cool off-white page, a black icon rail, white r22 cards with a faint border, a lime accent with sage, cream and sky tints; Plus Jakarta Sans | Banking apps: recent transactions, spending this month vs average, quick transfer to favourites, cards with credit limit, budget curve and a reports menu. |
| [`dashboard-v1`](versions/dashboard-v1/) | FinSet | Lavender-grey page, a white sidebar, white r22 cards with hairline borders, a violet accent with periwinkle tints and red for expenses; Plus Jakarta Sans | Personal finance apps: balance, income, expense and savings, money flow, budget by category, recent transactions and saving goals, plus wallet, goals, budget and analytics pages. |

### E-commerce (6)

| Version | Name | Look | Best for |
|---|---|---|---|
| [`glassy-dashboard-v30`](versions/glassy-dashboard-v30/) | Haven Commerce | mid-grey room behind smoked glass cards (white .07, r30) with an inset highlight, deep shadow and hairline rim, blue accent, a 79px icon rail; Lexend | Teams that sell online and through reps: four dashboard lenses (overview, sales, marketing, support), orders, products, customers, deal pipeline, inbox, calendar, reports with retention, invoices and an admin console with roles and audit log. |
| [`glassy-crm-dashboard`](versions/glassy-crm-dashboard/) | Indigo Commerce | near-black room with violet blobs, white-alpha glass panes, indigo gradient hero cards with a glow, a 71px icon rail and emoji page titles; Plus Jakarta Sans | Online store operators: revenue, order dispatch with carriers and hubs, connected integrations, customer intelligence, a CFO-style audit page and warehouse inventory with reorders. |
| [`glassy-dashboard-v7`](versions/glassy-dashboard-v7/) | Ember Store | warm café-dark room, smoked glass panes r30 with white rims and no shadow, apricot and coral accents, a 58px icon rail; Poppins | Electronics stores that run orders, customers and support in one place: dispatch terminal plus a fulfilment board, all-customers table, inbox with AI-suggested replies, tasks, a meeting week and appearance settings. |
| [`admin-dashboard-v20`](versions/admin-dashboard-v20/) | Ember Admin | Frosted pale-blue glass on a deep cobalt wallpaper: glass sidebar card with group labels and counts, one long glass top bar, quick-action tiles, revenue bars with an average line, dark navy live feed | Store admins and DTC brands: orders, products, customers, subscriptions, coupons, reviews, goals, support and a roadmap. |
| [`admin-dashboard-v15`](versions/admin-dashboard-v15/) | Iris | Pale lavender frame with a floating indigo rail, white cards with deep soft shadows, dark indigo radial hero, dark segmented pills and a lime send key | Store admin consoles and marketplaces: users, orders, products, analytics, roles & permissions and a support inbox. |
| [`admin-dashboard-v7`](versions/admin-dashboard-v7/) | Shopfront | Liquid glass: frosted white cards with a sheen and inset highlight over a deep pine wallpaper, transparent sidebar, green / red tinted change chips, warm sand chips; Plus Jakarta Sans | Shops that sell digital products and subscriptions: orders, products, customers, analytics, plans, coupons, reviews, goals, a roadmap and a launch calendar. |

### Teams, agencies & operations (13)

| Version | Name | Look | Best for |
|---|---|---|---|
| [`glassy-dashboard-v24`](versions/glassy-dashboard-v24/) | Terra Studio | warm taupe room under a blurred wallpaper, frosted warm-white gradient cards (r30) with an inset highlight and a peach rim, dark chips, terracotta accent, rolling odometer numbers, sidebar that folds into a dock; Inter | Studios and agencies: a sprint hero, week strip, quick actions, revenue and channels, team pulse, media library, inbox, live activity and appearance settings. |
| [`glassy-dashboard`](versions/glassy-dashboard/) | Midnight Planner | near-black room, gradient glass cards (r16) with layered shadows and a white rim, indigo and emerald accents, a 68px icon rail; Plus Jakarta Sans | Personal or small-team planning: today tasks, assignments, a week strip, performance KPIs, calendar with an agenda, messages, a notes composer, workflow automations and integrations. |
| [`dashboard-v63`](versions/dashboard-v63/) | Studio | Warm amber liquid glass, grouped caramel sidebar, hero with progress ring, odometer numbers, timer | Studios and agencies: projects, clients, invoices, time tracking and team in one workspace. |
| [`dashboard-v22`](versions/dashboard-v22/) | Crew | Mint-to-sand gradient frame, deep-green pill icon rail with a mint active circle, dark-green radial hero cards, white r24 cards, mint keys and odometer numbers; Geist type | Teams that share a video library and meet on calls: members, focus hours, a video player, saved items, cloud storage, chat, calls and settings. |
| [`3d-dashboard`](versions/3d-dashboard/) | Isometric Office | Light grey page, slim transparent icon rail, a full-width isometric sales floor drawn in CSS 3D with rep tokens, live speech bubbles and +$ floaters, frosted white glass cards, near-black buttons, orange and green accents; Inter | Sales teams that like a playful live view: an office floor of AI reps, pipeline board, contacts, team coaching, reports and workspace settings. |
| [`admin-dashboard-v5`](versions/admin-dashboard-v5/) | Studio Desk | Reddish liquid glass: frosted white cards with a sheen over a deep wine and crimson wallpaper, glass sidebar, dark glass pills, orange-red tints; Inter Tight | Agencies with agents and offices: commissions, payouts, listings moderation, clients, a support desk, roles, billing, activity and system health. |
| [`admin-dashboard-v2`](versions/admin-dashboard-v2/) | Commission | Deep navy liquid glass over a blue aurora wallpaper, transparent sidebar with the full nav, frosted white cards with green / amber / red status tints; Inter | The same agency control centre as Studio Desk in a calm ocean look: commission, offices, people, listings review, payouts, support and system health. |
| [`ai-dashboard-v5`](versions/ai-dashboard-v5/) | Buddy Projects | Light grey page, pale sidebar, white r28 cards with a soft green shadow, deep forest-green hero cards with hatched bars, mint accents and pill buttons; an AI orb called Mint; Plus Jakarta Sans | Teams that plan projects and tasks: project KPIs, weekly analytics, reminders, team status, a progress gauge, a time tracker, task list, calendar, analytics and team pages. |
| [`dashboard-v18`](versions/dashboard-v18/) | Huddle | White page, slim black-gradient icon rail with a white active pill, soft lavender highlight cards (r24, no shadow) and pastel peach / salmon / steel-blue accents; Inter | The same team video workspace as Crew in a calmer pastel look: members, focus hours, videos, saved items, cloud, chat, calls and settings. |
| [`dashboard-v17`](versions/dashboard-v17/) | Jotwell | Lavender-grey page, a transparent icon-and-label column, white r22 cards with deep indigo-tinted shadows, indigo / violet accent with mint and coral, a greeting hero with three feature tiles; Urbanist | Notes and productivity apps: plan the day, assignments, week timeline, today tasks with progress, notifications, calendar, messages, activity streaks, workflows and integrations. |
| [`dashboard-v13`](versions/dashboard-v13/) | Campus Control | Pale sky page, pastel lilac / butter / sky / mint r26 cards with a lilac glow, black pill sidebar and buttons, emoji in titles and status chips; Plus Jakarta Sans | Course platform admins: approvals queue, users and roles, course library, events, payments, support inbox, analytics, settings with a roles matrix. |
| [`dashboard-v10`](versions/dashboard-v10/) | Sentinel | Near-black page with faint glass panels and hairline borders, green / amber / sky / violet status tints, a grouped admin sidebar and a range switcher; Inter | Security and auth teams: payments verified by 2FA, OTP success, verification methods, live security log, edge telemetry, an OTP simulator, user credentials, a transaction audit log and keys; includes a sign-in screen. |
| [`dashboard-v3`](versions/dashboard-v3/) | Studio Desk | Mint-sage page, white cards with pastel cream / sky / pink / grey tiles, a dark glass application dock and a built-in second planner board; Plus Jakarta Sans | Freelancers and studios: revenue and projects, profile and availability, ongoing projects, calendar, invoices, messages, file vault, bookmarks, team hubs, favourites, plus a planner board. |

### Health, learning & lifestyle (10)

| Version | Name | Look | Best for |
|---|---|---|---|
| [`glassy-dashboard-v57`](versions/glassy-dashboard-v57/) | Smoke Studio | Dark glass panels with white rims and heavy blur over a full-bleed wallpaper, a transparent 156px sidebar, Coral-led accents; Poppins | Design studios and freelancers: overview, profile and projects, calendar, invoices with a preview, mail, messages, schedule, downloads, saved links, office locations and favourites. |
| [`glassy-dashboard-v8`](versions/glassy-dashboard-v8/) | Textflow | three curved smoked-glass windows floating in a warm room (side windows turned toward you), radius 40, mint and blue accents, a persistent stats window on the right; Inter | Teams that sell over text: delivery rate, campaigns, top contacts, messages by type and month, a texting inbox, leads, deals, contacts with bulk send, companies with health, tasks, calendar, reports and integrations. |
| [`glassy-dashboard-v5`](versions/glassy-dashboard-v5/) | Dusk Studio | Dark glass panels with white rims and heavy blur over a full-bleed wallpaper, a transparent 156px sidebar, Sky-led accents; Poppins | Design studios and freelancers: overview, profile and projects, calendar, invoices with a preview, mail, messages, schedule, downloads, saved links, office locations and favourites. |
| [`glassy-analytics-dashboard`](versions/glassy-analytics-dashboard/) | Wineglass Arcade | near-black room, deep wine glass panes (r26) with a fine rim and soft shadow, crimson accent, a 68px rail, big gradient cover tiles; Plus Jakarta Sans | Game launchers, creator hubs and media libraries: popular hero, new releases, play-time stats, downloads, a library with filters, a season pass, messages, discover, a store with cart, activity and a squad party. |
| [`dashboard-v62`](versions/dashboard-v62/) | Haven | Greige framed app, white pill icon rail, green accent, hatched highlight bars, slightly tilted cards, code-drawn house art | Property managers and agencies: listings, portfolio, clients, viewings and a maintenance board. |
| [`ai-admin-dashboard`](versions/ai-admin-dashboard/) | Staylane | Warm stone page, slim white icon rail, flat white r24 cards, sage-green accent with mint tints, coral for alerts and sand chips; a friendly AI assistant called Wren; DM Sans | Short-stay and holiday-rental businesses: earnings, a wallet with cards and transfers, analytics by channel and property, occupancy, clients, a daily schedule and an AI helper that answers from the numbers. |
| [`dashboard-v15`](versions/dashboard-v15/) | Speakwell | Periwinkle page with frosted glass panels and a glass sidebar, white r28 cards with an inset highlight and indigo shadow, pastel sky / pink / lilac / mint course cards; Outfit | Language-learning apps: course picker, performance by skill, homework, friends leaderboard, speaking practice with scores, progress and streaks, tutor schedule, flashcard word library and inbox. |
| [`dashboard-v8`](versions/dashboard-v8/) | Pulse Home | Charcoal page, raised #222 r20 cards with hairlines, royal blue and lime with orange, a glass sidebar with a dashboard switcher and Premium button; system font | Wellness and home apps: steps, calories and activity time, active days, sleep, weight plan, planned activities; plus a smart home with cameras, lighting, climate, energy, devices, security, rooms, automations and family access. |
| [`dashboard-v7`](versions/dashboard-v7/) | Stride | Full-bleed royal blue page, white r20 cards with soft shadows, a slim dark glass icon rail, orange accent with a peach tint; system font | Fitness and training apps: calories, heart rate, steps and sleep, activity tracking, current workout, diet plan, analytics by muscle group, a drills schedule, an interval stopwatch, a league leaderboard and wearables. |
| [`dashboard-v2`](versions/dashboard-v2/) | Tickr | Cool grey page, a thin white icon rail with top tabs, white r22 cards with very soft shadows, near-black feature cards, an orange accent with mint and rose tints; Plus Jakarta Sans | Investing apps: goal tiles, a live stock quote with buy / sell, portfolio stats, transactions, balance with deposit and withdraw, dividend calendar, analytics, multiple portfolios, settings and a QR connect screen. |

## Porting to a framework

The runtime is plain JavaScript with no dependencies, so any stack can load `dist/` as-is. For a React/Vue/Svelte port, keep `content.json` and the CSS variables in `src/styles/tokens.css` as the contract and re-implement each `src/components/<name>/` as a component with the same props.
