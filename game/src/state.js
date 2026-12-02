// Moonlit Acres — the world and its rules. Everything the renderer draws and
// the input layer touches lives here; nothing in this file draws anything.
import {
  BED_COUNT, CROPS, CROP_IDS, WEATHERS, bedNeighbours, moonPhaseForDay,
  stageOf,
} from './config.js';

export const FAIR_DAY = 28;
export const LANTERN_BED = 9; // the bed the gardener's lantern hangs over
export const SYNERGY_BONUS = 0.2; // Moonpetal next to Starberry: +20% growth
export const LANTERN_BONUS = 0.5; // extra growth/day for beds beside the lantern
export const METEOR_BONUS = 0.5; // free pollen growth for night crops on meteor nights

function emptyBed() {
  return { crop: null, growth: 0, moisture: 40, pest: null, sparkle: 0 };
}

export function makeQuests() {
  return [
    { id: 'q1', text: 'Harvest 4 Moonpetal', crop: 'moonpetal', target: 4, progress: 0, reward: 60, done: false },
    { id: 'q2', text: 'Water 12 beds', crop: null, target: 12, progress: 0, reward: 35, done: false },
    { id: 'q3', text: 'Earn 150 gold', crop: null, target: 150, progress: 0, reward: 50, done: false },
  ];
}

export function createWorld(rng) {
  const world = {
    rng,
    day: 1,
    night: true, // the garden wakes at dusk; press N (Sleep tool) to flip day/night
    weather: 'clear',
    coins: 60,
    xp: 0,
    level: 1,
    stamina: 100,
    seeds: { tomato: 4, carrot: 4, pumpkin: 2, sunflower: 3, corn: 3, moonpetal: 3, starberry: 2, glowmelon: 2 },
    harvest: { tomato: 0, carrot: 0, pumpkin: 0, sunflower: 0, corn: 0, moonpetal: 0, starberry: 0, glowmelon: 0 },
    beds: Array.from({ length: BED_COUNT }, () => emptyBed()),
    selectedSeed: 'moonpetal',
    selectedTool: 'can',
    watering: false, // gardener is mid-pour (render draws the can + water arc)
    waterTarget: 8,
    waterAnim: 0,
    shopOpen: false,
    helpOpen: false,
    banner: null,
    bannerTimer: 0,
    quests: makeQuests(),
    ledger: { planted: 0, watered: 0, harvested: 0, earned: 0, sold: 0 },
    combo: 0,
    bestCombo: 0,
    message: 'Welcome to Moonlit Acres — plant by moonlight, harvest at the fair.',
    fireflies: Array.from({ length: 26 }, () => ({
      x: rng.next(), y: rng.next(), r: 1 + rng.next() * 1.6, ph: rng.next() * Math.PI * 2,
    })),
    stars: Array.from({ length: 70 }, () => ({ x: rng.next(), y: rng.next() * 0.55, r: 0.5 + rng.next() * 1.1 })),
    time: 0,
  };
  rollWeather(world);
  return world;
}

export function rollWeather(world) {
  const roll = world.rng.next();
  world.weather = roll < 0.55 ? 'clear' : roll < 0.75 ? 'cloudy' : roll < 0.88 ? 'rain' : 'meteor';
  if (world.weather === 'rain') {
    for (const bed of world.beds) bed.moisture = 100;
  }
}

export function moonMult(world) {
  return moonPhaseForDay(world.day).mult;
}

export function isFairDay(world) {
  return ((world.day - 1) % 28) + 1 === FAIR_DAY;
}

export function hasSynergy(world, i) {
  const bed = world.beds[i];
  if (!bed.crop) return false;
  const partner = bed.crop === 'moonpetal' ? 'starberry' : bed.crop === 'starberry' ? 'moonpetal' : null;
  if (!partner) return false;
  return bedNeighbours(i).some((j) => world.beds[j].crop === partner);
}

export function lanternBoosted(world, i) {
  return i === LANTERN_BED || bedNeighbours(LANTERN_BED).includes(i);
}

export function bedStage(world, i) {
  const bed = world.beds[i];
  if (!bed.crop) return -1;
  return stageOf(bed.crop, bed.growth);
}

export function plant(world, i, cropId) {
  const bed = world.beds[i];
  if (!bed || bed.crop || !CROPS[cropId]) return false;
  if ((world.seeds[cropId] ?? 0) <= 0) return false;
  if (world.stamina < 3) return false;
  world.seeds[cropId] -= 1;
  bed.crop = cropId;
  bed.growth = 0;
  bed.moisture = Math.max(bed.moisture, 45);
  bed.pest = null;
  bed.sparkle = 0;
  world.stamina -= 3;
  world.ledger.planted += 1;
  world.message = `Planted ${CROPS[cropId].name} in bed ${i + 1}.`;
  return true;
}

export function water(world, i) {
  const bed = world.beds[i];
  if (!bed || !bed.crop) return false;
  if (world.stamina < 5) return false;
  bed.moisture = 100;
  bed.wateredToday = true;
  world.stamina -= 5;
  world.watering = true;
  world.waterTarget = i;
  world.waterAnim = 1;
  world.ledger.watered += 1;
  bumpQuest(world, 'q2', 1);
  world.message = `Watered bed ${i + 1} — moisture 100%.`;
  return true;
}

export function spray(world, i) {
  const bed = world.beds[i];
  if (!bed || !bed.pest) return false;
  bed.pest = null;
  world.stamina = Math.max(0, world.stamina - 4);
  world.message = `Sprayed the ${bed.crop ? CROPS[bed.crop].name : 'bed'} — pest gone.`;
  return true;
}

export function compost(world, i) {
  const bed = world.beds[i];
  if (!bed || !bed.crop) return false;
  bed.growth += 0.6;
  world.stamina = Math.max(0, world.stamina - 4);
  world.message = `Compost fed bed ${i + 1} (+growth).`;
  return true;
}

export function harvest(world, i) {
  const bed = world.beds[i];
  if (!bed || !bed.crop) return false;
  if (bedStage(world, i) !== 5) return false;
  const crop = CROPS[bed.crop];
  const mult = crop.night ? moonMult(world) : 1;
  const value = Math.round(crop.sell * mult);
  world.harvest[bed.crop] += 1;
  world.ledger.harvested += 1;
  world.combo += 1;
  world.bestCombo = Math.max(world.bestCombo, world.combo);
  world.xp += 4;
  if (world.xp >= world.level * 20) { world.level += 1; world.xp = 0; }
  bumpQuest(world, 'q1', 1, bed.crop);
  bed.crop = null;
  bed.growth = 0;
  bed.moisture = 50;
  bed.pest = null;
  bed.sparkle = 0;
  world.message = `Harvested ${crop.name} (+1 basket, sells for ${value}g${mult > 1 ? `, moon x${mult}` : ''}).`;
  return true;
}

export function harvestValue(world) {
  let total = 0;
  for (const id of CROP_IDS) {
    const n = world.harvest[id] ?? 0;
    if (!n) continue;
    const crop = CROPS[id];
    const mult = crop.night ? moonMult(world) : 1;
    total += Math.round(crop.sell * mult) * n;
  }
  if (isFairDay(world)) total = Math.round(total * 1.5);
  return total;
}

export function sellAll(world) {
  const value = harvestValue(world);
  if (value <= 0) return 0;
  for (const id of CROP_IDS) world.harvest[id] = 0;
  world.coins += value;
  world.ledger.earned += value;
  world.ledger.sold += 1;
  bumpQuest(world, 'q3', value);
  world.combo = 0;
  world.message = `Sold the harvest for ${value} gold${isFairDay(world) ? ' — Harvest Fair x1.5!' : ''}.`;
  return value;
}

export function buySeed(world, cropId, n = 1) {
  const crop = CROPS[cropId];
  if (!crop) return false;
  const cost = crop.seed * n;
  if (world.coins < cost) return false;
  world.coins -= cost;
  world.seeds[cropId] = (world.seeds[cropId] ?? 0) + n;
  world.message = `Bought ${n}× ${crop.name} seed for ${cost}g.`;
  return true;
}

export function bumpQuest(world, id, amount, cropId = null) {
  const q = world.quests.find((x) => x.id === id);
  if (!q || q.done) return;
  if (id === 'q1' && cropId !== q.crop) return;
  q.progress = Math.min(q.target, q.progress + amount);
  if (q.progress >= q.target) {
    q.done = true;
    world.coins += q.reward;
    world.ledger.earned += q.reward;
    world.banner = `QUEST DONE: ${q.text}  +${q.reward}g`;
    world.bannerTimer = 5;
    world.message = `Quest complete: ${q.text} (+${q.reward}g).`;
  }
}

export function nextDay(world) {
  const phase = moonPhaseForDay(world.day);
  const fair = isFairDay(world);
  for (let i = 0; i < BED_COUNT; i += 1) {
    const bed = world.beds[i];
    if (!bed.crop) { bed.moisture = Math.max(0, bed.moisture - 10); continue; }
    const crop = CROPS[bed.crop];
    // Growth needs water in the soil; dry beds stall.
    if (bed.moisture > 0) {
      let gain = 1;
      if (crop.night) gain *= phase.mult; // moonlight is the night crops' sun
      else if (!world.night) gain *= 1;
      else gain *= 0.6; // day crops nap at night
      if (hasSynergy(world, i)) gain *= 1 + SYNERGY_BONUS;
      if (world.night && lanternBoosted(world, i)) gain += LANTERN_BONUS;
      if (world.weather === 'meteor' && crop.night) gain += METEOR_BONUS;
      if (bed.pest) gain *= 0.4; // pests stunt growth
      bed.growth += gain;
    }
    bed.moisture = Math.max(0, bed.moisture - 25);
    bed.sparkle = bedStage(world, i) === 5 ? 1 : 0;
    // Pests creep in on damp, crowded nights.
    if (!bed.pest && world.rng.next() < 0.06) {
      bed.pest = world.rng.pick(['aphid', 'snail', 'mildew']);
    }
  }
  world.day += 1;
  world.stamina = 100;
  world.combo = 0;
  world.night = !world.night; // each new day flips the light, like a real garden clock
  rollWeather(world);
  if (world.bannerTimer > 0) world.bannerTimer -= 1;
  if (world.bannerTimer === 0) world.banner = null;
  if (fair) {
    world.banner = 'HARVEST FAIR — DAY 28!  Sell everything x1.5';
    world.bannerTimer = 6;
  }
  world.message = `Day ${world.day} — ${moonPhaseForDay(world.day).name}, ${WEATHERS[world.weather].name.toLowerCase()}.`;
}

export function showBanner(world, text, sub) {
  world.banner = text;
  world.bannerTimer = 6;
  if (sub) world.message = sub;
}

export function tick(world, dt) {
  world.time += dt;
  if (world.waterAnim > 0) world.waterAnim = Math.max(0, world.waterAnim - dt * 1.6);
  else world.watering = false;
}
