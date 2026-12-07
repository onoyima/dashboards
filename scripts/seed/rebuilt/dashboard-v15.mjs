// dashboard-v15 rebuilt from its full preview (docs/captures/dashboard-v15.md). Skin: periwinkle (frosted glass on periwinkle, pastel course cards).
import { kpi, bar, list, table, s, page, line, version, USER_NAME } from '../lib.mjs';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const COURSES = [['Everyday conversation', 'Small talk, travel and ordering food with confidence.', 'Dec 2 – Jan 13', 'Speaking', 'A2', 64, 18, 28], ['Business English', 'Meetings, emails and presentations at work.', 'Nov 18 – Jan 27', 'Writing', 'B2', 41, 11, 26], ['Grammar boost', 'Tenses, conditionals and articles without the stress.', 'Dec 9 – Feb 3', 'Grammar', 'B1', 22, 5, 24], ['Pronunciation lab', 'Vowels, stress and rhythm with instant feedback.', 'Jan 6 – Feb 17', 'Speaking', 'B1', 0, 0, 20], ['Idioms & phrasal verbs', '200 phrases natives actually use.', 'Jan 13 – Mar 3', 'Vocabulary', 'B2', 0, 0, 22], ['Exam prep · IELTS', 'Strategy and timed practice for all four papers.', 'Sep 1 – Nov 24', 'Exam', 'C1', 100, 30, 30]];
const courseCard = ([title, text, date, cat, lvl, p, done, total]) => ({ title, tag: cat + ' · ' + lvl, text, meta: date + ' · 15 min/lesson · ' + done + '/' + total + ' lessons', progress: p, status: p === 100 ? 'Completed' : p ? 'In progress' : 'Not started', actions: [p === 100 ? 'Review course' : p ? 'Continue' : 'Start course'] });
const FRIENDS = [['Amara Okafor', 48, 36, 21, 1840], ['Lucas Meyer', 44, 31, 15, 1625], [USER_NAME, 41, 29, 12, 1560], ['Yuki Sato', 37, 25, 9, 1390], ['Inés García', 30, 22, 6, 1120]];
const friends = (span) => table('Friends score', [{ key: 'n', label: 'Name', type: 'person' }, { key: 'l', label: 'Lessons', type: 'number' }, { key: 'h', label: 'Hours', type: 'number' }, { key: 'st', label: 'Streak' }, { key: 'p', label: 'Points', type: 'number' }], FRIENDS.map(([n, l, h, st, p]) => ({ n, l, h, st: st + ' days', p })), { span, tabs: ['All', 'Friends'] });
const perf = (span) => line('Performance chart', DAYS, [s('Theory', [42, 55, 48, 61, 58, 66, 72]), s('Practice', [30, 38, 52, 49, 63, 70, 78]), s('Lexicon', [35, 33, 41, 47, 45, 52, 57], { dashed: true })], { span, format: 'percent', tabs: ['Weekly', 'Monthly'], subtitle: '+7 more practice sessions than last week', action: 'Open progress' });
const WORDS = [['noun', 'serendipity', '/ˌser.ənˈdɪp.ə.ti/', 'a happy accident', 'Finding that café was pure serendipity.', 'Known'], ['verb', 'procrastinate', '/prəˈkræs.tɪ.neɪt/', 'to delay doing something', 'I procrastinate when tasks feel big.', 'Learning'], ['adjective', 'meticulous', '/məˈtɪk.jə.ləs/', 'very careful about detail', 'She keeps meticulous notes.', 'Known'], ['phrasal verb', 'come across', '/kʌm əˈkrɒs/', 'to find by chance', 'I came across an old photo.', 'Learning'], ['adjective', 'resilient', '/rɪˈzɪl.i.ənt/', 'able to recover quickly', 'Kids are remarkably resilient.', 'Known'], ['noun', 'nuance', '/ˈnjuː.ɑːns/', 'a subtle difference', 'Translation loses some nuance.', 'Learning'], ['verb', 'mitigate', '/ˈmɪt.ɪ.ɡeɪt/', 'to make less severe', 'Plans mitigate risk.', 'Learning'], ['idiom', 'break the ice', '/breɪk ði aɪs/', 'to ease first tension', 'A joke helped break the ice.', 'Learning']];

export default version({ id: 'dashboard-v15', order: 42, name: 'Speakwell', category: 'Language learning', style: 'Periwinkle page with frosted glass panels and a glass sidebar, white r28 cards with an inset highlight and indigo shadow, pastel sky / pink / lilac / mint course cards; Outfit', bestFor: 'Language-learning apps: course picker, performance by skill, homework, friends leaderboard, speaking practice with scores, progress and streaks, tutor schedule, flashcard word library and inbox.', source: { name: 'Dashboard v15', url: 'https://codexrui.com/components/dashboard-v15' }, rebuilt: true }, {
  user: { name: 'x', role: 'Learner · B1' },
  theme: { preset: 'clean', skin: 'periwinkle', accent: '#5b54d6', accent2: '#ff8fb1', radius: 28 },
  layout: { nav: 'sidebar' },
  features: { commandPalette: true, intro: { subtitle: 'Language learning' }, searchPlaceholder: 'Search courses, words, tutors…', palettes: [{ name: 'Periwinkle', accent: '#5b54d6', accent2: '#ff8fb1' }, { name: 'Sky', accent: '#2f6fe0', accent2: '#7cc4ff' }, { name: 'Mint', accent: '#1f9d6b', accent2: '#9be3c0' }, { name: 'Rose', accent: '#d6457a', accent2: '#ffc0d6' }] },
  notifications: [{ title: 'Lesson with tutor Emma in 30 min', time: 'Today 14:00', from: 'Schedule' }, { title: 'Amara passed you on the leaderboard', time: '1 h ago', from: 'Friends' }, { title: 'Keep your 12-day streak going!', time: 'Today', from: 'Streaks' }],
  pages: [
    page('dashboard', 'Dashboard', 'home', [
      { type: 'cards', span: 12, cols: 3, title: 'Select a course', subtitle: 'Start learning today', action: 'All courses', items: COURSES.slice(0, 3).map(courseCard) },
      perf(8),
      { type: 'progress', span: 4, title: 'Homework', tabs: ['Day', 'Week'], items: [{ label: 'Learn 10 new words', value: 57 }, { label: 'Grammar task · conditionals', value: 42 }, { label: 'Watch a video + answer 3 questions', value: 31 }, { label: 'Write 3 sentences with new idioms', value: 84 }] },
      friends(12)
    ], { subtitle: 'Good to see you, Clinton — let’s keep the streak going', actions: [{ label: 'Start lesson' }] }),
    page('speaking', 'Speaking', 'mic', [
      { type: 'spotlight', span: 8, eyebrow: 'Speaking practice · B1', title: 'Describe your perfect weekend', subtitle: 'Talk for 60–90 seconds. Use the past and future tense.', chip: 'Tap to start', facts: [{ label: 'Level', value: 'B1' }, { label: 'Target length', value: '90 s' }, { label: 'Best score', value: '82' }], actions: ['Start recording', 'New topic'] },
      list('Topics', [['Describe your perfect weekend', 'B1 · 2 min'], ['Talk about your job', 'B2 · 3 min'], ['Order at a restaurant', 'A2 · 2 min'], ['Give directions', 'A2 · 1 min'], ['Argue for remote work', 'C1 · 4 min']].map(([title, subtitle]) => ({ title, subtitle, icon: 'mic' })), { span: 4 }),
      table('Recent sessions', [{ key: 't', label: 'Topic', type: 'strong' }, { key: 'len', label: 'Length' }, { key: 'f', label: 'Fluency', type: 'progress' }, { key: 'p', label: 'Pronunciation', type: 'progress' }, { key: 'g', label: 'Grammar', type: 'progress' }], [['Talk about your job', '2:48', 78, 71, 84], ['Order at a restaurant', '1:52', 88, 80, 90], ['Give directions', '1:05', 72, 76, 69], ['Your hometown', '2:20', 81, 74, 77]].map(([t, len, f, p, g]) => ({ t, len, f, p, g })))
    ], { subtitle: 'Pick a topic, talk and get instant feedback' }),
    page('progress', 'Progress', 'analytics', [
      kpi('Day streak', 12, { icon: 'flame', sub: 'best 21' }), kpi('Hours learned', 146, { icon: 'clock', sub: '+4.5h this week' }), kpi('Words learned', 823, { icon: 'book', sub: '74% of goal' }), kpi('Total score', 9640, { icon: 'trophy', delta: 6.2 }),
      perf(8),
      { type: 'rings', span: 4, title: 'Skill balance', items: [{ label: 'Theory', value: 35 }, { label: 'Practice', value: 52 }, { label: 'Lexicon', value: 47 }] },
      bar('Minutes per day', DAYS, [s('Minutes', [22, 34, 41, 28, 36, 45, 18])], { span: 6, subtitle: 'Goal 30 min a day', highlight: 5 }),
      { type: 'heatmap', span: 6, title: 'Study streak', cols: Array.from({ length: 16 }, (_, i) => 'W' + (i + 1)), rows: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], values: Array.from({ length: 7 }, (_, r) => Array.from({ length: 16 }, (_, c) => (c > 12 ? 6 : 0) + ((r * 3 + c * 5) % 5))), legend: ['Less', 'More'] }
    ], { subtitle: 'Your learning, week by week' }),
    page('courses', 'Courses', 'book', [
      { type: 'cards', span: 12, cols: 3, filters: ['All 6', 'In progress 3', 'Not started 2', 'Completed 1'], items: COURSES.map(courseCard) }
    ], { subtitle: '6 courses · 3 in progress', actions: [{ label: 'Browse catalogue' }] }),
    page('schedule', 'Schedule', 'calendar', [
      { type: 'weekgrid', span: 8, title: 'This week', days: ['Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11', 'Sat 12', 'Sun 13'], start: 8, end: 17, kinds: { Speaking: '#8fb0ff', Grammar: '#ff9fc0', Vocabulary: '#b8a8ff', Exam: '#8fdcb0' }, events: [[0, 9, 1, 'Speaking · Emma', 'Speaking'], [0, 14, 1, 'Grammar · Noah', 'Grammar'], [1, 10, 2, 'Business English', 'Vocabulary'], [2, 15, 1, 'Speaking club', 'Speaking'], [3, 9, 1, 'Grammar · Noah', 'Grammar'], [4, 11, 2, 'Mock exam', 'Exam'], [5, 10, 1, 'Idioms', 'Vocabulary']] },
      { type: 'agenda', span: 4, title: 'Up next', items: [{ time: '14:00', title: 'Speaking · small talk', subtitle: 'Tutor Emma Clarke · video', people: ['Emma Clarke'] }, { time: 'Tue 10:00', title: 'Business English', subtitle: 'Tutor Liam Ford', people: ['Liam Ford'] }, { time: 'Wed 15:00', title: 'Speaking club', subtitle: '6 learners · Tutor Emma', people: ['Emma Clarke', 'Yuki Sato', 'Lucas Meyer'] }] }
    ], { subtitle: '7 lessons · 9 hours planned this week', actions: [{ label: 'Add lesson' }] }),
    page('library', 'Library', 'listing', [
      { type: 'cards', span: 12, cols: 4, filters: ['All', 'Learning', 'Known'], items: WORDS.map(([pos, title, ipa, mean, ex, st]) => ({ title, tag: pos + ' · ' + ipa, text: mean + ' — “' + ex + '”', status: st, actions: ['Still learning', 'I know it'] })) }
    ], { subtitle: '3 of 8 words mastered — tap a card to flip it', actions: [{ label: 'New word' }] }),
    page('inbox', 'Inbox', 'inbox', [
      list('Messages', [['Emma Clarke', 'Great job today! Homework is in your library.', '10m'], ['Speaking club', 'Lucas: see you Wednesday!', '1h'], ['Liam Ford', 'Here are the slides from our lesson.', 'Yesterday'], ['Amara Okafor', 'Race you to 2,000 points 😄', 'Mon']].map(([title, subtitle, meta], i) => ({ title, subtitle, meta, unread: i < 2 })), { span: 4, variant: 'inbox' }),
      { type: 'chat', span: 8, title: 'Emma Clarke', subtitle: 'Tutor · online', messages: [{ text: 'Great job today! Your fluency score went up to 78.' }, { text: 'Thanks! The past tense still trips me up.', me: true }, { text: 'Totally normal. I added a 10-minute drill to your homework.' }], suggestions: ['Thank you!', 'Can we practise idioms next?', 'Reschedule Tuesday'], placeholder: 'Write to your tutor…', autoReply: 'Of course — I’ll prepare some for Tuesday.' }
    ], { subtitle: 'Tutors and study buddies', badge: '2' }),
    page('settings', 'Settings', 'settings', [
      { type: 'settings', span: 6, title: 'Profile', fields: [{ label: 'Name', value: USER_NAME }, { label: 'Email', value: 'clinton@techdsolution.com' }, { label: 'Current level', type: 'select', options: ['A1', 'A2', 'B1', 'B2', 'C1'], value: 'B1' }], save: 'Save' },
      { type: 'settings', span: 6, title: 'Learning', fields: [{ label: 'Daily goal', type: 'select', options: ['15 min', '30 min', '45 min', '60 min'], value: '30 min' }, { label: 'Focus', type: 'select', options: ['Speaking', 'Grammar', 'Vocabulary'], value: 'Speaking' }, { label: 'Accent', type: 'select', options: ['American', 'British', 'Australian'], value: 'British' }] },
      { type: 'settings', span: 6, title: 'Appearance', fields: [{ label: 'Reduce motion', type: 'toggle', value: false }, { label: 'Play intro on open', type: 'toggle', value: true }] },
      { type: 'settings', span: 6, title: 'Notifications', fields: [{ label: 'Daily reminder', type: 'toggle', value: true }, { label: 'Streak alerts', type: 'toggle', value: true }, { label: 'Friend activity', type: 'toggle', value: false }, { label: 'New courses', type: 'toggle', value: true }] }
    ], { subtitle: 'Profile, learning and appearance' })
  ]
});
