import { createComposition } from '../../assets/film_composition.mjs';

const WIDTH = 1280, HEIGHT = 720, START = 2424, END = 2784;
const SVG = 'http://www.w3.org/2000/svg';
const FONT = 'WatershedAnnotation008';
const SKY = '#acbebb', WATER = '#4e707e', GLINT = '#d8ebdf';
const MOUTH = 704;
const clamp = p => Math.max(0, Math.min(1, p));
const mix = (a, b, p) => a + (b - a) * p;
const mod = (a, b) => ((a % b) + b) % b;
const smooth = (a, b, x) => {
  const p = clamp((x - a) / (b - a));
  return p * p * (3 - 2 * p);
};
const n = value => Number(value.toFixed(2));
const xy = ([x, y]) => `${n(x)} ${n(y)}`;
const poly = points => `M${points.map(xy).join('L')}`;

function noise(key) {
  let h = Math.imul(key ^ 0x5b4a39, 0x45d9f3b);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function fieldNoise(x, z, seed) {
  const i = Math.floor(x), j = Math.floor(z);
  const a = smooth(0, 1, x - i), b = smooth(0, 1, z - j);
  const k = i * 17123 + j * 613 + seed;
  return mix(mix(noise(k), noise(k + 17123), a), mix(noise(k + 613), noise(k + 17736), a), b);
}
function add(parent, tag, attrs = {}) {
  const node = parent.ownerDocument.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  parent.appendChild(node);
  return node;
}
function sheet(parent) {
  const svg = add(parent, 'svg', {viewBox: '0 0 1280 720', 'aria-hidden': 'true'});
  svg.style.cssText = 'display:block;width:100%;height:100%;pointer-events:none';
  return svg;
}
function path(parent, d, attrs) { return add(parent, 'path', {d, ...attrs}); }
function gradient(defs, id, attrs, stops, kind = 'linearGradient') {
  const fill = add(defs, kind, {id, ...attrs});
  for (const [offset, color, alpha = 1] of stops) {
    add(fill, 'stop', {offset, 'stop-color': color, 'stop-opacity': alpha});
  }
  return `url(#${id})`;
}
function clip(defs, id, d) { return path(add(defs, 'clipPath', {id}), d); }
const ref = id => `url(#${id})`;
const opacity = (node, value) => node.setAttribute('opacity', n(value));
function rgb(hex) { return hex.slice(1).match(/../g).map(c => parseInt(c, 16)); }
function mixColor(a, b, p) { return a.map((value, index) => mix(value, b[index], p)); }
function color(channels) { return `rgb(${channels.map(c => Math.round(Math.max(0, Math.min(255, c)))).join(',')})`; }

// The inherited camera and geometry are used only in the outgoing view at the start.
const EYE = [40, 8.5, 14.5], AIM = [42.2, -3.22, 2.25], FOV = 39;
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
const normalize = a => { const len = Math.hypot(...a); return a.map(v => v / len); };
const forward = normalize(AIM.map((v, i) => v - EYE[i]));
const right = normalize([-forward[2], 0, forward[0]]);
const up = [right[1] * forward[2] - right[2] * forward[1], right[2] * forward[0] - right[0] * forward[2], right[0] * forward[1] - right[1] * forward[0]];
const focal = HEIGHT / (2 * Math.tan(FOV * Math.PI / 360));
function project(x, y, z) {
  const v = [x - EYE[0], y - EYE[1], z - EYE[2]];
  const depth = Math.max(.2, dot(v, forward));
  return [WIDTH / 2 + focal * dot(v, right) / depth, HEIGHT / 2 - focal * dot(v, up) / depth];
}
function valleyZ(x) {
  return -4.4 + .48 * Math.sin((x + 2) * .30) + .25 * Math.sin((x + 2) * .58)
    + .145 * Math.max(0, x - 3) * smooth(3, 9, x);
}
function relief(x, z) {
  const d = z - valleyZ(x), foot = Math.sqrt(.16 + d * d) - .4;
  const detail = (fieldNoise(x * .29, z * .23, 4671) - .5) * .57
    + (fieldNoise(x * .84, z * .67, 874) - .5) * .18;
  const near = .19 * foot + .0103 * foot * foot;
  const divide = (4.4 + 1.2 * Math.sin(.12 * x + 1)) * Math.exp(-(((d + 9.3 + 1.1 * Math.sin(.13 * x)) / 4) ** 2));
  const back = (5.8 + 2.2 * Math.sin(.17 * x - .9)) * Math.exp(-(((d + 22 + 1.4 * Math.cos(x * .22)) / 5.6) ** 2));
  return 1.27 - .115 * x + (d > 0 ? near : .085 * foot + divide + back)
    + detail * smooth(.45, 4.3, foot) + .105 * Math.sin(x * .48 + .34 * z) * smooth(.6, 5, foot);
}
function broadValley(x, z) {
  const east = -34 + 248 * .28;
  const d = Math.abs(z - valleyZ(x)), bank = Math.max(0, d - 3.06);
  const wash = fieldNoise(x * .32, z * .41, 890) - .5;
  const plain = .95 - .104 * x + .088 * bank + .0022 * bank * bank + .19 * wash * smooth(2.6, 4.8, d);
  return mix(relief(x, z), plain, smooth(east, east + 4.8, x));
}
function sampleTrunk() {
  const rows = [];
  let distance = 0;
  for (let i = 0; i <= 920; i++) {
    const x = 20 + i / 20, z = valleyZ(x);
    const tangent = (valleyZ(x + .01) - valleyZ(x - .01)) / .02;
    if (i) distance += Math.hypot(.05, z - rows[i - 1].z);
    rows.push({x, z, dist: distance, normal: normalize([-tangent, 1])});
  }
  function rowAt(x) {
    const at = clamp((x - 20) / 46) * 920;
    const i = Math.min(919, Math.floor(at)), u = at - i;
    const a = rows[i], b = rows[i + 1];
    return {x: mix(a.x, b.x, u), z: mix(a.z, b.z, u), dist: mix(a.dist, b.dist, u), normal: a.normal};
  }
  function atDistance(d) {
    let lo = 0, hi = rows.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (rows[m].dist <= d) lo = m; else hi = m;
    }
    return mix(rows[lo].x, rows[hi].x, clamp((d - rows[lo].dist) / (rows[hi].dist - rows[lo].dist)));
  }
  function point(x, across, raised = 0) {
    const row = rowAt(x);
    const edge = 1 + .107 * Math.sin(row.dist * 2.4 + 7) + .066 * Math.cos(row.dist * 5.3);
    const width = mix(.77, 3.38, smooth(25, 39, row.x));
    const offset = (across * 2 - 1) * width * edge;
    const wx = row.x + row.normal[0] * offset, wz = row.z + row.normal[1] * offset;
    return project(wx, broadValley(wx, wz) + .076 + raised, wz);
  }
  return {rows, point, atDistance};
}
function band(trunk, start, end, a, b, height = 0) {
  const left = [], right = [], steps = Math.ceil((end - start) * 13);
  for (let i = 0; i <= steps; i++) {
    const x = mix(start, end, i / steps);
    left.push(trunk.point(x, a(x), height));
    right.push(trunk.point(x, b(x), height));
  }
  return poly(left.concat(right.reverse())) + 'Z';
}

const landColors = ['#697b60', '#929276', '#404e45', '#837761', '#354b49', '#9b9278', SKY].map(rgb);
function landTone(x, z, k) {
  const [moss, olive, dark, earth, wet, sand, sky] = landColors;
  const mottle = fieldNoise(x * .46, z * .42, 646);
  const broad = fieldNoise(x * .106, z * .13, 7401);
  const weather = fieldNoise(x * 1.17, z * 1.36, 1319);
  const d = Math.abs(z - valleyZ(x));
  let tone = mixColor(moss, olive, smooth(.38, .82, mottle) * .82);
  tone = mixColor(tone, dark, smooth(.52, .83, broad) * .54);
  tone = mixColor(tone, earth, smooth(.60, .88, weather) * .48);
  tone = mixColor(tone, wet, .48 * (1 - smooth(2.7, 4.7, d)));
  tone = mixColor(tone, sand, .72 * smooth(36, 41, x) * (1 - smooth(3, 5.8, d)));
  const slope = broadValley(x, z + .16) - broadValley(x, z - .16);
  tone = tone.map(c => c * (1.05 + .08 * noise(k) + .15 * Math.max(-1, Math.min(1, slope))));
  return color(mixColor(tone, sky, .8 * smooth(38, 110, Math.hypot(x - 40, z - 14.5))));
}
function makeTerrain(svg) {
  path(svg, 'M0 129 Q146 84 277 119 T503 110 Q636 54 758 112 T995 103 Q1140 51 1280 115V720H0Z', {fill: '#9baea8'});
  const grid = add(svg, 'g');
  const pitch = .80, cols = 72, rows = 79, x0 = 12, z0 = -49;
  const points = Array.from({length: rows + 1}, (_, j) => Array.from({length: cols + 1}, (_, i) => {
    const x = x0 + i * pitch, z = z0 + j * pitch;
    return project(x, broadValley(x, z), z);
  }));
  for (let j = 0; j < rows; j++) {
    for (let i = cols - 1; i >= 0; i--) {
      const corners = [points[j][i], points[j][i + 1], points[j + 1][i + 1], points[j + 1][i]];
      if ([0, 1].some(axis => corners.every(p => p[axis] < -4) || corners.every(p => p[axis] > (axis ? HEIGHT : WIDTH) + 4))) continue;
      const x = x0 + (i + .5) * pitch, z = z0 + (j + .5) * pitch;
      const tone = landTone(x, z, 27129 + i + 249 * j);
      path(grid, poly(corners) + 'Z', {fill: tone, stroke: tone, 'stroke-width': .8});
    }
  }
}
function makeSandbar(svg, defs, id) {
  const wet = rgb('#766e58'), dry = rgb('#c1aa81');
  const strips = 46, cols = 12;
  function shape(p, side) {
    const x = 42 + (p - .5) * 8.4;
    const spine = valleyZ(x) + .26 + .25 * Math.sin(2 * Math.PI * p);
    const z = spine + side * (.07 + 1.28 * Math.sin(Math.PI * p) ** 1.05);
    const cap = Math.sin(Math.PI * p) ** .72 * (1 - side * side) ** .86;
    const mottles = fieldNoise(x * 3.7, z * 3.55, 3159);
    return {point: project(x, broadValley(x, z) - .12 + (.76 + .09 * mottles) * cap, z),
      tone: color(mixColor(wet, dry, smooth(.11, .62, cap) * (.76 + .24 * mottles)))};
  }
  const rows = Array.from({length: strips + 1}, (_, i) => {
    const p = mix(.032, .968, i / strips);
    const boundary = Math.sqrt(Math.max(0, 1 - (.196 / (.8 * Math.sin(Math.PI * p) ** .72)) ** (1 / .86)));
    return Array.from({length: cols + 1}, (_, j) => shape(p, (j / cols * 2 - 1) * boundary));
  });
  const rim = rows.map(row => row[0].point).concat(rows.map(row => row[cols].point).reverse());
  const outline = poly(rim) + 'Z';
  path(svg, outline, {fill: '#9a8b6b', stroke: '#c3b390', 'stroke-width': 2.1, 'stroke-opacity': .57});
  clip(defs, id, outline);
  const island = add(svg, 'g', {'clip-path': ref(id)});
  for (let j = 0; j < cols; j++) {
    for (let i = strips - 1; i >= 0; i--) {
      const cells = [rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]];
      path(island, poly(cells.map(cell => cell.point)) + 'Z', {fill: cells[2].tone, stroke: cells[2].tone, 'stroke-width': .8});
    }
  }
}
const shoreV = x => .941 + .018 * Math.sin(2 * x) + .009 * Math.cos(4.1 * x);
function makeInheritedSurface(scene, defs, id) {
  const sky = gradient(defs, id + 'sky', {x2: '.26', y2: '1'}, [[0, '#bfd0ca'], [.5, SKY], [1, '#91a9a2']]);
  add(scene, 'rect', {width: WIDTH, height: HEIGHT, fill: sky});
  makeTerrain(scene);
  const trunk = sampleTrunk();
  const main = band(trunk, 20, 66, () => 0, () => 1);
  const riverFill = gradient(defs, id + 'river', {x1: '0', y1: '.04', x2: '.36', y2: '1'},
    [[0, '#a4baba'], [.28, '#73929a'], [.66, WATER], [1, '#456674']]);
  path(scene, main, {fill: riverFill, stroke: '#526c6b', 'stroke-width': 1.5});
  clip(defs, id + 'riverShape', main);
  const lake = add(scene, 'g', {'clip-path': ref(id + 'riverShape')});
  path(lake, band(trunk, 22, 66, () => .86, () => .999), {fill: '#adb3a0', opacity: .35});
  path(lake, band(trunk, 22, 66, () => .941, () => 1), {fill: '#647f7e', opacity: .46});
  path(lake, band(trunk, 23, 66, () => .07, () => .27), {fill: '#b5ccc4', opacity: .11});
  const lights = Array.from({length: 4}, (_, i) => path(lake, '', {fill: 'none', stroke: i === 0 ? '#8faeb0' : GLINT,
    'stroke-width': [1.1, 2, 2.7, 1][i], opacity: [.4, .71, .4, .49][i], 'stroke-linecap': 'round'}));
  const width = x => .031 + .012 * Math.sin(2.95 * x);
  path(lake, band(trunk, 39.65, 47.55, x => shoreV(x) - width(x), x => shoreV(x) + width(x), .041),
    {fill: '#b29875', opacity: .59});
  path(lake, band(trunk, 39.72, 47.42, x => shoreV(x) - .38 * width(x), x => shoreV(x) + .36 * width(x), .042),
    {fill: '#dfc49c', opacity: .57});
  makeSandbar(scene, defs, id + 'bar');
  const wash = gradient(defs, id + 'daylight', {cx: '.19', cy: '.04', r: '.91'}, [[0, '#fff3cc', .6], [1, '#fff3cc', 0]], 'radialGradient');
  add(scene, 'rect', {width: WIDTH, height: HEIGHT, fill: wash, opacity: .42});
  return {trunk, lights, anchor: trunk.point(46.5, .97)};
}
function setCurrent(surface, seconds) {
  const {trunk, lights} = surface;
  const bins = [[], [], [], []];
  const total = trunk.rows.at(-1).dist;
  for (let i = 0; i < 109; i++) {
    const k = 41891 + i * 11, lane = i % 6;
    const length = .22 + .74 * noise(k + 1);
    const d = mod(seconds * 2.72 + total * noise(k), total + 2);
    if (d > total - length) continue;
    const x = trunk.atDistance(d);
    const split = smooth(35.7, 40, x) * (1 - smooth(44.8, 49.7, x));
    const baseline = .13 + .145 * lane + .09 * (noise(k + 2) - .5);
    const side = lane < 3 ? .216 : .778;
    const v = mix(baseline, side + .15 * (baseline - .5), .83 * split);
    bins[i % 4].push(poly([trunk.point(x, v), trunk.point(trunk.atDistance(d + length * .52), v + .009), trunk.point(trunk.atDistance(d + length), v)]));
  }
  lights.forEach((node, i) => node.setAttribute('d', bins[i].join('')));
}

function insetShape(corners, center, gap, round) {
  const points = corners.map(p => {
    const d = Math.hypot(p[0] - center[0], p[1] - center[1]);
    return p.map((v, i) => mix(v, center[i], gap / d));
  });
  const toward = (a, b) => a.map((v, i) => mix(v, b[i], round));
  return `M${xy(toward(points[0], points.at(-1)))}` + points.map((p, i) =>
    `Q${xy(p)} ${xy(toward(p, points[(i + 1) % points.length]))}` + (i < points.length - 1 ? `L${xy(toward(points[i + 1], p))}` : '')).join('') + 'Z';
}
function type(parent, words, x, y, attrs = {}) {
  const label = add(parent, 'text', {x, y, fill: '#fff0d7', 'font-size': 23,
    'font-family': `${FONT}, Noto Sans CJK SC, Noto Sans SC, sans-serif`, 'text-anchor': 'middle', ...attrs});
  label.textContent = words;
  return label;
}
function annotation(parent, text, x, y, point, direction, width) {
  const label = add(parent, 'g');
  const startX = direction === 'right' ? x + width : x;
  const bend = direction === 'right' ? startX + 24 : startX - 24;
  const leader = `M${startX} ${y}H${bend}L${xy(point)}`;
  path(label, leader, {fill: 'none', stroke: '#3a3d34', 'stroke-width': 4.2, 'stroke-linecap': 'round'});
  path(label, leader, {fill: 'none', stroke: '#f1e7ce', 'stroke-width': 1.45, 'stroke-linecap': 'round'});
  add(label, 'circle', {cx: point[0], cy: point[1], r: 3.1, fill: '#deeee1', stroke: '#344747', 'stroke-width': 1});
  add(label, 'rect', {x, y: y - 21, width, height: 42, rx: 6, fill: '#293a36', 'fill-opacity': .95, stroke: '#efe7cd', 'stroke-opacity': .63});
  type(label, text, x + width / 2, y + 8);
  return label;
}

// Pore cross-section at the predecessor's fully open endpoint. Rain is already zero.
function makeInheritedSection(scene, defs, id, anchor) {
  const rimX = anchor[0] - 14, rimY = anchor[1] + 19;
  const spring = [rimX, rimY];
  const crest = x => rimY - 97 * (1 - smooth(0, rimX, x))
    + 10 * Math.sin((x - rimX) * .0085) + 4 * Math.sin((x - rimX) * .021);
  const crestPoints = Array.from({length: 97}, (_, i) => {const x = WIDTH * i / 96; return [x, crest(x)];});
  crestPoints.push(spring);
  crestPoints.sort((a, b) => a[0] - b[0]);
  const crestPath = poly(crestPoints);
  const cut = crestPath + 'V720H0Z';
  clip(defs, id + 'reveal', 'M0 351Q430 330 1280 348V720H0Z');
  clip(defs, id + 'soil', cut);
  const group = add(scene, 'g', {'clip-path': ref(id + 'reveal')});
  const earth = add(group, 'g', {'clip-path': ref(id + 'soil')});
  const fill = gradient(defs, id + 'earth', {x1: '.12', x2: '.28', y2: '1'}, [[0, '#554d3e'], [.52, '#625747'], [1, '#493f35']]);
  path(earth, cut, {fill});
  const columns = 27, rows = 7;
  const column = Math.round(rimX / WIDTH * columns);
  const grid = Array.from({length: rows + 1}, (_, j) => Array.from({length: columns + 1}, (_, i) => {
    const seed = 48127 + j * 309 + i * 19;
    const x = i === 0 ? -9 : i === columns ? 1289 : mix(-8, 1288, i / columns) + (noise(seed) - .5) * 27;
    if (j === 0 && i === column) return spring;
    return [x, crest(x) + (754 - crest(x)) * j / rows + (j ? (noise(seed + 3) - .5) * 13 : -5)];
  }));
  const traces = add(earth, 'g', {'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none'});
  const node = (i, j) => grid[j][i];
  const run = (from, to, row) => grid[row].slice(from, to + 1);
  const merge = node(column - 2, 2);
  const routes = [
    [...run(6, 9, 2), ...run(9, 13, 3), ...run(13, column - 2, 2)],
    [...run(7, 10, 5), ...run(10, 15, 4), ...run(15, column - 2, 3), merge],
    [...run(11, 15, 1), ...run(15, column - 3, 2), merge],
    [merge, node(column - 1, 2), node(column - 1, 1), node(column, 1), spring]
  ];
  for (const route of routes) {
    const d = poly(route);
    const attrs = {pathLength: 100, 'stroke-dasharray': '100 125'};
    path(traces, d, {...attrs, stroke: '#638590', 'stroke-width': 19, opacity: .78});
    path(traces, d, {...attrs, stroke: '#8fb4b9', 'stroke-width': 8, opacity: .88});
    path(traces, d, {...attrs, stroke: '#c2d9ce', 'stroke-width': 3.4, opacity: .22, 'stroke-dasharray': '5 120', 'stroke-dashoffset': -95});
  }
  const grains = add(earth, 'g');
  const coal = rgb('#70604f'), stone = rgb('#aea28a'), sand = rgb('#998066');
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const seed = 6709 + i * 337 + j * 193;
      const corners = [node(i, j), node(i + 1, j), node(i + 1, j + 1), node(i, j + 1)];
      const center = [0, 1].map(axis => corners.reduce((sum, p) => sum + p[axis], 0) / 4);
      const tone = mixColor(j % 3 ? coal : sand, stone, .19 + .7 * noise(seed));
      const d = insetShape(corners, center, 3.4 + 2.4 * noise(seed + 3), .18 + .17 * noise(seed + 2));
      const rim = mixColor(tone, j < 2 ? rgb('#d7cdb0') : rgb('#dac09a'), .28);
      const drop = noise(seed + 4);
      path(grains, d, {fill: color(tone), stroke: color(rim), 'stroke-opacity': .68, 'stroke-width': 1.2});
      if (drop > .22) {
        const [x, y] = center;
        path(grains, `M${n(x - 10)} ${n(y + 2)}q9 -6 19 -4`, {fill: 'none', stroke: '#e9d7b2', 'stroke-width': 1.1, opacity: .2 + .23 * drop});
      }
      if (drop < .7) add(grains, 'ellipse', {cx: n(center[0] - 9 + 17 * drop), cy: n(center[1] + 3), rx: 2.9, ry: 1.6, fill: '#594f3f', opacity: .42});
    }
  }
  path(group, crestPath, {fill: 'none', stroke: '#564f40', 'stroke-width': 10, 'stroke-linejoin': 'round'});
  path(group, crestPath, {fill: 'none', stroke: '#a3a07d', 'stroke-width': 3.2, 'stroke-linejoin': 'round'});
  const creek = add(scene, 'g');
  const intake = [anchor[0] + 8, anchor[1] - 15], out = [anchor[0] + 41, anchor[1] - 22];
  const channel = `M${xy(spring)} Q${xy([rimX + 4, rimY - 8])} ${xy(intake)} T${xy(out)}`;
  path(creek, channel, {fill: 'none', stroke: '#55594c', 'stroke-width': 10, 'stroke-linecap': 'round'});
  path(creek, channel, {fill: 'none', stroke: WATER, 'stroke-width': 6.3, 'stroke-linecap': 'round'});
  const joined = path(creek, channel, {fill: 'none', stroke: '#a6c5c1', 'stroke-width': 2.3, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': '17 22', opacity: .91});
  const eddies = Array.from({length: 3}, () => path(scene, '', {fill: 'none', stroke: '#d8eee0', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0}));
  annotation(group, '孔隙', 61, crest(100) + 102, node(7, 2), 'right', 84);
  annotation(group, '岸边渗出', Math.min(1100, rimX + 104), Math.min(672, rimY + 76), spring, 'left', 135);
  return {joined, eddies, out};
}
function makeHandoff(svg, id) {
  const defs = add(svg, 'defs');
  const feather = gradient(defs, id + 'feather', {gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 94, y2: 0}, [[0, '#fff'], [1, '#fff', 0]]);
  const mask = add(defs, 'mask', {id: id + 'wipe', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: WIDTH, height: HEIGHT});
  const edge = add(mask, 'g');
  add(edge, 'rect', {x: -1700, width: 1700, height: HEIGHT, fill: '#fff'});
  add(edge, 'rect', {width: 94, height: HEIGHT, fill: feather});
  const scene = add(svg, 'g', {'mask': ref(id + 'wipe')});
  const surface = makeInheritedSurface(scene, defs, id);
  return {scene, edge, surface, section: makeInheritedSection(scene, defs, id, surface.anchor)};
}
function drawHandoff(handoff, t, seconds) {
  handoff.scene.setAttribute('visibility', t < .86 ? 'visible' : 'hidden');
  if (t >= .86) return;
  const edgeX = mix(1282, -112, smooth(.045, .86, t));
  handoff.edge.setAttribute('transform', `translate(${n(edgeX)} 0)`);
  setCurrent(handoff.surface, seconds);
  const {joined, eddies, out: [x, y]} = handoff.section;
  joined.setAttribute('stroke-dashoffset', n(-mod(seconds * 44, 39)));
  eddies.forEach((ripple, i) => {
    const p = mod((12 + t - 8.13) * 1.09 - i / 3, 1);
    const xx = x + 57 * p, yy = y + p * 5 - Math.sin(p * 2.9) * 4;
    const w = 9 + 10 * p;
    ripple.setAttribute('d', `M${n(xx - w)} ${n(yy)}q${n(w)} ${n(-4.4 + p * 2)} ${n(w * 2)} 0`);
    ripple.setAttribute('opacity', smooth(0, .13, p) * (1 - smooth(.53, 1, p)) * .87);
  });
}

// Downstream view. One screen-space station locates the mouth in both views.
const FAR_SHORE = 'M-20 181C97 150 191 180 294 164S484 130 579 143C652 153 732 151 801 133C841 123 874 117 904 115Q924 113 930 124Q904 126 894 143C876 174 851 169 831 162Q805 148 791 119C772 87 762 83 734 64Q705 42 683 16L677 -20H-20Z';
const NEAR_SHORE = `M-20 297C92 263 167 269 262 289C345 307 405 303 468 288C515 278 565 274 609 269Q666 262 ${MOUTH} 252C690 275 664 286 633 295C571 313 546 330 531 351C485 417 381 435 343 521L284 750H-20Z`;
const BED = 'M0 522C127 510 242 527 356 536C471 545 531 578 618 597C689 613 765 620 827 647C920 687 1087 677 1280 684';
const WATER_CUT = 'M0 454H1280V684C1087 677 920 687 827 647C765 620 689 613 618 597C531 578 471 545 356 536C242 527 127 510 0 522Z';
const WATER_LINE = 454;
function fineLine(parent, d, stroke, width, alpha = 1) {
  return path(parent, d, {fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round', opacity: alpha});
}
function scatter(parent, {seed, count, y0, y1, width, stroke, opacity: alpha}) {
  const marks = [];
  for (let i = 0; i < count; i++) {
    const k = seed + i * 13;
    const x = WIDTH * noise(k), y = mix(y0, y1, noise(k + 1));
    const length = width * (.24 + .76 * noise(k + 2));
    marks.push(`M${xy([x, y])}q${xy([length * .45, -length * .115])} ${xy([length, -length * .04])}`);
  }
  fineLine(parent, marks.join(''), stroke, 1.2, alpha);
}
function makeCoast(scene, defs, id) {
  const sky = gradient(defs, id + 'air', {x2: '.28', y2: '1'}, [[0, '#c9d5ca'], [.7, '#a2b9b6'], [1, '#819e9f']]);
  add(scene, 'rect', {width: WIDTH, height: HEIGHT, fill: sky});
  path(scene, 'M0 92Q132 22 244 72T480 62Q591 8 718 70T912 83L1060 115H0Z', {fill: '#a1b0a2'});
  path(scene, 'M0 103Q98 45 188 84T345 79Q449 34 525 80T665 86Q733 69 807 112L909 143H0Z', {fill: '#859785'});
  const sea = gradient(defs, id + 'sea', {x1: '.8', y1: '0', x2: '.25', y2: '1'},
    [[0, '#a4baba'], [.16, '#73949b'], [.47, '#5d8592'], [.85, WATER], [1, '#395a67']]);
  const seaShape = 'M0 118Q650 112 1280 103V720H0Z';
  path(scene, seaShape, {fill: sea});
  clip(defs, id + 'seaShape', seaShape);
  const wet = add(scene, 'g', {'clip-path': ref(id + 'seaShape)')});
  wet.setAttribute('clip-path', ref(id + 'seaShape'));
  const silt = gradient(defs, id + 'silt', {cx: '.38', cy: '.44', r: '.56'}, [[0, '#c2af8c', .7], [.4, '#b5aa8b', .4], [1, '#a69d7e', 0]], 'radialGradient');
  const plume = add(wet, 'ellipse', {cx: 707, cy: 246, rx: 334, ry: 58, fill: silt, opacity: .6});
  const shadeFill = gradient(defs, id + 'shadow', {}, [[0, '#213b4b', 0], [.48, '#213b4b', .24], [1, '#213b4b', 0]], 'radialGradient');
  const cloud = add(wet, 'ellipse', {cx: 1050, cy: 235, rx: 356, ry: 90, fill: shadeFill});
  scatter(wet, {seed: 2001, count: 410, y0: 108, y1: 712, width: 33, stroke: '#c3d8cd', opacity: .25});
  scatter(wet, {seed: 4069, count: 310, y0: 126, y1: 716, width: 27, stroke: '#33525c', opacity: .29});
  const glints = Array.from({length: 3}, (_, i) => fineLine(wet, '', ['#ccdfd2', '#a3c3bf', '#e0e6cc'][i], [1.8, 1.4, 2.2][i], [.52, .58, .54][i]));

  // Paint tidal flats generously, then cover them with the opaque land silhouettes.
  path(scene, FAR_SHORE, {fill: '#9b9278', stroke: '#a7b29b', 'stroke-width': 21, 'stroke-linejoin': 'round'});
  path(scene, NEAR_SHORE, {fill: '#9b9278', stroke: '#adad91', 'stroke-width': 34, 'stroke-linejoin': 'round'});
  const farFill = gradient(defs, id + 'farLand', {x1: '.15', y1: '.27', x2: '.44', y2: '1'}, [[0, '#a0aea0'], [.54, '#819277'], [1, '#506c60']]);
  const nearFill = gradient(defs, id + 'nearLand', {x1: '.15', y1: '.08', x2: '.46', y2: '1'}, [[0, '#8e9677'], [.38, '#697b60'], [1, '#3c5149']]);
  path(scene, FAR_SHORE, {fill: farFill, stroke: '#5d7465', 'stroke-width': 2.5});
  path(scene, NEAR_SHORE, {fill: nearFill, stroke: '#5d7465', 'stroke-width': 2.5});
  clip(defs, id + 'far', FAR_SHORE);
  clip(defs, id + 'near', NEAR_SHORE);
  const far = add(scene, 'g', {'clip-path': ref(id + 'far')});
  const near = add(scene, 'g', {'clip-path': ref(id + 'near')});
  path(far, 'M-35 103Q77 67 133 88T300 90Q393 78 453 101T645 108Q710 94 777 126L817 135Q729 144 648 126T444 119Q328 108 250 127T109 112Q40 104 -35 136Z', {fill: '#b1b59a', opacity: .54});
  path(far, 'M742 19Q775 45 819 68T914 115L930 124Q846 125 807 91T743 64Z', {fill: '#566963', opacity: .8});
  path(far, 'M757 53Q792 62 814 86T902 121Q866 137 827 109T757 53Z', {fill: '#a6a287', opacity: .8});
  path(near, 'M-20 310Q122 273 260 304T493 294Q548 287 609 282T704 251Q664 281 630 290T515 328Q413 368 293 340T-20 372Z', {fill: '#ada586', opacity: .64});
  path(near, 'M0 396Q96 353 182 379T386 374Q449 348 510 350L472 411Q391 441 376 469Q247 424 183 434T0 453Z', {fill: '#495d50', opacity: .7});
  path(near, `M551 294Q615 269 ${MOUTH} 252Q681 275 636 289Q594 301 565 309Z`, {fill: '#c1aa81'});
  for (const [group, seed, y0, y1] of [[near, 400, 262, 720], [far, 610, 2, 182]]) {
    scatter(group, {seed, count: 530, y0, y1, width: 12, stroke: '#d5c49b', opacity: .26});
    scatter(group, {seed: seed + 5, count: 410, y0, y1, width: 11, stroke: '#344a42', opacity: .29});
  }
  fineLine(scene, `M-8 307Q120 271 264 301T480 296Q600 275 ${MOUTH} 255`, '#e0cda5', 1.5, .65);
  fineLine(scene, 'M823 164Q872 182 903 143Q914 132 931 128', '#d6ccaf', 1.5, .69);

  const markers = add(scene, 'g');
  annotation(markers, '沙嘴', 492, 345, [672, 271], 'right', 77);
  annotation(markers, '岬角', 961, 78, [924, 123], 'left', 77);
  path(markers, `M${MOUTH} 163V201M${MOUTH} 222V247M${MOUTH - 8} 163h16M${MOUTH - 8} 247h16`,
    {fill: 'none', stroke: '#f5e5c8', 'stroke-width': 1.8, opacity: .85});
  type(markers, '口门', MOUTH, 218, {'font-size': 20, 'paint-order': 'stroke fill', stroke: '#435d5e', 'stroke-width': 5});
  return {glints, plume, cloud, markers};
}

function makeSection(scene, defs, id) {
  const reveal = clip(defs, id + 'sectionReveal', 'M0 720H1280V720H0Z');
  clip(defs, id + 'wetSection', WATER_CUT);
  const root = add(scene, 'g', {'clip-path': ref(id + 'sectionReveal')});
  const ground = gradient(defs, id + 'sediment', {x1: '.05', y1: '.05', x2: '.22', y2: '1'},
    [[0, '#79715b'], [.61, '#62564a'], [1, '#483f38']]);
  add(root, 'rect', {x: 0, y: 399, width: WIDTH, height: 321, fill: ground});
  const rock = add(root, 'g');
  for (let i = 0; i < 6; i++) {
    const y = 519 + 32 * i;
    fineLine(rock, `M-20 ${y}Q143 ${y - 27} 339 ${y + 3}T629 ${y + 75}Q859 ${y + 163} 1292 ${y + 168}`,
      i % 2 ? '#a48a6c' : '#413c34', i % 2 ? 2 : 6, .46);
  }
  scatter(rock, {seed: 7204, count: 480, y0: 456, y1: 720, width: 10, stroke: '#c5ad88', opacity: .31});
  const sectionWet = add(root, 'g', {'clip-path': ref(id + 'wetSection')});
  const saline = gradient(defs, id + 'saline', {x1: '.18', y1: '0', x2: '.84', y2: '.81'}, [[0, '#527e88'], [.5, '#375c70'], [1, '#294a61']]);
  path(sectionWet, WATER_CUT, {fill: saline});
  const fresh = gradient(defs, id + 'fresh', {x1: '.06', y1: '0', x2: '.87', y2: '.32'}, [[0, '#779693'], [.56, '#5c8791'], [1, '#528192']]);
  const upperWater = path(sectionWet, '', {fill: fresh});
  const upperClip = clip(defs, id + 'upperLane', '');
  const lowerClip = clip(defs, id + 'lowerLane', '');
  const mixStrips = Array.from({length: 10}, () => path(sectionWet, '', {fill: '#86aea9', opacity: 0}));
  const wisps = fineLine(sectionWet, '', '#c2d5be', 1.35, 0);
  const lower = add(sectionWet, 'g', {'clip-path': ref(id + 'lowerLane')});
  const upper = add(sectionWet, 'g', {'clip-path': ref(id + 'upperLane')});
  const floodInk = makeArrowInk(lower, '#d5eee5', '#294c61');
  const ebbInk = makeArrowInk(upper, '#fff1ce', '#35535c');
  fineLine(root, BED, '#443f34', 5, .96);
  fineLine(root, BED, '#cfb78e', 1.5, .87);
  fineLine(root, `M0 ${WATER_LINE}H1280`, '#d5e2cd', 2.1, .95);

  const register = add(root, 'g', {opacity: .88});
  path(register, `M${MOUTH} 430V463M${MOUTH} 471v132`,
    {fill: 'none', stroke: '#e5dbc1', 'stroke-width': 1.45, 'stroke-dasharray': '4 5'});
  fineLine(register, `M${MOUTH - 12} ${WATER_LINE}h24`, '#fff1d0', 3.2);
  add(root, 'rect', {x: 0, y: 399, width: WIDTH, height: 43, fill: '#283e3e'});
  fineLine(root, 'M0 399H1280', '#d6c49d', 1.4, .85);
  type(root, '河道', 57, 428, {'text-anchor': 'start', 'font-size': 21});
  type(root, '外海', 1223, 428, {'text-anchor': 'end', 'font-size': 21});
  type(root, '口门纵剖', MOUTH, 428, {'font-size': 21});
  const freshLabel = annotation(root, '表层较淡', 78, 574, [183, 477], 'right', 121);
  const salineLabel = annotation(root, '近底较咸', 1104, 622, [1065, 626], 'left', 124);
  const mixingLabel = annotation(root, '混合带', 890, 577, [862, 536], 'left', 100);
  const phase = add(root, 'g');
  add(phase, 'rect', {x: 53, y: 639, width: 151, height: 49, rx: 6, fill: '#263b3d', stroke: '#cfc4a5', 'stroke-width': 1.15});
  const phaseText = type(phase, '', 111, 672, {'font-size': 27});
  const phaseIcon = fineLine(phase, '', '#f3e8c9', 2.7);
  return {reveal, upperWater, upperClip, lowerClip, mixStrips, wisps, floodInk, ebbInk, freshLabel, salineLabel, mixingLabel, phase, phaseText, phaseIcon};
}

// Integral of the smoothstep envelope. The same envelope governs speed and opacity.
function integral(start, end, t) {
  const p = clamp((t - start) / (end - start));
  return (end - start) * (p ** 3 - .5 * p ** 4) + Math.max(0, t - end);
}
function tideAt(t) {
  return {
    open: smooth(.98, 2.23, t),
    flood: smooth(2.34, 2.86, t) - smooth(5.40, 5.95, t),
    floodTravel: 112 * (integral(2.34, 2.86, t) - integral(5.40, 5.95, t)),
    ebb: smooth(6.00, 6.62, t),
    ebbTravel: 134 * integral(6.00, 6.62, t),
    mixing: smooth(9.52381, 13.68, t)
  };
}
function makeArrowInk(parent, ink, border) {
  return [fineLine(parent, '', border, 6.8, .73), fineLine(parent, '', ink, 3.5)];
}
function arrow(x, y, sign, size) {
  const tail = x - sign * size;
  const shaft = `M${xy([tail, y + 1.5])}Q${xy([x - sign * size * .5, y - 2])} ${xy([x, y])}`;
  const back = x - sign * 10;
  return shaft + `M${xy([back, y - 6.5])}L${xy([x, y])}L${xy([back, y + 6.5])}`;
}
function drawArrows(nodes, progress, alpha, sign, lane) {
  const marks = [];
  for (let i = 0; i < 7; i++) {
    const x = 235 + mod(i * 151 + 82 + sign * progress, 1057);
    const y = lane(x) + 6 * Math.sin(i * 4.4);
    marks.push(arrow(x, y, sign, 36 + 16 * noise(5500 + i * 9)));
  }
  nodes.forEach((node, i) => {
    node.setAttribute('d', marks.join(''));
    opacity(node, alpha * (i === 0 ? .73 : 1));
  });
}
function interfaceY(x, t, mixing) {
  const mouthWeight = Math.exp(-(((x - MOUTH - 68) / 289) ** 2));
  return 492 + 67 * smooth(280, 1155, x) + mouthWeight * (2 + mixing * 5) * Math.sin(x * .025 - t * 1.45);
}
function interfaceWidth(x, mixing) {
  return 1.6 + (6 + 30 * mixing) * Math.exp(-(((x - MOUTH - 76) / 293) ** 2));
}
function interfacePoints(t, mixing, fraction) {
  return Array.from({length: 97}, (_, i) => {
    const x = WIDTH * i / 96;
    return [x, interfaceY(x, t, mixing) + fraction * interfaceWidth(x, mixing)];
  });
}
function drawSection(section, t, tide) {
  const {open, flood, floodTravel, ebb, ebbTravel, mixing} = tide;
  const y = n(mix(724, 399, open));
  section.reveal.setAttribute('d', `M0 ${y}H1280V720H0Z`);
  const center = interfacePoints(t, mixing, 0);
  const upper = poly(center) + 'V454H0Z';
  section.upperWater.setAttribute('d', upper);
  section.upperClip.setAttribute('d', upper);
  section.lowerClip.setAttribute('d', poly(center) + 'V720H0Z');
  section.mixStrips.forEach((strip, i) => {
    const a = interfacePoints(t, mixing, (i - 5) / 5), b = interfacePoints(t, mixing, (i - 4) / 5);
    strip.setAttribute('d', poly(a.concat(b.reverse())) + 'Z');
    opacity(strip, (.24 + mixing * .20) * Math.sin(Math.PI * (i + .5) / 10));
  });
  const wisps = [];
  for (let i = 0; i < 20; i++) {
    const x = 500 + mod(43 * i + 23 * t, 520);
    const y = interfaceY(x, t, mixing) + (noise(8820 + i) - .5) * interfaceWidth(x, mixing);
    wisps.push(`M${xy([x, y + 3])}q17 -13 33 -3`);
  }
  section.wisps.setAttribute('d', wisps.join(''));
  opacity(section.wisps, mixing * .58);
  drawArrows(section.floodInk, floodTravel, flood, -1, x => interfaceY(x, t, mixing) + 33 + 17 * smooth(380, 945, x));
  drawArrows(section.ebbInk, ebbTravel, ebb, 1, x => 470 + 15 * smooth(365, 1100, x));
  opacity(section.freshLabel, smooth(1.84, 2.3, t));
  opacity(section.salineLabel, smooth(1.84, 2.3, t));
  opacity(section.mixingLabel, smooth(.39, .88, mixing));
  const phaseStrength = ebb > 0 ? ebb : flood;
  section.phaseText.textContent = ebb > 0 ? '退潮' : flood > 0 ? '涨潮' : '';
  section.phaseIcon.setAttribute('d', arrow(ebb > 0 ? 177 : 151, 663, ebb > 0 ? 1 : -1, 22));
  opacity(section.phase, smooth(.30, .76, phaseStrength));
}

function drawCoast(coast, t, seconds, tide) {
  const {flood, ebb, ebbTravel, mixing} = tide;
  const marks = [[], [], []];
  for (let i = 0; i < 138; i++) {
    const k = 12801 + i * 7;
    const depth = noise(k + 1);
    const drift = seconds * (5 + 19 * depth) + .42 * ebbTravel;
    const x = mod(noise(k) * 1350 + drift, 1350) - 34;
    const mouthSpread = smooth(300, 1120, x);
    const y = mix(198, 228, smooth(120, 535, x)) + (depth - .5) * mix(45, 177, mouthSpread);
    const length = (8 + 18 * noise(k + 2)) * (1 + .54 * mouthSpread);
    marks[i % 3].push(`M${xy([x, y])}q${xy([length * .43, -2 - 2 * mouthSpread])} ${xy([length, -.55])}`);
  }
  coast.glints.forEach((node, i) => {
    node.setAttribute('d', marks[i].join(''));
    opacity(node, [.52, .58, .54][i] * (1 - .78 * flood) * (.82 + .18 * ebb));
  });
  coast.plume.setAttribute('transform', `translate(${n(37 * mixing + 11 * Math.sin(t * .65))} ${n(5 * mixing)}) rotate(-5 704 246)`);
  opacity(coast.plume, .56 + .28 * mixing);
  coast.cloud.setAttribute('transform', `translate(${n(55 * Math.sin(.26 * t) + 47 * mixing)} ${n(7 * Math.sin(.3 * t))})`);
  opacity(coast.cloud, .54 + .40 * mixing);
  opacity(coast.markers, smooth(.48, 1.28, t));
}

let mounted;
export async function mount(root, context) {
  const composition = createComposition(root, {layers: [{id: 'estuary', order: 0}, {id: 'handoff', order: 1}]});
  try {
    const doc = root.ownerDocument;
    const face = new FontFace(FONT, `url(${new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href})`);
    try {
      await face.load();
      doc.fonts.add(face);
      composition.own(() => {doc.fonts.delete(face);});
    } catch { /* The text keeps the film's CJK fallback stack. */ }
    await doc.fonts.ready;
    const id = `${context.namespace}-`;
    const frame = sheet(composition.layer('estuary'));
    const defs = add(frame, 'defs');
    const coast = makeCoast(frame, defs, id + 'est-');
    const section = makeSection(frame, defs, id + 'sec-');
    const handoff = makeHandoff(sheet(composition.layer('handoff')), id + 'upstream-');
    mounted = {composition, handoff, coast, section};
    await renderAt(context);
  } catch (error) {
    mounted = undefined;
    await composition.dispose();
    throw error;
  }
}
export async function renderAt(context) {
  const frame = Math.max(START, Math.min(END, context.global_frame));
  const t = (frame - START) / 24, seconds = frame / 24;
  const tide = tideAt(t);
  drawCoast(mounted.coast, t, seconds, tide);
  drawSection(mounted.section, t, tide);
  drawHandoff(mounted.handoff, t, seconds);
}
export async function dispose() {
  const state = mounted;
  mounted = undefined;
  if (state) await state.composition.dispose();
}
