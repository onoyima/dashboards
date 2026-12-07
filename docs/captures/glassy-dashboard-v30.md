# glassy-dashboard-v30 — "Haven CRM" smoked-glass commerce + CRM

**Domain:** sales/commerce CRM (orders, products, customers, deals, invoices, admin). 11 pages + 4 dashboard lenses.

## Look
- Body mid-grey #5e5e60 behind a room/wallpaper photo (use our own wallpaper). Font Lexend (Outfit fallback).
- Glass cards rgba(255,255,255,.07), radius 30, inset top highlight + shadow 0 24px 50px rgba(0,0,0,.55), 0.9px rim rgba(255,255,255,.15). White text; accent blue #4ea3ff (selectable).
- Slim 79px icon rail; "Show more sections" expander; Quick actions; New deal; intro staggered entrance (Replay in settings).

## Nav
Dashboard, Orders, Products, Customers, Deals Pipeline, Inbox (3), Calendar, Reports, Invoices, Admin, Settings. Dashboard top tabs: Overview / Sales / Marketing / Support — each swaps every widget's metrics.

## Dashboard (lens = Overview; Sales/Marketing/Support re-label)
Team (4 online, avatars +3); Quarterly Target ring 64% (82% forecast, $412k of $640k); Metric switch Revenue/Deals/Calls/Meetings with today-vs-target and hourly mini bars (Today/Week/Month); New Leads 1,284 (+18.2%); Approvals (4 pending: DISCOUNT $4,800 · company · 15% off, approve/deny); Sales (k$) bars Mon–Sun (Week/Month/Year); Customers 2,846; Pipeline $1.24M with stage strip Lead/Qualified/Proposal/Won; LIVE Active Users 311; Open Tickets 18; call player card "Discovery Call · <company>" with speed 1×, timer, sentiment.
- Sales lens: Sales Quota, Bookings, Deals Won, Open Deals, Calls Today, Quotes Sent. Marketing: Campaign Goal, Leads/MQLs/Clicks/Signups, Ad Return, funnel Visits→SQL, Site Visitors, Campaigns. Support: SLA Target, Solved/Replies/CSAT/Calls, ticket queue New/Pending/Escalated/Solved, Agents Online, CSAT.

## Pages
- **Orders:** KPIs Orders, Revenue, Average order, To fulfil; tabs All/Unfulfilled/Paid/Pending/Refunded; 7d/30d/All; Export; table Order (# + channel Sales rep/Online store/Marketplace), Customer/company, Placed, Items, Total, Payment, Fulfilment; pagination.
- **Products:** KPIs Products, Inventory value, Low stock, Out of stock; category tabs; sort (Best selling, price, lowest stock); Add product; product cards (stock badge/Draft, name, category, price, sold).
- **Customers:** KPIs Total, Active, Lifetime value, Churn rate; status tabs; Export, Add customer; table Customer/email, Company, Status, Owner, LTV, Last contact.
- **Deals Pipeline:** KPIs Open, Weighted, Win rate, Average deal; filters All/Elena's/Over $20k; New deal; kanban Lead/Qualified/Proposal/Negotiation/Won with total · probability.
- **Inbox:** All/Unread/Starred; threads; chat with quick replies; message composer.
- **Calendar:** month grid with events (types Meeting/Call/Demo/Deadline), Today, + Event; day agenda; Tasks 2 of 6 with Open/Done/All and add-task input.
- **Reports:** KPIs Revenue YTD, Avg monthly growth, Lead→won, Deals won; Revenue vs Target (Year/H2/Q4); Revenue by Channel donut; Sales Funnel; Customer Retention cohort triangle (M0–M5); Top Performers vs quota; Monthly Revenue bars.
- **Invoices:** KPIs Outstanding, Collected 30d, Overdue, Drafts; tabs All/Paid/Pending/Overdue/Draft; New invoice; table with due "N days late / in N days"; pagination.
- **Admin:** KPIs Active users, Seats used, Uptime, API calls; Users & Roles with role segmented control per user + Invite; System Health (uptime, storage, API requests chart); Security toggles (2FA, SSO, IP allow-list, auto sign-out); Roles & Permissions matrix (checkbox grid); Audit Log; Integrations.
- **Settings:** Profile (name/email, Save); Appearance accent, Glass tint Frost/Smoke/Midnight, Blur strength; Motion (Reduce motion, Replay intro); Notifications toggles; Reset everything.

## Build plan
Skin "smoke-glass". New: lens tabs that swap the dashboard dataset, permissions matrix (use matrix component), retention cohort table, call player (reuse player).
