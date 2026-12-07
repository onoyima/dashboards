// glassy-crm-dashboard rebuilt from its full preview (docs/captures/glassy-crm-dashboard.md). Skin: indigo. Pages shared with glassy-dashboard-v7 via scripts/seed/shared/store.mjs.
import { version } from '../lib.mjs';
import { pages } from '../shared/store.mjs';

export default version({ id: 'glassy-crm-dashboard', order: 7, name: 'Indigo Commerce', category: 'E-commerce operations (dark glass)', style: 'near-black room with violet blobs, white-alpha glass panes, indigo gradient hero cards with a glow, a 71px icon rail and emoji page titles; Plus Jakarta Sans', bestFor: 'Online store operators: revenue, order dispatch with carriers and hubs, connected integrations, customer intelligence, a CFO-style audit page and warehouse inventory with reorders.', source: { name: 'Glassy CRM Dashboard', url: 'https://codexrui.com/components/glassy-crm-dashboard' }, rebuilt: true }, {
  user: { name: 'x', role: 'Store owner' },
  theme: { preset: 'glass-dark', skin: 'indigo', accent: '#6366f1', accent2: '#a78bfa', radius: 20, mode: 'dark' },
  layout: { nav: 'rail' },
  features: { commandPalette: true, undo: true, searchPlaceholder: 'Search metrics, orders…', palettes: [{ name: 'Indigo', accent: '#6366f1', accent2: '#a78bfa' }, { name: 'Violet', accent: '#8b5cf6', accent2: '#c4b5fd' }, { name: 'Azure', accent: '#3b82f6', accent2: '#93c5fd' }, { name: 'Magenta', accent: '#d946ef', accent2: '#f0abfc' }] },
  notifications: [{ title: '12 orders awaiting confirmation', time: '5 min ago', from: 'Orders' }, { title: 'Marketplace feed disconnected', time: '3 h ago', from: 'Ecosystem' }, { title: 'Pulse smartwatch below minimum stock', time: 'Today', from: 'Inventory' }],
  pages: pages({ emoji: true, homeTitle: 'Analytics', dateLabel: 'Today, Mon 22 Nov', uptime: '99.9%', csat: 94, csatCaption: 'Based on 1,104 reviews', util: 78, utilCaption: '3,280 of 4,200 pallets', order: ['analytics', 'orders', 'apps', 'customers', 'reports', 'inventory', 'settings'] })
});
