// ai-dashboard-v5 rebuilt from its full preview (docs/captures/ai-dashboard-v5.md). Skin: forest (deep green, mint, hatched bars).
import { kpi, bar, list, table, s, page, version, USER_NAME } from '../lib.mjs';

const TEAM = [['Alexandra Deff', 'Product designer', 'Repo migration', 'Completed'], ['Edwin Adenike', 'Frontend engineer', 'Auth flow for the mobile app', 'In progress'], ['Isaac Oluwatemilorun', 'Backend engineer', 'Search and filter for the API', 'Pending'], ['David Oshodi', 'QA engineer', 'Responsive layout checks', 'In progress'], [USER_NAME, 'Project lead', 'Q1 roadmap review', 'In progress']];
const PROJ = [['Develop API endpoints', 'Nov 26, 2026', 'code'], ['Onboarding flow', 'Nov 28, 2026', 'user'], ['Build dashboard', 'Nov 30, 2026', 'grid'], ['Optimize page load', 'Dec 5, 2026', 'zap'], ['Cross-browser testing', 'Dec 6, 2026', 'check']];

export default version({ id: 'ai-dashboard-v5', order: 36, name: 'Buddy Projects', category: 'Project management with AI', style: 'Light grey page, pale sidebar, white r28 cards with a soft green shadow, deep forest-green hero cards with hatched bars, mint accents and pill buttons; an AI orb called Mint; Plus Jakarta Sans', bestFor: 'Teams that plan projects and tasks: project KPIs, weekly analytics, reminders, team status, a progress gauge, a time tracker, task list, calendar, analytics and team pages.', source: { name: 'AI Dashboard v5', url: 'https://codexrui.com/components/ai-dashboard-v5' }, rebuilt: true }, {
  user: { name: 'x', role: 'Project lead' },
  theme: { preset: 'clean', skin: 'forest', accent: '#2c5f42', accent2: '#78bb94', radius: 28 },
  layout: { nav: 'sidebar', promo: { title: 'Download our mobile app', text: 'Get easy access to your tasks on the go.', cta: 'Download' } },
  features: { commandPalette: true, searchPlaceholder: 'Search task', palettes: [{ name: 'Forest', accent: '#2c5f42', accent2: '#78bb94' }, { name: 'Indigo', accent: '#4c67e6', accent2: '#9db0ff' }, { name: 'Clay', accent: '#a65b3a', accent2: '#e8b08e' }, { name: 'Ink', accent: '#020503', accent2: '#78bb94' }] },
  notifications: [{ title: 'Meeting with Arc Studio at 2:00 pm', time: 'In 3 h', from: 'Reminders' }, { title: 'Edwin moved “Auth flow” to In progress', time: '20 min ago', from: 'Edwin Adenike' }, { title: 'Mint: 2 tasks are due today', time: 'Today', from: 'Mint' }],
  pages: [
    page('dashboard', 'Dashboard', 'grid', [
      { type: 'kpigrid', span: 12, cols: 4, items: [['Total projects', 24], ['Ended projects', 10], ['Running projects', 12], ['Pending project', 2]].map(([label, value], i) => ({ label, value, delta: [5, 6, 2, 0][i] || null, deltaLabel: i === 3 ? 'On discuss' : 'Increased from last month', highlight: i === 0 })) },
      bar('Project analytics', ['S', 'M', 'T', 'W', 'T', 'F', 'S'], [s('Activity', [30, 52, 74, 88, 40, 22, 35])], { span: 5, subtitle: 'Peak 74% on Tuesday' }),
      { type: 'hero', span: 3, eyebrow: 'Reminders', title: 'Arc Studio *call*', text: '2:00 – 4:00 pm', cta: { label: 'Start meeting' } },
      list('Project', PROJ.map(([title, due, icon]) => ({ title, subtitle: 'Due date: ' + due, icon: icon === 'code' ? 'file' : icon })), { span: 4, action: '+ New' }),
      list('Team collaboration', TEAM.slice(0, 4).map(([title, , task, badge]) => ({ title, subtitle: 'Working on ' + task, badge })), { span: 5, action: 'Add member' }),
      { type: 'gauge', span: 4, title: 'Project progress', value: 41, max: 100, format: 'percent', caption: 'Project ended', stroke: 18 },
      { type: 'timer', span: 3, dark: true, title: 'Time tracker', project: 'Build dashboard', task: 'Layout and charts', seconds: 5050, running: true }
    ], { subtitle: 'Plan, prioritize, and accomplish your tasks with ease.', actions: [{ label: 'Add project' }, { label: 'Import data' }] }),
    page('tasks', 'Tasks', 'check', [
      table('Tasks', [{ key: 't', label: 'Task', type: 'strong' }, { key: 'p', label: 'Project' }, { key: 'prio', label: 'Priority', type: 'badge' }, { key: 'due', label: 'Due' }, { key: 'status', label: 'Status', type: 'badge' }], [['Write endpoint docs', 0, 'High', 'Dec 8', 'To do'], ['Wire up sign-in screen', 1, 'High', 'Dec 7', 'In progress'], ['Chart components', 2, 'Medium', 'Dec 9', 'In progress'], ['Lazy-load images', 3, 'Medium', 'Dec 10', 'To do'], ['Safari layout bugs', 4, 'High', 'Dec 7', 'To do'], ['Empty states', 2, 'Low', 'Dec 12', 'To do'], ['Rate limiting', 0, 'Medium', 'Dec 11', 'Done'], ['Welcome email copy', 1, 'Low', 'Dec 14', 'To do']].map(([t, p, prio, due, status]) => ({ t, p: PROJ[p][0], prio, due, status })), { tabs: ['All 16', 'To do 10', 'In progress 4', 'Done 2'], search: true })
    ], { subtitle: '12 open tasks', badge: 12, actions: [{ label: 'New task' }] }),
    page('calendar', 'Calendar', 'calendar', [
      { type: 'monthgrid', span: 8, month: '2026-12', today: '2026-12-07', kinds: { Meeting: '#2c5f42', 'Project deadline': '#4c67e6' }, events: [['05', 'Optimize page load', 'Project deadline'], ['06', 'Cross-browser testing', 'Project deadline'], ['07', 'Arc Studio', 'Meeting'], ['09', 'Design review', 'Meeting'], ['14', 'Sprint planning', 'Meeting'], ['18', 'Mobile beta', 'Project deadline'], ['22', 'Retro', 'Meeting']].map(([d, title, kind]) => ({ date: '2026-12-' + d, title, kind })) },
      { type: 'agenda', span: 4, title: 'Monday, 7 December', items: [{ time: '10:00', title: 'Stand-up', subtitle: 'Team · 15 min' }, { time: '14:00', title: 'Meeting with Arc Studio', subtitle: '02.00 – 04.00 pm' }] }
    ], { subtitle: 'December 2026', actions: [{ label: 'New meeting' }] }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('Completion rate', 41, { format: 'percent', icon: 'target', sub: '10 of 24 projects' }), kpi('Tasks finished', 38, { icon: 'check', delta: 12 }), kpi('Hours tracked', 126, { icon: 'clock', delta: 8 }), kpi('Team members', 5, { icon: 'users', sub: '2 working now' }),
      bar('Project analytics', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [s('Activity', [52, 74, 88, 40, 61, 22, 30])], { span: 8, tabs: ['Week', 'Month'] }),
      { type: 'gauge', span: 4, title: 'Project progress', value: 41, max: 100, format: 'percent', caption: '10 ended · 12 running · 2 pending', stroke: 18 },
      bar('Open tasks by person', TEAM.map((t) => t[0].split(' ')[0]), [s('Open tasks', [2, 4, 3, 2, 1])], { span: 6 }),
      { type: 'donut', span: 6, title: 'Projects by status', items: [{ label: 'Ended', value: 10 }, { label: 'Running', value: 12 }, { label: 'Pending', value: 2 }] }
    ], { subtitle: 'How the team is doing', actions: [{ label: 'Export' }] }),
    page('team', 'Team', 'users', [
      { type: 'reps', span: 12, cols: 3, items: TEAM.map(([name, role, task, st], i) => ({ name, role, status: st === 'Pending' ? 'Away' : 'Online', pct: [100, 64, 30, 55, 72][i], quota: [2, 4, 3, 2, 1][i] + ' open', stats: [{ label: 'Working on', value: task.split(' ').slice(0, 2).join(' ') }, { label: 'Open tasks', value: [2, 4, 3, 2, 1][i] }, { label: 'Done', value: [14, 9, 6, 11, 5][i] }] })) }
    ], { subtitle: '5 members', actions: [{ label: 'Add member' }] }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Profile', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Email', value: 'clinton@techdsolution.com' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Appearance', fields: [{ label: 'Dark mode', help: 'Spills across the page', type: 'toggle', value: false }, { label: 'Reduce motion', type: 'toggle', value: false }, { label: 'Intro animation', type: 'select', options: ['On', 'Off', 'Replay now'], value: 'On' }] },
      { type: 'settings', span: 6, title: 'Assistant', fields: [{ label: 'Show the Mint orb', type: 'toggle', value: true }, { label: 'Speak answers', type: 'toggle', value: false }, { label: 'Voice', type: 'select', options: ['Calm', 'Bright'], value: 'Calm' }] },
      { type: 'settings', span: 6, title: 'Notifications', fields: [['Task assigned', true], ['Due today', true], ['Weekly summary', false]].map(([label, value]) => ({ label, type: 'toggle', value })) }
    ], { subtitle: 'Profile, look and assistant', actions: [{ label: 'Save' }] })
  ]
});
