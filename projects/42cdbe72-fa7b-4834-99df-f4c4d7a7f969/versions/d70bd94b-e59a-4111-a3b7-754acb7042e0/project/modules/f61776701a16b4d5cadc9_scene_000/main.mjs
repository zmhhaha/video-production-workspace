import { createComposition } from '../../assets/film_composition.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const LIP = [672, 203];
const IMPACT = [672, 528];
const SEAM = [679, 539];
const STONE_MARK = [[713, 515], [756, 525], [735, 542]];
const RELEASE_FRAME = 182;
const CONTACT_FRAME = 204;
const LAST_FRAME = 288;
const TAU = Math.PI * 2;
const PAVING = 'M-30 436 C90 430 184 402 265 393 S440 389 524 384 S637 364 729 365 S894 342 984 349 S1146 321 1310 323 L1310 755 H-30 Z';
const OVERHANG = 'M-40 -30 H943 C895 23 815 120 751 167 C722 190 697 203 672 203 C634 203 602 194 555 182 C415 143 243 126 -40 122 Z';

let mounted = null;

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function smooth(start, end, value) {
  const p = clamp((value - start) / (end - start));
  return p * p * (3 - 2 * p);
}

function mix(a, b, p) {
  return a + (b - a) * p;
}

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

function paintGarden(ctx) {
  ctx.fillStyle = linear(ctx, [446, 39, 759, 469], [
    [0, '#b2bbb9'], [.35, '#9aaeb3'], [.71, '#758c90'], [1, '#535e55']
  ]);
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  wash(ctx, 1018, 36, 360, 244, '#e8efe3a0', -.15);
  wash(ctx, 392, 280, 495, 189, '#bcc6bb54', -.14);
  wash(ctx, 105, 354, 390, 172, '#324e557a');
  wash(ctx, 617, 296, 213, 131, '#385a665b');

  const clusters = [[92, 325, 306, 97], [366, 390, 240, 54], [1171, 199, 196, 169], [1101, 325, 188, 51]];
  const leafColors = ['#49685d59', '#687f605b', '#b6ba8461', '#334f4e55', '#94a7844f'];
  for (const [index, [cx, cy, width, height]] of clusters.entries()) {
    for (let i = 0; i < 57; i++) {
      const key = 1200 + index * 400 + i * 5;
      const x = cx + (noise(key) - .5) * 2 * width;
      const y = cy + (noise(key + 1) - .5) * 2 * height;
      const radius = 8 + 37 * noise(key + 2);
      wash(ctx, x, y, radius * 1.75, radius, leafColors[i % leafColors.length], noise(key + 3) - .6);
    }
  }
  const stems = new Path2D('M1267 341 Q1187 273 1198 94 M1218 342 Q1124 315 1094 224 M54 429 Q87 341 49 269 M93 420 Q149 369 164 300');
  stroke(ctx, stems, '#40574736', 6);
  for (let i = 0; i < 45; i++) {
    const key = 2000 + i * 5;
    const right = i % 3 !== 0;
    const x = right ? 1000 + 287 * noise(key) : 270 * noise(key);
    const y = right ? 116 + 252 * noise(key + 1) : 270 + 157 * noise(key + 1);
    const radius = 2 + 11 * noise(key + 2);
    wash(ctx, x, y, radius * 1.8, radius, '#d6dbc466', -.58);
  }
}

// The near seam is v = 0. Its positive u direction is right and downhill on screen.
function stonePoint(u, v) {
  const depth = 1 - .102 * (u + v);
  return [SEAM[0] + (295 * u - 264 * v) / depth, SEAM[1] + (126 * u + 95 * v) / depth];
}

function stoneTile(ctx, u, v) {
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

  // A reflected patch of sky is sampled in fixed screen coordinates but broken by each slab edge.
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
  const paving = new Path2D(PAVING);
  stroke(ctx, paving, '#43564f88', 14);
  ctx.save();
  ctx.clip(paving);
  ctx.fillStyle = '#39474a';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  for (let u = -4; u <= 3; u++) {
    for (let v = -4; v <= 3; v++) stoneTile(ctx, u, v);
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

function paintEave(ctx) {
  const profile = new Path2D(OVERHANG);
  stroke(ctx, profile, '#262f32a0', 3);
  fill(ctx, profile, linear(ctx, [445, 45, 412, 174], [[0, '#6a665e'], [.56, '#55534c'], [1, '#373c3e']]));
  ctx.save();
  ctx.clip(profile);
  fill(ctx, new Path2D('M-55 -15 H933 C826 91 726 194 674 188 C637 194 601 169 556 160 C398 129 212 103 -55 104 Z'),
    linear(ctx, [356, 24, 345, 188], [[0, '#aea092'], [.43, '#979184'], [.66, '#706c64'], [1, '#51514c']]));
  fill(ctx, new Path2D('M-60 -20 H770 C727 38 693 79 672 99 C633 136 620 155 595 167 C506 143 404 128 330 123 C241 108 112 100 -60 100 Z'),
    linear(ctx, [318, 7, 298, 144], [[0, '#a49685'], [.57, '#84786b'], [.79, '#686762'], [1, '#4d5150']]));
  fill(ctx, new Path2D('M-60 -15 H505 C444 50 411 93 389 108 C374 120 355 121 325 118 C217 104 98 95 -60 98 Z'),
    linear(ctx, [201, 11, 187, 112], [[0, '#a29586'], [.65, '#80786c'], [1, '#525653']]));
  const joints = new Path2D('M497 -10 C438 59 402 109 371 117 Q350 124 324 119 M780 -20 C742 33 706 73 677 98 S627 151 596 167');
  stroke(ctx, joints, '#3c3e39c9', 7);
  stroke(ctx, new Path2D('M510 -12 C450 59 413 108 381 119 M789 -16 C756 34 719 76 690 102 S640 153 608 170'), '#c8bb9d90', 2.2);
  stroke(ctx, new Path2D('M-35 96 C225 94 400 121 554 158 C615 172 650 199 681 187 C741 176 845 80 914 6'), '#c4bdad80', 3);
  stroke(ctx, new Path2D('M-30 109 C225 109 413 138 554 174 C609 189 643 200 673 198 Q711 200 789 135'), '#2c3437d0', 5);
  stroke(ctx, new Path2D('M522 166 C570 178 640 198 669 200 Q686 200 699 194'), '#c6c1ae8e', 1.65);

  for (let i = 0; i < 2520; i++) {
    const key = 16000 + i * 5;
    const x = noise(key) * 934;
    const y = noise(key + 1) * 208;
    const size = .25 + 4.1 * noise(key + 2) ** 4;
    disk(ctx, x, y, size, size * (.23 + .63 * noise(key + 3)),
      i % 3 ? '#272d3039' : '#eee1c252', x < 535 ? .17 : -.68);
  }
  wash(ctx, 397, 46, 437, 81, '#ede0bf29', .12);
  ctx.restore();
}

function paintBackdrop(ctx) {
  paintGarden(ctx);
  paintPaving(ctx);
  const vignette = ctx.createRadialGradient(659, 339, 271, 649, 358, 809);
  vignette.addColorStop(0, '#16282b00');
  vignette.addColorStop(1, '#18262d65');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

function paintRain(ctx, seconds, frame) {
  const rain = new Path2D();
  for (let i = 0; i < 113; i++) {
    const key = 23000 + i * 7;
    const y = ((noise(key) * 548 + seconds * (145 + 190 * noise(key + 1))) % 548) - 54;
    const x = noise(key + 2) * 1350 - .24 * y;
    const ground = 425 - .076 * x;
    const length = 7 + 17 * noise(key + 3);
    if (y >= ground || (x > 595 && x < 755 && y > 183 && y < 480)) continue;
    const dy = Math.min(length, ground - y);
    rain.moveTo(x, y);
    rain.lineTo(x - .24 * dy, y + dy);
  }
  const density = 1 - .58 * smooth(0, 137, frame);
  stroke(ctx, rain, `rgba(226,239,238,${.24 * density})`, 1);
  const closeRain = new Path2D();
  for (let i = 0; i < 13; i++) {
    const y = ((noise(25100 + i) * 630 + seconds * (328 + i * 11)) % 630) - 31;
    const x = (i % 2 ? 891 : 12) + noise(25300 + i) * 359 - .24 * y;
    const cutoff = 587 - .115 * x;
    if (y >= cutoff) continue;
    const dy = Math.min(31, cutoff - y);
    closeRain.moveTo(x, y);
    closeRain.lineTo(x - dy * .24, y + dy);
  }
  stroke(ctx, closeRain, `rgba(221,231,224,${.16 * density})`, 2.3);
}

// Both the attached and the airborne drop use the same contour coordinate system.
function dropShape(width, height, neck, attached, lean) {
  const path = new Path2D();
  path.moveTo(-neck, 0);
  path.bezierCurveTo(-neck * .57, .28 * height, -width * 1.03, .42 * height, -width, .70 * height);
  path.bezierCurveTo(-width * .98, .89 * height, -width * .53 + lean, height, lean, height);
  path.bezierCurveTo(width * .63 + lean, height, width * 1.13, .86 * height, width, .65 * height);
  path.bezierCurveTo(width * .88, .39 * height, neck * .65, .22 * height, neck, 0);
  if (!attached) path.quadraticCurveTo(0, -height * .22, -neck, 0);
  path.closePath();
  return path;
}

function paintDrop(ctx, x, y, width, height, neck, attached, lean) {
  ctx.save();
  ctx.translate(x, y);
  const body = dropShape(width, height, neck, attached, lean);
  fill(ctx, body, linear(ctx, [-width * .8, 0, width * .62, height], [
    [0, '#c7d5d2a5'], [.27, '#a7c2c5d9'], [.53, '#778e93c9'], [.78, '#384f60ef'], [.94, '#afc6cee8'], [1, '#e8f0e2f3']
  ]));
  stroke(ctx, body, '#283f4bd6', 1.45);
  ctx.save();
  ctx.clip(body);
  wash(ctx, -width * .38, height * .57, width * .7, height * .51, '#e7f2e6dc', .28);
  wash(ctx, width * .39, height * .71, width * .5, height * .26, '#203e4d9f', -.39);
  const brightRim = new Path2D();
  brightRim.moveTo(-width * .31, height * .32);
  brightRim.bezierCurveTo(-width * .83, height * .51, -width * .94, height * .71, -width * .69, height * .82);
  stroke(ctx, brightRim, '#ddeaebb0', width * .25);
  stroke(ctx, brightRim, '#f3faf2ef', Math.max(.95, width * .105));
  const lowerRim = new Path2D();
  lowerRim.moveTo(-width * .46 + lean, height * .91);
  lowerRim.quadraticCurveTo(lean, height * 1.015, width * .58 + lean, height * .88);
  stroke(ctx, lowerRim, '#d5ececca', Math.max(1, width * .1));
  disk(ctx, -width * .53, height * .49, width * .09, height * .035, '#fff8e7d9', .51);
  ctx.restore();
  ctx.restore();
}

function paintFallingWater(ctx, frame) {
  if (frame < RELEASE_FRAME) {
    const swell = smooth(25, 155, frame);
    const stretch = smooth(151, RELEASE_FRAME, frame);
    paintDrop(ctx, ...LIP, mix(5.2, 21, swell) - 2.8 * stretch, mix(11, 50, swell) + 16 * stretch,
      mix(3.9 + 5.8 * swell, .85, stretch), true, .65 * Math.sin(frame * .075) * swell);
    return;
  }
  if (frame >= CONTACT_FRAME) return;
  const p = clamp((frame - RELEASE_FRAME) / (CONTACT_FRAME - RELEASE_FRAME));
  const fall = .17 * p + .83 * p * p;
  const snap = smooth(0, .33, p);
  const flatten = smooth(.93, 1, p);
  const height = mix(mix(60, 44 + 3.4 * Math.sin(p * TAU * 1.1) * (1 - p), snap), 19, flatten);
  const width = mix(18.3 + 4 * snap, 29, flatten);
  const tip = mix(LIP[1] + 68, IMPACT[1], fall);
  paintDrop(ctx, LIP[0], tip - height, width, height, mix(4.2, width * .59, snap), false, 1.2 * Math.sin(TAU * p));
}

function seamPoint(distance) {
  return [SEAM[0] + distance, SEAM[1] + distance * 126 / 295];
}

function paintRunoff(ctx, age) {
  const length = 239 * smooth(8, 62, age);
  if (length <= 0) return;
  const width = 7.8 * smooth(8, 27, age);
  const lead = new Path2D();
  lead.moveTo(...IMPACT);
  lead.quadraticCurveTo(675, 531, ...SEAM);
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

function paintImpact(ctx, frame) {
  const age = frame - CONTACT_FRAME;
  if (age < 0) {
    const presence = smooth(RELEASE_FRAME + 1, CONTACT_FRAME, frame);
    wash(ctx, ...IMPACT, 23 + 21 * presence, 8 + 4 * presence, `rgba(187,212,210,${.3 * presence})`, .16);
    return;
  }
  const wet = smooth(0, 21, age);
  wash(ctx, IMPACT[0], IMPACT[1] + 2, 32 + 38 * wet, 11 + 5 * wet, '#405c656e', .24);
  wash(ctx, ...IMPACT, 34 + age * .55, 11 + age * .11, `rgba(222,239,233,${.67 * Math.exp(-age / 15)})`, .24);
  ctx.save();
  ctx.translate(...IMPACT);
  ctx.rotate(.19);
  for (let i = 0; i < 3; i++) {
    const elapsed = age - 8 * i;
    if (elapsed < 0) continue;
    const radius = 9 + 124 * (1 - Math.exp(-elapsed / 47));
    const alpha = (.90 - i * .16) * Math.exp(-elapsed / (48 - i * 5));
    stroke(ctx, rippleArc(radius + 2, radius * .30 + 1.5, 0, TAU, i), `rgba(35,65,74,${alpha * .85})`, 2.5);
    stroke(ctx, rippleArc(radius, radius * .30, .14, 2.8, i), `rgba(218,239,234,${alpha})`, 2.25);
    stroke(ctx, rippleArc(radius, radius * .30, 3.34, 2.78, i), `rgba(189,218,218,${alpha * .72})`, 1.55);
  }
  ctx.restore();
  paintRunoff(ctx, age);

  if (age < 19) {
    const envelope = (1 - age / 19) ** 1.5;
    const lift = 12 * Math.sin(Math.PI * Math.min(1, (age + 1) / 13));
    const [x, y] = IMPACT;
    const rim = new Path2D(`M${x - 28} ${y + 2} q8 ${-lift} 14 ${-lift * .46} q8 7 15 7 q8 0 15 ${-lift * .78} l13 ${lift + 2}`);
    stroke(ctx, rim, `rgba(227,244,238,${.91 * envelope})`, 2.5);
    for (let i = 0; i < 8; i++) {
      const end = 10 + noise(34000 + i) * 9;
      if (age > end) continue;
      const p = age / end;
      const speed = 25 + 40 * noise(34010 + i);
      const side = i % 2 ? -1 : 1;
      const px = x + (7 + p * speed) * side;
      const py = y - (27 + 22 * noise(34020 + i)) * 4 * p * (1 - p) + p * 8 * side;
      const size = 1.4 + 1.7 * noise(34030 + i);
      disk(ctx, px, py, size, size * 1.34, `rgba(215,240,234,${.88 * (1 - p)})`, .33 * side);
    }
  }
}

export async function mount(root, context) {
  const composition = createComposition(root, { layers: [{ id: 'painting', order: 0 }] });
  const doc = root.ownerDocument;
  const canvas = doc.createElement('canvas');
  const backdrop = doc.createElement('canvas');
  const eave = doc.createElement('canvas');
  for (const surface of [canvas, backdrop, eave]) {
    surface.width = WIDTH;
    surface.height = HEIGHT;
    composition.own(() => {
      surface.remove();
      surface.width = 0;
      surface.height = 0;
    });
  }
  try {
    const ctx = canvas.getContext('2d', { alpha: false });
    const backdropCtx = backdrop.getContext('2d', { alpha: false });
    const eaveCtx = eave.getContext('2d');
    if (!ctx || !backdropCtx || !eaveCtx) throw new Error('Canvas2D is required for the eave scene');
    canvas.style.cssText = 'display:block;width:100%;height:100%;';
    composition.layer('painting').appendChild(canvas);
    for (const painter of [backdropCtx, eaveCtx]) {
      painter.lineJoin = 'round';
      painter.lineCap = 'round';
    }
    paintBackdrop(backdropCtx);
    paintEave(eaveCtx);
    mounted = { composition, ctx, backdrop, eave };
  } catch (error) {
    await composition.dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { ctx, backdrop, eave } = mounted;
  const frame = Math.max(0, Math.min(LAST_FRAME, context.global_frame - context.start_frame));
  ctx.save();
  try {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.filter = 'none';
    ctx.shadowColor = 'transparent';
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.drawImage(backdrop, 0, 0);
    paintRain(ctx, frame / 24, frame);
    paintImpact(ctx, frame);
    paintFallingWater(ctx, frame);
    ctx.drawImage(eave, 0, 0);
  } finally {
    ctx.restore();
  }
}

export async function dispose() {
  const owned = mounted;
  mounted = null;
  if (owned) await owned.composition.dispose();
}
