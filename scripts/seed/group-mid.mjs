// "Dashboards" section, middle: v22 → crm-dashboard-v2
import { MONTHS, DAYS, WEEKS, TODAY, wave, p, c, PEOPLE, kpi, line, bar, donut, list, table, prog, s, page, kanban, pipelineCols, deals, dealCols, txns, txnCols, team, feed, messages, events, agenda, tasks, orders, orderCols, products, productCols, invoices, invoiceCols, P, version } from './lib.mjs';

const SRC = (slug, name) => ({ name, url: 'https://codexrui.com/components/' + slug });
const aiChat = (t) => ({ type: 'chat', span: 5, title: 'Assistant', subtitle: 'Ask anything about your data', messages: t, suggestions: ['Summarise this week', 'Where can I save?', 'Forecast next month'], autoReply: 'Based on your data, spending on subscriptions is up 12% this month. Cancelling two unused plans would save about $34.' });

export default [
  version({ id: 'dashboard-v22', order: 28, name: 'Crew', category: 'Team workspace', style: 'Clean light, coral accent, team-first', bestFor: 'Team and HR spaces: members, hours, stats, training videos, notifications.', source: SRC('dashboard-v22', 'Dashboard v22') }, {
    brand: { name: 'Crew' }, user: { name: 'Jo Ellison', role: 'Team lead' },
    theme: { preset: 'clean', accent: '#f0643c', accent2: '#ffa94d', radius: 20 }, layout: { nav: 'sidebar' },
    pages: [
      page('workspace', 'Workspace', 'grid', [
        list('Members', team(5), { span: 4 }),
        bar('Hours logged', DAYS.slice(0, 5), [s('Hours', [38, 41, 36, 44, 32])], { span: 4, height: 180, highlight: 3 }),
        { type: 'stats', span: 4, title: 'Statistics', items: [{ label: 'Tasks done', value: 128 }, { label: 'On time', value: 94, format: 'percent' }, { label: 'Projects', value: 7 }, { label: 'Hours', value: 191 }] },
        { type: 'gallery', span: 8, title: 'Training videos', cols: 3, items: ['Onboarding 101', 'Async writing', 'Giving feedback'].map((t, i) => ({ title: t, subtitle: [12, 18, 9][i] + ' min', icon: 'video' })) },
        list('Notifications', feed(4), { variant: 'feed', span: 4 }),
        { type: 'calendar', span: 12, title: 'Team calendar', today: TODAY, events: events(), upcoming: 3 }
      ]),
      P.team(), P.calendar(), P.tasks(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v21', order: 29, name: 'Ledger Lite', category: 'Personal finance', style: 'Mono editorial black & white, dot-style expenses', bestFor: 'Minimal finance trackers: expenses, balances, income sources, monthly report.', source: SRC('dashboard-v21', 'Dashboard v21') }, {
    brand: { name: 'Ledger Lite', mark: 'LL' }, user: { name: 'Hugo Lam', role: 'Personal' },
    theme: { preset: 'mono', accent: '#0d0d0d', accent2: '#4d4d4d' }, layout: { nav: 'sidebar' },
    pages: [
      page('money', 'Money', 'wallet', [
        kpi('Balance', 18240.5, { format: 'currency', icon: 'wallet', delta: 3.4, span: 4 }), kpi('Income', 6200, { format: 'currency', icon: 'download', delta: 0, span: 4 }), kpi('Expenses', 3890, { format: 'currency', icon: 'card', delta: 6.1, invert: true, span: 4 }),
        bar('Expenses', MONTHS, [s('Expenses', wave(3400, 600, 12, 30, 201))], { format: 'currency', span: 8 }),
        donut('Income sources', [{ label: 'Salary', value: 5000 }, { label: 'Freelance', value: 900 }, { label: 'Dividends', value: 300 }], { format: 'currency' }),
        { type: 'note', span: 4, icon: 'file', title: 'Monthly report', text: 'November report is ready: you saved 21% of income, 4 points better than October.', cta: { label: 'Download PDF' } },
        list('Recent', txns(5), { span: 8 })
      ]),
      page('transactions', 'Transactions', 'transfer', [table('Transactions', txnCols, txns(8), { searchable: true })]), P.settings()
    ]
  }),

  version({ id: 'dashboard-v20', order: 30, name: 'Puffy CRM', category: 'CRM', style: 'Claymorphism: pastel, puffy shadows, illustrated hero', bestFor: 'Friendly CRMs for small businesses, education or consumer-facing teams.', source: SRC('dashboard-v20', 'Dashboard v20') }, {
    brand: { name: 'Puffy' }, user: { name: 'Bea Romero', role: 'Owner' },
    theme: { preset: 'clay', accent: '#845ef7', accent2: '#f783ac' }, layout: { nav: 'sidebar' }, features: { undo: true },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'hero', span: 8, eyebrow: 'This week', title: 'You closed 6 deals, nice!', text: 'Three more follow-ups are waiting. Keep the streak going.', cta: { label: 'See follow-ups' }, icon: 'trophy' },
        kpi('Revenue', 42800, { format: 'currency', icon: 'wallet', delta: 9, span: 4 }),
        list('Deal cards', deals(4).map((d) => ({ title: d.deal, subtitle: d.company, value: d.value, badge: d.stage })), { format: 'currency', span: 6 }),
        line('Revenue overview', MONTHS, [s('Revenue', wave(30, 8, 12, 1.2, 211).map((x) => x * 1000))], { format: 'currency', span: 6, height: 200 })
      ], { greeting: 'Hello {name}' }),
      P.pipeline(), P.contacts(), P.tasks(), P.settings()
    ]
  }),

  version({ id: '3d-dashboard', order: 31, name: 'Isometric Office', category: 'Team / CRM (playful)', style: 'CSS isometric office scene + dashboard panels', bestFor: 'Gamified or showcase dashboards: virtual offices, team presence, demo-day wow factor.', source: SRC('3d-dashboard', '3D Dashboard') }, {
    brand: { name: 'Isoffice', mark: 'IO' }, user: { name: 'Max Brenner', role: 'Founder' },
    theme: { preset: 'soft', accent: '#4c6ef5', accent2: '#15aabf' }, layout: { nav: 'rail' },
    pages: [
      page('office', 'Office', 'home', [
        { type: 'iso', span: 8, title: 'Office', blocks: [{ x: 30, y: 30, w: 90, d: 60, h: 26, label: 'Deals desk' }, { x: 200, y: 40, w: 110, d: 70, h: 18, label: 'Stand-up' }, { x: 40, y: 200, w: 70, d: 90, h: 40, label: 'Assistant' }, { x: 190, y: 210, w: 120, d: 60, h: 30, label: 'Design pod' }, { x: 140, y: 130, w: 40, d: 40, h: 60, label: 'Coffee' }] },
        list('Who’s in', team(5), { span: 4 }),
        kpi('Deals this week', 12, { icon: 'briefcase', delta: 20, span: 4 }), { type: 'agenda', span: 4, title: 'Stand-up', items: agenda(3).slice(0, 3) }, aiChat([{ text: 'What should I focus on today?', me: true }, { text: 'Two deals are stalled in Proposal. A quick check-in with Halden Group could unblock $86k.' }])
      ]),
      P.pipeline(), P.team(), P.settings()
    ]
  }),

  version({ id: 'admin-dashboard-v7', order: 32, name: 'Shopfront', category: 'E-commerce admin', style: 'Clean light, blue accent, target gauge', bestFor: 'Standard online store admins: revenue, target tracking, product stats, recent orders.', source: SRC('admin-dashboard-v7', 'Admin Dashboard v7') }, {
    brand: { name: 'Shopfront' }, user: { name: 'Rosa Vidal', role: 'Store admin' },
    theme: { preset: 'clean', accent: '#1c7ed6', accent2: '#4dabf7' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('dashboard', 'Dashboard', 'home', [
        kpi('Revenue', 128400, { format: 'currency', icon: 'wallet', delta: 7.8, trend: wave(30, 10, 10, 1, 221) }), kpi('Orders', 2140, { icon: 'cart', delta: 5.2, trend: wave(30, 10, 10, 1, 222) }), kpi('Products sold', 5320, { icon: 'box', delta: 3.6, trend: wave(30, 10, 10, 1, 223) }), kpi('Returns', 1.8, { format: 'percent', icon: 'undo', delta: -0.2, invert: true }),
        line('Revenue', MONTHS, [s('Revenue', wave(100, 20, 12, 2.5, 224).map((x) => x * 1000))], { format: 'currency' }),
        { type: 'gauge', span: 4, title: 'Monthly target', value: 86, format: 'percent', caption: '$128k of $150k', items: [{ label: 'Today', value: 4820, format: 'currency' }, { label: 'Left', value: 21600, format: 'currency' }] },
        bar('Product stats', ['Apparel', 'Kitchen', 'Bags', 'Home', 'Footwear', 'Other'], [s('Units', [1820, 1410, 960, 770, 540, 210])], { span: 5 }),
        table('Recent orders', orderCols, orders(5), { span: 7 })
      ]),
      P.orders(), P.products(), P.contacts({ title: 'Customers' }), P.reports(), P.settings()
    ]
  }),

  version({ id: 'admin-dashboard-v5', order: 33, name: 'Studio Desk', category: 'Agency admin', style: 'Clean with violet accent, team spotlight + performance gauge', bestFor: 'Agency and studio admins: team spotlight, performance, reports, analytics.', source: SRC('admin-dashboard-v5', 'Admin Dashboard v5') }, {
    brand: { name: 'Studio Desk' }, user: { name: 'Nia Brooks', role: 'Agency director' },
    theme: { preset: 'clean', accent: '#7048e8', accent2: '#d0bfff' }, layout: { nav: 'sidebar' },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'profile', span: 4, name: p(2), role: 'Team spotlight · Account executive', about: 'Closed 4 retainers this month and onboarded 2 new clients.', stats: [{ label: 'Retainers', value: 4 }, { label: 'NPS', value: 72 }, { label: 'Hours', value: 162 }] },
        { type: 'gauge', span: 4, title: 'Team performance', value: 88, format: 'percent', caption: 'of monthly goals hit' },
        { type: 'stats', span: 4, title: 'Reports', items: [{ label: 'Clients', value: 32, delta: 6 }, { label: 'Retainers', value: 18, delta: 12 }, { label: 'Churn', value: 1, delta: -50, invert: true }, { label: 'MRR', value: 64200, format: 'currency', delta: 8 }] },
        line('Analytics', MONTHS, [s('Billable', wave(1100, 150, 12, 20, 231)), s('Non-billable', wave(380, 60, 12, 3, 232))], { span: 12, height: 220 })
      ]),
      P.team(), P.contacts({ title: 'Clients' }), P.reports(), P.settings()
    ]
  }),

  version({ id: 'admin-dashboard-v2', order: 34, name: 'Commission', category: 'Agency / sales commissions', style: 'Mono dark with lime accent, animated stats, team tiles', bestFor: 'Commission and incentive tracking: affiliate programs, agency payouts, broker teams.', source: SRC('admin-dashboard-v2', 'Admin Dashboard v2') }, {
    brand: { name: 'Commission', mark: 'C' }, user: { name: 'Drew Halloway', role: 'Partner' },
    theme: { preset: 'mono', mode: 'dark', accent: '#a9e34b', accent2: '#69db7c' }, layout: { nav: 'topbar' },
    pages: [
      page('overview', 'Overview', 'home', [
        kpi('Commission earned', 48290, { format: 'currency', icon: 'wallet', delta: 14, span: 4 }), kpi('Pending payout', 12800, { format: 'currency', icon: 'clock', span: 4 }), kpi('Avg rate', 8.5, { format: 'percent', icon: 'tag', delta: 0.5, span: 4 }),
        bar('Commission by month', MONTHS, [s('Commission', wave(38, 9, 12, 0.8, 241).map((x) => x * 1000))], { format: 'currency', span: 8 }),
        donut('By product', [{ label: 'Software', value: 21800 }, { label: 'Services', value: 16400 }, { label: 'Hardware', value: 10090 }], { format: 'currency' }),
        { type: 'gallery', span: 12, title: 'Team', cols: 4, items: PEOPLE.slice(0, 4).map((n, i) => ({ title: n, subtitle: ['$14.2k earned', '$12.9k earned', '$11.3k earned', '$9.8k earned'][i], icon: 'user', tone: [0, 2, 4, 6][i] })) }
      ]),
      P.team(), P.reports(), P.settings()
    ]
  }),

  version({ id: 'ai-admin-dashboard', order: 35, name: 'Copilot Finance', category: 'Fintech with AI assistant', style: 'Midnight dark, assistant panel, insight cards', bestFor: 'Finance apps with an AI helper: balance, earnings, transfers and generated insights.', source: SRC('ai-admin-dashboard', 'AI Admin Dashboard') }, {
    brand: { name: 'Copilot', mark: 'Co' }, user: { name: 'Lina Haddad', role: 'Finance lead' },
    theme: { preset: 'midnight', accent: '#4c6ef5', accent2: '#15aabf' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('home', 'Home', 'home', [
        kpi('Balance', 142800.2, { format: 'currency', icon: 'wallet', delta: 3.1, span: 4, accent: true }), kpi('Earnings', 28400, { format: 'currency', icon: 'analytics', delta: 9.4, span: 4 }), kpi('Transfers', 64, { icon: 'transfer', delta: -4, span: 4 }),
        line('Earnings', MONTHS, [s('Earnings', wave(24, 5, 12, 0.5, 251).map((x) => x * 1000))], { format: 'currency', span: 7 }),
        aiChat([{ text: 'Why did earnings jump in August?', me: true }, { text: 'Two annual invoices from Halden Group and Cobalt Energy landed in August, adding $11.2k.' }]),
        { type: 'note', span: 4, icon: 'sparkle', title: 'Insight', text: 'Cash runway is 14 months at the current burn. Moving $40k to the reserve account earns ~$1.6k/yr.' },
        { type: 'note', span: 4, icon: 'zap', title: 'Insight', text: 'Software spend rose 18% this quarter. Three tools overlap in features.', cta: { label: 'Review tools' } },
        { type: 'note', span: 4, icon: 'shield', title: 'Insight', text: 'No unusual transactions detected in the last 30 days.' }
      ]),
      page('transfers', 'Transfers', 'transfer', [table('Transfers', txnCols, txns(8), { searchable: true })]), P.reports(), P.settings()
    ]
  }),

  version({ id: 'ai-dashboard-v5', order: 36, name: 'Buddy Projects', category: 'Project management with AI', style: 'Soft warm, mascot assistant, time tracker', bestFor: 'Project and productivity apps: reminders, collaboration, progress and time tracking with an AI buddy.', source: SRC('ai-dashboard-v5', 'AI Dashboard v5') }, {
    brand: { name: 'Buddy' }, user: { name: 'Tess Albright', role: 'PM' },
    theme: { preset: 'soft', accent: '#f59f00', accent2: '#ff922b' }, layout: { nav: 'sidebar' },
    pages: [
      page('home', 'Home', 'home', [
        prog('Projects', ['Mobile app v2', 'Partner portal', 'Website refresh', 'Data warehouse'].map((l, i) => ({ label: l, value: [72, 40, 95, 18][i], meta: ['8 tasks left', '21 tasks left', 'Ready to ship', 'Kick-off'][i] })), { span: 5 }),
        list('Reminders', ['Design review at 2pm', 'Send weekly update', 'Renew SSL certificate'].map((t, i) => ({ title: t, subtitle: ['Today', 'Friday', 'In 3 days'][i], icon: 'bell' })), { span: 3 }),
        { type: 'timer', span: 4, title: 'Time tracker', project: 'Mobile app v2', task: 'Checkout flow', seconds: 5230 },
        list('Team collaboration', feed(4), { variant: 'feed', span: 6 }),
        aiChat([{ text: 'Hi! I’m your project buddy. Want a summary of what changed overnight?' }]),
        bar('Progress this week', DAYS.slice(0, 5), [s('Tasks done', [8, 12, 6, 14, 10])], { span: 12, height: 170 })
      ]),
      P.tasks(), P.team(), P.calendar(), P.settings()
    ]
  }),

  version({ id: 'ai-dashboard-v2', order: 37, name: 'Piggy', category: 'Personal fintech with AI', style: 'Clay pastel green, savings goals, assistant', bestFor: 'Consumer money apps: balances, income vs expenses, savings goals, friendly AI tips.', source: SRC('ai-dashboard-v2', 'AI Dashboard v2') }, {
    brand: { name: 'Piggy' }, user: { name: 'Ola Bright', role: 'Personal' },
    theme: { preset: 'clay', accent: '#2f9e44', accent2: '#94d82d' }, layout: { nav: 'sidebar' },
    pages: [
      page('home', 'Home', 'home', [
        kpi('Balance', 9420.75, { format: 'currency', icon: 'wallet', delta: 2.4, span: 4 }), kpi('Income', 4800, { format: 'currency', icon: 'download', delta: 0, span: 4 }), kpi('Expenses', 2614.3, { format: 'currency', icon: 'card', delta: -5.1, invert: true, span: 4 }),
        bar('Income vs expenses', MONTHS.slice(6), [s('Income', [4600, 4700, 4800, 4800, 5100, 4800]), s('Expenses', [3100, 2900, 3300, 2800, 3600, 2614])], { format: 'currency', span: 7 }),
        aiChat([{ text: 'Can I afford a $900 trip in March?', me: true }, { text: 'Yes. If you keep saving $350/month, you’ll have $1,050 in your Travel goal by March.' }]),
        prog('Savings goals', [{ label: 'Emergency fund', value: 3200, max: 5000, icon: 'shield' }, { label: 'Travel', value: 350, max: 1000, icon: 'globe' }, { label: 'New laptop', value: 900, max: 1600, icon: 'zap' }], { format: 'currency', span: 12, multicolor: true })
      ]),
      page('transactions', 'Transactions', 'transfer', [table('Transactions', txnCols, txns(8), { searchable: true })]), P.settings()
    ]
  }),

  version({ id: 'crm-dashboard-v2', order: 38, name: 'Contactly', category: 'CRM', style: 'Clean light, staggered entrance, module tabs on top', bestFor: 'Straightforward CRMs: deals, contacts, companies, tasks, reports.', source: SRC('crm-dashboard-v2', 'CRM Dashboard v2') }, {
    brand: { name: 'Contactly' }, user: { name: 'Gus Ferreira', role: 'Sales rep' },
    theme: { preset: 'clean', accent: '#e03131', accent2: '#ff8787' }, layout: { nav: 'topbar' }, features: { commandPalette: true, undo: true },
    pages: [
      page('deals', 'Deals', 'briefcase', [
        kpi('Open deals', 48, { icon: 'briefcase', delta: 6 }), kpi('Value', 624000, { format: 'compactCurrency', icon: 'wallet', delta: 9 }), kpi('Won', 14, { icon: 'trophy', delta: 17 }), kpi('Lost', 5, { icon: 'x', delta: -20, invert: true }),
        table('Deals', dealCols, deals(8), { searchable: true })
      ]),
      P.contacts(), page('companies', 'Companies', 'briefcase', [list('Companies', Array.from({ length: 8 }, (_, i) => ({ title: c(i), subtitle: (i % 4) + 1 + ' open deals', value: (i + 3) * 9100 })), { format: 'currency', span: 12 })]),
      P.tasks(), P.reports()
    ]
  })
];
