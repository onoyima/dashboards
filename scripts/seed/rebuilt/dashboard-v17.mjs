// dashboard-v17 rebuilt from its full preview (docs/captures/dashboard-v17.md). Skin: lavender (icon+label column, indigo + mint, deep tinted shadows).
import { kpi, bar, donut, list, table, s, page, version, USER_NAME } from '../lib.mjs';

const PEOPLE = ['Ava Moreno', 'Jonah Pike', 'Sara Lind', 'Kofi Mensah', 'Mia Torres', 'Raj Patel'];
const TASKS = [
  { title: 'Landing page wireframes', tag: 'UX/UI design', due: 'Dec 9', done: false },
  { title: 'Logo refresh · 3 directions', tag: 'Logo', due: 'Dec 10', done: false },
  { title: 'Motion study for onboarding', tag: 'Motion design', due: 'Dec 11', done: true },
  { title: 'Research notes → summary', tag: 'Data research', due: 'Dec 12', done: false },
  { title: 'Typography scale review', tag: 'Typography', due: 'Dec 14', done: false }
];
const ASSIGN = [['Motion design', 'Onboarding micro-interactions', 'High', 'Ava Moreno'], ['Logo', 'Brand mark refresh', 'Medium', 'Jonah Pike'], ['Data research', 'Note-taking habits survey', 'High', 'Sara Lind'], ['Typography', 'Editor type scale', 'Low', 'Mia Torres']];
const assignments = table('Assignments', [{ key: 't', label: 'Assignment', type: 'strong' }, { key: 'tag', label: 'Category', type: 'badge' }, { key: 'p', label: 'Priority', type: 'badge' }, { key: 'who', label: 'Assignee', type: 'person' }], ASSIGN.map(([tag, t, p, who]) => ({ t, tag, p, who })), { span: 8, action: 'Add new assignment', badges: { High: 'bad', Medium: 'warn', Low: 'good' } });
const rings = { type: 'rings', span: 4, title: 'Progress', items: [{ label: 'Data research · Marketing', value: 90 }, { label: 'UX/UI design · Typography', value: 65 }] };
const week = { type: 'weekgrid', span: 8, title: 'This week', subtitle: 'Fri 14 – Thu 20', days: ['Fri 14', 'Sat 15', 'Sun 16', 'Mon 17', 'Tue 18', 'Wed 19', 'Thu 20'], start: 9, end: 17, kinds: { Meeting: '#6c63ec', Design: '#4cc9a6', Interview: '#ff6b81', Focus: '#f2b64c' }, events: [[0, 10, 1, 'Team meeting · +6', 'Meeting'], [0, 13, 2, 'UI design', 'Design'], [1, 11, 1, 'Focus block', 'Focus'], [3, 9, 1, 'Meeting with new client · +4', 'Meeting'], [3, 14, 1, 'Interview', 'Interview'], [4, 10, 2, 'Landing design', 'Design'], [5, 15, 1, 'Board meeting', 'Meeting'], [6, 12, 2, 'Writing sprint', 'Focus']] };
const NOTIFS = [['Upcoming event', 'Landing design meeting · in 05 min', 'Now', 'Events'], ['Message from Jonah Pike', '“Can you check the new logo directions?”', '4m', 'Messages'], ['Sara Lind mentioned you', 'in Research notes → summary', '18m', 'Mentions'], ['Sync complete', '87 notes synced across 3 devices', '1h', 'All'], ['Board meeting invite', 'Thu 20 · 15:00 · Room 4', '2h', 'Events'], ['Ava Moreno replied', '“Motion study looks great!”', '3h', 'Messages'], ['Kofi Mensah mentioned you', 'in Typography scale review', 'Yesterday', 'Mentions']];
const notifList = (n, span) => list('Notifications', NOTIFS.slice(0, n).map(([title, subtitle, meta], i) => ({ title, subtitle, meta, icon: ['calendar', 'message', 'user', 'refresh', 'calendar', 'message', 'user'][i], unread: i < 3 })), { span, action: 'Clear', variant: 'feed' });

export default version({ id: 'dashboard-v17', order: 40, name: 'Jotwell', category: 'Notes and productivity workspace', style: 'Lavender-grey page, a transparent icon-and-label column, white r22 cards with deep indigo-tinted shadows, indigo / violet accent with mint and coral, a greeting hero with three feature tiles; Urbanist', bestFor: 'Notes and productivity apps: plan the day, assignments, week timeline, today tasks with progress, notifications, calendar, messages, activity streaks, workflows and integrations.', source: { name: 'Dashboard v17', url: 'https://codexrui.com/components/dashboard-v17' }, rebuilt: true }, {
  user: { name: 'x', role: 'Product designer' },
  theme: { preset: 'clean', skin: 'lavender', accent: '#6c63ec', accent2: '#4cc9a6', radius: 22 },
  layout: { nav: 'sidebar' },
  features: { commandPalette: true, searchPlaceholder: 'Search or type command', palettes: [{ name: 'Indigo', accent: '#6c63ec', accent2: '#4cc9a6' }, { name: 'Coral', accent: '#ff6b81', accent2: '#6c63ec' }, { name: 'Mint', accent: '#2fb48d', accent2: '#6c63ec' }, { name: 'Sky', accent: '#3b8cf6', accent2: '#4cc9a6' }] },
  notifications: [{ title: 'Landing design meeting in 5 min', time: 'Now', from: 'Calendar' }, { title: 'Jonah Pike sent a message', time: '4 min ago', from: 'Messages' }, { title: 'Sara Lind mentioned you', time: '18 min ago', from: 'Notes' }],
  pages: [
    page('dashboard', 'Dashboard', 'grid', [
      { type: 'hero', span: 8, eyebrow: 'Monday, December 7', title: 'Hi, Clinton! What are your *plans* for today?', text: 'Stay organized, sync your notes and collaborate with your team in one place.', stats: [{ label: 'Stay organized', value: '12 notes' }, { label: 'Sync your notes', value: '3 devices' }, { label: 'Collaborate and share', value: '6 people' }], cta: { label: 'New note' }, secondary: { label: 'Plan my day' }, icon: 'book' },
      notifList(3, 4),
      assignments, rings,
      week,
      { type: 'checklist', span: 4, title: 'Today tasks', subtitle: '+2 · Duration 02 h 45 m', action: 'Share', items: TASKS.slice(0, 4) },
      { type: 'progress', span: 8, title: 'Task progress', subtitle: 'Started Dec 1 · comments and files on each task', items: TASKS.map((t, i) => ({ label: t.title, value: [64, 40, 100, 82, 25][i], meta: [3, 1, 5, 2, 0][i] + ' comments · ' + [2, 4, 1, 3, 1][i] + ' files · due ' + t.due })) },
      { type: 'note', span: 4, title: 'Go premium!', text: 'Unlimited notes, version history and shared workspaces for your whole team.', icon: 'sparkle', cta: { label: 'Find out more' } },
      { type: 'agenda', span: 6, title: 'Board meeting', subtitle: 'Thu 20 Dec · 15:00 – 16:00 · Room 4', items: [{ time: '15:00', title: 'Q4 product review', subtitle: 'Reschedule or accept invite', people: PEOPLE.slice(0, 4) }, { time: '15:40', title: 'Roadmap Q1', subtitle: 'Owner ' + PEOPLE[2], people: PEOPLE.slice(2, 5) }] },
      { type: 'actions', span: 6, title: 'Quick actions', cols: 2, items: [{ label: 'New note', subtitle: 'Blank or template', icon: 'edit' }, { label: 'New task', subtitle: 'Add to today', icon: 'check' }, { label: 'Schedule event', subtitle: 'Calendar', icon: 'calendar' }, { label: 'Share board', subtitle: 'Invite people', icon: 'users' }] }
    ], { subtitle: 'Your day at a glance', actions: [{ label: 'Share' }, { label: 'Export data' }], tabs: ['Grid', 'List', 'Board'] }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('Notes created', 87, { icon: 'edit', delta: 12 }), kpi('Tasks completed', 34, { icon: 'check', delta: 8 }), kpi('Focus hours', 26, { icon: 'clock', delta: 5 }), kpi('Meetings', 11, { icon: 'calendar', delta: -9, invert: true }),
      bar('Notes created', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [s('Notes', [14, 18, 11, 16, 19, 5, 4])], { span: 8, highlight: 4, tabs: ['Week', 'Month', 'Year'] }),
      donut('Time by category', [['Design', 38], ['Research', 24], ['Meetings', 22], ['Writing', 16]].map(([label, value]) => ({ label, value })), { span: 4, format: 'percent', center: { label: 'Total', value: '42h' } }),
      list('Top collaborators', PEOPLE.slice(0, 5).map((title, i) => ({ title, subtitle: [24, 19, 15, 11, 8][i] + ' shared notes', value: [42, 35, 28, 20, 14][i] + ' edits' })), { span: 6, ranked: true }),
      { ...rings, span: 6 }
    ], { subtitle: 'How you spent this week', badge: 'new', actions: [{ label: 'Export' }] }),
    page('notifications', 'Notifications', 'bell', [
      { ...notifList(7, 8), tabs: ['All 7', 'Unread 3', 'Events 2', 'Messages 2', 'Mentions 2'], subtitle: 'You have 3 unread', action: 'Mark all as read' },
      { type: 'settings', span: 4, title: 'Preferences', fields: [{ label: 'Mentions & replies', type: 'toggle', value: true }, { label: 'Meeting reminders', type: 'toggle', value: true }, { label: 'Daily email digest', type: 'toggle', value: false }, { label: 'Sync alerts', type: 'toggle', value: true }] }
    ], { subtitle: 'You have 3 unread', badge: '3', actions: [{ label: 'Mark all as read' }, { label: 'Clear' }] }),
    page('calendar', 'Calendar', 'calendar', [
      { type: 'calendar', span: 8, month: '2026-12', today: '2026-12-07', events: [{ date: '2026-12-07', time: '10:00', title: 'Landing design meeting' }, { date: '2026-12-09', time: '14:00', title: 'Interview' }, { date: '2026-12-11', time: '09:30', title: 'Client kickoff' }, { date: '2026-12-14', time: '10:00', title: 'Team meeting' }, { date: '2026-12-17', time: '09:00', title: 'Meeting with new client' }, { date: '2026-12-20', time: '15:00', title: 'Board meeting' }], upcoming: 4 },
      { type: 'agenda', span: 4, title: 'Monday, Dec 7', subtitle: 'Add an event… then press Add', items: [{ time: '09:00', title: 'Free slot', subtitle: 'Click to add an event' }, { time: '10:00', title: 'Landing design meeting', subtitle: 'Video call · 30 min', people: PEOPLE.slice(0, 3) }, { time: '12:00', title: 'Free slot', subtitle: 'Click to add an event' }, { time: '14:30', title: 'Writing sprint', subtitle: 'Focus · 90 min' }, { time: '17:00', title: 'Weekly review', subtitle: 'Notes · 20 min' }] }
    ], { subtitle: 'December 2026', actions: [{ label: 'Today' }, { label: 'Add event' }] }),
    page('messages', 'Messages', 'message', [
      list('Conversations', [['Design team', 'Ava: pushed the new motion study', 'now', 3], ['Jonah Pike', 'Can you check the new logo directions?', '4m', 1], ['Sara Lind', 'Survey results are in 🎉', '1h', 0], ['Kofi Mensah', 'Thanks for the notes!', 'Yesterday', 0], ['Mia Torres', 'Type scale v2 attached', 'Mon', 0]].map(([title, subtitle, meta, unread]) => ({ title, subtitle, meta, unread: unread > 0, badge: unread ? String(unread) : undefined })), { span: 4, variant: 'inbox', action: 'New' }),
      { type: 'chat', span: 8, title: 'Jonah Pike', subtitle: 'Online · Brand designer', messages: [{ text: 'Morning! I uploaded three logo directions to the board.' }, { text: 'Nice, opening them now.', me: true }, { text: 'Can you check the new logo directions before the 3pm sync?' }, { text: 'Direction B feels the most like us. Let’s refine the spacing.', me: true }], suggestions: ['Looks great!', 'Let’s discuss at 3pm', 'Share with the team'], placeholder: 'Write a message…', autoReply: 'Perfect, I’ll tighten B and send v2 in an hour.' }
    ], { subtitle: '2 unread conversations', badge: '2' }),
    page('tasks', 'Tasks', 'check', [
      { type: 'checklist', span: 8, title: 'All tasks', subtitle: 'Type and press Enter to add a task', tabs: ['All', 'Active', 'Done'], items: TASKS },
      { type: 'rings', span: 4, title: 'Overall progress', items: [{ label: 'Done', value: 62 }, { label: 'On schedule', value: 80 }] },
      { type: 'progress', span: 12, title: 'Duration', subtitle: 'Click a bar to update its progress · 30m / 1h / 2h / 4h', items: TASKS.map((t, i) => ({ label: t.title + ' · ' + ['2h', '1h', '30m', '4h', '1h'][i], value: [64, 40, 100, 82, 25][i] })) },
      assignments
    ], { subtitle: '1 of 5 tasks done', actions: [{ label: 'Add task' }] }),
    page('activity', 'Activity', 'activity', [
      list('Activity log', [['Completed task', 'Motion study for onboarding · tracked 1h 20m', 'Today 11:02', 'check'], ['Joined meeting', 'Landing design meeting · 30 min', 'Today 10:00', 'video'], ['Created note', 'Q1 roadmap ideas', 'Today 09:14', 'edit'], ['Shared board', 'Brand refresh with Design team', 'Yesterday 16:40', 'users'], ['Exported CSV', 'Tasks · December', 'Yesterday 15:05', 'download'], ['Created note', 'Interview questions', 'Dec 5', 'edit']].map(([title, subtitle, meta, icon]) => ({ title, subtitle, meta, icon })), { span: 8, variant: 'feed', tabs: ['All', 'Today', 'Earlier'] }),
      { type: 'note', span: 4, title: '36 day streak', text: 'You’ve written a note every day for 36 days. Keep it going!', icon: 'flame' },
      { type: 'heatmap', span: 12, title: 'Writing streak', cols: Array.from({ length: 12 }, (_, i) => 'W' + (i + 1)), rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: Array.from({ length: 7 }, (_, r) => Array.from({ length: 12 }, (_, c) => (r * 5 + c * 7) % 8)), legend: ['Less', 'More'] }
    ], { subtitle: 'Everything you did, by day' }),
    page('workflows', 'Workflows', 'zap', [
      { type: 'flows', span: 12, title: 'Automations', subtitle: '3 of 4 automations are running', cols: 2, items: [{ name: 'Share new notes', when: 'A new note is created in Team', then: 'Notify the team', runs: 42, last: '2 min ago', icon: 'bell', on: true }, { name: 'Meeting summary', when: 'A meeting ends', then: 'Draft a summary note', runs: 18, last: '1h ago', icon: 'edit', on: true }, { name: 'Overdue nudge', when: 'A task is overdue', then: 'Remind the owner', runs: 9, last: 'Yesterday', icon: 'clock', on: true }, { name: 'Weekly archive', when: 'Every Friday 18:00', then: 'Export notes to the archive', runs: 4, last: 'Dec 4', icon: 'download', on: false }] }
    ], { subtitle: '3 of 4 automations are running', actions: [{ label: 'New workflow' }] }),
    page('integrations', 'Integrations', 'grid', [
      { type: 'cards', span: 12, cols: 3, items: [['Calendar', 'Show events next to your notes', true, 'calendar'], ['Mail', 'Turn emails into tasks', true, 'mail'], ['Video calls', 'Join and record meetings', true, 'video'], ['Team chat', 'Share notes into channels', false, 'chat'], ['Cloud files', 'Attach files from your drive', false, 'folder'], ['Automations', 'Connect to 2,000 apps', false, 'zap']].map(([title, text, on]) => ({ title, text, status: on ? 'Connected' : 'Not connected', actions: [on ? 'Manage' : 'Connect'] })) }
    ], { subtitle: '3 apps are connected' }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Profile', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Role', value: 'Product designer' }, { label: 'Email', value: 'clinton@techdsolution.com' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Workspace', fields: [{ label: 'Default view', type: 'select', options: ['Grid', 'List', 'Board'], value: 'Grid' }, { label: 'Week starts on', type: 'select', options: ['Monday', 'Sunday'], value: 'Monday' }, { label: 'Sync across devices', type: 'toggle', value: true }, { label: 'Spell check', type: 'toggle', value: true }], save: 'Save' }
    ], { subtitle: 'Profile and workspace' })
  ]
});
