import { createComposition } from '../../assets/film_composition.mjs';
import { WIDTH, HEIGHT, BANK_STONE, clamped, mix, ease, seeded, fill, stroke, ellipse, wash, bankX, riverShape, drawMeadow, drawWaterBed, drawBankside, drawShelter, drawFlow, pebble, resetCanvas } from './landscape.mjs';

const WATER = '#287ba8';
const WET_LIGHT = '#b8e7ef';
const DEPTH = 359;
const FONT_FAMILY = 'SlopeSeepLabels';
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

function trace(point, from, to, steps) {
  const path = new Path2D();
  path.moveTo(...point(from));
  for (let i = 1; i <= steps; i++) path.lineTo(...point(mix(from, to, i / steps)));
  return path;
}

function poreTrace(nodes, from, to, steps) {
  return trace(q => porePoint(nodes, q), from, to, steps);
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

const OUTLET = [749, 473];
const WATERLINE = 1.38;
const DRIFT = 1.62;
const DEEP_MARKS = [
  { nodes: ROCK_MAIN, start: .20, reach: .28, offset: .62 },
  { nodes: ROCK_MAIN, start: .62, reach: .22, offset: 1.11 },
  { nodes: ROCK_BRANCH, start: .25, reach: .52, offset: 1.55 }
];

function bankPassage(q) {
  return cubic([BANK_TIP, [BANK_TIP[0] + 14, 473], [737, 474], OUTLET], (q - 1) / (WATERLINE - 1));
}

function alongRiver(q, mark) {
  if (q <= DRIFT) {
    return cubic([OUTLET, [764, 472], [763 + mark * 3, 486], [765 + mark * 4, 500]], (q - WATERLINE) / (DRIFT - WATERLINE));
  }
  const y = 500 + (q - DRIFT) * 127;
  const nearBankOffset = (765 + mark * 4) - bankX(500, -1);
  return [bankX(y, -1) + nearBankOffset + (q - DRIFT) * (10 + mark * 2), y];
}

// Each inherited mark has its own arrival and a downstream continuation.
function seepPackets(t) {
  return [0, 1, 2].map(mark => {
    const release = [0, .66, 1.31][mark];
    const u = t - release;
    const entry = .18 - mark * .070 + .82 * creep(11, mark * .28);
    const q = mix(entry, WATERLINE, ease((u - .16) / 2.05))
      + .24 * ease((u - 1.96) / 1.68)
      + .84 * clamped((u - 3.12) / 1.52);
    const length = (mark === 0 ? .092 : .057) + .07 * ease((q - WATERLINE) / .55);
    return {mark, q, tail: q - length};
  });
}

function drawInfiltration(g, t, packets, aperture, cover) {
  if (cover <= 0) return;
  g.save();
  g.clip(section);
  g.clip(aperture);
  for (let mark = 0; mark < 2; mark++) {
    const q = .24 - mark * .085 + .70 * creep(11 + t, .23 + mark * .42) + .025 * ease(t / 7.5);
    const length = mark === 0 ? .092 : .057;
    drawWaterMark(g, poreTrace(LOAM, q - length, q, 9), mark, cover);
  }
  for (const {mark, q, tail} of packets) {
    if (tail < 1) drawWaterMark(g, poreTrace(NEAR_BANK, tail, Math.min(q, 1), 9), mark, cover);
  }
  DEEP_MARKS.forEach(({nodes, start, reach, offset}, i) => {
    const q = start + reach * creep(11 + t, offset) + .033 * ease(t / 7.3);
    drawWaterMark(g, poreTrace(nodes, q - (i === 2 ? .12 : .055), q, 8), i % 2, .86 * cover);
  });
  g.restore();
}

function drawSeep(g, t, packets, cover) {
  g.save();
  // The stone is painted above this short connection so the mark can pass beneath it.
  for (const {mark, q, tail} of packets) {
    const from = Math.max(1, tail);
    const to = Math.min(q, WATERLINE);
    if (to > from && cover > 0) {
      drawWaterMark(g, trace(bankPassage, from, to, 12), mark, cover);
    }
  }
  g.clip(channel);
  // A thin, intermittent sheen holds the outlet while downstream marks carry the eye on.
  const outletTint = ease((t - 1.83) / .52) * (1 - ease((t - 6.4) / 1.45));
  if (outletTint > 0) {
    const path = trace(q => alongRiver(q, 0), WATERLINE, 1.53, 12);
    const shimmer = .71 + .16 * Math.cos((t - 2.21) * 2 * Math.PI / 1.35);
    g.globalAlpha = outletTint * shimmer;
    stroke(g, path, WATER, 5.6);
    stroke(g, path, WET_LIGHT, 1.8);
  }
  for (const {mark, q, tail} of packets) {
    if (q <= WATERLINE || q >= 2.46) continue;
    const path = trace(v => alongRiver(v, mark), Math.max(WATERLINE, tail), q, 16);
    const merge = ease((q - 1.73) / .65);
    g.globalAlpha = (mark === 0 ? 1 : .87) * (1 - ease((q - 2.23) / .23));
    stroke(g, path, '#bce6e3', mix(mark === 0 ? 8.2 : 6, 6, merge));
    stroke(g, path, merge > .6 ? '#4385a4' : WATER, mix(5.1, 3.7, merge));
    stroke(g, path, '#ddf4ed', mix(1.45, 2.2, merge));
  }
  g.restore();
}

function label(g, opacity) {
  if (opacity <= 0) return;
  g.save();
  g.globalAlpha = opacity;
  const leader = 'M710 379 C738 387 773 406 767 446 L759 467';
  stroke(g, leader, '#f3e7ca', 4);
  stroke(g, leader, '#4b6f73', 1.65);
  const box = new Path2D();
  box.roundRect(545, 351, 166, 49, 12);
  fill(g, box, '#f7f0dc');
  stroke(g, box, '#81978a', 1);
  g.font = `700 28px ${FONT_FAMILY}, "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#254f5d';
  g.fillText('河岸渗水', 628, 376, 143);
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
  const packets = seepPackets(t);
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
    drawInfiltration(ctx, t, packets, aperture, cover);
    drawSeep(ctx, t, packets, cover);
    pebble(ctx, ...BANK_STONE, 1);
    label(ctx, ease((t - 1.63) / .55) * (1 - ease((t - 6.05) / .72)));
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
