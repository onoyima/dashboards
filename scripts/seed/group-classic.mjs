// "Dashboards" section, classic: v18 → v1
import { MONTHS, DAYS, WEEKS, TODAY, wave, p, c, PEOPLE, kpi, line, bar, donut, list, table, prog, s, page, kanban, pipelineCols, deals, dealCols, txns, txnCols, team, feed, messages, events, agenda, tasks, orders, orderCols, invoices, invoiceCols, P, version } from './lib.mjs';

const SRC = (slug, name) => ({ name, url: 'https://codexrui.com/components/' + slug });
const txPage = () => page('transactions', 'Transactions', 'transfer', [table('Transactions', txnCols, txns(8), { searchable: true })]);
const goals = (o = {}) => prog('Saving goals', [{ label: 'Emergency fund', value: 6400, max: 10000, icon: 'shield' }, { label: 'New car', value: 4100, max: 18000, icon: 'truck' }, { label: 'Vacation', value: 1900, max: 3000, icon: 'globe' }], { format: 'currency', multicolor: true, ...o });

export default [
  version({ id: 'dashboard-v18', order: 39, name: 'Huddle', category: 'Team workspace', style: 'Midnight dark, teal accent, team stats', bestFor: 'Dark-mode team hubs: members, hours, statistics, videos, notifications.', source: SRC('dashboard-v18', 'Dashboard v18') }, {
    brand: { name: 'Huddle' }, user: { name: 'Kit Moreau', role: 'Manager' },
    theme: { preset: 'midnight', accent: '#20c997', accent2: '#4dabf7' }, layout: { nav: 'rail' },
    pages: [
      page('team', 'Team', 'users', [
        kpi('Members', 24, { icon: 'users', delta: 9, span: 3 }), kpi('Hours this week', 812, { icon: 'clock', delta: 4, span: 3 }), kpi('Tasks closed', 146, { icon: 'check', delta: 11, span: 3 }), kpi('Satisfaction', 4.6, { icon: 'star', delta: 2, span: 3 }),
        list('Members', team(6), { span: 4 }),
        line('Hours by week', WEEKS, [s('Hours', wave(780, 60, 8, 6, 301))], { span: 8 }),
        { type: 'gallery', span: 8, title: 'Videos', cols: 3, items: ['Sprint demo', 'All-hands Nov', 'Security basics'].map((t, i) => ({ title: t, subtitle: [24, 52, 15][i] + ' min', icon: 'video', tone: i + 4 })) },
        list('Notifications', feed(4), { variant: 'feed', span: 4 })
      ]),
      P.calendar(), P.tasks(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v17', order: 40, name: 'Sunrise', category: 'Productivity / daily planner', style: 'Soft warm, greeting hero, day planning', bestFor: 'Personal productivity apps: greeting, focus timer, daily plan, habits.', source: SRC('dashboard-v17', 'Dashboard v17') }, {
    brand: { name: 'Sunrise' }, user: { name: 'Ana Silva', role: 'Personal' },
    theme: { preset: 'soft', accent: '#f76707', accent2: '#fab005' }, layout: { nav: 'rail' },
    pages: [
      page('today', 'Today', 'sun', [
        { type: 'hero', span: 8, eyebrow: 'Sunday, December 6', title: 'Plan a calm, focused day', text: '3 meetings, 4 tasks and a 2-hour focus block before lunch.', cta: { label: 'Start focus' }, secondary: { label: 'Add task' }, icon: 'sun' },
        { type: 'timer', span: 4, title: 'Focus', project: 'Deep work', task: 'Write Q1 plan', seconds: 1500 },
        { type: 'checklist', span: 5, title: 'Daily plan', subtitle: '2 of 6 done', items: tasks(6) },
        { type: 'agenda', span: 4, title: 'Schedule', items: agenda(6).slice(0, 4) },
        { type: 'heatmap', span: 3, title: 'Habits', rows: ['Read', 'Walk', 'Water', 'Sleep'], cols: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], values: [[1, 1, 0, 1, 1, 1, 0], [1, 0, 1, 1, 0, 1, 1], [1, 1, 1, 1, 1, 0, 1], [0, 1, 1, 0, 1, 1, 1]] }
      ], { greeting: 'Good morning, {name}' }),
      P.calendar(), P.tasks(6), P.settings()
    ]
  }),

  version({ id: 'dashboard-v16', order: 41, name: 'Globe CRM', category: 'CRM (international)', style: 'Clean light, region breakdown, targets', bestFor: 'International sales CRMs: customers by country, deal stats, targets, recent deals.', source: SRC('dashboard-v16', 'Dashboard v16') }, {
    brand: { name: 'Globe' }, user: { name: 'Aiko Brandt', role: 'Regional director' },
    theme: { preset: 'clean', accent: '#1971c2', accent2: '#3bc9db' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('overview', 'Overview', 'globe', [
        prog('Customers by country', ['United States', 'United Kingdom', 'Nigeria', 'Germany', 'India', 'Brazil'].map((l, i) => ({ label: l, value: [4210, 2140, 1820, 1610, 1290, 880][i], max: 4500, format: 'number', icon: 'globe' })), { span: 5 }),
        { type: 'stats', span: 7, title: 'Deal stats', items: [{ label: 'Open', value: 182, delta: 6 }, { label: 'Won', value: 64, delta: 11 }, { label: 'Lost', value: 21, delta: -9, invert: true }, { label: 'Value', value: 2840000, format: 'compactCurrency', delta: 7 }] },
        prog('Sales targets', ['Americas', 'EMEA', 'APAC'].map((l, i) => ({ label: l, value: [1.12, 0.84, 0.51][i] * 1e6, max: [1.4, 1.1, 0.8][i] * 1e6 })), { format: 'compactCurrency', span: 7 }),
        table('Recent deals', dealCols, deals(6))
      ]),
      P.pipeline(), P.contacts(), P.reports(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v15', order: 42, name: 'Lingo', category: 'Education / language learning', style: 'Clay pastel, playful, streaks and friends', bestFor: 'Learning apps: courses, homework, performance chart, friends leaderboard, streaks.', source: SRC('dashboard-v15', 'Dashboard v15') }, {
    brand: { name: 'Lingo' }, user: { name: 'Sami Koval', role: 'Learner' },
    theme: { preset: 'clay', accent: '#1c7ed6', accent2: '#f783ac' }, layout: { nav: 'sidebar' },
    pages: [
      page('learn', 'Learn', 'book', [
        kpi('Day streak', 42, { icon: 'flame', delta: 5, span: 4, color: '#f76707', accent: true }), kpi('XP this week', 1840, { icon: 'zap', delta: 12, span: 4 }), kpi('Words learned', 1260, { icon: 'book', delta: 4, span: 4 }),
        prog('Courses', ['Spanish B1', 'Japanese A2', 'French A1'].map((l, i) => ({ label: l, value: [64, 38, 12][i], meta: ['Unit 7 of 11', 'Unit 4 of 10', 'Unit 1 of 8'][i] })), { span: 4, multicolor: true }),
        { type: 'checklist', span: 4, title: 'Homework', subtitle: '1 of 4 done', items: [{ title: 'Listening: market dialogue', tag: 'Spanish', done: true }, { title: 'Kanji set 12', tag: 'Japanese', due: 'Today' }, { title: 'Write 5 sentences', tag: 'Spanish', due: 'Tue' }, { title: 'Numbers quiz', tag: 'French', due: 'Wed' }] },
        list('Friends', PEOPLE.slice(3, 8).map((n, i) => ({ title: n, subtitle: [2410, 1980, 1840, 1500, 990][i] + ' XP' })), { span: 4, ranked: true }),
        line('Performance', WEEKS, [s('Score', [62, 68, 66, 74, 78, 81, 79, 86])], { format: 'percent', span: 12, height: 190 })
      ], { greeting: '¡Hola, {name}!' }),
      P.calendar(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v14', order: 43, name: 'Vault', category: 'Business banking', style: 'Clean light navy, limits and activity table', bestFor: 'Business banking and spend management: balances, transfers, spending limits, activity.', source: SRC('dashboard-v14', 'Dashboard v14') }, {
    brand: { name: 'Vault' }, user: { name: 'Owen Price', role: 'CFO' },
    theme: { preset: 'clean', accent: '#364fc7', accent2: '#4c6ef5' }, layout: { nav: 'sidebar' }, features: { commandPalette: true },
    pages: [
      page('accounts', 'Accounts', 'wallet', [
        kpi('Operating', 412800, { format: 'currency', icon: 'wallet', delta: 2.1, span: 4, accent: true }), kpi('Savings', 1250000, { format: 'compactCurrency', icon: 'shield', delta: 0.4, span: 4 }), kpi('Cards spend', 38400, { format: 'currency', icon: 'card', delta: 6, invert: true, span: 4 }),
        { type: 'actions', span: 4, title: 'Transfers', items: [{ label: 'Pay bill', icon: 'invoice' }, { label: 'Transfer', icon: 'transfer' }, { label: 'Payroll', icon: 'users' }, { label: 'New card', icon: 'card' }] },
        prog('Spending limits', ['Marketing team', 'Engineering', 'Sales travel', 'Office'].map((l, i) => ({ label: l, value: [8200, 14600, 6900, 1200][i], max: [10000, 20000, 6000, 3000][i] })), { format: 'currency', span: 8 }),
        table('Activity', txnCols, txns(7))
      ]),
      txPage(), P.invoices(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v13', order: 44, name: 'Campus Control', category: 'Education admin', style: 'Clean light green, approvals queue', bestFor: 'Course and school administration: approvals, admin desk, learner progress.', source: SRC('dashboard-v13', 'Dashboard v13') }, {
    brand: { name: 'Campus' }, user: { name: 'Dr. Ines Ward', role: 'Program admin' },
    theme: { preset: 'clean', accent: '#2b8a3e', accent2: '#69db7c' }, layout: { nav: 'sidebar' },
    pages: [
      page('desk', 'Admin desk', 'grid', [
        kpi('Learners', 3840, { icon: 'users', delta: 6 }), kpi('Courses', 42, { icon: 'book', delta: 2 }), kpi('Pending approvals', 17, { icon: 'check', delta: 13, invert: true }), kpi('Completion', 71.4, { format: 'percent', icon: 'trophy', delta: 3 }),
        { type: 'checklist', span: 6, title: 'Approvals queue', subtitle: '0 of 5 done', items: ['Course: Data Literacy 2', 'Refund: Sami Koval', 'Instructor: Grace Lin', 'Certificate batch #14', 'Syllabus change: UX 101'].map((t, i) => ({ title: t, tag: ['Course', 'Billing', 'Staff', 'Certs', 'Course'][i] })) },
        prog('Progress by cohort', ['Autumn A', 'Autumn B', 'Winter A', 'Evening'].map((l, i) => ({ label: l, value: [88, 74, 41, 63][i] })), { span: 6 }),
        table('Enrolments', [{ key: 'name', label: 'Learner', type: 'person' }, { key: 'course', label: 'Course' }, { key: 'progress', label: 'Progress', type: 'progress' }, { key: 'status', label: 'Status', type: 'badge' }], PEOPLE.slice(0, 6).map((n, i) => ({ name: n, course: ['UX 101', 'Data Literacy', 'Python I', 'UX 101', 'Marketing', 'Python I'][i], progress: [92, 45, 67, 100, 12, 80][i], status: ['Active', 'Active', 'Review', 'Completed', 'Pending', 'Active'][i] })))
      ]),
      P.calendar(), P.team(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v12', order: 45, name: 'Pocket Bank', category: 'Consumer banking', style: 'Glass dark violet, card + engagement chart', bestFor: 'Mobile-style banking dashboards: card, engagement, payment history, goals.', source: SRC('dashboard-v12', 'Dashboard v12') }, {
    brand: { name: 'Pocket' }, user: { name: 'Rae Kim', role: 'Personal' },
    theme: { preset: 'glass-dark', accent: '#7950f2', accent2: '#e64980' }, layout: { nav: 'rail' },
    pages: [
      page('home', 'Home', 'home', [
        { type: 'bankcard', span: 4, label: 'Main card', balance: 6240.18, last4: '3318', holder: 'RAE KIM', expiry: '08/29', network: 'VISA', actions: [{ label: 'Pay', icon: 'send' }, { label: 'Top up', icon: 'plus' }, { label: 'Freeze', icon: 'lock' }] },
        line('Engagement', DAYS, [s('Spend', [42, 88, 35, 120, 76, 190, 64]), s('Saved', [20, 20, 25, 20, 30, 20, 40])], { format: 'currency', span: 8 }),
        list('Payment history', txns(5), { span: 7 }), goals({ span: 5 })
      ]),
      txPage(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v11', order: 46, name: 'Curve', category: 'Personal finance', style: 'Clean light teal, smooth statistics curve', bestFor: 'Savings-focused finance apps: statistics curve, savings, goals, transactions.', source: SRC('dashboard-v11', 'Dashboard v11') }, {
    brand: { name: 'Curve' }, user: { name: 'Malik Jones', role: 'Personal' },
    theme: { preset: 'clean', accent: '#0ca678', accent2: '#20c997', radius: 22 }, layout: { nav: 'sidebar' },
    pages: [
      page('overview', 'Overview', 'home', [
        line('Statistics', MONTHS, [s('Balance', wave(12, 2, 12, 0.6, 351).map((x) => x * 1000))], { format: 'currency', span: 8, height: 240 }),
        kpi('Savings', 14820, { format: 'currency', icon: 'shield', delta: 4.8, span: 4, accent: true, trend: wave(30, 6, 10, 1.2, 352) }),
        goals({ span: 5 }), list('Transactions', txns(6), { span: 7 })
      ]),
      txPage(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v10', order: 47, name: 'Gateway', category: 'Admin with sign-in', style: 'Glass light, opens on a sign-in screen', bestFor: 'Any admin that needs a matching login screen out of the box; client portals.', source: SRC('dashboard-v10', 'Dashboard v10') }, {
    brand: { name: 'Gateway' }, user: { name: 'Ari Novak', role: 'Admin' },
    theme: { preset: 'glass', accent: '#1098ad', accent2: '#7048e8' }, layout: { nav: 'sidebar' }, features: { signIn: { title: 'Welcome back', subtitle: 'Sign in to Gateway', email: 'admin@example.com' }, commandPalette: true },
    pages: [
      page('home', 'Home', 'home', [
        kpi('Users', 12840, { icon: 'users', delta: 4.1 }), kpi('Sessions', 48210, { format: 'compact', icon: 'activity', delta: 7.9 }), kpi('Revenue', 84200, { format: 'currency', icon: 'wallet', delta: 5.2 }), kpi('Tickets', 23, { icon: 'message', delta: -12, invert: true }),
        line('Sessions', MONTHS, [s('Sessions', wave(40, 8, 12, 0.8, 361).map((x) => x * 1000))], { format: 'compact' }),
        list('Activity', feed(5), { variant: 'feed' })
      ]),
      P.contacts({ title: 'Users' }), P.reports(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v8', order: 48, name: 'Pulse Health', category: 'Health & wellness', style: 'Soft warm, rose accent, habit grid', bestFor: 'Health trackers: activity, steps, sleep, habits; wellness and care apps.', source: SRC('dashboard-v8', 'Dashboard v8') }, {
    brand: { name: 'Pulse' }, user: { name: 'Lea Martin', role: 'Member' },
    theme: { preset: 'soft', accent: '#e64980', accent2: '#f783ac' }, layout: { nav: 'sidebar' },
    pages: [
      page('today', 'Today', 'heart', [
        kpi('Steps', 8432, { icon: 'activity', delta: 12, trend: [6200, 7100, 5400, 9100, 8800, 10200, 8432], trendStyle: 'bars' }), kpi('Sleep', 7.4, { unit: 'h', icon: 'moon', delta: 5 }), kpi('Heart rate', 64, { unit: 'bpm', icon: 'heart', delta: -2, invert: true }), kpi('Active minutes', 48, { icon: 'flame', delta: 9 }),
        bar('Activity this week', DAYS, [s('Active minutes', [32, 45, 28, 60, 52, 75, 48])], { span: 6, highlight: 6 }),
        line('Sleep', DAYS, [s('Hours', [6.8, 7.2, 6.1, 7.9, 7.4, 8.6, 7.4])], { span: 6, area: true }),
        { type: 'heatmap', span: 6, title: 'Habit grid', rows: ['Meditate', 'Stretch', 'Water', 'No sugar', 'Read'], cols: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], values: [[1, 1, 1, 0, 1, 1, 1], [0, 1, 0, 1, 1, 0, 1], [1, 1, 1, 1, 1, 1, 0], [1, 0, 0, 1, 0, 1, 1], [1, 1, 0, 1, 1, 1, 1]], legend: ['Missed', 'Done'] },
        list('Activities', ['Morning run · 5.2 km', 'Yoga · 30 min', 'Cycling · 14 km', 'Swim · 1 km'].map((t, i) => ({ title: t, subtitle: ['Today 7:10', 'Yesterday', 'Thu', 'Tue'][i], value: [412, 120, 380, 290][i], meta: 'kcal', icon: ['activity', 'heart', 'zap', 'globe'][i] })), { span: 6 })
      ], { greeting: 'Hi {name}' }),
      P.calendar(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v7', order: 49, name: 'Stride', category: 'Fitness', style: 'Neon dark, lime accent, diet plan', bestFor: 'Fitness and training apps: calories, steps, runs, diet plans.', source: SRC('dashboard-v7', 'Dashboard v7') }, {
    brand: { name: 'Stride' }, user: { name: 'Cole Rivers', role: 'Athlete' },
    theme: { preset: 'neon', accent: '#94d82d', accent2: '#38d9a9' }, layout: { nav: 'rail' },
    pages: [
      page('dashboard', 'Dashboard', 'activity', [
        kpi('Calories', 2140, { unit: 'kcal', icon: 'flame', delta: 6, trend: wave(30, 10, 10, 0.5, 381) }), kpi('Steps', 11240, { icon: 'activity', delta: 14 }), kpi('Distance', 42.6, { unit: 'km', icon: 'map', delta: 9 }), kpi('VO₂ max', 51, { icon: 'heart', delta: 2 }),
        line('Runs', WEEKS, [s('Km', [18, 22, 19, 26, 24, 31, 28, 34])], { span: 8 }),
        { type: 'gauge', span: 4, title: 'Daily goal', value: 78, format: 'percent', caption: 'of 14,000 steps' },
        prog('Diet plan', [{ label: 'Protein', value: 128, max: 160 }, { label: 'Carbs', value: 210, max: 260 }, { label: 'Fat', value: 54, max: 70 }, { label: 'Water (L)', value: 2.1, max: 3 }], { format: 'number', span: 6, multicolor: true }),
        list('Recent runs', ['Tempo run', 'Long run', 'Intervals', 'Recovery'].map((t, i) => ({ title: t, subtitle: ['8.2 km · 4:41/km', '21.1 km · 5:12/km', '6 × 800 m', '5 km · 6:05/km'][i], meta: ['Today', 'Sat', 'Thu', 'Wed'][i], icon: 'activity' })), { span: 6 })
      ]),
      P.calendar(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v5', order: 50, name: 'Smart Spend', category: 'Personal finance', style: 'Clean light orange, spending wheel, tips', bestFor: 'Budgeting apps: transactions, spending wheel, transfers, budgets, tips.', source: SRC('dashboard-v5', 'Dashboard v5') }, {
    brand: { name: 'Smart Spend' }, user: { name: 'Yara Nunes', role: 'Personal' },
    theme: { preset: 'clean', accent: '#f76707', accent2: '#ffa94d' }, layout: { nav: 'sidebar' },
    pages: [
      page('home', 'Home', 'home', [
        donut('Spending wheel', [{ label: 'Housing', value: 1400 }, { label: 'Food', value: 620 }, { label: 'Transport', value: 280 }, { label: 'Fun', value: 240 }, { label: 'Other', value: 180 }], { format: 'currency', span: 5, size: 190 }),
        { type: 'actions', span: 3, title: 'Transfer', items: PEOPLE.slice(0, 4).map((n) => ({ label: n.split(' ')[0], icon: 'user', toast: 'Transfer to ' + n })) },
        prog('Budget', ['Food', 'Transport', 'Fun'].map((l, i) => ({ label: l, value: [620, 280, 240][i], max: [700, 250, 300][i] })), { format: 'currency', span: 4 }),
        list('Transactions', txns(6), { span: 8 }),
        { type: 'note', span: 4, icon: 'sparkle', title: 'Tip', text: 'You’re $30 over on transport. Switching two rides a week to transit would get you back under budget.' }
      ]),
      txPage(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v3', order: 51, name: 'Homebase', category: 'Personal workspace', style: 'Clean light with pink accent', bestFor: 'Simple personal dashboards: projects, details, calendar, inbox.', source: SRC('dashboard-v3', 'Dashboard v3') }, {
    brand: { name: 'Homebase' }, user: { name: 'Elsa Byrne', role: 'Designer' },
    theme: { preset: 'clean', accent: '#d6336c', accent2: '#f783ac' }, layout: { nav: 'sidebar' },
    pages: [
      page('home', 'Home', 'home', [
        prog('Projects', ['Brand book', 'App icons', 'Pitch deck'].map((l, i) => ({ label: l, value: [80, 45, 20][i], meta: c(i + 6) })), { span: 4 }),
        { type: 'profile', span: 4, name: 'Elsa Byrne', role: 'Designer', about: 'Based in Dublin. Available from January.', stats: [{ label: 'Projects', value: 31 }, { label: 'Clients', value: 12 }, { label: 'Awards', value: 3 }] },
        { type: 'calendar', span: 4, title: 'Calendar', today: TODAY, events: events(), upcoming: 2 },
        list('Inbox', messages(5), { span: 12, variant: 'inbox' })
      ]),
      P.calendar(), P.inbox(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v2', order: 52, name: 'Insight', category: 'Finance analytics', style: 'Midnight dark, animated stat chips', bestFor: 'Fintech analytics: income, active users, transactions; investor-style overviews.', source: SRC('dashboard-v2', 'Dashboard v2') }, {
    brand: { name: 'Insight' }, user: { name: 'Pia Larsen', role: 'Analyst' },
    theme: { preset: 'midnight', accent: '#fab005', accent2: '#ff922b' }, layout: { nav: 'sidebar' },
    pages: [
      page('analytics', 'Analytics', 'analytics', [
        kpi('Income', 184200, { format: 'currency', icon: 'wallet', delta: 8.4, trend: wave(30, 10, 10, 1, 401) }), kpi('Active users', 28410, { format: 'compact', icon: 'users', delta: 5.2, trend: wave(30, 10, 10, 1, 402) }), kpi('Transactions', 94120, { format: 'compact', icon: 'transfer', delta: 11, trend: wave(30, 10, 10, 1, 403) }), kpi('Avg ticket', 64.2, { format: 'currency', icon: 'tag', delta: -1.2 }),
        bar('Income by month', MONTHS, [s('Income', wave(150, 20, 12, 3, 404).map((x) => x * 1000))], { format: 'currency', span: 8 }),
        donut('Users by plan', [{ label: 'Free', value: 18200 }, { label: 'Plus', value: 7300 }, { label: 'Business', value: 2910 }], { format: 'compact' }),
        table('Transactions', txnCols, txns(6))
      ]),
      txPage(), P.settings()
    ]
  }),

  version({ id: 'dashboard-v1', order: 53, name: 'First Light', category: 'Personal finance', style: 'Clean light indigo, money flow + goals', bestFor: 'Starter personal-finance dashboards: balance, income, expenses, money flow, saving goals.', source: SRC('dashboard-v1', 'Dashboard v1') }, {
    brand: { name: 'First Light' }, user: { name: 'Remi Adeyemi', role: 'Personal' },
    theme: { preset: 'clean', accent: '#5f3dc4', accent2: '#845ef7' }, layout: { nav: 'sidebar' },
    pages: [
      page('dashboard', 'Dashboard', 'home', [
        kpi('Total balance', 32480.65, { format: 'currency', icon: 'wallet', delta: 3.8, span: 4, accent: true }), kpi('Income', 7400, { format: 'currency', icon: 'download', delta: 5.1, span: 4 }), kpi('Expenses', 4120, { format: 'currency', icon: 'card', delta: 2.3, invert: true, span: 4 }),
        line('Money flow', MONTHS, [s('Income', wave(7000, 600, 12, 30, 411)), s('Expenses', wave(4200, 500, 12, 10, 412))], { format: 'currency', span: 8 }),
        goals(), list('Recent transactions', txns(5), { span: 12 })
      ]),
      txPage(), P.settings()
    ]
  })
];
