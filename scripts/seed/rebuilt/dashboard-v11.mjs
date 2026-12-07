// dashboard-v11 rebuilt from its full preview (docs/captures/dashboard-v11.md). Skin: obsidian (dark glass room with orange and teal light, slim glass rail).
import { kpi, bar, list, table, s, page, line, wave, version, USER_NAME } from '../lib.mjs';

const H6 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const excl = { type: 'bankcard', span: 4, label: 'Exclusive card · total balance', balance: 678993.98, last4: '2210', holder: USER_NAME, expiry: '08/30', network: 'VISA', actions: [{ label: 'Transfer', icon: 'send' }, { label: 'Receive', icon: 'down' }, { label: 'Bill', icon: 'invoice' }, { label: 'Top up', icon: 'plus' }] };
const TX = [['bag', 'Burger Yard', 'Food · 12:40', -24.5], ['briefcase', 'Salary · Halden', 'Income · 09:00', 12400], ['globe', 'Northline Air', 'Travel · Yesterday', -640], ['play', 'Streamly', 'Subscription · Dec 5', -15.99], ['cart', 'Fresh Market', 'Groceries · Dec 4', -84.2]];
const last = (span) => list('Last transactions', TX.map(([icon, title, subtitle, value]) => ({ title, subtitle, value, icon, format: 'currency' })), { span, action: 'See all transactions' });

export default version({ id: 'dashboard-v11', order: 46, name: 'Obsidian', category: 'Premium finance (dark glass)', style: 'A near-black room lit by blurred orange and teal light, glass r24 cards with a warm inner glow and a hairline highlight, teal and amber accents, a slim glass icon rail, emoji page titles; Plus Jakarta Sans', bestFor: 'Premium money apps: balances and statistics, top spending sources, savings goals, cards and limits, a crypto portfolio with instant swap, documents and statements, security settings.', source: { name: 'Dashboard v11', url: 'https://codexrui.com/components/dashboard-v11' }, rebuilt: true }, {
  user: { name: 'x', role: 'Private client' },
  theme: { preset: 'midnight', skin: 'obsidian', accent: '#2cd5c4', accent2: '#eb913c', radius: 24, mode: 'dark' },
  layout: { nav: 'rail' },
  features: { commandPalette: true, searchPlaceholder: 'Search anything…', palettes: [{ name: 'Teal', accent: '#2cd5c4', accent2: '#eb913c' }, { name: 'Amber', accent: '#eb913c', accent2: '#2cd5c4' }, { name: 'Violet', accent: '#a78bfa', accent2: '#f472b6' }, { name: 'Lime', accent: '#a3e635', accent2: '#2cd5c4' }] },
  notifications: [{ title: 'Salary received · $12,400', time: '09:00', from: 'Income' }, { title: 'BTC up 3.2% today', time: '1 h ago', from: 'Wallet' }, { title: 'November statement verified', time: 'Dec 1', from: 'Documents' }],
  pages: [
    page('dashboard', 'My dashboard 💳', 'grid', [
      kpi('Total balance', 678993.98, { format: 'currency', icon: 'wallet', delta: 4.2, span: 4 }), kpi('Earnings', 998993.98, { format: 'currency', icon: 'down', delta: 9.8, span: 4 }), { ...excl, rowSpan: 2 },
      kpi('Expenses', 28993.98, { format: 'currency', icon: 'up', delta: -2.1, invert: true, span: 4 }),
      { type: 'note', span: 4, title: 'Other savings', text: 'Business savings $439,283 · ↑49.3% this year', icon: 'coins', cta: { label: 'Open savings' } },
      line('Statistic', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [s('Earnings', wave(82000, 9000, 12, 900, 111)), s('Expenses', wave(26000, 4000, 12, 200, 112), { dashed: true })], { span: 8, format: 'currency', tabs: ['All transactions', 'Earnings', 'Expenses'] }),
      last(4),
      bar('Top contributor', H6, [s('Groceries', [3200, 2800, 3400, 3100, 3600, 3300]), s('Invest corporate', [8200, 9100, 7600, 10400, 11800, 12600]), s('Hobbies', [900, 1200, 800, 1500, 1100, 1400])], { span: 8, format: 'currency', stacked: true, subtitle: 'Top half-year source' }),
      { type: 'rings', span: 4, title: 'Goals', action: 'Add goal', items: [{ label: 'Build a house', value: 78 }, { label: 'Wedding savings', value: 97 }] }
    ], { subtitle: 'Balances, statistics and goals' }),
    page('cards', 'Cards & accounts', 'card', [
      kpi('Credit available', 150000, { format: 'currency', icon: 'wallet', span: 4 }), kpi('Active cards', 3, { icon: 'card', sub: 'virtual and metal', span: 4 }), kpi('Monthly spent', 15250.2, { format: 'currency', icon: 'up', delta: 12.4, invert: true, span: 4 }),
      { type: 'cardstack', span: 4, title: 'Your cards', action: 'New card', items: [{ last4: '2210', expiry: '08/30', network: 'MC', status: 'Metal' }, { last4: '7781', expiry: '01/29', network: 'VISA', status: 'Business' }, { last4: '0094', expiry: '12/27', network: 'VISA', status: 'Virtual' }] },
      { type: 'settings', span: 4, title: 'Card security & limits', fields: [{ label: 'Card', type: 'select', options: ['Metal ••2210', 'Business ••7781', 'Virtual ••0094'], value: 'Metal ••2210' }, { label: 'Monthly limit', type: 'select', options: ['$5,000', '$12,000', '$20,000'], value: '$12,000' }, { label: 'Online purchases', type: 'toggle', value: true }, { label: 'International payments', type: 'toggle', value: true }], save: 'Save' },
      bar('Spending by category', ['Travel', 'Dining', 'Shopping', 'Software', 'Fuel'], [s('Spent', [5200, 3100, 2900, 2400, 1650])], { span: 4, format: 'currency', highlight: 0, subtitle: '+12.4% vs last month' }),
      last(12)
    ], { subtitle: 'Cards, limits and activity', actions: [{ label: 'New card' }] }),
    page('wallet', 'Wallets & portfolio 🪙', 'coins', [
      kpi('Total portfolio', 1428990, { format: 'currency', icon: 'wallet', span: 4 }), kpi('24h gain', 14280, { format: 'currency', icon: 'up', delta: 3.2, span: 4 }), kpi('Staking APY', 8.4, { format: 'percent', icon: 'zap', span: 4 }),
      table('Assets', [{ key: 'a', label: 'Asset', type: 'strong' }, { key: 'amt', label: 'Amount' }, { key: 'v', label: 'Value', type: 'money' }, { key: 'd', label: '24h', type: 'delta' }], [['Bitcoin · BTC', '6.42', 612400, 3.2], ['Ether · ETH', '88.1', 318200, 4.8], ['Solana · SOL', '1,240', 196300, -1.4], ['USD Treasury', '302,090', 302090, 0.01]].map(([a, amt, v, d]) => ({ a, amt, v, d })), { span: 8 }),
      { type: 'settings', span: 4, title: 'Instant swap', fields: [{ label: 'You pay', type: 'select', options: ['USD', 'EUR', 'BTC'], value: 'USD' }, { label: 'Amount', value: '10,000' }, { label: 'You receive', type: 'select', options: ['BTC', 'ETH', 'SOL'], value: 'BTC' }, { label: 'Zero slippage', type: 'toggle', value: true }], save: 'Confirm instant exchange' },
      line('Portfolio capital growth', H6, [s('Portfolio', [1060000, 1110000, 1180000, 1240000, 1350000, 1428990])], { span: 12, format: 'currency', subtitle: '+34.8% year to date' })
    ], { subtitle: 'Crypto and treasury, one place' }),
    page('documents', 'Documents & statements 📑', 'file', [
      kpi('Invoices cleared', 268850, { format: 'currency', icon: 'invoice', span: 4 }), kpi('Tax deductible', 42300, { format: 'currency', icon: 'file', span: 4 }), kpi('Audited records', 100, { format: 'percent', icon: 'shield', sub: 'verified', span: 4 }),
      table('Audit trail & digital records', [{ key: 'f', label: 'File', type: 'strong' }, { key: 'd', label: 'Date · size' }, { key: 'st', label: 'Status', type: 'badge' }, { key: 'a', label: 'Amount', type: 'money' }], [['2025 tax filing.pdf', 'Apr 12 · 2.4 MB', 'Approved', 42300], ['November statement.pdf', 'Dec 1 · 610 KB', 'Verified', 0], ['Invoice INV-3312.pdf', 'Nov 26 · 180 KB', 'Paid', 18400], ['Expense report Q3.csv', 'Oct 4 · 92 KB', 'Cleared', 6120]].map(([f, d, st, a]) => ({ f, d, st, a })), { tabs: ['All', 'Tax filings', 'Bank statements', 'Expense invoices'], subtitle: 'Encrypted PDF and CSV exports', badges: { Approved: 'good', Verified: 'good', Paid: 'good', Cleared: 'info' } })
    ], { subtitle: 'Statements, tax and invoices', actions: [{ label: 'Upload new document' }] }),
    page('settings', 'Account settings ⚙️', 'settings', [
      kpi('Security health', 98, { icon: 'shield', sub: 'of 100', span: 4 }), kpi('KYC tier', 3, { icon: 'user', sub: 'highest', span: 4 }), kpi('Connected devices', 4, { icon: 'phone', span: 4 }),
      { type: 'settings', span: 6, title: 'Security & access control', fields: [{ label: 'Two-factor (app)', type: 'toggle', value: true }, { label: 'Hardware key', type: 'toggle', value: true }, { label: 'Biometric sign-in', type: 'toggle', value: true }, { label: 'Instant alerts over $500', type: 'toggle', value: true }] },
      { type: 'settings', span: 6, title: 'Preferences', fields: [{ label: 'Glass blur intensity', type: 'select', options: ['40%', '65%', '85%', '100%'], value: '85%' }, { label: 'Default currency', type: 'select', options: ['USD', 'EUR', 'GBP', 'AED'], value: 'USD' }], save: 'Save preferences' }
    ], { subtitle: 'Security and preferences' })
  ]
});
