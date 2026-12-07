// glassy-analytics-dashboard rebuilt from its full preview (docs/captures/glassy-analytics-dashboard.md). Skin: wine (deep wine glass game hub).
// The source is a single home view; every rail item gets a real page here. Fictional game titles and our own gradient covers only.
import { version, kpi, bar, donut, list, table, s, page, line, wave } from '../lib.mjs';

const G = [['Ember Rift', 'Action RPG', 'Deluxe edition'], ['Paper Kites 2', 'Puzzle adventure', 'Standard'], ['Skyline Dash', 'Racing', 'Season 4'], ['Dust & Iron', 'Strategy', 'Complete'], ['Moonwell', 'Cozy sim', 'Early access'], ['Hollow Signal', 'Horror', 'Standard'], ['Tidebreakers', 'Co-op shooter', 'Gold'], ['Lanternfall', 'Platformer', 'Standard']];
const FRIENDS = ['Nova_K', 'tobi.plays', 'Riven', 'mags', 'Sol', 'Jinx'];
const tile = (n, o = {}) => G.slice(o.from || 0, (o.from || 0) + n).map(([title, genre, ed], i) => ({ title, subtitle: genre + ' · ' + ed, icon: 'play', tone: (i + (o.from || 0)) % 8, badge: o.badge ? o.badge[i] : undefined, meta: o.meta ? o.meta[i] : undefined }));

export default version({ id: 'glassy-analytics-dashboard', order: 13, name: 'Wineglass Arcade', category: 'Game hub / launcher (wine glass)', style: 'near-black room, deep wine glass panes (r26) with a fine rim and soft shadow, crimson accent, a 68px rail, big gradient cover tiles; Plus Jakarta Sans', bestFor: 'Game launchers, creator hubs and media libraries: popular hero, new releases, play-time stats, downloads, a library with filters, a season pass, messages, discover, a store with cart, activity and a squad party.', source: { name: 'Glassy Analytics Dashboard', url: 'https://codexrui.com/components/glassy-analytics-dashboard' }, rebuilt: true }, {
  user: { name: 'x', role: 'Level 42 · Gold pass' },
  theme: { preset: 'glass-dark', skin: 'wine', accent: '#d63c46', accent2: '#f59e8b', radius: 26, mode: 'dark' },
  layout: { nav: 'rail' },
  features: { commandPalette: true, undo: true, searchPlaceholder: 'Search games, squads, friends…', palettes: [{ name: 'Crimson', accent: '#d63c46', accent2: '#f59e8b' }, { name: 'Violet', accent: '#8b5cf6', accent2: '#f0abfc' }, { name: 'Teal', accent: '#14b8a6', accent2: '#99f6e4' }, { name: 'Gold', accent: '#f59e0b', accent2: '#fde68a' }], messages: [{ from: FRIENDS[0], text: 'Raid at 9?', unread: true }, { from: FRIENDS[2], text: 'gg!', unread: false }] },
  notifications: [{ title: 'Ember Rift update 1.4 is ready', time: '10 min ago', from: 'Downloads' }, { title: FRIENDS[0] + ' invited you to a squad', time: '22 min ago', from: 'Squad' }, { title: 'Season 4 pass tier 30 unlocked', time: 'Yesterday', from: 'Rewards' }],
  pages: [
    page('home', 'Home', 'home', [
      { type: 'hero', span: 8, eyebrow: '🔥 Popular', title: '*Ember Rift* · Deluxe edition', text: 'Forge a pact with the last dragon and fight across a burning sky. +53 reviews from your friends.', stats: [{ label: 'Rating', value: '4.8' }, { label: 'Playing now', value: '128k' }, { label: 'Friends', value: '6' }], cta: { label: 'Play now' }, secondary: { label: 'Add to wishlist' } },
      list('Also popular', G.slice(1, 4).map(([title, genre, ed]) => ({ title, subtitle: genre + ' · ' + ed, icon: 'play', meta: 'Play' })), { span: 4 }),
      { type: 'gallery', span: 8, cols: 3, title: 'New games', action: 'See more', items: tile(3, { from: 4, badge: ['New', 'New', 'Pre-order'] }) },
      bar('Your statistic', ['Ember Rift', 'Skyline Dash', 'Dust & Iron'], [s('Hours', [2340, 5420, 4580])], { span: 4, subtitle: 'Hours played, all time' }),
      { type: 'progress', span: 6, title: 'Last downloads', action: 'See more', items: [{ label: 'Ember Rift · update 1.4', value: 68, meta: 'Northlight Studio · Action RPG · 4 min left · 2.7 of 4 GB' }, { label: 'Moonwell', value: 100, meta: 'Cozy sim · installed' }] },
      list('Friends online', FRIENDS.slice(0, 4).map((title, i) => ({ title, subtitle: ['Playing Ember Rift', 'In menus', 'Playing Skyline Dash', 'Away'][i], icon: 'user', badge: i === 3 ? 'Away' : 'Online' })), { span: 6, action: 'Squad party' })
    ], { greeting: 'Good evening, *{name}*', subtitle: '3 friends are playing right now', actions: [{ label: 'Cart' }, { label: 'Squad party' }] }),
    page('library', 'Games library', 'grid', [
      kpi('Games owned', 86, { icon: 'grid' }), kpi('Installed', 14, { icon: 'download', sub: '412 GB used' }), kpi('Hours this month', 46, { icon: 'clock', delta: 12 }), kpi('Achievements', 1284, { icon: 'trophy' }),
      { type: 'gallery', span: 12, cols: 4, tabs: ['All', 'Installed', 'Favourites', 'Recently played'], items: tile(8, { meta: ['62 h', '18 h', '140 h', '96 h', '9 h', '4 h', '31 h', '12 h'] }) }
    ], { subtitle: '86 games', actions: [{ label: 'Add game' }] }),
    page('rewards', 'Rewards & pass', 'gift', [
      { type: 'targetbar', span: 8, label: 'Season 4 pass', value: 30, target: 50, headline: 'Tier 30 of 50', chip: '18 days left' },
      { type: 'spotlight', span: 4, eyebrow: 'Next reward · tier 31', title: 'Crimson glider skin', subtitle: '1,200 XP to go', chip: 'Gold pass', facts: [{ label: 'XP today', value: '840' }, { label: 'Streak', value: '6 d' }, { label: 'Coins', value: '2,450' }], actions: ['Claim all'] },
      { type: 'cards', span: 12, cols: 3, title: 'Tiers', filters: ['Free', 'Gold', 'Platinum'], items: [['Free', 'Weekly crates · 1 skin per season'], ['Gold', 'All pass skins · 10% store discount · early access'], ['Platinum', 'Everything in Gold · 2× XP · exclusive emotes']].map(([title, text]) => ({ title, text, status: title === 'Gold' ? 'Active' : undefined })) }
    ], { subtitle: 'Season 4' }),
    page('messages', 'Messages', 'chat', [
      list('Direct messages', FRIENDS.map((title, i) => ({ title, subtitle: ['Raid at 9?', 'lol that boss', 'gg!', 'sending the clip', 'brb', 'new map is wild'][i], meta: ['2m', '14m', '1h', '3h', 'Yesterday', 'Mon'][i], unread: i < 2 })), { span: 4, variant: 'inbox' }),
      { type: 'chat', span: 8, title: FRIENDS[0], subtitle: 'Playing Ember Rift', messages: [{ text: 'Raid at 9? We need a healer 👀' }, { text: 'I’m in. Bringing the new staff.', me: true }], suggestions: ['See you at 9', 'Invite to squad', 'Can’t tonight'], placeholder: 'Message ' + FRIENDS[0] + '…', autoReply: 'Let’s go!' }
    ], { subtitle: '2 unread', badge: '2' }),
    page('discover', 'Discover', 'sparkle', [
      { type: 'gallery', span: 12, cols: 4, title: 'Because you played Ember Rift', items: tile(4, { from: 3 }) },
      donut('What you play', [['RPG', 38], ['Racing', 24], ['Strategy', 20], ['Puzzle', 18]].map(([label, value]) => ({ label, value })), { span: 4, format: 'percent' }),
      line('Trending this week', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [s('Moonwell', [12, 18, 24, 31, 42, 58, 64]), s('Tidebreakers', [30, 32, 29, 35, 40, 44, 41])], { span: 8, smooth: true, subtitle: 'Players (k)' })
    ], { subtitle: 'Picked for you' }),
    page('store', 'Store', 'cart', [
      { type: 'gallery', span: 8, cols: 3, tabs: ['Games', 'DLC', 'Coins'], items: [['Tidebreakers · Gold', 'Co-op shooter', '$59'], ['Hollow Signal', 'Horror', '$29'], ['Ember Rift · Dragon pack', 'DLC', '$14'], ['Skyline Dash · Season 5', 'DLC', '$19'], ['2,800 coins', 'Coins', '$20'], ['Lanternfall', 'Platformer', '$24']].map(([title, subtitle, meta], i) => ({ title, subtitle, meta, icon: 'cart', tone: (i + 2) % 8, badge: i < 2 ? '−10%' : undefined })) },
      list('Cart', [['Tidebreakers · Gold', 'Co-op shooter', 53.1], ['Ember Rift · Dragon pack', 'DLC', 12.6]].map(([title, subtitle, value]) => ({ title, subtitle, value, format: 'currency', icon: 'cart' })), { span: 4, subtitle: 'Total $65.70 with Gold discount', action: 'Checkout' })
    ], { subtitle: 'Gold members save 10%', actions: [{ label: 'Checkout' }] }),
    page('activity', 'Activity feed', 'activity', [
      list('Activity', [[FRIENDS[0] + ' unlocked “Skybreaker”', 'Ember Rift · 5m', 'trophy'], [FRIENDS[1] + ' started Moonwell', 'Cozy sim · 20m', 'play'], [FRIENDS[2] + ' set a lap record', 'Skyline Dash · 1:02.4 · 1h', 'flame'], ['You reached tier 30', 'Season 4 pass · yesterday', 'gift'], [FRIENDS[3] + ' shared a clip', 'Dust & Iron · yesterday', 'video']].map(([title, subtitle, icon]) => ({ title, subtitle, icon })), { span: 8, variant: 'feed', live: true }),
      bar('Your week', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [s('Hours', [1.5, 0.5, 2, 1, 3.5, 5, 4])], { span: 4 })
    ], { subtitle: 'Friends and you' }),
    page('squad', 'Squad party', 'users', [
      { type: 'cards', span: 12, cols: 3, title: 'Friends', filters: ['Online', 'All'], items: FRIENDS.map((title, i) => ({ title, tag: ['Level 58', 'Level 31', 'Level 77', 'Level 12', 'Level 44', 'Level 66'][i], status: i < 4 ? 'Online' : 'Offline', meta: ['Playing Ember Rift', 'In menus', 'Playing Skyline Dash', 'Away', 'Last seen 2h', 'Last seen yesterday'][i], actions: ['Invite', 'Message'] })) }
    ], { subtitle: '4 friends online', actions: [{ label: 'Start party' }] }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Downloads', fields: [{ label: 'Auto-update games', type: 'toggle', value: true }, { label: 'Download limit', type: 'select', options: ['None', '50 MB/s', '20 MB/s'], value: 'None' }, { label: 'Library folder', value: 'D:/Games' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Privacy', fields: [{ label: 'Show what I’m playing', type: 'toggle', value: true }, { label: 'Friend requests', type: 'select', options: ['Everyone', 'Friends of friends', 'Nobody'], value: 'Friends of friends' }, { label: 'Reduce motion', type: 'toggle', value: false }], save: 'Save' }
    ], { subtitle: 'Downloads and privacy' })
  ]
});
