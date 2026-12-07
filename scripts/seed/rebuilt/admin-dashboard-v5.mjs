// admin-dashboard-v5 rebuilt from its full preview (docs/captures/admin-dashboard-v5.md). Skin: crimson (reddish liquid glass).
import { kpi, bar, page, s, version } from '../lib.mjs';
import { AGENTS, OFFICES, parts, pages } from '../shared/agency.mjs';

export default version({ id: 'admin-dashboard-v5', order: 33, name: 'Studio Desk', category: 'Real-estate agency admin', style: 'Reddish liquid glass: frosted white cards with a sheen over a deep wine and crimson wallpaper, glass sidebar, dark glass pills, orange-red tints; Inter Tight', bestFor: 'Agencies with agents and offices: commissions, payouts, listings moderation, clients, a support desk, roles, billing, activity and system health.', source: { name: 'Admin Dashboard v5', url: 'https://codexrui.com/components/admin-dashboard-v5' }, rebuilt: true }, {
  user: { name: 'x', role: 'Owner' },
  theme: { preset: 'clean', skin: 'crimson', accent: '#e5402a', accent2: '#141416', radius: 25 },
  layout: { nav: 'sidebar', promo: { title: 'Business plan', text: '13 of 20 seats used · renews Dec 25', cta: 'Manage seats' } },
  features: { commandPalette: true, searchPlaceholder: 'Search everything', palettes: [{ name: 'Crimson', accent: '#e5402a', accent2: '#141416' }, { name: 'Blush', accent: '#e0557a', accent2: '#141416' }, { name: 'Ember', accent: '#f07a1a', accent2: '#141416' }, { name: 'Graphite', accent: '#52525b', accent2: '#e5402a' }] },
  notifications: [{ title: '6 listings wait for review', time: 'Now', from: 'Moderation' }, { title: 'Payout to Taras is overdue', time: '1 h ago', from: 'Finance' }, { title: 'New sign-in from an Android phone', time: '08:55', from: 'Security' }],
  pages: [
    page('overview', 'Overview', 'home', [
      { type: 'kpigrid', span: 8, cols: 3, title: 'Your statistics', tabs: ['Agency tracker', 'Agency analytics'], items: [{ label: 'Commission · this month', value: 42500, format: 'currency', delta: 10, highlight: true }, { label: 'New leads · 7 days', value: 109, delta: 22 }, { label: 'Uptime', value: '99.96%' }] },
      { type: 'gauge', span: 4, title: 'Performance', subtitle: '24 days left', value: 77, max: 100, format: 'percent', caption: '$42.5K of $55K target', stroke: 16 },
      { type: 'spotlight', span: 4, dark: true, eyebrow: 'Team spotlight · ' + OFFICES[0], title: AGENTS[0][0], subtitle: 'Team lead', chip: '23% of this month', facts: [{ label: 'Commission', value: '$9,850' }, { label: 'Open deals', value: '9' }, { label: 'Closed', value: '23' }], actions: ['Message', 'Profile'] },
      bar('Analytics', ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'], [s('Sales', [4200, 5100, 9800, 4600, 3900, 2100, 3800]), s('Rentals', [900, 1400, 2380, 1100, 1300, 700, 1200])], { span: 8, format: 'currency', stacked: true, tabs: ['Commission', 'Deals', 'Leads', 'Support'], subtitle: 'This week · peak $12,180 · avg $6.1K · sales $33.5K · rentals $9K' }),
      { type: 'kpigrid', span: 12, cols: 5, items: [['Active people', '11', '5 online'], ['Waiting for review', '6', 'listings'], ['Open deals', '49', '$4.9M'], ['Lead conversion', '2.9%', '420 leads'], ['Open support', '4', '1 urgent']].map(([label, value, sub]) => ({ label, value, sub })) },
      parts.officeBar([47000, 26600, 110500, 52600], { span: 4 }), parts.sources(), parts.payouts(),
      parts.pipeline(), parts.topAgents(), parts.seats(),
      parts.assistant({ span: 12 })
    ], { group: 'Main', subtitle: 'Good morning, Clinton · 6 listings and 2 payouts need you', actions: [{ label: 'AI assistant' }, { label: 'Create' }] }),
    ...pages()
  ]
});
