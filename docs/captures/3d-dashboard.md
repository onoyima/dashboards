# 3d-dashboard — Full preview capture (2026-12-07)

Domain: "Neon HQ" 3D sales CRM — an isometric office (Three.js) where 9 AI sales reps work at desks, an AI head ("Neon") and coach ("Nova") walk the floor; speech bubbles show reps' live actions (proposals, follow-ups, closing), +$ floaters on wins.

## Look
- Body #f3f3f4, font Inter; slim 84px icon rail (transparent), frosted white glass panels rgba(255,255,255,.88–.95), dark ink #151515 / #2a2a2e buttons.
- Accents: green #1f9d55 (won / positive), orange #f26b3a (brand/hot), peach tint #fdeee8.
- Main stage = full-bleed 3D office canvas; floating overlay cards (glass) toggled from the rail's widget list; hint bar "WASD move · QE rotate · drag rotate · right-drag pan · scroll zoom · click Neon to give orders".
- Header: "Good morning, Admin · 9 AI reps · N working on deals" + Ask Neon, New deal, Stand-up (→ End meeting while running).
- Command bar "Command Neon… English or Roman Urdu".

## Nav (rail)
Overview, Pipeline, Contacts, Team, Reports, Settings + overlay widgets: Total revenue & pipeline, Key metrics, Revenue overview, Top performers, Monthly target, Recent activities, Email drafts, AI workforce. Quick commands: Run the daily stand-up, Summarise the pipeline, Coach <rep>.

## Overlay widgets
- Total revenue December $295,600 +26.2% vs last month; New deal / Add lead; Pipeline: Proposal $19.3k (4, awaiting reply), Negotiation $17.6k (3, closing soon), Won $80.2k (14, closed).
- Key metrics: Deals won 92 (+6 today), Open pipeline $60.5k (13), Win rate 70% (14 won · 6 lost), Avg deal $3,271 (1,521 calls).
- Revenue overview: revenue vs target bars May–Dec.
- Top performers ranked 1–9 (name, revenue, % of target), View all.
- Monthly target gauge: $300,910 achieved of $353,000.
- Recent activities table: Deal ID / Activity+company / Value / Status (In progress, Completed, Qualified) / Owner / Date; Filter, search, "Showing 7 of 33", Open pipeline.
- Email drafts: rep → contact · company, Draft, time; open to edit & send.
- AI workforce: mode Auto / Approve / Off; agent feed "Rep · action · stage A → B" with message text; Command Neon, Last minutes (stand-up minutes).

## Pipeline
"14 open deals worth $65,780 · drag a card"; rep filter chips (All reps + 9 names), Export CSV, New deal. Kanban Lead / Qualified / Proposal / Negotiation (/ Won / Lost) with totals; cards: company initials, product, value, last activity, owner, DL-#### id, AI note quote. Dropping on Won makes the rep celebrate on the floor.

## Contacts
Add lead; tabs All 12 / Customer 8 / Prospect 2 / Lead 2; sort by lifetime value / last activity / name; search. Table Contact(+email) / Company / Phone / Owner / Status / Deals / Open / Lifetime value / Last activity.

## Team
"9 reps on the floor. Coach anyone with Nova". KPIs Team revenue $295,600, Target reached 84%, Calls 1,515, Call→deal 6%. Rep cards: rank, role, live status (Working / On a call / Nova coaching / Boosted by Nova), $ of target bar %, Deals/Calls/Conv./Open, Coach + On floor buttons.

## Reports
Print, Export CSV. KPIs Revenue 12 mo $2,493,900, Best month $295.6k, Win rate 68%, Avg deal $3,248. Revenue trend vs target (Jan–Dec); Revenue by rep bars; Pipeline value by stage (Lead…Won, Lost); Conversion funnel 33→30→27→23→13 with step %.

## Settings ("Make Neon HQ yours", autosave)
Workspace (dashboard name, wall logo text, your name, role, currency USD/EUR/GBP/PKR/INR/AED/SAR, accent colour); AI assistant (local model status, Auto-coach, AI rep agents Auto/Approve/Off, Demo activity); Team & characters (Add rep, Edit → Character Studio, target per rep, On the floor); Data (Import deals CSV, JS API).

## Build notes for our version
No Three.js copy: draw an isometric "floor" as an SVG/CSS scene (desks + avatar tokens with animated speech bubbles and +$ floaters), keep the glass overlay widgets and all the pages above.
