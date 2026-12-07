# glassy-dashboard-v31 — "RefractCRM" black refractive-glass CRM

**Domain:** sales CRM. 11 hash routes (#/overview … #/settings), data saved in browser with Reset demo.

## Look
- Body near-black #050507 with large drifting type behind the glass (refraction effect). Font Inter Tight.
- Glass panes white .05–.08 alpha, radius 28, deep shadow 0 34px 60px -38px rgba(0,0,0,.85); "rainbow at the edges" chromatic rim; click ripples.
- Accents (selectable): coral #f2683f, blue #40a9f0, lavender #b9b4d2, cream #f3e1d1; mint rgba(95,211,160,.12) for positive.
- Sidebar 236px transparent with pinned "hot deals" chips + New deal; avatar LM.

## Nav
Overview, Inbox (3), Calendar, Tasks (7), Pipeline, Leads (6), Contacts, Companies, Quotes, Reports, Settings.

## Pages
- **Overview:** "Good morning, <name>"; KPIs Won this month $229k, Open pipeline $846k, Win rate 36% (4 won / 18 open), Leads this week 14; Revenue closed-won vs target line (7D/30D/12M, $3.62M vs $3.55M); "Up next" call card (contact, company, deal, time, 0 of 5 done, phone); Hot deals (5: company, stage, value, close date); Today tasks 1 of 6 with add-task input; Live activity feed (Live pill); Leaderboard quota % (6 reps); Pipeline by stage (22 deals); New leads; Up next.
- **Inbox:** All/Unread/Starred, search; 6 threads; conversation bubbles; quick replies.
- **Calendar:** week Mon–Fri 8am–6pm grid with 11 events, Today, + Event; mini month; Up next list.
- **Tasks:** Mine/Team, Show done; groups Overdue/Today/Upcoming/Done linked to deals; New task form (When Today/Tomorrow/Next week, Priority Low/Med/High); This week progress 10% with weekday bars + insight line.
- **Pipeline:** KPIs Open, Weighted forecast, Won this quarter, Average deal; owner avatar filter; New deal; kanban Lead/Qualified/Proposal/Negotiation/Won with totals, cards (company, deal, value, probability %, owner, close), Add deal per column.
- **Leads:** KPIs Open, New today, Avg first reply, Lead→deal, Value in play; tabs Open/New/Converted/All; source filter; list (name, title · company, interest, source · age, score, status, Convert); Where they come from; Score mix.
- **Contacts:** status tabs All/Leads/Qualified/Customers/At risk with counts; Add contact; sortable table Name/email, Company/role, Status, Owner, Value, Score, Last touch; Export CSV, Remove (bulk).
- **Companies:** KPIs Accounts, Customers, Yearly revenue, Average health, Renewals in 90 days; All/Customers/Prospects; table Company (industry · city), Pipeline, Revenue, Health; side detail (size, health, revenue, pipeline, customer since, renewal in N days, deals, people with Meet, New deal).
- **Quotes & invoices:** KPIs Outstanding, Paid this month, Overdue, Quote win rate, Avg days to pay; tabs All/Open/Drafts/Overdue/Paid; list Q-#### (company, deal, amount, status Viewed/Sent/Accepted/Draft/Paid/Overdue); quote document preview (billed to, issued/due, line items, subtotal, tax 8%, total) with status stepper Draft→Sent→Viewed→Accepted→Paid; Remind, Mark paid.
- **Reports:** KPIs Revenue this year, Average deal, Sales cycle, Lead→win; Revenue vs target bars + line; Conversion funnel Visitors→Won; Win rate by rep; Where leads come from donut (5 channels); When your team sells heatmap (hour × weekday, peak note).
- **Settings:** Glass material Frosted/Balanced/Crystal, Rainbow at the edges %, Background brightness %, Motion toggles (Ripples on click, Smooth scrolling); Accent swatches; Profile; Notifications toggles (Deal movements, Replies & mentions, Morning digest, Sounds); Demo data Reset demo.

## Build plan
Skin "refract" (black, faint glass, chromatic rim, big drifting background type made from the brand word). Many CRM components shared with v58/v42; new: quote stepper, sell-time heatmap (use matrix), glass material setting.
