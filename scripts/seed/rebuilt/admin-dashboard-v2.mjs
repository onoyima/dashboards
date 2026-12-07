// admin-dashboard-v2 rebuilt from its full preview (docs/captures/admin-dashboard-v2.md). Same agency app as v5; skin: ocean (navy aurora glass), own overview.
import { kpi, line, page, s, version } from '../lib.mjs';
import { parts, pages } from '../shared/agency.mjs';

export default version({ id: 'admin-dashboard-v2', order: 34, name: 'Commission', category: 'Real-estate agency admin', style: 'Deep navy liquid glass over a blue aurora wallpaper, transparent sidebar with the full nav, frosted white cards with green / amber / red status tints; Inter', bestFor: 'The same agency control centre as Studio Desk in a calm ocean look: commission, offices, people, listings review, payouts, support and system health.', source: { name: 'Admin Dashboard v2', url: 'https://codexrui.com/components/admin-dashboard-v2' }, rebuilt: true }, {
  user: { name: 'x', role: 'Owner' },
  theme: { preset: 'clean', skin: 'ocean', accent: '#2f80ed', accent2: '#11804b', radius: 22 },
  layout: { nav: 'sidebar', promo: { title: 'Business plan', text: '13 of 20 seats used', cta: 'Manage seats' } },
  features: { commandPalette: true, searchPlaceholder: 'Search people, clients, listings…', palettes: [{ name: 'Ocean', accent: '#2f80ed', accent2: '#11804b' }, { name: 'Aurora', accent: '#14b8a6', accent2: '#8b5cf6' }, { name: 'Sunset', accent: '#f97316', accent2: '#e11d48' }, { name: 'Sand', accent: '#b45309', accent2: '#0f766e' }] },
  notifications: [{ title: '6 listings wait for review', time: 'Now', from: 'Moderation' }, { title: '$8.4K is due to agents', time: 'Today', from: 'Finance' }, { title: 'Background queue is slow', time: '20 min ago', from: 'System' }],
  pages: [
    page('overview', 'Overview', 'home', [
      line('Agency commission', ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [s('Commission', [36100, 38900, 35400, 40200, 41900, 42500])], { span: 8, format: 'currency', tabs: ['3 months', '6 months', '8 months'], subtitle: '$236,700 from 37 deals' }),
      parts.officeBar([48100, 26400, 109300, 53000], { span: 4 }),
      { type: 'kpigrid', span: 12, cols: 4, items: [['Active people', '11'], ['Waiting for review', '6'], ['Open deals', '49 · $4.9M'], ['Commission this month', 42500, 'currency', 5], ['New leads · 7d', 109, null, 22], ['Lead conversion', '2.9%'], ['Open support', '4'], ['System uptime', '99.96%']].map(([label, value, format, delta], i) => ({ label, value, format, delta, highlight: i === 3 })) },
      { type: 'actions', span: 4, title: 'Quick actions', cols: 2, items: [['Review listings', '6 waiting', 'listing'], ['Pay agents', '$8.4K due', 'wallet'], ['New announcement', '1 scheduled', 'send'], ['Answer support', '4 open', 'help'], ['Download a report', '6 ready', 'download'], ['Back up now', 'Last 2 h ago', 'refresh']].map(([label, subtitle, icon]) => ({ label, subtitle, icon })) },
      parts.pipeline(), parts.seats(),
      { type: 'gauge', span: 4, title: 'Monthly target', subtitle: '$12.5K to go · 24 days · $521 a day', value: 77, max: 100, format: 'percent', caption: '$42.5K of $55,000', stroke: 16 },
      parts.sources(), parts.payouts(), parts.topAgents({ span: 6 }), parts.assistant()
    ], { group: 'Workspace', subtitle: 'Good morning, Clinton · Monday, December 7 · 7 things need your attention', actions: [{ label: 'Activity log' }, { label: 'Invite an agent' }] }),
    ...pages().map((p) => ({ ...p, group: undefined }))
  ]
});
