import { roomMarkup } from './room.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f47645f7355cb47f1a61b_scene_004';
const FONT = `${ID}_cjk`;
const LANDING_X = 1028;
const LANDING_Y = 382;
const GOLD = '#ffce65';
const CORE = '#fff2bd';
const TRACE = 'M 1028 382 C 980 307 907 283 817 261 C 719 237 643 224 533 224 H 102';
let scene;

function ease(frame, first, last) {
  const p = Math.max(0, Math.min(1, (frame - first) / (last - first)));
  return p * p * (3 - 2 * p);
}

function closingMarkup() {
  return `
    <defs>
      <radialGradient id='${ID}-coreGlow'>
        <stop stop-color='${GOLD}' stop-opacity='.9'/><stop offset='.35' stop-color='${GOLD}' stop-opacity='.47'/><stop offset='1' stop-color='${GOLD}' stop-opacity='0'/>
      </radialGradient>
      <clipPath id='${ID}-firstLine'><rect data-piece='firstReveal' x='97' y='254' width='0' height='56'/></clipPath>
      <clipPath id='${ID}-secondLine'><rect data-piece='secondReveal' x='97' y='312' width='0' height='62'/></clipPath>
    </defs>
    <g data-piece='lightTrace' opacity='0'>
      <path data-piece='tracePath' d='${TRACE}' pathLength='1' fill='none' stroke='#af753c' stroke-width='1.65' stroke-linecap='round' stroke-dasharray='1 1' stroke-dashoffset='1'/>
      <circle data-piece='traceTip' r='2.8' fill='${CORE}' stroke='#af753c' stroke-width='.85'/>
    </g>
    <g transform='translate(${LANDING_X} ${LANDING_Y}) scale(.72)'>
      <circle r='26' opacity='.57' fill='url(#${ID}-coreGlow)'/>
      <circle r='8.5' fill='${GOLD}'/>
      <circle r='5.5' fill='${CORE}'/>
    </g>
    <g lang='zh-CN' font-family='${FONT}, Noto Sans CJK SC, sans-serif' style='font-variant-numeric: tabular-nums'>
      <text data-piece='firstLine' x='102' y='294' font-size='37' letter-spacing='1.2' fill='#59402e' clip-path='url(#${ID}-firstLine)'>每一束阳光，</text>
      <text data-piece='secondLine' x='102' y='352' font-size='43' letter-spacing='1.2' fill='#633d24' clip-path='url(#${ID}-secondLine)'>都是一封迟到的来信</text>
    </g>`;
}

export async function mount(root, context) {
  const doc = root.ownerDocument;
  const svg = doc.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
  svg.setAttribute('lang', 'zh-CN');
  svg.setAttribute('aria-hidden', 'true');
  Object.assign(svg.style, { position: 'absolute', inset: '0', display: 'block', width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'none' });
  svg.innerHTML = roomMarkup(ID, LANDING_X, LANDING_Y) + closingMarkup();
  const pieces = Object.fromEntries(Array.from(svg.querySelectorAll('[data-piece]'),
    (node) => [node.getAttribute('data-piece'), node]));
  const leafParts = Array.from(svg.querySelectorAll('[data-lit-leaf]'));
  pieces.palmLight.setAttribute('opacity', '1');
  pieces.palmLight.setAttribute('transform', 'scale(1)');
  pieces.leafRim.setAttribute('opacity', '.94');
  pieces.leafVeinLight.setAttribute('opacity', '.62');

  const fontUrl = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
  let loadedFace;
  try {
    const face = new doc.defaultView.FontFace(FONT, `url('${fontUrl.href}')`);
    await face.load();
    doc.fonts.add(face);
    loadedFace = face;
  } catch {
    // Use the same fallback chain as the predecessor.
  }
  await doc.fonts.ready;
  root.append(svg);
  await doc.fonts.ready;
  const traceLength = pieces.tracePath.getTotalLength();
  scene = { svg, doc, loadedFace, leafParts, traceLength, ...pieces };
  await renderAt(context);
}

function swayLeaf(frame) {
  // One outward bend and return around the point where the stem meets the leaf.
  const angle = -4 * (ease(frame, 5, 16) - ease(frame, 16, 32));
  for (const part of scene.leafParts) {
    part.setAttribute('transform', `rotate(${angle} 756 433)`);
  }
}

function handoffToTitle(frame) {
  const travel = ease(frame, 19, 46);
  const traceAlpha = .79 * ease(frame, 19, 24) * (1 - ease(frame, 59, 80));
  const tip = scene.tracePath.getPointAtLength(travel * scene.traceLength);
  scene.tracePath.setAttribute('stroke-dashoffset', 1 - travel);
  scene.traceTip.setAttribute('cx', tip.x);
  scene.traceTip.setAttribute('cy', tip.y);
  scene.traceTip.setAttribute('opacity', 1 - ease(frame, 45, 54));
  scene.lightTrace.setAttribute('opacity', traceAlpha);

  scene.firstReveal.setAttribute('width', 255 * ease(frame, 39, 53));
  scene.firstLine.setAttribute('opacity', ease(frame, 39, 46));
  scene.secondReveal.setAttribute('width', 419 * ease(frame, 48, 63));
  scene.secondLine.setAttribute('opacity', ease(frame, 48, 54));
}

export async function renderAt(context) {
  const duration = context.end_frame - context.start_frame;
  const frame = Math.max(0, Math.min(duration, context.global_frame - context.start_frame));
  swayLeaf(frame);
  handoffToTitle(frame);
}

export async function dispose() {
  if (!scene) return;
  scene.svg.remove();
  if (scene.loadedFace) scene.doc.fonts.delete(scene.loadedFace);
  scene = undefined;
}
