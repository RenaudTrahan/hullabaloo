// Snowbound Siege 3D view: renders a snapshot (host state or interpolated client state).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ARENA, FORTS, TREES, CREEK_HALF, ICE_SEGS, SIZES } from './sim.js';
import { createCritter } from '../critter.js';
import { createFx } from '../fx.js';
import { sfx } from '../audio.js';

export const TEAMS = [
  { name: 'Blizzards', color: 0x4f8dff, css: '#4f8dff', dark: '#2d5fc4' },
  { name: 'Sunbursts', color: 0xff8a3d, css: '#ff8a3d', dark: '#c95a17' },
];
const ICE_LEN = (ARENA.hz * 2) / ICE_SEGS;
const POD = { x: -36, z: -2 }; // results podium, in a flat clearing west of the arena
const lerp = (a, b, t) => a + (b - a) * t;
const lerpAng = (a, b, t) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth < 1000);

export function createView(canvas, labelRoot) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.45;
  scene.fog = new THREE.Fog(0xd6e8ff, 80, 330);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 900);
  const fx = createFx(scene);

  // ---------------------------------------------------------------- sky
  const skyUni = { top: { value: new THREE.Color(0x2f6fe0) }, mid: { value: new THREE.Color(0x8fc3ff) }, bot: { value: new THREE.Color(0xe4f1ff) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUni,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.7, h)) : mix(bot, mid, smoothstep(-0.05, 0.12, h)); gl_FragColor = vec4(c, 1.0); }',
  }));
  scene.add(sky);

  // ---------------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight(0xdde9ff, 0x6f86b8, 0.8);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff2dc, 2.9);
  sun.position.set(-16, 34, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 20, bottom: -20, near: 5, far: 90 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xbcd6ff, 0.6);
  rim.position.set(10, 12, -25);
  scene.add(rim);
  // a sun disc that appears in the sun phase
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('#fff7d6', '#ffc96b'), transparent: true, depthWrite: false, fog: false, opacity: 0 }));
  sunGlow.position.set(-60, 75, -160); sunGlow.scale.setScalar(70);
  scene.add(sunGlow);

  // ---------------------------------------------------------------- materials
  const snowTex = makeSnowTexture();
  const MAT = {
    snow: new THREE.MeshStandardMaterial({ color: 0xe9f0fc, roughness: 1, map: snowTex }),
    bank: new THREE.MeshPhysicalMaterial({ color: 0xf6faff, roughness: 0.55, clearcoat: 0.4, clearcoatRoughness: 0.4, sheen: 0.4, sheenColor: new THREE.Color(0xbfdcff) }),
    brick: new THREE.MeshPhysicalMaterial({ color: 0xd6e8ff, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.25, sheen: 0.5, sheenColor: new THREE.Color(0xb9d7ff) }),
    ball: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.4, sheenColor: new THREE.Color(0xcfe3ff) }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x7a4f32, roughness: 0.8 }),
    pine: new THREE.MeshPhysicalMaterial({ color: 0x2f8a63, roughness: 0.5, clearcoat: 0.6, flatShading: true }),
    ice: new THREE.MeshPhysicalMaterial({ color: 0x7fd0ff, roughness: 0.04, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.86, sheen: 0.3 }),
    water: new THREE.MeshPhysicalMaterial({ color: 0x1d78c8, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.92 }),
    bed: new THREE.MeshStandardMaterial({ color: 0x14365e, roughness: 1 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xffcc33, metalness: 0.6, roughness: 0.25, clearcoat: 1 }),
    wood: new THREE.MeshPhysicalMaterial({ color: 0x9a6a45, roughness: 0.6, clearcoat: 0.4 }),
    mountain: new THREE.MeshStandardMaterial({ color: 0x7f97c9, roughness: 1, flatShading: true }),
    mountainSnow: new THREE.MeshStandardMaterial({ color: 0xf5f9ff, roughness: 0.9, flatShading: true }),
  };
  const teamMat = TEAMS.map((t) => new THREE.MeshPhysicalMaterial({ color: t.color, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 }));

  // ---------------------------------------------------------------- ground & creek
  const world = new THREE.Group(); scene.add(world);
  for (const side of [-1, 1]) {
    const w = 180, geo = new THREE.PlaneGeometry(w, 260, 90, 130);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i), z = pos.getZ(i);
      const x = side * (CREEK_HALF + w / 2) + lx;
      const ax = Math.abs(x) - (ARENA.hx + 5), az = Math.max(z - (ARENA.hz + 8), -(z + ARENA.hz + 5));
      const out = Math.max(ax, az, 0);
      let y = 0;
      if (out > 0) y = Math.min(1, out / 25) * (2.5 + Math.sin(x * 0.11) * 2.2 + Math.cos(z * 0.09 + x * 0.05) * 2.4 + Math.sin(x * 0.31 + z * 0.27) * 0.8);
      y *= podFlat(x, z);
      if (Math.abs(x) < CREEK_HALF + 0.05) y = -0.05;
      pos.setY(i, Math.max(0, y));
    }
    geo.computeVertexNormals();
    const g = new THREE.Mesh(geo, MAT.snow);
    g.position.x = side * (CREEK_HALF + w / 2);
    g.receiveShadow = true;
    world.add(g);
  }
  snowTex.repeat.set(14, 20);
  // creek: bed, water, trench walls, and a long frozen river beyond the arena
  const creekLen = 260;
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(CREEK_HALF * 2, creekLen), MAT.bed); bed.rotation.x = -Math.PI / 2; bed.position.y = -0.9; world.add(bed);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(CREEK_HALF * 2, creekLen, 4, 120), MAT.water); water.rotation.x = -Math.PI / 2; water.position.y = -0.32; water.receiveShadow = true; world.add(water);
  for (const s of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(creekLen, 0.95), MAT.bank);
    wall.rotation.y = s * Math.PI / 2; wall.position.set(s * CREEK_HALF, -0.45, 0); world.add(wall);
    // rounded lip along each bank
    const lip = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, creekLen, 4, 10), MAT.bank);
    lip.rotation.x = Math.PI / 2; lip.position.set(s * (CREEK_HALF + 0.02), 0.0, 0); lip.receiveShadow = true; world.add(lip);
  }
  const iceGeo = new RoundedBoxGeometry(CREEK_HALF * 2 - 0.04, 0.16, ICE_LEN - 0.04, 2, 0.05);
  const crackTex = makeCrackTexture();
  const ice = [];
  for (let k = 0; k < ICE_SEGS; k++) {
    const z = -ARENA.hz + ICE_LEN * (k + 0.5);
    const m = new THREE.Mesh(iceGeo, MAT.ice); m.position.set(0, -0.06, z); m.receiveShadow = true; world.add(m);
    const crack = new THREE.Mesh(new THREE.PlaneGeometry(CREEK_HALF * 2 - 0.1, ICE_LEN - 0.1), new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, opacity: 0, depthWrite: false }));
    crack.rotation.x = -Math.PI / 2; crack.rotation.z = k * 1.3; crack.position.set(0, 0.035, z); world.add(crack);
    const shards = new THREE.Group(); shards.visible = false; world.add(shards);
    for (let j = 0; j < 5; j++) {
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.35 + Math.random() * 0.3, 0.35, 0.12, 5), MAT.ice);
      sh.position.set((Math.random() - 0.5) * 2.2, -0.28, z + (Math.random() - 0.5) * 3); sh.rotation.y = Math.random() * 6;
      sh.userData.phase = Math.random() * 6; shards.add(sh);
    }
    ice.push({ m, crack, shards, z, state: 0 });
  }
  // frozen river outside the arena
  for (const [z0, z1] of [[-130, -ARENA.hz], [ARENA.hz, 130]]) {
    const len = z1 - z0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(CREEK_HALF * 2, 0.16, len), MAT.ice); m.position.set(0, -0.06, (z0 + z1) / 2); world.add(m);
  }

  // arena border: rows of snow banks
  const bankGeo = new THREE.SphereGeometry(1, 20, 12);
  const banks = [];
  for (let x = -ARENA.hx - 1; x <= ARENA.hx + 1; x += 1.9) {
    if (Math.abs(x) < CREEK_HALF + 0.9) continue;
    banks.push([x, -ARENA.hz - 1.1], [x, ARENA.hz + 1.2]);
  }
  for (let z = -ARENA.hz - 1; z <= ARENA.hz + 1; z += 1.9) banks.push([-ARENA.hx - 1.1, z], [ARENA.hx + 1.1, z]);
  const bankMesh = new THREE.InstancedMesh(bankGeo, MAT.bank, banks.length);
  const dummy = new THREE.Object3D();
  banks.forEach(([x, z], i) => {
    dummy.position.set(x, 0.05, z); dummy.scale.set(1.25 + Math.random() * 0.4, 0.55 + Math.random() * 0.35, 1.2 + Math.random() * 0.3); dummy.rotation.y = Math.random() * 3;
    dummy.updateMatrix(); bankMesh.setMatrixAt(i, dummy.matrix);
  });
  bankMesh.castShadow = true; bankMesh.receiveShadow = true; world.add(bankMesh);
  // corner posts with team pennants
  for (const [x, z, t] of [[-ARENA.hx - 1, -ARENA.hz - 1, 0], [-ARENA.hx - 1, ARENA.hz + 1, 0], [ARENA.hx + 1, -ARENA.hz - 1, 1], [ARENA.hx + 1, ARENA.hz + 1, 1]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 3.2, 10), MAT.wood); post.position.set(x, 1.6, z); post.castShadow = true; world.add(post);
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 10), MAT.gold); top.position.set(x, 3.3, z); world.add(top);
    const pen = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.2, 3), teamMat[t]); pen.rotation.z = -Math.PI / 2; pen.position.set(x + 0.6, 2.85, z); pen.scale.z = 0.15; world.add(pen);
  }

  // ---------------------------------------------------------------- trees
  function pine(x, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.2, 10), MAT.trunk); trunk.position.y = 0.6; g.add(trunk);
    [[1.7, 1.9, 1.5], [1.35, 1.6, 2.6], [0.95, 1.4, 3.6]].forEach(([r, h, y]) => {
      const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), MAT.pine); c.position.y = y; g.add(c);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.62, h * 0.42, 9), MAT.bank); cap.position.y = y + h * 0.31; g.add(cap);
    });
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return g;
  }
  for (const t of TREES) world.add(pine(t.x, t.z, 1));
  // forest outside the arena
  const rng = mulberry(7);
  for (let i = 0; i < 70; i++) {
    let x, z;
    do { x = (rng() - 0.5) * 140; z = -95 + rng() * 120; } while ((Math.abs(x) < ARENA.hx + 5 && z > -ARENA.hz - 6) || Math.abs(x) < CREEK_HALF + 3 || (Math.hypot(x - POD.x, z - POD.z) < 13 && z > POD.z - 9) || (Math.abs(x - POD.x) < 9 && z > POD.z));
    const tr = pine(x, z, 1.2 + rng() * 1.6); tr.position.y = groundY(x, z) - 0.2; tr.rotation.y = rng() * 6; world.add(tr);
    tr.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  }
  // mountains
  for (let i = 0; i < 9; i++) {
    const x = -260 + i * 65 + (rng() - 0.5) * 30, z = -250 - rng() * 40, h = 45 + rng() * 40, r = 55 + rng() * 20;
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), MAT.mountain); m.position.set(x, h / 2 - 4, z); m.rotation.y = rng() * 3; world.add(m);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.38, h * 0.38, 7), MAT.mountainSnow); cap.position.set(x, h - 4 - h * 0.19 + 0.3, z); cap.rotation.y = m.rotation.y; world.add(cap);
  }

  // ---------------------------------------------------------------- forts & flags
  const brickGeo = new RoundedBoxGeometry(1.5, 0.98, 1.05, 3, 0.2);
  const forts = [0, 1].map((t) => {
    const lay = FORTS[t];
    const g = new THREE.Group(); world.add(g);
    // mound under the flag
    const zone = new THREE.Mesh(new THREE.CircleGeometry(6.2, 48, -Math.PI / 2 * (t === 0 ? 1 : -1), Math.PI), new THREE.MeshBasicMaterial({ color: TEAMS[t].color, transparent: true, opacity: 0.16, depthWrite: false }));
    zone.rotation.x = -Math.PI / 2; zone.position.set(lay.flag.x, 0.02, lay.flag.z); g.add(zone);
    const zoneRing = new THREE.Mesh(new THREE.RingGeometry(6.0, 6.35, 48, 1, -Math.PI / 2 * (t === 0 ? 1 : -1), Math.PI), new THREE.MeshBasicMaterial({ color: TEAMS[t].color, transparent: true, opacity: 0.55, depthWrite: false }));
    zoneRing.rotation.x = -Math.PI / 2; zoneRing.position.set(lay.flag.x, 0.025, lay.flag.z); g.add(zoneRing);
    const mound = new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.bank); mound.scale.y = 0.35; mound.position.set(lay.flag.x, 0, lay.flag.z); mound.receiveShadow = true; g.add(mound);
    const bricks = lay.slots.map((s) => [0, 1].map((lvl) => {
      const m = new THREE.Mesh(brickGeo, MAT.brick);
      m.position.set(s.x, 0.49 + lvl * 0.98, s.z); m.rotation.y = s.rot + (lvl ? 0.04 : -0.03);
      m.castShadow = true; m.receiveShadow = true; g.add(m);
      return { m, shown: 1, scale: 1 };
    }));
    // team trim along the top
    const flagG = new THREE.Group(); flagG.position.set(lay.flag.x, 0.45, lay.flag.z); flagG.scale.setScalar(1.1); g.add(flagG);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.8, 12), MAT.wood); pole.position.y = 1.9; pole.castShadow = true; flagG.add(pole);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 10), MAT.gold); knob.position.y = 3.85; flagG.add(knob);
    const clothGeo = new THREE.PlaneGeometry(1.7, 1.05, 14, 6);
    const cloth = new THREE.Mesh(clothGeo, new THREE.MeshPhysicalMaterial({ color: TEAMS[t].color, side: THREE.DoubleSide, roughness: 0.55, sheen: 0.6, clearcoat: 0.2 }));
    cloth.position.set(0.86, 3.2, 0); cloth.castShadow = true; flagG.add(cloth);
    if (t === 1) flagG.rotation.y = Math.PI;
    const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.26, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); emblem.position.set(0.86, 3.2, 0.02); flagG.add(emblem);
    const base = clothGeo.attributes.position.array.slice();
    // shield bubble
    const shield = new THREE.Mesh(new THREE.SphereGeometry(2.6, 40, 24), shieldMaterial(TEAMS[t].color));
    shield.position.set(lay.flag.x, 2.1, lay.flag.z); world.add(shield);
    return { g, bricks, flagG, cloth, clothBase: base, shield, shieldK: 1, flash: 0, fall: 0, wobble: 0 };
  });

  // ---------------------------------------------------------------- falling snow
  const SNOW_N = isMobile ? 700 : 1600;
  const snowGeo = new THREE.BufferGeometry();
  const sp = new Float32Array(SNOW_N * 3), sv = new Float32Array(SNOW_N);
  for (let i = 0; i < SNOW_N; i++) { sp[i * 3] = (Math.random() - 0.5) * 80; sp[i * 3 + 1] = Math.random() * 30; sp[i * 3 + 2] = (Math.random() - 0.5) * 60; sv[i] = 0.6 + Math.random() * 0.8; }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const snowMat = new THREE.PointsMaterial({ size: 0.22, map: glowTexture('#ffffff', 'rgba(255,255,255,0)'), transparent: true, depthWrite: false, opacity: 0.9 });
  const snowPts = new THREE.Points(snowGeo, snowMat); snowPts.frustumCulled = false; scene.add(snowPts);

  // ---------------------------------------------------------------- dynamic objects
  const ballGeo = new THREE.SphereGeometry(1, 28, 18);
  const shadowGeo = new THREE.CircleGeometry(1, 24);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x1b2a4a, transparent: true, opacity: 0.25, depthWrite: false });
  const markerGeo = new THREE.RingGeometry(0.75, 1, 32);
  const players = []; // view entries per slot
  const balls = new Map();
  let lastEv = 0;
  let localSlots = new Set();
  let shake = 0;
  let sunK = 0;
  let camMode = 'orbit', camT = 0;
  const camPos = new THREE.Vector3(0, 30, 30), camLook = new THREE.Vector3();
  let podium = null;

  function makePlayer(p) {
    const cr = createCritter(p.char, { teamColor: TEAMS[p.team].color });
    world.add(cr.root);
    const carry = new THREE.Mesh(ballGeo, MAT.ball.clone()); carry.castShadow = true; carry.visible = false; world.add(carry);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.9, 32), new THREE.MeshBasicMaterial({ color: TEAMS[p.team].color, transparent: true, opacity: 0.85, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; cr.root.add(ring);
    const cube = new THREE.Mesh(new RoundedBoxGeometry(1.6, 1.8, 1.6, 3, 0.25), new THREE.MeshPhysicalMaterial({ color: 0xbfeeff, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.55, depthWrite: false }));
    cube.position.y = 0.9; cube.visible = false; cr.root.add(cube);
    const snowman = new THREE.Group(); snowman.visible = false; cr.root.add(snowman);
    const sb = new THREE.Mesh(ballGeo, MAT.ball); sb.scale.setScalar(0.78); sb.position.y = 0.7; sb.castShadow = true; snowman.add(sb);
    const sh = new THREE.Mesh(ballGeo, MAT.ball); sh.scale.setScalar(0.52); sh.position.y = 1.72; sh.castShadow = true; snowman.add(sh);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.4, 10), new THREE.MeshPhysicalMaterial({ color: 0xff8a1f, clearcoat: 1, roughness: 0.3 })); nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.72, 0.65); snowman.add(nose);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0x15102a })); eye.position.set(s * 0.17, 1.86, 0.45); snowman.add(eye);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.8, 6), MAT.trunk); arm.rotation.z = s * 1.0; arm.position.set(s * 0.95, 1.1, 0); snowman.add(arm);
    }
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.1, 10, 24), teamMat[p.team]); scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.35; snowman.add(scarf);
    const label = document.createElement('div'); label.className = 'ptag'; labelRoot.appendChild(label);
    return { cr, carry, ring, cube, snowman, label, x: p.x, z: p.z, face: p.face, roll: new THREE.Quaternion(), lastCarry: 0, dunkY: 0, prevStun: 0, team: p.team, char: p.char, cubeK: 0, smK: 0 };
  }

  function clearPlayers() {
    for (const e of players) { world.remove(e.cr.root); world.remove(e.carry); e.label.remove(); }
    players.length = 0;
    for (const b of balls.values()) { world.remove(b.m); world.remove(b.sh); if (b.mk) world.remove(b.mk); }
    balls.clear();
  }

  function reset() {
    clearPlayers(); lastEv = 0; shake = 0; sunK = 0; fx.clear();
    for (const f of forts) { f.fall = 0; f.flagG.rotation.z = 0; f.shieldK = 1; f.bricks.forEach((b) => b.forEach((x) => { x.shown = 1; x.scale = 1; x.m.visible = true; x.m.scale.setScalar(1); })); }
    for (const s of ice) s.state = 0;
  }

  // ---------------------------------------------------------------- events
  function handleEvent(e, snap) {
    switch (e.type) {
      case 'throw': {
        sfx(e.kind === 'medium' ? 'lob' : 'throw');
        const pe = players[e.p]; if (pe) pe.throwAnim = 0;
        break;
      }
      case 'kick': { sfx('kick'); shake = Math.max(shake, 0.15); const pe = players[e.p]; if (pe) { pe.throwAnim = 0; pe.cr.squash(0.4); } break; }
      case 'splat': {
        const big = e.kind === 'medium';
        sfx('splat', big ? 1.2 : 0.8);
        fx.burst(e.x, Math.max(0.2, e.y), e.z, { n: big ? 22 : 12, color: [0xffffff, 0xeaf4ff, 0xd8ecff], speed: big ? 6 : 4, up: big ? 6 : 4, size: big ? 0.16 : 0.11 });
        if (e.ground && big) fx.burst(e.x, 0.1, e.z, { n: 10, color: 0xffffff, speed: 7, up: 1.5, size: 0.2, spread: 1.3 });
        break;
      }
      case 'hitPlayer': {
        sfx('hit'); sfx(e.kind === 'large' ? 'snowman' : 'freeze');
        shake = Math.max(shake, e.kind === 'large' ? 0.45 : 0.25);
        fx.sparkle(e.x, 1.2, e.z, { n: 14, color: 0xaee8ff, speed: 5 });
        fx.burst(e.x, 1, e.z, { n: 16, color: [0xffffff, 0xcdeeff], speed: 5, up: 5, size: 0.13 });
        const pe = players[e.p]; if (pe) pe.cr.squash(0.6);
        break;
      }
      case 'flagHit': {
        sfx('flag'); sfx('cheer'); shake = Math.max(shake, 0.7);
        const fl = FORTS[e.team].flag; forts[e.team].wobble = 1;
        fx.sparkle(fl.x, 3.2, fl.z, { n: 30, color: 0xffe066, speed: 7, size: 0.7 });
        fx.burst(fl.x, 3, fl.z, { n: 20, color: [TEAMS[e.team].color, 0xffffff], speed: 6, up: 6, size: 0.14 });
        break;
      }
      case 'shieldHit': { sfx('shield'); forts[e.team].flash = 1; break; }
      case 'shieldDown': { sfx('shieldDown'); shake = Math.max(shake, 0.4); const fl = FORTS[e.team].flag; fx.sparkle(fl.x, 1.6, fl.z, { n: 36, color: TEAMS[e.team].color, speed: 8, size: 0.6 }); break; }
      case 'shieldUp': { sfx('build'); forts[e.team].flash = 1; break; }
      case 'thunk': sfx('thunk'); break;
      case 'brick': {
        sfx('brick'); shake = Math.max(shake, 0.4);
        const sl = FORTS[e.team].slots[e.slot];
        const sp = Math.hypot(e.vx, e.vz) || 1;
        fx.burst(sl.x, 0.5 + e.h, sl.z, { n: 26, color: [0xffffff, 0xeef5ff, 0xd4e6ff], speed: 6, up: 6, size: 0.22, sizeVar: 0.8, dir: [e.vx / sp * 4, e.vz / sp * 4], life: 1.1 });
        break;
      }
      case 'build': {
        sfx('build');
        const sl = FORTS[e.team].slots[e.slot];
        fx.burst(sl.x, e.h, sl.z, { n: 14, color: 0xffffff, speed: 3, up: 3, size: 0.14 });
        fx.sparkle(sl.x, e.h, sl.z, { n: 8, color: TEAMS[e.team].color, speed: 3, size: 0.45 });
        const b = forts[e.team].bricks[e.slot][e.h - 1]; if (b) b.scale = 0.2;
        break;
      }
      case 'crumble': {
        sfx('crumble');
        fx.burst(e.x, e.r, e.z, { n: Math.round(16 + e.r * 14), color: [0xffffff, 0xeaf4ff], speed: 5, up: 5, size: 0.12 + e.r * 0.12, sizeVar: 0.9, life: 1 });
        break;
      }
      case 'crack': { sfx('crack'); shake = Math.max(shake, 0.25); break; }
      case 'iceFix': { const s = ice[e.seg]; if (s) fx.sparkle(0, 0.2, s.z, { n: 10, color: 0xbff0ff, speed: 3 }); break; }
      case 'dunk': {
        sfx('dunk'); shake = Math.max(shake, 0.35);
        fx.burst(e.x, 0, e.z, { n: 30, color: [0x5fb4ff, 0xa9dcff, 0xffffff], speed: 4, up: 9, size: 0.14, life: 1.1 });
        break;
      }
      case 'respawn': { const pe = players[e.p]; const p = snap && snap.players[e.p]; if (pe && p) { pe.x = p.x; pe.z = p.z; fx.burst(p.x, 0.5, p.z, { n: 14, color: 0xffffff, speed: 3, up: 5 }); } break; }
      case 'dodge': { sfx('dodge'); const pe = players[e.p]; if (pe) { pe.cr.squash(0.35); } break; }
      case 'drop': fx.burst(e.x, 0.4, e.z, { n: 12, color: 0xffffff, speed: 3, up: 3, size: 0.12 }); break;
      case 'sun': sfx('sun'); break;
      case 'over': sfx('finish'); break;
      default: break;
    }
  }

  // ---------------------------------------------------------------- per-frame
  const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), axis = new THREE.Vector3();
  let time = 0;

  function render(snap, dt, opts = {}) {
    time += dt;
    // events (deduped by id)
    if (snap && snap.events) {
      for (const e of snap.events) if (e.id > lastEv) { lastEv = e.id; if (!opts.silentEvents) handleEvent(e, snap); }
    }
    if (snap) updateWorld(snap, dt);
    updateAmbient(dt, snap);
    updateCamera(dt, snap);
    fx.update(dt, camera);
    renderer.render(scene, camera);
    if (snap) updateLabels(snap);
  }

  function updateWorld(snap, dt) {
    // players
    if (players.length !== snap.players.length || snap.players.some((p, i) => players[i].char !== p.char || players[i].team !== p.team)) {
      clearPlayers();
      snap.players.forEach((p) => players.push(makePlayer(p)));
    }
    snap.players.forEach((p, i) => {
      const e = players[i];
      const k = Math.min(1, dt * 20);
      if (Math.hypot(p.x - e.x, p.z - e.z) > 4) { e.x = p.x; e.z = p.z; } else { e.x = lerp(e.x, p.x, k); e.z = lerp(e.z, p.z, k); }
      e.face = lerpAng(e.face, p.face, Math.min(1, dt * 18));
      const root = e.cr.root;
      const speed = Math.hypot(p.vx, p.vz);
      root.position.set(e.x, 0, e.z);
      root.rotation.y = Math.PI / 2 - e.face;
      // stun visuals
      const frozen = p.stun > 0 && p.stunKind === 1, snowed = p.stun > 0 && p.stunKind === 2, dunked = p.stun > 0 && p.stunKind === 3;
      e.cubeK = lerp(e.cubeK, frozen ? 1 : 0, Math.min(1, dt * 14));
      e.cube.visible = e.cubeK > 0.02; e.cube.scale.setScalar(0.6 + e.cubeK * 0.4);
      e.cube.rotation.z = frozen ? Math.sin(time * 40) * 0.02 : 0;
      e.smK = lerp(e.smK, snowed ? 1 : 0, Math.min(1, dt * 12));
      e.snowman.visible = e.smK > 0.02; e.snowman.scale.setScalar(0.3 + e.smK * 0.7);
      e.cr.body.visible = !(snowed && e.smK > 0.6);
      e.dunkY = lerp(e.dunkY, dunked ? -1.05 : 0, Math.min(1, dt * (dunked ? 6 : 10)));
      root.position.y = e.dunkY + (dunked ? Math.sin(time * 5) * 0.06 : 0);
      // immunity flicker
      root.visible = !(p.safe > 0 && Math.floor(time * 16) % 2 === 0);
      e.ring.visible = !dunked;
      // animation
      let handPose = 'idle', handT = 0, lean;
      if (p.carry) handPose = 'push';
      if (p.throwT < 0.3 && !p.carry) { handPose = 'throw'; handT = p.throwT / 0.3; }
      if (snap.over && opts2().cheer != null) handPose = opts2().cheer.has(p.team) ? 'cheer' : 'sad';
      if (p.dodge > 0) lean = 0.5;
      let expr = 'normal';
      if (p.stun > 0) expr = snowed ? 'dizzy' : 'hurt';
      else if (p.carry >= SIZES.largeAt) expr = 'effort';
      else if (snap.over && snap.winner === p.team) expr = 'happy';
      else if (snap.over && snap.winner >= 0) expr = 'sad';
      e.cr.setExpression(expr);
      e.cr.animate(dt, p.stun > 0 ? 0 : speed, { handPose, handT, lean, squash: p.dodge > 0 ? 0.25 : 0 });
      // carried snowball rolling in front
      if (p.carry > 0) {
        const r = p.carry;
        e.carry.visible = true;
        const dx = Math.cos(e.face), dz = Math.sin(e.face);
        e.carry.position.set(e.x + dx * (0.5 + r), r, e.z + dz * (0.5 + r));
        e.carry.scale.setScalar(r);
        if (speed > 0.1) {
          axis.set(p.vz, 0, -p.vx).normalize();
          tmpQ.setFromAxisAngle(axis, (speed * dt) / r);
          e.roll.premultiply(tmpQ);
        }
        e.carry.quaternion.copy(e.roll);
        const mat = e.carry.material;
        const tier = r >= SIZES.largeAt ? 2 : r >= SIZES.mediumAt ? 1 : 0;
        mat.emissive.setHex(tier === 2 ? 0xffb347 : tier === 1 ? 0x6fb7ff : 0x000000);
        mat.emissiveIntensity = tier ? 0.18 + Math.sin(time * 8) * 0.06 : 0;
        if (localSlots.has(i)) {
          if (e.lastCarry < SIZES.mediumAt && r >= SIZES.mediumAt) { sfx('grow', 0.5); fx.sparkle(e.carry.position.x, r * 2, e.carry.position.z, { n: 6, color: 0x9fd0ff, size: 0.4 }); }
          if (e.lastCarry < SIZES.largeAt && r >= SIZES.largeAt) { sfx('grow', 1); fx.sparkle(e.carry.position.x, r * 2, e.carry.position.z, { n: 10, color: 0xffc96b, size: 0.5 }); }
        }
        if (speed > 1 && Math.random() < dt * 12) fx.burst(e.carry.position.x, 0.1, e.carry.position.z, { n: 1, color: 0xffffff, speed: 1, up: 1.5, size: 0.08 });
      } else e.carry.visible = false;
      e.lastCarry = p.carry;
    });

    // balls
    const seen = new Set();
    for (const b of snap.balls) {
      seen.add(b.id);
      let v = balls.get(b.id);
      if (!v) {
        const m = new THREE.Mesh(ballGeo, MAT.ball); m.castShadow = true; world.add(m);
        const sh = new THREE.Mesh(shadowGeo, shadowMat); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.025; world.add(sh);
        let mk = null;
        if (b.kind === 'medium' && b.tx != null) {
          mk = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({ color: TEAMS[b.team].color, transparent: true, opacity: 0.7, depthWrite: false }));
          mk.rotation.x = -Math.PI / 2; mk.position.set(b.tx, 0.04, b.tz); world.add(mk);
        }
        v = { m, sh, mk, x: b.x, y: b.y, z: b.z, q: new THREE.Quaternion() };
        balls.set(b.id, v);
      }
      v.x = b.x; v.y = b.y; v.z = b.z;
      v.m.position.set(b.x, Math.max(b.r, b.y), b.z);
      v.m.scale.setScalar(b.r);
      if (b.kind === 'large') {
        const s = Math.hypot(b.vx, b.vz);
        if (s > 0.1) { axis.set(b.vz, 0, -b.vx).normalize(); tmpQ.setFromAxisAngle(axis, (s * dt) / b.r); v.q.premultiply(tmpQ); v.m.quaternion.copy(v.q); }
        if (Math.random() < dt * 25) fx.burst(b.x - b.vx * 0.05, 0.1, b.z - b.vz * 0.05, { n: 1, color: 0xffffff, speed: 1.5, up: 2, size: 0.12 });
      }
      const h = Math.max(0, b.y - b.r);
      v.sh.position.set(b.x, 0.025, b.z);
      v.sh.scale.setScalar(b.r * (1.1 + h * 0.08));
      v.sh.material = shadowMat;
      if (v.mk) { const pulse = 0.9 + Math.sin(time * 14) * 0.1; v.mk.scale.setScalar(pulse); }
    }
    for (const [id, v] of balls) if (!seen.has(id)) { world.remove(v.m); world.remove(v.sh); if (v.mk) world.remove(v.mk); balls.delete(id); }

    // forts
    for (let t = 0; t < 2; t++) {
      const f = forts[t];
      f.bricks.forEach((stack, k) => stack.forEach((b, lvl) => {
        const want = snap.slots[t][k] > lvl ? 1 : 0;
        if (want && !b.shown) { b.shown = 1; if (b.scale > 0.9) b.scale = 0.2; }
        if (!want && b.shown) { b.shown = 0; }
        b.scale = lerp(b.scale, b.shown ? 1 : 0, Math.min(1, dt * (b.shown ? 10 : 30)));
        b.m.visible = b.scale > 0.03;
        const s = b.shown ? 1 + Math.sin(Math.min(1, b.scale) * Math.PI) * 0.15 * (1 - b.scale) : b.scale;
        b.m.scale.setScalar(Math.max(0.01, s));
      }));
      // shield
      const tm = snap.teams[t];
      f.shieldK = lerp(f.shieldK, tm.shield && tm.flagHp > 0 ? 1 : 0, Math.min(1, dt * 6));
      f.flash = Math.max(0, f.flash - dt * 3);
      f.shield.visible = f.shieldK > 0.02;
      f.shield.scale.setScalar(0.4 + f.shieldK * 0.6 + f.flash * 0.06);
      f.shield.material.uniforms.k.value = f.shieldK;
      f.shield.material.uniforms.flash.value = f.flash;
      f.shield.material.uniforms.time.value = time;
      // flag: wave, wobble on hit, fall when captured
      const pos = f.cloth.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const bx = f.clothBase[i * 3], by = f.clothBase[i * 3 + 1];
        const u = (bx + 0.85) / 1.7;
        pos.setZ(i, Math.sin(time * 6 - bx * 3 + by) * 0.18 * u);
        pos.setY(i, by - u * u * 0.08);
      }
      pos.needsUpdate = true; f.cloth.geometry.computeVertexNormals();
      f.wobble = Math.max(0, f.wobble - dt * 1.5);
      const down = tm.flagHp <= 0;
      f.fall = lerp(f.fall, down ? 1 : 0, Math.min(1, dt * 3));
      f.flagG.rotation.z = (t === 0 ? 1 : 1) * (Math.sin(time * 25) * 0.12 * f.wobble) + f.fall * 1.35;
      f.flagG.rotation.x = f.fall * 0.25;
    }

    // ice
    for (let k = 0; k < ICE_SEGS; k++) {
      const s = ice[k], v = snap.ice[k];
      const broken = v > 0 && v < 4.2;
      const cracking = v >= 4.2;
      const refreezing = broken && v < 0.8;
      s.crack.material.opacity = cracking ? 0.9 : refreezing ? 0.4 : 0;
      s.m.visible = !broken || refreezing;
      s.m.scale.y = refreezing ? 0.3 + (0.8 - v) : 1;
      s.m.position.x = cracking ? Math.sin(time * 50) * 0.03 : 0;
      if (broken && !s.wasBroken) fx.burst(0, 0, s.z, { n: 24, color: [0xbfeeff, 0xffffff, 0x7cc8ff], speed: 4, up: 6, size: 0.18, life: 1 });
      s.wasBroken = broken;
      s.shards.visible = broken && !refreezing;
      if (s.shards.visible) s.shards.children.forEach((sh) => { sh.position.y = -0.3 + Math.sin(time * 2 + sh.userData.phase) * 0.05; sh.rotation.y += dt * 0.3; });
    }
    sunK = lerp(sunK, snap.sun ? 1 : 0, Math.min(1, dt * 0.8));
  }

  let cheerTeams = null;
  function opts2() { return { cheer: cheerTeams }; }

  const cSkyTop = new THREE.Color(), cSkyMid = new THREE.Color();
  function updateAmbient(dt, snap) {
    // sun phase lighting
    sun.color.setRGB(1, lerp(1, 0.9, sunK), lerp(1, 0.75, sunK));
    sun.intensity = lerp(2.3, 3.0, sunK);
    hemi.color.setRGB(lerp(0.91, 1, sunK), lerp(0.95, 0.93, sunK), lerp(1, 0.85, sunK));
    skyUni.top.value.copy(cSkyTop.setHex(0x2f6fe0).lerp(new THREE.Color(0x2a8cf0), sunK));
    skyUni.mid.value.copy(cSkyMid.setHex(0x8fc3ff).lerp(new THREE.Color(0xa8dcff), sunK));
    sunGlow.material.opacity = sunK;
    snowMat.opacity = 0.9 * (1 - sunK * 0.85);
    // falling snow
    const a = snowGeo.attributes.position.array;
    for (let i = 0; i < SNOW_N; i++) {
      a[i * 3 + 1] -= sv[i] * 2 * dt;
      a[i * 3] += Math.sin(time * 0.7 + i) * 0.4 * dt;
      if (a[i * 3 + 1] < 0) { a[i * 3 + 1] = 28 + Math.random() * 2; a[i * 3] = (Math.random() - 0.5) * 80; a[i * 3 + 2] = (Math.random() - 0.5) * 60; }
    }
    snowGeo.attributes.position.needsUpdate = true;
    // water shimmer
    MAT.water.color.setHSL(0.58, 0.7, 0.38 + Math.sin(time * 1.5) * 0.02);
    void snap;
  }

  function fitDistance(halfW, halfH, elev) {
    const vf = (camera.fov * Math.PI) / 180;
    const hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
    const dW = halfW / Math.tan(hf / 2);
    const dH = halfH / Math.tan(vf / 2) / Math.max(0.5, Math.sin(elev));
    return Math.max(dW, dH);
  }

  function updateCamera(dt, snap) {
    camT += dt;
    let pos, look;
    if (camMode === 'game') {
      // Smash-style camera: frame everyone, zoom in when the action bunches up
      const elev = 0.9;
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      const add = (x, z) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); };
      if (snap) {
        for (const p of snap.players) if (p.stunKind !== 3) add(p.x, p.z);
        for (const b of snap.balls) add(b.x, b.z);
      }
      if (!isFinite(minX) || camWide) { minX = -ARENA.hx; maxX = ARENA.hx; minZ = -ARENA.hz; maxZ = ARENA.hz; }
      const hw = Math.min(22.5, Math.max(15, (maxX - minX) / 2 + 6.5));
      const hh = Math.min(14, Math.max(9.5, (maxZ - minZ) / 2 + 4.5));
      let cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
      cx = Math.max(-ARENA.hx + hw - 1.5, Math.min(ARENA.hx - hw + 1.5, cx)); if (hw >= 22) cx = 0;
      cz = Math.max(-ARENA.hz + hh - 2, Math.min(ARENA.hz - hh + 2, cz)); if (hh >= 13.5) cz = 0;
      const d = fitDistance(hw, hh, elev);
      zoomD = zoomD ? lerp(zoomD, d, Math.min(1, dt * 1.6)) : d;
      look = new THREE.Vector3(cx, 0, cz + 1.0);
      pos = new THREE.Vector3(look.x, look.y + Math.sin(elev) * zoomD, look.z + Math.cos(elev) * zoomD);
    } else if (camMode === 'orbit') {
      const a = camT * 0.06;
      const d = fitDistance(26, 16, 0.6) * 1.0;
      look = new THREE.Vector3(0, 0, 0);
      pos = new THREE.Vector3(Math.sin(a) * d * 0.9, d * 0.5, Math.cos(a) * d * 0.9);
    } else if (camMode === 'podium') {
      look = new THREE.Vector3(POD.x, 0.7, POD.z);
      const d = Math.max(11.5, fitDistance(6, 3, 0.25));
      pos = new THREE.Vector3(POD.x + Math.sin(camT * 0.15) * 2, 3.6, POD.z + d);
    }
    const k = camMode === 'game' ? Math.min(1, dt * 4) : Math.min(1, dt * 2.5);
    if (camSnap) { camPos.copy(pos); camLook.copy(look); camSnap = false; } else { camPos.lerp(pos, k); camLook.lerp(look, k); }
    camera.position.copy(camPos);
    shake = Math.max(0, shake - dt * 1.8);
    if (shake > 0) camera.position.add(tmpV.set((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake * 0.5));
    camera.lookAt(camLook);
  }
  let camSnap = true, zoomD = 0, camWide = false;

  const proj = new THREE.Vector3();
  function updateLabels(snap) {
    const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
    snap.players.forEach((p, i) => {
      const e = players[i]; if (!e) return;
      const show = camMode === 'game' && p.stunKind !== 3 && !snap.over;
      e.label.style.display = show ? '' : 'none';
      if (!show) return;
      proj.set(e.x, 2.25 + (p.stunKind === 2 ? 0.5 : 0), e.z).project(camera);
      e.label.style.transform = `translate(${((proj.x + 1) / 2) * w}px, ${((1 - proj.y) / 2) * h}px) translate(-50%, -100%)`;
      const txt = p.name || (p.isBot ? 'CPU' : 'P' + (i + 1));
      if (e.label.textContent !== txt) e.label.textContent = txt;
      e.label.style.background = TEAMS[p.team].css;
      e.label.classList.toggle('local', localSlots.has(i));
      e.label.classList.toggle('cpu', !!p.isBot);
    });
  }

  // ---------------------------------------------------------------- podium (results)
  function showPodium(snap) {
    hidePodium();
    const g = new THREE.Group(); g.position.set(POD.x, 0, POD.z); scene.add(g);
    const winner = snap.winner;
    const top = new THREE.Mesh(new RoundedBoxGeometry(4.6, 1.6, 2.4, 3, 0.3), winner >= 0 ? teamMat[winner] : MAT.brick); top.position.set(0, 0.8, 0); g.add(top);
    const lowMat = winner >= 0 ? teamMat[1 - winner] : MAT.brick;
    const low = [-4.3, 4.3].map((x) => { const m = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.7, 2.2, 3, 0.25), lowMat); m.position.set(x, 0.35, 0.2); g.add(m); return m; });
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    const prof = [[0, 0], [0.42, 0], [0.42, 0.08], [0.16, 0.16], [0.1, 0.5], [0.18, 0.62], [0.5, 0.78], [0.6, 1.25], [0.54, 1.27], [0.44, 0.86], [0.12, 0.72], [0, 0.7]].map(([x, y]) => new THREE.Vector2(x, y));
    const star = new THREE.Group();
    star.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 32), MAT.gold));
    for (const sd of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 10, 20, Math.PI * 1.2), MAT.gold); h.position.set(sd * 0.6, 1.0, 0); h.rotation.z = sd > 0 ? -Math.PI * 0.6 : Math.PI * 0.4 + Math.PI * 0.2; star.add(h); }
    star.position.set(0, 3.7, 0); star.scale.setScalar(1.1); g.add(star);
    if (winner < 0) star.visible = false;
    const crits = [];
    const win = snap.players.filter((p) => p.team === winner), lose = snap.players.filter((p) => p.team !== winner);
    const place = (p, x, y, z, happy) => {
      const c = createCritter(p.char, { teamColor: TEAMS[p.team].color }); c.root.position.set(x, y, z); c.root.rotation.y = (-x * 0.04); g.add(c.root);
      crits.push({ c, happy, p });
    };
    if (winner >= 0) {
      win.forEach((p, k) => place(p, (k - (win.length - 1) / 2) * 1.8, 1.6, 0, true));
      lose.forEach((p, k) => place(p, k ? 4.3 : -4.3, 0.7, 0.2, false));
    } else {
      snap.players.forEach((p, k) => place(p, (k - 1.5) * 2.2, 1.6, 0, true));
      low.forEach((m) => (m.visible = false));
    }
    podium = { g, crits, star, t: 0, winner };
    cheerTeams = new Set(winner >= 0 ? [winner] : [0, 1]);
    camMode = 'podium'; camT = 0; camSnap = true;
  }
  function hidePodium() { if (podium) { scene.remove(podium.g); podium = null; } cheerTeams = null; }
  function updatePodium(dt) {
    if (!podium) return;
    podium.t += dt;
    podium.star.rotation.y += dt * 1.5;
    for (const { c, happy } of podium.crits) {
      c.setExpression(happy ? 'happy' : 'sad');
      const hop = happy ? Math.abs(Math.sin(podium.t * 5 + c.root.position.x)) * 0.5 : 0;
      c.animate(dt, 0, { handPose: happy ? 'cheer' : 'sad', hop });
    }
    if (podium.winner >= 0 && Math.random() < dt * 6) fx.burst(POD.x + (Math.random() - 0.5) * 10, 8, POD.z + (Math.random() - 0.5) * 3, { n: 6, color: [TEAMS[podium.winner].color, 0xffe066, 0xffffff, 0xff5a8a], speed: 1.5, up: 0, size: 0.13, grav: 3, life: 4, flat: true });
  }

  // ---------------------------------------------------------------- misc
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  function frame(snap, dt, opts) {
    updatePodium(dt);
    render(snap, dt, opts);
  }

  return {
    frame, reset, showPodium, hidePodium, renderer, scene, camera,
    setWide(w) { camWide = !!w; },
    debug: () => players.map((e) => ({ vis: e.cr.root.visible, inScene: !!e.cr.root.parent, pos: e.cr.root.position.toArray().map((v) => +v.toFixed(2)), rot: +e.cr.root.rotation.y.toFixed(2), body: e.cr.body.visible, scale: e.cr.body.scale.toArray() })),
    setCamMode(m, snapNow) { if (m !== camMode) { camMode = m; camT = 0; if (snapNow) camSnap = true; } },
    setLocalSlots(s) { localSlots = new Set(s); },
    setLastEvent(id) { lastEv = id; },
    teams: TEAMS,
  };

  function groundY(x, z) {
    const ax = Math.abs(x) - (ARENA.hx + 5), az = Math.max(z - (ARENA.hz + 8), -(z + ARENA.hz + 5));
    const out = Math.max(ax, az, 0);
    if (out <= 0) return 0;
    return Math.max(0, Math.min(1, out / 25) * (2.5 + Math.sin(x * 0.11) * 2.2 + Math.cos(z * 0.09 + x * 0.05) * 2.4 + Math.sin(x * 0.31 + z * 0.27) * 0.8)) * podFlat(x, z);
  }
}

function podFlat(x, z) {
  // flat clearing around the podium, open toward the camera (+z)
  const dx = x - POD.x, dz = Math.max(0, POD.z - z - 4);
  const d = Math.hypot(dx, dz);
  const k = Math.min(1, Math.max(0, (d - 9) / 10));
  return z > POD.z + 25 ? 1 : k;
}

// ---------------------------------------------------------------- textures & shaders
function shieldMaterial(color) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { color: { value: new THREE.Color(color) }, k: { value: 1 }, flash: { value: 0 }, time: { value: 0 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vP = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `uniform vec3 color; uniform float k; uniform float flash; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){
        float f = pow(1.0 - abs(dot(vN, vV)), 2.2);
        vec2 h = vec2(atan(vP.z, vP.x) * 6.0, vP.y * 5.0);
        float hex = smoothstep(0.86, 0.98, abs(sin(h.x + time * 0.5)) * abs(sin(h.y - time)));
        float a = (f * 0.85 + hex * 0.18 + 0.04 + flash * 0.5) * k;
        if (vP.y < -1.4) a *= smoothstep(-2.0, -1.4, vP.y);
        gl_FragColor = vec4(mix(color, vec3(1.0), 0.35 + flash * 0.5) * a, a);
      }`,
  });
}

function glowTexture(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, inner); grd.addColorStop(0.35, inner); grd.addColorStop(1, outer === 'rgba(255,255,255,0)' ? outer : 'rgba(255,200,100,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeSnowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  const rng = mulberry(3);
  for (let i = 0; i < 26; i++) {
    const x = rng() * 256, y = rng() * 256, r = 20 + rng() * 50;
    for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0], [0, 256], [0, -256]]) {
      const grd = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      grd.addColorStop(0, `rgba(196,214,245,${0.18 + rng() * 0.12})`); grd.addColorStop(1, 'rgba(196,214,245,0)');
      g.fillStyle = grd; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    }
  }
  for (let i = 0; i < 1600; i++) {
    const x = rng() * 256, y = rng() * 256, r = 0.6 + rng() * 2.4;
    g.fillStyle = rng() < 0.75 ? `rgba(200,218,245,${0.12 + rng() * 0.2})` : `rgba(255,255,255,${0.6 + rng() * 0.4})`;
    g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

function makeCrackTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineCap = 'round';
  const rng = mulberry(11);
  for (let k = 0; k < 9; k++) {
    let x = 128, y = 128; const a0 = (k / 9) * 6.283 + rng() * 0.5;
    g.lineWidth = 3.5; g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 7; s++) { const a = a0 + (rng() - 0.5) * 0.9; x += Math.cos(a) * 18; y += Math.sin(a) * 18; g.lineTo(x, y); g.lineWidth = 3.5 - s * 0.4; }
    g.stroke();
  }
  g.strokeStyle = 'rgba(40,110,170,0.6)'; g.lineWidth = 1.2;
  for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(128, 128, 30 + k * 26, rng() * 6, rng() * 6 + 1.5); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function mulberry(a) {
  return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
