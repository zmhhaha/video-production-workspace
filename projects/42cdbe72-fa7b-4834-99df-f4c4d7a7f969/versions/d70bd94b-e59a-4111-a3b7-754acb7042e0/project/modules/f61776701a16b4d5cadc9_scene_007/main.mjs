import { createComposition } from '../../assets/film_composition.mjs';

const WIDTH = 1280, HEIGHT = 720, START = 2136, END = 2424;
const SVG = 'http://www.w3.org/2000/svg';
const FONT = 'WatershedAnnotation007';
const EYE = [40, 8.5, 14.5], AIM = [42.2, -3.22, 2.25];
const FOV = 39;
const SKY = '#acbebb', WATER = '#4e707e', GLINT = '#d8ebdf';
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
function rgb(hex) { return hex.slice(1).match(/../g).map(c => parseInt(c, 16)); }
function mixColor(a, b, p) { return a.map((value, index) => mix(value, b[index], p)); }
function color(channels) { return `rgb(${channels.map(c => Math.round(Math.max(0, Math.min(255, c)))).join(',')})`; }

// Predecessor camera and geographic recipes, expressed as SVG screen coordinates.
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
  // Match the predecessor's along-ribbon glint clock in world units.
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
    // Show the section of the inherited cap that clears the baseline water.
    const boundary = Math.sqrt(Math.max(0, 1 - (.196 / (.8 * Math.sin(Math.PI * p) ** .72)) ** (1 / .86)));
    return Array.from({length: cols + 1}, (_, j) => shape(p, (j / cols * 2 - 1) * boundary));
  });
  const rim = rows.map(row => row[0].point).concat(rows.map(row => row[cols].point).reverse());
  const outline = poly(rim) + 'Z';
  path(svg, outline, {fill: '#9a8b6b', stroke: '#c3b390', 'stroke-width': 2.1, 'stroke-opacity': .57});
  clip(defs, id, outline);
  const island = add(svg, 'g', {'clip-path': `url(#${id})`});
  for (let j = 0; j < cols; j++) {
    for (let i = strips - 1; i >= 0; i--) {
      const cells = [rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]];
      path(island, poly(cells.map(cell => cell.point)) + 'Z', {fill: cells[2].tone, stroke: cells[2].tone, 'stroke-width': .8});
    }
  }
}
const shoreV = x => .941 + .018 * Math.sin(2 * x) + .009 * Math.cos(4.1 * x);
function makeSurface(svg, id) {
  const defs = add(svg, 'defs');
  const sky = gradient(defs, id + 'sky', {x2: '.26', y2: '1'}, [[0, '#bfd0ca'], [.5, SKY], [1, '#91a9a2']]);
  add(svg, 'rect', {width: WIDTH, height: HEIGHT, fill: sky});
  makeTerrain(svg);
  const trunk = sampleTrunk();
  const main = band(trunk, 20, 66, () => 0, () => 1);
  const riverFill = gradient(defs, id + 'river', {x1: '0', y1: '.04', x2: '.36', y2: '1'},
    [[0, '#a4baba'], [.28, '#73929a'], [.66, WATER], [1, '#456674']]);
  path(svg, main, {fill: riverFill, stroke: '#526c6b', 'stroke-width': 1.5});
  clip(defs, id + 'riverShape', main);
  const lake = add(svg, 'g', {'clip-path': `url(#${id}riverShape)`});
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
  makeSandbar(svg, defs, id + 'bar');
  const wash = gradient(defs, id + 'daylight', {cx: '.19', cy: '.04', r: '.91'}, [[0, '#fff3cc', .6], [1, '#fff3cc', 0]], 'radialGradient');
  const daylight = add(svg, 'rect', {width: WIDTH, height: HEIGHT, fill: wash, opacity: 0});
  return {trunk, lights, daylight, anchor: trunk.point(46.5, .97)};
}
function setCurrent(surface, seconds) {
  const {trunk, lights} = surface;
  const bins = [[], [], [], []];
  const total = trunk.rows.at(-1).dist;
  for (let i = 0; i < 109; i++) {
    const k = 41891 + i * 11;
    const lane = i % 6;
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
function makeRain(svg) {
  return [['#263e4626', 1.35], ['#e2efee38', 1.05]].map(([stroke, width]) =>
    path(svg, '', {fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round'}));
}
function setRain(paths, frame, t) {
  const lines = [[], []];
  for (let i = 0; i < 106; i++) {
    const k = 55021 + i * 9, depth = noise(k + 1);
    const life = 191 + 280 * depth, floor = 110 + 630 * noise(k + 3);
    const y = floor - life + mod(noise(k) * life + frame * (7.1 + 9.5 * depth), life);
    const x = 1370 * noise(k + 2) - .24 * y, len = Math.min(floor - y, 7 + 20 * depth);
    lines[i % 4 ? 1 : 0].push(`M${xy([x, y])}l${xy([-.24 * len, len])}`);
  }
  paths.forEach((mark, i) => {
    mark.setAttribute('d', lines[i].join(''));
    mark.setAttribute('opacity', .067 * (1 - smooth(.12, .93, t)));
  });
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
function annotation(parent, text, x, y, point, direction, width) {
  const label = add(parent, 'g', {opacity: 0});
  const startX = direction === 'right' ? x + width : x;
  const bend = direction === 'right' ? startX + 24 : startX - 24;
  const leader = `M${startX} ${y}H${bend}L${xy(point)}`;
  path(label, leader, {fill: 'none', stroke: '#3a3d34', 'stroke-width': 4.2, 'stroke-linecap': 'round'});
  path(label, leader, {fill: 'none', stroke: '#f1e7ce', 'stroke-width': 1.45, 'stroke-linecap': 'round'});
  add(label, 'circle', {cx: point[0], cy: point[1], r: 3.1, fill: '#deeee1', stroke: '#344747', 'stroke-width': 1});
  add(label, 'rect', {x, y: y - 21, width, height: 42, rx: 6, fill: '#293a36', 'fill-opacity': .95, stroke: '#efe7cd', 'stroke-opacity': .63});
  const type = add(label, 'text', {x: x + width / 2, y: y + 8, fill: '#fff0d7', 'font-size': 23, 'font-family': `${FONT}, Noto Sans CJK SC, Noto Sans SC, sans-serif`, 'text-anchor': 'middle'});
  type.textContent = text;
  return label;
}

function makeSection(svg, id, anchor) {
  const defs = add(svg, 'defs');
  const rimX = anchor[0] - 14, rimY = anchor[1] + 19;
  const spring = [rimX, rimY];
  const crest = x => rimY - 97 * (1 - smooth(0, rimX, x))
    + 10 * Math.sin((x - rimX) * .0085) + 4 * Math.sin((x - rimX) * .021);
  const crestPoints = Array.from({length: 97}, (_, i) => {const x = 1280 * i / 96; return [x, crest(x)];});
  crestPoints.push(spring);
  crestPoints.sort((a, b) => a[0] - b[0]);
  const crestPath = poly(crestPoints);
  const cut = crestPath + 'V720H0Z';
  const reveal = clip(defs, id + 'reveal', 'M0 720H1280V720H0Z');
  clip(defs, id + 'soil', cut);
  const group = add(svg, 'g', {'clip-path': `url(#${id}reveal)`});
  const earth = add(group, 'g', {'clip-path': `url(#${id}soil)`});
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
  // Branches follow the spaces between the same grains that overpaint the water.
  const node = (i, j) => grid[j][i];
  function run(from, to, row) { return grid[row].slice(from, to + 1); }
  const merge = node(column - 2, 2);
  const routes = [
    {start: 3.18, end: 7.35, points: [...run(6, 9, 2), ...run(9, 13, 3), ...run(13, column - 2, 2)]},
    {start: 4.03, end: 7.55, points: [...run(7, 10, 5), ...run(10, 15, 4), ...run(15, column - 2, 3), merge]},
    {start: 4.72, end: 7.42, points: [...run(11, 15, 1), ...run(15, column - 3, 2), merge]},
    {start: 7.35, end: 8.18, points: [merge, node(column - 1, 2), node(column - 1, 1), node(column, 1), spring]}
  ].map(route => {
    const d = poly(route.points);
    const halo = path(traces, d, {stroke: '#638590', 'stroke-width': 19, opacity: 0, pathLength: 100});
    const body = path(traces, d, {stroke: '#8fb4b9', 'stroke-width': 8, opacity: 0, pathLength: 100});
    const front = path(traces, d, {stroke: '#c2d9ce', 'stroke-width': 3.4, opacity: 0, pathLength: 100});
    return {...route, halo, body, front};
  });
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
      if (drop < .7) {
        add(grains, 'ellipse', {cx: n(center[0] - 9 + 17 * drop), cy: n(center[1] + 3), rx: 2.9, ry: 1.6, fill: '#594f3f', opacity: .42});
      }
    }
  }
  path(group, crestPath, {fill: 'none', stroke: '#564f40', 'stroke-width': 10, 'stroke-linejoin': 'round'});
  path(group, crestPath, {fill: 'none', stroke: '#a3a07d', 'stroke-width': 3.2, 'stroke-linejoin': 'round'});
  const creek = add(svg, 'g', {opacity: 0});
  const intake = [anchor[0] + 8, anchor[1] - 15];
  const out = [anchor[0] + 41, anchor[1] - 22];
  const channel = `M${xy(spring)} Q${xy([rimX + 4, rimY - 8])} ${xy(intake)} T${xy(out)}`;
  path(creek, channel, {fill: 'none', stroke: '#55594c', 'stroke-width': 10, 'stroke-linecap': 'round'});
  path(creek, channel, {fill: 'none', stroke: WATER, 'stroke-width': 6.3, 'stroke-linecap': 'round'});
  const joined = path(creek, channel, {fill: 'none', stroke: '#a6c5c1', 'stroke-width': 2.3, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': '17 22', opacity: 0});
  const eddies = Array.from({length: 3}, () => path(svg, '', {fill: 'none', stroke: '#d8eee0', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0}));
  const pore = annotation(group, '孔隙', 61, crest(100) + 102, node(7, 2), 'right', 84);
  const outlet = annotation(group, '岸边渗出', Math.min(1100, rimX + 104), Math.min(672, rimY + 76), spring, 'left', 135);
  return {reveal, routes, creek, joined, eddies, pore, outlet, anchor, rimY, out};
}
function setSection(section, t, seconds) {
  const open = smooth(1.928571, 3.72, t);
  const bottom = mix(722, 345, open);
  section.reveal.setAttribute('d', `M0 ${n(bottom + 6)}Q430 ${n(bottom - 15)} 1280 ${n(bottom + 3)}V720H0Z`);
  section.creek.setAttribute('opacity', smooth(2.86, 3.72, t));
  for (const route of section.routes) {
    const elapsed = smooth(route.start, route.end, t);
    const p = 100 * elapsed;
    for (const [node, alpha] of [[route.halo, .78], [route.body, .88]]) {
      node.setAttribute('stroke-dasharray', `${n(p)} 125`);
      node.setAttribute('opacity', alpha * smooth(route.start, route.start + .22, t));
    }
    route.front.setAttribute('stroke-dasharray', `5 120`);
    route.front.setAttribute('stroke-dashoffset', n(5 - p));
    route.front.setAttribute('opacity', smooth(.012, .13, elapsed) * (1 - .78 * smooth(.94, 1, elapsed)));
  }
  // One arrival envelope connects the final pore, the seep and the added surface ripples.
  const seep = smooth(7.96, 8.43, t);
  section.joined.setAttribute('opacity', seep * .91);
  section.joined.setAttribute('stroke-dashoffset', n(-mod(seconds * 44, 39)));
  const [x, y] = section.out;
  section.eddies.forEach((ripple, i) => {
    const p = mod((t - 8.13) * 1.09 - i / 3, 1);
    const xx = x + 57 * p, yy = y + p * 5 - Math.sin(p * 2.9) * 4;
    const w = 9 + 10 * p;
    ripple.setAttribute('d', `M${n(xx - w)} ${n(yy)}q${n(w)} ${n(-4.4 + p * 2)} ${n(w * 2)} 0`);
    ripple.setAttribute('opacity', seep * smooth(0, .13, p) * (1 - smooth(.53, 1, p)) * .87);
  });
  section.pore.setAttribute('opacity', smooth(3.34, 3.87, t));
  section.outlet.setAttribute('opacity', smooth(7.98, 8.55, t));
}

let mounted;
export async function mount(root, context) {
  const composition = createComposition(root, {layers: [
    {id: 'surface', order: 0}, {id: 'weather', order: 1}, {id: 'section', order: 2}
  ]});
  try {
    const doc = root.ownerDocument;
    const prefix = `${context.namespace}-`;
    const face = new FontFace(FONT, `url(${new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href})`);
    try {
      await face.load();
      doc.fonts.add(face);
      composition.own(() => {doc.fonts.delete(face);});
    } catch { /* Use the same CJK fallback stack as the predecessor. */ }
    await doc.fonts.ready;
    const surface = makeSurface(sheet(composition.layer('surface')), prefix);
    const rain = makeRain(sheet(composition.layer('weather')));
    const section = makeSection(sheet(composition.layer('section')), prefix, surface.anchor);
    mounted = {composition, surface, rain, section};
    await renderAt(context);
  } catch (error) {
    mounted = undefined;
    await composition.dispose();
    throw error;
  }
}
export async function renderAt(context) {
  const frame = Math.max(START, Math.min(END, context.global_frame));
  const seconds = frame / 24, t = (frame - START) / 24;
  setCurrent(mounted.surface, seconds);
  setRain(mounted.rain, frame, t);
  setSection(mounted.section, t, seconds);
  mounted.surface.daylight.setAttribute('opacity', .42 * smooth(8.571429, 11.86, t));
}
export async function dispose() {
  const state = mounted;
  mounted = undefined;
  if (state) await state.composition.dispose();
}
