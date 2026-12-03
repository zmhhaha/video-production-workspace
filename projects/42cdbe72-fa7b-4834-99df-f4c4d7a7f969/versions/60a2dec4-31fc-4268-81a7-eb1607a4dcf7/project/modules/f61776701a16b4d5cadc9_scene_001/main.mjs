import { createComposition } from '../../assets/film_composition.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const START = 288;
const END = 576;
const CONTACT = 204;
const IMPACT = [672, 528];
const SEAM = [679, 539];
const STONE_MARK = [[713, 515], [756, 525], [735, 542]];
const TAU = Math.PI * 2;
const BANK_EDGE = 'M604 -48 C656 175 748 384 849 512 C882 561 894 624 918 641 C949 663 1070 663 1148 681 Q1230 698 1325 735';
const PAVING = new Path2D(`${BANK_EDGE} L1325 770 H-50 V-48 Z`);
const BANK = new Path2D(`${BANK_EDGE} L1350 760 V-48 Z`);
const KERB = new Path2D(BANK_EDGE);
const SOIL = new Path2D('M944 544 C934 514 978 477 1037 477 C1070 477 1092 500 1129 492 C1178 481 1221 500 1246 523 C1281 555 1245 599 1199 614 C1154 630 1125 599 1089 603 C1034 616 968 585 944 544 Z');
const GRATE = new Path2D('M1154 676 L1221 689 L1198 725 L1128 708 Z');
let mounted = null;

function clamp(value) { return Math.min(1, Math.max(0, value)); }

function smooth(start, end, value) {
  const p = clamp((value - start) / (end - start));
  return p * p * (3 - 2 * p);
}

function mix(a, b, p) { return a + (b - a) * p; }

function noise(key) {
  let n = Math.imul(key ^ 0x5b4a39, 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function polygon(points) {
  const path = new Path2D();
  path.moveTo(...points[0]);
  for (const point of points.slice(1)) path.lineTo(...point);
  path.closePath();
  return path;
}

function fill(ctx, path, color) {
  ctx.fillStyle = color;
  ctx.fill(path);
}

function stroke(ctx, path, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke(path);
}

function linear(ctx, coords, stops) {
  const gradient = ctx.createLinearGradient(...coords);
  for (const [position, color] of stops) gradient.addColorStop(position, color);
  return gradient;
}

function disk(ctx, x, y, rx, ry, color, rotation = 0) {
  const path = new Path2D();
  path.ellipse(x, y, rx, ry, rotation, 0, TAU);
  fill(ctx, path, color);
}

function wash(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(rx, ry);
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, '#00000000');
  disk(ctx, 0, 0, 1, 1, gradient);
  ctx.restore();
}

// Fixed-reference cut: preserve the predecessor's seam basis and visible stone recipes.
function stonePoint(u, v) {
  const depth = 1 - .102 * (u + v);
  return [SEAM[0] + (295 * u - 264 * v) / depth, SEAM[1] + (126 * u + 95 * v) / depth];
}

function stoneTile(ctx, u, v) {
  const corners = [[u, v], [u + 1, v], [u + 1, v + 1], [u, v + 1]].map(([a, b]) => stonePoint(a, b));
  if (corners.every(([x]) => x < -8) || corners.every(([x]) => x > 1300) ||
      corners.every(([, y]) => y < -8) || corners.every(([, y]) => y > 728)) return;
  const key = 5000 + (u + 5) * 901 + (v + 5) * 88;
  const left = u + .017;
  const right = u + .981;
  const top = v + .026;
  const bottom = v + .973;
  const uv = [[left + .015, top], [mix(left, right, .39), top + .005], [right - .024, top],
    [right, top + .023], [right - .004, mix(top, bottom, .62)], [right, bottom - .021],
    [right - .021, bottom], [mix(left, right, .51), bottom - .006], [left + .018, bottom], [left, bottom - .017], [left, top + .025]];
  const tile = polygon(uv.map(([a, b]) => stonePoint(a, b)));
  const [cx, cy] = stonePoint(u + .5, v + .5);
  const tone = Math.round(95 + 32 * noise(key));
  fill(ctx, tile, linear(ctx, [cx - 39, cy - 95, cx + 56, cy + 91], [
    [0, `rgb(${tone + 35},${tone + 39},${tone + 34})`],
    [.6, `rgb(${tone + 10},${tone + 16},${tone + 12})`],
    [1, `rgb(${tone - 14},${tone - 6},${tone - 5})`]
  ]));
  ctx.save();
  ctx.clip(tile);
  const next = stonePoint(u + 1.5, v + .5);
  const scale = Math.min(2.65, Math.max(.38, (next[0] - cx) / 295));
  for (let i = 0; i < 14; i++) {
    const seed = key + 17 * i;
    const [x, y] = stonePoint(u + noise(seed), v + noise(seed + 1));
    wash(ctx, x, y, scale * (12 + 43 * noise(seed + 2)), scale * (4 + 16 * noise(seed + 3)),
      i % 2 ? '#353f436b' : '#c0aa8a61', (noise(seed + 4) - .5) * 1.2);
  }
  for (let i = 0; i < 158; i++) {
    const seed = key + 331 + 7 * i;
    const [x, y] = stonePoint(u + noise(seed), v + noise(seed + 1));
    const size = scale * (.35 + 2.9 * noise(seed + 2) ** 3);
    disk(ctx, x, y, size, size * (.26 + noise(seed + 3) * .65),
      i % 4 < 2 ? '#27343851' : i % 4 === 2 ? '#eee1b97d' : '#d9ded25a', .42);
  }
  for (let i = 0; i < 7; i++) {
    const seed = key + i * 13 + 1800;
    const [x, y] = stonePoint(u + noise(seed), v + noise(seed + 1));
    const length = scale * (8 + 21 * noise(seed + 2));
    const fissure = new Path2D(`M${x} ${y} l${length * .33} ${length * .05} ${length * .21} ${length * .18} ${length * .37} ${length * .04}`);
    stroke(ctx, fissure, i % 2 ? '#35454848' : '#e0d7bd44', .65 + .38 * scale);
  }
  wash(ctx, 514, 506, 505, 91, '#e5ede5a0', .26);
  wash(ctx, 409, 480, 307, 33, '#deeee780', .29);
  wash(ctx, 906, 422, 278, 56, '#cadfe680', -.29);
  wash(ctx, 1171, 557, 207, 97, '#293c4d80', -.46);
  wash(ctx, 133, 675, 451, 149, '#2a3b436e', -.31);
  stroke(ctx, tile, '#283638c0', 6 * scale);
  const rim = new Path2D();
  rim.moveTo(...stonePoint(left + .025, bottom - .004));
  rim.lineTo(...stonePoint(mix(left, right, .51), bottom - .01));
  rim.lineTo(...stonePoint(right - .024, bottom - .004));
  rim.lineTo(...stonePoint(right - .006, bottom - .023));
  rim.lineTo(...stonePoint(right - .008, top + .026));
  stroke(ctx, rim, '#d8ded182', 2.5 * scale);
  ctx.restore();
}

function paintPaving(ctx) {
  ctx.save();
  ctx.clip(PAVING);
  ctx.fillStyle = '#39474a';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  for (let u = -13; u <= 3; u++) {
    for (let v = -13; v <= 3; v++) stoneTile(ctx, u, v);
  }
  const mark = polygon(STONE_MARK);
  fill(ctx, mark, linear(ctx, [719, 515, 738, 541], [[0, '#bfb096'], [.52, '#aca18a'], [1, '#908772']]));
  stroke(ctx, new Path2D('M713 515 L756 525 L735 542'), '#ddd0b99e', 1.35);
  stroke(ctx, new Path2D('M735 542 L713 515 M720 522 l17 4 6 3'), '#524d435f', 1.2);
  for (let i = 0; i < 13; i++) {
    const p = noise(9410 + i * 2);
    const q = noise(9411 + i * 2) * (1 - p);
    disk(ctx, 713 + 43 * p + 22 * q, 515 + 10 * p + 27 * q, .6 + p * .8, .54, '#655e4f7d');
  }
  ctx.restore();
}

function paintBank(ctx) {
  ctx.fillStyle = linear(ctx, [925, 25, 1190, 650], [[0, '#75857b'], [.53, '#586a55'], [1, '#3a473b']]);
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.save();
  ctx.clip(BANK);
  const moss = ['#a6ab7785', '#263e38aa', '#727c5399', '#adb59a53', '#33463891'];
  for (let i = 0; i < 510; i++) {
    const k = 40200 + i * 9;
    const x = 620 + noise(k) * 680;
    const y = noise(k + 1) * 720;
    const r = 5 + (16 + y * .045) * noise(k + 2);
    wash(ctx, x, y, r * 1.46, r * .60, moss[i % moss.length], .25);
  }
  fill(ctx, SOIL, linear(ctx, [1005, 481, 1112, 613], [[0, '#8d8070'], [.45, '#756b5b'], [1, '#534d45']]));
  ctx.save();
  ctx.clip(SOIL);
  for (let i = 0; i < 560; i++) {
    const k = 48820 + i * 7;
    const x = 929 + noise(k) * 355;
    const y = 471 + noise(k + 1) * 161;
    const r = .5 + 5.4 * noise(k + 2) ** 3;
    disk(ctx, x + .9, y + .8, r, r * .59, '#282c2c7c', .20);
    disk(ctx, x, y, r * .94, r * .56, i % 4 ? '#a2987f64' : '#bcb396a8', .20);
  }
  wash(ctx, 1147, 531, 105, 44, '#b8b8a045', .12);
  ctx.restore();
  ctx.restore();
}

function paintGround(ctx) {
  paintBank(ctx);
  paintPaving(ctx);
  stroke(ctx, KERB, '#303d3bf0', 29);
  ctx.save();
  ctx.translate(7, -7);
  stroke(ctx, KERB, '#777a65', 19);
  stroke(ctx, KERB, '#999985a3', 10);
  ctx.translate(3, -3);
  stroke(ctx, KERB, '#c5c8b37e', 1.7);
  ctx.restore();
  ctx.save();
  ctx.translate(-6, 4);
  stroke(ctx, KERB, '#4e5c5c', 8);
  ctx.restore();
  const vignette = ctx.createRadialGradient(659, 339, 271, 649, 358, 809);
  vignette.addColorStop(0, '#16282b00');
  vignette.addColorStop(1, '#18262d65');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

function seamPoint(distance) {
  return [SEAM[0] + distance, SEAM[1] + distance * 126 / 295];
}

function rippleArc(rx, ry, start, span, shift) {
  const path = new Path2D();
  for (let j = 0; j <= 48; j++) {
    const a = start + span * j / 48;
    const wobble = 1 + .041 * Math.sin(3 * a + shift) + .02 * Math.cos(6 * a - shift);
    const x = rx * Math.cos(a) * wobble;
    const y = ry * Math.sin(a) * wobble;
    if (j === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  return path;
}

function paintInheritedImpact(ctx, globalFrame) {
  const age = globalFrame - CONTACT;
  wash(ctx, IMPACT[0], IMPACT[1] + 2, 70, 16, '#405c656e', .24);
  if (age < 245) {
    wash(ctx, ...IMPACT, 34 + age * .55, 11 + age * .11, `rgba(222,239,233,${.67 * Math.exp(-age / 15)})`, .24);
    ctx.save();
    ctx.translate(...IMPACT);
    ctx.rotate(.19);
    for (let i = 0; i < 3; i++) {
      const elapsed = age - 8 * i;
      const radius = 9 + 124 * (1 - Math.exp(-elapsed / 47));
      const alpha = (.90 - i * .16) * Math.exp(-elapsed / (48 - i * 5));
      stroke(ctx, rippleArc(radius + 2, radius * .30 + 1.5, 0, TAU, i), `rgba(35,65,74,${alpha * .85})`, 2.5);
      stroke(ctx, rippleArc(radius, radius * .30, .14, 2.8, i), `rgba(218,239,234,${alpha})`, 2.25);
      stroke(ctx, rippleArc(radius, radius * .30, 3.34, 2.78, i), `rgba(189,218,218,${alpha * .72})`, 1.55);
    }
    ctx.restore();
  }
}

function paintInheritedRunoff(ctx, age, newFlow) {
  const length = 239;
  const width = 7.8;
  const lead = new Path2D('M672 528 Q675 531 679 539');
  stroke(ctx, lead, '#677f84cd', width + 1);
  stroke(ctx, lead, '#c3d9d8b7', width * .36);
  const upper = [];
  const lower = [];
  for (let i = 0; i <= 34; i++) {
    const q = i / 34;
    const [x, y] = seamPoint(length * q);
    const spread = width * (1 - .94 * smooth(.75, 1, q));
    upper.push([x, y - spread * (.68 + .10 * Math.sin(q * 24))]);
    lower.push([x, y + spread * (.52 + .085 * Math.cos(q * 31))]);
  }
  const ribbon = polygon(upper.concat(lower.reverse()));
  fill(ctx, ribbon, linear(ctx, [...SEAM, ...seamPoint(length)], [[0, '#a1b6b5ce'], [.23, '#698b9ad9'], [.81, '#74949cbe'], [1, '#aac3c750']]));
  ctx.save();
  ctx.clip(ribbon);
  ctx.globalAlpha = 1 - newFlow;
  for (let i = 0; i < 9; i++) {
    const d = ((age * 2.87 + i * 35 + noise(32000 + i) * 9) % 318) - 22;
    if (d + 20 < 0 || d > length) continue;
    const [x, y] = seamPoint(Math.max(0, d));
    const [ex, ey] = seamPoint(Math.min(length, d + 17 + 8 * noise(32011 + i)));
    const offset = (noise(32030 + i) - .55) * 5;
    const line = new Path2D(`M${x} ${y + offset} Q${mix(x, ex, .46)} ${mix(y, ey, .46) + offset - 1.1} ${ex} ${ey + offset}`);
    stroke(ctx, line, i % 3 === 0 ? '#d5e6ddce' : '#aacbd0ac', i % 3 === 0 ? 1.8 : 1.1);
  }
  ctx.restore();
}

function bezier(a, b, c, d, t) {
  const s = 1 - t;
  return a.map((value, index) => s ** 3 * value + 3 * s * s * t * b[index] + 3 * s * t * t * c[index] + t ** 3 * d[index]);
}

function buildWaterRoute() {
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

const ROUTE = buildWaterRoute();
const LENGTH = ROUTE[ROUTE.length - 1].distance;

function routePoint(distance) {
  const target = Math.min(LENGTH, Math.max(0, distance));
  let lo = 0;
  let hi = ROUTE.length - 1;
  while (hi - lo > 1) {
    const mid = (hi + lo) >> 1;
    if (ROUTE[mid].distance <= target) lo = mid;
    else hi = mid;
  }
  const a = ROUTE[lo];
  const b = ROUTE[hi];
  const p = (target - a.distance) / (b.distance - a.distance);
  return [mix(a.x, b.x, p), mix(a.y, b.y, p)];
}

function streamRibbon(limit) {
  const upper = [];
  const lower = [];
  for (let d = 0; ; d = Math.min(limit, d + 7)) {
    const [x, y] = routePoint(d);
    const spread = (2.1 + 3.8 * smooth(250, 970, d) + .55 * Math.sin(d * .072)) *
      (.2 + .8 * smooth(0, 64, d)) * (.18 + .82 * smooth(0, 24, limit - d));
    upper.push([x, y - spread]);
    lower.push([x, y + spread * .68]);
    if (d === limit) break;
  }
  return polygon(upper.concat(lower.reverse()));
}

function paintStream(ctx, globalFrame, localFrame, strength) {
  if (strength <= 0) return;
  const bend = 912;
  const limit = mix(bend, LENGTH, smooth(76, 119, localFrame));
  const ribbon = streamRibbon(limit);
  ctx.save();
  ctx.globalAlpha = strength;
  fill(ctx, ribbon, linear(ctx, [90, 282, 1170, 688], [[0, '#8da6aa55'], [.43, '#6e939ec5'], [1, '#759aa6e1']]));
  ctx.clip(ribbon);
  for (let i = 0; i < 29; i++) {
    const period = 1239;
    const d = ((globalFrame - CONTACT) * 3.12 + i * 43 + noise(53000 + i) * 17) % period - 34;
    const reach = 18 + 16 * noise(53060 + i);
    if (d + reach < 0 || d >= limit) continue;
    const streak = new Path2D();
    const offset = (noise(53120 + i) - .5) * 5;
    for (let j = 0; j <= 6; j++) {
      const [x, y] = routePoint(Math.min(limit, d + reach * j / 6));
      const wave = Math.sin(j * Math.PI / 6) * .85;
      if (j === 0) streak.moveTo(x, y + offset);
      else streak.lineTo(x, y + offset - wave);
    }
    stroke(ctx, streak, '#b6d6dc77', 3.4);
    stroke(ctx, streak, i % 3 === 0 ? '#ecf5e7e8' : '#d0e8e9bd', i % 3 === 0 ? 1.55 : 1.08);
  }
  ctx.restore();
}

function paintGrate(ctx, localFrame) {
  const readable = smooth(245, 278, localFrame);
  stroke(ctx, GRATE, '#3f4949', 6);
  fill(ctx, GRATE, linear(ctx, [1154, 676, 1171, 720], [[0, '#808e88'], [.4, '#5e706d'], [1, '#414f50']]));
  ctx.save();
  ctx.clip(GRATE);
  for (let i = 0; i < 7; i++) {
    const x = 1157 + i * 9.1;
    const y = 682 + i * 1.75;
    const slot = new Path2D(`M${x} ${y} l-19 28`);
    stroke(ctx, slot, '#a0ae9f80', 5.7);
    stroke(ctx, slot, `rgba(29,42,44,${.72 + .24 * readable})`, 3.9);
  }
  wash(ctx, 1186, 685, 45, 22, `rgba(208,227,217,${.47 * (1 - readable)})`, .22);
  ctx.restore();
  stroke(ctx, new Path2D('M1128 708 L1154 676 L1221 689'), `rgba(213,224,208,${.23 + .32 * readable})`, 1.5);
}

function paintRain(ctx, globalFrame) {
  const light = new Path2D();
  const dark = new Path2D();
  for (let i = 0; i < 106; i++) {
    const k = 55021 + i * 9;
    const depth = noise(k + 1);
    const life = 191 + 280 * depth;
    const floor = 110 + 630 * noise(k + 3);
    const y = floor - life + ((noise(k) * life + globalFrame * (7.1 + 9.5 * depth)) % life);
    const x = 1370 * noise(k + 2) - .24 * y;
    const len = Math.min(floor - y, 7 + 20 * depth);
    const path = i % 4 ? light : dark;
    path.moveTo(x, y);
    path.lineTo(x - .24 * len, y + len);
  }
  stroke(ctx, dark, '#263e4626', 1.35);
  stroke(ctx, light, '#e2efee38', 1.05);
}

// Leaf tips and rain endpoints share these coordinates in the scene plane.
const LEAF_EVENTS = [
  { tip: [986, 453], hit: 181, radius: 5.5 },
  { tip: [1049, 462], hit: 197, radius: 6.1 },
  { tip: [1134, 444], hit: 209, radius: 4.8 }
];
const SOIL_EVENTS = [
  { at: [1089, 540], hit: 222, width: 30 },
  { at: [1159, 558], hit: 237, width: 31 },
  { at: [1056, 565], hit: 247, width: 22 },
  { at: [1208, 533], hit: 254, width: 22 }
];

function leaf(ctx, root, tip, width, arc, tone, vein) {
  const [x, y] = root;
  const [tx, ty] = tip;
  const dx = tx - x;
  const dy = ty - y;
  const length = Math.hypot(dx, dy);
  const nx = -dy / length;
  const ny = dx / length;
  const a = [x + dx * .31 + nx * arc, y + dy * .31 + ny * arc];
  const b = [x + dx * .65 + nx * arc, y + dy * .65 + ny * arc];
  const hull = new Path2D();
  hull.moveTo(x, y);
  hull.bezierCurveTo(a[0] - nx * width, a[1] - ny * width, b[0] - nx * width, b[1] - ny * width, tx, ty);
  hull.bezierCurveTo(b[0] + nx * width * .64, b[1] + ny * width * .64, a[0] + nx * width * .55, a[1] + ny * width * .55, x, y);
  hull.closePath();
  const [dark, mid, pale] = tone;
  fill(ctx, hull, linear(ctx, [a[0] + nx * width, a[1] + ny * width, a[0] - nx * width, a[1] - ny * width], [[0, dark], [.46, mid], [1, pale]]));
  if (vein) {
    ctx.save();
    ctx.clip(hull);
    stroke(ctx, new Path2D(`M${x} ${y} C${a[0]} ${a[1]} ${b[0]} ${b[1]} ${tx} ${ty}`), '#ced9ae75', Math.min(1.15, width * .19));
    stroke(ctx, hull, '#343f3492', 1.15);
    ctx.restore();
  }
}

const LEAF_TONES = [
  ['#2e473d', '#546d51', '#8d9f73'],
  ['#3e5141', '#73845c', '#b2b890'],
  ['#263e37', '#4a6551', '#82967c'],
  ['#4a543f', '#788462', '#9b9f78']
];

function paintTuft(ctx, x, y, size, key) {
  for (let i = 0; i < 9; i++) {
    const k = key + 5 * i;
    const spread = (noise(k) - .5) * size * 1.82;
    const rise = size * (.36 + .74 * noise(k + 1));
    leaf(ctx, [x + (noise(k + 2) - .5) * size * .31, y], [x + spread, y - rise],
      size * (.028 + .056 * noise(k + 3)), (spread < 0 ? -1 : 1) * rise * .18, LEAF_TONES[i % 4], size > 32);
  }
}

function paintFoliage(ctx) {
  ctx.save();
  ctx.clip(BANK);
  const plants = [];
  for (let i = 0; i < 225; i++) {
    const k = 58000 + i * 12;
    const x = 635 + 675 * noise(k);
    const y = 15 + 697 * noise(k + 1);
    if (y > 473 && y < 614 && x > 931 && x < 1246) continue;
    plants.push([x, y, (10 + y * .085) * (.52 + .68 * noise(k + 2)), k]);
  }
  plants.sort((a, b) => a[1] - b[1]);
  for (const [x, y, size, key] of plants) {
    if (!ctx.isPointInPath(BANK, x - 18, y + 13)) continue;
    wash(ctx, x, y, size * .67, size * .18, '#202d29a5', .25);
    paintTuft(ctx, x, y, size, key);
  }
  ctx.restore();

  const heroLeaves = [
    [[1020, 491], [939, 422], 11, 20, 2],
    [[1020, 489], [1004, 372], 12, -23, 0],
    [[1020, 488], [1075, 406], 13, -22, 3],
    [[1112, 497], [1093, 385], 12, 21, 2],
    [[1112, 497], [1179, 397], 14, -21, 0],
    [[1020, 491], LEAF_EVENTS[0].tip, 16, 32, 1],
    [[1020, 490], LEAF_EVENTS[1].tip, 15, -34, 0],
    [[1112, 498], LEAF_EVENTS[2].tip, 16, -36, 1]
  ];
  wash(ctx, 1030, 483, 87, 23, '#27383398', .19);
  wash(ctx, 1120, 491, 59, 20, '#26362d98', .21);
  for (const [root, tip, width, arc, tone] of heroLeaves) leaf(ctx, root, tip, width, arc, LEAF_TONES[tone], true);
}

function fallingDrop(ctx, x, y, framesLeft, scale) {
  const progress = 1 - framesLeft / 16;
  const offset = 91 * (1 - progress ** 1.51);
  const dx = offset * .24;
  ctx.save();
  ctx.globalAlpha = smooth(0, .23, progress);
  disk(ctx, x + dx + 1, y - offset, 2.65 * scale, 7.5 * scale, '#36575baf', .23);
  disk(ctx, x + dx, y - offset, 1.72 * scale, 6.4 * scale, '#c1dfe0e3', .23);
  disk(ctx, x + dx - 1.3, y - offset - 2, .72 * scale, 2.9 * scale, '#f5f8e7e8', .23);
  ctx.restore();
}

function paintLeafWater(ctx, localFrame) {
  for (const { tip: [x, y], hit, radius } of LEAF_EVENTS) {
    const age = localFrame - hit;
    if (age < 0) continue;
    const size = radius * mix(.67, 1, smooth(0, 7, age));
    const cy = y + size * .72;
    const body = new Path2D();
    body.moveTo(x, y - 1.4);
    body.bezierCurveTo(x - size * 1.16, y + size * .34, x - size, cy + size * .82, x, cy + size);
    body.bezierCurveTo(x + size * 1.04, cy + size * .85, x + size * 1.16, cy - size * .43, x, y - 1.4);
    fill(ctx, body, linear(ctx, [x - size, y, x + size, cy + size], [[0, '#b1cac8e6'], [.47, '#627f7de8'], [.76, '#284447eb'], [1, '#d8e9d9']]));
    stroke(ctx, body, '#2e494ccc', 1.05);
    disk(ctx, x - size * .32, cy - size * .08, size * .24, size * .41, '#f1f6e8f5', .26);
    disk(ctx, x + size * .26, cy + size * .60, size * .39, size * .13, '#c2e2e0da', -.3);
  }
}

function paintSoilWater(ctx, localFrame) {
  ctx.save();
  ctx.clip(SOIL);
  for (const { at: [x, y], hit, width } of SOIL_EVENTS) {
    const age = localFrame - hit;
    if (age < 0) continue;
    const grow = smooth(0, 26, age);
    wash(ctx, x, y, mix(5, width, grow), mix(2.7, width * .48, grow), `rgba(40,55,57,${.25 + .62 * grow})`, .16);
    wash(ctx, x + 7 * grow, y + 4 * grow, mix(4, width * .58, grow), mix(2.3, width * .31, grow), `rgba(46,50,45,${.15 + .44 * grow})`, .38);
    if (age < 12) {
      const absorb = 1 - smooth(1, 12, age);
      disk(ctx, x, y, 3 + age * .58, 1.5 + age * .18, `rgba(194,221,219,${.74 * absorb})`, .18);
      for (let i = 0; i < 3; i++) {
        const spread = 3 + age * 1.18;
        const side = i === 0 ? -1 : 1;
        disk(ctx, x + side * spread * (.5 + .26 * i), y - (10 + 3 * i) * Math.sin(Math.PI * age / 12) + i, 1.15, .93, `rgba(194,221,219,${.67 * absorb})`);
      }
    }
  }
  ctx.restore();
}

function paintArrivingRain(ctx, localFrame, events, leafEvents) {
  for (const event of events) {
    const left = event.hit - localFrame;
    if (left <= 0 || left >= 16) continue;
    const [x, y] = leafEvents ? event.tip : event.at;
    fallingDrop(ctx, x, y, left, leafEvents ? .88 : 1.08);
  }
}

export async function mount(root) {
  const composition = createComposition(root, { layers: [{ id: 'painting', order: 0 }] });
  function surface(transparent) {
    const canvas = root.ownerDocument.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    composition.own(() => {
      canvas.remove();
      canvas.width = 0;
      canvas.height = 0;
    });
    const ctx = canvas.getContext('2d', { alpha: transparent });
    if (!ctx) throw new Error('Canvas2D is required for the courtyard');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    return { canvas, ctx };
  }
  try {
    const view = surface(false);
    const ground = surface(false);
    const foliage = surface(true);
    paintGround(ground.ctx);
    paintFoliage(foliage.ctx);
    view.canvas.style.cssText = 'display:block;width:100%;height:100%;';
    composition.layer('painting').appendChild(view.canvas);
    mounted = { composition, ctx: view.ctx, ground: ground.canvas, foliage: foliage.canvas };
  } catch (error) {
    await composition.dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { ctx, ground, foliage } = mounted;
  const globalFrame = Math.min(END, Math.max(START, context.global_frame));
  const localFrame = globalFrame - START;
  const stream = smooth(29, 65, localFrame);
  ctx.save();
  try {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.filter = 'none';
    ctx.shadowColor = 'transparent';
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.drawImage(ground, 0, 0);
    paintRain(ctx, globalFrame);
    paintInheritedImpact(ctx, globalFrame);
    paintInheritedRunoff(ctx, globalFrame - CONTACT, stream);
    paintStream(ctx, globalFrame, localFrame, stream);
    paintGrate(ctx, localFrame);
    paintSoilWater(ctx, localFrame);
    paintArrivingRain(ctx, localFrame, SOIL_EVENTS, false);
    ctx.drawImage(foliage, 0, 0);
    paintArrivingRain(ctx, localFrame, LEAF_EVENTS, true);
    paintLeafWater(ctx, localFrame);
  } finally {
    ctx.restore();
  }
}

export async function dispose() {
  const owned = mounted;
  mounted = null;
  if (owned) await owned.composition.dispose();
}
