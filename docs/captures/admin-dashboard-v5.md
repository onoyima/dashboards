# admin-dashboard-v5 — Full preview capture (2026-12-07)

Domain: "Code XR Admin" — real-estate agency admin (agents, offices, listings moderation for classifieds, commissions, payouts, support desk, roles, billing). Reddish liquid glass.

## Look
- Body deep wine #2e060d with crimson wallpaper showing through; font Inter Tight.
- Glass cards rgba(255,255,255,.70) + 155deg white sheen, r25, 1px rgba(255,255,255,.55), inset highlight, red-brown drop shadow rgba(90,20,20,.42).
- Sidebar glass rgba(255,255,255,.14); dark ink #141416; dark glass pills rgba(22,12,16,.62); orange-red tint rgba(229,64,42,.09).
- Card tilt + glow + counting numbers. Top bar: Search everything, Create, AI assistant, Notifications, avatar. Plan seats chip "Business plan 13 of 20 seats".
- Floating "Code XR assistant — How can I help?" chat (New chat; prompts: What's waiting for review? / Who do we still need to pay? / Any suspicious sign-ins?).

## Nav (hash routes)
Main: Overview, Reports, Team, Support, Moderation, Finance, More → drawer: Overview, Reports, Tasks (1), Team, Roles & access, Clients (1), Support (4), Announcements, Moderation (6), Finance (2), Billing, Activity log, Integrations, System, Settings.

## Overview
- Your Statistics: Agency Tracker / Agency Analytics tabs; Commission (this month) $42.5K +10%, New Leads (7d) 109, Uptime 99.96%.
- Team Spotlight: agent card (office, commission $9,850, open deals 9, closed 23), office filter chips All / Podil (HQ) / Pechersk / 2+ More, second agent with "Share of this month's commission 23%".
- Performance gauge: $42.5K earned, 77% of $55K target · 24 days left.
- Your Reports (6 reports). Analytics: This week, tabs Commission / Deals / Leads / Support / 3+, bar chart Tue–Mon with peak $12,180, Avg $6.1K; All deals $42.5K, Sales $33.5K, Rentals $9K.
- KPI strip: Active people 11 (5 online), Waiting for review 6, Open deals 49 ($4.9M), Lead conversion 2.9%, Open support 4 (1 urgent).
- Commission by office (6 mo $236.7K, click to filter): Podil 47K, Pechersk 26.6K, Obolon 110.5K, Left Bank 52.6K.
- Lead sources 420: OLX 148, DOM.RIA 96, Website 74, Referrals 41, Social 38, Walk-ins 23.
- Agent payouts $13.8K: Paid 5.4K / Due 5.7K / Overdue 2.7K. Agency pipeline New 21 $1.8M → Showing 14 → Negotiation 9 → Deposit 5 → Closed 12. Top agents, Offices, Plan seats.

## Reports
KPIs Commission 8-mo avg, This month vs target, Lead conversion, Average deal. Commission by month (May–Dec), New leads per day 14 days, Office performance table (People / Open / Closed / Commission), Lead sources table (Leads / Deals / Conversion), Agent performance ranking (share %, toggles Commission / Closed / Open deals), Report library (CSV download, "Every Monday" email schedule).

## Team
"14 people · 7 free seats", Roles & access link, Invite. Role tabs All / Managers / Agents / Interns; status Active 11 / Invited 2 / Blocked 1; Select, Export CSV, search "Name, email, Telegram…". Table Person / Role / Office / Listings / deals / Commission / Last seen / Status.

## Tasks
"7 open · 1 overdue", Add task; tabs Open / Overdue / Mine / Done / All; rows: title, due (Overdue/Due date), priority, assignee picker.

## Roles & access
Role list with permission counts (Owner 17/17, Administrator 16/17, Team lead 12/17, Agent 6/17, Intern 2/17); permission groups with toggles: Listings (view, add/edit, publish, delete), Deals (own, all, move stages), Contracts (create, mark signed), Finance (see commissions, pay agents), Team (invite, change roles, block), System (integrations, activity log, agency settings). Undo / Save changes.

## Clients
"13 clients · 1 without an agent", Export CSV, Add client. KPIs Active 5 ($260.3K), New leads 3, Without an agent 1, Closed 4 (80% win). Tabs All / Lead / Active / Closed / Lost. Table Client(+phone) / Type (Buyer/Seller/Tenant/Landlord) / Agent / Value ($ or $/mo) / Last contact / Status.

## Support
KPIs Open (2 without owner), Urgent (<1h), Past response time, First response 59 min. Tabs Needs work 6 / Open 4 / Waiting 2 / Solved 2 / All 8; search. Table Request (T-#### · person) / Topic (Account, Money, Listings, Integrations, Idea) / Priority / Owner / Updated / Status.

## Announcements
"Message the team in the app and on Telegram", New announcement; tabs All / Sent / Scheduled / Pinned. Cards: title, status, body, audience (Everyone/Agents/Managers), date, "9 of 11 read", Unpin / Send now / Pin to the top.

## Moderation (listings review)
Review rules, Approve ready ones; tabs In review 6 / Approved 3 / Rejected 1; All / Sale / Rent. Listing cards: photo count, Sale/Rent, price, title, district · address, agent, CX-#### · age, check chips (All checks passed / Short description / Check address / No documents / Few photos), Review / Approve.

## Finance
"Agency commission and agent payouts · December", Export CSV, Pay all due. KPIs Agency commission (+10%), Owed to agents (2 overdue), Paid out, Average commission. Commission by month; "Who keeps what" donut (agency vs agents %); Agent payouts tabs Due / Overdue / Paid / All, table Agent / Property (deal no. · date, property, client) / Commission / % to agent / To pay / Status / Pay.

## Billing
Current plan Business $149/mo, next charge Dec 25 to Visa 4242, Seats 13/20, Paid so far. Plans Starter $49 (5 seats, warning when over), Business $149 (20) Current, Enterprise $349 (50). Invoices list (monthly, Paid). Payment method card.

## Activity log
Security rules, Export CSV; filters All / Sign-ins / Listings / Deals / Team / Money / System; grouped by Today / Yesterday; rows: actor + action, device · IP, Alert/Check flags, time. Signed-in devices section.

## Integrations
"5 of 8 services connected", Sync all, API keys. Cards with status Connected/Error/Off: Telegram bot, OLX, DOM.RIA (error: API key invalid), LUN, Google Calendar, Bank account, Webhooks, Daily backup — last sync + usage metric, Settings, Connect/Disconnect.

## System
"Version 2.4.1", Clear cache, Back up now. KPIs Uptime 99.96%, Services 4/5 (1 degraded), Storage 59% (148/250 GB), Last backup. Services status list with response ms (Public API, Database, File storage, Email delivery, Background queue Slow); Storage breakdown donut (Listing photos 112, Documents 24, Database 9, Backups 3); Scheduled jobs (Worked/Failed); Backups list; Maintenance mode toggle; Sample data Reset.

## Settings
Agency profile (name, city, address, phone, email, website; Cancel/Save); Security toggles (Require 2FA, Telegram sign-in only, Sign out after 30 min idle, Alert on new sign-ins); plan renew info; Background Crimson / Blush / Ember / Coral / Graphite; Glass tint White / Rose / Grey / Smoke / Clear; Effects Card tilt / Glow / Animations.
