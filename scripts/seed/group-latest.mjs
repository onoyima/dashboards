// Newest "Dashboards" section: v64 → v26
import { MONTHS, DAYS, WEEKS, TODAY, wave, p, c, PEOPLE, kpi, line, bar, donut, list, table, prog, s, page, kanban, pipelineCols, deals, dealCols, txns, txnCols, team, feed, messages, events, agenda, tasks, orders, orderCols, products, productCols, invoices, invoiceCols, P, version } from './lib.mjs';

const SRC = (slug, name) => ({ name, url: 'https://codexrui.com/components/' + slug });

export default [
  // ---------------------------------------------------------------- dashboard-v64
  version({ id: 'dashboard-v64', order: 15, name: 'Prism', category: 'Finance + Sales', style: 'Clean light, colour-coded stat tiles, 4 switchable palettes', bestFor: 'Products that mix money movement and a sales pipeline: agencies, B2B SaaS back-offices, small-business finance + CRM in one app.', source: SRC('dashboard-v64', 'Dashboard v64') }, {
    brand: { name: 'Prism' }, user: { name: 'Ada Morgan', role: 'Founder' },
    theme: { preset: 'clean', accent: '#4f5bd5', accent2: '#8b5cf6', radius: 18 },
    layout: { nav: 'sidebar', navFooter: [{ label: 'Help center', icon: 'message' }] },
    features: { commandPalette: true, undo: true, dateRange: ['7D', '30D', '90D', '12M'], dateRangeDefault: 1, palettes: [{ name: 'Indigo', accent: '#4f5bd5', accent2: '#8b5cf6' }, { name: 'Emerald', accent: '#0e9f6e', accent2: '#14b8a6' }, { name: 'Sunset', accent: '#e8590c', accent2: '#e64980' }, { name: 'Graphite', accent: '#343a40', accent2: '#868e96' }] },
    pages: [
      page('overview', 'Overview', 'home', [
        kpi('Total balance', 284310.42, { format: 'currency', icon: 'wallet', delta: 6.2, trend: wave(60, 20, 12, 2, 3), color: '#4f5bd5', accent: true }),
        kpi('Monthly sales', 96420, { format: 'currency', icon: 'chart', delta: 12.4, trend: wave(40, 18, 12, 2, 5), color: '#0e9f6e', accent: true }),
        kpi('Spending', 38110, { format: 'currency', icon: 'card', delta: 3.1, invert: true, trend: wave(30, 10, 12, 0, 8), color: '#e8590c', accent: true }),
        kpi('Open deals', 37, { icon: 'briefcase', delta: 9, trend: wave(20, 8, 12, 1, 9), color: '#d6336c', accent: true }),
        line('Sales vs target', MONTHS, [s('Sales', wave(70, 20, 12, 3, 11).map((x) => x * 1000)), s('Target', MONTHS.map((_, i) => (75 + i * 2.5) * 1000), { dashed: true })], { format: 'currency', span: 8, tabs: ['Monthly', 'Quarterly'] }),
        prog('Spending limits', [{ label: 'Software', value: 4200, max: 6000, icon: 'zap' }, { label: 'Travel', value: 5100, max: 5000, icon: 'globe' }, { label: 'Marketing', value: 8800, max: 12000, icon: 'sparkle' }, { label: 'Office', value: 1450, max: 3000, icon: 'home' }], { format: 'currency', multicolor: true }),
        list('Top clients', COMPANIESLIST(5), { format: 'currency', ranked: true }),
        list('Quota leaderboard', PEOPLE.slice(0, 5).map((n, i) => ({ title: n, subtitle: ['132% of quota', '118% of quota', '104% of quota', '96% of quota', '81% of quota'][i], value: [184200, 162900, 143700, 132400, 111800][i] })), { format: 'currency', ranked: true }),
        donut('Lead sources', [{ label: 'Referral', value: 412 }, { label: 'Organic search', value: 356 }, { label: 'Paid ads', value: 214 }, { label: 'Events', value: 98 }], { center: { label: 'Leads', value: 1080 } })
      ], { greeting: 'Good morning, {name}', subtitle: 'Here’s how money and deals moved this month', actions: [{ label: 'New transfer', icon: 'transfer' }, { label: 'New deal', icon: 'plus' }] }),
      page('accounts', 'Accounts', 'wallet', [
        { type: 'bankcard', span: 4, label: 'Operating account', balance: 184310.42, last4: '4821', holder: 'PRISM LTD', expiry: '09/29', network: 'VISA', actions: [{ label: 'Send', icon: 'send' }, { label: 'Request', icon: 'download' }, { label: 'Top up', icon: 'plus' }] },
        { type: 'bankcard', span: 4, label: 'Reserve', balance: 100000, last4: '0917', holder: 'PRISM LTD', expiry: '02/28', network: 'MC', color: '#0e9f6e' },
        { type: 'actions', span: 4, title: 'Quick transfer', items: PEOPLE.slice(0, 4).map((n) => ({ label: n.split(' ')[0], icon: 'user', toast: 'Transfer to ' + n })) },
        table('Transactions', txnCols, txns(8), { searchable: true })], { subtitle: 'Balances and transfers' }),
      page('spending', 'Spending', 'pie', [
        donut('By category', [{ label: 'Payroll', value: 21400 }, { label: 'Marketing', value: 8800 }, { label: 'Software', value: 4200 }, { label: 'Travel', value: 5100 }, { label: 'Office', value: 1450 }], { format: 'currency', span: 5 }),
        bar('Daily spend', DAYS, [s('Spend', [1200, 1840, 960, 2210, 1730, 420, 310])], { format: 'currency', span: 7, highlight: 3 }),
        prog('Limits', [{ label: 'Software', value: 4200, max: 6000 }, { label: 'Travel', value: 5100, max: 5000, meta: 'Over limit by $100' }, { label: 'Marketing', value: 8800, max: 12000 }], { format: 'currency', span: 12 })]),
      page('pipeline', 'Pipeline', 'kanban', [
        kpi('Open pipeline', 412800, { format: 'currency', icon: 'briefcase', delta: 8.4 }), kpi('Won this month', 96420, { format: 'currency', icon: 'trophy', delta: 12 }), kpi('Avg cycle', 23, { unit: 'days', icon: 'clock', delta: -4, invert: true }), kpi('Win rate', 31.5, { format: 'percent', icon: 'target', delta: 3.2 }),
        kanban('Deals', { columns: pipelineCols().map((col, i, a) => (i === a.length - 1 ? { ...col, onDrop: 'Won! Draft invoice created for “{title}”' } : col)) })], { subtitle: 'Drop a deal on Won to draft its invoice', actions: [{ label: 'New deal' }], badge: '37' }),
      P.contacts({ title: 'Clients' }), P.team(), P.invoices(), P.calendar(), P.inbox(), P.reports(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v63
  version({ id: 'dashboard-v63', order: 16, name: 'Merlot', category: 'Agency / project operations', style: 'Burgundy glass, floating dock, rolling counters, timer pill', bestFor: 'Studios and agencies tracking projects, clients, invoices and billable time in one place.', source: SRC('dashboard-v63', 'Dashboard v63') }, {
    brand: { name: 'Merlot', mark: 'M' }, user: { name: 'Jules Navarro', role: 'Studio lead' },
    theme: { preset: 'glass', accent: '#9d1f45', accent2: '#e0607e', background: 'radial-gradient(at 10% 10%, #f6c9d4 0, transparent 45%), radial-gradient(at 90% 15%, #f3d9c8 0, transparent 40%), radial-gradient(at 50% 100%, #e6c2e8 0, transparent 50%), linear-gradient(160deg, #fbeef1, #f6eef4)' },
    layout: { nav: 'dock' },
    features: { commandPalette: true, undo: true, timer: { project: 'Brightline rebrand', task: 'Logo explorations', seconds: 4012 } },
    pages: [
      page('analytics', 'Analytics', 'analytics', [
        kpi('Billable hours', 1284, { icon: 'clock', delta: 7.5, trend: wave(30, 10, 10, 1, 21) }), kpi('Revenue', 148900, { format: 'currency', icon: 'wallet', delta: 11.2, trend: wave(30, 10, 10, 1, 22) }), kpi('Active projects', 18, { icon: 'folder', delta: 2 }), kpi('Utilisation', 82.4, { format: 'percent', icon: 'activity', delta: -1.4 }),
        line('Revenue trend', MONTHS, [s('Revenue', wave(110, 25, 12, 3, 23).map((x) => x * 1000))], { format: 'currency' }),
        donut('Time by client', [{ label: c(0), value: 312 }, { label: c(3), value: 266 }, { label: c(5), value: 190 }, { label: 'Internal', value: 120 }], { center: { label: 'Hours', value: 888 } }),
        list('Activity', feed(5), { variant: 'feed', span: 6 }), { type: 'timer', span: 6, title: 'Time tracker', project: 'Kestrel packaging', task: 'Dieline review', seconds: 1834 }
      ], { greeting: 'Welcome back, {name}', subtitle: 'Studio performance at a glance' }),
      page('projects', 'Projects', 'kanban', [kanban('Projects board', { columns: pipelineCols({ stages: ['Backlog', 'In progress', 'Review', 'Done'] }), format: 'currency' })], { actions: [{ label: 'New project' }] }),
      P.contacts({ title: 'Clients' }), P.invoices(), P.team(), P.calendar(), P.inbox(),
      page('media', 'Media', 'image', [{ type: 'gallery', span: 12, title: 'Recent uploads', cols: 4, items: ['Moodboard', 'Logo v3', 'Packaging', 'Hero shot', 'Social kit', 'Icon set', 'Brochure', 'Storyboard'].map((t, i) => ({ title: t, subtitle: c(i), icon: 'image', meta: (i + 1) * 2 + ' MB' })) }]),
      page('activity', 'Activity', 'activity', [list('Everything that happened', feed(6).concat(feed(4)), { span: 12, variant: 'feed' })]), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v62
  version({ id: 'dashboard-v62', order: 17, name: 'Workbench', category: 'Field service / repairs', style: 'Clean light with amber accent, comparison KPIs', bestFor: 'Service businesses: repair shops, maintenance teams, equipment rental, anything with jobs plus sales.', source: SRC('dashboard-v62', 'Dashboard v62') }, {
    brand: { name: 'Workbench' }, user: { name: 'Sam Keller', role: 'Operations' },
    theme: { preset: 'clean', accent: '#e67700', accent2: '#f59f00' },
    layout: { nav: 'sidebar' }, features: { commandPalette: true, undo: true },
    pages: [
      page('overview', 'Overview', 'home', [
        kpi('Total sales', 68240, { format: 'currency', icon: 'wallet', delta: 9.1, deltaLabel: 'vs last month' }), kpi('Repairs done', 214, { icon: 'tool', delta: 4.6, deltaLabel: 'vs last month' }), kpi('Costs', 21870, { format: 'currency', icon: 'card', delta: 2.2, invert: true, deltaLabel: 'vs last month' }), kpi('Avg ticket', 318, { format: 'currency', icon: 'tag', delta: -1.8, deltaLabel: 'vs last month' }),
        bar('Sales by weekday', DAYS, [s('This week', [8200, 9400, 7600, 11200, 12800, 6400, 2100]), s('Last week', [7400, 8800, 8100, 9900, 11600, 5900, 1800])], { format: 'currency', span: 8 }),
        donut('Cost breakdown', [{ label: 'Parts', value: 9800 }, { label: 'Labour', value: 7400 }, { label: 'Logistics', value: 2900 }, { label: 'Other', value: 1770 }], { format: 'currency' }),
        table('Latest deals', dealCols, deals(5), { span: 7 }),
        list('Repairs queue', ['Compressor swap', 'Brake service', 'Screen replacement', 'Boiler check', 'HVAC filter'].map((t, i) => ({ title: t, subtitle: c(i + 3) + ' · ' + p(i + 6), badge: ['In progress', 'Scheduled', 'Urgent', 'Done', 'Pending'][i], icon: 'tool' })), { span: 5 })
      ], { subtitle: 'Sales and repairs this month' }),
      page('maintenance', 'Maintenance', 'tool', [kanban('Maintenance board', { columns: pipelineCols({ stages: ['Reported', 'Diagnosed', 'In repair', 'QA', 'Returned'] }) })], { actions: [{ label: 'Log job' }] }),
      P.orders(), P.products(), P.contacts({ title: 'Customers' }), P.invoices(), P.calendar(), P.team(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- skeuomorphism-crm-dashboard
  version({ id: 'skeuomorphism-crm-dashboard', order: 18, name: 'Ledgerhouse', category: 'CRM', style: 'Skeuomorphic: leather sidebar, aluminium toolbar, paper cards, analog gauge, cork board', bestFor: 'CRMs with personality: boutique firms, law/accounting offices, anything that should feel tactile and classic.', source: SRC('skeuomorphism-crm-dashboard', 'Skeuomorphism CRM Dashboard') }, {
    brand: { name: 'Ledgerhouse', mark: 'L' }, user: { name: 'Eleanor Voss', role: 'Partner' },
    theme: { preset: 'skeuo', accent: '#2f6f4f', accent2: '#5a9a6e' }, layout: { nav: 'sidebar' }, features: { commandPalette: true, undo: true },
    pages: [
      page('desk', 'Desk', 'briefcase', [
        { type: 'gauge', span: 4, title: 'Quarterly quota', value: 72, max: 100, format: 'percent', caption: '$432k of $600k', ticks: true, needle: true },
        kpi('Pipeline', 512400, { format: 'currency', icon: 'briefcase', delta: 6.1, span: 4 }), kpi('Signed this quarter', 432000, { format: 'currency', icon: 'file', delta: 14.2, span: 4 }),
        line('Signed revenue', MONTHS, [s('Signed', wave(36, 12, 12, 1.2, 31).map((x) => x * 1000))], { format: 'currency', span: 8 }),
        { type: 'checklist', span: 4, title: 'Today’s ledger', subtitle: '2 of 6 done', items: tasks(2) },
        kanban('Cork board', { columns: pipelineCols({ stages: ['Prospects', 'Meetings', 'Proposals', 'Signed'] }) })
      ], { greeting: 'Good day, {name}' }),
      P.contacts({ title: 'Clients' }), P.pipeline(), P.calendar(), P.inbox(), P.invoices(), P.reports(), P.team(), P.tasks(2), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- admin-dashboard-v25
  version({ id: 'admin-dashboard-v25', order: 19, name: 'Orbit', category: 'CRM', style: 'Spatial glass, bottom navigation, quota dial', bestFor: 'Touch-friendly or tablet-first CRMs and sales apps; demos that need a futuristic feel.', source: SRC('admin-dashboard-v25', 'Admin Dashboard v25') }, {
    brand: { name: 'Orbit' }, user: { name: 'Rin Takeda', role: 'Sales lead' },
    theme: { preset: 'spatial', accent: '#5b8cff', accent2: '#a17bff' }, layout: { nav: 'bottom' }, features: { commandPalette: true, undo: true },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'gauge', span: 4, title: 'Quota', value: 84, max: 100, format: 'percent', caption: '$210k of $250k', items: [{ label: 'Days left', value: 24 }, { label: 'Deals', value: 11 }] },
        line('Bookings', WEEKS, [s('Bookings', wave(40, 14, 8, 2, 41).map((x) => x * 1000))], { format: 'currency', span: 8 }),
        list('Hot deals', deals(4).map((d) => ({ title: d.deal, subtitle: d.company, value: d.value, badge: d.stage })), { format: 'currency', span: 6 }),
        { type: 'agenda', span: 6, title: 'Today', items: agenda(1) }
      ], { greeting: 'Hi {name}' }),
      P.pipeline(), P.contacts(), P.inbox(), P.calendar(), P.tasks(1), P.reports(), P.team(), P.invoices(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v60
  version({ id: 'dashboard-v60', order: 20, name: 'Nimbus', category: 'All-in-one business suite', style: 'Glass panels, icon dock, rolling counters, ⌘K', bestFor: 'Big multi-module apps (16+ screens) such as ERPs, internal tools or all-in-one SaaS.', source: SRC('dashboard-v60', 'Dashboard v60') }, {
    brand: { name: 'Nimbus' }, user: { name: 'Iris Kowal', role: 'Admin' },
    theme: { preset: 'glass', accent: '#2563eb', accent2: '#06b6d4' }, layout: { nav: 'dock' }, features: { commandPalette: true, undo: true },
    pages: [
      page('dashboard', 'Dashboard', 'grid', [
        kpi('Revenue', 312400, { format: 'currency', icon: 'wallet', delta: 8.8, trend: wave(30, 10, 10, 1, 51) }), kpi('Customers', 4821, { icon: 'users', delta: 3.4, trend: wave(30, 10, 10, 1, 52) }), kpi('Orders', 1294, { icon: 'cart', delta: 5.9, trend: wave(30, 10, 10, 1, 53) }), kpi('NPS', 61, { icon: 'star', delta: 2 }),
        line('Revenue & costs', MONTHS, [s('Revenue', wave(250, 40, 12, 5, 54).map((x) => x * 1000)), s('Costs', wave(160, 20, 12, 2, 55).map((x) => x * 1000))], { format: 'currency' }),
        list('Notifications', feed(5), { variant: 'feed' })
      ], { greeting: 'Welcome, {name}' }),
      P.orders(), P.products(), P.contacts({ title: 'Customers' }), P.pipeline(), P.invoices(), P.team(), P.calendar(), P.inbox(), P.tasks(), P.reports(),
      page('files', 'Files', 'folder', [{ type: 'gallery', span: 12, title: 'Files', cols: 4, items: ['Q4 report.pdf', 'Brand kit.zip', 'Roadmap.key', 'Contracts', 'Invoices 2026', 'Photos', 'Exports', 'Templates'].map((t, i) => ({ title: t, subtitle: 'Updated ' + (i + 1) + 'd ago', icon: i > 2 ? 'folder' : 'file' })) }]),
      page('support', 'Support', 'message', [{ type: 'chat', span: 7, title: 'Support chat', messages: [{ text: 'Hi, my export is stuck at 90%.' }, { text: 'Thanks, checking now. Could you share the file name?', me: true }] }, list('Open tickets', ['Export stuck', 'Billing question', 'SSO setup', 'API limits'].map((t, i) => ({ title: t, subtitle: c(i), badge: ['Urgent', 'Pending', 'In progress', 'Pending'][i], icon: 'message' })), { span: 5 })]),
      P.settings()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v55
  version({ id: 'dashboard-v55', order: 21, name: 'Atlas', category: 'Executive analytics', style: 'Light, chart-dense, top tab navigation', bestFor: 'Reporting-heavy apps with many charts: exec dashboards, analytics portals, KPI reviews.', source: SRC('dashboard-v55', 'Dashboard v55') }, {
    brand: { name: 'Atlas' }, user: { name: 'Nadia Hale', role: 'COO' },
    theme: { preset: 'clean', accent: '#0f766e', accent2: '#0ea5e9' }, layout: { nav: 'topbar' }, features: { commandPalette: true, dateRange: ['Q1', 'Q2', 'Q3', 'Q4'], dateRangeDefault: 3 },
    pages: [
      page('overview', 'Overview', 'home', [
        kpi('Revenue', 2184000, { format: 'compactCurrency', icon: 'wallet', delta: 14.2, trend: wave(30, 10, 10, 1, 61) }), kpi('Projects', 64, { icon: 'folder', delta: 6 }), kpi('Response time', 1.8, { unit: 'h', icon: 'clock', delta: -12, invert: true }), kpi('Customers', 12408, { icon: 'users', delta: 4.1, trend: wave(30, 10, 10, 1, 62) }),
        prog('Project progress', ['Mobile app', 'Data platform', 'Website', 'Partner portal', 'Billing v2'].map((l, i) => ({ label: l, value: [82, 56, 94, 31, 67][i] }))),
        { type: 'gauge', span: 4, title: 'Avg response vs SLA', value: 1.8, max: 4, caption: 'hours · SLA 4h' },
        list('Customers by country', ['United States', 'Germany', 'Nigeria', 'Japan', 'Brazil'].map((t, i) => ({ title: t, value: [4210, 1980, 1460, 1220, 980][i], icon: 'globe' })), { format: 'compact' }),
        line('Revenue', MONTHS, [s('2026', wave(170, 30, 12, 4, 63).map((x) => x * 1000)), s('2025', wave(150, 25, 12, 3, 64).map((x) => x * 1000))], { format: 'currency', span: 8 }),
        { type: 'funnel', span: 4, title: 'Conversion', stages: [{ label: 'Visitors', value: 48200 }, { label: 'Sign-ups', value: 9800 }, { label: 'Trials', value: 3100 }, { label: 'Paid', value: 940 }] }
      ]),
      P.pipeline(), page('quotes', 'Quotes', 'file', [table('Quotes', invoiceCols, invoices(7).map((x) => ({ ...x, id: x.id.replace('INV', 'QUO'), status: ['Approved', 'Pending', 'Declined', 'Draft', 'Approved', 'Pending', 'Review'][+x.id.slice(-1) % 7] })), { searchable: true })]),
      P.calendar(), P.contacts(), P.team(), P.reports(), P.invoices(), P.inbox(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- admin-dashboard-v20
  version({ id: 'admin-dashboard-v20', order: 22, name: 'Doodle Shop', category: 'E-commerce admin', style: 'Hand-drawn sketch: wobbly borders, marker font, rough charts', bestFor: 'Friendly, playful store admins; creative brands, indie shops, kids/education commerce.', source: SRC('admin-dashboard-v20', 'Admin Dashboard v20') }, {
    brand: { name: 'Doodle Shop', mark: 'DS' }, user: { name: 'Pip Harlow', role: 'Shop owner' },
    theme: { preset: 'sketch', accent: '#e8590c', accent2: '#f59f00' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('home', 'Home', 'home', [
        kpi('Revenue today', 3482, { format: 'currency', icon: 'wallet', delta: 18 }), kpi('Orders', 64, { icon: 'cart', delta: 7 }), kpi('Visitors', 2910, { icon: 'users', delta: -3 }), kpi('Conversion', 2.2, { format: 'percent', icon: 'target', delta: 0.4 }),
        line('Sales this week', DAYS, [s('Sales', [2100, 2800, 2400, 3300, 3900, 4600, 3482])], { format: 'currency' }),
        { type: 'actions', span: 4, title: 'Quick actions', items: [{ label: 'Add product', icon: 'plus' }, { label: 'Discount', icon: 'tag' }, { label: 'Ship', icon: 'truck' }, { label: 'Refund', icon: 'undo' }] },
        list('Live orders', orders(5).map((o) => ({ title: o.customer + ' · ' + o.product, subtitle: o.id, value: o.total, badge: o.status })), { format: 'currency', span: 6 }),
        bar('Top categories', ['Apparel', 'Kitchen', 'Bags', 'Home', 'Footwear'], [s('Units', [182, 141, 96, 77, 54])], { span: 6 })
      ], { greeting: 'Hey {name}!' }),
      P.orders(), P.products(), P.contacts({ title: 'Customers' }),
      page('discounts', 'Discounts', 'tag', [table('Codes', [{ key: 'code', label: 'Code', type: 'mono' }, { key: 'off', label: 'Discount' }, { key: 'uses', label: 'Uses', type: 'number' }, { key: 'status', label: 'Status', type: 'badge' }], [{ code: 'WINTER20', off: '20%', uses: 412, status: 'Active' }, { code: 'FREESHIP', off: 'Free shipping', uses: 1290, status: 'Active' }, { code: 'VIP10', off: '10%', uses: 88, status: 'Scheduled' }, { code: 'FLASH50', off: '50%', uses: 300, status: 'Closed won' }])]),
      P.reports(), P.inbox(), P.calendar(), P.team(), P.invoices(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- admin-dashboard-v15
  version({ id: 'admin-dashboard-v15', order: 23, name: 'Console', category: 'E-commerce operations', style: 'Midnight dark console, channel breakdowns, approvals', bestFor: 'Multi-channel commerce ops: marketplaces, DTC brands with retail + online, fulfilment teams.', source: SRC('admin-dashboard-v15', 'Admin Dashboard v15') }, {
    brand: { name: 'Console' }, user: { name: 'Dev Patel', role: 'Ops manager' },
    theme: { preset: 'midnight', mode: 'dark', accent: '#7c5cff', accent2: '#22d3ee' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('overview', 'Overview', 'home', [
        kpi('Gross sales', 184200, { format: 'currency', icon: 'wallet', delta: 10.4, trend: wave(30, 10, 10, 1, 71) }), kpi('Net revenue', 152900, { format: 'currency', icon: 'chart', delta: 8.1, trend: wave(30, 10, 10, 1, 72) }), kpi('Fulfilment rate', 97.2, { format: 'percent', icon: 'truck', delta: 0.6 }), kpi('Pending approvals', 9, { icon: 'check', delta: -18, invert: true }),
        bar('Revenue by channel', MONTHS.slice(6), [s('Online store', [42, 46, 51, 49, 58, 64].map((x) => x * 1000)), s('Marketplace', [21, 24, 22, 27, 29, 33].map((x) => x * 1000)), s('Retail', [12, 11, 13, 14, 16, 21].map((x) => x * 1000))], { stacked: true, format: 'currency', span: 8 }),
        prog('Fulfilment', [{ label: 'Picked', value: 92 }, { label: 'Packed', value: 81 }, { label: 'Shipped', value: 74 }, { label: 'Delivered', value: 63 }]),
        list('Approvals', ['Refund #10489 · $189', 'Price change: Weekender bag', 'New supplier: Halden Group', 'Bulk discount 15%'].map((t, i) => ({ title: t, subtitle: 'Requested by ' + p(i + 2), badge: 'Pending', icon: 'check' })), { span: 6 }),
        list('Activity', feed(4), { variant: 'feed', span: 6 })
      ]),
      P.orders(), P.products(), P.contacts({ title: 'Customers' }), P.reports(), P.invoices(), P.team(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v40
  version({ id: 'dashboard-v40', order: 24, name: 'Closer', category: 'CRM', style: 'Clean light, green accent, won vs lost focus', bestFor: 'Classic B2B sales CRMs with 10+ modules: deals, contacts, companies, quotes, activities.', source: SRC('dashboard-v40', 'Dashboard v40') }, {
    brand: { name: 'Closer' }, user: { name: 'Marta Lindqvist', role: 'Head of sales' },
    theme: { preset: 'clean', accent: '#16a34a', accent2: '#22c55e' }, layout: { nav: 'sidebar' }, features: { commandPalette: true, undo: true },
    pages: [
      page('dashboard', 'Dashboard', 'home', [
        kpi('Pipeline value', 1284000, { format: 'compactCurrency', icon: 'briefcase', delta: 7.2, trend: wave(30, 10, 10, 1, 81) }), kpi('Revenue won', 412900, { format: 'currency', icon: 'trophy', delta: 15.6, trend: wave(30, 10, 10, 1, 82) }), kpi('Win rate', 34.8, { format: 'percent', icon: 'target', delta: 2.9 }), kpi('Deals closing', 23, { icon: 'clock', delta: 4 }),
        bar('Won vs lost', MONTHS.slice(4), [s('Won', [18, 22, 19, 25, 28, 24, 31, 33]), s('Lost', [12, 14, 15, 11, 13, 16, 12, 10])], { span: 8 }),
        donut('Deals by stage', [{ label: 'Qualified', value: 42 }, { label: 'Proposal', value: 27 }, { label: 'Negotiation', value: 15 }, { label: 'Closing', value: 9 }]),
        table('Recent deals', dealCols, deals(6))
      ], { greeting: 'Good morning, {name}' }),
      P.pipeline(), P.contacts(), page('companies', 'Companies', 'briefcase', [table('Companies', [{ key: 'name', label: 'Company', type: 'strong' }, { key: 'industry', label: 'Industry' }, { key: 'deals', label: 'Open deals', type: 'number' }, { key: 'value', label: 'Pipeline', type: 'money' }], ['Software', 'Food', 'Logistics', 'Media', 'Energy', 'Retail', 'Health', 'Auto'].map((ind, i) => ({ name: c(i), industry: ind, deals: (i * 3) % 7 + 1, value: (i + 2) * 14300 })), { searchable: true })]),
      P.tasks(3), P.calendar(), P.inbox(), P.invoices(), P.reports(), P.team(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v29
  version({ id: 'dashboard-v29', order: 25, name: 'Quota', category: 'Sales team', style: 'Soft warm light, quarter target hero, leaderboard', bestFor: 'Sales team homepages: rep dashboards, SDR tools, daily selling cockpits.', source: SRC('dashboard-v29', 'Dashboard v29') }, {
    brand: { name: 'Quota' }, user: { name: 'Ben Achebe', role: 'Account executive' },
    theme: { preset: 'soft', accent: '#ef4444', accent2: '#f97316' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('today', 'Today', 'home', [
        { type: 'hero', span: 8, eyebrow: 'Q4 target', title: '$186k of $240k booked', text: '78% of quarter target with 24 days to go. Three deals in negotiation would close the gap.', stats: [{ label: 'Booked', value: 186000, format: 'currency' }, { label: 'Pipeline', value: 412000, format: 'currency' }, { label: 'Calls today', value: 14 }], cta: { label: 'View pipeline' }, icon: 'target' },
        { type: 'gauge', span: 4, title: 'Target', value: 78, format: 'percent', caption: 'of quarterly goal' },
        bar('Pipeline by stage', ['Lead', 'Qualified', 'Demo', 'Proposal', 'Negotiation'], [s('Value', [92, 118, 84, 71, 47].map((x) => x * 1000))], { format: 'currency', span: 5, highlight: 4 }),
        list('Hot leads', PEOPLE.slice(4, 8).map((n, i) => ({ title: n, subtitle: c(i + 4), badge: ['Hot', 'Warm', 'Hot', 'New'][i] })), { span: 4 }),
        { type: 'agenda', span: 3, title: 'Agenda', items: agenda(2).slice(0, 4) },
        list('Leaderboard', PEOPLE.slice(0, 5).map((n, i) => ({ title: n, subtitle: ['Enterprise', 'Mid-market', 'SMB', 'Mid-market', 'SMB'][i], value: [212, 186, 171, 149, 120][i] * 1000 })), { format: 'currency', ranked: true, span: 12 })
      ], { greeting: 'Let’s close, {name}' }),
      P.pipeline(), P.contacts({ title: 'Leads' }), P.calendar(), P.tasks(2), P.reports()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v28
  version({ id: 'dashboard-v28', order: 26, name: 'Lender', category: 'Lending / fintech CRM', style: 'Clean with deep navy sidebar, portfolio donut, deal flow', bestFor: 'Lending, investment and brokerage back-offices: loan books, portfolios, deal flow.', source: SRC('dashboard-v28', 'Dashboard v28') }, {
    brand: { name: 'Lender' }, user: { name: 'Claire Dubois', role: 'Portfolio manager' },
    theme: { preset: 'clean', accent: '#1d4ed8', accent2: '#0891b2', nav: '#0c1a3a', navText: '#aab6d3', navBrand: '#ffffff', navActive: 'rgba(255,255,255,.1)', navActiveText: '#ffffff' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('portfolio', 'Portfolio', 'pie', [
        kpi('Loan book', 18400000, { format: 'compactCurrency', icon: 'wallet', delta: 4.2 }), kpi('Disbursed (MTD)', 1240000, { format: 'compactCurrency', icon: 'send', delta: 9.8 }), kpi('Default rate', 1.9, { format: 'percent', icon: 'shield', delta: -0.3, invert: true }), kpi('Avg yield', 11.4, { format: 'percent', icon: 'analytics', delta: 0.5 }),
        line('Book growth', MONTHS, [s('Loan book', wave(14, 1.2, 12, 0.35, 91).map((x) => x * 1000000))], { format: 'currency' }),
        donut('Portfolio mix', [{ label: 'SME loans', value: 42 }, { label: 'Mortgages', value: 28 }, { label: 'Auto', value: 18 }, { label: 'Consumer', value: 12 }], { format: 'percent', center: { label: 'Mix', value: 100 } }),
        list('Team activity', feed(4), { variant: 'feed', span: 5 }),
        table('Deal flow', [{ key: 'deal', label: 'Applicant', type: 'strong' }, { key: 'company', label: 'Business' }, { key: 'stage', label: 'Stage', type: 'badge' }, { key: 'value', label: 'Amount', type: 'money' }], deals(5).map((d, i) => ({ ...d, deal: p(i + 7), stage: ['Review', 'Approved', 'Pending', 'Declined', 'Approved'][i] })), { span: 7 })
      ]),
      P.contacts({ title: 'Borrowers' }), P.pipeline({ title: 'Applications', stages: ['Applied', 'Underwriting', 'Approved', 'Funded'] }), P.reports(), P.team(), P.settings()
    ]
  }),

  // ---------------------------------------------------------------- dashboard-v26
  version({ id: 'dashboard-v26', order: 27, name: 'Daybook', category: 'CRM / personal sales', style: 'Light with lavender accent, plans-first layout', bestFor: 'Personal CRMs and day planners for freelancers, consultants and account managers.', source: SRC('dashboard-v26', 'Dashboard v26') }, {
    brand: { name: 'Daybook' }, user: { name: 'Lena Fox', role: 'Consultant' },
    theme: { preset: 'clean', accent: '#7048e8', accent2: '#a78bfa', radius: 20 }, layout: { nav: 'rail' }, features: { commandPalette: true },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'checklist', span: 5, rowSpan: 2, title: 'Today’s plans', subtitle: '2 of 6 done', items: tasks(4) },
        kpi('New leads', 28, { icon: 'zap', delta: 12, trendStyle: 'bars', trend: [3, 5, 4, 6, 4, 7, 8], span: 3 }), kpi('Meetings', 9, { icon: 'calendar', delta: 2 }), kpi('Revenue', 18600, { format: 'currency', icon: 'wallet', delta: 6, span: 4 }),
        list('Notifications', feed(4), { variant: 'feed', span: 7 }),
        list('Assignments', ['Draft proposal', 'Client onboarding', 'Quarterly report', 'Contract renewal'].map((t, i) => ({ title: t, subtitle: c(i + 5), badge: ['In progress', 'Pending', 'Review', 'Done'][i], icon: 'file' })), { span: 6 }),
        { type: 'calendar', span: 6, title: 'Calendar', today: TODAY, events: events() }
      ], { greeting: 'Hi {name}, here’s your day' }),
      P.contacts(), P.pipeline(), P.calendar(), P.inbox(), P.settings()
    ]
  })
];

function COMPANIESLIST(n) { return Array.from({ length: n }, (_, i) => ({ title: c(i), subtitle: [14, 11, 9, 8, 6][i] + ' orders', value: [84200, 61800, 48300, 39900, 27400][i] })); }
