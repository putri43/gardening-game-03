// Tiny WebAudio bleeps — no assets, no network. Created lazily on the first
// user gesture so browsers never autoplay-block it; silent when unavailable.
export function createSound() {
  let ctx = null;
  function ac() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch {
      return null;
    }
    return ctx;
  }
  function blip(freq, dur, type = 'sine', vol = 0.08, when = 0) {
    const c = ac();
    if (!c) return;
    try {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, c.currentTime + when);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + when + dur);
      o.connect(g).connect(c.destination);
      o.start(c.currentTime + when);
      o.stop(c.currentTime + when + dur + 0.02);
    } catch {
      // Audio is decoration; a failure must never break the game.
    }
  }
  return {
    plant() { blip(320, 0.12, 'triangle'); blip(480, 0.1, 'triangle', 0.06, 0.07); },
    water() { blip(520, 0.1, 'sine', 0.07); blip(660, 0.1, 'sine', 0.06, 0.08); blip(780, 0.14, 'sine', 0.05, 0.16); },
    harvest() { blip(523, 0.1, 'triangle', 0.09); blip(659, 0.1, 'triangle', 0.09, 0.08); blip(784, 0.18, 'triangle', 0.09, 0.16); },
    coin() { blip(988, 0.09, 'square', 0.05); blip(1319, 0.16, 'square', 0.05, 0.07); },
    error() { blip(160, 0.16, 'sawtooth', 0.05); },
    day() { blip(392, 0.12, 'triangle', 0.07); blip(523, 0.2, 'triangle', 0.07, 0.1); },
  };
}
