# glassy-dashboard-v8 — "Myflow" spatial glass SMS/texting CRM

**Domain:** SMS/texting CRM (campaigns, delivery, credits) + sales pipeline. 12 pages.

## Look
- visionOS-style spatial layout: three curved glass windows floating in a room photo (our own wallpaper). Side panels wrap around the viewer (Curvature 16°, Depth 1700px, head-tracking parallax with pointer). Window bar draggable.
- Body #d6cdc1; glass rgba(70,63,56,.5) with white .05–.16 overlays, dark chip rgba(26,22,18,.84); radius 40 on outer windows. Font SF Pro Text / Inter. Accents mint #7de9d8, blue #4f8ff7, pale blue #b3d0fa.
- Left window = nav (145px, workspace "Sarah's Workspace · Growth plan", Support, Top up credits). Centre = page. Right window = persistent stats column (Contacts 3,241 +192 new, monthly sparkline bars; Credits $2,450 / $350 used; Texts Sent all time / month / week, 1,243 today, 51% ring, date axis).

## Nav
Overview, Inbox (3), Leads, Deals, Contacts, Companies, Tasks, Calendar, Reports, Integrations, Settings, Support.

## Pages
- **Overview:** "Good Morning, <name>" + last sync; Delivery Rate 91.7% (8.3% pending); Campaigns 25 (4 active); Top Contacts (This Week/Month/All Time: name, email, share %, count; Others); Messages By Type ring (Direct/Campaigns/Automations, 38,412 msgs, vs previous month); Messages By Month bars (Open vs Closed conversations, This/Last Year).
- **Inbox:** threads with unread badges; chat pane "Active now"; composer "Text <name>…" with SMS channel.
- **Leads:** Add lead; KPIs Open leads, New this week, Qualified rate, Avg response; tabs All/New/Contacted/Qualified/Unqualified; View pipeline; table Lead (company · when), Source, Score, Status, Owner, Value, Convert.
- **Deals:** drag kanban New/Qualified/Proposal/Negotiation/Won with totals; KPIs Open pipeline, Weighted forecast, Won this month; New deal.
- **Contacts:** Add contacts; bulk select → Send text / Clear; table Name/email, Phone, Tags, Messages, Last active.
- **Companies:** Add company; All/Healthy/Needs attention/At risk; cards (industry, city, pipeline, deals, people, health score, owner, Deals/People links).
- **Tasks:** quick add ("press Enter"); Open/Done/All; groups Overdue/Today/Upcoming with deal link + priority + time.
- **Calendar:** week Mon–Fri 9–17 grid, 11 meetings, New event; selected event card (Join); Today list.
- **Reports:** Export; KPIs Revenue won, Win rate, Avg deal, Sales cycle; Revenue (new pipeline vs won) bars; Lead sources donut; Leaderboard (deals · $, % of quota); Conversion funnel.
- **Integrations:** All/Connected/Available; 8 app cards (category, description, usage or Not connected); Build your own REST API + Copy API key. Use generic names.
- **Settings:** Spatial layout (Curvature, Depth, Head tracking); Glass (Frost px, Tint %); Motion & account (Animations toggle, profile Edit); Reset.

## Build plan
New layout "spatial": three panels with CSS 3D perspective (rotateY on side panels), pointer parallax, settings sliders driving --curve/--depth. Persistent right stats column. Skin "room-glass".
