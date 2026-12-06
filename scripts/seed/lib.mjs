// Authoring helpers used to generate the starter content.json for every version.
// The generated JSON files are the source of truth; edit those (or a CMS) afterwards.

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];
export const TODAY = '2026-12-07';

// deterministic pseudo-random
let seed = 7;
export function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
export function reseed(s) { seed = s; }
export function wave(base, amp, n = 12, trend = 0, s) {
  if (s != null) reseed(s);
  return Array.from({ length: n }, (_, i) => Math.round(base + trend * i + Math.sin(i * 0.9 + rnd() * 2) * amp * 0.6 + (rnd() - 0.5) * amp * 0.8));
}

export const PEOPLE = ['Maya Okafor', 'Leo Brandt', 'Priya Raman', 'Tomás Ruiz', 'Hana Sato', 'Noah Fischer', 'Amara Diallo', 'Ivan Petrov', 'Sofia Marin', 'Ethan Clarke', 'Zara Haddad', 'Kenji Mori', 'Lucia Romano', 'Omar Haidari', 'Grace Lin', 'Felix Weber'];
export const COMPANIES = ['Brightline Labs', 'Kestrel Foods', 'Halden Group', 'Northpeak Media', 'Verde Logistics', 'Quillstone', 'Atlas Dental', 'Bluefin Studio', 'Cobalt Energy', 'Marigold Retail', 'Pinewood Health', 'Sable Motors'];
export const p = (i) => PEOPLE[i % PEOPLE.length];
export const c = (i) => COMPANIES[i % COMPANIES.length];

/* ---------------------------------------------------------- widget shorthands */
export const kpi = (label, value, o = {}) => ({ type: 'kpi', span: 3, label, value, ...o });
export const line = (title, labels, series, o = {}) => ({ type: 'line', span: 8, title, labels, series, ...o });
export const bar = (title, labels, series, o = {}) => ({ type: 'bar', span: 6, title, labels, series, ...o });
export const donut = (title, items, o = {}) => ({ type: 'donut', span: 4, title, items, ...o });
export const list = (title, items, o = {}) => ({ type: 'list', span: 4, title, items, ...o });
export const table = (title, columns, rows, o = {}) => ({ type: 'table', span: 12, title, columns, rows, ...o });
export const prog = (title, items, o = {}) => ({ type: 'progress', span: 4, title, items, ...o });
export const s = (name, data, o = {}) => ({ name, data, ...o });
export const page = (id, title, icon, widgets, o = {}) => ({ id, title, icon, widgets, ...o });

/* ---------------------------------------------------------- reusable data */
export const deals = (n = 6, off = 0) => Array.from({ length: n }, (_, i) => ({
  deal: ['Platform renewal', 'Annual license', 'Pilot expansion', 'Onboarding package', 'Enterprise seats', 'Data migration', 'Support upgrade', 'Multi-site rollout'][(i + off) % 8],
  company: c(i + off), owner: p(i + off), value: [48200, 12500, 86400, 9800, 132000, 27400, 15800, 64300][(i + off) % 8],
  stage: ['Won', 'Negotiation', 'Proposal', 'Won', 'Lost', 'Qualified', 'Negotiation', 'Won'][(i + off) % 8], close: ['Dec 12', 'Dec 18', 'Jan 06', 'Dec 09', 'Nov 28', 'Jan 14', 'Dec 22', 'Dec 03'][(i + off) % 8]
}));
export const dealCols = [{ key: 'deal', label: 'Deal', type: 'strong' }, { key: 'company', label: 'Company' }, { key: 'owner', label: 'Owner', type: 'person' }, { key: 'stage', label: 'Stage', type: 'badge' }, { key: 'close', label: 'Close' }, { key: 'value', label: 'Value', type: 'money' }];

export function pipelineCols(o = {}) {
  const stages = o.stages || ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won'];
  const titles = ['Website revamp', 'Fleet tracking', 'POS hardware', 'Annual audit', 'Clinic software', 'Brand refresh', 'Cloud backup', 'Loyalty app', 'Solar install', 'Warehouse WMS', 'Payroll setup', 'Training program'];
  let k = 0;
  return stages.map((st, si) => ({ title: st, cards: Array.from({ length: si === stages.length - 1 ? 2 : 3 - (si % 2) }, () => { const i = k++; return { title: titles[i % titles.length], subtitle: c(i + 2), value: [12000, 8400, 26500, 4200, 61000, 17800, 9300, 33000, 74000, 21000, 6600, 14500][i % 12], owner: p(i + 3), due: ['Dec 9', 'Dec 12', 'Dec 15', 'Dec 19', 'Jan 4', 'Jan 9'][i % 6], tags: i % 3 === 0 ? ['Hot'] : i % 4 === 1 ? ['Renewal'] : undefined }; }) }));
}
export const kanban = (title, o = {}) => ({ type: 'kanban', span: 12, title, subtitle: 'Drag cards between columns', columns: o.columns || pipelineCols(o), format: o.format });

export const contacts = (n = 8) => Array.from({ length: n }, (_, i) => ({ name: p(i), company: c(i), email: p(i).toLowerCase().replace(/[^a-z]+/g, '.') + '@example.com', status: ['Active', 'Lead', 'Active', 'Away', 'Lead', 'Active', 'Churned', 'Active'][i % 8], value: [24000, 8000, 52000, 3100, 12800, 41000, 0, 18500][i % 8], last: ['2h ago', 'Yesterday', '3d ago', 'Today', '1w ago', 'Today', '2mo ago', '4d ago'][i % 8] }));
export const contactCols = [{ key: 'name', label: 'Name', type: 'person' }, { key: 'company', label: 'Company' }, { key: 'email', label: 'Email' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'last', label: 'Last touch' }, { key: 'value', label: 'Lifetime value', type: 'money' }];

export const invoices = (n = 7) => Array.from({ length: n }, (_, i) => ({ id: 'INV-' + (2041 + i), client: c(i + 1), issued: ['Nov 02', 'Nov 09', 'Nov 15', 'Nov 21', 'Nov 28', 'Dec 01', 'Dec 04'][i % 7], due: ['Dec 02', 'Dec 09', 'Dec 15', 'Dec 21', 'Dec 28', 'Dec 31', 'Jan 03'][i % 7], amount: [4200, 1890, 12750, 640, 8300, 2275, 15400][i % 7], status: ['Paid', 'Paid', 'Overdue', 'Pending', 'Paid', 'Draft', 'Pending'][i % 7] }));
export const invoiceCols = [{ key: 'id', label: 'Invoice', type: 'mono' }, { key: 'client', label: 'Client' }, { key: 'issued', label: 'Issued' }, { key: 'due', label: 'Due' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'amount', label: 'Amount', type: 'money' }];

export const PRODUCTS = ['Linen overshirt', 'Ceramic pour-over', 'Trail runner 2', 'Wool beanie', 'Desk lamp mini', 'Canvas tote', 'Bamboo cutlery set', 'Weekender bag', 'Glass water bottle', 'Merino socks (3)'];
export const orders = (n = 8) => Array.from({ length: n }, (_, i) => ({ id: '#' + (10482 + i * 7), customer: p(i + 4), product: PRODUCTS[i % 10], date: ['Dec 07', 'Dec 07', 'Dec 06', 'Dec 06', 'Dec 05', 'Dec 05', 'Dec 04', 'Dec 04'][i % 8], total: [128, 46, 189, 32, 74, 28, 22, 240][i % 8], status: ['Processing', 'Delivered', 'Pending', 'Delivered', 'Refunded', 'Delivered', 'Processing', 'Cancelled'][i % 8] }));
export const orderCols = [{ key: 'id', label: 'Order', type: 'mono' }, { key: 'customer', label: 'Customer', type: 'person' }, { key: 'product', label: 'Product' }, { key: 'date', label: 'Date' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'total', label: 'Total', type: 'money' }];
export const products = (n = 8) => Array.from({ length: n }, (_, i) => ({ name: PRODUCTS[i % 10], sku: 'SKU-' + (3100 + i * 13), category: ['Apparel', 'Kitchen', 'Footwear', 'Apparel', 'Home', 'Bags', 'Kitchen', 'Bags'][i % 8], stock: [124, 18, 0, 342, 57, 9, 210, 33][i % 8], price: [68, 42, 129, 24, 59, 19, 16, 148][i % 8], status: ['In stock', 'Low stock', 'Out of stock', 'In stock', 'In stock', 'Low stock', 'In stock', 'In stock'][i % 8] }));
export const productCols = [{ key: 'name', label: 'Product', type: 'strong' }, { key: 'sku', label: 'SKU', type: 'mono' }, { key: 'category', label: 'Category' }, { key: 'stock', label: 'Stock', type: 'number' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'price', label: 'Price', type: 'money' }];

export const txns = (n = 7) => Array.from({ length: n }, (_, i) => ({ title: ['Grocery market', 'Salary', 'Streaming plan', 'Coffee corner', 'Electric bill', 'Freelance payout', 'Airline ticket', 'Gym membership'][i % 8], subtitle: ['Food · Card 4821', 'Income · Transfer', 'Subscriptions', 'Food · Card 4821', 'Utilities', 'Income · Transfer', 'Travel', 'Health'][i % 8], value: [-84.2, 5400, -15.99, -6.5, -112.4, 1250, -389, -45][i % 8], meta: ['Today', 'Dec 05', 'Dec 04', 'Dec 04', 'Dec 03', 'Dec 02', 'Nov 30', 'Nov 29'][i % 8], icon: ['cart', 'wallet', 'play', 'gift', 'zap', 'briefcase', 'globe', 'heart'][i % 8], format: 'currency' }));
export const txnCols = [{ key: 'title', label: 'Description', type: 'strong' }, { key: 'subtitle', label: 'Category' }, { key: 'meta', label: 'Date' }, { key: 'value', label: 'Amount', type: 'money' }];

export const team = (n = 6) => Array.from({ length: n }, (_, i) => ({ title: p(i), subtitle: ['Product designer', 'Frontend engineer', 'Account executive', 'Data analyst', 'Support lead', 'Project manager', 'Backend engineer', 'Marketing lead'][i % 8], badge: ['Online', 'Away', 'Online', 'Online', 'Away', 'Online', 'Online', 'Away'][i % 8] }));
export const feed = (n = 5) => Array.from({ length: n }, (_, i) => ({ title: [p(i) + ' closed a deal', p(i + 1) + ' commented on Q4 plan', 'New lead from website', p(i + 2) + ' uploaded 3 files', 'Invoice INV-2043 is overdue', p(i + 3) + ' joined the team'][i % 6], subtitle: [c(i) + ' · ' + '$48,200', '“Let’s align on targets Friday”', c(i + 4) + ' requested a demo', 'Brand guidelines v2', 'Reminder sent to ' + c(i + 2), 'Welcome aboard'][i % 6], meta: ['5m', '22m', '1h', '3h', '5h', '1d'][i % 6], icon: ['trophy', 'message', 'zap', 'file', 'bell', 'users'][i % 6] }));
export const messages = (n = 6) => Array.from({ length: n }, (_, i) => ({ title: p(i + 5), subtitle: ['Can we move our call to Thursday?', 'Signed contract attached', 'Quick question about the invoice', 'Thanks for the walkthrough today!', 'Updated the forecast sheet', 'Are the new mockups ready?'][i % 6], meta: ['9:41', '9:12', 'Yesterday', 'Yesterday', 'Mon', 'Sun'][i % 6], unread: i < 2 }));
export const events = (month = '2026-12') => [3, 7, 9, 12, 15, 18, 22, 28].map((d, i) => ({ date: month + '-' + String(d).padStart(2, '0'), title: ['Team sync', 'Client demo', 'Design review', 'Quarterly review', 'Launch day', 'Board meeting', 'Holiday party', 'Year-end close'][i], time: ['10:00', '14:30', '11:00', '09:00', 'All day', '16:00', '18:00', '12:00'][i] }));
export const agenda = (o = 0) => [['09:00', 'Stand-up', 'Daily sync · 15 min'], ['10:30', 'Discovery call', c(o + 1)], ['13:00', 'Lunch & learn', 'Pricing strategy'], ['15:00', 'Contract review', c(o + 3)], ['17:30', 'Wrap-up notes', 'Personal']].map(([time, title, subtitle], i) => ({ time, title, subtitle, people: i % 2 ? [p(i + o), p(i + o + 2)] : undefined }));
export const tasks = (o = 0) => ['Send proposal to ' + c(o + 2), 'Prepare Q1 forecast', 'Follow up with ' + p(o + 4), 'Review onboarding flow', 'Update pricing page copy', 'Book venue for offsite'].map((title, i) => ({ title, done: i === 1 || i === 4, tag: ['Sales', 'Finance', 'Sales', 'Product', 'Marketing', 'Ops'][i], due: ['Today', 'Done', 'Tomorrow', 'Fri', 'Done', 'Next wk'][i] }));
export const notifications = [{ title: 'New deal assigned to you', time: '2 min ago', from: p(2) }, { title: 'Invoice INV-2043 is overdue', time: '1 h ago', from: 'Billing' }, { title: p(5) + ' mentioned you', time: '3 h ago', from: p(5) }];

/* ---------------------------------------------------------- reusable pages */
export const P = {
  pipeline: (o = {}) => page('pipeline', o.title || 'Pipeline', 'kanban', [
    kpi('Open pipeline', o.open || 412800, { format: 'currency', icon: 'briefcase', delta: 8.4 }), kpi('Weighted', o.weighted || 186300, { format: 'currency', icon: 'target', delta: 5.1 }), kpi('Avg deal size', 18400, { format: 'currency', icon: 'tag', delta: -2.3 }), kpi('Win rate', 31.5, { format: 'percent', icon: 'trophy', delta: 3.2 }),
    kanban('Deal board', o)], { subtitle: 'Move deals through stages', actions: [{ label: 'New deal' }], badge: o.badge }),
  contacts: (o = {}) => page('contacts', o.title || 'Contacts', 'users', [table(o.title || 'All contacts', contactCols, contacts(10), { searchable: true })], { subtitle: '10 people · 8 companies', actions: [{ label: 'Add contact' }, { label: 'Import CSV', icon: 'download' }] }),
  invoices: (o = {}) => page('invoices', 'Invoices', 'invoice', [
    kpi('Outstanding', 30425, { format: 'currency', icon: 'clock', span: 4 }), kpi('Paid this month', 42890, { format: 'currency', icon: 'check', delta: 12, span: 4 }), kpi('Overdue', 12750, { format: 'currency', icon: 'bell', delta: 4, invert: true, span: 4 }),
    table('Recent invoices', invoiceCols, invoices(7), { searchable: true })], { subtitle: 'Billing and payments', actions: [{ label: 'New invoice' }, { label: 'Export CSV', icon: 'download', toast: 'invoices.csv exported' }] }),
  orders: (o = {}) => page('orders', 'Orders', 'cart', [
    { type: 'stats', span: 12, items: [{ label: 'New', value: 48, icon: 'plus' }, { label: 'Processing', value: 23, icon: 'clock' }, { label: 'Shipped', value: 112, icon: 'truck' }, { label: 'Refunds', value: 3, icon: 'undo' }] },
    table('All orders', orderCols, orders(10), { searchable: true })], { subtitle: 'Track fulfilment', badge: o.badge || '12' }),
  products: () => page('products', 'Products', 'box', [table('Catalog', productCols, products(10), { searchable: true })], { subtitle: '10 products', actions: [{ label: 'Add product' }] }),
  inbox: () => page('inbox', 'Inbox', 'inbox', [list('Messages', messages(8), { span: 5, variant: 'inbox' }), { type: 'chat', span: 7, title: p(5), subtitle: 'Online', messages: [{ text: 'Hi! Can we move our call to Thursday?' }, { text: 'Sure, does 2pm work for you?', me: true }, { text: 'Perfect. I’ll send the agenda.' }], suggestions: ['Sounds good', 'Send agenda', 'Reschedule'] }], { badge: '2' }),
  calendar: () => page('calendar', 'Calendar', 'calendar', [{ type: 'calendar', span: 5, title: 'December', today: TODAY, events: events(), upcoming: 4 }, { type: 'agenda', span: 7, title: 'Today', items: agenda() }]),
  team: () => page('team', 'Team', 'users', [list('Members', team(8), { span: 6 }), prog('Capacity this week', PEOPLE.slice(0, 5).map((n, i) => ({ label: n, value: [32, 38, 24, 40, 29][i], max: 40, format: 'number', meta: 'hours booked' })), { span: 6 })]),
  tasks: (o = 0) => page('tasks', 'Tasks', 'check', [{ type: 'checklist', span: 7, title: 'My tasks', subtitle: '2 of 6 done', items: tasks(o) }, { type: 'agenda', span: 5, title: 'Today', items: agenda(o) }]),
  reports: () => page('reports', 'Reports', 'chart', [
    bar('Revenue by quarter', ['Q1', 'Q2', 'Q3', 'Q4'], [s('2025', [182, 204, 221, 248].map((x) => x * 1000)), s('2026', [210, 236, 262, 301].map((x) => x * 1000))], { format: 'currency', span: 8 }),
    donut('Revenue by region', [{ label: 'North America', value: 48 }, { label: 'Europe', value: 31 }, { label: 'Asia Pacific', value: 15 }, { label: 'Other', value: 6 }], { format: 'percent', center: { label: 'Share', value: 100 } }),
    { type: 'heatmap', span: 12, title: 'Activity by hour', rows: DAYS, cols: ['8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18'], values: DAYS.map((_, i) => Array.from({ length: 11 }, (_, j) => Math.round((i < 5 ? 1 : 0.3) * (Math.sin(j / 2) + 1.4) * 10 + rnd() * 8))), legend: ['Fewer', 'More'] }]),
  settings: () => page('settings', 'Settings', 'settings', [{ type: 'settings', span: 7, title: 'Workspace', fields: [{ label: 'Workspace name', type: 'text', value: 'My workspace' }, { label: 'Currency', type: 'select', options: ['USD', 'EUR', 'GBP', 'NGN'], value: 'USD' }, { label: 'Email digests', help: 'Weekly summary every Monday', type: 'toggle', value: true }, { label: 'Two-factor sign-in', type: 'toggle', value: true }, { label: 'Compact tables', type: 'toggle', value: false }], save: 'Save changes' }, { type: 'profile', span: 5, name: p(0), role: 'Owner', stats: [{ label: 'Projects', value: 12 }, { label: 'Clients', value: 48 }, { label: 'Years', value: 4 }] }])
};

// Company branding used by every version (Jane's company). Paths are relative to versions/<id>/; standalone builds inline them.
export const BRAND = {
  name: 'TechDSolution',
  logo: '../../assets/brand/techdsolution-logo.png', logoDark: '../../assets/brand/techdsolution-logo-dark.png',
  logoMark: '../../assets/brand/techdsolution-mark.png', logoMarkDark: '../../assets/brand/techdsolution-mark-dark.png',
  favicon: '../../assets/brand/techdsolution-icon.png'
};
// Demo signed-in user shown in every version (keeps each version's role)
export const USER_NAME = 'Clinton Boniface';
// Interactive features every version gets (each version can override in its own features)
export const FEATURES = { commandPalette: true, themeToggle: true, customizer: true, sidebarCollapse: true, fullscreen: true, shortcuts: true, exportCsv: true, rowDetails: true, forms: true, entrance: true, live: true, sound: true, undo: true };

export function version(meta, content) {
  const user = { ...(content.user || {}), name: USER_NAME };
  const features = { ...FEATURES, ...(content.features || {}) };
  let out = { $schema: '../../docs/content.schema.json', version: meta.id, locale: 'en-US', currency: 'USD', notifications, ...content, brand: { ...BRAND }, user, features };
  // carry the company and demo-user names into widget text (card holders, sign-in copy, greetings)
  const oldUser = content.user && content.user.name, oldBrand = content.brand && content.brand.name;
  let json = JSON.stringify(out);
  const swap = (a, b) => { if (a) json = json.split(a).join(b); };
  if (oldUser && oldUser.length > 3) { swap(oldUser, USER_NAME); swap(oldUser.toUpperCase(), USER_NAME.toUpperCase()); }
  if (oldUser && oldUser.length > 3) swap(oldUser.split(' ')[0] + '’s', USER_NAME.split(' ')[0] + '’s');
  if (oldBrand) { swap(oldBrand.toUpperCase() + ' LTD', 'TECHDSOLUTION LTD'); swap('Sign in to ' + oldBrand, 'Sign in to TechDSolution'); swap('Welcome to ' + oldBrand, 'Welcome to TechDSolution'); }
  out = JSON.parse(json);
  return { meta, content: out };
}
