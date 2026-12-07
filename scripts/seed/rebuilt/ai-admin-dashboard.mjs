// ai-admin-dashboard rebuilt from its full preview (docs/captures/ai-admin-dashboard.md). Skin: stone (warm stone page, sage green).
import { kpi, bar, donut, list, table, s, page, line, wave, version, USER_NAME } from '../lib.mjs';

const PROPS = [['Harbour Loft', 'Lisbon', 92, 1240, '11/12', 4.9], ['Birch Studios', 'Oslo', 63, 610, '10/16', 4.6], ['Palm Court', 'Marrakesh', 84, 980, '21/25', 4.8], ['Canal House', 'Amsterdam', 88, 1110, '14/16', 4.9], ['Old Town Suites', 'Prague', 75, 720, '15/20', 4.7], ['Sunset Villas', 'Cape Town', 81, 860, '13/16', 4.8], ['Garden Flats', 'Kyoto', 70, 540, '7/10', 4.7], ['Cliffside Cabins', 'Madeira', 71, 324, '13/17', 4.5]];
const CL = [['Amara Nwosu', 0, 'Pro', 'Active', 2140], ['Lucas Meyer', 3, 'Business', 'Active', 3820], ['Priya Shah', 2, 'Basic', 'Pending', 420], ['Diego Ramos', 5, 'Pro', 'Active', 1580], ['Hana Kim', 6, 'Basic', 'Active', 610], ['Tom Okafor', 1, 'Business', 'Inactive', 2950], ['Sara Novak', 4, 'Pro', 'Active', 1230]];
const TR = [['From Lucas Meyer', 'Booking · Canal House', '09:42', 486], ['To CleanCo', 'Cleaning · Harbour Loft', '08:15', -120], ['From Amara Nwosu', 'Booking · Harbour Loft', 'Yesterday', 342.5], ['To City Utilities', 'Bills · Palm Court', 'Yesterday', -218.4], ['From Diego Ramos', 'Booking · Sunset Villas', 'Dec 5', 410]];

export default version({ id: 'ai-admin-dashboard', order: 35, name: 'Staylane', category: 'Short-stay rentals with an AI assistant', style: 'Warm stone page, slim white icon rail, flat white r24 cards, sage-green accent with mint tints, coral for alerts and sand chips; a friendly AI assistant called Wren; DM Sans', bestFor: 'Short-stay and holiday-rental businesses: earnings, a wallet with cards and transfers, analytics by channel and property, occupancy, clients, a daily schedule and an AI helper that answers from the numbers.', source: { name: 'AI Admin Dashboard', url: 'https://codexrui.com/components/ai-admin-dashboard' }, rebuilt: true }, {
  user: { name: 'x', role: 'Super admin' },
  theme: { preset: 'clean', skin: 'stone', accent: '#5f7f69', accent2: '#e5484d', radius: 24 },
  layout: { nav: 'rail' },
  features: { commandPalette: true, searchPlaceholder: 'Search or ask Wren…', palettes: [{ name: 'Sage', accent: '#5f7f69', accent2: '#e5484d' }, { name: 'Clay', accent: '#b4693f', accent2: '#3f6fb4' }, { name: 'Lake', accent: '#3f7fa0', accent2: '#e5484d' }, { name: 'Plum', accent: '#7a4f8a', accent2: '#e0a43a' }] },
  notifications: [{ title: 'New booking · Canal House · +$486', time: 'Just now', from: 'Bookings' }, { title: 'Birch Studios is only 63% booked', time: '1 h ago', from: 'Wren' }, { title: '3 new clients joined today', time: 'Today', from: 'Clients' }],
  pages: [
    page('dashboard', 'Dashboard', 'grid', [
      kpi('Spent this month', 3237.6, { format: 'currency', icon: 'card', span: 3 }), kpi('New clients', 93, { icon: 'users', span: 3, sub: 'Activity · live' }), kpi('Earnings today', 235.05, { format: 'currency', icon: 'wallet', span: 3 }), kpi('Net profit today', 77.27, { format: 'currency', icon: 'chart', span: 3 }),
      { type: 'balance', span: 4, label: 'Balance · on track', value: 62651, format: 'currency', delta: 5.47, deltaLabel: 'Saves 39.88%', actions: [{ label: 'New transfer', icon: 'transfer' }, { label: 'Monthly', icon: 'calendar' }] },
      { type: 'rings', span: 4, title: 'Earnings', items: [{ label: 'of $21,000 goal', value: 26 }], size: 140 },
      kpi('Revenue this month', 5384.83, { span: 4, format: 'currency', icon: 'wallet', delta: 25, deltaLabel: 'more profit than last month', trend: wave(20, 6, 14, 1, 81) }),
      { type: 'cardstack', span: 4, title: 'Cards in wallet', action: 'Add new card', items: [{ last4: '4821', expiry: '08/29', network: 'VISA', status: 'Active' }, { last4: '1102', expiry: '03/28', network: 'MC', status: 'Active' }, { last4: '7730', expiry: '11/27', network: 'VISA', status: 'Frozen' }] },
      list('Your transfers', TR.slice(0, 4).map(([title, subtitle, meta, value]) => ({ title, subtitle: subtitle + ' · ' + meta, value, format: 'currency' })), { span: 4, action: 'See all' }),
      { type: 'profile', span: 4, name: USER_NAME, role: 'Super admin', stats: [{ label: 'Projects', value: 26 }, { label: 'Followers', value: 356 }, { label: 'Following', value: 68 }] },
      { type: 'chat', span: 8, title: 'Wren insights', subtitle: 'Answers from your live numbers', messages: [{ text: 'Sales are up 25.7% on last month. Saturday is your best day.' }, { text: 'Birch Studios is only 63% occupied. A promo could fill it.' }], suggestions: ['Sales today?', 'Top clients?', 'Am I on target?', 'Best day to sell?'], placeholder: 'Ask Wren…', autoReply: 'Today you earned $235.05 from 3 bookings; net profit $77.27.' },
      { type: 'hero', span: 4, dark: true, eyebrow: 'Keep you safe!', title: 'Two-step sign-in is *off*', text: 'Turn it on so nobody can move money without your phone.', cta: { label: 'Update your security' } },
      table('New sign-ups', [{ key: 'name', label: 'Name', type: 'person' }, { key: 'prop', label: 'Property' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'time', label: 'Joined' }], CL.slice(0, 5).map(([name, p, , status], i) => ({ name, prop: PROPS[p][0], status, time: ['2 min ago', '18 min ago', '1 h ago', '3 h ago', 'Yesterday'][i] })), { subtitle: '10,626 users · 6,822 active · +93 this month' })
    ], { subtitle: 'Hey, Clinton! Here’s your rentals today.', actions: [{ label: 'Ask Wren' }] }),
    page('wallet', 'Wallet', 'wallet', [
      { type: 'balance', span: 6, label: 'Available balance', value: 62650.54, format: 'currency', delta: 5.5, deltaLabel: 'last 30 days', actions: [{ label: 'New transfer', icon: 'transfer' }, { label: 'Add card', icon: 'card' }] },
      kpi('Money in', 9840, { span: 3, format: 'currency', icon: 'down' }), kpi('Money out', 4455, { span: 3, format: 'currency', icon: 'up' }),
      { type: 'cardstack', span: 4, title: 'Cards in wallet', items: [{ last4: '4821', expiry: '08/29', network: 'VISA', status: 'Active' }, { last4: '1102', expiry: '03/28', network: 'MC', status: 'Active' }, { last4: '7730', expiry: '11/27', network: 'VISA', status: 'Frozen' }] },
      table('All transfers', [{ key: 'who', label: 'Counterparty', type: 'strong' }, { key: 'what', label: 'Purpose · property' }, { key: 'time', label: 'Time' }, { key: 'amt', label: 'Amount', type: 'money' }], TR.map(([who, what, time, amt]) => ({ who, what, time, amt })), { span: 8, tabs: ['All 10', 'In', 'Out'] })
    ], { subtitle: 'Balance, cards and transfers', actions: [{ label: 'New transfer' }] }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('Sales', 5384.83, { format: 'currency', icon: 'wallet', delta: 25.7 }), kpi('Profit', 2147.23, { format: 'currency', icon: 'chart', sub: '39.9% margin' }), kpi('Bookings', 62, { icon: 'calendar', sub: '$86.85 avg ticket' }), kpi('New users', 93, { icon: 'users' }),
      bar('Revenue vs expenses', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'], [s('Revenue', [3100, 3400, 3900, 4200, 4800, 5600, 6200, 5900, 5100, 4600, 4300]), s('Expenses', [1900, 2000, 2200, 2300, 2500, 2900, 3100, 3000, 2800, 2600, 2400])], { span: 8, format: 'currency', tabs: ['6 months', '12 months'] }),
      donut('Sales by channel', [['Direct', 38], ['StayHub', 29], ['TripBook', 21], ['Referral', 12]].map(([label, value]) => ({ label, value })), { span: 4, format: 'percent' }),
      bar('Revenue by property', PROPS.map((p) => p[0].split(' ')[0]), [s('This month', PROPS.map((p) => p[3]))], { span: 8, format: 'currency' }),
      bar('Best days to sell', ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], [s('Bookings', [9, 6, 5, 7, 8, 11, 16])], { span: 4, subtitle: 'Saturday wins' })
    ], { subtitle: 'Month to date vs the same point last month', actions: [{ label: 'Explain with Wren' }] }),
    page('properties', 'Properties', 'building', [
      kpi('Properties', 8, { icon: 'building' }), kpi('Units booked', '104 / 132', { icon: 'key' }), kpi('Occupancy', 79, { format: 'percent', icon: 'pie' }), kpi('Revenue this month', 6384, { format: 'currency', icon: 'wallet' }),
      { type: 'cards', span: 12, cols: 4, items: PROPS.map(([title, city, occ, rev, units, rating]) => ({ title, tag: city, progress: occ, text: '$' + rev.toLocaleString('en-US') + ' this month · units ' + units, meta: '★ ' + rating + ' · ' + occ + '% occupied', status: occ < 70 ? 'Needs a promo' : 'Healthy', actions: ['Ask Wren about it'] })) }
    ], { subtitle: '8 properties in 8 cities', actions: [{ label: 'Add property' }] }),
    page('clients', 'Clients', 'users', [
      kpi('Total users', 10626, { icon: 'users' }), kpi('Active now', 6822, { icon: 'activity' }), kpi('Joined this month', 93, { icon: 'user', delta: 12 }), kpi('Joined today', 3, { icon: 'plus' }),
      table('Recent clients', [{ key: 'name', label: 'Client', type: 'person' }, { key: 'prop', label: 'Property' }, { key: 'plan', label: 'Plan', type: 'badge' }, { key: 'joined', label: 'Joined' }, { key: 'spent', label: 'Spent', type: 'money' }, { key: 'status', label: 'Status', type: 'badge' }], CL.map(([name, p, plan, status, spent], i) => ({ name, prop: PROPS[p][0], plan, joined: ['Today', 'Today', 'Dec 6', 'Dec 5', 'Dec 3', 'Nov 28', 'Nov 20'][i], spent, status })), { tabs: ['All 40', 'Active 30', 'Pending 6', 'Inactive 4'], search: true })
    ], { subtitle: '10,626 users', actions: [{ label: 'Add client' }] }),
    page('schedule', 'Schedule', 'calendar', [
      { type: 'daystrip', span: 8, title: 'What’s on today?', today: '2026-12-07', note: '5 events', items: [{ time: '09:00', title: 'Viewing · Canal House', place: 'With Lucas Meyer' }, { time: '11:30', title: 'Owner meeting', place: 'Harbour Loft · video call', next: true }, { time: '13:00', title: 'Boiler service', place: 'Palm Court · HeatFix' }, { time: '15:30', title: 'Viewing · Old Town Suites', place: 'With Sara Novak' }, { time: '17:00', title: 'Deep clean', place: 'Birch Studios · CleanCo' }] },
      { type: 'settings', span: 4, title: 'Add to today', fields: [{ label: 'Title', value: '' }, { label: 'Time', value: '18:00' }, { label: 'Type', type: 'select', options: ['Viewing', 'Meeting', 'Maintenance'], value: 'Viewing' }], save: 'Add' },
      { type: 'stats', span: 12, items: [{ label: 'Viewings', value: 2, icon: 'key' }, { label: 'Meetings', value: 1, icon: 'users' }, { label: 'Maintenance', value: 2, icon: 'wrench' }] }
    ], { subtitle: 'Monday 7 – Sunday 13 December', actions: [{ label: 'Add event' }] }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Profile', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Email', value: 'clinton@techdsolution.com' }, { label: 'Role', type: 'select', options: ['Super admin', 'Admin', 'Viewer'], value: 'Super admin' }], save: 'Save profile' },
      { type: 'settings', span: 6, title: 'Appearance', fields: [{ label: 'Dark mode', help: 'Spills in like liquid', type: 'toggle', value: false }, { label: 'Reduce motion', type: 'toggle', value: false }, { label: 'Live bookings', help: 'Show new bookings as they happen', type: 'toggle', value: true }] },
      { type: 'settings', span: 12, title: 'Wren AI', fields: [{ label: 'On-device answers', help: 'No API key; can run commands like “open the clients page”', type: 'toggle', value: true }, { label: 'Speak answers', type: 'toggle', value: false }, { label: 'Voice', type: 'select', options: ['Calm', 'Bright', 'Deep'], value: 'Calm' }] }
    ], { subtitle: 'Profile, look and assistant', actions: [{ label: 'Save' }] })
  ]
});
