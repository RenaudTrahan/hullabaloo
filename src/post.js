// Post-processing: optional bloom, then color grading (saturation, contrast, shadow/highlight tint) and a vignette.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    saturation: { value: 1.0 },
    contrast: { value: 1.0 },
    brightness: { value: 0.0 },
    shadowTint: { value: new THREE.Color(0, 0, 0) },
    highTint: { value: new THREE.Color(0, 0, 0) },
    vignette: { value: 0.0 },
    aspect: { value: 1.0 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float saturation; uniform float contrast; uniform float brightness;
    uniform vec3 shadowTint; uniform vec3 highTint; uniform float vignette; uniform float aspect;
    varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = c.rgb;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, saturation);
      col = (col - 0.5) * contrast + 0.5 + brightness;
      col += shadowTint * (1.0 - smoothstep(0.0, 0.55, l));
      col += highTint * smoothstep(0.55, 1.0, l);
      vec2 d = (vUv - 0.5) * vec2(aspect, 1.0);
      col *= 1.0 - vignette * smoothstep(0.35, 1.05, length(d) * 1.25);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`,
};

export function createPost(renderer, scene, camera, opts = {}) {
  // multisampled target so post-processing keeps antialiasing (and alpha-to-coverage on foliage)
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: opts.samples ?? 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.4, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  let enabled = opts.enabled !== false;

  function set(p = {}) {
    if (p.bloom != null) { bloom.strength = p.bloom; bloom.enabled = p.bloom > 0; }
    if (p.bloomRadius != null) bloom.radius = p.bloomRadius;
    if (p.bloomThreshold != null) bloom.threshold = p.bloomThreshold;
    const u = grade.uniforms;
    if (p.saturation != null) u.saturation.value = p.saturation;
    if (p.contrast != null) u.contrast.value = p.contrast;
    if (p.brightness != null) u.brightness.value = p.brightness;
    if (p.shadowTint != null) u.shadowTint.value.setRGB(...p.shadowTint); // raw display-space RGB, no conversion
    if (p.highTint != null) u.highTint.value.setRGB(...p.highTint);
    if (p.vignette != null) u.vignette.value = p.vignette;
  }
  function setSize(w, h) {
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    grade.uniforms.aspect.value = w / h;
  }
  function render() { if (enabled) composer.render(); else renderer.render(scene, camera); }
  return { set, setSize, render, setEnabled(v) { enabled = v; }, bloom, grade };
}
