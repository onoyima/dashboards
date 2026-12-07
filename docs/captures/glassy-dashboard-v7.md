# glassy-dashboard-v7 — "Lumen CRM" dark café-glass store dashboard

**Domain:** electronics store ops. Same data family as glassy-crm-dashboard (orders, integrations, customers, reports, inventory) plus Inbox with AI replies, Tasks, Calendar, Settings. 11 pages.

## Look
- Body #1c1a19 under a café photo wallpaper (our own wallpaper). Font Poppins.
- Glass panes rgba(38,33,29,.42) / rgba(12,12,14,.6), white rims .08–.13, radius 30, no shadow; warm accents apricot #f6b26b and coral #ff5a5f (tints .18). White text. Settings: Glass blur 34px, tint 42%, wallpaper dim 30%, animation speed, interface auto-fit zoom, accent, wallpaper upload, reduce motion.
- 58px icon rail; store switcher "Lumen CRM · Main store"; New; avatar BC; badges Inbox 3, Tasks 6.

## Nav
Dashboard, Analytics, Orders, Applications, Customers, Reports, Inventory, Inbox (3), Tasks (6), Calendar, Settings.

## Pages (differences from glassy-crm-dashboard noted)
- **Dashboard/Analytics:** "Hello, <name>! 👋", This month, New order; 4 KPIs; Revenue line by day; 98 orders / 17 customers action cards; Sales by Category donut with Units sold centre + legend %.
- **Orders:** Terminal/Board toggle (list vs kanban), New order; dispatch terminal LIVE with filters; velocity spline with peak tooltip; Turnaround/Pending/Returns; Carrier allocation + ON-TIME DELIVERY per carrier; hub capacity.
- **Applications:** Sync all, Add app; 6 integration tiles; throughput area; telemetry rings (99.9% uptime).
- **Customers:** Export, New customer; VIP card with spend sparkline (+32% YoY); LTV, Repeat buyers; cohort area; CSAT 93% (1,284 reviews · 4.8★); Top regions; **All customers table** (segment tabs All/VIP/Loyal/New/At risk: location, segment, orders, total spent, loyalty score, last order).
- **Reports:** identical CFO briefing / capsule matrix / P&L ledger / compliance chips.
- **Inventory:** Stock count, Add SKU; bay capacity; outflow vs restock bars with peak; space utilisation 77% (3,240/4,150 pallets); reorder deck.
- **Inbox:** Compose; All/Email/Chat; "AI drafted 12 replies today"; thread list; chat with VIP header (tier · orders · city); **AI Recommendations** panel with 3 suggested replies (Use response, Hide); profile side panel (Call, Video, Email, Chat, Order).
- **Tasks:** New task; progress "25% of today, 2 of 8 done, 6-day streak"; type filter (Order/Reply/Stock/Call/Finance with counts) + Add; groups Overdue/Today/Upcoming/Completed with type tag, person, time.
- **Calendar:** This week, Schedule; mini month; Up next; Meeting load bars M–F; week grid 8–18 with 12 meetings and attendee avatars; double-click empty slot to schedule.
- **Settings:** sections Appearance, Profile, Store details (currency, shipping, taxes), Notifications, Security, Plan & billing; Appearance controls as above; Reset appearance.

## Build plan
Skin "cafe-glass" (warm dark glass, apricot/coral). Share seed with glassy-crm-dashboard but different skin + extra pages; AI suggested-reply panel is new (static suggestions that fill the composer). Generic product names.
