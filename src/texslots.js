// Texture slots: each named slot starts with a procedural placeholder and is swapped for a real image
// from tex/<name>.(png|jpg|webp) when one exists (listed in tex/manifest.json, written by tools/build.js).
// The placeholder's THREE.Texture object is kept and only its image is replaced, so materials need no rewiring.
// dispose() first so the GPU texture is reallocated at the new image size.
import * as THREE from 'three';

const slots = new Map(); // name -> [textures]
let files = null;
const off = /[?&]tex=0/.test(location.search);

fetch('tex/manifest.json').then((r) => (r.ok ? r.json() : [])).catch(() => []).then((list) => {
  files = new Map();
  for (const f of list) files.set(f.replace(/\.[^.]+$/, ''), f);
  for (const name of slots.keys()) load(name);
});

function load(name) {
  if (off || !files || !files.has(name)) return;
  const img = new Image();
  img.onload = () => {
    for (const t of slots.get(name)) { t.dispose(); t.image = img; t.needsUpdate = true; if (t.userData.onImage) t.userData.onImage(img); }
  };
  img.src = 'tex/' + files.get(name);
}

export function slot(name, tex) {
  if (!slots.has(name)) slots.set(name, []);
  slots.get(name).push(tex);
  if (files) load(name);
  return tex;
}
export function hasImage(name) { return !!(files && files.has(name)) && !off; }
export const texSlotNames = () => [...slots.keys()];
void THREE;
