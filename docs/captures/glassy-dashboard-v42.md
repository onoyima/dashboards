# glassy-dashboard-v42 — "Lumen" light-glass sales CRM

**Domain:** sales CRM (leads, deals, contacts, reports). 5 pages.

## Look
- Transparent body over warm sand wallpaper #d6cdc1 (source image → our wallpaper). Font Inter / SF Pro Display.
- Glass cards: white .42–.86 alpha, radius 34 (top-only rounding on some), no shadow; ink #141210; amber tint rgba(214,150,40,.17); dark pill #171411; hairlines rgba(40,30,20,.06–.08).
- Big left column (~457px) holds hero widgets; numbers count up from 0 on load.

## Nav
Brand Lumen; Dashboard, Leads, Deals, Contacts, Reports; avatar DB. Search field per page.

## Pages
- **Dashboard:** date line + "Welcome Back, <name>!" + New Lead / Add Deal; mini goal chips (18/25 calls 72%, 4 meetings next at 10:30, 4 open tasks 2 overdue); Q4 Pipeline $1,263,000 (+12.46%, 15 open deals · 67% closed won); Revenue Overview line/area Jan–Dec with Year select, tooltip "$20,507.83 +7.22% for Nov 18–20"; KPI tiles New Leads, Deals Won (weekday mini bars), Win Rate (Won 186 / Lost 104), Avg Deal Size (88% of $55K goal); Recent Deals (View All: company logo initials, deal, time, stage pill, owner, amount); Pipeline Performance segmented bar (Qualified/Proposal/Negotiation/Won/Lost with % · $ · count, weighted forecast); Sales Activity 14-day stacked bars (Calls/Emails/Meetings with %); Schedule week strip Mon–Sun with 12 meetings + Join; Lead Sources; Top Performers; Today's Tasks; Closing Soon (View pipeline); Activity Feed.
- **Leads – Lead Inbox:** New Lead, Export CSV, This quarter KPI 1,284 leads; status tabs All/New/Contacted/Qualified/Converted/Unqualified with counts; sortable table Lead (avatar, email), Company, Source, Status, Score, Owner, Value, Added, Convert action.
- **Deals – Deal Pipeline:** "Drag deals between stages"; Closed won Q4 revenue KPI; kanban Qualified/Proposal/Negotiation/Won/Lost with count + total; cards (logo initials, company, deal, value, owner, date).
- **Contacts & Accounts:** New Contact; KPI 2,441 contacts (186 accounts); tag filters All/Decision maker/Enterprise/Champion/Finance/SMB/Technical; contact cards (role · company, tags, open deals, last contact, Email, Call).
- **Sales Reports:** Export CSV; YTD vs annual target $3.2M; KPIs Revenue YTD, Deals won, Win rate, Avg sales cycle; Revenue vs Target monthly bars + target line; Conversion Funnel 6 steps with step %; Team Performance (4 reps revenue bars); Lead Sources donut (Website/Referral/LinkedIn/Paid Ads/Events).

## Build plan
Skin "sand-light-glass" (white frosted cards over warm wallpaper, amber tint, black pills). Overlaps v58 data model; reuse CRM records with a different look.
