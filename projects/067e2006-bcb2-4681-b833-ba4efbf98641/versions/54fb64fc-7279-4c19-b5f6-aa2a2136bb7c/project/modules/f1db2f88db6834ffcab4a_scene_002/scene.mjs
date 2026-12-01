const SVG = 'http://www.w3.org/2000/svg';
const NS = 'f1db2f88db6834ffcab4a_scene_002';
const WIDTH = 1280;
const HEIGHT = 720;
const AXIS = 360;
const SUN_X = 275;
const SUN_RADIUS = 190;
const LIMB = SUN_X + SUN_RADIUS;
const EARTH_X = 1735;
const EARTH_RADIUS = 116;
const RECEIVE_EDGE = EARTH_X - EARTH_RADIUS;
const GOLD = '#ffdb7d';
const WIDE = { scale: .58, sunX: 228, axis: 340 };
const UPPER = { scale: .40, sunX: 348, axis: 177 };
const SPEED_X = 718;
const DURATION = 192;
const LIGHT_IN = 1490;
const LIGHT_OUT = 1592;
const VARIATION_BEAT = 4.8 * 24;
const ROW = { baseline: 404, distance: 248, speed: 588, result: 1000 };
const BODY_NAMES_IN = 565;
const BODY_NAMES_OUT = 495;
const EQUATION_FADE_IN_FRAME = 170;
const EQUATION_GONE_FRAME = 185;
const FONT = 'Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif';

let scene;

function add(parent, tag, attributes = {}) {
  const element = parent.ownerDocument.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  parent.append(element);
  return element;
}

function set(element, name, value) {
  element.setAttribute(name, String(value));
}

function paint(defs, type, name, geometry, stops) {
  const id = `${NS}-${name}`;
  const gradient = add(defs, type, { id, ...geometry });
  for (const [offset, color, opacity = 1] of stops) {
    add(gradient, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity });
  }
  return `url(#${id})`;
}

function disc(parent, cx, cy, r, fill, extra = {}) {
  return add(parent, 'circle', { cx, cy, r, fill, ...extra });
}

function drawSky(svg, defs) {
  const sky = add(svg, 'g', { 'data-object': 'deep_blue_field' });
  const field = paint(defs, 'radialGradient', 'field', { cx: '.27', cy: '.47', r: '.83' }, [
    [0, '#131d35'], [.48, '#0c162a'], [1, '#060c18']
  ]);
  add(sky, 'rect', { width: WIDTH, height: HEIGHT, fill: field });

  // Keep the transit corridor quiet so only the gold mark reads as moving light.
  const stars = [
    [48, 132, .9, .36], [121, 76, 1.05, .35], [307, 64, .8, .30],
    [558, 152, .8, .29], [682, 87, 1.15, .42], [755, 196, .9, .31],
    [881, 102, .75, .34], [1027, 160, 1.05, .46], [1123, 75, .8, .25],
    [1202, 244, 1.2, .35], [54, 556, .85, .32], [157, 633, 1.1, .39],
    [391, 652, .8, .32], [530, 574, 1.1, .32], [626, 498, .8, .31],
    [744, 631, .8, .35], [856, 547, 1.15, .32], [942, 622, .8, .27],
    [1054, 497, .8, .38], [1199, 584, 1.1, .32]
  ];
  for (const [x, y, radius, opacity] of stars) {
    disc(sky, x, y, radius, '#9ab5d4', { opacity });
  }
}

function drawSun(svg, defs) {
  const sun = add(svg, 'g', { 'data-object': 'solar_disc', transform: `translate(${SUN_X} ${AXIS})` });
  const coronaInk = paint(defs, 'radialGradient', 'corona', {}, [
    [0, '#ef6f30', .36], [.708, '#ef6f30', .29], [.735, '#ed692d', .19], [.794, '#ea5429', .10], [.89, '#ca4626', .035], [1, '#ca4626', 0]
  ]);
  const corona = disc(sun, 0, 0, 268, coronaInk);

  // This opaque disk owns the silhouette throughout the reframe.
  disc(sun, 0, 0, SUN_RADIUS, '#111b31');
  const clipId = `${NS}-disc-cut`;
  const clip = add(defs, 'clipPath', { id: clipId, clipPathUnits: 'userSpaceOnUse' });
  disc(clip, 0, 0, SUN_RADIUS, '#fff');
  const surface = add(sun, 'g', { 'clip-path': `url(#${clipId})` });
  const pigment = add(surface, 'g');
  const bodyInk = paint(defs, 'radialGradient', 'surface', { cx: '.34', cy: '.34', r: '.78' }, [
    [0, '#ffca73'], [.32, '#ffaf51'], [.62, '#f1843a'], [.84, '#d05026'], [1, '#8c2d25']
  ]);
  disc(pigment, 0, 0, SUN_RADIUS, bodyInk);

  const currentInk = paint(defs, 'linearGradient', 'currents', { x1: '0', y1: '0', x2: '.80', y2: '1' }, [
    [0, '#fff1b0', .65], [.47, '#ffd47b', .45], [1, '#ffb060', .07]
  ]);
  const currents = [
    'M-196 -69 C-146 -125 -89 -132 -38 -116 C24 -96 65 -82 116 -113 C73 -76 22 -80 -38 -98 C-94 -115 -148 -103 -196 -57 Z',
    'M-211 11 C-169 -40 -110 -71 -62 -62 C-10 -52 21 -14 76 -19 C119 -23 156 -52 199 -51 C156 -43 125 -13 79 -3 C27 9 -12 -31 -66 -43 C-118 -54 -175 -24 -211 25 Z',
    'M-211 46 C-157 6 -121 -16 -78 -12 C-22 -6 -21 38 41 48 C100 57 139 11 203 8 C151 24 116 69 48 66 C-16 64 -28 20 -79 9 C-117 1 -165 24 -211 59 Z',
    'M-193 115 C-149 74 -105 54 -67 65 C-19 80 5 110 49 118 C104 129 159 93 191 82 C147 113 102 144 48 137 C-7 132 -31 96 -74 84 C-110 73 -153 89 -193 124 Z',
    'M-127 162 C-74 124 -50 129 -16 143 C13 155 39 169 82 166 C39 180 7 166 -24 157 C-58 146 -91 151 -127 172 Z'
  ];
  for (const d of currents) add(pigment, 'path', { d, fill: currentInk });

  const contourInk = add(pigment, 'g', { fill: 'none', 'stroke-linecap': 'round' });
  const contours = [
    ['M-193 -48 C-147 -92 -98 -110 -41 -91 C25 -69 73 -73 113 -103', '#a63d25', 1.6, .32],
    ['M-171 -123 C-127 -144 -84 -147 -47 -138 C6 -125 32 -112 77 -127', '#ffe3a0', 2, .46],
    ['M-185 38 C-142 2 -106 -9 -77 -4 C-28 5 -15 45 39 54 C91 63 130 31 158 21', '#fff0b3', 1.4, .46],
    ['M-181 75 C-137 45 -107 32 -74 40 C-37 48 -15 87 30 95 C82 104 113 78 143 67', '#a54129', 1.8, .37],
    ['M-155 104 C-120 82 -91 75 -66 83 C-25 97 2 129 51 135 C83 140 114 128 145 113', '#ffc977', 1.4, .48],
    ['M-97 151 C-64 141 -42 148 -21 156 C8 167 28 174 57 174', '#882723', 1.4, .36],
    ['M21 -56 C40 -48 60 -45 85 -50 C105 -54 124 -68 143 -76', '#fff0b3', 1.3, .42]
  ];
  for (const [d, stroke, width, opacity] of contours) {
    add(contourInk, 'path', { d, stroke, 'stroke-width': width, opacity });
  }

  // Explicit seed, sampled once in solar coordinates for every mount.
  let seed = 0x1d3557;
  const sample = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const grains = add(pigment, 'g');
  for (let i = 0; i < 1150; i++) {
    const theta = 2 * Math.PI * sample();
    const radius = SUN_RADIUS * Math.sqrt(sample());
    const size = .34 + .88 * sample();
    const pale = sample() > .51;
    disc(grains, radius * Math.cos(theta), radius * Math.sin(theta), size,
      pale ? '#ffe7b2' : '#9c3c22', { opacity: .075 + .17 * sample() });
  }

  const rimInk = paint(defs, 'linearGradient', 'rim', { x1: '.12', y1: '0', x2: '.88', y2: '1' }, [
    [0, '#ffd18c', .78], [.55, '#ffa457', .67], [1, '#ff773a', .28]
  ]);
  disc(pigment, 0, 0, SUN_RADIUS - 1, 'none', { stroke: rimInk, 'stroke-width': 2 });
  const contactInk = paint(defs, 'radialGradient', 'source-contact', {}, [
    [0, '#ffe8a1', .83], [.40, '#ffc463', .31], [1, '#ffc463', 0]
  ]);
  const contact = disc(surface, SUN_RADIUS - 4, 0, 35, contactInk);
  return { corona, pigment, contact };
}

function drawLight(svg, defs) {
  const light = add(svg, 'g', { 'data-object': 'gold_light' });
  const tailInk = paint(defs, 'linearGradient', 'tail', { x1: '0', y1: '0', x2: '1', y2: '0' }, [
    [0, GOLD, 0], [.34, GOLD, .12], [.79, GOLD, .58], [1, '#ffebad', .97]
  ]);
  const tail = add(light, 'path', { fill: tailInk });
  const head = add(light, 'g');
  const haloInk = paint(defs, 'radialGradient', 'head-halo', {}, [
    [0, GOLD, .67], [.33, GOLD, .40], [.70, '#ffc653', .12], [1, '#ffc653', 0]
  ]);
  const halo = disc(head, 0, 0, 23, haloInk);
  disc(head, 0, 0, 6.5, GOLD);
  disc(head, .8, -.65, 3.15, '#fff4cc');
  return { light, head, halo, tail };
}

function drawEarth(world, defs) {
  const earth = add(world, 'g', {
    'data-object': 'earth_disc', transform: `translate(${EARTH_X} ${AXIS})`
  });
  disc(earth, 0, 0, EARTH_RADIUS, '#102a46');
  const clipId = `${NS}-earth-cut`;
  const clip = add(defs, 'clipPath', { id: clipId, clipPathUnits: 'userSpaceOnUse' });
  disc(clip, 0, 0, EARTH_RADIUS, '#fff');
  const surface = add(earth, 'g', { 'clip-path': `url(#${clipId})` });
  const ocean = paint(defs, 'radialGradient', 'ocean', { cx: '.20', cy: '.39', r: '.90' }, [
    [0, '#63cfda'], [.40, '#288fb1'], [.72, '#235b88'], [1, '#142a4b']
  ]);
  disc(surface, 0, 0, EARTH_RADIUS, ocean);
  const land = add(surface, 'g', { fill: '#84cdb7' });
  const coasts = [
    'M-102 -67 L-78 -88 -57 -81 -41 -86 -17 -71 -23 -57 -4 -54 -14 -36 -28 -33 -33 -19 -22 -6 -35 -9 -51 -26 -68 -31 -79 -44 -99 -46 -112 -50 Z',
    'M-31 -8 L-13 -3 -4 7 22 14 28 26 16 42 8 62 -3 69 -13 93 -26 103 -24 81 -34 62 -33 48 -45 28 -45 12 Z',
    'M-10 -88 L4 -102 24 -97 30 -88 19 -67 4 -59 -1 -73 Z',
    'M52 -67 L64 -82 89 -84 119 -67 130 -40 108 -32 87 -42 79 -33 63 -39 55 -25 43 -34 43 -49 Z',
    'M53 -21 L70 -29 84 -18 99 -16 106 6 95 24 87 47 72 48 55 29 54 13 38 3 40 -9 Z',
    'M102 43 L110 35 109 52 100 64 96 58 Z'
  ];
  for (const d of coasts) add(land, 'path', { d });

  const clouds = [
    'M-128 -27 C-101 -43 -92 -39 -69 -43 S-30 -66 -4 -63 C-34 -56 -38 -37 -66 -34 S-103 -29 -128 -19 Z',
    'M-100 39 C-71 37 -57 25 -36 29 S-5 45 19 42 C-8 49 -19 39 -38 37 S-75 50 -100 43 Z',
    'M12 77 C36 58 66 70 84 58 S111 36 128 38 C109 47 103 61 87 68 S37 67 12 81 Z',
    'M27 -72 C48 -84 58 -79 79 -89 C67 -75 47 -78 27 -68 Z'
  ];
  for (const d of clouds) add(surface, 'path', { d, fill: '#d6fcf2', opacity: .30 });
  const shade = paint(defs, 'linearGradient', 'earth-shade', { x1: '0', y1: '0', x2: '1', y2: '.22' }, [
    [0, '#0d1935', 0], [.36, '#0d1935', 0], [.72, '#0d1935', .36], [1, '#09152a', .73]
  ]);
  disc(surface, 0, 0, EARTH_RADIUS, shade);
  const rim = paint(defs, 'linearGradient', 'earth-rim', { x1: '0', y1: '.32', x2: '1', y2: '.67' }, [
    [0, '#baf1f0', .92], [.44, '#6cd6e7', .38], [1, '#29719a', .08]
  ]);
  disc(surface, 0, 0, EARTH_RADIUS - 1.3, 'none', { stroke: rim, 'stroke-width': 2.6 });
}

function label(parent, content, attributes) {
  const text = add(parent, 'text', attributes);
  text.textContent = content;
  return text;
}

function quantity(parent, id, qualifier, number, unit, color) {
  const group = add(parent, 'g', { 'data-object': id });
  const text = add(group, 'text', { 'text-anchor': 'middle', fill: color });
  const prefix = add(text, 'tspan', { 'font-size': 23, fill: '#b8c9dc' });
  prefix.textContent = qualifier;
  const numeral = add(text, 'tspan', { dx: 10, 'font-size': 48, 'font-weight': 600 });
  numeral.textContent = number;
  const suffix = add(text, 'tspan', { dx: 5, 'font-size': 30 });
  suffix.textContent = unit;
  return { group, text, prefix, numeral, suffix, color, recenter: 0 };
}

function drawAnnotations(svg) {
  const overlay = add(svg, 'g', { 'font-family': FONT });
  const measure = add(overlay, 'g', { 'data-object': 'distance_span', fill: 'none' });
  const bracket = add(measure, 'path', { stroke: '#a4bdd9', 'stroke-width': 1.5 });
  const witnesses = add(measure, 'path', {
    stroke: '#7896b8', 'stroke-width': 1, 'stroke-dasharray': '2 5', opacity: .64
  });
  const distance = quantity(overlay, 'distance_quantity', '平均约', '1.5亿', '公里', '#e8f3ff');
  const leaderGroup = add(overlay, 'g', { 'data-object': 'speed_leader' });
  const leader = add(leaderGroup, 'path', {
    fill: 'none', stroke: '#ddba70', 'stroke-width': 1.25, 'stroke-dasharray': '2 5'
  });
  disc(leaderGroup, SPEED_X, 419, 2.8, GOLD);
  const speed = quantity(overlay, 'speed_quantity', '真空中约', '30万', '公里/秒', '#ffdf95');

  const bodyLabels = add(overlay, 'g', {
    'data-object': 'body_names', 'font-size': 24, 'text-anchor': 'middle', 'letter-spacing': 3
  });
  const sunLabel = label(bodyLabels, '太阳', { y: BODY_NAMES_IN, fill: '#efbd8d' });
  const earthLabel = label(bodyLabels, '地球', { y: BODY_NAMES_IN, fill: '#99dce6' });

  const disclaimers = add(overlay, 'g', { 'data-object': 'diagram_notes', 'font-size': 19 });
  add(disclaimers, 'path', { d: 'M80 613 V666', fill: 'none', stroke: '#627b9a', 'stroke-width': 1.5 });
  label(disclaimers, '示意图，非等比例', { x: 96, y: 631, fill: '#afc1d8' });
  label(disclaimers, '传播过程压缩呈现', { x: 96, y: 658, fill: '#afc1d8' });
  return { measure, bracket, witnesses, distance, leaderGroup, leader, speed, sunLabel, earthLabel };
}

function drawResult(parent, parts) {
  const text = add(parent, 'text', {
    x: ROW.result, y: ROW.baseline, 'text-anchor': 'middle', fill: GOLD
  });
  for (const [index, part] of parts.entries()) {
    const isNumber = index % 2 === 0;
    add(text, 'tspan', {
      dx: index === 0 ? 0 : 4, 'font-size': isNumber ? 68 : 34,
      'font-weight': isNumber ? 650 : 400
    }).textContent = part;
  }
  return text;
}

function drawEquation(svg) {
  const layer = add(svg, 'g', { 'font-family': FONT, opacity: 0 });
  const operators = add(layer, 'g', {
    'text-anchor': 'middle', 'font-size': 44, fill: '#a4bdd9'
  });
  for (const [symbol, x] of [['÷', 387], ['(', 444], [')', 731], ['≈', 809]]) {
    label(operators, symbol, { x, y: ROW.baseline });
  }
  const seconds = drawResult(layer, ['500', '秒']);
  const minutes = drawResult(layer, ['8', '分', '20', '秒']);
  const distanceAccent = add(layer, 'line', {
    x1: 171, x2: 325, y1: 426, y2: 426, stroke: '#a9eaf4', 'stroke-width': 2
  });
  const variation = add(layer, 'g');
  add(variation, 'path', {
    d: 'M1000 424 V447', stroke: '#c7a769', 'stroke-dasharray': '2 4'
  });
  label(variation, '随日地距离略有变化', {
    x: ROW.result, y: 479, 'text-anchor': 'middle', 'font-size': 23, fill: '#e5cf9d'
  });
  return { layer, operators, seconds, minutes, distanceAccent, variation };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ease(start, end, position) {
  const u = clamp((position - start) / (end - start), 0, 1);
  return u * u * (3 - 2 * u);
}

function mix(a, b, amount) {
  return a + (b - a) * amount;
}

function lightPosition(frame) {
  // Continue the preceding trajectory's end slope, then ease into a slow approach.
  const incomingSlope = 2 * (1490 - 733) / 168 - (733 - LIMB) / 68;
  const gap = LIGHT_OUT - LIGHT_IN;
  const decay = 15;
  const normalizer = -Math.expm1(-DURATION / decay);
  const quickShare = (incomingSlope - gap / DURATION) / (1 / (decay * normalizer) - 1 / DURATION);
  const settled = -Math.expm1(-frame / decay) / normalizer;
  return LIGHT_IN + quickShare * settled + (gap - quickShare) * frame / DURATION;
}

function placeOperand(term, fromX, fromY, toX, slideX, slideY, strip, ink, alpha) {
  set(term.group, 'opacity', alpha);
  set(term.group, 'transform', `translate(${mix(fromX, toX, slideX)} ${mix(fromY, ROW.baseline, slideY)})`);
  set(term.prefix, 'opacity', 1 - strip);
  set(term.text, 'x', -term.recenter * strip);
  set(term.text, 'fill', ink);
  set(term.numeral, 'font-size', mix(48, 54, slideY));
  set(term.suffix, 'font-size', mix(30, 32, slideY));
}

function bodyNameBaseline(frame) {
  // Keep the inherited lower row independent of the route's vertical travel.
  // At the last visible equation frame this baseline is still below y=524,
  // leaving clearance above the names for the note at y=479.
  const settle = ease(EQUATION_FADE_IN_FRAME + 4, DURATION, frame);
  return mix(BODY_NAMES_IN, BODY_NAMES_OUT, settle);
}

export async function mount(root, context) {
  const svg = add(root, 'svg', {
    width: '100%', height: '100%', viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    preserveAspectRatio: 'xMidYMid meet', style: 'display:block;overflow:hidden'
  });
  const defs = add(svg, 'defs');
  drawSky(svg, defs);
  const world = add(svg, 'g');
  const route = add(world, 'line', {
    'data-object': 'transit_route', x1: LIMB, x2: RECEIVE_EDGE, y1: AXIS, y2: AXIS,
    stroke: '#6388af', 'stroke-width': 2.5
  });
  const sun = drawSun(world, defs);
  drawEarth(world, defs);
  const light = drawLight(world, defs);
  const annotations = drawAnnotations(svg);
  const equation = drawEquation(svg);
  scene = { svg, world, route, ...sun, ...light, ...annotations, equation };
  svg.getBBox();
  await root.ownerDocument.fonts.ready;
  for (const operand of [annotations.distance, annotations.speed]) {
    operand.recenter = (operand.prefix.getComputedTextLength() + 10) / 2;
  }
  await renderAt(context);
}

export async function renderAt(context) {
  const frame = clamp(context.global_frame - context.start_frame, 0, DURATION);
  const raised = ease(0, 39, frame) * (1 - ease(173, 192, frame));
  const scale = mix(WIDE.scale, UPPER.scale, raised);
  const sunX = mix(WIDE.sunX, UPPER.sunX, raised);
  const axis = mix(WIDE.axis, UPPER.axis, raised);
  const projectX = worldX => sunX + (worldX - SUN_X) * scale;
  // The route and light share one planar transform. All type is in screen space.
  set(scene.world, 'transform', `translate(${sunX} ${axis}) scale(${scale}) translate(${-SUN_X} ${-AXIS})`);
  set(scene.route, 'opacity', mix(.62, .48, raised));

  const x = lightPosition(frame);
  const tailLength = 64;
  set(scene.corona, 'opacity', 1);
  set(scene.pigment, 'opacity', 1);
  set(scene.contact, 'opacity', 0);
  set(scene.light, 'opacity', 1);
  set(scene.head, 'transform', `translate(${x} ${AXIS})`);
  set(scene.halo, 'r', 23);
  set(scene.tail, 'opacity', 1);
  set(scene.tail, 'd', `M${x - tailLength} ${AXIS} Q${x - tailLength * .28} ${AXIS - 2.1} ${x} ${AXIS - 3.2} L${x} ${AXIS + 3.2} Q${x - tailLength * .28} ${AXIS + 2.1} ${x - tailLength} ${AXIS} Z`);

  const left = projectX(LIMB);
  const right = projectX(RECEIVE_EDGE);
  const bracketY = axis - 112 * scale / WIDE.scale;
  set(scene.measure, 'opacity', 1 - ease(0, 16, frame));
  set(scene.bracket, 'd', `M${left} ${bracketY - 9} V${bracketY + 9} M${left} ${bracketY} H${right} M${right} ${bracketY - 9} V${bracketY + 9}`);
  set(scene.witnesses, 'd', `M${left} ${bracketY + 14} V${axis - 17} M${right} ${bracketY + 14} V${axis - 17}`);
  set(scene.leaderGroup, 'opacity', 1 - ease(0, 13, frame));
  set(scene.leader, 'd', `M${SPEED_X} ${axis + 17} V419`);

  const bodyLabelY = bodyNameBaseline(frame);
  set(scene.sunLabel, 'x', sunX);
  set(scene.sunLabel, 'y', bodyLabelY);
  set(scene.earthLabel, 'x', projectX(EARTH_X));
  set(scene.earthLabel, 'y', bodyLabelY);

  const alpha = 1 - ease(EQUATION_FADE_IN_FRAME, EQUATION_GONE_FRAME, frame);
  const distanceFocus = ease(VARIATION_BEAT, 127, frame) * (1 - ease(145, 162, frame));
  const distanceInk = `rgb(${mix(232, 169, distanceFocus)}, ${mix(243, 234, distanceFocus)}, ${mix(255, 244, distanceFocus)})`;
  placeOperand(scene.distance, 672.86, 193, ROW.distance,
    ease(6, 38, frame), ease(2, 35, frame), ease(7, 29, frame),
    distanceFocus === 0 ? scene.distance.color : distanceInk, alpha);
  placeOperand(scene.speed, SPEED_X, 480, ROW.speed,
    ease(9, 41, frame), ease(10, 40, frame), ease(9, 32, frame), scene.speed.color, alpha);

  const { layer, operators, seconds, minutes, distanceAccent, variation } = scene.equation;
  set(layer, 'opacity', alpha);
  set(operators, 'opacity', ease(35, 48, frame));
  // Both readings use the same baseline, center and gold ink on either side of the swap.
  set(seconds, 'opacity', ease(48, 60, frame) * (1 - ease(85, 91, frame)));
  set(minutes, 'opacity', ease(91, 100, frame));
  set(distanceAccent, 'opacity', distanceFocus * .85);
  set(variation, 'opacity', ease(132, 145, frame));
}

export async function dispose() {
  scene?.svg.remove();
  scene = undefined;
}
