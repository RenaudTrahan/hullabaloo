// Lookout Hill terrain, shared by the host sim and every client view so heights always agree.
// The ground rises in two snowy terraces toward the back, where the bell tower stands, so all the height
// faces the camera. Cliff edges can only be climbed on ramps (you can always jump down). An icy sled
// gully curves across the front between the two forts.
export const TIERS = [
  { cx: 0, cz: -4.6, rx: 12.6, rz: 7.6, h: 2.6, ramps: [[-6.6, 2.6], [6.6, 2.6], [-12.4, -4.6], [12.4, -4.6]] },
  { cx: 0, cz: -8.4, rx: 7.0, rz: 4.8, h: 2.6, ramps: [[-3.4, -3.9], [3.4, -3.9]] },
];
export const CLIFF = { edge: 0.42, ramp: 2.3, rampR: 2.7, climb: 1.05 }; // band half-widths (m), ramp reach, max climbable slope
export const GULLY = { half: 1.8, flat: 0.95, depth: 0.9, x0: 13.5, fade: 1.6, ice: 12 };
export const BELL = { x: 0, z: -8.8, r: 1.35, ring: 3, powder: 15, cooldown: 25 };
export const ICE_SEGS = 3;
export const ICE_SEG_LEN = (GULLY.ice * 2) / 3;
export const GULLY_SIDE = 1; // the gully runs across the near (camera) side

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

export function gullyZ(x, s = GULLY_SIDE) { const u = x / 13; return s * (4.8 + 4.7 * (1 - u * u)); }
function gullyFade(x) { return clamp((GULLY.x0 + GULLY.fade - Math.abs(x)) / GULLY.fade, 0, 1); }

// how much of tier t is under x,z (0..1), with the cliff band widened into a ramp near each ramp point
function tierK(t, x, z) {
  const T = TIERS[t];
  const d = (Math.hypot((x - T.cx) / T.rx, (z - T.cz) / T.rz) - 1) * Math.min(T.rx, T.rz) * 1.15;
  let w = CLIFF.edge;
  for (const [px, pz] of T.ramps) { const k = 1 - Math.hypot(x - px, z - pz) / CLIFF.rampR; if (k > 0) w = Math.max(w, CLIFF.edge + (CLIFF.ramp - CLIFF.edge) * smooth(0, 0.6, k)); }
  return smooth(w, -w, d);
}
export function topK(x, z) { return tierK(1, x, z); } // 1 on the bell terrace

// walkable height of the ground (the ice top inside the gully)
export function heightAt(x, z) {
  let h = 0;
  for (let t = 0; t < TIERS.length; t++) h += TIERS[t].h * tierK(t, x, z);
  const f = gullyFade(x);
  if (f > 0) {
    const d = Math.abs(z - gullyZ(x));
    if (d < GULLY.half) {
      const k = d < GULLY.flat ? 1 : 0.5 * (1 + Math.cos((Math.PI * (d - GULLY.flat)) / (GULLY.half - GULLY.flat)));
      h -= GULLY.depth * k * f;
    }
  }
  return h;
}

export function gradAt(x, z) {
  const e = 0.06;
  return [(heightAt(x + e, z) - heightAt(x - e, z)) / (2 * e), (heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e)];
}
export function level(x, z) { return Math.round(heightAt(x, z) / TIERS[0].h); } // 0 ground, 1 middle terrace, 2 bell terrace

export function onIce(x, z) { return Math.abs(x) <= GULLY.ice && Math.abs(z - gullyZ(x)) < GULLY.flat; }
export function iceSeg(x) { return clamp(Math.floor((x + GULLY.ice) / ICE_SEG_LEN), 0, ICE_SEGS - 1); }

// for CPU route-finding: the foot and top of each ramp up to a level
export function rampsUpTo(lvl) {
  const T = TIERS[lvl - 1]; if (!T) return [];
  return T.ramps.map(([px, pz]) => {
    const dx = px - T.cx, dz = pz - T.cz, l = Math.hypot(dx / T.rx, dz / T.rz) || 1, ox = dx / l / T.rx, oz = dz / l / T.rz, ol = Math.hypot(ox, oz) || 1;
    const nx = ox / ol, nz = oz / ol; // outward direction
    return { foot: [px + nx * 2.6, pz + nz * 2.6], top: [px - nx * 2.4, pz - nz * 2.4] };
  });
}
