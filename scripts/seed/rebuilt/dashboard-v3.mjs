// dashboard-v3 rebuilt from its full preview (docs/captures/dashboard-v3.md). Skin: sage (mint body, pastel tiles, dark dock).
// Includes its built-in "Dashboard 2" planner board (shared with glassy-dashboard via scripts/seed/shared/planner.mjs).
import { kpi, bar, list, table, s, page, version, USER_NAME } from '../lib.mjs';
import { pages as planner } from '../shared/planner.mjs';

const INV = [['INV-2041', 'Northwind Labs', 'Brand refresh', 'Mar 2', 'Mar 16', 18500, 'Paid'], ['INV-2042', 'Fernway Pay', 'App onboarding', 'Mar 5', 'Mar 19', 12400, 'Paid'], ['INV-2043', 'Atlas Freight', 'Dashboard UI', 'Mar 9', 'Mar 23', 21400, 'Paid'], ['INV-2044', 'Kite Logistics', 'Design system', 'Mar 14', 'Mar 28', 7800, 'Pending'], ['INV-2045', 'Halo Apps', 'Landing pages', 'Mar 18', 'Apr 1', 4400, 'Pending']];

export default version({ id: 'dashboard-v3', order: 54, name: 'Studio Desk', category: 'Freelance designer workspace', style: 'Mint-sage page, white cards with pastel cream / sky / pink / grey tiles, a dark glass application dock and a built-in second planner board; Plus Jakarta Sans', bestFor: 'Freelancers and studios: revenue and projects, profile and availability, ongoing projects, calendar, invoices, messages, file vault, bookmarks, team hubs, favourites, plus a planner board.', source: { name: 'Dashboard v3', url: 'https://codexrui.com/components/dashboard-v3' }, rebuilt: true }, {
  user: { name: 'x', role: 'Product designer' },
  theme: { preset: 'clean', skin: 'sage', accent: '#1f2a37', accent2: '#5fb38a', radius: 22 },
  layout: { nav: 'dock' },
  features: { commandPalette: true, searchPlaceholder: 'Search PROJ / CHAT / INV / FILE…', palettes: [{ name: 'Sage', accent: '#1f2a37', accent2: '#5fb38a' }, { name: 'Sky', accent: '#1f2a37', accent2: '#5aa9e6' }, { name: 'Rose', accent: '#1f2a37', accent2: '#ec7f9a' }, { name: 'Sand', accent: '#1f2a37', accent2: '#e0b25a' }] },
  notifications: [{ title: 'Northwind approved the brand refresh', time: '10 min ago', from: 'Projects' }, { title: 'Payment received · $21,400', time: '1 h ago', from: 'Invoices' }, { title: 'Kofi uploaded final assets', time: 'Today', from: 'Files' }],
  pages: [
    page('home', 'Overview', 'home', [
      kpi('Total revenue', 48250, { format: 'currency', icon: 'wallet', delta: 14.2 }), kpi('Active projects', 12, { icon: 'briefcase', sub: '3 due this week' }), kpi('Tasks finished', 148, { icon: 'check', sub: '148 of 160 · 92.5%' }), kpi('Client rating', 4.98, { icon: 'star', sub: 'of 5 · 38 reviews' }),
      bar('Weekly productivity & billable hours', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [s('Hours', [6.5, 7.2, 6.8, 7.9, 8.5, 3.1, 1.2])], { span: 8, highlight: 4, subtitle: 'Peak Friday · 8.5 h' }),
      list('Live team activity', [['Northwind approved the brand refresh', '10m', 'check'], ['Payment received · $21,400', '1h', 'coins'], ['Kofi uploaded final assets', '3h', 'file']].map(([title, meta, icon]) => ({ title, meta, icon })), { span: 4, variant: 'feed', action: 'View projects' }),
      { type: 'progress', span: 6, title: 'Ongoing projects', items: [{ label: 'Brand refresh · Northwind · 4 days left', value: 82 }, { label: 'Dashboard UI · Atlas · 11 days left', value: 56 }, { label: 'Design system · Kite · 20 days left', value: 24 }] },
      { type: 'segbar', span: 6, title: 'Storage archive & drive', items: [{ label: 'Projects', value: 38.4 }, { label: 'Archives', value: 17.2 }, { label: 'Other', value: 8.6 }], max: 100, caption: '64.2 of 100 GB used' }
    ], { subtitle: 'Dashboard overview · March 2026' }),
    page('projects', 'Projects', 'briefcase', [
      { type: 'profile', span: 4, name: USER_NAME, role: 'Senior product designer', about: 'Online · clinton@techdsolution.com · +234 800 000 0000 · Available Mon–Thu, schedule a time slot.', tags: ['UI/UX', 'Design systems', 'Motion'], stats: [{ label: 'Time slots', value: 6 }, { label: 'Meetings', value: 3 }] },
      { type: 'cards', span: 8, cols: 3, title: 'Ongoing projects', items: [['Brand refresh', 'Northwind Labs', 'Review', 82, '4 days left'], ['Dashboard UI', 'Atlas Freight', 'Build', 56, '11 days left'], ['Design system', 'Kite Logistics', 'Discovery', 24, '20 days left']].map(([title, tag, stage, progress, meta]) => ({ title, tag, status: stage, progress, meta })) },
      { type: 'calendar', span: 8, month: '2026-03', today: '2026-03-12', events: [{ date: '2026-03-12', time: '10:00', title: 'Northwind review' }, { date: '2026-03-16', time: '14:00', title: 'Atlas kickoff' }, { date: '2026-03-20', time: '11:00', title: 'Kite workshop' }], upcoming: 3 },
      list('Inbox', [['Maya · Northwind', 'Approved! 🎉', '10m'], ['Leo · Atlas', 'Can we move kickoff?', '1h'], ['Ivy · Kite', 'Workshop agenda attached', '3h']].map(([title, subtitle, meta]) => ({ title, subtitle, meta })), { span: 4, variant: 'inbox', action: 'View all' })
    ], { subtitle: 'My profile and projects' }),
    page('invoices', 'Invoices', 'invoice', [
      kpi('Total billed', 64500, { format: 'currency', icon: 'invoice', sub: '5 invoices', span: 4 }), kpi('Paid', 52300, { format: 'currency', icon: 'check', sub: '3 invoices', span: 4 }), kpi('Pending', 12200, { format: 'currency', icon: 'clock', sub: '2 invoices', span: 4 }),
      table('Invoices & financials', [{ key: 'n', label: 'Invoice #', type: 'mono' }, { key: 'c', label: 'Client', type: 'strong' }, { key: 'p', label: 'Project' }, { key: 'i', label: 'Issued' }, { key: 'd', label: 'Due' }, { key: 'a', label: 'Amount', type: 'money' }, { key: 'st', label: 'Status', type: 'badge' }], INV.map(([n, c, p, i, d, a, st]) => ({ n, c, p, i, d, a, st })), { tabs: ['All', 'Paid', 'Pending'], badges: { Paid: 'good', Pending: 'warn' } })
    ], { subtitle: 'Billing for March', actions: [{ label: 'Create invoice' }] }),
    page('inbox', 'Messages', 'message', [
      list('Threads', [['Maya Lin', 'Approved! 🎉', '10m'], ['Leo Park', 'Can we move kickoff?', '1h'], ['Ivy Stone', 'Workshop agenda attached', '3h']].map(([title, subtitle, meta], i) => ({ title, subtitle, meta, unread: true })), { span: 4, variant: 'inbox' }),
      { type: 'chat', span: 8, title: 'Leo Park', subtitle: 'Active now · Product lead, Atlas Freight', messages: [{ text: 'Can we move kickoff to Tuesday?' }, { text: 'Tuesday 14:00 works for me.', me: true }, { text: 'Perfect, sending the invite.' }], suggestions: ['Thanks!', 'Share the brief', 'Add Kofi'], placeholder: 'Reply…', autoReply: 'Invite sent ✓' }
    ], { subtitle: '3 new', badge: '3' }),
    page('downloads', 'Downloads', 'download', [
      { type: 'segbar', span: 12, title: 'Storage', items: [{ label: 'Projects', value: 38.4 }, { label: 'Archives', value: 17.2 }, { label: 'Other', value: 8.6 }], max: 100, caption: '64.2 of 100 GB used' },
      table('Deliverables & downloads vault', [{ key: 't', label: 'Type', type: 'badge' }, { key: 'n', label: 'Name', type: 'strong' }, { key: 'z', label: 'Size' }, { key: 'w', label: 'When' }], [['Archive', 'northwind-brand-final.zip', '412 MB', 'Today'], ['Document', 'atlas-brief.pdf', '2.1 MB', 'Yesterday'], ['Package', 'kite-tokens-v2.tgz', '840 KB', 'Mar 9'], ['Code', 'halo-landing.tsx', '38 KB', 'Mar 6']].map(([t, n, z, w]) => ({ t, n, z, w })), { badges: { Archive: 'info', Document: 'muted', Package: 'warn', Code: 'good' } })
    ], { subtitle: 'Files you’ve delivered' }),
    page('bookmarks', 'Bookmarks', 'pin', [
      list('Saved bookmarks', [['Type scale generator', 'typescale.example', 'Design tools'], ['Accessible colour pairs', 'contrast.example', 'Guidelines'], ['Spring easing snippet', 'snippets.example', 'Code snippet'], ['Annual reports gallery', 'gallery.example', 'Inspiration']].map(([title, subtitle, badge]) => ({ title, subtitle, badge, icon: 'star' })), { span: 12, action: 'Add bookmark' })
    ], { subtitle: 'Links worth keeping' }),
    page('hubs', 'Hubs', 'globe', [
      { type: 'cards', span: 12, cols: 4, items: [['Lagos', 'Nigeria · WAT', '14:20 · 31°C', 4], ['London', 'UK · GMT', '13:20 · 9°C', 3], ['Berlin', 'Germany · CET', '14:20 · 6°C', 2], ['Toronto', 'Canada · EST', '08:20 · −2°C', 2]].map(([title, tag, text, n]) => ({ title, tag, text, meta: n + ' members active' })) }
    ], { subtitle: 'Team locations' }),
    page('favorites', 'Favorites', 'star', [
      { type: 'cards', span: 12, cols: 4, items: [['PROJECT', 'Brand refresh'], ['TEAMMATE', 'Kofi Mensah'], ['DELIVERABLE', 'northwind-brand-final.zip'], ['PROJECT', 'Dashboard UI']].map(([tag, title]) => ({ tag, title, pinned: true })) }
    ], { subtitle: 'Starred and pinned' }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 8, title: 'Account & workspace', fields: [{ label: 'Full name', value: USER_NAME }, { label: 'Job designation', value: 'Senior product designer' }, { label: 'Email', value: 'clinton@techdsolution.com' }, { label: 'Phone', value: '+234 800 000 0000' }, { label: 'Short bio', value: 'Designing calm software for busy teams.' }], save: 'Save changes' }
    ], { subtitle: 'Profile and workspace' }),
    ...planner({ group: 'Dashboard 2', boardTitle: 'Dashboard 2', only: ['board', 'workflows', 'integrations'] })
  ]
});
