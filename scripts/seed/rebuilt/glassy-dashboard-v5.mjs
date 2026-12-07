// glassy-dashboard-v5 rebuilt from its full preview (docs/captures/glassy-dashboard-v5.md). Skin: dusk. Pages shared with its sibling via scripts/seed/shared/studio.mjs.
import { version } from '../lib.mjs';
import { pages } from '../shared/studio.mjs';

export default version({ id: 'glassy-dashboard-v5', order: 10, name: 'Dusk Studio', category: 'Designer studio (dark glass)', style: 'Dark glass panels with white rims and heavy blur over a full-bleed wallpaper, a transparent 156px sidebar, Sky-led accents; Poppins', bestFor: 'Design studios and freelancers: overview, profile and projects, calendar, invoices with a preview, mail, messages, schedule, downloads, saved links, office locations and favourites.', source: { name: 'Glassy Dashboard v5', url: 'https://codexrui.com/components/glassy-dashboard-v5' }, rebuilt: true }, {
  user: { name: 'x', role: 'Senior product designer' },
  theme: { preset: 'glass-dark', skin: 'dusk', accent: '#76b4ff', accent2: '#ff7070', radius: 30, mode: 'dark' },
  layout: { nav: 'sidebar' },
  features: { commandPalette: true, searchPlaceholder: 'Search projects, people, files…', palettes: [{ name: 'Sky', accent: '#76b4ff', accent2: '#ff7070' }, { name: 'Violet', accent: '#a78bfa', accent2: '#76b4ff' }, { name: 'Mint', accent: '#5eead4', accent2: '#ff7070' }, { name: 'Amber', accent: '#fbbf24', accent2: '#76b4ff' }] },
  notifications: [{ title: 'Northwind approved the brand refresh', time: '10 min ago', from: 'Mail' }, { title: 'INV-1091 is overdue', time: '3 h ago', from: 'Invoices' }, { title: 'Jonah uploaded logo v3', time: '5 min ago', from: 'Messages' }],
  pages: pages()
});
