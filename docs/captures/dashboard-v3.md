# dashboard-v3 — "My Profile & Projects" freelancer/designer workspace

**Domain:** personal workspace for a product designer (profile, projects, invoices, files) + a second built-in "Dashboard 2" (task planner).

## Look
- Body mint-sage #d8e4dc (cards #e2ede5), font Plus Jakarta Sans. White top bar/side panel (~412px wide storage drawer).
- Pastel tiles: cream #fef5e4, sky #e1f3fd, pink #ffe8eb, grey #f0f2f8. Dark glass dock/PiP (rgba(20,24,38,.92)).
- Bottom/side "Application Dock" of emoji-ish icons; floating PiP card "Dashboard 2 · LIVE" (minimisable), tip "Alt + D to quick switch".

## Header
- Tabs: Home, Projects, Invoices, Settings. Status pill "Pending", month picker "March, 2024".
- Icon buttons: Quick App Menu (grid popover: Overview, Projects, Messages, Invoices, Downloads, Bookmarks, Hubs, Favorites, Settings), Storage Archive & Drive (drawer: 64.2 of 100 GB, folders with size • files), Messages, Notifications (Mark all read; 3 items), Global Search (ESC; quick shortcuts PROJ/CHAT/INV/FILE), avatar → profile settings.

## Pages
- **Home / Dashboard Overview:** KPIs Total Revenue $48,250 (+14.2%), Active Projects 12 (3 due this week), Tasks Finished 148/160 (92.5%), Client Rating 4.98/5 (38 reviews); Weekly Productivity & Billable Hours bar chart Mon–Sun (peak Fri 8.5h); Live Team Activity feed (approved / payment received / file uploaded) + View Projects.
- **Projects (My Profile & Projects, default):** profile card (name, role, Time Slots, Meetings 3), Detailed Information (Full name, Online, email, phone, designation, availability "Schedule the time slot"); Ongoing Projects (date, name, stage, progress %, days left) ×3; Calendar month grid; Inbox (View all) ×3.
- **Invoices & Financials:** KPIs Total Billed $64,500 (5), Paid $52,300 (3), Pending $12,200 (2); + Create Invoice; filter All/Paid/Pending; table Invoice #, Client, Project, Issue, Due, Amount, Status, PDF ↓.
- **Settings:** Account & Workspace Settings form (Full name, Job designation, Email, Phone, Short bio) + Save Changes.
- **Messages & Inbox:** "3 new"; thread list (name, time, preview) + open chat pane (Active now • role) with bubbles.
- **Deliverables & Downloads Vault:** storage meter; file rows (type tag Archive/Document/Package/Code, name, size, when, Download Asset).
- **Saved Bookmarks:** + Add Bookmark; rows title, domain, tag (Inspiration/Code Snippet/Guidelines/Design Tools), star.
- **Team Locations & Hubs:** 4 office cards (city, country • TZ, live clock, weather, members active).
- **Starred & Favorites:** 4 pinned items typed PROJECT / TEAMMATE / DELIVERABLE.
- **Dashboard 2 (switch):** "← Dashboard 1", PRO badge, tabs Dashboard/Workflows/Integrations, Light/Dark toggle, Export data .xls, Add new board; greeting "What are your plans for today?" hero with 3 feature chips; Upcoming event; Message card; Assignments (priority, assignee, Add new assignment); week strip calendar with timed events; Today tasks (date, duration, progress %, Edit/Share); Go premium promo; category cards (Marketing 5/5, Typography 65%).

## Build plan
Skin "sage" (mint body, pastel tiles, dark dock). Domain: our designer = Clinton Boniface. Implement the dock + PiP switch as a second layout (layout.dock + an alt "board" page).
