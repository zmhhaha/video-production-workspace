const SVG = 'http://www.w3.org/2000/svg';
const WIDTH = 1280;
const HEIGHT = 720;
const SUN = { x: 308, y: 360, radius: 192 };
const RIM_X = SUN.x + SUN.radius;
const LAST_FRAME = 119;
const DEPARTURE = 65;
const TRAVEL = 318;
const STAR_SEED = 28971;
const SURFACE_SEED = 61403;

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
  // Opaque coverage stays fixed while the interior pigment brightens.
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

export async function mount(root, context) {
  await dispose();
  const art = svg(root, 'svg', { width: WIDTH, height: HEIGHT, viewBox: '0 0 1280 720', 'aria-hidden': 'true' });
  art.style.display = 'block';
  const defs = svg(art, 'defs');
  const prefix = context.namespace;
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
  const clipId = `${prefix}_diskClip`;
  const clip = svg(defs, 'clipPath', { id: clipId, clipPathUnits: 'userSpaceOnUse' });
  svg(clip, 'circle', { r: SUN.radius });

  makeSpace(svg(art, 'g', { 'data-object': 'space_backdrop' }), fills);
  const journey = svg(art, 'g');
  const sun = makeSun(svg(journey, 'g', { 'data-object': 'sun' }), fills, `url(#${clipId})`);
  const ray = makeRay(svg(journey, 'g', { 'data-object': 'light_pulse' }), fills);
  scene = { art, ...sun, ...ray };
  await renderAt(context);
}

function pulsePosition(frame) {
  // A fixed limb marks emission. The growing gap is the travel cue.
  const elapsed = Math.max(0, frame - DEPARTURE);
  const run = elapsed < 8 ? elapsed * elapsed / 16 : elapsed - 4;
  return RIM_X + TRAVEL * (run / (LAST_FRAME - DEPARTURE - 4));
}

export async function renderAt(context) {
  const frame = Math.max(0, Math.min(LAST_FRAME, context.global_frame - context.start_frame));
  const dawn = reveal(frame, 0, 47);
  const bead = reveal(frame, 43, 64);
  const tail = reveal(frame, DEPARTURE, 88);
  const x = pulsePosition(frame);
  const length = 76 * tail;

  scene.pigment.setAttribute('opacity', 0.045 + 0.955 * dawn);
  scene.halo.setAttribute('opacity', 0.86 * reveal(frame, 8, 58));
  scene.ray.setAttribute('transform', `translate(${x} ${SUN.y})`);
  scene.ray.setAttribute('opacity', bead);
  scene.head.setAttribute('transform', `scale(${0.36 + 0.64 * bead})`);
  scene.tail.setAttribute('transform', `scale(${Math.max(0.01, length)} 1)`);
  scene.tail.setAttribute('opacity', 0.94 * tail);
}

export async function dispose() {
  if (scene) scene.art.remove();
  scene = undefined;
}
