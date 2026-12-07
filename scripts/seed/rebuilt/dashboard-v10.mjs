// dashboard-v10 rebuilt from its full preview (docs/captures/dashboard-v10.md). Skin: onyx (near-black, faint glass, status tints).
import { kpi, bar, donut, list, table, s, page, line, wave, version, USER_NAME } from '../lib.mjs';

const ST = { Success: 'good', Pending: 'warn', Failed: 'bad', Active: 'good', 'Pending 2FA': 'warn', Suspended: 'bad', Authorized: 'good', Challenged: 'warn', Declined: 'bad', Optimal: 'good', Degraded: 'warn' };
const CH = [['Ava Moreno', 'TX-90412', 'SMS OTP', '102.89.14.6', 'Success', '12:41:08'], ['Kofi Mensah', 'TX-90411', 'Biometric', '41.58.200.3', 'Success', '12:40:51'], ['Lena Fox', 'TX-90410', 'Authenticator', '84.17.33.90', 'Pending', '12:40:12'], ['Diego Alves', 'TX-90409', 'SMS OTP', '177.38.9.21', 'Failed', '12:39:47'], ['Grace Kim', 'TX-90408', 'Biometric', '211.45.6.88', 'Success', '12:39:02']];
const chTable = (o = {}) => table('Recent verification challenges', [{ key: 'u', label: 'User · TX', type: 'person' }, { key: 'm', label: 'Method' }, { key: 'ip', label: 'IP', type: 'mono' }, { key: 'st', label: 'Status', type: 'badge' }, { key: 't', label: 'Time', type: 'mono' }], CH.map(([u, tx, m, ip, st, t]) => ({ u: u + ' · ' + tx, m, ip, st, t })), { badges: ST, tabs: ['All', 'Success', 'Pending', 'Failed'], ...o });
const LOG = [['2FA rule “High value” triggered', 'TX-90409 · $4,200 · challenged', 'now', 'shield'], ['New device for Lena Fox', 'Chrome · Berlin', '1m', 'phone'], ['Blocked 214 requests', 'IP reputation shield · 177.38.0.0/16', '3m', 'lock'], ['Key rotated', 'Webhook signing secret', '18m', 'key']];

export default version({ id: 'dashboard-v10', order: 47, name: 'Sentinel', category: 'Auth and OTP security admin', style: 'Near-black page with faint glass panels and hairline borders, green / amber / sky / violet status tints, a grouped admin sidebar and a range switcher; Inter', bestFor: 'Security and auth teams: payments verified by 2FA, OTP success, verification methods, live security log, edge telemetry, an OTP simulator, user credentials, a transaction audit log and keys; includes a sign-in screen.', source: { name: 'Dashboard v10', url: 'https://codexrui.com/components/dashboard-v10' }, rebuilt: true }, {
  user: { name: 'x', role: 'Super administrator' },
  theme: { preset: 'midnight', skin: 'onyx', accent: '#38bdf8', accent2: '#a78bfa', radius: 18, mode: 'dark' },
  layout: { nav: 'sidebar' },
  features: { commandPalette: true, searchPlaceholder: 'Search users, TX ids, IPs…', palettes: [{ name: 'Sky', accent: '#38bdf8', accent2: '#a78bfa' }, { name: 'Green', accent: '#22c55e', accent2: '#38bdf8' }, { name: 'Violet', accent: '#a78bfa', accent2: '#38bdf8' }, { name: 'Amber', accent: '#f59e0b', accent2: '#38bdf8' }] },
  notifications: [{ title: 'TX-90409 failed SMS OTP', time: 'now', from: 'Verification' }, { title: 'Blocked 214 suspicious requests', time: '3 min ago', from: 'Shield' }, { title: 'Webhook secret rotated', time: '18 min ago', from: 'Keys' }],
  pages: [
    page('overview', 'Overview', 'grid', [
      kpi('Total processed', 128430, { format: 'currency', icon: 'wallet', delta: 14.6 }), kpi('Active users', 42890, { icon: 'users', delta: 3.1 }), kpi('OTP success rate', 99.4, { format: 'percent', icon: 'check', sub: '34,120 verified' }), kpi('Auth velocity', 1.42, { icon: 'zap', unit: 's', delta: -6.2, invert: true }),
      line('Performance & velocity', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'], [s('Revenue', wave(9800, 1800, 10, 600, 101))], { span: 8, format: 'currency', tabs: ['Revenue', 'Users', 'Verifications'] }),
      donut('Verification distribution', [['SMS OTP', 54], ['Biometric', 28], ['Authenticator', 18]].map(([label, value]) => ({ label, value })), { span: 4, format: 'percent', center: { label: 'Verified', value: '34.1K' } }),
      chTable({ span: 8 }),
      list('Live security log', LOG.map(([title, subtitle, meta, icon]) => ({ title, subtitle, meta, icon })), { span: 4, variant: 'feed', live: [{ title: 'OTP verified', subtitle: 'Ava Moreno · SMS', meta: 'now', icon: 'check' }] })
    ], { group: 'Admin center menu', subtitle: 'Payments verified by 2FA, in real time', tabs: ['Today', '7D', '30D', '1Y'], actions: [{ label: 'New 2FA rule' }] }),
    page('analytics', 'Analytics', 'analytics', [
      kpi('Peak auth TPS', 1840, { icon: 'zap' }), kpi('Global edge latency', 28.4, { icon: 'globe', unit: ' ms' }), kpi('Protocol velocity', 99.92, { format: 'percent', icon: 'activity' }), kpi('Threat interceptions', 14820, { icon: 'shield', sub: '0 breaches' }),
      line('Global ingestion & anomaly waveform', Array.from({ length: 24 }, (_, i) => i + ':00'), [s('Success', wave(1500, 300, 24, 5, 102)), s('Mitigated attacks', wave(120, 80, 24, 0, 103), { dashed: true })], { span: 8, tabs: ['24H', '7D', '30D'], subtitle: 'Live 1,612 req/s' }),
      { type: 'progress', span: 4, title: 'Edge datacenter latency', subtitle: 'Target under 50 ms', items: [['Frankfurt', 18], ['Lagos', 34], ['Virginia', 22], ['Singapore', 41], ['São Paulo', 47]].map(([label, value]) => ({ label: label + ' · ' + value + ' ms', value, max: 50 })) },
      bar('Auth protocol distribution', ['SMS OTP', 'Biometric', 'Authenticator', 'Hardware key', 'Email link'], [s('Share', [54, 28, 12, 4, 2])], { span: 6, format: 'percent', highlight: 0 }),
      donut('Client platforms', [['iOS', 41], ['Android', 37], ['Web', 22]].map(([label, value]) => ({ label, value })), { span: 3, format: 'percent' }),
      list('Top geographic hubs', [['Lagos', '8.4K'], ['London', '6.1K'], ['New York', '5.8K'], ['Berlin', '4.2K']].map(([title, value]) => ({ title, value, icon: 'globe' })), { span: 3 }),
      { type: 'stats', span: 12, title: 'Infrastructure cluster telemetry', items: [{ label: 'CPU', value: 38, format: 'percent' }, { label: 'Cache hit', value: 97.2, format: 'percent' }, { label: 'WS streamers', value: 1204 }, { label: 'Threat DB', value: 'v2026.12.7' }] }
    ], { group: 'Admin center menu', subtitle: 'Edge telemetry and threats', badge: 'Live' }),
    page('otp', 'OTP station', 'phone', [
      { type: 'settings', span: 6, title: 'Live OTP challenge simulator', fields: [{ label: 'Target mobile number', value: '+234 800 000 0000' }, { label: 'Channel', type: 'select', options: ['SMS', 'Voice', 'WhatsApp'], value: 'SMS' }, { label: 'Code length', type: 'select', options: ['4', '6', '8'], value: '6' }], save: 'Send test OTP token' },
      table('Telecom provider health', [{ key: 'p', label: 'Provider', type: 'strong' }, { key: 'r', label: 'Region' }, { key: 'l', label: 'Latency' }, { key: 'st', label: 'Status', type: 'badge' }], [['Carrier A', 'West Africa', '1.1s', 'Optimal'], ['Carrier B', 'Europe', '0.8s', 'Optimal'], ['Carrier C', 'North America', '1.4s', 'Optimal'], ['Carrier D', 'Asia', '2.9s', 'Degraded']].map(([p, r, l, st]) => ({ p, r, l, st })), { span: 6, badges: ST })
    ], { group: 'Admin center menu', subtitle: 'Test OTP delivery end to end' }),
    page('users', 'Users & auth', 'users', [
      table('Users & credential directory', [{ key: 'n', label: 'Profile', type: 'person' }, { key: 'r', label: 'Role' }, { key: 'm', label: 'Primary 2FA' }, { key: 'st', label: 'Status', type: 'badge' }, { key: 'a', label: 'Actions' }], [['Ava Moreno', 'Finance admin', 'Hardware key', 'Active'], ['Kofi Mensah', 'Support', 'Biometric', 'Active'], ['Lena Fox', 'Developer', 'Authenticator', 'Pending 2FA'], ['Diego Alves', 'Analyst', 'SMS OTP', 'Suspended'], ['Grace Kim', 'Security', 'Hardware key', 'Active']].map(([n, r, m, st]) => ({ n, r, m, st, a: 'Reset 2FA · Logs' })), { badges: ST, searchable: true })
    ], { group: 'Admin center menu', subtitle: 'Who can sign in, and how', actions: [{ label: 'Invite new user' }] }),
    page('transactions', 'Transactions', 'transfer', [
      table('Transactions & verification audit log', [{ key: 'tx', label: 'TX id', type: 'mono' }, { key: 'u', label: 'User', type: 'person' }, { key: 'a', label: 'Amount', type: 'money' }, { key: 'p', label: 'Protocol' }, { key: 'ip', label: 'Origin IP', type: 'mono' }, { key: 'st', label: 'Status', type: 'badge' }, { key: 't', label: 'Timestamp', type: 'mono' }], [['TX-90412', 'Ava Moreno', 1240, 'SMS OTP', '102.89.14.6', 'Authorized'], ['TX-90411', 'Kofi Mensah', 86, 'Biometric', '41.58.200.3', 'Authorized'], ['TX-90410', 'Lena Fox', 2900, 'Authenticator', '84.17.33.90', 'Challenged'], ['TX-90409', 'Diego Alves', 4200, 'SMS OTP', '177.38.9.21', 'Declined'], ['TX-90408', 'Grace Kim', 640, 'Biometric', '211.45.6.88', 'Authorized']].map(([tx, u, a, p, ip, st], i) => ({ tx, u, a, p, ip, st, t: '2026-12-07 12:4' + (1 - Math.min(i, 1)) + ':0' + i })), { badges: ST, searchable: true })
    ], { group: 'Admin center menu', subtitle: 'Every verification, auditable', actions: [{ label: 'Download CSV audit' }] }),
    page('security', 'Security & keys', 'key', [
      { type: 'settings', span: 6, title: 'Production secret key', fields: [{ label: 'Secret key', value: 'sk_demo_••••••••••••••••3f9a' }, { label: 'Webhook alert endpoint', value: 'https://hooks.example.com/sentinel' }], save: 'Rotate key' },
      { type: 'settings', span: 6, title: 'Policies', fields: [{ label: 'Mandatory 2FA', type: 'toggle', value: true }, { label: 'Geofencing & IP reputation shield', type: 'toggle', value: true }, { label: '15-minute session timeout', type: 'toggle', value: true }] }
    ], { group: 'System', subtitle: 'Keys, policies and webhooks' }),
    page('signin', 'Sign out', 'logout', [
      { type: 'settings', span: 6, title: 'Welcome back!', subtitle: 'Sign in to the admin center', fields: [{ label: 'Username', value: USER_NAME }, { label: 'Password', value: '••••••••' }], save: 'Sign in →' },
      { type: 'settings', span: 6, title: 'Hello, friend!', subtitle: 'New here? Create an account', fields: [{ label: 'Full name', value: '' }, { label: 'Work email', value: '' }, { label: 'Create password', value: '' }], save: 'Create account →' }
    ], { group: 'System', subtitle: 'Sign in or create an account' })
  ]
});
