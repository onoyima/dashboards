# glassy-crm-dashboard — dark violet glass store/CRM

**Domain:** e-commerce store ops (revenue, orders/fulfilment, integrations, customers, finance reports, inventory). 6 pages + settings popover.

## Look
- Body near-black #0b0c10 behind violet/indigo blurred blobs. Font Plus Jakarta Sans.
- Hero/active cards: indigo gradient 135deg rgba(99,102,241,.52)→rgba(67,56,202,.62), radius 20, glow shadow rgba(79,70,229,.55) 0 20px 45px -10px, bright 1.5px top rim. Other panes white .09–.18 alpha. Green #22c55e up / red #f87171 down chips.
- 71px icon rail rgba(10,13,18,.22). Header: date "Today, Mon 22 Nov", search "Search metrics, orders...", "This month" select. Page titles carry an emoji.

## Nav
Analytics, Orders & Tasks, Applications, Customers, Reports, Overview (inventory), Settings (popover: currency, timezone, glass mode).

## Pages
- **Analytics:** "Hello, <name>! 👋"; KPIs Total revenue, Total orders, Total visitors, Net profit (each ↑/↓ % vs last month); Revenue line by day with tooltip; "98 orders — 12 awaiting confirmation" and "17 customers waiting for response" action cards; Sales by Category donut (5 products %).
- **Orders & Fulfillment:** Order Dispatch Terminal (LIVE; ALL/PENDING/SHIPPED; rows order #, product, customer, status In Dispatch/Packing/Verified/Reviewing; Dispatch Active Batch); Fulfillment Velocity spline Mon–Sun with peak; mini KPIs Turnaround, Pending, Returns; Carrier Allocation (3 carriers % + packages; 3 hubs capacity %).
- **Connected Ecosystem:** 6 integration tiles (category, status Live/Active/Online/Delivery/Disconnected, latency ms); Bidirectional Throughput inbound vs outbound area by hour; Ecosystem Telemetry multi-ring (API quota, Webhooks, RAM cache). Use generic integration names.
- **Customer Intelligence:** VIP card (tier, active, email, orders · spent, products, Priority Support, Message VIP, Reward +10%); Customer LTV; Repeat Buyers %; Cohort Growth organic vs paid area Jan–Jun; CSAT gauge 94%; Top Regions (3 with share and $).
- **Performance & Audit:** CFO briefing banner with Q1–Q4 and Export PDF; KPIs GMV, Operating margin, AOV, ARR; Target Range capsule chart (min–max band per quarter vs achieved/projected); P&L ledger (revenue, COGS, marketing, R&D, net EBITDA); compliance chips (SOX certified, VAT cleared, cash runway, bank reconciliation).
- **Inventory & Warehouse:** Bay Capacity Matrix (5 bays used/capacity % with status); Stock Outflow vs Inbound bars Mon–Sun; Space Utilization ring 78% + facts; Urgent Reorder deck (4 SKUs: code, alert level, name, category · lead time, units left, min, Reorder 500u).

## Build plan
Skin "violet-night-glass" (indigo gradient hero cards with glow). Use generic product names (no real brands). New: capsule range chart, bay capacity list, reorder deck (reuse cards).
