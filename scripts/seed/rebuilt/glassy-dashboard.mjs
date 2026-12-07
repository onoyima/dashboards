// glassy-dashboard rebuilt from its full preview (docs/captures/glassy-dashboard.md). Skin: midnight. Pages come from scripts/seed/shared/planner.mjs,
// the same planner board used as "Dashboard 2" inside dashboard-v3.
import { version } from '../lib.mjs';
import { pages } from '../shared/planner.mjs';

export default version({ id: 'glassy-dashboard', order: 14, name: 'Midnight Planner', category: 'Planner workspace (dark glass)', style: 'near-black room, gradient glass cards (r16) with layered shadows and a white rim, indigo and emerald accents, a 68px icon rail; Plus Jakarta Sans', bestFor: 'Personal or small-team planning: today tasks, assignments, a week strip, performance KPIs, calendar with an agenda, messages, a notes composer, workflow automations and integrations.', source: { name: 'Glassy Dashboard', url: 'https://codexrui.com/components/glassy-dashboard' }, rebuilt: true }, {
  user: { name: 'x', role: 'Product designer' },
  theme: { preset: 'glass-dark', skin: 'midnight', accent: '#6366f1', accent2: '#10b981', radius: 16, mode: 'dark' },
  layout: { nav: 'rail' },
  features: { commandPalette: true, undo: true, searchPlaceholder: 'Search or type command…', palettes: [{ name: 'Indigo', accent: '#6366f1', accent2: '#10b981' }, { name: 'Emerald', accent: '#10b981', accent2: '#6366f1' }, { name: 'Rose', accent: '#f43f5e', accent2: '#a78bfa' }, { name: 'Amber', accent: '#f59e0b', accent2: '#38bdf8' }] },
  notifications: [{ title: 'Design review at 10:30', time: 'In 20 min', from: 'Calendar' }, { title: 'Jonah: Logo v3 is on the board', time: '2 min ago', from: 'Messages' }, { title: 'Board meeting invite', time: 'Today', from: 'Calendar' }],
  pages: pages({ boardId: 'overview', boardTitle: 'Dashboard overview' })
});
