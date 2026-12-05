import { createComposition } from '../../assets/film_composition.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f01e81b0a89cd4a629f62_scene_001';
const WIDTH = 1280;
const HEIGHT = 720;
const AXIS_Y = 355;
const SUN = { x: 180, radius: 78 };
const EARTH = { x: 1100, radius: 62 };
const FROM = SUN.x + SUN.radius;
const TO = EARTH.x - EARTH.radius;
const ARROW = TO - 8;
const CJK = 'Noto Sans CJK SC, Noto Sans SC, Microsoft YaHei, PingFang SC, sans-serif';
const MONO = 'ui-monospace, Liberation Mono, monospace';
const DISTANCE_KM = 150_000_000;
const ONE_SECOND_KM = 300_000;
const DETAIL_SCALE = 200;
const routeX = km => FROM + (TO - FROM) * km / DISTANCE_KM;
const ONE_SECOND_X = routeX(ONE_SECOND_KM);
const DETAIL_START = 364;
const DETAIL_END = DETAIL_START + (ONE_SECOND_X - FROM) * DETAIL_SCALE;
const DISTANCE_Y = 236;
const DETAIL_Y = 569;
const INSET_TOP = 454;
const SOURCE_TICK_Y = AXIS_Y + 24;
const DETAIL_INK = '#ffd387';
let mounted = null;

function ramp(frame, start, end) {
  return Math.max(0, Math.min(1, (frame - start) / (end - start)));
}

function ease(frame, start, end) {
  const t = ramp(frame, start, end);
  return t * t * (3 - 2 * t);
}

function starField() {
  const marks = [];
  for (let index = 0; index < 76; index++) {
    const x = 23 + ((97 + index * 389) % 1234);
    const y = 22 + ((33 + index * 97 + index * index * 11) % 676);
    if (x < 710 && y < 158 || y > 170 && y < 250 || Math.abs(y - AXIS_Y) < 26) continue;
    const radius = index % 13 === 0 ? 1.35 : 0.65 + (index % 3) * 0.12;
    const opacity = index % 13 === 0 ? 0.43 : 0.13 + (index % 5) * 0.045;
    marks.push(`<circle cx='${x}' cy='${y}' r='${radius}' opacity='${opacity}'/>`);
  }
  return marks.join('');
}

// Outgoing plate from scene 1, with local resource IDs and the question isolated.
function artwork() {
  const id = name => `${ID}-${name}`;
  const ref = name => `url(#${id(name)})`;
  return `
    <defs>
      <linearGradient id='${id('space')}' x1='0' y1='0' x2='0.76' y2='1'>
        <stop stop-color='#101e36'/><stop offset='.42' stop-color='#0b162b'/><stop offset='1' stop-color='#070f20'/>
      </linearGradient>
      <radialGradient id='${id('corona')}'>
        <stop offset='.46' stop-color='#faab57' stop-opacity='.23'/>
        <stop offset='.65' stop-color='#f09746' stop-opacity='.13'/>
        <stop offset='1' stop-color='#ec873d' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='${id('sun-fill')}' cx='.31' cy='.27' r='.84'>
        <stop stop-color='#ffe5a4'/><stop offset='.56' stop-color='#f8b85c'/>
        <stop offset='.85' stop-color='#ed9142'/><stop offset='1' stop-color='#c85a30'/>
      </radialGradient>
      <radialGradient id='${id('ocean')}' cx='.16' cy='.34' r='.92'>
        <stop stop-color='#67cbd5'/><stop offset='.42' stop-color='#2c829f'/>
        <stop offset='.75' stop-color='#22506e'/><stop offset='1' stop-color='#163451'/>
      </radialGradient>
      <linearGradient id='${id('night')}' x1='0' y1='0' x2='1' y2='.14'>
        <stop offset='.18' stop-color='#081b34' stop-opacity='0'/>
        <stop offset='1' stop-color='#09162d' stop-opacity='.69'/>
      </linearGradient>
      <linearGradient id='${id('limb')}' x1='0' y1='.5' x2='1' y2='.5'>
        <stop stop-color='#b2f4f1'/><stop offset='.40' stop-color='#66c9da'/><stop offset='1' stop-color='#264461'/>
      </linearGradient>
      <radialGradient id='${id('pin-glow')}'>
        <stop stop-color='#ffcf75' stop-opacity='.66'/>
        <stop offset='.48' stop-color='#ffc16c' stop-opacity='.25'/>
        <stop offset='1' stop-color='#ffb54e' stop-opacity='0'/>
      </radialGradient>
      <clipPath id='${id('sun-clip')}'><circle r='${SUN.radius}'/></clipPath>
      <clipPath id='${id('earth-clip')}'><circle r='${EARTH.radius}'/></clipPath>
    </defs>

    <rect width='${WIDTH}' height='${HEIGHT}' fill='${ref('space')}'/>
    <g fill='#9cb9d5'>${starField()}</g>

    <g data-part='route' fill='none'>
      <line x1='${FROM}' y1='${AXIS_Y}' x2='${TO}' y2='${AXIS_Y}' stroke='#8c714f' stroke-width='1.6'/>
      <path d='M ${ARROW - 14} ${AXIS_Y - 5.5} L ${ARROW} ${AXIS_Y} L ${ARROW - 14} ${AXIS_Y + 5.5}' stroke='#d9ac71' stroke-width='1.8' stroke-linejoin='round' stroke-linecap='round'/>
    </g>

    <g data-part='sun' transform='translate(${SUN.x} ${AXIS_Y})'>
      <circle r='134' fill='${ref('corona')}'/>
      <circle r='94' fill='none' stroke='#e7a15c' stroke-width='1' opacity='.20'/>
      <circle r='86' fill='none' stroke='#f4b271' stroke-width='.8' opacity='.27'/>
      <circle r='${SUN.radius}' fill='${ref('sun-fill')}'/>
      <g clip-path='${ref('sun-clip')}'>
        <path d='M-94 -21 C-64 -24 -75 -9 -45 -12 S-17 -39 9 -30 45 -32 86 -54 L94 -67 C52 -48 38 -52 12 -48 S-35 -27 -58 -32 -72 -38 -94 -35Z' fill='#fff2bd' opacity='.22'/>
        <path d='M-89 20 C-63 33 -42 27 -19 17 C8 5 24 20 50 7 C63 1 75 -9 92 -6 L97 10 C63 9 61 27 34 29 C7 32 1 21 -19 31 C-38 41 -58 47 -89 33Z' fill='#e97f3a' opacity='.32'/>
        <path d='M-79 44 C-59 58 -22 54 3 43 S59 41 83 22 M-87 -7 C-58 3 -30 -2 -11 -18 S30 -18 55 -28 M-52 -56 Q-37 -62 -21 -58 M21 57 Q40 50 53 53' fill='none' stroke='#ffe7a4' stroke-width='1.25' opacity='.44'/>
        <path d='M-57 5 C-52 3 -46 6 -42 4 M4 -51 C10 -53 16 -53 22 -54 M-10 39 L-2 36 M42 -5 L48 -8' fill='none' stroke='#9e4a2e' stroke-linecap='round' stroke-width='1.6' opacity='.28'/>
      </g>
      <circle r='77.4' fill='none' stroke='#ffdd98' stroke-width='1.2' opacity='.76'/>
    </g>

    <g data-part='earth' transform='translate(${EARTH.x} ${AXIS_Y})'>
      <circle r='67' fill='none' stroke='#6cc4d8' opacity='.19'/>
      <circle r='${EARTH.radius}' fill='${ref('ocean')}'/>
      <g clip-path='${ref('earth-clip')}'>
        <path d='M-65 -32 L-56 -42 -48 -41 -39 -47 -32 -43 -24 -45 -20 -37 -29 -31 -33 -24 -43 -19 -45 -12 -38 -7 -33 0 -39 1 -47 -3 -51 -10 -59 -13 -66 -19Z M-36 2 L-27 1 -19 6 -10 11 -8 18 -14 26 -18 35 -25 39 -27 48 -33 54 -36 48 -34 36 -38 28 -37 20 -42 13 -40 8Z' fill='#84cbb2'/>
        <path d='M-13 -54 L-2 -57 6 -54 4 -48 -3 -41 -8 -45 -16 -45Z' fill='#b4d3c5' opacity='.82'/>
        <path d='M5 -29 L11 -32 19 -32 19 -38 29 -42 37 -38 44 -40 57 -33 67 -24 66 -6 55 -7 49 -1 42 -5 36 -10 30 -6 27 -13 20 -13 19 -19 12 -17 8 -21 2 -20Z M6 -14 L14 -14 21 -9 26 -2 32 0 26 8 23 18 17 25 11 27 7 21 5 10 -1 5 -2 -4Z M30 18 L33 19 31 29 28 32 28 25Z' fill='#87c9ac'/>
        <path d='M35 29 L45 23 51 25 59 24 63 33 62 39 53 39 47 36 41 40 36 37Z' fill='#81bca7'/>
        <path d='M-62 22 C-51 17 -38 13 -29 15 S-13 16 -7 13 M-57 -25 C-43 -26 -42 -29 -28 -30 S-16 -32 -8 -35 M0 37 C13 31 27 34 38 29 M24 -24 C38 -22 44 -27 61 -26' fill='none' stroke='#d2f0ef' stroke-width='1.4' stroke-linecap='round' opacity='.34'/>
        <path d='M-40 53 C-23 57 -11 49 4 52 C16 55 36 48 51 53 L50 65 H-47Z' fill='#d0eded' opacity='.63'/>
        <circle r='${EARTH.radius}' fill='${ref('night')}'/>
      </g>
      <circle r='61.2' stroke='${ref('limb')}' fill='none' stroke-width='1.6'/>
    </g>

    <g data-part='departure-label' transform='translate(${FROM} ${AXIS_Y})' opacity='0'>
      <path d='M 6 -10 L 21 -34 H 30' fill='none' stroke='#d6ae78' stroke-width='1.15' stroke-linecap='round' stroke-linejoin='round'/>
      <text x='37' y='-28' font-family='${CJK}' font-size='18' letter-spacing='1' fill='#f0cc9b'>出发点</text>
    </g>
    <g data-part='departure' transform='translate(${FROM} ${AXIS_Y})'>
      <circle r='22' fill='${ref('pin-glow')}'/>
      <circle data-part='pin-ring' r='26' fill='none' stroke='#ffd58a' stroke-width='1' opacity='0'/>
      <circle r='7.2' fill='#ffcd73' opacity='.44'/>
      <circle r='4.7' fill='#ffe2a1'/>
      <circle r='2.6' fill='#fff8dc'/>
    </g>

    <g font-family='${CJK}' fill='#f3eddf'>
      <text x='72' y='72' font-size='17' fill='#b4bdd0' letter-spacing='3'>日地光路</text>
      <text data-part='question' x='69' y='135' font-size='52' font-weight='700' letter-spacing='1'>阳光要走多久？</text>
      <g data-part='sun-label' text-anchor='middle'>
        <path d='M${SUN.x - 10} 448 H${SUN.x + 10}' stroke='#eeb46f' stroke-width='1.5'/>
        <text x='${SUN.x}' y='479' font-size='24' letter-spacing='2'>太阳</text>
      </g>
      <g data-part='earth-label' text-anchor='middle'>
        <path d='M${EARTH.x - 10} 448 H${EARTH.x + 10}' stroke='#7accd6' stroke-width='1.5'/>
        <text x='${EARTH.x}' y='479' font-size='24' letter-spacing='2'>地球</text>
      </g>
      <path d='M1005 655 H1026' stroke='#66778e' stroke-width='1'/>
      <text x='1208' y='661' text-anchor='end' font-size='16' fill='#aab7cb' letter-spacing='1'>尺寸与距离均为示意</text>
    </g>`;
}

// Each edge joins one endpoint of the actual source interval to its enlarged counterpart.
function intervalProjection() {
  const leftEdge = `M${FROM} ${SOURCE_TICK_Y} L${DETAIL_START} ${INSET_TOP}`;
  const rightEdge = `M${ONE_SECOND_X} ${SOURCE_TICK_Y} L${DETAIL_END} ${INSET_TOP}`;
  return `
    <g data-part='one-second-source' opacity='0'>
      <rect x='${FROM}' y='${AXIS_Y - 1.4}' width='${ONE_SECOND_X - FROM}' height='2.8' fill='#ffedbf'/>
      <path d='M${FROM} ${AXIS_Y + 6} V${SOURCE_TICK_Y} H${ONE_SECOND_X} V${AXIS_Y + 6}' fill='none' stroke='${DETAIL_INK}' stroke-width='.8'/>
    </g>
    <path data-part='zoom-field' opacity='0' d='${leftEdge} H${DETAIL_END} L${ONE_SECOND_X} ${SOURCE_TICK_Y} Z' fill='${DETAIL_INK}'/>
    <g data-part='zoom-edges' opacity='0' fill='none' stroke='${DETAIL_INK}' stroke-width='1.45' stroke-linecap='butt'>
      <path data-part='zoom-left' d='${leftEdge}' pathLength='1' stroke-dasharray='1 1' stroke-dashoffset='1'/>
      <path data-part='zoom-right' d='${rightEdge}' pathLength='1' stroke-dasharray='1 1' stroke-dashoffset='1'/>
    </g>`;
}

function measurements() {
  const middle = (FROM + TO) / 2;
  return `
    <g font-family='${CJK}' fill='#f3eddf'>
      <g data-part='span' opacity='0' fill='none'>
        <path d='M${FROM} ${DISTANCE_Y + 9} V339 M${TO} ${DISTANCE_Y + 9} V339' stroke='#a7a6a6' stroke-opacity='.68' stroke-dasharray='3 6'/>
        <path d='M${FROM} ${DISTANCE_Y + 9} V${DISTANCE_Y} H${TO} V${DISTANCE_Y + 9}' pathLength='1' data-part='span-ink' stroke='#e2c9a3' stroke-width='1.55' stroke-dasharray='1 1' stroke-dashoffset='1'/>
      </g>
      <text data-part='distance-label' x='${middle}' y='155' text-anchor='middle' font-size='21' letter-spacing='2' fill='#c5cddd' opacity='0'>日地平均距离</text>
      <text data-part='distance-value' x='${middle}' y='210' text-anchor='middle' font-size='28' opacity='0'>约 <tspan font-family='${MONO}' font-size='48' font-weight='700'>1.5</tspan> 亿公里</text>

      ${intervalProjection()}

      <g data-part='zoom-inset' opacity='0'>
        <rect x='324' y='${INSET_TOP}' width='412' height='172' rx='14' fill='#111d2e' stroke='#5e5144' stroke-width='1.2'/>
        <path d='M324 474 v12' stroke='#ffce80' stroke-width='2.4'/>
        <path d='M${DETAIL_START} ${INSET_TOP + 8} V${INSET_TOP} H${DETAIL_END} v8' stroke='${DETAIL_INK}' stroke-width='1.45' fill='none' opacity='.78'/>
        <text x='364' y='487' font-size='21' letter-spacing='1' fill='#ffe0a5'>真空光速</text>
        <text x='700' y='486' text-anchor='end' font-size='17' fill='#bbc6d8'>局部放大 ×<tspan font-family='${MONO}'>${DETAIL_SCALE}</tspan></text>
        <text data-part='speed-value' x='364' y='539' font-size='27' opacity='0'>约 <tspan font-family='${MONO}' font-size='43' font-weight='700'>30</tspan> 万公里<tspan fill='#c5cddd' font-size='23'> / 秒</tspan></text>
        <path d='M${DETAIL_START} ${DETAIL_Y} H${DETAIL_END}' stroke='#65553f' stroke-width='3'/>
        <line data-part='detail-fill' x1='${DETAIL_START}' y1='${DETAIL_Y}' x2='${DETAIL_START}' y2='${DETAIL_Y}' stroke='${DETAIL_INK}' stroke-width='3'/>
        <path d='M${DETAIL_START} ${DETAIL_Y - 8} v16 M${DETAIL_END} ${DETAIL_Y - 8} v16' stroke='${DETAIL_INK}' stroke-width='1.4'/>
        <path data-part='detail-arrow' d='M${DETAIL_END - 11} ${DETAIL_Y - 5} l9 5 -9 5' fill='none' stroke='#ffe8b7' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' opacity='0'/>
        <text x='${(DETAIL_START + DETAIL_END) / 2}' y='603' text-anchor='middle' font-size='20' fill='#ffe0a5'><tspan font-family='${MONO}'>1</tspan> 秒的光程</text>
      </g>
    </g>`;
}

export async function mount(root, context) {
  const composition = createComposition(root, { layers: [{ id: 'plate', order: 0 }] });
  const document = root.ownerDocument;
  try {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', '日地平均距离约一亿五千万公里。两条引线将太阳右缘旁一秒光程的左右端点分别连到放大框，标出光在真空中一秒行进约三十万公里。');
    svg.style.display = 'block';
    svg.innerHTML = artwork() + measurements();
    composition.own(() => svg.remove());
    composition.layer('plate').append(svg);

    const parts = new Map();
    for (const node of svg.querySelectorAll('[data-part]')) {
      parts.set(node.getAttribute('data-part'), node);
    }
    mounted = { composition, parts };
    await document.fonts.ready;
    await renderAt(context);
  } catch (error) {
    mounted = null;
    await composition.dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { parts } = mounted;
  const last = Math.max(0, context.end_frame - context.start_frame - 1);
  const frame = Math.max(0, Math.min(last, context.global_frame - context.start_frame));
  const set = (part, attribute, value) => parts.get(part).setAttribute(attribute, String(value));
  const opacity = (part, value) => set(part, 'opacity', value);

  // Establishment, distance, speed, then the one-second comparison.
  const questionRetreat = ease(frame, 5, 52);
  opacity('question', 1 - ease(frame, 20, 52));
  set('question', 'y', 135 - 28 * questionRetreat);
  set('question', 'font-size', 52 - 18 * questionRetreat);

  opacity('span', ease(frame, 56, 81));
  set('span-ink', 'stroke-dashoffset', 1 - ease(frame, 58, 91));
  opacity('distance-label', ease(frame, 64, 86));
  opacity('distance-value', ease(frame, 108, 137));

  opacity('one-second-source', ease(frame, 181, 196));
  const edgeDraw = ease(frame, 193, 218);
  opacity('zoom-edges', 0.78 * ease(frame, 193, 202));
  set('zoom-left', 'stroke-dashoffset', 1 - edgeDraw);
  set('zoom-right', 'stroke-dashoffset', 1 - edgeDraw);
  opacity('zoom-field', 0.09 * ease(frame, 211, 229));
  opacity('zoom-inset', ease(frame, 210, 229));
  opacity('speed-value', ease(frame, 222, 244));
  const detailCoverage = ramp(frame, 250, 274);
  set('detail-fill', 'x2', DETAIL_START + (DETAIL_END - DETAIL_START) * detailCoverage);
  opacity('detail-arrow', ease(frame, 270, 282));
}

export async function dispose() {
  const previous = mounted;
  mounted = null;
  if (previous) await previous.composition.dispose();
}
