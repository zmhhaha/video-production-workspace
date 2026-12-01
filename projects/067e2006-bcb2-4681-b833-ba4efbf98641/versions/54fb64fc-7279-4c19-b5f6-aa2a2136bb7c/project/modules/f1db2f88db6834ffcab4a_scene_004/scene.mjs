import { add, set, paint, drawReception } from './svg.mjs';
import { drawRoom } from './window.mjs';

const FONT = 'Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif';
const GOLD = '#ffdb7d';
let scene;

function clamp(value, high) {
  return Math.max(0, Math.min(high, value));
}

function reveal(frame, start, end) {
  const progress = clamp((frame - start) / (end - start), 1);
  return progress * progress * (3 - 2 * progress);
}

function drawInscription(svg, defs) {
  const inscription = add(svg, 'g', {
    'data-object': 'closing_inscription', 'font-family': FONT, fill: '#384d43'
  });
  const first = add(inscription, 'text', { x: 80, y: 495, 'font-size': 46, textLength: 276, lengthAdjust: 'spacingAndGlyphs', opacity: 0 });
  first.textContent = '每一束阳光，';
  const second = add(inscription, 'text', { x: 80, y: 558, 'font-size': 40, textLength: 440, lengthAdjust: 'spacingAndGlyphs', opacity: 0 });
  second.textContent = '都是一封来自远方的来信';

  const period = add(svg, 'g', { 'data-object': 'gold_period', transform: 'translate(540 553)', opacity: 0 });
  const glow = paint(defs, 'radialGradient', 'period-halo', {}, [
    [0, GOLD, .67], [.33, GOLD, .40], [.70, '#ffc653', .12], [1, '#ffc653', 0]
  ]);
  add(period, 'circle', { cx: 0, cy: 0, r: 23, fill: glow });
  // A thin warm rim preserves the round silhouette against the pale wall.
  add(period, 'circle', { cx: 0, cy: 0, r: 6.5, fill: GOLD, stroke: '#a77333', 'stroke-width': .75 });
  add(period, 'circle', { cx: .8, cy: -.65, r: 3.15, fill: '#fff4cc' });
  return { first, second, period };
}

export async function mount(root, context) {
  const svg = add(root, 'svg', {
    width: '100%', height: '100%', viewBox: '0 0 1280 720',
    preserveAspectRatio: 'xMidYMid meet', style: 'display:block;overflow:hidden'
  });
  const defs = add(svg, 'defs');
  const roomLayer = add(svg, 'g');
  const room = drawRoom(roomLayer, defs);
  const palmSpot = drawReception(room.palmSurface, defs, 'palm');
  set(palmSpot, 'opacity', 1);
  set(room.warmth, 'transform', 'translate(1019 340) scale(65 36)');
  set(room.warmth, 'opacity', .76);
  const title = drawInscription(svg, defs);
  scene = { svg, room, title };
  svg.getBBox();
  await root.ownerDocument.fonts.ready;
  await renderAt(context);
}

export async function renderAt(context) {
  // Reconstruct the single sway and each reveal from the global film clock.
  const frame = clamp(context.global_frame - context.start_frame, context.end_frame - context.start_frame);
  const swayProgress = clamp((frame - 2) / 64, 1);
  const swayDegrees = swayProgress === 1 ? 0 : 5.4 * Math.sin(Math.PI * swayProgress) ** 2;
  const leafPose = `rotate(${swayDegrees} 607 372)`;
  set(scene.room.topLeaf, 'transform', leafPose);
  set(scene.room.topLeafLight, 'transform', leafPose);

  const first = reveal(frame, 9, 27);
  const second = reveal(frame, 27, 53);
  set(scene.title.first, 'opacity', first);
  set(scene.title.first, 'transform', `translate(0 ${5 * (1 - first)})`);
  set(scene.title.second, 'opacity', second);
  set(scene.title.second, 'transform', `translate(0 ${5 * (1 - second)})`);
  set(scene.title.period, 'opacity', reveal(frame, 55, 71));
}

export async function dispose() {
  scene?.svg.remove();
  scene = undefined;
}
