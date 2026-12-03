import * as THREE from '../../assets/three.module.min.js';
import { createComposition, resolveAnnotation } from '../../assets/film_composition.mjs';
import { W, H, SKY, num, mix, clamp, smooth, rain, valleyPoint, valleyZ, sampledPath,
  relief, fieldNoise, landPalette, buildRoutes, surveyRoutes, terrainSurface, addRocks,
  grassGeometry, makeWater, makeDivide } from './watershed.mjs';

const START = 1512, END = 1824;
const ENTRY_EYE = [-10, 34, 23], ENTRY_TARGET = [3, 2, -9];
const Y = valleyPoint(10.5);
const CLOSE_EYE = [7.1, 13.25, 11.6], CLOSE_TARGET = [10.5, .30, Y[1]];
const WIDE_EYE = [4, 56, 23], WIDE_TARGET = [10.5, .30, Y[1]];
const BAR = [42, valleyZ(42) + .26];
const FAMILY = 'WatershedAnnotation005';
const SVG = 'http://www.w3.org/2000/svg';

function nearestAlong(route, xz) {
  const point = new THREE.Vector3(xz[0], 0, xz[1]);
  const edge = new THREE.Vector3(), offset = new THREE.Vector3();
  let distance = Infinity, fraction = 0;
  for (let i = 1; i < route.bank.length; i++) {
    const a = route.bank[i - 1], b = route.bank[i];
    edge.subVectors(b, a);
    const t = clamp(offset.subVectors(point, a).dot(edge) / edge.lengthSq());
    const error = offset.addScaledVector(edge, -t).lengthSq();
    if (error < distance) {
      distance = error;
      fraction = (i - 1 + t) / (route.bank.length - 1);
    }
  }
  return fraction * route.length;
}

// Each upstream reach inherits the travel coordinate of its receiving reach.
function network(routes, surveys) {
  const [slope, near, far, joined, farFeeder, nearFeeder, creek] = routes;
  const [rightFlank] = surveys;
  function link(source, receiver, junction) {
    source.travelOffset = (receiver.travelOffset || 0) + nearestAlong(receiver, junction) / receiver.speed
      - source.length / source.speed;
  }
  creek.travelOffset = -nearestAlong(creek, Y) / creek.speed;
  link(nearFeeder, creek, Y);
  link(farFeeder, creek, valleyPoint(-3.8));
  link(rightFlank, creek, valleyPoint(8.6));
  link(joined, creek, valleyPoint(2));
  link(near, joined, [-3.1, 1.15]);
  link(far, joined, [-3.1, 1.15]);
  link(slope, near, [-7.35, 3.85]);

  const newRoutes = [];
  function tributary(name, points, width, speed, receiver) {
    const route = sampledPath(name, points, width, 0, speed);
    route.feather = .82;
    link(route, receiver, points[points.length - 1]);
    newRoutes.push(route);
    return route;
  }
  tributary('nearHead', [[-.8, 14.6], [.65, 12.55], [1.93, 11.35], [3.12, 9.6]], .16, 1.38, nearFeeder);
  tributary('nearTine', [[-.55, 7.4], [1.27, 7.23], [2.47, 6.49], [4.37, 7.04]], .17, 1.34, nearFeeder);
  tributary('farHead', [[-19.3, -12.6], [-16.4, -12.1], [-14.3, -11.45], [-12.11, -11.7], [-10.5, -10.8]], .17, 1.41, farFeeder);
  tributary('farTine', [[-14.7, -7.23], [-12.64, -7.91], [-10.34, -7.6], [-7.72, -6.87]], .18, 1.35, farFeeder);
  tributary('innerHead', [[-5.6, -11.03], [-2.48, -10.33], [.12, -9.1], [2.52, -8.51], [5.08, -7.15]], .20, 1.54, rightFlank);
  const low = tributary('foothill', [[9.1, 14.6], [10.76, 11.37], [11.29, 8.3], [12.73, 5.46], [13.31, 2.85], [14.78, .24], valleyPoint(16.5)], .27, 1.82, creek);
  tributary('foothillTine', [[15.1, 13.9], [14.9, 10.56], [13.92, 8.25], [12.73, 5.46]], .17, 1.44, low);

  const trunk = sampledPath('trunk', Array.from({length: 24}, (_, i) => valleyPoint(20 + i * 2)), 1, 0, creek.speed, true);
  trunk.taper = x => mix(.77, 3.38, smooth(25, 39, x));
  trunk.feather = .45;
  trunk.travelOffset = creek.travelOffset + nearestAlong(creek, valleyPoint(20)) / creek.speed;
  newRoutes.push(trunk);
  return newRoutes;
}

function broadValley(surface) {
  const [west, east, north, south] = surface.bounds;
  function elevation(x, z) {
    if (x >= west && x <= east && z >= north && z <= south) return surface.elevation(x, z);
    const bx = Math.max(west, Math.min(east, x)), bz = Math.max(north, Math.min(south, z));
    const inherited = surface.elevation(bx, bz) + relief(x, z) - relief(bx, bz);
    const distance = Math.abs(z - valleyZ(x));
    const bank = Math.max(0, distance - 3.06);
    const wash = fieldNoise(x * .32, z * .41, 890) - .5;
    const lowland = .95 - .104 * x + .088 * bank + .0022 * bank * bank
      + .19 * wash * smooth(2.6, 4.8, distance);
    return mix(inherited, lowland, smooth(east, east + 4.8, x));
  }
  return {elevation, rectangles: [
    [east, east + 38.08, north, south], [west - 21.28, west, north, south],
    [west - 21.28, east + 38.08, north - 21.28, north],
    [west - 21.28, east + 38.08, south, south + 17.92]
  ]};
}
function extensionMesh(rect, elevation, scene, own) {
  const [x0, x1, z0, z1] = rect;
  const nx = Math.round((x1 - x0) / .28), nz = Math.round((z1 - z0) / .28);
  const positions = [], colors = [], indices = [];
  const shade = landPalette();
  const sand = new THREE.Color('#9b9278');
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      const x = mix(x0, x1, i / nx), z = mix(z0, z1, j / nz);
      const d = Math.abs(z - valleyZ(x));
      positions.push(x, elevation(x, z), z);
      const key = Math.round((x + 34) / .28) + 249 * Math.round((z + 40) / .28);
      const color = shade(x, z, key, .67 * (1 - smooth(2.7, 4.7, d)), 0);
      color.lerp(sand, .72 * smooth(36, 41, x) * (1 - smooth(3, 5.8, d)));
      colors.push(color.r, color.g, color.b);
      if (i < nx && j < nz) {
        const a = j * (nx + 1) + i, c = a + nx + 1;
        indices.push(a, c, a + 1, a + 1, c, c + 1);
      }
    }
  }
  const geometry = own(new THREE.BufferGeometry());
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = own(new THREE.MeshLambertMaterial({vertexColors: true}));
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);
  return mesh;
}

// Fixed sandbar footprint for the following sediment passage. The shallow skirt and
// dry cap are one relief surface. Opaque depth interrupts the river's moving marks.
function makeSandbar(scene, elevation, own) {
  const positions = [], colors = [], indices = [];
  const nx = 38, nz = 14;
  const wet = new THREE.Color('#766e58'), dry = new THREE.Color('#c1aa81');
  const color = new THREE.Color();
  for (let i = 0; i <= nx; i++) {
    const p = i / nx;
    const x = BAR[0] + (p - .5) * 8.4;
    const footprint = .07 + 1.28 * Math.sin(Math.PI * p) ** 1.05;
    const spine = valleyZ(x) + .26 + .25 * Math.sin(2 * Math.PI * p);
    for (let j = 0; j <= nz; j++) {
      const q = 2 * j / nz - 1;
      const z = spine + q * footprint;
      const cap = Math.sin(Math.PI * p) ** .72 * (1 - q * q) ** .86;
      const mottles = fieldNoise(x * 3.7, z * 3.55, 3159);
      const height = -.12 + (.76 + .09 * mottles) * cap;
      positions.push(x, elevation(x, z) + height, z);
      color.copy(wet).lerp(dry, smooth(.11, .62, cap) * (.76 + .24 * mottles));
      colors.push(color.r, color.g, color.b);
      if (i < nx && j < nz) {
        const a = i * (nz + 1) + j, b = a + nz + 1;
        indices.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }
  const geometry = own(new THREE.BufferGeometry());
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, own(new THREE.MeshLambertMaterial({vertexColors: true})));
  scene.add(mesh);
  return mesh;
}

function node(parent, name, attrs = {}) {
  const el = parent.ownerDocument.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  parent.appendChild(el);
  return el;
}
function svgLayer(parent) {
  const svg = node(parent, 'svg', {viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true'});
  svg.style.cssText = 'display:block;width:100%;height:100%;overflow:hidden;pointer-events:none';
  return svg;
}
function makeRain(layer) {
  const svg = svgLayer(layer);
  const paths = [['#263e4626', '1.35'], ['#e2efee38', '1.05']].map(([stroke, width]) =>
    node(svg, 'path', {fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round'}));
  return {svg, paths};
}
function makeLabel(svg, text, dx, dy, anchor) {
  const width = text === '分水岭' ? 106 : 80;
  const g = node(svg, 'g', {opacity: 0});
  const boxX = dx > 0 ? dx : dx - width;
  node(g, 'path', {d: `M0 0L${dx * .53} ${dy}H${dx}`, fill: 'none', stroke: '#fff0cf', 'stroke-width': 1.65});
  node(g, 'circle', {r: 3, fill: '#fff0cf', stroke: '#514b3b', 'stroke-width': .9});
  node(g, 'rect', {x: boxX, y: dy - 22, width, height: 43, rx: 7, fill: '#293a36',
    'fill-opacity': '.94', stroke: '#efe7cd', 'stroke-opacity': '.65'});
  node(g, 'text', {x: boxX + width / 2, y: dy + 8, 'text-anchor': 'middle', 'font-size': 25,
    'letter-spacing': '.8', 'font-family': `${FAMILY}, Noto Sans CJK SC, Noto Sans SC, sans-serif`,
    fill: '#fff0d7'}).textContent = text;
  return {g, anchor};
}
async function loadFont(doc, composition) {
  const face = new FontFace(FAMILY, `url(${new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href})`);
  try {
    await face.load();
    doc.fonts.add(face);
    composition.own(() => {doc.fonts.delete(face);});
  } catch {
    // The same local fallback stack as the preceding shot.
  }
  await doc.fonts.ready;
}

let mounted = null;
export async function mount(root, context) {
  const composition = createComposition(root, {layers: [{id: 'relief', order: 0}, {id: 'rain', order: 1}, {id: 'labels', order: 2}]});
  try {
    const doc = root.ownerDocument;
    const canvas = doc.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%';
    const gl = canvas.getContext('webgl2', {alpha: false, antialias: true, depth: true, stencil: false});
    if (!gl) throw new Error('The drainage network shot requires WebGL2');
    let renderer;
    composition.own(() => {
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
      } else {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
      canvas.remove();
    });
    renderer = new THREE.WebGLRenderer({canvas, context: gl, alpha: false, antialias: true});
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    composition.layer('relief').appendChild(canvas);
    const own = resource => {
      composition.own(() => {resource.dispose();});
      return resource;
    };
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(SKY);
    scene.fog = new THREE.Fog(SKY, 32, 91);
    const camera = new THREE.PerspectiveCamera(39, W / H, .2, 140);
    scene.add(new THREE.HemisphereLight('#e2e9df', '#7a7768', 2.12));
    const light = new THREE.DirectionalLight('#f6eddb', 1.53);
    light.position.set(-14, 20, -12);
    scene.add(light);

    const routes = buildRoutes();
    const surface = terrainSurface(routes);
    const terrain = new THREE.Mesh(own(surface.geometry), own(new THREE.MeshLambertMaterial({vertexColors: true})));
    scene.add(terrain);
    addRocks(scene, routes, surface.elevation, own);
    scene.add(new THREE.Mesh(own(grassGeometry(routes, surface.elevation)), own(new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide}))));
    const survey = surveyRoutes(surface.elevation);
    const extraRoutes = network(routes, survey);
    const floodplain = broadValley(surface);
    const inherited = makeWater(scene, [...routes, ...survey], surface.elevation, own, routes.length);
    // Append new reaches after the inherited material slots to keep all existing seeds.
    const extra = makeWater(scene, extraRoutes, floodplain.elevation, own, 0);
    const extension = floodplain.rectangles.map(rect => extensionMesh(rect, floodplain.elevation, scene, own));
    const sandbar = makeSandbar(scene, floodplain.elevation, own);
    const divide = makeDivide(scene, surface.elevation, own);
    const rainOverlay = makeRain(composition.layer('rain'));
    const labels = svgLayer(composition.layer('labels'));
    const anchor = ([x, z]) => new THREE.Vector3(x, floodplain.elevation(x, z) + .19, z);
    const divideLabel = makeLabel(labels, '分水岭', 29, -23, divide.anchor);
    const tributaryLabel = makeLabel(labels, '支流', -42, 30, anchor([5.25, 4.44]));
    const trunkLabel = makeLabel(labels, '干流', 43, 30, anchor(valleyPoint(28)));
    await loadFont(doc, composition);
    mounted = {composition, renderer, scene, camera, terrain, inherited, extra, extension, sandbar,
      divide, rainOverlay, divideLabel, tributaryLabel, trunkLabel,
      clip: new THREE.Matrix4(), ray: new THREE.Raycaster(), sight: new THREE.Vector3()};
  } catch (error) {
    await composition.dispose();
    throw error;
  }
}

// World-space Y pivot. Its optical position stays fixed during the pullback.
function setCamera(camera, t) {
  const push = smooth(.05, 2.56, t);
  const pull = smooth(6.5, 10.68, t);
  camera.position.set(...ENTRY_EYE.map((p, i) => mix(mix(p, CLOSE_EYE[i], push), WIDE_EYE[i], pull)));
  camera.lookAt(...ENTRY_TARGET.map((p, i) => mix(p, CLOSE_TARGET[i], push)));
  camera.updateMatrixWorld();
  return pull;
}
function stageWater(state, t, seconds, pull) {
  const {scene, inherited, extra} = state;
  const chooseValley = smooth(.35, 3.15, t);
  const arrival = smooth(1.10, 2.85, t);
  const oldSurvey = ['creek', 'farFeeder', 'rightFlank', 'leftRiver', 'leftFlank', 'leftFeeder'];
  const otherBasin = ['leftRiver', 'leftFlank', 'leftFeeder'];
  for (const {route, uniforms} of inherited) {
    const name = route.name;
    const focus = name === 'creek' || name === 'nearFeeder';
    uniforms.seconds.value = seconds;
    uniforms.fogNear.value = scene.fog.near;
    uniforms.fogFar.value = scene.fog.far;
    uniforms.survey.value = oldSurvey.includes(name) ? .56 * (1 - chooseValley) : 0;
    uniforms.lead.value = name === 'creek' ? mix(1, .14, chooseValley) : 0;
    uniforms.relay.value = focus ? mix(.68 * arrival, .69, pull) : otherBasin.includes(name) ? 0 : .57 * pull;
    uniforms.strength.value = (route.isValley ? .99 : .82) * (otherBasin.includes(name) ? mix(1, .53, chooseValley) : 1);
  }
  const reveal = smooth(6.52, 9.42, t);
  for (const {route, mesh, uniforms} of extra) {
    const trunk = route.name === 'trunk';
    const coverage = trunk ? smooth(4.8, 7.75, t) : reveal;
    mesh.visible = coverage > 0;
    uniforms.seconds.value = seconds;
    uniforms.coverage.value = coverage;
    uniforms.fogNear.value = scene.fog.near;
    uniforms.fogFar.value = scene.fog.far;
    uniforms.relay.value = trunk ? .61 : .60;
  }
}

function placeLabel(state, label, opacity, objects) {
  if (opacity <= 0) {
    label.g.setAttribute('opacity', '0');
    return;
  }
  state.sight.subVectors(label.anchor, state.camera.position);
  state.ray.near = .2;
  state.ray.far = state.sight.length() - .025;
  state.ray.set(state.camera.position, state.sight.normalize());
  const visible = state.ray.intersectObjects(objects, false).length === 0;
  const view = resolveAnnotation({anchor: {space: 'world', point: label.anchor.toArray()},
    viewport: {width: W, height: H}, world_to_clip: state.clip.elements,
    visibility: {policy: 'geometry-owner', visible}});
  if (!view.visible) {
    label.g.setAttribute('opacity', '0');
    return;
  }
  const {x, y} = view;
  label.g.setAttribute('transform', `translate(${num(x)} ${num(y)})`);
  label.g.setAttribute('opacity', num(opacity));
}
export async function renderAt(context) {
  const state = mounted;
  const frame = Math.max(START, Math.min(END, context.global_frame));
  const t = (frame - START) / 24;
  const pull = setCamera(state.camera, t);
  state.scene.fog.near = mix(32, 58, pull);
  state.scene.fog.far = mix(91, 125, pull);
  stageWater(state, t, frame / 24, pull);
  const departure = 1 - smooth(.10, 1.22, t);
  state.divide.mesh.visible = departure > 0;
  state.divide.uniforms.opacity.value = departure;
  rain(frame).forEach((d, i) => state.rainOverlay.paths[i].setAttribute('d', d));
  state.rainOverlay.svg.setAttribute('opacity', num(mix(.21, .13, smooth(1.2, 5.0, t))));
  // The closed view excludes the outer terrain tiles before the aerial reveal.
  const map = t >= 4.75;
  state.extension.forEach(mesh => {mesh.visible = map;});
  state.sandbar.visible = map;
  state.scene.updateMatrixWorld(true);
  state.clip.multiplyMatrices(state.camera.projectionMatrix, state.camera.matrixWorldInverse);
  placeLabel(state, state.divideLabel, .72 * departure, [state.terrain]);
  const labelOpacity = smooth(10.68, 11.44, t);
  const occluders = [state.terrain, ...state.extension, state.sandbar];
  placeLabel(state, state.tributaryLabel, labelOpacity, occluders);
  placeLabel(state, state.trunkLabel, labelOpacity, occluders);
  state.renderer.render(state.scene, state.camera);
}
export async function dispose() {
  const state = mounted;
  mounted = null;
  if (state) await state.composition.dispose();
}
