// dashboard-v5 rebuilt from its full preview (docs/captures/dashboard-v5.md). Skin: railime (black icon rail, lime accent, sage / cream / sky tints).
// The source is a single dashboard; its rail icons become real pages built from the same data.
import { kpi, bar, donut, list, table, s, page, line, version, USER_NAME } from '../lib.mjs';

const TX = [['Fresh Market', 'Dec 7 · 09:14', -84.2, 'Food'], ['Power & Light Co', 'Dec 6 · 18:02', -142.5, 'Bills'], ['Peak Sports', 'Dec 6 · 12:40', -219, 'Sporting goods'], ['Casa Home', 'Dec 5 · 16:21', -365.8, 'Home goods'], ['Threadline', 'Dec 4 · 11:05', -129.99, 'Clothing'], ['Salary · Halden', 'Dec 1 · 08:00', 8400, 'Income']];
const CATS = [['Food', 820, 740], ['Bills', 640, 610], ['Sporting goods', 380, 220], ['Home goods', 560, 420], ['Clothing', 310, 290], ['Other', 240, 260]];
const PEOPLE = ['Maya Lin', 'Jonas Berg', 'Ada Nwosu', 'Leo Park', 'Sara Lind', 'Omar Ali', 'Nia Bell', 'Ivy Stone', 'Kofi Mensah', 'Lena Fox', 'Raj Patel', 'Grace Kim'];
const txList = (n, span, o = {}) => list('Recent transactions', TX.slice(0, n).map(([title, subtitle, value, cat]) => ({ title, subtitle: subtitle + ' · ' + cat, value, format: 'currency' })), { span, action: 'View all', ...o });
const spend = (span) => bar('Spending', CATS.map((c) => c[0].split(' ')[0]), [s('This month', CATS.map((c) => c[1])), s('Average', CATS.map((c) => c[2]))], { span, format: 'currency', tabs: ['Radar', 'Breakdown'] });
const quick = { type: 'quicksend', span: 4, title: 'Quick transfer', people: PEOPLE, amounts: [50, 100, 500, 1000, 2500], selected: 1, note: 'Custom amount allowed · from Universal ••9423' };
const cards = { type: 'cardstack', span: 4, title: 'Cards', action: 'Add new card', items: [{ last4: '1180', expiry: '02/27', network: 'VISA', status: 'Platina · $500.25' }, { last4: '9423', expiry: '06/28', network: 'VISA', status: 'Universal · $8,523.20' }] };
const budget = (span) => line('Budget', ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'], [s('Spent', [3900, 8200, 12600, 17800, 22400, 26590.4])], { span, format: 'currency', subtitle: '$26,590.40 this month', tabs: ['Month', 'Quarter'] });

export default version({ id: 'dashboard-v5', order: 52, name: 'FinOS', category: 'Personal and business banking', style: 'Cool off-white page, a black icon rail, white r22 cards with a faint border, a lime accent with sage, cream and sky tints; Plus Jakarta Sans', bestFor: 'Banking apps: recent transactions, spending this month vs average, quick transfer to favourites, cards with credit limit, budget curve and a reports menu.', source: { name: 'Dashboard v5', url: 'https://codexrui.com/components/dashboard-v5' }, rebuilt: true }, {
  user: { name: 'x', role: 'Personal + business' },
  theme: { preset: 'clean', skin: 'railime', accent: '#0e1113', accent2: '#cbf22f', radius: 22 },
  layout: { nav: 'rail' },
  features: { commandPalette: true, searchPlaceholder: 'Search transactions…', palettes: [{ name: 'Lime', accent: '#0e1113', accent2: '#cbf22f' }, { name: 'Sage', accent: '#0e1113', accent2: '#b5d39a' }, { name: 'Sky', accent: '#0e1113', accent2: '#9cc5ff' }, { name: 'Peach', accent: '#0e1113', accent2: '#ffc29a' }] },
  notifications: [{ title: 'Salary received · $8,400', time: 'Dec 1', from: 'Income' }, { title: 'Credit used reached 38%', time: 'Today', from: 'Cards' }, { title: 'Q2 tax invoice summary ready', time: 'Yesterday', from: 'Reports' }],
  pages: [
    page('dashboard', 'Dashboard', 'grid', [
      txList(5, 4), spend(4), quick,
      cards,
      { type: 'segbar', span: 4, title: 'Credit limit', subtitle: '$22,000 · USD', items: [{ label: 'Platina', value: 3100 }, { label: 'Universal', value: 5300 }], max: 22000, format: 'currency', caption: 'Credit used $8,400 of $22,000' },
      { type: 'note', span: 4, title: 'How to reduce expenses by 25%?', text: 'Three changes that cut the average household budget by a quarter.', icon: 'sparkle', cta: { label: 'Learn more' } },
      budget(12)
    ], { subtitle: 'Financial overview', tabs: ['Financial overview', 'Personal expenses', 'Business accounts', 'Crypto & assets'], actions: [{ label: 'Reports & statements' }] }),
    page('transactions', 'Transactions', 'transfer', [
      table('Transactions', [{ key: 'm', label: 'Merchant', type: 'person' }, { key: 'd', label: 'Date · time' }, { key: 'c', label: 'Category', type: 'badge' }, { key: 'a', label: 'Amount', type: 'money' }], TX.map(([m, d, a, c]) => ({ m, d, a, c })), { searchable: true, tabs: ['All', 'Income', 'Spending'] })
    ], { subtitle: 'Every payment in and out' }),
    page('cards', 'Cards', 'card', [cards, { type: 'progress', span: 8, title: 'Card limits', items: [{ label: 'Platina · $500.25 used of $2,000', value: 25 }, { label: 'Universal · $8,523.20 used of $20,000', value: 43 }] }], { subtitle: 'Cards and credit', actions: [{ label: 'Add new card' }] }),
    page('transfers', 'Transfers', 'send', [{ ...quick, span: 6 }, list('Recent transfers', PEOPLE.slice(0, 5).map((title, i) => ({ title, subtitle: ['Today', 'Yesterday', 'Dec 4', 'Dec 2', 'Nov 29'][i], value: -[100, 50, 500, 1000, 50][i], format: 'currency' })), { span: 6 })], { subtitle: 'Send money to favourites' }),
    page('budget', 'Budget', 'pie', [budget(8), donut('By category', CATS.map(([label, value]) => ({ label, value })), { span: 4, format: 'currency', center: { label: 'This month', value: '$2,950' } }), spend(12)], { subtitle: 'Where the month is going' }),
    page('reports', 'Reports', 'file', [
      list('Reports & statements', [['Monthly statement', 'PDF · November 2026'], ['Tax invoice summary Q2', 'PDF · Apr–Jun 2026'], ['Full expenses', 'CSV · year to date']].map(([title, subtitle]) => ({ title, subtitle, icon: 'file', badge: 'Download' })), { span: 6 }),
      { type: 'settings', span: 6, title: 'Account', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Default view', type: 'select', options: ['Financial overview', 'Personal expenses', 'Business accounts', 'Crypto & assets'], value: 'Financial overview' }, { label: 'Monthly statement by email', type: 'toggle', value: true }], save: 'Save' }
    ], { subtitle: 'Statements and exports' })
  ]
});
