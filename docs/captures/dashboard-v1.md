# dashboard-v1 — "FinSet" personal finance (single page)

**Domain:** personal finance (balance, income/expense, budget, saving goals).

## Look
- Body #eef1f8, cards white r22, 0.67px border #edf0f7, faint shadow; font Plus Jakarta Sans.
- White 210px sidebar. Accent violet #7064f7 (light #b4aefb, tint #f6f5fe), periwinkle #dbe0f5; red #ef4444 for expenses/negatives; dark tooltip rgba(15,23,42,.92).

## Nav
Dashboard, Transactions, Wallet, Goals, Budget, Analytics, Settings (only Dashboard is live in the source; sidebar items don't change page). Bell with badge 3, user chip (name + email).

## Dashboard
- Greeting "Welcome back, <name>!" + "It is the best time to manage your finances". Controls: This month, Manage widgets, + Add new widget (static in source).
- KPI row: Total balance $15,700 (↑12.1%), Income $8,500 (↑6.3%), Expense $6,222 (↑2.4%), Total savings $32,913 (↑12.1%) — each "vs last month".
- Money flow: grouped bars Income vs Expense Jan–Jul, "All accounts" + "This year" selects, hover tooltip.
- Budget: donut with 6 categories (Cafe & Restaurants, Entertainment, Investments, Food & Groceries, Health & Beauty, Traveling), hover shows %/amount, centre "Total for month $5,950".
- Recent transactions (All accounts, See all): Date+time, Amount, Payment name (logo), Method (card **1234), Category.
- Saving goals: 3 goals with target and % progress bars.

## Build plan
Skin "violet" (light lavender body, violet accent). Like other single-page sources, give every sidebar item a real page from the same data (transactions table, wallet cards, goals, budget, analytics, settings); make Manage widgets toggle cards and Add new widget open a picker.
