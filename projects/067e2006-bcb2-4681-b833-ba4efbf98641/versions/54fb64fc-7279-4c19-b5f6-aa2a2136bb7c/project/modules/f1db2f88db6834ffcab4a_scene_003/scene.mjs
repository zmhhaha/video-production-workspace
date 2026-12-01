import { add, set, mountSpace, drawReception, AXIS, SUN_X, RECEIVE_EDGE } from './space.mjs';
import { drawRoom } from './window.mjs';

const DURATION = 144;
const TOUCH = 24;
const RECEIVED = 31;
const MATCH_CUT = 38;
const LIGHT_IN = 1592;

let scene;

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

function ease(from, to, frame) {
  const u = clamp((frame - from) / (to - from), 0, 1);
  return u * u * (3 - 2 * u);
}

function arrivalX(frame) {
  const u = clamp(frame / TOUCH, 0, 1);
  const u2 = u * u;
  const u3 = u2 * u;
  // The frozen predecessor's outgoing velocity sets the incoming tangent.
  const limb = SUN_X + 190;
  const decay = 15;
  const span = 192;
  const gap = LIGHT_IN - 1490;
  const incoming = 2 * (1490 - 733) / 168 - (733 - limb) / 68;
  const normalizer = -Math.expm1(-span / decay);
  const fast = (incoming - gap / span) / (1 / (decay * normalizer) - 1 / span);
  const startSlope = fast * Math.exp(-span / decay) / (decay * normalizer) + (gap - fast) / span;
  return LIGHT_IN + (RECEIVE_EDGE - LIGHT_IN) * (3 * u2 - 2 * u3)
    + TOUCH * startSlope * (u3 - 2 * u2 + u);
}

export async function mount(root, context) {
  const svg = add(root, 'svg', {
    width: '100%', height: '100%', viewBox: '0 0 1280 720',
    preserveAspectRatio: 'xMidYMid meet', style: 'display:block;overflow:hidden'
  });
  const defs = add(svg, 'defs');
  const space = mountSpace(svg, defs);
  const roomLayer = add(svg, 'g');
  const room = drawRoom(roomLayer, defs);
  const palmSpot = drawReception(room.palmSurface, defs, 'palm');
  scene = { svg, space, roomLayer, room, palmSpot };
  svg.getBBox();
  await root.ownerDocument.fonts.ready;
  await renderAt(context);
}

export async function renderAt(context) {
  const frame = clamp(context.global_frame - context.start_frame, 0, DURATION);
  const atWindow = frame >= MATCH_CUT;
  set(scene.space.layer, 'display', atWindow ? 'none' : 'inline');
  set(scene.roomLayer, 'display', atWindow ? 'inline' : 'none');

  const x = arrivalX(frame);
  const tailLength = 64 * (1 - .83 * ease(17, TOUCH, frame));
  // The point reaches the limb before the receiving mark opens.
  const transfer = ease(TOUCH, RECEIVED, frame);
  const { space, room, palmSpot } = scene;
  set(space.head, 'transform', `translate(${x} ${AXIS})`);
  set(space.light, 'opacity', 1 - transfer);
  set(space.tail, 'opacity', 1 - ease(TOUCH, TOUCH + 3, frame));
  set(space.tail, 'd', `M${x - tailLength} ${AXIS} Q${x - tailLength * .28} ${AXIS - 2.1} ${x} ${AXIS - 3.2} L${x} ${AXIS + 3.2} Q${x - tailLength * .28} ${AXIS + 2.1} ${x - tailLength} ${AXIS} Z`);
  set(space.spot, 'opacity', transfer);

  // At the cut only the setting changes. The warmth opens after the matched frame.
  const spread = ease(MATCH_CUT + 3, 97, frame);
  set(palmSpot, 'opacity', 1);
  set(room.warmth, 'transform', `translate(1019 340) scale(${1 + 64 * spread} ${1 + 35 * spread})`);
  set(room.warmth, 'opacity', .76 * spread);
  set(room.leafLight, 'opacity', .62 + .38 * ease(MATCH_CUT, 83, frame));
}

export async function dispose() {
  scene?.svg.remove();
  scene = undefined;
}
