# dashboard-v5 — "FinTech OS" banking dashboard

**Domain:** personal/business banking (fintech). Single-page dashboard.

## Look
- Body #f3f5f9, font Plus Jakarta Sans, white cards radius 22 with faint border.
- Black 68px icon rail (#0e1113). Accent lime #cbf22f; supporting sage #dde7cb, cream #f5f4ed, light blue #e1edff.

## Nav / header
- Brand "FinTech OS". View-mode menu "Financial": Financial Overview (✓), Personal Expenses, Business Accounts, Crypto & Assets.
- "Reports & Statements" popover: Monthly Statement (PDF), Tax Invoice Summary Q2 (PDF), Full Expenses (CSV).
- Header: "Dashboard" title + signed-in user.

## Widgets (single page)
- Recent transactions (View all): merchant logo, date · time, −amount.
- Spending: Radar / Breakdown toggle; This month vs Average; categories Food, Bills, Sporting goods, Home goods, Clothing, Other.
- Quick transfer: 12 recipient avatars, presets $50/$100/$500/$1000/$2500 + custom amount, Send.
- Cards: two cards (e.g. Platina $500.25, Universal $8,523.20, *9423, 06/28, VISA); credit limit $22,000, credit used bar, currency USD; Add new card.
- Budget (Month): area chart $26,590.40 over ~6 weeks.
- Promo tile "How to reduce expenses by 25%?" + Learn more.

## Build plan
Sidebar icons become real pages (Transactions, Cards, Transfers, Budget, Reports) built from the same data; the view-mode menu swaps the dataset; skin "lime" with black rail.
