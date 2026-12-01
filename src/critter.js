// Glossy 3D critters in a GameCube/Wii-era party-game style. One sculpted body (a deformed, subdivided
// sphere with a head, a waist and a belly), painted texture faces swapped per expression, mitten hands,
// rounded boots and an original winter outfit per character with the team colour on a prominent piece.
// Geometries and textures are cached at module level and shared between critters.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const CHARACTERS = [
  { name: 'Bop', color: 0xe8312e, dark: 0x8f1620, css: '#e8312e', feature: 'horns' },
  { name: 'Zuzu', color: 0x2e7bea, dark: 0x153f96, css: '#2e7bea', feature: 'antenna' },
  { name: 'Mango', color: 0xffd020, dark: 0xd4780c, css: '#ffd020', feature: 'leaf' },
  { name: 'Fern', color: 0x3bbe4a, dark: 0x1d6e2c, css: '#3bbe4a', feature: 'ears' },
];

// Per-character outfit: team-colour piece(s), boots, accents. `accent` replaces the team colour when none is given.
const OUTFIT = [
  { accent: 0x2bb5a0, boot: 0x6b3f2a, outfit: 'beanie' }, // Bop: striped bobble beanie with horn holes
  { accent: 0xff6f9c, boot: 0x2f3a6b, outfit: 'earmuffs' }, // Zuzu: fluffy earmuffs + short scarf
  { accent: 0x8a5ad8, boot: 0x9a5a2c, outfit: 'vest' }, // Mango: quilted puffer vest
  { accent: 0xff9440, boot: 0x8c2f5c, outfit: 'scarf' }, // Fern: long scarf + knitted ear cozies
];

const PI = Math.PI, TAU = PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

// ------------------------------------------------------------------ body surface
// Body local space: origin on the ground contact, +y up, +z front. th = polar angle from the top, ph = azimuth (0 = front).
// One convex candy-plastic gumdrop: a round dome on top, a fuller rounded base, widest at head height. A single convex
// profile keeps one clean specular spot (a head/belly waist produced stacked highlight bands).
// Per-character silhouettes (all convex, so each keeps one clean specular spot). pT/pB < 1 fill out the dome/base,
// pear > 0 widens the bottom and narrows the top.
const SHAPES = [
  { key: 'bop', cy: 0.56, rx: 0.69, rz: 0.62, hT: 0.48, hB: 0.54, pT: 1, pB: 0.7, pear: 0 }, // squat and wide
  { key: 'zuzu', cy: 0.6, rx: 0.56, rz: 0.53, hT: 0.64, hB: 0.58, pT: 0.82, pB: 0.62, pear: 0 }, // tall dome
  { key: 'mango', cy: 0.52, rx: 0.58, rz: 0.55, hT: 0.62, hB: 0.5, pT: 1, pB: 0.7, pear: 0.16 }, // pear, wide bottom
  { key: 'fern', cy: 0.64, rx: 0.6, rz: 0.55, hT: 0.52, hB: 0.62, pT: 1, pB: 0.75, pear: 0 }, // round
];
let BODY = SHAPES[3]; // the shape being built (set synchronously by createCritter)
const BODY_Y = 0.06; // body group height inside `bounce` (boots fill the gap)

function bodyPoint(th, ph, out) {
  th = clamp(th, 0, PI);
  const c = Math.cos(th), sn = Math.sin(th);
  const rad = Math.pow(sn, c >= 0 ? BODY.pT : BODY.pB) * (1 - BODY.pear * c);
  const y = BODY.cy + c * (c >= 0 ? BODY.hT : BODY.hB);
  const sp = Math.sin(ph), cp = Math.cos(ph);
  return out.set(rad * sp * BODY.rx, y, rad * cp * BODY.rz);
}

// Outward normal of any (th, ph) -> point surface, by finite differences (allocates; only used while building).
function surfNormal(fn, th, ph, out) {
  const e = 1e-3; th = clamp(th, 2e-3, PI - 2e-3);
  const a = fn(th + e, ph, new THREE.Vector3()), b = fn(th - e, ph, new THREE.Vector3());
  const c = fn(th, ph + e, new THREE.Vector3()), d = fn(th, ph - e, new THREE.Vector3());
  return out.crossVectors(a.sub(b), c.sub(d)).normalize();
}
const offsetSurface = (off) => (th, ph, out) => {
  bodyPoint(th, ph, out);
  const o = off(th, ph);
  if (o) out.addScaledVector(surfNormal(bodyPoint, th, ph, new THREE.Vector3()), o);
  return out;
};

// A grid patch of the (offset) body surface.
function patchGeo({ th0, th1, ph0 = -PI, ph1 = PI, nu, nv, off = null, uv = (u, v) => [u, v], color = null }) {
  const S = off ? offsetSurface(off) : bodyPoint;
  const pos = [], nor = [], uvs = [], col = [];
  const P = new THREE.Vector3(), N = new THREE.Vector3();
  for (let j = 0; j <= nv; j++) {
    const th = th0 + ((th1 - th0) * j) / nv;
    for (let i = 0; i <= nu; i++) {
      const ph = ph0 + ((ph1 - ph0) * i) / nu;
      S(th, ph, P); surfNormal(S, th, ph, N);
      pos.push(P.x, P.y, P.z); nor.push(N.x, N.y, N.z);
      uvs.push(...uv(i / nu, j / nv, th, ph));
      if (color) { const c = color(th, ph); col.push(c.r, c.g, c.b); }
    }
  }
  const idx = [];
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

// A soft tube that wraps the body at polar angle `th` (scarf, hat cuff, vest collar).
function ringGeo({ th, nu = 40, nv = 10, r = 0.07, h = 0.08, push = 0, wob = 0, uRep = 6, vRep = 1 }) {
  const pos = [], nor = [], uvs = [];
  const C = new THREE.Vector3(), N = new THREE.Vector3(), T = new THREE.Vector3(), A = new THREE.Vector3(), P = new THREE.Vector3(), Q = new THREE.Vector3();
  for (let i = 0; i <= nu; i++) {
    const ph = -PI + (TAU * i) / nu;
    bodyPoint(th, ph, C); surfNormal(bodyPoint, th, ph, N);
    bodyPoint(th + 1e-3, ph, A); bodyPoint(th - 1e-3, ph, T); T.sub(A).normalize(); // points up along the surface
    const rr = r * (1 + wob * Math.sin(ph * 9));
    C.addScaledVector(N, rr * 0.6 + push);
    for (let j = 0; j <= nv; j++) {
      const ps = (TAU * j) / nv, cs = Math.cos(ps), sn = Math.sin(ps);
      P.copy(C).addScaledVector(N, cs * rr).addScaledVector(T, sn * h);
      Q.copy(N).multiplyScalar(cs / rr).addScaledVector(T, sn / h).normalize();
      pos.push(P.x, P.y, P.z); nor.push(Q.x, Q.y, Q.z); uvs.push((i / nu) * uRep, (j / nv) * vRep);
    }
  }
  const idx = [];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * (nv + 1) + j, b = (i + 1) * (nv + 1) + j;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  return g;
}

// Recompute normals and average them across seams / poles so deformed primitives shade smoothly.
function smoothNormals(geo) {
  geo.computeVertexNormals();
  const p = geo.attributes.position, n = geo.attributes.normal, map = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = `${Math.round(p.getX(i) * 1e4)},${Math.round(p.getY(i) * 1e4)},${Math.round(p.getZ(i) * 1e4)}`;
    let e = map.get(k);
    if (!e) map.set(k, (e = { x: 0, y: 0, z: 0, ids: [] }));
    e.x += n.getX(i); e.y += n.getY(i); e.z += n.getZ(i); e.ids.push(i);
  }
  for (const e of map.values()) {
    if (e.ids.length < 2) continue;
    const l = Math.hypot(e.x, e.y, e.z) || 1;
    for (const id of e.ids) n.setXYZ(id, e.x / l, e.y / l, e.z / l);
  }
  return geo;
}
function deform(geo, fn) {
  const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); fn(v, i); p.setXYZ(i, v.x, v.y, v.z); }
  return smoothNormals(geo);
}
function scaleUV(geo, su, sv) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  return geo;
}
function paintColors(geo, fn) {
  const p = geo.attributes.position, col = [], v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const c = fn(v); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return geo;
}

// ------------------------------------------------------------------ face (painted textures)
const FW = 512, FH = 256;
const F_PH = 1.0, F_TH0 = 0.9, F_TH1 = 1.86; // face decal patch on the body
const EYE_TH = 1.22, EYE_PH = 0.3, MOUTH_DY = 0.4; // eye row and mouth offset (radians)
const NAVY = '#1a1f3a';

function faceCanvas(draw) {
  const cv = document.createElement('canvas'); cv.width = FW; cv.height = FH;
  const g = cv.getContext('2d');
  g.setTransform(FW / (2 * F_PH), 0, 0, FH / (F_TH1 - F_TH0), FW / 2, ((EYE_TH - F_TH0) * FH) / (F_TH1 - F_TH0));
  g.lineCap = 'round'; g.lineJoin = 'round';
  draw(g);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const ell = (g, x, y, rx, ry, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); };

function blush(g, k = 1) {
  for (const s of [-1, 1]) {
    g.save(); g.translate(s * 0.62, 0.27); g.scale(1, 0.62);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 0.15);
    gr.addColorStop(0, `rgba(255,150,175,${0.6 * k})`); gr.addColorStop(0.55, `rgba(255,155,180,${0.36 * k})`); gr.addColorStop(1, 'rgba(255,160,185,0)');
    g.fillStyle = gr; ell(g, 0, 0, 0.15, 0.15); g.fill(); g.restore();
  }
}
// One open eye. s = -1 viewer-left, +1 viewer-right. lid: [yOuter, yInner] cut line relative to the eye centre, or null.
function eyeOpen(g, s, { lid = null, look = [0, 0.02], ry = 0.235, rx = 0.19 } = {}) {
  const cx = s * EYE_PH, cy = 0;
  g.save();
  if (lid) { g.beginPath(); g.moveTo(cx + s * 0.32, cy + lid[0]); g.lineTo(cx - s * 0.32, cy + lid[1]); g.lineTo(cx - s * 0.32, cy + 0.5); g.lineTo(cx + s * 0.32, cy + 0.5); g.closePath(); g.clip(); }
  g.fillStyle = '#ffffff'; ell(g, cx, cy, rx, ry); g.fill();
  const px = cx - s * 0.03 + look[0], py = cy + 0.03 + look[1];
  g.save(); ell(g, cx, cy, rx, ry); g.clip();
  g.fillStyle = NAVY; ell(g, px, py, rx * 0.6, ry * 0.8); g.fill();
  g.restore();
  g.strokeStyle = '#2a2f55'; g.lineWidth = 0.016; ell(g, cx, cy, rx, ry); g.stroke();
  if (lid) { // lid edge line
    g.save(); ell(g, cx, cy, rx + 0.02, ry + 0.02); g.clip();
    g.strokeStyle = NAVY; g.lineWidth = 0.034; g.beginPath(); g.moveTo(cx + s * 0.32, cy + lid[0]); g.lineTo(cx - s * 0.32, cy + lid[1]); g.stroke(); g.restore();
  }
  g.restore();
  // catch-lights: one large upper-left, one small lower-right
  g.fillStyle = '#ffffff';
  ell(g, px - 0.04, py - 0.075, 0.042, 0.055); g.fill();
  ell(g, px + 0.045, py + 0.08, 0.018, 0.02); g.fill();
}
function eyeClosed(g, s, kind) {
  const cx = s * EYE_PH;
  g.strokeStyle = NAVY; g.lineWidth = 0.05;
  g.beginPath();
  if (kind === 'blink') g.arc(cx, -0.07, 0.16, 0.45, PI - 0.45);
  else if (kind === 'happy') g.arc(cx, 0.1, 0.15, PI + 0.45, TAU - 0.45);
  else if (kind === 'squeeze') { g.moveTo(cx - s * 0.12, -0.11); g.lineTo(cx + s * 0.1, 0.0); g.lineTo(cx - s * 0.12, 0.11); }
  g.stroke();
}
function eyeSpiral(g, s, rot) {
  const cx = s * EYE_PH;
  g.fillStyle = '#ffffff'; ell(g, cx, 0, 0.19, 0.22); g.fill();
  g.strokeStyle = NAVY; g.lineWidth = 0.024; ell(g, cx, 0, 0.19, 0.22); g.stroke();
  g.lineWidth = 0.032; g.beginPath();
  for (let k = 0; k <= 60; k++) {
    const t = k / 60, a = rot + s * t * TAU * 2.4, r = 0.015 + t * 0.15;
    const x = cx + Math.cos(a) * r, y = Math.sin(a) * r * 1.1;
    k ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke();
}
function mouthShape(g, path, tongue = true) {
  g.save(); g.translate(0, MOUTH_DY);
  path(g); g.fillStyle = '#7d1d36'; g.fill();
  if (tongue) { g.save(); path(g); g.clip(); g.fillStyle = '#ff7f98'; ell(g, 0, 0.13, 0.12, 0.07); g.fill(); g.restore(); }
  path(g); g.strokeStyle = NAVY; g.lineWidth = 0.022; g.stroke();
  g.restore();
}
const MOUTH = {
  normal: (g) => mouthShape(g, (c) => { c.beginPath(); c.moveTo(-0.11, -0.01); c.quadraticCurveTo(0, 0.025, 0.11, -0.01); c.bezierCurveTo(0.1, 0.13, -0.1, 0.13, -0.11, -0.01); c.closePath(); }),
  happy: (g) => mouthShape(g, (c) => { c.beginPath(); c.moveTo(-0.19, -0.04); c.quadraticCurveTo(0, 0.0, 0.19, -0.04); c.bezierCurveTo(0.17, 0.24, -0.17, 0.24, -0.19, -0.04); c.closePath(); }),
  hurt: (g) => {
    mouthShape(g, (c) => { c.beginPath(); c.moveTo(-0.1, 0.03); c.quadraticCurveTo(-0.08, -0.03, 0, -0.02); c.quadraticCurveTo(0.08, -0.03, 0.1, 0.03); c.quadraticCurveTo(0.1, 0.12, 0, 0.11); c.quadraticCurveTo(-0.1, 0.12, -0.1, 0.03); c.closePath(); }, false);
    g.save(); g.translate(0, MOUTH_DY); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-0.075, 0.0); g.quadraticCurveTo(0, -0.015, 0.075, 0.0); g.lineTo(0.07, 0.03); g.lineTo(-0.07, 0.03); g.closePath(); g.fill(); g.restore();
  },
  dizzy: (g) => {
    g.save(); g.translate(0, MOUTH_DY + 0.03); g.strokeStyle = NAVY; g.lineWidth = 0.032; g.beginPath();
    for (let k = 0; k <= 24; k++) { const x = -0.14 + (k / 24) * 0.28, y = Math.sin((k / 24) * TAU * 1.5) * 0.025; k ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke(); g.restore();
  },
  effort: (g) => {
    g.save(); g.translate(0, MOUTH_DY + 0.03);
    g.beginPath(); g.roundRect(-0.14, -0.045, 0.28, 0.1, 0.045); g.fillStyle = '#ffffff'; g.fill();
    g.strokeStyle = NAVY; g.lineWidth = 0.022; g.stroke();
    g.lineWidth = 0.014; g.beginPath(); g.moveTo(-0.13, 0.005); g.lineTo(0.13, 0.005);
    for (const x of [-0.07, 0, 0.07]) { g.moveTo(x, -0.04); g.lineTo(x, 0.05); }
    g.stroke(); g.restore();
  },
  sad: (g) => {
    g.save(); g.translate(0, MOUTH_DY + 0.02); g.strokeStyle = NAVY; g.lineWidth = 0.034;
    g.beginPath(); g.arc(0, 0.1, 0.1, PI + 0.65, TAU - 0.65); g.stroke(); g.restore();
  },
};
function drop(g, x, y, k = 1) { // a light-blue drop (sweat / tear)
  g.save(); g.translate(x, y); g.scale(k, k);
  g.beginPath(); g.moveTo(0, -0.08); g.bezierCurveTo(0.03, -0.03, 0.055, 0.0, 0.055, 0.03); g.arc(0, 0.03, 0.055, 0, PI); g.bezierCurveTo(-0.055, 0.0, -0.03, -0.03, 0, -0.08); g.closePath();
  g.fillStyle = '#8fd3ff'; g.fill(); g.strokeStyle = '#2c74c9'; g.lineWidth = 0.014; g.stroke();
  g.fillStyle = '#ffffff'; ell(g, -0.018, 0.02, 0.014, 0.022); g.fill(); g.restore();
}

let FACES = null;
function faces() {
  if (FACES) return FACES;
  const open = (opts) => (g) => { for (const s of [-1, 1]) eyeOpen(g, s, typeof opts === 'function' ? opts(s) : opts); };
  const closed = (kind) => (g) => { for (const s of [-1, 1]) eyeClosed(g, s, kind); };
  const make = (eyes, mouth, extra, blushK = 1) => faceCanvas((g) => { blush(g, blushK); eyes(g); MOUTH[mouth](g); if (extra) extra(g); });
  const effortLid = () => ({ lid: [-0.17, -0.05], look: [0, -0.01] });
  const sadLid = () => ({ lid: [-0.03, -0.17], look: [0, 0.05] });
  FACES = {
    normal: make(open({}), 'normal'),
    normal_b: make(closed('blink'), 'normal'),
    happy: make(closed('happy'), 'happy', null, 1.3),
    hurt: make(closed('squeeze'), 'hurt', (g) => drop(g, 0.62, -0.12, 0.9)),
    dizzy: [0, 1, 2].map((k) => make((g) => { for (const s of [-1, 1]) eyeSpiral(g, s, (k * TAU) / 3); }, 'dizzy')),
    effort: make(open(effortLid), 'effort', (g) => drop(g, -0.66, -0.16, 1.05), 1.5),
    effort_b: make(closed('blink'), 'effort', (g) => drop(g, -0.66, -0.16, 1.05), 1.5),
    sad: make(open(sadLid), 'sad', (g) => drop(g, 0.36, 0.3, 0.8), 0.7),
    sad_b: make(closed('blink'), 'sad', null, 0.7),
  };
  return FACES;
}

// ------------------------------------------------------------------ cloth textures
const TEX = new Map();
const cssHex = (hex) => '#' + new THREE.Color(hex).getHexString();
function canvasTex(key, w, h, draw, repeat = true) {
  if (TEX.has(key)) return TEX.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  TEX.set(key, t);
  return t;
}
// Knit: flat painted chunky chevron ribs in three tones (64px tile = 4 ribs x 4 rows). `stripes`: two cream bands; 'cuff': cream top band.
function knitTex(hex, stripes) {
  return canvasTex(`knit${hex}${stripes}`, 64, 64, (g) => {
    const tone = (hx, k) => '#' + new THREE.Color(hx).lerp(new THREE.Color(k > 0 ? 0xffffff : 0x1a1f3a), Math.abs(k)).getHexString();
    const bands = stripes === 'cuff' ? [[0, 16]] : stripes ? [[0, 16], [32, 48]] : [];
    for (let row = 0; row < 4; row++) {
      const y = row * 16, inBand = bands.some(([a, b]) => y >= a && y < b), c = inBand ? 0xfff2dc : hex;
      g.fillStyle = tone(c, -0.28); g.fillRect(0, y, 64, 16); // dark gaps
      g.fillStyle = cssHex(c);
      for (let x = 0; x < 64; x += 16) for (const h of [0, 8]) { // two chevrons per row, each a pair of slanted loops
        const yy = y + h;
        g.beginPath(); g.moveTo(x + 1, yy - 1); g.lineTo(x + 8, yy + 5); g.lineTo(x + 8, yy + 9); g.lineTo(x + 1, yy + 3); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(x + 15, yy - 1); g.lineTo(x + 8, yy + 5); g.lineTo(x + 8, yy + 9); g.lineTo(x + 15, yy + 3); g.closePath(); g.fill();
      }
      g.fillStyle = tone(c, 0.25);
      for (let x = 0; x < 64; x += 16) for (const h of [0, 8]) {
        const yy = y + h;
        g.beginPath(); g.moveTo(x + 2, yy - 0.5); g.lineTo(x + 7.5, yy + 4.2); g.lineTo(x + 7.5, yy + 5.6); g.lineTo(x + 2, yy + 1); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(x + 14, yy - 0.5); g.lineTo(x + 8.5, yy + 4.2); g.lineTo(x + 8.5, yy + 5.6); g.lineTo(x + 14, yy + 1); g.closePath(); g.fill();
      }
    }
  });
}
function fuzzTex(hex) {
  return canvasTex(`fuzz${hex}`, 64, 64, (g) => {
    g.fillStyle = cssHex(hex); g.fillRect(0, 0, 64, 64);
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 260; i++) {
      const light = rnd() < 0.55;
      g.fillStyle = light ? `rgba(255,255,255,${0.15 + rnd() * 0.25})` : `rgba(60,60,120,${0.04 + rnd() * 0.07})`;
      g.beginPath(); g.ellipse(rnd() * 64, rnd() * 64, 1 + rnd() * 2, 0.7 + rnd(), rnd() * 3, 0, TAU); g.fill();
    }
  });
}
// Puffer vest: three quilted rows, darker seams, a centre zip at u = 0.5.
function vestTex(hex) {
  return canvasTex(`vest${hex}`, 256, 128, (g) => {
    const base = new THREE.Color(hex);
    for (let r = 0; r < 3; r++) {
      const y0 = (r * 128) / 3, y1 = ((r + 1) * 128) / 3;
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, cssHex(base.clone().multiplyScalar(0.8).getHex())); gr.addColorStop(0.35, '#' + base.clone().lerp(new THREE.Color(0xffffff), 0.22).getHexString());
      gr.addColorStop(0.7, cssHex(hex)); gr.addColorStop(1, cssHex(base.clone().multiplyScalar(0.75).getHex()));
      g.fillStyle = gr; g.fillRect(0, y0, 256, y1 - y0);
    }
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.setLineDash([4, 4]); g.lineWidth = 1.2;
    for (let r = 1; r < 3; r++) { g.beginPath(); g.moveTo(0, (r * 128) / 3 + 2); g.lineTo(256, (r * 128) / 3 + 2); g.stroke(); }
    g.setLineDash([]);
    g.fillStyle = '#3a4058'; g.fillRect(124, 0, 8, 128);
    g.fillStyle = '#c9d1e6'; for (let y = 1; y < 128; y += 4) g.fillRect(y % 8 < 4 ? 125 : 128, y, 3, 2);
    g.fillStyle = '#e8ecf6'; g.beginPath(); g.roundRect(121, 3, 14, 16, 3); g.fill();
  });
}
function bootTex(hex) {
  return canvasTex(`boot${hex}`, 64, 64, (g) => {
    // sphere UV: v = 1 (canvas top) is the boot top, v = 0 the sole
    g.fillStyle = '#fff6ea'; g.fillRect(0, 0, 64, 12);
    g.fillStyle = cssHex(hex); g.fillRect(0, 12, 64, 34);
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 14, 64, 6);
    g.strokeStyle = 'rgba(255,240,220,0.55)'; g.setLineDash([3, 3]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, 41); g.lineTo(64, 41); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#3b2c2a'; g.fillRect(0, 46, 64, 18);
    g.fillStyle = '#5b4844'; for (let x = 0; x < 64; x += 6) g.fillRect(x, 48, 3, 16);
  });
}
function shadowTex() {
  return canvasTex('shadow', 64, 64, (g) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  }, false);
}

// ------------------------------------------------------------------ materials
const MAT = new Map();
const cached = (key, make) => { if (!MAT.has(key)) MAT.set(key, make()); return MAT.get(key); };
// Solid candy plastic, GameCube style: Blinn-Phong with one tight white key-light spot and a clean terminator.
// Phong is deliberately not a MeshStandardMaterial, so the view's env-map traversal leaves it alone (no horizon bands).
// The shadow side gets a small cool additive tint (away from the shadow-casting key light, which three.js sorts first),
// so lit -> shadow runs from the pure hue down to a slightly blue-shifted ~60% value (e.g. #E8312E -> ~#8E1F3A).
// `rim` adds a soft #DDEEFF fresnel rim so the body separates from snow and ice.
const coolShadows = (m, rim = 0) => {
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        reflectedLight.indirectDiffuse += vec3(0.012, 0.003, 0.034) * (1.0 - saturate(dot(normal, directionalLights[0].direction)));
      #endif
      ${rim ? `reflectedLight.indirectSpecular += vec3(0.723, 0.846, 1.0) * ${rim.toFixed(3)} * pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0);` : ''}`);
  };
  m.customProgramCacheKey = () => 'coolShadows' + rim;
  return m;
};
const skin = (color, extra = {}, rim = 0) => coolShadows(new THREE.MeshPhongMaterial({ color, specular: 0xa0a0a0, shininess: 100, ...extra }), rim);
const knitMat = (hex, stripes) => cached(`k${hex}${stripes}`, () => new THREE.MeshStandardMaterial({ map: knitTex(hex, stripes), roughness: 0.95 }));
const fuzzMat = (hex) => cached(`f${hex}`, () => new THREE.MeshStandardMaterial({ map: fuzzTex(hex), roughness: 0.95 }));
const plastic = (hex, extra = {}) => cached(`p${hex}${JSON.stringify(extra)}`, () => skin(hex, extra));

// ------------------------------------------------------------------ shared geometries
const GEO = new Map();
const geo = (key, make) => { if (!GEO.has(key)) GEO.set(key, make()); return GEO.get(key); };

const bodyGeo = () => geo('body' + BODY.key, () => patchGeo({ th0: 0, th1: PI, nu: 44, nv: 30 }));
const faceGeo = () => geo('face' + BODY.key, () => patchGeo({ th0: F_TH0, th1: F_TH1, ph0: -F_PH, ph1: F_PH, nu: 24, nv: 14, off: () => 0.006, uv: (u, v) => [u, 1 - v] }));

function pompomGeo() {
  return geo('pompom', () => deform(new THREE.SphereGeometry(1, 16, 12), (v) => {
    v.multiplyScalar(1 + 0.07 * Math.sin(v.x * 7 + 1) * Math.sin(v.y * 6) * Math.sin(v.z * 7 + 2) + 0.05 * Math.sin(v.x * 13 + v.y * 11 + v.z * 9));
  }));
}
function mittenGeo() {
  return geo('mitten', () => {
    const main = deform(new THREE.SphereGeometry(1, 14, 10), (v) => {
      v.set(v.x * 0.105, v.y * 0.14, v.z * 0.125);
      v.z *= 1 + 0.12 * (v.y < 0 ? -v.y / 0.14 : 0); // wider at the fingers
      v.y -= 0.035;
    });
    const thumb = deform(new THREE.SphereGeometry(1, 10, 6), (v) => {
      v.set(v.x * 0.048, v.y * 0.075, v.z * 0.05);
      v.applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.75);
      v.add(new THREE.Vector3(-0.025, -0.03, 0.095));
    });
    const g = mergeGeometries([scaleUV(main, 2, 1), scaleUV(thumb, 1, 0.75)]);
    return g;
  });
}
function bootGeo() {
  return geo('boot', () => deform(new THREE.SphereGeometry(1, 16, 12), (v) => {
    v.set(v.x * 0.13, v.y * 0.11, v.z * 0.17);
    const toe = Math.max(0, v.z / 0.17);
    v.x *= 1 + 0.12 * toe; v.y -= 0.025 * toe * toe;
    if (v.y < -0.06) v.y = -0.06 + (v.y + 0.06) * 0.2; // flat sole
    v.z += 0.035; v.y += 0.075;
  }));
}
const ballGeo = () => geo('ball', () => new THREE.SphereGeometry(1, 16, 12));
const shadowGeo = () => geo('shadow', () => new THREE.PlaneGeometry(1.5, 1.5).rotateX(-PI / 2));

// Outfit pieces that follow the body surface.
const HAT_TH = 0.84;
const hatGeo = () => geo('hat' + BODY.key, () => patchGeo({ th0: 0, th1: HAT_TH, nu: 36, nv: 9, off: (th) => 0.03 + 0.05 * (1 - th / HAT_TH) ** 2, uv: (u, v) => [u * 3, v * 1.2] }));
const hatCuffGeo = () => geo('hatcuff' + BODY.key, () => ringGeo({ th: HAT_TH, r: 0.042, h: 0.066, push: -0.004, uRep: 6, nu: 40, nv: 8 }));
const SCARF_TH = 1.9;
const scarfGeo = () => geo('scarf' + BODY.key, () => ringGeo({ th: SCARF_TH, r: 0.07, h: 0.085, wob: 0.06, uRep: 6, nu: 40, nv: 10 }));
const VEST_TH0 = 1.94, VEST_TH1 = 2.8;
const vestGeo = () => geo('vest' + BODY.key, () => patchGeo({
  th0: VEST_TH0, th1: VEST_TH1, nu: 40, nv: 15,
  off: (th) => { const t = (th - VEST_TH0) / (VEST_TH1 - VEST_TH0); return 0.03 + 0.022 * Math.sin(t * PI * 3) ** 2 * (1 - 0.3 * t) - 0.02 * smooth(0.85, 1, t); },
  uv: (u, v) => [u - 0.5 + 0.5, 1 - v],
}));
const collarGeo = () => geo('collar' + BODY.key, () => ringGeo({ th: SCARF_TH, r: 0.05, h: 0.06, push: 0.02, uRep: 6, nu: 40, nv: 8 }));

function hornGeo() {
  return geo('horn', () => {
    const prof = [[0.085, -0.04], [0.086, 0.04], [0.078, 0.11], [0.064, 0.18], [0.046, 0.24], [0.028, 0.285], [0.012, 0.31], [0, 0.317]].map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(prof, 12);
    const R = 0.3, a0 = new THREE.Color(0xd9b07a), a1 = new THREE.Color(0xfff5e2);
    paintColors(g, (v) => a0.clone().lerp(a1, smooth(0.0, 0.2, v.y)));
    return deform(g, (v) => { const a = Math.max(0, v.y) / R, d = R + v.x; v.set(-R + d * Math.cos(a), v.y < 0 ? v.y : d * Math.sin(a), v.z); });
  });
}
function earGeo(ci, kind) {
  return geo(`ear${ci}${kind}`, () => {
    const L = 0.375, col = new THREE.Color(CHARACTERS[ci].color);
    const shape = (v, k) => {
      const t = (v.y + 1) / 2; // 0 base .. 1 tip
      const w = (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.25) * PI * 0.5)) * k.w;
      v.set(v.x * 0.12 * w, (v.y + 1) * L * k.h, v.z * 0.07 * w * k.d);
      v.z -= 0.08 * t * t + k.z; // gentle backward curve
    };
    if (kind === 'ear') return paintColors(deform(new THREE.SphereGeometry(1, 14, 12), (v) => shape(v, { w: 1, h: 1, d: 1, z: 0 })), () => col);
    if (kind === 'inner') return deform(new THREE.SphereGeometry(1, 12, 10), (v) => { shape(v, { w: 0.6, h: 0.84, d: 0.4, z: -0.035 }); v.y += 0.05; });
    // cozy: an open knitted sleeve around the lower ear
    const g = new THREE.SphereGeometry(1, 14, 6, 0, TAU, 1.85, PI - 1.85);
    return scaleUV(deform(g, (v) => { shape(v, { w: 1.28, h: 1, d: 1.35, z: 0 }); }), 2, 2);
  });
}
function leafGeo() {
  return geo('leaf', () => {
    const g = new THREE.SphereGeometry(1, 16, 8);
    const c0 = new THREE.Color(0x2f9a3f), c1 = new THREE.Color(0x8ee05c);
    paintColors(g, (v) => c0.clone().lerp(c1, (v.x + 1) / 2));
    return deform(g, (v) => {
      const t = (v.x + 1) / 2;
      const w = Math.sin(t * PI) ** 0.75;
      v.set(t * 0.34, v.y * 0.025 + 0.12 * t * t - 0.012 * Math.exp(-((v.z / 0.25) ** 2)) * (v.y > 0 ? 1 : 0), v.z * 0.12 * w);
    });
  });
}
const tubeGeo = (key, pts, r, segs = 10) => geo(key, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), segs, r, 7, false));
const tailGeo = (len) => geo(`tail${len}`, () => scaleUV(new THREE.CapsuleGeometry(0.068, len, 4, 10).scale(1, 1, 0.36).translate(0, -len / 2 - 0.03, 0), 1, 2));

// ------------------------------------------------------------------ build
function mk(g, mat, parent, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(g, mat);
  m.position.set(x, y, z);
  if (opts.s != null) Array.isArray(opts.s) ? m.scale.set(...opts.s) : m.scale.setScalar(opts.s);
  if (opts.r) m.rotation.set(...opts.r);
  m.castShadow = opts.cast !== false; m.receiveShadow = false; // era style: no self-shadow blotches on characters
  parent.add(m);
  return m;
}
// Place a group on the body surface at (th, ph), pushed along the normal by `push`.
function onSurface(group, th, ph, push = 0) {
  const p = bodyPoint(th, ph, new THREE.Vector3()), n = surfNormal(bodyPoint, th, ph, new THREE.Vector3());
  group.position.copy(p).addScaledVector(n, push);
  return n;
}

export function createCritter(charIndex, opts = {}) {
  const ci = ((charIndex % 4) + 4) % 4;
  const c = CHARACTERS[ci], o = OUTFIT[ci];
  BODY = SHAPES[ci];
  const team = opts.teamColor != null ? opts.teamColor : o.accent;
  const F = faces();

  const bodyMat = skin(c.color, {}, 0.25);
  const faceMat = skin(0xffffff, { // weak specular so the body's hotspot never washes out an eye
    map: F.normal, transparent: true, depthWrite: false, specular: 0x262626, shininess: 60,
    emissive: 0xffffff, emissiveMap: F.normal, emissiveIntensity: 0.12, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });

  const root = new THREE.Group();
  const bounce = new THREE.Group(); root.add(bounce);
  const body = new THREE.Group(); body.position.y = BODY_Y; bounce.add(body);

  mk(bodyGeo(), bodyMat, body);
  const face = mk(faceGeo(), faceMat, body, 0, 0, 0, { cast: false });
  face.renderOrder = 1;

  const springs = []; // secondary-motion parts: { obj, base: Euler-ish, k, d, gain }
  const addSpring = (obj, gain = 1, k = 140, d = 9) => { const s = { obj, bx: obj.rotation.x, bz: obj.rotation.z, x: 0, vx: 0, z: 0, vz: 0, k, d, gain, tx: 0, tz: 0 }; springs.push(s); return s; };

  const knitTeam = knitMat(team, false), knitTeamStripe = knitMat(team, true);
  let tails = null;
  const ears = [];

  // ---- features + outfits
  if (o.outfit === 'beanie') {
    // Bop: striped bobble beanie in the team colour, horns poking through.
    mk(hatGeo(), knitTeam, body);
    mk(hatCuffGeo(), knitTeamStripe, body);
    const pom = new THREE.Group(); pom.position.set(0, BODY.cy + BODY.hT + 0.07, -0.02); body.add(pom);
    mk(pompomGeo(), fuzzMat(0xfff4e6), pom, 0, 0.085, 0, { s: 0.105 });
    addSpring(pom, 1.4, 120, 7);
    const hornMat = cached('horn', () => skin(0xffffff, { vertexColors: true }));
    for (const s of [-1, 1]) {
      const h = new THREE.Group(); body.add(h);
      const n = onSurface(h, 0.66, s * 1.22, -0.02);
      const dir = n.clone().add(new THREE.Vector3(0, 0.55, 0)).normalize();
      h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      mk(hornGeo(), hornMat, h, 0, 0, 0, { s: [s > 0 ? 1.3 : -1.3, 1.3, 1.3] });
    }
  } else if (o.outfit === 'earmuffs') {
    // Zuzu: fluffy team-colour earmuffs on a glossy band, antenna, short knotted scarf.
    const muffs = new THREE.Group(); muffs.position.set(0, BODY.cy, 0); muffs.rotation.x = -0.32; body.add(muffs);
    const pts = [], P = new THREE.Vector3(), N = new THREE.Vector3();
    for (let k = 0; k <= 12; k++) {
      const t = k / 12, th = 1.15 * Math.abs(2 * t - 1) + 1e-3, ph = t < 0.5 ? -PI / 2 : PI / 2;
      bodyPoint(th, ph, P); surfNormal(bodyPoint, th, ph, N); P.addScaledVector(N, 0.035); P.y -= BODY.cy; pts.push(P.toArray());
    }
    mk(tubeGeo('muffband', pts, 0.03, 26), plastic(0x2a2f55), muffs);
    for (const s of [-1, 1]) {
      const g = new THREE.Group(); muffs.add(g);
      bodyPoint(1.15, s * PI / 2, P); g.position.set(P.x + s * 0.085, P.y - BODY.cy, P.z + 0.02);
      mk(ballGeo(), fuzzMat(team), g, 0, 0, 0, { s: [0.11, 0.205, 0.2] });
    }
    const ant = new THREE.Group(); body.add(ant); onSurface(ant, 0.16, 0, -0.03);
    mk(tubeGeo('antenna', [[0, 0, 0], [0, 0.09, 0.01], [0.025, 0.17, 0.04], [0.055, 0.21, 0.07]], 0.038, 8), plastic(0x1b2a5e), ant);
    mk(ballGeo(), plastic(0xfff04a, { emissive: 0xffc81f, emissiveIntensity: 0.5 }), ant, 0.065, 0.245, 0.08, { s: 0.095 });
    addSpring(ant, 1.6, 90, 5);
    mk(scarfGeo(), knitTeamStripe, body);
    tails = buildTails(body, -0.7, 0.14, 0.1, knitTeamStripe);
  } else if (o.outfit === 'vest') {
    // Mango: quilted puffer vest + collar in the team colour, leaf stem on top.
    const vm = cached(`vest${team}`, () => skin(0xffffff, { map: vestTex(team), shininess: 30, specular: 0x404040 }));
    mk(vestGeo(), vm, body);
    mk(collarGeo(), knitTeam, body);
    const stem = new THREE.Group(); body.add(stem); stem.position.set(0, BODY.cy + BODY.hT - 0.03, 0);
    mk(tubeGeo('stem', [[0, 0, 0], [0.005, 0.07, 0], [0.025, 0.13, -0.015], [0.05, 0.16, -0.03]], 0.026, 8), plastic(0x7a4a2b), stem);
    const leafMat = cached('leaf', () => skin(0xffffff, { vertexColors: true, side: THREE.DoubleSide }));
    mk(leafGeo(), leafMat, stem, 0.03, 0.1, -0.015, { r: [0.25, -0.45, 0.15] });
    mk(leafGeo(), leafMat, stem, 0.0, 0.06, 0.0, { r: [-0.1, PI + 0.55, 0.05], s: 0.62 });
    addSpring(stem, 1.2, 110, 6);
  } else {
    // Fern: long bunny ears with knitted team-colour cozies, long scarf.
    const innerMat = cached('earin', () => skin(0xffb4c8));
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); body.add(e);
      onSurface(e, 0.46, s * 0.95, -0.07);
      e.rotation.set(-0.2, 0, -s * 0.24);
      const bx = e.rotation.x, bz = e.rotation.z;
      mk(earGeo(ci, 'ear'), bodyMat, e);
      mk(earGeo(ci, 'inner'), innerMat, e, 0, 0, 0.028);
      mk(earGeo(ci, 'cozy'), knitTeamStripe, e);
      const sp = addSpring(e, 1, 70, 5); sp.bx = bx; sp.bz = bz;
      ears.push(sp);
    }
    mk(scarfGeo(), knitTeam, body);
    tails = buildTails(body, 2.55, 0.22, 0.17, knitTeam);
  }

  // ---- mittens (team colour) with a cream knitted cuff
  const hands = [];
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); h.scale.x = s > 0 ? 1 : -1; body.add(h);
    mk(mittenGeo(), knitMat(team, 'cuff'), h);
    h.position.set(s * BODY.rx, 0.34, 0.12);
    hands.push(h);
  }
  // ---- boots
  const bootMat = cached(`boot${o.boot}`, () => skin(0xffffff, { map: bootTex(o.boot), shininess: 40, specular: 0x555555 }));
  const feet = [];
  for (const s of [-1, 1]) { const f = new THREE.Group(); bounce.add(f); f.position.set(s * 0.27, 0, 0.05); f.rotation.y = s * 0.12; f.scale.setScalar(1.2); mk(bootGeo(), bootMat, f); feet.push(f); }

  // ---- contact shadow
  const shadow = new THREE.Mesh(shadowGeo(), cached('shadowMat', () => new THREE.MeshBasicMaterial({ color: 0x3a4f8c, map: shadowTex(), transparent: true, opacity: 0.45, depthWrite: false })));
  shadow.position.y = 0.02; shadow.renderOrder = -1;
  root.add(shadow);

  function buildTails(parent, ph, len1, len2, mat) {
    const g = new THREE.Group(); parent.add(g);
    const n = onSurface(g, SCARF_TH + 0.04, ph, 0.09);
    g.rotation.y = Math.atan2(n.x, n.z);
    mk(pompomGeo(), mat, g, 0, 0.0, 0.0, { s: [0.075, 0.07, 0.05] });
    const t1 = new THREE.Group(), t2 = new THREE.Group(); g.add(t1, t2);
    t1.position.set(-0.025, -0.02, 0.01); t2.position.set(0.035, -0.02, -0.005);
    t1.rotation.set(-0.42, 0, 0.12); t2.rotation.set(-0.3, 0, -0.18);
    mk(tailGeo(len1), mat, t1); mk(tailGeo(len2), mat, t2);
    const a = addSpring(t1, 1.4, 60, 4), b = addSpring(t2, 1.4, 55, 4);
    return [a, b];
  }

  // ------------------------------------------------------------------ animation
  const st = { t: Math.random() * 10, blink: 1 + Math.random() * 3, blinkT: 0, walk: 0, squash: 0, lean: 0, expr: 'normal', vy: 0 };
  let curTex = null;
  function setExpression(expr) { st.expr = expr; }
  function faceTex() {
    const e = st.expr, closed = st.blinkT > 0 || e === 'blink';
    if (e === 'happy') return F.happy;
    if (e === 'hurt') return F.hurt;
    if (e === 'dizzy') return F.dizzy[Math.floor(st.t * 10) % 3];
    if (e === 'effort') return closed ? F.effort_b : F.effort;
    if (e === 'sad') return closed ? F.sad_b : F.sad;
    return closed ? F.normal_b : F.normal;
  }

  const HP = new THREE.Vector3();
  const handX = BODY.rx / 0.6, handZ = BODY.rz / 0.55; // keep mittens just outside each silhouette
  function animate(dt, speed = 0, o2 = {}) {
    dt = Math.min(dt, 0.1);
    st.t += dt;
    // blinking (with the occasional double blink)
    st.blink -= dt;
    if (st.blinkT > 0) st.blinkT -= dt;
    if (st.blink < 0) { st.blinkT = 0.11; st.blink = Math.random() < 0.2 ? 0.22 : 1.8 + Math.random() * 3.2; }
    const tex = faceTex();
    if (tex !== curTex) { faceMat.map = tex; faceMat.emissiveMap = tex; curTex = tex; }

    const e = st.expr;
    const moving = Math.min(1, speed / 6), walking = moving > 0.05;
    if (walking) st.walk += dt * (7 + speed * 1.5);
    const sw = Math.sin(st.walk), cw = Math.cos(st.walk);
    // step impacts squash the body a little
    const stepPhase = Math.abs(sw);
    const bob = walking ? stepPhase * 0.11 * moving : Math.sin(st.t * 2.4) * 0.012;
    st.squash += (0 - st.squash) * Math.min(1, dt * 9);
    const sq = st.squash + (o2.squash || 0) + (walking ? (1 - stepPhase) ** 4 * 0.1 * moving : 0) + (e === 'effort' ? 0.06 + Math.sin(st.t * 14) * 0.025 : 0);
    const breath = walking ? 0 : Math.sin(st.t * 2.4) * 0.018 * (e === 'sad' ? 0.5 : 1);
    const prevY = bounce.position.y;
    bounce.position.y = bob + (o2.hop || 0);
    const vy = (bounce.position.y - prevY) / Math.max(dt, 1e-3);
    const ay = (vy - st.vy) / Math.max(dt, 1e-3); st.vy = vy;
    body.scale.set(1 + sq * 0.25 - breath * 0.4, 1 - sq * 0.25 + breath + (e === 'sad' ? -0.035 : 0), 1 + sq * 0.25 - breath * 0.4);

    const targetLean = o2.lean != null ? o2.lean : moving * 0.16 + (e === 'sad' ? 0.1 : 0) + (e === 'effort' ? 0.08 : 0);
    st.lean += (targetLean - st.lean) * Math.min(1, dt * 8);
    body.rotation.x = st.lean;
    let rz = walking ? sw * 0.085 * moving : 0, ry = walking ? sw * 0.07 * moving : 0;
    if (e === 'dizzy') { rz += Math.sin(st.t * 5.5) * 0.12; ry += Math.cos(st.t * 5.5) * 0.08; }
    if (e === 'hurt') rz += Math.sin(st.t * 40) * 0.035;
    if (e === 'happy' && !walking) rz += Math.sin(st.t * 6) * 0.05;
    body.rotation.z = rz; body.rotation.y = ry;

    // boots: heel-toe steps
    for (let k = 0; k < 2; k++) {
      const s = k ? -1 : 1, f = feet[k];
      const ph = s * sw, lift = Math.max(0, s * cw);
      f.position.z = 0.04 + ph * 0.2 * moving;
      f.position.y = lift * 0.1 * moving;
      f.rotation.x = walking ? (-lift * 0.5 + Math.max(0, -ph) * 0.15) * moving : 0;
    }
    // shadow shrinks while airborne
    const air = Math.max(0, bounce.position.y);
    shadow.scale.setScalar(1 - Math.min(0.35, air * 0.35));

    // mittens
    const hp = o2.handPose || 'idle';
    const kp = Math.min(1, dt * 16), kr = Math.min(1, dt * 12);
    for (let k = 0; k < 2; k++) {
      const s = k === 0 ? -1 : 1, h = hands[k];
      let x = s * 0.6, y = 0.34 + Math.sin(st.t * 2.4 + k * 0.8) * 0.02, z = 0.12, hrx = 0, hrz = s * 0.22, hry = 0;
      if (hp === 'push') { x = s * 0.38; y = 0.46; z = 0.66; hrx = -1.35; hrz = s * 0.1; }
      else if (hp === 'throw') {
        const a = o2.handT || 0;
        if (k === 1) { x = s * 0.52; y = 1.1 - a * 0.78; z = -0.25 + a * 0.95; hrx = -2.7 + a * 1.6; hrz = s * 0.2; }
        else { x = s * 0.5; y = 0.85 - a * 0.4; z = 0.3 + a * 0.2; hrx = -1.2; hrz = s * 0.3; }
      } else if (hp === 'cheer') { x = s * 0.6; y = 1.12 + Math.abs(Math.sin(st.t * 10 + k)) * 0.16; z = 0.08; hrz = s * (PI - 0.45); hry = s * Math.sin(st.t * 10 + k) * 0.3; }
      else if (hp === 'sad') { x = s * 0.44; y = 0.24; z = 0.34; hrx = -0.35; hrz = -s * 0.25; }
      else if (e === 'hurt' || e === 'dizzy') { x = s * 0.66; y = 0.5 + Math.sin(st.t * 9 + k * 2) * 0.05; z = 0.1; hrz = s * 0.9; }
      else if (walking) { z = 0.12 - sw * 0.2 * moving * s; y += Math.abs(sw) * 0.03; hrx = sw * 0.55 * moving * s; }
      HP.set(x * handX, y, z * handZ);
      h.position.lerp(HP, kp);
      h.rotation.x = lerp(h.rotation.x, hrx, kr);
      h.rotation.y = lerp(h.rotation.y, hry, kr);
      h.rotation.z = lerp(h.rotation.z, hrz, kr);
    }

    // secondary motion: ears, antenna, pompom, leaf and scarf tails lag behind the body
    const drag = -moving * 0.5, bobKick = clamp(-ay * 0.0016, -0.5, 0.5);
    for (const sp of springs) {
      let tx = (drag + bobKick) * sp.gain * 0.5, tz = -body.rotation.z * 0.8 * sp.gain;
      if (ears.includes(sp)) {
        if (e === 'sad') tx -= 0.55; else if (e === 'happy') tx += 0.12; else if (e === 'hurt' || e === 'dizzy') tx -= 0.3;
        tz += Math.sin(st.t * 1.7 + sp.bz * 9) * 0.04;
      }
      if (tails && tails.includes(sp)) { tx = -moving * 0.9 + bobKick * 0.6 + Math.sin(st.t * 3 + sp.bz * 5) * 0.03; tz = -body.rotation.z * 1.4; }
      const n = Math.max(1, Math.ceil(dt / 0.016)), h = dt / n;
      for (let i = 0; i < n; i++) {
        sp.vx += (-(sp.x - tx) * sp.k - sp.vx * sp.d) * h; sp.x += sp.vx * h;
        sp.vz += (-(sp.z - tz) * sp.k - sp.vz * sp.d) * h; sp.z += sp.vz * h;
      }
      sp.obj.rotation.x = sp.bx + sp.x; sp.obj.rotation.z = sp.bz + sp.z;
    }
  }

  function squash(amount) { st.squash = Math.max(st.squash, amount); }

  return { root, body, bounce, animate, setExpression, squash, shadow, character: c, materials: [bodyMat] };
}
