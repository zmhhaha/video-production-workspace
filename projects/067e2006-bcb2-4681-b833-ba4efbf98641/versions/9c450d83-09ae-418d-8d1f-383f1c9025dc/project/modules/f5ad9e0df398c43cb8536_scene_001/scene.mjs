const SVG = 'http://www.w3.org/2000/svg';
const WIDTH = 1280;
const HEIGHT = 720;
const SUN = { x: 308, y: 360, radius: 192 };
const RIM_X = SUN.x + SUN.radius;
const STAR_SEED = 28971;
const SURFACE_SEED = 61403;
const EARTH_SEED = 18793;
const EARTH = { x: 1956, y: 360, radius: 112 };
const LAST_FRAME = 167;
const FINAL_SCALE = 0.5625;
const FINAL_SUN_X = 184;
const SPEED_X = 824;
let scene;

function svg(parent, name, attributes = {}) {
  const node = parent.ownerDocument.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  parent.appendChild(node);
  return node;
}

function gradient(defs, kind, id, geometry, stops) {
  const paint = svg(defs, kind, { id, ...geometry });
  for (const [offset, color, opacity = 1] of stops) {
    svg(paint, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity });
  }
}

function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(1664525, value) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function clamp01(x) {
  return Math.max(0, Math.min(1, x));
}

function reveal(frame, start, end) {
  const u = clamp01((frame - start) / (end - start));
  return u * u * (3 - 2 * u);
}

function makeSpace(layer, fills) {
  svg(layer, 'rect', { width: WIDTH, height: HEIGHT, fill: fills.space });
  const stars = svg(layer, 'g', { fill: '#a6c5df' });
  const random = seeded(STAR_SEED);
  for (let i = 0; i < 171; i++) {
    const x = 24 + 1232 * random();
    const y = 22 + 676 * random();
    const size = random();
    const light = random();
    if (Math.hypot(x - SUN.x, y - SUN.y) < 211) continue;
    if (x > RIM_X && Math.abs(y - SUN.y) < 56) continue;
    svg(stars, 'circle', {
      cx: x, cy: y, r: 0.49 + 1.07 * size ** 4,
      opacity: 0.095 + 0.39 * light ** 2
    });
  }
}

function makeSurface(layer) {
  // Grain and curved marks are in Sun-local coordinates.
  const random = seeded(SURFACE_SEED);
  const colors = ['#ffe396', '#ffbf65', '#741e43', '#9a2c42', '#ff9965'];
  const marks = svg(layer, 'g', { fill: 'none', 'stroke-linecap': 'round' });
  for (let i = 0; i < 420; i++) {
    const x = 392 * random() - 196;
    const y = 392 * random() - 196;
    const sweep = y > 0 ? 1 : -1;
    const dx = 2 + 18 * random() ** 2;
    const dy = (0.13 * x + 7 * Math.sin(y / 37)) * dx / 35;
    const stroke = colors[Math.floor(colors.length * random())];
    const opacity = 0.11 + 0.27 * random();
    svg(marks, 'path', {
      d: `M ${x} ${y} q ${dx * 0.45} ${dy * 0.45 + sweep * 2.2} ${dx} ${dy}`,
      stroke, opacity, 'stroke-width': 0.54 + 1.48 * random() ** 2
    });
  }
}

function makeSun(layer, fills, clip) {
  const sun = svg(layer, 'g', { transform: `translate(${SUN.x} ${SUN.y})` });
  const halo = svg(sun, 'circle', { r: 298, fill: fills.halo });
  svg(sun, 'circle', { r: SUN.radius, fill: '#10152d' });
  const pigment = svg(sun, 'g', { 'clip-path': clip });
  svg(pigment, 'circle', { r: SUN.radius, fill: fills.disk });

  const currents = [
    ['M -211 -139 C -104 -171 -83 -43 20 -61 S 117 -156 210 -97', '#9f3045', 31, 0.28],
    ['M -208 -124 C -104 -159 -67 -37 30 -57 S 125 -144 211 -87', '#ffdb7f', 1.9, 0.41],
    ['M -222 20 C -117 -83 -74 22 -6 24 S 113 -68 213 -34', '#ffd675', 26, 0.18],
    ['M -208 27 C -120 -47 -74 42 0 37 S 123 -48 218 -22', '#8c253e', 9, 0.29],
    ['M -214 111 C -113 45 -47 144 23 109 S 119 33 207 55', '#9c3046', 37, 0.27],
    ['M -202 125 C -112 71 -55 151 23 124 S 122 54 205 64', '#ffbc6d', 2, 0.52],
    ['M -186 163 C -93 130 -48 205 40 158 S 126 100 191 108', '#fbb765', 15, 0.17]
  ];
  for (const [d, stroke, width, opacity] of currents) {
    svg(pigment, 'path', { d, fill: 'none', stroke, 'stroke-width': width, opacity });
  }
  makeSurface(pigment);
  svg(pigment, 'circle', { r: SUN.radius, fill: fills.limb });
  svg(pigment, 'circle', { r: SUN.radius - 1, fill: 'none', stroke: '#ffcb7c', 'stroke-width': 1.7, opacity: 0.74 });
  svg(pigment, 'path', {
    d: 'M 148 -120 A 190.5 190.5 0 0 1 155 111', fill: 'none',
    stroke: '#fff1b7', 'stroke-width': 2.9, 'stroke-linecap': 'round', opacity: 0.8
  });
  return { halo, pigment };
}

function makeRay(layer, fills) {
  const ray = svg(layer, 'g');
  const tail = svg(ray, 'g');
  // x is normalized so length can change while the stroke stays thin.
  svg(tail, 'path', { d: 'M -1 0 Q -0.44 -1.1 0 -2.7 L 0 2.7 Q -0.44 1.1 -1 0 Z', fill: fills.tail });
  svg(tail, 'path', { d: 'M -0.62 0 Q -0.26 -0.5 0 -0.95 L 0 0.95 Q -0.26 0.5 -0.62 0 Z', fill: fills.tailCore });
  const head = svg(ray, 'g');
  svg(head, 'circle', { r: 19, fill: fills.spark });
  svg(head, 'circle', { r: 5, fill: '#ffe09a' });
  svg(head, 'circle', { r: 2.65, fill: '#fff6d3' });
  return { ray, tail, head };
}

function makeEarth(layer, fills, clip) {
  const earth = svg(layer, 'g', { 'data-object': 'earth', transform: `translate(${EARTH.x} ${EARTH.y})` });
  svg(earth, 'circle', { r: EARTH.radius, fill: '#153851' });
  const pigment = svg(earth, 'g', { 'clip-path': clip });
  svg(pigment, 'circle', { r: EARTH.radius, fill: fills.ocean });
  const coastlines = [
    'M -69 -72 Q -56 -84 -35 -77 L -24 -85 -11 -70 -17 -57 -7 -47 -21 -30 -25 -19 -39 -12 -42 0 -35 10 -44 13 -55 -1 -65 -6 -67 -23 -82 -30 -85 -49 -74 -54 Z',
    'M -32 15 Q -12 6 1 19 L 17 26 13 43 3 55 -1 70 -16 81 -23 97 -30 82 -28 66 -36 53 -44 30 Z',
    'M -7 -88 L 13 -99 28 -91 15 -71 3 -66 -8 -77 Z',
    'M 40 -56 Q 57 -74 85 -62 L 109 -68 126 -44 119 -12 98 -21 88 -13 79 0 72 -12 62 -10 51 -23 33 -28 30 -44 Z',
    'M 29 -22 Q 47 -31 63 -15 L 71 1 61 13 58 30 44 50 34 41 34 22 22 12 16 -3 Z',
    'M 79 50 L 102 44 116 57 110 77 88 81 75 70 Z',
    'M -67 102 Q -32 88 -8 98 T 27 99 Q 59 90 84 101 L 114 119 -89 122 Z'
  ];
  for (const d of coastlines) {
    svg(pigment, 'path', { d, fill: fills.land, stroke: '#97e1c8', 'stroke-opacity': 0.38, 'stroke-width': 1.15, 'stroke-linejoin': 'round' });
  }
  const waterMarks = svg(pigment, 'g', { fill: 'none', stroke: '#c8f6f4', 'stroke-linecap': 'round' });
  const random = seeded(EARTH_SEED);
  for (let i = 0; i < 110; i++) {
    const x = 224 * random() - 112;
    const y = 224 * random() - 112;
    const width = 2 + 10 * random() ** 2;
    const opacity = 0.07 + 0.17 * random();
    svg(waterMarks, 'path', { d: `M ${x} ${y} q ${width * 0.48} -1.6 ${width} -0.4`, opacity, 'stroke-width': 0.9 });
  }
  const cloudBands = [
    'M -116 -46 Q -78 -66 -58 -56 T -13 -60 T 22 -61',
    'M -34 29 Q -11 24 8 31 T 47 30 T 81 30',
    'M -98 67 Q -61 54 -36 65 T 15 69'
  ];
  for (const d of cloudBands) {
    svg(pigment, 'path', { d, fill: 'none', stroke: '#bce9eb', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.22 });
  }
  svg(pigment, 'circle', { r: EARTH.radius, fill: fills.earthShade });
  svg(pigment, 'circle', { r: 110.5, fill: 'none', stroke: '#90d9e2', 'stroke-width': 2.5, opacity: 0.58 });
}

function label(parent, value, attrs) {
  const node = svg(parent, 'text', attrs);
  node.textContent = value;
  return node;
}

function amount(parent, x, y, number, unit, color) {
  const text = svg(parent, 'text', { x, y, 'text-anchor': 'middle', fill: color, 'font-size': 49, 'xml:space': 'preserve' });
  svg(text, 'tspan').textContent = number;
  svg(text, 'tspan', { 'font-size': 29 }).textContent = ` ${unit}`;
}

function makeRoute(layer) {
  const route = svg(layer, 'g', { 'data-object': 'route' });
  const track = svg(route, 'path', { fill: 'none', stroke: '#64839a', 'stroke-width': 1.4 });
  const brackets = svg(route, 'path', { fill: 'none', stroke: '#9bc1d4', 'stroke-width': 1.4, 'stroke-linecap': 'round' });
  const projections = svg(route, 'path', { fill: 'none', stroke: '#64839a', 'stroke-width': 1, 'stroke-dasharray': '3 6' });
  return { route, track, brackets, projections };
}

function makeAnnotations(layer) {
  const distance = svg(layer, 'g', { 'data-object': 'distance_label' });
  label(distance, '平均约', { x: 670, y: 173, 'text-anchor': 'middle', fill: '#afd1e4', 'font-size': 21, 'letter-spacing': 3 });
  amount(distance, 670, 232, '1.5亿', '公里', '#e8f5fc');

  const speed = svg(layer, 'g', { 'data-object': 'speed_label' });
  const leader = svg(speed, 'path', { fill: 'none', stroke: '#e9bc76', opacity: 0.62, 'stroke-width': 1.25, 'stroke-linejoin': 'round' });
  svg(speed, 'circle', { cx: SPEED_X, cy: 423, r: 2.4, fill: '#e9bc76' });
  const speedText = svg(speed, 'g');
  label(speedText, '真空中约', { x: SPEED_X, y: 458, 'text-anchor': 'middle', fill: '#e9c58c', 'font-size': 21, 'letter-spacing': 3 });
  amount(speedText, SPEED_X, 518, '30万', '公里/秒', '#ffdf9f');

  const names = svg(layer, 'g', { 'text-anchor': 'middle', fill: '#b7cbd9', 'font-size': 21, 'letter-spacing': 3 });
  const sunName = label(names, '太阳', { 'data-object': 'sun_label', x: FINAL_SUN_X, y: 507 });
  const earthName = label(names, '地球', { 'data-object': 'earth_label', x: 1111, y: 465 });
  const notes = svg(layer, 'g', { 'data-object': 'diagram_notes', fill: '#9cb6ca', 'font-size': 19 });
  svg(notes, 'path', { d: 'M 76 627 V 670', stroke: '#58798e', 'stroke-width': 2 });
  label(notes, '示意图，非等比例', { x: 92, y: 642 });
  label(notes, '传播过程压缩呈现', { x: 92, y: 669 });
  return { distance, speed, leader, speedText, names, sunName, earthName, notes };
}

export async function mount(root, context) {
  await dispose();
  const art = svg(root, 'svg', { width: WIDTH, height: HEIGHT, viewBox: '0 0 1280 720', 'aria-hidden': 'true', lang: 'zh-CN' });
  art.style.display = 'block';
  const defs = svg(art, 'defs');
  const prefix = context.namespace;
  const font = `${prefix}_cjk`;
  const fontUrl = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href;
  svg(defs, 'style').textContent = `@font-face { font-family: '${font}'; src: url('${fontUrl}'); font-style: normal; font-weight: 400; }`;

  const fills = {};
  function paint(key, kind, geometry, stops) {
    const id = `${prefix}_${key}`;
    gradient(defs, kind, id, geometry, stops);
    fills[key] = `url(#${id})`;
  }
  paint('space', 'radialGradient', { cx: '27%', cy: '49%', r: '76%' }, [
    [0, '#192b4c'], [0.38, '#101e37'], [0.73, '#091429'], [1, '#060e20']
  ]);
  paint('disk', 'radialGradient', { cx: '37%', cy: '37%', r: '73%' }, [
    [0, '#ffd587'], [0.36, '#f7ab59'], [0.7, '#e47442'], [0.91, '#bb4a44'], [1, '#953749']
  ]);
  paint('limb', 'radialGradient', {}, [
    [0, '#ffad62', 0], [0.84, '#ffad62', 0], [0.972, '#ff985f', 0.44], [1, '#ffd084', 0.82]
  ]);
  paint('halo', 'radialGradient', {}, [
    [0, '#fc9265', 0], [0.636, '#ff855e', 0], [0.651, '#ffb272', 0.27],
    [0.691, '#ed7956', 0.14], [0.79, '#bf5e63', 0.052], [1, '#aa4970', 0]
  ]);
  paint('spark', 'radialGradient', {}, [
    [0, '#fff0ae', 0.94], [0.24, '#ffca65', 0.59], [0.54, '#ffb051', 0.19], [1, '#ff9850', 0]
  ]);
  paint('tail', 'linearGradient', { gradientUnits: 'userSpaceOnUse', x1: -1, y1: 0, x2: 0, y2: 0 }, [
    [0, '#d17c42', 0], [0.47, '#eda55b', 0.29], [0.82, '#ffcb79', 0.67], [1, '#ffe6a4', 0.91]
  ]);
  paint('tailCore', 'linearGradient', { gradientUnits: 'userSpaceOnUse', x1: -0.62, y1: 0, x2: 0, y2: 0 }, [
    [0, '#ffe19a', 0], [1, '#fff2c2', 0.94]
  ]);
  paint('ocean', 'radialGradient', { cx: '28%', cy: '31%', r: '78%' }, [
    [0, '#66bad0'], [0.48, '#327fa5'], [0.78, '#21547d'], [1, '#193653']
  ]);
  paint('land', 'linearGradient', { gradientUnits: 'userSpaceOnUse', x1: -94, y1: -62, x2: 109, y2: 55 }, [
    [0, '#a1d6a6'], [0.46, '#59af9b'], [1, '#296e79']
  ]);
  paint('earthShade', 'linearGradient', { x1: '0%', y1: '35%', x2: '100%', y2: '68%' }, [
    [0, '#b6f4ef', 0.13], [0.46, '#214264', 0], [0.82, '#0b2447', 0.18], [1, '#07162e', 0.52]
  ]);

  function diskClip(key, radius) {
    const id = `${prefix}_${key}`;
    const clip = svg(defs, 'clipPath', { id, clipPathUnits: 'userSpaceOnUse' });
    svg(clip, 'circle', { r: radius });
    return `url(#${id})`;
  }
  const sunClip = diskClip('diskClip', SUN.radius);
  const earthClip = diskClip('earthClip', EARTH.radius);
  makeSpace(svg(art, 'g', { 'data-object': 'space_backdrop' }), fills);
  const route = makeRoute(art);
  const journey = svg(art, 'g');
  const sun = makeSun(svg(journey, 'g', { 'data-object': 'sun' }), fills, sunClip);
  makeEarth(journey, fills, earthClip);
  const ray = makeRay(svg(journey, 'g', { 'data-object': 'light_pulse' }), fills);
  const lettering = svg(art, 'g', { 'font-family': `'${font}', 'Noto Sans CJK SC', sans-serif` });
  const annotations = makeAnnotations(lettering);
  scene = { art, journey, ...route, ...sun, ...ray, ...annotations };
  scene.pigment.setAttribute('opacity', 1);
  scene.halo.setAttribute('opacity', 0.86);
  scene.ray.setAttribute('opacity', 1);
  scene.head.setAttribute('transform', 'scale(1)');
  scene.tail.setAttribute('transform', 'scale(76 1)');
  scene.tail.setAttribute('opacity', 0.94);

  const fonts = root.ownerDocument.fonts;
  try {
    await fonts.load(`400 24px '${font}'`, '平均约1.5亿公里真空中约30万公里/秒太阳地球示意图，非等比例传播过程压缩呈现');
  } catch {
    // Let the local CJK fallback supply glyphs if the collection is unsupported.
  }
  await fonts.ready;
  await renderAt(context);
}

function pulseScreenX(frame) {
  // Carry the outgoing movement into a smaller diagram without reversing it.
  const release = -Math.expm1(-frame / 5) / -Math.expm1(-LAST_FRAME / 5);
  return 818 + 26 * release + 92 * frame / LAST_FRAME;
}

function setOpacity(node, opacity) {
  node.setAttribute('opacity', opacity);
}

export async function renderAt(context) {
  const frame = Math.max(0, Math.min(LAST_FRAME, context.global_frame - context.start_frame));
  const layout = reveal(frame, 0, 40);
  const scale = 1 + (FINAL_SCALE - 1) * layout;
  const sunX = SUN.x + (FINAL_SUN_X - SUN.x) * layout;
  const toScreenX = x => sunX + (x - SUN.x) * scale;
  scene.journey.setAttribute('transform', `translate(${sunX} ${SUN.y}) scale(${scale}) translate(${-SUN.x} ${-SUN.y})`);

  const pulseX = pulseScreenX(frame);
  const localPulseX = SUN.x + (pulseX - sunX) / scale;
  const pulseScale = (1 - 0.24 * layout) / scale;
  scene.ray.setAttribute('transform', `translate(${localPulseX} ${SUN.y}) scale(${pulseScale})`);

  const sunEdge = toScreenX(RIM_X);
  const earthEdge = toScreenX(EARTH.x - EARTH.radius);
  const routeIn = reveal(frame, 27, 43);
  const distanceIn = reveal(frame, 41, 62);
  const bracketY = 278 + 8 * (1 - distanceIn);
  scene.track.setAttribute('d', `M ${sunEdge} 360 H ${earthEdge}`);
  scene.brackets.setAttribute('d', `M ${sunEdge} ${bracketY - 9} v 18 M ${sunEdge} ${bracketY} H ${earthEdge} M ${earthEdge} ${bracketY - 9} v 18`);
  scene.projections.setAttribute('d', `M ${sunEdge} ${bracketY + 14} V 352 M ${earthEdge} ${bracketY + 14} V 352`);
  setOpacity(scene.track, routeIn);
  setOpacity(scene.brackets, distanceIn);
  setOpacity(scene.projections, distanceIn * 0.8);
  scene.distance.setAttribute('transform', `translate(0 ${8 * (1 - distanceIn)})`);
  setOpacity(scene.distance, distanceIn);

  // The second estimated audio beat starts 84 frames after the cut.
  const speedIn = reveal(frame, 84, 107);
  scene.leader.setAttribute('d', `M ${pulseX} 378 V 391 L ${SPEED_X} 418 V 423`);
  scene.speedText.setAttribute('transform', `translate(0 ${9 * (1 - speedIn)})`);
  setOpacity(scene.speed, speedIn);
  scene.sunName.setAttribute('x', sunX);
  scene.earthName.setAttribute('x', toScreenX(EARTH.x));
  setOpacity(scene.names, reveal(frame, 27, 44));
  setOpacity(scene.notes, reveal(frame, 37, 56));
}

export async function dispose() {
  if (scene) scene.art.remove();
  scene = undefined;
}
