// glassy-dashboard-v7 rebuilt from its full preview (docs/captures/glassy-dashboard-v7.md). Skin: cafe. Pages shared with glassy-crm-dashboard via scripts/seed/shared/store.mjs.
import { version } from '../lib.mjs';
import { pages } from '../shared/store.mjs';

export default version({ id: 'glassy-dashboard-v7', order: 9, name: 'Ember Store', category: 'Electronics store CRM (café glass)', style: 'warm café-dark room, smoked glass panes r30 with white rims and no shadow, apricot and coral accents, a 58px icon rail; Poppins', bestFor: 'Electronics stores that run orders, customers and support in one place: dispatch terminal plus a fulfilment board, all-customers table, inbox with AI-suggested replies, tasks, a meeting week and appearance settings.', source: { name: 'Glassy Dashboard v7', url: 'https://codexrui.com/components/glassy-dashboard-v7' }, rebuilt: true }, {
  user: { name: 'x', role: 'Main store' },
  theme: { preset: 'glass-dark', skin: 'cafe', accent: '#f6b26b', accent2: '#ff5a5f', radius: 30, mode: 'dark' },
  layout: { nav: 'rail' },
  features: { commandPalette: true, undo: true, searchPlaceholder: 'Search orders, customers, SKUs…', palettes: [{ name: 'Apricot', accent: '#f6b26b', accent2: '#ff5a5f' }, { name: 'Coral', accent: '#ff5a5f', accent2: '#f6b26b' }, { name: 'Mint', accent: '#7dd3b0', accent2: '#f6b26b' }, { name: 'Sky', accent: '#7cb8ff', accent2: '#ff5a5f' }] },
  notifications: [{ title: 'Ada Nwosu (VIP) replied', time: '2 min ago', from: 'Inbox' }, { title: 'Bulk order confirmation is overdue', time: 'Today', from: 'Tasks' }, { title: 'Audio supplier call at 11:00', time: 'Today', from: 'Calendar' }],
  pages: pages({ homeTitle: 'Dashboard', dateLabel: 'Store performance this month', newOrder: true, board: true, onTime: true, allCustomers: true, uptime: '99.9%', csat: 93, csatCaption: '1,284 reviews · 4.8★', util: 77, utilCaption: '3,240 of 4,150 pallets', order: ['analytics', 'orders', 'apps', 'customers', 'reports', 'inventory', 'inbox', 'tasks', 'calendar', 'settings'] })
});
