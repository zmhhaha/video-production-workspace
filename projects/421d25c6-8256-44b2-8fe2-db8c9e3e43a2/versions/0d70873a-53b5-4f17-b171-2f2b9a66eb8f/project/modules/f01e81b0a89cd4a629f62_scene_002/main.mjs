import { createComposition } from '../../assets/film_composition.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f01e81b0a89cd4a629f62_scene_002';
const id = name => `${ID}-${name}`;
const ref = name => `url(#${id(name)})`;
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
const SPEED_KM_PER_SECOND = 300_000;
const TRIP_SECONDS = DISTANCE_KM / SPEED_KM_PER_SECOND;
const routeX = fraction => FROM + (TO - FROM) * fraction;
const SOURCE_END = routeX(SPEED_KM_PER_SECOND / DISTANCE_KM);
const DETAIL_SCALE = 200;
const DETAIL_START = 364;
const DETAIL_END = DETAIL_START + (SOURCE_END - FROM) * DETAIL_SCALE;
const DISTANCE_Y = 236;
const SOURCE_TICK_Y = AXIS_Y + 24;
const INSET_TOP = 454;
const DETAIL_Y = 569;
const FORMULA_TOP = 507;
const RULER_Y = 408;
const DISTANCE_INK = '#e2c9a3';
const SPEED_INK = '#ffd387';
const LAUNCH = 55;
const ARRIVAL = 188;
const TICKS = [0, 100, 200, 300, 400, TRIP_SECONDS];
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

function artwork() {
  return `
    <defs>
      <linearGradient id='${id('space')}' x1='0' y1='0' x2='0.76' y2='1'>
        <stop stop-color='#101e36'/><stop offset='.42' stop-color='#0b162b'/><stop offset='1' stop-color='#070f20'/>
      </linearGradient>
      <radialGradient id='${id('corona')}'>
        <stop offset='.46' stop-color='#faab57' stop-opacity='.23'/><stop offset='.65' stop-color='#f09746' stop-opacity='.13'/>
        <stop offset='1' stop-color='#ec873d' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='${id('sun-fill')}' cx='.31' cy='.27' r='.84'>
        <stop stop-color='#ffe5a4'/><stop offset='.56' stop-color='#f8b85c'/><stop offset='.85' stop-color='#ed9142'/><stop offset='1' stop-color='#c85a30'/>
      </radialGradient>
      <radialGradient id='${id('ocean')}' cx='.16' cy='.34' r='.92'>
        <stop stop-color='#67cbd5'/><stop offset='.42' stop-color='#2c829f'/><stop offset='.75' stop-color='#22506e'/><stop offset='1' stop-color='#163451'/>
      </radialGradient>
      <linearGradient id='${id('night')}' x1='0' y1='0' x2='1' y2='.14'>
        <stop offset='.18' stop-color='#081b34' stop-opacity='0'/><stop offset='1' stop-color='#09162d' stop-opacity='.69'/>
      </linearGradient>
      <linearGradient id='${id('limb')}' x1='0' y1='.5' x2='1' y2='.5'>
        <stop stop-color='#b2f4f1'/><stop offset='.40' stop-color='#66c9da'/><stop offset='1' stop-color='#264461'/>
      </linearGradient>
      <radialGradient id='${id('pin-glow')}'>
        <stop stop-color='#ffcf75' stop-opacity='.66'/><stop offset='.48' stop-color='#ffc16c' stop-opacity='.25'/><stop offset='1' stop-color='#ffb54e' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='${id('earth-warm')}' gradientUnits='userSpaceOnUse' cx='-60' cy='0' r='46'>
        <stop stop-color='#fff1b7'/><stop offset='.38' stop-color='#ffcc77' stop-opacity='.54'/><stop offset='1' stop-color='#ffab58' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='${id('tail-ink')}' x1='0' x2='1' y1='0' y2='0'>
        <stop stop-color='#ffae55' stop-opacity='0'/><stop offset='.65' stop-color='#ffc06e' stop-opacity='.45'/><stop offset='1' stop-color='#fff0bb'/>
      </linearGradient>
      <linearGradient id='${id('bar-ink')}' gradientUnits='userSpaceOnUse' x1='${FROM}' x2='${TO}' y1='0' y2='0'>
        <stop stop-color='#bd864c'/><stop offset='1' stop-color='#ffda91'/>
      </linearGradient>
      <clipPath id='${id('sun-clip')}'><circle r='${SUN.radius}'/></clipPath>
      <clipPath id='${id('earth-clip')}'><circle r='${EARTH.radius}'/></clipPath>
      <clipPath id='${id('route-clip')}'><rect x='${FROM}' y='${AXIS_Y - 16}' width='${TO - FROM}' height='32'/></clipPath>
    </defs>
    <rect width='${WIDTH}' height='${HEIGHT}' fill='${ref('space')}'/>
    <g fill='#9cb9d5'>${starField()}</g>

    <g fill='none'>
      <line x1='${FROM}' y1='${AXIS_Y}' x2='${TO}' y2='${AXIS_Y}' stroke='#8c714f' stroke-width='1.6'/>
      <path d='M ${ARROW - 14} ${AXIS_Y - 5.5} L ${ARROW} ${AXIS_Y} L ${ARROW - 14} ${AXIS_Y + 5.5}' stroke='#d9ac71' stroke-width='1.8' stroke-linejoin='round' stroke-linecap='round'/>
    </g>
    <g transform='translate(${SUN.x} ${AXIS_Y})'>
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
    <g transform='translate(${EARTH.x} ${AXIS_Y})'>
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
        <circle data-part='earth-warmth' cx='-60' r='46' fill='${ref('earth-warm')}' opacity='0'/>
      </g>
      <circle r='61.2' stroke='${ref('limb')}' fill='none' stroke-width='1.6'/>
    </g>
    <g clip-path='${ref('route-clip')}'>
      <path data-part='tail' fill='${ref('tail-ink')}' opacity='0'/>
    </g>
    <g data-part='light-head' transform='translate(${FROM} ${AXIS_Y})'>
      <circle data-part='head-halo' r='22' fill='${ref('pin-glow')}'/>
      <circle data-part='contact-ring' r='26' fill='none' stroke='#ffd58a' stroke-width='1' opacity='0'/>
      <circle r='7.2' fill='#ffcd73' opacity='.44'/>
      <circle r='4.7' fill='#ffe2a1'/>
      <circle r='2.6' fill='#fff8dc'/>
    </g>
    <g font-family='${CJK}' fill='#f3eddf'>
      <text x='72' y='72' font-size='17' fill='#b4bdd0' letter-spacing='3'>日地光路</text>
      <g text-anchor='middle'>
        <path d='M${SUN.x - 10} 448 H${SUN.x + 10}' stroke='#eeb46f' stroke-width='1.5'/>
        <text x='${SUN.x}' y='479' font-size='24' letter-spacing='2'>太阳</text>
        <path d='M${EARTH.x - 10} 448 H${EARTH.x + 10}' stroke='#7accd6' stroke-width='1.5'/>
        <text x='${EARTH.x}' y='479' font-size='24' letter-spacing='2'>地球</text>
      </g>
      <path d='M1005 655 H1026' stroke='#66778e' stroke-width='1'/>
      <text x='1208' y='661' text-anchor='end' font-size='16' fill='#aab7cb' letter-spacing='1'>尺寸与距离均为示意</text>
    </g>`;
}

// Outgoing two-edge projection and complete inset from the preceding shot.
function measurements() {
  const middle = (FROM + TO) / 2;
  const leftEdge = `M${FROM} ${SOURCE_TICK_Y} L${DETAIL_START} ${INSET_TOP}`;
  const rightEdge = `M${SOURCE_END} ${SOURCE_TICK_Y} L${DETAIL_END} ${INSET_TOP}`;
  return `
    <g font-family='${CJK}' fill='#f3eddf'>
      <g fill='none'>
        <path d='M${FROM} ${DISTANCE_Y + 9} V339 M${TO} ${DISTANCE_Y + 9} V339' stroke='#a7a6a6' stroke-opacity='.68' stroke-dasharray='3 6'/>
        <path d='M${FROM} ${DISTANCE_Y + 9} V${DISTANCE_Y} H${TO} V${DISTANCE_Y + 9}' stroke='${DISTANCE_INK}' stroke-width='1.55'/>
      </g>
      <text x='${middle}' y='155' text-anchor='middle' font-size='21' letter-spacing='2' fill='#c5cddd'>日地平均距离</text>
      <text x='${middle}' y='210' text-anchor='middle' font-size='28'>约 <tspan font-family='${MONO}' font-size='48' font-weight='700'>1.5</tspan> 亿公里</text>
      <g data-part='projection'>
        <rect x='${FROM}' y='${AXIS_Y - 1.4}' width='${SOURCE_END - FROM}' height='2.8' fill='#ffedbf'/>
        <path d='M${FROM} ${AXIS_Y + 6} V${SOURCE_TICK_Y} H${SOURCE_END} V${AXIS_Y + 6}' fill='none' stroke='${SPEED_INK}' stroke-width='.8'/>
        <path d='${leftEdge} H${DETAIL_END} L${SOURCE_END} ${SOURCE_TICK_Y} Z' fill='${SPEED_INK}' opacity='.09'/>
        <path d='${leftEdge} ${rightEdge}' fill='none' stroke='${SPEED_INK}' stroke-width='1.45' opacity='.78'/>
      </g>
      <g data-part='inset-shell'>
        <rect x='324' y='${INSET_TOP}' width='412' height='172' rx='14' fill='#111d2e' stroke='#5e5144' stroke-width='1.2'/>
        <path d='M324 474 v12' stroke='#ffce80' stroke-width='2.4'/>
        <g data-part='inset-detail'>
          <path d='M${DETAIL_START} ${INSET_TOP + 8} V${INSET_TOP} H${DETAIL_END} v8' stroke='${SPEED_INK}' stroke-width='1.45' fill='none' opacity='.78'/>
          <text x='700' y='486' text-anchor='end' font-size='17' fill='#bbc6d8'>局部放大 ×<tspan font-family='${MONO}'>${DETAIL_SCALE}</tspan></text>
          <path d='M${DETAIL_START} ${DETAIL_Y} H${DETAIL_END}' stroke='#65553f' stroke-width='3'/>
          <line x1='${DETAIL_START}' y1='${DETAIL_Y}' x2='${DETAIL_END}' y2='${DETAIL_Y}' stroke='${SPEED_INK}' stroke-width='3'/>
          <path d='M${DETAIL_START} ${DETAIL_Y - 8} v16 M${DETAIL_END} ${DETAIL_Y - 8} v16' stroke='#eab973' stroke-width='1.4'/>
          <path d='M${DETAIL_END - 11} ${DETAIL_Y - 5} l9 5 -9 5' fill='none' stroke='#ffe8b7' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/>
          <text x='${(DETAIL_START + DETAIL_END) / 2}' y='603' text-anchor='middle' font-size='20' fill='#ffe0a5'><tspan font-family='${MONO}'>1</tspan> 秒的光程</text>
        </g>
      </g>
      <text data-part='source-speed-label' x='364' y='487' font-size='21' letter-spacing='1' fill='#ffe0a5'>真空光速</text>
      <text data-part='source-speed-value' x='364' y='539' font-size='27'>约 <tspan font-family='${MONO}' font-size='43' font-weight='700'>30</tspan> 万公里<tspan fill='#c5cddd' font-size='23'> / 秒</tspan></text>
    </g>`;
}

function ruler() {
  const ticks = TICKS.map(seconds => {
    const x = routeX(seconds / TRIP_SECONDS);
    return `
      <path d='M${x} ${RULER_Y - 6} v12' stroke='#64748a' stroke-width='1.2'/>
      <g data-part='tick-${seconds}' opacity='0'>
        <path d='M${x} ${RULER_Y - 7} v14' stroke='#ffda91' stroke-width='1.5'/>
        <text x='${x}' y='441' font-family='${MONO}' font-size='21' text-anchor='middle' fill='#ffe2a8'>${seconds}<tspan font-family='${CJK}' font-size='15'> 秒</tspan></text>
      </g>`;
  }).join('');
  return `
    <g font-family='${CJK}'>
      <g data-part='compression-note' opacity='0' fill='#b4bdd0'>
        <circle cx='1056' cy='66' r='8' fill='none' stroke='#d9ae74' stroke-width='1.2'/>
        <path d='M1056 61 v5 l3 2' fill='none' stroke='#d9ae74' stroke-width='1.2' stroke-linecap='round'/>
        <text x='1208' y='72' text-anchor='end' font-size='17' letter-spacing='2'>时间压缩演示</text>
      </g>
      <g data-part='ruler' opacity='0'>
        <line x1='${FROM}' y1='${RULER_Y}' x2='${TO}' y2='${RULER_Y}' stroke='#344259' stroke-width='6'/>
        <rect data-part='elapsed-fill' x='${FROM}' y='${RULER_Y - 3}' height='6' width='0' fill='${ref('bar-ink')}'/>
        ${ticks}
        <g data-part='cursor'>
          <path d='M0 371 V399' fill='none' stroke='#e9ba76' stroke-width='1.2' stroke-dasharray='2 4'/>
          <path d='M-5 400 H5 L0 406Z' fill='#ffdc9a'/>
          <path data-part='front-stitch' d='M0 367 V396' fill='none' stroke='#ffd790' stroke-width='1.5' opacity='0'/>
        </g>
      </g>
    </g>`;
}

function formula() {
  return `
    <g font-family='${CJK}' fill='#f3eddf'>
      <rect data-part='formula-shell' x='258' y='${FORMULA_TOP}' width='780' height='114' rx='14' fill='#111d2e' stroke='#455064' stroke-width='1.2' opacity='0'/>
      <g data-part='distance-operand' opacity='0'>
        <path d='M282 530 h16' stroke='${DISTANCE_INK}' stroke-width='2'/>
        <text x='306' y='536' font-size='18' letter-spacing='1' fill='${DISTANCE_INK}'>日地平均距离</text>
        <text x='282' y='591' font-family='${MONO}' font-size='40' font-weight='700'>1.5</text>
        <text x='365' y='591' font-size='27'>亿</text>
        <text x='399' y='591' font-size='24'>公里</text>
      </g>
      <text data-part='operator' x='473' y='590' font-family='${MONO}' font-size='34' fill='#c5cddd' opacity='0'>÷</text>
      <g data-part='speed-operand' opacity='0'>
        <path d='M519 530 h16' stroke='${SPEED_INK}' stroke-width='2'/>
        <text x='543' y='536' font-size='18' letter-spacing='1' fill='${SPEED_INK}'>真空光速</text>
        <text x='519' y='591' font-family='${MONO}' font-size='40' font-weight='700'>30</text>
        <text x='577' y='591' font-size='27'>万</text>
        <text x='611' y='591' font-size='24'>公里</text>
        <text x='674' y='591' font-size='24'>/ 秒</text>
      </g>
      <g data-part='km-cancellation' opacity='0' fill='none' stroke='#ffbe78' stroke-width='1.8' stroke-linecap='round'>
        <path data-part='cancel-marks' d='M397 590 L448 572 M609 590 L660 572' pathLength='1' stroke-dasharray='1 1'/>
      </g>
      <path data-part='result-placeholder' d='M784 519 H1015 Q1025 519 1025 529 V599 Q1025 609 1015 609 H784' fill='none' stroke='#4b4b51' stroke-dasharray='3 5' opacity='0'/>
      <g data-part='result' opacity='0'>
        <rect x='781' y='519' width='244' height='90' rx='10' fill='#292821' stroke='#947245' stroke-width='1.2'/>
        <rect data-part='result-accent' x='781' y='519' width='244' height='90' rx='10' fill='none' stroke='#ffdc9a' stroke-width='1.7'/>
        <text x='840' y='546' font-size='17' letter-spacing='2' fill='#eac68e'>传播用时</text>
        <text x='800' y='588' font-size='29' font-family='${MONO}' fill='#ffd68e'>≈</text>
        <text x='838' y='591' font-family='${MONO}' font-size='48' font-weight='700' fill='#ffe1a7'>${TRIP_SECONDS}</text>
        <text x='939' y='590' font-size='27' fill='#ffe1a7'>秒</text>
      </g>
    </g>`;
}

function distanceLeader() {
  return `
    <g data-part='distance-leader' fill='none' stroke='${DISTANCE_INK}' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' opacity='0'>
      <path data-part='distance-upper' d='M648 236 V263 H319 Q306 263 306 276 V343' pathLength='1' stroke-dasharray='1 1'/>
      <path data-part='distance-lower' d='M306 367 V486 Q306 496 294 496 H290 Q282 496 282 507' pathLength='1' stroke-dasharray='1 1'/>
      <circle cx='648' cy='236' r='2.5' fill='${DISTANCE_INK}' stroke='none'/>
      <circle data-part='distance-dock' cx='282' cy='507' r='2.5' fill='${DISTANCE_INK}' stroke='none' opacity='0'/>
    </g>`;
}

function renderOperandHandoff(frame, set, opacity) {
  // First remove only the magnification geometry. Its readable speed travels into the divisor.
  opacity('projection', 1 - ease(frame, 5, 16));
  opacity('inset-detail', 1 - ease(frame, 6, 18));
  opacity('inset-shell', 1 - ease(frame, 14, 26));
  const move = ease(frame, 19, 37);
  const formatted = ease(frame, 35, 43);
  set('source-speed-label', 'transform', `translate(${179 * move} ${49 * move})`);
  set('source-speed-label', 'font-size', 21 - 3 * move);
  set('source-speed-value', 'transform', `translate(${115 * move} ${52 * move})`);
  opacity('source-speed-label', 1 - formatted);
  opacity('source-speed-value', 1 - formatted);
  opacity('speed-operand', formatted);

  opacity('distance-leader', ease(frame, 5, 11) * (1 - ease(frame, 34, 45)));
  set('distance-upper', 'stroke-dashoffset', 1 - ease(frame, 5, 19));
  set('distance-lower', 'stroke-dashoffset', 1 - ease(frame, 19, 32));
  opacity('distance-dock', ease(frame, 30, 33));
  opacity('formula-shell', ease(frame, 24, 33));
  opacity('distance-operand', ease(frame, 31, 39));
  opacity('operator', ease(frame, 40, 48));
  opacity('km-cancellation', 0.78 * ease(frame, 45, 53));
  set('cancel-marks', 'stroke-dashoffset', 1 - ease(frame, 45, 53));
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
    svg.setAttribute('aria-label', '用日地平均距离除以真空光速。光点和用时尺同步向右，到达地球时显示约五百秒。');
    svg.style.display = 'block';
    svg.innerHTML = artwork() + ruler() + formula() + measurements() + distanceLeader();
    composition.own(() => svg.remove());
    composition.layer('plate').append(svg);
    const parts = new Map();
    for (const node of svg.querySelectorAll('[data-part]')) parts.set(node.getAttribute('data-part'), node);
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
  renderOperandHandoff(frame, set, opacity);

  opacity('compression-note', ease(frame, 38, 53));
  opacity('ruler', ease(frame, 44, 54));

  // One trip fraction determines the head, ruler front, and committed tick prefix.
  const trip = ramp(frame, LAUNCH, ARRIVAL);
  const x = routeX(trip);
  const arrived = frame >= ARRIVAL;
  set('light-head', 'transform', `translate(${x} ${AXIS_Y})`);
  set('cursor', 'transform', `translate(${x} 0)`);
  set('elapsed-fill', 'width', x - FROM);
  for (const seconds of TICKS) {
    const crossingFrame = LAUNCH + (ARRIVAL - LAUNCH) * seconds / TRIP_SECONDS;
    opacity(`tick-${seconds}`, frame >= crossingFrame || seconds === 0 ? 1 : 0);
  }
  const arrivalAccent = arrived ? 1 - ease(frame, ARRIVAL + 5, ARRIVAL + 28) : 0;
  opacity('front-stitch', .5 * ease(frame, LAUNCH, LAUNCH + 6) * (1 - ease(frame, ARRIVAL - 6, ARRIVAL)) + arrivalAccent);
  opacity('result-placeholder', arrived ? 0 : ease(frame, 39, 48));
  opacity('result', arrived ? 1 : 0);
  opacity('result-accent', .85 * arrivalAccent);

  // The tail yields at the limb. The ring and disc-owned warmth settle independently.
  const ringSpread = ease(frame, ARRIVAL, ARRIVAL + 25);
  const lightSettle = ease(frame, ARRIVAL, ARRIVAL + 36);
  const tailStart = Math.max(FROM, x - 88 * (1 - ease(frame, ARRIVAL - 13, ARRIVAL + 10)));
  const shoulder = x - (x - tailStart) * .25;
  set('tail', 'd', `M${tailStart} ${AXIS_Y} Q${shoulder} ${AXIS_Y - 3.7} ${x} ${AXIS_Y - 2.9} V${AXIS_Y + 2.9} Q${shoulder} ${AXIS_Y + 3.7} ${tailStart} ${AXIS_Y}Z`);
  opacity('tail', ease(frame, LAUNCH, LAUNCH + 13) * (1 - ease(frame, ARRIVAL, ARRIVAL + 12)));
  set('contact-ring', 'r', arrived ? 11 + 15 * ringSpread : 26);
  opacity('contact-ring', arrived ? .84 - .60 * ringSpread : 0);
  opacity('earth-warmth', arrived ? .88 - .48 * lightSettle : 0);
  opacity('head-halo', arrived ? 0 : 1);
}

export async function dispose() {
  const previous = mounted;
  mounted = null;
  if (previous) await previous.composition.dispose();
}
