# glassy-dashboard-v58 — warm-glass sales CRM

**Domain:** B2B sales CRM (leads, pipeline, contacts, accounts, revenue/commissions). 13 working pages sharing one record set.

## Look
- Body warm taupe #d7cec0 (photo/blur backdrop in source → use our own gradient wallpaper). Font Plus Jakarta Sans.
- Cards: frosted cream gradient 155deg rgba(255,254,250,.78)→rgba(252,244,224,.64), radius 28, inset top highlight, deep soft drop shadow, 0.8px white border.
- Ink #22211f; accent butter yellow #f8d353; dark pill #232220. Sidebar frosted rgba(255,253,248,.62).

## Nav (sidebar, numbered shortcuts 1–9)
Dashboard, Leads, Pipeline, Contacts, Accounts, Inbox (4), Calendar, Tasks (4), Team, Revenue, Reports, Apps, Setting(s).

## Pages
- **Dashboard:** "Welcome in, <name>" + New CRM Deal; segmented share bar (New Discovery 12 / Deals Won 47 / Active Pipeline 21 / Expansion 20 %); counters Active Leads 1,082, Deals Won 93 (6 mo), Pipeline ARR $769k; Pipeline Stages funnel MQL→Won ($769,200, 33.5%); Closed won 30d $691k; quick tiles Top Accounts / Hot Deal Proposals (2 deals with stage·value·prob) / Sales Commissions / CRM Automations; Deal Velocity sparkline bars (7 days, $548.9k); Sales Dialer 5/12 "Next: …"; week strip calendar (Last/Next week) with 2 events + avatars; Win Conversion ring 68% (SQLs 58 / Demo 22 / Won 20); Today's Deal Tasks 2/6 checklist + Add deal task; Revenue Intelligence row (Month/Quarter/Year: Booked Revenue, Average Deal, New Pipeline, New Leads, each vs last 90 days); Revenue & Pipeline bars Jun–Nov (Closed Won vs Pipeline, hover); Lead Attribution (4 sources, $2.92M).
- **Leads – Lead Inbox & Scoring:** Export, Add Lead; KPIs New this week, Average lead score (hot/warm/cold split), Speed to Lead; status tabs Active/New/Working/Qualified/Disqualified/All with counts; source filter (Inbound/Outbound/Partner/Trial); sort Newest/Score/Value; table Lead (avatar, title · company, when), Source, Score, Est. value, Owner, Qualify button.
- **Pipeline – Deal Pipeline & Stages:** open/weighted totals; owner filter; stage tabs; New Deal; Stage Conversion Funnel (5 steps with %); Sales Cycle Velocity 36.4 days; segment counts (Enterprise/Mid-market/SMB); drag-and-drop kanban Discovery/Proposal/Negotiation/Closed Won with cards (company, product, win probability, close date, value, owner · next step, Deal Room, Advance/Win); "Lost in the last 30 days".
- **Contacts & Relationships:** Export, Add Contact; KPIs Champions/Customers/Prospects/Leads, Going Cold (avatar stack), Touched This Week; stage tabs; sort by longest since touch; rows (name, title · company, stage, last touch, deal, owner, Open).
- **Accounts – Enterprise Accounts & Subscriptions:** tier tabs Strategic/Enterprise/Growth/Starter; sort ARR/Health/Renewal; Onboard Account; KPIs seats, avg health, ACV; account cards (plan · seats · industry, ARR, status Healthy/Expanding/Renewing soon, health %, contacts, open deal, CSM · renews in N days, Book QBR).
- **Inbox – Deal Inbox:** Compose; folders Inbox/Unread/Starred/Deals/Support/Archived; 8 threads; reading pane with deal link and quick replies (Thanks!, Book a call, Send pricing).
- **Calendar – Client Demos & Closing Schedule:** week grid Mon–Sat 8am–6pm with 9 events (click empty slot to book), Book Demo, "Up next" list with deal stage·value.
- **Tasks & Follow-ups:** tabs Open/Today/Overdue/Upcoming/Done/All, New Task; KPIs; grouped Overdue/Today/Tomorrow/Later with priority and linked deal; ticking syncs with dashboard.
- **Team – Revenue Team:** Add Rep; team quota attainment bar per rep; win rate; role filter; rep cards (role, city · mode, rank badge, skill tags, win rate, quota bar, closed/open, Assign Deal).
- **Revenue – Commissions & Payouts:** Export ledger, Release payouts; 6-month stacked bookings by deal type (click month → New/Expansion/Renewal); Top producer; commission rate; next settlement; ledger rows with +$500 Spiff.
- **Reports:** Closed Won vs New Pipeline bars; Bookings by Channel; Q4 Forecast with what-if slider; Win/Loss 90d with loss reasons and win rate per channel; leaderboard cards with rating, quote, Send Kudos.
- **Apps – Integrations:** 6 integration cards with toggle, licence usage bar, monthly cost, last sync, Sync Now (toggling changes behaviour). Use generic names (CRM sync, Marketing automation, Chat alerts, Billing, Call intelligence, Enrichment).

## Build plan
Skin "sand-glass" (warm frosted cards, butter accent). Many of these components exist (flows/kanban, weekgrid, targetbar); need leads scoring table, what-if forecast slider, integration cards.
