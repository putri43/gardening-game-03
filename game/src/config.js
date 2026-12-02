// Moonlit Acres — all tuning in one place: 8 crops (5 day crops, 3 night-blooms),
// 8 moon phases over a 28-day season, weather, tools, quests and layout geometry.
export const W = 1280;
export const H = 720;
export const SEASON_DAYS = 28;
export const BED_COLS = 4;
export const BED_ROWS = 6;
export const BED_COUNT = BED_COLS * BED_ROWS;

// -- crops: growDays is full growth in watered days; night crops only thrive
//    after dark and pay the moon multiplier on their sell price.
export const CROPS = {
  tomato:    { name: 'Tomato',    night: false, growDays: 3, seed: 4,  sell: 9,  color: '#e2492f', leaf: '#3f9e4d', glyph: '●' },
  carrot:    { name: 'Carrot',    night: false, growDays: 2, seed: 3,  sell: 7,  color: '#f07f1a', leaf: '#4caf50', glyph: '◆' },
  pumpkin:   { name: 'Pumpkin',   night: false, growDays: 5, seed: 8,  sell: 20, color: '#ff8c1a', leaf: '#2f7d3a', glyph: '●' },
  sunflower: { name: 'Sunflower', night: false, growDays: 4, seed: 6,  sell: 14, color: '#ffc93c', leaf: '#3f9e4d', glyph: '✿' },
  corn:      { name: 'Corn',      night: false, growDays: 4, seed: 5,  sell: 12, color: '#f5d90a', leaf: '#57a773', glyph: '▲' },
  moonpetal: { name: 'Moonpetal', night: true,  growDays: 4, seed: 10, sell: 26, color: '#c9b8ff', leaf: '#7a5fd0', glyph: '☾' },
  starberry: { name: 'Starberry', night: true,  growDays: 5, seed: 12, sell: 32, color: '#ff9de2', leaf: '#b06fd6', glyph: '★' },
  glowmelon: { name: 'Glowmelon', night: true,  growDays: 6, seed: 15, sell: 40, color: '#8affc1', leaf: '#2fae72', glyph: '◉' },
};
export const CROP_IDS = Object.keys(CROPS);
export const DAY_CROPS = CROP_IDS.filter((id) => !CROPS[id].night);
export const NIGHT_CROPS = CROP_IDS.filter((id) => CROPS[id].night);

// -- moon phases: day ranges inside the 28-day season; mult applies to night
//    crops (growth speed and sell price). Full moon covers day 14, the cover day.
export const MOON_PHASES = [
  { name: 'New Moon',        short: 'NEW',    from: 1,  to: 3,  mult: 0.5,  icon: '○' },
  { name: 'Waxing Crescent', short: 'CRESC',  from: 4,  to: 6,  mult: 0.75, icon: '◑' },
  { name: 'First Quarter',   short: '1ST Q',  from: 7,  to: 9,  mult: 1,    icon: '◐' },
  { name: 'Waxing Gibbous',  short: 'WAX G',  from: 10, to: 12, mult: 1.25, icon: '◕' },
  { name: 'Full Moon',       short: 'FULL',   from: 13, to: 16, mult: 2,    icon: '●' },
  { name: 'Waning Gibbous',  short: 'WAN G',  from: 17, to: 19, mult: 1.25, icon: '◕' },
  { name: 'Last Quarter',    short: 'LAST Q', from: 20, to: 22, mult: 1,    icon: '◑' },
  { name: 'Waning Crescent', short: 'WAN C',  from: 23, to: 28, mult: 0.75, icon: '◐' },
];
export function moonPhaseForDay(day) {
  const d = ((day - 1) % SEASON_DAYS) + 1;
  return MOON_PHASES.find((p) => d >= p.from && d <= p.to) ?? MOON_PHASES[0];
}
export function isFullMoonDay(day) {
  return moonPhaseForDay(day).name === 'Full Moon';
}

export const WEATHERS = {
  clear:   { name: 'Clear',         label: '☀ CLEAR',       moist: 0 },
  rain:    { name: 'Rain',          label: '☂ RAIN',        moist: 100 },
  cloudy:  { name: 'Cloudy',       label: '☁ CLOUDY',      moist: 0 },
  meteor:  { name: 'Meteor Shower', label: '✦ METEOR SHOWER', moist: 0 },
};

export const STAGES = ['Sprout', 'Seedling', 'Growing', 'Budding', 'Bloom', 'Ripe'];
export function stageOf(cropId, growth) {
  const need = CROPS[cropId].growDays;
  const f = Math.min(1, growth / need);
  if (f >= 1) return 5;
  if (f >= 0.8) return 4;
  if (f >= 0.6) return 3;
  if (f >= 0.35) return 2;
  if (f >= 0.12) return 1;
  return 0;
}

export const TOOLS = [
  { id: 'hoe',      name: 'Hoe',     key: 'Q' },
  { id: 'seed',     name: 'Seeds',   key: '1' },
  { id: 'can',      name: 'Can',     key: 'W' },
  { id: 'compost',  name: 'Compost', key: 'C' },
  { id: 'harvest',  name: 'Harvest', key: 'H' },
  { id: 'spray',    name: 'Spray',   key: 'X' },
  { id: 'lantern',  name: 'Lantern', key: 'L' },
  { id: 'sleep',    name: 'Sleep',   key: 'N' },
];

// Geometry of the 1280x720 frame (shared by render + input hit-testing).
export const LAYOUT = {
  topBar: { x: 0, y: 0, w: 1280, h: 54 },
  left: { x: 8, y: 62, w: 192, h: 584 },
  beds: { x: 208, y: 100, w: 652, h: 546 },
  right: { x: 868, y: 62, w: 404, h: 584 },
  bottom: { x: 0, y: 652, w: 1280, h: 68 },
};
export function bedRect(i) {
  const g = LAYOUT.beds;
  const gap = 8;
  const bw = (g.w - gap * (BED_COLS - 1)) / BED_COLS;
  const bh = (g.h - gap * (BED_ROWS - 1)) / BED_ROWS;
  const col = i % BED_COLS;
  const row = Math.floor(i / BED_COLS);
  return { x: g.x + col * (bw + gap), y: g.y + row * (bh + gap), w: bw, h: bh };
}
export function bedNeighbours(i) {
  const col = i % BED_COLS;
  const row = Math.floor(i / BED_COLS);
  const out = [];
  if (col > 0) out.push(i - 1);
  if (col < BED_COLS - 1) out.push(i + 1);
  if (row > 0) out.push(i - BED_COLS);
  if (row < BED_ROWS - 1) out.push(i + BED_COLS);
  return out;
}
