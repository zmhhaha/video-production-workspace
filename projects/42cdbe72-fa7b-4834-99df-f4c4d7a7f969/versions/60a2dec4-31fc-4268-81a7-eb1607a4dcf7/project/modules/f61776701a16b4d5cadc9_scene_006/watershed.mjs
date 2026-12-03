import * as THREE from '../../assets/three.module.min.js';

// Carry over the terrain fields, grids, river order, island and water clock from the aerial view.
export const W = 1280, H = 720, SKY = '#acbebb';
const ROCK = [-5.55, 2.33], SPLIT = [-7.35, 3.85], REJOIN = [-3.1, 1.15];
const BAR_X = 42;
export const mod = (a, b) => ((a % b) + b) % b;
export const mix = (a, b, p) => a + (b - a) * p;
export const clamp = x => Math.max(0, Math.min(1, x));
export function smooth(a, b, x) {
  const p = clamp((x - a) / (b - a));
  return p * p * (3 - 2 * p);
}
export function noise(key) {
  let n = Math.imul(key ^ 0x5b4a39, 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
export function rain(frame) {
  const light = [], dark = [];
  const point = (x, y) => `${+x.toFixed(3)} ${+y.toFixed(3)}`;
  for (let i = 0; i < 106; i++) {
    const k = 55021 + i * 9;
    const depth = noise(k + 1);
    const life = 191 + 280 * depth;
    const floor = 110 + 630 * noise(k + 3);
    const y = floor - life + mod(noise(k) * life + frame * (7.1 + 9.5 * depth), life);
    const x = 1370 * noise(k + 2) - .24 * y;
    const len = Math.min(floor - y, 7 + 20 * depth);
    (i % 4 ? light : dark).push(`M${point(x, y)}l${point(-.24 * len, len)}`);
  }
  return [dark.join(''), light.join('')];
}
export function valleyZ(x) {
  return -4.4 + .48 * Math.sin((x + 2) * .30) + .25 * Math.sin((x + 2) * .58)
    + .145 * Math.max(0, x - 3) * smooth(3, 9, x);
}
const valleyPoint = x => [x, valleyZ(x)];
function sampledPath(name, points, width, cut, speed, isValley = false) {
  const path = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)));
  path.arcLengthDivisions = 400;
  const length = path.getLength();
  const bank = path.getSpacedPoints(Math.ceil(length / .33));
  const span = width + 1.15;
  const bounds = [Math.min(...bank.map(p => p.x)) - span, Math.max(...bank.map(p => p.x)) + span,
    Math.min(...bank.map(p => p.z)) - span, Math.max(...bank.map(p => p.z)) + span];
  return {name, path, length, bank, bounds, width, cut, speed, isValley};
}
function buildRoutes() {
  return [
    sampledPath('slope', [[-15, 8.8], [-12.7, 7.2], [-10.8, 6.2], [-9.1, 4.85], SPLIT], .21, .15, 1.48),
    sampledPath('nearFork', [SPLIT, [-6.4, 3.52], [-5.32, 3.37], [-4.25, 2.63], REJOIN], .155, .11, 1.64),
    sampledPath('farFork', [SPLIT, [-6.98, 2.17], [-6.35, 1.33], [-5.27, 1.10], [-4.16, .98], REJOIN], .150, .12, 1.68),
    sampledPath('joined', [REJOIN, [-1.61, .00], [-.28, -1.53], [.66, -2.95], valleyPoint(2)], .29, .20, 1.92),
    sampledPath('farFeeder', [[-12.4, -12.1], [-10.5, -10.8], [-9.0, -8.55], [-7.72, -6.87], [-6.14, -5.65], valleyPoint(-3.8)], .20, .14, 1.36),
    sampledPath('nearFeeder', [[3.12, 9.6], [4.37, 7.04], [5.25, 4.44], [6.15, 1.9], [7.6, -.63], [8.45, -2.25], valleyPoint(10.5)], .205, .14, 1.61),
    sampledPath('creek', Array.from({length: 31}, (_, i) => valleyPoint(-28 + i * 2)), .56, .23, 2.72, true)
  ];
}
function fieldNoise(x, z, seed) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const a = smooth(0, 1, x - ix), b = smooth(0, 1, z - iz);
  const k = ix * 17123 + iz * 613 + seed;
  return mix(mix(noise(k), noise(k + 17123), a), mix(noise(k + 613), noise(k + 17736), a), b);
}
function closestRoute(route, x, z) {
  const [xmin, xmax, zmin, zmax] = route.bounds;
  if (x < xmin || x > xmax || z < zmin || z > zmax) return Infinity;
  let best = Infinity;
  for (let i = 1; i < route.bank.length; i++) {
    const a = route.bank[i - 1], b = route.bank[i];
    const dx = b.x - a.x, dz = b.z - a.z;
    const p = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz));
    best = Math.min(best, (x - a.x - p * dx) ** 2 + (z - a.z - p * dz) ** 2);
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
  return 1.27 - .115 * x + (d > 0 ? near : .085 * foot + divide + back)
    + wrinkling * smooth(.45, 4.3, foot) + .105 * Math.sin(x * .48 + .34 * z) * smooth(.6, 5, foot);
}
function landPalette() {
  const moss = new THREE.Color('#697b60'), olive = new THREE.Color('#929276');
  const dark = new THREE.Color('#404e45'), earth = new THREE.Color('#837761');
  const wet = new THREE.Color('#354b49'), color = new THREE.Color();
  return (x, z, index, moisture, contact) => {
    const mottles = fieldNoise(x * .46, z * .42, 646);
    const weathering = fieldNoise(x * 1.17, z * 1.36, 1319);
    const broad = fieldNoise(x * .106, z * .13, 7401);
    return color.copy(moss).lerp(olive, smooth(.38, .82, mottles) * .82)
      .lerp(dark, smooth(.52, .83, broad) * .54)
      .lerp(earth, smooth(.60, .88, weathering) * .48)
      .lerp(wet, Math.max(moisture * .72, contact * .77))
      .multiplyScalar(.91 + .19 * noise(27129 + index));
  };
}
function terrainSurface(routes) {
  const nx = 248, nz = 224, x0 = -34, z0 = -40, dx = .28, dz = .28;
  const stride = nx + 1, count = stride * (nz + 1);
  const levels = new Float32Array(count);
  const positions = new Float32Array(3 * count), colors = new Float32Array(3 * count);
  const indices = new Uint32Array(6 * nx * nz);
  const colorAt = landPalette();
  let cursor = 0;
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      const x = x0 + i * dx, z = z0 + j * dz, index = j * stride + i;
      let carve = 0, moisture = 0;
      for (const route of routes) {
        const distance = closestRoute(route, x, z);
        carve = Math.max(carve, route.cut * (1 - smooth(route.width * .62, route.width + .44, distance)));
        moisture = Math.max(moisture, 1 - smooth(route.width * .7, route.width + .56, distance));
      }
      levels[index] = relief(x, z) - carve;
      positions.set([x, levels[index], z], 3 * index);
      const contact = 1 - smooth(.58, 1.72, Math.hypot((x - ROCK[0]) * .9, z - ROCK[1]));
      colorAt(x, z, index, moisture, contact).toArray(colors, 3 * index);
      if (i < nx && j < nz) {
        const a = index, b = a + 1, c = a + stride;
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
  const bounds = [x0, x0 + nx * dx, z0, z0 + nz * dz];
  function elevation(x, z) {
    const u = Math.max(0, Math.min(nx - 1e-6, (x - x0) / dx));
    const v = Math.max(0, Math.min(nz - 1e-6, (z - z0) / dz));
    const i = Math.floor(u), j = Math.floor(v);
    const a = u - i, b = v - j, k = j * stride + i;
    const y00 = levels[k], y10 = levels[k + 1], y01 = levels[k + stride], y11 = levels[k + stride + 1];
    if (a + b <= 1) return y00 + a * (y10 - y00) + b * (y01 - y00);
    return y11 + (1 - a) * (y01 - y11) + (1 - b) * (y10 - y11);
  }
  return {geometry, elevation, bounds};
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
function coloredGeometry(positions, colors, indices) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  if (indices) geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
function extensionMesh(rect, elevation, scene, own, material) {
  const [x0, x1, z0, z1] = rect;
  const nx = Math.round((x1 - x0) / .28), nz = Math.round((z1 - z0) / .28);
  const positions = [], colors = [], indices = [];
  const shade = landPalette(), sand = new THREE.Color('#9b9278');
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
  scene.add(new THREE.Mesh(own(coloredGeometry(positions, colors, indices)), material));
}

// The opaque skirt and cap interrupt water and sediment in the same depth buffer.
function makeSandbar(scene, elevation, own, material) {
  const positions = [], colors = [], indices = [];
  const nx = 38, nz = 14;
  const wet = new THREE.Color('#766e58'), dry = new THREE.Color('#c1aa81');
  const color = new THREE.Color();
  for (let i = 0; i <= nx; i++) {
    const p = i / nx;
    const x = BAR_X + (p - .5) * 8.4;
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
  scene.add(new THREE.Mesh(own(coloredGeometry(positions, colors, indices)), material));
}

function rockGeometry(seed, detail) {
  const geometry = new THREE.IcosahedronGeometry(1, detail);
  const pos = geometry.getAttribute('position');
  const color = new THREE.Color(), base = new THREE.Color('#817e70');
  const pale = new THREE.Color('#aaa18a'), seam = new THREE.Color('#505954'), lichen = new THREE.Color('#7a8461');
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
function addRocks(scene, routes, elevation, own) {
  const finish = own(new THREE.MeshLambertMaterial({vertexColors: true, flatShading: true}));
  const rock = new THREE.Mesh(own(rockGeometry(7289, 3)), finish);
  rock.scale.set(1.22, .97, .87);
  rock.rotation.y = -.28;
  rock.position.set(ROCK[0], elevation(...ROCK) + .51, ROCK[1]);
  scene.add(rock);
  const shingle = own(rockGeometry(8692, 1));
  const stones = own(new THREE.InstancedMesh(shingle, finish, 245));
  const transform = new THREE.Object3D();
  let count = 0;
  for (let i = 0; i < 410 && count < 245; i++) {
    const k = 94036 + i * 9;
    const x = -22 + 46 * noise(k), z = -17 + 31 * noise(k + 1);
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
function grassGeometry(routes, elevation) {
  const positions = [], colors = [];
  const shades = ['#465f4b', '#597052', '#788569', '#919474', '#393f34'].map(hex => new THREE.Color(hex));
  for (let i = 0; i < 4050; i++) {
    const k = 614091 + i * 19;
    const x = -24 + 52 * noise(k), z = -25 + 43 * noise(k + 1);
    const density = .29 + .71 * fieldNoise(x * .32, z * .44, 5498);
    if (noise(k + 2) > density || Math.hypot(x - ROCK[0], z - ROCK[1]) < 1.34) continue;
    if (routes.some(route => closestRoute(route, x, z) < route.width + .31)) continue;
    const height = (.09 + .25 * noise(k + 3) ** 2) * (z < -8 ? 1.38 : 1);
    const shade = shades[i % shades.length];
    for (let j = 0; j < 5; j++) {
      const angle = j * 2.4 + noise(k + j + 4) * .95;
      const s = Math.sin(angle), c = Math.cos(angle);
      const bx = x + c * height * .24, bz = z + s * height * .24;
      const by = elevation(bx, bz) - .026;
      const h = height * (.62 + .7 * noise(k + j + 10));
      const bend = h * .7, w = h * .16;
      positions.push(bx - s * w, by, bz + c * w, bx + s * w, by, bz - c * w,
        bx + c * bend, by + h, bz + s * bend);
      for (const tone of [.66, .79, 1.15]) colors.push(shade.r * tone, shade.g * tone, shade.b * tone);
    }
  }
  return coloredGeometry(positions, colors);
}
function crestZ(x, elevation) {
  const center = valleyZ(x) - 9.3 - 1.1 * Math.sin(.13 * x);
  let best = center, highest = -Infinity;
  for (let j = -14; j <= 14; j++) {
    const z = center + j * .10, y = elevation(x, z);
    if (y > highest) { highest = y; best = z; }
  }
  return best;
}
function farBedZ(x) {
  let best = valleyZ(x) - 15, lowest = Infinity;
  for (let j = 0; j <= 28; j++) {
    const z = valleyZ(x) - 17.6 + j * .16;
    const y = (relief(x - 1.1, z) + 2 * relief(x, z) + relief(x + 1.1, z)) / 4;
    if (y < lowest) { lowest = y; best = z; }
  }
  return best;
}
function surveyRoutes(elevation) {
  const points = [-23, -20, -17, -14, -11, -8, -5, -2, 1, 4, 7, 10, 13, 16, 19, 22, 26, 31].map(x => [x, farBedZ(x)]);
  const route = sampledPath('leftRiver', points, .48, 0, 2.34, true);
  const leftWater = x => {
    const point = route.path.getPointAt(clamp((x + 23) / 54));
    return [point.x, point.z];
  };
  return [
    sampledPath('rightFlank', [[.8, crestZ(.8, elevation) + .8], [2.1, -12.15], [3.15, -10.75], [3.7, -9.0], [5.08, -7.15], [6.4, -5.12], valleyPoint(8.6)], .24, 0, 1.74),
    sampledPath('leftFlank', [[-3.4, crestZ(-3.4, elevation) - .86], [-2.52, -15.3], [-1.9, -16.45], [-.6, -17.35], leftWater(1.5)], .25, 0, 1.68),
    sampledPath('leftFeeder', [[-12, crestZ(-12, elevation) - .9], [-11.25, -14.86], [-10.8, -16.5], [-9.05, -17.7], leftWater(-6.8)], .17, 0, 1.45),
    route
  ];
}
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
function network(routes, survey) {
  const [slope, near, far, joined, farFeeder, nearFeeder, creek] = routes;
  const [rightFlank] = survey, junction = valleyPoint(10.5);
  function link(source, receiver, at) {
    source.travelOffset = (receiver.travelOffset || 0) + nearestAlong(receiver, at) / receiver.speed - source.length / source.speed;
  }
  creek.travelOffset = -nearestAlong(creek, junction) / creek.speed;
  link(nearFeeder, creek, junction);
  link(farFeeder, creek, valleyPoint(-3.8));
  link(rightFlank, creek, valleyPoint(8.6));
  link(joined, creek, valleyPoint(2));
  link(near, joined, REJOIN);
  link(far, joined, REJOIN);
  link(slope, near, SPLIT);
  const extra = [];
  function tributary(name, points, width, speed, receiver) {
    const route = sampledPath(name, points, width, 0, speed);
    route.feather = .82;
    link(route, receiver, points[points.length - 1]);
    extra.push(route);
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
  extra.push(trunk);
  return extra;
}

const waterVertex = `
varying vec2 surface;
varying float viewDepth;
#ifdef WIDE_RIVER
attribute vec3 riseDelta;
uniform float flood;
varying float riverX;
#endif
void main() {
  surface = uv;
  vec3 p = position;
  #ifdef WIDE_RIVER
    p += riseDelta * flood;
    riverX = position.x;
  #endif
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  viewDepth = -view.z;
  gl_Position = projectionMatrix * view;
}`;
const waterFragment = `
uniform float seconds, front, speed, strength, branchSeed, coverage, survey, lead;
uniform float fogNear, fogFar, travelOffset, relay, feather;
uniform vec3 air, shaded, waterTone, litWater, skyThread;
varying vec2 surface;
varying float viewDepth;
#ifdef WIDE_RIVER
uniform float splitAccent, flood;
varying float riverX;
float currentDash(float phase){
  float q = fract(phase);
  return smoothstep(.10,.19,q)*(1.-smoothstep(.48,.66,q));
}
#endif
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
  float parcel = fract((along / speed + travelOffset - seconds) / 1.86);
  float band = smoothstep(.08, .15, parcel) * (1.0 - smoothstep(.40, .55, parcel));
  float core = 1.0 - smoothstep(.10, .33, abs(across - .5));
  float alpha = coverage * mix(1., tail * (1. - edge * .86), feather);
  #ifdef WIDE_RIVER
    // A single ribbon carries two curved glint corridors and rejoins beyond the same island.
    float split = smoothstep(35.7,40.,riverX) * (1.-smoothstep(44.8,49.7,riverX));
    float bend = split * .014 * sin(1.42 * riverX);
    float farSide = abs(across - (.495 - .278 * split + bend));
    float nearSide = abs(across - (.495 + .283 * split - bend));
    float farLane = 1. - smoothstep(.018,.098,farSide);
    float nearLane = 1. - smoothstep(.013,.082,nearSide);
    float phaseA = (along - seconds * speed) / 2.63;
    float phaseB = phaseA + split * (.26 + .07 * sin(riverX*.75));
    float windows = max(farLane*currentDash(phaseA + farSide*1.5),nearLane*currentDash(phaseB + nearSide*1.7));
    float local = smoothstep(33.,36.1,riverX) * (1. - smoothstep(52.,58.,riverX));
    float edgeCalm = smoothstep(.80,.99,across) * splitAccent;
    color = mix(color, waterTone, .74*edgeCalm);
    color = mix(color, skyThread, windows * local * splitAccent * .47);
    core *= 1. - split * splitAccent * .94;
    float raisedEdge = smoothstep(.73,.99,abs(across*2.-1.));
    color = mix(color, litWater, flood * (.15 + .40 * raisedEdge));
    alpha = mix(alpha, max(alpha,.9 - .43 * raisedEdge), flood);
  #endif
  color = mix(color, skyThread, core * band * relay * tail);
  color = mix(color, air, smoothstep(fogNear, fogFar, viewDepth));
  gl_FragColor = vec4(color, alpha);
  #include <colorspace_fragment>
}`;
function ribbonGeometry(route, elevation, order, wide) {
  const strips = 8, count = Math.ceil(route.length * 22);
  const pos = [], uv = [], triangles = [], displacement = [];
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const p = route.path.getPointAt(u), dir = route.path.getTangentAt(u);
    const dist = u * route.length;
    const irregular = 1.0 + .107 * Math.sin(dist * 2.4 + order) + .066 * Math.cos(dist * 5.3);
    const taper = route.taper ? route.taper(p.x) : route.isValley ? mix(.60, 1.45, smooth(-10, 18, p.x)) : mix(.53, 1, smooth(0, .32, u));
    const reach = smooth(29, 37, p.x) * (1 - smooth(52, 64, p.x));
    for (let j = 0; j <= strips; j++) {
      const v = j / strips;
      const offset = (v * 2 - 1) * route.width * taper * irregular;
      const x = p.x - dir.z * offset, z = p.z + dir.x * offset, base = elevation(x, z);
      pos.push(x, base + .034 + order * .006, z);
      uv.push(dist, v);
      if (wide) {
        const extra = offset * .28 * reach;
        const dx = -dir.z * extra, dz = dir.x * extra;
        displacement.push(dx, elevation(x + dx, z + dz) - base + .225 * reach, dz);
      }
      if (i < count && j < strips) {
        const a = i * (strips + 1) + j, b = a + strips + 1;
        triangles.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (wide) geometry.setAttribute('riseDelta', new THREE.Float32BufferAttribute(displacement, 3));
  geometry.setIndex(triangles);
  return geometry;
}
function makeWater(scene, routes, elevation, own, firstNew, networkExtension) {
  return routes.map((route, i) => {
    const added = i >= firstNew;
    const wide = route.name === 'trunk';
    const otherBasin = ['leftRiver', 'leftFlank', 'leftFeeder'].includes(route.name);
    const focus = ['creek', 'nearFeeder'].includes(route.name);
    const relay = networkExtension ? (wide ? .61 : .60) : focus ? .69 : otherBasin ? 0 : .57;
    const uniforms = {
      seconds: {value: 0}, front: {value: route.length + .56}, speed: {value: route.speed},
      strength: {value: (route.isValley ? .99 : .82) * (otherBasin ? .53 : 1)}, branchSeed: {value: .17 + .37 * i},
      coverage: {value: 1}, survey: {value: 0}, lead: {value: route.name === 'creek' ? .14 : 0},
      fogNear: {value: 58}, fogFar: {value: 125}, travelOffset: {value: route.travelOffset || 0},
      relay: {value: relay}, feather: {value: route.feather || 0}, air: {value: new THREE.Color(SKY)},
      shaded: {value: new THREE.Color(route.isValley ? '#385765' : '#394e4c')},
      waterTone: {value: new THREE.Color(route.isValley ? '#4e707e' : '#567783')},
      litWater: {value: new THREE.Color(route.isValley ? '#73929a' : '#76969c')},
      skyThread: {value: new THREE.Color('#d8ebdf')}, splitAccent: {value: 0}, flood: {value: 0}
    };
    const mesh = new THREE.Mesh(own(ribbonGeometry(route, elevation, i, wide)), own(new THREE.ShaderMaterial({
      vertexShader: waterVertex, fragmentShader: waterFragment, defines: wide ? {WIDE_RIVER: 1} : {},
      side: THREE.DoubleSide, uniforms, transparent: added, depthWrite: !added
    })));
    if (added) mesh.renderOrder = route.isValley ? 2 : 1;
    scene.add(mesh);
    return {route, mesh, uniforms};
  });
}
export function buildWatershed(scene, own) {
  const routes = buildRoutes(), surface = terrainSurface(routes);
  const land = own(new THREE.MeshLambertMaterial({vertexColors: true}));
  scene.add(new THREE.Mesh(own(surface.geometry), land));
  addRocks(scene, routes, surface.elevation, own);
  const grass = own(new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide}));
  scene.add(new THREE.Mesh(own(grassGeometry(routes, surface.elevation)), grass));
  const survey = surveyRoutes(surface.elevation), extra = network(routes, survey);
  const plain = broadValley(surface);
  const water = [
    ...makeWater(scene, [...routes, ...survey], surface.elevation, own, routes.length, false),
    ...makeWater(scene, extra, plain.elevation, own, 0, true)
  ];
  plain.rectangles.forEach(rect => extensionMesh(rect, plain.elevation, scene, own, land));
  makeSandbar(scene, plain.elevation, own, land);
  return {water, river: water[water.length - 1]};
}
