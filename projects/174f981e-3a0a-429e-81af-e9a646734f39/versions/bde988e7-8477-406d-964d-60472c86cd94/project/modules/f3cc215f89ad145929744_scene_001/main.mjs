import { createComposition } from '../../assets/film_composition.mjs';
import { WIDTH, HEIGHT, BANK_STONE, clamped, mix, unit, ease, seeded, fill, stroke, ellipse, wash, bankX, riverShape, drawMeadow, drawWaterBed, drawBankside, drawShelter, drawFlow, pebble, resetCanvas } from './landscape.mjs';

const WATER = '#287ba8';
const WET_LIGHT = '#b8e7ef';
const FONT_FAMILY = 'SlopeLabels';
// Keep the inherited cutaway lip, including its inactive uphill side.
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
const RUNOFF_EVENTS = [...FIRST_RAIN, ...FOLLOW_RAIN];
const SURFACE_LABEL = { text: '地表汇流', x: 548, y: 307, leader: 'M623 356 Q625 378 598 410', dot: [598, 410] };
const SOIL_LABEL = { text: '渗入土里', x: 348, y: 590, leader: 'M435 590 Q468 546 536 471', dot: [536, 471] };

let composition, canvas, plate, earth, ctx, channel, section, rainSeeds, swale;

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

function backgroundRain(g, t) {
  const visibility = ease((t - .08) / .95);
  if (!visibility) return;
  for (const [x, phase, speed, length, opacity] of rainSeeds) {
    const landing = x < 740 ? 376 + 44 * Math.sin((x - 340) / 400 * Math.PI) : 313 + .44 * (x - 740);
    const p = unit(t * speed + phase);
    const y = mix(-20, landing, p);
    const alpha = visibility * opacity * ease(p / .13) * (1 - ease((p - .88) / .12));
    rainLine(g, x - 43 * p, y, length, alpha);
  }
  g.globalAlpha = 1;
}

function rainAtLanding(g, t, q, second, emphasis) {
  const age = t - second;
  if (age <= -.73 || age > .22) return;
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

// One monotone-downscreen route. The turn takes the wet turf above the stone.
// The second cubic bends into the near-water lane before fading downstream.
function runoffPoint(q) {
  if (q <= TURN) return surfacePoint(q);
  if (q <= CHANNEL_JOIN) {
    const start = surfacePoint(TURN);
    return cubic([start, [start[0] + 36, start[1] + 11], [746, 434], [797, 452]], (q - TURN) / (CHANNEL_JOIN - TURN));
  }
  return cubic([[797, 452], [816, 459], [775, 528], [850, 587]], clamped((q - CHANNEL_JOIN) / (RUNOFF_END - CHANNEL_JOIN)));
}

function runoffTrace(from, to, steps) {
  const path = new Path2D();
  path.moveTo(...runoffPoint(from));
  for (let i = 1; i <= steps; i++) path.lineTo(...runoffPoint(mix(from, to, i / steps)));
  return path;
}

function drawSwale(g, t) {
  if (t < 2.32) return;
  g.save();
  g.globalAlpha = ease((t - 2.32) / .65);
  g.clip(section);
  const shade = wash(g, 628, 0, 749, 0, [[0, '#52765900'], [.32, '#52765947'], [.78, '#52765960'], [1, '#52765908']]);
  stroke(g, swale, shade, 10);
  g.restore();
}

function drawRunoff(g, t) {
  g.save();
  for (const {q, second} of RUNOFF_EVENTS) {
    for (let mark = 0; mark < 3; mark++) {
      const head = q + (t - second - mark * .174) * RUNOFF_SPEED;
      if (head <= q || head >= RUNOFF_END) continue;
      const tail = Math.max(q, head - (mark === 0 ? .021 : .017));
      const trace = runoffTrace(tail, head, 6);
      const merge = ease((head - 1.14) / .20);
      const width = mix(9 - mark * .65, 5.5, merge);
      g.globalAlpha = ease((head - q) / .018) * (1 - ease((head - 1.215) / .125));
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

function drawInfiltration(g, t, depth) {
  g.save();
  g.clip(section);
  g.clip(exposedDepth(depth));
  for (let i = 0; i < FIRST_RAIN.length; i++) {
    const event = FIRST_RAIN[i];
    for (let mark = 0; mark < 3; mark++) {
      const age = t - event.second - mark * .72;
      if (age <= 0) continue;
      const fan = ease(age / 3.5);
      const [x, y] = shallowPoint(event, i, age);
      const px = x + [0, -10, 13][mark] * fan;
      const py = y + [0, 0, -7][mark] * fan;
      const length = (mark === 0 ? 10 : 6) * ease(age / .45);
      const markPath = `M${px - length * .30} ${py - length * .43} q${length * .36} ${length * .12} ${length * .60} ${length * .86}`;
      g.globalAlpha = ease(age / .3) * (mark === 0 ? 1 : .85);
      stroke(g, markPath, '#f2dcb5', mark === 0 ? 8.5 : 7);
      stroke(g, markPath, WATER, mark === 0 ? 5.6 : 4.1);
      stroke(g, markPath, WET_LIGHT, 1.25);
    }
  }
  g.restore();
}

function label(g, spec, opacity) {
  if (opacity <= 0) return;
  g.save();
  g.globalAlpha = opacity;
  stroke(g, spec.leader, '#f3e7ca', 4);
  stroke(g, spec.leader, '#4b6f73', 1.65);
  ellipse(g, ...spec.dot, 4.4, 4.4, '#f5eed8');
  ellipse(g, ...spec.dot, 2.35, 2.35, WATER);
  const box = new Path2D();
  box.roundRect(spec.x, spec.y, 166, 49, 12);
  fill(g, box, '#f7f0dc');
  stroke(g, box, '#81978a', 1);
  g.font = `700 28px ${FONT_FAMILY}, "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#254f5d';
  g.fillText(spec.text, spec.x + 83, spec.y + 25, 143);
  g.restore();
}

function drawSameRainCue(g, localFrame) {
  // Echo the predecessor's sky plate through the first visible split.
  const opacity = ease(localFrame / 7) * (1 - ease((localFrame - 80) / 14));
  if (opacity <= 0) return;
  g.save();
  try {
    g.globalAlpha = opacity;
    const backplate = 'M438 30 H842 Q855 30 855 43 V81 Q855 94 842 94 H438 Q425 94 425 81 V43 Q425 30 438 30Z';
    fill(g, backplate, '#203f40');
    stroke(g, backplate, '#a8cec4', 1.25);
    fill(g, 'M467 51 L454 62 L467 73Z M480 51 L467 62 L480 73Z', '#aee0d9');
    g.font = `700 32px ${FONT_FAMILY}, "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`;
    g.direction = 'ltr';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#fcfbeb';
    g.fillText('回到刚才那场雨', 502, 63, 329);
  } finally {
    g.restore();
  }
}

export async function mount(root, context) {
  composition = createComposition(root, {layers: [{id: 'landscape', order: 0}]});
  try {
    const doc = root.ownerDocument;
    canvas = doc.createElement('canvas');
    plate = doc.createElement('canvas');
    earth = doc.createElement('canvas');
    const surfaces = [canvas, plate, earth];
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
    if (!ctx || !landscape || !crossSection) throw new Error('Canvas2D unavailable');
    channel = riverShape();
    section = hillsideEdge();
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
  const depth = 359 * ease((t - 1.92) / 1.20);
  ctx.save();
  try {
    resetCanvas(ctx);
    ctx.drawImage(plate, 0, 0);
    if (depth > 0) {
      ctx.save();
      ctx.clip(exposedDepth(depth));
      ctx.drawImage(earth, 0, 0);
      ctx.restore();
    }
    drawSwale(ctx, t);
    drawFlow(ctx, frame / 24, channel);
    backgroundRain(ctx, t);
    if (depth > 0) drawInfiltration(ctx, t, depth);
    drawRunoff(ctx, t);
    for (const event of FIRST_RAIN) {
      rainAtLanding(ctx, t, event.q, event.second, .97);
      rainAtLanding(ctx, t, event.q + SOIL_OFFSET, event.second, .97);
    }
    for (const event of FOLLOW_RAIN) rainAtLanding(ctx, t, event.q, event.second, .72);
    pebble(ctx, ...BANK_STONE, 1);
    label(ctx, SURFACE_LABEL, ease((t - 5.26) / .49));
    label(ctx, SOIL_LABEL, ease((t - 8.14) / .52));
    drawSameRainCue(ctx, frame - context.start_frame);
  } finally {
    ctx.restore();
  }
}

export async function dispose() {
  try {
    if (composition) await composition.dispose();
  } finally {
    composition = canvas = plate = earth = ctx = channel = section = rainSeeds = swale = undefined;
  }
}
