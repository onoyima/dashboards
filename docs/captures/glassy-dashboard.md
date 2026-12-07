# glassy-dashboard — dark-glass planner workspace ("Dashboard 2" of dashboard-v3)

**Domain:** personal/team planner (tasks, assignments, calendar, notes, workflows, integrations). Same content as the "Dashboard 2" board inside dashboard-v3, as its own glass dashboard. 8 views.

## Look
- Body #08080a under a dark photo wallpaper (ours). Font Plus Jakarta Sans.
- Cards: gradient 135deg white .06 → rgba(22,22,30,.42), radius 16, layered shadows (0 8px 24px -4px .55 + 0 4px 10px -2px .35), rim white .14. Accents indigo rgba(99,102,241,.14–.2), emerald rgba(16,185,129,.14) / #4ade80. Light/Dark toggle in header.
- 68px icon rail; header tabs Dashboard / Workflows / Integrations, ⌘K "Search or type command…", Light/Dark, Export data .xls, Add new board.

## Nav (rail)
Dashboard Overview, PRO (performance), Calendar & Timeline, Messages & Inbox, Notes & Editor.

## Views
- **Dashboard Overview:** "Hi, <name>! 👋 ✨"; hero "What are your plans for today?" with 3 feature chips (Stay organized / Sync your notes / Collaborate and share); Notifications (Clear: upcoming event card with time + date, message card); Today tasks (+3; task, start date-time, duration, progress %, comment/attachment counts, due); Assignments (Edit; tabs Motion design/Logo/All; card title, priority HIGH, category, assignee; Add new assignment); Go premium promo (Find out more); week strip calendar (May, Mon–Sun) with 2 timed events; category progress cards (Marketing 90% 5/5 done, Typography 65% 2 left, Check); invite card "Board meeting" (Reschedule / Accept invite).
- **PRO – Performance:** KPIs Performance 98.4% (+14.2%), Task velocity 86.2% (38 done), Active sprints 6 (2 due Friday), Security score 100%; Department Efficiency bars (4 depts); index ring 92% "Enterprise Tier Performance — top 5%".
- **Calendar & Timeline:** month grid; Agenda for selected day (New Event; 3 events with time range, location • attendees, Join Call).
- **Messages:** 3 threads; chat pane "Active Now"; composer.
- **Notes & Editor:** Quick Note Composer (title, tag chips UI/UX/Product/Motion/Security, Save Note); Workspace Notes list (tag, when, title, body).
- **Workflows:** Create Workflow; 3 automation cards (Active/Paused, trigger text, Run Trigger Now).
- **Integrations:** "4 Connected"; 6 app tiles with Connect/Disconnect (use generic names: Design tool, Code host, Team chat, Wiki, Issue tracker, Cloud).

## Build plan
Skin "midnight-indigo-glass" with a working Light mode (frosted white). Share the planner seed with dashboard-v3's board. Notes composer and workflows list are new small components (reuse cards + form).
