import * as THREE from '../../assets/three.module.min.js';
import { createComposition } from '../../assets/film_composition.mjs';
import { W, H, SKY, mix, clamp, smooth, mod, noise, rain, valleyZ, buildWatershed } from './watershed.mjs';

const START = 1824, END = 2136;
const EYE = [40.0, 8.5, 14.5], AIM = [42.2, -3.22, 2.25];
const SVG = 'http://www.w3.org/2000/svg';
const FONT = 'WatershedAnnotation006';
const VISIBLE_MUD = 3.525424, HIGH_WATER_BEAT = 8.59322;
const SHORE_FROM = 39.65, SHORE_TO = 47.55;
const shoreV = x => .941 + .018 * Math.sin(2.0 * x) + .009 * Math.cos(4.1 * x);

function overlay(parent) {
  const svg = parent.ownerDocument.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'display:block;width:100%;height:100%;pointer-events:none';
  parent.appendChild(svg);
  return svg;
}
function add(parent, name, attributes, text) {
  const el = parent.ownerDocument.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
  if (text) el.textContent = text;
  parent.appendChild(el);
  return el;
}
function makeNotice(parent) {
  const svg = overlay(parent);
  const group = add(svg, 'g', {transform: 'translate(52 54)', opacity: 0});
  add(group, 'rect', {width: 244, height: 58, rx: 7, fill: '#293a36', 'fill-opacity': .94, stroke: '#efe7cd', 'stroke-opacity': .65});
  add(group, 'path', {d: 'M17 31q6 -6 12 0t12 0 M17 23q6 -6 12 0t12 0', fill: 'none', stroke: '#c1e0dd', 'stroke-width': 2, 'stroke-linecap': 'round'});
  const label = add(group, 'text', {x: 55, y: 38, fill: '#fff0d7', 'font-size': 27, 'letter-spacing': '.8', 'font-family': `${FONT}, Noto Sans CJK SC, Noto Sans SC, sans-serif`}, '下一场大水');
  return {group, label};
}

// Sample the actual river triangles so water, particles and deposits share the same surface.
function surfaceSampler(river) {
  const { geometry } = river.mesh;
  const position = geometry.getAttribute('position'), rise = geometry.getAttribute('riseDelta');
  const stride = 9, end = position.count / stride - 1;
  const target = new THREE.Vector3();
  return (x, v, flood = 0) => {
    let lo = 0, hi = end;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (position.getX(mid * stride + 4) <= x) lo = mid;
      else hi = mid;
    }
    const x0 = position.getX(lo * stride + 4), x1 = position.getX(hi * stride + 4);
    const u = clamp((x - x0) / (x1 - x0));
    const col = Math.min(7, Math.floor(clamp(v) * 8)), q = clamp(v) * 8 - col;
    const a = lo * stride + col, b = a + stride;
    const ids = u + q <= 1 ? [a, b, a + 1] : [b + 1, a + 1, b];
    const weights = u + q <= 1 ? [1 - u - q, u, q] : [u + q - 1, 1 - u, 1 - q];
    target.set(0, 0, 0);
    for (let i = 0; i < 3; i++) {
      const index = ids[i], w = weights[i];
      target.x += (position.getX(index) + rise.getX(index) * flood) * w;
      target.y += (position.getY(index) + rise.getY(index) * flood) * w;
      target.z += (position.getZ(index) + rise.getZ(index) * flood) * w;
    }
    return target;
  };
}

// The band occupies the same shelf reached by the slowing parcels.
function makeDeposit(scene, sample, own) {
  const positions = [], uv = [], indices = [];
  const count = 170;
  for (let i = 0; i <= count; i++) {
    const u = i / count, x = mix(SHORE_FROM, SHORE_TO, u);
    const width = (.046 + .015 * Math.sin(2.95 * x)) * (.55 + .45 * Math.sin(Math.PI * u));
    for (let j = 0; j <= 4; j++) {
      const v = j / 4;
      const p = sample(x, shoreV(x) + width * (v * 2 - 1));
      positions.push(p.x, p.y + .041, p.z);
      uv.push(u, v);
      if (i < count && j < 4) {
        const a = i * 5 + j, b = a + 5;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }
  const geometry = own(new THREE.BufferGeometry());
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  const uniforms = {settled: {value: 0}, scour: {value: 0}, tea: {value: new THREE.Color('#aa8156')}, silt: {value: new THREE.Color('#e6bc85')}};
  const material = own(new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 st; void main(){ st = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `
      uniform float settled, scour;
      uniform vec3 tea, silt;
      varying vec2 st;
      void main(){
        float grain = fract(sin(dot(floor(st*vec2(212.,10.)),vec2(127.1,311.7)))*4375.7);
        float patchWeight = .5 + .5 * sin(st.x*33. + sin(st.x*76.)*.64);
        float feather = 1. - smoothstep(.29, .92, abs(st.y*2.-1.) + .14*patchWeight);
        float ends = smoothstep(0.,.095,st.x) * (1.-smoothstep(.88,1.,st.x));
        float fill = smoothstep(0.,.55,settled*1.25 - .26*patchWeight + .12*grain);
        float erode = 1. - scour*(.64 + .34*patchWeight);
        gl_FragColor = vec4(mix(tea,silt,.36*grain+.55*patchWeight),feather*ends*fill*erode);
        #include <colorspace_fragment>
      }`
  }));
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = 3;
  scene.add(mesh);
  return {mesh, uniforms};
}

const DRIFT = 25, SHELF = 29;
function makeParticles(scene, own) {
  const geometry = own(new THREE.PlaneGeometry(2, 2));
  geometry.rotateX(-Math.PI / 2);
  const material = own(new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {rim: {value: new THREE.Color('#765739')}, body: {value: new THREE.Color('#dbad76')}, light: {value: new THREE.Color('#f0cf9d')}},
    vertexShader: `varying vec2 st; void main(){ st = uv*2.-1.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.); }`,
    fragmentShader: `
      varying vec2 st;
      uniform vec3 rim, body, light;
      void main(){
        float d = length(st * vec2(.94,1.05));
        if(d>.99) discard;
        vec3 c = mix(body,light,.48*(1.-smoothstep(.05,.75,length(st+vec2(.28,.24)))));
        gl_FragColor = vec4(mix(c,rim,smoothstep(.67,.99,d)),1.);
        #include <colorspace_fragment>
      }`
  }));
  const mesh = own(new THREE.InstancedMesh(geometry, material, DRIFT + SHELF));
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}

function stageSediment(state, t, seconds, flood) {
  const { particles, sample, stamp, deposit } = state;
  let count = 0;
  function grain(x, v, size, stretch, lift, wet) {
    if (size < .007) return;
    stamp.position.copy(sample(x, v, wet));
    stamp.position.y += lift;
    stamp.scale.set(size * stretch, 1, size);
    stamp.updateMatrix();
    particles.setMatrixAt(count++, stamp.matrix);
  }
  const appear = smooth(VISIBLE_MUD, 4.22, t);
  for (let i = 0; i < DRIFT; i++) {
    const seed = 14959 + 17 * i;
    const speed = 2.25 + .51 * noise(seed + 1);
    const x = 32.5 + mod(seconds * speed + 24 * noise(seed), 24);
    const split = smooth(36, 40.1, x) * (1 - smooth(44, 49.6, x));
    const branch = i % 4 ? -.28 : .27;
    const v = .5 + branch * split + (.26 - .12 * split) * (noise(seed + 2) - .5);
    const gate = smooth(33, 35.7, x) * (1 - smooth(54.5, 56.3, x));
    const size = (.029 + .022 * noise(seed + 3)) * appear * gate;
    grain(x, v, size, 1.30, .060, flood);
  }
  const reset = smooth(11.72, 12.55, t);
  for (let i = 0; i < SHELF; i++) {
    const seed = 22817 + 19 * i;
    const departure = 3.55 + 2.05 * noise(seed);
    const duration = 2.32 + .88 * noise(seed + 1);
    const progress = clamp((t - departure) / duration);
    const slowApproach = 1 - (1 - progress) ** 2.14;
    const landing = mix(SHORE_FROM + .32, SHORE_TO - .22, (i + .2 + .6 * noise(seed + 2)) / SHELF);
    const restingV = shoreV(landing) + .047 * (noise(seed + 3) - .5);
    const x = landing - (3.5 + 2.15 * noise(seed + 4)) * (1 - slowApproach);
    const v = mix(.65 + .22 * noise(seed + 3), restingV, slowApproach);
    const size = (.037 + .023 * noise(seed + 5)) * smooth(departure, departure + .34, t);
    const pickup = 9.48 + .81 * noise(seed + 6);
    const elapsed = Math.max(0, t - pickup);
    const carried = i % 3 === 0;
    const freed = carried ? smooth(pickup, pickup + .24, t) : 0;
    const buried = smooth(.48, .87, flood);
    grain(x, v, size * (1 - freed * (1 - reset)) * (1 - .94 * buried), 1.04, .062, 0);
    if (carried && t >= pickup) {
      const travel = 2.82 * (elapsed - .35 * (1 - Math.exp(-elapsed / .35)));
      const inCurrent = mix(restingV, .67 + .085 * noise(seed + 7), smooth(0, 1.8, elapsed));
      const releasedSize = size * freed * (1 - smooth(11.18, 12.04, t));
      // Start at the original deposit and rise through the new surface before leaving it.
      grain(landing + travel, inCurrent, releasedSize, 1.3, .069, flood * smooth(0, .28, elapsed));
    }
  }
  particles.count = count;
  particles.instanceMatrix.needsUpdate = true;
  deposit.uniforms.settled.value = smooth(5.83, 8.48, t);
  deposit.uniforms.scour.value = smooth(9.18, 10.27, t) * (1 - reset);
  deposit.mesh.visible = deposit.uniforms.settled.value > 0;
}

let mounted;
export async function mount(root, context) {
  const composition = createComposition(root, {layers: [{id: 'watershed', order: 0}, {id: 'rain', order: 1}, {id: 'notice', order: 2}]});
  try {
    const doc = root.ownerDocument;
    const canvas = doc.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%';
    const gl = canvas.getContext('webgl2', {alpha: false, antialias: true, depth: true, stencil: false});
    if (!gl) throw new Error('The sandbar shot requires WebGL2');
    let renderer;
    composition.own(() => {
      if (renderer) { renderer.dispose(); renderer.forceContextLoss(); }
      else gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    });
    renderer = new THREE.WebGLRenderer({canvas, context: gl, alpha: false, antialias: true});
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    composition.layer('watershed').appendChild(canvas);
    const own = resource => { composition.own(() => resource.dispose()); return resource; };
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(SKY);
    scene.fog = new THREE.Fog(SKY, 58, 125);
    const camera = new THREE.PerspectiveCamera(39, W / H, .2, 140);
    camera.position.set(...EYE);
    camera.lookAt(...AIM);
    camera.updateMatrixWorld();
    scene.add(new THREE.HemisphereLight('#e2e9df', '#7a7768', 2.12));
    const light = new THREE.DirectionalLight('#f6eddb', 1.53);
    light.position.set(-14, 20, -12);
    scene.add(light);
    const {water, river} = buildWatershed(scene, own);
    // Keep the shared river geometry and soften the transverse glints for this close view.
    const material = river.mesh.material;
    const fragment = material.fragmentShader
      .replace('0.15 + ripple * 0.31', '0.16 + ripple * 0.09')
      .replace('(0.51 + 0.30 * fleck)', '(0.13 + 0.16 * fleck)')
      .replace('windows * local * splitAccent * .47', 'windows * local * splitAccent * .34')
      .replace('core * band * relay * tail', 'core * band * relay * tail * .24');
    if (fragment === material.fragmentShader) throw new Error('Expected river shader for the sandbar shot');
    material.fragmentShader = fragment;
    const sample = surfaceSampler(river);
    const deposit = makeDeposit(scene, sample, own);
    const particles = makeParticles(scene, own);
    const rainLayer = overlay(composition.layer('rain'));
    const rainPaths = [['#263e4626', 1.35], ['#e2efee38', 1.05]].map(([stroke, width]) =>
      add(rainLayer, 'path', {fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round'}));
    const notice = makeNotice(composition.layer('notice'));
    const face = new FontFace(FONT, `url(${new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href})`);
    try {
      await face.load();
      doc.fonts.add(face);
      composition.own(() => { doc.fonts.delete(face); });
    } catch { /* Use the same CJK fallback stack as the predecessor. */ }
    await doc.fonts.ready;
    mounted = {composition, renderer, scene, camera, water, river, sample, particles, deposit, stamp: new THREE.Object3D(), rainLayer, rainPaths, notice};
  } catch (error) {
    await composition.dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const state = mounted;
  const frame = Math.max(START, Math.min(END, context.global_frame));
  const t = (frame - START) / 24, seconds = frame / 24;
  const flood = smooth(HIGH_WATER_BEAT + .15, 9.62, t) * (1 - smooth(11.18, 12.18, t));
  const scenario = smooth(HIGH_WATER_BEAT, 8.98, t) * (1 - smooth(11.59, 12.26, t));
  for (const {uniforms} of state.water) uniforms.seconds.value = seconds;
  const river = state.river;
  river.uniforms.splitAccent.value = smooth(.12, 1.76, t);
  river.uniforms.flood.value = flood;
  river.mesh.material.depthWrite = flood > .002;
  stageSediment(state, t, seconds, flood);
  rain(frame).forEach((d, i) => state.rainPaths[i].setAttribute('d', d));
  state.rainLayer.setAttribute('opacity', mix(.13, .067, smooth(5, 13, t)));
  const settling = smooth(5.6, 6.05, t) * (1 - smooth(8.14, 8.57, t));
  const caption = t < HIGH_WATER_BEAT ? '细泥沉积' : '涨水带走细泥';
  if (state.notice.label.textContent !== caption) state.notice.label.textContent = caption;
  state.notice.group.setAttribute('opacity', Math.max(settling, scenario));
  state.renderer.render(state.scene, state.camera);
}

export async function dispose() {
  const state = mounted;
  mounted = undefined;
  if (state) await state.composition.dispose();
}
