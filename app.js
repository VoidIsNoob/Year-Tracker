'use strict';

/* =========================================================
   2027 Daily + Year Tracker
   Static app. Data lives in localStorage. No external data.
   ========================================================= */

const YEAR = 2027;
const START = '2027-01-01';
const END = '2027-12-31';
const STORAGE_KEY = 'yearTracker2027.v1';
const BACKUP_KEY = 'yearTracker2027.backup.v1';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const HOME_VIEW = 'day';
const VIEWS = ['day', 'habits', 'overview', 'trackers', 'study', 'garden', 'budget', 'settings'];
const VIEW_TITLES = { overview: 'Year Overview', habits: 'Habit Tracker', day: 'Day & Focus', trackers: 'Trackers', study: 'Student Hub', garden: 'Interactive Garden', budget: 'Budget', settings: 'Settings' };

const COLORS = ['#7F011F', '#A56A1F', '#8A4B63', '#A32D40', '#5E2A3A', '#B0533F'];
const HABIT_ICONS = ['leaf', 'book', 'droplet', 'moon', 'activity', 'pen', 'heart', 'sun'];
const PRIORITIES = { high: 'High', medium: 'Medium', low: 'Low' };
const BUDGET_CATEGORIES = {
  food: { label: 'Food', color: '#7F011F' },
  transport: { label: 'Transport', color: '#B8862F' },
  school: { label: 'School', color: '#8A4B63' },
  fun: { label: 'Fun', color: '#A32D40' },
  other: { label: 'Other', color: '#5E2A3A' }
};
const BLOCK_CATEGORIES = {
  deep: { label: 'Deep work', color: '#7F011F' },
  study: { label: 'Study', color: '#A56A1F' },
  personal: { label: 'Personal', color: '#8A4B63' },
  health: { label: 'Health', color: '#A32D40' },
  rest: { label: 'Rest', color: '#8A6F55' }
};
const MOODS = [{ v: 1, label: 'Low' }, { v: 2, label: 'Meh' }, { v: 3, label: 'Okay' }, { v: 4, label: 'Good' }, { v: 5, label: 'Great' }];
const ENERGIES = [{ v: 1, label: 'Drained' }, { v: 2, label: 'Low' }, { v: 3, label: 'Steady' }, { v: 4, label: 'Charged' }, { v: 5, label: 'Electric' }];
const PLANTS = {
  sunflower: { name: 'Sunflower', tagline: 'Gold petals and a green stem.', cost: 1, thresholds: [0, 2, 5, 8], stages: ['Seed', 'Sprout', 'Bud', 'Bloom'], accent: '#B8862F' },
  berry: { name: 'Berry Bush', tagline: 'Green foliage with pink berries.', cost: 2, thresholds: [0, 3, 6, 9], stages: ['Seed', 'Seedling', 'Leafy bush', 'Berry bush'], accent: '#C2556F' },
  maple: { name: 'Autumn Maple', tagline: 'Orange canopy and a brown trunk.', cost: 3, thresholds: [0, 3, 7, 10], stages: ['Seed', 'Sapling', 'Young tree', 'Autumn maple'], accent: '#C0742C' },
  oak: { name: 'Mighty Oak', tagline: 'Deep green canopy with acorns.', cost: 5, thresholds: [0, 4, 8, 12], stages: ['Acorn', 'Sprout', 'Sapling', 'Mighty oak'], accent: '#4E6B35' }
};
const GARDEN_SLOTS = 12;
const POMO_MODES = { focus: 'Focus', short: 'Short break', long: 'Long break' };
const HEAT_LEVELS = ['var(--heat-0)', 'var(--heat-1)', 'var(--heat-2)', 'var(--heat-3)', 'var(--heat-4)'];

/* ---------- Themes ---------- */

const THEMES = {
  wine: { name: 'Wine & Sand', desc: 'Warm sand with wine red', swatch: ['#F5EBD0', '#7F011F'], always: null },
  crimson: { name: 'Crimson Velvet', desc: 'Deep burgundy with crimson', swatch: ['#1A080D', '#E11D48'], always: 'dark' },
  midnight: { name: 'Midnight Obsidian', desc: 'Deep slate with sky blue', swatch: ['#0F1115', '#38BDF8'], always: 'dark' },
  espresso: { name: 'Espresso & Amber', desc: 'Dark roast with warm amber', swatch: ['#181310', '#D97706'], always: 'dark' },
  matcha: { name: 'Matcha & Cream', desc: 'Warm cream with forest green', swatch: ['#F4F5EF', '#2D4A3E'], always: null },
  mono: { name: 'Monochrome', desc: 'Pure black and white minimal', swatch: ['#09090B', '#FAFAFA'], always: null }
};
const THEME_MODES = ['system', 'light', 'dark'];
const THEME_MODE_LABELS = { system: 'System', light: 'Light', dark: 'Dark' };
const THEME_META = {
  wine: { light: '#7F011F', dark: '#E11D48' },
  crimson: { light: '#E11D48', dark: '#E11D48' },
  midnight: { light: '#38BDF8', dark: '#38BDF8' },
  espresso: { light: '#D97706', dark: '#D97706' },
  matcha: { light: '#2D4A3E', dark: '#8FB996' },
  mono: { light: '#09090B', dark: '#FAFAFA' }
};

/* ---------- Trackers: presets and fields ---------- */

const TRACKER_PRESETS = {
  football: { label: 'Football / Soccer', name: 'Football', icon: 'football', desc: 'Match results, goals, assists and ratings.', entryNoun: 'match' },
  cricket: { label: 'Cricket', name: 'Cricket', icon: 'cricket', desc: 'Runs, balls faced, wickets and results.', entryNoun: 'innings' },
  basketball: { label: 'Basketball', name: 'Basketball', icon: 'basketball', desc: 'Scores, points, rebounds and assists.', entryNoun: 'game' },
  gym: { label: 'Gym / Workout', name: 'Gym', icon: 'dumbbell', desc: 'Workouts, lifts, volume and minutes.', entryNoun: 'workout' },
  running: { label: 'Running / Cardio', name: 'Running', icon: 'run', desc: 'Distance, duration and average pace.', entryNoun: 'run' }
};
const TRACKER_TABLE_TYPES = { text: 'Text', number: 'Number', score: 'Score', rating: 'Rating 1–10' };
const TRACKER_FIELDS = {
  football: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'opponent', label: 'Opponent', type: 'text', required: true, maxlength: 70, placeholder: 'e.g. vs Riverside FC' },
    { key: 'ourScore', label: 'Our Score', type: 'score', required: true, min: 0, max: 999 },
    { key: 'theirScore', label: 'Their Score', type: 'score', required: true, min: 0, max: 999 },
    { key: 'goals', label: 'Goals', type: 'number', required: true, min: 0, max: 999, step: 1 },
    { key: 'assists', label: 'Assists', type: 'number', required: true, min: 0, max: 999, step: 1 },
    { key: 'rating', label: 'Rating (1–10)', type: 'rating', required: true },
    { key: 'notes', label: 'Notes', type: 'notes', optional: true, maxlength: 600, full: true, placeholder: 'Optional notes' }
  ],
  cricket: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'opponent', label: 'Opponent', type: 'text', required: true, maxlength: 70, placeholder: 'e.g. vs North XI' },
    { key: 'result', label: 'Result', type: 'select', options: ['Won', 'Lost'], required: true },
    { key: 'runs', label: 'Runs Scored', type: 'number', required: true, min: 0, max: 9999, step: 1 },
    { key: 'balls', label: 'Balls Faced', type: 'number', required: true, min: 0, max: 9999, step: 1 },
    { key: 'wickets', label: 'Wickets Taken', type: 'number', required: true, min: 0, max: 99, step: 1 },
    { key: 'overs', label: 'Overs Bowled', type: 'number', required: false, min: 0, max: 200, step: 0.1 },
    { key: 'notes', label: 'Notes', type: 'notes', optional: true, maxlength: 600, full: true, placeholder: 'Optional notes' }
  ],
  basketball: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'opponent', label: 'Opponent', type: 'text', required: true, maxlength: 70, placeholder: 'e.g. vs City Hawks' },
    { key: 'ourScore', label: 'Our Score', type: 'score', required: true, min: 0, max: 999 },
    { key: 'theirScore', label: 'Their Score', type: 'score', required: true, min: 0, max: 999 },
    { key: 'points', label: 'Points', type: 'number', required: true, min: 0, max: 999, step: 1 },
    { key: 'rebounds', label: 'Rebounds', type: 'number', required: true, min: 0, max: 999, step: 1 },
    { key: 'assists', label: 'Assists', type: 'number', required: true, min: 0, max: 999, step: 1 },
    { key: 'notes', label: 'Notes', type: 'notes', optional: true, maxlength: 600, full: true, placeholder: 'Optional notes' }
  ],
  gym: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'focus', label: 'Split / Focus', type: 'text', required: true, maxlength: 70, placeholder: 'e.g. Push day' },
    { key: 'exercise', label: 'Exercise / PR', type: 'text', required: true, maxlength: 80, placeholder: 'e.g. Bench press PR 80 kg' },
    { key: 'weight', label: 'Weight', type: 'number', required: false, min: 0, max: 9999, step: 0.1, placeholder: 'kg' },
    { key: 'reps', label: 'Reps / Sets', type: 'text', required: false, maxlength: 40, placeholder: 'e.g. 3 x 8' },
    { key: 'duration', label: 'Duration (min)', type: 'number', required: false, min: 0, max: 1440, step: 1 },
    { key: 'notes', label: 'Notes', type: 'notes', optional: true, maxlength: 600, full: true, placeholder: 'Optional notes' }
  ],
  running: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'distance', label: 'Distance (km)', type: 'number', required: true, min: 0.01, max: 9999, step: 0.01 },
    { key: 'duration', label: 'Duration (min)', type: 'number', required: true, min: 0.1, max: 9999, step: 0.1 },
    { key: 'pace', label: 'Pace (min/km)', type: 'pace', readonly: true },
    { key: 'notes', label: 'Notes', type: 'notes', optional: true, maxlength: 600, full: true, placeholder: 'Optional notes' }
  ]
};

/* ---------- Icons (crisp inline SVGs, no emojis) ---------- */

const ICONS = {
  overview: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  habits: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  football: '<circle cx="12" cy="12" r="9"/><path d="m12 7.6 4.2 3-1.6 4.9H9.4L7.8 10.6 12 7.6Z"/><path d="m12 3 .2 4.6M4.5 9.2l3.3 1.4M6.5 19.4l2.9-3.9M17.5 19.4l-2.9-3.9M19.5 9.2l-3.3 1.4"/>',
  study: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v5"/>',
  garden: '<path d="M12 21v-9"/><path d="M12 12c0-3.5-2.8-6-6.5-6 0 3.5 2.8 6 6.5 6Z"/><path d="M12 10c0-4 3-7 7.5-7 0 4-3 7-7.5 7Z"/><path d="M8 21h8"/>',
  settings: '<path d="M4 6h9M18 6h2M4 12h2M10 12h10M4 18h6M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.2A2 2 0 0 0 9.3 21h5.4a2 2 0 0 0 2-1.8L17.5 7M10 11v6M14 11v6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  'chev-left': '<path d="m14.5 5-7 7 7 7"/>',
  'chev-right': '<path d="m9.5 5 7 7-7 7"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-3-2-5.5-4.5-7 .1 2-1 3.3-2.2 3.8C12.5 8 10.5 5 7.5 3c.4 3.2-.9 5.2-2 7C4.2 11.7 5 14 5 15c0 4 3 7 7 7Z"/><path d="M12 18c1.7 0 3-1.2 3-2.8 0-1.3-.8-2.3-2-3.2.1 1.1-.6 1.8-1.3 2.1 0-1.2-.7-2.2-1.9-3 .2 1.9-1 2.8-1 4.1 0 1.6 1.3 2.8 3.2 2.8Z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
  'cal-check': '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
  droplet: '<path d="M12 2.8c3.4 4 6 7 6 10.7a6 6 0 0 1-12 0c0-3.7 2.6-6.7 6-10.7Z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  seed: '<ellipse cx="12" cy="12" rx="5.3" ry="7.8" transform="rotate(35 12 12)"/><path d="M9.5 9.2c1.6 1.1 3.6 3.1 4.6 5.3"/>',
  play: '<path d="M7 4.8v14.4a1 1 0 0 0 1.5.9l11.2-7.2a1 1 0 0 0 0-1.7L8.5 3.9A1 1 0 0 0 7 4.8Z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1.2" fill="currentColor" stroke="none"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  upload: '<path d="M12 15V3m0 0 4 4m-4-4L8 7"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  'arrow-right': '<path d="M4 12h16m0 0-6-6m6 6-6 6"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.2 1.2L7 4.8M3.5 12l1.2 1.2L7 10.8M3.5 18l1.2 1.2L7 16.8"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6M12 2v3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
  shield: '<path d="M12 3 4 6v5c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
  alert: '<path d="M12 3 2.8 19a1.5 1.5 0 0 0 1.3 2.2h15.8a1.5 1.5 0 0 0 1.3-2.2L12 3Z"/><path d="M12 9v5M12 17.5v.1"/>',
  leaf: '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14Z"/><path d="M5 19c3-5 6.5-8.5 11-11"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  activity: '<path d="M2 12h4l2.5-7 5 14 2.5-7h6"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/>',
  heart: '<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1Z"/>',
  bolt: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z"/>',
  cloud: '<path d="M7 18.5h10.2a4.2 4.2 0 0 0 .7-8.35A6.1 6.1 0 0 0 6.3 9.2 4.8 4.8 0 0 0 7 18.5Z"/><path d="M12 12.2v4.4m0 0-1.9-1.9m1.9 1.9 1.9-1.9"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="3"/><path d="M8 10.5V7.6a4 4 0 0 1 8 0v2.9"/><path d="M12 14.8v2.2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8m-3 3 2.5 2.5M14 9l2 2"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H19v3"/><rect x="3" y="7" width="18" height="12.5" rx="3"/><path d="M16 12h5v3.5h-5a1.75 1.75 0 0 1 0-3.5Z"/>',
  jar: '<path d="M8 3h8"/><path d="M7 2h10l-1 4H8L7 2Z"/><rect x="6" y="6" width="12" height="15" rx="4"/><path d="M9 17.5h6"/>',
  trackers: '<rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="9" rx="2"/><path d="M14 18h7M17.5 15v6"/>',
  cricket: '<path d="m5 19 8-8M11 7l4-4 3 3-4 4z"/><circle cx="6" cy="6" r="2.5"/><path d="M4 21h9"/>',
  basketball: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18"/><path d="M5.5 5.5c3.5 3.5 3.5 9.5 0 13M18.5 5.5c-3.5 3.5-3.5 9.5 0 13"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  run: '<circle cx="15" cy="4.5" r="2"/><path d="M8 21l3.5-6-3-3.5L5 13M11.5 15l4 1.5L17 21M9.5 11l4.5-3.5 3.5 2.5 3 1"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  minus: '<path d="M5 12h14"/>'
};

function icon(name, size = 20, cls = '') {
  return `<svg class="ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.sparkles}</svg>`;
}

function moodFace(level) {
  const mouths = {
    1: 'M8.3 16.3c1.6-2.4 5.8-2.4 7.4 0',
    2: 'M8.8 15.9c1.8-1.3 4.6-1.3 6.4 0',
    3: 'M8.5 15.3h7',
    4: 'M8.1 14.1c2 2.3 5.8 2.3 7.8 0',
    5: 'M7.6 13.4c2.3 4 6.5 4 8.8 0'
  };
  const eyes = level === 5
    ? '<path d="M8 9.7c.7-.8 1.9-.8 2.6 0M13.4 9.7c.7-.8 1.9-.8 2.6 0"/>'
    : '<circle cx="9" cy="9.9" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.9" r="1" fill="currentColor" stroke="none"/>';
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/>${eyes}<path d="${mouths[level]}"/></svg>`;
}

/* ---------- Small utilities ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad2 = (n) => String(n).padStart(2, '0');
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const sum = (arr, fn) => arr.reduce((a, b) => a + fn(b), 0);
const clampInt = (v, min, max, def) => { const n = Number(v); return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : def; };
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const validLevel = (v) => Number.isInteger(v) && v >= 1 && v <= 5;
const hexOk = (v) => typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v);
const safeId = (v) => (typeof v === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(v) ? v : uid());

const COLOR_VAR_MAP = {
  '#7F011F': 'var(--base-accent)',
  '#A56A1F': 'var(--amber)',
  '#B8862F': 'var(--amber)',
  '#8A4B63': 'var(--sky)',
  '#A32D40': 'var(--coral)',
  '#5E2A3A': 'var(--violet)',
  '#B0533F': 'var(--pink)',
  '#8A6F55': 'var(--sky)'
};
function cssColor(hex) {
  if (typeof hex !== 'string') return 'var(--accent)';
  return COLOR_VAR_MAP[hex.toUpperCase()] || (hexOk(hex) ? hex : 'var(--accent)');
}
function hexToRgba(hex, alpha) {
  const pct = Math.round(alpha * 1000) / 10;
  return `color-mix(in srgb, ${cssColor(hex)} ${pct}%, transparent)`;
}

function localISO(d = new Date()) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function isDateStr(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(toDate(s).getTime()) && localISO(toDate(s)) === s; }
function inYear(s) { return typeof s === 'string' && s >= START && s <= END; }
function toDate(s) { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); }
function addDays(s, n) { const d = toDate(s); d.setDate(d.getDate() + n); return localISO(d); }
function clampToYear(s) { s = typeof s === 'string' ? s.slice(0, 10) : ''; if (!isDateStr(s)) return START; return s < START ? START : s > END ? END : s; }
function trackingToday() {
  const t = localISO();
  return t < START ? START : t > END ? END : t;
}
function daysBetween(a, b) { return Math.round((toDate(b) - toDate(a)) / 86400000); }
function fmtShort(s) { const d = toDate(s); return `${MONTHS_SHORT[d.getMonth()]} ${d.getDate()}`; }
function fmtMed(s, opts = {}) {
  const d = toDate(s);
  let out = `${MONTHS_SHORT[d.getMonth()]} ${d.getDate()}`;
  if (opts.year) out += `, ${d.getFullYear()}`;
  if (opts.weekday) out = `${WEEKDAYS_SHORT[d.getDay()]}, ${out}`;
  return out;
}
function fmtLong(s) { const d = toDate(s); return `${WEEKDAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`; }
function fmtTime12(hhmm) {
  if (!/^\d{2}:\d{2}$/.test(hhmm || '')) return hhmm || '';
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hr = h % 12 || 12;
  return `${hr}:${pad2(m)} ${suffix}`;
}
function timeToMin(hhmm) { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; }
function fmtDurationMins(mins) {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}
function fmtHours(mins) { if (!mins) return '0 h'; return mins < 3 ? '<0.1 h' : `${(mins / 60).toFixed(1).replace(/\.0$/, '')} h`; }
function fmtClock(sec) { return `${pad2(Math.floor(sec / 60))}:${pad2(sec % 60)}`; }
function fmtStopwatch(ms) { const t = Math.floor(ms / 1000); return `${pad2(Math.floor(t / 3600))}:${pad2(Math.floor((t % 3600) / 60))}:${pad2(t % 60)}`; }
function plural(n, word, pluralWord) { return `${n} ${n === 1 ? word : (pluralWord || `${word}s`)}`; }

function getWeekDates(dateStr) {
  const offset = (toDate(dateStr).getDay() + 6) % 7;
  const monday = addDays(dateStr, -offset);
  const out = [];
  for (let i = 0; i < 7; i++) { const d = addDays(monday, i); if (inYear(d)) out.push(d); }
  return out;
}
function getMonthDates(dateStr) {
  const d = toDate(dateStr);
  const count = new Date(YEAR, d.getMonth() + 1, 0).getDate();
  return Array.from({ length: count }, (_, i) => `${YEAR}-${pad2(d.getMonth() + 1)}-${pad2(i + 1)}`);
}
const YEAR_DATES = (() => { const out = []; for (let d = START; d <= END; d = addDays(d, 1)) out.push(d); return out; })();

/* ---------- State ---------- */

function emptyState() {
  return {
    version: 1,
    settings: { timer: { focus: 25, short: 5, long: 15 }, theme: { mode: 'system', palette: 'wine' } },
    checkins: {},
    dayPlans: {},
    habits: [],
    focusSessions: [],
    trackers: [],
    exams: [],
    studySessions: [],
    garden: { drops: 0, seeds: 0, plots: [] },
    budget: { money: 0, expenses: [], savings: [] },
    granted: { drop: {}, seed: {} }
  };
}

function normalizeState(raw) {
  const n = emptyState();
  if (!isObj(raw)) return n;
  const t = isObj(raw.settings) && isObj(raw.settings.timer) ? raw.settings.timer : {};
  n.settings.timer = { focus: clampInt(t.focus, 1, 120, 25), short: clampInt(t.short, 1, 60, 5), long: clampInt(t.long, 1, 90, 15) };
  const th = isObj(raw.settings) && isObj(raw.settings.theme) ? raw.settings.theme : {};
  n.settings.theme = {
    mode: THEME_MODES.includes(th.mode) ? th.mode : 'system',
    palette: THEMES[th.palette] ? th.palette : 'wine'
  };

  if (isObj(raw.checkins)) {
    for (const [d, c] of Object.entries(raw.checkins)) {
      if (!inYear(d) || !isObj(c)) continue;
      const o = {};
      if (validLevel(c.mood)) o.mood = c.mood;
      if (validLevel(c.energy)) o.energy = c.energy;
      if (Object.keys(o).length) n.checkins[d] = o;
    }
  }

  if (isObj(raw.dayPlans)) {
    for (const [d, p] of Object.entries(raw.dayPlans)) {
      if (!inYear(d) || !isObj(p)) continue;
      const blocks = (Array.isArray(p.blocks) ? p.blocks : []).filter(isObj).map((b) => ({
      id: safeId(b.id),
        title: String(b.title || '').slice(0, 80).trim(),
        start: /^\d{2}:\d{2}$/.test(b.start) ? b.start : '',
        end: /^\d{2}:\d{2}$/.test(b.end) ? b.end : '',
        category: BLOCK_CATEGORIES[b.category] ? b.category : 'deep'
      })).filter((b) => b.title && b.start && b.end && b.end > b.start);
      const tasks = (Array.isArray(p.tasks) ? p.tasks : []).filter(isObj).map((x) => ({
        id: safeId(x.id),
        text: String(x.text || '').slice(0, 160).trim(),
        priority: PRIORITIES[x.priority] ? x.priority : 'medium',
        done: !!x.done,
        createdAt: Number.isFinite(Number(x.createdAt)) ? Number(x.createdAt) : Date.now()
      })).filter((x) => x.text);
      if (blocks.length || tasks.length) n.dayPlans[d] = { blocks, tasks };
    }
  }

  n.habits = (Array.isArray(raw.habits) ? raw.habits : []).filter(isObj).map((h, i) => {
    const history = {};
    if (isObj(h.history)) for (const [d, v] of Object.entries(h.history)) if (inYear(d) && v) history[d] = true;
    return {
      id: safeId(h.id),
      name: String(h.name || '').slice(0, 48).trim(),
      icon: HABIT_ICONS.includes(h.icon) ? h.icon : 'leaf',
      color: hexOk(h.color) ? h.color : COLORS[i % COLORS.length],
      createdAt: inYear(h.createdAt) ? h.createdAt : START,
      history
    };
  }).filter((h) => h.name);

  n.focusSessions = (Array.isArray(raw.focusSessions) ? raw.focusSessions : []).filter(isObj).map((s) => ({
    id: safeId(s.id),
    date: inYear(s.date) ? s.date : '',
    minutes: clampInt(s.minutes, 1, 600, 25),
    ts: Number.isFinite(Number(s.ts)) ? Number(s.ts) : Date.now()
  })).filter((s) => s.date);

  n.trackers = (Array.isArray(raw.trackers) ? raw.trackers : []).map(normalizeTracker).filter(Boolean).slice(0, 40);
  // One-time migration: move old football matches into a default Football tracker.
  const legacyMatches = (Array.isArray(raw.matches) ? raw.matches : []).filter(isObj).map((m) => ({
    id: safeId(m.id),
    date: inYear(m.date) ? m.date : '',
    opponent: String(m.opponent || '').slice(0, 70).trim(),
    ourScore: clampInt(m.ourScore, 0, 999, 0),
    theirScore: clampInt(m.theirScore, 0, 999, 0),
    goals: clampInt(m.goals, 0, 999, 0),
    assists: clampInt(m.assists, 0, 999, 0),
    rating: clampInt(m.rating, 1, 10, 6),
    notes: String(m.notes || '').slice(0, 600),
    ts: Number.isFinite(Number(m.ts)) ? Number(m.ts) : Date.now()
  })).filter((m) => m.date && m.opponent);
  if (legacyMatches.length && !n.trackers.some((tr) => tr.preset === 'football')) {
    n.trackers.unshift({ id: uid(), name: 'Football', preset: 'football', createdAt: START, entries: legacyMatches });
  }

  n.exams = (Array.isArray(raw.exams) ? raw.exams : []).filter(isObj).map((e, i) => ({
    id: safeId(e.id),
    subject: String(e.subject || '').slice(0, 60).trim(),
    date: inYear(e.date) ? e.date : '',
    syllabus: clampInt(e.syllabus, 0, 100, 0),
    color: hexOk(e.color) ? e.color : COLORS[i % COLORS.length]
  })).filter((e) => e.subject && e.date);

  n.studySessions = (Array.isArray(raw.studySessions) ? raw.studySessions : []).filter(isObj).map((s) => ({
    id: safeId(s.id),
    date: inYear(s.date) ? s.date : '',
    subject: String(s.subject || '').slice(0, 60).trim(),
    minutes: clampInt(s.minutes, 1, 720, 30),
    source: s.source === 'timer' ? 'timer' : 'manual',
    ts: Number.isFinite(Number(s.ts)) ? Number(s.ts) : Date.now()
  })).filter((s) => s.date && s.subject);

  const g = isObj(raw.garden) ? raw.garden : {};
  const usedSlots = new Set();
  n.garden.drops = clampInt(g.drops, 0, 999999, 0);
  n.garden.seeds = clampInt(g.seeds, 0, 999999, 0);
  n.garden.plots = (Array.isArray(g.plots) ? g.plots : []).filter(isObj).map((p) => {
    if (!PLANTS[p.type]) return null;
    const slot = Number(p.slot);
    if (!Number.isInteger(slot) || slot < 0 || slot >= GARDEN_SLOTS || usedSlots.has(slot)) return null;
    usedSlots.add(slot);
    const max = PLANTS[p.type].thresholds[PLANTS[p.type].thresholds.length - 1];
    return {
      id: safeId(p.id),
      slot,
      type: p.type,
      growth: clampInt(p.growth, 0, max, 0),
      plantedAt: inYear(p.plantedAt) ? p.plantedAt : START
    };
  }).filter(Boolean);

  if (isObj(raw.granted)) {
    for (const kind of ['drop', 'seed']) {
      if (isObj(raw.granted[kind])) for (const [k, v] of Object.entries(raw.granted[kind])) if (v) n.granted[kind][k] = true;
    }
  }

  const b = isObj(raw.budget) ? raw.budget : {};
  n.budget.money = Math.max(0, Number(b.money) && Number.isFinite(Number(b.money)) ? Math.round(Number(b.money) * 100) / 100 : 0);
  n.budget.expenses = (Array.isArray(b.expenses) ? b.expenses : []).filter(isObj).map((e) => ({
    id: safeId(e.id),
    date: inYear(e.date) ? e.date : '',
    amount: Math.round((Number(e.amount) || 0) * 100) / 100,
    category: BUDGET_CATEGORIES[e.category] ? e.category : 'other',
    note: String(e.note || '').slice(0, 80).trim(),
    ts: Number.isFinite(Number(e.ts)) ? Number(e.ts) : Date.now()
  })).filter((e) => e.date && e.amount > 0 && e.amount <= 1000000);
  n.budget.savings = (Array.isArray(b.savings) ? b.savings : []).filter(isObj).map((s) => ({
    id: safeId(s.id),
    date: inYear(s.date) ? s.date : '',
    amount: Math.round((Number(s.amount) || 0) * 100) / 100,
    note: String(s.note || '').slice(0, 80).trim(),
    ts: Number.isFinite(Number(s.ts)) ? Number(s.ts) : Date.now()
  })).filter((s) => s.date && s.amount > 0 && s.amount <= 1000000);

  return n;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeState(JSON.parse(raw));
  } catch (err) { /* start clean if storage is unavailable or corrupt */ }
  return emptyState();
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (err) { showToast('Could not save to this browser. Storage may be full or blocked.', 'alert', 'error'); }
  markSyncDirty();
}

let state = loadState();

/* ---------- UI runtime state ---------- */

let currentView = HOME_VIEW;
let overviewDate = trackingToday();
let habitDate = trackingToday();
let habitRange = 'day';
let dayDate = trackingToday();
let modalState = null;

const TIMERS_KEY = 'yearTracker2027.timers.v1';
const pomo = { mode: 'focus', remaining: 1500, running: false, endAt: 0 };
const studyTimer = { running: false, startedAt: 0, elapsedMs: 0, subject: '' };

function pomoDuration(mode) { return state.settings.timer[mode] * 60; }

function saveTimers() {
  try { localStorage.setItem(TIMERS_KEY, JSON.stringify({ pomo, studyTimer })); }
  catch (err) { /* timers then last for this tab only */ }
}
function restoreTimers() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(TIMERS_KEY) || 'null'); } catch (err) { saved = null; }
  if (!isObj(saved)) return false;
  let pomoRestored = false;
  const p = isObj(saved.pomo) ? saved.pomo : null;
  if (p && POMO_MODES[p.mode]) {
    pomoRestored = true;
    pomo.mode = p.mode;
    pomo.running = !!p.running;
    pomo.endAt = Number.isFinite(Number(p.endAt)) ? Number(p.endAt) : 0;
    const total = pomoDuration(pomo.mode);
    if (pomo.running && pomo.endAt > 0) {
      pomo.remaining = Math.max(0, Math.min(total, Math.ceil((pomo.endAt - Date.now()) / 1000)));
    } else {
      pomo.running = false;
      pomo.endAt = 0;
      pomo.remaining = Math.max(0, Math.min(total, clampInt(p.remaining, 0, total, total)));
    }
  }
  const s = isObj(saved.studyTimer) ? saved.studyTimer : null;
  if (s) {
    const elapsed = Number(s.elapsedMs);
    studyTimer.elapsedMs = Number.isFinite(elapsed) && elapsed >= 0 ? elapsed : 0;
    studyTimer.subject = typeof s.subject === 'string' ? s.subject.slice(0, 60) : '';
    const startedAt = Number(s.startedAt);
    studyTimer.running = !!s.running && Number.isFinite(startedAt) && startedAt > 0 && startedAt <= Date.now();
    studyTimer.startedAt = studyTimer.running ? startedAt : 0;
  }
  return pomoRestored;
}
function initPomo() {
  pomo.mode = 'focus';
  pomo.running = false;
  pomo.endAt = 0;
  pomo.remaining = pomoDuration('focus');
  saveTimers();
}
function resetStudyTimer() {
  studyTimer.running = false; studyTimer.startedAt = 0; studyTimer.elapsedMs = 0; studyTimer.subject = '';
  saveTimers();
}

/* ---------- Shared calculations ---------- */

function ensurePlan(date) {
  if (!state.dayPlans[date]) state.dayPlans[date] = { blocks: [], tasks: [] };
  return state.dayPlans[date];
}
function dayPlan(date) { return state.dayPlans[date] || { blocks: [], tasks: [] }; }

function dayStats(date) {
  const plan = dayPlan(date);
  const tasksDone = plan.tasks.filter((t) => t.done).length;
  const c = state.checkins[date];
  const habitCount = state.habits.length;
  const habitsDone = state.habits.filter((h) => h.history[date]).length;
  const focus = state.focusSessions.filter((s) => s.date === date);
  const study = state.studySessions.filter((s) => s.date === date);
  const focusMinutes = sum(focus, (s) => s.minutes);
  const studyMinutes = sum(study, (s) => s.minutes);
  const score = (c && (c.mood || c.energy) ? 1 : 0) + tasksDone + habitsDone + (focus.length ? 1 : 0) + (study.length ? 1 : 0);
  return {
    checkin: c || null, tasksTotal: plan.tasks.length, tasksDone, habitCount, habitsDone,
    focusCount: focus.length, focusMinutes, studyCount: study.length, studyMinutes,
    totalMinutes: focusMinutes + studyMinutes, score, active: score > 0
  };
}

function computeActivity() {
  const map = {};
  for (const d of YEAR_DATES) map[d] = { score: 0, checkin: false, tasks: 0, habits: 0, focusMin: 0, focusCount: 0, studyMin: 0, studyCount: 0 };
  for (const [d, c] of Object.entries(state.checkins)) {
    if (map[d] && (c.mood || c.energy)) { map[d].checkin = true; map[d].score += 1; }
  }
  for (const [d, p] of Object.entries(state.dayPlans)) {
    if (!map[d]) continue;
    const done = p.tasks.filter((t) => t.done).length;
    map[d].tasks = done; map[d].score += done;
  }
  for (const h of state.habits) for (const d of Object.keys(h.history)) if (h.history[d] && map[d]) { map[d].habits += 1; map[d].score += 1; }
  for (const s of state.focusSessions) if (map[s.date]) { map[s.date].focusMin += s.minutes; map[s.date].focusCount += 1; }
  for (const s of state.studySessions) if (map[s.date]) { map[s.date].studyMin += s.minutes; map[s.date].studyCount += 1; }
  for (const d of YEAR_DATES) {
    if (map[d].focusCount > 0) map[d].score += 1;
    if (map[d].studyCount > 0) map[d].score += 1;
  }
  return map;
}
function heatLevel(score) { return score <= 0 ? 0 : score === 1 ? 1 : score <= 3 ? 2 : score <= 5 ? 3 : 4; }

function calcStreaks(activeFn, refDate, start = START, end = END) {
  let best = 0, run = 0;
  for (let d = start; d <= end; d = addDays(d, 1)) {
    if (activeFn(d)) { run += 1; if (run > best) best = run; } else run = 0;
  }
  let current = 0;
  let c = activeFn(refDate) ? refDate : addDays(refDate, -1);
  while (c >= start && activeFn(c)) { current += 1; c = addDays(c, -1); }
  return { current, best };
}

function habitStreaks(habit) {
  return calcStreaks((d) => !!habit.history[d], habitDate);
}

/* ---------- Rewards ---------- */

function award(kind, key, amount) {
  const ledger = state.granted[kind];
  if (ledger[key]) return 0;
  ledger[key] = true;
  if (kind === 'drop') state.garden.drops += amount; else state.garden.seeds += amount;
  return amount;
}
function rewardAfterTask(date, taskId) {
  const drops = award('drop', `task:${taskId}`, 2);
  let seeds = 0;
  const done = dayPlan(date).tasks.filter((t) => t.done).length;
  for (let n = 3; n <= done; n += 3) seeds += award('seed', `taskTrio:${date}:${n}`, 1);
  return { drops, seeds };
}
function rewardAfterHabit(date, habitId) {
  const drops = award('drop', `habit:${habitId}:${date}`, 1);
  let seeds = 0;
  if (state.habits.length && state.habits.every((h) => h.history[date])) seeds += award('seed', `habitAll:${date}`, 1);
  return { drops, seeds };
}
function rewardAfterSession(date, sourceKey) {
  const drops = award('drop', sourceKey, 2);
  let seeds = 0;
  const total = dayStats(date).totalMinutes;
  for (let m = 60; m <= total; m += 60) seeds += award('seed', `minutes:${date}:${m}`, 1);
  return { drops, seeds };
}
function showRewardToast(base, r, iconName) {
  const parts = [base];
  if (r.drops) parts.push(`+${r.drops} ${r.drops === 1 ? 'Water Drop' : 'Water Drops'}`);
  if (r.seeds) parts.push(`+${r.seeds} ${r.seeds === 1 ? 'Seed' : 'Seeds'}`);
  const ic = r.drops ? 'droplet' : r.seeds ? 'seed' : (iconName || 'check');
  showToast(parts.join(' · '), ic);
}
function rewardSum(a, b) { return { drops: (a ? a.drops : 0) + b.drops, seeds: (a ? a.seeds : 0) + b.seeds }; }

/* ---------- Cloud sync (Cloudflare Pages Functions + D1) ---------- */

const SYNC_CODE_KEY = 'sync_code';
const LEGACY_SYNC_CODE_KEY = 'yearTracker2027.syncCode.v1';
const SYNC_KEY = 'yearTracker2027.sync.v1';
const API_STATE = '/api/state';
const SYNC_POLL_MS = 12000;
const SYNC_CODE_PATTERN = /^[A-Z0-9]{4,12}$/;

function normalizeSyncCode(code) { return typeof code === 'string' ? code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '') : ''; }

function generateSyncCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += chars[bytes[i] % chars.length];
  return out;
}

function readSyncCode() {
  try {
    const raw = localStorage.getItem(SYNC_CODE_KEY) || localStorage.getItem(LEGACY_SYNC_CODE_KEY);
    const norm = normalizeSyncCode(raw);
    return SYNC_CODE_PATTERN.test(norm) ? norm : '';
  } catch (err) { return ''; }
}
function writeSyncCode(code) {
  const norm = normalizeSyncCode(code);
  if (!SYNC_CODE_PATTERN.test(norm)) return;
  try { localStorage.setItem(SYNC_CODE_KEY, norm); }
  catch (err) { /* storage can be blocked */ }
}
function readSyncMeta() {
  try {
    const raw = JSON.parse(localStorage.getItem(SYNC_KEY) || 'null');
    if (isObj(raw)) return { updatedAt: Number(raw.updatedAt) || 0, dirty: !!raw.dirty };
  } catch (err) { /* ignore corrupt sync meta */ }
  return { updatedAt: 0, dirty: false };
}
function writeSyncMeta(meta) { try { localStorage.setItem(SYNC_KEY, JSON.stringify(meta)); } catch (err) { /* ignore */ } }

const sync = {
  syncCode: '',
  enabled: false,
  status: 'off', // off | syncing | saving | synced | offline | error
  updatedAt: 0,
  dirty: false,
  lastSyncAt: 0,
  error: '',
  busy: false,
  rev: 0,
  pushTimer: 0,
  pollTimer: 0,
  conflict: null
};

function stateHasData(s) {
  return !!(Object.keys(s.checkins).length || Object.keys(s.dayPlans).length || s.habits.length || s.focusSessions.length || (s.trackers && s.trackers.length) || s.exams.length || s.studySessions.length || s.garden.plots.length || s.garden.drops || s.garden.seeds);
}

// Sync codes travel only in request headers, never in the URL.
function apiUrl() { return API_STATE; }
function apiHeaders(syncCode) {
  return { 'X-Tracker-Sync-Code': syncCode };
}
function fmtSyncTime(ts) { return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }

function syncStatusInfo() {
  if (!sync.enabled) {
    return { label: 'Sync off', sub: 'Add your Sync Code in Settings', detail: 'Cloud sync is off. Data is saved in this browser only.', tone: 'off' };
  }
  switch (sync.status) {
    case 'syncing': return { label: 'Connecting…', sub: 'Checking the cloud copy', detail: 'Connecting to your cloud copy…', tone: 'pending' };
    case 'saving': return { label: 'Saving…', sub: 'Sending changes to the cloud', detail: 'Sending your latest changes to the cloud…', tone: 'pending' };
    case 'synced': return {
      label: 'Synced',
      sub: sync.lastSyncAt ? `Last synced ${fmtSyncTime(sync.lastSyncAt)}` : 'Live sync is on',
      detail: `Live sync is on. ${sync.lastSyncAt ? `Last sync at ${fmtSyncTime(sync.lastSyncAt)}. ` : ''}This device checks the cloud every ${SYNC_POLL_MS / 1000} seconds and sends changes as you make them.`,
      tone: 'on'
    };
    case 'offline': return { label: 'Offline', sub: 'Will sync when online', detail: 'This device is offline. Changes stay in the local cache and sync when the connection returns.', tone: 'warn' };
    case 'conflict': return { label: 'Conflict', sub: 'Choose a copy in Settings', detail: 'This device and the cloud both have changes. Choose which copy to keep in Settings.', tone: 'err' };
    case 'error': return { label: 'Sync error', sub: 'Will retry automatically', detail: (sync.error || 'The last sync failed.') + ' It will retry automatically when the connection is stable.', tone: 'err' };
    default: return { label: 'Sync on', sub: 'Live sync is on', detail: 'Live sync is on.', tone: 'on' };
  }
}

function updateSyncUI() {
  const info = syncStatusInfo();
  $$('[data-sync-pill]').forEach((el) => {
    el.dataset.syncTone = info.tone;
    el.setAttribute('title', info.label + ' · ' + info.sub);
  });
  $$('[data-sync-label]').forEach((el) => { el.textContent = info.label; });
  $$('[data-sync-sub]').forEach((el) => { el.textContent = info.sub; });
  $$('[data-sync-detail]').forEach((el) => { el.textContent = info.detail; });
}

function markSyncDirty() {
  sync.rev += 1;
  if (!sync.enabled) return;
  sync.dirty = true;
  writeSyncMeta({ updatedAt: sync.updatedAt, dirty: true });
  sync.status = navigator.onLine === false ? 'offline' : 'saving';
  updateSyncUI();
  queuePush();
}

function queuePush() {
  if (!sync.enabled || sync.status === 'conflict') return;
  clearTimeout(sync.pushTimer);
  sync.pushTimer = setTimeout(() => { pushState(); }, 650);
}

async function pushState() {
  if (!sync.enabled || !sync.syncCode || sync.busy || sync.status === 'conflict') return false;
  sync.busy = true;
  const rev = sync.rev;
  sync.status = 'saving';
  updateSyncUI();
  let ok = false;
  try {
    if (sync.updatedAt > 0) {
      const checkRes = await fetch(apiUrl(), { method: 'GET', headers: apiHeaders(sync.syncCode), cache: 'no-store' });
      let checkBody = null; try { checkBody = await checkRes.json(); } catch (err) { /* non-JSON error page */ }
      if (checkRes.ok && checkBody && checkBody.ok) {
        const remoteAt = Number(checkBody.updatedAt) || 0;
        if (checkBody.data && remoteAt > sync.updatedAt) {
          sync.conflict = { updatedAt: remoteAt, data: checkBody.data };
          sync.status = 'conflict';
          sync.dirty = true;
          writeSyncMeta({ updatedAt: sync.updatedAt, dirty: true });
          updateSyncUI();
          showToast('Both copies changed. Choose a copy in Settings.', 'cloud', 'error');
          return false;
        }
      }
    }
    const res = await fetch(apiUrl(), { method: 'PUT', headers: { ...apiHeaders(sync.syncCode), 'content-type': 'application/json' }, cache: 'no-store', body: JSON.stringify({ data: state }) });
    let body = null; try { body = await res.json(); } catch (err) { /* non-JSON error page */ }
    if (!res.ok || !body || !body.ok) throw new Error(res.status === 413 ? 'State is larger than the 200 KB cloud limit. Export a backup and remove old data, then try again.' : res.status === 429 ? 'Too many requests. Try again shortly.' : (body && body.error) || `Save failed (${res.status})`);
    sync.updatedAt = Number(body.updatedAt) || Date.now();
    sync.lastSyncAt = Date.now();
    if (sync.rev === rev) sync.dirty = false;
    writeSyncMeta({ updatedAt: sync.updatedAt, dirty: sync.dirty });
    sync.status = 'synced';
    sync.error = '';
    ok = true;
  } catch (err) {
    sync.status = navigator.onLine === false ? 'offline' : 'error';
    sync.error = err && err.message ? err.message : '';
  } finally {
    sync.busy = false;
    updateSyncUI();
    if (ok && sync.dirty) queuePush();
  }
  return ok;
}

async function pullState() {
  if (!sync.enabled || !sync.syncCode || sync.busy) return false;
  if (sync.dirty) return pushState();
  sync.busy = true;
  try {
    const res = await fetch(apiUrl(), { method: 'GET', headers: apiHeaders(sync.syncCode), cache: 'no-store' });
    let body = null; try { body = await res.json(); } catch (err) { /* non-JSON error page */ }
    if (!res.ok || !body || !body.ok) throw new Error(res.status === 429 ? 'Too many requests. Try again shortly.' : (body && body.error) || `Load failed (${res.status})`);
    sync.lastSyncAt = Date.now();
    const remoteAt = Number(body.updatedAt) || 0;
    if (body.data && remoteAt > sync.updatedAt && !sync.dirty) {
      adoptRemoteState(body.data, remoteAt);
      renderView();
      showToast('Synced changes from another device.', 'cloud');
    }
    sync.status = 'synced';
    sync.error = '';
    return true;
  } catch (err) {
    sync.status = navigator.onLine === false ? 'offline' : 'error';
    sync.error = err && err.message ? err.message : '';
    return false;
  } finally {
    sync.busy = false;
    updateSyncUI();
  }
}

async function syncTick() {
  if (!sync.enabled || !sync.syncCode || sync.busy) return;
  if (sync.status === 'conflict' || modalState) return;
  if (navigator.onLine === false) {
    if (sync.status !== 'offline') { sync.status = 'offline'; updateSyncUI(); }
    return;
  }
  if (sync.dirty) await pushState(); else await pullState();
}

function startSyncPolling() {
  if (sync.pollTimer) return;
  sync.pollTimer = setInterval(syncTick, SYNC_POLL_MS);
}

function adoptRemoteState(data, updatedAt) {
  state = normalizeState(data);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* keep in memory */ }
  sync.updatedAt = updatedAt;
  sync.dirty = false;
  writeSyncMeta({ updatedAt, dirty: false });
  applyTheme();
}

// Make this device use a Sync Code and reset the sync state for it.
function linkSyncCode(code, remoteData, updatedAt) {
  clearTimeout(sync.pushTimer);
  writeSyncCode(code);
  sync.syncCode = code;
  sync.enabled = true;
  sync.status = 'synced';
  sync.error = '';
  sync.conflict = null;
  sync.lastSyncAt = Date.now();
  sync.rev += 1;
  if (remoteData) adoptRemoteState(remoteData, updatedAt);
  else {
    sync.updatedAt = updatedAt;
    sync.dirty = false;
    writeSyncMeta({ updatedAt, dirty: false });
  }
  startSyncPolling();
  updateSyncUI();
  renderView();
}

async function verifyAndConnect(syncCode) {
  const code = normalizeSyncCode(syncCode);
  let res, body;
  try {
    res = await fetch(apiUrl(), { method: 'GET', headers: apiHeaders(code), cache: 'no-store' });
    try { body = await res.json(); } catch (err) { body = null; }
  } catch (err) {
    throw new Error('Network unavailable');
  }
  if (!res.ok || !body || !body.ok) {
    const unavailable = res.status === 404 || res.status === 405;
    return {
      ok: false,
      kind: unavailable ? 'unavailable' : 'server',
      message: (body && body.error) || (unavailable ? 'Cloud sync is not available on this address. Deploy to Cloudflare Pages with the /api/state function to use it.' : `Cloud sync is not ready (error ${res.status}).`)
    };
  }

  sync.syncCode = code;
  sync.enabled = true;
  sync.error = '';
  sync.status = 'syncing';
  updateSyncUI();

  const remoteAt = Number(body.updatedAt) || 0;
  const hasRemote = !!body.data && remoteAt > 0;
  let action = 'connected';

  if (hasRemote && (remoteAt > sync.updatedAt || !stateHasData(state))) {
    adoptRemoteState(body.data, remoteAt);
    action = 'adopted';
  } else if (sync.dirty || !hasRemote || remoteAt !== sync.updatedAt) {
    sync.updatedAt = remoteAt;
    const ok = await pushState();
    action = ok ? 'pushed' : 'pending';
  }
  if (action === 'adopted' || action === 'connected') {
    sync.status = 'synced';
    sync.lastSyncAt = Date.now();
  }
  updateSyncUI();
  return { ok: true, kind: 'connected', action };
}

function initSync() {
  const meta = readSyncMeta();
  sync.updatedAt = meta.updatedAt;
  sync.dirty = meta.dirty;
  startSyncPolling();
  const savedCode = readSyncCode();
  if (!savedCode) {
    sync.syncCode = '';
    sync.enabled = false;
    sync.status = 'off';
    updateSyncUI();
    return;
  }
  // A saved Sync Code stays on this device. Try it against the server.
  sync.syncCode = savedCode;
  sync.enabled = true;
  sync.status = 'syncing';
  updateSyncUI();
  verifyAndConnect(savedCode).then((result) => {
    if (result.ok) {
      if (result.action === 'adopted') {
        renderView();
        showToast('Cloud copy loaded onto this device.', 'cloud');
      }
      return;
    }
    if (result.kind === 'unavailable') {
      sync.enabled = false;
      sync.status = 'off';
    } else {
      sync.status = 'error';
      sync.error = result.message || '';
    }
    updateSyncUI();
  }).catch(() => {
    sync.status = navigator.onLine === false ? 'offline' : 'error';
    updateSyncUI();
  });
}

async function createNewSyncCode() {
  if (sync.busy) return showToast('Sync is busy. Try again in a moment.', 'cloud', 'error');
  if (navigator.onLine === false) return showToast('Offline. Connect to the internet to create a Sync Code.', 'cloud', 'error');
  const code = generateSyncCode();
  sync.busy = true;
  try {
    const res = await fetch(apiUrl(), {
      method: 'PUT',
      headers: { ...apiHeaders(code), 'content-type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({ data: state })
    });
    let body = null; try { body = await res.json(); } catch (err) { body = null; }
    if (!res.ok || !body || !body.ok) throw new Error((body && body.error) || `Could not create the Sync Code (${res.status})`);
    linkSyncCode(code, null, Number(body.updatedAt) || Date.now());
    showToast(`Sync Code created: ${code}`, 'key');
  } catch (err) {
    showToast((err && err.message) || 'Could not create the Sync Code.', 'cloud', 'error');
  } finally {
    sync.busy = false;
  }
}

async function connectSyncCode(rawCode) {
  const code = normalizeSyncCode(rawCode);
  if (!SYNC_CODE_PATTERN.test(code)) return { ok: false, message: 'Enter a Sync Code with 4 to 12 letters or numbers.' };
  if (navigator.onLine === false) return { ok: false, message: 'Offline. Connect to the internet to link this device.' };
  if (sync.busy) return { ok: false, message: 'Sync is busy. Try again in a moment.' };
  sync.busy = true;
  try {
    let res, body = null;
    try {
      res = await fetch(apiUrl(), { method: 'GET', headers: apiHeaders(code), cache: 'no-store' });
      try { body = await res.json(); } catch (err) { body = null; }
    } catch (err) {
      return { ok: false, message: 'Network unavailable. Try again when you are online.' };
    }
    if (!res.ok || !body || !body.ok) {
      if (res.status === 404 || res.status === 405) return { ok: false, message: 'Cloud sync is not available on this address.' };
      return { ok: false, message: (body && body.error) || `Cloud sync is not ready (error ${res.status}).` };
    }
    const remoteAt = Number(body.updatedAt) || 0;
    if (!body.data || !remoteAt) return { ok: false, message: 'No data found for this Sync Code. Check the code and try again.' };
    linkSyncCode(code, body.data, remoteAt);
    showToast('Device linked. Cloud data loaded onto this device.', 'cloud');
    return { ok: true };
  } finally {
    sync.busy = false;
  }
}

function resolveSyncConflict(useCloud) {
  if (!sync.conflict) return;
  if (useCloud) {
    adoptRemoteState(sync.conflict.data, sync.conflict.updatedAt);
    sync.conflict = null;
    sync.status = 'synced';
    sync.lastSyncAt = Date.now();
    updateSyncUI();
    renderView();
    showToast('Cloud copy loaded. This device now matches the cloud.', 'cloud');
    return;
  }
  const base = sync.conflict.updatedAt;
  sync.conflict = null;
  sync.updatedAt = base;
  sync.status = 'saving';
  updateSyncUI();
  pushState().then((saved) => {
    if (saved) showToast('This device now matches the cloud.', 'cloud');
    else if (sync.status !== 'conflict') showToast('Could not save to the cloud. Try again.', 'cloud', 'error');
  });
}

/* ---------- Toast ---------- */

function showToast(message, iconName = 'check', tone = 'success', opts = {}) {
  const root = $('#toastRoot');
  if (!root) return null;
  while (root.children.length >= 3) root.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = `toast toast-${tone}`;
  el.innerHTML = `${icon(iconName, 18)}<span class="toast-text">${esc(message)}</span>${opts.actionLabel ? `<button type="button" class="toast-action">${esc(opts.actionLabel)}</button>` : ''}`;
  root.appendChild(el);
  let timer = 0;
  const dismiss = () => { clearTimeout(timer); el.classList.remove('show'); setTimeout(() => el.remove(), 240); };
  if (opts.actionLabel && typeof opts.onAction === 'function') {
    const btn = el.querySelector('.toast-action');
    if (btn) btn.addEventListener('click', () => { dismiss(); opts.onAction(); });
  }
  requestAnimationFrame(() => el.classList.add('show'));
  timer = setTimeout(dismiss, opts.duration || (opts.actionLabel ? 6000 : 3200));
  return el;
}

function showUndoToast(message, undo, iconName = 'trash') {
  showToast(message, iconName, 'success', {
    actionLabel: 'Undo',
    duration: 6000,
    onAction: () => {
      try { undo(); }
      catch (err) { showToast('Could not undo that change.', 'alert', 'error'); }
    }
  });
}

function focusSoon(selector) {
  requestAnimationFrame(() => { const el = $(selector); if (el) el.focus({ preventScroll: true }); });
}

/* ---------- Modal ---------- */

function openModal(opts) {
  const root = $('#modalRoot');
  const prev = document.activeElement;
  root.innerHTML = `
    <div class="modal-overlay" data-modal-overlay>
      <div class="modal ${opts.size === 'lg' ? 'modal-lg' : ''}" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1">
        <div class="modal-head">
          <div><h2 class="modal-title" id="modalTitle">${esc(opts.title)}</h2>${opts.subtitle ? `<p class="modal-sub">${esc(opts.subtitle)}</p>` : ''}</div>
          <button class="icon-btn modal-close" type="button" data-action="modal-close" aria-label="Close dialog">${icon('x', 18)}</button>
        </div>
        <form class="modal-form" id="modalForm" novalidate autocomplete="off">
          ${opts.body || ''}
          <div class="form-error" id="modalError" role="alert"></div>
          ${opts.hideFoot ? '' : `<div class="modal-foot">
            ${opts.singleAction ? '' : `<button class="btn btn-ghost" type="button" data-action="modal-close">${esc(opts.cancelLabel || 'Cancel')}</button>`}
            <button class="btn btn-primary" type="submit" id="modalSubmit" ${opts.submitDisabled ? 'disabled' : ''}>${esc(opts.submitLabel || 'Save')}</button>
          </div>`}
        </form>
      </div>
    </div>`;
  const overlay = $('[data-modal-overlay]', root);
  modalState = { prevFocus: prev };
  document.body.classList.add('modal-open');
  overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) closeModal(); });
  const form = $('#modalForm', root);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('#modalError');
    if (err) { err.textContent = ''; err.classList.remove('is-visible'); }
    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = typeof v === 'string' ? v : v; });
    if (!opts.onSubmit) { closeModal(); return; }
    const result = opts.onSubmit(data, form);
    if (result !== false) closeModal();
  });
  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    const modal = $('.modal', overlay);
    const focusable = modal.querySelector('[autofocus]') || modal.querySelector('input:not([type="hidden"]):not([disabled]), select, textarea, button:not([disabled])');
    if (focusable) focusable.focus({ preventScroll: true });
  });
}
function closeModal() {
  const root = $('#modalRoot');
  if (!root || !modalState) return;
  const prev = modalState.prevFocus;
  modalState = null;
  root.innerHTML = '';
  document.body.classList.remove('modal-open');
  if (prev && document.contains(prev)) prev.focus({ preventScroll: true });
}
function setModalError(message) {
  const err = $('#modalError');
  if (!err) { showToast(message, 'alert', 'error'); return; }
  err.textContent = message;
  err.classList.add('is-visible');
  err.scrollIntoView({ block: 'nearest' });
}

/* ---------- Shell / routing ---------- */

function getViewFromHash() {
  const h = (location.hash || '').replace('#', '');
  const view = h === 'football' ? 'trackers' : h;
  return VIEWS.includes(view) ? view : HOME_VIEW;
}
function setView(view) {
  if (!VIEWS.includes(view)) view = HOME_VIEW;
  if (location.hash === `#${view}`) { currentView = view; renderView(true); window.scrollTo(0, 0); }
  else location.hash = view;
}
function updateShell() {
  $$('[data-view]').forEach((el) => {
    const active = el.dataset.view === currentView;
    el.classList.toggle('is-active', active);
    if (el.classList.contains('nav-item') || el.classList.contains('bottom-item')) {
      if (active) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    }
  });
  $$('[data-wallet]').forEach((el) => { el.textContent = el.dataset.wallet === 'drops' ? state.garden.drops : state.garden.seeds; });
  updateSyncUI();
  document.title = `${VIEW_TITLES[currentView] || VIEW_TITLES[HOME_VIEW]} · 2027 Daily + Year Tracker`;
}
function renderView(animate = false) {
  const root = $('#viewRoot');
  const renderers = { overview: renderOverview, habits: renderHabits, day: renderDay, trackers: renderTrackers, study: renderStudy, garden: renderGarden, budget: renderBudget, settings: renderSettings };
  root.innerHTML = `<div class="view">${(renderers[currentView] || renderers[HOME_VIEW])()}</div>`;
  updateShell();
  if (animate) { root.classList.remove('view-enter'); void root.offsetWidth; root.classList.add('view-enter'); }
  syncPomoDom();
  if (currentView === 'study') syncStudyTimerDom();
}

/* =========================================================
   VIEW 1: Year Overview
   ========================================================= */

function heatmapSVGData() {
  const firstDow = toDate(START).getDay();
  return YEAR_DATES.map((date, idx) => {
    const d = toDate(date);
    const col = Math.floor((idx + firstDow) / 7);
    const row = d.getDay();
    return { date, col, row };
  });
}
function monthLabelData() {
  const firstDow = toDate(START).getDay();
  const out = [];
  for (let m = 0; m < 12; m++) {
    const first = `${YEAR}-${pad2(m + 1)}-01`;
    const idx = daysBetween(START, first);
    const startCol = Math.floor((idx + firstDow) / 7);
    let endCol;
    if (m === 11) endCol = 53;
    else { const nIdx = daysBetween(START, `${YEAR}-${pad2(m + 2)}-01`); endCol = Math.floor((nIdx + firstDow) / 7); }
    out.push({ label: MONTHS_SHORT[m], startCol, span: Math.max(1, endCol - startCol) });
  }
  return out;
}
function heatTip(date, a) {
  if (!a || !a.score) return `${fmtLong(date)} · No activity yet`;
  const bits = [];
  if (a.checkin) bits.push('check-in');
  if (a.tasks) bits.push(plural(a.tasks, 'task'));
  if (a.habits) bits.push(`${a.habits} habit${a.habits === 1 ? '' : 's'}`);
  if (a.focusCount) bits.push(`${a.focusMin} focus min`);
  if (a.studyCount) bits.push(`${a.studyMin} study min`);
  return `${fmtLong(date)} · ${bits.join(', ')}`;
}

function moodLabelOf(level) { const m = MOODS.find((x) => x.v === level); return m ? m.label : ''; }
function energyLabelOf(level) { const e = ENERGIES.find((x) => x.v === level); return e ? e.label : ''; }

function checkinFieldsHtml(date, idPrefix = 'ci') {
  const c = state.checkins[date] || {};
  return `
      <div class="checkin-group">
        <div class="checkin-label-row"><span class="checkin-label" id="${idPrefix}MoodLabel">Mood</span><span class="checkin-current">${moodLabelOf(c.mood) || 'Not set'}</span></div>
        <div class="mood-row" role="group" aria-labelledby="${idPrefix}MoodLabel">
          ${MOODS.map((m) => `<button type="button" class="mood-btn${c.mood === m.v ? ' is-active' : ''}" data-action="set-mood" data-date="${date}" data-value="${m.v}" aria-pressed="${c.mood === m.v}" aria-label="Mood ${m.v} of 5: ${m.label}"><span class="mood-glyph">${moodFace(m.v)}</span><span class="mood-text">${m.label}</span></button>`).join('')}
        </div>
      </div>

      <div class="checkin-group">
        <div class="checkin-label-row"><span class="checkin-label" id="${idPrefix}EnergyLabel">Energy</span><span class="checkin-current">${energyLabelOf(c.energy) || 'Not set'}</span></div>
        <div class="energy-row" role="group" aria-labelledby="${idPrefix}EnergyLabel">
          ${ENERGIES.map((e) => `<button type="button" class="mood-btn${c.energy === e.v ? ' is-active' : ''}" data-action="set-energy" data-date="${date}" data-value="${e.v}" aria-pressed="${c.energy === e.v}" aria-label="Energy ${e.v} of 5: ${e.label}"><span class="energy-glyph">${icon('bolt', 15)}<b>${e.v}</b></span><span class="mood-text">${e.label}</span></button>`).join('')}
        </div>
      </div>`;
}

function checkinFootHtml(date) {
  const c = state.checkins[date] || {};
  return (c.mood || c.energy)
    ? `<span class="saved-note">${icon('check', 14)} Saved for ${esc(fmtShort(date))}. Changes save automatically.</span><button class="text-btn" type="button" data-action="clear-checkin" data-date="${date}">Clear check-in</button>`
    : `<span class="saved-note is-plain">${icon('sparkles', 14)} Select a mood or energy level. Changes save automatically.</span>`;
}

function checkinWeekHtml(endDate) {
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = addDays(endDate, -i); if (inYear(d)) days.push(d); }
  const any = days.some((d) => { const c = state.checkins[d]; return !!(c && (c.mood || c.energy)); });
  return `<div class="checkin-week">
    <div class="checkin-week-head">
      <span class="checkin-label">Last 7 days</span>
      <span class="checkin-week-hint">${any ? 'Tap a day to open it.' : 'No check-ins in the last 7 days.'}</span>
    </div>
    <div class="week-strip" role="group" aria-label="Mood and energy for the last 7 days">
      ${days.map((d) => {
        const c = state.checkins[d] || {};
        const dt = toDate(d);
        const mood = moodLabelOf(c.mood), energy = energyLabelOf(c.energy);
        const filled = c.mood || c.energy;
        return `<button type="button" class="week-cell${d === endDate ? ' is-selected' : ''}${filled ? ' has-data' : ''}" data-action="day-jump" data-date="${d}" aria-pressed="${d === endDate}" aria-label="${esc(`${fmtMed(d, { weekday: true, year: true })}: mood ${mood || 'not set'}, energy ${energy || 'not set'}. Open this day.`)}">
          <span class="week-day">${WEEKDAYS_SHORT[dt.getDay()].slice(0, 1)}</span>
          <span class="week-num">${dt.getDate()}</span>
          <span class="week-mood" aria-hidden="true">${c.mood ? moodFace(c.mood) : '<i class="week-none"></i>'}</span>
          <span class="week-bars" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<i${c.energy && n <= c.energy ? ' class="on"' : ''}></i>`).join('')}</span>
        </button>`;
      }).join('')}
    </div>
  </div>`;
}

function checkinTrendHtml(endDate) {
  const ok = (v) => Number.isInteger(v) && v >= 1 && v <= 5;
  const rows = [];
  for (let i = 29; i >= 0; i--) {
    const date = addDays(endDate, -i);
    const c = state.checkins[date] || {};
    rows.push({ date, mood: c.mood, energy: c.energy });
  }
  const logged = rows.filter((r) => ok(r.mood) || ok(r.energy));
  if (!logged.length) {
    return `<div class="checkin-trend">
      <div class="checkin-trend-head"><span class="checkin-trend-title">Last 30 days</span></div>
      <p class="checkin-trend-empty">No check-ins in the last 30 days.</p>
    </div>`;
  }
  const W = 300, H = 86, pad = 8;
  const x = (i) => pad + (i * (W - pad * 2)) / 29;
  const y = (v) => H - pad - ((v - 1) / 4) * (H - pad * 2);
  const line = (key, color) => {
    const pts = rows.map((r, i) => (ok(r[key]) ? `${x(i).toFixed(1)},${y(r[key]).toFixed(1)}` : null)).filter(Boolean);
    if (!pts.length) return '';
    const dots = pts.map((p) => { const parts = p.split(','); return `<circle cx="${parts[0]}" cy="${parts[1]}" r="2.5" fill="${color}"></circle>`; }).join('');
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></polyline>${dots}`;
  };
  const avg = (key) => {
    const vals = logged.map((r) => r[key]).filter(ok);
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  };
  const moodAvg = avg('mood'), energyAvg = avg('energy');
  return `<div class="checkin-trend">
    <div class="checkin-trend-head"><span class="checkin-trend-title">Last 30 days</span><span class="checkin-trend-count">${logged.length} ${logged.length === 1 ? 'day' : 'days'} logged</span></div>
    <svg class="trend-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mood and energy over the last 30 days">
      <line x1="${pad}" y1="${y(3).toFixed(1)}" x2="${W - pad}" y2="${y(3).toFixed(1)}" class="trend-mid"></line>
      ${line('energy', 'var(--amber)')}
      ${line('mood', 'var(--accent)')}
    </svg>
    <div class="checkin-trend-summary">
      <span><i class="trend-dot mood"></i>Mood avg ${moodAvg === null ? '—' : moodAvg.toFixed(1)}</span>
      <span><i class="trend-dot energy"></i>Energy avg ${energyAvg === null ? '—' : energyAvg.toFixed(1)}</span>
    </div>
  </div>`;
}

function renderOverview() {
  const map = computeActivity();
  const today = trackingToday();
  const checkActive = (d) => !!(map[d] && map[d].score > 0);
  const streaks = calcStreaks(checkActive, today);
  const activeDays = YEAR_DATES.filter(checkActive).length;
  const goalsDone = YEAR_DATES.reduce((acc, d) => acc + map[d].tasks + map[d].habits + map[d].focusCount + map[d].studyCount, 0);
  const levelOf = (d) => heatLevel(map[d].score);
  const selectedDate = overviewDate;
  const cells = heatmapSVGData();
  const months = monthLabelData();
  const maxLevel = Math.max(...YEAR_DATES.map(levelOf));
  const hasAny = activeDays > 0;

  const streakCaption = streaks.current > 0
    ? (streaks.current === 1 ? 'Active today.' : 'Consecutive active days ending today.')
    : 'No active streak. Check in or finish a goal to start one.';
  const bestCaption = streaks.best > 0 ? 'Longest run of active days in 2027.' : 'No active days logged yet.';
  const activeCaption = activeDays > 0 ? `${Math.round((activeDays / 365) * 100)}% of the year has activity.` : 'Days with a check-in or completed goal.';
  const goalsCaption = goalsDone > 0 ? 'Completed tasks, habits, and focus or study sessions.' : 'No completed goals yet.';

  const snap = dayStats(selectedDate);
  const snapHasData = snap.tasksTotal > 0 || snap.habitCount > 0 || snap.focusCount > 0 || snap.studyCount > 0;
  return `
  <header class="page-head">
    <div class="page-head-copy">
      <p class="eyebrow">Year Overview</p>
      <h1>2027 at a glance</h1>
      <p class="lead">Check-ins, streaks, tasks, habits, focus, and study across all 365 days.</p>
    </div>
    <div class="head-actions">
      <span class="pill pill-green">${icon('calendar', 14)} 2027 · 365 days</span>
    </div>
  </header>

  <section class="stats-grid" aria-label="Year summary">
    <article class="card stat-card tint-flame">
      <div class="stat-top"><span class="stat-icon">${icon('flame', 20)}</span><span class="stat-kicker">Current Streak</span></div>
      <div class="stat-value">${streaks.current}<span class="unit">${streaks.current === 1 ? 'day' : 'days'}</span></div>
      <p class="stat-caption">${streakCaption}</p>
    </article>
    <article class="card stat-card tint-gold">
      <div class="stat-top"><span class="stat-icon">${icon('trophy', 20)}</span><span class="stat-kicker">Best Streak</span></div>
      <div class="stat-value">${streaks.best}<span class="unit">${streaks.best === 1 ? 'day' : 'days'}</span></div>
      <p class="stat-caption">${bestCaption}</p>
    </article>
    <article class="card stat-card tint-green">
      <div class="stat-top"><span class="stat-icon">${icon('cal-check', 20)}</span><span class="stat-kicker">Active Days</span></div>
      <div class="stat-value">${activeDays}<span class="of">/ 365</span></div>
      <p class="stat-caption">${activeCaption}</p>
    </article>
    <article class="card stat-card tint-sky">
      <div class="stat-top"><span class="stat-icon">${icon('sparkles', 20)}</span><span class="stat-kicker">Goals Completed</span></div>
      <div class="stat-value">${goalsDone}<span class="unit">done</span></div>
      <p class="stat-caption">${goalsCaption}</p>
    </article>
  </section>

  <section class="card heat-card" aria-labelledby="heatTitle">
    <div class="card-head">
      <div>
        <p class="eyebrow-sm">Activity heatmap</p>
        <h2 class="card-title" id="heatTitle">Activity by day</h2>
        <p class="card-sub">Each square is a day. Pick any day to open its check-in below.</p>
      </div>
      <div class="heat-head-right">
        <div class="heat-legend" aria-hidden="true">
          <span>Less</span>
          ${HEAT_LEVELS.map((col) => `<i style="--cell-color:${col}"></i>`).join('')}
          <span>More</span>
        </div>
      </div>
    </div>
    <div class="heat-jumps" role="group" aria-label="Jump to a month">
      ${MONTHS_SHORT.map((name, i) => {
        const key = `${YEAR}-${String(i + 1).padStart(2, '0')}`;
        const active = overviewDate.slice(0, 7) === key;
        return `<button type="button" class="heat-jump${active ? ' is-active' : ''}" data-action="heat-month" data-month="${i}" aria-pressed="${active}">${name}</button>`;
      }).join('')}
      <button type="button" class="heat-jump heat-jump-today" data-action="checkin-today">Today</button>
    </div>
    <div class="heatmap-scroll" tabindex="0" aria-label="Scrollable heatmap of 2027">
      <div class="heatmap-inner">
        <div class="heatmap-months" aria-hidden="true">
          ${months.map((m) => `<span style="grid-column:${m.startCol + 1} / span ${m.span}">${m.label}</span>`).join('')}
        </div>
        <div class="heatmap-body">
          <div class="heatmap-days" aria-hidden="true">
            <span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span>
          </div>
          <div class="heatmap-grid" role="group" aria-label="2027 activity heatmap. Use arrow keys to move between days.">
            ${cells.map(({ date, col, row }) => {
              const lv = levelOf(date);
              return `<button type="button" class="heat-cell${date === selectedDate ? ' is-selected' : ''}" data-action="select-date" data-date="${date}" data-level="${lv}" style="grid-column:${col + 1};grid-row:${row + 1}" tabindex="${date === selectedDate ? '0' : '-1'}" aria-label="${esc(heatTip(date, map[date]))}" aria-pressed="${date === selectedDate}" title="${esc(heatTip(date, map[date]))}"></button>`;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
    ${!hasAny ? `<div class="heat-empty">${icon('leaf', 17)}<span>No activity logged yet. Complete a task or habit, check in, or log a focus session.</span></div>` : ''}
  </section>

  <section class="overview-lower">
    <article class="card checkin-card" aria-labelledby="checkinTitle">
      <div class="card-head">
        <div>
          <p class="eyebrow-sm">Daily check-in</p>
          <h2 class="card-title" id="checkinTitle">${fmtMed(selectedDate, { weekday: true, year: true })}</h2>
        </div>
        ${selectedDate !== today ? `<button class="btn btn-ghost btn-sm" type="button" data-action="checkin-today">${icon('calendar', 15)} Today</button>` : ''}
      </div>

      ${checkinFieldsHtml(selectedDate, 'overview')}

      <div class="checkin-foot">
        ${checkinFootHtml(selectedDate)}
      </div>
    </article>

    <article class="card snap-card" aria-labelledby="snapTitle">
      <div class="snap-head">
        <p class="eyebrow-sm">Day snapshot</p>
        <h2 class="card-title" id="snapTitle">${selectedDate === today ? 'Today at a glance' : fmtMed(selectedDate, { weekday: true })}</h2>
      </div>
      ${snapHasData ? `
      <div class="snap-list">
        <div class="snap-row">
          <span class="snap-ico" style="--sc:var(--green)">${icon('list', 17)}</span>
          <div class="snap-text"><div class="snap-label">Priority tasks</div><div class="snap-value">${snap.tasksTotal ? `${snap.tasksDone} of ${snap.tasksTotal} completed` : 'No tasks added'}</div></div>
          ${snap.tasksTotal ? `<div class="snap-bar"><div class="progress progress-thin"><span style="width:${Math.round((snap.tasksDone / snap.tasksTotal) * 100)}%"></span></div></div>` : ''}
        </div>
        <div class="snap-row">
          <span class="snap-ico" style="--sc:var(--amber)">${icon('habits', 17)}</span>
          <div class="snap-text"><div class="snap-label">Habits</div><div class="snap-value">${snap.habitCount ? `${snap.habitsDone} of ${snap.habitCount} checked off` : 'No habits added yet'}</div></div>
          ${snap.habitCount ? `<div class="snap-bar"><div class="progress progress-thin progress-amber"><span style="width:${Math.round((snap.habitsDone / snap.habitCount) * 100)}%"></span></div></div>` : ''}
        </div>
        <div class="snap-row">
          <span class="snap-ico" style="--sc:var(--sky)">${icon('timer', 17)}</span>
          <div class="snap-text"><div class="snap-label">Focus</div><div class="snap-value">${snap.focusMinutes ? `${snap.focusMinutes} min across ${plural(snap.focusCount, 'session')}` : 'No focus sessions logged'}</div></div>
        </div>
        <div class="snap-row">
          <span class="snap-ico" style="--sc:var(--violet)">${icon('book', 17)}</span>
          <div class="snap-text"><div class="snap-label">Study</div><div class="snap-value">${snap.studyMinutes ? `${snap.studyMinutes} min across ${plural(snap.studyCount, 'session')}` : 'No study sessions logged'}</div></div>
        </div>
      </div>` : `
      <div class="snap-empty">
        <span class="snap-empty-art">${icon('target', 34)}</span>
        <div><strong>Nothing planned for this day.</strong>Add a time block, a priority task, or start a focus session.</div>
      </div>`}
      <div class="snap-foot">
        <span class="snap-foot-note">${snap.active ? 'This day counts as active.' : 'No activity recorded for this day.'}</span>
        <button class="btn btn-secondary btn-sm" type="button" data-action="open-day" data-date="${selectedDate}">${snapHasData ? 'Open day plan' : 'Plan this day'} ${icon('arrow-right', 15)}</button>
      </div>
    </article>
  </section>`;
}

/* =========================================================
   VIEW 2: Habit Tracker
   ========================================================= */

function habitRangeInfo() {
  if (habitRange === 'day') return { days: [habitDate], label: 'Day view', long: fmtMed(habitDate, { weekday: true, year: true }) };
  if (habitRange === 'week') {
    const days = getWeekDates(habitDate);
    return { days, label: 'Week view', long: `${fmtShort(days[0])} – ${fmtShort(days[days.length - 1])}` };
  }
  const days = getMonthDates(habitDate);
  return { days, label: 'Month view', long: `${MONTHS[toDate(habitDate).getMonth()]} ${YEAR} · ${days.length} days` };
}

function habitRangeButtons() {
  return `<div class="seg" role="group" aria-label="Progress range">
    ${[['day', 'Day'], ['week', 'Week'], ['month', 'Month']].map(([k, label]) => `<button type="button" class="seg-btn${habitRange === k ? ' is-active' : ''}" data-action="habit-range" data-range="${k}" aria-pressed="${habitRange === k}">${label}</button>`).join('')}
  </div>`;
}

function dayNav(prefix, date, min = START, max = END) {
  const today = trackingToday();
  return `<div class="date-nav" role="group" aria-label="Change selected date">
    <button type="button" class="icon-btn" data-action="${prefix}-shift" data-delta="-1" aria-label="Previous day" ${date <= min ? 'disabled' : ''}>${icon('chev-left', 18)}</button>
    <label class="date-input-wrap">${icon('calendar', 16)}<input type="date" min="${min}" max="${max}" value="${date}" data-change="${prefix}-date" aria-label="Selected date"></label>
    <button type="button" class="icon-btn" data-action="${prefix}-shift" data-delta="1" aria-label="Next day" ${date >= max ? 'disabled' : ''}>${icon('chev-right', 18)}</button>
    <button type="button" class="btn btn-ghost btn-sm" data-action="${prefix}-today" ${date === today ? 'disabled' : ''}>Today</button>
  </div>`;
}

function renderHabits() {
  const head = `
  <header class="page-head">
    <div class="page-head-copy">
      <p class="eyebrow">Habit Tracker</p>
      <h1>Habits and streaks</h1>
      <p class="lead">Check off habits for any day of 2027. Track each streak and switch progress bars between Day, Week, and Month.</p>
    </div>
    <div class="head-actions">
      <button class="btn btn-primary" type="button" data-action="open-add-habit">${icon('plus', 17)} Add habit</button>
    </div>
  </header>`;

  if (!state.habits.length) {
    return `<div class="view">${head}
    <section class="card empty-state">
      <div class="empty-art" aria-hidden="true">
        <svg viewBox="0 0 140 120" fill="none">
          <rect x="26" y="14" width="76" height="88" rx="16" fill="var(--bg-subtle)" stroke="color-mix(in srgb, var(--accent) 14%, transparent)" stroke-width="2"/>
          <rect x="42" y="34" width="16" height="16" rx="5" fill="color-mix(in srgb, var(--accent) 20%, transparent)" stroke="var(--accent)" stroke-width="2"/>
          <path d="m85 42 5 5 9-10" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M42 66h38" stroke="color-mix(in srgb, var(--accent) 22%, transparent)" stroke-width="4" stroke-linecap="round"/>
          <path d="M42 82h26" stroke="color-mix(in srgb, var(--accent) 13%, transparent)" stroke-width="4" stroke-linecap="round"/>
          <path d="M110 78c0-14 8-22 22-22 0 14-8 22-22 22Z" fill="color-mix(in srgb, var(--accent) 16%, transparent)" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M110 78c5-7 11-13 18-18" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="22" cy="84" r="4" fill="color-mix(in srgb, var(--sky) 35%, transparent)"/>
          <circle cx="118" cy="26" r="3" fill="color-mix(in srgb, var(--amber) 50%, transparent)"/>
        </svg>
      </div>
      <h2>No habits added</h2>
      <p>Add a habit, then check it off each day to track streaks and earn Water Drops.</p>
      <button class="btn btn-primary btn-lg" type="button" data-action="open-add-habit">${icon('plus', 18)} Add habit</button>
    </section>
  </div>`;
  }

  const info = habitRangeInfo();
  const totalChecks = sum(state.habits, (h) => sum(info.days, (d) => (h.history[d] ? 1 : 0)));
  const possible = state.habits.length * info.days.length;
  const pct = possible ? Math.round((totalChecks / possible) * 100) : 0;
  const today = trackingToday();

  const cards = state.habits.map((h) => {
    const s = habitStreaks(h);
    const doneInRange = sum(info.days, (d) => (h.history[d] ? 1 : 0));
    const hpct = Math.round((doneInRange / info.days.length) * 100);
    const doneOnDay = !!h.history[habitDate];
    let periodHtml = '';
    if (habitRange === 'day') {
      periodHtml = `<button type="button" class="habit-day-toggle${doneOnDay ? ' is-done' : ''}" data-action="toggle-habit" data-id="${h.id}" data-date="${habitDate}" aria-pressed="${doneOnDay}">
        <span class="habit-check-dot">${icon('check', 15)}</span>${doneOnDay ? `Done for ${fmtMed(habitDate, { weekday: true })}` : `Mark done for ${fmtMed(habitDate, { weekday: true })}`}
      </button>`;
    } else if (habitRange === 'week') {
      periodHtml = `<div class="mini-days week" role="group" aria-label="Toggle ${esc(h.name)} for each day of the week">
        ${info.days.map((d) => {
          const dt = toDate(d); const done = !!h.history[d];
          return `<button type="button" class="day-dot${done ? ' is-done' : ''}${d === habitDate ? ' is-selected' : ''}" data-action="toggle-habit" data-id="${h.id}" data-date="${d}" aria-pressed="${done}" aria-label="${esc(`${WEEKDAYS[d && dt.getDay()]} ${fmtMed(d, { year: true })}: ${done ? 'done' : 'not done'}. Toggle ${h.name}.`)}" title="${esc(fmtMed(d, { weekday: true, year: true }))}"><span class="dot-letter">${WEEKDAYS_SHORT[dt.getDay()][0]}</span><span class="dot-num">${dt.getDate()}</span></button>`;
        }).join('')}
      </div>`;
    } else {
      periodHtml = `<div class="mini-days month" role="group" aria-label="Toggle ${esc(h.name)} for each day of the month">
        ${info.days.map((d) => {
          const done = !!h.history[d];
          return `<button type="button" class="day-dot${done ? ' is-done' : ''}${d === habitDate ? ' is-selected' : ''}" data-action="toggle-habit" data-id="${h.id}" data-date="${d}" aria-pressed="${done}" aria-label="${esc(`${fmtMed(d, { weekday: true, year: true })}: ${done ? 'done' : 'not done'}. Toggle ${h.name}.`)}" title="${esc(fmtMed(d, { weekday: true, year: true }))}">${toDate(d).getDate()}</button>`;
        }).join('')}
      </div>`;
    }
    return `<article class="card habit-card">
      <div class="habit-main">
        <span class="habit-icon" style="--hc:${cssColor(h.color)};--hb:${hexToRgba(h.color, 0.14)};--hbr:${hexToRgba(h.color, 0.28)}">${icon(h.icon, 21)}</span>
        <div class="habit-info">
          <h3 class="habit-name">${esc(h.name)}</h3>
          <div class="habit-meta">
            <span>${icon('flame', 13)} Current <b>${plural(s.current, 'day')}</b></span>
            <span>${icon('trophy', 13)} Best <b>${plural(s.best, 'day')}</b></span>
          </div>
        </div>
        <span class="row-tools">
          <button type="button" class="icon-btn" data-action="edit-habit" data-id="${h.id}" aria-label="Edit habit ${esc(h.name)}">${icon('pen', 17)}</button>
          <button type="button" class="icon-btn danger" data-action="delete-habit" data-id="${h.id}" aria-label="Delete habit ${esc(h.name)}">${icon('trash', 18)}</button>
        </span>
      </div>
      <div class="habit-progress-row">
        <div class="progress progress-thin" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${hpct}" aria-label="${esc(`${h.name} progress for ${info.label}`)}"><span style="width:${hpct}%;background:${cssColor(h.color)}"></span></div>
        <span class="habit-frac">${doneInRange} / ${info.days.length} ${habitRange === 'day' ? 'day' : 'days'}</span>
      </div>
      ${periodHtml}
    </article>`;
  }).join('');

  return `<div class="view">${head}
    <section class="card toolbar-card" aria-label="Habit date and range controls">
      <div class="toolbar-left">
        ${dayNav('habit', habitDate)}
        <span class="toolbar-note">${icon('calendar', 15)} Checking off for <b>${fmtMed(habitDate, { weekday: true, year: true })}</b></span>
      </div>
      <div class="toolbar-right">${habitRangeButtons()}</div>
    </section>

    <section class="card habit-summary" aria-label="Overall habit progress">
      <div class="habit-summary-top">
        <div>
          <p class="eyebrow-sm">${info.label}</p>
          <h2 class="habit-summary-title">${totalChecks} of ${possible} check-offs</h2>
          <p class="habit-summary-sub">${info.long} · ${state.habits.length} habit${state.habits.length === 1 ? '' : 's'} tracked</p>
        </div>
        <div class="habit-summary-pct">${pct}<small>%</small></div>
      </div>
      <div class="progress progress-lg" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Overall habit completion"><span style="width:${pct}%"></span></div>
    </section>

    ${habitRange !== 'day' ? `<div class="mini-legend"><span><i></i> Not done</span><span><i class="done"></i> Done</span><span>${icon('target', 13)} Tap any day to toggle it. The outlined day is your selected date.</span></div>` : ''}

    <section class="habit-list" aria-label="Your habits">${cards}</section>
  </div>`;
}

function openHabitModal(habitId) {
  editModal({
    id: habitId,
    findFn: (id) => state.habits.find((h) => h.id === id),
    addTitle: 'Add a habit',
    editTitle: 'Edit habit',
    addSubtitle: 'Name the habit and choose an icon and color.',
    editSubtitle: 'Change the name, icon, or color. Check-off history stays.',
    addLabel: 'Add habit',
    editLabel: 'Save changes',
    body: (_, editing) => `
    <div class="form-field full" style="margin-bottom:14px">
      <label for="habitName">Habit name</label>
      <input class="input" id="habitName" name="name" type="text" maxlength="48" placeholder="e.g. Read 20 pages" autofocus required value="${editing ? esc(editing.name) : ''}">
    </div>
    <div class="form-field full" style="margin-bottom:14px">
      <span class="form-label" id="habitIconLabel">Icon</span>
      <div class="picker-grid" role="radiogroup" aria-labelledby="habitIconLabel">
        ${HABIT_ICONS.map((ic, i) => `<label class="picker-option"><input type="radio" name="icon" value="${ic}" ${(editing ? editing.icon === ic : i === 0) ? 'checked' : ''}><span class="picker-tile" title="${ic}">${icon(ic, 19)}</span></label>`).join('')}
      </div>
    </div>
    <div class="form-field full">
      <span class="form-label" id="habitColorLabel">Color</span>
      <div class="color-grid" role="radiogroup" aria-labelledby="habitColorLabel">
        ${COLORS.map((col, i) => `<label class="color-option"><input type="radio" name="color" value="${col}" ${(editing ? editing.color === col : i === 0) ? 'checked' : ''}><span class="color-swatch" style="--sw:${cssColor(col)}" title="${col}">${icon('check', 15)}</span></label>`).join('')}
      </div>
    </div>`,
    onSubmit(data, _form, editing) {
      const name = String(data.name || '').trim();
      if (!name) { setModalError('Enter a habit name.'); return false; }
      if (state.habits.some((h) => h.id !== (editing && editing.id) && h.name.toLowerCase() === name.toLowerCase())) { setModalError('You already have a habit with that name.'); return false; }
      const icon = HABIT_ICONS.includes(data.icon) ? data.icon : 'leaf';
      const color = hexOk(data.color) ? data.color : COLORS[0];
      if (editing) {
        editing.name = name; editing.icon = icon; editing.color = color;
        saveState(); renderView();
        showToast(`Habit updated: ${name}`, 'habits');
        return true;
      }
      const habit = { id: uid(), name, icon, color, createdAt: trackingToday(), history: {} };
      state.habits.push(habit);
      habitDate = trackingToday();
      saveState(); renderView();
      showToast(`Habit added: ${name}`, 'habits');
      return true;
    }
  });
}

/* =========================================================
   VIEW 3: Day Tracker & Focus Timer
   ========================================================= */

function sortedTasks(tasks) {
  const rank = { high: 0, medium: 1, low: 2 };
  return [...tasks].sort((a, b) => (Number(a.done) - Number(b.done)) || (rank[a.priority] - rank[b.priority]) || (a.createdAt - b.createdAt));
}

function renderDay() {
  const plan = dayPlan(dayDate);
  const tasks = sortedTasks(plan.tasks);
  const blocks = [...plan.blocks].sort((a, b) => a.start.localeCompare(b.start));
  const doneCount = plan.tasks.filter((t) => t.done).length;
  const focusToday = state.focusSessions.filter((s) => s.date === dayDate);
  const focusMinutes = sum(focusToday, (s) => s.minutes);
  const today = trackingToday();
  const totalSec = pomoDuration(pomo.mode);
  const remaining = Math.max(0, Math.min(pomo.remaining, totalSec || 1));
  const frac = 1 - remaining / (totalSec || 1);
  const C = 2 * Math.PI * 86;
  const cycle = focusToday.length % 4;
  const roundLabel = pomo.mode === 'focus'
    ? (focusToday.length === 0 ? 'Round 1 of 4' : cycle === 0 ? 'Long break after round 4' : `${cycle} of 4 focus rounds done`)
    : `${focusToday.length} focus session${focusToday.length === 1 ? '' : 's'} logged`;

  const blockHtml = blocks.length ? `<div class="block-list">${blocks.map((b) => {
    const cat = BLOCK_CATEGORIES[b.category] || BLOCK_CATEGORIES.deep;
    const mins = timeToMin(b.end) - timeToMin(b.start);
    return `<div class="block-item" style="--bc:${cssColor(cat.color)}">
      <span class="block-accent"></span>
      <div class="block-body">
        <div class="block-time">${fmtTime12(b.start)}<small>to ${fmtTime12(b.end)} · ${fmtDurationMins(mins)}</small></div>
        <div class="block-title-wrap"><div class="block-title">${esc(b.title)}</div><div class="block-tag"><i></i>${cat.label}</div></div>
        <span class="row-tools">
          <button type="button" class="icon-btn sm" data-action="edit-block" data-id="${b.id}" aria-label="Edit time block ${esc(b.title)}">${icon('pen', 15)}</button>
          <button type="button" class="icon-btn sm danger" data-action="delete-block" data-id="${b.id}" aria-label="Remove time block ${esc(b.title)}">${icon('trash', 16)}</button>
        </span>
      </div>
    </div>`;
  }).join('')}</div>` : `<div class="plan-empty">
      <span class="plan-empty-ico">${icon('clock', 19)}</span>
      <strong>No time blocks yet</strong>
      <span>Add a block with a start and end time.</span>
      <button type="button" class="btn btn-secondary btn-sm" data-action="open-add-block">${icon('plus', 15)} Add time block</button>
    </div>`;

  const taskHtml = tasks.length ? `<div class="task-list">${tasks.map((t) => `
    <div class="task-item${t.done ? ' is-done' : ''}">
      <button type="button" class="task-check" data-action="toggle-task" data-id="${t.id}" aria-pressed="${t.done}" aria-label="${t.done ? 'Mark as not done' : 'Mark as done'}: ${esc(t.text)}">${icon('check', 15)}</button>
      <span class="task-text">${esc(t.text)}</span>
      <span class="task-prio prio-${t.priority}">${PRIORITIES[t.priority]}</span>
      <span class="row-tools">
        <button type="button" class="icon-btn sm" data-action="edit-task" data-id="${t.id}" aria-label="Edit task ${esc(t.text)}">${icon('pen', 15)}</button>
        <button type="button" class="icon-btn sm danger" data-action="delete-task" data-id="${t.id}" aria-label="Delete task ${esc(t.text)}">${icon('trash', 16)}</button>
      </span>
    </div>`).join('')}</div>` : `<div class="plan-empty">
      <span class="plan-empty-ico">${icon('list', 19)}</span>
      <strong>No tasks for this day</strong>
      <span>Add tasks and set each one to High, Medium, or Low.</span>
      <button type="button" class="btn btn-secondary btn-sm" data-action="open-add-task">${icon('plus', 15)} Add priority task</button>
    </div>`;

  return `<div class="view">
    <header class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow">Day Tracker &amp; Focus Timer</p>
        <h1>Plan your day</h1>
        <p class="lead">Add time blocks and priority tasks for the day, then start the Pomodoro timer to log focus minutes.</p>
      </div>
      <div class="head-actions">${dayNav('day', dayDate)}</div>
    </header>

    <div class="day-grid">
      <div class="day-col">
        <section class="card" aria-labelledby="blocksTitle">
          <div class="plan-card-head">
            <h2 id="blocksTitle"><span class="plan-head-ico">${icon('clock', 18)}</span> Time blocks</h2>
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-add-block">${icon('plus', 15)} Add block</button>
          </div>
          ${blockHtml}
          <div class="plan-foot"><span><b>${fmtMed(dayDate, { weekday: true, year: true })}</b>${dayDate === today ? ' · Today' : ''}</span><span>${blocks.length ? `${plural(blocks.length, 'block')} · ${fmtDurationMins(sum(blocks, (b) => timeToMin(b.end) - timeToMin(b.start)))} planned` : 'No time planned yet'}</span></div>
        </section>

        <section class="card" aria-labelledby="tasksTitle">
          <div class="plan-card-head">
            <h2 id="tasksTitle"><span class="plan-head-ico sky">${icon('list', 18)}</span> Priority tasks</h2>
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-add-task">${icon('plus', 15)} Add task</button>
          </div>
          ${taskHtml}
          <div class="plan-foot"><span><b>${doneCount} of ${plan.tasks.length}</b> tasks completed</span>${plan.tasks.length ? `<div class="progress progress-thin" style="max-width:150px"><span style="width:${Math.round((doneCount / plan.tasks.length) * 100)}%"></span></div>` : ''}</div>
        </section>
      </div>

      <div class="day-col day-col-timer">
        <section class="card pomo-card${pomo.running ? ' is-running' : ''}" id="pomoCard" aria-labelledby="pomoTitle">
          <div class="pomo-head">
            <div><p class="eyebrow-sm">Pomodoro timer</p><h2 class="card-title" id="pomoTitle">Focus timer</h2></div>
            <span class="pomo-status" id="pomoStatus">${pomo.running ? 'In progress' : remaining < totalSec ? 'Paused' : 'Ready'}</span>
          </div>

          <div class="pomo-mode-tabs" role="group" aria-label="Timer mode">
            ${Object.entries(POMO_MODES).map(([k, label]) => `<button type="button" class="pomo-mode-btn${pomo.mode === k ? ' is-active' : ''}" data-action="pomo-mode" data-mode="${k}" aria-pressed="${pomo.mode === k}">${label}</button>`).join('')}
          </div>

          <div class="pomo-dial">
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <linearGradient id="pomoGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="color-mix(in srgb, var(--accent) 72%, var(--bg-card))"/><stop offset="100%" stop-color="var(--accent)"/>
                </linearGradient>
              </defs>
              <circle class="pomo-ring-track" cx="100" cy="100" r="86"/>
              <circle class="pomo-ring-progress" id="pomoRing" cx="100" cy="100" r="86" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${(C * (1 - frac)).toFixed(2)}"/>
            </svg>
            <div class="pomo-dial-center">
              <span class="pomo-mode-caption">${POMO_MODES[pomo.mode]}</span>
              <span class="pomo-time" id="pomoTime" role="timer" aria-label="Time remaining">${fmtClock(remaining)}</span>
              <span class="pomo-round-label">${roundLabel}</span>
            </div>
          </div>

          <div class="pomo-controls">
            <button type="button" class="btn btn-primary pomo-start${pomo.running ? ' is-running' : ''}" id="pomoToggle" data-action="pomo-toggle" aria-label="${pomo.running ? 'Pause timer' : 'Start timer'}">
              ${icon('play', 18, 'ico-play')}${icon('pause', 18, 'ico-pause')}<span id="pomoToggleLabel">${pomo.running ? 'Pause' : remaining < totalSec ? 'Resume' : pomo.mode === 'focus' ? 'Start focus' : 'Start break'}</span>
            </button>
            <button type="button" class="icon-btn pomo-reset" data-action="pomo-reset" aria-label="Reset timer">${icon('reset', 19)}</button>
          </div>

          <div class="pomo-foot">
            <div class="pomo-stat"><div class="pomo-stat-kicker">${icon('timer', 13)} Focus logged</div><div class="pomo-stat-value">${focusMinutes}<small>min</small></div></div>
            <div class="pomo-stat"><div class="pomo-stat-kicker">${icon('cal-check', 13)} Sessions</div><div class="pomo-stat-value">${focusToday.length}<small>${focusToday.length === 1 ? 'session' : 'sessions'}</small></div></div>
          </div>
          <p class="pomo-hint">Finished focus sessions log to <strong>${fmtMed(dayDate, { weekday: true, year: true })}</strong>. Each session earns +2 Water Drops.</p>
        </section>
      </div>
    </div>

    <section class="card checkin-card day-checkin" aria-labelledby="dayCheckinTitle">
      <div class="card-head">
        <div>
          <p class="eyebrow-sm">Daily check-in</p>
          <h2 class="card-title" id="dayCheckinTitle">Mood &amp; energy</h2>
        </div>
        ${(state.checkins[dayDate] && (state.checkins[dayDate].mood || state.checkins[dayDate].energy))
          ? `<span class="pill pill-green">${icon('check', 13)} Logged</span>`
          : `<span class="pill">Not logged</span>`}
      </div>
      <div class="day-checkin-grid">
        ${checkinFieldsHtml(dayDate, 'day')}
      </div>
      <div class="checkin-foot">
        ${checkinFootHtml(dayDate)}
      </div>
      ${checkinWeekHtml(dayDate)}
      ${checkinTrendHtml(dayDate)}
    </section>
  </div>`;
}

function openBlockModal(blockId) {
  editModal({
    id: blockId,
    findFn: (id) => dayPlan(dayDate).blocks.find((b) => b.id === id),
    addTitle: 'Add a time block',
    editTitle: 'Edit time block',
    addSubtitle: `Plan a slot for ${fmtMed(dayDate, { weekday: true, year: true })}.`,
    editSubtitle: `Plan a slot for ${fmtMed(dayDate, { weekday: true, year: true })}.`,
    addLabel: 'Add block',
    editLabel: 'Save block',
    body: (_, editing) => `
    <div class="form-field full" style="margin-bottom:14px">
      <label for="blockTitle">Block title</label>
      <input class="input" id="blockTitle" name="title" type="text" maxlength="80" placeholder="e.g. Deep work on project" autofocus required value="${editing ? esc(editing.title) : ''}">
    </div>
    <div class="form-grid" style="margin-bottom:14px">
      <div class="form-field"><label for="blockStart">Start time</label><input class="input" id="blockStart" name="start" type="time" required value="${editing ? editing.start : ''}"></div>
      <div class="form-field"><label for="blockEnd">End time</label><input class="input" id="blockEnd" name="end" type="time" required value="${editing ? editing.end : ''}"></div>
    </div>
    <div class="form-field full">
      <span class="form-label" id="blockToneLabel">Category</span>
      <div class="block-tone-grid" role="radiogroup" aria-labelledby="blockToneLabel">
        ${Object.entries(BLOCK_CATEGORIES).map(([k, v], i) => `<label class="tone-option"><input type="radio" name="category" value="${k}" ${(editing ? editing.category === k : i === 0) ? 'checked' : ''}><span class="tone-tile" style="--tc:${cssColor(v.color)}"><i></i>${v.label}</span></label>`).join('')}
      </div>
    </div>`,
    onSubmit(data, _form, editing) {
      const title = String(data.title || '').trim();
      const start = data.start || '', end = data.end || '';
      if (!title) { setModalError('Enter a title for this time block.'); return false; }
      if (!/^\d{2}:\d{2}$/.test(start) || !/^\d{2}:\d{2}$/.test(end)) { setModalError('Add both a start time and an end time.'); return false; }
      if (end <= start) { setModalError('The end time must be after the start time.'); return false; }
      const category = BLOCK_CATEGORIES[data.category] ? data.category : 'deep';
      if (editing) {
        editing.title = title; editing.start = start; editing.end = end; editing.category = category;
        saveState(); renderView();
        showToast('Time block updated.', 'clock');
        return true;
      }
      const plan = ensurePlan(dayDate);
      plan.blocks.push({ id: uid(), title, start, end, category });
      saveState(); renderView();
      showToast('Time block added.', 'clock');
      return true;
    }
  });
}

function openTaskModal(taskId) {
  editModal({
    id: taskId,
    findFn: (id) => dayPlan(dayDate).tasks.find((t) => t.id === id),
    addTitle: 'Add a priority task',
    editTitle: 'Edit task',
    addSubtitle: `Add it to ${fmtMed(dayDate, { weekday: true, year: true })}. Completing it earns +2 Water Drops.`,
    editSubtitle: `Add it to ${fmtMed(dayDate, { weekday: true, year: true })}. Completing it earns +2 Water Drops.`,
    addLabel: 'Add task',
    editLabel: 'Save task',
    body: (_, editing) => `
    <div class="form-field full" style="margin-bottom:14px">
      <label for="taskText">Task</label>
      <input class="input" id="taskText" name="text" type="text" maxlength="160" placeholder="e.g. Finish history essay outline" autofocus required value="${editing ? esc(editing.text) : ''}">
    </div>
    <div class="form-field full">
      <span class="form-label" id="prioLabel">Priority</span>
      <div class="priority-grid" role="radiogroup" aria-labelledby="prioLabel">
        <label class="priority-option"><input type="radio" name="priority" value="high" ${editing && editing.priority === 'high' ? 'checked' : ''}><span class="priority-tile" style="--pc:var(--coral);--pbg:color-mix(in srgb, var(--coral) 12%, transparent);--pt:var(--coral-strong)"><i></i>High</span></label>
        <label class="priority-option"><input type="radio" name="priority" value="medium" ${!editing || editing.priority === 'medium' ? 'checked' : ''}><span class="priority-tile" style="--pc:var(--amber);--pbg:color-mix(in srgb, var(--amber) 12%, transparent);--pt:var(--amber-strong)"><i></i>Medium</span></label>
        <label class="priority-option"><input type="radio" name="priority" value="low" ${editing && editing.priority === 'low' ? 'checked' : ''}><span class="priority-tile" style="--pc:var(--amber);--pbg:color-mix(in srgb, var(--sky) 11%, transparent);--pt:var(--sky-strong)"><i></i>Low</span></label>
      </div>
    </div>`,
    onSubmit(data, _form, editing) {
      const text = String(data.text || '').trim();
      if (!text) { setModalError('Enter the task.'); return false; }
      const priority = PRIORITIES[data.priority] ? data.priority : 'medium';
      if (editing) {
        editing.text = text; editing.priority = priority;
        saveState(); renderView();
        showToast('Task updated.', 'list');
        return true;
      }
      const plan = ensurePlan(dayDate);
      plan.tasks.push({ id: uid(), text, priority, done: false, createdAt: Date.now() });
      saveState(); renderView();
      showToast('Task added.', 'list');
      return true;
    }
  });
}

function setPomoMode(mode) {
  if (!POMO_MODES[mode]) return;
  pomo.running = false; pomo.endAt = 0; pomo.mode = mode; pomo.remaining = pomoDuration(mode);
  saveTimers();
  renderView();
}
function togglePomo() {
  if (pomo.running) {
    pomo.remaining = Math.max(0, Math.ceil((pomo.endAt - Date.now()) / 1000));
    pomo.running = false; pomo.endAt = 0;
    syncPomoDom();
  } else {
    const total = pomoDuration(pomo.mode);
    if (pomo.remaining <= 0) pomo.remaining = total;
    pomo.running = true;
    pomo.endAt = Date.now() + pomo.remaining * 1000;
    syncPomoDom();
  }
  saveTimers();
}
function resetPomo() {
  pomo.running = false; pomo.endAt = 0; pomo.remaining = pomoDuration(pomo.mode);
  saveTimers();
  syncPomoDom();
}
function completePomodoro() {
  const finishedMode = pomo.mode;
  pomo.running = false; pomo.endAt = 0;
  if (finishedMode === 'focus') {
    const minutes = state.settings.timer.focus;
    const session = { id: uid(), date: dayDate, minutes, ts: Date.now() };
    state.focusSessions.push(session);
    const r = rewardAfterSession(dayDate, `focus:${session.id}`);
    const count = state.focusSessions.filter((s) => s.date === dayDate).length;
    const nextMode = (count > 0 && count % 4 === 0) ? 'long' : 'short';
    pomo.mode = nextMode; pomo.remaining = pomoDuration(nextMode);
    saveTimers();
    saveState(); renderView();
    showRewardToast(`Session complete: ${minutes} min`, r, 'timer');
  } else {
    pomo.mode = 'focus'; pomo.remaining = pomoDuration('focus');
    saveTimers();
    saveState(); renderView();
    showToast('Break complete. Focus timer is ready.', 'timer');
  }
}
function syncPomoDom() {
  if (pomo.running) pomo.remaining = Math.max(0, Math.ceil((pomo.endAt - Date.now()) / 1000));
  const total = Math.max(1, pomoDuration(pomo.mode));
  const rem = Math.max(0, Math.min(pomo.remaining, total));
  const timeEl = $('#pomoTime');
  if (timeEl) {
    timeEl.textContent = fmtClock(rem);
    const ring = $('#pomoRing');
    if (ring) { const C = 2 * Math.PI * 86; ring.setAttribute('stroke-dasharray', C.toFixed(2)); ring.setAttribute('stroke-dashoffset', (C * (1 - (1 - rem / total))).toFixed(2)); }
    const toggle = $('#pomoToggle');
    if (toggle) {
      toggle.classList.toggle('is-running', pomo.running);
      const label = $('#pomoToggleLabel');
      const text = pomo.running ? 'Pause' : rem < total ? 'Resume' : pomo.mode === 'focus' ? 'Start focus' : 'Start break';
      if (label) label.textContent = text;
      toggle.setAttribute('aria-label', pomo.running ? 'Pause timer' : text);
    }
    const card = $('#pomoCard'); if (card) card.classList.toggle('is-running', pomo.running);
    const status = $('#pomoStatus'); if (status) status.textContent = pomo.running ? 'In progress' : rem < total ? 'Paused' : 'Ready';
  }
  const mini = $('#miniTimer');
  const showMini = pomo.running && currentView !== 'day';
  if (mini) {
    mini.hidden = !showMini;
    if (showMini) {
      const mt = $('#miniTimerTime'); if (mt) mt.textContent = fmtClock(rem);
      const mm = $('#miniTimerMode'); if (mm) mm.textContent = POMO_MODES[pomo.mode];
    }
  }
}

/* =========================================================
   Theme switching
   ========================================================= */

function themeSettings() {
  return isObj(state.settings.theme) ? state.settings.theme : { mode: 'system', palette: 'wine' };
}
function resolveScheme(palette, mode) {
  const theme = THEMES[palette] || THEMES.wine;
  if (theme.always) return theme.always;
  if (mode === 'light' || mode === 'dark') return mode;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function applyTheme() {
  const settings = themeSettings();
  const palette = THEMES[settings.palette] ? settings.palette : 'wine';
  const mode = THEME_MODES.includes(settings.mode) ? settings.mode : 'system';
  const scheme = resolveScheme(palette, mode);
  const root = document.documentElement;
  root.dataset.palette = palette;
  root.dataset.scheme = scheme;
  root.style.colorScheme = scheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', (THEME_META[palette] || THEME_META.wine)[scheme] || '#7F011F');
  const cs = document.querySelector('meta[name="color-scheme"]');
  if (cs) cs.setAttribute('content', scheme);
  updateThemeUI();
}
function updateThemeUI() {
  const settings = themeSettings();
  const scheme = resolveScheme(settings.palette, settings.mode);
  const nextLabel = scheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  $$('[data-theme-icon]').forEach((el) => { el.innerHTML = icon(scheme === 'dark' ? 'sun' : 'moon', 19); });
  $$('[data-theme-icon-btn]').forEach((el) => {
    el.innerHTML = icon(scheme === 'dark' ? 'sun' : 'moon', 19);
    el.setAttribute('aria-label', nextLabel);
  });
  $$('[data-theme-label]').forEach((el) => { el.textContent = scheme === 'dark' ? 'Dark' : 'Light'; });
  $$('[data-action="toggle-theme"]').forEach((el) => { el.setAttribute('title', nextLabel); });
}
function setThemeMode(mode) {
  if (!THEME_MODES.includes(mode)) return;
  const settings = themeSettings();
  let palette = THEMES[settings.palette] ? settings.palette : 'wine';
  if (mode === 'light' && THEMES[palette].always === 'dark') palette = 'wine';
  state.settings.theme = { mode, palette };
  saveState();
  applyTheme();
  if (currentView === 'settings') renderView();
}
function setThemePalette(palette) {
  if (!THEMES[palette]) return;
  const settings = themeSettings();
  state.settings.theme = { mode: THEME_MODES.includes(settings.mode) ? settings.mode : 'system', palette };
  saveState();
  applyTheme();
  if (currentView === 'settings') renderView();
}
function toggleTheme() {
  const settings = themeSettings();
  const palette = THEMES[settings.palette] ? settings.palette : 'wine';
  const current = resolveScheme(palette, settings.mode);
  if (current === 'dark') {
    state.settings.theme = { mode: 'light', palette: THEMES[palette].always === 'dark' ? 'wine' : palette };
  } else {
    state.settings.theme = { mode: 'dark', palette };
  }
  saveState();
  applyTheme();
  if (currentView === 'settings') renderView();
}

/* =========================================================
   VIEW 4: Trackers (sport presets + custom trackers)
   ========================================================= */

let activeTrackerId = '';

function trackerById(id) { return state.trackers.find((t) => t.id === id) || null; }
function activeTracker() { return trackerById(activeTrackerId) || state.trackers[0] || null; }
function presetOf(tracker) { return TRACKER_PRESETS[tracker.preset] || null; }
function presetIcon(tracker) { const p = presetOf(tracker); return p ? p.icon : 'sliders'; }

function numIn(v, min, max, def) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n * 100) / 100)) : def;
}
function fmtNum(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return '0';
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}
function parseRepsSets(text) {
  const s = String(text || '').trim();
  const m = s.match(/(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)/);
  if (m) return Number(m[1]) * Number(m[2]);
  if (/^\d+(?:\.\d+)?$/.test(s)) return Number(s);
  return 0;
}
function runningPace(distance, duration) {
  const d = Number(distance), t = Number(duration);
  if (!(d > 0) || !(t > 0)) return 0;
  return Math.round((t / d) * 100) / 100;
}
function fmtPace(paceMin) {
  const p = Number(paceMin);
  if (!Number.isFinite(p) || p <= 0) return '—';
  const totalSec = Math.round(p * 60);
  return `${Math.floor(totalSec / 60)}:${pad2(totalSec % 60)} /km`;
}
function normTableValue(type, v) {
  if (type === 'text') return String(v == null ? '' : v).slice(0, 120).trim();
  if (type === 'rating') return clampInt(v, 1, 10, 5);
  if (type === 'score') return clampInt(v, 0, 999, 0);
  return numIn(v, -1000000, 1000000, 0);
}
function formatTableValue(type, v) {
  if (type === 'rating') return `${clampInt(v, 1, 10, 5)} / 10`;
  if (type === 'number') return fmtNum(v);
  return String(v == null ? '' : v);
}

function normalizeTrackerEntry(preset, raw) {
  const fields = TRACKER_FIELDS[preset] || [];
  const out = { id: safeId(raw.id), ts: Number.isFinite(Number(raw.ts)) ? Number(raw.ts) : Date.now() };
  for (const f of fields) {
    const v = raw[f.key];
    if (f.type === 'date') out[f.key] = inYear(v) ? v : '';
    else if (f.type === 'text') out[f.key] = String(v == null ? '' : v).slice(0, f.maxlength || 70).trim();
    else if (f.type === 'notes') out[f.key] = String(v == null ? '' : v).slice(0, 600);
    else if (f.type === 'select') out[f.key] = (f.options || []).includes(v) ? v : (f.options ? f.options[0] : '');
    else if (f.type === 'rating') out[f.key] = clampInt(v, 1, 10, 6);
    else if (f.type === 'number' || f.type === 'score') {
      const min = f.min != null ? f.min : 0, max = f.max != null ? f.max : 99999;
      out[f.key] = f.type === 'score' ? clampInt(v, min, max, 0) : numIn(v, min, max, 0);
    }
  }
  if (preset === 'running') out.pace = runningPace(out.distance, out.duration);
  return out;
}
function entryIsValid(preset, e) {
  if (!e || !inYear(e.date)) return false;
  if (preset === 'football' || preset === 'cricket' || preset === 'basketball') return !!e.opponent;
  if (preset === 'gym') return !!(e.focus || e.exercise);
  if (preset === 'running') return e.distance > 0 && e.duration > 0;
  return false;
}
function normalizeWidget(raw) {
  if (!isObj(raw) || !['progress', 'counter', 'table'].includes(raw.type)) return null;
  const id = safeId(raw.id);
  if (raw.type === 'progress') {
    const label = String(raw.label || '').slice(0, 60).trim() || 'Progress';
    return {
      id, type: 'progress', label,
      unit: String(raw.unit || '').slice(0, 20).trim(),
      current: numIn(raw.current, 0, 1000000000, 0),
      target: numIn(raw.target, 0.01, 1000000000, 100)
    };
  }
  if (raw.type === 'counter') {
    const label = String(raw.label || '').slice(0, 60).trim() || 'Counter';
    return {
      id, type: 'counter', label,
      value: Math.round(numIn(raw.value, 0, 1000000000, 0)),
      target: Math.round(numIn(raw.target, 0, 1000000000, 0))
    };
  }
  const label = String(raw.label || '').slice(0, 60).trim() || 'Log';
  const fields = (Array.isArray(raw.fields) ? raw.fields : []).filter(isObj).map((f) => {
    const flabel = String(f.label || '').slice(0, 40).trim();
    if (!flabel) return null;
    return { key: '', label: flabel, type: TRACKER_TABLE_TYPES[f.type] ? f.type : 'text' };
  }).filter(Boolean).slice(0, 4);
  fields.forEach((f, i) => { f.key = 'f' + (i + 1); });
  if (!fields.length) return null;
  const entries = (Array.isArray(raw.entries) ? raw.entries : []).filter(isObj).map((e) => {
    if (!inYear(e.date)) return null;
    const values = {};
    for (const f of fields) values[f.key] = normTableValue(f.type, isObj(e.values) ? e.values[f.key] : null);
    return { id: safeId(e.id), date: e.date, values, ts: Number.isFinite(Number(e.ts)) ? Number(e.ts) : Date.now() };
  }).filter(Boolean).slice(0, 5000);
  return { id, type: 'table', label, fields, entries };
}
function normalizeTracker(raw) {
  if (!isObj(raw)) return null;
  const isCustom = raw.preset === 'custom';
  if (!isCustom && !TRACKER_PRESETS[raw.preset]) return null;
  const preset = isCustom ? 'custom' : raw.preset;
  const defaultName = isCustom ? 'Custom Tracker' : TRACKER_PRESETS[preset].name;
  const base = {
    id: safeId(raw.id),
    name: String(raw.name || '').slice(0, 48).trim() || defaultName,
    preset,
    createdAt: inYear(raw.createdAt) ? raw.createdAt : START
  };
  if (isCustom) {
    return { ...base, widgets: (Array.isArray(raw.widgets) ? raw.widgets : []).map(normalizeWidget).filter(Boolean).slice(0, 12) };
  }
  const entries = (Array.isArray(raw.entries) ? raw.entries : []).filter(isObj)
    .map((e) => normalizeTrackerEntry(preset, e))
    .filter((e) => entryIsValid(preset, e)).slice(0, 5000);
  return { ...base, entries };
}

function entryOutcome(e) { return e.ourScore > e.theirScore ? 'w' : e.ourScore === e.theirScore ? 'd' : 'l'; }
function outcomeWord(o) { return o === 'w' ? 'Win' : o === 'd' ? 'Draw' : 'Loss'; }
function ratingClass(r) { return r >= 8 ? 'rating-high' : r >= 6 ? 'rating-mid' : 'rating-low'; }

function kpiCard(kicker, valueHtml, captionHtml, iconName) {
  return `<article class="card kpi-card"><div class="stat-top"><span class="stat-icon">${icon(iconName, 20)}</span><span class="stat-kicker">${esc(kicker)}</span></div><div class="kpi-value">${valueHtml}</div><div class="kpi-caption">${captionHtml}</div></article>`;
}
function trackerStatsHtml(tracker) {
  const entries = tracker.entries || [];
  const n = entries.length;
  if (tracker.preset === 'football') {
    const wins = entries.filter((e) => entryOutcome(e) === 'w').length;
    const draws = entries.filter((e) => entryOutcome(e) === 'd').length;
    const losses = n - wins - draws;
    const winPct = n ? Math.round((wins / n) * 100) : 0;
    const goals = sum(entries, (e) => e.goals);
    const assists = sum(entries, (e) => e.assists);
    const chips = n ? `<span class="record-chip w">W ${wins}</span> <span class="record-chip d">D ${draws}</span> <span class="record-chip l">L ${losses}</span>` : 'W / D / L breakdown appears here.';
    return `<section class="kpi-grid" aria-label="Football summary">
      ${kpiCard('Matches', `${n}`, n ? `${n} match${n === 1 ? '' : 'es'} logged.` : 'No matches logged yet.', 'football')}
      ${kpiCard('Win rate', `${winPct}<span class="kpi-small">%</span>`, chips, 'trophy')}
      ${kpiCard('Goals', `${goals}`, n ? 'Total goals scored.' : 'No goals logged yet.', 'target')}
      ${kpiCard('Assists', `${assists}`, n ? 'Total assists.' : 'No assists logged yet.', 'sparkles')}
    </section>`;
  }
  if (tracker.preset === 'cricket') {
    const wins = entries.filter((e) => e.result === 'Won').length;
    const losses = n - wins;
    const winPct = n ? Math.round((wins / n) * 100) : 0;
    const runs = sum(entries, (e) => e.runs);
    const balls = sum(entries, (e) => e.balls);
    const strikeRate = balls > 0 ? Math.round((runs / balls) * 10000) / 100 : 0;
    const wickets = sum(entries, (e) => e.wickets);
    return `<section class="kpi-grid" aria-label="Cricket summary">
      ${kpiCard('Win rate', `${winPct}<span class="kpi-small">%</span>`, n ? `${wins} won · ${losses} lost` : 'No innings logged yet.', 'trophy')}
      ${kpiCard('Total runs', `${runs}`, n ? 'Runs scored across all innings.' : 'No runs logged yet.', 'target')}
      ${kpiCard('Strike rate', `${fmtNum(strikeRate)}`, balls > 0 ? 'Runs per 100 balls faced.' : 'Log balls faced to see strike rate.', 'bolt')}
      ${kpiCard('Total wickets', `${wickets}`, n ? 'Wickets taken.' : 'No wickets logged yet.', 'cricket')}
    </section>`;
  }
  if (tracker.preset === 'basketball') {
    const wins = entries.filter((e) => entryOutcome(e) === 'w').length;
    const winPct = n ? Math.round((wins / n) * 100) : 0;
    const avg = (key) => (n ? (sum(entries, (e) => e[key]) / n).toFixed(1) : '—');
    return `<section class="kpi-grid" aria-label="Basketball summary">
      ${kpiCard('Win rate', `${winPct}<span class="kpi-small">%</span>`, n ? `${wins} of ${n} game${n === 1 ? '' : 's'} won.` : 'No games logged yet.', 'trophy')}
      ${kpiCard('Points per game', `${avg('points')}`, n ? 'Average points across all games.' : 'No points logged yet.', 'target')}
      ${kpiCard('Rebounds per game', `${avg('rebounds')}`, n ? 'Average rebounds across all games.' : 'No rebounds logged yet.', 'basketball')}
      ${kpiCard('Assists per game', `${avg('assists')}`, n ? 'Average assists across all games.' : 'No assists logged yet.', 'sparkles')}
    </section>`;
  }
  if (tracker.preset === 'gym') {
    const week = getWeekDates(trackingToday());
    const weekly = entries.filter((e) => week.includes(e.date)).length;
    const minutes = sum(entries, (e) => e.duration || 0);
    const volume = sum(entries, (e) => (e.weight || 0) * parseRepsSets(e.reps));
    return `<section class="kpi-grid" aria-label="Gym summary">
      ${kpiCard('Weekly workouts', `${weekly}`, `Workouts logged this week (${fmtShort(week[0])} – ${fmtShort(week[week.length - 1])}).`, 'dumbbell')}
      ${kpiCard('Total minutes', `${fmtNum(minutes)}`, n ? 'Total workout time.' : 'No workout minutes yet.', 'timer')}
      ${kpiCard('Total volume', `${fmtNum(volume)}`, 'Weight × reps across sets.', 'activity')}
      ${kpiCard('Workouts', `${n}`, n ? `${n} session${n === 1 ? '' : 's'} logged.` : 'No workouts logged yet.', 'flame')}
    </section>`;
  }
  const dist = sum(entries, (e) => e.distance || 0);
  const totalMin = sum(entries, (e) => e.duration || 0);
  const avgPace = dist > 0 ? totalMin / dist : 0;
  return `<section class="kpi-grid" aria-label="Running summary">
    ${kpiCard('Total distance', `${fmtNum(Math.round(dist * 100) / 100)}<span class="kpi-small">km</span>`, n ? 'Distance across all runs.' : 'No runs logged yet.', 'run')}
    ${kpiCard('Average pace', `${esc(fmtPace(avgPace))}`, dist > 0 ? 'Total time divided by total distance.' : 'Log a run to see average pace.', 'timer')}
    ${kpiCard('Total time', `${fmtNum(totalMin)}<span class="kpi-small">min</span>`, n ? 'Time spent running.' : 'No minutes logged yet.', 'clock')}
    ${kpiCard('Runs', `${n}`, n ? `${n} run${n === 1 ? '' : 's'} logged.` : 'No runs logged yet.', 'flame')}
  </section>`;
}

function entryTools(trackerId, entryId) {
  return `<span class="row-tools">
    <button type="button" class="icon-btn" data-action="edit-tracker-entry" data-id="${trackerId}" data-entry="${entryId}" aria-label="Edit entry">${icon('pen', 17)}</button>
    <button type="button" class="icon-btn danger" data-action="delete-tracker-entry" data-id="${trackerId}" data-entry="${entryId}" aria-label="Delete entry">${icon('trash', 18)}</button>
  </span>`;
}
function presetEntryHtml(tracker, e) {
  const dateLine = (extra) => `<div class="match-date">${icon('calendar', 13)} ${fmtMed(e.date, { weekday: true, year: true })}${extra ? ` · ${extra}` : ''}</div>`;
  const notes = e.notes ? `<p class="match-notes">${esc(e.notes)}</p>` : '';
  const tools = entryTools(tracker.id, e.id);
  if (tracker.preset === 'football') {
    const o = entryOutcome(e);
    return `<article class="card match-card">
      <div class="match-top">
        <span class="match-result-badge ${o}" title="${outcomeWord(o)}" aria-label="${outcomeWord(o)}">${o.toUpperCase()}</span>
        <div class="match-title"><h3 class="match-opponent">${esc(e.opponent)}</h3>${dateLine()}</div>
        <div class="match-score" aria-label="Our score ${e.ourScore}, their score ${e.theirScore}"><span>${e.ourScore}</span><span class="score-dash">–</span><span>${e.theirScore}</span></div>
        ${tools}
      </div>
      <div class="match-meta">
        <span class="pill pill-sky">${icon('football', 13)} ${plural(e.goals, 'goal')}</span>
        <span class="pill pill-violet">${icon('sparkles', 13)} ${plural(e.assists, 'assist')}</span>
        <span class="pill ${ratingClass(e.rating)}">${icon('star', 13)} ${e.rating} / 10</span>
      </div>${notes}
    </article>`;
  }
  if (tracker.preset === 'cricket') {
    const won = e.result === 'Won';
    const sr = e.balls > 0 ? Math.round((e.runs / e.balls) * 10000) / 100 : 0;
    return `<article class="card match-card">
      <div class="match-top">
        <span class="match-result-badge ${won ? 'w' : 'l'}" title="${won ? 'Won' : 'Lost'}" aria-label="${won ? 'Won' : 'Lost'}">${won ? 'W' : 'L'}</span>
        <div class="match-title"><h3 class="match-opponent">${esc(e.opponent)}</h3>${dateLine()}</div>
        <div class="match-score" aria-label="Runs ${e.runs}, wickets ${e.wickets}"><span>${e.runs}</span><span class="score-dash">/</span><span>${e.wickets}</span></div>
        ${tools}
      </div>
      <div class="match-meta">
        <span class="pill pill-green">${icon('cricket', 13)} ${esc(e.result)}</span>
        <span class="pill pill-sky">${e.runs} runs · ${e.balls} balls</span>
        <span class="pill pill-violet">SR ${fmtNum(sr)}</span>
        <span class="pill pill-amber">${plural(e.wickets, 'wicket')}${e.overs ? ` · ${fmtNum(e.overs)} ov` : ''}</span>
      </div>${notes}
    </article>`;
  }
  if (tracker.preset === 'basketball') {
    const o = entryOutcome(e);
    return `<article class="card match-card">
      <div class="match-top">
        <span class="match-result-badge ${o}" title="${outcomeWord(o)}" aria-label="${outcomeWord(o)}">${o.toUpperCase()}</span>
        <div class="match-title"><h3 class="match-opponent">${esc(e.opponent)}</h3>${dateLine()}</div>
        <div class="match-score" aria-label="Our score ${e.ourScore}, their score ${e.theirScore}"><span>${e.ourScore}</span><span class="score-dash">–</span><span>${e.theirScore}</span></div>
        ${tools}
      </div>
      <div class="match-meta">
        <span class="pill pill-sky">${icon('basketball', 13)} ${plural(e.points, 'point')}</span>
        <span class="pill pill-violet">${plural(e.rebounds, 'rebound')}</span>
        <span class="pill pill-amber">${plural(e.assists, 'assist')}</span>
      </div>${notes}
    </article>`;
  }
  if (tracker.preset === 'gym') {
    return `<article class="card match-card">
      <div class="match-top">
        <span class="match-result-badge w" aria-hidden="true">${icon('dumbbell', 20)}</span>
        <div class="match-title"><h3 class="match-opponent">${esc(e.exercise || e.focus)}</h3>${dateLine(esc(e.focus))}</div>
        ${tools}
      </div>
      <div class="match-meta">
        <span class="pill pill-sky">${icon('dumbbell', 13)} ${e.weight ? `${fmtNum(e.weight)} kg` : 'Bodyweight'}</span>
        <span class="pill pill-violet">${e.reps ? esc(e.reps) : 'No sets logged'}</span>
        <span class="pill pill-amber">${icon('timer', 13)} ${e.duration ? `${fmtNum(e.duration)} min` : 'No time logged'}</span>
      </div>${notes}
    </article>`;
  }
  return `<article class="card match-card">
    <div class="match-top">
      <span class="match-result-badge w" aria-hidden="true">${icon('run', 20)}</span>
      <div class="match-title"><h3 class="match-opponent">${fmtNum(e.distance)} km</h3>${dateLine()}</div>
      ${tools}
    </div>
    <div class="match-meta">
      <span class="pill pill-sky">${icon('timer', 13)} ${fmtNum(e.duration)} min</span>
      <span class="pill pill-violet">${icon('activity', 13)} ${fmtPace(e.pace)}</span>
    </div>${notes}
  </article>`;
}
function trackerEntriesHtml(tracker) {
  const preset = presetOf(tracker);
  const list = [...(tracker.entries || [])].sort((a, b) => b.date.localeCompare(a.date) || b.ts - a.ts);
  if (!list.length) {
    return `<section class="card empty-state tracker-empty">
      <div class="empty-art tracker-empty-art" aria-hidden="true">${icon(preset.icon, 44)}</div>
      <h2>No ${esc(preset.entryNoun)} logged yet</h2>
      <p>Add your first ${esc(preset.entryNoun)} to see ${esc(preset.name)} totals calculated automatically.</p>
      <button class="btn btn-primary btn-lg" type="button" data-action="tracker-add-entry" data-id="${tracker.id}">${icon('plus', 18)} Log ${esc(preset.entryNoun)}</button>
    </section>`;
  }
  return `<div class="match-section-head"><div><h2>${esc(preset.name)} log</h2><p>${plural(list.length, 'entry', 'entries')} logged · newest first</p></div></div>
    <section class="match-list" aria-label="${esc(preset.name)} log">${list.map((e) => presetEntryHtml(tracker, e)).join('')}</section>`;
}

function widgetHtml(tracker, w) {
  const tid = tracker.id, wid = w.id;
  const removeBtn = `<button type="button" class="icon-btn sm danger" data-action="tracker-widget-delete" data-id="${tid}" data-widget="${wid}" aria-label="Remove ${esc(w.label)}">${icon('trash', 16)}</button>`;
  const editBtn = w.type === 'table' ? '' : `<button type="button" class="icon-btn sm" data-action="tracker-widget-edit" data-id="${tid}" data-widget="${wid}" aria-label="Edit ${esc(w.label)}">${icon('pen', 15)}</button>`;
  if (w.type === 'progress') {
    const pct = w.target > 0 ? Math.min(100, Math.max(0, Math.round((w.current / w.target) * 100))) : 0;
    const unit = w.unit ? ` ${esc(w.unit)}` : '';
    return `<article class="card tracker-widget">
      <div class="tracker-widget-head">
        <div><h3 class="tracker-widget-title">${esc(w.label)}</h3><p class="tracker-widget-meta">${fmtNum(w.current)} / ${fmtNum(w.target)}${unit} · ${pct}%</p></div>
        <span class="row-tools">
          <button type="button" class="icon-btn sm" data-action="tracker-widget-step" data-id="${tid}" data-widget="${wid}" data-delta="-1" aria-label="Decrease ${esc(w.label)}">${icon('minus', 15)}</button>
          <button type="button" class="icon-btn sm" data-action="tracker-widget-step" data-id="${tid}" data-widget="${wid}" data-delta="1" aria-label="Increase ${esc(w.label)}">${icon('plus', 15)}</button>
          ${editBtn}${removeBtn}
        </span>
      </div>
      <div class="progress progress-lg" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(w.label)} progress"><span style="width:${pct}%"></span></div>
    </article>`;
  }
  if (w.type === 'counter') {
    const pct = w.target > 0 ? Math.min(100, Math.round((w.value / w.target) * 100)) : 0;
    return `<article class="card tracker-widget">
      <div class="tracker-widget-head">
        <div><h3 class="tracker-widget-title">${esc(w.label)}</h3><p class="tracker-widget-meta">${w.target > 0 ? `Goal: ${w.target} · ${pct}%` : 'No goal target set.'}</p></div>
        <span class="row-tools">${editBtn}${removeBtn}</span>
      </div>
      <div class="tracker-counter">
        <button type="button" class="btn btn-secondary btn-sm" data-action="tracker-widget-step" data-id="${tid}" data-widget="${wid}" data-delta="1">${icon('plus', 15)} +1</button>
        <div class="tracker-counter-value" aria-live="polite">${w.value}${w.target > 0 ? `<small> / ${w.target}</small>` : ''}</div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="tracker-widget-step" data-id="${tid}" data-widget="${wid}" data-delta="-1" ${w.value <= 0 ? 'disabled' : ''}>${icon('minus', 15)} -1</button>
      </div>
      ${w.target > 0 ? `<div class="progress progress-lg" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(w.label)} goal progress"><span style="width:${pct}%"></span></div>` : ''}
    </article>`;
  }
  const rows = [...(w.entries || [])].sort((a, b) => b.date.localeCompare(a.date) || b.ts - a.ts);
  return `<article class="card tracker-widget">
    <div class="tracker-widget-head">
      <div><h3 class="tracker-widget-title">${esc(w.label)}</h3><p class="tracker-widget-meta">${plural(rows.length, 'entry', 'entries')} · date log</p></div>
      <span class="row-tools">
        <button type="button" class="btn btn-secondary btn-sm" data-action="tracker-table-add" data-id="${tid}" data-widget="${wid}">${icon('plus', 14)} Add row</button>
        ${removeBtn}
      </span>
    </div>
    ${rows.length ? `<div class="tracker-table-wrap"><table class="tracker-table">
      <thead><tr><th scope="col">Date</th>${w.fields.map((f) => `<th scope="col">${esc(f.label)}</th>`).join('')}<th scope="col">Actions</th></tr></thead>
      <tbody>${rows.map((row) => `<tr>
        <td class="tracker-table-date">${fmtMed(row.date, { year: true })}</td>
        ${w.fields.map((f) => `<td>${esc(formatTableValue(f.type, row.values[f.key]))}</td>`).join('')}
        <td class="tracker-table-actions"><span class="row-tools">
          <button type="button" class="icon-btn sm" data-action="tracker-table-edit" data-id="${tid}" data-widget="${wid}" data-entry="${row.id}" aria-label="Edit entry from ${fmtMed(row.date, { year: true })}">${icon('pen', 15)}</button>
          <button type="button" class="icon-btn sm danger" data-action="tracker-table-delete" data-id="${tid}" data-widget="${wid}" data-entry="${row.id}" aria-label="Delete entry from ${fmtMed(row.date, { year: true })}">${icon('trash', 16)}</button>
        </span></td>
      </tr>`).join('')}</tbody>
    </table></div>` : '<p class="tracker-empty-note">No rows yet. Add a dated row to fill this table.</p>'}
  </article>`;
}
function customWidgetsHtml(tracker) {
  const widgets = tracker.widgets || [];
  if (!widgets.length) {
    return `<section class="card empty-state tracker-empty">
      <div class="empty-art tracker-empty-art" aria-hidden="true">${icon('sliders', 44)}</div>
      <h2>No components yet</h2>
      <p>Add a progress bar, a counter, or a date log table to start using this tracker.</p>
    </section>`;
  }
  return `<section class="tracker-widget-list" aria-label="${esc(tracker.name)} components">${widgets.map((w) => widgetHtml(tracker, w)).join('')}</section>`;
}

function renderTrackers() {
  const tracker = activeTracker();
  if (tracker) activeTrackerId = tracker.id;
  const head = `<header class="page-head">
    <div class="page-head-copy">
      <p class="eyebrow">Trackers</p>
      <h1>${tracker ? esc(tracker.name) : 'Trackers'}</h1>
      <p class="lead">Track any sport, hobby, or goal. Pick a preset or build a blank custom tracker with progress bars, counters, and date logs.</p>
    </div>
    <div class="head-actions">
      <button class="btn btn-primary" type="button" data-action="open-add-tracker">${icon('plus', 17)} New Tracker</button>
    </div>
  </header>`;

  if (!state.trackers.length) {
    return `<div class="view">${head}
      <section class="card empty-state tracker-empty">
        <div class="empty-art tracker-empty-art" aria-hidden="true">${icon('trackers', 52)}</div>
        <h2>No trackers yet</h2>
        <p>Create a Football, Cricket, Basketball, Gym, or Running tracker from a preset. Or build a custom tracker for anything else.</p>
        <button class="btn btn-primary btn-lg" type="button" data-action="open-add-tracker">${icon('plus', 18)} New Tracker</button>
      </section>
    </div>`;
  }

  const tabs = `<div class="tracker-bar" role="tablist" aria-label="Your trackers">
    ${state.trackers.map((t) => `<button type="button" role="tab" class="tracker-tab${t.id === tracker.id ? ' is-active' : ''}" data-action="tracker-select" data-id="${t.id}" aria-selected="${t.id === tracker.id}">${icon(presetIcon(t), 16)}<span>${esc(t.name)}</span></button>`).join('')}
  </div>`;
  const preset = presetOf(tracker);
  const subtitle = preset ? preset.desc : 'Custom tracker with your own components.';
  const actions = preset
    ? `<button class="btn btn-primary" type="button" data-action="tracker-add-entry" data-id="${tracker.id}">${icon('plus', 17)} Log ${esc(preset.entryNoun)}</button>`
    : `<button class="btn btn-secondary btn-sm" type="button" data-action="tracker-add-widget" data-id="${tracker.id}" data-type="progress">${icon('plus', 14)} Progress bar</button>
       <button class="btn btn-secondary btn-sm" type="button" data-action="tracker-add-widget" data-id="${tracker.id}" data-type="counter">${icon('plus', 14)} Counter</button>
       <button class="btn btn-secondary btn-sm" type="button" data-action="tracker-add-widget" data-id="${tracker.id}" data-type="table">${icon('plus', 14)} Date log</button>`;
  const detailHead = `<section class="card tracker-head-card">
    <div class="tracker-head-main">
      <span class="tracker-head-ico">${icon(presetIcon(tracker), 22)}</span>
      <div class="tracker-head-copy">
        <p class="eyebrow-sm">${preset ? esc(preset.label) : 'Custom tracker'}</p>
        <h2 class="tracker-head-title">${esc(tracker.name)}</h2>
        <p class="card-sub">${esc(subtitle)}</p>
      </div>
      <span class="row-tools">
        <button type="button" class="icon-btn" data-action="rename-tracker" data-id="${tracker.id}" aria-label="Rename tracker ${esc(tracker.name)}">${icon('pen', 17)}</button>
        <button type="button" class="icon-btn danger" data-action="delete-tracker" data-id="${tracker.id}" aria-label="Delete tracker ${esc(tracker.name)}">${icon('trash', 18)}</button>
      </span>
    </div>
    <div class="tracker-head-actions">${actions}</div>
  </section>`;
  const body = preset ? `${trackerStatsHtml(tracker)}${trackerEntriesHtml(tracker)}` : customWidgetsHtml(tracker);
  return `<div class="view">${head}${tabs}${detailHead}${body}</div>`;
}

/* ---------- Tracker modals ---------- */

function syncTrackerBuilder(preset) {
  const builder = $('[data-tracker-builder]');
  if (!builder) return;
  builder.hidden = preset !== 'custom';
  const nameInput = $('#trackerName');
  if (!nameInput) return;
  const defaults = ['', ...Object.values(TRACKER_PRESETS).map((p) => p.name)];
  if (defaults.includes(nameInput.value.trim())) {
    nameInput.value = preset === 'custom' ? '' : (TRACKER_PRESETS[preset] ? TRACKER_PRESETS[preset].name : '');
  }
}

function tableFieldInputsHtml(prefix, names) {
  return [1, 2, 3, 4].map((n) => `<div class="form-field"><label for="${prefix}Field${n}Label">Field ${n} <span class="optional">optional</span></label><div class="builder-field-row"><input class="input" id="${prefix}Field${n}Label" name="${names ? `tbField${n}Label` : `tbf${n}Label`}" type="text" maxlength="40" placeholder="Field name"><select class="input" name="${names ? `tbField${n}Type` : `tbf${n}Type`}" aria-label="Field ${n} type"><option value="text">Text</option><option value="number">Number</option><option value="score">Score</option><option value="rating">Rating 1–10</option></select></div></div>`).join('');
}

function openTrackerModal() {
  openModal({
    title: 'New tracker',
    subtitle: 'Pick a sport preset or build a blank custom tracker.',
    submitLabel: 'Create tracker',
    size: 'lg',
    body: `
    <div class="form-field full" style="margin-bottom:14px">
      <span class="form-label" id="trackerPresetLabel">Preset</span>
      <div class="preset-grid" role="radiogroup" aria-labelledby="trackerPresetLabel">
        ${Object.entries(TRACKER_PRESETS).map(([key, p], i) => `<label class="preset-option"><input type="radio" name="trackerPreset" value="${key}" ${i === 0 ? 'checked' : ''}><span class="preset-tile"><span class="preset-ico">${icon(p.icon, 19)}</span><span class="preset-copy"><strong>${esc(p.label)}</strong><span>${esc(p.desc)}</span></span></span></label>`).join('')}
        <label class="preset-option"><input type="radio" name="trackerPreset" value="custom"><span class="preset-tile"><span class="preset-ico">${icon('sliders', 19)}</span><span class="preset-copy"><strong>Blank Custom Tracker</strong><span>Build your own with progress bars, counters, and date logs.</span></span></span></label>
      </div>
    </div>
    <div class="form-field full"><label for="trackerName">Tracker name</label><input class="input" id="trackerName" name="name" type="text" maxlength="48" placeholder="Name your tracker" value="${esc(TRACKER_PRESETS.football.name)}" autofocus required></div>
    <div class="tracker-builder" data-tracker-builder hidden>
      <p class="builder-title">Components</p>
      <p class="builder-hint">Choose one or more components. Leave a component unchecked to skip it.</p>
      <div class="builder-block">
        <label class="builder-check"><input type="checkbox" name="pbOn" value="on"> <span>Percentage Progress Bar</span></label>
        <p class="builder-desc">Track progress toward a goal, like book pages read, savings, or project completion.</p>
        <div class="builder-fields">
          <div class="form-field"><label for="pbLabel">Label</label><input class="input" id="pbLabel" name="pbLabel" type="text" maxlength="60" placeholder="e.g. Book pages read"></div>
          <div class="form-field"><label for="pbUnit">Unit <span class="optional">optional</span></label><input class="input" id="pbUnit" name="pbUnit" type="text" maxlength="20" placeholder="e.g. pages"></div>
          <div class="form-field"><label for="pbCurrent">Starting value</label><input class="input" id="pbCurrent" name="pbCurrent" type="number" min="0" step="any" inputmode="decimal" placeholder="0"></div>
          <div class="form-field"><label for="pbTarget">Target</label><input class="input" id="pbTarget" name="pbTarget" type="number" min="0.01" step="any" inputmode="decimal" placeholder="300"></div>
        </div>
      </div>
      <div class="builder-block">
        <label class="builder-check"><input type="checkbox" name="ctOn" value="on"> <span>Counter / Tally</span></label>
        <p class="builder-desc">A +1 / -1 daily counter with an optional goal target.</p>
        <div class="builder-fields">
          <div class="form-field"><label for="ctLabel">Label</label><input class="input" id="ctLabel" name="ctLabel" type="text" maxlength="60" placeholder="e.g. Glasses of water"></div>
          <div class="form-field"><label for="ctValue">Starting value</label><input class="input" id="ctValue" name="ctValue" type="number" min="0" step="1" inputmode="numeric" placeholder="0"></div>
          <div class="form-field"><label for="ctTarget">Goal target <span class="optional">optional</span></label><input class="input" id="ctTarget" name="ctTarget" type="number" min="0" step="1" inputmode="numeric" placeholder="e.g. 8"></div>
        </div>
      </div>
      <div class="builder-block">
        <label class="builder-check"><input type="checkbox" name="tbOn" value="on"> <span>Date Log Table</span></label>
        <p class="builder-desc">Log dated entries with up to 4 custom fields (Text, Number, Score, or Rating 1–10).</p>
        <div class="builder-fields">
          <div class="form-field"><label for="tbLabel">Table name</label><input class="input" id="tbLabel" name="tbLabel" type="text" maxlength="60" placeholder="e.g. Reading log"></div>
          ${tableFieldInputsHtml('tb', true)}
        </div>
      </div>
    </div>`,
    onSubmit(data) {
      const preset = String(data.trackerPreset || '');
      const name = String(data.name || '').trim();
      if (!name) { setModalError('Give the tracker a name.'); return false; }
      if (state.trackers.some((t) => t.name.toLowerCase() === name.toLowerCase())) { setModalError('You already have a tracker with that name.'); return false; }
      if (preset === 'custom') {
        const widgets = [];
        if (data.pbOn === 'on') {
          const label = String(data.pbLabel || '').trim();
          const target = Number(data.pbTarget);
          const current = String(data.pbCurrent || '').trim() === '' ? 0 : Number(data.pbCurrent);
          if (!label) { setModalError('Add a label for the progress bar.'); return false; }
          if (!Number.isFinite(target) || target <= 0) { setModalError('Enter a progress target greater than 0.'); return false; }
          if (!Number.isFinite(current) || current < 0) { setModalError('Enter a starting value of 0 or more.'); return false; }
          widgets.push({ id: uid(), type: 'progress', label: label.slice(0, 60), unit: String(data.pbUnit || '').trim().slice(0, 20), current: Math.round(current * 100) / 100, target: Math.round(target * 100) / 100 });
        }
        if (data.ctOn === 'on') {
          const label = String(data.ctLabel || '').trim();
          const value = String(data.ctValue || '').trim() === '' ? 0 : Number(data.ctValue);
          const target = String(data.ctTarget || '').trim() === '' ? 0 : Number(data.ctTarget);
          if (!label) { setModalError('Add a label for the counter.'); return false; }
          if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) { setModalError('Counter starting value must be a whole number of 0 or more.'); return false; }
          if (!Number.isFinite(target) || target < 0 || !Number.isInteger(target)) { setModalError('Counter goal target must be a whole number of 0 or more.'); return false; }
          widgets.push({ id: uid(), type: 'counter', label: label.slice(0, 60), value, target });
        }
        if (data.tbOn === 'on') {
          const label = String(data.tbLabel || '').trim() || 'Log';
          const fields = [];
          for (let i = 1; i <= 4; i++) {
            const fl = String(data['tbField' + i + 'Label'] || '').trim();
            if (!fl) continue;
            const ft = TRACKER_TABLE_TYPES[data['tbField' + i + 'Type']] ? data['tbField' + i + 'Type'] : 'text';
            fields.push({ key: 'f' + (fields.length + 1), label: fl.slice(0, 40), type: ft });
          }
          if (!fields.length) { setModalError('Add at least one field for the date log table.'); return false; }
          widgets.push({ id: uid(), type: 'table', label: label.slice(0, 60), fields, entries: [] });
        }
        if (!widgets.length) { setModalError('Choose at least one component for your custom tracker.'); return false; }
        const tracker = { id: uid(), name, preset: 'custom', createdAt: trackingToday(), widgets };
        state.trackers.push(tracker);
        activeTrackerId = tracker.id;
        saveState(); renderView();
        showToast(`Tracker created: ${name}`, 'trackers');
        return true;
      }
      if (!TRACKER_PRESETS[preset]) { setModalError('Choose a tracker preset.'); return false; }
      const tracker = { id: uid(), name, preset, createdAt: trackingToday(), entries: [] };
      state.trackers.push(tracker);
      activeTrackerId = tracker.id;
      saveState(); renderView();
      showToast(`Tracker created: ${name}`, presetIcon(tracker));
      return true;
    }
  });
  syncTrackerBuilder('football');
}

function entryFieldHtml(f, editing) {
  const id = `entry_${f.key}`;
  if (f.type === 'date') {
    return `<div class="form-field"><label for="${id}">${esc(f.label)}</label><input class="input" id="${id}" name="${f.key}" type="date" min="${START}" max="${END}" value="${editing ? esc(editing.date) : trackingToday()}" required></div>`;
  }
  if (f.type === 'notes') {
    return `<div class="form-field full"><label for="${id}">${esc(f.label)} <span class="optional">optional</span></label><textarea class="textarea" id="${id}" name="${f.key}" maxlength="${f.maxlength || 600}" placeholder="${esc(f.placeholder || '')}">${editing ? esc(editing.notes) : ''}</textarea></div>`;
  }
  if (f.type === 'select') {
    return `<div class="form-field"><label for="${id}">${esc(f.label)}</label><select class="input" id="${id}" name="${f.key}" required>${(f.options || []).map((o) => `<option value="${esc(o)}"${editing && editing[f.key] === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`;
  }
  if (f.type === 'rating') {
    const rating = editing && Number.isInteger(editing.rating) ? editing.rating : 5;
    return `<div class="form-field full"><label for="${id}">${esc(f.label)}</label><div class="stage-row"><input class="range" id="${id}" name="${f.key}" type="range" min="1" max="10" step="1" value="${rating}" data-range="entry-rating" style="--pct:${((rating - 1) / 9) * 100}%" aria-describedby="${id}Value"><span class="stage-value" id="${id}Value" style="font-size:20px">${rating}</span></div></div>`;
  }
  if (f.type === 'pace') {
    const pace = editing && editing.pace ? fmtPace(editing.pace) : 'Calculated on save';
    return `<div class="form-field"><span class="form-label">${esc(f.label)}</span><div class="input readonly-value" aria-live="polite">${esc(pace)}</div><p class="field-hint">Calculated from distance and duration.</p></div>`;
  }
  const min = f.min != null ? f.min : 0;
  const max = f.max != null ? f.max : 99999;
  const attrs = [
    `min="${min}"`, `max="${max}"`, `step="${f.step || 1}"`,
    (f.type === 'score' || f.step === 1) ? 'inputmode="numeric"' : 'inputmode="decimal"',
    editing ? `value="${esc(editing[f.key])}"` : '',
    f.required ? 'required' : '',
    f.placeholder ? `placeholder="${esc(f.placeholder)}"` : 'placeholder="0"'
  ].filter(Boolean).join(' ');
  return `<div class="form-field"><label for="${id}">${esc(f.label)}${f.required ? '' : ' <span class="optional">optional</span>'}</label><input class="input" id="${id}" name="${f.key}" type="number" ${attrs}></div>`;
}

function openEntryModal(trackerId, entryId) {
  const tracker = trackerById(trackerId);
  if (!tracker) return;
  const preset = presetOf(tracker);
  if (!preset) return;
  const fields = TRACKER_FIELDS[tracker.preset] || [];
  editModal({
    id: entryId,
    findFn: (id) => tracker.entries.find((e) => e.id === id),
    addTitle: `Log ${preset.entryNoun}`,
    editTitle: `Edit ${preset.entryNoun}`,
    addSubtitle: 'Enter your details. Totals and averages are calculated automatically.',
    editSubtitle: 'Change any detail. Totals update automatically.',
    addLabel: `Save ${preset.entryNoun}`,
    editLabel: 'Save changes',
    body: (_, editing) => `<div class="form-grid">${fields.map((f) => entryFieldHtml(f, editing)).join('')}</div>`,
    onSubmit(data, _form, editing) {
      const entry = { id: editing ? editing.id : uid(), ts: editing ? editing.ts : Date.now() };
      for (const f of fields) {
        const raw = data[f.key];
        if (f.type === 'date') {
          if (!isDateStr(raw) || !inYear(raw)) { setModalError('Choose a date in 2027.'); return false; }
          entry.date = raw;
        } else if (f.type === 'text') {
          const v = String(raw == null ? '' : raw).trim().slice(0, f.maxlength || 70);
          if (f.required && !v) { setModalError(`Add ${f.label.toLowerCase()}.`); return false; }
          entry[f.key] = v;
        } else if (f.type === 'notes') {
          entry[f.key] = String(raw == null ? '' : raw).trim().slice(0, f.maxlength || 600);
        } else if (f.type === 'select') {
          if (!(f.options || []).includes(raw)) { setModalError(`Choose ${f.label.toLowerCase()}.`); return false; }
          entry[f.key] = raw;
        } else if (f.type === 'rating') {
          const v = Number(raw);
          if (!Number.isInteger(v) || v < 1 || v > 10) { setModalError('Rating must be a whole number from 1 to 10.'); return false; }
          entry[f.key] = v;
        } else if (f.type === 'number' || f.type === 'score') {
          const s = String(raw == null ? '' : raw).trim();
          if (s === '') {
            if (f.required) { setModalError(`Enter ${f.label.toLowerCase()}.`); return false; }
            entry[f.key] = 0; continue;
          }
          if (!/^-?\d+(\.\d+)?$/.test(s)) { setModalError(`${f.label} must be a number.`); return false; }
          const v = Number(s);
          const min = f.min != null ? f.min : 0, max = f.max != null ? f.max : 99999;
          if (v < min || v > max) { setModalError(`${f.label} must be from ${min} to ${max}.`); return false; }
          if (f.type === 'score' && !Number.isInteger(v)) { setModalError(`${f.label} must be a whole number.`); return false; }
          entry[f.key] = Math.round(v * 100) / 100;
        }
      }
      if (tracker.preset === 'running') entry.pace = runningPace(entry.distance, entry.duration);
      if (editing) Object.assign(editing, entry);
      else tracker.entries.push(entry);
      saveState(); renderView();
      showToast(editing ? 'Entry updated.' : 'Entry logged.', preset.icon);
      return true;
    }
  });
}

function openRenameTrackerModal(trackerId) {
  const tracker = trackerById(trackerId);
  if (!tracker) return;
  openModal({
    title: 'Rename tracker',
    submitLabel: 'Save name',
    body: `<div class="form-field full"><label for="renameTrackerInput">Tracker name</label><input class="input" id="renameTrackerInput" name="name" type="text" maxlength="48" required autofocus value="${esc(tracker.name)}"></div>`,
    onSubmit(data) {
      const name = String(data.name || '').trim();
      if (!name) { setModalError('Give the tracker a name.'); return false; }
      if (state.trackers.some((t) => t.id !== tracker.id && t.name.toLowerCase() === name.toLowerCase())) { setModalError('You already have a tracker with that name.'); return false; }
      tracker.name = name;
      saveState(); renderView();
      showToast('Tracker renamed.', presetIcon(tracker));
      return true;
    }
  });
}

function openWidgetModal(trackerId, type, widgetId) {
  const tracker = trackerById(trackerId);
  if (!tracker || tracker.preset !== 'custom') return;
  const editing = widgetId ? tracker.widgets.find((w) => w.id === widgetId) : null;
  const wtype = editing ? editing.type : type;
  if (wtype === 'progress') {
    openModal({
      title: editing ? 'Edit progress bar' : 'Add progress bar',
      subtitle: 'Current value and target drive the live progress bar.',
      submitLabel: editing ? 'Save changes' : 'Add progress bar',
      body: `<div class="form-grid">
        <div class="form-field full"><label for="wpLabel">Label</label><input class="input" id="wpLabel" name="label" type="text" maxlength="60" required autofocus placeholder="e.g. Book pages read" value="${editing ? esc(editing.label) : ''}"></div>
        <div class="form-field"><label for="wpUnit">Unit <span class="optional">optional</span></label><input class="input" id="wpUnit" name="unit" type="text" maxlength="20" placeholder="e.g. pages" value="${editing ? esc(editing.unit) : ''}"></div>
        <div class="form-field"><label for="wpCurrent">Current value</label><input class="input" id="wpCurrent" name="current" type="number" min="0" step="any" inputmode="decimal" required value="${editing ? esc(editing.current) : 0}"></div>
        <div class="form-field"><label for="wpTarget">Target</label><input class="input" id="wpTarget" name="target" type="number" min="0.01" step="any" inputmode="decimal" required placeholder="300" value="${editing ? esc(editing.target) : ''}"></div>
      </div>`,
      onSubmit(data) {
        const label = String(data.label || '').trim();
        const current = Number(data.current), target = Number(data.target);
        if (!label) { setModalError('Add a label for the progress bar.'); return false; }
        if (!Number.isFinite(current) || current < 0) { setModalError('Current value must be 0 or more.'); return false; }
        if (!Number.isFinite(target) || target <= 0) { setModalError('Target must be greater than 0.'); return false; }
        const values = { label: label.slice(0, 60), unit: String(data.unit || '').trim().slice(0, 20), current: Math.round(current * 100) / 100, target: Math.round(target * 100) / 100 };
        if (editing) Object.assign(editing, values);
        else tracker.widgets.push({ id: uid(), type: 'progress', ...values });
        saveState(); renderView();
        showToast(editing ? 'Progress bar updated.' : 'Progress bar added.', 'target');
        return true;
      }
    });
    return;
  }
  if (wtype === 'counter') {
    openModal({
      title: editing ? 'Edit counter' : 'Add counter',
      subtitle: 'Use +1 and -1 to update the tally. Set a goal target to show progress.',
      submitLabel: editing ? 'Save changes' : 'Add counter',
      body: `<div class="form-grid">
        <div class="form-field full"><label for="wcLabel">Label</label><input class="input" id="wcLabel" name="label" type="text" maxlength="60" required autofocus placeholder="e.g. Glasses of water" value="${editing ? esc(editing.label) : ''}"></div>
        <div class="form-field"><label for="wcValue">Current value</label><input class="input" id="wcValue" name="value" type="number" min="0" step="1" inputmode="numeric" required value="${editing ? esc(editing.value) : 0}"></div>
        <div class="form-field"><label for="wcTarget">Goal target <span class="optional">optional</span></label><input class="input" id="wcTarget" name="target" type="number" min="0" step="1" inputmode="numeric" placeholder="0 = no goal" value="${editing ? esc(editing.target) : ''}"></div>
      </div>`,
      onSubmit(data) {
        const label = String(data.label || '').trim();
        const value = Number(data.value), target = String(data.target || '').trim() === '' ? 0 : Number(data.target);
        if (!label) { setModalError('Add a label for the counter.'); return false; }
        if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) { setModalError('Current value must be a whole number of 0 or more.'); return false; }
        if (!Number.isFinite(target) || target < 0 || !Number.isInteger(target)) { setModalError('Goal target must be a whole number of 0 or more.'); return false; }
        const values = { label: label.slice(0, 60), value, target };
        if (editing) Object.assign(editing, values);
        else tracker.widgets.push({ id: uid(), type: 'counter', ...values });
        saveState(); renderView();
        showToast(editing ? 'Counter updated.' : 'Counter added.', 'activity');
        return true;
      }
    });
    return;
  }
  if (wtype === 'table') {
    openModal({
      title: 'Add date log table',
      subtitle: 'Pick a name and up to 4 custom fields. Each field can be Text, Number, Score, or Rating 1–10.',
      submitLabel: 'Add date log',
      body: `<div class="form-grid">
        <div class="form-field full"><label for="wtLabel">Table name</label><input class="input" id="wtLabel" name="label" type="text" maxlength="60" placeholder="e.g. Reading log" autofocus required></div>
        ${tableFieldInputsHtml('tbf', false)}
      </div>`,
      onSubmit(data) {
        const label = String(data.label || '').trim();
        if (!label) { setModalError('Give the table a name.'); return false; }
        const fields = [];
        for (let i = 1; i <= 4; i++) {
          const fl = String(data['tbf' + i + 'Label'] || '').trim();
          if (!fl) continue;
          const ft = TRACKER_TABLE_TYPES[data['tbf' + i + 'Type']] ? data['tbf' + i + 'Type'] : 'text';
          fields.push({ key: 'f' + (fields.length + 1), label: fl.slice(0, 40), type: ft });
        }
        if (!fields.length) { setModalError('Add at least one field for the date log table.'); return false; }
        tracker.widgets.push({ id: uid(), type: 'table', label: label.slice(0, 60), fields, entries: [] });
        saveState(); renderView();
        showToast('Date log table added.', 'list');
        return true;
      }
    });
  }
}

function tableValueInputHtml(f, editing) {
  const id = `row_${f.key}`;
  const val = editing && isObj(editing.values) ? editing.values[f.key] : '';
  const common = `class="input" id="${id}" name="v_${f.key}" required value="${editing ? esc(val) : ''}"`;
  if (f.type === 'text') return `<div class="form-field"><label for="${id}">${esc(f.label)}</label><input ${common} type="text" maxlength="120"></div>`;
  if (f.type === 'rating') return `<div class="form-field"><label for="${id}">${esc(f.label)} (1–10)</label><input ${common} type="number" min="1" max="10" step="1" inputmode="numeric"></div>`;
  if (f.type === 'score') return `<div class="form-field"><label for="${id}">${esc(f.label)}</label><input ${common} type="number" min="0" max="999" step="1" inputmode="numeric"></div>`;
  return `<div class="form-field"><label for="${id}">${esc(f.label)}</label><input ${common} type="number" step="any" inputmode="decimal" placeholder="0"></div>`;
}

function openTableRowModal(trackerId, widgetId, entryId) {
  const tracker = trackerById(trackerId);
  if (!tracker || tracker.preset !== 'custom') return;
  const widget = tracker.widgets.find((w) => w.id === widgetId);
  if (!widget || widget.type !== 'table') return;
  const editing = entryId ? widget.entries.find((e) => e.id === entryId) : null;
  openModal({
    title: editing ? `Edit ${widget.label} entry` : `Add to ${widget.label}`,
    submitLabel: editing ? 'Save changes' : 'Add entry',
    body: `<div class="form-grid">
      <div class="form-field"><label for="rowDate">Date</label><input class="input" id="rowDate" name="date" type="date" min="${START}" max="${END}" value="${editing ? esc(editing.date) : trackingToday()}" required></div>
      ${widget.fields.map((f) => tableValueInputHtml(f, editing)).join('')}
    </div>`,
    onSubmit(data) {
      if (!isDateStr(data.date) || !inYear(data.date)) { setModalError('Choose a date in 2027.'); return false; }
      const values = {};
      for (const f of widget.fields) {
        const raw = data['v_' + f.key];
        if (f.type === 'text') {
          const v = String(raw == null ? '' : raw).trim().slice(0, 120);
          if (!v) { setModalError(`Enter ${f.label.toLowerCase()}.`); return false; }
          values[f.key] = v;
        } else {
          const s = String(raw == null ? '' : raw).trim();
          if (s === '' || !/^-?\d+(\.\d+)?$/.test(s)) { setModalError(`${f.label} must be a number.`); return false; }
          const v = Number(s);
          if (f.type === 'rating' && (!Number.isInteger(v) || v < 1 || v > 10)) { setModalError(`${f.label} must be a whole number from 1 to 10.`); return false; }
          if (f.type === 'score' && (!Number.isInteger(v) || v < 0 || v > 999)) { setModalError(`${f.label} must be a whole number from 0 to 999.`); return false; }
          if (f.type === 'number' && (v < -1000000 || v > 1000000)) { setModalError(`${f.label} is out of range.`); return false; }
          values[f.key] = Math.round(v * 100) / 100;
        }
      }
      if (editing) { editing.date = data.date; editing.values = values; }
      else widget.entries.push({ id: uid(), date: data.date, values, ts: Date.now() });
      saveState(); renderView();
      showToast(editing ? 'Entry updated.' : 'Entry added.', 'list');
      return true;
    }
  });
}

/* =========================================================
   VIEW 5: Student Hub
   ========================================================= */

function allSubjects() {
  const seen = new Map();
  for (const e of state.exams) if (!seen.has(e.subject.toLowerCase())) seen.set(e.subject.toLowerCase(), e.subject);
  for (const s of state.studySessions) if (!seen.has(s.subject.toLowerCase())) seen.set(s.subject.toLowerCase(), s.subject);
  return Array.from(seen.values()).sort((a, b) => a.localeCompare(b));
}
function canonicalSubject(name) {
  const trimmed = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  if (!trimmed) return '';
  const match = allSubjects().find((s) => s.toLowerCase() === trimmed.toLowerCase());
  return match || trimmed;
}
function daysUntilExam(date) { return daysBetween(localISO(), date); }
function examAccent(hex) { return cssColor(hex); }
function subjectColor(subject) {
  const exam = state.exams.find((e) => e.subject.toLowerCase() === subject.toLowerCase());
  if (exam) return examAccent(exam.color);
  let hash = 0; for (let i = 0; i < subject.length; i++) hash = (hash * 31 + subject.charCodeAt(i)) >>> 0;
  return cssColor(COLORS[hash % COLORS.length]);
}

function studyElapsedMs() { return studyTimer.elapsedMs + (studyTimer.running ? Date.now() - studyTimer.startedAt : 0); }
function syncStudyTimerDom() {
  const clock = $('#studyClock'); if (!clock) return;
  const el = studyElapsedMs();
  clock.textContent = fmtStopwatch(el);
  const btn = $('#studyToggle');
  if (btn) {
    btn.classList.toggle('is-running', studyTimer.running);
    const l = $('#studyToggleLabel'); if (l) l.textContent = studyTimer.running ? 'Pause' : el > 0 ? 'Resume' : 'Start timer';
  }
  const status = $('#studyStatus');
  if (status) { status.textContent = studyTimer.running ? 'Studying' : el > 0 ? 'Paused' : 'Ready'; status.classList.toggle('is-live', studyTimer.running); }
  const fin = $('#studyFinish'); if (fin) fin.disabled = el < 1000;
  const dis = $('#studyDiscard'); if (dis) dis.disabled = el <= 0 && !studyTimer.running;
}
function toggleStudyTimer() {
  if (studyTimer.running) {
    studyTimer.elapsedMs += Date.now() - studyTimer.startedAt;
    studyTimer.running = false; studyTimer.startedAt = 0;
    saveTimers();
    syncStudyTimerDom();
    return;
  }
  const input = $('#studySubjectTimer');
  const raw = input ? input.value : studyTimer.subject;
  const subject = canonicalSubject(raw);
  if (!subject) {
    showToast('Enter a subject before you start the timer.', 'alert', 'error');
    if (input) input.focus();
    return;
  }
  studyTimer.subject = subject;
  studyTimer.startedAt = Date.now();
  studyTimer.running = true;
  saveTimers();
  syncStudyTimerDom();
}
function finishStudyTimer() {
  const el = studyElapsedMs();
  if (el < 1000) { showToast('Run the timer for at least 1 second before logging.', 'timer'); return; }
  const input = $('#studySubjectTimer');
  const subject = canonicalSubject(input ? input.value : studyTimer.subject) || 'Study';
  const minutes = Math.max(1, Math.ceil(el / 60000));
  const date = trackingToday();
  const session = { id: uid(), date, subject, minutes, source: 'timer', ts: Date.now() };
  state.studySessions.push(session);
  const r = rewardAfterSession(date, `study:${session.id}`);
  resetStudyTimer();
  saveState(); renderView();
  showRewardToast(`Logged ${minutes} min of ${subject}`, r, 'timer');
}
function discardStudyTimer() {
  const el = studyElapsedMs();
  if (el > 5000 && !window.confirm('Discard this study timer? The time will not be logged.')) return;
  resetStudyTimer();
  renderView();
  showToast('Study timer cleared.', 'reset');
}

function renderStudy() {
  const today = trackingToday();
  const weekDays = getWeekDates(today);
  const monthDays = getMonthDates(today);
  const weekSet = new Set(weekDays), monthSet = new Set(monthDays);
  const subjects = allSubjects();
  const exams = [...state.exams].sort((a, b) => {
    const da = daysUntilExam(a.date), db = daysUntilExam(b.date);
    const pa = da < 0, pb = db < 0;
    if (pa !== pb) return pa ? 1 : -1;
    return pa ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
  });
  const sessions = [...state.studySessions].sort((a, b) => b.date.localeCompare(a.date) || b.ts - a.ts);
  const weekTotal = sum(sessions.filter((s) => weekSet.has(s.date)), (s) => s.minutes);
  const monthTotal = sum(sessions.filter((s) => monthSet.has(s.date)), (s) => s.minutes);
  const weekLabel = weekDays.length ? `${fmtShort(weekDays[0])} – ${fmtShort(weekDays[weekDays.length - 1])}` : '';
  const monthLabel = `${MONTHS[toDate(today).getMonth()]} ${YEAR}`;

  const examCards = exams.length ? `<div class="exam-grid">${exams.map((e) => {
    const diff = daysUntilExam(e.date);
    const past = diff < 0;
    const accent = examAccent(e.color);
    const daysHtml = past ? `<span class="exam-days is-past">Done</span>` : diff === 0 ? `<span class="exam-days is-today">Today</span>` : `<span class="exam-days">${diff}</span><span class="exam-days-unit">${diff === 1 ? 'day to go' : 'days to go'}</span>`;
    const note = past ? 'Exam date passed. Syllabus progress can still be updated.' : diff === 0 ? 'Exam is today.' : diff <= 7 ? 'Exam is within 7 days.' : 'Exam is more than 7 days away.';
    return `<article class="card exam-card${past ? ' is-past' : ''}" style="--accent:${accent}">
      <div class="exam-top"><h3 class="exam-subject">${esc(e.subject)}</h3><span class="row-tools">
        <button type="button" class="icon-btn sm" data-action="edit-exam" data-id="${e.id}" aria-label="Edit exam ${esc(e.subject)}">${icon('pen', 15)}</button>
        <button type="button" class="icon-btn sm danger" data-action="delete-exam" data-id="${e.id}" aria-label="Delete exam ${esc(e.subject)}">${icon('trash', 16)}</button>
      </span></div>
      <div class="exam-date">${icon('calendar', 14)} ${fmtMed(e.date, { weekday: true, year: true })}</div>
      <div class="exam-count">${daysHtml}</div>
      <div class="exam-count-note">${note}</div>
      <div class="exam-syllabus">
        <div class="exam-syllabus-row"><label class="exam-syllabus-label" for="syll_${e.id}">Syllabus reviewed</label><span class="exam-syllabus-pct" id="syllVal_${e.id}">${e.syllabus}%</span></div>
        <input class="range" id="syll_${e.id}" type="range" min="0" max="100" step="1" value="${e.syllabus}" data-change="exam-syllabus" data-id="${e.id}" style="--pct:${e.syllabus}%" aria-label="Syllabus reviewed for ${esc(e.subject)}">
      </div>
    </article>`;
  }).join('')}</div>` : `<div class="card empty-state">
      <div class="empty-art" aria-hidden="true">
        <svg viewBox="0 0 140 120" fill="none">
          <rect x="28" y="20" width="84" height="82" rx="14" fill="var(--bg-subtle)" stroke="color-mix(in srgb, var(--accent) 14%, transparent)" stroke-width="2"/>
          <rect x="28" y="20" width="84" height="20" rx="10" fill="color-mix(in srgb, var(--accent) 13%, transparent)"/>
          <circle cx="40" cy="30" r="3" fill="var(--accent)"/><circle cx="50" cy="30" r="3" fill="color-mix(in srgb, var(--accent) 45%, transparent)"/>
          <path d="m46 54 6 6 12-13" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M72 56h24M46 76h50M46 90h32" stroke="color-mix(in srgb, var(--accent) 20%, transparent)" stroke-width="4" stroke-linecap="round"/>
          <circle cx="111" cy="84" r="19" fill="var(--bg-subtle)" stroke="var(--amber)" stroke-width="2.5"/>
          <path d="M111 74v10l6 4" stroke="var(--amber)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h2>No exams added</h2>
      <p>Add an exam with its date and syllabus progress to get a countdown card.</p>
      <button class="btn btn-primary btn-lg" type="button" data-action="open-add-exam">${icon('plus', 18)} Add exam</button>
    </div>`;

  let hoursHtml;
  if (!state.studySessions.length) {
    hoursHtml = `<div class="hours-empty"><span class="hours-empty-ico">${icon('chart', 26)}</span><strong>No study time logged yet</strong><span>Start the subject timer or log a session manually to see weekly and monthly hours by subject.</span></div>`;
  } else {
    const rows = subjects.map((subj) => {
      const w = sum(sessions.filter((s) => s.subject === subj && weekSet.has(s.date)), (s) => s.minutes);
      const m = sum(sessions.filter((s) => s.subject === subj && monthSet.has(s.date)), (s) => s.minutes);
      const wp = weekTotal ? Math.round((w / weekTotal) * 100) : 0;
      const mp = monthTotal ? Math.round((m / monthTotal) * 100) : 0;
      return { subj, w, m, wp, mp, color: subjectColor(subj) };
    }).sort((a, b) => b.m - a.m || b.w - a.w || a.subj.localeCompare(b.subj));
    const maxW = Math.max(1, ...rows.map((r) => r.w)), maxM = Math.max(1, ...rows.map((r) => r.m));
    hoursHtml = `<div class="hours-list" role="table" aria-label="Hours studied by subject">
      <div class="hours-row hours-head-row" role="row"><span role="columnheader">Subject</span><span role="columnheader">This week</span><span role="columnheader">This month</span></div>
      ${rows.map((r) => `<div class="hours-row" role="row" style="--accent:${r.color}">
        <div class="hours-subject" role="cell"><span class="hours-dot"></span><span title="${esc(r.subj)}">${esc(r.subj)}</span></div>
        <div class="hours-cell" role="cell" data-label="Week"><div class="progress" aria-hidden="true"><span style="width:${Math.round((r.w / maxW) * 100)}%"></span></div><span class="hours-val${r.w ? '' : ' is-zero'}">${fmtHours(r.w)}</span></div>
        <div class="hours-cell" role="cell" data-label="Month"><div class="progress" aria-hidden="true"><span style="width:${Math.round((r.m / maxM) * 100)}%"></span></div><span class="hours-val${r.m ? '' : ' is-zero'}">${fmtHours(r.m)}</span></div>
      </div>`).join('')}
    </div>`;
  }

  const subjectDatalist = `<datalist id="studySubjectList">${subjects.map((s) => `<option value="${esc(s)}"></option>`).join('')}</datalist>`;

  return `<div class="view">
    <header class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow">Student Hub</p>
        <h1>Exams and study hours</h1>
        <p class="lead">Track exam countdowns and syllabus progress, and log study hours by subject.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-secondary" type="button" data-action="open-add-exam">${icon('plus', 17)} Add exam</button>
        <button class="btn btn-primary" type="button" data-action="open-log-study">${icon('plus', 17)} Log study</button>
      </div>
    </header>

    <section aria-labelledby="examsTitle">
      <div class="section-head" style="margin-bottom:12px"><div><h2 id="examsTitle">Exam countdown</h2><p>${exams.length ? `${plural(exams.length, 'exam')} tracked · ${monthLabel}` : 'Your exam dates and syllabus progress'}</p></div></div>
      ${examCards}
    </section>

    <section aria-labelledby="studyTitle">
      <div class="section-head" style="margin-bottom:12px"><div><h2 id="studyTitle">Study tracker</h2><p>Log focused time by subject for ${weekLabel} and ${monthLabel}</p></div></div>
      <div class="study-grid">
        <article class="card study-timer-card" aria-labelledby="studyTimerTitle">
          <div class="study-timer-head">
            <div><p class="eyebrow-sm">Subject study timer</p><h3 class="card-title" id="studyTimerTitle" style="font-size:22px">Study timer</h3></div>
            <span class="study-status" id="studyStatus">${studyTimer.running ? 'Studying' : studyElapsedMs() > 0 ? 'Paused' : 'Ready'}</span>
          </div>
          <label class="field-label" for="studySubjectTimer">Subject</label>
          <input class="input" id="studySubjectTimer" type="text" list="studySubjectList" maxlength="60" placeholder="Choose or type a subject" value="${esc(studyTimer.subject)}" autocomplete="off">
          ${subjectDatalist}
          <div class="study-clock" id="studyClock" role="timer" aria-label="Study timer elapsed time">${fmtStopwatch(studyElapsedMs())}</div>
          <div class="study-actions">
            <button type="button" class="btn btn-primary${studyTimer.running ? ' is-running' : ''}" id="studyToggle" data-action="study-toggle">
              ${icon('play', 17, 'ico-play')}${icon('pause', 17, 'ico-pause')}<span id="studyToggleLabel">${studyTimer.running ? 'Pause' : studyElapsedMs() > 0 ? 'Resume' : 'Start timer'}</span>
            </button>
            <button type="button" class="btn btn-secondary" id="studyFinish" data-action="study-finish" ${studyElapsedMs() < 1000 ? 'disabled' : ''}>${icon('check', 17)} Finish &amp; log</button>
            <button type="button" class="icon-btn" id="studyDiscard" data-action="study-discard" aria-label="Discard study timer" ${studyElapsedMs() <= 0 && !studyTimer.running ? 'disabled' : ''}>${icon('trash', 18)}</button>
          </div>
          <p class="study-timer-hint">${studyTimer.running ? 'Timer running. It continues in other views and logs to' : 'The timer continues in other views. Finish to log the time to'} <strong>${fmtMed(today, { weekday: true, year: true })}</strong>. Minutes round up to the next whole minute. Each session earns +2 Water Drops.</p>
        </article>

        <article class="card hours-card" aria-labelledby="hoursTitle">
          <div class="hours-head">
            <div><p class="eyebrow-sm">Hours by subject</p><h3 class="card-title" id="hoursTitle">This week &amp; this month</h3><p class="card-sub">${weekLabel} · ${monthLabel}</p></div>
            ${state.studySessions.length ? `<div class="hours-total-row"><span class="pill pill-sky">${icon('clock', 13)} Week ${fmtHours(weekTotal)}</span><span class="pill pill-amber">${icon('calendar', 13)} Month ${fmtHours(monthTotal)}</span></div>` : ''}
          </div>
          ${hoursHtml}
        </article>
      </div>
    </section>

    ${sessions.length ? `<section class="card sessions-card" aria-labelledby="sessionsTitle">
      <div class="sessions-head"><div><p class="eyebrow-sm">Study log</p><h3 class="card-title" id="sessionsTitle" style="font-size:21px">Recent sessions</h3></div><span class="pill">${icon('book', 13)} ${fmtHours(sum(sessions, (s) => s.minutes))} total</span></div>
      <div class="session-list">
        ${sessions.map((s) => `<div class="session-row">
          <span class="session-ico ${s.source}">${icon(s.source === 'timer' ? 'timer' : 'pen', 16)}</span>
          <div class="session-main"><div class="session-subject">${esc(s.subject)}</div><div class="session-meta">${fmtMed(s.date, { weekday: true, year: true })} · ${s.source === 'timer' ? 'Study timer' : 'Manual log'}</div></div>
          <span class="session-duration">${s.minutes} min</span>
          <button type="button" class="icon-btn sm danger" data-action="delete-session" data-id="${s.id}" aria-label="Delete ${esc(s.subject)} session from ${fmtMed(s.date, { year: true })}">${icon('trash', 16)}</button>
        </div>`).join('')}
      </div>
    </section>` : ''}
  </div>`;
}

function openExamModal(examId) {
  editModal({
    id: examId,
    findFn: (id) => state.exams.find((e) => e.id === id),
    addTitle: 'Add an exam',
    editTitle: 'Edit exam',
    addSubtitle: 'Enter the exam date and current syllabus progress.',
    editSubtitle: 'Enter the exam date and current syllabus progress.',
    addLabel: 'Add exam',
    editLabel: 'Save changes',
    body: (_, editing) => `
    <div class="form-field full" style="margin-bottom:14px">
      <label for="examSubject">Subject</label>
      <input class="input" id="examSubject" name="subject" type="text" maxlength="60" list="examSubjectList" placeholder="e.g. Biology" autofocus required value="${editing ? esc(editing.subject) : ''}">
      <datalist id="examSubjectList">${allSubjects().map((s) => `<option value="${esc(s)}"></option>`).join('')}</datalist>
    </div>
    <div class="form-field full" style="margin-bottom:14px">
      <label for="examDate">Exam date</label>
      <input class="input" id="examDate" name="date" type="date" min="${START}" max="${END}" value="${editing ? editing.date : trackingToday()}" required>
    </div>
    <div class="form-field full">
      <label for="examSyllabus">Syllabus reviewed so far</label>
      <div class="stage-row"><input class="range" id="examSyllabus" name="syllabus" type="range" min="0" max="100" step="1" value="${editing ? editing.syllabus : 0}" data-range="exam-syllabus" style="--pct:${editing ? editing.syllabus : 0}%"><span class="stage-value" id="examSyllabusValue" style="font-size:20px">${editing ? editing.syllabus : 0}%</span></div>
      <p class="form-hintline">You can change this any time on the exam card.</p>
    </div>`,
    onSubmit(data, _form, editing) {
      const subject = String(data.subject || '').trim();
      if (!subject) { setModalError('Add the exam subject.'); return false; }
      if (!isDateStr(data.date) || !inYear(data.date)) { setModalError('Choose an exam date in 2027.'); return false; }
      const syllabus = clampInt(data.syllabus, 0, 100, 0);
      if (editing) {
        editing.subject = subject; editing.date = data.date; editing.syllabus = syllabus;
        saveState(); renderView();
        showToast(`Exam updated: ${subject}`, 'study');
        return true;
      }
      state.exams.push({ id: uid(), subject, date: data.date, syllabus, color: COLORS[state.exams.length % COLORS.length] });
      saveState(); renderView();
      showToast(`Exam added: ${subject}`, 'study');
      return true;
    }
  });
}

function openStudyModal() {
  const subjects = allSubjects();
  editModal({
    id: null,
    findFn: () => null,
    addTitle: 'Log study time',
    editTitle: 'Log study time',
    addSubtitle: 'Log a completed study session. It counts toward your weekly and monthly hours.',
    editSubtitle: 'Log a completed study session. It counts toward your weekly and monthly hours.',
    addLabel: 'Log session',
    editLabel: 'Log session',
    body: () => `
    <div class="form-field full" style="margin-bottom:14px">
      <label for="logSubject">Subject</label>
      <input class="input" id="logSubject" name="subject" type="text" maxlength="60" list="logSubjectList" placeholder="e.g. Biology" autofocus required>
      <datalist id="logSubjectList">${subjects.map((s) => `<option value="${esc(s)}"></option>`).join('')}</datalist>
    </div>
    <div class="form-grid">
      <div class="form-field"><label for="logMinutes">Minutes studied</label><input class="input" id="logMinutes" name="minutes" type="number" min="1" max="720" step="1" inputmode="numeric" placeholder="30" required></div>
      <div class="form-field"><label for="logDate">Date</label><input class="input" id="logDate" name="date" type="date" min="${START}" max="${END}" value="${trackingToday()}" required></div>
    </div>
    <p class="form-hintline" style="margin-top:12px">For study time not tracked on the timer. Every 60 minutes logged in a day (study plus focus) earns +1 Seed.</p>`,
    onSubmit(data, _form, _editing) {
      const subject = canonicalSubject(data.subject);
      if (!subject) { setModalError('Add the subject you studied.'); return false; }
      const minsRaw = String(data.minutes == null ? '' : data.minutes).trim();
      if (!/^\d+$/.test(minsRaw) || Number(minsRaw) < 1 || Number(minsRaw) > 720) { setModalError('Enter minutes as a whole number from 1 to 720.'); return false; }
      if (!isDateStr(data.date) || !inYear(data.date)) { setModalError('Choose a date in 2027.'); return false; }
      const minutes = Number(minsRaw);
      const session = { id: uid(), date: data.date, subject, minutes, source: 'manual', ts: Date.now() };
      state.studySessions.push(session);
      const r = rewardAfterSession(data.date, `study:${session.id}`);
      saveState(); renderView();
      showRewardToast(`Logged ${minutes} min of ${subject}`, r, 'book');
      return true;
    }
  });
}

/* =========================================================
   VIEW 6: Interactive SVG Garden
   ========================================================= */

const SVG_OPEN = '<svg viewBox="0 0 140 150" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const SOIL = '<ellipse cx="70" cy="136" rx="44" ry="9" fill="#C2A87E"/><ellipse cx="70" cy="133" rx="34" ry="6" fill="#D8C49A"/>';
const SOIL_SM = '<ellipse cx="70" cy="135" rx="26" ry="6" fill="#C2A87E"/>';
const SPARK = '<path d="M104 40l1.4 3.6L109 45l-3.6 1.4L104 50l-1.4-3.6L99 45l3.6-1.4L104 40Z" fill="var(--amber)" opacity=".8"/>';

function petalRing(cx, cy, dist, count, rx, ry, fill) {
  let out = '';
  for (let i = 0; i < count; i++) out += `<ellipse cx="${cx}" cy="${cy - dist}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${(360 / count) * i} ${cx} ${cy})"/>`;
  return out;
}

function plantSvg(type, stage) {
  stage = Math.max(0, Math.min(3, stage));
  let art = '';
  if (type === 'sunflower') {
    if (stage === 0) art = `${SOIL}<ellipse cx="70" cy="128" rx="6.5" ry="4.5" fill="#8A5A34" transform="rotate(-18 70 128)"/><path d="M66 128c2-1.5 5-1.8 8-1" stroke="#D0A970" stroke-width="1.6"/><path d="M88 116l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6 1.6-4Z" fill="#C98A1E" opacity=".55"/>`;
    else if (stage === 1) art = `${SOIL_SM}<path d="M70 133C69 124 71 118 70 108" stroke="#5F7F3A" stroke-width="4"/><path d="M70 121C61 111 51 112 47 117c5 8 15 8 23 4Z" fill="#7A9A4E"/><path d="M70 122c8-8 17-8 21-4-4 8-13 9-21 4Z" fill="#567634"/>`;
    else if (stage === 2) art = `${SOIL}<path d="M70 133C68 111 72 90 70 68" stroke="#5F7F3A" stroke-width="5"/><path d="M68 112C57 100 46 103 42 109c7 9 18 9 26 3Z" fill="#7A9A4E"/><path d="M71 99c10-10 21-9 25-4-5 9-16 10-25 4Z" fill="#567634"/><path d="M70 75c-9-5-9-16 0-22 9 6 9 17 0 22Z" fill="#6C8F3E"/><path d="M70 54c-3 5-3 11 0 16" stroke="#C98A1E" stroke-width="3.5"/><path d="M58 59c3 2 6 5 7 9M82 59c-3 2-6 5-7 9" stroke="#E0AC3C" stroke-width="2.5" opacity=".85"/>`;
    else art = `${SOIL}<path d="M70 133C68 110 72 88 70 66" stroke="#5F7F3A" stroke-width="6"/><path d="M68 114C56 101 44 104 39 111c8 10 20 9 29 3Z" fill="#7A9A4E"/><path d="M71 99c11-11 23-9 27-3-6 10-18 11-27 3Z" fill="#567634"/>${petalRing(70, 52, 19, 12, 5.8, 11, '#C98A1E')}${petalRing(70, 52, 17, 12, 4.6, 9, '#E6B347')}<circle cx="70" cy="52" r="13" fill="#5A3A1E"/><circle cx="70" cy="52" r="9.5" fill="#7A4E28"/>${[[-3.5, -3], [3, -4], [0, 1.5], [-3.5, 3.5], [3.5, 3]].map(([x, y]) => `<circle cx="${70 + x}" cy="${52 + y}" r="1.3" fill="#3E2612"/>`).join('')}${SPARK}`;
  } else if (type === 'berry') {
    if (stage === 0) art = `${SOIL}<ellipse cx="70" cy="128" rx="5.5" ry="4" fill="#8A5A34" transform="rotate(24 70 128)"/><path d="M73 125c2 1 3 3 3 5" stroke="#D0A970" stroke-width="1.5"/>`;
    else if (stage === 1) art = `${SOIL_SM}<path d="M70 133V112" stroke="#4F7A45" stroke-width="3.5"/><path d="M70 124c-7-7-14-6-17-2 4 6 11 7 17 2Z" fill="#6A9960"/><path d="M70 122c6-7 13-8 17-5-3 7-10 9-17 5Z" fill="#4F7A45"/>`;
    else if (stage === 2) art = `${SOIL}<path d="M70 133V108M60 133c2-9 5-14 10-19M80 133c-2-9-5-14-10-19" stroke="#3E6238" stroke-width="3.5"/><circle cx="56" cy="111" r="14" fill="#4F7A45"/><circle cx="70" cy="99" r="17" fill="#5C8A52"/><circle cx="84" cy="112" r="14" fill="#3E6B3B"/><circle cx="66" cy="118" r="12" fill="#6A9960"/><circle cx="80" cy="92" r="4" fill="#9BC28E" opacity=".6"/><path d="M50 91c3-2 6-2 8 0M90 96c2-2 5-2 7 0" stroke="#7FAF74" stroke-width="2" opacity=".75"/>`;
    else art = `${SOIL}<path d="M70 133c0-10 0-18-2-27M56 133c2-12 6-22 12-29M84 133c-2-12-6-22-12-29" stroke="#3E6238" stroke-width="4"/><circle cx="48" cy="107" r="17" fill="#3E6B3B"/><circle cx="72" cy="91" r="23" fill="#4F7A45"/><circle cx="94" cy="108" r="17" fill="#355C33"/><circle cx="59" cy="121" r="13" fill="#5C8A52"/><circle cx="84" cy="121" r="13" fill="#4F7A45"/><circle cx="61" cy="82" r="9" fill="#9BC28E" opacity=".5"/><circle cx="50" cy="103" r="4.6" fill="#C2556F"/><circle cx="79" cy="96" r="5" fill="#D98AA0"/><circle cx="92" cy="108" r="4.5" fill="#B8435F"/><circle cx="63" cy="112" r="4.5" fill="#D98AA0"/><circle cx="75" cy="118" r="4.2" fill="#C2556F"/><circle cx="48.5" cy="101.5" r="1.4" fill="var(--accent-contrast)"/><circle cx="77.5" cy="94.5" r="1.5" fill="var(--accent-contrast)"/><circle cx="90.5" cy="106.5" r="1.4" fill="var(--accent-contrast)"/>${SPARK}`;
  } else if (type === 'maple') {
    if (stage === 0) art = `${SOIL}<ellipse cx="68" cy="128" rx="5" ry="3.8" fill="#9A6B3F" transform="rotate(-30 68 128)"/><path d="M72 126c5-5 10-7 14-7-1 5-5 9-11 10Z" fill="#D07A2E" opacity=".9"/>`;
    else if (stage === 1) art = `${SOIL_SM}<path d="M70 133C69 123 71 116 70 105" stroke="#8A5A34" stroke-width="4"/><path d="M70 119c-9-8-18-7-22-2 5 8 14 9 22 2Z" fill="#D07A2E"/><path d="M70 115c7-8 15-9 20-6-4 8-12 10-20 6Z" fill="#B85C28"/>`;
    else if (stage === 2) art = `${SOIL}<path d="M66 133c2-12 2-22 4-34 2 12 2 22 4 34Z" fill="#8A5A34"/><path d="M70 112c-7-11-16-14-24-14 3 8 9 13 15 17Z" fill="#B85C28"/><path d="M70 107c6-12 15-17 25-18-2 9-8 15-16 20Z" fill="#A34F22"/><circle cx="70" cy="88" r="20" fill="#D07A2E"/><circle cx="55" cy="98" r="13" fill="#E09A45"/><circle cx="86" cy="98" r="13" fill="#B85C28"/><circle cx="64" cy="82" r="5" fill="#F0C070" opacity=".65"/>`;
    else art = `${SOIL}<path d="M61 134c4-16 3-27 9-41 6 14 5 25 9 41Z" fill="#8A5A34"/><path d="M68 115c-9-14-20-18-29-19M73 110c8-15 19-21 29-22" stroke="#8A5A34" stroke-width="4.5"/><circle cx="70" cy="70" r="28" fill="#C8672A"/><circle cx="44" cy="86" r="20" fill="#D07A2E"/><circle cx="96" cy="86" r="20" fill="#B85C28"/><circle cx="56" cy="103" r="17" fill="#E09A45"/><circle cx="85" cy="103" r="17" fill="#A34F22"/><circle cx="60" cy="62" r="9" fill="#F0C070" opacity=".5"/><circle cx="86" cy="76" r="6" fill="#F0C070" opacity=".4"/><path d="M91 122c3-2 6-2 9 0M33 116c2-1 5-1 7 0" stroke="#F0C070" stroke-width="2.5" opacity=".7"/>${SPARK}`;
  } else {
    if (stage === 0) art = `${SOIL}<path d="M64 122c0-4 3-7 6-7s6 3 6 7c0 5-3 9-6 9s-6-4-6-9Z" fill="#C9A26B"/><path d="M63 121c2-4 12-4 14 0-2 2-12 2-14 0Z" fill="#7A4E2E"/><path d="M70 115v-4" stroke="#7A4E2E" stroke-width="2.5"/><path d="M66 124c2 1 4 1 5 0" stroke="var(--accent-contrast)" stroke-width="1.6"/>`;
    else if (stage === 1) art = `${SOIL_SM}<path d="M70 133C69 125 70 119 70 109" stroke="#5B7A3A" stroke-width="4"/><path d="M70 122c-8-8-17-7-21-2 4 7 13 8 21 2Z" fill="#6E9448"/><path d="M70 119c7-8 15-8 20-4-4 7-12 9-20 4Z" fill="#46652C"/>`;
    else if (stage === 2) art = `${SOIL}<path d="M63 133c3-12 3-21 3-31h8c0 10 0 19 3 31Z" fill="#6B4A2F"/><path d="M69 113c-7-8-13-10-20-11M72 111c6-8 12-11 19-12" stroke="#6B4A2F" stroke-width="4"/><circle cx="70" cy="86" r="24" fill="#4E6B35"/><circle cx="53" cy="97" r="16" fill="#5B7A3A"/><circle cx="87" cy="97" r="16" fill="#3F5C2B"/><circle cx="63" cy="78" r="6" fill="#86A65E" opacity=".5"/>`;
    else art = `${SOIL}<path d="M57 134c5-17 5-29 9-42h8c4 13 4 25 9 42Z" fill="#6B4A2F"/><path d="M35 134c7-3 14-3 21 0h28c7-3 14-3 21 0Z" fill="#59391F"/><path d="M67 108c-9-12-20-16-30-17M73 104c8-13 19-18 30-19" stroke="#6B4A2F" stroke-width="5.5"/><circle cx="70" cy="65" r="30" fill="#4E6B35"/><circle cx="42" cy="84" r="22" fill="#3F5C2B"/><circle cx="98" cy="84" r="22" fill="#5B7A3A"/><circle cx="57" cy="103" r="20" fill="#46652C"/><circle cx="85" cy="103" r="20" fill="#365225"/><circle cx="60" cy="55" r="9" fill="#86A65E" opacity=".45"/><circle cx="86" cy="70" r="6" fill="#86A65E" opacity=".36"/><circle cx="47" cy="92" r="5" fill="#86A65E" opacity=".3"/><circle cx="52" cy="112" r="3.4" fill="var(--amber)"/><circle cx="90" cy="110" r="3.2" fill="#C98A1E"/><path d="M30 128c3-3 7-3 10 0M100 127c3-2 6-2 9 0" stroke="#86A65E" stroke-width="2.5" opacity=".7"/>${SPARK}`;
  }
  return `${SVG_OPEN}${art}</svg>`;
}

function gardenIntroSvg() {
  return `<svg viewBox="0 0 140 130" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <ellipse cx="68" cy="116" rx="46" ry="9" fill="#C2A87E"/>
    <ellipse cx="68" cy="113" rx="34" ry="6" fill="#D8C49A"/>
    <path d="M68 113V72" stroke="#5B7A3A" stroke-width="5"/>
    <path d="M68 88C52 72 36 75 29 84c9 12 26 12 39 4Z" fill="#4E6B35"/>
    <path d="M68 80c9-18 26-23 40-21-2 17-17 28-40 21Z" fill="#6E9448"/>
    <path d="M102 89c0-10 6-16 16-16 0 10-6 16-16 16Z" fill="#4E6B35"/>
    <path d="M102 89c4-6 8-10 13-13" stroke="#5B7A3A" stroke-width="2.5"/>
    <circle cx="66" cy="58" r="6" fill="#C98A1E"/>
    <path d="M66 58c0-5 3-8 7-8M66 58c0-5-3-8-7-8M66 58c5 0 8 3 8 7M66 58c-5 0-8 3-8 7" stroke="#E0AC3C" stroke-width="2.2"/>
    <path d="M30 36c0 6-4 10-9 10 0 5 4 8 8 8 6 0 10-4 10-10 0-3-1-5-2-6-1 4-4 5-7 5 1-2 1-4 0-7Z" fill="#D07A2E" opacity=".9"/>
    <circle cx="118" cy="42" r="3" fill="#D98AA0" opacity=".8"/>
    <circle cx="112" cy="64" r="2" fill="#C98A1E" opacity=".7"/>
  </svg>`;
}

function plantStage(type, growth) {
  const th = PLANTS[type].thresholds;
  let s = 0;
  for (let i = 0; i < th.length; i++) if (growth >= th[i]) s = i;
  return s;
}
function gardenWallet(drops, seeds) {
  return `<div class="wallet-chips" aria-label="Garden wallet">
    <span class="wallet-chip drops">${icon('droplet', 17)} <b>${drops}</b> drop${drops === 1 ? '' : 's'}</span>
    <span class="wallet-chip seeds">${icon('seed', 17)} <b>${seeds}</b> seed${seeds === 1 ? '' : 's'}</span>
  </div>`;
}

/* ---------- Wide continuous planter artwork (viewBox 0 0 800 320) ---------- */

// Slots 0-5 fill the back row left to right, then slots 6-11 fill the front row.
const GARDEN_POSITIONS = [
  { x: 108, y: 248, s: 0.96 }, { x: 228, y: 248, s: 0.96 }, { x: 348, y: 248, s: 0.96 },
  { x: 468, y: 248, s: 0.96 }, { x: 588, y: 248, s: 0.96 }, { x: 690, y: 248, s: 0.94 },
  { x: 66, y: 258, s: 1.08 }, { x: 186, y: 258, s: 1.08 }, { x: 306, y: 258, s: 1.08 },
  { x: 426, y: 258, s: 1.08 }, { x: 546, y: 258, s: 1.08 }, { x: 666, y: 258, s: 1.08 }
];

let gardenSelectedId = '';
let gardenWaterTimer = 0;

function gardenGrass(x, y, s, fill) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><path d="M0 0C-2-7-7-12-13-14c4 6 6 10 7 14Z"/><path d="M2 0C2-10 6-17 12-21c-4 8-5 13-5 21Z"/><path d="M-3 0C-5-6-9-9-15-10c4 4 6 7 8 10Z"/></g>`;
}
function gardenClover(x, y, s, fill) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-7" stroke="#4E7A3A" stroke-width="1.4"/><g fill="${fill}"><circle cx="-3.2" cy="-9" r="2.7"/><circle cx="3.2" cy="-9" r="2.7"/><circle cx="0" cy="-12.6" r="2.7"/></g><circle cx="0" cy="-9.6" r="0.9" fill="#9BC28E"/></g>`;
}
function gardenFlower(x, y, s, petal, center = '#E6B347') {
  let petals = '';
  for (let i = 0; i < 5; i++) petals += `<ellipse cx="0" cy="-10.5" rx="2" ry="3" fill="${petal}" transform="rotate(${i * 72})"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C0-4 1-7 1-9" stroke="#4E7A3A" stroke-width="1.5" fill="none"/><g transform="translate(1 -10)">${petals}<circle r="1.6" fill="${center}"/></g></g>`;
}
function gardenFern(x, y, s, side, fill) {
  return `<g transform="translate(${x} ${y}) scale(${side * s} ${s})"><path d="M0 0C2-12 7-22 17-30" stroke="${fill}" stroke-width="1.8" fill="none"/><path d="M4-9c5-2 9-1 12 2-4 2-9 2-12-2ZM7-16c5-2 8-1 11 2-4 2-8 2-11-2ZM11-23c4-2 7-1 9 2-3 2-7 2-9-2ZM5-13c-5-2-9-1-11 2 4 2 8 2 11-2ZM9-20c-4-2-8-1-10 2 3 2 7 2 10-2ZM13-27c-3-2-6-1-8 2 3 2 6 2 8-2Z" fill="${fill}"/></g>`;
}
// Low ground cover around each plant. It gets lusher as the plant grows.
function gardenGroundCover(seed, stage) {
  if (stage < 1) return '';
  const flip = seed % 2 === 0 ? 1 : -1;
  let out = gardenGrass(-24 * flip, 1, 0.95 + 0.08 * (seed % 3), '#4E7B3C');
  out += gardenGrass(22 * flip, 1, 0.85 + 0.08 * ((seed + 1) % 3), '#5C8A45');
  if (stage >= 2) {
    out += gardenClover(-11, 1, 1, '#5C8A45');
    out += gardenClover(30 * flip, 1, 0.9, '#4F7A45');
    out += gardenFern(34 * flip, 2, 0.82, flip, '#4F7A45');
  }
  if (stage >= 3) {
    out += gardenFern(16 * flip, 3, 0.62, flip, '#5C8A45');
    out += gardenFlower(-33 * flip, 1, 0.95, seed % 2 ? '#E6B347' : '#D98AA0');
    out += gardenFlower(40 * flip, 1, 0.85, seed % 2 ? '#D98AA0' : '#E6B347');
  }
  return out;
}

// Plant art with its base at (0, 0) and the crown above it.
function planterPlantArt(type, stage, seed) {
  const shadow = '<ellipse cx="0" cy="1" rx="24" ry="4.5" fill="#3E2612" opacity=".35"/>';
  let art = '';
  if (type === 'sunflower') {
    if (stage === 0) {
      art = '<ellipse cx="0" cy="-2" rx="11" ry="4" fill="#6E4A33"/><ellipse cx="0" cy="-4" rx="5.5" ry="3.8" fill="#8A5A34" transform="rotate(-18 0 -4)"/><path d="M-3 -5c2-1 4-1 6 0" stroke="#D0A970" stroke-width="1.5"/><path d="M18 -18l1.4 3.4 3.4 1.4-3.4 1.4L18 -8.4l-1.4-3.4L13.2 -13.2l3.4-1.4L18 -18Z" fill="#C98A1E" opacity=".5"/>';
    } else if (stage === 1) {
      art = '<path d="M0 0C-1-9 1-18 0-28" stroke="#5F7F3A" stroke-width="4" fill="none"/><path d="M0 -14C-9-22-18-21-22-16c5 7 14 7 22 2Z" fill="#7A9A4E"/><path d="M0 -17c8-8 16-8 20-4-4 7-12 8-20 4Z" fill="#567634"/><path d="M0 -28c-4-3-4-8 0-10 4 2 4 7 0 10Z" fill="#6C8F3E"/>';
    } else if (stage === 2) {
      art = '<path d="M0 0C-2-22 2-44 0-68" stroke="#5F7F3A" stroke-width="5" fill="none"/><path d="M-1 -26C-12-36-23-34-27-28c6 8 17 9 26 2Z" fill="#7A9A4E"/><path d="M1 -40c10-10 21-9 25-4-5 9-16 10-25 4Z" fill="#567634"/><path d="M0 -46c-9-5-9-16 0-22 9 6 9 17 0 22Z" fill="#6C8F3E"/><path d="M0 -67c-4 5-4 11 0 17" stroke="#C98A1E" stroke-width="3.5"/><path d="M-12 -62c3 2 6 5 7 9M12 -62c-3 2-6 5-7 9" stroke="#E0AC3C" stroke-width="2.5" opacity=".85"/>';
    } else {
      art = '<path d="M0 0C-4-38 4-76 0-110" stroke="#5F7F3A" stroke-width="6.5" fill="none"/><path d="M-2 -34C-15-47-29-45-34-38c8 10 21 10 32 4Z" fill="#7A9A4E"/><path d="M0 -48c12-12 25-11 30-5-6 10-19 12-30 5Z" fill="#567634"/><path d="M-1 -70C-12-80-24-78-28-72c6 8 17 9 27 2Z" fill="#6E9448"/><path d="M1 -84c9-9 19-9 23-4-5 8-14 9-23 4Z" fill="#4F7A45"/>' +
        `<g transform="translate(0 -116)">${petalRing(0, 0, 24, 14, 6, 13, '#C98A1E')}${petalRing(0, 0, 21, 14, 4.8, 10.5, '#E6B347')}<circle r="14" fill="#5A3A1E"/><circle r="10" fill="#7A4E28"/>${[[-4, -3.4], [3.4, -4.4], [0, 1.8], [-4, 4], [4, 3.4], [0, -5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#3E2612"/>`).join('')}</g>` +
        '<path d="M-14 -128l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="var(--amber)" opacity=".85"/>';
    }
  } else if (type === 'berry') {
    if (stage === 0) {
      art = '<ellipse cx="0" cy="-2" rx="10" ry="4" fill="#6E4A33"/><ellipse cx="0" cy="-4" rx="5" ry="3.6" fill="#8A5A34" transform="rotate(24 0 -4)"/><path d="M3 -8c2 1 3 3 3 5" stroke="#D0A970" stroke-width="1.5"/>';
    } else if (stage === 1) {
      art = '<path d="M0 0V-22" stroke="#4F7A45" stroke-width="3.5" fill="none"/><path d="M0 -13c-7-7-14-6-17-2 4 6 11 7 17 2Z" fill="#6A9960"/><path d="M0 -15c6-7 13-8 17-5-3 7-10 9-17 5Z" fill="#4F7A45"/>';
    } else if (stage === 2) {
      art = '<path d="M0 0V-24M-12 0c2-9 5-14 10-19M12 0c-2-9-5-14-10-19" stroke="#3E6238" stroke-width="3.5" fill="none"/><circle cx="-15" cy="-24" r="15" fill="#4F7A45"/><circle cx="0" cy="-34" r="18" fill="#5C8A52"/><circle cx="15" cy="-23" r="15" fill="#3E6B3B"/><circle cx="-4" cy="-15" r="12" fill="#6A9960"/><circle cx="10" cy="-42" r="4.5" fill="#9BC28E" opacity=".6"/><path d="M-24 -34c3-2 6-2 8 0M22 -32c2-2 5-2 7 0" stroke="#7FAF74" stroke-width="2" opacity=".75"/><circle cx="-17" cy="-30" r="2.6" fill="#D98AA0"/><circle cx="17" cy="-28" r="2.4" fill="#C2556F"/><circle cx="-2" cy="-44" r="2.4" fill="#D98AA0"/>';
    } else {
      art = '<path d="M0 0c0-10 0-18-2-27M-14 0c2-12 6-22 12-29M14 0c-2-12-6-22-12-29M-24 0c1-8 4-15 9-21M24 0c-1-8-4-15-9-21" stroke="#3E6238" stroke-width="4" fill="none"/>' +
        '<circle cx="-28" cy="-30" r="18" fill="#3E6B3B"/><circle cx="0" cy="-46" r="25" fill="#4F7A45"/><circle cx="28" cy="-32" r="18" fill="#355C33"/><circle cx="-16" cy="-15" r="14" fill="#5C8A52"/><circle cx="15" cy="-16" r="14" fill="#4F7A45"/><circle cx="0" cy="-62" r="12" fill="#5C8A52"/>' +
        '<circle cx="-10" cy="-62" r="10" fill="#9BC28E" opacity=".5"/><circle cx="-22" cy="-34" r="5" fill="#C2556F"/><circle cx="6" cy="-50" r="5.5" fill="#D98AA0"/><circle cx="22" cy="-36" r="5" fill="#B8435F"/><circle cx="-6" cy="-28" r="5" fill="#D98AA0"/><circle cx="10" cy="-24" r="4.6" fill="#C2556F"/><circle cx="-18" cy="-18" r="4.2" fill="#D98AA0"/><circle cx="-3" cy="-44" r="4.4" fill="#C2556F"/>' +
        '<circle cx="-23" cy="-35.6" r="1.5" fill="var(--accent-contrast)"/><circle cx="4.6" cy="-51.6" r="1.6" fill="var(--accent-contrast)"/><circle cx="20.6" cy="-37.6" r="1.5" fill="var(--accent-contrast)"/><circle cx="-7.6" cy="-29.6" r="1.5" fill="var(--accent-contrast)"/><circle cx="8.6" cy="-25.4" r="1.4" fill="var(--accent-contrast)"/>' +
        '<path d="M-34 -50l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8 1.8-4.4Z" fill="var(--amber)" opacity=".8"/>';
    }
  } else if (type === 'maple') {
    if (stage === 0) {
      art = '<ellipse cx="0" cy="-2" rx="10" ry="4" fill="#6E4A33"/><ellipse cx="-2" cy="-4" rx="4.5" ry="3.4" fill="#9A6B3F" transform="rotate(-30 -2 -4)"/><path d="M2 -7c5-5 10-7 14-7-1 5-5 9-11 10Z" fill="#D07A2E" opacity=".9"/>';
    } else if (stage === 1) {
      art = '<path d="M0 0C-1-11 1-20 0-31" stroke="#8A5A34" stroke-width="4" fill="none"/><path d="M0 -16c-9-8-18-7-22-2 5 8 14 9 22 2Z" fill="#D07A2E"/><path d="M0 -20c7-8 15-9 20-6-4 8-12 10-20 6Z" fill="#B85C28"/><path d="M0 -31c-3-4-3-9 0-12 3 3 3 8 0 12Z" fill="#E09A45"/>';
    } else if (stage === 2) {
      art = '<path d="M-5 0c2-14 2-26 5-40 3 14 3 26 5 40Z" fill="#8A5A34"/><path d="M0 -26c-7-11-16-14-24-14 3 8 9 13 15 17Z" fill="#B85C28"/><path d="M0 -31c6-12 15-17 25-18-2 9-8 15-16 20Z" fill="#A34F22"/><circle cx="0" cy="-52" r="22" fill="#D07A2E"/><circle cx="-17" cy="-42" r="14" fill="#E09A45"/><circle cx="16" cy="-42" r="14" fill="#B85C28"/><circle cx="-7" cy="-60" r="6" fill="#F0C070" opacity=".65"/>';
    } else {
      art = '<path d="M-12 0c5-18 4-34 12-54 8 20 7 36 12 54Z" fill="#8A5A34"/><path d="M4 -40c5-14 6-24 8-36 6 14 5 26 2 40Z" fill="#7A4E2E"/><path d="M-2 -28c-11-16-24-21-35-22M4 -34c10-18 23-25 35-26M0 -52c-8-12-16-18-26-22M3 -56c8-13 18-20 29-24" stroke="#8A5A34" stroke-width="5" fill="none"/>' +
        '<circle cx="0" cy="-92" r="34" fill="#C8672A"/><circle cx="-32" cy="-74" r="24" fill="#D07A2E"/><circle cx="32" cy="-74" r="24" fill="#B85C28"/><circle cx="-18" cy="-54" r="20" fill="#E09A45"/><circle cx="20" cy="-56" r="20" fill="#A34F22"/><circle cx="-12" cy="-102" r="12" fill="#F0C070" opacity=".5"/><circle cx="20" cy="-86" r="8" fill="#F0C070" opacity=".4"/><circle cx="-40" cy="-82" r="5" fill="#F0C070" opacity=".35"/>' +
        '<path d="M-40 -110l2.2 5.4 5.4 2.2-5.4 2.2-2.2 5.4-2.2-5.4-5.4-2.2 5.4-2.2 2.2-5.4Z" fill="var(--amber)" opacity=".85"/>';
    }
  } else {
    if (stage === 0) {
      art = '<ellipse cx="0" cy="-2" rx="11" ry="4.2" fill="#6E4A33"/><path d="M-6 0c0-5 3-9 6-9s6 4 6 9c0 5-3 9-6 9s-6-4-6-9Z" fill="#C9A26B"/><path d="M-7 -1c2-5 12-5 14 0-2 2-12 2-14 0Z" fill="#7A4E2E"/><path d="M0 -9v-4" stroke="#7A4E2E" stroke-width="2.5"/><path d="M-3 -1c2 1 4 1 5 0" stroke="#6B4A2F" stroke-width="1.5"/>';
    } else if (stage === 1) {
      art = '<path d="M0 0C-1-9 0-18 0-28" stroke="#5B7A3A" stroke-width="4" fill="none"/><path d="M0 -14c-8-8-17-7-21-2 4 7 13 8 21 2Z" fill="#6E9448"/><path d="M0 -17c7-8 15-8 20-4-4 7-12 9-20 4Z" fill="#46652C"/>';
    } else if (stage === 2) {
      art = '<path d="M-6 0c3-12 3-22 3-33h6c0 11 0 21 3 33Z" fill="#6B4A2F"/><path d="M-1 -22c-7-8-13-10-20-11M2 -25c6-8 12-11 19-12" stroke="#6B4A2F" stroke-width="4" fill="none"/><circle cx="0" cy="-50" r="26" fill="#4E6B35"/><circle cx="-18" cy="-38" r="17" fill="#5B7A3A"/><circle cx="18" cy="-38" r="17" fill="#3F5C2B"/><circle cx="-7" cy="-58" r="6" fill="#86A65E" opacity=".5"/>';
    } else {
      art = '<path d="M-16 0c7-20 7-34 13-54h8c6 20 6 34 13 54Z" fill="#6B4A2F"/><path d="M-30 1c8-4 16-4 24 0h36c8-4 16-4 24 0Z" fill="#59391F"/><path d="M-4 -34c-11-15-24-20-36-21M5 -38c10-17 23-22 37-23M0 -54c-9-14-19-20-30-23M4 -58c9-15 20-22 31-26" stroke="#6B4A2F" stroke-width="5.5" fill="none"/>' +
        '<circle cx="0" cy="-100" r="36" fill="#4E6B35"/><circle cx="-36" cy="-78" r="26" fill="#3F5C2B"/><circle cx="36" cy="-78" r="26" fill="#5B7A3A"/><circle cx="-18" cy="-56" r="23" fill="#46652C"/><circle cx="20" cy="-58" r="23" fill="#365225"/><circle cx="-13" cy="-114" r="11" fill="#86A65E" opacity=".45"/><circle cx="20" cy="-98" r="7" fill="#86A65E" opacity=".36"/><circle cx="-42" cy="-88" r="6" fill="#86A65E" opacity=".3"/>' +
        '<circle cx="-22" cy="-44" r="3.8" fill="var(--amber)"/><circle cx="26" cy="-42" r="3.4" fill="#C98A1E"/><circle cx="6" cy="-70" r="3" fill="#C98A1E"/><circle cx="-36" cy="-64" r="3" fill="var(--amber)"/>';
    }
  }
  return `${shadow}${art}${gardenGroundCover(seed, stage)}`;
}

function gardenPlantLabel(plot) {
  const def = PLANTS[plot.type];
  const stage = plantStage(plot.type, plot.growth);
  return `${def.name}, ${def.stages[stage]}, planted ${fmtMed(plot.plantedAt, { year: true })}`;
}
function gardenPlantGroup(plot) {
  const def = PLANTS[plot.type];
  const stage = plantStage(plot.type, plot.growth);
  const pos = GARDEN_POSITIONS[plot.slot] || GARDEN_POSITIONS[0];
  const selected = gardenSelectedId === plot.id;
  return `<g class="garden-plant${selected ? ' is-selected' : ''}" role="button" tabindex="0" data-action="plant-info" data-id="${plot.id}" aria-label="${esc(gardenPlantLabel(plot))}. Open plant details." transform="translate(${pos.x} ${pos.y}) scale(${pos.s})">
    <title>${esc(def.name)} · ${esc(def.stages[stage])}</title>
    <ellipse class="plant-ground-ring" cx="0" cy="0" rx="34" ry="8"/>
    <circle cx="0" cy="-60" r="64" fill="transparent"/>
    ${planterPlantArt(plot.type, stage, plot.slot)}
  </g>`;
}

function gardenPlanterSvg(plots) {
  const back = plots.filter((p) => p.slot < 6).map(gardenPlantGroup).join('');
  const front = plots.filter((p) => p.slot >= 6).map(gardenPlantGroup).join('');
  const lush = plots.some((p) => plantStage(p.type, p.growth) >= 1);
  const edgeCover = lush ? [
    gardenGrass(78, 259, 0.9, '#4E7B3C'), gardenGrass(140, 259, 0.8, '#5C8A45'),
    gardenClover(112, 259, 0.95, '#5C8A45'), gardenFern(170, 260, 0.7, 1, '#4F7A45'),
    gardenGrass(250, 260, 0.9, '#5C8A45'), gardenClover(284, 260, 0.9, '#4F7A45'),
    gardenGrass(360, 260, 0.85, '#4E7B3C'), gardenFlower(330, 260, 0.9, '#E6B347'),
    gardenGrass(470, 260, 0.9, '#5C8A45'), gardenClover(436, 260, 0.9, '#5C8A45'),
    gardenFern(508, 260, 0.72, -1, '#4F7A45'), gardenGrass(600, 259, 0.85, '#4E7B3C'),
    gardenClover(566, 259, 0.9, '#4F7A45'), gardenGrass(700, 259, 0.9, '#5C8A45'),
    gardenFlower(640, 259, 0.85, '#D98AA0'), gardenFern(724, 259, 0.7, 1, '#4F7A45')
  ].join('') : '';
  const drops = Array.from({ length: 18 }, (_, i) => {
    const x = 70 + i * 39;
    const y = 36 + (i % 4) * 14;
    const delay = ((i * 5) % 9) / 18;
    return `<g transform="translate(${x} ${y})"><g class="garden-drop" style="animation-delay:${delay}s"><path d="M0 0c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11Z" fill="#7FC4E8"/><ellipse cx="-1.6" cy="9" rx="1.2" ry="2" fill="#FFFFFF" opacity=".55"/></g></g>`;
  }).join('');
  const specks = [[132, 254], [214, 249], [298, 256], [372, 247], [452, 255], [526, 248], [604, 256], [682, 251], [742, 257]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.5 : 1.1}" fill="${i % 2 ? '#3C2416' : '#A47C58'}" opacity=".45"/>`).join('');
  return `<svg id="gardenPlanter" class="planter-svg" viewBox="0 0 800 320" width="100%" role="group" aria-label="Garden planter bed with ${plots.length} plant${plots.length === 1 ? '' : 's'}">
    <defs>
      <linearGradient id="gardenPotBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C26A46"/><stop offset="1" stop-color="#9C4B30"/></linearGradient>
      <linearGradient id="gardenPotRim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D5825C"/><stop offset="1" stop-color="#B65D3C"/></linearGradient>
      <linearGradient id="gardenSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A5238"/><stop offset="1" stop-color="#4F3322"/></linearGradient>
    </defs>
    <ellipse cx="400" cy="310" rx="348" ry="9" fill="#3A1A0E" opacity=".22"/>
    <path d="M50 244 Q400 226 750 244 L750 254 Q400 236 50 254 Z" fill="#8E4A32"/>
    <path d="M62 250 Q400 232 738 250 L740 260 Q400 276 60 260 Z" fill="url(#gardenSoil)"/>
    <g aria-hidden="true">
      <path d="M84 252 Q400 238 716 252" stroke="#8F6547" stroke-width="1.6" opacity=".55" fill="none"/>
      <path d="M104 258 Q400 247 696 258" stroke="#3C2416" stroke-width="1.8" opacity=".35" fill="none"/>
      ${specks}
    </g>
    <path d="M56 278 H744 L724 304 Q720 313 708 313 H92 Q80 313 76 304 Z" fill="url(#gardenPotBody)"/>
    <path d="M66 284 H734" stroke="#E3A27F" stroke-width="2" opacity=".3"/>
    <path d="M150 294 Q400 300 650 294" stroke="#7E3A24" stroke-width="2" opacity=".32" fill="none"/>
    ${back}
    ${edgeCover}
    ${front}
    <rect x="42" y="260" width="716" height="20" rx="10" fill="url(#gardenPotRim)"/>
    <path d="M62 266 H738" stroke="#F4C3A4" stroke-width="2" stroke-linecap="round" opacity=".45"/>
    <path d="M58 283 H742" stroke="#6B2C1B" stroke-width="4" stroke-linecap="round" opacity=".24"/>
    <g class="garden-drops" aria-hidden="true">${drops}</g>
  </svg>`;
}

function playGardenWater() {
  const stage = $('#gardenStage');
  if (!stage) return;
  clearTimeout(gardenWaterTimer);
  stage.classList.remove('is-watering');
  void stage.offsetWidth;
  stage.classList.add('is-watering');
  gardenWaterTimer = setTimeout(() => {
    const current = $('#gardenStage');
    if (current) current.classList.remove('is-watering');
  }, 1700);
}

function renderGarden() {
  const plots = [...state.garden.plots].sort((a, b) => a.slot - b.slot);
  const hasPlots = plots.length > 0;
  if (gardenSelectedId && !plots.some((p) => p.id === gardenSelectedId)) gardenSelectedId = '';
  const selected = plots.find((p) => p.id === gardenSelectedId) || null;
  let plantCard = '';
  if (selected) {
    const def = PLANTS[selected.type];
    const stage = plantStage(selected.type, selected.growth);
    const max = def.thresholds[def.thresholds.length - 1];
    const mature = stage === def.stages.length - 1;
    const pct = Math.round((selected.growth / max) * 100);
    const nextStage = def.stages[stage + 1] || def.stages[def.stages.length - 1];
    const toNext = mature ? 0 : def.thresholds[stage + 1] - selected.growth;
    const canWater = !mature && state.garden.drops > 0;
    const waterNote = mature ? 'This plant is fully grown.' : state.garden.drops < 1 ? 'No Water Drops left. Complete a task, habit, or study session to earn more.' : `${toNext} more water${toNext === 1 ? '' : 's'} to reach ${nextStage}.`;
    plantCard = `<aside class="plant-card" aria-label="Selected plant details">
      <div class="plant-card-main">
        <div class="plant-card-head">
          <div>
            <p class="eyebrow-sm">In your planter</p>
            <h2 class="plant-card-title">${esc(def.name)}</h2>
            <p class="plant-card-sub">${esc(def.stages[stage])} · Stage ${stage + 1} of ${def.stages.length}</p>
          </div>
          <button class="icon-btn sm" type="button" data-action="close-plant-card" aria-label="Close plant details">${icon('x', 15)}</button>
        </div>
        <div class="plant-card-meta">
          <span><b>Planted</b> ${fmtMed(selected.plantedAt, { year: true })}</span>
          <span><b>Growth</b> ${selected.growth} / ${max} water${max === 1 ? '' : 's'}</span>
        </div>
        <div class="progress progress-thin" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(def.name)} growth"><span style="width:${pct}%;background:${cssColor(def.accent)}"></span></div>
        <p class="plant-card-note">${esc(waterNote)}</p>
      </div>
      <div class="plant-card-actions">
        <button class="btn btn-primary btn-sm" type="button" data-action="water-plant" data-id="${selected.id}" ${canWater ? '' : 'disabled'} title="${esc(waterNote)}">${icon('droplet', 15)} ${mature ? 'Fully grown' : 'Water Garden'}</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="remove-plant" data-id="${selected.id}">${icon('trash', 14)} Remove</button>
      </div>
    </aside>`;
  }

  const emptyBanner = !hasPlots ? `<section class="card garden-intro">
    <div class="garden-intro-art" aria-hidden="true">${gardenIntroSvg()}</div>
    <div class="garden-intro-copy">
      <p class="eyebrow-sm">Empty garden</p>
      <h2>No plants yet</h2>
      <p>Finish tasks, check off habits, and log study sessions to earn Water Drops and Seeds. Plant a seed in the planter, then water it to grow it through each stage.</p>
      <button type="button" class="btn btn-primary" data-action="open-plant">${icon('plus', 17)} Plant a seed</button>
    </div>
  </section>` : '';

  const needDrops = hasPlots && state.garden.drops < 1 && plots.some((p) => plantStage(p.type, p.growth) < 3);
  const full = plots.length >= GARDEN_SLOTS;

  return `<div class="view">
    <header class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow">Interactive Garden</p>
        <h1>Your garden</h1>
        <p class="lead">Finished tasks, habits, and study sessions earn Water Drops and Seeds. Plant seeds in one long planter and water them to grow through four stages.</p>
      </div>
      <div class="head-actions">
        ${gardenWallet(state.garden.drops, state.garden.seeds)}
        <button type="button" class="btn btn-primary" data-action="open-plant" ${full ? 'disabled' : ''} title="${full ? 'Your planter is full. Remove a plant to make room.' : 'Plant a seed'}">${icon('plus', 17)} Plant</button>
      </div>
    </header>

    ${emptyBanner}

    <div class="garden-note">${icon('droplet', 16)}<span>${hasPlots ? (needDrops ? 'No Water Drops left. Complete a task, habit, or study session to earn more.' : 'Watering costs 1 drop and adds 1 growth. Select any plant in the planter to see its stage and water the garden.') : 'Watering costs 1 drop and adds 1 growth. Water Drops and Seeds come from tasks, habits, and study sessions.'}</span></div>

    <section class="garden-bed" aria-label="Garden planter">
      <div class="planter-stage" id="gardenStage">
        ${gardenPlanterSvg(plots)}
      </div>
      ${plantCard}
    </section>

    <section class="rules-grid" aria-label="How to earn garden rewards">
      <article class="card rule-card">
        <span class="rule-ico" style="--c:var(--green);--tint:color-mix(in srgb, var(--accent) 12%, transparent)">${icon('list', 18)}</span>
        <div><h3>Finish a task</h3><p><b>+2 Water Drops</b> for each task completed. Every 3 completed tasks in one day earns <b>+1 Seed</b>.</p></div>
      </article>
      <article class="card rule-card">
        <span class="rule-ico" style="--c:var(--amber);--tint:color-mix(in srgb, var(--amber) 12%, transparent)">${icon('habits', 18)}</span>
        <div><h3>Check off a habit</h3><p><b>+1 Water Drop</b> per habit each day. Finish every habit in one day to earn <b>+1 Seed</b>.</p></div>
      </article>
      <article class="card rule-card">
        <span class="rule-ico" style="--c:var(--sky);--tint:color-mix(in srgb, var(--sky) 12%, transparent)">${icon('timer', 18)}</span>
        <div><h3>Log focus or study time</h3><p><b>+2 Water Drops</b> per focus or study session. Every 60 minutes logged in one day earns <b>+1 Seed</b>.</p></div>
      </article>
    </section>
  </div>`;
}

function openPlantModal() {
  if (state.garden.plots.length >= GARDEN_SLOTS) { showToast('Your planter is full. Remove a plant to make room.', 'garden', 'error'); return; }
  const options = Object.entries(PLANTS).map(([key, def]) => {
    const afford = state.garden.seeds >= def.cost;
    const max = def.thresholds[def.thresholds.length - 1];
    return `<button type="button" class="seed-option" data-action="pick-plant" data-type="${key}" aria-pressed="false" ${afford ? '' : 'disabled'}>
      <span class="seed-art" aria-hidden="true">${plantSvg(key, 3)}</span>
      <span class="seed-info"><span class="seed-name">${def.name}</span><span class="seed-desc">${def.tagline}</span><span class="seed-cost">${icon('seed', 12)} ${def.cost} seed${def.cost === 1 ? '' : 's'} <span class="dot">·</span> <span class="seed-waters">${max} waters to full</span></span></span>
      <span class="seed-check">${afford ? icon('check', 14) : icon('x', 14)}</span>
    </button>`;
  }).join('');
  const note = state.garden.seeds > 0
    ? `You have ${plural(state.garden.seeds, 'seed')} and ${plural(state.garden.drops, 'Water Drop')}. Planting spends seeds; watering spends drops.`
    : 'You have no seeds yet. To earn one: finish all your habits in a day, complete 3 tasks in a day, or log 60 minutes of focus or study in a day.';
  const body = `<input type="hidden" name="type" id="plantTypeInput" value="">
    <div class="seed-picker" role="group" aria-label="Choose a seed to plant">${options}</div>
    <p class="modal-note">${note}</p>`;
  openModal({
    title: 'Plant a seed', subtitle: 'Choose a seed. Each plant has four stages.',
    body, submitLabel: 'Plant seed', submitDisabled: true, size: 'lg', onSubmit(data) {
      const type = data.type;
      if (!PLANTS[type]) { setModalError('Choose a seed first.'); return false; }
      const def = PLANTS[type];
      if (state.garden.seeds < def.cost) { setModalError(`You need ${def.cost} seeds to plant a ${def.name}.`); return false; }
      const slot = firstEmptySlot();
      if (slot == null) { setModalError('Your planter is full. Remove a plant to make room.'); return false; }
      state.garden.seeds -= def.cost;
      state.garden.plots.push({ id: uid(), slot, type, growth: 0, plantedAt: trackingToday() });
      saveState(); renderView();
      showToast(`${def.name} planted in your garden.`, 'garden');
      return true;
    }
  });
}
function firstEmptySlot() {
  const used = new Set(state.garden.plots.map((p) => p.slot));
  for (let i = 0; i < GARDEN_SLOTS; i++) if (!used.has(i)) return i;
  return null;
}

/* =========================================================
   Settings
   ========================================================= */

function fmtMoney(n) {
  const v = Number(n) || 0;
  return new Intl.NumberFormat(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
}

function expenseRowHtml(e) {
  const cat = BUDGET_CATEGORIES[e.category] || BUDGET_CATEGORIES.other;
  return `<li class="budget-row">
    <span class="budget-cat" style="--cat:${cssColor(cat.color)}">${esc(cat.label)}</span>
    <span class="budget-row-main"><b>${esc(e.note || cat.label)}</b><small>${fmtMed(e.date, { year: true })}</small></span>
    <span class="budget-amount">-${fmtMoney(e.amount)}</span>
    <span class="row-tools">
      <button type="button" class="icon-btn sm" data-action="edit-expense" data-id="${e.id}" aria-label="Edit spending ${esc(e.note || cat.label)}">${icon('pen', 15)}</button>
      <button type="button" class="icon-btn sm danger" data-action="delete-expense" data-id="${e.id}" aria-label="Delete spending ${esc(e.note || cat.label)}">${icon('trash', 15)}</button>
    </span>
  </li>`;
}

function savingRowHtml(s) {
  return `<li class="budget-row">
    <span class="budget-cat" style="--cat:var(--amber)">Savings</span>
    <span class="budget-row-main"><b>${esc(s.note || 'Money set aside')}</b><small>${fmtMed(s.date, { year: true })}</small></span>
    <span class="budget-amount is-saving">+${fmtMoney(s.amount)}</span>
    <span class="row-tools">
      <button type="button" class="icon-btn sm" data-action="edit-saving" data-id="${s.id}" aria-label="Edit savings deposit">${icon('pen', 15)}</button>
      <button type="button" class="icon-btn sm danger" data-action="delete-saving" data-id="${s.id}" aria-label="Delete savings deposit">${icon('trash', 15)}</button>
    </span>
  </li>`;
}

function renderBudget() {
  const b = state.budget;
  const spentTotal = sum(b.expenses, (e) => e.amount);
  const savedTotal = sum(b.savings, (s) => s.amount);
  const left = Math.round((b.money - spentTotal - savedTotal) * 100) / 100;
  const today = trackingToday();
  const monthName = MONTHS[toDate(today).getMonth()];
  const spentMonth = sum(b.expenses.filter((e) => e.date.slice(0, 7) === today.slice(0, 7)), (e) => e.amount);
  const expenses = [...b.expenses].sort((x, y) => (y.date.localeCompare(x.date)) || (y.ts - x.ts));
  const savings = [...b.savings].sort((x, y) => (y.date.localeCompare(x.date)) || (y.ts - x.ts));
  return `
  <header class="page-head">
    <div class="page-head-copy">
      <p class="eyebrow">Budget</p>
      <h1>Money &amp; savings</h1>
      <p class="lead">Add what you spend and keep your money left in view. Put money in the savings jar to set it aside. Amounts use your own currency.</p>
    </div>
    <div class="head-actions">
      <button class="btn btn-primary" type="button" data-action="open-add-expense">${icon('plus', 17)} Add spending</button>
      <button class="btn btn-secondary" type="button" data-action="open-add-saving">${icon('jar', 17)} Add to savings</button>
    </div>
  </header>

  <section class="budget-summary" aria-label="Budget summary">
    <article class="card stat-card${left < 0 ? ' budget-negative' : ' tint-green'}">
      <div class="stat-top"><span class="stat-icon">${icon('wallet', 20)}</span><span class="stat-kicker">Money left</span></div>
      <div class="stat-value budget-value">${fmtMoney(left)}</div>
      <p class="stat-caption">${left < 0 ? 'You have spent and saved more than your money available.' : b.money > 0 ? 'Money you have, minus spending and savings.' : 'Set the money you have below.'}</p>
    </article>
    <article class="card stat-card tint-gold">
      <div class="stat-top"><span class="stat-icon">${icon('chart', 20)}</span><span class="stat-kicker">Spent in ${esc(monthName)}</span></div>
      <div class="stat-value budget-value">${fmtMoney(spentMonth)}</div>
      <p class="stat-caption">${b.expenses.length ? `${fmtMoney(spentTotal)} spent in total.` : 'No spending logged yet.'}</p>
    </article>
    <article class="card stat-card tint-green">
      <div class="stat-top"><span class="stat-icon">${icon('jar', 20)}</span><span class="stat-kicker">Savings jar</span></div>
      <div class="stat-value budget-value">${fmtMoney(savedTotal)}</div>
      <p class="stat-caption">${b.savings.length ? `${plural(b.savings.length, 'deposit')} set aside.` : 'No money set aside yet.'}</p>
    </article>
  </section>

  <section class="card budget-base">
    <div class="budget-base-copy">
      <h2>Money available</h2>
      <p>This is the money you start with. Spending and savings lower the money left.</p>
    </div>
    <label class="budget-base-field" for="budgetMoney">
      <span>Money you have</span>
      <input class="input" id="budgetMoney" type="number" min="0" step="0.01" inputmode="decimal" value="${b.money}" data-change="budget-money">
    </label>
  </section>

  <div class="budget-grid">
    <section class="card budget-card" aria-labelledby="budgetExpensesTitle">
      <div class="card-head">
        <div><p class="eyebrow-sm">Spending</p><h2 class="card-title" id="budgetExpensesTitle">What you spent</h2></div>
        <span class="pill">${fmtMoney(spentTotal)} total</span>
      </div>
      ${expenses.length
        ? `<ul class="budget-list">${expenses.map(expenseRowHtml).join('')}</ul>`
        : `<p class="budget-empty">No spending yet. Use Add spending to log the first entry.</p>`}
    </section>
    <section class="card budget-card" aria-labelledby="budgetSavingsTitle">
      <div class="card-head">
        <div><p class="eyebrow-sm">Savings jar</p><h2 class="card-title" id="budgetSavingsTitle">Money set aside</h2></div>
        <span class="pill">${fmtMoney(savedTotal)}</span>
      </div>
      ${savings.length
        ? `<ul class="budget-list">${savings.map(savingRowHtml).join('')}</ul>`
        : `<p class="budget-empty">The jar is empty. Use Add to savings to put money aside.</p>`}
    </section>
  </div>`;
}

function openExpenseModal(expenseId) {
  editModal({
    id: expenseId,
    findFn: (id) => state.budget.expenses.find((e) => e.id === id),
    addTitle: 'Add spending',
    editTitle: 'Edit spending',
    addSubtitle: 'Log money you spent. The money left and the monthly total update at once.',
    editSubtitle: 'Log money you spent. The money left and the monthly total update at once.',
    addLabel: 'Add spending',
    editLabel: 'Save changes',
    body: (_, editing) => `
    <div class="form-field full" style="margin-bottom:14px">
      <label for="expenseAmount">Amount</label>
      <input class="input" id="expenseAmount" name="amount" type="number" min="0.01" max="1000000" step="0.01" inputmode="decimal" placeholder="0.00" autofocus required value="${editing ? editing.amount : ''}">
    </div>
    <div class="form-field full">
      <label>Category</label>
      <div class="tone-grid">
        ${Object.entries(BUDGET_CATEGORIES).map(([k, v]) => `<label class="tone-option"><input type="radio" name="category" value="${k}" ${(editing ? editing.category === k : k === 'food') ? 'checked' : ''}><span class="tone-tile" style="--tc:${cssColor(v.color)}"><i></i>${v.label}</span></label>`).join('')}
      </div>
    </div>
    <div class="form-field"><label for="expenseDate">Date</label><input class="input" id="expenseDate" name="date" type="date" min="${START}" max="${END}" required value="${editing ? editing.date : trackingToday()}"></div>
    <div class="form-field"><label for="expenseNote">Note <span class="optional">optional</span></label><input class="input" id="expenseNote" name="note" type="text" maxlength="80" placeholder="e.g. Lunch with friends" value="${editing ? esc(editing.note) : ''}"></div>`,
    onSubmit(data, _form, editing) {
      const amount = Math.round(Number(data.amount) * 100) / 100;
      if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000) { setModalError('Enter an amount from 0.01 to 1,000,000.'); return false; }
      if (!isDateStr(data.date) || !inYear(data.date)) { setModalError('Choose a date in 2027.'); return false; }
      const category = BUDGET_CATEGORIES[data.category] ? data.category : 'other';
      const note = String(data.note || '').trim().slice(0, 80);
      if (editing) {
        Object.assign(editing, { amount, date: data.date, category, note });
        saveState(); renderView();
        showToast('Spending updated.', 'wallet');
        return true;
      }
      state.budget.expenses.push({ id: uid(), amount, date: data.date, category, note, ts: Date.now() });
      saveState(); renderView();
      showToast(`Spending added: ${fmtMoney(amount)}`, 'wallet');
      return true;
    }
  });
}

function openSavingModal(savingId) {
  editModal({
    id: savingId,
    findFn: (id) => state.budget.savings.find((s) => s.id === id),
    addTitle: 'Add to savings jar',
    editTitle: 'Edit savings deposit',
    addSubtitle: 'Money in the jar is set aside. It lowers the money left until you delete the deposit.',
    editSubtitle: 'Money in the jar is set aside. It lowers the money left until you delete the deposit.',
    addLabel: 'Save to jar',
    editLabel: 'Save changes',
    body: (_, editing) => `
    <div class="form-field full" style="margin-bottom:14px">
      <label for="savingAmount">Amount</label>
      <input class="input" id="savingAmount" name="amount" type="number" min="0.01" max="1000000" step="0.01" inputmode="decimal" placeholder="0.00" autofocus required value="${editing ? editing.amount : ''}">
    </div>
    <div class="form-field"><label for="savingDate">Date</label><input class="input" id="savingDate" name="date" type="date" min="${START}" max="${END}" required value="${editing ? editing.date : trackingToday()}"></div>
    <div class="form-field"><label for="savingNote">Note <span class="optional">optional</span></label><input class="input" id="savingNote" name="note" type="text" maxlength="80" placeholder="e.g. Saved from birthday money" value="${editing ? esc(editing.note) : ''}"></div>`,
    onSubmit(data, _form, editing) {
      const amount = Math.round(Number(data.amount) * 100) / 100;
      if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000) { setModalError('Enter an amount from 0.01 to 1,000,000.'); return false; }
      if (!isDateStr(data.date) || !inYear(data.date)) { setModalError('Choose a date in 2027.'); return false; }
      const note = String(data.note || '').trim().slice(0, 80);
      if (editing) {
        Object.assign(editing, { amount, date: data.date, note });
        saveState(); renderView();
        showToast('Savings deposit updated.', 'jar');
        return true;
      }
      state.budget.savings.push({ id: uid(), amount, date: data.date, note, ts: Date.now() });
      saveState(); renderView();
      showToast(`Saved ${fmtMoney(amount)} to the jar.`, 'jar');
      return true;
    }
  });
}

function renderSettings() {
  const timer = state.settings.timer;
  const themePrefs = themeSettings();
  const themeMode = THEME_MODES.includes(themePrefs.mode) ? themePrefs.mode : 'system';
  const themePalette = THEMES[themePrefs.palette] ? themePrefs.palette : 'wine';
  const status = syncStatusInfo();
  const currentCode = readSyncCode();
  return `<div class="view">
    <header class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow">Settings</p>
        <h1>Settings and data</h1>
        <p class="lead">Timer lengths, cloud sync, and backups. Data is cached in this browser and syncs to your private cloud copy when a Sync Code is on.</p>
      </div>
    </header>

    <div class="settings-grid">
      <section class="card settings-card settings-wide theme-card" aria-labelledby="themeSettingsTitle">
        <div class="settings-head">
          <p class="eyebrow-sm">Appearance</p>
          <h2 class="card-title" id="themeSettingsTitle">Theme</h2>
          <p class="card-sub">Choose light, dark, or match your system. Pick a color palette for the whole app.</p>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><span class="setting-name">Mode</span><p class="setting-desc">System follows your device setting. Dark-only palettes always stay dark, so choosing Light moves you to Wine &amp; Sand.</p></div>
          <div class="seg" role="group" aria-label="Theme mode">
            ${THEME_MODES.map((m) => `<button type="button" class="seg-btn${themeMode === m ? ' is-active' : ''}" data-action="set-theme-mode" data-mode="${m}" aria-pressed="${themeMode === m}">${THEME_MODE_LABELS[m]}</button>`).join('')}
          </div>
        </div>
        <p class="palette-label">Color palette</p>
        <div class="palette-grid" role="radiogroup" aria-label="Color palette">
          ${Object.entries(THEMES).map(([key, t]) => `<button type="button" class="palette-tile${themePalette === key ? ' is-active' : ''}" role="radio" aria-checked="${themePalette === key}" data-action="set-theme-palette" data-palette="${key}">
            <span class="palette-swatches" aria-hidden="true"><i style="background:${t.swatch[0]}"></i><i style="background:${t.swatch[1]}"></i></span>
            <span class="palette-name">${esc(t.name)}${themePalette === key ? icon('check', 15) : ''}</span>
            <span class="palette-desc">${esc(t.desc)}${t.always === 'dark' ? ' · Dark theme' : ''}</span>
          </button>`).join('')}
        </div>
        <div class="settings-note">${icon('sun', 16)}<span>The quick toggle in the header switches between Light and Dark. Your palette and mode are saved with your data and sync to your other devices.</span></div>
      </section>

      <section class="card settings-card settings-wide sync-card" aria-labelledby="syncSettingsTitle">
        <div class="settings-head">
          <p class="eyebrow-sm">Cloud sync</p>
          <h2 class="card-title" id="syncSettingsTitle">Cloud Sync</h2>
          <p class="card-sub">Each Sync Code is a private copy in Cloudflare D1. Create a code on this device, or enter a code from another device to link them.</p>
        </div>
        <div class="sync-row">
          <span class="sync-badge" data-sync-pill data-sync-tone="${status.tone}"><i class="sync-dot" aria-hidden="true"></i><span data-sync-label>${esc(status.label)}</span></span>
          <span class="sync-detail" data-sync-detail>${esc(status.detail)}</span>
        </div>
        ${sync.conflict ? `<div class="sync-conflict" role="alert">
          <div class="sync-conflict-copy"><strong>Two copies changed.</strong><span>This device and the cloud have different changes. Choose the copy to keep.</span></div>
          <div class="sync-actions">
            <button class="btn btn-primary btn-sm" type="button" data-action="sync-keep-local">${icon('check', 15)} Keep this device</button>
            <button class="btn btn-secondary btn-sm" type="button" data-action="sync-use-cloud">${icon('cloud', 15)} Use cloud copy</button>
          </div>
        </div>` : ''}
        <div class="sync-option">
          <p class="sync-option-title">Option 1 — Create a New Sync Code</p>
          <p class="sync-option-desc">Creates a 6-character code and saves this device's data to Cloudflare D1 right away.</p>
          ${currentCode ? `<div class="sync-code-badge-wrap">
            <span class="sync-code-badge-label">Your active Sync Code</span>
            <div class="sync-code-badge-row">
              <span class="sync-code-badge" id="settingsSyncCode" data-code="${esc(currentCode)}">${esc(currentCode)}</span>
              <button class="btn btn-secondary btn-sm sync-copy-btn" type="button" data-action="copy-sync-code">${icon('download', 14)} Copy code</button>
            </div>
          </div>` : ''}
          <button class="btn btn-primary btn-sm" type="button" data-action="generate-sync-code">${icon('key', 14)} Generate Sync Code</button>
        </div>
        <div class="sync-option">
          <p class="sync-option-title">Option 2 — Link Another Device</p>
          <p class="sync-option-desc">Enter the Sync Code from your other device. Codes use 4 to 12 letters or numbers.</p>
          <div class="sync-link-row">
            <input class="sync-code-input" id="settingsSyncCodeInput" type="text" maxlength="12" placeholder="Enter Sync Code" aria-label="Enter Sync Code, 4 to 12 letters or numbers" autocomplete="off" autocapitalize="characters" spellcheck="false">
            <button class="btn btn-primary btn-sm" type="button" data-action="connect-sync-code-settings">${icon('cloud', 14)} Connect</button>
          </div>
        </div>
        <div class="settings-note">${icon('shield', 16)}<span>Your Sync Code stays saved in this browser's localStorage. Each sync request sends it in the <code>X-Tracker-Sync-Code</code> header, never in the URL. Each code is its own private row in Cloudflare D1. There is no shared PIN.</span></div>
      </section>

      <section class="card settings-card" aria-labelledby="timerSettingsTitle">
        <div class="settings-head"><p class="eyebrow-sm">Focus timer defaults</p><h2 class="card-title" id="timerSettingsTitle">Focus timer defaults</h2><p class="card-sub">Saving new lengths resets the Pomodoro timer.</p></div>
        <form data-form="settings" novalidate>
          <div class="setting-row">
            <div class="setting-copy"><label class="setting-name" for="setFocus">${icon('target', 15)} Focus length</label><p class="setting-desc">Deep-work round logged to your day when it finishes.</p></div>
            <div class="input-suffix"><input id="setFocus" name="focus" type="number" min="1" max="120" step="1" inputmode="numeric" value="${timer.focus}" aria-label="Focus length in minutes"><span>min</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-copy"><label class="setting-name" for="setShort">${icon('clock', 15)} Short break</label><p class="setting-desc">Short break between focus rounds.</p></div>
            <div class="input-suffix"><input id="setShort" name="short" type="number" min="1" max="60" step="1" inputmode="numeric" value="${timer.short}" aria-label="Short break length in minutes"><span>min</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-copy"><label class="setting-name" for="setLong">${icon('leaf', 15)} Long break</label><p class="setting-desc">Earned automatically after every 4 focus rounds in a day.</p></div>
            <div class="input-suffix"><input id="setLong" name="long" type="number" min="1" max="90" step="1" inputmode="numeric" value="${timer.long}" aria-label="Long break length in minutes"><span>min</span></div>
          </div>
          <div class="settings-actions"><button class="btn btn-primary" type="submit">${icon('check', 17)} Save timer defaults</button></div>
        </form>
      </section>

      <section class="card settings-card" aria-labelledby="dataSettingsTitle">
        <div class="settings-head"><p class="eyebrow-sm">Your data</p><h2 class="card-title" id="dataSettingsTitle">Backup &amp; restore</h2><p class="card-sub">Export a JSON backup before you clear browser data or move to another device. ${esc(backupLabel(readBackupAt()))}</p></div>
        ${!readBackupAt() && stateHasData(state) ? `<div class="settings-note settings-warn">${icon('alert', 16)}<span>No backup exported yet. Export one to keep a copy of this year outside the browser.</span></div>` : ''}
        <div class="data-row">
          <span class="data-ico" style="--c:var(--green);--tint:color-mix(in srgb, var(--accent) 12%, transparent)">${icon('download', 19)}</span>
          <div class="data-copy"><div class="data-name">Download my data (.json)</div><div class="data-desc">Get a copy of everything stored in this app: check-ins, habits, tasks, trackers, exams, study log, garden, budget, and settings, as one JSON file.</div></div>
          <button class="btn btn-primary btn-sm" type="button" data-action="export-data">${icon('download', 15)} Download my data (.json)</button>
        </div>
        <div class="data-row">
          <span class="data-ico" style="--c:var(--sky);--tint:color-mix(in srgb, var(--sky) 12%, transparent)">${icon('upload', 19)}</span>
          <div class="data-copy"><div class="data-name">Import backup</div><div class="data-desc">Restore a backup file from this app. Importing replaces all data currently on this device.</div></div>
          <button class="btn btn-secondary btn-sm" type="button" data-action="import-data">${icon('upload', 15)} Import JSON</button>
        </div>
        <div class="data-row">
          <span class="data-ico" style="--c:var(--coral);--tint:color-mix(in srgb, var(--coral) 11%, transparent)">${icon('trash', 19)}</span>
          <div class="data-copy"><div class="data-name">Delete all data permanently</div><div class="data-desc">Erases all app data on this device and, if cloud sync is on, the cloud row for your Sync Code. You confirm twice first.</div></div>
          <button class="btn btn-danger btn-sm" type="button" data-action="reset-data">${icon('trash', 15)} Delete all data</button>
        </div>
        <div class="settings-note">${icon('shield', 16)}<span>Your data is cached in this browser, so the app works offline. With cloud sync on, it also saves to your Sync Code's private row in Cloudflare D1. Clearing browser data removes the local cache, so keep an exported backup somewhere safe.</span></div>
      </section>

      <section class="card settings-card settings-wide" aria-labelledby="legalSettingsTitle">
        <div class="settings-head"><p class="eyebrow-sm">Privacy &amp; legal</p><h2 class="card-title" id="legalSettingsTitle">Your data and your rights</h2><p class="card-sub">Local-first by default. Cloud sync is opt-in and anonymous. Last updated: ${LEGAL_UPDATED}.</p></div>
        <div class="data-row">
          <span class="data-ico" style="--c:var(--green);--tint:color-mix(in srgb, var(--green) 12%, transparent)">${icon('shield', 19)}</span>
          <div class="data-copy"><div class="data-name">Privacy Policy</div><div class="data-desc">What is stored on your device, what cloud sync sends, and how to use your access and erasure rights.</div></div>
          <button class="btn btn-secondary btn-sm" type="button" data-action="open-privacy">${icon('book', 15)} Read Privacy Policy</button>
        </div>
        <div class="data-row">
          <span class="data-ico" style="--c:var(--sky);--tint:color-mix(in srgb, var(--sky) 12%, transparent)">${icon('list', 19)}</span>
          <div class="data-copy"><div class="data-name">Terms of Use</div><div class="data-desc">The simple rules for using this tracker, its cloud sync, and your backups.</div></div>
          <button class="btn btn-secondary btn-sm" type="button" data-action="open-terms">${icon('book', 15)} Read Terms of Use</button>
        </div>
      </section>
    </div>
  </div>`;
}

function saveTimerSettings(form) {
  const focus = clampInt(form.focus.value, 1, 120, NaN), short = clampInt(form.short.value, 1, 60, NaN), long = clampInt(form.long.value, 1, 90, NaN);
  const isInt = (v) => /^\d+$/.test(String(v).trim());
  if (!isInt(form.focus.value) || form.focus.value < 1 || form.focus.value > 120) { showToast('Focus length must be a whole number from 1 to 120 minutes.', 'alert', 'error'); form.focus.focus(); return; }
  if (!isInt(form.short.value) || form.short.value < 1 || form.short.value > 60) { showToast('Short break must be a whole number from 1 to 60 minutes.', 'alert', 'error'); form.short.focus(); return; }
  if (!isInt(form.long.value) || form.long.value < 1 || form.long.value > 90) { showToast('Long break must be a whole number from 1 to 90 minutes.', 'alert', 'error'); form.long.focus(); return; }
  state.settings.timer = { focus, short, long };
  pomo.running = false; pomo.endAt = 0; pomo.mode = 'focus'; pomo.remaining = pomoDuration('focus');
  saveTimers();
  saveState(); renderView();
  showToast('Timer defaults saved.', 'timer');
}

function readBackupAt() { try { return Number(localStorage.getItem(BACKUP_KEY)) || 0; } catch (err) { return 0; } }
function writeBackupAt(ts) { try { localStorage.setItem(BACKUP_KEY, String(ts)); } catch (err) { /* reminder only */ } }
function backupLabel(ts) {
  if (!ts) return 'No backup exported yet.';
  const d = new Date(ts);
  return `Last backup: ${fmtMed(localISO(d), { weekday: true, year: true })} at ${fmtSyncTime(ts)}`;
}
function downloadBackup(reason = 'backup') {
  const backup = { app: 'year-tracker-2027', version: 1, exportedAt: new Date().toISOString(), data: state };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `year-tracker-2027-${reason}-${localISO()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  writeBackupAt(Date.now());
}

function exportData() {
  downloadBackup('backup');
  if (currentView === 'settings') renderView();
  showToast('Backup exported.', 'download');
}

async function handleImportFile(file) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) { showToast('Backup file is too large.', 'alert', 'error'); return; }
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const payload = isObj(parsed) && isObj(parsed.data) ? parsed.data : parsed;
    const keys = ['habits', 'trackers', 'matches', 'exams', 'checkins', 'dayPlans', 'studySessions', 'focusSessions', 'garden'];
    if (!isObj(payload) || (parsed && parsed.app && parsed.app !== 'year-tracker-2027') || !keys.some((k) => k in payload)) throw new Error('Invalid backup');
    if (!window.confirm('Import this backup? It will replace all data currently stored on this device.')) return;
    downloadBackup('before-import');
    state = normalizeState(payload);
    saveState();
    applyTheme();
    initPomo(); resetStudyTimer();
    overviewDate = trackingToday(); habitDate = trackingToday(); dayDate = trackingToday(); habitRange = 'day';
    closeModal();
    renderView();
    showToast('Backup imported.', 'upload');
  } catch (err) {
    showToast('Invalid backup file.', 'alert', 'error');
  }
}

/* ---------- Legal modals and permanent data deletion ---------- */

const LEGAL_UPDATED = 'December 2026';

function openPrivacyModal() {
  openModal({
    title: 'Privacy Policy',
    subtitle: `Last updated: ${LEGAL_UPDATED}`,
    size: 'lg',
    singleAction: true,
    submitLabel: 'Close',
    body: `<div class="legal-body">
      <h3>Short version</h3>
      <p>2027 Daily + Year Tracker is local-first. Your tracker data stays in this browser by default. Cloud sync is optional and off until you create or connect a Sync Code. The app collects no names, emails, phone numbers, or other personal identifiers, and it uses no third-party trackers, ad pixels, or analytics cookies.</p>

      <h3>Data stored on your device</h3>
      <p>The app saves your tracker data in your browser's localStorage on this device. This includes check-ins, habits, time blocks, tasks, custom trackers, exams, study sessions, garden state, budget entries, and app settings. No account is required.</p>
      <p>Essential localStorage keys used by the app:</p>
      <ul>
        <li><code>yearTracker2027.v1</code> — your tracker data and settings.</li>
        <li><code>yearTracker2027.timers.v1</code> — focus and study timer state.</li>
        <li><code>yearTracker2027.backup.v1</code> — the time of your last export, for the backup reminder.</li>
        <li><code>sync_code</code> and <code>yearTracker2027.sync.v1</code> — only when you turn on cloud sync: your Sync Code and the last sync time. An older key, <code>yearTracker2027.syncCode.v1</code>, is read once for migration and removed when you delete your data.</li>
      </ul>

      <h3>Cloud sync (opt-in)</h3>
      <p>Cloud sync is off by default. If you turn it on, the app sends your tracker data as JSON to Cloudflare Pages Functions, which stores it in a Cloudflare D1 database row keyed by your anonymous Sync Code. Each Sync Code is a random code that you create or enter. It is not linked to your name, email address, or any other personal identifier.</p>
      <p>Anyone who knows your Sync Code can read or change that cloud copy, so keep it private. You can stop syncing at any time in Settings. Cloudflare hosts the app and stores the sync row as our infrastructure provider; the app itself sends no data anywhere else.</p>

      <h3>Cookies, analytics, and third parties</h3>
      <p>There are no third-party analytics, advertising pixels, social plugins, or tracking cookies in this app, and no data is sold or shared. Because no non-essential cookies or trackers are used, no cookie consent banner is shown. The only browser storage is the essential localStorage listed above.</p>

      <h3>Your rights (DPDP Act and GDPR)</h3>
      <ul>
        <li><strong>Access and portability:</strong> use <em>Download my data (.json)</em> in Settings to get a full copy of your data.</li>
        <li><strong>Correction:</strong> edit or delete any entry directly in the app.</li>
        <li><strong>Erasure:</strong> use <em>Delete all data permanently</em> in Settings. After a two-step confirmation, the app wipes its localStorage keys and sends a DELETE request that removes your Sync Code's row from Cloudflare D1.</li>
        <li><strong>Withdraw consent:</strong> turn cloud sync off or delete your data. Local-only use needs no consent because no data leaves your device.</li>
      </ul>
      <p>The app does not knowingly collect personal data from children, and it does not profile you or make automated decisions about you.</p>

      <h3>Retention and security</h3>
      <p>Local data stays on your device until you delete it, clear your browser storage, or uninstall the app. A synced cloud row stays in Cloudflare D1 until you delete it from Settings. Sync requests carry your Sync Code in request headers, not in the URL. The API validates the code, caps payload size at 200 KB, throttles requests, and uses parameterized database queries.</p>

      <h3>Contact</h3>
      <p>This app does not publish a support email address or phone number. If you received the app from a developer, repository, or team, use that same channel for privacy questions. You can also exercise your access and erasure rights directly in Settings at any time.</p>

      <h3>Changes to this policy</h3>
      <p>If this policy changes, the updated text and date will appear in this modal. Last updated: ${LEGAL_UPDATED}.</p>
    </div>`
  });
}

function openTermsModal() {
  openModal({
    title: 'Terms of Use',
    subtitle: `Last updated: ${LEGAL_UPDATED}`,
    size: 'lg',
    singleAction: true,
    submitLabel: 'Close',
    body: `<div class="legal-body">
      <h3>What this app is</h3>
      <p>2027 Daily + Year Tracker is a personal planning and tracking tool for habits, focus time, tasks, custom trackers, study, a garden, and a budget. It runs in your browser and saves data on your device. By using the app, you accept these terms.</p>

      <h3>Your data and backups</h3>
      <p>Your tracker data belongs to you. Keep your own backups using <em>Download my data (.json)</em> in Settings. Clearing browser data, using private browsing, or uninstalling the app can remove your local copy. If cloud sync is on, keep your Sync Code safe: anyone with the code can access that cloud copy.</p>

      <h3>Cloud sync</h3>
      <p>Cloud sync is optional and free to turn on or off. The app sends tracker data only to its own Cloudflare Pages Functions endpoint and stores it in Cloudflare D1. Sync depends on your connection and on Cloudflare's service, so the app cannot promise that sync is always available or that a copy is never lost. The cloud copy has a 200 KB size limit.</p>

      <h3>Fair use</h3>
      <ul>
        <li>Do not try to access another person's data or guess Sync Codes.</li>
        <li>Do not attack, overload, scan, or abuse the sync API or hosting service.</li>
        <li>Do not use the app to store or share unlawful content.</li>
      </ul>

      <h3>No warranty</h3>
      <p>The app is provided as it is, without warranties of any kind. It is a personal tracker, not a medical, financial, or legal service. Calculations such as study hours, budget totals, and garden growth are for personal tracking only.</p>

      <h3>Limitation of liability</h3>
      <p>To the extent the law allows, the app's developer is not liable for lost data, lost profits, or other harm that comes from using or not being able to use the app. Keep backups of anything important.</p>

      <h3>Changes to these terms</h3>
      <p>If these terms change, the updated text and date will appear in this modal. Continuing to use the app after a change means you accept the updated terms. Last updated: ${LEGAL_UPDATED}.</p>

      <h3>Contact</h3>
      <p>This app does not publish a support email address or phone number. If you received the app from a developer, repository, or team, use that same channel for questions about these terms.</p>
    </div>`
  });
}

function openDeleteAllModal() {
  openModal({
    title: 'Delete all data permanently',
    subtitle: 'Step 1 of 2 — review what will be deleted',
    size: 'lg',
    hideFoot: true,
    body: `<div class="legal-body">
      <p>This removes everything this app stores for you. It cannot be undone.</p>
      <ul>
        <li><strong>On this device:</strong> every check-in, habit, task, time block, tracker entry, exam, study session, garden plant, budget entry, and setting in localStorage.</li>
        <li><strong>In the cloud:</strong> if cloud sync is on, the app also sends a DELETE request to erase your Sync Code's row from Cloudflare D1 and turns sync off on this device.</li>
      </ul>
      <p>Want a copy first? Download your data before you continue.</p>
      <div class="modal-inline-actions">
        <button class="btn btn-secondary" type="button" data-action="export-data">${icon('download', 15)} Download my data (.json)</button>
        <button class="btn btn-ghost" type="button" data-action="modal-close">Cancel</button>
        <button class="btn btn-danger" type="button" data-action="delete-all-continue">Continue</button>
      </div>
    </div>`
  });
}

function openDeleteAllStep2() {
  const code = sync.syncCode || readSyncCode();
  const cloudOn = !!(sync.enabled && code);
  openModal({
    title: 'Confirm permanent deletion',
    subtitle: 'Step 2 of 2 — this cannot be undone',
    size: 'lg',
    hideFoot: true,
    body: `<div class="legal-body">
      <p><strong>Last check.</strong> Delete all app data permanently?</p>
      <ul>
        <li>All local data in this browser is erased.</li>
        <li>${cloudOn ? 'Your cloud copy for the current Sync Code is erased from Cloudflare D1, and sync is turned off.' : 'No cloud copy is linked on this device, so only local data is erased.'}</li>
        <li>There is no undo. A backup file is the only way to restore data later.</li>
      </ul>
      <div class="modal-inline-actions">
        <button class="btn btn-ghost" type="button" data-action="modal-close">Cancel</button>
        <button class="btn btn-danger" id="deleteAllConfirmBtn" type="button" data-action="delete-all-confirm">${icon('trash', 15)} Yes, delete all data permanently</button>
      </div>
    </div>`
  });
}

async function deleteAllDataPermanently(btn) {
  if (btn) btn.disabled = true;
  const code = sync.syncCode || readSyncCode();
  // Stop sync first so no in-flight or queued save can recreate the cloud row.
  clearTimeout(sync.pushTimer); sync.pushTimer = 0;
  if (sync.pollTimer) { clearInterval(sync.pollTimer); sync.pollTimer = 0; }
  const wasEnabled = sync.enabled;
  sync.enabled = false; sync.syncCode = '';
  let cloud = 'off';
  if (code) {
    // Let any save that already started finish before we erase the row.
    for (let i = 0; i < 30 && sync.busy; i++) await new Promise((resolve) => setTimeout(resolve, 100));
    try {
      const res = await fetch(apiUrl(), { method: 'DELETE', headers: apiHeaders(code), cache: 'no-store' });
      let body = null; try { body = await res.json(); } catch (err) { body = null; }
      if (res.ok && body && body.ok) cloud = 'deleted';
      else if (res.status === 404 || res.status === 405) cloud = 'off';
      else throw new Error('cloud delete failed');
    } catch (err) {
      // Keep local data and the Sync Code so the user can retry the full erase.
      sync.enabled = wasEnabled; sync.syncCode = code;
      startSyncPolling();
      updateSyncUI();
      if (btn) btn.disabled = false;
      showToast('Could not erase the cloud copy. Check your connection and try again. Nothing was deleted.', 'alert', 'error');
      return;
    }
  }
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SYNC_CODE_KEY);
    localStorage.removeItem(LEGACY_SYNC_CODE_KEY);
    localStorage.removeItem(SYNC_KEY);
    localStorage.removeItem(BACKUP_KEY);
    localStorage.removeItem(TIMERS_KEY);
  } catch (err) { /* storage can be blocked */ }
  sync.syncCode = ''; sync.enabled = false; sync.status = 'off'; sync.updatedAt = 0; sync.dirty = false;
  sync.lastSyncAt = 0; sync.error = ''; sync.busy = false; sync.conflict = null; sync.rev += 1;
  state = emptyState();
  activeTrackerId = '';
  overviewDate = trackingToday(); habitDate = trackingToday(); dayDate = trackingToday(); habitRange = 'day';
  pomo.mode = 'focus'; pomo.running = false; pomo.endAt = 0; pomo.remaining = pomoDuration('focus');
  studyTimer.running = false; studyTimer.startedAt = 0; studyTimer.elapsedMs = 0; studyTimer.subject = '';
  applyTheme();
  updateSyncUI();
  closeModal();
  renderView();
  if (cloud === 'deleted') showToast('All data deleted from this device and the cloud.', 'trash');
  else showToast('All data deleted from this device.', 'trash');
}

/* =========================================================
   Event handling
   ========================================================= */

function handleAction(action, el) {
  switch (action) {
    case 'modal-close': closeModal(); break;

    /* Overview */
    case 'select-date': overviewDate = clampToYear(el.dataset.date); renderView(); break;
    case 'checkin-today': overviewDate = trackingToday(); renderView(); break;
    case 'set-mood':
    case 'set-energy': {
      const part = action === 'set-mood' ? 'mood' : 'energy';
      const value = Number(el.dataset.value);
      const date = inYear(el.dataset.date) ? el.dataset.date : overviewDate;
      if (!validLevel(value)) break;
      const c = { ...(state.checkins[date] || {}) };
      c[part] = value; state.checkins[date] = c;
      saveState(); renderView();
      const next = $(`.mood-btn[data-action="${action}"][data-date="${date}"][data-value="${value}"]`);
      if (next) next.focus({ preventScroll: true });
      break;
    }
    case 'clear-checkin': {
      const date = inYear(el.dataset.date) ? el.dataset.date : overviewDate;
      const prev = state.checkins[date] ? { ...state.checkins[date] } : null;
      delete state.checkins[date]; saveState(); renderView();
      if (!prev) { showToast('Check-in cleared.', 'reset'); break; }
      showUndoToast('Check-in cleared.', () => {
        state.checkins[date] = prev; saveState(); renderView();
        showToast('Check-in restored.', 'check');
      }, 'reset');
      break;
    }
    case 'heat-month': {
      const m = Number(el.dataset.month);
      if (!Number.isInteger(m) || m < 0 || m > 11) break;
      overviewDate = `${YEAR}-${String(m + 1).padStart(2, '0')}-01`;
      renderView();
      requestAnimationFrame(() => {
        const cell = $(`.heat-cell[data-date="${overviewDate}"]`);
        if (cell) { cell.focus({ preventScroll: true }); cell.scrollIntoView({ inline: 'center', block: 'nearest' }); }
      });
      break;
    }
    case 'day-jump': dayDate = clampToYear(el.dataset.date); renderView(); break;
    case 'open-day': dayDate = clampToYear(el.dataset.date || overviewDate); setView('day'); break;

    /* Habits */
    case 'habit-shift': habitDate = clampToYear(addDays(habitDate, Number(el.dataset.delta) || 0)); renderView(); break;
    case 'habit-today': habitDate = trackingToday(); renderView(); break;
    case 'habit-range': if (['day', 'week', 'month'].includes(el.dataset.range)) { habitRange = el.dataset.range; renderView(); } break;
    case 'open-add-habit': openHabitModal(); break;
    case 'edit-habit': openHabitModal(el.dataset.id); break;
    case 'toggle-habit': {
      const h = state.habits.find((x) => x.id === el.dataset.id);
      const date = el.dataset.date;
      if (!h || !inYear(date)) break;
      if (h.history[date]) {
        delete h.history[date]; saveState(); renderView();
      } else {
        h.history[date] = true;
        const r = rewardAfterHabit(date, h.id);
        habitDate = date;
        saveState(); renderView();
        showRewardToast(`${h.name} checked off for ${fmtMed(date)}`, r, 'habits');
      }
      break;
    }
    case 'delete-habit': {
      deleteRecord(state.habits,
        () => state.habits.find((x) => x.id === el.dataset.id),
        (h) => `Habit deleted: ${h.name}`,
        (h) => `Habit deleted: ${h.name}`,
        'trash',
        (h) => `Delete "${h.name}"? Its check-off history will also be removed. Earned garden rewards stay in your wallet.`
      );
      break;
    }

    /* Day & focus */
    case 'day-shift': dayDate = clampToYear(addDays(dayDate, Number(el.dataset.delta) || 0)); renderView(); break;
    case 'day-today': dayDate = trackingToday(); renderView(); break;
    case 'open-add-block': openBlockModal(); break;
    case 'open-add-task': openTaskModal(); break;
    case 'edit-block': openBlockModal(el.dataset.id); break;
    case 'edit-task': openTaskModal(el.dataset.id); break;
    case 'delete-block': {
      const plan = ensurePlan(dayDate);
      deleteRecord(plan.blocks,
        () => plan.blocks.find((x) => x.id === el.dataset.id),
        () => 'Time block removed.',
        () => 'Time block removed.',
        'clock',
        (b) => `Remove the time block "${b.title}"?`
      );
      break;
    }
    case 'toggle-task': {
      const plan = ensurePlan(dayDate);
      const t = plan.tasks.find((x) => x.id === el.dataset.id);
      if (!t) break;
      t.done = !t.done;
      if (t.done) {
        const r = rewardAfterTask(dayDate, t.id);
        saveState(); renderView();
        showRewardToast(`Task complete: ${t.text.length > 32 ? t.text.slice(0, 32) + '…' : t.text}`, r, 'list');
      } else { saveState(); renderView(); }
      break;
    }
    case 'delete-task': {
      const plan = ensurePlan(dayDate);
      deleteRecord(plan.tasks,
        () => plan.tasks.find((x) => x.id === el.dataset.id),
        () => 'Task deleted.',
        () => 'Task deleted.',
        'trash',
        (t) => `Delete the task "${t.text}"?`
      );
      break;
    }
    case 'pomo-mode': setPomoMode(el.dataset.mode); break;
    case 'pomo-toggle': togglePomo(); break;
    case 'pomo-reset': resetPomo(); break;

    /* Trackers */
    case 'tracker-select': {
      const t = trackerById(el.dataset.id);
      if (t) { activeTrackerId = t.id; renderView(); }
      break;
    }
    case 'open-add-tracker': openTrackerModal(); break;
    case 'tracker-add-entry': openEntryModal(el.dataset.id); break;
    case 'edit-tracker-entry': openEntryModal(el.dataset.id, el.dataset.entry); break;
    case 'delete-tracker-entry': {
      const t = trackerById(el.dataset.id);
      if (!t) break;
      deleteRecord(t.entries,
        () => t.entries.find((x) => x.id === el.dataset.entry),
        () => 'Entry deleted.',
        () => 'Entry deleted.',
        'trash',
        () => 'Delete this entry?'
      );
      break;
    }
    case 'rename-tracker': openRenameTrackerModal(el.dataset.id); break;
    case 'delete-tracker': {
      const t = trackerById(el.dataset.id);
      if (!t) break;
      if (!window.confirm(`Delete the tracker "${t.name}"? All of its entries will be removed.`)) break;
      const idx = state.trackers.findIndex((x) => x.id === t.id);
      state.trackers.splice(idx, 1);
      if (activeTrackerId === t.id) activeTrackerId = state.trackers[0] ? state.trackers[0].id : '';
      saveState(); renderView();
      showUndoToast(`Tracker deleted: ${t.name}`, () => {
        state.trackers.splice(Math.max(0, idx), 0, t);
        activeTrackerId = t.id;
        saveState(); renderView();
        showToast(`Tracker restored: ${t.name}`, 'trackers');
      }, 'trash');
      break;
    }
    case 'tracker-add-widget': openWidgetModal(el.dataset.id, el.dataset.type); break;
    case 'tracker-widget-edit': openWidgetModal(el.dataset.id, null, el.dataset.widget); break;
    case 'tracker-widget-step': {
      const t = trackerById(el.dataset.id);
      const w = t && (t.widgets || []).find((x) => x.id === el.dataset.widget);
      const delta = Number(el.dataset.delta) || 0;
      if (!w || !delta) break;
      if (w.type === 'progress') w.current = Math.max(0, Math.round((w.current + delta) * 100) / 100);
      else if (w.type === 'counter') w.value = Math.max(0, Math.round(w.value + delta));
      saveState(); renderView();
      break;
    }
    case 'tracker-widget-delete': {
      const t = trackerById(el.dataset.id);
      if (!t || !Array.isArray(t.widgets)) break;
      const w = t.widgets.find((x) => x.id === el.dataset.widget);
      if (!w) break;
      if (!window.confirm(`Remove "${w.label}" from ${t.name}?`)) break;
      const idx = t.widgets.findIndex((x) => x.id === w.id);
      t.widgets.splice(idx, 1);
      saveState(); renderView();
      showUndoToast(`Component removed: ${w.label}`, () => {
        t.widgets.splice(Math.max(0, idx), 0, w);
        saveState(); renderView();
        showToast(`Component restored: ${w.label}`, 'trackers');
      }, 'trash');
      break;
    }
    case 'tracker-table-add': openTableRowModal(el.dataset.id, el.dataset.widget); break;
    case 'tracker-table-edit': openTableRowModal(el.dataset.id, el.dataset.widget, el.dataset.entry); break;
    case 'tracker-table-delete': {
      const t = trackerById(el.dataset.id);
      const w = t && (t.widgets || []).find((x) => x.id === el.dataset.widget);
      if (!w || w.type !== 'table') break;
      deleteRecord(w.entries,
        () => w.entries.find((x) => x.id === el.dataset.entry),
        () => 'Entry deleted.',
        () => 'Entry deleted.',
        'trash',
        () => 'Delete this entry?'
      );
      break;
    }

    /* Student hub */
    case 'open-add-exam': openExamModal(); break;
    case 'edit-exam': openExamModal(el.dataset.id); break;
    case 'open-log-study': openStudyModal(); break;
    case 'delete-exam': {
      deleteRecord(state.exams,
        () => state.exams.find((x) => x.id === el.dataset.id),
        (e) => `Exam removed: ${e.subject}`,
        (e) => `Exam removed: ${e.subject}`,
        'trash',
        (e) => `Delete the exam "${e.subject}" on ${fmtMed(e.date, { year: true })}?`
      );
      break;
    }
    case 'study-toggle': toggleStudyTimer(); break;
    case 'study-finish': finishStudyTimer(); break;
    case 'study-discard': discardStudyTimer(); break;
    case 'delete-session': {
      deleteRecord(state.studySessions,
        () => state.studySessions.find((x) => x.id === el.dataset.id),
        () => 'Study session deleted.',
        () => 'Study session deleted.',
        'trash',
        (s) => `Delete the ${s.subject} session (${s.minutes} min) from ${fmtMed(s.date, { year: true })}?`
      );
      break;
    }

    /* Garden */
    case 'open-plant': openPlantModal(); break;
    case 'plant-info':
      gardenSelectedId = el.dataset.id || '';
      renderView();
      requestAnimationFrame(() => { const g = $('.garden-plant.is-selected'); if (g) g.focus({ preventScroll: true }); });
      break;
    case 'close-plant-card': gardenSelectedId = ''; renderView(); break;
    case 'pick-plant': {
      const form = $('#modalForm'); if (!form) break;
      $$('.seed-option', form).forEach((b) => { const on = b === el; b.classList.toggle('is-selected', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      const input = $('#plantTypeInput'); if (input) input.value = el.dataset.type;
      const submit = $('#modalSubmit'); if (submit) submit.disabled = false;
      break;
    }
    case 'water-plant': {
      const plot = state.garden.plots.find((p) => p.id === el.dataset.id);
      if (!plot) break;
      const def = PLANTS[plot.type];
      const max = def.thresholds[def.thresholds.length - 1];
      const before = plantStage(plot.type, plot.growth);
      if (plot.growth >= max) break;
      if (state.garden.drops < 1) { showToast('No Water Drops left. Complete a task, habit, or study session to earn more.', 'droplet', 'error'); break; }
      state.garden.drops -= 1;
      plot.growth = Math.min(max, plot.growth + 1);
      const after = plantStage(plot.type, plot.growth);
      saveState(); renderView();
      playGardenWater();
      if (after > before) {
        if (after === def.stages.length - 1) showToast(`${def.name} is fully grown.`, 'sparkles');
        else showToast(`${def.name}: ${def.stages[after]}.`, 'garden');
      }
      break;
    }
    case 'remove-plant': {
      deleteRecord(state.garden.plots,
        () => state.garden.plots.find((p) => p.id === el.dataset.id),
        (p) => `${PLANTS[p.type].name} removed from the garden.`,
        (p) => `${PLANTS[p.type].name} removed from the garden.`,
        'garden',
        (p) => `Remove ${PLANTS[p.type].name} from your planter? Seeds and growth spent on it will not be returned.`
      );
      break;
    }

    /* Settings */
    case 'export-data': exportData(); break;
    case 'import-data': { const input = $('#importFile'); if (input) { input.value = ''; input.click(); } break; }
    case 'reset-data': openDeleteAllModal(); break;
    case 'delete-all-continue': openDeleteAllStep2(); break;
    case 'delete-all-confirm': deleteAllDataPermanently(el); break;
    case 'open-privacy': openPrivacyModal(); break;
    case 'open-terms': openTermsModal(); break;
    case 'toggle-theme': toggleTheme(); break;
    case 'set-theme-mode': setThemeMode(el.dataset.mode); break;
    case 'set-theme-palette': setThemePalette(el.dataset.palette); break;
    case 'sync-keep-local': resolveSyncConflict(false); break;
    case 'sync-use-cloud': resolveSyncConflict(true); break;
    case 'copy-sync-code': {
      const badge = $('#settingsSyncCode');
      if (!badge) break;
      const code = badge.dataset.code || badge.textContent.trim();
      const done = () => showToast('Sync Code copied to clipboard.', 'download');
      const fallback = () => {
        const area = document.createElement('textarea');
        area.value = code; area.style.position = 'fixed'; area.style.opacity = '0';
        document.body.appendChild(area); area.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        area.remove();
        showToast(ok ? 'Sync Code copied to clipboard.' : `Sync Code: ${code}`, 'download');
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, fallback);
      else fallback();
      break;
    }
    case 'generate-sync-code': {
      if (el.disabled) break;
      el.disabled = true;
      createNewSyncCode().finally(() => { if (document.contains(el)) el.disabled = false; });
      break;
    }
    case 'connect-sync-code-settings': {
      const input = $('#settingsSyncCodeInput');
      if (!input) break;
      const code = normalizeSyncCode(input.value);
      if (!SYNC_CODE_PATTERN.test(code)) { showToast('Enter a Sync Code with 4 to 12 letters or numbers.', 'alert', 'error'); input.focus(); return; }
      input.value = code;
      el.disabled = true;
      connectSyncCode(code).then((result) => {
        if (!result.ok) {
          showToast(result.message || 'Could not link this device. Try again.', 'alert', 'error');
          const still = $('#settingsSyncCodeInput');
          if (still) { still.focus(); still.select(); }
        }
      }).finally(() => { if (document.contains(el)) el.disabled = false; });
      break;
    }

    /* Budget */
    case 'open-add-expense': openExpenseModal(); break;
    case 'edit-expense': openExpenseModal(el.dataset.id); break;
    case 'open-add-saving': openSavingModal(); break;
    case 'edit-saving': openSavingModal(el.dataset.id); break;
    case 'delete-expense': {
      deleteRecord(state.budget.expenses,
        () => state.budget.expenses.find((x) => x.id === el.dataset.id),
        () => 'Spending entry deleted.',
        () => 'Spending entry deleted.',
        'trash',
        (e) => `Delete this spending entry (${fmtMoney(e.amount)})?`
      );
      break;
    }
    case 'delete-saving': {
      deleteRecord(state.budget.savings,
        () => state.budget.savings.find((x) => x.id === el.dataset.id),
        () => 'Savings deposit deleted.',
        () => 'Savings deposit deleted.',
        'trash',
        (s) => `Delete this savings deposit (${fmtMoney(s.amount)})?`
      );
      break;
    }
  }
}

function handleChange(el) {
  if (el.name === 'trackerPreset' && el.type === 'radio') { syncTrackerBuilder(el.value); return; }
  const ch = el.dataset.change;
  if (!ch) return;
  if (ch === 'habit-date') { if (isDateStr(el.value)) { habitDate = clampToYear(el.value); renderView(); } }
  else if (ch === 'day-date') { if (isDateStr(el.value)) { dayDate = clampToYear(el.value); renderView(); } }
  else if (ch === 'budget-money') {
    const n = Number(el.value);
    if (!Number.isFinite(n) || n < 0) { el.value = state.budget.money; return; }
    state.budget.money = Math.round(Math.min(n, 999999999) * 100) / 100;
    saveState(); renderView();
    showToast('Money available updated.', 'wallet');
  }
}

function handleInput(el) {
  const ch = el.dataset.change, rg = el.dataset.range;
  if (el.id === 'syncCodeInput' || el.id === 'settingsSyncCodeInput') {
    el.value = el.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    return;
  }
  if (el.id === 'studySubjectTimer') { studyTimer.subject = el.value; saveTimers(); return; }
  if (rg === 'entry-rating') {
    const val = Number(el.value) || 1;
    const out = el.closest('.stage-row') ? el.closest('.stage-row').querySelector('.stage-value') : null;
    if (out) out.textContent = val;
    el.style.setProperty('--pct', `${((val - 1) / 9) * 100}%`);
    return;
  }
  if (rg === 'exam-syllabus') {
    const val = clampInt(el.value, 0, 100, 0);
    const out = $('#examSyllabusValue'); if (out) out.textContent = `${val}%`;
    el.style.setProperty('--pct', `${val}%`);
    return;
  }
  if (ch === 'exam-syllabus') {
    const exam = state.exams.find((e) => e.id === el.dataset.id);
    if (!exam) return;
    const val = clampInt(el.value, 0, 100, 0);
    exam.syllabus = val;
    el.style.setProperty('--pct', `${val}%`);
    const out = $(`#syllVal_${exam.id}`); if (out) out.textContent = `${val}%`;
    saveState();
  }
}

/* ---------- Delete helper (single undo pattern) ---------- */

function deleteRecord(store, findFn, labelFn, undoLabelFn, iconName, confirmLabel) {
  const item = findFn();
  if (!item) return;
  if (confirmLabel && !window.confirm(confirmLabel(item))) return;
  const idx = store.findIndex((x) => x.id === item.id);
  store.splice(idx, 1);
  saveState(); renderView();
  showUndoToast(undoLabelFn(item), () => {
    store.splice(Math.max(0, idx), 0, item); saveState(); renderView();
    showToast(labelFn(item) + ' restored.', iconName);
  }, iconName);
}

/* ---------- Edit modal helper (add vs edit branching) ---------- */

function editModal(opts) {
  const editing = opts.id ? opts.findFn(opts.id) : null;
  return openModal({
    title: editing ? opts.editTitle : opts.addTitle,
    subtitle: editing ? opts.editSubtitle : opts.addSubtitle,
    body: opts.body(opts, editing),
    submitLabel: editing ? opts.editLabel : opts.addLabel,
    onSubmit(data, form) {
      return opts.onSubmit(data, form, editing);
    }
  });
}

function updateOfflineBar() {
  const bar = $('#offlineBar');
  if (bar) bar.hidden = navigator.onLine !== false;
}

function initEvents() {
  document.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-view]');
    if (nav) { e.preventDefault(); setView(nav.dataset.view); return; }
    const el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    handleAction(el.dataset.action, el);
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el && el.dataset) handleChange(el);
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el && el.id === 'settingsSyncCodeInput') el.value = el.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    if (el && el.dataset) handleInput(el);
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form && form.dataset && form.dataset.form === 'settings') { e.preventDefault(); saveTimerSettings(form); }
  });

  document.addEventListener('keydown', (e) => {
    if (modalState) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        const modal = $('.modal');
        if (!modal) return;
        const focusables = $$('button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', modal).filter((n) => n.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    const hit = e.target.closest && e.target.closest('[data-action][role="button"]');
    if (hit && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); handleAction(hit.dataset.action, hit); return; }
    const cell = e.target.closest && e.target.closest('.heat-cell');
    if (cell) {
      const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      let target = null;
      if (e.key in moves) target = clampToYear(addDays(overviewDate, moves[e.key]));
      else if (e.key === 'Home') target = START;
      else if (e.key === 'End') target = END;
      if (target) {
        e.preventDefault();
        overviewDate = target;
        renderView();
        const next = $(`.heat-cell[data-date="${target}"]`);
        if (next) next.focus();
      }
    }
  });

  const fileInput = $('#importFile');
  if (fileInput) fileInput.addEventListener('change', (e) => { const file = e.target.files && e.target.files[0]; e.target.value = ''; handleImportFile(file); });

  window.addEventListener('hashchange', () => {
    currentView = getViewFromHash();
    renderView(true);
    window.scrollTo(0, 0);
  });

  window.addEventListener('online', () => {
    updateOfflineBar();
    if (!sync.enabled) return;
    sync.status = 'syncing';
    updateSyncUI();
    syncTick();
  });
  window.addEventListener('offline', () => {
    updateOfflineBar();
    if (!sync.enabled) return;
    sync.status = 'offline';
    updateSyncUI();
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncTick(); });
  window.addEventListener('focus', () => { syncTick(); });

  setInterval(() => {
    if (pomo.running) {
      pomo.remaining = Math.max(0, Math.ceil((pomo.endAt - Date.now()) / 1000));
      if (pomo.remaining <= 0) completePomodoro(); else syncPomoDom();
    }
    if (studyTimer.running) syncStudyTimerDom();
  }, 250);
}

/* ---------- Boot ---------- */

function boot() {
  $$('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon, 20); });
  $$('[data-icon-btn]').forEach((el) => { el.innerHTML = icon(el.dataset.iconBtn, 19); });
  const miniIco = $('.mini-timer-ico'); if (miniIco) miniIco.innerHTML = icon('timer', 18);
  currentView = getViewFromHash();
  overviewDate = trackingToday(); habitDate = trackingToday(); dayDate = trackingToday();
  if (!restoreTimers()) initPomo();
  initEvents();
  updateOfflineBar();
  applyTheme();
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', applyTheme);
    else if (mq.addListener) mq.addListener(applyTheme);
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  renderView(true);
  initSync();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }
}

boot();
