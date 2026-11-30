import { element as svg, gradient } from './svg.mjs';
import { buildRoom } from './window.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const LAST_FRAME = 95;
const FIRST_LINE = '每一束阳光，';
const SECOND_LINE = '都是一封迟到的来信';
const PERIOD = { x: 601, y: 377 };
let scene;

function ease(frame, start, end) {
  const t = Math.min(1, Math.max(0, (frame - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function buildClosingTitle(art, defs, prefix, font) {
  const title = svg(art, 'g', {
    'data-object': 'closing_title',
    'font-family': `'${font}', 'Noto Sans CJK SC', sans-serif`,
    'font-weight': 400,
    'letter-spacing': 2.5
  });
  const first = svg(title, 'text', { x: 92, y: 309, 'font-size': 39, fill: '#535345' });
  first.textContent = FIRST_LINE;
  const second = svg(title, 'text', { x: 92, y: 382, 'font-size': 51, fill: '#443a2e', textLength: 495, lengthAdjust: 'spacing' });
  second.textContent = SECOND_LINE;

  // Repeat the journey head's concentric marks and pigment at the end of the line.
  const bloom = `${prefix}_periodBloom`;
  gradient(defs, 'radialGradient', bloom, {}, [
    [0, '#fff0ae', 0.94], [0.24, '#ffca65', 0.59], [0.54, '#ffb051', 0.19], [1, '#ff9850', 0]
  ]);
  const period = svg(art, 'g', { 'data-object': 'gold_period' });
  svg(period, 'circle', { r: 19, fill: `url(#${bloom})` });
  svg(period, 'circle', { r: 5, fill: '#ffe09a', stroke: '#a76730', 'stroke-width': 1.35 });
  svg(period, 'circle', { r: 2.65, fill: '#fff6d3' });
  return { first, second, period };
}

export async function mount(root, context) {
  await dispose();
  const prefix = context.namespace;
  const art = svg(root, 'svg', {
    width: WIDTH, height: HEIGHT, viewBox: '0 0 1280 720', 'aria-hidden': 'true', lang: 'zh-CN'
  });
  art.style.display = 'block';
  const defs = svg(art, 'defs');
  const font = `${prefix}_cjk`;
  const fontUrl = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href;
  svg(defs, 'style').textContent = `@font-face { font-family: '${font}'; src: url('${fontUrl}'); font-style: normal; font-weight: 400; }`;

  const receipt = `${prefix}_receipt`;
  gradient(defs, 'radialGradient', receipt, {}, [
    [0, '#fff6d3'], [0.28, '#ffe09a'], [0.57, '#ffc475', 0.86], [1, '#ffad61', 0]
  ]);
  const room = buildRoom(art, defs, prefix);
  room.group.setAttribute('display', 'inline');
  room.hand.setAttribute('transform', 'translate(1060 360) scale(1) translate(-1060 -360)');
  // The same clipped receiving light stays on the palm through the entire closing shot.
  room.palmPool.setAttribute('opacity', '0.84');
  svg(room.palmLight, 'ellipse', {
    'data-object': 'receiving_spot', cx: 1060, cy: 360, rx: 10.5, ry: 17, fill: `url(#${receipt})`, opacity: 0.58
  });
  room.leafGold.setAttribute('opacity', '1');
  const owned = { art, leaf: room.leaf, ...buildClosingTitle(art, defs, prefix, font) };
  scene = owned;
  const fonts = root.ownerDocument.fonts;
  await fonts.load(`400 51px '${font}'`, FIRST_LINE + SECOND_LINE);
  await fonts.ready;
  if (scene === owned) await renderAt(context);
}

function placeEnding(frame) {
  const sway = 3.4 * (ease(frame, 4, 28) - ease(frame, 30, 65));
  scene.leaf.setAttribute('transform', `rotate(${sway} 1159 288)`);

  const firstReveal = ease(frame, 12, 31);
  const secondReveal = ease(frame, 28, 51);
  scene.first.setAttribute('opacity', String(firstReveal));
  scene.second.setAttribute('opacity', String(secondReveal));
  scene.first.setAttribute('transform', `translate(0 ${6 * (1 - firstReveal)})`);
  scene.second.setAttribute('transform', `translate(0 ${7 * (1 - secondReveal)})`);

  const ignite = ease(frame, 57, 65);
  const settle = ease(frame, 65, 74);
  const scale = 0.72 + 0.52 * ignite - 0.24 * settle;
  scene.period.setAttribute('transform', `translate(${PERIOD.x} ${PERIOD.y}) scale(${scale})`);
  scene.period.setAttribute('opacity', String(ignite));
}

export async function renderAt(context) {
  if (!scene) return;
  const frame = Math.min(LAST_FRAME, Math.max(0, context.global_frame - context.start_frame));
  placeEnding(frame);
}

export async function dispose() {
  if (scene) scene.art.remove();
  scene = undefined;
}
