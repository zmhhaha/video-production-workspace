import { createComposition } from '../../assets/film_composition.mjs';
import { WIDTH, HEIGHT, BANK_STONE, clamped, mix, ease, seeded, fill, stroke, ellipse, wash, bankX, riverShape, drawMeadow, drawWaterBed, drawBankside, drawShelter, drawFlow, flowPoint, pebble, resetCanvas } from './landscape.mjs';

const WATER = '#287ba8';
const OUTLET_INK = '#216687';
const WET_LIGHT = '#b8e7ef';
const FONT_FAMILY = 'SlopeLabels';
const DEPTH = 359;
const LIP = [
  [[0, 503], [169, 436], [304, 378], [481, 392]],
  [[481, 392], [596, 401], [657, 446], [755, 472]],
  [[755, 472], [766, 475], [776, 477], [787, 481]]
];

let composition, canvas, plate, earth, pores, ctx, channel, section, exposure;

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

function sampledPath(point, from, to, steps) {
  const path = new Path2D();
  path.moveTo(...point(from));
  for (let i = 1; i <= steps; i++) path.lineTo(...point(mix(from, to, i / steps)));
  return path;
}

function poreTrace(nodes, from, to, steps) {
  return sampledPath(q => porePoint(nodes, q), from, to, steps);
}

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

function creep(t, offset = 0) {
  const u = t - offset;
  return .18 * clamped((u - 2.4) / 8.6)
    + .19 * ease((u - 3.25) / 1.58)
    + .18 * ease((u - 5.12) / 1.25)
    + .14 * ease((u - 6.80) / 1.42)
    + .31 * ease((u - 8.62) / 2.38);
}

const DEEP_MARKS = [
  { nodes: ROCK_MAIN, start: .20, reach: .28, offset: .62 },
  { nodes: ROCK_MAIN, start: .62, reach: .22, offset: 1.11 },
  { nodes: ROCK_BRANCH, start: .25, reach: .52, offset: 1.55 }
];

const SHORE_OUTLET = [bankX(492, -1), 492];
const OUTLET_APPROACH = [BANK_TIP, [700, 484], [705, 489], SHORE_OUTLET];
const OUTLET_WATER = [SHORE_OUTLET, [724, 492], [732, 491], [738, 494], [743, 498]];
const WATERLINE = .62;
const MERGE_START = 1.93;
const MERGE_END = 2.48;

function bankOutletPoint(q) {
  if (q < .30) return porePoint(NEAR_BANK, mix(.86, 1, q / .30));
  if (q < WATERLINE) return porePoint(OUTLET_APPROACH, (q - .30) / .32);
  if (q <= 1) return porePoint(OUTLET_WATER, (q - WATERLINE) / .38);

  // Beyond the inherited wet stroke, ease into the same near-bank lane as drawFlow.
  const travel = q - 1;
  const y = 498 + 43 * travel + 20 * travel * travel;
  const [laneX] = flowPoint(((y - 199) / 552) ** (1 / 1.28), .17);
  const margin = 743 - bankX(498, -1);
  const tangentX = bankX(y, -1) + margin + 54 * travel;
  return [mix(tangentX, laneX, ease(travel / .68)), y];
}

// A single coordinate follows each mark from the pore, across the bank, into water.
function seepPackets(t) {
  const inheritedFront = .18 + .79 * ease((11 - 10.03) / .83);
  const front = inheritedFront + .49 * ease(t / 3.52) + .85 * ease((t - 2.70) / 2.95)
    + .20 * ease((t - 4.90) / 1.03);
  const first = { head: front, tail: front - mix(.39, .25, ease(t / 2.4)), mark: 0 };
  const followers = [0, 1, 2].map(mark => {
    const delay = [.23, 1.10, 2.05][mark];
    const entry = .18 - mark * .070 + .82 * creep(11, mark * .28);
    const advance = ease((t - delay) / 2.36);
    const poreHead = mix(entry, 1, advance);
    const poreLength = mark === 0 ? .092 : .057;
    const head = .30 * (poreHead - .86) / .14
      + .61 * ease((t - delay - 1.90) / 1.25)
      + .63 * ease((t - delay - 2.75) / 1.26)
      + 1 * ease((t - delay - 3.74) / 1.84);
    const length = mix(.30 * poreLength / .14, mark === 0 ? .23 : .19, ease((head - .30) / .50));
    return { head, tail: head - length, mark, poreHead, poreLength };
  });
  return { first, followers };
}

function drawInfiltration(g, t, followers, aperture, cover) {
  if (cover <= 0) return;
  g.save();
  g.clip(section);
  g.clip(aperture);
  for (let mark = 0; mark < 2; mark++) {
    const q = .24 - mark * .085 + .70 * creep(11 + t, .23 + mark * .42) + .025 * ease(t / 7.5);
    const length = mark === 0 ? .092 : .057;
    drawWaterMark(g, poreTrace(LOAM, q - length, q, 12), mark, cover);
  }
  for (const packet of followers) {
    if (packet.head <= .30) {
      drawWaterMark(g, poreTrace(NEAR_BANK, packet.poreHead - packet.poreLength, packet.poreHead, 12), packet.mark, cover);
    } else if (packet.tail < .30) {
      drawWaterMark(g, sampledPath(bankOutletPoint, packet.tail, .30, 12), packet.mark, cover);
    }
  }
  DEEP_MARKS.forEach(({nodes, start, reach, offset}, i) => {
    const q = start + reach * creep(11 + t, offset) + .033 * ease(t / 7.3);
    drawWaterMark(g, poreTrace(nodes, q - (i === 2 ? .12 : .055), q, 12), i % 2, .86 * cover);
  });
  g.restore();
}

function drawWetStroke(g, path, {opacity, strength = 0, merge = 0}) {
  g.globalAlpha = opacity;
  stroke(g, path, '#e9e8c5', mix(9.1 + strength, 5.4, merge));
  stroke(g, path, OUTLET_INK, 6.1 + strength);
  if (merge > 0) {
    g.globalAlpha = opacity * merge;
    stroke(g, path, '#4385a4', 6.3 + strength);
  }
  g.globalAlpha = opacity;
  stroke(g, path, WET_LIGHT, mix(1.5, 2.2, merge));
}

function drawSeep(g, t, first, followers, cover) {
  g.save();
  if (cover > 0) {
    g.globalAlpha = .93 * cover;
    const opening = sampledPath(bankOutletPoint, .29, .63, 20);
    stroke(g, opening, '#e7dcaf', 10);
    stroke(g, opening, '#6c7765', 6.6);
    stroke(g, opening, '#c9c6a0', 3.6);

    // Keep the visible crossing and the downstream consequence readable together.
    const tongue = ease(t / .66) * (1 - ease((t - 6.76) / 1.20)) * cover;
    if (tongue > 0) {
      const wetLip = sampledPath(bankOutletPoint, .35, .83, 26);
      drawWetStroke(g, wetLip, {opacity: tongue * (.80 + .12 * Math.cos(t * Math.PI * 1.7)), strength: .8});
    }
  }

  for (const [index, packet] of [first, ...followers].entries()) {
    const tail = index === 0 ? packet.tail : Math.max(packet.tail, .30);
    if (packet.head <= tail || tail >= MERGE_END) continue;
    if (tail < 1) {
      // Draw across land and water without splitting the stroke at the waterline.
      // The route is below the face of the stone, outside the underground mask.
      const path = sampledPath(bankOutletPoint, tail, packet.head, 26);
      const appearance = index === 0 ? ease(t / .65) : ease((packet.head - .30) / .13);
      drawWetStroke(g, path, {opacity: cover * mix(index === 0 ? 1 : 0, .94, appearance), strength: 1.15 * appearance});
    } else {
      // The dark body survives until the mark has curved into the inherited river lane.
      const blend = ease((packet.head - MERGE_START) / (MERGE_END - MERGE_START));
      const opacity = (1 - ease((packet.head - 2.23) / .30)) * (.94 - .08 * packet.mark);
      g.save();
      g.clip(channel);
      drawWetStroke(g, sampledPath(bankOutletPoint, tail, packet.head, 26), {opacity, strength: 1.15 * (1 - blend), merge: blend});
      g.restore();
    }
  }
  g.restore();
}

function label(g, opacity) {
  if (opacity <= 0) return;
  g.save();
  g.globalAlpha = opacity;
  // The inherited callout rests on the wet centerline at the bank crossing.
  const leader = 'M796 427 C778 454 763 486 735 492';
  stroke(g, leader, '#f3e7ca', 4);
  stroke(g, leader, '#4b6f73', 1.65);
  ellipse(g, 735, 492, 4.4, 4.4, '#f5eed8');
  ellipse(g, 735, 492, 2.35, 2.35, WATER);
  const box = new Path2D();
  box.roundRect(754, 378, 166, 49, 12);
  fill(g, box, '#f7f0dc');
  stroke(g, box, '#81978a', 1);
  g.font = `700 28px ${FONT_FAMILY}, "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#254f5d';
  g.fillText('河岸渗水', 837, 403, 143);
  g.restore();
}

function outletLabel(g, t) {
  const opacity = 1 - ease((t - 6.05) / .72);
  if (opacity <= 0) return;
  const position = ease(t / .82);
  if (position === 0) {
    label(g, opacity);
    return;
  }
  // Keep the box and move only the leader tip from the inherited pin to the actual waterline.
  const [x, y] = SHORE_OUTLET;
  const tip = [mix(735, x, position), y];
  const leader = `M796 427 C778 454 763 486 ${tip[0]} ${tip[1]}`;
  g.save();
  g.globalAlpha = opacity;
  stroke(g, leader, '#f3e7ca', 4);
  stroke(g, leader, '#4b6f73', 1.65);
  ellipse(g, ...tip, 4.4, 4.4, '#f5eed8');
  ellipse(g, ...tip, 2.35, 2.35, WATER);
  const box = new Path2D();
  box.roundRect(754, 378, 166, 49, 12);
  fill(g, box, '#f7f0dc');
  stroke(g, box, '#81978a', 1);
  g.font = `700 28px ${FONT_FAMILY}, "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#254f5d';
  g.fillText('河岸渗水', 837, 403, 143);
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
  const depth = DEPTH * (1 - ease((t - 7.12) / 2.24));
  const cover = ease(depth / 44);
  const aperture = depth === DEPTH ? exposure : exposedDepth(depth);
  const { first, followers } = seepPackets(t);
  ctx.save();
  try {
    resetCanvas(ctx);
    ctx.drawImage(plate, 0, 0);
    if (cover > 0) {
      ctx.save();
      ctx.clip(aperture);
      ctx.globalAlpha = cover;
      ctx.drawImage(earth, 0, 0);
      ctx.restore();
      ctx.save();
      if (depth !== DEPTH) ctx.clip(aperture);
      ctx.globalAlpha = cover;
      ctx.drawImage(pores, 0, 0);
      ctx.restore();
    }
    drawFlow(ctx, frame / 24, channel);
    drawInfiltration(ctx, t, followers, aperture, cover);
    pebble(ctx, ...BANK_STONE, 1);
    drawSeep(ctx, t, first, followers, cover);
    outletLabel(ctx, t);
  } finally {
    ctx.restore();
  }
}

export async function dispose() {
  try {
    if (composition) await composition.dispose();
  } finally {
    composition = canvas = plate = earth = pores = ctx = channel = section = exposure = undefined;
  }
}
