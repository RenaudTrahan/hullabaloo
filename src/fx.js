// Lightweight particle bursts (snow puffs, brick chunks, ice shards, sparkles) on instanced meshes.
import * as THREE from 'three';

const MAX = 600;

export function createFx(scene) {
  const geo = new THREE.IcosahedronGeometry(1, 1);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0, vertexColors: false });
  const mesh = new THREE.InstancedMesh(geo, mat, MAX);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
  mesh.castShadow = true; mesh.frustumCulled = false;
  scene.add(mesh);

  // glowing sparkles (additive)
  const sgeo = new THREE.PlaneGeometry(1, 1);
  const smat = new THREE.MeshBasicMaterial({ map: sparkTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const SMAX = 200;
  const smesh = new THREE.InstancedMesh(sgeo, smat, SMAX);
  smesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(SMAX * 3), 3);
  smesh.frustumCulled = false;
  scene.add(smesh);

  // expanding ground rings for impacts
  const ringGeo = new THREE.RingGeometry(0.78, 1, 40); ringGeo.rotateX(-Math.PI / 2);
  const rings = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xdce8fa, transparent: true, depthWrite: false })); m.visible = false; scene.add(m); return { m, t: 1, max: 1, size: 1 }; });
  let ringI = 0;
  function ring(x, z, { color = 0xdce8fa, size = 1.4, life = 0.35, y = 0.06 } = {}) {
    const r = rings[ringI++ % rings.length];
    r.m.position.set(x, y, z); r.m.material.color.set(color); r.t = 0; r.max = life; r.size = size; r.m.visible = true;
  }
  const parts = [], sparks = [];
  const dummy = new THREE.Object3D(), col = new THREE.Color();

  function burst(x, y, z, { n = 12, color = 0xffffff, speed = 5, up = 4, size = 0.12, life = 0.8, grav = 16, spread = 1, dir = null, sizeVar = 0.5, flat = false } = {}) {
    for (let i = 0; i < n; i++) {
      if (parts.length >= MAX) parts.shift();
      const a = Math.random() * Math.PI * 2, s = speed * (0.3 + Math.random() * 0.7);
      let vx = Math.cos(a) * s * spread, vz = Math.sin(a) * s * spread;
      if (dir) { vx += dir[0]; vz += dir[1]; }
      parts.push({ x, y, z, vx, vy: up * (0.4 + Math.random() * 0.8), vz, life, max: life, size: size * (1 - sizeVar / 2 + Math.random() * sizeVar), color: new THREE.Color(Array.isArray(color) ? color[(Math.random() * color.length) | 0] : color), grav, flat, rx: Math.random() * 6, ry: Math.random() * 6 });
    }
  }
  function sparkle(x, y, z, { n = 10, color = 0xfff3a0, speed = 4, life = 0.7, size = 0.5 } = {}) {
    for (let i = 0; i < n; i++) {
      if (sparks.length >= SMAX) sparks.shift();
      const a = Math.random() * Math.PI * 2, e = (Math.random() - 0.3) * Math.PI;
      const s = speed * (0.4 + Math.random() * 0.6);
      sparks.push({ x, y, z, vx: Math.cos(a) * Math.cos(e) * s, vy: Math.sin(e) * s + 1.5, vz: Math.sin(a) * Math.cos(e) * s, life, max: life, size, color: new THREE.Color(color) });
    }
  }

  function update(dt, camera) {
    for (const r of rings) {
      if (!r.m.visible) continue;
      r.t += dt; const k = r.t / r.max;
      if (k >= 1) { r.m.visible = false; continue; }
      r.m.scale.setScalar(0.2 + k * r.size); r.m.material.opacity = 0.85 * (1 - k);
    }
    let n = 0;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life -= dt;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vy -= p.grav * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.flat) { p.vx += Math.sin(p.rx * 2) * dt * 2; p.vy = Math.max(p.vy, -2.2); }
      if (p.y < p.size * 0.5) { p.y = p.size * 0.5; p.vy *= -0.25; p.vx *= 0.7; p.vz *= 0.7; }
      p.rx += dt * 5; p.ry += dt * 4;
    }
    for (const p of parts) {
      const k = Math.min(1, (p.life / p.max) * 2.5);
      dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(p.rx, p.ry, 0);
      if (p.flat) dummy.scale.set(p.size * 1.6, p.size * 0.15, p.size); else dummy.scale.setScalar(p.size * k);
      dummy.updateMatrix();
      mesh.setMatrixAt(n, dummy.matrix); mesh.setColorAt(n, p.color); n++;
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    let m = 0;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.life -= dt;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      s.vy -= 4 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      s.vx *= 1 - dt * 2; s.vz *= 1 - dt * 2;
    }
    for (const s of sparks) {
      const k = s.life / s.max;
      dummy.position.set(s.x, s.y, s.z); dummy.quaternion.copy(camera.quaternion);
      dummy.scale.setScalar(s.size * (0.4 + k));
      dummy.updateMatrix();
      smesh.setMatrixAt(m, dummy.matrix); col.copy(s.color).multiplyScalar(k); smesh.setColorAt(m, col); m++;
    }
    smesh.count = m;
    smesh.instanceMatrix.needsUpdate = true; if (smesh.instanceColor) smesh.instanceColor.needsUpdate = true;
  }

  function clear() { parts.length = 0; sparks.length = 0; }

  return { burst, sparkle, ring, update, clear };
}

function sparkTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.25, 'rgba(255,255,255,0.8)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,255,255,0.9)';
  g.fillRect(30, 4, 4, 56); g.fillRect(4, 30, 56, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
