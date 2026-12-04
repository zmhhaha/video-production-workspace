import { createComposition } from '../../assets/film_composition.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const ROOM_CORNER = 1340;
const FRONT = 660;
const LEFT = -270;
const LIGHT_CORE = [371, 423];
const PANE_COLUMNS = [[124, 298], [313, 501]];
const PANE_ROWS = [[72, 182], [196, 313]];

let composition;
let brush;

// Fixed perspective. u runs along the back wall, v towards the camera, h up.
function project(u, v, h = 0) {
  const depth = 1 + 0.00024 * u - 0.00130 * v;
  return [(50 + 0.78 * u - 0.195 * v) / depth, 225 + (183 - h) / depth];
}

function wallQuad(left, right, bottom, top, depth = 0) {
  return [project(left, depth, top), project(right, depth, top),
    project(right, depth, bottom), project(left, depth, bottom)];
}

function floorQuad(left, right, near, far) {
  return [project(left, near), project(right, near), project(right, far), project(left, far)];
}

function onFloor(u, h) {
  // All four openings use the same parallel ray direction.
  return project(u + 0.95 * h, 1.65 * h);
}

const panes = PANE_ROWS.flatMap(([bottom, top]) => PANE_COLUMNS.map(([left, right]) => ({
  glass: wallQuad(left, right, bottom, top),
  sun: [onFloor(left, bottom), onFloor(right, bottom), onFloor(right, top), onFloor(left, top)],
})));

function trace(points, close = true) {
  brush.moveTo(...points[0]);
  for (let i = 1; i < points.length; i++) brush.lineTo(...points[i]);
  if (close) brush.closePath();
}

function polygon(points, paint) {
  brush.beginPath();
  trace(points);
  brush.fillStyle = paint;
  brush.fill();
}

function stroke(points, paint, width, close = false) {
  brush.beginPath();
  trace(points, close);
  brush.strokeStyle = paint;
  brush.lineWidth = width;
  brush.stroke();
}

function clipped(shapes, draw) {
  brush.save();
  try {
    brush.beginPath();
    for (const shape of shapes) trace(shape);
    brush.clip();
    draw();
  } finally {
    brush.restore();
  }
}

function linear(x0, y0, x1, y1, stops) {
  const paint = brush.createLinearGradient(x0, y0, x1, y1);
  for (const [position, color] of stops) paint.addColorStop(position, color);
  return paint;
}

function radial(x, y, radius, stops) {
  const paint = brush.createRadialGradient(x, y, 0, x, y, radius);
  for (const [position, color] of stops) paint.addColorStop(position, color);
  return paint;
}

function noise(index) {
  let bits = Math.imul(index ^ 0x743fd591, 0x45d9f3b);
  bits = Math.imul(bits ^ (bits >>> 16), 0x45d9f3b);
  return ((bits ^ (bits >>> 16)) >>> 0) / 4294967296;
}

function grainField(count, seed, pale, dark) {
  for (let i = 0; i < count; i++) {
    const key = seed + i * 5;
    brush.fillStyle = noise(key + 2) < 0.5 ? dark : pale;
    brush.fillRect(noise(key) * WIDTH, noise(key + 1) * HEIGHT,
      0.45 + 1.35 * noise(key + 3), 0.5 + 0.65 * noise(key + 4));
  }
}

function rightWallStrip(bottom, top) {
  return [project(ROOM_CORNER, 0, top), project(ROOM_CORNER, FRONT, top),
    project(ROOM_CORNER, FRONT, bottom), project(ROOM_CORNER, 0, bottom)];
}

function paintWalls() {
  brush.fillStyle = '#17222e';
  brush.fillRect(0, 0, WIDTH, HEIGHT);
  const back = wallQuad(LEFT, ROOM_CORNER, 0, 780);
  polygon(back, linear(38, 105, 890, 417, [
    [0, '#68757c'], [0.37, '#495d66'], [0.73, '#354750'], [1, '#213340'],
  ]));
  clipped([back], () => {
    brush.fillStyle = radial(269, 206, 432, [
      [0, 'rgba(231,209,167,0.25)'], [0.42, 'rgba(167,164,145,0.12)'], [1, 'rgba(167,164,145,0)'],
    ]);
    brush.fillRect(0, 0, WIDTH, HEIGHT);
    grainField(6200, 101, 'rgba(216,224,217,0.047)', 'rgba(3,13,25,0.055)');
  });
  const side = rightWallStrip(0, 780);
  polygon(side, linear(813, 320, 1280, 26, [
    [0, '#243746'], [0.44, '#2c404f'], [1, '#1b2838'],
  ]));
  clipped([side], () => {
    grainField(3400, 29231, 'rgba(188,207,217,0.04)', 'rgba(2,10,22,0.06)');
  });
  stroke([project(ROOM_CORNER, 0, 630), project(ROOM_CORNER, 0, 0)], 'rgba(11,21,32,0.42)', 1.8);
  polygon(wallQuad(LEFT, ROOM_CORNER, 0, 22), linear(0, 386, 790, 372, [[0, '#3f494d'], [1, '#232e35']]));
  polygon(rightWallStrip(0, 22), linear(824, 358, 1280, 453, [[0, '#23303a'], [1, '#19242d']]));
  for (const height of [21, 17]) {
    const tint = height === 21 ? 'rgba(171,185,182,0.34)' : 'rgba(9,19,25,0.43)';
    stroke([project(LEFT, 0, height), project(ROOM_CORNER, 0, height),
      project(ROOM_CORNER, FRONT, height)], tint, 1.25);
  }
}

function floorboards() {
  const boards = [];
  let index = 0;
  for (let row = 0; row < 13; row++) {
    const near = row * FRONT / 13;
    const far = (row + 1) * FRONT / 13;
    const joints = [LEFT];
    for (let u = LEFT + 85 + (row * 147) % 296; u < ROOM_CORNER - 45; u += 341) joints.push(u);
    joints.push(ROOM_CORNER);
    for (let j = 0; j < joints.length - 1; j++) {
      const left = joints[j];
      const right = joints[j + 1];
      const key = 61001 + index++ * 131;
      const grain = [];
      for (let k = 0; k < 19; k++) {
        const id = key + k * 6;
        const start = left + 3 + (right - left - 6) * noise(id);
        const end = Math.min(right - 2, start + 12 + 174 * noise(id + 1));
        if (end <= start) continue;
        const v = near + 4 + (far - near - 8) * noise(id + 2);
        grain.push({
          points: [project(start, v), project(start + (end - start) * 0.57, v + 1.35 * (noise(id + 3) - 0.5)), project(end, v)],
          dark: noise(id + 4) < 0.62, weight: 0.42 + 0.65 * noise(id + 5),
        });
      }
      boards.push({quad: floorQuad(left, right, near, far), grain, tone: noise(key + 125)});
    }
  }
  return boards;
}

const boards = floorboards();
const floorOutline = floorQuad(LEFT, ROOM_CORNER, 0, FRONT);

function paintWood(lit) {
  const wash = lit
    ? linear(393, 420, 763, 686, [[0, '#ffe9bb'], [0.36, '#e9bc86'], [0.76, '#c88e5d'], [1, '#ac714c']])
    : linear(283, 379, 570, 715, [[0, '#414b50'], [0.4, '#343e46'], [1, '#232d39']]);
  brush.fillStyle = wash;
  brush.fillRect(0, 0, WIDTH, HEIGHT);
  for (const {quad, grain, tone} of boards) {
    const opacity = Math.abs(tone - 0.48) * (lit ? 0.23 : 0.27);
    const color = tone > 0.48 ? '255,232,193' : '20,15,22';
    polygon(quad, `rgba(${color},${opacity})`);
    stroke([quad[0], quad[1], quad[2]], lit ? 'rgba(110,66,44,0.38)' : 'rgba(13,23,32,0.65)', 1.14);
    const highlight = [quad[0], quad[1]].map(([x, y]) => [x, y + 1.45]);
    stroke(highlight, lit ? 'rgba(255,243,203,0.32)' : 'rgba(187,204,211,0.11)', 0.9);
    for (const mark of grain) {
      const tint = lit
        ? (mark.dark ? 'rgba(116,69,47,0.20)' : 'rgba(255,244,203,0.25)')
        : (mark.dark ? 'rgba(8,13,23,0.23)' : 'rgba(172,193,198,0.13)');
      stroke(mark.points, tint, mark.weight);
    }
  }
}

function paintAir(exposure) {
  const beam = [project(124, 0, 313), project(501, 0, 313), onFloor(501, 313),
    onFloor(124, 313), onFloor(124, 72), project(124, 0, 72)];
  polygon(beam, linear(291, 149, 762, 588, [
    [0, `rgba(255,220,166,${0.085 * exposure})`],
    [0.45, `rgba(242,191,128,${0.046 * exposure})`], [1, 'rgba(242,191,128,0)'],
  ]));
}

function paintSunprint(exposure) {
  brush.save();
  try {
    brush.globalAlpha = exposure;
    for (const {sun} of panes) {
      stroke(sun, 'rgba(241,177,109,0.16)', 5.2, true);
      stroke(sun, 'rgba(255,199,129,0.27)', 2.7, true);
    }
    clipped(panes.map(pane => pane.sun), () => {
      paintWood(true);
      brush.fillStyle = radial(350, 425, 278, [
        [0, 'rgba(255,241,199,0.18)'], [1, 'rgba(255,241,199,0)'],
      ]);
      brush.fillRect(0, 0, WIDTH, HEIGHT);
      grainField(4900, 39457, 'rgba(255,244,210,0.12)', 'rgba(110,59,42,0.11)');
    });
  } finally {
    brush.restore();
  }
}

function paintWindow(exposure) {
  const casing = wallQuad(98, 529, 53, 333);
  const surround = wallQuad(105, 523, 60, 327);
  polygon(wallQuad(91, 544, 45, 337), 'rgba(11,23,32,0.44)');
  polygon(casing, linear(119, 86, 427, 346, [[0, '#acab99'], [0.28, '#80887f'], [1, '#45525a']]));
  polygon(surround, linear(164, 105, 397, 302, [[0, '#434d51'], [0.39, '#66706c'], [1, '#303d46']]));
  clipped(panes.map(pane => pane.glass), () => {
    brush.fillStyle = linear(226, 94, 226, 329, [[0, '#6b9db2'], [0.51, '#a7bcc0'], [0.82, '#e6d8bd'], [1, '#f2d0a3']]);
    brush.fillRect(100, 74, 332, 279);
    brush.fillStyle = radial(153, 136, 250, [[0, `rgba(255,239,204,${0.26 * exposure})`], [1, 'rgba(255,239,204,0)']]);
    brush.fillRect(100, 74, 332, 279);
    polygon([[118, 247], [189, 226], [224, 231], [262, 253], [313, 238], [343, 231], [437, 260],
      [437, 346], [118, 346]], linear(170, 229, 248, 347, [[0, '#94a4a5'], [1, '#7d9093']]));
    polygon([[114, 284], [171, 270], [200, 271], [237, 286], [278, 277], [316, 268], [352, 278],
      [394, 264], [440, 274], [440, 346], [114, 346]], linear(164, 270, 252, 350, [[0, '#718c91'], [1, '#4f7079']]));
    grainField(2300, 85801, 'rgba(251,237,209,0.075)', 'rgba(37,63,80,0.07)');
  });

  // The casing and the opaque web sit in front of the glazing and the air wash.
  for (const {glass} of panes) {
    stroke([glass[3], glass[0], glass[1]], '#39474d', 2.5);
    stroke([glass[3], glass[2], glass[1]], '#a39b81', 1.75);
  }
  stroke([project(306, 0, 72), project(306, 0, 313)], 'rgba(209,192,153,0.3)', 1.1);
  stroke([project(119, 0, 191), project(507, 0, 191)], 'rgba(214,199,163,0.36)', 1.1);
  stroke([casing[3], casing[0], casing[1]], 'rgba(236,228,196,0.54)', 1.45);
  const sillTop = [project(89, 0, 62), project(540, 0, 62), project(540, 29, 62), project(89, 29, 62)];
  polygon(sillTop, linear(122, 329, 434, 355, [[0, '#bfb094'], [0.66, '#928f7d'], [1, '#616d6a']]));
  polygon([sillTop[3], sillTop[2], project(540, 29, 51), project(89, 29, 51)],
    linear(130, 334, 435, 362, [[0, '#696d63'], [1, '#434f56']]));
  stroke([sillTop[3], sillTop[2]], 'rgba(255,224,170,0.49)', 1.2);
}

function drawLightCore(strength) {
  if (strength === 0) return;
  const [x, y] = LIGHT_CORE;
  brush.save();
  try {
    brush.globalAlpha = strength;
    brush.fillStyle = radial(x, y, 19, [[0, 'rgba(255,244,179,0.92)'],
      [0.34, 'rgba(255,198,104,0.58)'], [1, 'rgba(255,183,72,0)']]);
    brush.fillRect(x - 19, y - 19, 38, 38);
    brush.beginPath();
    brush.arc(x, y, 5, 0, 2 * Math.PI);
    brush.fillStyle = '#fff6d4';
    brush.fill();
  } finally {
    brush.restore();
  }
}

function ease(from, to, value) {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

export async function mount(root, context) {
  composition = createComposition(root, {layers: [{id: 'interior', order: 0}]});
  const canvas = root.ownerDocument.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  Object.assign(canvas.style, {position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block'});
  composition.layer('interior').appendChild(canvas);
  composition.own(() => {
    canvas.width = 0;
    canvas.height = 0;
    canvas.remove();
  });
  brush = canvas.getContext('2d');
  if (!brush) {
    await dispose();
    throw new Error(`Canvas 2D unavailable for ${context.module_id}`);
  }
}

export async function renderAt(context) {
  const last = Math.max(0, context.end_frame - context.start_frame - 1);
  const frame = Math.max(0, Math.min(last, context.global_frame - context.start_frame));
  const exposure = 0.85 + 0.15 * ease(0, 54, frame);
  const core = ease(109, 118, frame);
  brush.reset();
  brush.lineJoin = 'round';
  brush.lineCap = 'round';
  paintWalls();
  clipped([floorOutline], () => {
    paintWood(false);
    grainField(4900, 39457, 'rgba(198,210,216,0.05)', 'rgba(9,16,25,0.085)');
  });
  paintAir(exposure);
  paintSunprint(exposure);
  paintWindow(exposure);
  drawLightCore(core);
}

export async function dispose() {
  const owned = composition;
  composition = undefined;
  brush = undefined;
  if (owned) await owned.dispose();
}
