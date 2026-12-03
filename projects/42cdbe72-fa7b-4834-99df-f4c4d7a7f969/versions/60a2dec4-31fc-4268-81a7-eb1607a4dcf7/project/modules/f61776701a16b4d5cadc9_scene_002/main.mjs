import { createComposition } from '../../assets/film_composition.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const START = 576;
const END = 888;
const CONTACT = 204;
const SEAM = [679, 539];
const STONE_MARK = [[713, 515], [756, 525], [735, 542]];
const BANK_EDGE = 'M604 -48 C656 175 748 384 849 512 C882 561 894 624 918 641 C949 663 1070 663 1148 681 Q1230 698 1325 735';
const PAVING = BANK_EDGE + ' L1325 770 H-50 V-48 Z';
const BANK = BANK_EDGE + ' L1350 760 V-48 Z';
const SOIL = 'M944 544 C934 514 978 477 1037 477 C1070 477 1092 500 1129 492 C1178 481 1221 500 1246 523 C1281 555 1245 599 1199 614 C1154 630 1125 599 1089 603 C1034 616 968 585 944 544 Z';
const GRATE = 'M1154 676 L1221 689 L1198 725 L1128 708 Z';
const LEAF_EVENTS = [[986, 453, 5.5], [1049, 462, 6.1], [1134, 444, 4.8]];
const SOIL_EVENTS = [[1089, 540, 30], [1159, 558, 31], [1056, 565, 22], [1208, 533, 22]];

// Fixed section coordinates. The inlet is the mapped courtyard grate at the top of the riser.
const FACE = 'M0 298 H717 C759 300 785 319 819 356 C863 406 930 430 967 485 C1000 534 982 578 953 617 Q911 668 886 729 H0Z';
const DITCH = 'M964 489 C1004 503 1032 524 1088 545 C1169 573 1243 567 1300 605 V740 H899 C913 675 939 650 968 607 C997 565 997 529 964 489Z';
const PIPE = 'M652.65 279.8 L652.65 345 Q652.65 379 688 390 L967 485';
const FLOW = PIPE + ' C982 493 980 525 1009 546 C1061 583 1132 592 1191 625 S1268 668 1308 697';
const GRASS_TRACES = ['M523 141 Q547 151 556 163 T577 180', 'M604 169 Q616 175 629 193', 'M559 191 Q576 200 589 216'];
let mounted = null;

function clamp(value) { return Math.min(1, Math.max(0, value)); }
function smooth(start, end, value) {
  const p = clamp((value - start) / (end - start));
  return p * p * (3 - 2 * p);
}
function mix(a, b, p) { return a + (b - a) * p; }
function mod(a, b) { return ((a % b) + b) % b; }
function noise(key) {
  let n = Math.imul(key ^ 0x5b4a39, 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
const num = x => +x.toFixed(3);
const point = ([x, y]) => `${num(x)} ${num(y)}`;
const poly = points => 'M' + points.map(point).join('L') + 'Z';
const paint = (d, fill, extra = '') => `<path d='${d}' fill='${fill}' ${extra}/>`;
const stroke = (d, color, width, extra = '') => paint(d, 'none', `stroke='${color}' stroke-width='${width}' ${extra}`);
const ellipse = (x, y, rx, ry, fill, angle = 0) => `<ellipse cx='${num(x)}' cy='${num(y)}' rx='${num(rx)}' ry='${num(ry)}' fill='${fill}' ${angle ? `transform='rotate(${num(angle)} ${num(x)} ${num(y)})'` : ''}/>`;

function makeArt(prefix) {
  const definitions = [];
  const id = name => `${prefix}-${name}`;
  const ref = name => `url(#${id(name)})`;
  function stops(values) {
    return values.map(([offset, color]) => {
      const alpha = color.length === 9 && color[0] === '#';
      return `<stop offset='${offset}' stop-color='${alpha ? color.slice(0, 7) : color}'${alpha ? ` stop-opacity='${parseInt(color.slice(7), 16) / 255}'` : ''}/>`;
    }).join('');
  }
  function linear(name, coords, values) {
    const [x1, y1, x2, y2] = coords;
    definitions.push(`<linearGradient id='${id(name)}' gradientUnits='userSpaceOnUse' x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}'>${stops(values)}</linearGradient>`);
    return ref(name);
  }
  function rad(name, values, extra = '') {
    definitions.push(`<radialGradient id='${id(name)}' ${extra}>${stops(values)}</radialGradient>`);
    return ref(name);
  }
  function clip(name, d) {
    definitions.push(`<clipPath id='${id(name)}'>${paint(d, 'white')}</clipPath>`);
    return ref(name);
  }
  function fog(name, color) { return rad(name, [[0, color], [1, color.slice(0, 7) + '00']]); }
  return { definitions, id, ref, linear, rad, clip, fog };
}

function stonePoint(u, v) {
  const depth = 1 - .102 * (u + v);
  return [SEAM[0] + (295 * u - 264 * v) / depth, SEAM[1] + (126 * u + 95 * v) / depth];
}

function stoneTile(art, u, v, warm, cold, reflections) {
  const corners = [[u, v], [u + 1, v], [u + 1, v + 1], [u, v + 1]].map(([a, b]) => stonePoint(a, b));
  if (corners.every(([x]) => x < -8) || corners.every(([x]) => x > 1300) ||
      corners.every(([, y]) => y < -8) || corners.every(([, y]) => y > 728)) return '';
  const key = 5000 + (u + 5) * 901 + (v + 5) * 88;
  const left = u + .017;
  const right = u + .981;
  const top = v + .026;
  const bottom = v + .973;
  const uv = [[left + .015, top], [mix(left, right, .39), top + .005], [right - .024, top],
    [right, top + .023], [right - .004, mix(top, bottom, .62)], [right, bottom - .021],
    [right - .021, bottom], [mix(left, right, .51), bottom - .006], [left + .018, bottom],
    [left, bottom - .017], [left, top + .025]];
  const tile = poly(uv.map(([a, b]) => stonePoint(a, b)));
  const [cx, cy] = stonePoint(u + .5, v + .5);
  const tone = Math.round(95 + 32 * noise(key));
  const gradient = art.linear(`tile-${key}`, [cx - 39, cy - 95, cx + 56, cy + 91], [
    [0, `rgb(${tone + 35},${tone + 39},${tone + 34})`],
    [.6, `rgb(${tone + 10},${tone + 16},${tone + 12})`],
    [1, `rgb(${tone - 14},${tone - 6},${tone - 5})`]
  ]);
  const tileClip = art.clip(`tile-clip-${key}`, tile);
  const scale = Math.min(2.65, Math.max(.38, (stonePoint(u + 1.5, v + .5)[0] - cx) / 295));
  const details = [];
  for (let i = 0; i < 14; i++) {
    const seed = key + 17 * i;
    const [x, y] = stonePoint(u + noise(seed), v + noise(seed + 1));
    details.push(ellipse(x, y, scale * (12 + 43 * noise(seed + 2)), scale * (4 + 16 * noise(seed + 3)),
      i % 2 ? cold : warm, (noise(seed + 4) - .5) * 68.75));
  }
  for (let i = 0; i < 158; i++) {
    const seed = key + 331 + 7 * i;
    const [x, y] = stonePoint(u + noise(seed), v + noise(seed + 1));
    const size = scale * (.35 + 2.9 * noise(seed + 2) ** 3);
    details.push(ellipse(x, y, size, size * (.26 + noise(seed + 3) * .65),
      i % 4 < 2 ? '#27343851' : i % 4 === 2 ? '#eee1b97d' : '#d9ded25a', 24.06));
  }
  for (let i = 0; i < 7; i++) {
    const seed = key + i * 13 + 1800;
    const [x, y] = stonePoint(u + noise(seed), v + noise(seed + 1));
    const len = scale * (8 + 21 * noise(seed + 2));
    details.push(stroke(`M${x} ${y} l${len * .33} ${len * .05} ${len * .21} ${len * .18} ${len * .37} ${len * .04}`,
      i % 2 ? '#35454848' : '#e0d7bd44', .65 + .38 * scale));
  }
  const rim = [[left + .025, bottom - .004], [mix(left, right, .51), bottom - .01],
    [right - .024, bottom - .004], [right - .006, bottom - .023], [right - .008, top + .026]];
  return paint(tile, gradient) + `<g clip-path='${tileClip}'>${details.join('')}${reflections}` +
    stroke(tile, '#283638c0', 6 * scale) + stroke('M' + rim.map(([a, b]) => point(stonePoint(a, b))).join('L'), '#d8ded182', 2.5 * scale) + '</g>';
}

const LEAF_TONES = [
  ['#2e473d', '#546d51', '#8d9f73'], ['#3e5141', '#73845c', '#b2b890'],
  ['#263e37', '#4a6551', '#82967c'], ['#4a543f', '#788462', '#9b9f78']
];

function leaf(art, name, root, tip, width, arc, toneIndex, vein) {
  const [x, y] = root;
  const [tx, ty] = tip;
  const dx = tx - x;
  const dy = ty - y;
  const length = Math.hypot(dx, dy);
  const nx = -dy / length;
  const ny = dx / length;
  const a = [x + dx * .31 + nx * arc, y + dy * .31 + ny * arc];
  const b = [x + dx * .65 + nx * arc, y + dy * .65 + ny * arc];
  const offset = (p, w) => point([p[0] + nx * w, p[1] + ny * w]);
  const hull = `M${point(root)} C${offset(a, -width)} ${offset(b, -width)} ${point(tip)} C${offset(b, width * .64)} ${offset(a, width * .55)} ${point(root)}Z`;
  const [dark, mid, pale] = LEAF_TONES[toneIndex];
  const fill = vein ? art.linear(name, [a[0] + nx * width, a[1] + ny * width, a[0] - nx * width, a[1] - ny * width],
    [[0, dark], [.46, mid], [1, pale]]) : (noise(x + y) > .58 ? mid : dark);
  return paint(hull, fill) + (vein ? stroke(`M${point(root)} C${point(a)} ${point(b)} ${point(tip)}`, '#ced9ae75', Math.min(1.15, width * .19)) : '');
}

function paintFoliage(art) {
  const plants = [];
  for (let i = 0; i < 225; i++) {
    const k = 58000 + i * 12;
    const x = 635 + 675 * noise(k);
    const y = 15 + 697 * noise(k + 1);
    if (y > 473 && y < 614 && x > 931 && x < 1246) continue;
    plants.push([x, y, (10 + y * .085) * (.52 + .68 * noise(k + 2)), k]);
  }
  plants.sort((a, b) => a[1] - b[1]);
  const shadow = art.fog('tuft-shade', '#202d29a5');
  const tufts = [];
  for (const [x, y, size, key] of plants) {
    tufts.push(ellipse(x, y, size * .67, size * .18, shadow, 14.3));
    for (let i = 0; i < 9; i++) {
      const k = key + 5 * i;
      const spread = (noise(k) - .5) * size * 1.82;
      const rise = size * (.36 + .74 * noise(k + 1));
      tufts.push(leaf(art, `blade-${key}-${i}`, [x + (noise(k + 2) - .5) * size * .31, y], [x + spread, y - rise],
        size * (.028 + .056 * noise(k + 3)), Math.sign(spread) * rise * .18, i % 4, false));
    }
  }
  const heroLeaves = [
    [[1020, 491], [939, 422], 11, 20, 2], [[1020, 489], [1004, 372], 12, -23, 0],
    [[1020, 488], [1075, 406], 13, -22, 3], [[1112, 497], [1093, 385], 12, 21, 2],
    [[1112, 497], [1179, 397], 14, -21, 0], [[1020, 491], LEAF_EVENTS[0], 16, 32, 1],
    [[1020, 490], LEAF_EVENTS[1], 15, -34, 0], [[1112, 498], LEAF_EVENTS[2], 16, -36, 1]
  ];
  const leafShade = art.fog('leaf-shade', '#27383398');
  const heroes = ellipse(1030, 483, 87, 23, leafShade, 10.9) + ellipse(1120, 491, 59, 20, leafShade, 12) +
    heroLeaves.map(([base, [x, y], w, arc, tone], i) => leaf(art, `hero-${i}`, base, [x, y], w, arc, tone, true)).join('');
  const drops = LEAF_EVENTS.map(([x, y, size], i) => {
    const cy = y + size * .72;
    const tip = `${x} ${y - 1.4}`;
    const body = `M${tip} C${x - size * 1.16} ${y + size * .34} ${x - size} ${cy + size * .82} ${x} ${cy + size} C${x + size * 1.04} ${cy + size * .85} ${x + size * 1.16} ${cy - size * .43} ${tip}Z`;
    const glass = art.linear(`drop-${i}`, [x - size, y, x + size, cy + size],
      [[0, '#b1cac8e6'], [.47, '#627f7de8'], [.76, '#284447eb'], [1, '#d8e9d9']]);
    return paint(body, glass, `stroke='#2e494ccc' stroke-width='1.05'`) +
      ellipse(x - size * .32, cy - size * .08, size * .24, size * .41, '#f1f6e8f5', 14.9) +
      ellipse(x + size * .26, cy + size * .60, size * .39, size * .13, '#c2e2e0da', -17.2);
  }).join('');
  return `<g clip-path='${art.ref('bank-clip')}'>${tufts.join('')}</g>${heroes}${drops}`;
}

function seamPoint(distance) { return [SEAM[0] + distance, SEAM[1] + distance * 126 / 295]; }
function bezier(a, b, c, d, t) {
  const s = 1 - t;
  return a.map((v, i) => s ** 3 * v + 3 * s * s * t * b[i] + 3 * s * t * t * c[i] + t ** 3 * d[i]);
}
function buildRoute() {
  const points = [];
  for (let d = -610; d < 228; d += 8) points.push(seamPoint(d));
  points.push(seamPoint(228));
  for (let i = 1; i <= 24; i++) points.push(bezier(seamPoint(228), [936, 649], [1069, 662], [1148, 681], i / 24));
  for (let i = 1; i <= 8; i++) points.push(bezier([1148, 681], [1159, 683], [1171, 685], [1181, 692], i / 8));
  let distance = 0;
  return points.map(([x, y], i) => {
    if (i) distance += Math.hypot(x - points[i - 1][0], y - points[i - 1][1]);
    return { x, y, distance };
  });
}
const ROUTE = buildRoute();
const LENGTH = ROUTE[ROUTE.length - 1].distance;
function routePoint(distance) {
  const target = Math.max(0, Math.min(LENGTH, distance));
  let lo = 0;
  let hi = ROUTE.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (ROUTE[mid].distance <= target) lo = mid;
    else hi = mid;
  }
  const a = ROUTE[lo];
  const b = ROUTE[hi];
  const p = (target - a.distance) / (b.distance - a.distance);
  return [mix(a.x, b.x, p), mix(a.y, b.y, p)];
}
function streamRibbon() {
  const upper = [];
  const lower = [];
  for (let d = 0; ; d = Math.min(LENGTH, d + 7)) {
    const [x, y] = routePoint(d);
    const spread = (2.1 + 3.8 * smooth(250, 970, d) + .55 * Math.sin(d * .072)) *
      (.2 + .8 * smooth(0, 64, d)) * (.18 + .82 * smooth(0, 24, LENGTH - d));
    upper.push([x, y - spread]);
    lower.push([x, y + spread * .68]);
    if (d === LENGTH) break;
  }
  return poly(upper.concat(lower.reverse()));
}

function plate(art) {
  const bankClip = art.clip('bank-clip', BANK);
  const pavingClip = art.clip('paving-clip', PAVING);
  const soilClip = art.clip('soil-clip', SOIL);
  const grateClip = art.clip('grate-clip', GRATE);
  const bank = art.linear('bank', [925, 25, 1190, 650], [[0, '#75857b'], [.53, '#586a55'], [1, '#3a473b']]);
  const soil = art.linear('soil', [1005, 481, 1112, 613], [[0, '#8d8070'], [.45, '#756b5b'], [1, '#534d45']]);
  const warm = art.fog('stone-warm', '#c0aa8a61');
  const cold = art.fog('stone-cold', '#353f436b');
  const reflections = [[514, 506, 505, 91, '#e5ede5a0', .26], [409, 480, 307, 33, '#deeee780', .29],
    [906, 422, 278, 56, '#cadfe680', -.29], [1171, 557, 207, 97, '#293c4d80', -.46],
    [133, 675, 451, 149, '#2a3b436e', -.31]].map(([x, y, rx, ry, color, a], i) =>
    ellipse(x, y, rx, ry, art.fog(`stone-light-${i}`, color), a * 180 / Math.PI)).join('');
  const tiles = [];
  for (let u = -13; u <= 3; u++) for (let v = -13; v <= 3; v++) tiles.push(stoneTile(art, u, v, warm, cold, reflections));
  const stone = art.linear('stone-mark', [719, 515, 738, 541], [[0, '#bfb096'], [.52, '#aca18a'], [1, '#908772']]);
  const flecks = [];
  for (let i = 0; i < 13; i++) {
    const p = noise(9410 + i * 2);
    const q = noise(9411 + i * 2) * (1 - p);
    flecks.push(ellipse(713 + 43 * p + 22 * q, 515 + 10 * p + 27 * q, .6 + p * .8, .54, '#655e4f7d'));
  }
  const mossColors = ['#a6ab7785', '#263e38aa', '#727c5399', '#adb59a53', '#33463891'];
  const mossGradients = mossColors.map((c, i) => art.fog(`moss-${i}`, c));
  const moss = [];
  for (let i = 0; i < 510; i++) {
    const k = 40200 + i * 9;
    const y = noise(k + 1) * 720;
    const r = 5 + (16 + y * .045) * noise(k + 2);
    moss.push(ellipse(620 + noise(k) * 680, y, r * 1.46, r * .60, mossGradients[i % 5], 14.3));
  }
  const grains = [];
  for (let i = 0; i < 560; i++) {
    const k = 48820 + i * 7;
    const x = 929 + noise(k) * 355;
    const y = 471 + noise(k + 1) * 161;
    const r = .5 + 5.4 * noise(k + 2) ** 3;
    grains.push(ellipse(x + .9, y + .8, r, r * .59, '#282c2c7c', 11.46),
      ellipse(x, y, r * .94, r * .56, i % 4 ? '#a2987f64' : '#bcb396a8', 11.46));
  }
  const wet = art.fog('wet-soil', '#283739de');
  const wetEdge = art.fog('wet-edge', '#2e322d96');
  const marks = SOIL_EVENTS.map(([x, y, r]) => ellipse(x, y, r, r * .48, wet, 9.17) +
    ellipse(x + 7, y + 4, r * .58, r * .31, wetEdge, 21.77)).join('');
  const vignette = art.rad('vignette', [[.335, '#16282b00'], [1, '#18262d65']],
    `gradientUnits='userSpaceOnUse' cx='649' cy='358' r='809' fx='659' fy='339'`);
  const impact = art.fog('impact', '#405c656e');
  const ribbon = streamRibbon();
  const streamClip = art.clip('stream-clip', ribbon);
  const streamFill = art.linear('stream', [90, 282, 1170, 688], [[0, '#8da6aa55'], [.43, '#6e939ec5'], [1, '#759aa6e1']]);
  const lowStream = art.linear('low-stream', [...SEAM, ...seamPoint(239)], [[0, '#a1b6b5ce'], [.23, '#698b9ad9'], [.81, '#74949cbe'], [1, '#aac3c750']]);
  const seamTop = [];
  const seamBottom = [];
  for (let i = 0; i <= 34; i++) {
    const q = i / 34;
    const [x, y] = seamPoint(239 * q);
    const spread = 7.8 * (1 - .94 * smooth(.75, 1, q));
    seamTop.push([x, y - spread * (.68 + .10 * Math.sin(q * 24))]);
    seamBottom.push([x, y + spread * (.52 + .085 * Math.cos(q * 31))]);
  }
  const iron = art.linear('iron', [1154, 676, 1171, 720], [[0, '#808e88'], [.4, '#5e706d'], [1, '#414f50']]);
  const slots = [];
  for (let i = 0; i < 7; i++) {
    const d = `M${1157 + i * 9.1} ${682 + i * 1.75} l-19 28`;
    slots.push(stroke(d, '#a0ae9f80', 5.7), stroke(d, '#1d2a2cf5', 3.9));
  }
  const feather = art.linear('plate-feather', [1236, 0, 1280, 0], [[0, '#00000000'], [1, '#000000']]);
  art.definitions.push(`<mask id='${art.id('plate-mask')}' maskUnits='userSpaceOnUse' x='0' y='0' width='1280' height='720'><rect width='1280' height='720' fill='white'/><rect id='${art.id('feather')}' width='1280' height='720' fill='${feather}'/></mask>`);
  return `<g id='${art.id('plate')}'><g mask='${art.ref('plate-mask')}'>
    <rect width='1280' height='720' fill='${bank}'/>
    <g clip-path='${bankClip}'>${moss.join('')}${paint(SOIL, soil)}<g clip-path='${soilClip}'>${grains.join('')}${ellipse(1147, 531, 105, 44, art.fog('soil-light', '#b8b8a045'), 6.9)}</g></g>
    <g clip-path='${pavingClip}'><rect width='1280' height='720' fill='#39474a'/>${tiles.join('')}${paint(poly(STONE_MARK), stone)}
    ${stroke('M713 515 L756 525 L735 542', '#ddd0b99e', 1.35)}${stroke('M735 542 L713 515 M720 522 l17 4 6 3', '#524d435f', 1.2)}${flecks.join('')}</g>
    ${stroke(BANK_EDGE, '#303d3bf0', 29)}${stroke(BANK_EDGE, '#777a65', 19, `transform='translate(7 -7)'`)}
    ${stroke(BANK_EDGE, '#999985a3', 10, `transform='translate(7 -7)'`)}${stroke(BANK_EDGE, '#c5c8b37e', 1.7, `transform='translate(10 -10)'`)}
    ${stroke(BANK_EDGE, '#4e5c5c', 8, `transform='translate(-6 4)'`)}<rect width='1280' height='720' fill='${vignette}'/>
    <g id='${art.id('early-rain')}'>${rainStrokes(art, 'early')}</g>
    ${ellipse(672, 530, 70, 16, impact, 13.75)}${stroke('M672 528 Q675 531 679 539', '#677f84cd', 8.8)}${stroke('M672 528 Q675 531 679 539', '#c3d9d8b7', 2.81)}
    ${paint(poly(seamTop.concat(seamBottom.reverse())), lowStream)}
    ${paint(ribbon, streamFill)}
    <g id='${art.id('hard-extra')}' clip-path='${pavingClip}'>
      ${stroke('M154 296 C317 345 501 425 679 522 S839 596 906 625 Q1008 654 1094 662', '#416876bc', 35)}
      ${stroke('M154 296 C317 345 501 425 679 522 S839 596 906 625 Q1008 654 1094 662', '#86afbd9c', 27)}
      ${stroke('M154 296 C317 345 501 425 679 522 S839 596 906 625 Q1008 654 1094 662', '#d1e5dfba', 2.9, `id='${art.id('hard-wake')}' stroke-dasharray='23 35 9 54 50 29'`)}
    </g>
    <g clip-path='${streamClip}'>${stroke('', '#b6d6dc77', 3.4, `id='${art.id('stream-aura')}'`)}${stroke('', '#ecf5e7e8', 1.55, `id='${art.id('stream-bright')}'`)}${stroke('', '#d0e8e9bd', 1.08, `id='${art.id('stream-soft')}'`)}</g>
    ${paint(GRATE, 'none', `stroke='#3f4949' stroke-width='6'`)}${paint(GRATE, iron)}
    <g clip-path='${grateClip}'>${slots.join('')}${stroke('M1168 688 Q1180 689 1182 702', '#c7e8e7', 2.8, `id='${art.id('intake')}' stroke-dasharray='6 16'`)}</g>
    ${stroke('M1128 708 L1154 676 L1221 689', '#d5e0d08c', 1.5)}
    <g clip-path='${soilClip}'>${marks}</g>${paintFoliage(art)}
  </g></g>`;
}

function rainStrokes(art, name) {
  return stroke('', '#263e4626', 1.35, `id='${art.id(name + '-dark')}'`) +
    stroke('', '#e2efee38', 1.05, `id='${art.id(name + '-light')}'`);
}

function section(art) {
  const hill = art.linear('hill', [754, 0, 1131, 410], [[0, '#586a55'], [.52, '#637363'], [1, '#424d40']]);
  const bankLight = art.fog('hill-light', '#b9c5aa54');
  const earth = art.linear('earth', [276, 287, 558, 732], [[0, '#8a7c66'], [.12, '#756957'], [.55, '#625447'], [1, '#3e4038']]);
  const faceClip = art.clip('face', FACE);
  const ditchClip = art.clip('ditch', DITCH);
  const ditchFill = art.linear('ditch-water', [974, 481, 1213, 689], [[0, '#65828a'], [.34, '#73929a'], [.8, '#4e707e'], [1, '#385765']]);
  const turf = art.linear('turf-lip', [717, 287, 833, 391], [[0, '#798469'], [1, '#384436']]);
  const pathWall = art.linear('wall', [653, 299, 677, 472], [[0, '#aaa694'], [.66, '#878d82'], [1, '#566363']]);
  const strata = [
    ['M-20 342 C204 326 286 349 430 355 S691 332 795 371 L959 464 L956 479 C818 391 729 379 593 387 S292 377 184 366 Q56 359 -20 368Z', '#d5b89535'],
    ['M-12 428 C188 401 331 461 486 442 S817 426 1005 523 L988 566 C854 492 732 466 613 476 S319 494 171 463 Q65 440 -10 453Z', '#3a3d3648'],
    ['M-20 538 C104 546 210 509 356 525 C552 546 634 508 804 548 Q928 571 979 633 L952 676 Q883 613 745 608 C530 579 480 613 311 588 Q153 559 -20 588Z', '#bd957e30'],
    ['M-20 646 C146 603 233 655 364 654 S565 629 749 659 Q865 673 923 721 H-20Z', '#303b3860']
  ].map(([d, fill]) => paint(d, fill)).join('');
  const details = [];
  for (let i = 0; i < 680; i++) {
    const k = 83000 + 7 * i;
    const x = noise(k) * 1032;
    const y = 305 + 419 * noise(k + 1);
    const r = .7 + 8.4 * noise(k + 2) ** 3;
    const h = r * (.3 + .35 * noise(k + 3));
    const a = (noise(k + 4) - .5) * 52;
    details.push(ellipse(x + 1, y + 1.5, r, h, '#2b322e78', a),
      ellipse(x, y, r * .93, h * .86, ['#a19b827f', '#8d78627d', '#c6aa8d65'][i % 3], a));
  }
  const hillside = [];
  for (let i = 0; i < 160; i++) {
    const k = 91160 + 7 * i;
    const x = 709 + noise(k) * 600;
    const y = noise(k + 1) * 720;
    const h = 5 + 28 * noise(k + 2) ** 2;
    hillside.push(ellipse(x, y, h * 1.3, h * .52, bankLight, 17));
    if (i % 2) hillside.push(paint(`M${x - h} ${y} q${h * .2} ${-h * .48} ${h * .14} ${-h} q${h * .77} ${h * .5} ${h * .85} ${h} q${h * .28} ${-h * .7} ${h * .9} ${-h * 1.26} q${-h * .35} ${h * .78} ${-h * .5} ${h * 1.4}Z`, '#293e35a0'));
  }
  const shine = art.fog('ditch-light', '#c9d9cf67');
  const channelLights = [];
  for (let i = 0; i < 21; i++) {
    const k = 91280 + i * 7;
    channelLights.push(ellipse(942 + 400 * noise(k), 500 + 225 * noise(k + 1),
      24 + 46 * noise(k + 2), 4 + 15 * noise(k + 3), shine, 28));
  }
  const port = `transform='rotate(19 967 485)'`;
  // A fixed pipe, a section window opening from the inlet, and a continuous water route.
  art.definitions.push(`<clipPath id='${art.id('section-window')}'><path id='${art.id('window-shape')}'/></clipPath>`);
  const surfaceBack = `<rect width='1280' height='720' fill='${hill}'/>
    ${paint('M682 0 C922 33 1075 123 1280 96 V373 C1114 305 1001 267 909 183 Q801 81 682 85Z', '#83918162')}
    ${paint('M717 298 C815 232 928 269 971 328 C1050 438 1143 429 1280 472 V720 H802Z', '#484e3c85')}${hillside.join('')}`;
  const spill = `<g id='${art.id('channel')}' opacity='0'>${stroke(DITCH, '#3d493d', 34)}${stroke(DITCH, '#78806c', 18)}${paint(DITCH, ditchFill)}
    <g clip-path='${ditchClip}'>${channelLights.join('')}${stroke('M1046 583 Q1100 607 1164 626 T1298 689', '#b0d0d27a', 2.5, `id='${art.id('ditch-wake')}' stroke-dasharray='18 37 9 53 31 27'`)}
    ${stroke('M1020 609 Q1072 633 1124 650 T1235 717', '#c1dcd494', 1.8, `id='${art.id('ditch-wake-low')}' stroke-dasharray='21 48 17 26'`)}</g></g>`;
  const face = `${paint(FACE, earth, `stroke='#4e483d' stroke-width='2'`)}
    <g clip-path='${faceClip}'>${strata}${details.join('')}${stroke('M0 293 H717 C756 300 793 327 819 356 Q882 417 944 457', '#302d2798', 29)}</g>
    ${stroke('M0 300 H717 C756 301 793 328 819 356 Q885 423 944 457', turf, 8)}
    ${stroke('M0 298 H717 C756 299 793 328 819 356 Q885 423 944 457', '#b4ad8c97', 2)}`;
  const pipe = `<g clip-path='${art.ref('section-window')}'>
    ${stroke(PIPE, '#35352fc0', 61, `transform='translate(1 6)'`)}
    ${stroke(PIPE, pathWall, 53)}${stroke(PIPE, '#afad98', 47)}${stroke(PIPE, '#404f50', 37)}${stroke(PIPE, '#28383c', 28)}
    ${stroke('M690 369 L673 413 M781 399 L765 447 M884 435 L868 483', '#4d5953a0', 3)}
    <ellipse cx='967' cy='485' rx='13' ry='26' fill='#a5a895' stroke='#474e47' stroke-width='3' ${port}/>
    <ellipse cx='969' cy='486' rx='9' ry='18' fill='#26383a' ${port}/>
  </g>`;
  const running = `<path id='${art.id('flow-guide')}' d='${FLOW}' fill='none' visibility='hidden'/>
    <path id='${art.id('pipe-guide')}' d='${PIPE}' fill='none' visibility='hidden'/>
    <g id='${art.id('flow-bed')}' opacity='0'>
      ${stroke(FLOW, '#90bbc6dc', 13, `id='${art.id('wet-route')}'`)}
      ${stroke(FLOW, '#d8ebdfeb', 3.4, `id='${art.id('water-thread')}'`)}
      ${stroke('', '#daeee8', 3.6, `id='${art.id('pipe-glints')}'`)}
    </g>
    <g id='${art.id('join-rings')}' opacity='0'>
      ${stroke('M991 556 Q1008 561 1025 572 M993 565 Q1018 575 1036 585 M1010 568 Q1027 576 1050 582', '#bddad3b0', 2.6)}
    </g>`;
  return `<g aria-hidden='true'>${surfaceBack}${spill}${face}${pipe}${running}</g>`;
}

function callout(art, name, copy, x, y, leader, pin) {
  return `<g id='${art.id(name)}' opacity='0' font-family='Noto Sans CJK SC, Noto Sans SC, PingFang SC, Microsoft YaHei, sans-serif' font-size='24' font-weight='600' letter-spacing='.04em'>
    ${stroke(leader, '#253631a0', 4)}${stroke(leader, '#e4e5cce0', 1.35)}
    <circle cx='${pin[0]}' cy='${pin[1]}' r='3.5' fill='#e7ebd7' stroke='#3c4c47' stroke-width='1.3'/>
    <text x='${x}' y='${y}' fill='#f5f4e6' stroke='#263a38e8' stroke-width='5' paint-order='stroke'>${copy}</text>
  </g>`;
}

function buildScene(art) {
  const diagram = section(art);
  const surface = plate(art);
  const labels = callout(art, 'label-grate', '雨水口', 587, 223, 'M633 229 L651 271', [651, 271]) +
    callout(art, 'label-pipe', '地下管道', 524, 481, 'M603 460 L622 424 L663 378', [663, 378]) +
    callout(art, 'label-ditch', '沟渠', 1110, 482, 'M1130 491 L1123 552', [1123, 552]) +
    callout(art, 'label-road', '硬路面', 104, 95, 'M157 102 L191 144 L245 153', [245, 153]) +
    callout(art, 'label-grass', '草缘', 681, 117, 'M691 123 L657 136 L608 151', [608, 151]);
  const grass = GRASS_TRACES.map(d => stroke(d, '#bfd5cbad', 2, `stroke-dasharray='9 36'`)).join('');
  return `<defs>${art.definitions.join('')}</defs><g stroke-linecap='round' stroke-linejoin='round'>
    ${diagram}${surface}
    <g id='${art.id('grass-traces')}' opacity='0'>${grass}</g>
    <g id='${art.id('late-rain')}'>${rainStrokes(art, 'late')}</g>
    ${labels}
  </g>`;
}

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

function streamGlints(frame) {
  const bright = [];
  const soft = [];
  for (let i = 0; i < 29; i++) {
    const d = mod((frame - CONTACT) * 3.12 + i * 43 + noise(53000 + i) * 17, 1239) - 34;
    const reach = 18 + 16 * noise(53060 + i);
    if (d + reach < 0 || d >= LENGTH) continue;
    const offset = (noise(53120 + i) - .5) * 5;
    const line = [];
    for (let j = 0; j <= 6; j++) {
      const [x, y] = routePoint(d + reach * j / 6);
      line.push(point([x, y + offset - Math.sin(j * Math.PI / 6) * .85]));
    }
    (i % 3 ? soft : bright).push('M' + line.join('L'));
  }
  return [bright.join(''), soft.join('')];
}

export async function mount(root, context) {
  const art = makeArt(context.namespace);
  const composition = createComposition(root, { layers: [{ id: 'illustration', order: 0 }] });
  try {
    const doc = root.ownerDocument;
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);
    svg.setAttribute('aria-label', '雨水经过雨水口和地下管道，流入低处的沟渠');
    svg.style.cssText = 'display:block;width:100%;height:100%;overflow:hidden';
    svg.innerHTML = buildScene(art);
    composition.layer('illustration').appendChild(svg);
    const nodes = new Map(Array.from(svg.querySelectorAll('[id]'), node => [node.id, node]));
    const find = name => nodes.get(art.id(name));
    const route = find('flow-guide');
    if (doc.fonts) await doc.fonts.ready;
    mounted = { composition, find, route, total: route.getTotalLength(), outlet: find('pipe-guide').getTotalLength() };
  } catch (error) {
    await composition.dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { find, route, total, outlet } = mounted;
  const frame = Math.min(END, Math.max(START, context.global_frame));
  const f = frame - START;
  const set = (name, attr, value) => find(name).setAttribute(attr, value);
  const opacity = (name, value) => set(name, 'opacity', num(value));
  // The matched vector plate is staged onto the fixed cutaway. Section geometry stays in screen space.
  const dock = smooth(4, 35, f);
  set('plate', 'transform', `translate(${-115 * dock} ${-170 * dock}) scale(${mix(1, .65, dock)})`);
  opacity('feather', dock);
  const [dark, light] = rain(frame);
  for (const pass of ['early', 'late']) {
    set(`${pass}-dark`, 'd', dark);
    set(`${pass}-light`, 'd', light);
  }
  const rainTransfer = smooth(9, 35, f);
  opacity('early-rain', 1 - rainTransfer);
  opacity('late-rain', rainTransfer);
  const [bright, soft] = streamGlints(frame);
  set('stream-bright', 'd', bright);
  set('stream-soft', 'd', soft);
  set('stream-aura', 'd', bright + soft);
  opacity('intake', smooth(8, 24, f));
  set('intake', 'stroke-dashoffset', -mod((frame - CONTACT) * 3.12, 22));

  // One inlet anchor, one section opening, and one water distance through the outlet.
  const sectionOpen = smooth(67, 113, f);
  const right = mix(653, 1005, sectionOpen);
  const bottom = mix(297, 535, sectionOpen);
  const left = mix(653, 609, sectionOpen);
  set('window-shape', 'd', `M${left} 279 H${mix(653, 699, sectionOpen)} L${right} ${bottom - 63 * sectionOpen} V${bottom} H${left}Z`);
  const front = Math.min(total, Math.max(0, f - 79) * 6.7);
  const arrival = 79 + outlet / 6.7;
  opacity('channel', smooth(30, 53, f));
  opacity('flow-bed', smooth(79, 88, f));
  set('wet-route', 'stroke-dasharray', `${front} ${total + 1}`);
  set('water-thread', 'stroke-dasharray', `${front} ${total + 1}`);
  opacity('water-thread', .56 - .28 * smooth(103, 149, f));
  const visibleGlints = [];
  for (let i = 0; i < 13; i++) {
    const head = (f - 79) * 6.7 - i * 44;
    const end = mod(head, total + 80);
    if (head <= 0 || end >= total || end > front) continue;
    const segment = [];
    const span = end > outlet ? 23 : 14;
    for (let j = 0; j <= 5; j++) {
      const p = route.getPointAtLength(Math.max(0, end - span * (1 - j / 5)));
      segment.push(point([p.x, p.y]));
    }
    visibleGlints.push('M' + segment.join('L'));
  }
  set('pipe-glints', 'd', visibleGlints.join(''));
  opacity('join-rings', smooth(arrival + 7, arrival + 13, f) * (.64 + .29 * Math.sin((f - arrival) * .24)));
  set('ditch-wake', 'stroke-dashoffset', -mod(frame * 3.4, 165));
  set('ditch-wake-low', 'stroke-dashoffset', -mod(frame * 2.7, 112));
  const comparison = smooth(192, 217, f);
  opacity('hard-extra', comparison * .92);
  set('hard-wake', 'stroke-dashoffset', -mod(frame * 3.12, 200));
  opacity('grass-traces', comparison * .81);
  set('grass-traces', 'stroke-dashoffset', -mod(frame * .78, 45));
  opacity('label-grate', smooth(34, 47, f) * (1 - .32 * comparison));
  opacity('label-pipe', smooth(84, 103, f));
  opacity('label-ditch', smooth(arrival + 3, arrival + 15, f));
  opacity('label-road', comparison);
  opacity('label-grass', comparison);
}

export async function dispose() {
  const owned = mounted;
  mounted = null;
  if (owned) await owned.composition.dispose();
}
