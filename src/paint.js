// Painted canvas textures in the style of early-2000s console games: small, soft, hand-painted looking,
// with baked shading (highlights on top edges, darker crevices) instead of fine physical detail.
import * as THREE from 'three';

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function done(c, { repeat = false, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
export function rng(a) {
  return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hex = (c) => '#' + new THREE.Color(c).getHexString();
function shade(c, k) { const col = new THREE.Color(c); if (k > 0) col.lerp(new THREE.Color(0xfff6e6), k); else col.lerp(new THREE.Color(0x24204a), -k); return '#' + col.getHexString(); }

// Wood grain running along v (wraps horizontally for posts and poles).
export function woodTex(base = 0x9a6438, seed = 1) {
  const [c, g] = canvas(64, 128), r = rng(seed);
  g.fillStyle = hex(base); g.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 22; i++) {
    const x = r() * 64, w = 1 + r() * 3, k = (r() - 0.5) * 0.5;
    g.strokeStyle = shade(base, k); g.globalAlpha = 0.55; g.lineWidth = w;
    g.beginPath(); g.moveTo(x, 0);
    for (let y = 0; y <= 128; y += 16) g.lineTo(x + Math.sin(y * 0.05 + i) * 2.5, y);
    g.stroke();
  }
  g.globalAlpha = 1;
  for (let i = 0; i < 2; i++) { // knots
    const x = 8 + r() * 48, y = 10 + r() * 108;
    g.fillStyle = shade(base, -0.45); g.beginPath(); g.ellipse(x, y, 3, 5, 0, 0, 6.3); g.fill();
    g.strokeStyle = shade(base, -0.2); g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y, 5.5, 9, 0, 0, 6.3); g.stroke();
  }
  return done(c, { repeat: true });
}

// Horizontal planks with bevelled edges (benches, bleachers, crates).
export function plankTex(base = 0xc07a3e, planks = 4, seed = 2) {
  const [c, g] = canvas(128, 128), r = rng(seed), h = 128 / planks;
  for (let p = 0; p < planks; p++) {
    const tint = (r() - 0.5) * 0.18, y = p * h;
    const grd = g.createLinearGradient(0, y, 0, y + h);
    grd.addColorStop(0, shade(base, 0.28 + tint)); grd.addColorStop(0.18, shade(base, tint)); grd.addColorStop(0.8, shade(base, tint - 0.05)); grd.addColorStop(1, shade(base, -0.45));
    g.fillStyle = grd; g.fillRect(0, y, 128, h);
    g.globalAlpha = 0.35;
    for (let i = 0; i < 6; i++) { g.strokeStyle = shade(base, -0.3); g.lineWidth = 1; const yy = y + 3 + r() * (h - 6); g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(40, yy + (r() - 0.5) * 6, 80, yy + (r() - 0.5) * 6, 128, yy); g.stroke(); }
    g.globalAlpha = 1;
    g.fillStyle = shade(base, -0.55); g.fillRect(0, y + h - 2, 128, 2);
    for (const nx of [10, 118]) { g.fillStyle = '#5b5f73'; g.beginPath(); g.arc(nx, y + h / 2, 2.2, 0, 6.3); g.fill(); g.fillStyle = '#c8cde0'; g.beginPath(); g.arc(nx - 0.6, y + h / 2 - 0.6, 0.9, 0, 6.3); g.fill(); }
  }
  return done(c, { repeat: true });
}

// Stacked round logs for a cabin wall.
export function logTex(base = 0x9a5b2e) {
  const [c, g] = canvas(128, 128), r = rng(4), n = 6, h = 128 / n;
  g.fillStyle = shade(base, -0.65); g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < n; i++) {
    const y = i * h;
    const grd = g.createLinearGradient(0, y, 0, y + h);
    grd.addColorStop(0, shade(base, -0.35)); grd.addColorStop(0.22, shade(base, 0.25)); grd.addColorStop(0.45, shade(base, 0.08)); grd.addColorStop(1, shade(base, -0.5));
    g.fillStyle = grd; g.beginPath(); g.ellipse(64, y + h / 2, 70, h / 2 - 1, 0, 0, 6.3); g.fill();
    g.globalAlpha = 0.3; g.strokeStyle = shade(base, -0.4);
    for (let k = 0; k < 3; k++) { const yy = y + 4 + r() * (h - 8); g.beginPath(); g.moveTo(0, yy); g.lineTo(128, yy + (r() - 0.5) * 3); g.stroke(); }
    g.globalAlpha = 1;
  }
  return done(c, { repeat: true });
}

// Overlapping roof shingles with a soft drop shadow under each row.
export function shingleTex(base = 0xc0392b) {
  const [c, g] = canvas(128, 128), r = rng(9), rows = 6, h = 128 / rows;
  g.fillStyle = shade(base, -0.5); g.fillRect(0, 0, 128, 128);
  for (let row = 0; row < rows; row++) {
    const off = row % 2 ? 16 : 0;
    for (let k = -1; k < 5; k++) {
      const x = k * 32 + off, y = row * h, t = (r() - 0.5) * 0.2;
      const grd = g.createLinearGradient(0, y, 0, y + h);
      grd.addColorStop(0, shade(base, -0.35 + t)); grd.addColorStop(0.5, shade(base, 0.05 + t)); grd.addColorStop(1, shade(base, 0.25 + t));
      g.fillStyle = grd; g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + 31, y); g.lineTo(x + 31, y + h - 6); g.quadraticCurveTo(x + 16, y + h + 2, x + 1, y + h - 6); g.closePath(); g.fill();
    }
  }
  return done(c, { repeat: true });
}

// Rounded fieldstones in mortar (chimney, podium base).
export function stoneTex(base = 0x9a8f99) {
  const [c, g] = canvas(128, 128), r = rng(13);
  g.fillStyle = shade(base, -0.55); g.fillRect(0, 0, 128, 128);
  for (let row = 0; row < 5; row++) for (let k = -1; k < 5; k++) {
    const w = 22 + r() * 12, x = k * 30 + (row % 2) * 14 + r() * 4, y = row * 25.6 + 2, h = 21 + r() * 2, t = (r() - 0.5) * 0.25;
    const grd = g.createLinearGradient(0, y, 0, y + h); grd.addColorStop(0, shade(base, 0.35 + t)); grd.addColorStop(0.5, shade(base, t)); grd.addColorStop(1, shade(base, -0.3 + t));
    g.fillStyle = grd; g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 6.3); g.fill();
  }
  return done(c, { repeat: true });
}

// Packed snow block: rounded face, chipped corners, bright top edge, blue crevice at the base, sparkle flecks.
export function snowBlockTex() {
  const [c, g] = canvas(128, 128), r = rng(17);
  g.fillStyle = '#9fb6e2'; g.fillRect(0, 0, 128, 128);
  const rows = 2, rh = 64;
  for (let row = 0; row < rows; row++) for (let k = -1; k < 3; k++) {
    const x = k * 64 + (row % 2 ? 32 : 0) + 3, y = row * rh + 3, w = 58, h = rh - 6;
    const grd = g.createLinearGradient(0, y, 0, y + h);
    grd.addColorStop(0, '#ffffff'); grd.addColorStop(0.12, '#f2f6ff'); grd.addColorStop(0.6, '#e3ebfa'); grd.addColorStop(1, '#c3d2ef');
    g.fillStyle = grd; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 9) : g.rect(x, y, w, h); g.fill();
    // chips: small bluish bites on the edges
    for (let i = 0; i < 3; i++) {
      const ex = x + r() * w, ey = r() < 0.5 ? y + 2 : y + h - 3;
      g.fillStyle = 'rgba(150,175,225,0.55)'; g.beginPath(); g.ellipse(ex, ey, 3 + r() * 4, 2 + r() * 2, 0, 0, 6.3); g.fill();
    }
    // soft painted blotches
    for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(190,208,240,0.35)'; g.beginPath(); g.ellipse(x + 6 + r() * (w - 12), y + 10 + r() * (h - 20), 4 + r() * 8, 3 + r() * 5, r() * 3, 0, 6.3); g.fill(); }
  }
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.5 + r() * 0.5})`; g.fillRect(r() * 128, r() * 128, 1.5, 1.5); }
  return done(c, { repeat: true });
}

// Pine bough cone: painted needle layers, darker at the underside, snow dusting on top with a drippy edge.
// Mapped onto an open cone: u wraps around, v runs from the rim (0) to the tip (1). Alpha gives a scalloped rim.
export function pineTex(seed = 3) {
  const [c, g] = canvas(256, 128), r = rng(seed);
  // base gradient: rim dark, tip lighter
  const grd = g.createLinearGradient(0, 128, 0, 0);
  grd.addColorStop(0, '#0f4d2f'); grd.addColorStop(0.25, '#1e7a4c'); grd.addColorStop(0.7, '#2d9358'); grd.addColorStop(1, '#3aa865');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 128);
  // bough clumps: rows of drooping, overlapping fans, lit on top and dark underneath
  for (let row = 0; row < 2; row++) {
    const y = 40 + row * 40, n = 7, w = 256 / n;
    for (let k = -1; k <= n; k++) {
      const x = k * w + (row % 2) * w * 0.5 + (r() - 0.5) * 4, h = 44 + r() * 8;
      const gg = g.createLinearGradient(0, y, 0, y + h);
      gg.addColorStop(0, '#3fae68'); gg.addColorStop(0.45, '#23824f'); gg.addColorStop(1, '#0f4a2e');
      g.fillStyle = gg; g.beginPath(); g.moveTo(x, y);
      g.quadraticCurveTo(x + w * 0.75, y + 2, x + w * 0.62, y + h); g.quadraticCurveTo(x + w * 0.1, y + h * 0.85, x - w * 0.12, y + h * 0.95);
      g.quadraticCurveTo(x - w * 0.2, y + 4, x, y); g.fill();
      g.strokeStyle = 'rgba(120,210,140,0.45)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - w * 0.05, y + 3); g.quadraticCurveTo(x + w * 0.4, y + 1, x + w * 0.6, y + 8); g.stroke();
    }
  }
  // snow dusting near the tip with a drippy lower edge
  g.fillStyle = '#eef4ff';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(256, 0);
  for (let x = 256; x >= 0; x -= 8) g.lineTo(x, 40 + Math.sin(x * 0.1) * 8 + r() * 8 + (r() < 0.25 ? 14 : 0));
  g.closePath(); g.fill();
  g.fillStyle = 'rgba(169,192,236,0.6)';
  for (let x = 0; x < 256; x += 8) { g.beginPath(); g.ellipse(x + 4, 42 + Math.sin(x * 0.1) * 8, 5, 3, 0, 0, 6.3); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(0, 0, 256, 10);
  // scalloped rim: cut the bottom into bough tips (alpha)
  g.globalCompositeOperation = 'destination-out';
  for (let x = 0; x <= 256; x += 36.57) { g.beginPath(); g.ellipse(x, 132, 9, 13, 0, 0, 6.3); g.fill(); }
  g.globalCompositeOperation = 'source-over';
  const t = done(c); t.wrapS = THREE.RepeatWrapping; return t;
}

// Bark for trunks.
export function barkTex() {
  const [c, g] = canvas(32, 64), r = rng(5);
  g.fillStyle = '#7a4a2b'; g.fillRect(0, 0, 32, 64);
  for (let i = 0; i < 14; i++) { g.strokeStyle = r() < 0.5 ? '#4f2d18' : '#9a6440'; g.lineWidth = 1.5 + r() * 2; const x = r() * 32; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 4, 64); g.stroke(); }
  return done(c, { repeat: true });
}

// Mountain painted like a backdrop: blue-violet rock with gullies, snow on the upper third, soft bottom haze.
// For a cone: v=0 at base, v=1 at the peak.
export function mountainTex(seed = 8) {
  const [c, g] = canvas(256, 256), r = rng(seed);
  const grd = g.createLinearGradient(0, 256, 0, 0);
  grd.addColorStop(0, '#b3c4ea'); grd.addColorStop(0.35, '#8fa6d9'); grd.addColorStop(1, '#7088c4');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { const x = r() * 256; g.strokeStyle = r() < 0.5 ? 'rgba(90,110,175,0.45)' : 'rgba(180,195,235,0.35)'; g.lineWidth = 2 + r() * 6; g.beginPath(); g.moveTo(x, 40 + r() * 60); g.lineTo(x + (r() - 0.5) * 20, 150 + r() * 90); g.stroke(); }
  g.fillStyle = '#e4ecfb';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(256, 0);
  for (let x = 256; x >= 0; x -= 8) g.lineTo(x, 70 + Math.sin(x * 0.07) * 14 + r() * 14 + (r() < 0.3 ? 30 * r() : 0));
  g.closePath(); g.fill();
  for (let i = 0; i < 18; i++) { g.strokeStyle = 'rgba(170,188,232,0.7)'; g.lineWidth = 2 + r() * 3; const x = r() * 256; g.beginPath(); g.moveTo(x, 10 + r() * 30); g.lineTo(x + (r() - 0.5) * 16, 60 + r() * 30); g.stroke(); }
  const t = done(c); t.wrapS = THREE.RepeatWrapping; return t;
}

// Soft round blob used as a baked contact/ambient-occlusion decal on the snow.
export function aoTex() {
  const [c, g] = canvas(64, 64);
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.45, 'rgba(255,255,255,0.6)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  return done(c, { srgb: false });
}

// Instanced AO decals: soft blue-violet blobs painted on the snow under props. Call add(x, z, rx, rz, strength, y).
export function createAO(parent, color = 0x6f86c8, max = 400) {
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, alphaMap: aoTex(), transparent: true, depthWrite: false, fog: false, premultipliedAlpha: true, polygonOffset: true, polygonOffsetFactor: -2 });
  const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  // multiply blend (premultiplied): out = dst * (1 - a + a * colour); per-instance colour sets the strength
  mat.blending = THREE.CustomBlending; mat.blendEquation = THREE.AddEquation; mat.blendSrc = THREE.DstColorFactor; mat.blendDst = THREE.OneMinusSrcAlphaFactor;
  const mesh = new THREE.InstancedMesh(geo, mat, max); mesh.count = 0; mesh.renderOrder = 1; mesh.frustumCulled = false;
  const d = new THREE.Object3D(), col = new THREE.Color();
  parent.add(mesh);
  return {
    mesh,
    add(x, z, rx, rz = rx, k = 0.35, y = 0.03, rot = 0) {
      if (mesh.count >= max) return;
      d.position.set(x, y, z); d.rotation.set(0, rot, 0); d.scale.set(rx * 2, 1, rz * 2); d.updateMatrix();
      mesh.setMatrixAt(mesh.count, d.matrix);
      // blend toward white (no darkening) for weaker blobs; material uses multiply blending
      col.setRGB(1, 1, 1).lerp(new THREE.Color(color), k);
      mesh.setColorAt(mesh.count, col);
      mesh.count++;
      mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    },
  };
}

// Packed snowball: soft lumps and blue-grey creases with sparkle flecks (equirectangular sphere UVs).
export function snowballTex() {
  const [c, g] = canvas(128, 64), r = rng(23);
  g.fillStyle = '#eef3ff'; g.fillRect(0, 0, 128, 64);
  for (let i = 0; i < 26; i++) {
    const x = r() * 128, y = 6 + r() * 52, rx = 6 + r() * 12, ry = 3 + r() * 6;
    for (const ox of [0, -128, 128]) {
      g.fillStyle = 'rgba(176,196,236,0.35)'; g.beginPath(); g.ellipse(x + ox, y + 1.5, rx, ry, 0, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(x + ox - 1, y - 1, rx * 0.75, ry * 0.6, 0, 0, 6.3); g.fill();
    }
  }
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,0.95)'; g.fillRect(r() * 128, r() * 64, 1, 1); }
  const t = done(c); t.wrapS = THREE.RepeatWrapping; return t;
}

// Podium face: bevelled panel with a big number and team-colour trim.
export function podiumTex(base, num, split = false) {
  const [c, g] = canvas(split ? 512 : 256, 128), W = c.width;
  g.fillStyle = split ? '#fff6e0' : shade(base, -0.35); g.fillRect(0, 0, W, 128);
  const panel = (col) => { const grd = g.createLinearGradient(0, 0, 0, 128); grd.addColorStop(0, shade(col, 0.3)); grd.addColorStop(0.5, hex(col)); grd.addColorStop(1, shade(col, -0.2)); return grd; };
  g.save(); g.beginPath(); g.roundRect ? g.roundRect(8, 8, W - 16, 112, 16) : g.rect(8, 8, W - 16, 112); g.clip();
  if (split) { g.fillStyle = panel(0x2f6bff); g.fillRect(0, 0, W, 128); g.fillStyle = panel(0xff8a1e); g.beginPath(); g.moveTo(W * 0.56, 0); g.lineTo(W, 0); g.lineTo(W, 128); g.lineTo(W * 0.44, 128); g.closePath(); g.fill(); }
  else { g.fillStyle = panel(base); g.fillRect(0, 0, W, 128); }
  g.restore();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(20, 14, W - 40, 5);
  if (num) {
    g.font = 'bold 92px Fredoka, "Trebuchet MS", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 12; g.strokeStyle = '#1b1440'; g.strokeText(num, W / 2, 70);
    g.fillStyle = '#ffd020'; g.fillText(num, W / 2, 70);
  }
  return done(c);
}

// A sculpted snow berm along a straight line from a to b ([x, z]): a half-tube whose radius wobbles with
// low-frequency noise and whose ends taper into the ground. Vertex colours run from a bright crest to a
// blue base, so it reads as soft painted snow rather than a chain of spheres.
export function bermGeometry(a, b, { r = 0.9, flat = 0.6, seed = 1, wobble = 0.25, top = 0xf2f6ff, base = 0xb9cbee, sink = 0.15 } = {}) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
  const segs = Math.max(8, Math.round(L * 3)), rad = 12, ph = seed * 1.7;
  const pos = [], col = [], uv = [], idx = [], cT = new THREE.Color(top), cB = new THREE.Color(base), c = new THREE.Color();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, s = t * L;
    const taper = Math.min(1, Math.sin(Math.PI * t) * 3.5);
    const rr = r * (1 + wobble * (Math.sin(s * 0.9 + ph) * 0.6 + Math.sin(s * 2.3 + ph * 2) * 0.4)) * (0.35 + 0.65 * taper);
    const cx = a[0] + ux * s, cz = a[1] + uz * s;
    for (let j = 0; j <= rad; j++) {
      const th = Math.PI * (j / rad); // 0..PI across the berm
      const off = Math.cos(th) * rr * 1.15, y = Math.sin(th) * rr * flat - sink - (1 - taper) * rr * 0.4;
      pos.push(cx + nx * off, y, cz + nz * off);
      const h = Math.max(0, Math.sin(th)) * (0.4 + 0.6 * taper);
      c.copy(cB).lerp(cT, Math.pow(h, 0.7)); col.push(c.r, c.g, c.b);
      uv.push(s / 3, j / rad);
    }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < rad; j++) {
    const p = i * (rad + 1) + j, q = p + rad + 1;
    idx.push(p, q, p + 1, p + 1, q, q + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  // winding check: make normals point up
  g.computeVertexNormals();
  const n = g.attributes.normal; let up = 0; for (let i = 0; i < n.count; i++) up += n.getY(i);
  if (up < 0) { for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; } g.setIndex(idx); g.computeVertexNormals(); }
  return g;
}

// Distant mountain range painted as one wrapping strip (transparent above the ridgeline), for a backdrop cylinder.
// Blue-violet rock, snow on the upper part, hazy at the foot so it melts into the fog colour.
export function mountainStripTex(seed = 12) {
  const W = 2048, H = 256, [c, g] = canvas(W, H), r = rng(seed);
  const wrapD = (a, b) => { let d = a - b; d -= Math.round(d / W) * W; return d; };
  const layer = (n, yBase, amp, rock, snowLine, haze) => {
    const peaks = [];
    for (let i = 0; i < n; i++) peaks.push({ x: r() * W, w: 90 + r() * 170, a: amp * (0.55 + r() * 0.45) });
    const ridge = new Float32Array(W + 1);
    for (let x = 0; x <= W; x++) {
      let h = 0;
      for (const p of peaks) { const d = Math.abs(wrapD(x, p.x)) / p.w; if (d < 1) h = Math.max(h, p.a * Math.pow(1 - d, 1.15)); }
      h += 6 * Math.sin((x / W) * Math.PI * 2 * 23) + 3 * Math.sin((x / W) * Math.PI * 2 * 57 + 1.3);
      ridge[x] = yBase - h;
    }
    const path = () => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 2) g.lineTo(x, ridge[x]); g.lineTo(W, H); g.closePath(); };
    g.save(); path(); g.clip();
    const grd = g.createLinearGradient(0, yBase - amp, 0, H);
    grd.addColorStop(0, rock[0]); grd.addColorStop(1, rock[1]); g.fillStyle = grd; g.fillRect(0, 0, W, H);
    // rock gullies
    for (let i = 0; i < 260; i++) { const x = r() * W, y = snowLine + r() * 60; g.strokeStyle = r() < 0.6 ? 'rgba(70,85,150,0.35)' : 'rgba(190,205,240,0.3)'; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 18, y + 20 + r() * 50); g.stroke(); }
    // snow cap with a ragged lower edge and streaks running down
    g.fillStyle = '#eef3fc'; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0);
    for (let x = W; x >= 0; x -= 6) g.lineTo(x, Math.max(ridge[x] + 4, snowLine + Math.sin(x * 0.05) * 10 + r() * 14 + (r() < 0.25 ? r() * 30 : 0)));
    g.closePath(); g.fill();
    for (let i = 0; i < 220; i++) { const x = r() * W, y = snowLine - 10 + r() * 30; g.strokeStyle = 'rgba(238,243,252,0.85)'; g.lineWidth = 1 + r() * 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 10, y + 15 + r() * 35); g.stroke(); }
    // shadow side of each peak, baked
    for (const p of peaks) { const sg = g.createLinearGradient(p.x, 0, p.x + p.w, 0); sg.addColorStop(0, 'rgba(60,70,140,0.22)'); sg.addColorStop(1, 'rgba(60,70,140,0)'); g.fillStyle = sg; g.fillRect(p.x, 0, p.w, H); if (p.x + p.w > W) g.fillRect(p.x - W, 0, p.w, H); }
    const hz = g.createLinearGradient(0, H * 0.55, 0, H); hz.addColorStop(0, 'rgba(203,229,255,0)'); hz.addColorStop(1, haze); g.fillStyle = hz; g.fillRect(0, 0, W, H);
    g.restore();
  };
  layer(16, 200, 150, ['#9fb2e2', '#b9c9ee'], 70, 'rgba(203,229,255,1)');
  layer(12, 236, 105, ['#7c93cc', '#a5b8e6'], 150, 'rgba(203,229,255,1)');
  const t = done(c); t.wrapS = THREE.RepeatWrapping; return t;
}

// A wrapping strip of distant snowy pines (transparent above the tree tops), for a closer backdrop cylinder.
export function forestStripTex(seed = 14) {
  const W = 2048, H = 320, [c, g] = canvas(W, H), r = rng(seed);
  const tree = (x, base, h, col, snow) => {
    const tiers = 5, w = h * 0.42;
    for (let k = 0; k < tiers; k++) {
      const ty = base - h + (k * h) / tiers, by = ty + (h / tiers) * 1.9, ww = w * (0.35 + (0.65 * (k + 1)) / tiers);
      g.fillStyle = col; g.beginPath(); g.moveTo(x, ty); g.lineTo(x + ww, by); g.lineTo(x - ww, by); g.closePath(); g.fill();
      g.fillStyle = snow; g.beginPath(); g.moveTo(x, ty); g.lineTo(x + ww * 0.55, ty + (by - ty) * 0.5); g.quadraticCurveTo(x, ty + (by - ty) * 0.38, x - ww * 0.75, ty + (by - ty) * 0.62); g.closePath(); g.fill();
    }
  };
  const rows = [[150, 0.6, '#4d7480', 'rgba(225,236,250,0.9)'], [210, 0.8, '#355e5e', 'rgba(232,240,252,0.95)'], [270, 1, '#264a47', 'rgba(240,245,253,1)']];
  for (const [base, s, col, snow] of rows) {
    g.fillStyle = col; g.fillRect(0, base - 6, W, H - base + 6);
    for (let x = 0; x < W; x += 16 + r() * 22) {
      const h = (90 + r() * 90) * s;
      for (const off of [0, -W, W]) tree(x + off, base + r() * 8, h, col, snow);
    }
  }
  const hz = g.createLinearGradient(0, 0, 0, H); hz.addColorStop(0, 'rgba(203,229,255,0.35)'); hz.addColorStop(1, 'rgba(203,229,255,0.0)');
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = hz; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  const t = done(c); t.wrapS = THREE.RepeatWrapping; return t;
}
