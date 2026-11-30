import { buildDiagram, element, gradient } from './diagram.mjs';
import { buildRoom } from './window.mjs';

const LAST_FRAME = 167;
const CONTACT_FRAME = 34;
const MATCH_CUT = 61;
const START_X = 996;
const RIM_X = 1048;
const SPOT_X = 1060;
const SPOT_Y = 360;
let scene;

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const mix = (a, b, t) => a + (b - a) * t;

function ease(frame, start, end) {
  const t = clamp((frame - start) / (end - start), 0, 1);
  return t * t * (3 - 2 * t);
}

function set(node, attrs) {
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
}

function receivingStamp(parent, fill) {
  return element(parent, 'ellipse', {
    'data-object': 'receiving_spot', cx: SPOT_X, cy: SPOT_Y, rx: 10.5, ry: 17, fill
  });
}

export async function mount(root, context) {
  await dispose();
  const diagram = buildDiagram(root, context.namespace);
  const id = `${context.namespace}_receipt`;
  gradient(diagram.defs, 'radialGradient', id, {}, [
    [0, '#fff6d3'], [0.28, '#ffe09a'], [0.57, '#ffc475', 0.86], [1, '#ffad61', 0]
  ]);
  const fill = `url(#${id})`;
  const earthStamp = receivingStamp(diagram.space, fill);
  const room = buildRoom(diagram.art, diagram.defs, context.namespace);
  const palmStamp = receivingStamp(room.palmLight, fill);
  const owned = { ...diagram, earthStamp, room, palmStamp };
  scene = owned;
  const fonts = root.ownerDocument.fonts;
  await fonts.load(`400 21px '${diagram.font}'`, '太阳地球示意图，非等比例传播过程压缩呈现').catch(() => []);
  await fonts.ready;
  if (scene === owned) await renderAt(context);
}

function placeArrival(frame) {
  const travel = clamp(frame / CONTACT_FRAME, 0, 1);
  // Screen-space crossing drives both the moving head and the receiving patch.
  const x = mix(START_X, RIM_X, travel);
  const contact = x >= RIM_X;
  const tuck = ease(frame, CONTACT_FRAME, 47);
  set(scene.ray, { transform: `translate(${x} 360) scale(0.76)`, opacity: 1 - tuck });
  set(scene.tail, { transform: `scale(${mix(76, 6, tuck)} 1)` });
  const receipt = contact ? mix(0.34, 1, ease(frame, CONTACT_FRAME, 53)) : 0;
  set(scene.earthStamp, { opacity: receipt });
}

function placeWindow(frame) {
  const settle = ease(frame, MATCH_CUT, 92);
  const bloom = ease(frame, MATCH_CUT + 1, 93);
  const leafLight = ease(frame, 74, 102);
  const sway = 1.7 * (ease(frame, 77, 103) - ease(frame, 104, 130));
  const scale = mix(1.045, 1, settle);
  set(scene.room.hand, { transform: `translate(${SPOT_X} ${SPOT_Y}) scale(${scale}) translate(${-SPOT_X} ${-SPOT_Y})` });
  set(scene.room.palmPool, { opacity: 0.84 * bloom });
  set(scene.palmStamp, { opacity: mix(1, 0.58, bloom) });
  set(scene.room.leafGold, { opacity: leafLight });
  set(scene.room.leaf, { transform: `rotate(${sway} 1159 288)` });
}

export async function renderAt(context) {
  if (!scene) return;
  const frame = clamp(context.global_frame - context.start_frame, 0, LAST_FRAME);
  const indoors = frame >= MATCH_CUT;
  set(scene.space, { display: indoors ? 'none' : 'inline' });
  set(scene.room.group, { display: indoors ? 'inline' : 'none' });
  placeArrival(frame);
  placeWindow(frame);
}

export async function dispose() {
  if (scene) scene.art.remove();
  scene = undefined;
}
