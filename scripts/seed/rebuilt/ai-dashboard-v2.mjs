// ai-dashboard-v2 rebuilt from its full preview (docs/captures/ai-dashboard-v2.md). Skin: slate (cool grey, black hero, orange accent).
import { kpi, bar, donut, list, table, s, page, line, wave, version, MONTHS } from '../lib.mjs';

const FAV = ['Maya Chen', 'Leo Park', 'Ivy Stone', 'Omar Ali', 'Nia Bell'];
const CATS = [['Housing', 37, 2035, 2000], ['Food', 18, 990, 1100], ['Shopping', 16, 880, 800], ['Transport', 13, 715, 800], ['Entertainment', 8, 440, 500], ['Health', 8, 440, 300]];
const TX = [['Salary', 'Income · Bank transfer', 'Dec 6', 6200], ['Fresh Market', 'Food · Card ••4821', 'Dec 6', -84.2], ['Rent', 'Housing · Bank transfer', 'Dec 1', -2000], ['Freelance invoice', 'Income · Transfer', 'Dec 4', 1800], ['Metro card', 'Transport · Card ••4821', 'Dec 3', -45], ['Cinema', 'Entertainment · Card ••1102', 'Dec 2', -28]];
const goals = { type: 'cards', span: 12, cols: 3, title: 'My savings goals', action: 'Add goal', items: [['Emergency fund', 72, '$7,200 of $10,000', '$400 a month · Jun 2027'], ['Europe vacation', 28, '$1,680 of $6,000', '$300 a month · Sep 2027'], ['New car', 45, '$9,000 of $20,000', '$600 a month · Dec 2027']].map(([title, progress, text, meta]) => ({ title, progress, text, meta, actions: ['+$100', '+$500', '+$1,000'] })) };
const quick = { type: 'quicksend', span: 4, title: 'Quick transfer', people: FAV, amounts: [50, 100, 250, 500], selected: 0, note: 'Card ••••4821 · arrives instantly · free' };

export default version({ id: 'ai-dashboard-v2', order: 37, name: 'Piggy', category: 'Personal fintech with AI', style: 'Cool grey page, flat white r22 cards, a near-black balance card, grey bars with the active month in orange, peach chips; a fluffy assistant called Codi that can send money; Inter', bestFor: 'Personal finance apps: balance and send / receive, earnings, income and expenses, savings goals, quick transfers, cards and currencies, bills and budgets.', source: { name: 'AI Dashboard v2', url: 'https://codexrui.com/components/ai-dashboard-v2' }, rebuilt: true }, {
  user: { name: 'x', role: 'Personal' },
  theme: { preset: 'clean', skin: 'slate', accent: '#ef6c2f', accent2: '#151515', radius: 22 },
  layout: { nav: 'sidebar' },
  features: { commandPalette: true, searchPlaceholder: 'Ask Codi anything…', palettes: [{ name: 'Orange', accent: '#ef6c2f', accent2: '#151515' }, { name: 'Lime', accent: '#65a30d', accent2: '#151515' }, { name: 'Blue', accent: '#2563eb', accent2: '#151515' }, { name: 'Pink', accent: '#db2777', accent2: '#151515' }] },
  notifications: [{ title: 'Salary received · +$6,200', time: 'Yesterday', from: 'Bank' }, { title: 'Shopping is over budget', time: 'Today', from: 'Budget' }, { title: 'Codi: you could save $120 on subscriptions', time: '1 h ago', from: 'Codi' }],
  pages: [
    page('dashboard', 'Dashboard', 'grid', [
      { type: 'balance', span: 4, dark: true, label: 'Total balance (USD)', value: 128430.5, format: 'currency', delta: 12.4, deltaLabel: 'vs last week', actions: [{ label: 'Receive', icon: 'down' }, { label: 'Send', icon: 'send' }, { label: 'Request', icon: 'message' }] },
      bar('Earning overview', MONTHS, [s('Earnings', [6200, 7100, 6900, 7600, 8100, 7800, 8400, 8800, 8300, 9100, 7643, 8700])], { span: 8, format: 'currency', highlight: 10, mute: 'var(--s3)', subtitle: 'This year · $98,643', tabs: ['This year', 'Last year'] }),
      kpi('Income', 12540, { format: 'currency', icon: 'down', delta: 8.2 }), kpi('Total expenses', 5000, { format: 'currency', icon: 'up', delta: -5.3, invert: true }), kpi('Net profit', 7540, { format: 'currency', icon: 'wallet', delta: 12.2 }), kpi('Savings', 24, { format: 'percent', icon: 'target', sub: 'of income' }),
      goals,
      line('Cash flow', ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [s('Income', [11200, 11800, 12100, 11900, 12300, 12540]), s('Expenses', [5600, 5400, 5900, 5200, 5300, 5000])], { span: 8, format: 'currency', tabs: ['6M', '12M'] }),
      donut('Spending', CATS.map(([label, value]) => ({ label, value })), { span: 4, format: 'percent', center: { label: 'of $5,500', value: '$5,000' } }),
      quick,
      list('Recent transactions', TX.slice(0, 4).map(([title, subtitle, meta, value]) => ({ title, subtitle: subtitle + ' · ' + meta, value, format: 'currency' })), { span: 4, action: 'See all' }),
      list('Upcoming bills', [['Electricity', 'Due in 3 days', 92], ['Internet', 'Due in 5 days', 45], ['Phone', 'Due in 9 days', 30]].map(([title, subtitle, value]) => ({ title, subtitle, value, format: 'currency', badge: 'Pay' })), { span: 4, subtitle: '2 of 6 paid' }),
      { type: 'heatmap', span: 12, title: 'Spending activity', cols: Array.from({ length: 15 }, (_, i) => String(i + 1)), rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: Array.from({ length: 7 }, (_, r) => Array.from({ length: 15 }, (_, c) => (r * 7 + c * 3) % 9)), legend: ['Less', 'More'] }
    ], { subtitle: 'Real-time financial insights · this month', actions: [{ label: 'Ask Codi' }, { label: 'Live update' }] }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('Income', 12540, { format: 'currency', icon: 'down', delta: 8.2 }), kpi('Expenses', 5000, { format: 'currency', icon: 'up', delta: -5.3, invert: true }), kpi('Savings rate', 60.1, { format: 'percent', icon: 'target' }), kpi('Avg daily spend', 161.21, { format: 'currency', icon: 'clock' }),
      line('Cash flow', MONTHS, [s('Income', wave(11000, 900, 12, 120, 91)), s('Expenses', wave(5400, 500, 12, -30, 92))], { span: 8, format: 'currency' }),
      { type: 'progress', span: 4, title: 'Budget health', items: CATS.map(([label, , spent, lim]) => ({ label, value: spent, max: lim })) },
      table('Largest movements', [{ key: 'title', label: 'Movement', type: 'strong' }, { key: 'sub', label: 'Method' }, { key: 'date', label: 'Date' }, { key: 'v', label: 'Amount', type: 'money' }, { key: 'st', label: 'Status', type: 'badge' }], TX.map(([title, sub, date, v]) => ({ title, sub, date, v, st: 'Completed' })))
    ], { subtitle: 'Where your money comes from and goes', actions: [{ label: 'Export' }] }),
    page('transfer', 'Transfer', 'transfer', [
      { ...quick, span: 6, note: 'Card ••••4821 · arrives instantly · free · balance after transfer $128,180.50' },
      { type: 'progress', span: 6, title: 'Transfer limits', items: [{ label: 'Daily', value: 250, max: 5000 }, { label: 'Monthly', value: 4200, max: 25000 }, { label: 'International', value: 0, max: 10000 }] },
      list('Recent transfers', [['To Maya Chen', 'Today 09:12', -250, 'Completed'], ['From Leo Park', 'Yesterday', 120, 'Completed'], ['To Ivy Stone', 'Dec 4', -60, 'Pending'], ['To Omar Ali', 'Dec 2', -500, 'Completed']].map(([title, subtitle, value, badge]) => ({ title, subtitle, value, format: 'currency', badge })), { span: 12 })
    ], { subtitle: 'Send and request money', actions: [{ label: 'Request money' }] }),
    page('wallet', 'Wallet', 'wallet', [
      { type: 'balance', span: 4, dark: true, label: 'Total balance', value: 128430.5, format: 'currency', delta: 12.4, actions: [{ label: 'Add money', icon: 'plus' }] },
      { type: 'cardstack', span: 4, title: 'My cards', items: [{ last4: '4821', expiry: '08/29', cvv: '311', network: 'VISA', status: 'Active' }, { last4: '1102', expiry: '03/28', cvv: '908', network: 'MC', status: 'Active' }] },
      list('Currencies', [['USD', 'US dollar', 98430.5], ['EUR', '€18,200', 19650], ['GBP', '£6,900', 8720], ['JPY', '¥245,000', 1630]].map(([title, subtitle, value]) => ({ title, subtitle, value, format: 'currency', icon: 'coins' })), { span: 4, action: 'Refresh rates' }),
      list('Upcoming bills', [['Electricity', 'Due in 3 days', 92], ['Internet', 'Due in 5 days', 45], ['Phone', 'Due in 9 days', 30], ['Streaming', 'Due in 12 days', 15]].map(([title, subtitle, value]) => ({ title, subtitle, value, format: 'currency', badge: 'Pay' })), { span: 12, subtitle: '2 of 6 paid' })
    ], { subtitle: 'Cards, currencies and bills', actions: [{ label: 'Add money' }] }),
    page('budget', 'Budget', 'pie', [
      kpi('Total budget', 5500, { format: 'currency', icon: 'wallet' }), kpi('Spent', 5000, { format: 'currency', icon: 'card', sub: '91% used · 3 days left' }), kpi('Remaining', 500, { format: 'currency', icon: 'check' }), kpi('Over budget', 2, { icon: 'bell', sub: 'categories' }),
      bar('Where the money went', CATS.map((c) => c[0]), [s('Spent', CATS.map((c) => c[2])), s('Limit', CATS.map((c) => c[3]))], { span: 12, format: 'currency' }),
      { type: 'cards', span: 12, cols: 3, items: CATS.map(([title, , spent, lim]) => ({ title, progress: Math.round((spent / lim) * 100), status: spent > lim ? 'Over budget' : spent > lim * .9 ? 'Near limit' : 'On track', text: '$' + spent + ' of $' + lim, meta: (spent > lim ? '$' + (spent - lim) + ' over' : '$' + (lim - spent) + ' left') + ' · monthly limit', actions: ['Edit limit'] })) }
    ], { subtitle: 'December budget · 91% used', actions: [{ label: 'Smart rebalance' }] })
  ]
});
