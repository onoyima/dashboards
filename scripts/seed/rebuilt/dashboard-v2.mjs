// dashboard-v2 rebuilt from its full preview (docs/captures/dashboard-v2.md). Skin: inkorange (grey body, white rail, black feature cards, orange accent).
import { kpi, bar, list, table, s, page, line, wave, version, USER_NAME } from '../lib.mjs';

const TX = [['Bought 12 × NOVA', 'Dec 7 · 09:31', 1376.64, 'Limit order', 'Successful'], ['Dividend · ORBT', 'Dec 6 · 08:00', 42.1, 'Quarterly', 'Successful'], ['Sold 5 × KELP', 'Dec 5 · 15:12', 610.5, 'Market', 'Pending'], ['Auto-invest · index fund', 'Dec 1 · 07:00', 500, 'Monthly plan', 'Successful'], ['Bought 3 × VRDN', 'Nov 29 · 14:44', 812.7, 'Market', 'Failed']];
const ST = { Successful: 'good', Pending: 'warn', Failed: 'bad', Confirmed: 'good', Scheduled: 'info', 'Macro event': 'muted', Earnings: 'warn', Primary: 'good', Verified: 'good', Linked: 'info' };
const txTable = (o = {}) => table('Recent transactions', [{ key: 'a', label: 'Activity', type: 'strong' }, { key: 'p', label: 'Price', type: 'money' }, { key: 'd', label: 'Date · time' }, { key: 'n', label: 'Note' }, { key: 'st', label: 'Status', type: 'badge' }], TX.map(([a, d, p, n, st]) => ({ a, p, d, n, st })), { badges: ST, tabs: ['This week', 'This month'], ...o });

export default version({ id: 'dashboard-v2', order: 55, name: 'Tickr', category: 'Retail investing', style: 'Cool grey page, a thin white icon rail with top tabs, white r22 cards with very soft shadows, near-black feature cards, an orange accent with mint and rose tints; Plus Jakarta Sans', bestFor: 'Investing apps: goal tiles, a live stock quote with buy / sell, portfolio stats, transactions, balance with deposit and withdraw, dividend calendar, analytics, multiple portfolios, settings and a QR connect screen.', source: { name: 'Dashboard v2', url: 'https://codexrui.com/components/dashboard-v2' }, rebuilt: true }, {
  user: { name: 'x', role: 'Investor' },
  theme: { preset: 'clean', skin: 'inkorange', accent: '#ff5722', accent2: '#141518', radius: 22 },
  layout: { nav: 'rail' },
  features: { commandPalette: true, searchPlaceholder: 'Search tickers, reports…', palettes: [{ name: 'Orange', accent: '#ff5722', accent2: '#141518' }, { name: 'Emerald', accent: '#10b981', accent2: '#141518' }, { name: 'Blue', accent: '#2563eb', accent2: '#141518' }, { name: 'Rose', accent: '#e11d48', accent2: '#141518' }] },
  notifications: [{ title: 'NOVA crossed $115', time: '5 min ago', from: 'Watchlist' }],
  pages: [
    page('overview', 'Portfolio overview', 'home', [
      { type: 'cards', span: 12, cols: 4, items: [['Invest for your future', '$254.32 this month'], ['Early for kids', 'Explore'], ['Balance your budget', 'April'], ['Retire on your terms', 'Explore']].map(([title, meta]) => ({ title, meta })) },
      { type: 'stats', span: 4, dark: true, title: 'NOVA · current price', subtitle: '114.72 USD · +1.8% today', items: [{ label: 'Open', value: 112.9 }, { label: 'High', value: 115.4 }, { label: 'Low', value: 112.1 }, { label: 'Vol', value: '18.2M' }, { label: 'P/E', value: 28.4 }, { label: 'Mkt cap', value: '$412B' }], action: 'Buy' },
      bar('Active users', ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'], [s('Users', [88, 102, 126.3, 74, 69, 111, 118])], { span: 4, format: 'currency', highlight: 2 }),
      { type: 'stats', span: 4, title: 'Portfolio', items: [{ label: 'Type', value: 'General' }, { label: 'Total investment', value: 4389.8, format: 'currency', delta: -1.321 }, { label: 'Net growth score', value: 7320, format: 'currency' }, { label: 'Strategy', value: 'Steady growth' }] },
      txTable({ span: 8, action: 'Filter' }),
      { type: 'balance', span: 4, dark: true, label: 'Your balance', value: 70147.41, format: 'currency', deltaLabel: 'You invested $1,226.30 in the last 30 days', actions: [{ label: 'Deposit', icon: 'down' }, { label: 'Withdraw', icon: 'up' }, { label: 'Transfer', icon: 'transfer' }] }
    ], { subtitle: 'Portfolio · activity · key metrics · reports', tabs: ['Portfolio overview', 'Activity', 'Key metrics', 'Reports'], actions: [{ label: 'Buy' }, { label: 'Sell' }] }),
    page('calendar', 'Financial calendar', 'calendar', [
      kpi('Next dividend', 42.1, { format: 'currency', icon: 'coins', sub: 'ORBT · Dec 18', span: 4 }), kpi('Monthly expected yield', 186.4, { format: 'currency', icon: 'chart', span: 4 }), kpi('Scheduled auto-invest', 500, { format: 'currency', icon: 'refresh', sub: 'per month', span: 4 }),
      table('Schedules', [{ key: 'd', label: 'Date', type: 'strong' }, { key: 't', label: 'Event' }, { key: 'x', label: 'Detail' }, { key: 'st', label: 'Tag', type: 'badge' }], [['Dec 9', 'Rate decision', 'Central bank meeting', 'Macro event'], ['Dec 12', 'NOVA earnings', 'Q4 results after close', 'Earnings'], ['Dec 18', 'ORBT dividend', '$0.42 per share', 'Confirmed'], ['Jan 1', 'Auto-invest', '$500 into the index fund', 'Scheduled']].map(([d, t, x, st]) => ({ d, t, x, st })), { badges: ST })
    ], { subtitle: 'Financial calendar and schedules', actions: [{ label: 'Back to overview' }] }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('All-time ROI', 34.2, { format: 'percent', icon: 'up', span: 4 }), kpi('Sharpe ratio', 2.45, { icon: 'target', span: 4 }), kpi('Beta', 0.85, { icon: 'activity', span: 4 }),
      bar('Sector diversification', ['Technology', 'Healthcare', 'Energy', 'Consumer'], [s('Weight', [42, 24, 18, 16])], { span: 6, format: 'percent', highlight: 0 }),
      list('Top performers vs laggards', [['NOVA · Nova Systems', 48.2], ['ORBT · Orbit Health', 22.6], ['KELP · Kelp Foods', -6.1], ['VRDN · Verdant Energy', -11.4]].map(([title, v]) => ({ title, value: (v > 0 ? '+' : '') + v + '%', badge: v > 0 ? 'Top' : 'Lag' })), { span: 6 }),
      line('Portfolio value', ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [s('Value', wave(62000, 4000, 6, 1500, 21))], { span: 12, format: 'currency' })
    ], { subtitle: 'In-depth portfolio analytics', actions: [{ label: 'Back to overview' }] }),
    page('vaults', 'Portfolios', 'briefcase', [
      { type: 'cards', span: 12, cols: 3, items: [['Core growth', '$41,280 · YTD +18.4%', '12 holdings'], ['Retirement', '$22,910 · YTD +9.2%', '8 holdings'], ['Innovation', '$5,957 · YTD +31.7%', '5 holdings']].map(([title, text, meta]) => ({ title, text, meta, actions: ['Open'] })) },
      table('Holdings', [{ key: 't', label: 'Ticker', type: 'mono' }, { key: 'n', label: 'Name', type: 'strong' }, { key: 's', label: 'Shares', type: 'number' }, { key: 'b', label: 'Avg buy', type: 'money' }, { key: 'c', label: 'Current', type: 'money' }, { key: 'r', label: 'Total return', type: 'delta' }], [['NOVA', 'Nova Systems', 120, 77.4, 114.72, 48.2], ['ORBT', 'Orbit Health', 80, 52.1, 63.9, 22.6], ['KELP', 'Kelp Foods', 60, 41.2, 38.7, -6.1], ['VRDN', 'Verdant Energy', 40, 30.8, 27.3, -11.4]].map(([t, n, s2, b, c, r]) => ({ t, n, s: s2, b, c, r })))
    ], { subtitle: 'Multi-portfolio asset vaults', actions: [{ label: 'Back to overview' }] }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Personal & tax info', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Email', value: 'clinton@techdsolution.com' }, { label: 'Tax ID', value: '•••-••-4821' }, { label: 'Base currency', type: 'select', options: ['USD', 'EUR', 'GBP', 'NGN'], value: 'USD' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Security & trading', fields: [{ label: 'Two-factor authentication', type: 'toggle', value: true }, { label: 'Biometric login', type: 'toggle', value: true }, { label: 'Auto-rebalance', type: 'toggle', value: false }, { label: 'Dividend reinvestment', type: 'toggle', value: true }], save: 'Update security' },
      list('Linked institutions', [['Harbor Bank ••4821', 'Primary'], ['Northline Credit Union ••1190', 'Verified'], ['Summit Brokerage', 'Linked']].map(([title, badge]) => ({ title, badge, icon: 'building' })), { span: 12 })
    ], { subtitle: 'Settings and preferences', actions: [{ label: 'Back to overview' }] }),
    page('connect', 'QR connect', 'grid', [
      { type: 'note', span: 6, title: 'QR terminal & hardware connect', text: 'Scan to link your hardware wallet. Address: 0xA1b2…9F3e (demo).', icon: 'grid', cta: { label: 'Copy address' } },
      list('Paired devices', [['Desktop · Lagos', 'Last used today'], ['Phone', 'Last used yesterday']].map(([title, subtitle]) => ({ title, subtitle, icon: 'phone' })), { span: 6 })
    ], { subtitle: 'Scan QR and connect', actions: [{ label: 'Back to overview' }] })
  ]
});
