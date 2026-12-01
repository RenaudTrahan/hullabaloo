// Glossy 3D critters built from primitives. Each critter: round body, eyes, little hands and feet,
// a silhouette feature (horns / antenna / leaf / bunny ears) and an optional team scarf.
import * as THREE from 'three';

export const CHARACTERS = [
  { name: 'Bop', color: 0xff5a5f, dark: 0xb8323a, css: '#ff5a5f', feature: 'horns' },
  { name: 'Zuzu', color: 0x3fa7ff, dark: 0x1d6bb3, css: '#3fa7ff', feature: 'antenna' },
  { name: 'Mango', color: 0xffc23c, dark: 0xc0861a, css: '#ffc23c', feature: 'leaf' },
  { name: 'Fern', color: 0x4cd97b, dark: 0x25984d, css: '#4cd97b', feature: 'ears' },
];

const glossy = (color, extra = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.3, ...extra });
const SPHERE = new THREE.SphereGeometry(1, 40, 28);
const SMALL_SPHERE = new THREE.SphereGeometry(1, 20, 14);
const WHITE = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1 });
const BLACK = new THREE.MeshPhysicalMaterial({ color: 0x15102a, roughness: 0.1, clearcoat: 1 });

function mesh(geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

export function createCritter(charIndex, opts = {}) {
  const c = CHARACTERS[charIndex % 4];
  const bodyMat = glossy(c.color);
  const darkMat = glossy(c.dark);
  const root = new THREE.Group(); // positioned on the ground, rotated to face
  const bounce = new THREE.Group(); // vertical bob / squash
  root.add(bounce);
  const body = new THREE.Group();
  bounce.add(body);
  body.position.y = 0.62;

  const R = 0.6;
  const torso = mesh(SPHERE, bodyMat, 0, 0, 0, R, R * 0.95, R);
  body.add(torso);
  // belly highlight
  body.add(mesh(SPHERE, glossy(0xffffff, { transparent: true, opacity: 0.18 }), 0, -0.08, R * 0.55, R * 0.55, R * 0.5, R * 0.3));

  // eyes
  const eyes = new THREE.Group();
  body.add(eyes);
  const eyeL = new THREE.Group(), eyeR = new THREE.Group();
  for (const [g, s] of [[eyeL, -1], [eyeR, 1]]) {
    g.position.set(s * 0.21, 0.12, R * 0.82);
    g.add(mesh(SMALL_SPHERE, WHITE, 0, 0, 0, 0.15, 0.19, 0.1));
    const pupil = mesh(SMALL_SPHERE, BLACK, 0, -0.01, 0.07, 0.085, 0.11, 0.06);
    g.add(pupil);
    const shine = mesh(SMALL_SPHERE, WHITE, 0.035, 0.05, 0.12, 0.028, 0.028, 0.02);
    g.add(shine);
    eyes.add(g);
  }
  // mouth: a small dark capsule that changes shape
  const mouth = mesh(SMALL_SPHERE, BLACK, 0, -0.14, R * 0.9, 0.07, 0.035, 0.03);
  body.add(mouth);
  // cheeks
  for (const s of [-1, 1]) body.add(mesh(SMALL_SPHERE, glossy(0xff8fa3, { transparent: true, opacity: 0.55 }), s * 0.36, -0.06, R * 0.72, 0.09, 0.05, 0.03));

  // feature
  const feat = new THREE.Group();
  body.add(feat);
  if (c.feature === 'horns') {
    const g = new THREE.ConeGeometry(0.12, 0.34, 16);
    for (const s of [-1, 1]) { const h = mesh(g, darkMat, s * 0.27, 0.58, 0.02); h.rotation.z = -s * 0.35; feat.add(h); }
  } else if (c.feature === 'antenna') {
    const stalk = mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.42, 8), darkMat, 0.04, 0.72, 0); stalk.rotation.z = -0.2; feat.add(stalk);
    feat.add(mesh(SMALL_SPHERE, glossy(0xfff36b, { emissive: 0xffe14d, emissiveIntensity: 0.6 }), 0.09, 0.95, 0, 0.1));
  } else if (c.feature === 'leaf') {
    feat.add(mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.18, 8), glossy(0x7a4a2a), 0, 0.63, 0));
    const leaf = mesh(SMALL_SPHERE, glossy(0x4cbb57), 0.15, 0.72, 0, 0.2, 0.05, 0.1); leaf.rotation.z = -0.5; feat.add(leaf);
  } else if (c.feature === 'ears') {
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(s * 0.24, 0.52, 0); e.rotation.z = -s * 0.22;
      e.add(mesh(SMALL_SPHERE, bodyMat, 0, 0.28, 0, 0.11, 0.3, 0.08));
      e.add(mesh(SMALL_SPHERE, glossy(0xffc7d6), 0, 0.28, 0.05, 0.06, 0.2, 0.04));
      feat.add(e);
    }
  }

  // hands
  const hands = [];
  for (const s of [-1, 1]) { const h = mesh(SMALL_SPHERE, bodyMat, s * 0.6, -0.12, 0.1, 0.15); body.add(h); hands.push(h); }
  // feet
  const feet = [];
  for (const s of [-1, 1]) { const f = mesh(SMALL_SPHERE, darkMat, s * 0.25, 0.1, 0.08, 0.17, 0.11, 0.24); bounce.add(f); feet.push(f); }

  // team scarf
  let scarf = null;
  if (opts.teamColor != null) {
    const sm = glossy(opts.teamColor, { roughness: 0.6, clearcoat: 0.2 });
    scarf = new THREE.Group();
    const ring = mesh(new THREE.TorusGeometry(0.5, 0.09, 12, 32), sm, 0, -0.3, 0); ring.rotation.x = Math.PI / 2; ring.scale.set(1, 1, 1);
    scarf.add(ring);
    const tail = mesh(new THREE.BoxGeometry(0.14, 0.32, 0.06), sm, -0.28, -0.48, -0.42); tail.rotation.z = 0.3; scarf.add(tail);
    body.add(scarf);
  }

  // shadow blob
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.62, 24), new THREE.MeshBasicMaterial({ color: 0x1b2a4a, transparent: true, opacity: 0.22, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02;
  root.add(shadow);

  const st = { t: Math.random() * 10, blink: 2 + Math.random() * 3, walk: 0, squash: 0, lean: 0, expr: 'normal', handPose: 'idle', mood: 0 };

  function setExpression(expr) { st.expr = expr; }

  // speed: horizontal speed (units/s); dt seconds.
  function animate(dt, speed = 0, opts2 = {}) {
    st.t += dt;
    st.blink -= dt;
    const moving = Math.min(1, speed / 6);
    st.walk += dt * (6 + speed * 1.6) * (moving > 0.05 ? 1 : 0);
    const bob = moving > 0.05 ? Math.abs(Math.sin(st.walk)) * 0.12 * moving : Math.sin(st.t * 2.2) * 0.02;
    st.squash += (0 - st.squash) * Math.min(1, dt * 10);
    const sq = st.squash + (opts2.squash || 0);
    bounce.position.y = bob + (opts2.hop || 0);
    body.scale.set(1 + sq * 0.25, 1 - sq * 0.25, 1 + sq * 0.25);
    const targetLean = (opts2.lean != null ? opts2.lean : moving * 0.18);
    st.lean += (targetLean - st.lean) * Math.min(1, dt * 8);
    body.rotation.x = st.lean;
    body.rotation.z = moving > 0.05 ? Math.sin(st.walk) * 0.08 * moving : 0;
    // feet
    feet[0].position.z = 0.08 + Math.sin(st.walk) * 0.2 * moving;
    feet[1].position.z = 0.08 - Math.sin(st.walk) * 0.2 * moving;
    feet[0].position.y = 0.1 + Math.max(0, Math.cos(st.walk)) * 0.08 * moving;
    feet[1].position.y = 0.1 + Math.max(0, -Math.cos(st.walk)) * 0.08 * moving;
    // hands
    const hp = opts2.handPose || 'idle';
    for (let k = 0; k < 2; k++) {
      const s = k === 0 ? -1 : 1, h = hands[k];
      let x = s * 0.6, y = -0.12 + Math.sin(st.t * 3 + k) * 0.02, z = 0.1;
      if (hp === 'push') { x = s * 0.4; y = -0.15; z = 0.55; }
      else if (hp === 'throw') { const a = opts2.handT || 0; x = s * 0.45; y = 0.35 - a * 0.6; z = 0.2 + a * 0.4; if (k === 1) { y = 0.55 - a * 0.9; z = -0.1 + a * 0.8; } }
      else if (hp === 'cheer') { x = s * 0.55; y = 0.55 + Math.abs(Math.sin(st.t * 10 + k)) * 0.2; z = 0.05; }
      else if (hp === 'sad') { x = s * 0.45; y = -0.35; z = 0.25; }
      else if (moving > 0.05) { z = 0.1 - Math.sin(st.walk) * 0.18 * moving * s; }
      h.position.x += (x - h.position.x) * Math.min(1, dt * 18);
      h.position.y += (y - h.position.y) * Math.min(1, dt * 18);
      h.position.z += (z - h.position.z) * Math.min(1, dt * 18);
    }
    // eyes & mouth
    let eyeY = 1;
    if (st.blink < 0) { eyeY = 0.1; if (st.blink < -0.12) st.blink = 2 + Math.random() * 3.5; }
    const e = st.expr;
    if (e === 'happy') { eyeY = 0.35; mouth.scale.set(0.12, 0.07, 0.03); mouth.position.y = -0.16; }
    else if (e === 'hurt' || e === 'dizzy') { eyeY = 0.25; mouth.scale.set(0.06, 0.06, 0.03); mouth.position.y = -0.17; }
    else if (e === 'effort') { eyeY = 0.55; mouth.scale.set(0.09, 0.02, 0.03); mouth.position.y = -0.15; }
    else if (e === 'sad') { eyeY = 0.7; mouth.scale.set(0.07, 0.02, 0.03); mouth.position.y = -0.2; }
    else { mouth.scale.set(0.07, 0.035, 0.03); mouth.position.y = -0.14; }
    eyeL.scale.y = eyeR.scale.y = eyeY;
    if (e === 'dizzy') { eyes.rotation.z = Math.sin(st.t * 12) * 0.3; } else eyes.rotation.z = 0;
    // ears / antenna wobble
    feat.rotation.z = Math.sin(st.t * 3) * 0.04 + body.rotation.z * 0.5;
  }

  function squash(amount) { st.squash = Math.max(st.squash, amount); }

  return { root, body, bounce, animate, setExpression, squash, shadow, character: c, materials: [bodyMat, darkMat] };
}
