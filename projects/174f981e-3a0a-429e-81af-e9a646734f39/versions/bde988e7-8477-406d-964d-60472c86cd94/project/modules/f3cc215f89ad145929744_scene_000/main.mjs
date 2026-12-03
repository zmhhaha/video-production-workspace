import { createComposition } from '../../assets/film_composition.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const TIP = [320, 222];
const IMPACT = [327, 330];
const BANK_STONE = [728, 465];
// Each station is screen y, river center x, and half-width. The left
// edge at the pale stone is the shared reference for the later seep.
const STATIONS = [
  [199, 1057, 10], [244, 1088, 24], [297, 1046, 48],
  [372, 939, 79], [451, 853, 108], [505, 836, 126],
  [570, 873, 153], [644, 986, 181], [720, 1160, 211], [790, 1318, 231]
];
const PACKET_OFFSETS = [0.835, 0.585, 0.335, 0.085];
const clamped = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
const mix = (a, b, p) => a + (b - a) * p;
const unit = value => value - Math.floor(value);
const ease = value => {
  const p = clamped(value);
  return p * p * (3 - 2 * p);
};

const LOOKBACK_FACE = 'FilmLookbackCJK';
const LOOKBACK_TEXT = '接下来，回到同一场雨';

let composition, canvas, ctx, plate, channel;

function seeded(seed) {
  let word = seed >>> 0;
  return () => {
    word = (Math.imul(word, 1664525) + 1013904223) >>> 0;
    return word / 4294967296;
  };
}

function fill(g, outline, color) {
  g.fillStyle = color;
  g.fill(typeof outline === 'string' ? new Path2D(outline) : outline);
}

function stroke(g, outline, color, width = 1) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke(typeof outline === 'string' ? new Path2D(outline) : outline);
}

function ellipse(g, x, y, rx, ry, color) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
}

function wash(g, x0, y0, x1, y1, stops) {
  const gradient = g.createLinearGradient(x0, y0, x1, y1);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  return gradient;
}

function sectionAt(y) {
  let i = 0;
  while (i < STATIONS.length - 2 && y > STATIONS[i + 1][0]) i++;
  const a = STATIONS[i];
  const b = STATIONS[i + 1];
  const previous = STATIONS[Math.max(i - 1, 0)];
  const next = STATIONS[Math.min(i + 2, STATIONS.length - 1)];
  const span = b[0] - a[0];
  const p = clamped((y - a[0]) / span);
  const p2 = p * p;
  const p3 = p2 * p;
  const sample = axis => {
    const m0 = span * (b[axis] - previous[axis]) / (b[0] - previous[0]);
    const m1 = span * (next[axis] - a[axis]) / (next[0] - a[0]);
    return (2 * p3 - 3 * p2 + 1) * a[axis] + (p3 - 2 * p2 + p) * m0
      + (-2 * p3 + 3 * p2) * b[axis] + (p3 - p2) * m1;
  };
  return [sample(1), sample(2)];
}

function bankX(y, side, extra = 0) {
  const [x, halfWidth] = sectionAt(y);
  return x + side * (halfWidth + extra);
}

function riverShape(extra = 0) {
  const path = new Path2D();
  path.moveTo(bankX(199, -1, extra), 199);
  for (let y = 200; y <= 751; y += 3) path.lineTo(bankX(y, -1, extra), y);
  for (let y = 751; y >= 199; y -= 3) path.lineTo(bankX(y, 1, extra), y);
  path.closePath();
  return path;
}

function drawMeadow(g) {
  g.fillStyle = wash(g, 0, 0, 0, 310, [[0, '#d9e9e5'], [0.65, '#e6efdf'], [1, '#f0efcf']]);
  g.fillRect(0, 0, WIDTH, HEIGHT);
  fill(g, 'M0 137 C84 144 147 104 264 101 C398 95 449 146 567 136 C719 122 751 79 863 99 C988 122 1041 148 1161 125 Q1230 110 1280 116 L1280 346 H0Z', '#bfd4c6');
  fill(g, 'M0 175 C145 150 204 150 322 171 C451 200 507 186 617 147 C715 111 804 136 895 166 C1015 207 1102 169 1280 141 V390 H0Z', '#a9c4b0');
  fill(g, 'M0 230 C154 201 255 134 387 159 C528 188 632 217 745 193 C869 167 961 182 1057 199 C1122 188 1209 178 1280 190 V720 H0Z',
    wash(g, 0, 166, 80, 720, [[0, '#bacfa4'], [0.52, '#adc58e'], [1, '#7e9f72']]));
  fill(g, 'M0 274 C177 230 244 191 405 209 C528 222 651 277 746 289 C870 306 953 249 1077 238 C1159 234 1226 259 1280 245 V720 H0Z',
    wash(g, 0, 208, 110, 720, [[0, '#c6d3a0'], [0.56, '#9dbb82'], [1, '#77986a']]));
  fill(g, 'M0 387 C164 341 291 269 436 286 C584 303 646 376 767 395 C939 421 1011 331 1117 304 Q1198 283 1280 309 V720 H0Z',
    wash(g, 140, 279, 480, 720, [[0, '#c0cf98'], [0.68, '#a2bc7e'], [1, '#8aa971']]));
  fill(g, 'M0 503 C169 436 304 378 481 392 C596 401 657 446 755 472 C936 525 1060 395 1280 394 V720 H0Z',
    wash(g, 0, 376, 160, 720, [[0, '#a0ba80'], [0.65, '#92b17a'], [1, '#789b70']]));
  fill(g, 'M0 644 C184 546 289 532 420 551 C556 571 655 538 752 512 C926 465 1009 519 1097 537 Q1195 557 1280 534 V720 H0Z',
    wash(g, 48, 545, 310, 720, [[0, '#9db77b'], [1, '#86a673']]));
  fill(g, 'M0 685 C199 622 336 625 467 657 Q588 687 728 666 Q798 657 894 685 L940 720H0Z', '#8daa73');
  stroke(g, 'M42 416 C171 385 301 314 429 322 C539 330 628 380 707 392 M164 469 C279 427 386 417 490 425 C567 430 610 450 649 463 M67 623 C178 580 270 572 339 583 M392 583 C466 594 562 571 639 548 M1124 339 Q1214 315 1278 334', '#dbe3ad70', 2.3);

  const grain = seeded(910273);
  for (let i = 0; i < 2300; i++) {
    const x = grain() * WIDTH;
    const y = 207 + grain() * 513;
    const scale = (y - 160) / 560;
    const width = 0.8 + grain() * scale * 4.6;
    const color = grain() < 0.55 ? '#e4e6ad42' : '#47745434';
    ellipse(g, x, y, width, 0.35 + grain() * scale * 0.75, color);
  }
}

function drawCopse(g, x, y, scale, seed) {
  const rand = seeded(seed);
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  ellipse(g, 0, 4, 58, 8, '#64896c40');
  for (let i = 0; i < 10; i++) {
    const a = -52 + i * 11 + rand() * 7;
    const h = 10 + rand() * 25;
    const base = rand() * 8;
    const tone = ['#719d80', '#7ca788', '#86ad8c', '#94b994'][i % 4];
    stroke(g, `M${a} ${base} l1 ${-h * 0.67}`, '#5b806d', 1.2);
    ellipse(g, a, base - h * 0.55, h * 0.29, h * 0.49, tone);
    ellipse(g, a - h * 0.07, base - h * 0.67, h * 0.2, h * 0.3, '#a6c5987a');
  }
  g.restore();
}

function grassTuft(g, x, y, size, seed) {
  const rand = seeded(seed);
  g.save();
  g.translate(x, y);
  g.scale(size, size);
  ellipse(g, 0, 1, 15, 3, '#53775938');
  for (let i = 0; i < 9; i++) {
    const base = (rand() - 0.5) * 18;
    const lean = (rand() - 0.45) * 22;
    const height = 6 + rand() * 15;
    const colors = ['#537f60', '#649068', '#789b61', '#afbd7b', '#c9cf90'];
    fill(g, `M${base} 1 Q${base + lean * 0.33} ${-height * 0.75} ${base + lean} ${-height} Q${base + lean * 0.64} ${-height * 0.61} ${base + 1.7} 1Z`, colors[i % colors.length]);
  }
  g.restore();
}

function pebble(g, x, y, scale, variant = 0) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  ellipse(g, 3, 6, 30, 9, '#436b6470');
  const crown = variant === 0 ? '#e9e5c9' : '#c9cbb0';
  fill(g, 'M-29 4 L-26 -5 L-16 -18 L2 -22 L20 -15 L29 -4 L27 6 L10 11 L-12 12Z', '#85918a');
  fill(g, 'M-29 4 L-26 -5 L-16 -18 L2 -22 L20 -15 L29 -4 L16 -3 L3 3 L-15 4Z', crown);
  fill(g, 'M-16 -18 L2 -22 L20 -15 L9 -15 L0 -9 L-16 -7 L-23 -4Z', '#f1eed990');
  fill(g, 'M-15 4 L3 3 L16 -3 L29 -4 L27 6 L10 11 L-12 12Z', '#9da698');
  stroke(g, 'M-16 -7 L-7 -7 L1 -11 M4 3 L13 1', '#a8ad9b99', 1.1);
  g.restore();
}

function drawWaterBed(g) {
  fill(g, riverShape(19), '#7b9c79');
  fill(g, riverShape(10), '#bcbe98');
  fill(g, riverShape(3), '#ddcfab');
  fill(g, channel, wash(g, 615, 207, 1160, 715, [[0, '#78adba'], [0.40, '#589eb6'], [0.72, '#498fac'], [1, '#63a9b9']]));

  g.save();
  g.clip(channel);
  // Shallow margins and broad reflected color. All directional marks are drawn separately.
  for (const side of [-1, 1]) {
    const edge = new Path2D();
    edge.moveTo(bankX(200, side), 200);
    for (let y = 203; y <= 749; y += 3) edge.lineTo(bankX(y, side), y);
    for (let y = 749; y >= 200; y -= 3) edge.lineTo(bankX(y, side, -mix(1, 24, (y - 200) / 549)), y);
    edge.closePath();
    fill(g, edge, '#bce1ce57');
  }
  fill(g, 'M1042 304 C1032 355 929 407 917 473 C891 565 1041 623 1260 717 L1280 741 L1224 735 C1042 665 899 608 886 520 C877 435 984 376 1042 304Z', '#b9e2dd20');
  fill(g, 'M1118 362 C1085 408 1013 473 1046 524 C1075 567 1184 608 1280 644 V669 C1149 619 1043 575 1026 534 C1002 476 1070 411 1118 362Z', '#316d9630');
  const random = seeded(8573);
  for (let i = 0; i < 260; i++) {
    const y = 209 + random() * 520;
    const [center, width] = sectionAt(y);
    const x = center + width * (random() * 2 - 1);
    ellipse(g, x, y, mix(0.6, 4, (y - 209) / 520) * (0.3 + random()), 0.5, '#b8dedc36');
  }
  g.restore();
}

function drawBankside(g) {
  const shrubs = [[376,181,.66,10], [500,205,.52,17], [736,195,.47,32], [943,199,.36,19], [1202,200,.52,62], [1247,257,.57,48], [42,317,.66,44]];
  for (const item of shrubs) drawCopse(g, ...item);
  const rand = seeded(17521);
  for (let i = 0; i < 56; i++) {
    const y = 266 + rand() * 465;
    const side = i % 3 === 0 ? 1 : -1;
    const x = bankX(y, side, 15 + rand() * 48);
    const scale = (0.26 + (y - 260) / 760) * (0.48 + rand() * 0.7);
    if (Math.abs(x - BANK_STONE[0]) > 35 || Math.abs(y - BANK_STONE[1]) > 29) {
      grassTuft(g, x, y, scale, i * 213 + 981);
    }
  }
  const shoreStones = [[1023,304,.29], [1135,312,.37], [904,363,.42], [813,403,.32], [769,437,.27], [714,489,.34], [713,499,.20], [962,511,.47], [741,597,.47], [810,635,.31], [862,687,.68]];
  for (const [x, y, scale] of shoreStones) pebble(g, x, y, scale, 1);
  const meadowTufts = [[41,664,1.21], [60,671,1.54], [99,680,.92], [175,616,.78], [241,702,.97], [269,701,1.31], [361,629,.61], [442,685,.84], [520,614,.81], [574,708,1.25], [1233,403,.68], [1177,428,.58], [714,413,.58], [311,485,.53], [333,492,.61]];
  meadowTufts.forEach(([x, y, size], i) => grassTuft(g, x, y, size, 182 + i * 41));
}

function drawShelter(g) {
  // A cropped shelter with the last tile overhanging into open space.
  fill(g, 'M0 286 L164 265 L256 278 L243 291 L107 313 L0 314Z', '#708d6e52');
  fill(g, 'M0 161 H217 L231 261 L219 282 L0 306Z', '#ab977b');
  fill(g, 'M0 185 L169 181 V283 L0 308Z', wash(g, 0, 190, 80, 308, [[0, '#ad9578'], [1, '#d7bf93']]));
  fill(g, 'M169 181 L223 205 V270 L169 283Z', '#9d876e');
  for (let y = 221; y <= 291; y += 13) {
    stroke(g, `M0 ${y} L169 ${y - 17}`, '#7868506b', 1.2);
  }
  fill(g, 'M41 216 L105 211 V263 L41 271Z', '#7b6d5b');
  fill(g, 'M48 222 L98 217 V257 L48 263Z', '#506e6a');
  fill(g, 'M49 223 L97 218 V232 L49 242Z', '#a8c2a88a');
  stroke(g, 'M73 221 V260 M48 242 L98 236', '#c7b18b', 2.9);
  fill(g, 'M185 209 L198 212 L201 282 L188 287Z', '#6e6253');
  ellipse(g, 194, 284, 14, 5, '#697168');
  const roof = new Path2D('M0 57 Q64 60 137 71 C168 109 222 145 263 174 Q293 194 323 210 Q246 222 170 222 L0 218Z');
  fill(g, roof, wash(g, 30, 67, 120, 226, [[0, '#9b7162'], [0.5, '#886659'], [1, '#68564f']]));
  g.save();
  g.clip(roof);
  const tiles = seeded(1173);
  for (let row = 0; row < 10; row++) {
    const y = 66 + row * 16;
    for (let col = -1; col < 15; col++) {
      const x = 26 * col + (row % 2) * 13;
      const tileColor = ['#bf8d70', '#ac7d69', '#9a705e', '#976e62', '#ad836c'][Math.floor(tiles() * 5)];
      fill(g, `M${x} ${y} L${x + 21} ${y + 1} Q${x + 21} ${y + 10} ${x + 25} ${y + 16} Q${x + 13} ${y + 21} ${x + 1} ${y + 15}Z`, tileColor);
      stroke(g, `M${x + 2} ${y + 14} Q${x + 13} ${y + 18} ${x + 23} ${y + 15}`, '#644e49a0', 1.5);
      if (tiles() > 0.48) stroke(g, `M${x + 6} ${y + 5} l8 1`, '#e5b08c56', 1.1);
    }
  }
  g.restore();
  stroke(g, 'M0 58 Q64 60 137 71 C168 109 222 145 263 174 Q293 194 323 210', '#76594f', 4);
  fill(g, 'M0 207 Q146 217 238 210 L323 206 L325 217 Q253 230 164 229 L0 221Z', '#514841');
  stroke(g, 'M0 208 Q145 219 238 212 L322 208', '#d2a482', 2.4);
  stroke(g, 'M253 221 Q294 219 321 216', '#ac826b', 1.7);

  // The puddle is isolated on the left. It supplies a quiet impact reference.
  fill(g, 'M296 332 C296 328 313 324 326 325 C340 326 349 323 359 328 Q366 332 348 336 Q315 340 300 335Z', '#748e74');
  fill(g, 'M300 331 Q314 327 326 328 Q343 329 351 327 Q361 329 351 332 Q323 337 300 331Z', '#aacbc0');
  stroke(g, 'M303 331 Q315 329 325 330 M337 331 l10 -1', '#dde5caaf', 1.15);
}

function flowPoint(q, lane) {
  const y = 199 + 552 * Math.pow(clamped(q), 1.28);
  const [x, halfWidth] = sectionAt(y);
  // Near-bank lanes bow out into the channel alongside the pale stone.
  const deflection = Math.exp(-Math.pow((y - 464) / 38, 2)) * 24 * clamped(1 - lane / 0.58);
  return [x + (lane * 2 - 1) * halfWidth + deflection, y];
}

function drawFlow(g, filmSeconds) {
  g.save();
  g.clip(channel);
  g.lineCap = 'round';
  for (let group = 0; group < PACKET_OFFSETS.length; group++) {
    const head = unit(filmSeconds * 0.158 + PACKET_OFFSETS[group]);
    for (let mark = 0; mark < 7; mark++) {
      const q = head - [0, .018, .025, .048, .062, .077, .097][mark];
      const alpha = ease(q / 0.11) * (1 - ease((q - 0.88) / 0.12));
      if (alpha <= 0) continue;
      const lane = [0.17, .34, .55, .22, .69, .46, .29][mark] + (group % 2) * 0.045;
      const length = (mark % 3 === 0 ? .056 : .035) * (0.76 + q * 0.49);
      const a = flowPoint(q - length, lane);
      const m = flowPoint(q - length * 0.55, lane + 0.009);
      const b = flowPoint(q, lane);
      const curve = `M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`;
      g.globalAlpha = alpha * 0.53;
      stroke(g, curve, '#4385a4', 2.6 + q * 3);
      g.globalAlpha = alpha * (mark % 3 === 0 ? 0.95 : 0.68);
      stroke(g, curve, mark % 3 === 0 ? '#ddf4ed' : '#bfe5e8', 1.1 + q * 2.7);
    }
  }
  g.restore();
}

function lastDrop(g, localFrame) {
  const detach = 39;
  const impact = 50;
  if (localFrame < impact) {
    const loading = ease(localFrame / detach);
    const fall = clamped((localFrame - detach) / (impact - detach));
    const midX = mix(TIP[0], IMPACT[0], fall);
    const reach = mix(13, 24, loading) * (1 - 0.36 * fall);
    const midY = mix(TIP[1] + reach * 0.52, IMPACT[1] - 5, fall * fall);
    const radius = mix(5.5, 7.4, loading) * (1 - fall * 0.25);
    g.save();
    g.translate(midX, midY);
    const silhouette = 'M0 -1 C-0.14 0.02 -1 0.27 -1 0.6 C-1 1.1 1 1.1 1 0.6 C1 0.27 0.19 0.02 0 -1Z';
    g.scale(radius, reach * 0.5);
    fill(g, silhouette, '#326f8e');
    fill(g, 'M-.76 .35 Q-.49 -.08 -.13 -.48 Q-.32 -.05 -.28 .41 Q-.32 .66 -.57 .62 Q-.84 .57 -.76 .35Z', '#d8f4ed');
    fill(g, 'M-.53 .73 Q.1 .84 .66 .54 Q.56 .98 .05 .98Z', '#79c3d6');
    g.restore();
  }
  if (localFrame >= impact && localFrame < 58) {
    const ripple = (localFrame - impact) / 8;
    g.save();
    g.globalAlpha = 0.9 * (1 - ripple);
    g.beginPath();
    g.ellipse(IMPACT[0], IMPACT[1] + 1, mix(2, 21, ease(ripple)), mix(1.2, 4.4, ripple), 0, 0, Math.PI * 2);
    g.strokeStyle = '#e3f4e9';
    g.lineWidth = 1.65;
    g.stroke();
    g.restore();
  }
}

function drawLookbackCue(g, framesToCut) {
  // Full opacity across the question. Resolve the graphic at the cut.
  const opacity = ease((38 - framesToCut) / 7) * ease(framesToCut / 5);
  if (opacity <= 0) return;
  g.save();
  try {
    g.globalAlpha = opacity;
    const backplate = 'M438 30 H842 Q855 30 855 43 V81 Q855 94 842 94 H438 Q425 94 425 81 V43 Q425 30 438 30Z';
    fill(g, backplate, '#203f40');
    stroke(g, backplate, '#a8cec4', 1.25);
    // Left-pointing chevrons pair with the wording as a time cue.
    fill(g, 'M467 51 L454 62 L467 73Z M480 51 L467 62 L480 73Z', '#aee0d9');
    g.font = `32px ${LOOKBACK_FACE}, "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", sans-serif`;
    g.direction = 'ltr';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#fcfbeb';
    g.fillText(LOOKBACK_TEXT, 502, 63, 329);
  } finally {
    g.restore();
  }
}

async function prepareLookbackFont(doc) {
  const fontURL = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
  const face = new doc.defaultView.FontFace(LOOKBACK_FACE, `url("${fontURL.href}")`);
  const loaded = await face.load().catch(() => null);
  if (loaded) {
    doc.fonts.add(loaded);
    composition.own(() => doc.fonts.delete(loaded));
  }
  await doc.fonts.ready;
}

function resetCanvas(g) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  g.filter = 'none';
  g.shadowColor = 'transparent';
  g.shadowBlur = 0;
  g.shadowOffsetX = 0;
  g.shadowOffsetY = 0;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.lineDashOffset = 0;
  g.setLineDash([]);
}

export async function mount(root, context) {
  composition = createComposition(root, {layers: [{id: 'landscape', order: 0}]});
  try {
    const doc = root.ownerDocument;
    canvas = doc.createElement('canvas');
    plate = doc.createElement('canvas');
    composition.own(() => {
      canvas.remove();
      canvas.width = 0;
      canvas.height = 0;
      plate.width = 0;
      plate.height = 0;
    });
    for (const surface of [canvas, plate]) {
      surface.width = WIDTH;
      surface.height = HEIGHT;
    }
    Object.assign(canvas.style, {display: 'block', position: 'absolute', inset: '0', width: '100%', height: '100%'});
    composition.layer('landscape').appendChild(canvas);
    ctx = canvas.getContext('2d', {alpha: false});
    const landscape = plate.getContext('2d', {alpha: false});
    if (!ctx || !landscape) throw new Error('Canvas2D unavailable');
    channel = riverShape();
    resetCanvas(landscape);
    drawMeadow(landscape);
    drawWaterBed(landscape);
    drawBankside(landscape);
    drawShelter(landscape);
    await prepareLookbackFont(doc);
    await renderAt(context);
  } catch (error) {
    await dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const frame = clamped(context.global_frame, context.start_frame, context.end_frame);
  const filmSeconds = frame / 24;
  ctx.save();
  try {
    resetCanvas(ctx);
    ctx.drawImage(plate, 0, 0);
    drawFlow(ctx, filmSeconds);
    pebble(ctx, ...BANK_STONE, 1);
    lastDrop(ctx, frame - context.start_frame);
    drawLookbackCue(ctx, context.end_frame - frame);
  } finally {
    ctx.restore();
  }
}

export async function dispose() {
  try {
    if (composition) await composition.dispose();
  } finally {
    composition = canvas = ctx = plate = channel = undefined;
  }
}
