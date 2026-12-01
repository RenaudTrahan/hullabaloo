// Snowbound Siege 3D view: renders a snapshot (host state or interpolated client state).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ARENA, FORTS, TREES, CREEK_HALF, ICE_SEGS, SIZES } from './sim.js';
import { createCritter } from '../critter.js';
import { createFx } from '../fx.js';
import { createPost } from '../post.js';
import { createDressing } from './dressing.js';
import { woodTex, snowBlockTex, stoneTex as rockTex, pineTex, barkTex, createAO, snowballTex, podiumTex, stoneTex, bermGeometry } from '../paint.js';
import { sfx } from '../audio.js';
import { slot } from '../texslots.js';
import { heightAt, gradAt, gullyZ, topK, GULLY, TIERS, BELL, ICE_SEG_LEN, GULLY_SIDE } from './terrain.js';

export const TEAMS = [
  { name: 'Blizzards', color: 0x2f6bff, css: '#2f6bff', dark: '#1b3fb0' },
  { name: 'Sunbursts', color: 0xff8a1e, css: '#ff8a1e', dark: '#d9530f' },
];
const CRIT_SCALE = 1.9;
const LIGHT = { key: +(new URLSearchParams(location.search).get('key') || 2.8), hemi: +(new URLSearchParams(location.search).get('hemi') || 1.2) }; // critters are drawn bigger than their collision size, party-game style
const POD = { x: -36, z: -2 }; // results podium, in a flat clearing west of the arena
const lerp = (a, b, t) => a + (b - a) * t;
const lerpAng = (a, b, t) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
const PITCH = +(new URLSearchParams(location.search).get('pitch') || 0.26);
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth < 1000);

export function createView(canvas, labelRoot) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const ENV = pmrem.fromScene(makeEnvScene(), 0.02).texture;
  const useEnv = (root, k = 0.7) => root.traverse((m) => { if (m.isMesh && m.material && m.material.isMeshStandardMaterial) { m.material.envMap = ENV; m.material.envMapIntensity = k; m.material.needsUpdate = true; } });
  scene.fog = new THREE.Fog(0xcbe5ff, 85, 210);
  void RoomEnvironment;

  const camera = new THREE.PerspectiveCamera(+(new URLSearchParams(location.search).get('fov') || 44), 1, 0.1, 900);
  const post = createPost(renderer, scene, camera, { enabled: !/[?&]post=0/.test(location.search) });
  post.set({ bloom: 0, bloomRadius: 0.4, bloomThreshold: 0.95, saturation: 1.05, contrast: 1.04, shadowTint: [0.0, 0.0, 0.0], vignette: 0 }); // era look: no bloom, almost no grade
  const fx = createFx(scene);

  // ---------------------------------------------------------------- sky
  const skyUni = { top: { value: new THREE.Color(0x2f7fe6) }, mid: { value: new THREE.Color(0x7cbcf5) }, bot: { value: new THREE.Color(0xbde4ff) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUni,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.7, h)) : mix(bot, mid, smoothstep(-0.05, 0.12, h)); gl_FragColor = vec4(c, 1.0); }',
  }));
  scene.add(sky);

  // ---------------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight(0xb0d0ff, 0xe4dcf0, LIGHT.hemi);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff4e0, LIGHT.key);
  sun.position.set(-18, 34, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 26, bottom: -24, near: 5, far: 100 });
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xcfe6ff, 0); // era look: plain two-light setup, no rim
  rim.position.set(8, 20, -30);
  scene.add(rim);
  // a sun disc that appears in the sun phase
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('#fff7d6', '#ffc96b'), transparent: true, depthWrite: false, fog: false, opacity: 0 }));
  sunGlow.position.set(-60, 75, -160); sunGlow.scale.setScalar(70);
  scene.add(sunGlow);

  // ---------------------------------------------------------------- materials
  const snowTex = slot('snow', makeSnowTexture());
  const MAT = {
    snow: new THREE.MeshLambertMaterial({ color: 0xffffff, map: snowTex, vertexColors: true }),
    berm: new THREE.MeshLambertMaterial({ color: new THREE.Color(1.3, 1.3, 1.3), map: (() => { const t = snowTex.clone(); t.repeat.set(0.45, 0.5); t.needsUpdate = true; t.userData = { onImage: () => { t.repeat.set(0.9, 1.0); MAT.berm.color.setRGB(1.58, 1.48, 1.3); } }; return slot('snow', t); })(), vertexColors: true }),
    bank: new THREE.MeshLambertMaterial({ color: 0xe9f0fc }),
    rock: new THREE.MeshLambertMaterial({ color: new THREE.Color(1.2, 1.2, 1.2), vertexColors: true, map: slot('rock', rockTex(0x8e93a6)) }),
    // a photo of a whole brick wall: each block shows roughly one brick of it
    brick: new THREE.MeshLambertMaterial({ color: 0xffffff, map: (() => { const t = slot('fortbricks', snowBlockTex()); t.userData.onImage = () => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.34, 0.24); t.offset.set(0.31, 0.51); }; return t; })() }),
    ball: new THREE.MeshLambertMaterial({ color: 0xe2e9f7, map: snowballTex() }),
    trunk: new THREE.MeshLambertMaterial({ color: 0xffffff, map: slot('bark', barkTex()) }),
    pine: [3, 6].map((sd) => new THREE.MeshLambertMaterial({ color: 0xffffff, map: pineTex(sd), alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide })),
    ice: new THREE.MeshPhongMaterial({ color: 0xd2e8f8, map: (() => { const t = slot('ice', makeIceTexture()); t.userData.onImage = () => t.repeat.set(1, 11); return t; })(), shininess: 40, specular: 0x3a4a5a }),
    water: new THREE.MeshPhongMaterial({ color: 0x2c74c9, shininess: 60, specular: 0x445566 }),
    bed: new THREE.MeshLambertMaterial({ color: 0x1c4f9a }),
    gold: new THREE.MeshPhongMaterial({ color: 0xffcc33, shininess: 60, specular: 0x886622 }),
    wood: new THREE.MeshLambertMaterial({ color: 0xffffff, map: slot('post', woodTex(0x9a6438, 5)) }),
    mountain: new THREE.MeshStandardMaterial({ color: 0x7f97c9, roughness: 1, flatShading: true }),
    mountainSnow: new THREE.MeshStandardMaterial({ color: 0xf5f9ff, roughness: 0.9, flatShading: true }),
  };
  const teamMat = TEAMS.map((t) => new THREE.MeshPhongMaterial({ color: t.color, shininess: 28, specular: 0x303038 }));

  // ---------------------------------------------------------------- ground: Lookout Hill and its sled gullies
  const world = new THREE.Group(); scene.add(world);
  const AX = ARENA.hx + 4, AZ = ARENA.hz + 5; // the fine arena mesh covers this; the coarse outer ground sinks under it
  const cMid = new THREE.Color(0xdce8fa), cEdge = new THREE.Color(0xa9c0ec), cBank = new THREE.Color(0x8fa8dc), cWarm = new THREE.Color(0xfff3e6), cDip = new THREE.Color(0xc6d6f2), cTop = new THREE.Color(0xfff7ec);
  const vc = new THREE.Color();
  function groundColour(x, z) {
    const ex = Math.abs(x) / ARENA.hx, ez = Math.abs(z) / ARENA.hz;
    const edge = Math.min(1, Math.max(0, Math.max(ex, ez) - 0.55) / 0.6);
    const inArena = Math.abs(x) <= ARENA.hx + 1 && Math.abs(z) <= ARENA.hz + 1;
    vc.setHex(0xf2f6ff).lerp(cMid, Math.min(1, edge * 1.6)).lerp(cEdge, Math.max(0, edge - 0.45) / 0.55);
    if (!inArena) vc.setHex(0xe6eefb);
    // sunlit hilltop, blue-grey gully banks
    vc.lerp(cTop, Math.min(1, heightAt(x, z) / (TIERS[0].h + TIERS[1].h)) * 0.45); // terraces catch more sun
    if (Math.abs(x) < GULLY.x0 + GULLY.fade) for (const sg of [GULLY_SIDE]) {
      const d = Math.abs(z - gullyZ(x, sg));
      if (d < GULLY.half + 0.6) vc.lerp(cBank, Math.min(1, (GULLY.half + 0.6 - d) / 1.4) * 0.5 * Math.min(1, (GULLY.x0 + GULLY.fade - Math.abs(x)) / GULLY.fade));
    }
    const pv = Math.sin(x * 0.55 + 1.3) * Math.cos(z * 0.6 - 0.7) + 0.5 * Math.sin(x * 0.23 - z * 0.31);
    if (pv > 0.35) vc.lerp(cWarm, Math.min(1, (pv - 0.3) * 1.4) * 0.9); else if (pv < -0.4) vc.lerp(cDip, Math.min(1, (-pv - 0.4) * 1.4) * 0.75);
    const n = (Math.sin(x * 0.7 + z * 0.3) + Math.sin(z * 0.9 - x * 0.4)) * 0.012;
    return [vc.r + n, vc.g + n, vc.b + n];
  }
  // extra depth hidden under the ice, so open water shows when a segment breaks
  function underIce(x, z) {
    const fx = Math.min(1, Math.max(0, (GULLY.ice + 0.3 - Math.abs(x)) / 0.3));
    if (fx <= 0) return 0;
    let u = 0;
    for (const sg of [GULLY_SIDE]) { const d = Math.abs(z - gullyZ(x, sg)); u = Math.max(u, Math.min(1, Math.max(0, (GULLY.flat + 0.1 - d) / 0.15))); }
    return 0.6 * u * fx;
  }
  function groundMesh(w, h, nx, nz, yAt, mat = MAT.snow, rocky = false, oz = 0) {
    const geo = new THREE.PlaneGeometry(w, h, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, oz);
    const pos = geo.attributes.position, uv = geo.attributes.uv, cols = [];
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); pos.setY(i, yAt(x, z)); uv.setXY(i, x / 5, -z / 5); }
    geo.computeVertexNormals();
    // bake slope shading into the vertex colours (era style): faces turned from the sun go cool blue
    const nr = geo.attributes.normal, L = new THREE.Vector3(-0.45, 0.75, 0.48).normalize(), cool = new THREE.Color(0x9fb4e4);
    for (let i = 0; i < pos.count; i++) {
      const [r, g, b] = groundColour(pos.getX(i), pos.getZ(i));
      const lit = nr.getX(i) * L.x + nr.getY(i) * L.y + nr.getZ(i) * L.z, k = Math.min(1, Math.max(0, (0.9 - lit) * 2.2));
      vc.setRGB(r, g, b).lerp(cool, k * 0.85);
      cols.push(vc.r, vc.g, vc.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    if (!rocky) { const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; world.add(m); return m; }
    // cliff faces get the rock texture: split steep triangles into a second material group with side-on UVs
    const flat = geo.toNonIndexed(), P = flat.attributes.position.array, C = flat.attributes.color.array, U = flat.attributes.uv.array, N = flat.attributes.normal.array;
    const tri = P.length / 9, out = { p: [[], []], c: [[], []], u: [[], []], n: [[], []] };
    for (let t = 0; t < tri; t++) {
      const ny = (N[t * 9 + 1] + N[t * 9 + 4] + N[t * 9 + 7]) / 3, nxs = Math.abs(N[t * 9] + N[t * 9 + 3] + N[t * 9 + 6]), nzs = Math.abs(N[t * 9 + 2] + N[t * 9 + 5] + N[t * 9 + 8]);
      const g = ny < 0.6 ? 1 : 0;
      for (let v = 0; v < 3; v++) {
        const o = t * 9 + v * 3, x = P[o], y = P[o + 1], z = P[o + 2];
        out.p[g].push(x, y, z); out.n[g].push(N[o], N[o + 1], N[o + 2]);
        if (g) { out.u[g].push((nxs > nzs ? z : x) / 3.2, y / 3.2); out.c[g].push(C[o] * 0.5 + 0.5, C[o + 1] * 0.5 + 0.5, C[o + 2] * 0.5 + 0.5); }
        else { out.u[g].push(U[t * 6 + v * 2], U[t * 6 + v * 2 + 1]); out.c[g].push(C[o], C[o + 1], C[o + 2]); }
      }
    }
    const g2 = new THREE.BufferGeometry(), cat = (k) => new THREE.Float32BufferAttribute([...out[k][0], ...out[k][1]], k === 'u' ? 2 : 3);
    g2.setAttribute('position', cat('p')); g2.setAttribute('normal', cat('n')); g2.setAttribute('uv', cat('u')); g2.setAttribute('color', cat('c'));
    const n0 = out.p[0].length / 3; g2.addGroup(0, n0, 0); g2.addGroup(n0, out.p[1].length / 3, 1);
    const m = new THREE.Mesh(g2, [mat, MAT.rock]); m.receiveShadow = true; world.add(m); return m;
  }
  // the play area gets the trampled snow (boot prints), everything around it soft snow
  // photo snow is mid-grey; lift it back to bright snow (Lambert colours above 1 brighten the map)
  // the photos are also quite blue, and the baked shading adds blue again, so warm them back to near-white snow
  snowTex.userData.onImage = () => { snowTex.repeat.set(0.45, 0.45); MAT.snow.color.setRGB(1.6, 1.5, 1.3); }; // big soft tiles far away so the repeat doesn't show
  const arenaMat = MAT.snow.clone(); arenaMat.map = slot('trampled', snowTex.clone()); arenaMat.map.repeat.set(1, 1); arenaMat.map.needsUpdate = true;
  arenaMat.map.userData = { onImage: () => arenaMat.color.setRGB(1.75, 1.62, 1.4) };
  const NEAR = 16; // trampled snow carries on toward the camera so no material seam shows in the foreground
  groundMesh(360, 260, 220, 170, (x, z) => (Math.abs(x) < AX - 1.6 && z > -AZ + 1.6 && z < AZ + NEAR - 1.6 ? -2.5 : groundY(x, z)));
  groundMesh(AX * 2, AZ * 2, Math.round(AX * 8), Math.round(AZ * 8), (x, z) => heightAt(x, z) - underIce(x, z), arenaMat, true);
  groundMesh(AX * 2, NEAR, Math.round(AX * 2), NEAR * 2, groundY, arenaMat, false, AZ + NEAR / 2);
  snowTex.repeat.set(1, 1);

  // icy gully floors: one ribbon per segment, following the gully's curve, with water underneath
  function ribbon(sg, x0, x1, half, dy, vAt) {
    const n = Math.ceil((x1 - x0) / 0.25), pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n, zc = gullyZ(x, sg), y = heightAt(x, zc) + dy;
      for (let j = 0; j <= 4; j++) { const t = j / 4; pos.push(x, y, zc + (t - 0.5) * 2 * half); uv.push(t, vAt(x)); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j, b = a + 5; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals(); return geo;
  }
  const crackTex = makeCrackTexture();
  const ice = [];
  for (const sg of [GULLY_SIDE]) for (let k = 0; k < 3; k++) {
    const x0 = -GULLY.ice + ICE_SEG_LEN * k, x1 = x0 + ICE_SEG_LEN, xc = (x0 + x1) / 2, zc = gullyZ(xc, sg), yc = heightAt(xc, zc);
    const m = new THREE.Mesh(ribbon(sg, x0 + 0.02, x1 - 0.02, GULLY.flat + 0.12, 0.035, (x) => -(x + GULLY.ice) / 24), MAT.ice); m.receiveShadow = true; world.add(m);
    const water = new THREE.Mesh(ribbon(sg, x0, x1, GULLY.flat + 0.05, -0.3, (x) => x / 8), MAT.water); world.add(water);
    const crack = new THREE.Mesh(ribbon(sg, x0 + 0.1, x1 - 0.1, GULLY.flat, 0.05, (x) => (x - x0) / ICE_SEG_LEN), new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, opacity: 0, depthWrite: false }));
    world.add(crack);
    const shards = new THREE.Group(); shards.visible = false; shards.position.set(xc, yc, zc); world.add(shards);
    for (let j = 0; j < 5; j++) {
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.35 + Math.random() * 0.3, 0.35, 0.12, 5), MAT.ice);
      const ox = (Math.random() - 0.5) * 6; sh.position.set(ox, -0.28, gullyZ(xc + ox, sg) - zc + (Math.random() - 0.5) * 0.8); sh.rotation.y = Math.random() * 6;
      sh.userData.phase = Math.random() * 6; shards.add(sh);
    }
    ice.push({ m, crack, shards, x: xc, y: yc, z: zc, state: 0 });
  }

  // ---------------------------------------------------------------- the bell tower on the hilltop
  const bellTower = new THREE.Group(); bellTower.position.set(BELL.x, heightAt(BELL.x, BELL.z) - 0.05, BELL.z); world.add(bellTower);
  const bellMats = [];
  let bellMesh, bellK = 0, powderK = 0;
  {
    const postGeo = new THREE.CylinderGeometry(0.11, 0.14, 3.3, 8);
    for (const [px, pz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { const m = new THREE.Mesh(postGeo, MAT.wood); m.position.set(px, 1.65, pz); m.rotation.set(-pz * 0.05, 0, px * 0.05); bellTower.add(m); }
    for (const sz of [-1, 1]) { const beam = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.18, 0.18), MAT.wood); beam.position.set(0, 3.2, sz * 0.8); bellTower.add(beam); }
    const roofMat = new THREE.MeshLambertMaterial({ color: 0xb8432f });
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.1, 4), roofMat); roof.position.y = 3.85; roof.rotation.y = Math.PI / 4; bellTower.add(roof);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.75, 4), MAT.bank); cap.position.y = 4.12; cap.rotation.y = Math.PI / 4; bellTower.add(cap);
    const pivot = new THREE.Group(); pivot.position.y = 3.15; bellTower.add(pivot);
    const prof = [[0, -0.95], [0.55, -0.95], [0.5, -0.8], [0.36, -0.45], [0.3, -0.1], [0.18, 0], [0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y));
    bellMesh = new THREE.Mesh(new THREE.LatheGeometry(prof, 20), new THREE.MeshPhongMaterial({ color: 0xd9a441, shininess: 50, specular: 0x665522, side: THREE.DoubleSide }));
    pivot.add(bellMesh); bellTower.userData.pivot = pivot;
    bellTower.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.material = o.material.clone(); bellMats.push(o.material); } });
  }
  // deep powder that piles on the hilltop after the bell rings
  const powder = (() => {
    const T = TIERS[1], rx = T.rx * 0.78, rz = T.rz * 0.72, geo = new THREE.CircleGeometry(1, 48, 0, Math.PI * 2);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ux = pos.getX(i), uz = pos.getZ(i), r = Math.hypot(ux, uz), x = T.cx + ux * rx, z = T.cz + uz * rz;
      pos.setXYZ(i, x, heightAt(x, z) + 0.02 + (1 - r * r) * (0.3 + 0.08 * Math.sin(x * 2.1) * Math.cos(z * 2.7)), z);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); m.visible = false; m.receiveShadow = true; world.add(m); return m;
  })();

  // arena border: continuous sculpted snow berms
  {
    const X = ARENA.hx + 1.1, Zf = -ARENA.hz - 1.1, Zn = ARENA.hz + 1.2;
    const runs = [[[-X - 1, Zf], [0, Zf]], [[0, Zf], [X + 1, Zf]], [[-X - 1, Zn], [0, Zn]], [[0, Zn], [X + 1, Zn]], [[-X, Zf - 1], [-X, Zn + 1]], [[X, Zf - 1], [X, Zn + 1]]];
    runs.forEach(([a, b], k) => {
      const m = new THREE.Mesh(bermGeometry(a, b, { r: 1.05, flat: 0.62, seed: k + 1, wobble: 0.22 }), MAT.berm);
      m.castShadow = true; m.receiveShadow = true; world.add(m);
    });
  }
  // ---------------------------------------------------------------- trees
  // open cones with painted boughs; the scalloped rim comes from the texture's alpha
  const PINE_GEO = new THREE.ConeGeometry(1, 1, 18, 3, true);
  { const uv = PINE_GEO.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 2); }
  const TRUNK_GEO = new THREE.CylinderGeometry(0.22, 0.3, 1.2, 10);
  let pineN = 0;
  function pine(x, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
    const trunk = new THREE.Mesh(TRUNK_GEO, MAT.trunk); trunk.position.y = 0.6; g.add(trunk);
    const pm = MAT.pine[pineN++ % 2];
    [[1.8, 1.95, 1.55], [1.45, 1.7, 2.6], [1.06, 1.5, 3.5], [0.66, 1.2, 4.3]].forEach(([r, h, y], k) => {
      const c = new THREE.Mesh(PINE_GEO, pm); c.scale.set(r, h, r); c.position.y = y; c.rotation.y = k * 0.7; g.add(c);
    });
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return g;
  }
  function boulder(t) {
    const g = new THREE.Group(); g.position.set(t.x, 0, t.z);
    const geo = new THREE.DodecahedronGeometry(1, 1), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + 0.12 * Math.sin(x * 5 + z * 3) * Math.cos(y * 4); p.setXYZ(i, x * f, y * f, z * f); }
    geo.computeVertexNormals();
    const cols = []; for (let i = 0; i < p.count; i++) cols.push(1, 1, 1); geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const r = new THREE.Mesh(geo, MAT.rock); r.scale.set(t.r * 1.25, t.h * 0.75, t.r * 1.1); r.position.y = t.h * 0.42; r.rotation.y = t.x; g.add(r);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), MAT.bank); cap.scale.set(t.r * 1.05, t.h * 0.22, t.r * 0.95); cap.position.y = t.h * 0.86; g.add(cap);
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return g;
  }
  const fieldTrees = TREES.map((t) => {
    const g = t.rock ? boulder(t) : pine(t.x, t.z, 0.82), mats = [];
    g.position.y = heightAt(t.x, t.z);
    g.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); mats.push(m.material); } });
    world.add(g); return { t, mats, k: 1 };
  });
  fieldTrees.push({ t: { x: BELL.x, z: BELL.z }, mats: bellMats, k: 1 }); // the bell tower fades too when someone is behind it
  // forest outside the arena
  const rng = mulberry(7);
  for (let i = 0; i < (isMobile ? 70 : 110); i++) {
    let x, z;
    do { x = (rng() - 0.5) * 150; z = -85 + rng() * 115; } while ((Math.abs(x) < ARENA.hx + 13 && z > -ARENA.hz - 15) || Math.abs(x) < CREEK_HALF + 3 || (Math.hypot(x - POD.x, z - POD.z) < 13 && z > POD.z - 9) || (Math.abs(x - POD.x) < 9 && z > POD.z) || (Math.abs(x) < 9 && z > -ARENA.hz - 20));
    const tr = pine(x, z, 1.2 + rng() * 1.6); tr.position.y = groundY(x, z) - 0.2; tr.rotation.y = rng() * 6; world.add(tr);
    tr.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  }
  // a second and third row of pines behind the stands and the arch, so the top of the frame is a treeline
  {
    const br = mulberry(77);
    for (let i = 0; i < (isMobile ? 18 : 30); i++) {
      const side = br() < 0.5 ? -1 : 1, x = side * (2.5 + br() * 30), z = -24.5 - br() * 9;
      if (Math.abs(x) < 9.5 && z > -27.5) continue;
      if (Math.abs(x) < CREEK_HALF + 2) continue;
      const tr = pine(x, z, 0.9 + br() * 0.6); tr.position.y = groundY(x, z) - 0.2; tr.rotation.y = br() * 6; world.add(tr);
      tr.traverse((m) => { if (m.isMesh) m.castShadow = false; });
    }
  }
  const ao = createAO(world);
  for (const t of TREES) ao.add(t.x, t.z, 2.0, 2.0, 0.5);
  const dressing = createDressing(world, scene, { ARENA, CREEK_HALF, TEAMS, isMobile, groundY, ao, wild: true });

  // ---------------------------------------------------------------- forts & flags
  const brickGeo = new RoundedBoxGeometry(1.5, 0.98, 1.05, 3, 0.2);
  const capGeo = new RoundedBoxGeometry(1.5, 0.16, 1.1, 2, 0.075);
  const forts = [0, 1].map((t) => {
    const lay = FORTS[t];
    const g = new THREE.Group(); world.add(g);
    // mound under the flag
    const zone = new THREE.Mesh(new THREE.CircleGeometry(6.2, 48, -Math.PI / 2 * (t === 0 ? 1 : -1), Math.PI), new THREE.MeshLambertMaterial({ color: t === 0 ? 0xb8c8ff : 0xffcfa8, transparent: true, opacity: 0.35, depthWrite: false }));
    zone.rotation.x = -Math.PI / 2; zone.position.set(lay.flag.x, 0.02, lay.flag.z); g.add(zone);
    const zoneRing = new THREE.Mesh(new THREE.RingGeometry(6.05, 6.25, 48, 1, -Math.PI / 2 * (t === 0 ? 1 : -1), Math.PI), new THREE.MeshBasicMaterial({ color: TEAMS[t].color, transparent: true, opacity: 0.55, depthWrite: false }));
    zoneRing.rotation.x = -Math.PI / 2; zoneRing.position.set(lay.flag.x, 0.025, lay.flag.z); g.add(zoneRing);
    const mound = new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.bank); mound.scale.y = 0.35; mound.position.set(lay.flag.x, 0, lay.flag.z); mound.receiveShadow = true; g.add(mound);
    const trimGeo = new RoundedBoxGeometry(1.62, 0.16, 1.16, 2, 0.06);
    for (const sl of lay.slots) { const tr = new THREE.Mesh(trimGeo, teamMat[t]); tr.position.set(sl.x, 0.07, sl.z); tr.rotation.y = sl.rot; tr.receiveShadow = true; g.add(tr); }
    // baked shading under the wall and soft drifts piled against its outer face
    const fx0 = lay.flag.x, fz0 = lay.flag.z;
    for (const sl of lay.slots) {
      const ox = sl.x - fx0, oz = sl.z - fz0, ol = Math.hypot(ox, oz), nx = ox / ol, nz = oz / ol;
      ao.add(sl.x + nx * 0.4, sl.z + nz * 0.4, 1.35, 1.35, 0.42, 0.03);
    }
    ao.add(fx0, fz0, 2.0, 2.0, 0.3);
    {
      const dr = mulberry(60 + t), lumps = [];
      for (let k = 0; k <= 24; k++) {
        const a = ((-66 + (132 * k) / 24) * Math.PI) / 180, s = t === 0 ? -1 : 1;
        const rx = -s * Math.cos(a), rz = Math.sin(a);
        lumps.push([fx0 + rx * 5.05, fz0 + rz * 5.05, 0.5 + dr() * 0.25, a]);
      }
      const dm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), MAT.bank);
      const drift = new THREE.InstancedMesh(dm.geometry, MAT.bank, lumps.length), o = new THREE.Object3D();
      lumps.forEach(([x, z, r, a], i) => { o.position.set(x, 0, z); o.rotation.set(0, -a * (t === 0 ? -1 : 1), 0); o.scale.set(r * 0.9, r * 0.55, r * 1.5); o.updateMatrix(); drift.setMatrixAt(i, o.matrix); });
      drift.receiveShadow = true; g.add(drift);
    }
    const bricks = lay.slots.map((s) => [0, 1].map((lvl) => {
      const m = new THREE.Mesh(brickGeo, MAT.brick);
      m.position.set(s.x, 0.62 + lvl * 0.98, s.z); m.rotation.y = s.rot + (lvl ? 0.04 : -0.03);
      m.castShadow = true; m.receiveShadow = true; g.add(m);
      const cap = new THREE.Mesh(capGeo, MAT.bank); cap.position.y = 0.47; cap.receiveShadow = true; m.add(cap);
      return { m, shown: 1, scale: 1 };
    }));
    // team trim along the top
    const flagG = new THREE.Group(); flagG.position.set(lay.flag.x, 0.45, lay.flag.z); flagG.scale.setScalar(1.45); g.add(flagG);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.8, 12), MAT.wood); pole.position.y = 1.9; pole.castShadow = true; flagG.add(pole);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 10), MAT.gold); knob.position.y = 3.85; flagG.add(knob);
    const clothGeo = new THREE.PlaneGeometry(1.7, 1.05, 14, 6);
    const cloth = new THREE.Mesh(clothGeo, new THREE.MeshLambertMaterial({ color: TEAMS[t].color, side: THREE.DoubleSide }));
    cloth.position.set(0.86, 3.2, 0); cloth.castShadow = true; flagG.add(cloth);
    if (t === 1) flagG.rotation.y = Math.PI;
    const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.26, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); emblem.position.set(0.86, 3.2, 0.02); flagG.add(emblem);
    const base = clothGeo.attributes.position.array.slice();
    // shield bubble
    const shield = new THREE.Mesh(new THREE.SphereGeometry(3.3, 40, 24), shieldMaterial(TEAMS[t].color));
    shield.position.set(lay.flag.x, 2.9, lay.flag.z); world.add(shield);
    return { g, bricks, flagG, cloth, clothBase: base, shield, shieldK: 1, flash: 0, fall: 0, wobble: 0 };
  });

  // ---------------------------------------------------------------- falling snow
  const SNOW_N = isMobile ? 220 : 380;
  const snowGeo = new THREE.BufferGeometry();
  const sp = new Float32Array(SNOW_N * 3), sv = new Float32Array(SNOW_N);
  for (let i = 0; i < SNOW_N; i++) { sp[i * 3] = (Math.random() - 0.5) * 60; sp[i * 3 + 1] = Math.random() * 22; sp[i * 3 + 2] = (Math.random() - 0.5) * 44; sv[i] = 0.6 + Math.random() * 0.8; }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const snowMat = new THREE.PointsMaterial({ size: 0.34, map: glowTexture('#ffffff', 'rgba(255,255,255,0)'), transparent: true, depthWrite: false, opacity: 0.9 });
  const snowPts = new THREE.Points(snowGeo, snowMat); snowPts.frustumCulled = false; scene.add(snowPts);

  // ---------------------------------------------------------------- dynamic objects
  const ballGeo = new THREE.SphereGeometry(1, 32, 20);
  { const bp = ballGeo.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i); const f = 1 + 0.08 * Math.sin(x * 4.1 + y * 2.3) * Math.cos(z * 3.7 - y * 1.9) + 0.035 * Math.sin(x * 9 + z * 7 + y * 5); bp.setXYZ(i, x * f, y * f, z * f); } ballGeo.computeVertexNormals(); }
  const shadowGeo = new THREE.CircleGeometry(1, 24);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x3a4f8c, transparent: true, opacity: 0.4, depthWrite: false });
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
    cr.root.scale.setScalar(CRIT_SCALE);
    useEnv(cr.root, 0.6);
    world.add(cr.root);
    const carry = new THREE.Mesh(ballGeo, MAT.ball.clone()); carry.castShadow = true; carry.visible = false; world.add(carry);
    const carrySh = new THREE.Mesh(shadowGeo, shadowMat); carrySh.rotation.x = -Math.PI / 2; carrySh.visible = false; world.add(carrySh);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 0.88, 40), new THREE.MeshBasicMaterial({ color: TEAMS[p.team].color, transparent: true, opacity: 0.85, depthWrite: false }));
    ring.scale.setScalar(CRIT_SCALE); world.add(ring); // a world-space ring so it can lie flat on slopes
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
    return { cr, carry, carrySh, ring, cube, snowman, label, x: p.x, z: p.z, face: p.face, roll: new THREE.Quaternion(), lastCarry: 0, dunkY: 0, prevStun: 0, team: p.team, char: p.char, cubeK: 0, smK: 0 };
  }

  function clearPlayers() {
    for (const e of players) { world.remove(e.cr.root); world.remove(e.carry); world.remove(e.carrySh); world.remove(e.ring); e.label.remove(); }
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
    const gy = e.x != null && e.z != null ? heightAt(e.x, e.z) : 0;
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
        if (e.ground) fx.ring(e.x, e.z, { size: big ? 1.6 : 0.9, life: 0.3, y: e.y + 0.06 });
        if (e.ground && big) fx.burst(e.x, e.y + 0.1, e.z, { n: 10, color: 0xffffff, speed: 7, up: 1.5, size: 0.2, spread: 1.3 });
        break;
      }
      case 'hitPlayer': {
        sfx('hit'); sfx(e.kind === 'large' ? 'snowman' : 'freeze');
        shake = Math.max(shake, e.kind === 'large' ? 0.45 : 0.25);
        fx.sparkle(e.x, gy + 1.2, e.z, { n: 14, color: 0xaee8ff, speed: 5 });
        fx.sparkle(e.x, gy + 1.6, e.z, { n: 7, color: 0xfff3a0, speed: 2.5, size: 1.1, life: 0.5 });
        fx.ring(e.x, e.z, { size: 2.6, life: 0.55, y: gy + 0.08 });
        fx.burst(e.x, gy + 1, e.z, { n: 16, color: [0xffffff, 0xcdeeff], speed: 5, up: 5, size: 0.13 });
        const pe = players[e.p]; if (pe) { pe.cr.squash(0.6); pe.flash = 1; }
        dressing.cheer(players[e.by] ? players[e.by].team : null);
        break;
      }
      case 'flagHit': {
        sfx('flag'); sfx('cheer'); shake = Math.max(shake, 0.7); dressing.cheer(1 - e.team);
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
        fx.burst(e.x, gy + e.r, e.z, { n: Math.round(16 + e.r * 14), color: [0xffffff, 0xeaf4ff], speed: 5, up: 5, size: 0.12 + e.r * 0.12, sizeVar: 0.9, life: 1 });
        break;
      }
      case 'crack': { sfx('crack'); shake = Math.max(shake, 0.25); break; }
      case 'iceFix': { const s = ice[e.seg]; if (s) fx.sparkle(s.x, s.y + 0.2, s.z, { n: 10, color: 0xbff0ff, speed: 3 }); break; }
      case 'bell': {
        sfx('sun'); sfx('cheer'); bellK = 1; shake = Math.max(shake, 0.3);
        const by = heightAt(BELL.x, BELL.z);
        fx.burst(BELL.x, by + 4, BELL.z, { n: 40, color: [0xffffff, 0xeaf4ff], speed: 7, up: 4, size: 0.18, life: 1.4 });
        fx.sparkle(BELL.x, by + 3, BELL.z, { n: 16, color: 0xffe066, speed: 5, size: 0.6 });
        break;
      }
      case 'dunk': {
        sfx('dunk'); shake = Math.max(shake, 0.35);
        fx.burst(e.x, gy, e.z, { n: 30, color: [0x5fb4ff, 0xa9dcff, 0xffffff], speed: 4, up: 9, size: 0.14, life: 1.1 });
        break;
      }
      case 'respawn': { const pe = players[e.p]; const p = snap && snap.players[e.p]; if (pe && p) { pe.x = p.x; pe.z = p.z; fx.burst(p.x, heightAt(p.x, p.z) + 0.5, p.z, { n: 14, color: 0xffffff, speed: 3, up: 5 }); } break; }
      case 'dodge': { sfx('dodge'); const pe = players[e.p]; if (pe) { pe.cr.squash(0.35); } break; }
      case 'drop': fx.burst(e.x, gy + 0.4, e.z, { n: 12, color: 0xffffff, speed: 3, up: 3, size: 0.12 }); break;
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
    dressing.update(dt, time);
    post.render();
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
      // party-game cheat: turn bodies up to ~30 degrees toward the camera so faces read
      let toCam = (Math.PI / 2 - e.face) % (Math.PI * 2); if (toCam > Math.PI) toCam -= Math.PI * 2; if (toCam < -Math.PI) toCam += Math.PI * 2;
      const cheat = Math.abs(toCam) > Math.PI / 2 ? 0.79 : 0.52;
      root.rotation.y = Math.PI / 2 - (e.face + Math.max(-cheat, Math.min(cheat, toCam * 0.5)));
      // stun visuals
      const frozen = p.stun > 0 && p.stunKind === 1, snowed = p.stun > 0 && p.stunKind === 2, dunked = p.stun > 0 && p.stunKind === 3;
      e.cubeK = lerp(e.cubeK, frozen ? 1 : 0, Math.min(1, dt * 14));
      e.cube.visible = e.cubeK > 0.02; e.cube.scale.setScalar(0.6 + e.cubeK * 0.4);
      e.cube.rotation.z = frozen ? Math.sin(time * 40) * 0.02 : 0;
      e.smK = lerp(e.smK, snowed ? 1 : 0, Math.min(1, dt * 12));
      e.snowman.visible = e.smK > 0.02; e.snowman.scale.setScalar(0.3 + e.smK * 0.7);
      e.cr.body.visible = !(snowed && e.smK > 0.6);
      e.dunkY = lerp(e.dunkY, dunked ? -1.05 : 0, Math.min(1, dt * (dunked ? 6 : 10)));
      const gy = heightAt(e.x, e.z);
      root.position.y = gy + e.dunkY + (dunked ? Math.sin(time * 5) * 0.06 : 0);
      onGround(e.ring, e.x, e.z, 0.05);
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
      e.flash = Math.max(0, (e.flash || 0) - dt * 10);
      for (const m of e.cr.materials) { m.emissive.setScalar(e.flash * 0.9); }
      e.cr.animate(dt, p.stun > 0 ? 0 : speed, { handPose, handT, lean, squash: p.dodge > 0 ? 0.25 : 0 });
      // carried snowball rolling in front
      if (p.carry > 0) {
        const r = p.carry;
        e.carry.visible = true;
        const dx = Math.cos(e.face), dz = Math.sin(e.face);
        const cx = e.x + dx * (0.5 * CRIT_SCALE + r), cz = e.z + dz * (0.5 * CRIT_SCALE + r);
        e.carry.position.set(cx, heightAt(cx, cz) + r, cz);
        e.carry.scale.setScalar(r);
        e.carrySh.visible = true; onGround(e.carrySh, cx, cz, 0.04); e.carrySh.scale.setScalar(r * 1.05);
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
        if (speed > 1 && Math.random() < dt * 12) fx.burst(e.carry.position.x, e.carry.position.y - r + 0.1, e.carry.position.z, { n: 1, color: 0xffffff, speed: 1, up: 1.5, size: 0.08 });
      } else { e.carry.visible = false; e.carrySh.visible = false; }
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
          onGround(mk, b.tx, b.tz, 0.06); world.add(mk);
        }
        v = { m, sh, mk, x: b.x, y: b.y, z: b.z, q: new THREE.Quaternion() };
        balls.set(b.id, v);
      }
      v.x = b.x; v.y = b.y; v.z = b.z;
      if (b.kind !== 'large' && b.y > 0.3 && Math.random() < dt * 45) fx.sparkle(b.x, b.y, b.z, { n: 1, color: TEAMS[b.team] ? TEAMS[b.team].color : 0xffffff, speed: 0.3, life: 0.28, size: b.kind === 'medium' ? 0.7 : 0.45 });
      const bg = heightAt(b.x, b.z);
      v.m.position.set(b.x, Math.max(bg + b.r, b.y), b.z);
      v.m.scale.setScalar(b.r);
      if (b.kind === 'large') {
        const s = Math.hypot(b.vx, b.vz);
        if (s > 0.1) { axis.set(b.vz, 0, -b.vx).normalize(); tmpQ.setFromAxisAngle(axis, (s * dt) / b.r); v.q.premultiply(tmpQ); v.m.quaternion.copy(v.q); }
        if (Math.random() < dt * 25) fx.burst(b.x - b.vx * 0.05, bg + 0.1, b.z - b.vz * 0.05, { n: 1, color: 0xffffff, speed: 1.5, up: 2, size: 0.12 });
      }
      const h = Math.max(0, b.y - b.r - bg);
      onGround(v.sh, b.x, b.z, 0.04);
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
      if (broken && !s.wasBroken) fx.burst(s.x, s.y, s.z, { n: 24, color: [0xbfeeff, 0xffffff, 0x7cc8ff], speed: 4, up: 6, size: 0.18, life: 1 });
      s.wasBroken = broken;
      s.shards.visible = broken && !refreezing;
      if (s.shards.visible) s.shards.children.forEach((sh) => { sh.position.y = -0.3 + Math.sin(time * 2 + sh.userData.phase) * 0.05; sh.rotation.y += dt * 0.3; });
    }
    sunK = lerp(sunK, snap.sun ? 1 : 0, Math.min(1, dt * 0.8));
    // bell swing and the powder heap on the hilltop
    bellK = Math.max(0, bellK - dt * 0.35);
    bellTower.userData.pivot.rotation.z = Math.sin(time * 9) * 0.55 * bellK;
    powderK = lerp(powderK, snap.powder > 0.4 ? 1 : 0, Math.min(1, dt * (snap.powder > 0.4 ? 3 : 1.2)));
    powder.visible = powderK > 0.02; powder.material.opacity = Math.min(1, powderK * 1.4); powder.scale.y = 0.3 + powderK * 0.7;
  }
  // lay a flat disc (shadow, ring, marker) on the slope at x,z
  const UPZ = new THREE.Vector3(0, 0, 1), nrm = new THREE.Vector3();
  function onGround(m, x, z, lift) {
    const [gx, gz] = gradAt(x, z);
    nrm.set(-gx, 1, -gz).normalize();
    m.position.set(x + nrm.x * lift, heightAt(x, z) + nrm.y * lift, z + nrm.z * lift);
    m.quaternion.setFromUnitVectors(UPZ, nrm);
  }

  let cheerTeams = null;
  function opts2() { return { cheer: cheerTeams }; }

  const cSkyTop = new THREE.Color(), cSkyMid = new THREE.Color(), SUN_WARM = new THREE.Color(0xffe0b0), HEMI_WARM = new THREE.Color(0xffe6c8);
  function updateAmbient(dt, snap) {
    // sun phase lighting
    sun.color.setHex(0xfff4e0).lerp(SUN_WARM, sunK);
    sun.intensity = lerp(LIGHT.key, LIGHT.key * 1.2, sunK);
    hemi.color.setHex(0xa8ccff).lerp(HEMI_WARM, sunK * 0.5);
    skyUni.top.value.copy(cSkyTop.setHex(0x2f7fe6).lerp(new THREE.Color(0x2a8cf0), sunK));
    skyUni.mid.value.copy(cSkyMid.setHex(0x7cbcf5).lerp(new THREE.Color(0x9fd6ff), sunK));
    sunGlow.material.opacity = sunK;
    snowMat.opacity = 0.9 * (1 - sunK * 0.85);
    // falling snow
    const a = snowGeo.attributes.position.array;
    for (let i = 0; i < SNOW_N; i++) {
      a[i * 3 + 1] -= sv[i] * 1.6 * dt;
      a[i * 3] += Math.sin(time * 0.7 + i) * 0.4 * dt;
      if (a[i * 3 + 1] < 0) { a[i * 3 + 1] = 21 + Math.random() * 2; a[i * 3] = (Math.random() - 0.5) * 60; a[i * 3 + 2] = (Math.random() - 0.5) * 44; }
    }
    snowGeo.attributes.position.needsUpdate = true;
    // fade a mid-field pine when a player is hidden behind it
    for (const ft of fieldTrees) {
      let hide = false;
      if (snap && camMode === 'game') for (const p of snap.players) { const dz = ft.t.z - p.z, dx = Math.abs(ft.t.x - p.x); if (dz > 0 && dz < 4.5 && dx < 1.6 + dz * 0.15) hide = true; }
      ft.k = lerp(ft.k, hide ? 0.35 : 1, Math.min(1, dt * 7));
      const tr = ft.k < 0.98;
      for (const m of ft.mats) { if (m.transparent !== tr) { m.transparent = tr; m.depthWrite = !tr; m.needsUpdate = true; } m.opacity = ft.k; }
    }
    // water shimmer
    MAT.water.color.setHSL(0.59, 0.62, 0.48 + Math.sin(time * 1.5) * 0.02);
    void snap;
  }

  function fitDistance(halfW, halfH, elev, off = 0) {
    const vf = (camera.fov * Math.PI) / 180;
    const hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
    const dW = halfW / Math.tan(hf / 2);
    const dH = halfH / Math.tan(vf / 2 - off) / Math.max(0.5, Math.sin(elev));
    return Math.max(dW, dH);
  }

  function updateCamera(dt, snap) {
    camT += dt;
    dressing.setGameView(camMode === 'game' && !camWide);
    let pos, look;
    if (camMode === 'game') {
      // 3/4 party camera: low elevation, mild telephoto, frames every player plus a margin
      const elev = +(new URLSearchParams(location.search).get('elev') || 0.34);
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      const add = (x, z) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); };
      if (snap && !camWide) {
        for (const p of snap.players) if (p.stunKind !== 3) add(p.x, p.z);
        for (const b of snap.balls) if (b.kind !== 'small') add(b.x, b.z);
      }
      if (!isFinite(minX)) { minX = -ARENA.hx + 2; maxX = ARENA.hx - 2; minZ = -ARENA.hz + 2; maxZ = ARENA.hz - 2; }
      if (!camWide && isFinite(minX)) { add(FORTS[0].flag.x, 0); add(FORTS[1].flag.x, 0); } // both goals always in frame
      const hw = (maxX - minX) / 2 + 1.5, hh = (maxZ - minZ) / 2 + 2.6;
      let cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
      const d = Math.min(44, Math.max(19, fitDistance(hw, hh, elev, Math.max(0, elev - PITCH) * 0.8)));
      const visHalf = d * 0.48; // rough half-width visible at this distance
      cx = Math.max(-ARENA.hx - 2 + visHalf, Math.min(ARENA.hx + 2 - visHalf, cx)); if (visHalf > ARENA.hx + 2) cx = 0;
      cz = Math.max(-ARENA.hz + 3, Math.min(ARENA.hz - 5, cz)) - 1.8; // bias away from the near fence
      zoomD = zoomD ? lerp(zoomD, d, Math.min(1, dt * 1.5)) : d;
      let hs = 0, hn = 0; if (snap) for (const p of snap.players) if (p.stunKind !== 3) { hs += heightAt(p.x, p.z); hn++; }
      look = new THREE.Vector3(cx, 0.8 + (hn ? (hs / hn) * 0.5 : 0), cz + 0.5);
      pos = new THREE.Vector3(look.x, look.y + Math.sin(elev) * zoomD, look.z + Math.cos(elev) * zoomD);
      // era framing: aim above the field so it sits in the lower part of the frame and the sky shows on top
      look.y += zoomD * Math.tan(Math.max(0, elev - PITCH));
    } else if (camMode === 'orbit') {
      const a = 0.35 + Math.sin(camT * 0.05) * 0.9;
      const d = Math.min(62, fitDistance(26, 16, 0.6));
      look = new THREE.Vector3(0, 0, 0);
      pos = new THREE.Vector3(Math.sin(a) * d * 0.72, d * 0.3, Math.cos(a) * d * 0.72);
    } else if (camMode === 'podium') {
      look = new THREE.Vector3(POD.x, 1.1, POD.z);
      const d = Math.max(10.5, fitDistance(5.8, 2.6, 0.25));
      pos = new THREE.Vector3(POD.x + Math.sin(camT * 0.15) * 2, 2.9, POD.z + d);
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
      proj.set(e.x, heightAt(e.x, e.z) + 1.75 * CRIT_SCALE + (p.stunKind === 2 ? 0.5 : 0), e.z).project(camera);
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
    // podium: painted front panels with place numbers, a stone plinth, and a snowy lip on each step
    const colW = winner >= 0 ? TEAMS[winner].color : 0x9fb6e2, colL = winner >= 0 ? TEAMS[1 - winner].color : 0x9fb6e2;
    const stepMat = (col, num, split = false) => {
      const side = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15, envMap: ENV, envMapIntensity: 0.5 });
      const face = new THREE.MeshPhysicalMaterial({ map: podiumTex(col, num, split), roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15, envMap: ENV, envMapIntensity: 0.4 });
      return [side, side, side, side, face, side];
    };
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(12.6, 0.3, 3.4, 2, 0.12), new THREE.MeshStandardMaterial({ map: (() => { const t = stoneTex(0x9aa3c0); t.repeat.set(6, 0.6); return t; })(), roughness: 0.9 }));
    plinth.position.set(0, 0.15, 0.1); g.add(plinth);
    const topW = winner >= 0 ? 4.6 : 9.6;
    const top = new THREE.Mesh(new RoundedBoxGeometry(topW, 1.6, 2.4, 3, 0.18), stepMat(colW, winner >= 0 ? '1' : '=', winner < 0)); top.position.set(0, 0.8 + 0.3, 0); g.add(top);
    const low = [-4.3, 4.3].map((x) => { const m = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.7, 2.2, 3, 0.15), stepMat(colL, '2')); m.position.set(x, 0.35 + 0.3, 0.2); g.add(m); return m; });
    for (const [x, y, w, dpt] of [[0, 1.92, topW + 0.1, 2.5], [-4.3, 1.02, 3.5, 2.3], [4.3, 1.02, 3.5, 2.3]]) {
      const lip = new THREE.Mesh(new RoundedBoxGeometry(w, 0.18, dpt, 2, 0.09), MAT.bank); lip.position.set(x, y, x ? 0.2 : 0); g.add(lip); if (x && winner < 0) lip.visible = false;
    }
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    const prof = [[0, 0], [0.42, 0], [0.42, 0.08], [0.16, 0.16], [0.1, 0.5], [0.18, 0.62], [0.5, 0.78], [0.6, 1.25], [0.54, 1.27], [0.44, 0.86], [0.12, 0.72], [0, 0.7]].map(([x, y]) => new THREE.Vector2(x, y));
    const star = new THREE.Group();
    star.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 32), MAT.gold));
    for (const sd of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 10, 20, Math.PI * 1.2), MAT.gold); h.position.set(sd * 0.6, 1.0, 0); h.rotation.z = sd > 0 ? -Math.PI * 0.6 : Math.PI * 0.4 + Math.PI * 0.2; star.add(h); }
    star.position.set(0, 4.1, 0); star.scale.setScalar(1.1); g.add(star);
    if (winner < 0) star.visible = false;
    const crits = [];
    const win = snap.players.filter((p) => p.team === winner), lose = snap.players.filter((p) => p.team !== winner);
    const place = (p, x, y, z, happy) => {
      const c = createCritter(p.char, { teamColor: TEAMS[p.team].color }); useEnv(c.root, 0.6); c.root.position.set(x, y, z); c.root.rotation.y = (-x * 0.04); g.add(c.root);
      crits.push({ c, happy, p });
    };
    if (winner >= 0) {
      win.forEach((p, k) => place(p, (k - (win.length - 1) / 2) * 1.8, 2.0, 0, true));
      lose.forEach((p, k) => place(p, k ? 4.3 : -4.3, 1.1, 0.2, false));
    } else {
      snap.players.forEach((p, k) => place(p, (k - 1.5) * 2.2, 2.0, 0, true));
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
    post.setSize(w, h);
    dressing.setPixelScale(h * renderer.getPixelRatio());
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
    const ax = Math.abs(x) - (ARENA.hx + 12), az = Math.max(z - (ARENA.hz + 34), -(z + ARENA.hz + 15)); // flat toward the camera so the low view has no foreground bump
    const out = Math.max(ax, az, 0);
    if (out <= 0) return heightAt(x, z);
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
        float a = (f * 0.4 + hex * 0.04 + 0.01 + flash * 0.5) * k;
        if (vP.y < -2.2) a *= smoothstep(-3.0, -2.2, vP.y);
        gl_FragColor = vec4(mix(color, vec3(1.0), 0.35 + flash * 0.5) * a, a);
      }`,
  });
}

// A soft sky-gradient environment with a warm sun spot: gives glossy materials a clean highlight and sky reflection.
function makeEnvScene() {
  const sc = new THREE.Scene();
  const m = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying vec3 vP; void main(){ float h = vP.y; vec3 top = vec3(0.45,0.68,1.0); vec3 hor = vec3(0.95,0.97,1.0); vec3 bot = vec3(0.82,0.8,0.95); vec3 c = h > 0.0 ? mix(hor, top, pow(h, 0.6)) : mix(hor, bot, pow(-h, 0.5)); vec3 sd = normalize(vec3(-0.45, 0.75, 0.5)); float s = pow(max(0.0, dot(vP, sd)), 400.0) * 18.0 + pow(max(0.0, dot(vP, sd)), 12.0) * 0.6; gl_FragColor = vec4(c + vec3(1.0,0.96,0.88) * s, 1.0); }',
  }));
  sc.add(m);
  return sc;
}

function makeBrickTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#a8bde3'; g.fillRect(0, 0, 128, 128);
  const rows = 3, rh = 128 / rows;
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? 32 : 0;
    for (let k = -1; k < 3; k++) {
      const x = k * 64 + off + 3, y = r * rh + 3, w = 58, h = rh - 6;
      const grd = g.createLinearGradient(0, y, 0, y + h); grd.addColorStop(0, '#f4f8ff'); grd.addColorStop(0.7, '#e8effb'); grd.addColorStop(1, '#cfdcf3');
      g.fillStyle = grd; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 7) : g.rect(x, y, w, h); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function makeSkyEquirect() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 64);
  grd.addColorStop(0, '#2f7fe6'); grd.addColorStop(0.45, '#6fb0e8'); grd.addColorStop(0.5, '#8fc4ec'); grd.addColorStop(0.56, '#8fb4e0'); grd.addColorStop(1, '#7f9ad0');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 64);
  const sg = g.createRadialGradient(40, 18, 0, 40, 18, 10); sg.addColorStop(0, 'rgba(255,250,235,1)'); sg.addColorStop(1, 'rgba(255,250,235,0)');
  g.fillStyle = sg; g.fillRect(28, 6, 24, 24);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeIceTexture() {
  // one long painted strip (about 24 world units of creek): irregular deep patches, a few long sweeps
  const c = document.createElement('canvas'); c.width = 128; c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 128, 0);
  grd.addColorStop(0, '#2c74c9'); grd.addColorStop(0.13, '#3fa6e6'); grd.addColorStop(0.32, '#8ed9f7'); grd.addColorStop(0.68, '#8ed9f7'); grd.addColorStop(0.87, '#3fa6e6'); grd.addColorStop(1, '#2c74c9');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 512);
  const rng = mulberry(5);
  const wrap = (fn) => { for (const oy of [-512, 0, 512]) fn(oy); };
  for (let i = 0; i < 7; i++) { // irregular deep patches built from overlapping soft lobes
    const cx = 30 + rng() * 68, cy = rng() * 512, n = 4 + (rng() * 4) | 0, lobes = [];
    for (let k = 0; k < n; k++) lobes.push([cx + (rng() - 0.5) * 40, cy + (rng() - 0.5) * 70, 8 + rng() * 16]);
    wrap((oy) => lobes.forEach(([x, y, r]) => { const gg = g.createRadialGradient(x, y + oy, 0, x, y + oy, r); gg.addColorStop(0, 'rgba(44,116,201,0.42)'); gg.addColorStop(1, 'rgba(44,116,201,0)'); g.fillStyle = gg; g.fillRect(x - r, y + oy - r, r * 2, r * 2); }));
  }
  g.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const x = 25 + rng() * 78, y = rng() * 512, L = 60 + rng() * 120, dx = (rng() - 0.5) * 60, w = 4 + rng() * 9;
    wrap((oy) => {
      g.strokeStyle = `rgba(233,252,255,${0.62 + rng() * 0.15})`; g.lineWidth = w * 1.3; g.beginPath(); g.moveTo(x, y + oy); g.quadraticCurveTo(x + dx * 0.3, y + oy + L * 0.5, x + dx, y + oy + L); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = Math.max(1.5, w * 0.25); g.beginPath(); g.moveTo(x + 2, y + oy + 8); g.quadraticCurveTo(x + dx * 0.3 + 2, y + oy + L * 0.5, x + dx * 0.8, y + oy + L * 0.8); g.stroke();
    });
  }
  for (let i = 0; i < 30; i++) { const x = 20 + rng() * 88, y = rng() * 512; g.fillStyle = `rgba(255,255,255,${0.3 + rng() * 0.4})`; g.beginPath(); g.arc(x, y, 0.8 + rng() * 1.8, 0, 6.3); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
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
  for (let i = 0; i < 18; i++) {
    const x = rng() * 256, y = rng() * 256, r = 30 + rng() * 60, al = 0.22 + rng() * 0.2;
    for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0], [0, 256], [0, -256], [256, 256], [-256, -256], [256, -256], [-256, 256]]) {
      const grd = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      grd.addColorStop(0, `rgba(196,212,242,${al})`); grd.addColorStop(1, 'rgba(196,212,242,0)');
      g.fillStyle = grd; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    }
  }
  for (let i = 0; i < 650; i++) {
    const x = rng() * 256, y = rng() * 256, r = 0.5 + rng() * rng() * 2.2, el = rng() < 0.3 ? 1.8 + rng() : 1;
    g.fillStyle = rng() < 0.8 ? `rgba(205,220,246,${0.05 + rng() * 0.08})` : `rgba(255,255,255,${0.35 + rng() * 0.4})`;
    g.beginPath(); g.ellipse(x, y, r * el, r, rng() * 3, 0, 6.283); g.fill();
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
