// Pointer + keyboard input for Moonlit Acres. Hit-testing uses the same LAYOUT
// geometry as the renderer, so a click on a bed, tool, seed or button always
// lands where the player saw it. Actions are queued and drained by main.js.
import { LAYOUT, TOOLS, bedRect, CROP_IDS } from './config.js';
import { BED_COUNT } from './config.js';

export const ACTION_NONE = 0;
export const ACTION_NEXT_DAY = 1 << 0;
export const ACTION_TOGGLE_NIGHT = 1 << 1;
export const ACTION_SELL_ALL = 1 << 2;
export const ACTION_SHOP = 1 << 3;
export const ACTION_HELP = 1 << 4;

export function createInput(canvas, world, hooks) {
  let actions = 0;
  let click = null; // {x, y} in canvas pixels, consumed by main.js

  function toLocal(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * canvas.width,
      y: ((e.clientY - r.top) / r.height) * canvas.height,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    click = toLocal(e);
    hooks.onGesture();
  });

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    hooks.onGesture();
    if (k === 'n') { actions |= ACTION_TOGGLE_NIGHT; return; }
    if (k === 'enter' || k === ' ') { actions |= ACTION_NEXT_DAY; return; }
    if (k === 's') { actions |= ACTION_SHOP; return; }
    if (k === '?') { actions |= ACTION_HELP; return; }
    if (k === 'w') { world.selectedTool = 'can'; return; }
    if (k === 'h') { world.selectedTool = 'harvest'; return; }
    if (k === 'x') { world.selectedTool = 'spray'; return; }
    if (k === 'c') { world.selectedTool = 'compost'; return; }
    if (k === 'q') { world.selectedTool = 'hoe'; return; }
    const digit = Number.parseInt(k, 10);
    if (digit >= 1 && digit <= 8) {
      world.selectedSeed = CROP_IDS[digit - 1];
      world.selectedTool = 'seed';
    }
  });

  return {
    takeActions() {
      const a = actions;
      actions = ACTION_NONE;
      return a;
    },
    takeClick() {
      const c = click;
      click = null;
      return c;
    },
    // Resolve a canvas click into what was hit; main.js acts on the result.
    resolveClick(p) {
      if (!p) return null;
      const top = LAYOUT.topBar;
      if (p.y < top.h && p.x > 1080 && p.x < 1268 && p.y > 10 && p.y < 44) return { kind: 'nextDay' };
      const bot = LAYOUT.bottom;
      if (p.y > bot.y) {
        // tool strip: 8 tools across the left half
        for (let i = 0; i < TOOLS.length; i += 1) {
          const x = 10 + i * 62;
          if (p.x >= x && p.x < x + 56 && p.y > bot.y + 8 && p.y < bot.y + 52) {
            return { kind: 'tool', tool: TOOLS[i].id };
          }
        }
        // seed satchel: 8 packets in the middle
        for (let i = 0; i < CROP_IDS.length; i += 1) {
          const x = 520 + i * 62;
          if (p.x >= x && p.x < x + 56 && p.y > bot.y + 8 && p.y < bot.y + 52) {
            return { kind: 'seed', seed: CROP_IDS[i] };
          }
        }
        // harvest basket (right end) sells everything
        if (p.x > 1150 && p.x < 1270) return { kind: 'sellAll' };
        return null;
      }
      // right column: market rows buy seeds, harvest panel sells
      const right = LAYOUT.right;
      if (p.x > right.x && p.x < right.x + right.w) {
        const marketY = 184;
        if (p.y > marketY + 24 && p.y < marketY + 24 + 8 * 21) {
          const row = Math.floor((p.y - marketY - 24) / 21);
          if (p.x > right.x + 330) return { kind: 'buy', seed: CROP_IDS[row] };
          return { kind: 'seed', seed: CROP_IDS[row] };
        }
        if (p.y > 386 && p.y < 462 && p.x > right.x + 300) return { kind: 'sellAll' };
      }
      // beds
      for (let i = 0; i < BED_COUNT; i += 1) {
        const r = bedRect(i);
        if (p.x >= r.x && p.x < r.x + r.w && p.y >= r.y && p.y < r.y + r.h) {
          return { kind: 'bed', index: i };
        }
      }
      return null;
    },
  };
}
