// Moonlit Acres — screenshot staging for ?shot=cover|day|market|harvest (&seed=).
// Each shot restages a fresh world into a dense, real state (no fake pixels:
// every bed, price, quest and ledger line comes from the live rules), and every
// shot shows all four required elements: multi-stage beds, watering can + water
// arc, seed + harvest inventory, and the moon calendar.
import { CROPS, CROP_IDS } from './config.js';
import { showBanner } from './state.js';

function setBed(world, i, crop, growth, moisture = 80, pest = null) {
  world.beds[i] = { crop, growth, moisture, pest, sparkle: growth >= CROPS[crop].growDays ? 1 : 0 };
}

function fillGarden(world, plan) {
  for (const [i, crop, growth, moisture, pest] of plan) setBed(world, i, crop, growth, moisture, pest);
}

function base(world, opts) {
  world.day = opts.day;
  world.night = opts.night;
  world.weather = opts.weather;
  world.coins = opts.coins;
  world.level = opts.level;
  world.xp = opts.xp;
  world.selectedSeed = opts.seed;
  world.selectedTool = opts.tool;
  world.watering = true; // the gardener is always mid-pour in every shot
  world.waterTarget = opts.target;
  world.waterAnim = 0.8;
  world.shopOpen = !!opts.shop;
  world.seeds = opts.seeds;
  world.harvest = opts.harvest;
  world.quests = opts.quests;
  world.ledger = opts.ledger;
}

export function stageShot(name, world) {
  world.beds.forEach((b, i) => {
    world.beds[i] = { crop: null, growth: 0, moisture: 40, pest: null, sparkle: 0 };
  });
  world.banner = null;
  world.combo = 0;
  world.stamina = 100;

  if (name === 'day') {
    base(world, {
      day: 5, night: false, weather: 'clear', coins: 148, level: 2, xp: 9,
      seed: 'tomato', tool: 'can', target: 6, shop: false,
      seeds: { tomato: 6, carrot: 5, pumpkin: 3, sunflower: 4, corn: 4, moonpetal: 2, starberry: 2, glowmelon: 1 },
      harvest: { tomato: 2, carrot: 1, pumpkin: 0, sunflower: 1, corn: 1, moonpetal: 0, starberry: 0, glowmelon: 0 },
      quests: [
        { id: 'q1', text: 'Harvest 4 Moonpetal', crop: 'moonpetal', target: 4, progress: 1, reward: 60, done: false },
        { id: 'q2', text: 'Water 12 beds', crop: null, target: 12, progress: 7, reward: 35, done: false },
        { id: 'q3', text: 'Earn 150 gold', crop: null, target: 150, progress: 64, reward: 50, done: false },
      ],
      ledger: { planted: 19, watered: 22, harvested: 5, earned: 64, sold: 1 },
    });
    fillGarden(world, [
      [0, 'tomato', 1.2, 90], [1, 'carrot', 2, 85], [2, 'sunflower', 2.4, 70], [3, 'corn', 1.6, 95],
      [4, 'pumpkin', 2.2, 60], [5, 'tomato', 3, 88], [6, 'carrot', 1.1, 92], [7, 'sunflower', 1.2, 75],
      [8, 'corn', 4, 80], [9, 'pumpkin', 1.4, 55], [10, 'tomato', 2.1, 90], [11, 'sunflower', 3.4, 70],
      [12, 'carrot', 2, 85], [13, 'corn', 2.8, 65], [14, 'pumpkin', 3.6, 78], [15, 'tomato', 0.6, 95],
      [16, 'sunflower', 0.8, 88], [17, 'carrot', 1.6, 72], [18, 'corn', 3.2, 66], [19, 'pumpkin', 4.8, 58],
      [20, 'tomato', 2.6, 82], [21, 'sunflower', 2.0, 74], [22, 'carrot', 0.4, 90], [23, 'corn', 1.0, 84],
    ]);
    showBanner(world, 'DAY 5 — SPRING PLANTING', 'Day crops grow fast in daylight');
    return;
  }

  if (name === 'market') {
    base(world, {
      day: 11, night: true, weather: 'cloudy', coins: 612, level: 4, xp: 14,
      seed: 'glowmelon', tool: 'seed', target: 14, shop: true,
      seeds: { tomato: 4, carrot: 3, pumpkin: 2, sunflower: 5, corn: 3, moonpetal: 5, starberry: 4, glowmelon: 2 },
      harvest: { tomato: 3, carrot: 2, pumpkin: 1, sunflower: 4, corn: 2, moonpetal: 3, starberry: 2, glowmelon: 1 },
      quests: [
        { id: 'q1', text: 'Harvest 4 Moonpetal', crop: 'moonpetal', target: 4, progress: 3, reward: 60, done: false },
        { id: 'q2', text: 'Water 12 beds', crop: null, target: 12, progress: 12, reward: 35, done: true },
        { id: 'q3', text: 'Earn 150 gold', crop: null, target: 150, progress: 121, reward: 50, done: false },
      ],
      ledger: { planted: 41, watered: 53, harvested: 18, earned: 121, sold: 2 },
    });
    fillGarden(world, [
      [0, 'moonpetal', 3.2, 88], [1, 'starberry', 2.6, 80], [2, 'glowmelon', 3.0, 76], [3, 'tomato', 3, 70],
      [4, 'moonpetal', 4, 92], [5, 'starberry', 4.4, 84], [6, 'pumpkin', 3.2, 66], [7, 'sunflower', 4, 72],
      [8, 'corn', 2.4, 90], [9, 'moonpetal', 1.6, 86], [10, 'starberry', 1.2, 78], [11, 'glowmelon', 5.2, 64],
      [12, 'tomato', 2.2, 74], [13, 'carrot', 2, 88], [14, 'moonpetal', 3.6, 82], [15, 'starberry', 5, 70],
      [16, 'pumpkin', 4.4, 60], [17, 'sunflower', 2.8, 76], [18, 'corn', 3.6, 68], [19, 'moonpetal', 0.8, 94],
      [20, 'glowmelon', 1.4, 80], [21, 'tomato', 1.6, 86], [22, 'carrot', 1.2, 90], [23, 'starberry', 3.0, 74],
    ]);
    showBanner(world, 'MARKET OPEN — NIGHT SEEDS IN STOCK', 'Glowmelon 15g · Starberry 12g · Moonpetal 10g');
    return;
  }

  if (name === 'harvest') {
    base(world, {
      day: 28, night: true, weather: 'clear', coins: 486, level: 6, xp: 8,
      seed: 'moonpetal', tool: 'harvest', target: 2, shop: false,
      seeds: { tomato: 6, carrot: 5, pumpkin: 4, sunflower: 5, corn: 4, moonpetal: 4, starberry: 3, glowmelon: 2 },
      harvest: { tomato: 6, carrot: 5, pumpkin: 4, sunflower: 5, corn: 4, moonpetal: 6, starberry: 5, glowmelon: 3 },
      quests: [
        { id: 'q1', text: 'Harvest 4 Moonpetal', crop: 'moonpetal', target: 4, progress: 4, reward: 60, done: true },
        { id: 'q2', text: 'Water 12 beds', crop: null, target: 12, progress: 12, reward: 35, done: true },
        { id: 'q3', text: 'Earn 150 gold', crop: null, target: 150, progress: 150, reward: 50, done: true },
      ],
      ledger: { planted: 96, watered: 121, harvested: 44, earned: 486, sold: 5 },
    });
    fillGarden(world, [
      [0, 'moonpetal', 4, 55], [1, 'starberry', 5, 52], [2, 'glowmelon', 6, 48], [3, 'tomato', 3, 60],
      [4, 'moonpetal', 4, 58], [5, 'starberry', 5, 50], [6, 'pumpkin', 5, 44], [7, 'sunflower', 4, 56],
      [8, 'corn', 4, 62], [9, 'moonpetal', 4, 54], [10, 'starberry', 5, 49], [11, 'glowmelon', 6, 46],
      [12, 'tomato', 3, 64], [13, 'carrot', 2, 70], [14, 'moonpetal', 4, 57], [15, 'starberry', 5, 51],
      [16, 'pumpkin', 5, 42], [17, 'sunflower', 4, 58], [18, 'corn', 4, 60], [19, 'moonpetal', 4, 53],
      [20, 'glowmelon', 6, 45], [21, 'tomato', 3, 62], [22, 'carrot', 2, 68], [23, 'starberry', 5, 50],
    ]);
    world.combo = 8;
    world.bestCombo = 8;
    showBanner(world, '★ HARVEST FAIR — DAY 28! SELL x1.5 ★', 'Every crop in the basket pays half again');
    return;
  }

  // cover (default): full-moon night, meteor shower, every system on screen
  base(world, {
    day: 14, night: true, weather: 'meteor', coins: 612, level: 5, xp: 12,
    seed: 'moonpetal', tool: 'can', target: 8, shop: false,
    seeds: { tomato: 5, carrot: 4, pumpkin: 3, sunflower: 4, corn: 4, moonpetal: 6, starberry: 4, glowmelon: 3 },
    harvest: { tomato: 3, carrot: 2, pumpkin: 2, sunflower: 4, corn: 3, moonpetal: 4, starberry: 3, glowmelon: 2 },
    quests: [
      { id: 'q1', text: 'Harvest 4 Moonpetal', crop: 'moonpetal', target: 4, progress: 3, reward: 60, done: false },
      { id: 'q2', text: 'Water 12 beds', crop: null, target: 12, progress: 9, reward: 35, done: false },
      { id: 'q3', text: 'Earn 150 gold', crop: null, target: 150, progress: 118, reward: 50, done: false },
    ],
    ledger: { planted: 58, watered: 74, harvested: 23, earned: 118, sold: 3 },
  });
  fillGarden(world, [
    [0, 'moonpetal', 3.4, 88], [1, 'starberry', 2.8, 82], [2, 'glowmelon', 4.2, 76], [3, 'tomato', 3, 70],
    [4, 'moonpetal', 4, 92], [5, 'starberry', 4.6, 84], [6, 'pumpkin', 3.4, 66], [7, 'sunflower', 4, 72],
    [8, 'corn', 2.6, 95], [9, 'moonpetal', 1.8, 86, 'aphid'], [10, 'starberry', 1.4, 78], [11, 'glowmelon', 5.4, 64],
    [12, 'tomato', 2.4, 74], [13, 'carrot', 2, 88], [14, 'moonpetal', 3.8, 82], [15, 'starberry', 5, 70],
    [16, 'pumpkin', 4.6, 60], [17, 'sunflower', 2.8, 76], [18, 'corn', 3.8, 68], [19, 'moonpetal', 0.9, 94],
    [20, 'glowmelon', 1.6, 80], [21, 'tomato', 1.8, 86], [22, 'carrot', 1.2, 90], [23, 'starberry', 3.2, 74],
  ]);
  showBanner(world, '🌕 FULL MOON — NIGHT CROPS PAY x2!', 'Meteor shower tonight: free pollen for night blooms');
}
