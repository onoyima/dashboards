// Shared building blocks for the two dark-glass full CRMs: glassy-dashboard-v31 (refract) and glassy-dashboard-v30 (smokeglass).
import { kpi, bar, donut, list, table, s, page, line, wave, MONTHS, COMPANIES as CO, PEOPLE as PP } from '../lib.mjs';

export { CO, PP };
export const REPS = ['Elena Varga', 'Marcus Lee', 'Nia Okoro', 'Sam Whitfield', 'Yara Haddad', 'Diego Alves'];
export const B = { Lead: 'muted', Qualified: 'info', Proposal: 'warn', Negotiation: 'info', Won: 'good', Customer: 'good', 'At risk': 'bad', Prospect: 'info', Viewed: 'info', Sent: 'warn', Accepted: 'good', Draft: 'muted', Paid: 'good', Overdue: 'bad', Pending: 'warn', Unfulfilled: 'warn', Fulfilled: 'good', Refunded: 'bad', 'In stock': 'good', 'Low stock': 'warn', 'Out of stock': 'bad', New: 'info', Hot: 'bad', Warm: 'warn', Cold: 'info' };
const STG = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won'];

export const kanban = (sub) => ({ type: 'kanban', span: 12, title: 'Pipeline', subtitle: sub, format: 'currency', tabs: ['All', REPS[0].split(' ')[0] + '’s', 'Over $20k'], columns: STG.map((title, k) => ({ title, cards: [0, 1, 2].slice(0, [3, 3, 2, 2, 2][k]).map((j) => { const i = (k * 3 + j) % 12; return { title: CO[i], subtitle: ['Platform', 'Seats', 'Analytics add-on', 'Renewal'][(k + j) % 4] + ' · ' + [10, 30, 55, 75, 100][k] + '% · closes Dec ' + (9 + i), value: [12400, 28800, 9600, 41200, 64800, 18500, 27300, 15900, 38800, 22100, 52000, 7400][i], owner: REPS[(k + j) % 6], tags: [[10, 30, 55, 75, 100][k] + '%'] }; }), onDrop: k === 4 ? '🎉 {title} won!' : undefined })) });

export const inbox = (o = {}) => page('inbox', 'Inbox', 'inbox', [
  list('Threads', CO.slice(0, 6).map((co, i) => ({ title: PP[i] + ' · ' + co, subtitle: ['Can we move the demo to Thursday?', 'Signed copy attached', 'Pricing for 40 seats?', 'Quick question on onboarding', 'Renewal terms look good', 'Who owns our account now?'][i], meta: ['4m', '22m', '1h', '3h', 'Yesterday', 'Mon'][i], unread: i < 3 })), { span: 5, variant: 'inbox', tabs: ['All', 'Unread', 'Starred'] }),
  { type: 'chat', span: 7, title: PP[0] + ' · ' + CO[0], subtitle: 'Linked deal: Platform · $41,200 · Negotiation', messages: [{ text: 'Hi! Can we move the demo to Thursday afternoon?' }, { text: 'Of course. Does 2 pm work for your team?', me: true }, { text: 'Perfect, I’ll bring our CFO.' }], suggestions: ['Booked, invite sent', 'Sharing the agenda now', 'Thanks!'], placeholder: 'Write a reply…', autoReply: 'See you Thursday!' }
], { subtitle: '3 unread', badge: '3', actions: [{ label: 'Compose' }], ...o });

export const calendar = (o = {}) => page('calendar', 'Calendar', 'calendar', [
  { type: 'weekgrid', span: 8, days: ['Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11'], start: 8, end: 18, kinds: { Meeting: o.c1 || '#40a9f0', Call: o.c2 || '#f2683f', Demo: o.c3 || '#b9b4d2', Deadline: '#5fd3a0' }, events: [[0, 9, 1, 'Pipeline review', 'Meeting'], [0, 11, 1, CO[2] + ' call', 'Call'], [1, 10, 2, CO[4] + ' demo', 'Demo'], [1, 15, 1, CO[0] + ' call', 'Call'], [2, 9, 1, 'Team stand-up', 'Meeting'], [2, 13, 1, CO[6] + ' demo', 'Demo'], [3, 11, 1, CO[1] + ' call', 'Call'], [3, 14, 2, CO[0] + ' demo', 'Demo'], [4, 9, 1, 'Forecast', 'Meeting'], [4, 12, 1, 'Quote deadline · ' + CO[3], 'Deadline'], [4, 16, 1, 'Team retro', 'Meeting']] },
  list('Up next', [[CO[2] + ' call', 'Mon 11:00 · 30 min', 'phone'], [CO[4] + ' demo', 'Tue 10:00 · 2 h', 'video'], [CO[0] + ' call', 'Tue 15:00 · 30 min', 'phone'], ['Quote deadline', 'Fri 12:00 · ' + CO[3], 'file']].map(([title, subtitle, icon]) => ({ title, subtitle, icon })), { span: 4 })
], { subtitle: '11 events this week', actions: [{ label: 'Today' }, { label: 'Event' }], ...o.page });

export const contacts = (o = {}) => page('contacts', o.title || 'Contacts', 'user', [
  ...(o.kpis || []),
  table(o.tableTitle || 'Contacts', [{ key: 'n', label: 'Name', type: 'person' }, { key: 'co', label: 'Company · role' }, { key: 'st', label: 'Status', type: 'badge' }, { key: 'o', label: 'Owner' }, { key: 'v', label: o.valueLabel || 'Value', type: 'money' }, { key: 'sc', label: 'Score', type: 'progress' }, { key: 'lt', label: 'Last touch' }], PP.slice(0, 9).map((n, i) => ({ n, co: CO[i] + ' · ' + ['CEO', 'Head of Ops', 'CFO', 'CTO', 'VP Sales', 'Founder', 'Buyer', 'COO', 'Director IT'][i], st: ['Customer', 'Lead', 'Qualified', 'Customer', 'At risk', 'Customer', 'Lead', 'Qualified', 'Customer'][i], o: REPS[i % 6], v: [48000, 6000, 22000, 31000, 12000, 64000, 3000, 18000, 27000][i], sc: [92, 41, 77, 84, 28, 95, 36, 69, 81][i], lt: ['Today', '3d ago', 'Yesterday', '1w ago', '24d ago', 'Today', '2d ago', '5d ago', '2w ago'][i] })), { badges: B, tabs: o.tabs || ['All 2,184', 'Leads 412', 'Qualified 268', 'Customers 1,322', 'At risk 46'], searchable: true, action: o.action || 'Export CSV' })
], { subtitle: o.subtitle || 'People across every account', actions: [{ label: o.add || 'Add contact' }] });

export const revenueVsTarget = (o = {}) => bar('Revenue vs target', MONTHS, [s('Revenue', wave(300000, 50000, 12, 4000, o.seed || 101)), s('Target', Array(12).fill(320000))], { span: 8, format: 'currency', tabs: o.tabs || ['Year', 'H2', 'Q4'] });
export const funnel = (span = 4) => ({ type: 'funnel', span, title: 'Conversion funnel', stages: [['Leads', 1840], ['Qualified', 742], ['Proposal', 318], ['Negotiation', 186], ['Won', 112]].map(([label, value]) => ({ label, value })) });
export const sources = (span = 4) => donut('Where leads come from', [['Website', 36], ['Referral', 22], ['Outbound', 18], ['Events', 14], ['Partners', 10]].map(([label, value]) => ({ label, value })), { span, format: 'percent' });
export { kpi, bar, donut, list, table, s, page, line, wave, MONTHS };
