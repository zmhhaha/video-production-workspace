const SVG = 'http://www.w3.org/2000/svg';
export const NS = 'f1db2f88db6834ffcab4a_scene_003';
const WIDTH = 1280;
const HEIGHT = 720;
export const AXIS = 360;
export const SUN_X = 275;
const SUN_RADIUS = 190;
const LIMB = SUN_X + SUN_RADIUS;
const EARTH_X = 1735;
const EARTH_RADIUS = 116;
export const RECEIVE_EDGE = EARTH_X - EARTH_RADIUS;
const GOLD = '#ffdb7d';
export const WIDE = { scale: .58, sunX: 228, axis: 340 };
const FONT = 'Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif';

export function add(parent, tag, attributes = {}) {
  const element = parent.ownerDocument.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  parent.append(element);
  return element;
}

export function set(element, name, value) {
  element.setAttribute(name, String(value));
}

export function paint(defs, type, name, geometry, stops) {
  const id = `${NS}-${name}`;
  const gradient = add(defs, type, { id, ...geometry });
  for (const [offset, color, opacity = 1] of stops) {
    add(gradient, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity });
  }
  return `url(#${id})`;
}

export function disc(parent, cx, cy, r, fill, extra = {}) {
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

function drawAnnotations(svg) {
  const overlay = add(svg, 'g', { 'font-family': FONT });
  const bodyLabels = add(overlay, 'g', {
    'data-object': 'body_names', 'font-size': 24, 'text-anchor': 'middle', 'letter-spacing': 3
  });
  label(bodyLabels, '太阳', { y: 495, fill: '#efbd8d', x: WIDE.sunX });
  label(bodyLabels, '地球', { y: 495, fill: '#99dce6', x: WIDE.sunX + (EARTH_X - SUN_X) * WIDE.scale });
  const disclaimers = add(overlay, 'g', { 'data-object': 'diagram_notes', 'font-size': 19 });
  add(disclaimers, 'path', { d: 'M80 613 V666', fill: 'none', stroke: '#627b9a', 'stroke-width': 1.5 });
  label(disclaimers, '示意图，非等比例', { x: 96, y: 631, fill: '#afc1d8' });
  label(disclaimers, '传播过程压缩呈现', { x: 96, y: 658, fill: '#afc1d8' });
}

// The core contour and anchor are reused in screen coordinates on both surfaces.
export function drawReception(parent, defs, name) {
  const footprint = add(parent, 'g', {
    'data-object': name === 'palm' ? 'palm_highlight' : 'earth_reception',
    transform: 'translate(1019 340)', opacity: 0
  });
  const glow = paint(defs, 'radialGradient', `${name}-footprint-glow`, {}, [
    [0, '#ffdb7d', .70], [.50, '#ffdb7d', .30], [1, '#ffdb7d', 0]
  ]);
  const core = paint(defs, 'linearGradient', `${name}-footprint-core`, { x1: 0, x2: 1, y1: 0, y2: 1 }, [
    [0, '#fff4cc'], [.42, GOLD], [1, '#ffc064']
  ]);
  add(footprint, 'ellipse', { cx: 0, cy: 0, rx: 23, ry: 15, fill: glow });
  add(footprint, 'path', {
    d: 'M-10 0 C-8 -5 -2 -8 5 -7 C12 -6 15 -1 13 4 C10 9 2 10 -4 7 C-8 5 -11 3 -10 0 Z',
    fill: core
  });
  return footprint;
}

export function mountSpace(svg, defs) {
  const layer = add(svg, 'g');
  drawSky(layer, defs);
  const { sunX, axis, scale } = WIDE;
  const world = add(layer, 'g', {
    transform: `translate(${sunX} ${axis}) scale(${scale}) translate(${-SUN_X} ${-AXIS})`
  });
  add(world, 'line', {
    'data-object': 'transit_route', x1: LIMB, x2: RECEIVE_EDGE, y1: AXIS, y2: AXIS,
    stroke: '#6388af', 'stroke-width': 2.5, opacity: .62
  });
  const sun = drawSun(world, defs);
  set(sun.corona, 'opacity', 1);
  set(sun.pigment, 'opacity', 1);
  set(sun.contact, 'opacity', 0);
  drawEarth(world, defs);
  const earthScreenClip = add(defs, 'clipPath', { id: `${NS}-reception-earth`, clipPathUnits: 'userSpaceOnUse' });
  disc(earthScreenClip, sunX + (EARTH_X - SUN_X) * scale, axis, EARTH_RADIUS * scale, '#fff');
  const spotLayer = add(layer, 'g', { 'clip-path': `url(#${NS}-reception-earth)` });
  const spot = drawReception(spotLayer, defs, 'earth');
  const light = drawLight(world, defs);
  // Keep the travelling light above the receiving surface, as in the incoming shot.
  layer.append(world);
  layer.append(spotLayer);
  drawAnnotations(layer);
  return { layer, spot, ...light };
}
