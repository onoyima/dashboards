// "Glassy dashboards" section (14)
import { MONTHS, DAYS, WEEKS, TODAY, wave, p, c, PEOPLE, kpi, line, bar, donut, list, table, prog, s, page, kanban, pipelineCols, deals, dealCols, txns, txnCols, team, feed, messages, events, agenda, tasks, orders, orderCols, products, productCols, invoices, invoiceCols, P, version } from './lib.mjs';

const SRC = (slug, name) => ({ name, url: 'https://codexrui.com/components/' + slug });
const calls = () => ['Discovery · ' + c(1), 'Follow-up · ' + c(4), 'Renewal · ' + c(6), 'Missed · ' + c(8)].map((t, i) => ({ title: p(i + 2), subtitle: t, meta: ['4:12', '9:47', '2:05', '—'][i], icon: i === 3 ? 'x' : 'phone' }));

export default [
  version({ id: 'glassy-dashboard-v58', order: 1, name: 'Aurora CRM', category: 'CRM (full app)', style: 'Light frosted glass, floating dock, live dialer, ⌘K, undo', bestFor: 'Full-featured CRMs where reps live in the app all day: pipeline, deal rooms, calling, tasks.', source: SRC('glassy-dashboard-v58', 'Glassy Dashboard v58') }, {
    brand: { name: 'Aurora' }, user: { name: 'Kai Mercer', role: 'Account executive' },
    theme: { preset: 'glass', accent: '#3b5bdb', accent2: '#7950f2' }, layout: { nav: 'dock' }, features: { commandPalette: true, undo: true },
    pages: [
      page('home', 'Home', 'home', [
        kpi('Pipeline', 742000, { format: 'compactCurrency', icon: 'briefcase', delta: 9.2, trend: wave(30, 10, 10, 1, 101) }), kpi('Won (MTD)', 128400, { format: 'currency', icon: 'trophy', delta: 14.1, trend: wave(30, 10, 10, 1, 102) }), kpi('Calls today', 26, { icon: 'phone', delta: 8 }), kpi('Tasks due', 7, { icon: 'check', delta: -12, invert: true }),
        line('Bookings', MONTHS, [s('Bookings', wave(90, 20, 12, 3, 103).map((x) => x * 1000))], { format: 'currency' }),
        { type: 'dialer', span: 4, title: 'Live dialer', contact: { name: p(3), company: c(3), phone: '+1 415 555 0134' } },
        list('Recent calls', calls(), { span: 6 }), { type: 'checklist', span: 6, title: 'Tasks', subtitle: '2 of 6 done', items: tasks(1) }
      ], { greeting: 'Hey {name}' }),
      P.pipeline({ badge: '42' }),
      page('deal-room', 'Deal room', 'briefcase', [
        { type: 'hero', span: 8, eyebrow: c(4) + ' · Enterprise seats', title: '$132,000 · Negotiation', text: 'Security review passed. Legal is reviewing the MSA; procurement needs final pricing by Friday.', stats: [{ label: 'Probability', value: 70, format: 'percent' }, { label: 'Stakeholders', value: 6 }, { label: 'Days open', value: 41 }], cta: { label: 'Send pricing' }, secondary: { label: 'Log call' }, icon: 'briefcase' },
        list('Stakeholders', PEOPLE.slice(8, 12).map((n, i) => ({ title: n, subtitle: ['Champion', 'Economic buyer', 'Legal', 'IT security'][i], badge: ['Active', 'Pending', 'Review', 'Approved'][i] })), { span: 4 }),
        list('Timeline', feed(5), { variant: 'feed', span: 6 }), { type: 'chat', span: 6, title: 'Deal notes', messages: [{ text: 'Procurement wants a 3-year option.' }, { text: 'I can offer 8% for a 3-year term.', me: true }] }]),
      page('calls', 'Call desk', 'phone', [{ type: 'dialer', span: 4, title: 'Dialer', contact: { name: p(6), company: c(6), phone: '+1 212 555 0199' } }, list('Call queue', calls().concat(calls()).slice(0, 6), { span: 8 })]),
      P.contacts(), P.tasks(1), P.calendar(), P.inbox(), P.invoices(), P.reports(), P.team(), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v57', order: 2, name: 'Vista', category: 'Personal workspace', style: 'Spatial (visionOS-like) glass, big radii, bottom dock', bestFor: 'Personal hubs and “my account” areas: profile, projects, calendar, inbox in one calm screen.', source: SRC('glassy-dashboard-v57', 'Glassy Dashboard v57') }, {
    brand: { name: 'Vista' }, user: { name: 'Noor Hassan', role: 'Product designer' },
    theme: { preset: 'spatial', accent: '#5c7cfa', accent2: '#cc5de8' }, layout: { nav: 'bottom' }, features: { commandPalette: true },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'profile', span: 4, rowSpan: 2, name: 'Noor Hassan', role: 'Product designer', about: 'Designing calm tools for busy teams.', tags: ['Figma', 'Research', 'Motion'], stats: [{ label: 'Projects', value: 14 }, { label: 'Followers', value: 2380, format: 'compact' }, { label: 'Shots', value: 96 }] },
        prog('Projects', ['Banking app', 'Design system', 'Marketing site', 'Onboarding'].map((l, i) => ({ label: l, value: [72, 45, 90, 30][i], meta: ['Due Dec 20', 'Due Jan 15', 'Due Dec 10', 'Due Feb 1'][i] })), { span: 4 }),
        { type: 'calendar', span: 4, title: 'Calendar', today: TODAY, events: events(), upcoming: 2 },
        list('Inbox', messages(4), { span: 8, variant: 'inbox' })
      ], { greeting: 'Hello, {name}' }),
      P.calendar(), P.inbox(), P.tasks(5), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v42', order: 3, name: 'Lounge CRM', category: 'CRM', style: 'Frosted glass over warm interior gradient, KPI cards with graphs', bestFor: 'Mid-size CRMs that need a premium look: real estate, hospitality sales, interior/design firms.', source: SRC('glassy-dashboard-v42', 'Glassy Dashboard v42') }, {
    brand: { name: 'Lounge' }, user: { name: 'Elio Santos', role: 'Sales director' },
    theme: { preset: 'glass', accent: '#b06a2c', accent2: '#d9a066', background: 'radial-gradient(at 20% 10%, #f3dcc2 0, transparent 50%), radial-gradient(at 80% 30%, #d8e2dc 0, transparent 45%), radial-gradient(at 50% 100%, #e8d3c3 0, transparent 50%), linear-gradient(160deg, #f5ede4, #ece6df)' },
    layout: { nav: 'sidebar' }, features: { commandPalette: true, undo: true },
    pages: [
      page('overview', 'Overview', 'home', [
        { type: 'hero', span: 6, eyebrow: 'Pipeline value', title: '$1.42M across 58 deals', stats: [{ label: 'Weighted', value: 612000, format: 'currency' }, { label: 'This month', value: 214000, format: 'currency' }], cta: { label: 'Open pipeline' }, icon: 'briefcase' },
        line('Revenue overview', MONTHS, [s('Revenue', wave(120, 25, 12, 3, 111).map((x) => x * 1000))], { format: 'currency', span: 6, height: 190 }),
        kpi('New leads', 184, { icon: 'zap', delta: 11, trend: wave(30, 10, 10, 1, 112) }), kpi('Meetings', 42, { icon: 'calendar', delta: 6, trend: wave(30, 10, 10, 1, 113) }), kpi('Proposals', 19, { icon: 'file', delta: -4, trend: wave(30, 10, 10, 1, 114) }), kpi('Won', 11, { icon: 'trophy', delta: 22, trend: wave(30, 10, 10, 1, 115) }),
        table('Recent deals', dealCols, deals(5))
      ]),
      P.pipeline(), P.contacts(), P.calendar(), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v31', order: 4, name: 'Tide CRM', category: 'CRM (calling-first)', style: 'Liquid glass, teal accent, call desk + quotes', bestFor: 'Inside-sales and call-centre CRMs: dialer-first workflows, leads queues, quoting.', source: SRC('glassy-dashboard-v31', 'Glassy Dashboard v31') }, {
    brand: { name: 'Tide' }, user: { name: 'Ola Nwosu', role: 'Inside sales' },
    theme: { preset: 'glass', accent: '#0c8599', accent2: '#15aabf', background: 'radial-gradient(at 15% 20%, #c5f6fa 0, transparent 45%), radial-gradient(at 85% 15%, #d0ebff 0, transparent 40%), radial-gradient(at 60% 95%, #d3f9d8 0, transparent 45%), linear-gradient(160deg, #eef8fb, #eef4fb)' },
    layout: { nav: 'sidebar' }, features: { commandPalette: true, undo: true },
    pages: [
      page('call-desk', 'Call desk', 'phone', [
        { type: 'dialer', span: 4, rowSpan: 2, title: 'Dialer', contact: { name: p(9), company: c(9), phone: '+44 20 7946 0811' } },
        kpi('Calls', 64, { icon: 'phone', delta: 9, span: 4 }), kpi('Connect rate', 38.2, { format: 'percent', icon: 'target', delta: 2.1, span: 4 }),
        list('Leads queue', PEOPLE.slice(6, 11).map((n, i) => ({ title: n, subtitle: c(i + 6), badge: ['Hot', 'New', 'Warm', 'New', 'Hot'][i], meta: ['Called 2x', 'New', 'Callback 3pm', 'New', 'Email opened'][i] })), { span: 8 }),
        bar('Calls by hour', ['9', '10', '11', '12', '13', '14', '15', '16', '17'], [s('Calls', [6, 11, 9, 4, 5, 10, 12, 8, 3])], { span: 12, height: 180, highlight: 6 })
      ]),
      P.pipeline(), P.contacts({ title: 'Leads' }),
      page('quotes', 'Quotes', 'file', [table('Quotes', invoiceCols, invoices(7).map((x, i) => ({ ...x, id: 'Q-' + (510 + i), status: ['Approved', 'Pending', 'Declined', 'Draft', 'Approved', 'Pending', 'Review'][i] })), { searchable: true })], { actions: [{ label: 'New quote' }] }),
      P.tasks(), P.calendar(), P.inbox(), P.reports(), P.team(), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v30', order: 5, name: 'Halo Admin', category: 'Admin + CRM hybrid', style: 'Glass, sidebar with groups, 12 screens', bestFor: 'Business admins that blend store and sales: orders, products, deals, inbox, invoices.', source: SRC('glassy-dashboard-v30', 'Glassy Dashboard v30') }, {
    brand: { name: 'Halo' }, user: { name: 'Mira Chen', role: 'Admin' },
    theme: { preset: 'glass', accent: '#6741d9', accent2: '#f06595' }, layout: { nav: 'sidebar' }, features: { commandPalette: true, undo: true },
    pages: [
      page('dashboard', 'Dashboard', 'home', [
        kpi('Revenue', 96200, { format: 'currency', icon: 'wallet', delta: 7.4, trend: wave(30, 10, 10, 1, 121) }), kpi('Orders', 842, { icon: 'cart', delta: 4.9, trend: wave(30, 10, 10, 1, 122) }), kpi('Deals won', 23, { icon: 'trophy', delta: 12 }), kpi('Unread', 14, { icon: 'inbox', delta: -5, invert: true }),
        bar('Orders vs deals', MONTHS.slice(6), [s('Orders', [612, 688, 702, 760, 810, 842]), s('Deals', [140, 162, 158, 171, 190, 214])], { span: 8 }),
        donut('Sales by category', [{ label: 'Apparel', value: 38 }, { label: 'Home', value: 26 }, { label: 'Kitchen', value: 21 }, { label: 'Other', value: 15 }], { format: 'percent', center: { label: 'Share', value: 100 } }),
        table('Latest orders', orderCols, orders(5))
      ], { group: 'Main' }),
      { ...P.orders(), group: 'Commerce' }, { ...P.products(), group: 'Commerce' }, { ...P.pipeline({ title: 'Deals board' }), group: 'Sales' }, { ...P.contacts({ title: 'Customers' }), group: 'Sales' }, { ...P.inbox(), group: 'Workspace' }, { ...P.calendar(), group: 'Workspace' }, { ...P.invoices(), group: 'Workspace' }, { ...P.reports(), group: 'Workspace' }, { ...P.team(), group: 'Workspace' }, { ...P.settings(), group: 'Workspace' }
    ]
  }),

  version({ id: 'glassy-dashboard-v24', order: 6, name: 'Lens', category: 'General analytics', style: 'Dock sidebar, rolling counters, glass panels over a deep blurred scene', bestFor: 'Showcase analytics for any product: landing-page demos, investor dashboards, status overviews.', source: SRC('glassy-dashboard-v24', 'Glassy Dashboard v24') }, {
    brand: { name: 'Lens' }, user: { name: 'Aria Bloom', role: 'Growth' },
    theme: { preset: 'glass-dark', accent: '#4dabf7', accent2: '#9775fa' }, layout: { nav: 'dock' }, features: { commandPalette: true },
    pages: [
      page('overview', 'Overview', 'grid', [
        kpi('Visitors', 284190, { format: 'compact', icon: 'users', delta: 12.4, trend: wave(30, 10, 12, 1, 131) }), kpi('Sign-ups', 9412, { icon: 'zap', delta: 8.1, trend: wave(30, 10, 12, 1, 132) }), kpi('MRR', 84200, { format: 'currency', icon: 'wallet', delta: 5.6, trend: wave(30, 10, 12, 1, 133) }), kpi('Churn', 2.1, { format: 'percent', icon: 'activity', delta: -0.4, invert: true }),
        line('Traffic', MONTHS, [s('Visitors', wave(220, 40, 12, 6, 134).map((x) => x * 1000)), s('Returning', wave(90, 20, 12, 3, 135).map((x) => x * 1000))], { format: 'compact' }),
        donut('Channels', [{ label: 'Organic', value: 46 }, { label: 'Direct', value: 27 }, { label: 'Social', value: 17 }, { label: 'Referral', value: 10 }], { format: 'percent', center: { label: 'Mix', value: 100 } }),
        list('Top pages', ['/pricing', '/features', '/blog/launch', '/docs/start', '/careers'].map((t, i) => ({ title: t, subtitle: [42, 31, 18, 12, 6][i] + 'k views', value: [4.2, 3.1, 1.8, 1.2, 0.6][i], format: 'percent', icon: 'file' })), { span: 6 }),
        { type: 'heatmap', span: 6, title: 'Weekly activity', rows: DAYS, cols: ['00', '04', '08', '12', '16', '20'], values: DAYS.map((_, i) => [2, 1, 6 + i, 9, 8 - (i % 3), 4]), legend: ['Low', 'High'] }
      ]),
      P.reports(), P.team(), P.settings()
    ]
  }),

  version({ id: 'glassy-crm-dashboard', order: 7, name: 'Obsidian Sales', category: 'Sales analytics', style: 'Dark glass, monthly bars, category donut', bestFor: 'Compact dark sales overviews: revenue, orders, customers, category split.', source: SRC('glassy-crm-dashboard', 'Glassy CRM Dashboard') }, {
    brand: { name: 'Obsidian' }, user: { name: 'Theo Grant', role: 'Sales manager' },
    theme: { preset: 'glass-dark', accent: '#20c997', accent2: '#4dabf7' }, layout: { nav: 'rail' },
    pages: [
      page('sales', 'Sales', 'chart', [
        kpi('Revenue', 482300, { format: 'currency', icon: 'wallet', delta: 9.4, span: 4, trend: wave(30, 10, 10, 1, 141) }), kpi('Orders', 3184, { icon: 'cart', delta: 6.2, span: 4, trend: wave(30, 10, 10, 1, 142) }), kpi('Customers', 1290, { icon: 'users', delta: 3.8, span: 4, trend: wave(30, 10, 10, 1, 143) }),
        bar('Monthly revenue', MONTHS, [s('Revenue', wave(38, 10, 12, 1, 144).map((x) => x * 1000))], { format: 'currency', span: 8, highlight: 11 }),
        donut('Sales by category', [{ label: 'Electronics', value: 182000 }, { label: 'Apparel', value: 121000 }, { label: 'Home', value: 98000 }, { label: 'Beauty', value: 81300 }], { format: 'compactCurrency' }),
        table('Top customers', contactColsLite(), PEOPLE.slice(0, 5).map((n, i) => ({ name: n, company: c(i), orders: [42, 38, 31, 27, 22][i], value: [18400, 15200, 12900, 11300, 9600][i] })))
      ]),
      P.orders(), P.contacts({ title: 'Customers' }), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v8', order: 8, name: 'Arc Spatial', category: 'CRM / marketing', style: 'Spatial glass with curved panels, campaigns focus', bestFor: 'Marketing + sales hubs: deals, campaigns, top contacts and messages; immersive demos.', source: SRC('glassy-dashboard-v8', 'Glassy Dashboard v8') }, {
    brand: { name: 'Arc' }, user: { name: 'Luca Moretti', role: 'Marketing lead' },
    theme: { preset: 'spatial', accent: '#f783ac', accent2: '#9775fa', radius: 34 }, layout: { nav: 'rail' }, features: { commandPalette: true },
    pages: [
      page('home', 'Home', 'home', [
        kpi('Open deals', 64, { icon: 'briefcase', delta: 5, span: 4 }), kpi('Campaign reach', 1820000, { format: 'compact', icon: 'globe', delta: 18, span: 4 }), kpi('CTR', 3.4, { format: 'percent', icon: 'target', delta: 0.6, span: 4 }),
        prog('Campaigns', ['Winter launch', 'Referral boost', 'Webinar series', 'Retargeting'].map((l, i) => ({ label: l, value: [78, 52, 34, 91][i], meta: ['Email + social', 'Partners', '3 of 8 sessions', 'Paid'][i] })), { span: 4 }),
        list('Top contacts', PEOPLE.slice(2, 7).map((n, i) => ({ title: n, subtitle: c(i + 2), value: [42, 37, 29, 21, 18][i], meta: 'touches' })), { span: 4 }),
        list('Messages', messages(4), { span: 4, variant: 'compact' })
      ]),
      P.pipeline(), P.contacts(), P.inbox(), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v7', order: 9, name: 'Crystal Store', category: 'E-commerce', style: 'Light glass with mint accent, category donut', bestFor: 'Simple store dashboards: sales, orders, customers and category breakdown.', source: SRC('glassy-dashboard-v7', 'Glassy Dashboard v7') }, {
    brand: { name: 'Crystal' }, user: { name: 'Ama Owusu', role: 'Store manager' },
    theme: { preset: 'glass', accent: '#0ca678', accent2: '#38d9a9' }, layout: { nav: 'sidebar' },
    pages: [
      page('store', 'Store', 'cart', [
        kpi('Sales', 58420, { format: 'currency', icon: 'wallet', delta: 8.2 }), kpi('Orders', 1204, { icon: 'cart', delta: 5.1 }), kpi('Customers', 812, { icon: 'users', delta: 3.2 }), kpi('Avg order', 48.5, { format: 'currency', icon: 'tag', delta: 1.1 }),
        line('Sales trend', DAYS.concat(DAYS), [s('Sales', wave(7, 2, 14, 0.2, 151).map((x) => x * 1000))], { format: 'currency' }),
        donut('Categories', [{ label: 'Apparel', value: 412 }, { label: 'Home', value: 298 }, { label: 'Kitchen', value: 276 }, { label: 'Bags', value: 218 }], { center: { label: 'Orders', value: 1204 } }),
        table('Recent orders', orderCols, orders(5))
      ]),
      P.orders(), P.products(), P.contacts({ title: 'Customers' }), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v5', order: 10, name: 'Pane', category: 'Personal workspace', style: 'Classic light glass, sidebar, profile + projects + calendar + inbox', bestFor: 'Simple personal admin pages, freelancer portals, team member home screens.', source: SRC('glassy-dashboard-v5', 'Glassy Dashboard v5') }, {
    brand: { name: 'Pane' }, user: { name: 'Isla Grey', role: 'Freelancer' },
    theme: { preset: 'glass', accent: '#4263eb', accent2: '#22b8cf' }, layout: { nav: 'sidebar' },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'profile', span: 4, name: 'Isla Grey', role: 'Freelance developer', tags: ['React', 'Node', 'UX'], stats: [{ label: 'Clients', value: 9 }, { label: 'Projects', value: 23 }, { label: 'Rating', value: 4.9 }] },
        prog('Projects', ['Client portal', 'E-shop redesign', 'API migration'].map((l, i) => ({ label: l, value: [64, 88, 25][i], meta: c(i + 1) })), { span: 4 }),
        { type: 'calendar', span: 4, title: 'Calendar', today: TODAY, events: events(), upcoming: 2 },
        list('Inbox', messages(5), { span: 12, variant: 'inbox' })
      ], { greeting: 'Welcome, {name}' }),
      P.calendar(), P.inbox(), P.invoices(), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v4', order: 11, name: 'Velocity', category: 'CRM + revenue', style: 'Dark glass, funnel + deal velocity', bestFor: 'Revenue operations views: deal velocity, funnel conversion, tasks and calendar.', source: SRC('glassy-dashboard-v4', 'Glassy Dashboard v4') }, {
    brand: { name: 'Velocity' }, user: { name: 'Remy Okoro', role: 'RevOps' },
    theme: { preset: 'glass-dark', accent: '#ff922b', accent2: '#f06595' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('revenue', 'Revenue', 'analytics', [
        kpi('Deal velocity', 4820, { format: 'currency', unit: '/ day', icon: 'zap', delta: 6.4 }), kpi('Avg cycle', 27, { unit: 'days', icon: 'clock', delta: -8, invert: true }), kpi('Win rate', 29.4, { format: 'percent', icon: 'target', delta: 1.9 }), kpi('ARR', 3840000, { format: 'compactCurrency', icon: 'wallet', delta: 11 }),
        { type: 'funnel', span: 6, title: 'Sales funnel', stages: [{ label: 'Leads', value: 2400 }, { label: 'MQL', value: 1180 }, { label: 'SQL', value: 520 }, { label: 'Opportunities', value: 210 }, { label: 'Won', value: 62 }] },
        line('Velocity trend', WEEKS, [s('Velocity', wave(4200, 500, 8, 80, 161))], { format: 'currency', span: 6 }),
        { type: 'checklist', span: 6, title: 'CRM tasks', subtitle: '2 of 6 done', items: tasks(3) }, { type: 'calendar', span: 6, title: 'Calendar', today: TODAY, events: events() }
      ]),
      P.pipeline(), P.contacts(), P.tasks(3), P.reports(), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard-v2', order: 12, name: 'Mint Wallet', category: 'Personal / business finance', style: 'Dark glass, card-first, ⌘K palette', bestFor: 'Banking and wallet apps: balances, transfers, spending, recent activity.', source: SRC('glassy-dashboard-v2', 'Glassy Dashboard v2') }, {
    brand: { name: 'Mint' }, user: { name: 'Ezra Cole', role: 'Personal' },
    theme: { preset: 'glass-dark', accent: '#12b886', accent2: '#3bc9db' }, layout: { nav: 'rail' }, features: { commandPalette: true },
    pages: [
      page('wallet', 'Wallet', 'wallet', [
        { type: 'bankcard', span: 4, rowSpan: 2, label: 'Total balance', balance: 24890.55, last4: '7742', holder: 'EZRA COLE', expiry: '11/28', network: 'VISA', actions: [{ label: 'Send', icon: 'send' }, { label: 'Receive', icon: 'download' }, { label: 'Swap', icon: 'transfer' }] },
        kpi('Income', 8420, { format: 'currency', icon: 'download', delta: 4.2, span: 4 }), kpi('Spending', 3215.4, { format: 'currency', icon: 'card', delta: 2.8, invert: true, span: 4 }),
        bar('Spending this week', DAYS, [s('Spend', [82, 140, 64, 220, 96, 310, 48])], { format: 'currency', span: 8, height: 170, highlight: 5 }),
        list('Recent activity', txns(6), { span: 7 }),
        { type: 'actions', span: 5, title: 'Quick transfer', items: PEOPLE.slice(0, 4).map((n) => ({ label: n.split(' ')[0], icon: 'user', toast: 'Send to ' + n })) }
      ]),
      page('transactions', 'Transactions', 'transfer', [table('All transactions', txnCols, txns(8), { searchable: true })]),
      page('cards', 'Cards', 'card', [{ type: 'bankcard', span: 6, label: 'Everyday', balance: 4890.55, last4: '7742', holder: 'EZRA COLE', expiry: '11/28', network: 'VISA' }, { type: 'bankcard', span: 6, label: 'Savings', balance: 20000, last4: '1180', holder: 'EZRA COLE', expiry: '03/29', network: 'MC', color: '#7048e8' }]),
      P.settings()
    ]
  }),

  version({ id: 'glassy-analytics-dashboard', order: 13, name: 'Arcade Analytics', category: 'Creator / gaming analytics', style: 'Neon dark, banner tiles, release gallery', bestFor: 'Content and channel analytics: game studios, streamers, creators, media catalogs.', source: SRC('glassy-analytics-dashboard', 'Glassy Analytics Dashboard') }, {
    brand: { name: 'Arcade' }, user: { name: 'Zed Nakamura', role: 'Channel owner' },
    theme: { preset: 'neon', accent: '#be4bdb', accent2: '#4c6ef5' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('channel', 'Channel', 'play', [
        { type: 'hero', span: 8, eyebrow: 'Featured release', title: 'Starfall: Season 3', text: 'Launched 4 days ago · 182k downloads · 4.7 rating', cta: { label: 'View stats' }, secondary: { label: 'Share' }, icon: 'play' },
        kpi('Downloads', 1842000, { format: 'compact', icon: 'download', delta: 22, span: 4, trend: wave(30, 10, 10, 2, 171) }),
        { type: 'gallery', span: 12, title: 'New releases', cols: 4, items: ['Starfall S3', 'Neon Drift', 'Quiet Woods', 'Pixel Forge'].map((t, i) => ({ title: t, subtitle: ['Action', 'Racing', 'Adventure', 'Builder'][i], meta: [182, 96, 41, 23][i] + 'k downloads', badge: i === 0 ? 'New' : undefined, icon: 'play' })) },
        line('Daily players', WEEKS, [s('Players', wave(48, 12, 8, 3, 172).map((x) => x * 1000))], { format: 'compact', span: 8 }),
        donut('Platforms', [{ label: 'PC', value: 48 }, { label: 'Console', value: 33 }, { label: 'Mobile', value: 19 }], { format: 'percent', center: { label: 'Share', value: 100 } })
      ]),
      P.reports(), P.team(), P.settings()
    ]
  }),

  version({ id: 'glassy-dashboard', order: 14, name: 'Neon Study', category: 'Student / education', style: 'Dark neon glass, schedule + assignments', bestFor: 'Student portals and course platforms: schedules, assignments, upgrade prompts.', source: SRC('glassy-dashboard', 'Glassy Dashboard') }, {
    brand: { name: 'Study' }, user: { name: 'Mia Torres', role: 'Student' },
    theme: { preset: 'neon', accent: '#15aabf', accent2: '#7950f2' }, layout: { nav: 'sidebar', promo: { title: 'Go Pro', text: 'Unlock unlimited courses and mentor sessions.', cta: 'Upgrade' } },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'agenda', span: 5, title: 'Today’s schedule', items: [['08:30', 'Linear algebra', 'Room B12'], ['10:00', 'Design history', 'Online'], ['13:00', 'Study group', 'Library'], ['15:30', 'Physics lab', 'Lab 3']].map(([time, title, subtitle]) => ({ time, title, subtitle })) },
        list('Assignments', ['Essay: Bauhaus', 'Problem set 7', 'Lab report', 'Group slides'].map((t, i) => ({ title: t, subtitle: ['Design history', 'Linear algebra', 'Physics', 'Marketing'][i], badge: ['Due today', 'In progress', 'Done', 'Pending'][i], icon: 'book' })), { span: 4 }),
        { type: 'calendar', span: 3, title: 'Calendar', today: TODAY, events: events(), upcoming: 0 },
        prog('Course progress', ['Linear algebra', 'Design history', 'Physics', 'Marketing'].map((l, i) => ({ label: l, value: [68, 82, 45, 30][i] })), { span: 6, multicolor: true }),
        line('Study hours', DAYS, [s('Hours', [2, 3.5, 1.5, 4, 3, 5, 2.5])], { span: 6, height: 180 })
      ], { greeting: 'Hi {name}' }),
      P.calendar(), P.tasks(), P.settings()
    ]
  })
];

function contactColsLite() { return [{ key: 'name', label: 'Customer', type: 'person' }, { key: 'company', label: 'Company' }, { key: 'orders', label: 'Orders', type: 'number' }, { key: 'value', label: 'Spent', type: 'money' }]; }
