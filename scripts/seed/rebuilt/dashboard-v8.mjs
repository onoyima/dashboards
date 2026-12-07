// dashboard-v8 rebuilt from its full preview (docs/captures/dashboard-v8.md). Skin: charcoal (dark health + smart home, royal blue / lime / orange).
// The source bundles a health dashboard and a smart-home dashboard; here they are two page groups of one version.
import { kpi, bar, donut, list, table, s, page, line, version, USER_NAME } from '../lib.mjs';

const HRS = ['6a', '8a', '10a', '12p', '2p', '4p', '6p', '8p'];
const acts = { type: 'agenda', span: 4, title: 'My activities', subtitle: '3 planned today', action: 'Add activity', items: [{ time: '7:00 AM', title: 'Running', subtitle: '5 km · park loop · with friends', people: ['Maya Lin', 'Leo Park'] }, { time: '8:00 PM', title: 'Gym', subtitle: 'Upper body · 45 min · alone' }, { time: '10:30 PM', title: 'Meditation', subtitle: '15 min · breathing · alone' }] };
const DEV = [['Ceiling lights', 'Living room', true, 'Lights', 'sun'], ['Floor lamp', 'Bedroom', false, 'Lights', 'sun'], ['Air conditioner', 'Living room', true, 'Climate', 'fan'], ['Front door lock', 'Hallway', true, 'Security', 'lock'], ['Robot vacuum', 'Kitchen', true, 'Appliances', 'zap'], ['Speaker', 'Living room', false, 'Media', 'volume']];
const switches = (n) => DEV.slice(0, n).map(([label, room, on, , icon], i) => ({ type: 'switchtile', span: 3, label, subtitle: room, on, icon, tone: ['accent', 'green', 'pink'][i % 3], onLabel: 'On', offLabel: 'Off' }));

export default version({ id: 'dashboard-v8', order: 49, name: 'Pulse Home', category: 'Health and smart home (dark)', style: 'Charcoal page, raised #222 r20 cards with hairlines, royal blue and lime with orange, a glass sidebar with a dashboard switcher and Premium button; system font', bestFor: 'Wellness and home apps: steps, calories and activity time, active days, sleep, weight plan, planned activities; plus a smart home with cameras, lighting, climate, energy, devices, security, rooms, automations and family access.', source: { name: 'Dashboard v8', url: 'https://codexrui.com/components/dashboard-v8' }, rebuilt: true }, {
  user: { name: 'x', role: 'Premium member' },
  theme: { preset: 'midnight', skin: 'charcoal', accent: '#3b5bf6', accent2: '#c7f240', radius: 20, mode: 'dark' },
  layout: { nav: 'sidebar', promo: { title: 'Go Premium', text: 'Coach plans, deeper sleep insights and family sharing.', cta: 'Upgrade' } },
  features: { commandPalette: true, searchPlaceholder: 'Search for some activities', palettes: [{ name: 'Royal', accent: '#3b5bf6', accent2: '#c7f240' }, { name: 'Lime', accent: '#c7f240', accent2: '#3b5bf6' }, { name: 'Orange', accent: '#ff9f43', accent2: '#3b5bf6' }, { name: 'Violet', accent: '#8b5cf6', accent2: '#c7f240' }] },
  notifications: [{ title: 'You hit 7,000 steps 🎉', time: '14:20', from: 'Health' }, { title: 'Motion at the front door', time: '13:05', from: 'Security' }, { title: 'AC adjusted to 22°C', time: '12:00', from: 'Automations' }],
  pages: [
    page('health', 'Home', 'home', [
      { type: 'hero', span: 8, eyebrow: 'Monday, December 7', title: 'Hello, Clinton! Ready for *today’s* challenges?', text: 'You’re 779 steps from your goal and 15 minutes from a perfect night of sleep.', stats: [{ label: 'Steps', value: '7,221' }, { label: 'Calories', value: '700 kcal' }, { label: 'Active', value: '2h 45m' }], cta: { label: 'Start workout' }, secondary: { label: 'Premium' }, icon: 'heart' },
      { type: 'rings', span: 4, title: 'Sleep time', subtitle: 'You’re almost there', items: [{ label: '7.45 h of 8 h', value: 93 }] },
      bar('Steps', HRS, [s('Steps', [320, 1450, 980, 640, 1210, 870, 1290, 461])], { span: 4, highlight: 1, subtitle: '7,221 · goal 8,000 · avg 9,450', tabs: ['Today', 'Week'] }),
      bar('Calories', HRS, [s('Burned', [40, 160, 90, 60, 120, 70, 110, 50]), s('Consumed', [0, 420, 0, 650, 0, 120, 780, 0])], { span: 4, subtitle: '700 burned · goal 500 · avg 646' }),
      kpi('Activity time', 165, { icon: 'clock', unit: ' min', sub: 'goal 2h · 2h 45m today', span: 4, trend: [20, 35, 30, 45, 40, 55, 60] }),
      { type: 'calendar', span: 4, month: '2026-11', today: '2026-11-30', events: [3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26, 29].map((d) => ({ date: '2026-11-' + String(d).padStart(2, '0'), title: 'Active day', time: '' })), upcoming: 0 },
      { type: 'progress', span: 4, title: 'Weight loss plan', subtitle: '80 kg → 70 kg', items: [{ label: 'Plan progress', value: 80 }, { label: 'Weekly workouts', value: 4, max: 5 }, { label: 'Protein goal', value: 72 }] },
      acts
    ], { group: 'Health', subtitle: 'Physical activity · today', actions: [{ label: 'Add activity' }] }),
    page('schedule', 'Schedule', 'calendar', [
      { type: 'weekgrid', span: 8, days: ['Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11', 'Sat 12', 'Sun 13'], start: 6, end: 22, kinds: { Run: '#c7f240', Gym: '#3b5bf6', Mind: '#ff9f43' }, events: [[0, 7, 1, 'Running', 'Run'], [0, 20, 1, 'Gym', 'Gym'], [1, 21, 1, 'Meditation', 'Mind'], [2, 7, 1, 'Running', 'Run'], [3, 19, 2, 'Gym', 'Gym'], [5, 9, 2, 'Long run', 'Run'], [6, 18, 1, 'Yoga', 'Mind']] },
      acts
    ], { group: 'Health', subtitle: 'Your training week' }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('Avg steps', 9450, { icon: 'activity', delta: 6.1 }), kpi('Avg calories', 646, { icon: 'flame', delta: 3.4 }), kpi('Avg sleep', 7.3, { icon: 'moonz', unit: ' h' }), kpi('Weight', 72, { icon: 'target', unit: ' kg', delta: -1.4, invert: true }),
      line('Steps this month', Array.from({ length: 30 }, (_, i) => 'Nov ' + (i + 1)), [s('Steps', Array.from({ length: 30 }, (_, i) => 7000 + ((i * 1777) % 5200)))], { span: 8 }),
      donut('Activity mix', [['Running', 42], ['Gym', 33], ['Meditation', 15], ['Walking', 10]].map(([label, value]) => ({ label, value })), { span: 4, format: 'percent' })
    ], { group: 'Health', subtitle: 'Trends over the last 30 days' }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Goals', fields: [{ label: 'Daily steps', type: 'select', options: ['6,000', '8,000', '10,000'], value: '8,000' }, { label: 'Sleep', type: 'select', options: ['7 h', '8 h', '9 h'], value: '8 h' }, { label: 'Target weight', value: '70 kg' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Profile', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Units', type: 'select', options: ['Metric', 'Imperial'], value: 'Metric' }, { label: 'Share with family', type: 'toggle', value: true }] }
    ], { group: 'Health', subtitle: 'Goals and profile' }),
    page('house', 'Smart home', 'building', [
      { type: 'gallery', span: 8, title: 'CCTV · live', cols: 2, items: [{ title: 'Front door', subtitle: 'Live', badge: 'Live', icon: 'video', tone: 1 }, { title: 'Garden', subtitle: 'Live', badge: 'Live', icon: 'video', tone: 4 }] },
      { type: 'gauge', span: 4, title: 'Climate', value: 24, max: 35, caption: 'Target 22°C · Auto', items: [{ label: 'Humidity', value: 48, format: 'percent' }] },
      ...switches(4),
      kpi("Today's power", 7.8, { icon: 'bolt', unit: ' kWh', delta: -8, invert: true, span: 4 }),
      { type: 'stats', span: 4, title: 'Automation summary', items: [{ label: 'Lights auto-off', value: 6 }, { label: 'AC adjusted', value: 12 }, { label: 'Doors locked', value: 3 }] },
      { type: 'note', span: 4, title: 'Weather · 27°C', text: 'Partly cloudy · AQI 75 Moderate · close windows after 6 pm.', icon: 'sun' },
      { type: 'progress', span: 6, title: 'Robot vacuum', subtitle: '12 min left', items: [{ label: 'Battery', value: 78 }, { label: 'Area cleaned', value: 64 }] },
      list('Notification center', [['Motion at the front door', '13:05', 'video'], ['AC adjusted to 22°C', '12:00', 'fan'], ['Bedroom lights turned off', '09:40', 'sun']].map(([title, meta, icon]) => ({ title, meta, icon })), { span: 6, variant: 'feed' })
    ], { group: 'Smart home', greeting: 'Good morning, *{name}*', subtitle: 'Monday, December 7 · 6 devices on' }),
    page('devices', 'Devices', 'zap', [...switches(6), { type: 'cards', span: 12, cols: 3, title: 'Smart devices hub', subtitle: '6 connected', filters: ['All', 'Lights', 'Climate', 'Security', 'Appliances', 'Media'], items: DEV.map(([title, room, on, kind]) => ({ title, tag: kind + ' · ' + room, status: on ? 'On' : 'Off', actions: [on ? 'Turn off' : 'Turn on'] })) }], { group: 'Smart home', subtitle: 'Every device in the house' }),
    page('security', 'Security', 'shield', [
      { type: 'actions', span: 12, title: 'Mode', cols: 3, items: [{ label: 'Armed away', subtitle: 'All sensors', icon: 'lock' }, { label: 'Armed home', subtitle: 'Doors and windows', icon: 'home' }, { label: 'Disarmed', subtitle: 'Sensors idle', icon: 'key' }] },
      { type: 'gallery', span: 12, cols: 4, title: 'Cameras', items: [['Front door', 'Motion alert'], ['Garden', 'Live'], ['Garage', 'Live'], ['Hallway', 'Live']].map(([title, badge], i) => ({ title, subtitle: badge, badge, icon: 'video', tone: i })) }
    ], { group: 'Smart home', subtitle: 'All 18 sensors online and armed' }),
    page('rooms', 'Rooms', 'grid', [
      { type: 'cards', span: 12, cols: 3, items: [['Living room', '23°C · 46%', 6, 'Relax'], ['Bedroom', '21°C · 50%', 4, 'Sleep'], ['Kitchen', '24°C · 52%', 5, 'Dinner'], ['Hallway', '22°C · 44%', 3, 'Path lights'], ['Office', '22°C · 45%', 4, 'Focus']].map(([title, text, n, scene]) => ({ title, text, meta: n + ' devices', actions: ['⚡ ' + scene] })) }
    ], { group: 'Smart home', subtitle: 'Floor plan and room controls · 5 active zones' }),
    page('automations', 'Automations', 'refresh', [
      kpi('System health', 99.8, { format: 'percent', icon: 'activity', span: 4 }), kpi('Energy saved', 18.4, { icon: 'bolt', unit: ' kWh', span: 4 }), kpi('Bridges online', 3, { icon: 'wifi', span: 4 }),
      { type: 'flows', span: 8, cols: 2, items: [{ name: 'Good night', when: '23:00 every day', then: 'Lights off, doors locked, AC 21°C', runs: 31, last: 'Yesterday', icon: 'moonz', on: true }, { name: 'Welcome home', when: 'Clinton arrives', then: 'Hallway lights on, music on', runs: 18, last: '17:40', icon: 'home', on: true }, { name: 'Away mode', when: 'Everyone leaves', then: 'Arm security, vacuum starts', runs: 12, last: '08:15', icon: 'lock', on: true }, { name: 'Heat guard', when: 'Inside above 27°C', then: 'AC on, blinds down', runs: 5, last: 'Dec 2', icon: 'fan', on: false }] },
      table('Mesh & network bridges', [{ key: 'n', label: 'Bridge', type: 'strong' }, { key: 'd', label: 'Devices', type: 'number' }, { key: 'st', label: 'Status', type: 'badge' }], [['Zigbee', 9, 'Online'], ['Matter', 6, 'Online'], ['Wi-Fi gateway', 14, 'Online']].map(([n, d, st]) => ({ n, d, st })), { span: 4, badges: { Online: 'good' } })
    ], { group: 'Smart home', subtitle: 'Scenes, schedules and the hub' }),
    page('family', 'Family', 'users', [
      { type: 'profile', span: 4, name: USER_NAME, role: 'Master administrator', about: 'NFC pass active · last login today 08:02', tags: ['Owner', '2FA on'], stats: [{ label: 'Devices', value: 24 }, { label: 'Members', value: 4 }] },
      table('Household members', [{ key: 'n', label: 'Member', type: 'person' }, { key: 'a', label: 'Access', type: 'badge' }, { key: 'l', label: 'Last login' }], [['Ada Boniface', 'Full', 'Today'], ['Tobi Boniface', 'Restricted', 'Yesterday'], ['Nana (guest)', 'Scheduled guest pin', 'Dec 1']].map(([n, a, l]) => ({ n, a, l })), { span: 8, badges: { Full: 'good', Restricted: 'warn', 'Scheduled guest pin': 'info' } }),
      list('Connected ecosystems', [['Voice assistant A', 'Linked'], ['Voice assistant B', 'Linked'], ['Car integration', 'Not linked']].map(([title, badge]) => ({ title, badge, icon: 'mic' })), { span: 12 })
    ], { group: 'Smart home', subtitle: 'Profile, access and linked services' })
  ]
});
