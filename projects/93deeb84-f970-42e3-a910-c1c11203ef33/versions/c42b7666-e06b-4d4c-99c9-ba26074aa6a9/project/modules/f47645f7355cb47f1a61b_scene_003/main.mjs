import { roomMarkup } from './room.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f47645f7355cb47f1a61b_scene_003';
const FONT = `${ID}_cjk`;
const GOLD = '#ffce65';
const CORE = '#fff2bd';
const SUN = { x: 350, y: 382, r: 366 };
const EARTH_WORLD_X = 3093.75;
const FLIGHT_START = 955.2;
const ENTRY_VELOCITY = .225;
const LANDING_X = 1028;
const TRACK_Y = 382;
const CONTACT_FRAME = 29;
const ROOM_CUT_FRAME = 33;
const END_FRAME = 144;
let scene;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ease(frame, first, last) {
  const p = clamp((frame - first) / (last - first), 0, 1);
  return p * p * (3 - 2 * p);
}

function sample(index, salt) {
  const hash = Math.imul(index + 1, 0x9e3779b1) ^ salt;
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

function travelX(frame) {
  const p = clamp(frame / CONTACT_FRAME, 0, 1);
  // Preserve the incoming slope, then arrive at the inherited limb with zero slope.
  return FLIGHT_START + (LANDING_X - FLIGHT_START) * ease(frame, 0, CONTACT_FRAME)
    + ENTRY_VELOCITY * CONTACT_FRAME * p * (1 - p) ** 2;
}

function flightMarkup(ref) {
  const stars = Array.from({ length: 48 }, (_, i) => {
    const x = 25 + sample(i, 0x1c615b) * 1230;
    const y = 22 + sample(i, 0x8f91c50c) * 676;
    const r = i % 11 === 0 ? 1.7 : 0.9;
    const opacity = i % 11 === 0 ? 0.48 : 0.27;
    return `<circle cx='${x.toFixed(2)}' cy='${y.toFixed(2)}' r='${r}' opacity='${opacity}'/>`;
  }).join('');

  return `
    <defs>
      <radialGradient id='${ID}-aura'>
        <stop offset='.67' stop-color='#e78c43' stop-opacity='.27'/><stop offset='.80' stop-color='#ce7333' stop-opacity='.16'/><stop offset='1' stop-color='#ce7333' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='${ID}-sun' x1='14%' x2='90%' y1='90%' y2='5%'>
        <stop stop-color='#c86b40'/><stop offset='.53' stop-color='#e59751'/><stop offset='1' stop-color='#f5bb65'/>
      </linearGradient>
      <radialGradient id='${ID}-coreGlow'>
        <stop stop-color='${GOLD}' stop-opacity='.9'/><stop offset='.35' stop-color='${GOLD}' stop-opacity='.47'/><stop offset='1' stop-color='${GOLD}' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='${ID}-trail' gradientUnits='objectBoundingBox' x1='0%' x2='100%' y1='0%' y2='0%'>
        <stop stop-color='${GOLD}' stop-opacity='0'/><stop offset='1' stop-color='${GOLD}' stop-opacity='.55'/>
      </linearGradient>
      <clipPath id='${ID}-sunClip'><circle cx='${SUN.x}' cy='${SUN.y}' r='${SUN.r}'/></clipPath>
      <clipPath id='${ID}-earthClip'><circle r='52'/></clipPath>
      <linearGradient id='${ID}-earth' x1='15%' y1='15%' x2='90%' y2='85%'>
        <stop stop-color='#6b9eb8'/><stop offset='.62' stop-color='#365e80'/><stop offset='1' stop-color='#233956'/>
      </linearGradient>
    </defs>
    <g data-piece='space'>
      <rect width='1280' height='720' fill='#0a1429'/>
      <g fill='#adc4df'>${stars}</g>
      <line x1='202' y1='382' x2='1080' y2='382' stroke='#819bb8' stroke-width='1.5' opacity='.66'/>
      <g transform='translate(202 382) scale(.32) translate(-350 -382)'>
        <circle cx='${SUN.x}' cy='${SUN.y}' r='432' fill='${ref('aura')}'/>
        <circle cx='${SUN.x}' cy='${SUN.y}' r='${SUN.r}' fill='${ref('sun')}'/>
        <g clip-path='${ref('sunClip')}'>
          <path d='M -28 173 C 136 117 279 143 381 123 C 466 106 540 62 617 50 L 655 84 C 510 111 472 163 356 182 C 225 204 112 166 -28 233 Z' fill='#ffd389' opacity='.22'/>
          <path d='M -25 568 C 136 495 218 552 349 521 C 457 495 528 429 695 456 L 691 493 C 547 465 465 532 362 553 C 215 583 155 532 -25 607 Z' fill='#ad5336' opacity='.18'/>
          <path d='M -22 664 C 104 602 229 624 312 603 M 11 592 C 135 549 233 586 355 556 C 458 530 544 469 670 486 M 459 147 C 509 127 560 103 621 91' fill='none' stroke='#ffe0a0' stroke-width='2' opacity='.28'/>
          <circle cx='${SUN.x}' cy='${SUN.y}' r='365' fill='none' stroke='#ffce7e' stroke-width='2' opacity='.85'/>
        </g>
        <g transform='translate(${EARTH_WORLD_X} 382) scale(3.125)'>
          <circle r='56' fill='none' stroke='#76a4c0' stroke-opacity='.3' stroke-width='1.3'/>
          <circle r='52' fill='${ref('earth')}'/>
          <g clip-path='${ref('earthClip')}'>
            <path d='M -48 -29 L -33 -31 -26 -40 -9 -40 -5 -31 -13 -26 -13 -19 -26 -13 -27 -3 -18 7 -21 13 -34 4 -42 -10 -53 -15 Z M -21 14 L -11 12 1 19 5 28 -3 34 -9 49 -17 50 -14 35 -19 28 Z M 3 -43 L 15 -38 13 -30 3 -27 -1 -34 Z M 23 -25 L 34 -29 48 -24 57 -13 50 -1 36 0 31 11 22 8 20 1 12 -1 9 -13 Z M 37 21 L 52 26 47 36 31 35 28 29 Z' fill='#91b8b0' opacity='.87'/>
            <path d='M -55 21 C -29 2 -15 4 5 8 M 8 -34 C 25 -36 40 -30 56 -20 M 18 32 C 35 28 54 34 62 40' fill='none' stroke='#c2dce3' stroke-width='2.2' stroke-linecap='round' opacity='.36'/>
          </g>
          <circle r='51.2' fill='none' stroke='#b6cddf' stroke-width='1.6' opacity='.8'/>
        </g>
      </g>
    </g>`;
}

function annotationMarkup() {
  return `
    <g data-piece='annotations' font-family='${FONT}, Noto Sans CJK SC, sans-serif' style='font-variant-numeric: tabular-nums'>
      <g fill='#b8cce1' text-anchor='middle' font-size='21' letter-spacing='2'>
        <text x='202' y='537'>太阳</text>
        <text x='1080' y='472'>地球</text>
      </g>
      <g data-piece='bracket' fill='none' stroke='#93aecb' stroke-linecap='round'>
        <path d='M 202 183 H 1080' stroke-width='2'/>
        <path d='M 202 172 V 194 M 1080 172 V 194' stroke-width='2'/>
        <path d='M 202 197 V 253 M 1080 197 V 318' stroke-width='1' stroke-dasharray='3 6' opacity='.55'/>
      </g>
      <g data-piece='workSurface'>
        <rect x='183' y='484' width='989' height='145' rx='12' fill='#101f35' stroke='#476079' stroke-width='1.2'/>
        <path d='M 861 501 V 611' stroke='#58728c' stroke-opacity='.5'/>
      </g>
      <g data-piece='operandCaptions' fill='#abc4dd' font-size='18' letter-spacing='2'>
        <text x='320' y='518' text-anchor='middle'>日地距离</text>
        <text x='632' y='518' text-anchor='middle'>真空光速</text>
      </g>
      <text data-piece='distanceLabel' transform='translate(279 570) scale(1.08)' text-anchor='middle' fill='#dfedff' font-size='39'><tspan opacity='0' font-size='24' fill='#b8cce1'>平均约 </tspan><tspan>1.5</tspan><tspan font-size='32'>亿</tspan><tspan opacity='.31' font-size='32'>公里</tspan></text>
      <text data-piece='speedLabel' transform='translate(529 570) scale(1.19)' fill='#ffda8c' font-size='33'><tspan opacity='0' font-size='24'>约</tspan><tspan>30万</tspan><tspan opacity='.31' font-size='27'>公里</tspan><tspan font-size='27'>／秒</tspan></text>
      <g data-piece='division' fill='#b8cce1' text-anchor='middle' font-size='36'>
        <text x='452' y='570'>÷</text>
        <text x='523' y='568' font-size='30'>(</text>
        <text x='764' y='568' font-size='30'>)</text>
      </g>
      <g data-piece='equals' fill='#b8cce1'>
        <text x='814' y='570' text-anchor='middle' font-size='32'>≈</text>
        <text x='892' y='518' font-size='18' letter-spacing='2'>光行时间</text>
      </g>
      <g fill='#fff2bd' font-size='45'>
        <text x='892' y='572'><tspan font-size='28'>约</tspan>8<tspan font-size='30'>分</tspan>20<tspan font-size='30'>秒</tspan></text>
      </g>
      <text data-piece='variationNote' x='892' y='608' fill='#b5d4ec' font-size='20'>随地日距离略有变化</text>
      <text x='1216' y='675' text-anchor='end' fill='#aebfd6' font-size='18' letter-spacing='1'>示意图，非等比例</text>
    </g>`;
}

export async function mount(root, context) {
  const doc = root.ownerDocument;
  const svg = doc.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
  svg.setAttribute('lang', 'zh-CN');
  svg.setAttribute('aria-hidden', 'true');
  Object.assign(svg.style, { position: 'absolute', inset: '0', display: 'block', width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'none' });

  const ref = (name) => `url(#${ID}-${name})`;
  svg.innerHTML = `
    ${flightMarkup(ref)}
    ${roomMarkup(ID, LANDING_X, TRACK_Y)}
    <g data-piece='photon'>
      <rect data-piece='trail' x='-48' width='48' y='-1.25' height='2.5' fill='${ref('trail')}'/>
      <g transform='scale(.72)'>
        <circle data-piece='halo' r='26' fill='${ref('coreGlow')}'/>
        <circle r='8.5' fill='${GOLD}'/>
        <circle r='5.5' fill='${CORE}'/>
      </g>
    </g>
    ${annotationMarkup()}`;

  const pieces = Object.fromEntries(Array.from(svg.querySelectorAll('[data-piece]'),
    (node) => [node.getAttribute('data-piece'), node]));
  const fontUrl = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
  const face = new doc.defaultView.FontFace(FONT, `url('${fontUrl.href}')`);
  let loadedFace;
  try {
    await face.load();
    doc.fonts.add(face);
    loadedFace = face;
  } catch {
    // Match the inherited scene's CJK fallback chain.
  }
  await doc.fonts.ready;
  scene = { svg, doc, loadedFace, ...pieces };
  await renderAt(context);
  root.append(svg);
  await doc.fonts.ready;
}

function opacity(node, value) {
  node.setAttribute('opacity', value);
}

function display(node, visible) {
  node.setAttribute('display', visible ? 'inline' : 'none');
}

function clearCalculation(frame) {
  const operands = 1 - ease(frame, 1, 19);
  opacity(scene.workSurface, .39 * (1 - ease(frame, 5, 22)));
  opacity(scene.operandCaptions, .32 * operands);
  opacity(scene.distanceLabel, .32 * operands);
  opacity(scene.speedLabel, .32 * operands);
  opacity(scene.division, .32 * operands);
  opacity(scene.equals, .6 * (1 - ease(frame, 6, 22)));
  opacity(scene.variationNote, .45 * (1 - ease(frame, 0, 13)));
  opacity(scene.bracket, .63 * (1 - ease(frame, 4, 23)));
}

function openWarmth(frame) {
  const spread = ease(frame, ROOM_CUT_FRAME, 72);
  const leafLight = ease(frame, 40, 78);
  opacity(scene.palmLight, ease(frame, 33, 53));
  scene.palmLight.setAttribute('transform', `scale(${.1 + .9 * spread})`);
  opacity(scene.leafRim, .94 * leafLight);
  opacity(scene.leafVeinLight, .62 * leafLight);
  opacity(scene.halo, 1 - .43 * spread);
}

export async function renderAt(context) {
  const frame = clamp(context.global_frame - context.start_frame, 0, END_FRAME);
  const indoors = frame >= ROOM_CUT_FRAME;
  display(scene.space, !indoors);
  display(scene.annotations, !indoors);
  display(scene.room, indoors);
  scene.photon.setAttribute('transform', `translate(${travelX(frame)} ${TRACK_Y})`);
  opacity(scene.trail, 1 - ease(frame, CONTACT_FRAME, ROOM_CUT_FRAME));
  clearCalculation(frame);
  openWarmth(frame);
}

export async function dispose() {
  if (!scene) return;
  scene.svg.remove();
  if (scene.loadedFace) scene.doc.fonts.delete(scene.loadedFace);
  scene = undefined;
}
