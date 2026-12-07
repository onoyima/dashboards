// dashboard-v12 rebuilt from its full preview (docs/captures/dashboard-v12.md). Skin: slatepay (cool grey, grouped grey sidebar, slate card, emerald + pink).
// The source is a single dashboard; every sidebar item gets a real page built from the same data.
import { kpi, bar, donut, list, table, s, page, line, wave, version, USER_NAME, MONTHS } from '../lib.mjs';

const HIST = [['Streamly', 2.4, 'Dec 7, 2026', '09:12', 'Successful', -15.99], ['CloudNest', -1.1, 'Dec 6, 2026', '18:40', 'Successful', -299], ['Halden Studio', 12.8, 'Dec 6, 2026', '11:05', 'Successful', 3945], ['Fresh Market', -0.6, 'Dec 5, 2026', '17:22', 'Pending', -84.2], ['Northline Air', 4.2, 'Dec 4, 2026', '07:30', 'Successful', -640], ['Payroll', 0, 'Dec 1, 2026', '08:00', 'Successful', 6200], ['PixelPress', -3.4, 'Nov 29, 2026', '13:14', 'Failed', -49]];
const B = { Successful: 'good', Pending: 'warn', Failed: 'bad', Signed: 'good', Draft: 'muted', Active: 'good', Expired: 'muted' };
const history = (o = {}) => table('Payment history', [{ key: 'n', label: 'Name', type: 'person' }, { key: 'ch', label: 'Change', type: 'delta' }, { key: 'd', label: 'Date' }, { key: 't', label: 'Time' }, { key: 'st', label: 'Status', type: 'badge' }, { key: 'a', label: 'Amount (USD)', type: 'money' }], HIST.map(([n, ch, d, t, st, a]) => ({ n, ch, d, t, st, a })), { badges: B, ...o });
const card = { type: 'bankcard', span: 4, label: 'Payment goal', balance: 78989.09, last4: '4092', holder: USER_NAME, expiry: '11/29', network: 'VISA', actions: [{ label: 'Send', icon: 'up' }, { label: 'Receive', icon: 'down' }] };
const engagement = (span) => bar('Engagement rate', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [s('Engagement', [42, 51, 47, 68, 58, 61])], { span, format: 'percent', highlight: 3, tabs: ['Monthly', 'Annually'], subtitle: '+17.8% in April' });
const PEOPLE = ['Maya Lin', 'Jonas Berg', 'Ada Nwosu', 'Leo Park', 'Sara Lind', 'Omar Ali'];

export default version({ id: 'dashboard-v12', order: 45, name: 'Payline', category: 'Banking and payments', style: 'Cool grey page, a grey grouped sidebar with a workspace switcher, white r26 cards with a faint shadow, a dark slate credit card, emerald positive and pink highlight accents; Plus Jakarta Sans', bestFor: 'Payment and banking apps: payment goal card, weekly revenue, engagement, balance with send / receive, payment history, credit and mandatory payments, plus reports, documents, contacts, wallet and mail.', source: { name: 'Dashboard v12', url: 'https://codexrui.com/components/dashboard-v12' }, rebuilt: true }, {
  user: { name: 'x', role: 'Personal account' },
  theme: { preset: 'clean', skin: 'slatepay', accent: '#111827', accent2: '#ea4c89', radius: 26 },
  layout: { nav: 'sidebar', promo: { title: 'Workspace', text: '⚡ Dashboard 1 · 🌿 Dashboard 2 · 📊 Admin', cta: 'Switch' } },
  features: { commandPalette: true, searchPlaceholder: 'Search payments, contacts…', palettes: [{ name: 'Slate', accent: '#111827', accent2: '#ea4c89' }, { name: 'Emerald', accent: '#0d8253', accent2: '#ea4c89' }, { name: 'Pink', accent: '#ea4c89', accent2: '#111827' }, { name: 'Indigo', accent: '#4338ca', accent2: '#ea4c89' }] },
  notifications: [{ title: 'Received $3,945 from Halden Studio', time: 'Yesterday', from: 'Payments' }, { title: 'Fresh Market payment pending', time: 'Dec 5', from: 'Payments' }, { title: 'PixelPress payment failed', time: 'Nov 29', from: 'Payments' }],
  pages: [
    page('dashboard', 'Dashboard', 'grid', [
      card,
      kpi('Weekly revenue', 3945, { format: 'currency', icon: 'chart', delta: 12.8, span: 4, trend: [2100, 2600, 2400, 3100, 2900, 3600, 3945] }),
      { type: 'balance', span: 4, label: 'Payment goal · total balance', value: 32678.9, format: 'currency', delta: 4.6, deltaLabel: 'this month', actions: [{ label: 'Send', icon: 'up' }, { label: 'Receive', icon: 'down' }] },
      engagement(8),
      kpi('Amount of credit', 8945.89, { format: 'currency', icon: 'wallet', delta: 12.8, span: 4, sub: 'total refund amount with fee' }),
      history({ span: 8 }),
      list('Mandatory payments', [['Rent', 'Due Dec 10', -1800], ['Car loan', 'Due Dec 12', -420], ['Insurance', 'Due Dec 15', -96], ['Phone', 'Due Dec 18', -35]].map(([title, subtitle, value]) => ({ title, subtitle, value, format: 'currency' })), { span: 4, subtitle: 'Recent payees · ' + PEOPLE.slice(0, 3).join(', ') + ' +2' })
    ], { greeting: 'Welcome back, *{name}*', subtitle: 'Here’s your money at a glance', group: 'Main', actions: [{ label: 'Send money' }, { label: 'Export' }] }),
    page('reports', 'Reports', 'pie', [
      kpi('Income', 18420, { format: 'currency', icon: 'down', delta: 8.1 }), kpi('Spending', 9310, { format: 'currency', icon: 'up', delta: -2.4, invert: true }), kpi('Saved', 9110, { format: 'currency', icon: 'target', delta: 19.6 }), kpi('Refunds', 8945.89, { format: 'currency', icon: 'undo' }),
      line('Income vs spending', MONTHS, [s('Income', wave(16000, 2000, 12, 200, 121)), s('Spending', wave(9000, 1200, 12, 50, 122))], { span: 8, format: 'currency' }),
      donut('Spending by category', [['Bills', 34], ['Subscriptions', 18], ['Travel', 22], ['Food', 16], ['Other', 10]].map(([label, value]) => ({ label, value })), { span: 4, format: 'percent', center: { label: 'Spent', value: '$9.3K' } })
    ], { subtitle: 'Monthly money report', group: 'Main', actions: [{ label: 'Download PDF' }] }),
    page('documents', 'Documents', 'file', [
      table('Documents', [{ key: 'n', label: 'File', type: 'strong' }, { key: 'k', label: 'Type' }, { key: 'd', label: 'Date' }, { key: 'z', label: 'Size' }, { key: 'st', label: 'Status', type: 'badge' }], [['November statement.pdf', 'Statement', 'Dec 1', '412 KB', 'Signed'], ['Car loan agreement.pdf', 'Contract', 'Oct 14', '1.2 MB', 'Signed'], ['Tax summary 2025.pdf', 'Tax', 'Apr 2', '286 KB', 'Signed'], ['Insurance renewal.pdf', 'Policy', 'Dec 6', '640 KB', 'Draft']].map(([n, k, d, z, st]) => ({ n, k, d, z, st })), { badges: B, searchable: true })
    ], { subtitle: 'Statements, contracts and tax files', group: 'Main', actions: [{ label: 'Upload' }] }),
    page('history', 'History', 'clock', [history({ title: 'All payments', tabs: ['All', 'Successful', 'Pending', 'Failed'], searchable: true })], { subtitle: 'Every payment in and out', group: 'Main' }),
    page('contacts', 'Contacts', 'users', [
      { type: 'quicksend', span: 5, title: 'Quick send', people: PEOPLE.slice(0, 4), amounts: [25, 50, 100, 250], selected: 1, note: 'From card ••4092 · free' },
      list('Contacts', PEOPLE.map((title, i) => ({ title, subtitle: '@' + title.split(' ')[0].toLowerCase() + ' · last paid ' + ['Dec 6', 'Dec 2', 'Nov 28', 'Nov 20', 'Nov 11', 'Oct 30'][i], value: [120, 45, 300, 60, 25, 80][i], format: 'currency' })), { span: 7 })
    ], { subtitle: 'People you pay', group: 'Main', actions: [{ label: 'Add contact' }] }),
    page('grid', 'Dashboard grid', 'kanban', [
      card, kpi('Weekly revenue', 3945, { format: 'currency', icon: 'chart', delta: 12.8, span: 4 }), kpi('Amount of credit', 8945.89, { format: 'currency', icon: 'wallet', delta: 12.8, span: 4 }),
      engagement(6), line('Balance', MONTHS, [s('Balance', wave(28000, 3000, 12, 400, 123))], { span: 6, format: 'currency' })
    ], { subtitle: 'The same data, as a compact grid', group: 'Workspace' }),
    page('analytics', 'Analytics', 'analytics', [
      engagement(6),
      bar('Weekly revenue', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [s('Revenue', [420, 610, 540, 720, 680, 530, 445])], { span: 6, format: 'currency', highlight: 3 }),
      { type: 'heatmap', span: 12, title: 'Payment activity', cols: Array.from({ length: 12 }, (_, i) => 'W' + (i + 1)), rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: Array.from({ length: 7 }, (_, r) => Array.from({ length: 12 }, (_, c) => (r * 4 + c * 3) % 7)), legend: ['Less', 'More'] }
    ], { subtitle: 'Engagement and revenue trends', group: 'Workspace' }),
    page('wallet', 'Wallet', 'wallet', [
      card,
      { type: 'cardstack', span: 4, title: 'Cards', action: 'Add card', items: [{ last4: '4092', expiry: '11/29', network: 'VISA', status: 'Active' }, { last4: '7718', expiry: '05/28', network: 'MC', status: 'Active' }] },
      { type: 'progress', span: 4, title: 'Payment goals', items: [{ label: 'Holiday fund', value: 62 }, { label: 'New phone', value: 88 }, { label: 'Emergency', value: 35 }] }
    ], { subtitle: 'Cards and goals', group: 'Workspace' }),
    page('messages', 'Messages', 'message', [
      list('Chats', PEOPLE.slice(0, 4).map((title, i) => ({ title, subtitle: ['Thanks for the transfer!', 'Splitting dinner?', 'Invoice sent', 'See you Friday'][i], meta: ['2m', '1h', 'Dec 6', 'Dec 4'][i], unread: i < 2 })), { span: 4, variant: 'inbox' }),
      { type: 'chat', span: 8, title: 'Maya Lin', subtitle: 'Online', messages: [{ text: 'Got the $120, thanks!' }, { text: 'Anytime 🙌', me: true }, { text: 'Lunch on me next week.' }], suggestions: ['Deal!', 'Send $20', 'Request money'], placeholder: 'Write a message…', autoReply: 'Perfect 😊' }
    ], { subtitle: '2 unread', group: 'Workspace', badge: '2' }),
    page('mail', 'Mail', 'mail', [
      list('Inbox', [['Your November statement is ready', 'Payline · statements', 'Dec 1'], ['Payment received · $3,945', 'Halden Studio', 'Dec 6'], ['New sign-in from Lagos', 'Security', 'Dec 4'], ['Your card is on its way', 'Cards', 'Nov 26']].map(([title, subtitle, meta], i) => ({ title, subtitle, meta, icon: 'mail', unread: i < 2 })), { span: 12, variant: 'inbox' })
    ], { subtitle: 'Statements and notices', group: 'Workspace' }),
    page('discounts', 'Discounts', 'tag', [
      { type: 'cards', span: 12, cols: 3, items: [['10% back at Fresh Market', 'Groceries · ends Dec 31', 'Active'], ['3 months of Streamly for $1', 'Entertainment · ends Jan 5', 'Active'], ['$15 off Northline Air', 'Travel · ended Nov 30', 'Expired']].map(([title, meta, status]) => ({ title, meta, status, actions: [status === 'Active' ? 'Use now' : 'Hide'] })) }
    ], { subtitle: 'Offers on your card', group: 'Workspace' }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Profile', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Email', value: 'clinton@techdsolution.com' }, { label: 'Currency', type: 'select', options: ['USD', 'EUR', 'GBP', 'NGN'], value: 'USD' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Security', fields: [{ label: 'Two-factor authentication', type: 'toggle', value: true }, { label: 'Payment alerts', type: 'toggle', value: true }, { label: 'Hide balances', type: 'toggle', value: false }] }
    ], { subtitle: 'Profile and security', group: 'Workspace' })
  ]
});
