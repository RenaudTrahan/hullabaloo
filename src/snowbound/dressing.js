// Set dressing around the Snowbound Siege arena: fences, pennant strings, striped poles, bleachers with
// cheering spectators, a cottage with a lit window and chimney smoke, snowmen, a banner arch, clouds,
// backdrop mountains and twinkling snow glints. Everything here is decoration only.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { woodTex, plankTex, logTex, shingleTex, stoneTex, mountainStripTex, forestStripTex, bermGeometry } from '../paint.js';
import { slot } from '../texslots.js';

const C = {
  wood: 0x8a5a36, woodDark: 0x6a4024, rope: 0x5a3d2a, gold: 0xffc533,
  snowLit: 0xf2f6ff, snowMid: 0xdce8fa,
  mountain: 0x8fa6d9, mountainCap: 0xdde8fa,
};

export function createDressing(world, scene, env) {
  const { ARENA, CREEK_HALF, TEAMS, isMobile, groundY, ao } = env;
  const hx = ARENA.hx, hz = ARENA.hz;
  const rng = mulberry(21);
  const updaters = [];
  // era materials: plain Lambert (matte) and low-shine Phong (satin); physical-only keys are dropped
  const keep = (e) => { const o = {}; for (const k of ['map', 'side', 'transparent', 'opacity', 'alphaTest', 'emissive', 'emissiveIntensity', 'vertexColors', 'fog', 'depthWrite']) if (k in e) o[k] = e[k]; return o; };
  const glossy = (color, extra = {}) => new THREE.MeshPhongMaterial({ color, shininess: 22, specular: 0x262630, ...keep(extra) });
  const matte = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...keep(extra) });
  const M = {
    wood: matte(0xffffff, { map: slot('post', woodTex(C.wood, 11)) }),
    woodDark: matte(0xffffff, { map: woodTex(C.woodDark, 12) }),
    rope: matte(C.rope),
    gold: new THREE.MeshPhongMaterial({ color: C.gold, shininess: 60, specular: 0x886622 }),
    snow: new THREE.MeshLambertMaterial({ color: C.snowLit }),
    white: glossy(0xffffff),
    navy: glossy(0x1a1f3a, { roughness: 0.15 }),
  };
  const shadowy = (o, cast = true) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = true; } }); return o; };

  // a stadium (fences, pennants, bleachers with a crowd, banner arch) only for maps that want one;
  // Lookout Hill is a wild meadow
  const specs = [], archParts = []; let cheerT = 0;
  const sphere = new THREE.SphereGeometry(1, 20, 14);
  const archZ = -(hz + 2.6) - 3.2 - 4.6; // far-side landmark line (arch, presents)
  if (!env.wild) {
    // ---------------------------------------------------------------- fences with rope
    const fenceX = hx + 2.5, fenceZ = hz + 2.6;
    const postGeo = new THREE.CylinderGeometry(0.13, 0.15, 1.3, 10);
    const capGeo = new THREE.SphereGeometry(0.17, 12, 8);
    const posts = [];
    for (let x = -fenceX; x <= fenceX + 0.01; x += 3) { if (Math.abs(x) > CREEK_HALF + 1) { posts.push([x, -fenceZ]); posts.push([x, fenceZ]); } }
    for (let z = -fenceZ + 3; z <= fenceZ - 2.9; z += 3) { posts.push([-fenceX, z]); posts.push([fenceX, z]); }
    const postMesh = new THREE.InstancedMesh(postGeo, M.wood, posts.length);
    const capMesh = new THREE.InstancedMesh(capGeo, M.wood, posts.length);
    const d = new THREE.Object3D();
    posts.forEach(([x, z], i) => {
      d.position.set(x, 0.65, z); d.rotation.set((rng() - 0.5) * 0.08, 0, (rng() - 0.5) * 0.08); d.scale.set(1, 1, 1); d.updateMatrix(); postMesh.setMatrixAt(i, d.matrix);
      d.position.set(x, 1.32, z); d.updateMatrix(); capMesh.setMatrixAt(i, d.matrix);
      ao.add(x, z, 0.45, 0.45, 0.35);
    });
    postMesh.castShadow = capMesh.castShadow = true;
    world.add(postMesh, capMesh);
    function rope(a, b, y, sag, mat, r = 0.04) {
      const pts = [];
      for (let k = 0; k <= 10; k++) { const t = k / 10; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * t, y - Math.sin(t * Math.PI) * sag, a[1] + (b[1] - a[1]) * t)); }
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, r, 5), mat);
      world.add(m); return pts;
    }
    const sides = [
      [[-fenceX, -fenceZ], [-CREEK_HALF - 1.5, -fenceZ]], [[CREEK_HALF + 1.5, -fenceZ], [fenceX, -fenceZ]],
      [[-fenceX, fenceZ], [-CREEK_HALF - 1.5, fenceZ]], [[CREEK_HALF + 1.5, fenceZ], [fenceX, fenceZ]],
      [[-fenceX, -fenceZ], [-fenceX, fenceZ]], [[fenceX, -fenceZ], [fenceX, fenceZ]],
    ];
    for (const [a, b] of sides) {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / 3));
      for (let k = 0; k < n; k++) {
        const p = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n], q = [a[0] + ((b[0] - a[0]) * (k + 1)) / n, a[1] + ((b[1] - a[1]) * (k + 1)) / n];
        rope(p, q, 1.05, 0.18, M.rope, 0.035);
      }
    }

    // ---------------------------------------------------------------- striped poles + pennant strings
    const stripeTex = (col) => {
      const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d');
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 256);
      g.fillStyle = col; for (let i = -2; i < 10; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(64, i * 32 - 24); g.lineTo(64, i * 32 - 8); g.lineTo(0, i * 32 + 16); g.fill(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 2); return t;
    };
    const poleMats = TEAMS.map((t) => glossy(0xffffff, { map: stripeTex(t.css), roughness: 0.3 }));
    const tallPoles = [];
    for (const z of [-fenceZ - 0.2]) for (const x of [-fenceX, -hx * 0.5, -CREEK_HALF - 1.6, CREEK_HALF + 1.6, hx * 0.5, fenceX]) tallPoles.push([x, z]); // far side only: nothing tall between the low camera and the field
    const poleGeo = new THREE.CylinderGeometry(0.16, 0.18, 4.4, 14);
    for (const [x, z] of tallPoles) {
      const t = x < 0 ? 0 : 1;
      const p = new THREE.Mesh(poleGeo, poleMats[t]); p.position.set(x, 2.2, z); world.add(shadowy(p));
      ao.add(x, z, 0.6, 0.6, 0.4);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), M.gold); ball.position.set(x, 4.5, z); world.add(ball);
    }
    // pennants: left half in blue + white, right half in orange + white
    const triGeo = new THREE.BufferGeometry();
    triGeo.setAttribute('position', new THREE.Float32BufferAttribute([-0.32, 0, 0, 0.32, 0, 0, 0, -0.62, 0], 3));
    triGeo.computeVertexNormals();
    const flags = [];
    for (const z of [-fenceZ - 0.2]) {
      const xs = tallPoles.filter((p) => p[1] === z).map((p) => p[0]).sort((a, b) => a - b);
      for (let k = 0; k < xs.length - 1; k++) {
        if (xs[k] < 0 && xs[k + 1] > 0) continue; // no string over the creek
        const pts = rope([xs[k], z], [xs[k + 1], z], 4.1, 0.6, M.rope, 0.025);
        const curve = new THREE.CatmullRomCurve3(pts);
        const n = Math.round(Math.abs(xs[k + 1] - xs[k]) / 0.8);
        for (let j = 1; j < n; j++) { const pt = curve.getPoint(j / n); flags.push({ x: pt.x, y: pt.y, z, t: xs[k] < 0 ? 0 : 1, j, ph: rng() * 6 }); }
      }
    }
    const flagMats = [0, 1].map((t) => new THREE.MeshLambertMaterial({ color: TEAMS[t].color, side: THREE.DoubleSide }));
    const flagWhite = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const flagMeshes = [flagMats[0], flagMats[1], flagWhite].map((m) => { const im = new THREE.InstancedMesh(triGeo, m, flags.length); im.count = 0; im.castShadow = true; world.add(im); return im; });
    const flagIdx = flags.map((f) => (f.j % 2 ? f.t : 2));
    function updateFlags(time) {
      const counts = [0, 0, 0];
      flags.forEach((f, i) => {
        const k = flagIdx[i], im = flagMeshes[k];
        d.position.set(f.x, f.y, f.z); d.rotation.set(Math.sin(time * 3 + f.ph) * 0.35, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix();
        im.setMatrixAt(counts[k]++, d.matrix);
      });
      flagMeshes.forEach((im, k) => { im.count = counts[k]; im.instanceMatrix.needsUpdate = true; });
    }
    updaters.push((dt, time) => updateFlags(time));

    // ---------------------------------------------------------------- bleachers + spectators (far side)
    const bleachZ = -fenceZ - 3.2;
    const benchTex = slot('planks', plankTex(0xc07a3e, 3, 2)); benchTex.userData.onImage = () => benchTex.repeat.set(4, 0.5); benchTex.repeat.set(4, 1);
    const benchMat = glossy(0xffffff, { map: benchTex, roughness: 0.5, clearcoat: 0.3 });
    for (const side of [-1, 1]) {
      const cx = side * (hx * 0.5 + 0.6), w = hx - CREEK_HALF - 2.4;
      for (let r = 0; r < 3; r++) {
        const b = new THREE.Mesh(new RoundedBoxGeometry(w, 0.7 + r * 0.7, 1.3, 2, 0.15), benchMat);
        b.position.set(cx, (0.7 + r * 0.7) / 2, bleachZ - r * 1.3); world.add(shadowy(b));
      }
      // team-colour skirt along the front
      ao.add(cx, bleachZ - 1.2, (hx - CREEK_HALF - 2.4) / 2 + 0.8, 3.0, 0.45);
      const skirt = new THREE.Mesh(new RoundedBoxGeometry(w + 0.2, 0.5, 0.12, 2, 0.05), glossy(TEAMS[side < 0 ? 0 : 1].color));
      skirt.position.set(cx, 0.32, bleachZ + 0.7); world.add(skirt);
    }
    const SPEC_COLORS = [0xe8312e, 0x2e7bea, 0xffd020, 0x3bbe4a, 0xb05cf0, 0xff7ab8, 0xff9a2e, 0x35d0c8];
    for (const side of [-1, 1]) for (let r = 0; r < 3; r++) {
      const w = hx - CREEK_HALF - 3.4, n = isMobile ? 5 : 7;
      for (let k = 0; k < n; k++) {
        const x = side * (hx * 0.5 + 0.6) - w / 2 + (w * (k + 0.5)) / n + (rng() - 0.5) * 0.5;
        specs.push({ x, y: 0.7 + r * 0.7, z: bleachZ - r * 1.3, s: 0.47 + rng() * 0.13, col: SPEC_COLORS[(rng() * SPEC_COLORS.length) | 0], ph: rng() * 6, jump: 0, team: side < 0 ? 0 : 1 });
      }
    }

    const specBody = new THREE.InstancedMesh(sphere, new THREE.MeshPhongMaterial({ shininess: 20, specular: 0x202028 }), specs.length);
    const specEyeW = new THREE.InstancedMesh(sphere, new THREE.MeshBasicMaterial({ color: 0xffffff }), specs.length * 2);
    const specEyeP = new THREE.InstancedMesh(sphere, new THREE.MeshBasicMaterial({ color: 0x1a1f3a }), specs.length * 2);
    const specHand = new THREE.InstancedMesh(sphere, new THREE.MeshPhongMaterial({ shininess: 20, specular: 0x202028 }), specs.length * 2);
    const col = new THREE.Color();
    const crowdTint = new THREE.Color(0xc4ccde);
    specs.forEach((s, i) => { col.setHex(s.col); { const l = col.r * 0.3 + col.g * 0.59 + col.b * 0.11; col.lerp(new THREE.Color(l, l, l), 0.4).multiply(crowdTint); } specBody.setColorAt(i, col); specHand.setColorAt(i * 2, col); specHand.setColorAt(i * 2 + 1, col); });
    specBody.castShadow = true; specHand.castShadow = true;
    for (const m of [specBody, specEyeW, specEyeP, specHand]) { m.frustumCulled = false; world.add(m); }
    function updateSpecs(dt, time) {
      cheerT = Math.max(0, cheerT - dt);
      specs.forEach((s, i) => {
        if (s.jump > 0) s.jump = Math.max(0, s.jump - dt * 2.2);
        const excited = cheerT > 0;
        const hop = s.jump > 0 ? Math.sin(s.jump * Math.PI) * 0.7 : Math.abs(Math.sin(time * (excited ? 9 : 2.2) + s.ph)) * (excited ? 0.25 : 0.04);
        const y = s.y + s.s * 0.95 + hop, sq = 1 + Math.sin(time * 4.4 + s.ph) * 0.03;
        d.rotation.set(0, Math.sin(time * 0.7 + s.ph) * 0.25, 0);
        d.position.set(s.x, y, s.z); d.scale.set(s.s * sq, s.s / sq, s.s * sq); d.updateMatrix(); specBody.setMatrixAt(i, d.matrix);
        const yaw = d.rotation.y;
        for (const e of [-1, 1]) {
          const ex = s.x + Math.cos(yaw) * e * s.s * 0.33 + Math.sin(yaw) * s.s * 0.82, ez = s.z - Math.sin(yaw) * e * s.s * 0.33 + Math.cos(yaw) * s.s * 0.82;
          d.rotation.set(0, 0, 0);
          d.position.set(ex, y + s.s * 0.18, ez); d.scale.set(s.s * 0.2, s.s * 0.26, s.s * 0.12); d.updateMatrix(); specEyeW.setMatrixAt(i * 2 + (e > 0 ? 1 : 0), d.matrix);
          d.position.set(ex, y + s.s * 0.16, ez + s.s * 0.08); d.scale.set(s.s * 0.11, s.s * 0.15, s.s * 0.08); d.updateMatrix(); specEyeP.setMatrixAt(i * 2 + (e > 0 ? 1 : 0), d.matrix);
          const arm = excited || s.jump > 0 ? 0.9 + Math.abs(Math.sin(time * 10 + s.ph + e)) * 0.4 : -0.1;
          d.position.set(s.x + e * s.s * 1.0, y + arm * s.s, s.z + s.s * 0.2); d.scale.setScalar(s.s * 0.24); d.updateMatrix(); specHand.setMatrixAt(i * 2 + (e > 0 ? 1 : 0), d.matrix);
        }
        if (!excited && s.jump <= 0 && rng() < dt * 0.05) s.jump = 1;
      });
      for (const m of [specBody, specEyeW, specEyeP, specHand]) m.instanceMatrix.needsUpdate = true;
    }
    updaters.push(updateSpecs);

    // ---------------------------------------------------------------- banner arch with an original logo

    const logo = document.createElement('canvas'); logo.width = 1024; logo.height = 192;
    {
      const g = logo.getContext('2d');
      const grd = g.createLinearGradient(0, 0, 0, 192); grd.addColorStop(0, '#ff5a5f'); grd.addColorStop(1, '#d63048');
      g.fillStyle = grd; roundRect(g, 6, 6, 1012, 180, 60); g.fill();
      g.lineWidth = 10; g.strokeStyle = '#ffffff'; roundRect(g, 18, 18, 988, 156, 50); g.stroke();
      let fs = 116; g.textAlign = 'center'; g.textBaseline = 'middle';
      do { g.font = `bold ${fs}px Fredoka, "Trebuchet MS", sans-serif`; fs -= 4; } while (g.measureText('SNOWBOUND SIEGE').width > 900 && fs > 40);
      g.lineWidth = 16; g.strokeStyle = '#1b1440'; g.strokeText('SNOWBOUND SIEGE', 512, 102);
      g.fillStyle = '#ffe066'; g.fillText('SNOWBOUND SIEGE', 512, 102);
    }
    const logoTex = new THREE.CanvasTexture(logo); logoTex.colorSpace = THREE.SRGBColorSpace; logoTex.anisotropy = 4;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 2.1), new THREE.MeshBasicMaterial({ map: logoTex, transparent: true }));
    sign.position.set(0, 5.1, archZ); world.add(sign);
    archParts.push(sign);
    for (const s of [-1, 1]) {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 6.2, 16), poleMats[s < 0 ? 0 : 1]); tower.position.set(s * 6.2, 3.1, archZ); world.add(shadowy(tower));
      const top = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.4, 16), glossy(TEAMS[s < 0 ? 0 : 1].color)); top.position.set(s * 6.2, 6.85, archZ); world.add(top);
      const tb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), M.gold); tb.position.set(s * 6.2, 7.65, archZ); world.add(tb);
      archParts.push(tower, top, tb);
    }
  }

  // ---------------------------------------------------------------- cottage (far left) with lit window and chimney smoke
  const cot = new THREE.Group(); cot.position.set(-hx - 8.5, 0, -hz - 9); cot.rotation.y = 0.35; world.add(cot);
  const cabinTex = slot('cabin', logTex(0x9a5b2e)); cabinTex.repeat.set(2, 1.4);
  const walls = new THREE.Mesh(new RoundedBoxGeometry(7, 4, 5.5, 2, 0.2), new THREE.MeshLambertMaterial({ map: cabinTex })); walls.position.y = 2; cot.add(walls);
  const roofTex = slot('roof', shingleTex(0xc0392b)); roofTex.repeat.set(3, 1.5);
  for (const s of [-1, 1]) {
    const roof = new THREE.Mesh(new RoundedBoxGeometry(7.8, 0.35, 3.6, 2, 0.12), glossy(0xffffff, { map: roofTex, roughness: 0.45, clearcoat: 0.3 })); roof.position.set(0, 4.85, s * 1.45); roof.rotation.x = s * 0.62; cot.add(roof);
    const snowRoof = new THREE.Mesh(new RoundedBoxGeometry(7.9, 0.3, 3.4, 2, 0.14), M.snow); snowRoof.position.set(0, 5.1, s * 1.35); snowRoof.rotation.x = s * 0.62; cot.add(snowRoof);
  }
  const chim = new THREE.Mesh(new RoundedBoxGeometry(0.9, 2.4, 0.9, 2, 0.1), matte(0xffffff, { map: slot('rock', stoneTex(0xa86a5a)) })); chim.position.set(2.2, 5.6, -0.8); cot.add(chim);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  for (const wx of [-1.9, 1.9]) {
    const w = new THREE.Mesh(new RoundedBoxGeometry(1.2, 1.1, 0.2, 2, 0.08), winMat); w.position.set(wx, 2.3, 2.78); cot.add(w);
    const frame = new THREE.Mesh(new RoundedBoxGeometry(1.45, 1.35, 0.15, 2, 0.06), M.woodDark); frame.position.set(wx, 2.3, 2.72); cot.add(frame);
  }
  const door = new THREE.Mesh(new RoundedBoxGeometry(1.2, 2.2, 0.2, 2, 0.1), glossy(0x4f7a3a, { roughness: 0.5 })); door.position.set(0, 1.1, 2.8); cot.add(door);
  // a little resident waving from the window
  const waver = new THREE.Mesh(sphere, glossy(0xff9a2e)); waver.scale.setScalar(0.42); waver.position.set(-1.9, 2.1, 2.95); cot.add(waver);
  const wHand = new THREE.Mesh(sphere, glossy(0xff9a2e)); wHand.scale.setScalar(0.14); cot.add(wHand);
  for (const e of [-1, 1]) { const ey = new THREE.Mesh(sphere, M.navy); ey.scale.set(0.06, 0.09, 0.04); ey.position.set(-1.9 + e * 0.14, 2.2, 3.33); cot.add(ey); }
  updaters.push((dt, time) => { wHand.position.set(-1.35 + Math.sin(time * 6) * 0.12, 2.55 + Math.abs(Math.sin(time * 6)) * 0.1, 3.0); });
  shadowy(cot);
  { const cp = new THREE.Vector3(); cot.getWorldPosition(cp); ao.add(cp.x, cp.z, 5.2, 4.4, 0.45, 0.03, -0.35); }
  // chimney smoke puffs
  const smokeTex = softTex('rgba(255,255,255,0.95)', 'rgba(255,255,255,0)');
  const puffs = [];
  for (let i = 0; i < 9; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0.6, color: 0xeef3ff })); world.add(sp); puffs.push({ sp, t: i / 9 }); }
  const chimWorld = new THREE.Vector3(); cot.updateMatrixWorld(true); chim.getWorldPosition(chimWorld);
  updaters.push((dt) => {
    for (const p of puffs) {
      p.t = (p.t + dt * 0.18) % 1;
      p.sp.position.set(chimWorld.x + p.t * 2.5 + Math.sin(p.t * 9) * 0.3, chimWorld.y + 1.2 + p.t * 6, chimWorld.z + p.t * 0.6);
      p.sp.scale.setScalar(0.8 + p.t * 2.6); p.sp.material.opacity = 0.65 * (1 - p.t);
    }
  });

  // ---------------------------------------------------------------- footbridge over the creek at the far end (only on maps with a creek)
  if (CREEK_HALF > 0) {
    const bz = -hz - 1.3, span = CREEK_HALF * 2 + 2.6;
    const dTex = plankTex(0xa86a3a, 6, 31); dTex.center.set(0.5, 0.5); dTex.rotation = Math.PI / 2; dTex.repeat.set(1, 2);
    const deck = new THREE.Mesh(new RoundedBoxGeometry(span, 0.2, 2.4, 2, 0.06), new THREE.MeshLambertMaterial({ map: dTex }));
    deck.position.set(0, 0.42, bz); world.add(shadowy(deck));
    for (const sz of [-1, 1]) {
      const beam = new THREE.Mesh(new RoundedBoxGeometry(span + 0.2, 0.3, 0.22, 2, 0.06), M.woodDark); beam.position.set(0, 0.28, bz + sz * 1.15); world.add(shadowy(beam));
      const snowLip = new THREE.Mesh(new RoundedBoxGeometry(span - 0.3, 0.12, 0.42, 2, 0.06), M.snow); snowLip.position.set(0, 0.56, bz + sz * 0.95); world.add(snowLip);
      const pts = [];
      for (const sx of [-1, 1]) {
        const px = sx * (span / 2 - 0.15), post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.3, 10), M.wood);
        post.position.set(px, 1.0, bz + sz * 1.12); world.add(shadowy(post));
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), M.snow); cap.position.set(px, 1.68, bz + sz * 1.12); world.add(cap);
        pts.push([px, bz + sz * 1.12]);
      }
      rope(pts[0], pts[1], 1.5, 0.2, M.rope, 0.045);
    }
    ao.add(0, bz, span / 2 + 0.3, 1.6, 0.4, 0.06);
  }

  // ---------------------------------------------------------------- snowmen
  function snowman(x, z, team, s = 1) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
    const b1 = new THREE.Mesh(sphere, M.snow); b1.scale.setScalar(0.95); b1.position.y = 0.85; g.add(b1);
    const b2 = new THREE.Mesh(sphere, M.snow); b2.scale.setScalar(0.68); b2.position.y = 2.15; g.add(b2);
    const b3 = new THREE.Mesh(sphere, M.snow); b3.scale.setScalar(0.48); b3.position.y = 3.1; g.add(b3);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.5, 10), glossy(0xff8a1f)); nose.rotation.x = Math.PI / 2; nose.position.set(0, 3.1, 0.65); g.add(nose);
    for (const e of [-1, 1]) { const ey = new THREE.Mesh(sphere, M.navy); ey.scale.setScalar(0.07); ey.position.set(e * 0.17, 3.25, 0.42); g.add(ey); }
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.6, 16), glossy(0x1a1f3a)); hat.position.y = 3.75; g.add(hat);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.07, 18), glossy(0x1a1f3a)); brim.position.y = 3.47; g.add(brim);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.365, 0.14, 16), glossy(TEAMS[team].color)); band.position.y = 3.58; g.add(band);
    const sc = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 10, 24), glossy(TEAMS[team].color, { roughness: 0.6, clearcoat: 0.1 })); sc.rotation.x = Math.PI / 2; sc.position.y = 2.7; g.add(sc);
    world.add(shadowy(g)); ao.add(x, z, 1.4 * s, 1.4 * s, 0.4); return g;
  }
  snowman(hx + 5.5, -hz - 4.5, 1, 1.05);
  snowman(-hx - 5, hz - 2, 0, 0.9);
  snowman(hx + 6.5, hz - 4, 1, 0.85);

  // presents stacked by the arch
  const ribbon = glossy(0xffe066);
  [[-9.6, archZ + 0.8, 0xe8312e, 1.1], [-10.7, archZ + 1.6, 0x3bbe4a, 0.8], [9.6, archZ + 0.8, 0x2e7bea, 1.1], [10.8, archZ + 1.5, 0xb05cf0, 0.85]].forEach(([x, z, c, s]) => {
    const g = new THREE.Group(); g.position.set(x, s / 2, z); g.rotation.y = rng() * 0.8;
    g.add(new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 2, 0.08), glossy(c)));
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(s * 1.02, s * 1.02, s * 0.18), ribbon); g.add(r1);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(s * 0.18, s * 1.02, s * 1.02), ribbon); g.add(r2);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(s * 0.16, s * 0.06, 8, 16), ribbon); bow.position.y = s * 0.55; g.add(bow);
    world.add(shadowy(g)); ao.add(x, z, s * 0.9, s * 0.9, 0.35);
  });

  // ---------------------------------------------------------------- clouds and mountains
  const cloudTex = makeCloudTexture(), clouds = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + rng() * 0.3, r = 200 + rng() * 60;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false, opacity: 0.95 }));
    sp.position.set(Math.cos(a) * r, 45 + rng() * 55, Math.sin(a) * r - 40); sp.scale.set(70 + rng() * 50, 30 + rng() * 15, 1);
    scene.add(sp); clouds.push(sp);
  }
  // backdrop strips on big cylinders around the arena: painted placeholders until the real images arrive
  const backdrop = (tex, R, H, y0, reps, order, name) => {
    tex.repeat.x = reps;
    tex.userData.onImage = (img) => { tex.repeat.x = Math.max(1, Math.round((Math.PI * 2 * R) / (H * (img.width / img.height)))); };
    slot(name, tex);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 96, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02, side: THREE.BackSide, fog: false, depthWrite: false }));
    m.position.set(0, y0 + H / 2, -20); m.renderOrder = order; scene.add(m); return m;
  };
  backdrop(mountainStripTex(), 300, 95, -10, 3, -3, 'mountains');
  backdrop(forestStripTex(), 165, 26, -3, 6, -2, 'forest');
  // a full sky panorama replaces the gradient and cloud sprites once tex/sky is supplied
  {
    const tex = new THREE.CanvasTexture(document.createElement('canvas')); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(390, 390, 330, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
    m.position.set(0, 120, -20); m.renderOrder = -4; m.visible = false; scene.add(m);
    tex.userData.onImage = () => { m.visible = true; for (const c of clouds) c.visible = false; };
    slot('sky', tex);
  }

  // ---------------------------------------------------------------- twinkling glints on snow and ice
  const GN = isMobile ? 120 : 260;
  const gp = new Float32Array(GN * 3), gph = new Float32Array(GN);
  for (let i = 0; i < GN; i++) {
    const onIce = i < GN * 0.35;
    const x = onIce ? (rng() - 0.5) * CREEK_HALF * 1.8 : (rng() - 0.5) * (hx * 2 + 6), z = (rng() - 0.5) * (hz * 2 + 4);
    gp[i * 3] = x; gp[i * 3 + 1] = onIce ? 0.06 : 0.05 + groundY(x, z); gp[i * 3 + 2] = z; gph[i] = rng() * 20;
  }
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute('position', new THREE.BufferAttribute(gp, 3)); gGeo.setAttribute('phase', new THREE.BufferAttribute(gph, 1));
  const gMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, map: { value: starTex() }, scale: { value: 300 } },
    vertexShader: 'attribute float phase; uniform float time; uniform float scale; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); float tw = pow(max(0.0, sin(time * 1.7 + phase * 3.1)), 6.0); vA = tw; gl_PointSize = scale * (0.25 + tw * 0.6) / -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform sampler2D map; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vec3(1.0, 0.98, 0.9) * t.a * vA, t.a * vA); }',
  });
  const glints = new THREE.Points(gGeo, gMat); glints.frustumCulled = false; world.add(glints);
  updaters.push((dt, time) => { gMat.uniforms.time.value = time; });

  return {
    update(dt, time) { for (const u of updaters) u(dt, time); },
    cheer(team) { cheerT = 1.2; for (const s of specs) if (team == null || s.team === team) s.jump = Math.max(s.jump, 0.6 + rng() * 0.4); },
    setGameView(v) { for (const o of archParts) o.visible = !v; }, // the arch only shows in title/results shots, never cut off behind the HUD
    setPixelScale(h) { gMat.uniforms.scale.value = h * 0.8; },
  };
}

function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function softTex(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32); grd.addColorStop(0, inner); grd.addColorStop(1, outer);
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function starTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 10); grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(255,255,255,0.9)';
  g.beginPath(); g.moveTo(32, 2); g.lineTo(35, 29); g.lineTo(62, 32); g.lineTo(35, 35); g.lineTo(32, 62); g.lineTo(29, 35); g.lineTo(2, 32); g.lineTo(29, 29); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); return t;
}
function makeCloudTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
  const blobs = [[70, 80, 40], [115, 60, 50], [165, 72, 42], [200, 86, 30], [45, 92, 26], [135, 92, 40]];
  for (const [x, y, r] of blobs) { const grd = g.createRadialGradient(x, y - r * 0.3, r * 0.2, x, y, r); grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.8, 'rgba(236,244,255,0.95)'); grd.addColorStop(1, 'rgba(220,232,250,0)'); g.fillStyle = grd; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function mulberry(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
