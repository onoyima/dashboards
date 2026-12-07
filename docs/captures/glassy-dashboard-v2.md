# glassy-dashboard-v2 — "Vertix" light-glass multi-currency wallet

**Domain:** personal/business banking — multi-currency wallets, cards, transfers, savings goals, bills calendar, invoices, rewards. 12 pages.

## Look
- Body warm sand #d6cdc1 under a photo wallpaper (ours instead). Font Inter / SF Pro Display.
- Cards rgba(255,255,255,.42) radius 22, inset top highlight + shadow rgba(50,36,22,.5) 0 18px 40px; 0.8px white rim. Ink #1e1e20; black payment cards (#0d0d0d/#181818) with soft grey #f3f3f3 chips.
- 54px icon rail; header greeting, Search ("Search pages, transactions, people…" palette), top tabs Overview / Manage / Program; floating quick message "Can you send $…" chat bubble; Show more sections.

## Nav
Dashboard, Activity, Savings, Schedule, Reports, Messages, Settings, Invoices, Contacts (+ tabs Overview, Manage, Program).

## Pages
- **Dashboard (Overview):** "Good morning, <name>"; Total Balance with currency select (USD) + Transfer/Request; Wallets ×6 (USD/EUR/GBP/JPY/CAD/AED: balance, monthly limit, Active/Inactive, Deactivate/Activate, Send, Manage); 4 KPI chips (Earnings, Spending, Income, Revenue); Total Income profit vs loss bars Jan–Aug; Monthly Spending Limit (25% used · Adjust, spent of limit); My Cards ×2 (flip, number, exp, CVV) + Add new; Recent Activities table (Order ID, Activity, Price, Status, Date; Filter; bulk Mark completed/Delete).
- **Activity:** Request, New transfer; KPIs Transactions, Money in, Money out, Awaiting; status tabs with counts; Export; sortable table + pagination + bulk actions; Live feed column.
- **Savings & Goals:** New goal; Total saved (12% vs last quarter, % of total target); monthly contributions bars; Auto-save toggles (Round-ups, Payday boost 10%, Weekly $50); goal cards (target date, % saved, saved of target, Add money) + "New goal" placeholder.
- **Schedule:** month calendar of bills/income/transfers/subscriptions/reminders/travel; Net scheduled; selected day items; add reminder form (text, $ amount, type chips); Coming up next list.
- **Reports:** This week/month/year, Export CSV; KPIs Income, Expenses, Net profit, Savings rate; Income vs expenses lines; Spending by category donut (Travel/Shopping/Software/Bills/Food); Statements list (month statement, quarter summary, tax year).
- **Messages:** All/Unread; chats incl. bank support; conversation pane.
- **Invoices:** New invoice; KPIs Outstanding, Paid, Overdue; tabs; invoice list (client, number · due, amount, status); invoice preview (billed to, issued/due, items, subtotal, tax 5%, total; Mark as paid, Remind, Download).
- **Contacts:** Add contact; Quick transfer (favourite avatars, amount presets $50/$100/$250/$500, Send $X); tabs All/Favourites/Businesses; contact rows (handle/site, Person/Business, bank •• last4, last sent, Send/Request).
- **Manage:** New card; card picker + Freeze, Show number, Copy number, Flip card; Card controls toggles (Online payments, Contactless ≤$250, ATM ≤$1,000/day, Use abroad) + monthly spending limit slider ($1k–$20k); Wallets on/off list with Top up.
- **Rewards Program:** tier card (Gold, points, pts to Platinum, Redeem ≈$); Tier benefits tabs Silver/Gold/Platinum; Offers (Activate/Activated, ends date); Points history.
- **Settings:** General (Language, Default currency, Time zone, Week starts on) + Save; sections Notifications, Security, Appearance (accent & motion).

## Build plan
Skin "sand-wallet" (light glass + black cards). Default currency NGN option for Jane's market alongside USD. Reuse cards/player components; new: multi-currency wallet list, rewards tiers, card controls.
