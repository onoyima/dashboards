// dashboard-v7 rebuilt from its full preview (docs/captures/dashboard-v7.md). Skin: stadium (royal blue page, white cards, orange accent, dark glass rail).
import { kpi, bar, list, table, s, page, version, USER_NAME } from '../lib.mjs';

const ATH = [['Marco Valli', 'Striker · Milan FC', 4820, 98], ['Jonas Ekberg', 'Midfield · Nordhavn', 4610, 96], ['Kwame Asante', 'Winger · Accra Stars', 4475, 94], [USER_NAME, 'Amateur · TechDSolution', 4210, 91], ['Rafael Duarte', 'Defender · Porto Azul', 3990, 89], ['Liam O’Shea', 'Keeper · Dublin Rovers', 3820, 87]];

export default version({ id: 'dashboard-v7', order: 50, name: 'Stride', category: 'Athlete fitness tracker', style: 'Full-bleed royal blue page, white r20 cards with soft shadows, a slim dark glass icon rail, orange accent with a peach tint; system font', bestFor: 'Fitness and training apps: calories, heart rate, steps and sleep, activity tracking, current workout, diet plan, analytics by muscle group, a drills schedule, an interval stopwatch, a league leaderboard and wearables.', source: { name: 'Dashboard v7', url: 'https://codexrui.com/components/dashboard-v7' }, rebuilt: true }, {
  user: { name: 'x', role: 'Athlete' },
  theme: { preset: 'clean', skin: 'stadium', accent: '#ff701e', accent2: '#1e52db', radius: 20 },
  layout: { nav: 'rail' },
  features: { commandPalette: true, searchPlaceholder: 'Search something here…', timer: { project: 'HIIT intervals', task: 'Round 4 of 8 · work 45s / rest 15s', seconds: 2720 }, palettes: [{ name: 'Orange', accent: '#ff701e', accent2: '#1e52db' }, { name: 'Lime', accent: '#65a30d', accent2: '#1e52db' }, { name: 'Pink', accent: '#e11d74', accent2: '#1e52db' }, { name: 'Sky', accent: '#0284c7', accent2: '#1e52db' }] },
  notifications: [{ title: 'New personal best · 5 km in 22:41', time: 'Today', from: 'Running' }, { title: 'Kwame Asante cheered you 👏', time: '1 h ago', from: 'League' }, { title: 'Watch battery at 20%', time: 'Yesterday', from: 'Biometrics' }],
  pages: [
    page('overview', 'Overview', 'home', [
      kpi('Calories', 1428, { icon: 'flame', unit: ' kcal', delta: 6 }), kpi('Heart rate', 104, { icon: 'heart', unit: ' bpm/day' }), kpi('Steps', 9886, { icon: 'activity', delta: 4 }), kpi('Sleep', 8.5, { icon: 'moonz', unit: ' hrs/day' }),
      bar('Activity tracking', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'], [s('Activity', [48, 62, 55, 71, 66, 84, 77, 69, 88, 74])], { span: 8, format: 'percent', highlight: 8, tabs: ['Weekly', 'Monthly'], subtitle: 'Top speed 24 km/h in September' }),
      { type: 'hero', span: 4, eyebrow: 'Current workout', title: 'Running with a *resistance band*', text: 'Keep a steady 5:30 pace and hold the band tension on every stride.', stats: [{ label: 'Today', value: '12 km' }, { label: 'Total', value: '428 km' }], cta: { label: 'Continue' }, icon: 'activity' },
      { type: 'cards', span: 12, cols: 3, title: 'Diet plan', action: 'View all', items: [['Day 1', 'Fruits only', 'Berries, citrus and melon · 1,600 kcal'], ['Day 2', 'Vegetables only', 'Greens, roots and legumes · 1,500 kcal'], ['Day 3', 'Fruits and vegetables', 'Balanced bowls · 1,800 kcal']].map(([tag, title, text]) => ({ tag, title, text, actions: ['See recipes'] })) }
    ], { greeting: 'Good morning, *{name}* 👋', subtitle: 'Let’s do some workout today', actions: [{ label: 'Cardio workshop' }, { label: 'Log workout' }] }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('Weekly burn', 14280, { icon: 'flame', unit: ' kcal', delta: 12 }), kpi('Peak pulse', 178, { icon: 'heart', unit: ' bpm' }), kpi('Recovery', 94, { format: 'percent', icon: 'refresh' }), kpi('Strain index', 8.2, { icon: 'zap', sub: 'out of 10' }),
      bar('Muscle group load & training zones', ['Legs & glutes', 'Core', 'Upper body', 'Back & shoulders'], [s('Load', [42, 28, 18, 12])], { span: 8, format: 'percent', highlight: 0 }),
      { type: 'progress', span: 4, title: 'Heart-rate zones', items: [['Zone 1 · easy', 18], ['Zone 2 · aerobic', 34], ['Zone 3 · tempo', 26], ['Zone 4 · threshold', 15], ['Zone 5 · max', 7]].map(([label, value]) => ({ label, value })) }
    ], { subtitle: 'How hard you trained this week' }),
    page('schedule', 'Schedule', 'calendar', [
      table('Weekly elite training drills', [{ key: 'd', label: 'Day', type: 'strong' }, { key: 'w', label: 'Drill' }, { key: 'm', label: 'Duration' }, { key: 'st', label: 'Status', type: 'badge' }], [['Monday', 'Sprint ladders + plyometrics', '50 min', 'Completed ✓'], ['Tuesday', 'Tempo run 8 km', '45 min', 'Completed ✓'], ['Wednesday', 'Strength · lower body', '60 min', 'In progress ⚡'], ['Thursday', 'Recovery swim', '30 min', 'Scheduled'], ['Friday', 'HIIT intervals 8×45s', '35 min', 'Scheduled']].map(([d, w, m, st]) => ({ d, w, m, st })), { subtitle: 'Periodized plan · week 3 of 8', action: 'Add drill', badges: { 'Completed ✓': 'good', 'In progress ⚡': 'warn', Scheduled: 'muted' } })
    ], { subtitle: 'Periodized plan', actions: [{ label: 'Add drill' }] }),
    page('stopwatch', 'Stopwatch', 'clock', [
      { type: 'timer', span: 6, project: 'HIIT interval timer', task: 'Round 4 of 8 · work 45s / rest 15s', seconds: 2720, running: false },
      list('Recent interval laps', [['Lap 4', '0:45 work · 0:15 rest', '1:00'], ['Lap 3', '0:45 work · 0:15 rest', '1:01'], ['Lap 2', '0:45 work · 0:15 rest', '0:59'], ['Lap 1', '0:45 work · 0:15 rest', '1:02']].map(([title, subtitle, value]) => ({ title, subtitle, value, icon: 'clock' })), { span: 6 })
    ], { subtitle: 'Start, reset and split laps' }),
    page('leaderboard', 'Leaderboard', 'trophy', [
      table('Global athlete league', [{ key: 'r', label: '#' }, { key: 'n', label: 'Athlete', type: 'person' }, { key: 't', label: 'Team' }, { key: 'p', label: 'Points', type: 'number' }, { key: 'c', label: 'Consistency', type: 'progress' }], ATH.map(([n, t, p, c], i) => ({ r: ['🥇', '🥈', '🥉'][i] || String(i + 1), n, t, p, c })), { subtitle: 'Ranked by volume, consistency and HR zones', action: '👏 Cheer' })
    ], { subtitle: 'This season' }),
    page('biometrics', 'Biometrics', 'heart', [
      { type: 'cards', span: 6, cols: 2, title: 'Connected devices', items: [['Sport watch', 'Battery 20% · synced 2h ago', 'Connected'], ['Recovery strap', 'Battery 76% · synced 5m ago', 'Connected']].map(([title, text, status]) => ({ title, text, status, actions: ['Sync now'] })) },
      { type: 'progress', span: 6, title: 'Daily health targets', items: [{ label: 'Calories · 1,428 of 2,200', value: 65 }, { label: 'Steps · 9,886 of 10,000', value: 99 }, { label: 'Sleep · 8.5 of 8 h', value: 100 }, { label: 'Water · 2.1 of 3.5 L', value: 60 }] }
    ], { subtitle: 'Wearables and daily targets' })
  ]
});
