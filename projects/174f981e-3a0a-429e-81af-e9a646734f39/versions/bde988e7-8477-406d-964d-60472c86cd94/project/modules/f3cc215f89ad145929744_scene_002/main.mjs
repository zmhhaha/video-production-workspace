import { createComposition } from '../../assets/film_composition.mjs';
import { WIDTH, HEIGHT, BANK_STONE, clamped, mix, unit, ease, seeded, fill, stroke, ellipse, wash, bankX, riverShape, drawMeadow, drawWaterBed, drawBankside, drawShelter, drawFlow, pebble, resetCanvas } from './landscape.mjs';

const WATER = '#287ba8';
const WET_LIGHT = '#b8e7ef';
const FONT_FAMILY = 'SlopeLabels';
const DEPTH = 359;
const STOP_RAIN = 187 / 24;
const LIP = [
  [[0, 503], [169, 436], [304, 378], [481, 392]],
  [[481, 392], [596, 401], [657, 446], [755, 472]],
  [[755, 472], [766, 475], [776, 477], [787, 481]]
];
const FIRST_RAIN = [
  { q: .615, second: 2.07, drift: 8, depth: 51 },
  { q: .650, second: 2.21, drift: 13, depth: 64 },
  { q: .685, second: 2.30, drift: 8, depth: 48 },
  { q: .720, second: 2.38, drift: 11, depth: 62 },
  { q: .755, second: 2.47, drift: 7, depth: 47 }
];
const SOIL_OFFSET = .019;
const FOLLOW_RAIN = [.625, .702, .741, .652, .726, .683, .641].map((q, wave) => ({
  q, second: 3.42 + wave * 1.05
}));
const LAST_RAIN = [.713, .651, .735, .679, .708, .638, .759].map((q, wave) => ({
  q, second: 10.88 + wave * 1.05
}));
const RUNOFF_EVENTS = [...FIRST_RAIN, ...FOLLOW_RAIN, ...LAST_RAIN];
const SURFACE_LABEL = { text: '地表汇流', x: 548, y: 307, leader: 'M623 356 Q625 378 598 410', dot: [598, 410] };
const SOIL_LABEL = { text: '渗入土里', x: 348, y: 590, leader: 'M435 590 Q468 546 536 471', dot: [536, 471] };
const PORE_LABEL = { text: '孔隙', x: 326, y: 442, width: 106, leader: 'M432 467 C477 466 486 501 550 489', dot: [550, 489] };
const ROCK_LEADER = 'M404 491 C411 526 447 544 504 581';
const BANK_LABEL = { text: '河岸渗水', x: 754, y: 378, leader: 'M796 427 C778 454 763 486 735 492', dot: [735,492] };

let composition, canvas, plate, earth, pores, ctx, channel, section, exposure, rainSeeds, swale;

function cubic([a, b, c, d], t) {
  const u = 1 - t;
  return [0, 1].map(i => u ** 3 * a[i] + 3 * u ** 2 * t * b[i] + 3 * u * t ** 2 * c[i] + t ** 3 * d[i]);
}

function slopePoint(q) {
  if (q <= .61) return cubic(LIP[0], clamped(q / .61));
  if (q <= .96) return cubic(LIP[1], (q - .61) / .35);
  return cubic(LIP[2], clamped((q - .96) / .04));
}

function hillsideEdge() {
  const path = new Path2D();
  path.moveTo(0, 170);
  path.lineTo(bankX(170, -1, 18), 170);
  for (let y = 173; y <= 731; y += 3) path.lineTo(bankX(y, -1, 18), y);
  path.lineTo(0, 731);
  path.closePath();
  return path;
}

function exposedDepth(depth) {
  const path = new Path2D();
  path.moveTo(...slopePoint(0));
  for (let i = 1; i <= 140; i++) path.lineTo(...slopePoint(i / 140));
  for (let i = 140; i >= 0; i--) {
    const [x, y] = slopePoint(i / 140);
    path.lineTo(x, y + depth);
  }
  path.closePath();
  return path;
}

function stoneChip(g, x, y, rx, ry, tint, rand) {
  const path = new Path2D();
  for (let i = 0; i < 7; i++) {
    const angle = i * Math.PI * 2 / 7;
    const reach = .71 + .29 * rand();
    const px = x + Math.cos(angle) * rx * reach;
    const py = y + Math.sin(angle) * ry * reach;
    if (i === 0) path.moveTo(px, py);
    else path.lineTo(px, py);
  }
  path.closePath();
  fill(g, path, tint);
  stroke(g, path, '#7559446b', 1);
  stroke(g, `M${x - rx * .48} ${y - ry * .27} Q${x} ${y - ry * .78} ${x + rx * .44} ${y - ry * .56}`, '#f0ddbd63', 1.1);
}

function drawEarth(g) {
  const rand = seeded(872011);
  g.save();
  g.clip(section);
  g.clip(exposedDepth(400));
  g.fillStyle = wash(g, 30, 385, 170, 719, [[0, '#d7bc90'], [.35, '#b78d65'], [.71, '#ad805b'], [1, '#8d6b55']]);
  g.fillRect(0, 380, 830, 340);
  fill(g, 'M0 616 C126 609 219 604 325 580 S524 541 623 564 Q734 589 823 584 V720 H0Z', '#957b66');
  fill(g, 'M0 683 C117 669 240 682 363 645 S552 614 628 630 Q756 654 829 635 V720 H0Z', '#857563');
  stroke(g, 'M0 615 C126 608 219 603 325 579 S524 540 623 563 Q734 588 823 583 M0 681 C117 667 240 680 363 643 S552 612 628 628 Q756 652 829 633', '#e2bf9360', 2);
  for (let i = 0; i < 1700; i++) {
    const x = rand() * 840;
    const y = 386 + rand() * 345;
    const r = .6 + rand() * 2.9;
    ellipse(g, x, y, r, r * .46, rand() < .53 ? '#f1d5a759' : '#5a44344d');
  }
  const shades = ['#986f50', '#c69d72', '#dbb98c', '#aa805e', '#d0ab81'];
  for (let i = 0; i < 162; i++) {
    const [x, y] = slopePoint(rand());
    const depth = 13 + rand() * 255;
    const r = depth < 100 ? 3 + rand() * 9 : 8 + rand() * 17;
    stoneChip(g, x, y + depth, r, r * (.48 + rand() * .31), shades[i % shades.length], rand);
  }
  // Broad pieces deepen the section and remain legible at the next cut.
  for (const [x, y, rx, ry] of [[82,649,32,17],[157,634,22,15],[235,650,36,22],[327,619,28,17],[401,593,26,16],[540,603,38,20],[608,619,26,18],[677,643,31,16],[734,672,28,21],[488,675,37,24],[296,704,36,19],[124,703,31,14]]) {
    stoneChip(g, x, y, rx, ry, '#af9580', rand);
  }
  const lip = 'M0 503 C169 436 304 378 481 392 C596 401 657 446 755 472 L787 481';
  stroke(g, lip, '#604934', 12);
  stroke(g, lip, '#8da064', 6);
  for (let i = 0; i < 65; i++) {
    const q = (i + rand() * .65) / 67;
    const [x, y] = slopePoint(q);
    const root = 3 + rand() * 18;
    stroke(g, `M${x} ${y + 3} q${rand() * 7 - 4} ${root * .55} ${rand() * 9 - 4} ${root}`, '#6f654570', .85 + rand() * .8);
  }
  g.restore();
}

function rainLine(g, x, y, length, alpha) {
  g.globalAlpha = alpha;
  stroke(g, `M${x + 5} ${y - length} L${x} ${y}`, WATER, length > 20 ? 2.1 : 1.45);
}

function backgroundRain(g, t, strength) {
  if (!strength) return;
  for (const [x, phase, speed, length, opacity] of rainSeeds) {
    const landing = x < 740 ? 376 + 44 * Math.sin((x - 340) / 400 * Math.PI) : 313 + .44 * (x - 740);
    const p = unit(t * speed + phase);
    const y = mix(-20, landing, p);
    const alpha = strength * opacity * ease(p / .13) * (1 - ease((p - .88) / .12));
    rainLine(g, x - 43 * p, y, length, alpha);
  }
  g.globalAlpha = 1;
}

function rainAtLanding(g, t, q, second, emphasis) {
  const age = t - second;
  if (age <= -.73 || age > .22 || emphasis <= 0) return;
  const [x, y] = slopePoint(q);
  if (age < 0) {
    const p = ease((age + .73) / .73);
    rainLine(g, x + 37 * (1 - p), y - 238 * (1 - p), 26, emphasis * ease((age + .73) / .14));
  } else {
    const p = age / .22;
    g.globalAlpha = emphasis * (1 - p);
    stroke(g, `M${x - 3 - 8 * p} ${y - 2 - p * 8} L${x - 3} ${y - 2} L${x + 4 + 8 * p} ${y - 1 - p * 7}`, WATER, 2.3);
  }
  g.globalAlpha = 1;
}

const TURN = .79;
const CHANNEL_JOIN = 1.075;
const RUNOFF_END = 1.34;
const RUNOFF_SPEED = .147;

function surfacePoint(q) {
  const [x, y] = slopePoint(q);
  return [x, y - 3.5];
}

// The inherited turf turn clears the pale stone before entering the near-water lane.
function runoffPoint(q) {
  if (q <= TURN) return surfacePoint(q);
  if (q <= CHANNEL_JOIN) {
    const start = surfacePoint(TURN);
    return cubic([start, [start[0] + 36, start[1] + 11], [746, 434], [797, 452]], (q - TURN) / (CHANNEL_JOIN - TURN));
  }
  return cubic([[797, 452], [816, 459], [775, 528], [850, 587]], clamped((q - CHANNEL_JOIN) / (RUNOFF_END - CHANNEL_JOIN)));
}

function sampledPath(point, from, to, steps) {
  const path = new Path2D();
  path.moveTo(...point(from));
  for (let i = 1; i <= steps; i++) path.lineTo(...point(mix(from, to, i / steps)));
  return path;
}

function runoffTrace(from, to, steps) {
  return sampledPath(runoffPoint, from, to, steps);
}

function drawSwale(g, strength) {
  g.save();
  g.globalAlpha = strength;
  g.clip(section);
  const shade = wash(g, 628, 0, 749, 0, [[0, '#52765900'], [.32, '#52765947'], [.78, '#52765960'], [1, '#52765908']]);
  stroke(g, swale, shade, 10);
  g.restore();
}

function drawRunoff(g, t, strength) {
  if (strength <= 0) return;
  g.save();
  for (const {q, second} of RUNOFF_EVENTS) {
    for (let mark = 0; mark < 3; mark++) {
      const head = q + (t - second - mark * .174) * RUNOFF_SPEED;
      if (head <= q || head >= RUNOFF_END) continue;
      const tail = Math.max(q, head - (mark === 0 ? .021 : .017));
      const trace = runoffTrace(tail, head, 6);
      const merge = ease((head - 1.14) / .20);
      const width = mix(9 - mark * .65, 5.5, merge);
      g.globalAlpha = strength * ease((head - q) / .018) * (1 - ease((head - 1.215) / .125));
      stroke(g, trace, '#e2f3dd', width);
      stroke(g, trace, WATER, width - 2.7);
      stroke(g, trace, WET_LIGHT, 1.15);
    }
  }
  g.restore();
}

function shallowPoint(event, i, age) {
  const [x, y] = slopePoint(event.q + SOIL_OFFSET);
  const p = clamped(age / 10);
  const advance = .65 * p + .35 * ease(p);
  return [x + event.drift * advance + 4 * Math.sin(advance * 7 + i) * p,
    y + 13 * ease(age / 1.25) + event.depth * advance + 2.8 * p * Math.sin(advance * 12 + i)];
}

const BANK_TIP = [bankX(477, -1, 24), 477];
const LOAM = [[516,451], [525,465], [534,482], [547,489], [563,486], [577,491], [589,503], [609,505]];
const NEAR_BANK = [[623,477], [635,486], [648,492], [658,489], [670,480], [683,477], [692,479], BANK_TIP];
const ROCK_MAIN = [[393,602], [413,591], [437,593], [453,608], [471,613], [494,604], [512,588], [539,585], [559,570]];
const ROCK_BRANCH = [[470,640], [483,630], [486,618], [494,604]];

function porePoint(nodes, q) {
  const index = clamped(q) * (nodes.length - 1);
  const i = Math.min(nodes.length - 2, Math.floor(index));
  const a = nodes[i];
  const b = nodes[i + 1];
  const previous = nodes[Math.max(0, i - 1)];
  const next = nodes[Math.min(nodes.length - 1, i + 2)];
  const c1 = a.map((v, axis) => v + (b[axis] - previous[axis]) / 6);
  const c2 = b.map((v, axis) => v - (next[axis] - a[axis]) / 6);
  return cubic([a, c1, c2, b], index - i);
}

function poreTrace(nodes, from, to, steps) {
  return sampledPath(q => porePoint(nodes, q), from, to, steps);
}

const LOAM_FORK = 4 / 7;
// The neutral cleft joins the exact loam and rock centerlines.
const ROCK_FEEDER = [porePoint(LOAM, LOAM_FORK), [566,499], [557,512], [561,529], [568,543], [566,556], ROCK_MAIN.at(-1)];

function drawPoreStructure(g) {
  const rand = seeded(700392);
  g.save();
  g.clip(section);
  g.clip(exposure);
  const chips = [
    [499,470,17,15], [518,491,15,17], [539,458,17,19], [552,469,20,18],
    [547,511,24,17], [574,474,15,12], [598,480,21,20], [576,521,18,17],
    [611,522,23,16], [616,465,17,12], [640,469,21,14], [639,507,18,14],
    [666,509,24,16], [660,471,13,10], [685,495,17,14], [695,468,9,7]
  ];
  const tints = ['#d9b38b', '#c49a74', '#dcbf97', '#bb906d', '#cba783'];
  chips.forEach(([x, y, rx, ry], i) => stoneChip(g, x, y, rx, ry, tints[i % tints.length], rand));

  const rock = new Path2D('M374 612 L388 588 L419 570 L464 566 L494 554 L549 551 L577 565 L583 591 L569 610 L532 620 L504 643 L460 651 L418 638 L388 635Z');
  fill(g, rock, wash(g, 414, 552, 480, 650, [[0, '#c5ab90'], [.43, '#a98c77'], [1, '#917766']]));
  stroke(g, rock, '#654e42ae', 2.1);
  g.save();
  g.clip(rock);
  fill(g, 'M374 613 L399 587 L426 580 L458 577 L490 561 L551 550 L574 565 L522 574 L481 588 L438 588 L410 605Z', '#e6c8a569');
  fill(g, 'M391 635 L443 624 L481 630 L526 600 L578 591 L581 611 L536 625 L501 645 L459 652Z', '#755f534c');
  for (let i = 0; i < 132; i++) {
    const x = 378 + rand() * 209;
    const y = 552 + rand() * 100;
    ellipse(g, x, y, .4 + rand() * 2.2, .42, i % 2 ? '#e4ccac65' : '#66544755');
  }
  stroke(g, 'M411 616 l19 -7 14 2 M459 580 l21 -9 18 -1 M512 612 l13 -10 22 -6 M455 628 l9 3 M537 577 l9 -3', '#e6ccb178', 1.6);
  for (const nodes of [ROCK_MAIN, ROCK_BRANCH]) {
    const opening = poreTrace(nodes, 0, 1, 96);
    stroke(g, opening, '#d7bca2', 14);
    stroke(g, opening, '#735d51', 11);
    stroke(g, opening, '#a18b78', 7.4);
  }
  g.restore();

  stroke(g, 'M525 465 Q518 476 513 481 M546 489 Q552 500 553 508 M569 489 Q575 480 581 479 M654 492 Q659 500 669 502 M677 478 Q681 472 688 471', '#785940', 4.8);
  for (const nodes of [LOAM, NEAR_BANK]) {
    const opening = poreTrace(nodes, 0, 1, 76);
    stroke(g, opening, '#805e48', 13.6);
    stroke(g, opening, '#ad896c', 9.6);
    stroke(g, opening, '#cbb090b0', 5.4);
    stroke(g, poreTrace(nodes, .24, .41, 16), '#ead0a5a0', 2.4);
  }
  g.restore();
}

function drawWaterMark(g, path, mark, opacity) {
  g.globalAlpha = opacity * (mark === 0 ? 1 : .85);
  stroke(g, path, '#f2dcb5', mark === 0 ? 8.5 : 7);
  stroke(g, path, WATER, mark === 0 ? 5.6 : 4.1);
  stroke(g, path, WET_LIGHT, 1.25);
}

function inheritedMark(i, mark, t) {
  const event = FIRST_RAIN[i];
  const age = t - event.second - mark * .72;
  const fan = ease(age / 3.5);
  const [x, y] = shallowPoint(event, i, age);
  const px = x + [0, -10, 13][mark] * fan;
  const py = y + [0, 0, -7][mark] * fan;
  const length = (mark === 0 ? 10 : 6) * ease(age / .45);
  const start = [px - length * .30, py - length * .43];
  return [start, [start[0] + length * .36, start[1] + length * .12], [start[0] + length * .60, start[1] + length * .86]];
}

function quadratic(points) {
  const [a, b, c] = points;
  const path = new Path2D();
  path.moveTo(...a);
  path.quadraticCurveTo(...b, ...c);
  return path;
}

function approachPore(g, original, point, q, length, join, mark, alpha) {
  const tail = Math.max(0, q - length);
  if (join >= 1) {
    drawWaterMark(g, sampledPath(point, tail, q, 12), mark, alpha);
    return;
  }
  const receiving = [tail, mix(tail, q, .42), q].map(point);
  const points = original.map((p, j) => p.map((v, axis) => mix(v, receiving[j][axis], join)));
  drawWaterMark(g, quadratic(points), mark, alpha);
}

// Different onset times give each small advance a dwell and leave a visible late move after rain.
function creep(t, offset = 0) {
  const u = t - offset;
  return .18 * clamped((u - 2.4) / 8.6)
    + .19 * ease((u - 3.25) / 1.58)
    + .18 * ease((u - 5.12) / 1.25)
    + .14 * ease((u - 6.80) / 1.42)
    + .31 * ease((u - 8.62) / 2.38);
}

const ROCK_MARKS = [
  { group: 1, member: 0, onset: 3.00, arrival: 5.77, start: .20, reach: .28, offset: .62 },
  { group: 1, member: 1, onset: 3.65, arrival: 6.55, start: .62, reach: .22, offset: 1.11 },
  { group: 1, member: 2, onset: 4.25, arrival: 7.20, start: .25, reach: .52, offset: 1.55 }
];

function rockRoute(q, destination, branch) {
  if (q < .24) return porePoint(LOAM, mix(.25, LOAM_FORK, q / .24));
  if (q < .73) return porePoint(ROCK_FEEDER, (q - .24) / .49);
  if (!branch) return porePoint(ROCK_MAIN, mix(1, destination, (q - .73) / .27));
  if (q < .93) return porePoint(ROCK_MAIN, mix(1, 5 / 8, (q - .73) / .20));
  return porePoint(ROCK_BRANCH, mix(1, destination, (q - .93) / .07));
}

function drawRockTransfer(g, t, inheritedTime) {
  // Reuse a whole group of inherited rain marks. Each crosses the visible loam fork and rock lip.
  const opening = ease((t - 2.55) / 1.10) * (1 - ease((t - 9.45) / 1.40));
  if (opening > 0) {
    g.globalAlpha = opening;
    const cleft = poreTrace(ROCK_FEEDER, 0, 1, 64);
    stroke(g, cleft, '#785b49', 10.8);
    stroke(g, cleft, '#b18d71', 7.8);
    stroke(g, cleft, '#debc9280', 2.1);
  }
  ROCK_MARKS.forEach(({group, member, onset, arrival, start, reach, offset}, index) => {
    const branch = index === 2;
    const nodes = branch ? ROCK_BRANCH : ROCK_MAIN;
    const destination = start + reach * creep(t, offset);
    const local = (t - onset) / (arrival - onset);
    const front = .07 + .93 * (.72 * clamped(local) + .28 * ease(local));
    const strokeIndex = index % 2;
    const join = ease((t - 1.60 - index * .27) / 1.50);
    const original = inheritedMark(group, member, inheritedTime);
    const opacity = mix(1, .86, ease((t - arrival) / .65));
    const endLength = branch ? .12 : .055;
    const targetTail = porePoint(nodes, destination - endLength);
    const targetHead = porePoint(nodes, destination);
    // Blend only the short stroke's orientation so the existing rock endpoint can carry across the cut.
    const settle = ease((t - arrival) / .82);
    if (settle >= 1) {
      drawWaterMark(g, poreTrace(nodes, destination - endLength, destination, 12), strokeIndex, opacity);
      return;
    }
    const point = q => rockRoute(q, destination, branch);
    if (t <= arrival) {
      const identity = mix(member === 0 ? 1 : .85, strokeIndex === 0 ? 1 : .85, join);
      approachPore(g, original, point, front, .057, join, strokeIndex, identity / (strokeIndex === 0 ? 1 : .85));
      return;
    }
    const path = sampledPath(u => {
      const a = point(mix(.943, 1, u));
      const b = nodes === ROCK_MAIN || nodes === ROCK_BRANCH
        ? porePoint(nodes, destination - endLength * u) : targetTail;
      return a.map((v, axis) => mix(v, b[axis], settle));
    }, 0, 1, 14);
    drawWaterMark(g, path, strokeIndex, opacity);
  });
}

function drawInfiltration(g, t) {
  g.save();
  g.clip(section);
  g.clip(exposure);
  const inheritedTime = 10 + Math.min(t, 2.5);
  for (let i = 0; i < FIRST_RAIN.length; i++) {
    if (i === 1 && t >= 1.60) continue;
    const nodes = i === 0 ? LOAM : i === 4 ? NEAR_BANK : null;
    for (let mark = 0; mark < 3; mark++) {
      const original = inheritedMark(i, mark, inheritedTime);
      if (nodes && (mark < 2 || i === 4)) {
        const join = ease((t - 1.6 - mark * .16) / 1.85);
        const q = i === 4
          ? .18 - mark * .070 + .82 * creep(t, mark * .28)
          : .24 - mark * .085 + .70 * creep(t, .23 + mark * .42);
        approachPore(g, original, at => porePoint(nodes, at), q, mark === 0 ? .092 : .057, join, mark, 1);
      } else {
        const retire = i === 1 ? 0 : ease((t - 1.52 - i * .10 - mark * .11) / 2.12);
        if (retire < 1) drawWaterMark(g, quadratic(original), mark, 1 - retire);
      }
    }
  }
  if (t >= 1.60) drawRockTransfer(g, t, inheritedTime);
  g.restore();
}

const SHORE_OUTLET = [bankX(492, -1), 492];
const OUTLET_APPROACH = [BANK_TIP, [700, 484], [705, 489], SHORE_OUTLET];
const OUTLET_WATER = [SHORE_OUTLET, [724, 492], [732, 491], [738, 494], [743, 498]];

function bankOutletPoint(q) {
  if (q < .30) return porePoint(NEAR_BANK, mix(.86, 1, q / .30));
  if (q < .62) return porePoint(OUTLET_APPROACH, (q - .30) / .32);
  return porePoint(OUTLET_WATER, (q - .62) / .38);
}

function drawBankOutlet(g, t) {
  const visibility = ease((t - 10.03) / .24);
  if (visibility <= 0) return;
  const front = .18 + .79 * ease((t - 10.03) / .83);
  g.save();
  // Stop clipping at the lip and let the wet mark pass below the fixed stone.
  g.globalAlpha = visibility * .93;
  const join = sampledPath(bankOutletPoint, .29, Math.min(.63, front), 20);
  if (front > .30) {
    stroke(g, join, '#e7dcaf', 10);
    stroke(g, join, '#6c7765', 6.6);
    stroke(g, join, '#c9c6a0', 3.6);
  }
  const tail = Math.max(.05, front - .39);
  const wet = sampledPath(bankOutletPoint, tail, front, 26);
  g.globalAlpha = visibility;
  stroke(g, wet, '#e9e8c5', 9.1);
  stroke(g, wet, '#216687', 6.1);
  stroke(g, wet, WET_LIGHT, 1.5);
  g.restore();
}

function leader(g, path, point) {
  stroke(g, path, '#f3e7ca', 4);
  stroke(g, path, '#4b6f73', 1.65);
  ellipse(g, ...point, 4.4, 4.4, '#f5eed8');
  ellipse(g, ...point, 2.35, 2.35, WATER);
}

function label(g, spec, opacity, secondLeaderOpacity = 0) {
  if (opacity <= 0) return;
  const width = spec.width ?? 166;
  g.save();
  g.globalAlpha = opacity;
  leader(g, spec.leader, spec.dot);
  if (secondLeaderOpacity > 0) {
    g.globalAlpha = opacity * secondLeaderOpacity;
    leader(g, ROCK_LEADER, [504,581]);
    g.globalAlpha = opacity;
  }
  const box = new Path2D();
  box.roundRect(spec.x, spec.y, width, 49, 12);
  fill(g, box, '#f7f0dc');
  stroke(g, box, '#81978a', 1);
  g.font = `700 28px ${FONT_FAMILY}, "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#254f5d';
  g.fillText(spec.text, spec.x + width / 2, spec.y + 25, width - 23);
  g.restore();
}

export async function mount(root, context) {
  composition = createComposition(root, {layers: [{id: 'landscape', order: 0}]});
  try {
    const doc = root.ownerDocument;
    [canvas, plate, earth, pores] = Array.from({length: 4}, () => doc.createElement('canvas'));
    const surfaces = [canvas, plate, earth, pores];
    composition.own(() => {
      for (const surface of surfaces) {
        surface.remove();
        surface.width = 0;
        surface.height = 0;
      }
    });
    for (const surface of surfaces) {
      surface.width = WIDTH;
      surface.height = HEIGHT;
    }
    Object.assign(canvas.style, {display: 'block', position: 'absolute', inset: '0', width: '100%', height: '100%'});
    composition.layer('landscape').appendChild(canvas);
    ctx = canvas.getContext('2d', {alpha: false});
    const landscape = plate.getContext('2d', {alpha: false});
    const crossSection = earth.getContext('2d');
    const detail = pores.getContext('2d');
    if (!ctx || !landscape || !crossSection || !detail) throw new Error('Canvas2D unavailable');
    channel = riverShape();
    section = hillsideEdge();
    exposure = exposedDepth(DEPTH);
    swale = runoffTrace(TURN, 1.01, 36);
    const rand = seeded(562732);
    rainSeeds = Array.from({length: 115}, () => [389 + rand() * 939, rand(), 1.04 + rand() * .73, 10 + rand() * 19, .17 + rand() * .22]);
    resetCanvas(landscape);
    drawMeadow(landscape);
    drawWaterBed(landscape, channel);
    drawBankside(landscape);
    drawShelter(landscape);
    resetCanvas(crossSection);
    drawEarth(crossSection);
    resetCanvas(detail);
    drawPoreStructure(detail);
    const source = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
    const face = new FontFace(FONT_FAMILY, `url(${source.href})`, {weight: '700'});
    const loaded = await face.load().catch(() => null);
    if (loaded) {
      doc.fonts.add(loaded);
      composition.own(() => doc.fonts.delete(loaded));
    }
    await doc.fonts.ready;
    await renderAt(context);
  } catch (error) {
    await dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const frame = clamped(context.global_frame, context.start_frame, context.end_frame);
  const t = (frame - context.start_frame) / 24;
  const sameStormTime = 10 + t;
  const rain = 1 - ease((t - STOP_RAIN) / .68);
  const runoff = 1 - ease((t - STOP_RAIN - .18) / 1.32);
  ctx.save();
  try {
    resetCanvas(ctx);
    ctx.drawImage(plate, 0, 0);
    ctx.save();
    ctx.clip(exposure);
    ctx.drawImage(earth, 0, 0);
    ctx.restore();
    ctx.globalAlpha = ease((t - 1.58) / 1.95);
    ctx.drawImage(pores, 0, 0);
    ctx.globalAlpha = 1;
    drawSwale(ctx, runoff);
    drawFlow(ctx, frame / 24, channel);
    backgroundRain(ctx, sameStormTime, rain);
    drawInfiltration(ctx, t);
    drawRunoff(ctx, sameStormTime, runoff);
    for (const event of [...FOLLOW_RAIN, ...LAST_RAIN]) {
      rainAtLanding(ctx, sameStormTime, event.q, event.second, .72 * rain);
    }
    pebble(ctx, ...BANK_STONE, 1);
    drawBankOutlet(ctx, t);
    label(ctx, SURFACE_LABEL, 1 - ease((t - .15) / .98));
    label(ctx, SOIL_LABEL, 1 - ease((t - .44) / 1.29));
    label(ctx, PORE_LABEL, ease((t - 4.43) / .54) * (1 - ease((t - 9.43) / 1.12)), ease((t - 5.12) / 1.03));
    label(ctx, BANK_LABEL, ease((t - 10.57) / .39));
  } finally {
    ctx.restore();
  }
}

export async function dispose() {
  try {
    if (composition) await composition.dispose();
  } finally {
    composition = canvas = plate = earth = pores = ctx = channel = section = exposure = rainSeeds = swale = undefined;
  }
}
