// Snowbound Siege simulation. Runs only on the host. Pure data, no rendering.
// Coordinates: x left/right, z toward the camera (screen down), y up.

export const ARENA = { hx: 20, hz: 12 };
export const DUR = 120;
export const SIZES = { mediumAt: 0.7, largeAt: 1.15, max: 1.6, start: 0.32 };
const G = 20;
const PR = 0.6; // player radius
const SLOT_R = 0.72;
export const SHIELD_BRICKS = 7; // flag is shielded while its fort has more bricks than this
import { heightAt, gradAt, onIce, iceSeg, topK, level, rampsUpTo, ICE_SEGS, BELL, CLIFF } from './terrain.js';
export { ICE_SEGS };
export const CREEK_HALF = 0; // Lookout Hill has no central creek (kept for the dressing's layout maths)

export const TREES = [
  { x: -14.6, z: -9.6, r: 0.7, h: 4.5 }, { x: 14.6, z: -9.6, r: 0.7, h: 4.5 },
  { x: -8.4, z: -3.2, r: 0.85, h: 1.4, rock: true }, { x: 8.4, z: -3.2, r: 0.85, h: 1.4, rock: true }, // boulders on the middle terrace
];

export function fortLayout(team) {
  const s = team === 0 ? -1 : 1;
  const fx = s * 17.4;
  const slots = [];
  const R = 4.3, N = 7;
  for (let i = 0; i < N; i++) {
    const a = ((-62 + (124 * i) / (N - 1)) * Math.PI) / 180;
    const rx = -s * Math.cos(a), rz = Math.sin(a);
    const tx = -rz, tz = rx;
    slots.push({ x: fx + rx * R, z: rz * R, rot: Math.atan2(-tz, tx) });
  }
  return { flag: { x: fx, z: 0 }, slots };
}
export const FORTS = [fortLayout(0), fortLayout(1)];

const SPAWNS = [[-13.5, -3], [-13.5, 3], [13.5, -3], [13.5, 3]];

export function createSim(players, opts = {}) {
  // players: [{char, name, team, isBot}]
  const skill = opts.skill != null ? opts.skill : 0.6;
  let nextId = 1, evId = 1;
  const S = {
    t: 0, dur: opts.dur || DUR, sun: false, over: false, winner: -1, reason: '',
    teams: [{ flagHp: 3, hits: 0, shield: true }, { flagHp: 3, hits: 0, shield: true }],
    players: players.map((pl, i) => {
      const sp = SPAWNS[slotSpawn(players, i)];
      return {
        i, char: pl.char, name: pl.name, team: pl.team, isBot: !!pl.isBot,
        x: sp[0], z: sp[1], vx: 0, vz: 0, face: pl.team === 0 ? 0 : Math.PI,
        carry: 0, stun: 0, stunKind: 0, dodge: 0, dodgeCd: 0, throwT: 9, hitT: 9,
        hits: 0, flagHits: 0, bricks: 0, aHeld: 0, prevA: false, ap: 0, bp: 0, dunkSpawn: false, bellT: 0,
      };
    }),
    balls: [],
    slots: [FORTS[0].slots.map(() => 2), FORTS[1].slots.map(() => 2)],
    ice: new Array(ICE_SEGS).fill(0),
    powder: 0, bellCd: 0, // bell on the hilltop: deep powder for a while after it rings
    events: [],
  };

  function slotSpawn(pls, i) {
    // first player of each team takes the upper spawn
    const team = pls[i].team;
    const idx = pls.slice(0, i).filter((p) => p.team === team).length;
    return team * 2 + Math.min(idx, 1);
  }

  function ev(type, data) {
    S.events.push({ id: evId++, at: S.t, type, ...data });
  }

  const bots = players.map((pl, i) => (pl.isBot ? makeBot(i) : null));

  // ---------------------------------------------------------------- helpers
  const dist2 = (ax, az, bx, bz) => (ax - bx) ** 2 + (az - bz) ** 2;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  function iceBroken(seg) { return S.ice[seg] > 0 && S.ice[seg] < 4.2; }

  function stun(p, kind, time) {
    if (p.stun > 0 && p.stunKind === 3) return;
    p.stun = Math.max(p.stun, time); p.stunKind = kind; p.hitT = 0;
    if (p.carry) { ev('drop', { x: p.x, z: p.z, r: p.carry }); p.carry = 0; }
  }

  function hitPlayer(target, ball, kind) {
    const shooter = S.players[ball.owner];
    const time = kind === 'large' ? 2.0 : kind === 'medium' ? 1.4 : 1.0;
    stun(target, kind === 'large' ? 2 : 1, time);
    S.teams[ball.team].hits++;
    if (shooter) shooter.hits++;
    ev('hitPlayer', { x: target.x, z: target.z, p: target.i, by: ball.owner, kind });
  }

  function shielded(team) { return S.slots[team].reduce((a, h) => a + h, 0) > SHIELD_BRICKS; }
  function flagHit(team, ball) {
    const tm = S.teams[team];
    if (tm.flagHp <= 0) return;
    if (shielded(team)) { ev('shieldHit', { team }); return; }
    tm.flagHp--;
    const shooter = S.players[ball.owner];
    if (shooter) shooter.flagHits++;
    ev('flagHit', { team, hp: tm.flagHp, by: ball.owner });
    if (tm.flagHp <= 0) end(1 - team, 'flag');
  }

  function end(winner, reason) {
    if (S.over) return;
    S.over = true; S.winner = winner; S.reason = reason;
    ev('over', { winner, reason });
  }

  // ---------------------------------------------------------------- throwing
  function aimTarget(p, dirx, dirz, D, reach = 1) {
    const enemy = 1 - p.team;
    const fl = FORTS[enemy].flag;
    const best = { x: p.x + dirx * D, z: p.z + dirz * D, d: D };
    const cand = [];
    if (S.teams[enemy].flagHp > 0 && !shielded(enemy)) cand.push({ x: fl.x, z: fl.z, cone: 0.5, max: 22 * reach });
    for (const o of S.players) if (o.team === enemy && o.stun <= 0) cand.push({ x: o.x + o.vx * 0.5, z: o.z + o.vz * 0.5, cone: 0.35, max: 17 * reach });
    let bestScore = Infinity;
    for (const c of cand) {
      const dx = c.x - p.x, dz = c.z - p.z, d = Math.hypot(dx, dz);
      if (d < 3 || d > c.max) continue;
      const ang = Math.abs(angDiff(Math.atan2(dz, dx), Math.atan2(dirz, dirx)));
      if (ang > c.cone) continue;
      const score = ang * 10 + d * 0.1;
      if (score < bestScore) { bestScore = score; best.x = c.x; best.z = c.z; best.d = d; }
    }
    return best;
  }

  function release(p) {
    const r = p.carry; p.carry = 0; p.throwT = 0;
    const dx = Math.cos(p.face), dz = Math.sin(p.face), gy = heightAt(p.x, p.z);
    if (r < SIZES.mediumAt) {
      // tilt the throw up or down so it reaches whatever is ahead on the slope (target or ground 12 m out)
      const ah = aimTarget(p, dx, dz, 12), T = Math.max(0.2, ah.d / 21);
      const vy = 4.5 + clamp((heightAt(ah.x, ah.z) - gy) / T, -6, 8);
      S.balls.push({ id: nextId++, kind: 'small', r: 0.26, x: p.x + dx * 0.8, y: gy + 1.2, z: p.z + dz * 0.8, vx: dx * 21 + p.vx * 0.2, vy, vz: dz * 21 + p.vz * 0.2, owner: p.i, team: p.team, age: 0 });
      ev('throw', { p: p.i, kind: 'small' });
    } else if (r < SIZES.largeAt) {
      const reach = 1 + 0.12 * Math.max(0, gy); // high ground: lobs carry up to ~30% farther
      const tg = aimTarget(p, dx, dz, 13 * reach, reach);
      const sc = Math.random() * 1.1, sa = Math.random() * 6.283;
      tg.x += Math.cos(sa) * sc; tg.z += Math.sin(sa) * sc;
      const sx = p.x + dx * 0.8, sz = p.z + dz * 0.8, sy = gy + 1.5, ty = heightAt(tg.x, tg.z);
      const d = Math.hypot(tg.x - sx, tg.z - sz);
      const T = 0.85 + d / 32;
      S.balls.push({ id: nextId++, kind: 'medium', r: 0.42, x: sx, y: sy, z: sz, vx: (tg.x - sx) / T, vy: (0.5 * G * T * T + ty - sy) / T, vz: (tg.z - sz) / T, owner: p.i, team: p.team, age: 0, tx: tg.x, tz: tg.z });
      ev('throw', { p: p.i, kind: 'medium' });
    } else {
      S.balls.push({ id: nextId++, kind: 'large', r, x: p.x + dx * (PR + r + 0.05), y: gy + r, z: p.z + dz * (PR + r + 0.05), vx: dx * 14, vy: 0, vz: dz * 14, owner: p.i, team: p.team, age: 0, hitSlots: {} });
      ev('kick', { p: p.i });
    }
  }

  function tryBuild(p) {
    if (p.carry < SIZES.largeAt) return false;
    const slots = S.slots[p.team], lay = FORTS[p.team].slots;
    let best = -1, bestD = 2.8 * 2.8 + (p.carry + 0.6) ** 2;
    for (let k = 0; k < lay.length; k++) {
      if (slots[k] >= 2) continue;
      const d = dist2(p.x + Math.cos(p.face) * (p.carry + 0.6), p.z + Math.sin(p.face) * (p.carry + 0.6), lay[k].x, lay[k].z) + slots[k] * 2;
      if (d < bestD) { bestD = d; best = k; }
    }
    if (best < 0) return false;
    slots[best]++; p.carry = 0; p.throwT = 0;
    ev('build', { team: p.team, slot: best, h: slots[best], p: p.i });
    return true;
  }

  // ---------------------------------------------------------------- update
  function step(inputs, dt) {
    if (S.over) return;
    S.t += dt;
    if (!S.sun && S.t >= S.dur / 2) { S.sun = true; ev('sun', {}); }
    S.powder = Math.max(0, S.powder - dt); S.bellCd = Math.max(0, S.bellCd - dt);
    for (let k = 0; k < ICE_SEGS; k++) if (S.ice[k] > 0) { S.ice[k] = Math.max(0, S.ice[k] - dt); if (S.ice[k] === 0) ev('iceFix', { seg: k }); }

    S.players.forEach((p, i) => {
      const raw = p.isBot ? bots[i](dt) : inputs[i] || {};
      updatePlayer(p, raw, dt);
    });
    collidePlayers();
    updateBalls(dt);
    for (let t = 0; t < 2; t++) {
      const sh = shielded(t);
      if (S.teams[t].shield && !sh) ev('shieldDown', { team: t });
      if (!S.teams[t].shield && sh) ev('shieldUp', { team: t });
      S.teams[t].shield = sh;
    }
    if (S.events.length > 200) S.events.splice(0, S.events.length - 200);
    if (S.t >= S.dur) {
      const h0 = S.teams[0].hits, h1 = S.teams[1].hits;
      end(h0 === h1 ? -1 : h0 > h1 ? 0 : 1, h0 === h1 ? 'draw' : 'hits');
    }
  }

  function updatePlayer(p, inp, dt) {
    const ix = clamp(+inp.x || 0, -1, 1), iz = clamp(+inp.y || 0, -1, 1);
    const a = !!inp.a, b = !!inp.b;
    const ap = inp.ap != null ? inp.ap : p.ap + (a && !p.prevA ? 1 : 0);
    const bp = inp.bp != null ? inp.bp : p.bp + (b && !p.prevB ? 1 : 0);
    const aPressed = ap > p.ap, bPressed = bp > p.bp;
    p.ap = ap; p.bp = bp; p.prevA = a; p.prevB = b;
    p.throwT += dt; p.hitT += dt;
    p.dodgeCd = Math.max(0, p.dodgeCd - dt);
    p.safe = Math.max(0, (p.safe || 0) - dt);

    if (p.stun > 0) {
      p.stun -= dt;
      p.vx *= Math.max(0, 1 - dt * 6); p.vz *= Math.max(0, 1 - dt * 6);
      if (p.stun <= 0) {
        p.stun = 0;
        if (p.stunKind === 3) { const sp = SPAWNS[p.team * 2 + (p.z > 0 ? 1 : 0)]; p.x = sp[0]; p.z = sp[1]; p.vx = p.vz = 0; ev('respawn', { p: p.i }); }
        p.stunKind = 0; p.safe = 0.8;
      }
      p.bellT = 0;
      move(p, dt);
      return;
    }

    // the bell: stand under it for a few seconds to bury the hilltop in powder
    if (Math.hypot(p.x - BELL.x, p.z - BELL.z) < BELL.r && S.bellCd <= 0) {
      p.bellT += dt;
      if (p.bellT >= BELL.ring) { S.powder = BELL.powder; S.bellCd = BELL.cooldown; for (const o of S.players) o.bellT = 0; ev('bell', { p: p.i }); }
    } else p.bellT = 0;

    if (p.dodge > 0) {
      p.dodge -= dt;
      move(p, dt);
      return;
    }

    // B: build or dodge
    if (bPressed) {
      if (!tryBuild(p) && p.dodgeCd <= 0 && p.carry < SIZES.largeAt) {
        const l = Math.hypot(ix, iz);
        const dx = l > 0.2 ? ix / l : Math.cos(p.face), dz = l > 0.2 ? iz / l : Math.sin(p.face);
        p.vx = dx * 16; p.vz = dz * 16; p.dodge = 0.28; p.dodgeCd = 0.9;
        ev('dodge', { p: p.i });
        move(p, dt);
        return;
      }
    }

    // A: start / grow / release
    if (aPressed && !p.carry) { p.carry = SIZES.start; p.aHeld = 0; }
    const sp = Math.hypot(p.vx, p.vz);
    // slopes: downhill is faster and grows the ball faster, uphill the opposite; powder slows you but packs snow fast
    const [gx, gz] = gradAt(p.x, p.z);
    const powder = S.powder > 0 && topK(p.x, p.z) > 0.6;
    const vs = sp > 0.3 ? (gx * p.vx + gz * p.vz) / sp : 0;
    const growK = clamp(1 - 1.0 * vs, 0.5, 1.5) * (powder ? 2 : 1);
    if (p.carry) {
      p.aHeld += dt;
      p.carry = Math.min(SIZES.max, p.carry + 0.06 * sp * growK * dt);
      if (S.sun) p.carry = Math.max(SIZES.start, p.carry - 0.05 * dt);
      if (!a && (p.aHeld > 0.02 || !aPressed)) release(p);
    }

    const l = Math.hypot(ix, iz);
    const carryK = p.carry ? 1 - 0.45 * Math.max(0, (p.carry - SIZES.start) / (SIZES.max - SIZES.start)) : 1;
    const ms = l > 0.2 ? (gx * ix + gz * iz) / l : 0;
    const slopeK = clamp(1 - 0.55 * ms, 0.72, 1.22) * (powder ? 0.55 : 1);
    const speed = 7.2 * carryK * slopeK;
    const tx = ix * speed, tz = iz * speed;
    const slippery = onIce(p.x, p.z) && !iceBroken(iceSeg(p.x, p.z));
    const k = Math.min(1, dt * (slippery ? 2.2 : 12));
    p.vx += (tx - p.vx) * k; p.vz += (tz - p.vz) * k;
    if (l > 0.2) {
      const want = Math.atan2(iz, ix);
      const turn = p.carry >= SIZES.largeAt ? 5 : 16;
      p.face += clamp(angDiff(p.face, want), -turn * dt, turn * dt);
      p.face = Math.atan2(Math.sin(p.face), Math.cos(p.face));
    }
    move(p, dt);
    // fell in broken ice
    if (onIce(p.x, p.z) && iceBroken(iceSeg(p.x, p.z))) {
      stun(p, 3, 1.8);
      ev('dunk', { p: p.i, x: p.x, z: p.z });
    }
  }

  function move(p, dt) {
    // cliffs: you can't walk up anything steeper than a ramp, but you can always drop down
    const h0 = heightAt(p.x, p.z), steep = (x, z) => { const d = Math.hypot(x - p.x, z - p.z); return d > 1e-5 && (heightAt(x, z) - h0) / d > CLIFF.climb; };
    let nx = p.x + p.vx * dt, nz = p.z + p.vz * dt;
    if (steep(nx, nz)) {
      if (!steep(nx, p.z)) { nz = p.z; p.vz *= 0.3; }
      else if (!steep(p.x, nz)) { nx = p.x; p.vx *= 0.3; }
      else { nx = p.x; nz = p.z; p.vx *= 0.2; p.vz *= 0.2; }
    }
    p.x = nx; p.z = nz;
    // bounds
    if (p.x < -ARENA.hx + PR) { p.x = -ARENA.hx + PR; p.vx = Math.max(0, p.vx); }
    if (p.x > ARENA.hx - PR) { p.x = ARENA.hx - PR; p.vx = Math.min(0, p.vx); }
    if (p.z < -ARENA.hz + PR) { p.z = -ARENA.hz + PR; p.vz = Math.max(0, p.vz); }
    if (p.z > ARENA.hz - PR) { p.z = ARENA.hz - PR; p.vz = Math.min(0, p.vz); }
    // walls
    for (let t = 0; t < 2; t++) FORTS[t].slots.forEach((s, k) => { if (S.slots[t][k] > 0) pushOut(p, s.x, s.z, SLOT_R); });
    for (const tr of TREES) pushOut(p, tr.x, tr.z, tr.r);
    for (let t = 0; t < 2; t++) pushOut(p, FORTS[t].flag.x, FORTS[t].flag.z, 0.35);
  }

  function pushOut(p, x, z, r) {
    const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), min = r + PR;
    if (d < min && d > 1e-6) {
      const nx = dx / d, nz = dz / d;
      p.x = x + nx * min; p.z = z + nz * min;
      const vn = p.vx * nx + p.vz * nz;
      if (vn < 0) { p.vx -= vn * nx; p.vz -= vn * nz; }
    }
  }

  function collidePlayers() {
    const ps = S.players;
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const a = ps[i], b = ps[j];
      const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), min = PR * 2;
      if (d < min && d > 1e-6) {
        const nx = dx / d, nz = dz / d, push = (min - d) / 2;
        a.x -= nx * push; a.z -= nz * push; b.x += nx * push; b.z += nz * push;
      }
    }
  }

  function updateBalls(dt) {
    const out = [];
    for (const b of S.balls) {
      b.age += dt;
      let alive = b.kind === 'large' ? updateLarge(b, dt) : updateAir(b, dt);
      if (alive) out.push(b);
    }
    S.balls = out;
  }

  function updateAir(b, dt) {
    const px = b.x, pz = b.z, py = b.y;
    b.vy -= G * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    // players
    const ground = heightAt(b.x, b.z);
    for (const p of S.players) {
      if (p.team === b.team || p.dodge > 0 || p.stun > 0 || p.safe > 0) continue;
      const py0 = heightAt(p.x, p.z);
      if (b.y < py0 + 1.9 && b.y > py0 - 0.3 && dist2(p.x, p.z, b.x, b.z) < (PR + b.r) ** 2) {
        hitPlayer(p, b, b.kind);
        ev('splat', { x: b.x, y: b.y, z: b.z, kind: b.kind });
        return false;
      }
    }
    // walls (block anything below their height)
    for (let t = 0; t < 2; t++) {
      const lay = FORTS[t].slots;
      for (let k = 0; k < lay.length; k++) {
        const h = S.slots[t][k];
        if (h > 0 && b.y < h * 1.0 + b.r * 0.5 && dist2(lay[k].x, lay[k].z, b.x, b.z) < (SLOT_R + b.r) ** 2) {
          ev('splat', { x: b.x, y: b.y, z: b.z, kind: b.kind, wall: 1 });
          return false;
        }
      }
    }
    for (const tr of TREES) {
      if (b.y < heightAt(tr.x, tr.z) + tr.h && dist2(tr.x, tr.z, b.x, b.z) < (tr.r + b.r) ** 2) { ev('splat', { x: b.x, y: b.y, z: b.z, kind: b.kind, tree: 1 }); return false; }
    }
    // flags
    const enemy = 1 - b.team, fl = FORTS[enemy].flag;
    if (b.y < 3.6 && dist2(fl.x, fl.z, b.x, b.z) < (b.kind === 'medium' ? 1.1 : 0.6) ** 2) {
      if (b.kind === 'medium') flagHit(enemy, b);
      else ev('thunk', { team: enemy });
      ev('splat', { x: b.x, y: b.y, z: b.z, kind: b.kind });
      return false;
    }
    if (b.y <= ground) {
      if (b.kind === 'medium') {
        // splash damage on landing
        for (const p of S.players) if (p.team !== b.team && p.dodge <= 0 && p.stun <= 0 && !(p.safe > 0) && dist2(p.x, p.z, b.x, b.z) < 1.25 ** 2) hitPlayer(p, b, 'medium');
      }
      ev('splat', { x: b.x, y: ground, z: b.z, kind: b.kind, ground: 1 });
      return false;
    }
    if (Math.abs(b.x) > ARENA.hx + 4 || Math.abs(b.z) > ARENA.hz + 4) return false;
    void px; void pz; void py;
    return true;
  }

  function updateLarge(b, dt) {
    // gravity along the slope: downhill speeds it up, uphill slows it and can roll it back
    const [gx, gz] = gradAt(b.x, b.z), steep = Math.hypot(gx, gz);
    b.vx -= gx * 11 * dt; b.vz -= gz * 11 * dt;
    const sp = Math.hypot(b.vx, b.vz);
    const ns = Math.max(0, sp - 2.6 * dt);
    if (sp > 0) { b.vx *= ns / sp; b.vz *= ns / sp; }
    if (ns > 19) { b.vx *= 19 / ns; b.vz *= 19 / ns; }
    b.x += b.vx * dt; b.z += b.vz * dt;
    b.y = heightAt(b.x, b.z) + b.r;
    const crumble = (why) => { ev('crumble', { x: b.x, z: b.z, r: b.r, why }); return false; };
    b.slowT = ns < 2.2 ? (b.slowT || 0) + dt : 0;
    if (ns < 2.2 && (steep < 0.12 || b.slowT > 0.9)) return crumble('stop');
    if (b.age > 9) return crumble('stop');
    if (Math.abs(b.x) > ARENA.hx - b.r * 0.5 || Math.abs(b.z) > ARENA.hz - b.r * 0.5) return crumble('edge');
    // enemy walls
    const enemy = 1 - b.team, lay = FORTS[enemy].slots;
    for (let k = 0; k < lay.length; k++) {
      if (S.slots[enemy][k] <= 0) continue;
      if (b.hitSlots[k] && b.age - b.hitSlots[k] < 0.4) continue;
      if (dist2(lay[k].x, lay[k].z, b.x, b.z) < (SLOT_R + b.r * 0.9) ** 2) {
        S.slots[enemy][k]--; b.hitSlots[k] = b.age;
        const shooter = S.players[b.owner]; if (shooter) shooter.bricks++;
        ev('brick', { team: enemy, slot: k, h: S.slots[enemy][k], x: lay[k].x, z: lay[k].z, vx: b.vx, vz: b.vz });
        b.vx *= 0.55; b.vz *= 0.55;
        if (Math.hypot(b.vx, b.vz) < 3) return crumble('wall');
      }
    }
    for (const p of S.players) {
      if (p.team === b.team || p.dodge > 0 || (p.stun > 0 && p.stunKind === 2)) continue;
      if (dist2(p.x, p.z, b.x, b.z) < (PR + b.r) ** 2) {
        hitPlayer(p, b, 'large');
        const d = Math.hypot(p.x - b.x, p.z - b.z) || 1;
        p.vx = ((p.x - b.x) / d) * 9 + b.vx * 0.3; p.vz = ((p.z - b.z) / d) * 9 + b.vz * 0.3;
      }
    }
    for (const tr of TREES) if (dist2(tr.x, tr.z, b.x, b.z) < (tr.r + b.r) ** 2) return crumble('tree');
    const fl = FORTS[enemy].flag;
    if (dist2(fl.x, fl.z, b.x, b.z) < (0.5 + b.r) ** 2) { flagHit(enemy, b); return crumble('flag'); }
    // crack the creek
    if (onIce(b.x, b.z) && b.r >= 1.0) {
      const seg = iceSeg(b.x, b.z);
      if (S.ice[seg] <= 0) { S.ice[seg] = 5.2; ev('crack', { seg }); }
    }
    return true;
  }

  // ---------------------------------------------------------------- bots
  function makeBot(i) {
    const me = () => S.players[i];
    const role = players.filter((p, k) => k < i && p.team === players[i].team).length % 2 === 0 ? 'roller' : 'sniper';
    let st = { mode: 'idle', t: 0, wander: Math.random() * 6.28, stuckT: 0, lx: 0, lz: 0, react: 0, holdA: false, aim: null, dodgeT: 0 };
    const reactDelay = 0.45 - skill * 0.35;
    const noise = (1 - skill) * 0.35;

    function steer(tx, tz, slow) {
      const p = me();
      // climbing to a higher terrace: head for the nearest ramp first
      const myL = level(p.x, p.z), toL = level(tx, tz);
      if (toL > myL) {
        let best = null, bd = Infinity;
        for (const r of rampsUpTo(myL + 1)) { const d = Math.hypot(r.foot[0] - p.x, r.foot[1] - p.z) + Math.hypot(r.top[0] - tx, r.top[1] - tz); if (d < bd) { bd = d; best = r; } }
        if (best) {
          const onRamp = Math.hypot(best.foot[0] - p.x, best.foot[1] - p.z) < 1.2 || Math.hypot(best.top[0] - p.x, best.top[1] - p.z) < Math.hypot(best.top[0] - best.foot[0], best.top[1] - best.foot[1]);
          [tx, tz] = onRamp ? best.top : best.foot;
        }
      }
      const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
      if (d < 0.4) return { x: 0, y: 0 };
      const k = slow ? Math.min(1, d / 3) : 1;
      return { x: (dx / d) * k, y: (dz / d) * k };
    }
    function faceToward(tx, tz) {
      const p = me(), dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz) || 1;
      return { x: (dx / d) * 0.25, y: (dz / d) * 0.25 };
    }
    function aligned(tx, tz, tol) {
      const p = me();
      return Math.abs(angDiff(p.face, Math.atan2(tz - p.z, tx - p.x))) < tol;
    }
    function nearestEnemy() {
      const p = me(); let best = null, bd = Infinity;
      for (const o of S.players) if (o.team !== p.team && o.stunKind !== 3) { const d = dist2(o.x, o.z, p.x, p.z) + (o.stun > 0 ? 40 : 0); if (d < bd) { bd = d; best = o; } }
      return best;
    }
    function threat() {
      const p = me();
      for (const b of S.balls) {
        if (b.team === p.team || b.kind !== 'large') continue;
        const rx = p.x - b.x, rz = p.z - b.z, sp = Math.hypot(b.vx, b.vz) || 1;
        const along = (rx * b.vx + rz * b.vz) / sp;
        if (along < 0 || along > 6) continue;
        const perp = Math.abs(rx * b.vz - rz * b.vx) / sp;
        if (perp < b.r + PR + 0.4) return b;
      }
      return null;
    }
    function enemyWallTarget() {
      const p = me(), enemy = 1 - p.team, lay = FORTS[enemy].slots;
      let best = null, bd = Infinity;
      lay.forEach((s, k) => { if (S.slots[enemy][k] > 0) { const d = dist2(s.x, s.z, p.x, p.z) + Math.abs(k - 3) * 4; if (d < bd) { bd = d; best = s; } } });
      if (!best || !shielded(enemy)) return FORTS[enemy].flag;
      return best;
    }

    return function think(dt) {
      const p = me();
      st.t += dt; st.react -= dt; st.dodgeT -= dt;
      const out = { x: 0, y: 0, a: false, b: false };
      if (p.stun > 0) { st.holdA = false; st.mode = 'idle'; return out; }
      // stuck detection
      if (Math.hypot(p.x - st.lx, p.z - st.lz) < 0.05 * dt * 60 && (st.mode === 'go')) st.stuckT += dt; else st.stuckT = 0;
      st.lx = p.x; st.lz = p.z;
      if (st.stuckT > 0.8) { st.wander = Math.random() * 6.28; st.stuckT = 0; st.unstick = 0.6; }
      if (st.unstick > 0) { st.unstick -= dt; out.x = Math.cos(st.wander); out.y = Math.sin(st.wander); out.a = st.holdA; return out; }

      // dodge big balls
      const th = threat();
      if (th && st.dodgeT <= 0 && Math.random() < 0.25 + skill * 0.6) {
        st.dodgeT = 1.2;
        const side = Math.sign((p.x - th.x) * th.vz - (p.z - th.z) * th.vx) || 1;
        const sp = Math.hypot(th.vx, th.vz) || 1;
        out.x = (-th.vz / sp) * side; out.y = (th.vx / sp) * side;
        out.b = p.carry < SIZES.largeAt; out.a = st.holdA;
        return out;
      }

      // now and then a sniper climbs up to ring the bell
      st.bell = (st.bell || 0) - dt;
      if (role === 'sniper' && !p.carry && S.bellCd <= 0 && S.powder <= 0 && st.bell <= -4 && Math.random() < dt * 0.06 * (0.5 + skill)) st.bell = 6;
      if (st.bell > 0 && S.bellCd <= 0 && !p.carry) { const s = steer(BELL.x, BELL.z, true); out.x = s.x; out.y = s.y; st.mode = 'bell'; return out; }

      const enemy = nearestEnemy();
      if (role === 'roller' || (p.carry >= SIZES.mediumAt && p.carry < SIZES.largeAt && role === 'sniper' && st.mode === 'lob')) {
        if (role === 'roller') {
          // build a big ball, then kick it at the enemy wall (or flag)
          if (!p.carry) { st.holdA = true; st.mode = 'go'; st.wander = (Math.random() - 0.5) * 2; }
          if (p.carry && p.carry < SIZES.largeAt + 0.1 + skill * 0.2) {
            // roll in a loop on our side
            st.wander += dt * 0.9;
            const cx = (p.team === 0 ? -9 : 9), cz = 0;
            const mx = p.team === 0 ? 1 : -1; // mirrored loops so neither side gets a different path over the hill
            const tx = cx + mx * Math.cos(st.wander) * 5, tz = cz + Math.sin(st.wander) * 5.5;
            const s = steer(tx, tz); out.x = s.x; out.y = s.y; out.a = true; st.holdA = true;
            return out;
          }
          if (p.carry) {
            // repair own fort if it's badly damaged
            const own = S.slots[p.team].reduce((a, h) => a + h, 0);
            if (own < 8 && skill > 0.4) {
              const lay = FORTS[p.team].slots; let k = S.slots[p.team].findIndex((h) => h === 0); if (k < 0) k = S.slots[p.team].findIndex((h) => h < 2);
              if (k >= 0) {
                const s = lay[k], fx = FORTS[p.team].flag.x;
                const ox = s.x + (s.x - fx) * 0.55, oz = s.z * 1.55;
                const d = Math.hypot(ox - p.x, oz - p.z);
                if (d > 0.8) { const m = steer(ox, oz); out.x = m.x; out.y = m.y; out.a = true; return out; }
                const f = faceToward(s.x, s.z); out.x = f.x; out.y = f.y; out.a = true; out.b = aligned(s.x, s.z, 0.5); return out;
              }
            }
            const tgt = enemyWallTarget();
            const lx = tgt.x + (p.team === 0 ? -10 : 10), lz = tgt.z * 0.6 + (Math.random() - 0.5) * 0.2;
            const d = Math.hypot(lx - p.x, lz - p.z);
            if (d > 1.2 && !(Math.abs(p.x - tgt.x) < 13 && aligned(tgt.x, tgt.z, 0.12))) { const m = steer(lx, lz); out.x = m.x; out.y = m.y; out.a = true; return out; }
            const ax = tgt.x + (Math.random() - 0.5) * noise * 6, az = tgt.z + (Math.random() - 0.5) * noise * 6;
            if (!aligned(ax, az, 0.1 + noise * 0.3)) { const f = faceToward(ax, az); out.x = f.x; out.y = f.y; out.a = true; return out; }
            out.a = false; st.holdA = false; st.mode = 'idle';
            return out;
          }
        }
      }

      // sniper
      if (!enemy) return out;
      const fl = FORTS[1 - p.team].flag;
      // sometimes lob a medium at the flag
      if (!p.carry && st.react <= 0) {
        st.mode = !shielded(1 - p.team) && Math.random() < 0.55 ? 'lob' : 'snipe';
        st.react = reactDelay + Math.random() * 0.3;
        out.a = true; st.holdA = true; return out;
      }
      if (st.mode === 'lob' && p.carry) {
        if (p.carry < SIZES.mediumAt + 0.05) {
          st.wander += dt * 1.2;
          const s = steer(p.x + (p.team === 0 ? 1 : -1) * Math.cos(st.wander) * 3, p.z + Math.sin(st.wander) * 3); out.x = s.x; out.y = s.y; out.a = true; return out;
        }
        const d = Math.hypot(fl.x - p.x, fl.z - p.z);
        if (d > 15) { const s = steer(fl.x + (p.team === 0 ? -12 : 12), fl.z * 0.5); out.x = s.x; out.y = s.y; out.a = true; return out; }
        if (!aligned(fl.x, fl.z, 0.3)) { const f = faceToward(fl.x, fl.z); out.x = f.x; out.y = f.y; out.a = true; return out; }
        out.a = false; st.holdA = false; st.react = reactDelay + 0.6; return out;
      }
      // snipe: keep distance, aim with lead, tap-throw
      const d = Math.hypot(enemy.x - p.x, enemy.z - p.z);
      const tt = d / 21;
      const ax = enemy.x + enemy.vx * tt * skill + (Math.random() - 0.5) * noise * 4;
      const az = enemy.z + enemy.vz * tt * skill + (Math.random() - 0.5) * noise * 4;
      if (p.carry) {
        if (d > 12.5) { const s = steer(enemy.x, enemy.z); out.x = s.x; out.y = s.y; out.a = true; return out; }
        if (!aligned(ax, az, 0.12 + noise * 0.4)) { const f = faceToward(ax, az); out.x = f.x; out.y = f.y; out.a = true; return out; }
        out.a = false; st.holdA = false; st.react = reactDelay + 0.6 + Math.random() * 0.8; return out;
      }
      // reposition between throws
      if (d < 7) { const s = steer(p.x - (enemy.x - p.x), p.z - (enemy.z - p.z)); out.x = s.x; out.y = s.y; }
      else if (d > 13) { const s = steer(enemy.x, enemy.z); out.x = s.x; out.y = s.y; }
      else { st.wander += dt; out.x = (p.team === 0 ? 1 : -1) * Math.cos(st.wander) * 0.6; out.y = Math.sin(st.wander) * 0.6; }
      st.mode = 'go';
      return out;
    };
  }

  // ---------------------------------------------------------------- snapshot
  function snapshot(sinceEv) {
    const r2 = (v) => Math.round(v * 100) / 100;
    return {
      t: r2(S.t), dur: S.dur, sun: S.sun, over: S.over, winner: S.winner, reason: S.reason,
      teams: S.teams.map((t) => ({ flagHp: t.flagHp, hits: t.hits, shield: t.shield })),
      players: S.players.map((p) => ({
        i: p.i, char: p.char, name: p.name, team: p.team, isBot: p.isBot,
        x: r2(p.x), z: r2(p.z), vx: r2(p.vx), vz: r2(p.vz), face: r2(p.face), carry: r2(p.carry),
        stun: r2(p.stun), stunKind: p.stunKind, safe: r2(p.safe || 0), dodge: r2(p.dodge), throwT: r2(p.throwT), hitT: r2(p.hitT),
        hits: p.hits, flagHits: p.flagHits, bricks: p.bricks,
      })),
      balls: S.balls.map((b) => ({ id: b.id, kind: b.kind, r: r2(b.r), x: r2(b.x), y: r2(b.y), z: r2(b.z), vx: r2(b.vx), vy: r2(b.vy), vz: r2(b.vz), team: b.team, tx: b.tx != null ? r2(b.tx) : undefined, tz: b.tz != null ? r2(b.tz) : undefined })),
      slots: [S.slots[0].slice(), S.slots[1].slice()],
      ice: S.ice.map(r2), powder: r2(S.powder), bellCd: r2(S.bellCd),
      events: S.events.filter((e) => e.id > (sinceEv || 0) && S.t - e.at < 2),
    };
  }

  // hand a player over to a CPU (e.g. when a guest disconnects)
  function setBot(i) { const p = S.players[i]; if (!p || p.isBot) return; p.isBot = true; p.name = 'CPU'; bots[i] = makeBot(i); }

  return { state: S, step, snapshot, setBot };
}

export function angDiff(a, b) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
