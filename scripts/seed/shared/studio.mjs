// Shared dark-glass designer studio: glassy-dashboard-v57 and glassy-dashboard-v5 (same source text, different skins).
import { kpi, bar, list, table, s, page, USER_NAME } from '../lib.mjs';

const TEAM = ['Ava Moreno', 'Jonah Pike', 'Sara Lind', 'Kofi Mensah', 'Mia Torres'];
const INV = [['INV-1088', 'Mar 2', 'Northwind Labs', 'ap@northwind.example', 'Mar 16', 18500, 'Paid'], ['INV-1089', 'Mar 5', 'Fernway Pay', 'billing@fernway.example', 'Mar 19', 12400, 'Paid'], ['INV-1090', 'Mar 9', 'Atlas Freight', 'finance@atlas.example', 'Mar 23', 9600, 'Pending'], ['INV-1091', 'Feb 20', 'Halo Apps', 'pay@halo.example', 'Mar 6', 4400, 'Overdue']];
const B = { Paid: 'good', Pending: 'warn', Overdue: 'bad', Review: 'info', Build: 'warn', Discovery: 'muted' };
export function pages() {
  return [
    page('home', 'Home', 'home', [
      kpi('Active projects', 12, { icon: 'briefcase', delta: 2, deltaLabel: '+2 this month' }), kpi('Revenue', 48200, { format: 'currency', icon: 'wallet', delta: 12.4 }), kpi('Hours logged', 164, { icon: 'clock', unit: 'h', delta: -3.1 }), kpi('Tasks done', 86, { format: 'percent', icon: 'check', delta: 6 }),
      bar('Productivity', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [s('Focused hours', [6.2, 7.1, 5.8, 7.6, 8.1, 2.4, 1.1])], { span: 8, highlight: 4, subtitle: 'Focused hours · +8.2%', tabs: ['Week', 'Month', 'Year'] }),
      { type: 'agenda', span: 4, title: 'Today', items: [{ time: '09:30', title: 'Standup', subtitle: 'Video call', people: TEAM.slice(0, 3) }, { time: '11:00', title: 'Northwind review', subtitle: 'Studio · 45 min', people: TEAM.slice(1, 3) }, { time: '14:00', title: 'Atlas kickoff', subtitle: 'Video call', people: TEAM.slice(2, 5) }, { time: '16:30', title: 'Portfolio shoot', subtitle: 'Studio B' }] },
      list('Recent activity', [['Jonah uploaded logo v3', '5m', 'file'], ['Northwind paid INV-1088', '1h', 'coins'], ['Sara commented on Wireframes', '2h', 'message'], ['Kofi joined Atlas project', '4h', 'user'], ['Mia exported the type scale', 'Yesterday', 'download']].map(([title, meta, icon]) => ({ title, meta, icon })), { span: 4, variant: 'feed', action: 'View all' }),
      list('Team', TEAM.map((title, i) => ({ title, subtitle: ['Motion designer', 'Brand designer', 'Researcher', 'Developer', 'Type designer'][i], badge: i < 4 ? 'Online' : 'Away' })), { span: 4, subtitle: '4 online' }),
      { type: 'rings', span: 4, title: 'Goals · Q1', items: [{ label: 'Design quality', value: 82 }, { label: 'On-time', value: 68 }, { label: 'Client happiness', value: 94 }] }
    ], { greeting: 'Good morning, *{name}*', subtitle: 'Studio overview', actions: [{ label: 'Export' }] }),
    page('profile', 'My profile', 'user', [
      { type: 'profile', span: 4, name: USER_NAME, role: 'Senior product designer', about: 'Online · clinton@techdsolution.com · Available Mon–Thu · schedule a time slot.', tags: ['UI/UX', 'Brand', 'Motion'], stats: [{ label: 'Time slots', value: 6 }, { label: 'Meetings', value: 3 }] },
      { type: 'cards', span: 8, cols: 3, title: 'Ongoing projects', action: 'New project', filters: ['All', 'Favorites only'], items: [['Mar 2', 'Brand refresh', 'Review', 82, '4 days left'], ['Mar 9', 'Dashboard UI', 'Build', 56, '11 days left'], ['Mar 14', 'Design system', 'Discovery', 24, '20 days left']].map(([d, title, st, progress, left]) => ({ tag: d, title, status: st, progress, meta: left })) },
      { type: 'calendar', span: 8, month: '2026-03', today: '2026-03-12', events: [{ date: '2026-03-12', time: '11:00', title: 'Northwind review' }, { date: '2026-03-16', time: '14:00', title: 'Atlas kickoff' }, { date: '2026-03-24', time: '10:00', title: 'Workshop' }], upcoming: 3 },
      list('Inbox', [['Northwind', 'Approved! 🎉', '10m'], ['Atlas', 'Can we move kickoff?', '1h'], ['Kite', 'Agenda attached', '3h']].map(([title, subtitle, meta]) => ({ title, subtitle, meta })), { span: 4, variant: 'inbox', action: 'Open messages' })
    ], { subtitle: 'Profile and projects · Pending' }),
    page('calendar', 'Calendar', 'calendar', [
      { type: 'monthgrid', span: 8, month: '2026-03', today: '2026-03-12', kinds: { Client: '#ff7070', Team: '#76b4ff', Focus: '#a78bfa' }, filters: ['Detailed', 'Compact'], events: [{ date: '2026-03-03', time: '10:00', title: 'Sprint planning', kind: 'Team' }, { date: '2026-03-12', time: '11:00', title: 'Northwind review', kind: 'Client' }, { date: '2026-03-16', time: '14:00', title: 'Atlas kickoff', kind: 'Client' }, { date: '2026-03-18', time: '09:00', title: 'Deep work', kind: 'Focus' }, { date: '2026-03-24', time: '10:00', title: 'Kite workshop', kind: 'Client' }, { date: '2026-03-27', time: '15:00', title: 'Retro', kind: 'Team' }] },
      list('Upcoming meetings', [['Northwind review', 'Thu 12 · 11:00'], ['Atlas kickoff', 'Mon 16 · 14:00'], ['Kite workshop', 'Tue 24 · 10:00']].map(([title, subtitle]) => ({ title, subtitle, icon: 'video' })), { span: 4, action: 'New event' })
    ], { subtitle: 'March 2026', actions: [{ label: 'Today' }, { label: 'New event' }] }),
    page('invoices', 'Invoices', 'invoice', [
      kpi('Total billed', 44900, { format: 'currency', icon: 'invoice' }), kpi('Paid', 30900, { format: 'currency', icon: 'check' }), kpi('Pending', 9600, { format: 'currency', icon: 'clock' }), kpi('Overdue', 4400, { format: 'currency', icon: 'flame', invert: true }),
      table('Invoices', [{ key: 'n', label: 'Invoice', type: 'mono' }, { key: 'c', label: 'Client', type: 'person' }, { key: 'd', label: 'Due' }, { key: 'a', label: 'Amount', type: 'money' }, { key: 'st', label: 'Status', type: 'badge' }], INV.map(([n, i, c, e, d, a, st]) => ({ n: n + ' · ' + i, c, d, a, st })), { span: 7, badges: B, tabs: ['All', 'Paid', 'Pending', 'Overdue'] }),
      { type: 'invoicedoc', span: 5, number: 'INV-1090', status: 'Pending', from: { name: 'TechDSolution Studio', sub: 'studio@techdsolution.com' }, to: { name: 'Atlas Freight', sub: 'finance@atlas.example' }, issued: 'Mar 9, 2026', due: 'Mar 23, 2026', items: [{ label: 'Dashboard UI · sprint 1', qty: 1, price: 6400 }, { label: 'Design QA', qty: 16, price: 200 }], tax: 8 }
    ], { subtitle: 'Billing', actions: [{ label: 'New invoice' }] }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Appearance', fields: [{ label: 'Glass blur', type: 'select', options: ['Low', 'Medium', 'High'], value: 'High' }, { label: 'Glass tint', type: 'select', options: ['Clear', 'Smoke', 'Ink'], value: 'Smoke' }, { label: 'Wallpaper dim', type: 'select', options: ['0%', '20%', '40%'], value: '20%' }, { label: 'Animation speed', type: 'select', options: ['Slow', 'Normal', 'Fast'], value: 'Normal' }, { label: 'Interface size', type: 'select', options: ['Auto-fit', '90%', '100%', '110%'], value: 'Auto-fit' }, { label: 'Reduce motion', type: 'toggle', value: false }], save: 'Reset appearance' },
      { type: 'settings', span: 6, title: 'Profile & notifications', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Email', value: 'clinton@techdsolution.com' }, { label: 'Email notifications', type: 'toggle', value: true }, { label: 'Two-factor authentication', type: 'toggle', value: true }, { label: 'Plan', type: 'select', options: ['Studio', 'Studio Pro'], value: 'Studio Pro' }], save: 'Save' }
    ], { subtitle: 'Appearance, profile, notifications, security, plan' }),
    page('mail', 'Mail', 'mail', [
      list('Inbox', [['Northwind Labs', 'Brand refresh approved', 'Clients', '10m'], ['Ava Moreno', 'Motion study v2', 'Team', '1h'], ['Billing', 'INV-1091 is overdue', 'Billing', '3h'], ['Kite Logistics', 'Workshop agenda', 'Clients', 'Mon']].map(([title, subtitle, badge, meta], i) => ({ title, subtitle, badge, meta, unread: i < 2 })), { span: 5, variant: 'inbox', tabs: ['Inbox 2', 'Starred', 'Sent', 'Drafts', 'Archive'] }),
      { type: 'chat', span: 7, title: 'Brand refresh approved', subtitle: 'Northwind Labs · Clients', messages: [{ text: 'Hi Clinton, the board signed off on the brand refresh. Great work!' }, { text: 'Fantastic news, thank you! Final files coming Friday.', me: true }], suggestions: ['Send files', 'Book a call'], placeholder: 'Write a reply…', autoReply: 'Perfect, thanks!' }
    ], { subtitle: 'Mail', badge: '3', actions: [{ label: 'Compose' }] }),
    page('messages', 'Messages', 'message', [
      list('Chats', TEAM.concat(['Design team']).map((title, i) => ({ title, subtitle: ['Motion study v2 is up', 'Logo v3 on the board', 'Survey results are in', 'Build deployed', 'Type scale ready', 'Ava: lunch?'][i], meta: ['2m', '8m', '1h', '2h', 'Mon', 'Sun'][i], unread: i < 3 })), { span: 4, variant: 'inbox', tabs: ['All', 'Unread'], action: 'New chat' }),
      { type: 'chat', span: 8, title: 'Jonah Pike', subtitle: 'Online · Brand designer · shared files 12', messages: [{ text: 'Logo v3 is on the board.' }, { text: 'Love it. Can we try the heavier weight?', me: true }, { text: 'Sure, give me an hour.' }], suggestions: ['Thanks!', 'Share with team', 'Email me the file'], placeholder: 'Message…', autoReply: 'Done — v4 is up.' }
    ], { subtitle: '6 chats' }),
    page('schedule', 'Schedule', 'clock', [
      { type: 'weekgrid', span: 12, days: ['Mon 9', 'Tue 10', 'Wed 11', 'Thu 12', 'Fri 13'], start: 9, end: 18, kinds: { Client: '#ff7070', Team: '#76b4ff', Focus: '#a78bfa' }, events: [[0, 9, 1, 'Standup', 'Team'], [0, 13, 3, 'Deep work', 'Focus'], [1, 10, 2, 'Atlas workshop', 'Client'], [2, 9, 1, 'Standup', 'Team'], [3, 11, 1, 'Northwind review', 'Client'], [3, 15, 2, 'Prototype', 'Focus'], [4, 16, 1, 'Retro', 'Team']] }
    ], { subtitle: 'This week', actions: [{ label: 'New event' }] }),
    page('downloads', 'Downloads', 'download', [
      { type: 'segbar', span: 6, title: 'Storage', items: [{ label: 'Docs', value: 38 }, { label: 'Images', value: 62 }, { label: 'Videos', value: 51 }, { label: 'Zips', value: 17 }], max: 256, caption: '168 of 256 GB used' },
      { type: 'progress', span: 6, title: 'In progress', items: [{ label: 'northwind-final.zip · 12 MB/s', value: 64 }, { label: 'atlas-shoot.mov · 8 MB/s', value: 31 }] },
      table('Recent files', [{ key: 'n', label: 'Name', type: 'strong' }, { key: 't', label: 'Type', type: 'badge' }, { key: 'z', label: 'Size' }, { key: 'w', label: 'When' }], [['brand-guidelines.pdf', 'Docs', '8.2 MB'], ['hero-shot.png', 'Images', '4.1 MB'], ['intro-anim.mp4', 'Videos', '86 MB'], ['logo-pack.zip', 'Zips', '22 MB'], ['type-scale.pdf', 'Docs', '1.2 MB'], ['moodboard.png', 'Images', '6.4 MB'], ['proto-walkthrough.mp4', 'Videos', '140 MB']].map(([n, t, z], i) => ({ n, t, z, w: ['Today', 'Today', 'Yesterday', 'Mar 9', 'Mar 8', 'Mar 6', 'Mar 4'][i] })), { tabs: ['All', 'Docs', 'Images', 'Videos', 'Zips'] })
    ], { subtitle: 'Files and storage', actions: [{ label: 'Upload' }] }),
    page('saved', 'Saved', 'pin', [
      { type: 'cards', span: 12, cols: 4, filters: ['All', 'Articles', 'Designs', 'Links'], items: [['Article', 'Designing calm interfaces', 'Less noise, more signal.'], ['Design', 'Glass card study', 'Rims, blur and tint.'], ['Link', 'Easing playground', 'Tune springs live.'], ['Article', 'Pricing page patterns', '12 examples.'], ['Design', 'Dark mode palettes', 'Contrast-checked.'], ['Link', 'Icon grid template', '24 px keyline.'], ['Article', 'Research ops 101', 'Run studies weekly.'], ['Design', 'Onboarding flows', '8 good ones.']].map(([tag, title, text], i) => ({ tag, title, text, meta: 'Saved Mar ' + (10 - i) })) }
    ], { subtitle: 'Bookmarks', actions: [{ label: 'Add link' }] }),
    page('locations', 'Locations', 'map', [
      { type: 'cards', span: 12, cols: 4, title: 'Global team', subtitle: 'Routes from HQ · Lagos', items: [['Lagos · HQ', '14:20 WAT', '12 Marina Rd'], ['London', '13:20 GMT', '4 Shoreditch Sq'], ['Berlin', '14:20 CET', '9 Torstraße'], ['Toronto', '08:20 EST', '220 King St'], ['Dubai', '17:20 GST', 'Design District'], ['Singapore', '21:20 SGT', '1 Marina Blvd'], ['São Paulo', '10:20 BRT', 'Av. Paulista 900']].map(([title, tag, text]) => ({ title, tag, text, actions: ['Directions', 'Copy'] })) }
    ], { subtitle: '7 offices', actions: [{ label: 'Add office' }] }),
    page('favorites', 'Favorites', 'star', [
      { type: 'cards', span: 6, cols: 2, title: 'Favorite projects', items: [['Brand refresh', 82], ['Dashboard UI', 56]].map(([title, progress]) => ({ title, progress, pinned: true })) },
      list('Favorite people', TEAM.slice(0, 4).map((title) => ({ title, badge: '★' })), { span: 6 })
    ], { subtitle: 'Pinned for quick access' })
  ];
}
