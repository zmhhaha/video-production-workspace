import * as THREE from '../../assets/three.module.min.js';
import { createComposition, resolveAnnotation } from '../../assets/film_composition.mjs';

const W = 1280;
const H = 720;
const START = 1200;
const END = 1512;
const SKY = '#acbebb';
const ROCK = [-5.55, 2.33];
const SPLIT = [-7.35, 3.85];
const REJOIN = [-3.1, 1.15];
const OPEN_EYE = [6.6, 16.3, 22.3];
const OPEN_TARGET = [0, 2.7, -1.2];
const SURVEY_EYE = [-14, 35, 23];
const SURVEY_TARGET = [0, 2.3, -10];
const EXIT_EYE = [-10, 34, 23];
const EXIT_TARGET = [3, 2, -9];
const mod = (a, b) => ((a % b) + b) % b;
const mix = (a, b, p) => a + (b - a) * p;
const clamp = x => Math.max(0, Math.min(1, x));
function smooth(a, b, x) {
  const p = clamp((x - a) / (b - a));
  return p * p * (3 - 2 * p);
}

// Inherited precipitation samples from the same absolute clock.
function noise(key) {
  let n = Math.imul(key ^ 0x5b4a39, 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
const num = x => +x.toFixed(3);
const point = ([x, y]) => `${num(x)} ${num(y)}`;
function rain(frame) {
  const light = [];
  const dark = [];
  for (let i = 0; i < 106; i++) {
    const k = 55021 + i * 9;
    const depth = noise(k + 1);
    const life = 191 + 280 * depth;
    const floor = 110 + 630 * noise(k + 3);
    const y = floor - life + mod(noise(k) * life + frame * (7.1 + 9.5 * depth), life);
    const x = 1370 * noise(k + 2) - .24 * y;
    const len = Math.min(floor - y, 7 + 20 * depth);
    (i % 4 ? light : dark).push(`M${point([x, y])}l${point([-.24 * len, len])}`);
  }
  return [dark.join(''), light.join('')];
}

// Downstream is +X in the inherited right valley.
function valleyZ(x) {
  return -4.4 + .48 * Math.sin((x + 2) * .30) + .25 * Math.sin((x + 2) * .58)
    + .145 * Math.max(0, x - 3) * smooth(3, 9, x);
}
const valleyPoint = x => [x, valleyZ(x)];
const ROCK_INFALL = valleyPoint(2);
const FAR_INFALL = valleyPoint(-3.8);
const NEAR_INFALL = valleyPoint(10.5);

function sampledPath(name, points, width, cut, speed, isValley = false) {
  const path = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)));
  path.arcLengthDivisions = 400;
  const length = path.getLength();
  const bank = path.getSpacedPoints(Math.ceil(length / .33));
  const span = width + 1.15;
  const bounds = [Math.min(...bank.map(p => p.x)) - span, Math.max(...bank.map(p => p.x)) + span,
    Math.min(...bank.map(p => p.z)) - span, Math.max(...bank.map(p => p.z)) + span];
  return { name, path, length, bank, bounds, width, cut, speed, isValley };
}

function buildRoutes() {
  return [
    sampledPath('slope', [[-15, 8.8], [-12.7, 7.2], [-10.8, 6.2], [-9.1, 4.85], SPLIT], .21, .15, 1.48),
    sampledPath('nearFork', [SPLIT, [-6.4, 3.52], [-5.32, 3.37], [-4.25, 2.63], REJOIN], .155, .11, 1.64),
    sampledPath('farFork', [SPLIT, [-6.98, 2.17], [-6.35, 1.33], [-5.27, 1.10], [-4.16, .98], REJOIN], .150, .12, 1.68),
    sampledPath('joined', [REJOIN, [-1.61, .00], [-.28, -1.53], [.66, -2.95], ROCK_INFALL], .29, .20, 1.92),
    sampledPath('farFeeder', [[-12.4, -12.1], [-10.5, -10.8], [-9.0, -8.55], [-7.72, -6.87], [-6.14, -5.65], FAR_INFALL], .20, .14, 1.36),
    sampledPath('nearFeeder', [[3.12, 9.6], [4.37, 7.04], [5.25, 4.44], [6.15, 1.9], [7.6, -.63], [8.45, -2.25], NEAR_INFALL], .205, .14, 1.61),
    sampledPath('creek', Array.from({length: 31}, (_, i) => valleyPoint(-28 + i * 2)), .56, .23, 2.72, true)
  ];
}

function fieldNoise(x, z, seed) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const a = smooth(0, 1, x - ix);
  const b = smooth(0, 1, z - iz);
  const k = ix * 17123 + iz * 613 + seed;
  return mix(mix(noise(k), noise(k + 17123), a), mix(noise(k + 613), noise(k + 17736), a), b);
}

function closestRoute(route, x, z) {
  const [xmin, xmax, zmin, zmax] = route.bounds;
  if (x < xmin || x > xmax || z < zmin || z > zmax) return Infinity;
  let best = Infinity;
  const points = route.bank;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const p = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz));
    const px = x - a.x - p * dx;
    const pz = z - a.z - p * dz;
    best = Math.min(best, px * px + pz * pz);
  }
  return Math.sqrt(best);
}

function relief(x, z) {
  const d = z - valleyZ(x);
  const foot = Math.sqrt(.16 + d * d) - .4;
  const wrinkling = (fieldNoise(x * .29, z * .23, 4671) - .5) * .57
    + (fieldNoise(x * .84, z * .67, 874) - .5) * .18;
  const near = .19 * foot + .0103 * foot * foot;
  const divide = (4.4 + 1.2 * Math.sin(.12 * x + 1))
    * Math.exp(-(((d + 9.3 + 1.1 * Math.sin(.13 * x)) / 4.0) ** 2));
  const back = (5.8 + 2.2 * Math.sin(.17 * x - .9))
    * Math.exp(-(((d + 22 + 1.4 * Math.cos(x * .22)) / 5.6) ** 2));
  const hills = d > 0 ? near : .085 * foot + divide + back;
  return 1.27 - .115 * x + hills + wrinkling * smooth(.45, 4.3, foot)
    + .105 * Math.sin(x * .48 + .34 * z) * smooth(.6, 5, foot);
}

function terrainSurface(routes) {
  // The original height grid and incisions retain their sampling and ordering.
  const nx = 248, nz = 224, x0 = -34, z0 = -40, dx = .28, dz = .28;
  const stride = nx + 1;
  const count = stride * (nz + 1);
  const levels = new Float32Array(count);
  const positions = new Float32Array(3 * count);
  const colors = new Float32Array(3 * count);
  const indices = new Uint32Array(6 * nx * nz);
  const moss = new THREE.Color('#697b60');
  const olive = new THREE.Color('#929276');
  const dark = new THREE.Color('#404e45');
  const earth = new THREE.Color('#837761');
  const wet = new THREE.Color('#354b49');
  const color = new THREE.Color();
  let cursor = 0;
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      const x = x0 + i * dx;
      const z = z0 + j * dz;
      const index = j * stride + i;
      let carve = 0;
      let moisture = 0;
      for (const route of routes) {
        const distance = closestRoute(route, x, z);
        carve = Math.max(carve, route.cut * (1 - smooth(route.width * .62, route.width + .44, distance)));
        moisture = Math.max(moisture, 1 - smooth(route.width * .7, route.width + .56, distance));
      }
      levels[index] = relief(x, z) - carve;
      positions.set([x, levels[index], z], 3 * index);
      const mottles = fieldNoise(x * .46, z * .42, 646);
      const weathering = fieldNoise(x * 1.17, z * 1.36, 1319);
      const broad = fieldNoise(x * .106, z * .13, 7401);
      const contact = 1 - smooth(.58, 1.72, Math.hypot((x - ROCK[0]) * .9, z - ROCK[1]));
      color.copy(moss).lerp(olive, smooth(.38, .82, mottles) * .82)
        .lerp(dark, smooth(.52, .83, broad) * .54)
        .lerp(earth, smooth(.60, .88, weathering) * .48)
        .lerp(wet, Math.max(moisture * .72, contact * .77))
        .multiplyScalar(.91 + .19 * noise(27129 + index));
      color.toArray(colors, 3 * index);
      if (i < nx && j < nz) {
        const a = index;
        const b = a + 1;
        const c = a + stride;
        indices.set([a, c, b, b, c, c + 1], cursor);
        cursor += 6;
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  function elevation(x, z) {
    const u = Math.max(0, Math.min(nx - 1e-6, (x - x0) / dx));
    const v = Math.max(0, Math.min(nz - 1e-6, (z - z0) / dz));
    const i = Math.floor(u);
    const j = Math.floor(v);
    const a = u - i;
    const b = v - j;
    const k = j * stride + i;
    const y00 = levels[k], y10 = levels[k + 1], y01 = levels[k + stride], y11 = levels[k + stride + 1];
    if (a + b <= 1) return y00 + a * (y10 - y00) + b * (y01 - y00);
    return y11 + (1 - a) * (y01 - y11) + (1 - b) * (y10 - y11);
  }
  return { geometry, elevation };
}

function rockGeometry(seed, detail) {
  const geometry = new THREE.IcosahedronGeometry(1, detail);
  const pos = geometry.getAttribute('position');
  const color = new THREE.Color();
  const base = new THREE.Color('#817e70');
  const pale = new THREE.Color('#aaa18a');
  const seam = new THREE.Color('#505954');
  const lichen = new THREE.Color('#7a8461');
  const colors = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const broad = fieldNoise(x * 2.2 + 4, z * 2.8 + .72 * y, seed);
    const fine = fieldNoise(x * 7.6 + y, z * 8.3 - y, seed + 982);
    const scallop = .88 + .22 * broad + .075 * Math.sin(x * 5.1 + z * 3.8);
    const plane = y + .26 * x - .24 * z;
    const bedding = smooth(.79, .97, .5 + .5 * Math.cos(plane * 23 + broad * 2));
    color.copy(base).lerp(pale, smooth(-.35, .72, plane) * (.55 + fine * .29))
      .lerp(seam, bedding * .41).lerp(lichen, smooth(.61, .88, broad) * .65)
      .multiplyScalar(.87 + .23 * fine);
    pos.setXYZ(i, x * scallop + .17 * y, Math.min(.84, y * scallop) + .15 * x, z * scallop - .14 * y);
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function grassGeometry(routes, elevation) {
  const positions = [];
  const colors = [];
  const shades = ['#465f4b', '#597052', '#788569', '#919474', '#393f34'].map(hex => new THREE.Color(hex));
  for (let i = 0; i < 4050; i++) {
    const k = 614091 + i * 19;
    const x = -24 + 52 * noise(k);
    const z = -25 + 43 * noise(k + 1);
    const density = .29 + .71 * fieldNoise(x * .32, z * .44, 5498);
    if (noise(k + 2) > density || Math.hypot(x - ROCK[0], z - ROCK[1]) < 1.34) continue;
    if (routes.some(route => closestRoute(route, x, z) < route.width + .31)) continue;
    const height = (.09 + .25 * noise(k + 3) ** 2) * (z < -8 ? 1.38 : 1);
    const shade = shades[i % shades.length];
    for (let j = 0; j < 5; j++) {
      const angle = (j * 2.4 + noise(k + j + 4) * .95);
      const s = Math.sin(angle), c = Math.cos(angle);
      const bx = x + c * height * .24;
      const bz = z + s * height * .24;
      const by = elevation(bx, bz) - .026;
      const h = height * (.62 + .7 * noise(k + j + 10));
      const bend = h * .7;
      const w = h * .16;
      positions.push(bx - s * w, by, bz + c * w, bx + s * w, by, bz - c * w,
        bx + c * bend, by + h, bz + s * bend);
      for (const tone of [.66, .79, 1.15]) colors.push(shade.r * tone, shade.g * tone, shade.b * tone);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

const waterVertex = `
varying vec2 surface;
varying float viewDepth;
void main() {
  surface = uv;
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  viewDepth = -view.z;
  gl_Position = projectionMatrix * view;
}`;

const waterFragment = `
uniform float seconds;
uniform float front;
uniform float speed;
uniform float strength;
uniform float branchSeed;
uniform float coverage;
uniform float survey;
uniform float lead;
uniform float fogNear;
uniform float fogFar;
uniform vec3 air;
uniform vec3 shaded;
uniform vec3 waterTone;
uniform vec3 litWater;
uniform vec3 skyThread;
varying vec2 surface;
varying float viewDepth;
void main() {
  float along = surface.x;
  float across = surface.y;
  if (along > front || front <= 0.0) discard;
  float tail = smoothstep(0.0, 0.55, front - along) * smoothstep(0.0, 0.61, along);
  float edge = pow(abs(across * 2.0 - 1.0), 3.3);
  float strip = floor(across * 3.0);
  float phase = (along - speed * seconds) * (0.89 + strip * 0.12) + strip * 0.31 + branchSeed;
  float period = floor(phase);
  float span = fract(phase);
  float fleck = 0.5 + 0.5 * sin(period * 7.3 + 2.9 * strip);
  float dash = smoothstep(0.14, 0.25, span) * (1.0 - smoothstep(0.40 + 0.10 * fleck, 0.55 + 0.1 * fleck, span));
  float rail = 0.18 + 0.63 * (1.0 - smoothstep(0.06, 0.31, abs(fract(across * 3.0) - 0.5)));
  float ripple = 0.5 + 0.5 * sin(6.2 * (along - seconds * speed * 0.58) + across * 8.0);
  vec3 body = mix(waterTone, litWater, 0.15 + ripple * 0.31);
  vec3 color = mix(shaded, body, (1.0 - edge * 0.76) * tail * mix(0.58, 1.0, strength));
  color = mix(color, skyThread, dash * rail * (1.0 - edge) * tail * strength * (0.51 + 0.30 * fleck));
  float ribbonCenter = 1.0 - smoothstep(.08, .48, abs(across - .5));
  float course = fract((along - seconds * speed) / 2.55 + branchSeed);
  float stroke = smoothstep(.12, .19, course) * (1.0 - smoothstep(.54, .61, course));
  float thread = ribbonCenter * stroke * tail;
  color = mix(color, skyThread, thread * (.50 * survey + .30 * lead * smoothstep(26., 44., along)));
  color = mix(color, air, smoothstep(fogNear, fogFar, viewDepth));
  gl_FragColor = vec4(color, coverage);
  #include <colorspace_fragment>
}`;

function ribbonGeometry(route, elevation, order) {
  const strips = 8;
  const count = Math.ceil(route.length * 22);
  const pos = [], uv = [], triangles = [];
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const p = route.path.getPointAt(u);
    const dir = route.path.getTangentAt(u);
    const dist = u * route.length;
    const irregular = 1.0 + .107 * Math.sin(dist * 2.4 + order) + .066 * Math.cos(dist * 5.3);
    const taper = route.isValley ? mix(.60, 1.45, smooth(-10, 18, p.x)) : mix(.53, 1, smooth(0, .32, u));
    for (let j = 0; j <= strips; j++) {
      const v = j / strips;
      const offset = (v * 2 - 1) * route.width * taper * irregular;
      const x = p.x - dir.z * offset;
      const z = p.z + dir.x * offset;
      pos.push(x, elevation(x, z) + .034 + order * .006, z);
      uv.push(dist, v);
      if (i < count && j < strips) {
        const a = i * (strips + 1) + j;
        const b = a + strips + 1;
        triangles.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(triangles);
  return geometry;
}

function makeWater(scene, routes, elevation, own, firstNew) {
  return routes.map((route, i) => {
    const added = i >= firstNew;
    const uniforms = {
      seconds: {value: 0}, front: {value: 0}, speed: {value: route.speed},
      strength: {value: 1}, branchSeed: {value: 0.17 + .37 * i},
      coverage: {value: added ? 0 : 1}, survey: {value: 0}, lead: {value: 0},
      fogNear: {value: 22}, fogFar: {value: 70},
      air: {value: new THREE.Color(SKY)},
      shaded: {value: new THREE.Color(route.isValley ? '#385765' : '#394e4c')},
      waterTone: {value: new THREE.Color(route.isValley ? '#4e707e' : '#567783')},
      litWater: {value: new THREE.Color(route.isValley ? '#73929a' : '#76969c')},
      skyThread: {value: new THREE.Color('#d8ebdf')}
    };
    const mesh = new THREE.Mesh(own(ribbonGeometry(route, elevation, i)), own(new THREE.ShaderMaterial({
      vertexShader: waterVertex, fragmentShader: waterFragment, side: THREE.DoubleSide, uniforms,
      transparent: added, depthWrite: !added
    })));
    if (added) mesh.renderOrder = route.isValley ? 2 : 1;
    scene.add(mesh);
    return {route, mesh, uniforms, added};
  });
}

function addRocks(scene, routes, elevation, own) {
  const finish = own(new THREE.MeshLambertMaterial({vertexColors: true, flatShading: true}));
  const rock = new THREE.Mesh(own(rockGeometry(7289, 3)), finish);
  rock.scale.set(1.22, .97, .87);
  rock.rotation.y = -.28;
  rock.position.set(ROCK[0], elevation(...ROCK) + .51, ROCK[1]);
  scene.add(rock);

  const shingle = own(rockGeometry(8692, 1));
  const stones = new THREE.InstancedMesh(shingle, finish, 245);
  own(stones);
  const transform = new THREE.Object3D();
  let count = 0;
  for (let i = 0; i < 410 && count < 245; i++) {
    const k = 94036 + i * 9;
    const x = -22 + 46 * noise(k);
    const z = -17 + 31 * noise(k + 1);
    if (routes.some(route => closestRoute(route, x, z) < route.width + .29)) continue;
    const size = .052 + .38 * noise(k + 2) ** 3.3;
    transform.position.set(x, elevation(x, z) + size * .22, z);
    transform.scale.set(size * 1.3, size * .68, size);
    transform.rotation.set(.12, noise(k + 3) * 6.283, -.08);
    transform.updateMatrix();
    stones.setMatrixAt(count++, transform.matrix);
  }
  stones.count = count;
  stones.instanceMatrix.needsUpdate = true;
  scene.add(stones);
}

function makeRain(svgLayer) {
  const doc = svgLayer.ownerDocument;
  const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'display:block;width:100%;height:100%;overflow:hidden;pointer-events:none';
  const inks = [['#263e4626', '1.35'], ['#e2efee38', '1.05']];
  const paths = inks.map(([color, width]) => {
    const path = doc.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', width);
    path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);
    return path;
  });
  svgLayer.appendChild(svg);
  return {svg, paths};
}

// Sample each cross-section for the actual high point and the far trough.
function crestZ(x, elevation) {
  const center = valleyZ(x) - 9.3 - 1.1 * Math.sin(.13 * x);
  let best = center;
  let highest = -Infinity;
  for (let j = -14; j <= 14; j++) {
    const z = center + j * .10;
    const y = elevation(x, z);
    if (y > highest) { highest = y; best = z; }
  }
  return best;
}

function farBedZ(x) {
  // A low-frequency bed trace avoids steering the river around every small turf bump.
  let best = valleyZ(x) - 15;
  let lowest = Infinity;
  for (let j = 0; j <= 28; j++) {
    const z = valleyZ(x) - 17.6 + j * .16;
    const y = (relief(x - 1.1, z) + 2 * relief(x, z) + relief(x + 1.1, z)) / 4;
    if (y < lowest) { lowest = y; best = z; }
  }
  return best;
}

function surveyRoutes(elevation) {
  const farPoints = [-23, -20, -17, -14, -11, -8, -5, -2, 1, 4, 7, 10, 13, 16, 19, 22, 26, 31]
    .map(x => [x, farBedZ(x)]);
  const route = sampledPath('leftRiver', farPoints, .48, 0, 2.34, true);
  const leftWater = x => {
    const point = route.path.getPointAt(clamp((x + 23) / 54));
    return [point.x, point.z];
  };
  return [
    sampledPath('rightFlank', [[.8, crestZ(.8, elevation) + .8], [2.1, -12.15],
      [3.15, -10.75], [3.7, -9.0], [5.08, -7.15], [6.4, -5.12], valleyPoint(8.6)], .24, 0, 1.74),
    sampledPath('leftFlank', [[-3.4, crestZ(-3.4, elevation) - .86], [-2.52, -15.3],
      [-1.9, -16.45], [-.6, -17.35], leftWater(1.5)], .25, 0, 1.68),
    sampledPath('leftFeeder', [[-12, crestZ(-12, elevation) - .9], [-11.25, -14.86],
      [-10.8, -16.5], [-9.05, -17.7], leftWater(-6.8)], .17, 0, 1.45),
    route
  ];
}

function makeDivide(scene, elevation, own) {
  const profile = Array.from({length: 61}, (_, i) => {
    const x = -17 + i * .5;
    return [x, crestZ(x, elevation)];
  });
  const route = sampledPath('divide', profile, .137, 0, 0);
  const uniforms = {
    length: {value: route.length},
    reach: {value: 0},
    ink: {value: new THREE.Color('#fff0cf')},
    shadow: {value: new THREE.Color('#514b3b')}
  };
  const mesh = new THREE.Mesh(own(ribbonGeometry(route, elevation, 10)), own(new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms,
    vertexShader: waterVertex,
    fragmentShader: `
      uniform float length;
      uniform float reach;
      uniform vec3 ink;
      uniform vec3 shadow;
      varying vec2 surface;
      void main() {
        float u = surface.x / length;
        float edge = abs(surface.y * 2.0 - 1.0);
        float growth = 1.0 - smoothstep(reach - .035, reach, abs(u - .5));
        float feather = 1.0 - smoothstep(.78, 1.0, edge);
        float ends = smoothstep(0.0, .052, u) * (1.0 - smoothstep(.94, 1.0, u));
        vec3 color = mix(ink, shadow, smoothstep(.50, .82, edge) * .69);
        gl_FragColor = vec4(color, feather * ends * growth * .96);
        #include <colorspace_fragment>
      }`
  })));
  mesh.renderOrder = 3;
  scene.add(mesh);
  const anchorXZ = route.path.getPointAt(.51);
  const anchor = new THREE.Vector3(anchorXZ.x, elevation(anchorXZ.x, anchorXZ.z) + .11, anchorXZ.z);
  return {mesh, uniforms, anchor};
}

async function makeLabel(layer, ownCleanup) {
  const doc = layer.ownerDocument;
  const family = 'WatershedAnnotation004';
  const face = new FontFace(family, `url(${new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href})`);
  try {
    await face.load();
    doc.fonts.add(face);
    ownCleanup(() => { doc.fonts.delete(face); });
  } catch {
    // Keep the local CJK fallback stack when this browser cannot decode a TTC.
  }
  const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.style.cssText = 'display:block;width:100%;height:100%;pointer-events:none';
  const group = doc.createElementNS(svg.namespaceURI, 'g');
  group.setAttribute('opacity', '0');
  const append = (tag, attrs) => {
    const el = doc.createElementNS(svg.namespaceURI, tag);
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    group.appendChild(el);
    return el;
  };
  append('path', {d: 'M0 0L15 -23H29', fill: 'none', stroke: '#fff0cf', 'stroke-width': 1.65});
  append('circle', {r: 3, fill: '#fff0cf', stroke: '#514b3b', 'stroke-width': .9});
  append('rect', {x: 28, y: -45, width: 106, height: 43, rx: 7, fill: '#293a36', 'fill-opacity': '.94', stroke: '#efe7cd', 'stroke-opacity': '.65'});
  const label = append('text', {x: 81, y: -15, 'text-anchor': 'middle', 'font-size': 25,
    'letter-spacing': '.8', 'font-family': `${family}, Noto Sans CJK SC, Noto Sans SC, sans-serif`, fill: '#fff0d7'});
  label.textContent = '分水岭';
  svg.appendChild(group);
  layer.appendChild(svg);
  await doc.fonts.ready;
  return group;
}

let mounted = null;

export async function mount(root, context) {
  const composition = createComposition(root, {layers: [{id: 'relief', order: 0}, {id: 'rain', order: 1}, {id: 'label', order: 2}]});
  try {
    const canvas = root.ownerDocument.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%';
    const gl = canvas.getContext('webgl2', {alpha: false, antialias: true, depth: true, stencil: false});
    if (!gl) throw new Error('The watershed shot requires WebGL2');
    let renderer;
    composition.own(() => {
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
      } else {
        const lose = gl.getExtension('WEBGL_lose_context');
        if (lose) lose.loseContext();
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
    scene.fog = new THREE.Fog(SKY, 22, 70);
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
    const grass = new THREE.Mesh(own(grassGeometry(routes, surface.elevation)), own(new THREE.MeshLambertMaterial({
      vertexColors: true, side: THREE.DoubleSide
    })));
    scene.add(grass);
    const water = makeWater(scene, [...routes, ...surveyRoutes(surface.elevation)], surface.elevation, own, routes.length);
    const divide = makeDivide(scene, surface.elevation, own);
    const rainOverlay = makeRain(composition.layer('rain'));
    const label = await makeLabel(composition.layer('label'), fn => composition.own(fn));
    mounted = {composition, renderer, scene, camera, terrain, water, divide, rainOverlay, label,
      ray: new THREE.Raycaster(), clipMatrix: new THREE.Matrix4(), sight: new THREE.Vector3()};
  } catch (error) {
    await composition.dispose();
    throw error;
  }
}

function setCamera(camera, t) {
  // The eye lifts first with the same rock and right outlet still in view.
  const lift = smooth(.12, 3.72, t);
  const drift = smooth(.55, 4.3, t);
  const follow = smooth(9.474576, 12.48, t);
  camera.position.set(...OPEN_EYE.map((p, i) => mix(mix(p, SURVEY_EYE[i], i === 1 ? lift : drift), EXIT_EYE[i], follow)));
  camera.lookAt(...OPEN_TARGET.map((p, i) => mix(mix(p, SURVEY_TARGET[i], drift), EXIT_TARGET[i], follow)));
  camera.updateMatrixWorld();
}

function stageWater(water, t, seconds, fog) {
  // Let the two flanks run concurrently around the second speech beat.
  const revealed = smooth(1.48, 2.72, t);
  const flow = smooth(1.762712, 4.9, t);
  const follow = smooth(9.474576, 11.92, t);
  for (const {route, mesh, uniforms, added} of water) {
    mesh.visible = !added || revealed > 0;
    uniforms.front.value = route.length + .56;
    uniforms.seconds.value = seconds;
    uniforms.strength.value = route.isValley ? .99 : .82;
    uniforms.coverage.value = added ? revealed : 1;
    uniforms.fogNear.value = fog.near;
    uniforms.fogFar.value = fog.far;
    uniforms.survey.value = (added || route.name === 'creek' || route.name === 'farFeeder') ? flow * (1 - .44 * follow) : 0;
    uniforms.lead.value = route.name === 'creek' ? follow : 0;
  }
}

function stageDivide(state, t) {
  // The ridge stripe acquires its name after both exits have been visible.
  const {camera, divide, terrain, label, ray, clipMatrix, sight} = state;
  const reach = smooth(5.728814, 7.94, t);
  divide.mesh.visible = reach > 0;
  divide.uniforms.reach.value = .54 * reach;
  const opacity = smooth(8.12, 8.65, t) * (1 - .28 * smooth(9.6, 11.5, t));
  if (!opacity) {
    label.setAttribute('opacity', '0');
    return;
  }
  sight.subVectors(divide.anchor, camera.position);
  ray.near = .2;
  ray.far = sight.length() - .025;
  ray.set(camera.position, sight.normalize());
  const visible = ray.intersectObject(terrain, false).length === 0;
  clipMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const annotation = resolveAnnotation({
    anchor: {space: 'world', point: divide.anchor.toArray()},
    viewport: {width: W, height: H}, world_to_clip: clipMatrix.elements,
    visibility: {policy: 'geometry-owner', visible}
  });
  if (!annotation.visible) {
    label.setAttribute('opacity', '0');
    return;
  }
  const {x, y} = annotation;
  label.setAttribute('transform', `translate(${num(x)} ${num(y)})`);
  label.setAttribute('opacity', num(opacity));
}

export async function renderAt(context) {
  const {renderer, scene, camera, water, rainOverlay} = mounted;
  const frame = Math.max(START, Math.min(END, context.global_frame));
  const t = (frame - START) / 24;
  setCamera(camera, t);
  const clearing = smooth(.85, 5.05, t);
  scene.fog.near = mix(22, 32, clearing);
  scene.fog.far = mix(70, 91, clearing);
  stageWater(water, t, frame / 24, scene.fog);
  rain(frame).forEach((d, i) => rainOverlay.paths[i].setAttribute('d', d));
  rainOverlay.svg.setAttribute('opacity', num(mix(.54, .21, smooth(.72, 11.8, t))));
  scene.updateMatrixWorld(true);
  stageDivide(mounted, t);
  renderer.render(scene, camera);
}

export async function dispose() {
  const owned = mounted;
  mounted = null;
  if (owned) await owned.composition.dispose();
}
