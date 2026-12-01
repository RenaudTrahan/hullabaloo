// Tiny WebAudio synth: sound effects and a light procedural music loop. Never throws.
const A = {
  ctx: null, master: null, sfxBus: null, musicBus: null, muted: false, musicOn: false, musicTimer: null, step: 0, nextT: 0,
};

export function unlockAudio() {
  try {
    if (!A.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      A.ctx = new AC();
      A.master = A.ctx.createGain(); A.master.gain.value = A.muted ? 0 : 0.6; A.master.connect(A.ctx.destination);
      A.sfxBus = A.ctx.createGain(); A.sfxBus.gain.value = 0.9; A.sfxBus.connect(A.master);
      A.musicBus = A.ctx.createGain(); A.musicBus.gain.value = 0.22; A.musicBus.connect(A.master);
    }
    if (A.ctx.state === 'suspended') A.ctx.resume();
  } catch (e) { /* ignore */ }
}

export function setMuted(m) { A.muted = m; if (A.master) A.master.gain.value = m ? 0 : 0.6; }
export function isMuted() { return A.muted; }

function tone(freq, dur, { type = 'square', vol = 0.2, slide = 0, delay = 0, attack = 0.005, bus } = {}) {
  const c = A.ctx; if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(bus || A.sfxBus); o.start(t); o.stop(t + dur + 0.05);
}
let noiseBuf = null;
function noise(dur, { vol = 0.3, delay = 0, filter = 1200, type = 'lowpass', q = 0.7, bus } = {}) {
  const c = A.ctx; if (!c) return;
  if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = c.currentTime + delay;
  const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
  f.type = type; f.frequency.value = filter; f.Q.value = q; s.buffer = noiseBuf;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(bus || A.sfxBus); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
}

export function sfx(name, k = 1) {
  if (!A.ctx || A.muted) return;
  try {
    switch (name) {
      case 'throw': noise(0.18, { vol: 0.18 * k, filter: 2500, type: 'bandpass', q: 1.2 }); tone(500, 0.12, { type: 'sine', slide: 300, vol: 0.06 }); break;
      case 'lob': noise(0.3, { vol: 0.15, filter: 1500, type: 'bandpass' }); tone(300, 0.3, { type: 'sine', slide: 400, vol: 0.08 }); break;
      case 'kick': tone(90, 0.25, { type: 'sine', slide: -40, vol: 0.4 }); noise(0.25, { vol: 0.25, filter: 600 }); break;
      case 'splat': noise(0.16, { vol: 0.3 * k, filter: 1800 }); tone(220, 0.08, { type: 'triangle', slide: -120, vol: 0.08 }); break;
      case 'hit': noise(0.14, { vol: 0.35, filter: 2600 }); tone(880, 0.12, { type: 'square', slide: -500, vol: 0.12 }); tone(1320, 0.08, { type: 'sine', vol: 0.08, delay: 0.05 }); break;
      case 'freeze': tone(1800, 0.25, { type: 'sine', slide: 600, vol: 0.06 }); tone(2400, 0.2, { type: 'sine', vol: 0.05, delay: 0.06 }); break;
      case 'snowman': noise(0.4, { vol: 0.4, filter: 900 }); tone(160, 0.3, { type: 'triangle', slide: -80, vol: 0.2 }); break;
      case 'brick': noise(0.35, { vol: 0.45, filter: 700 }); tone(120, 0.2, { type: 'square', slide: -60, vol: 0.12 }); break;
      case 'build': tone(300, 0.08, { type: 'triangle', vol: 0.18 }); tone(450, 0.1, { type: 'triangle', vol: 0.18, delay: 0.07 }); noise(0.15, { vol: 0.2, filter: 1000, delay: 0.02 }); break;
      case 'crumble': noise(0.4, { vol: 0.25, filter: 900 }); break;
      case 'crack': tone(2200, 0.05, { type: 'square', vol: 0.12 }); tone(1500, 0.06, { type: 'square', vol: 0.1, delay: 0.06 }); tone(2600, 0.05, { type: 'square', vol: 0.1, delay: 0.13 }); noise(0.3, { vol: 0.2, filter: 4000, type: 'highpass', delay: 0.05 }); break;
      case 'dunk': noise(0.6, { vol: 0.45, filter: 1200 }); tone(300, 0.4, { type: 'sine', slide: -220, vol: 0.2 }); break;
      case 'dodge': noise(0.15, { vol: 0.12, filter: 3000, type: 'highpass' }); break;
      case 'flag': [0, 1, 2].forEach((i) => tone(988 * Math.pow(1.26, i), 0.35, { type: 'triangle', vol: 0.18, delay: i * 0.08 })); tone(196, 0.5, { type: 'sine', vol: 0.3 }); break;
      case 'shield': tone(1400, 0.25, { type: 'sine', slide: -300, vol: 0.12 }); noise(0.12, { vol: 0.1, filter: 5000, type: 'highpass' }); break;
      case 'shieldDown': [880, 660, 440, 330].forEach((f, i) => tone(f, 0.18, { type: 'sine', vol: 0.15, delay: i * 0.07 })); noise(0.5, { vol: 0.3, filter: 4000, type: 'highpass' }); break;
      case 'thunk': tone(260, 0.1, { type: 'triangle', vol: 0.15 }); break;
      case 'grow': tone(400 + k * 400, 0.05, { type: 'sine', vol: 0.04 }); break;
      case 'tick': tone(1200, 0.04, { type: 'square', vol: 0.06 }); break;
      case 'beep': tone(660, 0.14, { type: 'square', vol: 0.12 }); break;
      case 'go': tone(1320, 0.4, { type: 'square', vol: 0.12 }); tone(660, 0.4, { type: 'square', vol: 0.08 }); break;
      case 'select': tone(520, 0.06, { vol: 0.1 }); tone(780, 0.08, { vol: 0.1, delay: 0.05 }); break;
      case 'back': tone(400, 0.08, { vol: 0.1, slide: -150 }); break;
      case 'join': [523, 784].forEach((f, i) => tone(f, 0.12, { type: 'triangle', vol: 0.16, delay: i * 0.08 })); break;
      case 'sun': [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.3, { type: 'sine', vol: 0.1, delay: i * 0.06 })); break;
      case 'finish': [784, 988, 1175, 1568].forEach((f, i) => tone(f, i === 3 ? 0.6 : 0.14, { type: 'square', vol: 0.12, delay: i * 0.12 })); break;
      case 'win': [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.7 : 0.16, { type: 'square', vol: 0.11, delay: i * 0.13 })); break;
      case 'cheer': for (let i = 0; i < 10; i++) noise(0.25, { vol: 0.08, filter: 1500 + Math.random() * 2000, type: 'bandpass', q: 3, delay: i * 0.06 }); break;
      default: tone(440, 0.08, { vol: 0.08 });
    }
  } catch (e) { /* ignore */ }
}

// ---------------------------------------------------------------- music
// A bouncy, wintry loop: bass, plucky chords and a bell melody. 16-step pattern at 132 bpm.
const SCALE = [0, 2, 4, 7, 9];
const CHORDS = [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]]; // I vi IV V in C
const MEL = [12, -1, 16, 14, 12, -1, 9, 11, 12, -1, 14, 16, 19, 16, 14, -1];
const MEL2 = [16, -1, 14, 12, 9, -1, 12, 14, 16, -1, 19, 21, 19, 16, 14, 12];
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

function scheduleMusic() {
  const c = A.ctx; if (!c || !A.musicOn) return;
  const spb = 60 / 132 / 2; // eighth notes
  while (A.nextT < c.currentTime + 0.25) {
    const s = A.step % 64, bar = Math.floor(s / 16), k = s % 16;
    const ch = CHORDS[bar], root = 48 + ch[0];
    const when = A.nextT - c.currentTime;
    if (k % 4 === 0) tone(midi(root - 12), spb * 1.6, { type: 'triangle', vol: 0.35, delay: when, bus: A.musicBus });
    if (k % 4 === 2) tone(midi(root - 5), spb * 0.9, { type: 'triangle', vol: 0.2, delay: when, bus: A.musicBus });
    if (k % 2 === 1) ch.forEach((n) => tone(midi(60 + n), spb * 0.5, { type: 'square', vol: 0.025, delay: when, bus: A.musicBus }));
    if (k % 4 === 2) noise(0.05, { vol: 0.05, filter: 7000, type: 'highpass', delay: when, bus: A.musicBus });
    const mel = (Math.floor(A.step / 64) % 2 ? MEL2 : MEL)[k];
    if (mel >= 0) { tone(midi(72 + mel), spb * 1.4, { type: 'sine', vol: 0.12, delay: when, bus: A.musicBus }); tone(midi(84 + mel), spb * 0.6, { type: 'sine', vol: 0.03, delay: when, bus: A.musicBus }); }
    A.step++; A.nextT += spb;
  }
  void SCALE;
}

export function startMusic() {
  if (!A.ctx || A.musicOn) return;
  A.musicOn = true; A.step = 0; A.nextT = A.ctx.currentTime + 0.1;
  A.musicBus.gain.cancelScheduledValues(A.ctx.currentTime);
  A.musicBus.gain.setValueAtTime(0.22, A.ctx.currentTime);
  A.musicTimer = setInterval(scheduleMusic, 60);
}
export function stopMusic() {
  A.musicOn = false;
  if (A.musicTimer) clearInterval(A.musicTimer);
  A.musicTimer = null;
}
