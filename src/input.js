// Input devices: four keyboard layouts, gamepads, and an on-screen touch pad.
// Each device reads as { x, y, a, b, ap, bp } where ap/bp count presses (so quick taps survive the network).

export const KEYMAPS = [
  { id: 'kb0', label: 'WASD + Space / Shift', up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'], a: ['Space'], b: ['ShiftLeft', 'KeyE'] },
  { id: 'kb1', label: 'Arrows + Enter / R-Shift', up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], a: ['Enter', 'NumpadEnter'], b: ['ShiftRight', 'Slash'] },
  { id: 'kb2', label: 'IJKL + U / O', up: ['KeyI'], down: ['KeyK'], left: ['KeyJ'], right: ['KeyL'], a: ['KeyU'], b: ['KeyO'] },
  { id: 'kb3', label: 'TFGH + R / Y', up: ['KeyT'], down: ['KeyG'], left: ['KeyF'], right: ['KeyH'], a: ['KeyR'], b: ['KeyY'] },
];
const keys = new Set();
const GAME_KEYS = new Set(KEYMAPS.flatMap((m) => [...m.up, ...m.down, ...m.left, ...m.right, ...m.a, ...m.b]));
let typing = () => { const el = document.activeElement; return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA'); };

window.addEventListener('keydown', (e) => {
  if (typing()) return;
  keys.add(e.code);
  if (GAME_KEYS.has(e.code) && !e.metaKey && !e.ctrlKey) e.preventDefault();
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());
const any = (list) => list.some((k) => keys.has(k));
export const isKeyDown = (code) => keys.has(code);

const counters = {}; // device -> { ap, bp, pa, pb }

function rawRead(dev) {
  const out = { x: 0, y: 0, a: false, b: false, start: false };
  if (dev.startsWith('kb')) {
    if (typing()) return out;
    const m = KEYMAPS[+dev.slice(2)];
    out.x = (any(m.right) ? 1 : 0) - (any(m.left) ? 1 : 0);
    out.y = (any(m.down) ? 1 : 0) - (any(m.up) ? 1 : 0);
    if (out.x && out.y) { out.x *= Math.SQRT1_2; out.y *= Math.SQRT1_2; }
    out.a = any(m.a); out.b = any(m.b);
  } else if (dev.startsWith('pad')) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const p = pads && pads[+dev.slice(3)];
    if (p) {
      let x = p.axes[0] || 0, y = p.axes[1] || 0;
      const l = Math.hypot(x, y);
      if (l < 0.22) { x = 0; y = 0; } else if (l > 1) { x /= l; y /= l; }
      const btn = (i) => !!(p.buttons[i] && p.buttons[i].pressed);
      if (btn(12)) y = -1; if (btn(13)) y = 1; if (btn(14)) x = -1; if (btn(15)) x = 1;
      out.x = x; out.y = y; out.a = btn(0); out.b = btn(1) || btn(2); out.start = btn(9);
    }
  } else if (dev === 'touch') {
    out.x = touch.x; out.y = touch.y; out.a = touch.a; out.b = touch.b;
  }
  return out;
}

// Read a device and keep press counters up to date. Call once per frame per device.
export function readDevice(dev) {
  const r = rawRead(dev);
  const c = counters[dev] || (counters[dev] = { ap: 0, bp: 0, pa: false, pb: false, ra: 0, rb: 0 });
  if (r.a && !c.pa) c.ap++;
  if (r.b && !c.pb) c.bp++;
  // touch taps shorter than a frame
  if (dev === 'touch') { if (touch.tapA > c.ra) { if (!(r.a && !c.pa)) c.ap += touch.tapA - c.ra; c.ra = touch.tapA; } if (touch.tapB > c.rb) { if (!(r.b && !c.pb)) c.bp += touch.tapB - c.rb; c.rb = touch.tapB; } }
  c.pa = r.a; c.pb = r.b;
  return { x: r.x, y: r.y, a: r.a, b: r.b, ap: c.ap, bp: c.bp, start: r.start };
}

export function listDevices() {
  const devs = ['kb0', 'kb1', 'kb2', 'kb3'];
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (let i = 0; i < 4; i++) if (pads && pads[i]) devs.push('pad' + i);
  if (touch.enabled) devs.push('touch');
  return devs;
}
export function deviceLabel(dev) {
  if (dev.startsWith('kb')) return KEYMAPS[+dev.slice(2)].label;
  if (dev === 'touch') return 'Touch controls';
  return 'Gamepad ' + (+dev.slice(3) + 1);
}

// Edge-detecting helper for menus: returns which devices pressed A or B this frame.
const menuPrev = {};
export function pollPresses() {
  const res = [];
  for (const d of listDevices()) {
    const r = rawRead(d), p = menuPrev[d] || {};
    if (r.a && !p.a) res.push({ dev: d, btn: 'a' });
    if (r.b && !p.b) res.push({ dev: d, btn: 'b' });
    if (r.start && !p.start) res.push({ dev: d, btn: 'start' });
    menuPrev[d] = { a: r.a, b: r.b, start: r.start };
  }
  return res;
}
export function syncPresses() { for (const d of listDevices()) { const r = rawRead(d); menuPrev[d] = { a: r.a, b: r.b, start: r.start }; } }

// ---------------------------------------------------------------- touch pad
export const touch = { enabled: false, visible: false, x: 0, y: 0, a: false, b: false, tapA: 0, tapB: 0 };

export function initTouch(root) {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const forced = /[?&]touch=1/.test(location.search);
  touch.enabled = isTouch || forced;
  if (!touch.enabled) return;
  const el = document.createElement('div');
  el.className = 'touchpad hidden';
  el.innerHTML = `<div class="stick-zone"><div class="stick-base"><div class="stick-knob"></div></div></div>
    <div class="btn-zone"><button class="tbtn tb-b" aria-label="B">B</button><button class="tbtn tb-a" aria-label="A">A</button></div>`;
  root.appendChild(el);
  touch.el = el;
  const zone = el.querySelector('.stick-zone'), base = el.querySelector('.stick-base'), knob = el.querySelector('.stick-knob');
  let sid = null, cx = 0, cy = 0;
  const R = 56;
  zone.addEventListener('pointerdown', (e) => {
    sid = e.pointerId; try { zone.setPointerCapture(sid); } catch (err) { /* ignore */ }
    const r = zone.getBoundingClientRect();
    cx = e.clientX; cy = e.clientY;
    base.style.left = (cx - r.left) + 'px'; base.style.top = (cy - r.top) + 'px';
    base.classList.add('active');
    e.preventDefault();
  });
  zone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== sid) return;
    let dx = e.clientX - cx, dy = e.clientY - cy; const l = Math.hypot(dx, dy);
    if (l > R) { dx *= R / l; dy *= R / l; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const m = Math.min(1, l / R);
    touch.x = l > 6 ? (dx / (Math.hypot(dx, dy) || 1)) * m : 0;
    touch.y = l > 6 ? (dy / (Math.hypot(dx, dy) || 1)) * m : 0;
  });
  const end = (e) => { if (e.pointerId !== sid) return; sid = null; touch.x = touch.y = 0; knob.style.transform = ''; base.classList.remove('active'); };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  for (const [cls, key, tap] of [['.tb-a', 'a', 'tapA'], ['.tb-b', 'b', 'tapB']]) {
    const b = el.querySelector(cls);
    b.addEventListener('pointerdown', (e) => { touch[key] = true; touch[tap]++; b.classList.add('down'); try { b.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } e.preventDefault(); if (navigator.vibrate) navigator.vibrate(8); });
    const up = () => { touch[key] = false; b.classList.remove('down'); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  }
}
export function showTouch(on) {
  if (!touch.el) return;
  touch.visible = on;
  touch.el.classList.toggle('hidden', !on);
}
