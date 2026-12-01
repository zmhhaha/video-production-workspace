import { add, set, paint, disc, mountSpace, drawReception, WIDE, AXIS, SUN_X, RECEIVE_EDGE } from './space.mjs';
import { drawRoom } from './window.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const DURATION = 144;
const TOUCH = 28;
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
  // Exact outgoing slope of the predecessor's exponential-plus-linear track.
  const limb = SUN_X + 190;
  const decay = 15;
  const span = 192;
  const gap = LIGHT_IN - 1490;
  const incoming = 2 * (1490 - 733) / 168 - (733 - limb) / 68;
  const normalizer = -Math.expm1(-span / decay);
  const fast = (incoming - gap / span) / (1 / (decay * normalizer) - 1 / span);
  const startSlope = fast * Math.exp(-span / decay) / (decay * normalizer) + (gap - fast) / span;
  const endSlope = .44;
  return LIGHT_IN + (RECEIVE_EDGE - LIGHT_IN) * (3 * u2 - 2 * u3)
    + TOUCH * (startSlope * (u3 - 2 * u2 + u) + endSlope * (u3 - u2));
}

export async function mount(root, context) {
  const svg = add(root, 'svg', {
    width: '100%', height: '100%', viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    preserveAspectRatio: 'xMidYMid meet', style: 'display:block;overflow:hidden'
  });
  const defs = add(svg, 'defs');
  const space = mountSpace(svg, defs);
  const roomLayer = add(svg, 'g');
  const room = drawRoom(roomLayer, defs);
  const palmSpot = drawReception(room.palmSurface, defs, 'palm');
  scene = { svg, space, roomLayer, room, palmSpot };
  // Resolve layout with the inherited screen type present before the first seek.
  svg.getBBox();
  await root.ownerDocument.fonts.ready;
  await renderAt(context);
}

export async function renderAt(context) {
  const frame = clamp(context.global_frame - context.start_frame, 0, DURATION);
  const atWindow = frame >= MATCH_CUT;
  const { space, room, roomLayer, palmSpot } = scene;
  set(space.layer, 'display', atWindow ? 'none' : 'inline');
  set(roomLayer, 'display', atWindow ? 'inline' : 'none');

  if (!atWindow) {
    const x = arrivalX(frame);
    const tailLength = 64 * (1 - .83 * ease(22, 34, frame));
    const transfer = ease(TOUCH, 36, frame);
    set(space.head, 'transform', `translate(${x} ${AXIS})`);
    set(space.light, 'opacity', 1 - transfer);
    set(space.tail, 'opacity', 1 - ease(TOUCH, 34, frame));
    set(space.tail, 'd', `M${x - tailLength} ${AXIS} Q${x - tailLength * .28} ${AXIS - 2.1} ${x} ${AXIS - 3.2} L${x} ${AXIS + 3.2} Q${x - tailLength * .28} ${AXIS + 2.1} ${x - tailLength} ${AXIS} Z`);
    set(space.spot, 'opacity', transfer);
    return;
  }

  // Hold the footprint through the cut. Let the larger warm wash open around it.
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
