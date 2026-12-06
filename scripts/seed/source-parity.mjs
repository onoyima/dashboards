// Brings each version in line with what its source dashboard offers: page counts, named pages and the
// signature features listed on codexrui.com/components (checked 2026-12-06). Applied after the groups are built.
import { MONTHS, DAYS, p, c, PEOPLE, kpi, line, bar, donut, list, table, prog, s, page, kanban, pipelineCols, invoices, invoiceCols, contacts, contactCols, orders, orderCols, products, txns, txnCols, team, feed, wave, PRODUCTS } from './lib.mjs';

/* ------------------------------------------------------------ extra reusable pages */
const companies = () => page('companies', 'Companies', 'briefcase', [
  kpi('Accounts', 128, { icon: 'briefcase', delta: 4 }), kpi('Active', 96, { icon: 'check', delta: 6 }), kpi('At risk', 7, { icon: 'bell', delta: -2, invert: true }), kpi('Avg ARR', 42800, { format: 'currency', icon: 'wallet', delta: 3.4 }),
  table('Companies', [{ key: 'name', label: 'Company', type: 'strong' }, { key: 'industry', label: 'Industry' }, { key: 'owner', label: 'Owner', type: 'person' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'arr', label: 'ARR', type: 'money' }],
    Array.from({ length: 9 }, (_, i) => ({ name: c(i), industry: ['Software', 'Food', 'Holding', 'Media', 'Logistics', 'Publishing', 'Health', 'Design', 'Energy'][i], owner: p(i + 1), status: ['Active', 'Active', 'Lead', 'Active', 'At risk', 'Active', 'Lead', 'Active', 'Churned'][i], arr: [86000, 24000, 0, 51000, 33000, 18000, 0, 47000, 12000][i] })), { searchable: true })
], { subtitle: 'Accounts and organisations', actions: [{ label: 'Add company' }, { label: 'Export CSV', icon: 'download' }] });

const quotes = () => page('quotes', 'Quotes', 'file', [
  kpi('Open quotes', 23, { icon: 'file', delta: 5, span: 4 }), kpi('Quoted value', 286400, { format: 'currency', icon: 'wallet', delta: 9.1, span: 4 }), kpi('Acceptance rate', 38.4, { format: 'percent', icon: 'check', delta: 2.2, span: 4 }),
  table('Quotes', [{ key: 'id', label: 'Quote', type: 'mono' }, { key: 'client', label: 'Client' }, { key: 'owner', label: 'Owner', type: 'person' }, { key: 'expires', label: 'Expires' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'amount', label: 'Amount', type: 'money' }],
    Array.from({ length: 7 }, (_, i) => ({ id: 'Q-' + (1180 + i), client: c(i + 3), owner: p(i), expires: ['Dec 12', 'Dec 15', 'Dec 18', 'Dec 20', 'Jan 05', 'Jan 09', 'Jan 14'][i], status: ['Sent', 'Accepted', 'Draft', 'Sent', 'Declined', 'Accepted', 'Sent'][i], amount: [12400, 48200, 6900, 22750, 9800, 61300, 15500][i] })), { searchable: true })
], { subtitle: 'Proposals sent to clients', actions: [{ label: 'New quote' }, { label: 'Export CSV', icon: 'download' }] });

const automations = () => page('automations', 'Automations', 'zap', [
  kpi('Active workflows', 14, { icon: 'zap', delta: 2, span: 4 }), kpi('Runs this week', 3120, { icon: 'chart', delta: 18, span: 4 }), kpi('Hours saved', 46, { icon: 'clock', delta: 12, span: 4 }),
  { type: 'settings', span: 7, title: 'Workflows', fields: [
    { label: 'New lead → assign owner by region', type: 'toggle', value: true }, { label: 'Deal won → draft invoice', type: 'toggle', value: true },
    { label: 'No reply in 3 days → follow-up email', type: 'toggle', value: true }, { label: 'Invoice overdue → Slack alert', type: 'toggle', value: false },
    { label: 'Weekly pipeline digest every Monday', type: 'toggle', value: true }] },
  list('Recent runs', ['Lead assigned to ' + p(2), 'Invoice drafted for ' + c(4), 'Follow-up sent to ' + p(6), 'Digest sent to sales team'].map((t, i) => ({ title: t, subtitle: ['New lead → assign owner', 'Deal won → draft invoice', 'No reply → follow-up', 'Weekly digest'][i], meta: ['2m', '18m', '1h', 'Mon'][i], icon: 'zap' })), { span: 5, variant: 'feed' })
], { subtitle: 'Rules that run on their own', actions: [{ label: 'New automation' }] });

const insights = () => page('insights', 'Insights', 'sparkle', [
  { type: 'note', span: 12, title: 'This week’s insight', text: 'Deals with a call in the first 48 hours close 2.3× more often. 9 open deals have had no call yet.', icon: 'sparkle' },
  line('Win rate trend', MONTHS, [s('Win rate', wave(28, 6, 12, 0.4, 41))], { format: 'percent', span: 8 }),
  donut('Lost reasons', [{ label: 'Price', value: 38 }, { label: 'Timing', value: 24 }, { label: 'Competitor', value: 21 }, { label: 'No decision', value: 17 }], { format: 'percent', span: 4 }),
  { type: 'funnel', span: 6, title: 'Conversion funnel', stages: [{ label: 'Visitors', value: 18400 }, { label: 'Leads', value: 2310 }, { label: 'Qualified', value: 840 }, { label: 'Proposals', value: 310 }, { label: 'Won', value: 118 }] },
  { type: 'heatmap', span: 6, title: 'Best time to call', rows: DAYS.slice(0, 5), cols: ['9', '10', '11', '12', '13', '14', '15', '16', '17'], values: DAYS.slice(0, 5).map((_, i) => Array.from({ length: 9 }, (_, j) => Math.round(20 + 60 * Math.abs(Math.sin((i + 1) * (j + 2) / 5))))) }
], { subtitle: 'Patterns found in your data' });

const roles = () => page('roles', 'Roles', 'shield', [
  table('Roles & permissions', [{ key: 'role', label: 'Role', type: 'strong' }, { key: 'members', label: 'Members', type: 'number' }, { key: 'orders', label: 'Orders' }, { key: 'products', label: 'Products' }, { key: 'refunds', label: 'Refunds' }, { key: 'status', label: 'Status', type: 'badge' }],
    [['Owner', 1, 'Full', 'Full', 'Approve', 'Active'], ['Admin', 3, 'Full', 'Full', 'Approve', 'Active'], ['Fulfilment', 8, 'Edit', 'View', 'Request', 'Active'], ['Support', 6, 'View', 'View', 'Request', 'Active'], ['Finance', 2, 'View', 'None', 'Approve', 'Active'], ['Contractor', 4, 'View', 'None', 'None', 'Pending']].map(([role, members, o, pr, r, st]) => ({ role, members, orders: o, products: pr, refunds: r, status: st }))),
  list('Recent access changes', ['Invited ' + p(7) + ' as Support', p(3) + ' moved to Admin', 'Contractor access expires in 5 days'].map((t, i) => ({ title: t, meta: ['1h', 'Yesterday', 'Mon'][i], icon: 'shield' })), { span: 12, variant: 'feed' })
], { subtitle: 'Who can do what', actions: [{ label: 'Invite member' }, { label: 'New role' }] });

const support = () => page('support', 'Support', 'message', [
  kpi('Open tickets', 34, { icon: 'inbox', delta: -8, invert: true }), kpi('First reply', 42, { unit: 'min', icon: 'clock', delta: -12, invert: true }), kpi('CSAT', 94.2, { format: 'percent', icon: 'heart', delta: 1.4 }), kpi('Resolved today', 61, { icon: 'check', delta: 9 }),
  table('Tickets', [{ key: 'id', label: 'Ticket', type: 'mono' }, { key: 'customer', label: 'Customer', type: 'person' }, { key: 'subject', label: 'Subject' }, { key: 'priority', label: 'Priority', type: 'badge' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'age', label: 'Age' }],
    Array.from({ length: 8 }, (_, i) => ({ id: 'T-' + (5520 + i), customer: p(i + 3), subject: ['Where is my order?', 'Wrong size delivered', 'Refund not received', 'Discount code fails', 'Change delivery address', 'Item arrived damaged', 'Invoice copy needed', 'Account login issue'][i], priority: ['High', 'Medium', 'High', 'Low', 'Medium', 'High', 'Low', 'Medium'][i], status: ['Open', 'Pending', 'Open', 'Resolved', 'Open', 'Pending', 'Resolved', 'Open'][i], age: ['12m', '1h', '3h', '5h', '1d', '1d', '2d', '3d'][i] })), { searchable: true, badges: { High: 'bad', Medium: 'warn', Low: 'good', Open: 'warn', Resolved: 'good' } })
], { subtitle: 'Customer tickets', actions: [{ label: 'New ticket' }] });

const reviews = () => page('reviews', 'Reviews', 'heart', [
  kpi('Average rating', 4.6, { icon: 'heart', delta: 2.1, span: 4 }), kpi('New reviews', 128, { icon: 'message', delta: 14, span: 4 }), kpi('Replied', 86, { format: 'percent', icon: 'check', delta: 6, span: 4 }),
  bar('Ratings', ['1★', '2★', '3★', '4★', '5★'], [s('Reviews', [6, 9, 31, 210, 486])], { span: 5 }),
  list('Latest reviews', PRODUCTS.slice(0, 5).map((pr, i) => ({ title: pr, subtitle: ['“Fits perfectly, great fabric.”', '“Makes the best coffee.”', '“Comfy from day one.”', '“A little thin but warm.”', '“Bright and compact.”'][i], badge: ['5★', '5★', '4★', '3★', '5★'][i], meta: p(i + 2) })), { span: 7 })
], { subtitle: 'What customers say' });

const shipping = () => page('shipping', 'Shipping', 'truck', [
  { type: 'stats', span: 12, items: [{ label: 'To pack', value: 23, icon: 'box' }, { label: 'In transit', value: 112, icon: 'truck' }, { label: 'Delivered today', value: 64, icon: 'check' }, { label: 'Delayed', value: 4, icon: 'bell' }] },
  prog('Carrier on-time rate', ['Swift Post', 'Northline', 'Parcel Pro', 'Local courier'].map((l, i) => ({ label: l, value: [97, 92, 88, 99][i] })), { span: 5, format: 'percent' }),
  table('Shipments', [{ key: 'id', label: 'Order', type: 'mono' }, { key: 'customer', label: 'Customer', type: 'person' }, { key: 'carrier', label: 'Carrier' }, { key: 'eta', label: 'ETA' }, { key: 'status', label: 'Status', type: 'badge' }],
    Array.from({ length: 6 }, (_, i) => ({ id: '#' + (10482 + i * 7), customer: p(i + 4), carrier: ['Swift Post', 'Northline', 'Parcel Pro', 'Local courier'][i % 4], eta: ['Today', 'Tomorrow', 'Dec 09', 'Today', 'Dec 10', 'Delayed'][i], status: ['In transit', 'Packed', 'In transit', 'Delivered', 'Packed', 'Delayed'][i] })), { span: 7, badges: { Delayed: 'bad', Delivered: 'good' } })
], { subtitle: 'Fulfilment and carriers' });

const marketing = () => page('marketing', 'Marketing', 'sparkle', [
  kpi('Store visits', 48210, { icon: 'globe', delta: 11 }), kpi('Conversion', 3.4, { format: 'percent', icon: 'target', delta: 0.4 }), kpi('Email revenue', 12840, { format: 'currency', icon: 'mail', delta: 7.5 }), kpi('Active codes', 6, { icon: 'tag' }),
  line('Traffic by source', MONTHS.slice(6), [s('Organic', [12, 14, 15, 17, 19, 22].map((x) => x * 1000)), s('Social', [6, 7, 9, 8, 11, 13].map((x) => x * 1000)), s('Email', [3, 4, 4, 5, 6, 7].map((x) => x * 1000))], { span: 8 }),
  list('Campaigns', ['Winter sale', 'New arrivals', 'Gift guide', 'Loyalty points x2'].map((t, i) => ({ title: t, subtitle: ['Email · 12k sent', 'Social · 3 posts', 'Email · scheduled', 'Store banner'][i], badge: ['Active', 'Active', 'Scheduled', 'Draft'][i] })), { span: 4 })
], { subtitle: 'Campaigns and traffic', actions: [{ label: 'New campaign' }] });

const cards = () => page('cards', 'Cards', 'card', [
  { type: 'bankcard', span: 4, label: 'Team card · Sales', balance: 12400, last4: '2210', holder: 'CLINTON BONIFACE', expiry: '06/29', network: 'VISA' },
  { type: 'bankcard', span: 4, label: 'Virtual · Software', balance: 3800, last4: '7730', holder: 'TECHDSOLUTION LTD', expiry: '01/28', network: 'MC', color: '#0e9f6e' },
  prog('Card limits', [{ label: 'Sales team', value: 7600, max: 20000 }, { label: 'Software', value: 4200, max: 6000 }, { label: 'Travel', value: 5100, max: 5000, meta: 'Over limit' }], { format: 'currency', span: 4 }),
  table('Card transactions', txnCols, txns(8), { searchable: true })
], { subtitle: 'Physical and virtual cards', actions: [{ label: 'New card' }] });

const transfers = () => page('transfers', 'Transfers', 'transfer', [
  { type: 'actions', span: 4, title: 'Send to', items: PEOPLE.slice(0, 6).map((n) => ({ label: n.split(' ')[0], icon: 'user', toast: 'Transfer to ' + n + ' started' })) },
  bar('Money in vs out', MONTHS.slice(6), [s('In', [62, 71, 66, 80, 84, 96].map((x) => x * 1000)), s('Out', [41, 45, 52, 47, 55, 58].map((x) => x * 1000))], { format: 'currency', span: 8 }),
  table('Transfers', [{ key: 'to', label: 'Recipient', type: 'person' }, { key: 'ref', label: 'Reference' }, { key: 'date', label: 'Date' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'amount', label: 'Amount', type: 'money' }],
    Array.from({ length: 7 }, (_, i) => ({ to: p(i + 2), ref: ['Invoice INV-204' + i, 'Payroll Dec', 'Supplier', 'Refund', 'Contractor', 'Rent', 'Bonus'][i], date: ['Dec 07', 'Dec 06', 'Dec 05', 'Dec 05', 'Dec 03', 'Dec 01', 'Nov 29'][i], status: ['Completed', 'Completed', 'Pending', 'Completed', 'Scheduled', 'Completed', 'Completed'][i], amount: [4200, 18400, 2150, 89, 3200, 6500, 1000][i] })), { searchable: true })
], { subtitle: 'Send and receive money', actions: [{ label: 'New transfer', icon: 'transfer' }] });

const goals = () => page('goals', 'Goals', 'target', [
  prog('Savings goals', [{ label: 'Tax reserve', value: 38000, max: 50000 }, { label: 'New office', value: 21000, max: 80000 }, { label: 'Emergency fund', value: 42000, max: 45000 }], { format: 'currency', span: 6, multicolor: true }),
  { type: 'gauge', span: 3, title: 'Sales target', value: 78, max: 100, format: 'percent', caption: '$468k of $600k' }, { type: 'gauge', span: 3, title: 'Budget used', value: 64, max: 100, format: 'percent', caption: 'Q4 budget' },
  list('Leaderboard', PEOPLE.slice(0, 6).map((n, i) => ({ title: n, subtitle: [132, 118, 104, 96, 88, 81][i] + '% of quota', value: [184200, 162900, 143700, 132400, 121000, 111800][i] })), { format: 'currency', ranked: true, span: 12 })
], { subtitle: 'Targets and progress' });

const time = () => page('time', 'Time', 'clock', [
  { type: 'timer', span: 4, title: 'Tracking now', project: 'Brightline rebrand', task: 'Logo explorations', seconds: 4012 },
  bar('Hours this week', DAYS, [s('Billable', [6.5, 7.2, 5.8, 7.9, 6.1, 1.2, 0]), s('Internal', [1.2, 0.8, 1.6, 0.5, 1.4, 0, 0])], { span: 8, stacked: true }),
  table('Time entries', [{ key: 'task', label: 'Task', type: 'strong' }, { key: 'project', label: 'Project' }, { key: 'person', label: 'Person', type: 'person' }, { key: 'date', label: 'Date' }, { key: 'hours', label: 'Hours', type: 'number' }],
    Array.from({ length: 7 }, (_, i) => ({ task: ['Logo explorations', 'Client call', 'Wireframes', 'Copy review', 'Moodboard', 'Dev handoff', 'Invoice prep'][i], project: c(i), person: p(i), date: ['Today', 'Today', 'Dec 06', 'Dec 06', 'Dec 05', 'Dec 04', 'Dec 04'][i], hours: [1.1, 0.5, 3.2, 1, 2.4, 1.5, 0.7][i] })), { searchable: true })
], { subtitle: 'Hours across projects', actions: [{ label: 'Log time', icon: 'clock' }, { label: 'Export CSV', icon: 'download' }] });

const files = () => page('files', 'Files', 'file', [
  { type: 'gallery', span: 12, title: 'Recent files', items: ['Q4 deck', 'Brand kit', 'Contract template', 'Product shots', 'Pricing sheet', 'Roadmap'].map((t, i) => ({ title: t, subtitle: ['PDF · 4.2 MB', 'ZIP · 18 MB', 'DOCX · 220 KB', 'Folder · 48 items', 'XLSX · 96 KB', 'PDF · 1.1 MB'][i] })) }
], { subtitle: 'Shared documents', actions: [{ label: 'Upload file', icon: 'download' }] });

/* ------------------------------------------------------------ per-version parity */
const insertBeforeSettings = (v, extra) => {
  const ps = v.content.pages, i = ps.findIndex((x) => x.id === 'settings');
  ps.splice(i < 0 ? ps.length : i, 0, ...extra.filter((e) => !ps.some((x) => x.id === e.id)));
};
const ORDER_FEED = Array.from({ length: 8 }, (_, i) => ({ title: 'Order #' + (10540 + i * 3) + ' · ' + PRODUCTS[(i + 3) % 10], subtitle: p(i + 6) + ' · ' + ['Paid', 'Paid', 'Pending', 'Paid'][i % 4], value: [64, 129, 42, 188, 28, 74, 240, 16][i], format: 'currency', icon: 'cart' }));
const ACTIVITY_FEED = feed(6).map((x) => ({ ...x }));

const PARITY = {
  'dashboard-v64': { pages: [cards(), transfers(), goals()], features: { palettes: undefined } },
  'dashboard-v63': { pages: [time()], features: { countUp: 'odometer', intro: { subtitle: 'Studio operations' } } },
  'dashboard-v62': { features: { intro: { subtitle: 'Property & maintenance' } } },
  'dashboard-v60': { pages: [quotes(), automations()], features: { countUp: 'odometer' } },
  'glassy-dashboard-v24': { features: { countUp: 'odometer' } },
  'glassy-dashboard-v31': { pages: [companies()] },
  'glassy-dashboard-v30': { pages: [companies()] },
  'admin-dashboard-v20': { pages: [reviews(), shipping(), marketing()], live: { page: 0, titleMatch: /order|feed/i, items: ORDER_FEED } },
  'admin-dashboard-v15': { pages: [roles(), support()], live: { page: 0, titleMatch: /activity/i, items: ACTIVITY_FEED } },
  'dashboard-v40': { pages: [quotes(), automations(), insights()] },
  'admin-dashboard-v25': { pages: [automations(), insights(), quotes()] },
  'skeuomorphism-crm-dashboard': { replace: { invoices: quotes(), team: companies() } },
  'crm-dashboard-v2': { features: { entrance: true } },
  'admin-dashboard-v2': { features: { entrance: true, countUp: true } },
  '3d-dashboard': { }
};

export function applyParity(all) {
  for (const v of all) {
    const rule = PARITY[v.meta.id]; if (!rule || v.meta.rebuilt) continue;
    if (rule.replace) v.content.pages = v.content.pages.map((pg) => (rule.replace[pg.id] ? rule.replace[pg.id] : pg));
    if (rule.pages) insertBeforeSettings(v, rule.pages);
    if (rule.features) for (const [k, val] of Object.entries(rule.features)) { if (val === undefined) continue; v.content.features[k] = val; }
    if (rule.live) {
      const pg = v.content.pages[rule.live.page];
      const w = pg.widgets.find((x) => x.type === 'list' && rule.live.titleMatch.test(x.title || '')) || pg.widgets.find((x) => x.type === 'list');
      if (w) { w.live = rule.live.items; w.liveInterval = 4500; }
    }
  }
  return all;
}
