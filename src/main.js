// Hullabaloo app shell: title, lobby (local + online rooms), intro card, countdown, match, results.
import { createSim, DUR, SIZES } from './snowbound/sim.js';
import { createView, TEAMS } from './snowbound/view.js';
import { CHARACTERS } from './critter.js';
import { readDevice, listDevices, deviceLabel, pollPresses, syncPresses, initTouch, showTouch, touch, isKeyDown } from './input.js';
import { unlockAudio, sfx, startMusic, stopMusic, setMuted, isMuted } from './audio.js';
import { hostRoom, joinRoom } from './net.js';

const $ = (s) => document.querySelector(s);
const Q = new URLSearchParams(location.search);
const SKILLS = [{ name: 'Easy', v: 0.3 }, { name: 'Normal', v: 0.6 }, { name: 'Hard', v: 0.92 }];
const MATCH_DUR = +(Q.get('dur') || DUR);
const STEP = 1 / 60;
const AUTO = Q.get('auto') === '1';
const MAXDT = +(Q.get('maxdt') || 0.1);

const view = createView($('#c'), $('#labels'));
initTouch($('#app'));

// ---------------------------------------------------------------- state
const app = {
  role: 'none', // 'local' | 'host' | 'guest'
  myId: 'host',
  net: null,
  room: freshRoom(),
  sim: null, acc: 0,
  remoteIn: {}, // slot -> latest input from a guest
  base: {}, // device -> {ap,bp} at match start
  paused: false,
  attract: null,
  snaps: [], // guest snapshot buffer
  lastSnap: null,
  error: '',
  joinCode: (Q.get('join') || '').toUpperCase().slice(0, 4),
  stateT: 0,
};
function freshRoom() {
  return {
    screen: 'title', code: '', skill: 1,
    slots: [0, 1, 2, 3].map((i) => ({ kind: 'cpu', owner: null, dev: null, char: i, ready: false })),
    count: 0, introLeft: 0, results: null, msg: '',
  };
}
const isHost = () => app.role === 'local' || app.role === 'host';
const mine = (s) => s.kind === 'human' && s.owner === app.myId;

// ---------------------------------------------------------------- room logic (host side)
function setScreen(screen) {
  app.room.screen = screen; app.stateT = 0;
  if (screen === 'lobby') app.room.slots.forEach((s) => (s.ready = false));
  pushRoom(); renderUI();
}
function pushRoom() {
  if (app.role === 'host' && app.net) app.net.broadcast({ t: 'room', room: app.room });
}

function lobbyAction(owner, dev, act) {
  const R = app.room, slots = R.slots;
  const idx = slots.findIndex((s) => s.kind === 'human' && s.owner === owner && s.dev === dev);
  if (R.screen === 'lobby') {
    if (act === 'a') {
      if (idx < 0) {
        // join: team with fewer humans first
        const humans = (t) => slots.filter((s, i) => (i < 2 ? 0 : 1) === t && s.kind === 'human').length;
        const order = humans(0) <= humans(1) ? [0, 1, 2, 3] : [2, 3, 0, 1];
        const free = order.find((i) => slots[i].kind === 'cpu');
        if (free == null) return;
        Object.assign(slots[free], { kind: 'human', owner, dev, ready: false });
        sfx('join');
      } else { slots[idx].ready = !slots[idx].ready; sfx(slots[idx].ready ? 'select' : 'back'); }
    } else if (act === 'b' && idx >= 0) {
      Object.assign(slots[idx], { kind: 'cpu', owner: null, dev: null, ready: false }); sfx('back');
    } else if ((act === 'left' || act === 'right') && idx >= 0 && !slots[idx].ready && (act === 'left') === (idx >= 2)) {
      const other = idx < 2 ? [2, 3] : [0, 1];
      const j = other.find((k) => slots[k].kind === 'cpu');
      if (j != null) { const tmp = slots[idx]; slots[idx] = slots[j]; slots[j] = tmp; sfx('select'); }
    } else if ((act === 'up' || act === 'down') && idx >= 0 && !slots[idx].ready) {
      const cur = slots[idx].char, next = (cur + (act === 'down' ? 1 : 3)) % 4;
      const k = slots.findIndex((s) => s.char === next);
      slots[k].char = cur; slots[idx].char = next; sfx('select');
    }
    const humans = slots.filter((s) => s.kind === 'human');
    if (humans.length && humans.every((s) => s.ready)) startIntro();
  } else if (R.screen === 'intro') {
    if (act === 'a' && idx >= 0 && !slots[idx].ready) { slots[idx].ready = true; sfx('select'); }
    const humans = slots.filter((s) => s.kind === 'human');
    if (humans.every((s) => s.ready)) startCountdown();
  } else if (R.screen === 'results') {
    if (owner === 'host' && act === 'a' && app.stateT > 1.2) startIntro();
    if (owner === 'host' && act === 'b' && app.stateT > 1.2) backToLobby();
  }
  pushRoom(); renderUI();
}

function startIntro() {
  const R = app.room;
  view.hidePodium();
  R.results = null;
  R.slots.forEach((s) => (s.ready = false));
  const players = R.slots.map((s, i) => ({ char: s.char, team: i < 2 ? 0 : 1, isBot: s.kind === 'cpu', name: s.kind === 'cpu' ? 'CPU' : 'P' + (i + 1) }));
  app.sim = createSim(players, { skill: SKILLS[R.skill].v, dur: MATCH_DUR });
  app.acc = 0; app.remoteIn = {}; app.lastBroadcastEv = 0; lastEvForBanner = 0; lastHud = '';
  stopAttract();
  view.reset(); view.setCamMode('game');
  R.introLeft = AUTO ? 1 : 12;
  setScreen('intro');
}
function startCountdown() {
  app.room.count = 3; app.countT = 0;
  captureBase();
  setScreen('countdown');
  sfx('beep'); showBanner('3', 'count');
}
function backToLobby() {
  view.hidePodium(); app.sim = null;
  startAttract();
  setScreen('lobby');
}

// ---------------------------------------------------------------- local device polling
const dirPrev = {};
function pollLocal() {
  const acts = [];
  for (const p of pollPresses()) acts.push({ dev: p.dev, act: p.btn });
  for (const d of listDevices()) {
    const r = readDevice(d), pv = dirPrev[d] || {};
    const dir = Math.abs(r.x) > Math.abs(r.y) ? (r.x > 0.6 ? 'right' : r.x < -0.6 ? 'left' : '') : (r.y > 0.6 ? 'down' : r.y < -0.6 ? 'up' : '');
    if (dir && dir !== pv.dir) acts.push({ dev: d, act: dir });
    dirPrev[d] = { dir };
  }
  return acts;
}

function handleLocalActs(acts) {
  const scr = app.room.screen;
  for (const { dev, act } of acts) {
    if (scr === 'play' && act === 'start' && app.role === 'local') { togglePause(); continue; }
    if (scr === 'title') continue;
    if (scr === 'lobby' && act === 'start' && isHost()) { startIntro(); continue; }
    if (app.role === 'guest') { if (['lobby', 'intro'].includes(scr)) app.net.send({ t: 'act', dev, act }); continue; }
    if (['lobby', 'intro', 'results'].includes(scr)) lobbyAction('host', dev, act === 'start' ? 'a' : act);
  }
}

window.addEventListener('keydown', (e) => {
  unlock();
  if (e.code === 'Escape') {
    if (app.room.screen === 'play' && app.role === 'local') togglePause();
    else if (app.room.screen === 'lobby' && !document.activeElement.matches('input')) leaveToTitle();
  }
  if (e.code === 'KeyM' && !document.activeElement.matches('input')) toggleMute();
});
function unlock() {
  unlockAudio();
  if (!app.musicStarted) { app.musicStarted = true; startMusic(); }
}
window.addEventListener('pointerdown', unlock);

// ---------------------------------------------------------------- inputs for the match
function captureBase() { app.base = {}; for (const d of listDevices()) { const r = readDevice(d); app.base[d] = { ap: r.ap, bp: r.bp }; } }
function localInput(dev) {
  const r = readDevice(dev), b = app.base[dev] || (app.base[dev] = { ap: r.ap, bp: r.bp });
  return { x: Math.round(r.x * 100) / 100, y: Math.round(r.y * 100) / 100, a: r.a, b: r.b, ap: r.ap - b.ap, bp: r.bp - b.bp };
}
function gatherInputs() {
  return app.room.slots.map((s, i) => {
    if (s.kind !== 'human') return null;
    if (s.owner === 'host') return localInput(s.dev);
    return app.remoteIn[i] || null;
  });
}

// ---------------------------------------------------------------- attract mode (CPU match behind the menus)
function startAttract() {
  const players = [0, 1, 2, 3].map((i) => ({ char: i, team: i < 2 ? 0 : 1, isBot: true, name: 'CPU' }));
  app.attract = createSim(players, { skill: 0.7, dur: 90 });
  view.reset(); view.setCamMode('orbit');
}
function stopAttract() { app.attract = null; }

// ---------------------------------------------------------------- networking
async function hostOnline() {
  app.role = 'host'; app.myId = 'host';
  app.room = freshRoom(); app.room.screen = 'connecting'; renderUI();
  try {
    app.net = await hostRoom({
      onConnect: (conn) => { lastSeen.set(conn.peer, performance.now()); app.net.send(conn, { t: 'room', room: app.room }); toast('A friend connected'); sfx('join'); },
      onData: (conn, m) => onHostData(conn, m),
      onClose: (conn) => onGuestLeft(conn.peer),
      onError: (e) => console.warn('peer error', e && e.type),
    });
    app.room.code = app.net.code;
    setScreen('lobby');
  } catch (e) {
    app.role = 'none'; app.room = freshRoom(); app.error = 'Could not open an online room (' + ((e && e.type) || e) + '). Check your connection and try again.';
    renderUI();
  }
}
const lastSeen = new Map(); // guest peer id -> time of last message
function onHostData(conn, m) {
  lastSeen.set(conn.peer, performance.now());
  if (!m || typeof m !== 'object') return;
  if (m.t === 'act') lobbyAction(conn.peer, String(m.dev).slice(0, 8), String(m.act).slice(0, 8));
  else if (m.t === 'in' && m.inputs) {
    for (const k in m.inputs) {
      const i = +k, s = app.room.slots[i];
      if (s && s.kind === 'human' && s.owner === conn.peer) app.remoteIn[i] = m.inputs[k];
    }
  }
}
function onGuestLeft(peerId) {
  const R = app.room;
  lastSeen.delete(peerId);
  R.slots.forEach((s, i) => {
    if (s.kind === 'human' && s.owner === peerId) {
      Object.assign(s, { kind: 'cpu', owner: null, dev: null, ready: false });
      if (app.sim) app.sim.setBot(i);
    }
  });
  toast('A friend left. A CPU takes their place.');
  if (R.screen === 'intro' && R.slots.filter((s) => s.kind === 'human').every((s) => s.ready)) startCountdown();
  pushRoom(); renderUI();
}

async function joinOnline(code) {
  code = (code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  if (code.length !== 4) { app.error = 'Room codes have 4 letters.'; renderUI(); return; }
  app.role = 'guest'; app.room = freshRoom(); app.room.screen = 'connecting'; app.error = ''; renderUI();
  try {
    app.net = await joinRoom(code, {
      onData: (m) => onGuestData(m),
      onClose: () => { if (app.role === 'guest') { leaveToTitle(); app.error = 'The host closed the room.'; renderUI(); } },
    });
    app.myId = app.net.peer.id;
    app.room.code = code;
  } catch (e) {
    app.role = 'none'; app.room = freshRoom();
    app.error = (e && e.type === 'peer-unavailable') || (e && e.message === 'timeout') ? `No room found with code ${code}.` : 'Could not connect (' + ((e && e.type) || e) + ').';
    renderUI();
  }
}
function onGuestData(m) {
  app.hostSeen = performance.now();
  if (!m || typeof m !== 'object') return;
  if (m.t === 'room') {
    const prev = app.room.screen, prevCount = app.room.count;
    app.room = m.room;
    const scr = app.room.screen;
    if (scr !== prev) {
      app.stateT = 0;
      if (scr === 'lobby') { view.hidePodium(); app.snaps = []; if (!app.attract) startAttract(); }
      if (scr === 'intro') { stopAttract(); view.hidePodium(); view.reset(); view.setCamMode('game'); app.snaps = []; lastEvForBanner = 0; lastHud = ''; }
      if (scr === 'countdown') captureBase();
      if (scr === 'results' && app.room.results) view.showPodium(app.room.results);
      if (scr === 'finish') sfx('finish');
    }
    if (scr === 'countdown' && app.room.count !== prevCount) sfx(app.room.count > 0 ? 'beep' : 'go');
    renderUI();
  } else if (m.t === 'snap') {
    app.snaps.push({ rt: performance.now(), s: m.s });
    if (app.snaps.length > 30) app.snaps.shift();
  }
}

function leaveToTitle() {
  if (app.net) { app.net.close(); app.net = null; }
  app.role = 'none'; app.myId = 'host'; app.sim = null; app.paused = false; app.snaps = []; app.hostSeen = 0; lastSeen.clear();
  app.room = freshRoom();
  view.hidePodium();
  startAttract();
  renderUI();
}

// ---------------------------------------------------------------- guest snapshot interpolation
const INTERP = 0.11;
function interpSnap() {
  const buf = app.snaps; if (!buf.length) return null;
  const target = performance.now() - INTERP * 1000;
  let a = null, b = null;
  for (let i = 0; i < buf.length; i++) { if (buf[i].rt <= target) a = buf[i]; else { b = buf[i]; break; } }
  const events = [];
  for (const e of buf) if (e.rt <= target) for (const ev of e.s.events) events.push(ev);
  if (!a) return { ...buf[0].s, events: [] };
  if (!b) return { ...a.s, events };
  const t = (target - a.rt) / Math.max(1, b.rt - a.rt);
  const A = a.s, B = b.s;
  const L = (x, y) => x + (y - x) * t;
  const players = A.players.map((p, i) => {
    const q = B.players[i]; if (!q) return p;
    const jump = Math.hypot(q.x - p.x, q.z - p.z) > 3;
    return { ...p, x: jump ? q.x : L(p.x, q.x), z: jump ? q.z : L(p.z, q.z), face: p.face + angd(p.face, q.face) * t, carry: L(p.carry, q.carry), vx: q.vx, vz: q.vz };
  });
  const bmap = new Map(B.balls.map((x) => [x.id, x]));
  const balls = A.balls.map((x) => { const y = bmap.get(x.id); return y ? { ...x, x: L(x.x, y.x), y: L(x.y, y.y), z: L(x.z, y.z), r: L(x.r, y.r) } : x; });
  return { ...A, players, balls, events };
}
const angd = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

// ---------------------------------------------------------------- main loop
let last = performance.now(), netT = 0, inT = 0, uiT = 0, lastHud = '';
function tick(dt) {
  app.stateT += dt;
  if (app.room.screen !== 'title' && app.room.screen !== 'connecting') handleLocalActs(pollLocal()); else syncPresses();
  if (isHost()) hostTick(dt); else if (app.role === 'guest') guestTick(dt);
}
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(MAXDT, (now - last) / 1000); last = now;
  view.setWide(app.room.screen !== 'play');
  tick(dt);

  let snap = null, silent = false;
  if (app.attract) {
    app.attract.step([], dt);
    if (app.attract.state.over && app.attract.state.t > 3) { const a = app.attract; if (!a.endT) a.endT = 0; a.endT += dt; if (a.endT > 3) startAttract(); }
    snap = app.attract.snapshot(0); silent = true;
  } else if (app.role === 'guest') snap = interpSnap();
  else if (app.sim) snap = app.sim.snapshot(0);
  app.lastSnap = snap;
  view.frame(snap, dt, { silentEvents: silent });

  uiT += dt;
  if (uiT > 0.1) { uiT = 0; updateHud(snap); }
}
// Background work: keep the host's match running when its tab is hidden, and keep connections alive.
setInterval(() => {
  const now = performance.now();
  if (document.hidden && app.role === 'host') { const dt = Math.min(0.25, (now - last) / 1000); last = now; tick(dt); }
  if (app.role === 'guest' && app.net) {
    app.net.send({ t: 'ping' });
    if (app.hostSeen && now - app.hostSeen > 8000) { leaveToTitle(); app.error = 'Lost the connection to the host.'; renderUI(); }
  }
}, 250);
setInterval(() => {
  if (app.role !== 'host' || !app.net) return;
  app.net.broadcast({ t: 'ping' });
  if (!['play', 'countdown', 'intro', 'finish'].includes(app.room.screen)) pushRoom();
  const now = performance.now();
  for (const conn of [...app.net.conns]) {
    if (now - (lastSeen.get(conn.peer) || now) > 8000) { app.net.conns.delete(conn); try { conn.close(); } catch (e) { /* ignore */ } onGuestLeft(conn.peer); }
  }
}, 1000);

function hostTick(dt) {
  const R = app.room;
  if (R.screen === 'intro') {
    const before = Math.ceil(R.introLeft);
    R.introLeft -= dt;
    if (Math.ceil(R.introLeft) !== before) { pushRoom(); updateIntroTimer(); }
    if (R.introLeft <= 0) startCountdown();
  } else if (R.screen === 'countdown') {
    app.countT += dt;
    const c = 3 - Math.floor(app.countT / 0.8);
    if (c !== R.count) {
      R.count = c; sfx(c > 0 ? 'beep' : 'go'); showBanner(c > 0 ? String(c) : 'GO!', c > 0 ? 'count' : 'go');
      pushRoom();
    }
    if (app.countT >= 3 * 0.8) { R.count = 0; setScreen('play'); }
  } else if (R.screen === 'play' && app.sim && !app.paused) {
    app.acc += dt;
    const inputs = gatherInputs();
    while (app.acc >= STEP) { app.sim.step(inputs, STEP); app.acc -= STEP; }
    if (app.sim.state.over) { setScreen('finish'); showBanner('FINISH!', 'finish'); }
  } else if (R.screen === 'finish') {
    if (app.stateT > 2.6) {
      const s = app.sim.snapshot(0);
      R.results = { winner: s.winner, reason: s.reason, teams: s.teams, players: s.players.map((p) => ({ i: p.i, char: p.char, team: p.team, name: p.name, isBot: p.isBot, hits: p.hits, flagHits: p.flagHits, bricks: p.bricks })), over: true };
      view.showPodium(R.results);
      sfx(s.winner >= 0 ? 'win' : 'cheer');
      setScreen('results');
    }
  }
  // broadcast snapshots to guests
  if (app.role === 'host' && app.sim && ['intro', 'countdown', 'play', 'finish'].includes(R.screen)) {
    netT += dt;
    if (netT >= 0.05) {
      netT = 0;
      const s = app.sim.snapshot(app.lastBroadcastEv || 0);
      if (s.events.length) app.lastBroadcastEv = s.events[s.events.length - 1].id;
      app.net.broadcast({ t: 'snap', s });
    }
  }
  if (R.screen === 'intro' || R.screen === 'countdown') { /* keep */ }
}

function guestTick(dt) {
  const R = app.room;
  if (R.screen === 'play' || R.screen === 'countdown') {
    inT += dt;
    if (inT >= 1 / 30) {
      inT = 0;
      const inputs = {};
      R.slots.forEach((s, i) => { if (mine(s)) inputs[i] = localInput(s.dev); });
      if (Object.keys(inputs).length) app.net.send({ t: 'in', inputs });
    }
  }
  if (R.screen === 'countdown' && R.count !== app.lastCount) { app.lastCount = R.count; showBanner(R.count > 0 ? String(R.count) : 'GO!', R.count > 0 ? 'count' : 'go'); }
  if (R.screen === 'finish' && app.lastScreen !== 'finish') showBanner('FINISH!', 'finish');
  app.lastScreen = R.screen;
}

// ---------------------------------------------------------------- pause & mute
function togglePause() {
  app.paused = !app.paused;
  sfx(app.paused ? 'back' : 'select');
  renderUI();
}
function toggleMute() { setMuted(!isMuted()); $('#mute').classList.toggle('off', isMuted()); $('#mute').innerHTML = isMuted() ? ICON.muted : ICON.sound; }

// ---------------------------------------------------------------- HUD
const fmt = (t) => { t = Math.max(0, Math.ceil(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
let lastEvForBanner = 0;
function updateHud(snap) {
  const scr = app.room.screen;
  const show = ['countdown', 'play', 'finish'].includes(scr) && snap && !app.attract;
  $('#hud').classList.toggle('hidden', !show);
  showTouch(touch.enabled && ['countdown', 'play'].includes(scr) && localDeviceIs('touch'));
  $('#rotate').classList.toggle('show', touch.enabled && ['countdown', 'play'].includes(scr) && window.innerHeight > window.innerWidth * 1.1);
  if (!show) return;
  const left = snap.dur - snap.t;
  const key = [Math.ceil(left), snap.sun, snap.teams.map((t) => t.hits + ',' + t.flagHp + ',' + t.shield).join('|')].join('/');
  // banners from events
  for (const e of snap.events || []) {
    if (e.id <= lastEvForBanner) continue;
    lastEvForBanner = e.id;
    if (e.type === 'sun') showBanner('The sun is out!', 'sun', 'Snowballs start to melt');
    else if (e.type === 'shieldDown') showBanner('Shield down!', 'team' + e.team, `${TEAMS[e.team].name}' flag is open`);
    else if (e.type === 'flagHit' && e.hp > 0) showBanner('Flag hit!', 'team' + (1 - e.team), `${TEAMS[e.team].name}: ${e.hp} left`);
    else if (e.type === 'shieldUp') toast(`${TEAMS[e.team].name} rebuilt their shield`);
  }
  if (key === lastHud) return;
  lastHud = key;
  $('#timer').textContent = fmt(left);
  $('#timer').classList.toggle('low', left < 15);
  $('#sunicon').classList.toggle('on', !!snap.sun);
  for (let t = 0; t < 2; t++) {
    const tm = snap.teams[t];
    $(`#hits${t}`).textContent = tm.hits;
    $(`#hearts${t}`).innerHTML = [0, 1, 2].map((k) => `<span class="heart ${k < tm.flagHp ? '' : 'lost'}">${ICON.heart}</span>`).join('');
    $(`#shield${t}`).classList.toggle('on', !!tm.shield && tm.flagHp > 0);
  }
}
function touchSlot() { return app.room.slots.findIndex((s) => mine(s) && s.dev === 'touch'); }
function localDeviceIs(dev) { return app.room.slots.some((s) => mine(s) && s.dev === dev) || (app.room.screen === 'lobby' && !app.room.slots.some((s) => mine(s))); }

let bannerTimer = null;
function showBanner(text, kind = '', sub = '') {
  const b = $('#banner');
  b.className = 'banner ' + kind;
  b.innerHTML = `<div class="btext">${esc(text)}</div>${sub ? `<div class="bsub">${esc(sub)}</div>` : ''}`;
  void b.offsetWidth; b.classList.add('show');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => b.classList.remove('show'), kind === 'finish' ? 2400 : kind === 'count' ? 700 : 1600);
}
let toastTimer = null;
function toast(text) {
  const t = $('#toast'); t.textContent = text; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------------------------------------------------------------- screens (DOM)
const ICON = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3 1.7-1.8 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><g stroke-width="2.4" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></g></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke-width="2" stroke-linecap="round"/></svg>',
  muted: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke-width="2" stroke-linecap="round"/></svg>',
  full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke-width="2.4" stroke-linecap="round"/></svg>',
};

function blob(char, size = 56) {
  const c = CHARACTERS[char];
  return `<div class="blob f-${c.feature}" style="--c:${c.css};--s:${size}px"><i class="e l"></i><i class="e r"></i><i class="m"></i><b class="feat"></b></div>`;
}

function slotCard(s, i) {
  const c = CHARACTERS[s.char], team = i < 2 ? 0 : 1;
  const local = mine(s);
  let who = 'CPU', hint = '';
  if (s.kind === 'human') {
    who = 'P' + (i + 1);
    if (s.owner === app.myId) hint = deviceLabel(s.dev);
    else hint = s.owner === 'host' ? 'Host' : 'Online friend';
  }
  return `<div class="slot ${s.kind} ${local ? 'local' : ''} ${s.ready ? 'ready' : ''}" style="--team:${TEAMS[team].css}">
    ${blob(s.char)}
    <div class="sinfo"><div class="sname">${esc(c.name)}</div><div class="swho"><span class="pbadge">${who}</span> ${esc(hint)}</div></div>
    ${s.ready ? '<div class="check">READY</div>' : ''}
  </div>`;
}

function controlsHelp() {
  const pads = listDevices().filter((d) => d.startsWith('pad'));
  return `<div class="keys">
    <div><kbd>Space</kbd> WASD team</div><div><kbd>Enter</kbd> Arrows team</div><div><kbd>U</kbd> IJKL team</div><div><kbd>R</kbd> TFGH team</div>
    ${pads.length ? `<div><kbd>A</kbd> ${pads.length} gamepad${pads.length > 1 ? 's' : ''}</div>` : ''}${touch.enabled ? '<div><kbd>A</kbd> touch button</div>' : ''}
  </div>`;
}

function renderUI() {
  const R = app.room, el = $('#screen');
  const scr = R.screen;
  document.body.dataset.screen = scr;
  view.setLocalSlots(R.slots.map((x, i) => (mine(x) ? i : -1)).filter((i) => i >= 0));
  let h = '';
  if (scr === 'title') {
    h = `<div class="title-wrap">
      <div class="logo"><span>H</span><span>u</span><span>l</span><span>l</span><span>a</span><span>b</span><span>a</span><span>l</span><span>o</span><span>o</span></div>
      <div class="tag">Party minigames with friends · <b>Snowbound Siege</b> preview</div>
      <div class="menu">
        <button class="big" data-act="local">Play here<small>Same screen, keyboards and gamepads</small></button>
        <button class="big blue" data-act="host">Host online room<small>Friends join from their own device</small></button>
        <div class="joinrow"><input id="code" maxlength="4" placeholder="CODE" value="${esc(app.joinCode)}" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="big orange" data-act="join">Join</button></div>
      </div>
      ${app.error ? `<div class="err">${esc(app.error)}</div>` : ''}
      <div class="foot">An original game. Snowball fights, forts and flags.</div>
    </div>`;
  } else if (scr === 'connecting') {
    h = `<div class="panel center"><div class="spinner"></div><h2>${app.role === 'host' ? 'Opening a room…' : 'Joining room…'}</h2><button class="ghost" data-act="title">Cancel</button></div>`;
  } else if (scr === 'lobby') {
    const host = isHost();
    const link = R.code ? location.origin + location.pathname + '?join=' + R.code : '';
    const anyMine = R.slots.some(mine);
    h = `<div class="lobby">
      <div class="lhead">
        <button class="ghost small" data-act="title">‹ Back</button>
        <h1>Snowbound Siege</h1>
        ${R.code ? `<div class="code"><span>Room code</span><b>${R.code}</b><button class="small" data-act="copy" data-link="${esc(link)}">Copy invite link</button></div>` : '<div class="code local"><span>Playing on this screen</span></div>'}
      </div>
      <div class="teams">
        ${[0, 1].map((t) => `<div class="team" style="--team:${TEAMS[t].css};--teamd:${TEAMS[t].dark}"><div class="tname">${TEAMS[t].name}</div>${[t * 2, t * 2 + 1].map((i) => slotCard(R.slots[i], i)).join('')}</div>`).join('<div class="vs">VS</div>')}
      </div>
      ${touch.enabled ? `<div class="tjoin">${touchSlot() >= 0 ? `<button class="big ${R.slots[touchSlot()].ready ? 'blue' : 'start'}" data-act="t-a">${R.slots[touchSlot()].ready ? 'Not ready' : "I'm ready!"}</button><button class="ghost" data-act="t-b">Leave</button>` : '<button class="big" data-act="t-a">Join with touch</button>'}</div>` : ''}
      <div class="howjoin">${anyMine ? 'Press <b>A</b> when ready · <b>B</b> to leave · ←/→ switch team · ↑/↓ change critter' : 'Press <b>A</b> on your controls to join'}${controlsHelp()}</div>
      <div class="lfoot">
        ${host ? `<div class="skill"><span>CPU level</span>${SKILLS.map((s, k) => `<button class="pill ${R.skill === k ? 'on' : ''}" data-act="skill" data-k="${k}">${s.name}</button>`).join('')}</div>
          <button class="pill" data-act="shuffle">Shuffle teams</button>
          <button class="big start" data-act="start">Start!<small>Empty spots are CPUs</small></button>`
          : '<div class="wait">The host starts the match when everyone is ready.</div>'}
      </div>
    </div>`;
  } else if (scr === 'intro') {
    const humans = R.slots.map((s, i) => ({ s, i })).filter((x) => x.s.kind === 'human');
    h = `<div class="intro panel">
      <div class="ihead"><h1>Snowbound Siege</h1><div class="sub">2 vs 2 · ${fmt(MATCH_DUR)} · knock down their wall, then hit their flag</div></div>
      <div class="rules">
        <div class="rule"><div class="ri r1"></div><div><b>Hold A and move</b> to roll a snowball. It grows as you roll.</div></div>
        <div class="rule"><div class="ri r2"></div><div><b>Let go of A</b> to throw. <span class="sz s">Small</span> zips straight and freezes. <span class="sz m">Medium</span> lobs onto the target ring. <span class="sz l">Large</span> gets kicked: it smashes walls and turns players into snowmen.</div></div>
        <div class="rule"><div class="ri r3"></div><div><b>B</b> dodges. Pushing a large ball into your own wall, <b>B</b> builds a brick.</div></div>
        <div class="rule"><div class="ri r4"></div><div>Their flag is shielded while their wall stands. Break the wall, then land <b>3 medium or large hits</b> on the flag to win. Otherwise the team with the most hits wins.</div></div>
        <div class="rule"><div class="ri r5"></div><div>Halfway, <b>the sun comes out</b> and snowballs melt. Big balls crack the creek ice: don't fall in!</div></div>
      </div>
      <div class="ready-row">${humans.length ? humans.map(({ s, i }) => `<div class="rchip ${s.ready ? 'ready' : ''}" style="--team:${TEAMS[i < 2 ? 0 : 1].css}">${blob(s.char, 30)}<span>P${i + 1}</span>${s.ready ? '✓' : ''}</div>`).join('') : '<div class="rchip">CPU match</div>'}</div>
      ${touch.enabled && touchSlot() >= 0 && !R.slots[touchSlot()].ready ? '<div class="tjoin"><button class="big start" data-act="t-a">I\'m ready!</button></div>' : ''}
      <div class="ifoot">Press <b>A</b> when ready · starting in <b id="introT">${Math.max(0, Math.ceil(R.introLeft))}</b></div>
    </div>`;
  } else if (scr === 'results' && R.results) {
    const r = R.results;
    const title = r.winner >= 0 ? `${TEAMS[r.winner].name} win!` : "It's a draw!";
    const reason = r.reason === 'flag' ? 'Flag captured!' : r.reason === 'hits' ? `Most hits when time ran out (${r.teams[0].hits} – ${r.teams[1].hits})` : `Tied at ${r.teams[0].hits} hits each`;
    const best = (key) => { let m = 0, who = -1; r.players.forEach((p) => { if (p[key] > m) { m = p[key]; who = p.i; } }); return who; };
    const sharp = best('hits'), wreck = best('bricks'), cap = best('flagHits');
    const rows = [...r.players].sort((a, b) => (b.team === r.winner) - (a.team === r.winner) || b.hits - a.hits).map((p) => `
      <tr style="--team:${TEAMS[p.team].css}"><td>${blob(p.char, 26)}</td><td class="pn">${esc(CHARACTERS[p.char].name)} <span class="pbadge">${esc(p.name)}</span></td><td>${p.hits}</td><td>${p.flagHits}</td><td>${p.bricks}</td>
      <td class="aw">${p.i === sharp ? '<span>Sharpshooter</span>' : ''}${p.i === wreck ? '<span>Wrecking ball</span>' : ''}${p.i === cap ? '<span>Flag snatcher</span>' : ''}</td></tr>`).join('');
    h = `<div class="results">
      <div class="rhead" style="--team:${r.winner >= 0 ? TEAMS[r.winner].css : '#9aa7c7'}"><h1>${title}</h1><div class="sub">${esc(reason)}</div></div>
      <div class="panel rtable"><table><thead><tr><th></th><th></th><th>Hits</th><th>Flag</th><th>Bricks</th><th></th></tr></thead><tbody>${rows}</tbody></table>
      ${isHost() ? `<div class="rbtns"><button class="big start" data-act="rematch">Rematch<small>A</small></button><button class="big blue" data-act="lobby">Lobby<small>B</small></button></div>` : '<div class="wait">Waiting for the host…</div>'}</div>
    </div>`;
  }
  if (app.paused && scr === 'play') {
    h = `<div class="panel center pause"><h2>Paused</h2><button class="big" data-act="resume">Resume</button><button class="big blue" data-act="quit">Quit to title</button></div>`;
  }
  el.innerHTML = h;
  const codeIn = $('#code');
  if (codeIn) {
    codeIn.addEventListener('input', () => { codeIn.value = codeIn.value.toUpperCase().replace(/[^A-Z]/g, ''); app.joinCode = codeIn.value; });
    codeIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { unlock(); joinOnline(codeIn.value); } });
  }
}

$('#screen').addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  unlock();
  const act = b.dataset.act;
  b.blur();
  if (act !== 'copy') sfx('select');
  if (act === 'local') { app.role = 'local'; app.myId = 'host'; app.error = ''; app.room = freshRoom(); setScreen('lobby'); toast(touch.enabled ? 'Tap Join, or press A on a keyboard or gamepad' : 'Press A on your controls to join'); }
  else if (act === 'host') { app.error = ''; hostOnline(); }
  else if (act === 'join') joinOnline($('#code').value);
  else if (act === 'title') leaveToTitle();
  else if (act === 'copy') { const link = b.dataset.link; (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(() => toast('Invite link copied'), () => toast(link)); }
  else if (act === 'skill') { app.room.skill = +b.dataset.k; pushRoom(); renderUI(); }
  else if (act === 'shuffle') {
    const s = app.room.slots; for (let i = s.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [s[i], s[j]] = [s[j], s[i]]; }
    pushRoom(); renderUI();
  }
  else if (act === 't-a' || act === 't-b') {
    const a2 = act === 't-a' ? 'a' : 'b';
    if (app.role === 'guest') app.net.send({ t: 'act', dev: 'touch', act: a2 }); else lobbyAction('host', 'touch', a2);
  }
  else if (act === 'start') startIntro();
  else if (act === 'rematch') startIntro();
  else if (act === 'lobby') backToLobby();
  else if (act === 'resume') togglePause();
  else if (act === 'quit') leaveToTitle();
});

function updateIntroTimer() { const t = $('#introT'); if (t) t.textContent = Math.max(0, Math.ceil(app.room.introLeft)); }

// ---------------------------------------------------------------- top bar
$('#mute').innerHTML = ICON.sound;
$('#mute').addEventListener('click', () => { unlock(); toggleMute(); });
$('#fs').innerHTML = ICON.full;
$('#fs').addEventListener('click', () => { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else if (d.documentElement.requestFullscreen) d.documentElement.requestFullscreen().catch(() => {}); });
$('#hearts0').innerHTML = $('#hearts1').innerHTML = ICON.heart.repeat(3);
for (const t of [0, 1]) { $(`#shield${t}`).innerHTML = ICON.shield; $(`#tname${t}`).textContent = TEAMS[t].name; }
$('#sunicon').innerHTML = ICON.sun;

// keep the guest's view of the intro timer ticking
setInterval(() => { if (app.room.screen === 'intro') updateIntroTimer(); }, 250);

// ---------------------------------------------------------------- boot
startAttract();
renderUI();
requestAnimationFrame(loop);
if (app.joinCode.length === 4 && !AUTO) setTimeout(() => { renderUI(); }, 0);
if (AUTO) {
  app.role = 'local';
  app.room = freshRoom(); app.room.skill = +(Q.get('skill') || 1);
  if (Q.get('humans')) { const n = +Q.get('humans'); for (let i = 0; i < n; i++) Object.assign(app.room.slots[i], { kind: 'human', owner: 'host', dev: 'kb' + i }); }
  startIntro();
}
window.__app = app;
window.__view = view;
void SIZES; void isKeyDown; void stopMusic;
