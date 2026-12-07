# dashboard-v2 — investment / portfolio dashboard

**Domain:** retail investing (portfolio, stock quote, dividends, analytics).

## Look
- Body #e9ebf0, cards white r22 with very soft shadow, font Plus Jakarta Sans. Thin white 58px icon rail.
- Near-black feature cards (#141518 / #0e0f12 / #252830), accent orange #ff5722, mint #f0fdf4, rose #ffe4e6.

## Nav
- Rail icons: Financial Calendar, In-depth Analytics, Portfolios & Assets, Settings & Preferences, Scan QR & Connect, Information.
- Top tabs: Portfolio Overview, Activity, Key Metrics, Reports (anchor tabs on overview), bell with badge 1.
- Sub-pages have a "Back to Overview" button.

## Pages
- **Overview:** 4 goal tiles (Invest for your future $254.32, Early for kids Explore, Balance your budget April, Retire on your terms Explore); Current Price card 114.72 USD with Open/High/Low/Vol/P/E/Mkt Cap + Sell/Buy; Active Users bar chart Wed–Tue (tooltip $126.3); Portfolio Type General / Total Investment $4,389.80 (−1.321% 7d) / Net Growth Score $7,320 / Strategy Steady Growth; Recent Transaction table (This Week, Filter: Activity, Price, Date+time, Note, Status Failed/Successful/Pending); Your Balance 70,147.41 USD with Deposit/Withdraw/Transfer, "You invest $1226.3 in last 30 days".
- **Financial Calendar & Schedules:** KPIs Next Dividend (date, +amount), Monthly Expected Yield, Scheduled Auto-Invest /mo; event list (date badge, title, detail, tag Confirmed/Scheduled/Macro Event/Earnings).
- **In-depth Portfolio Analytics:** All-time ROI +34.20%, Sharpe 2.45, Beta 0.85; Sector Diversification bars (4 sectors); Top Performers vs Laggards list.
- **Multi-Portfolio Asset Vaults:** 3 vault cards (Core Growth / Retirement / Innovation: value, YTD, holdings); holdings table Ticker, Name, Shares, Avg Buy, Current, Total Return.
- **Settings & Preferences:** Personal & Tax info form (name, email, tax ID, base currency select) + Save; Security & Trading toggles (2FA, Biometric, Auto-Rebalance, DRIP) + Update Security; Linked institutions (3, Primary/Verified/Linked).
- **QR Terminal & Hardware Connect:** QR code card with wallet address.

## Build plan
Skin "ink-orange" (grey body, black feature cards, orange accent). Use fictional tickers/companies (no real brand names).
