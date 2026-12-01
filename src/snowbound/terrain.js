// Lookout Hill terrain, shared by the host sim and every client view so heights always agree.
// A round hill with a bell tower in the middle, and two icy sled gullies curving round its north and south flanks.
export const HILL = { h: 2.6, rx: 11, rz: 6.5 };
export const GULLY = { half: 1.8, flat: 0.95, depth: 0.75, x0: 13.5, fade: 1.6, ice: 12 };
export const BELL = { x: 0, z: 0, r: 1.35, ring: 3, powder: 15, cooldown: 25, powderR: 0.55 };
export const ICE_SEGS = 6; // 3 per gully
export const ICE_SEG_LEN = (GULLY.ice * 2) / 3;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// centre line of gully s (-1 = far/north, +1 = near/south): a bow from the fort corners out to z = ±9.5
export function gullyZ(x, s) { const u = x / 13; return s * (4.8 + 4.7 * (1 - u * u)); }
function gullyFade(x) { return clamp((GULLY.x0 + GULLY.fade - Math.abs(x)) / GULLY.fade, 0, 1); }

export function hillK(x, z) { return Math.hypot(x / HILL.rx, z / HILL.rz); } // 0 at the top, 1 at the foot

// walkable height of the ground (the ice top inside a gully)
export function heightAt(x, z) {
  const r = hillK(x, z);
  let h = r < 1 ? (HILL.h * (Math.cos(Math.PI * r) + 1)) / 2 : 0;
  const f = gullyFade(x);
  if (f > 0) {
    for (const s of [-1, 1]) {
      const d = Math.abs(z - gullyZ(x, s));
      if (d < GULLY.half) {
        const k = d < GULLY.flat ? 1 : 0.5 * (1 + Math.cos((Math.PI * (d - GULLY.flat)) / (GULLY.half - GULLY.flat)));
        h -= GULLY.depth * k * f;
      }
    }
  }
  return h;
}

export function gradAt(x, z) {
  const e = 0.06;
  return [(heightAt(x + e, z) - heightAt(x - e, z)) / (2 * e), (heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e)];
}

// which gully a point is in (-1 / +1), or 0
export function gullyOf(x, z, w = GULLY.flat) {
  if (Math.abs(x) > GULLY.ice) return 0;
  for (const s of [-1, 1]) if (Math.abs(z - gullyZ(x, s)) < w) return s;
  return 0;
}
export function onIce(x, z) { return gullyOf(x, z) !== 0; }
export function iceSeg(x, z) {
  const s = gullyOf(x, z, GULLY.half);
  const k = clamp(Math.floor((x + GULLY.ice) / ICE_SEG_LEN), 0, 2);
  return (s < 0 ? 0 : 3) + k;
}
