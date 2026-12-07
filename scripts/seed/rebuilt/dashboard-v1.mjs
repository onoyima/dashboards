// dashboard-v1 rebuilt from its full preview (docs/captures/dashboard-v1.md). Skin: violet (lavender body, white sidebar, violet accent).
// The source is a single dashboard; every sidebar item gets a real page built from the same data.
import { kpi, bar, donut, list, table, s, page, line, version, USER_NAME } from '../lib.mjs';

const M7 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
const BUD = [['Cafe & restaurants', 1250], ['Entertainment', 620], ['Investments', 1500], ['Food & groceries', 1180], ['Health & beauty', 540], ['Traveling', 860]];
const TX = [['Jul 18 · 09:12', -64.5, 'Bean & Leaf Café', 'Card **1234', 'Cafe & restaurants'], ['Jul 17 · 19:40', -120, 'Cinema Nova', 'Card **1234', 'Entertainment'], ['Jul 16 · 08:00', 4200, 'Salary · Halden', 'Bank transfer', 'Income'], ['Jul 15 · 17:22', -86.3, 'Fresh Market', 'Card **5678', 'Food & groceries'], ['Jul 14 · 12:05', -500, 'Index fund', 'Auto-invest', 'Investments'], ['Jul 12 · 10:30', -312, 'Northline Air', 'Card **1234', 'Traveling']];
const GOALS = [['MacBook Pro', 1650, 2500], ['New car', 21000, 60000], ['House', 64200, 150000]];
const flow = (span) => bar('Money flow', M7, [s('Income', [7800, 8100, 7900, 8400, 8200, 8600, 8500]), s('Expense', [5600, 6100, 5800, 6400, 5900, 6300, 6222])], { span, format: 'currency', tabs: ['This year', 'Last year'], subtitle: 'All accounts' });
const budget = (span) => donut('Budget', BUD.map(([label, value]) => ({ label, value })), { span, format: 'currency', center: { label: 'Total for month', value: '$5,950' } });
const txTable = (o = {}) => table('Recent transactions', [{ key: 'd', label: 'Date' }, { key: 'a', label: 'Amount', type: 'money' }, { key: 'n', label: 'Payment name', type: 'person' }, { key: 'm', label: 'Method' }, { key: 'c', label: 'Category', type: 'badge' }], TX.map(([d, a, n, m, c]) => ({ d, a, n, m, c })), { action: 'See all', ...o });
const goals = (span) => ({ type: 'progress', span, title: 'Saving goals', items: GOALS.map(([label, v, max]) => ({ label: label + ' · $' + v.toLocaleString('en-US') + ' of $' + max.toLocaleString('en-US'), value: Math.round(v / max * 100) })) });

export default version({ id: 'dashboard-v1', order: 56, name: 'FinSet', category: 'Personal finance', style: 'Lavender-grey page, a white sidebar, white r22 cards with hairline borders, a violet accent with periwinkle tints and red for expenses; Plus Jakarta Sans', bestFor: 'Personal finance apps: balance, income, expense and savings, money flow, budget by category, recent transactions and saving goals, plus wallet, goals, budget and analytics pages.', source: { name: 'Dashboard v1', url: 'https://codexrui.com/components/dashboard-v1' }, rebuilt: true }, {
  user: { name: 'x', role: 'clinton@techdsolution.com' },
  theme: { preset: 'clean', skin: 'violet', accent: '#7064f7', accent2: '#ef4444', radius: 22 },
  layout: { nav: 'sidebar' },
  features: { commandPalette: true, searchPlaceholder: 'Search…', palettes: [{ name: 'Violet', accent: '#7064f7', accent2: '#ef4444' }, { name: 'Teal', accent: '#0d9488', accent2: '#ef4444' }, { name: 'Blue', accent: '#2563eb', accent2: '#ef4444' }, { name: 'Pink', accent: '#db2777', accent2: '#ef4444' }] },
  notifications: [{ title: 'Salary received · $4,200', time: 'Jul 16', from: 'Income' }, { title: 'Traveling is near its budget', time: 'Jul 15', from: 'Budget' }, { title: 'MacBook goal is 66% there', time: 'Jul 14', from: 'Goals' }],
  pages: [
    page('dashboard', 'Dashboard', 'grid', [
      kpi('Total balance', 15700, { format: 'currency', icon: 'wallet', delta: 12.1, deltaLabel: 'vs last month' }), kpi('Income', 8500, { format: 'currency', icon: 'down', delta: 6.3, deltaLabel: 'vs last month' }), kpi('Expense', 6222, { format: 'currency', icon: 'up', delta: 2.4, invert: true, deltaLabel: 'vs last month' }), kpi('Total savings', 32913, { format: 'currency', icon: 'target', delta: 12.1, deltaLabel: 'vs last month' }),
      flow(8), budget(4), txTable({ span: 8 }), goals(4)
    ], { greeting: 'Welcome back, *{name}*!', subtitle: 'It is the best time to manage your finances', actions: [{ label: 'Add new widget' }, { label: 'Manage widgets' }] }),
    page('transactions', 'Transactions', 'transfer', [txTable({ title: 'All transactions', searchable: true, tabs: ['All accounts', 'Card **1234', 'Card **5678'], action: undefined })], { subtitle: 'Every payment, searchable' }),
    page('wallet', 'Wallet', 'wallet', [
      { type: 'cardstack', span: 4, title: 'Cards', action: 'Add card', items: [{ last4: '1234', expiry: '09/28', network: 'VISA', status: 'Main' }, { last4: '5678', expiry: '03/27', network: 'MC', status: 'Groceries' }] },
      { type: 'balance', span: 4, label: 'Total balance', value: 15700, format: 'currency', delta: 12.1, deltaLabel: 'vs last month', actions: [{ label: 'Top up', icon: 'plus' }, { label: 'Send', icon: 'send' }] },
      kpi('Total savings', 32913, { format: 'currency', icon: 'target', delta: 12.1, span: 4 })
    ], { subtitle: 'Cards and balance' }),
    page('goals', 'Goals', 'target', [goals(6), { type: 'cards', span: 6, cols: 1, items: GOALS.map(([title, v, max]) => ({ title, progress: Math.round(v / max * 100), text: '$' + v.toLocaleString('en-US') + ' of $' + max.toLocaleString('en-US'), actions: ['Add money'] })) }], { subtitle: 'What you are saving for', actions: [{ label: 'New goal' }] }),
    page('budget', 'Budget', 'pie', [budget(5), { type: 'progress', span: 7, title: 'Category limits', items: BUD.map(([label, v]) => ({ label, value: v, max: [1400, 700, 1500, 1300, 600, 800][BUD.findIndex((b) => b[0] === label)] })) }], { subtitle: 'Total for month $5,950' }),
    page('analytics', 'Analytics', 'analytics', [flow(12), line('Savings growth', M7, [s('Savings', [24100, 25400, 26800, 28100, 29600, 31200, 32913])], { span: 12, format: 'currency' })], { subtitle: 'Money flow over time' }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Profile', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Email', value: 'clinton@techdsolution.com' }, { label: 'Currency', type: 'select', options: ['USD', 'EUR', 'GBP', 'NGN'], value: 'USD' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Notifications', fields: [{ label: 'Budget alerts', type: 'toggle', value: true }, { label: 'Goal milestones', type: 'toggle', value: true }, { label: 'Weekly summary', type: 'toggle', value: false }] }
    ], { subtitle: 'Profile and notifications' })
  ]
});
