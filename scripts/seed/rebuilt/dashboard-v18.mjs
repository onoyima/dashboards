// dashboard-v18 rebuilt from its full preview (docs/captures/dashboard-v18.md). Same app as v22; skin: lilac (black rail, lavender cards).
import v22 from './dashboard-v22.mjs';

const content = JSON.parse(JSON.stringify(v22.content).split('dashboard-v22').join('dashboard-v18'));
content.theme = { preset: 'clean', skin: 'lilac', accent: '#8b7fd0', accent2: '#f4a564', radius: 24 };
content.features.palettes = [{ name: 'Lilac', accent: '#8b7fd0', accent2: '#f4a564' }, { name: 'Peach', accent: '#c2642a', accent2: '#f4a564' }, { name: 'Steel', accent: '#2f6f8c', accent2: '#7fb6cf' }, { name: 'Tan', accent: '#8a5a2b', accent2: '#c99a6c' }];
const dash = content.pages.find((p) => p.id === 'dashboard');
const seg = dash.widgets.find((w) => w.type === 'segbar');
Object.assign(seg, { subtitle: '10.4h this week', items: [{ label: 'Deep work · 9h 39m', value: 9.65 }, { label: 'Meetings · 2h 27m', value: 2.45 }, { label: 'Admin · 42m', value: 0.7 }], max: 14, caption: 'Deep work +50% · Meetings +33% · Admin +17%' });
const pro = dash.widgets.find((w) => w.type === 'hero' && w.dark);
Object.assign(pro, { dark: false, accent: true, text: 'Indulge in the ultimate subscription: unlimited team, 1 TB, 4K videos.' });
const notes = dash.widgets.find((w) => w.title === 'Notifications'); notes.tabs = ['Overview', 'Shared', 'Comments'];
notes.items = [['Mei invited you to “Spine cases”', 'Invite · 6 min ago', 'Invite'], ['Daniel commented on your video', 'Comment · 22 min ago', 'Comment'], ['Leah is viewing “Ward rounds”', 'Viewing · now', 'Viewing'], ['Rafael shared 3 files', 'Shared · 1 h ago', 'Shared']].map(([title, subtitle, badge]) => ({ title, subtitle, badge }));
for (const p of content.pages) for (const w of p.widgets) if (w.type === 'hero' && w.dark) { w.dark = false; w.accent = true; }

export default { meta: { id: 'dashboard-v18', order: 39, name: 'Huddle', category: 'Team video workspace', style: 'White page, slim black-gradient icon rail with a white active pill, soft lavender highlight cards (r24, no shadow) and pastel peach / salmon / steel-blue accents; Inter', bestFor: 'The same team video workspace as Crew in a calmer pastel look: members, focus hours, videos, saved items, cloud, chat, calls and settings.', source: { name: 'Dashboard v18', url: 'https://codexrui.com/components/dashboard-v18' }, rebuilt: true }, content };
