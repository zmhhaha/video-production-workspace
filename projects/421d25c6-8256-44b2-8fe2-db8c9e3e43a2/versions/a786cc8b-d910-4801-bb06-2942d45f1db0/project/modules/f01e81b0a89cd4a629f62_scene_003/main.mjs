import { createComposition } from '../../assets/film_composition.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f01e81b0a89cd4a629f62_scene_003';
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
const DISTANCE_Y = 236;
const RULER_Y = 408;
const FULL_SECONDS = 500;
const MINUTE_SECONDS = 60;
const MINUTES = Math.floor(FULL_SECONDS / MINUTE_SECONDS);
const REMAINDER = FULL_SECONDS % MINUTE_SECONDS;
const timeX = seconds => FROM + (TO - FROM) * seconds / FULL_SECONDS;
const MINUTES_END = timeX(MINUTES * MINUTE_SECONDS);
const REST_MID = (MINUTES_END + TO) / 2;
const OLD_TICKS = [0, 100, 200, 300, 400, 500];
const DISTANCE_INK = '#e2c9a3';
const SPEED_INK = '#ffd387';
const MINUTE_INK = '#ffe1a7';
const REST_INK = '#a7e6de';
const id = name => `${ID}-${name}`;
const ref = name => `url(#${id(name)})`;
let mounted = null;

function ease(frame, start, end) {
  const t = Math.max(0, Math.min(1, (frame - start) / (end - start)));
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

// The preceding shot's plate, with its gradients and disc-local artwork retained.
function artwork() {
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
        <stop stop-color='#b2f4f1'/><stop offset='.40' stop-color='#66c9da'/>
        <stop offset='1' stop-color='#264461'/>
      </linearGradient>
      <radialGradient id='${id('earth-warm')}' gradientUnits='userSpaceOnUse' cx='-60' cy='0' r='46'>
        <stop stop-color='#fff1b7'/><stop offset='.38' stop-color='#ffcc77' stop-opacity='.54'/>
        <stop offset='1' stop-color='#ffab58' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='${id('bar-ink')}' gradientUnits='userSpaceOnUse' x1='${FROM}' x2='${TO}' y1='0' y2='0'>
        <stop stop-color='#bd864c'/><stop offset='1' stop-color='#ffda91'/>
      </linearGradient>
      <linearGradient id='${id('minute-face')}' x1='0' y1='0' x2='0' y2='1'>
        <stop stop-color='#59462f'/><stop offset='1' stop-color='#302b27'/>
      </linearGradient>
      <linearGradient id='${id('remainder-face')}' x1='0' y1='0' x2='0' y2='1'>
        <stop stop-color='#396461'/><stop offset='1' stop-color='#243838'/>
      </linearGradient>
      <clipPath id='${id('sun-clip')}'><circle r='${SUN.radius}'/></clipPath>
      <clipPath id='${id('earth-clip')}'><circle r='${EARTH.radius}'/></clipPath>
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
        <circle data-part='earth-warmth' cx='-60' r='46' fill='${ref('earth-warm')}' opacity='.4'/>
      </g>
      <circle r='61.2' stroke='${ref('limb')}' fill='none' stroke-width='1.6'/>
    </g>

    <g transform='translate(${TO} ${AXIS_Y})'>
      <circle data-part='contact-ring' r='26' fill='none' stroke='#ffd58a' stroke-width='1' opacity='.24'/>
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

function distanceBracket() {
  const middle = (FROM + TO) / 2;
  return `
    <g data-part='distance' font-family='${CJK}' fill='#f3eddf'>
      <g fill='none'>
        <path d='M${FROM} ${DISTANCE_Y + 9} V339 M${TO} ${DISTANCE_Y + 9} V339' stroke='#a7a6a6' stroke-opacity='.68' stroke-dasharray='3 6'/>
        <path d='M${FROM} ${DISTANCE_Y + 9} V${DISTANCE_Y} H${TO} V${DISTANCE_Y + 9}' stroke='${DISTANCE_INK}' stroke-width='1.55'/>
      </g>
      <text x='${middle}' y='155' text-anchor='middle' font-size='21' letter-spacing='2' fill='#c5cddd'>日地平均距离</text>
      <text x='${middle}' y='210' text-anchor='middle' font-size='28'>约 <tspan font-family='${MONO}' font-size='48' font-weight='700'>1.5</tspan> 亿公里</text>
    </g>`;
}

function oldTick(seconds) {
  const x = timeX(seconds);
  const hasInteriorTick = seconds > 0 && seconds < FULL_SECONDS;
  return `
    <g data-part='old-tick-${seconds}'>
      ${hasInteriorTick ? `<path d='M${x} ${RULER_Y - 6} v12' stroke='#64748a' stroke-width='1.2'/>
      <path d='M${x} ${RULER_Y - 7} v14' stroke='#ffda91' stroke-width='1.5'/>` : ''}
      <text x='${x}' y='441' font-family='${MONO}' font-size='21' text-anchor='middle' fill='#ffe2a8'>${seconds}<tspan font-family='${CJK}' font-size='15'> 秒</tspan></text>
    </g>`;
}

// Fixed-length subdivisions are drawn over the same filled 500-second bar.
function minuteRuler() {
  const cells = Array.from({ length: MINUTES }, (_, index) => {
    const left = timeX(index * MINUTE_SECONDS);
    const right = timeX((index + 1) * MINUTE_SECONDS);
    return `
      <g data-part='minute-${index}' opacity='0'>
        <rect x='${left}' y='395' width='${right - left}' height='26' fill='${ref('minute-face')}'/>
        <path d='M${left} 395 H${right} M${left} 421 H${right} M${right} 392 V424' fill='none' stroke='#c39a66' stroke-width='1.25'/>
        <text x='${(left + right) / 2}' y='414' font-family='${MONO}' font-size='17' text-anchor='middle' fill='${MINUTE_INK}'>${index + 1}</text>
      </g>`;
  }).join('');
  const unitEnd = timeX(MINUTE_SECONDS);
  return `
    <g font-family='${CJK}'>
      ${cells}
      <g data-part='unit' opacity='0' fill='${MINUTE_INK}'>
        <path d='M${FROM} 430 v6 H${unitEnd} v-6' fill='none' stroke='#c39a66' stroke-width='1.25'/>
        <text x='${(FROM + unitEnd) / 2}' y='464' text-anchor='middle' font-size='20'><tspan font-family='${MONO}' font-size='23'>${MINUTE_SECONDS}</tspan> 秒</text>
      </g>
      <g data-part='minute-span' opacity='0' fill='${MINUTE_INK}'>
        <path d='M${FROM} 391 V384 H${MINUTES_END} V391' fill='none' stroke='#d6ad75' stroke-width='1.4'/>
        <text x='${(FROM + MINUTES_END) / 2}' y='376' text-anchor='middle' font-size='20'><tspan font-family='${MONO}' font-size='23' font-weight='700'>${MINUTES}</tspan> 分钟</text>
      </g>
      <g data-part='remainder' opacity='0' fill='${REST_INK}'>
        <rect x='${MINUTES_END}' y='395' width='${TO - MINUTES_END}' height='26' fill='${ref('remainder-face')}'/>
        <path d='M${MINUTES_END} 395 H${TO} M${MINUTES_END} 421 H${TO} M${MINUTES_END} 392 V424' fill='none' stroke='${REST_INK}' stroke-width='1.4'/>
        <path d='M${REST_MID} 421 V439' stroke='${REST_INK}' stroke-width='1.25'/>
        <circle cx='${REST_MID}' cy='439' r='2'/>
        <text x='${REST_MID}' y='464' text-anchor='middle' font-size='20'><tspan font-family='${MONO}' font-size='23' font-weight='700'>${REMAINDER}</tspan> 秒</text>
      </g>
    </g>`;
}

function timeRuler() {
  return `
    <line x1='${FROM}' y1='${RULER_Y}' x2='${TO}' y2='${RULER_Y}' stroke='#344259' stroke-width='6'/>
    <rect x='${FROM}' y='${RULER_Y - 3}' height='6' width='${TO - FROM}' fill='${ref('bar-ink')}'/>
    ${OLD_TICKS.map(oldTick).join('')}
    ${minuteRuler()}
    <path data-part='endpoint-ticks' d='M${FROM} 401 v14 M${TO} 401 v14' stroke='#ffda91' stroke-width='1.5'/>
    <g transform='translate(${TO} 0)'>
      <path d='M0 371 V399' fill='none' stroke='#e9ba76' stroke-width='1.2' stroke-dasharray='2 4'/>
      <path d='M-5 400 H5 L0 406Z' fill='#ffdc9a'/>
    </g>`;
}

function resultBand() {
  return `
    <g font-family='${CJK}' fill='#f3eddf'>
      <g data-part='compression-note' fill='#b4bdd0'>
        <circle cx='1056' cy='66' r='8' fill='none' stroke='#d9ae74' stroke-width='1.2'/>
        <path d='M1056 61 v5 l3 2' fill='none' stroke='#d9ae74' stroke-width='1.2' stroke-linecap='round'/>
        <text x='1208' y='72' text-anchor='end' font-size='17' letter-spacing='2'>时间压缩演示</text>
      </g>
      <rect x='258' y='507' width='780' height='114' rx='14' fill='#111d2e' stroke='#455064' stroke-width='1.2'/>
      <g data-part='operands'>
        <path d='M282 530 h16' stroke='${DISTANCE_INK}' stroke-width='2'/>
        <text x='306' y='536' font-size='18' letter-spacing='1' fill='${DISTANCE_INK}'>日地平均距离</text>
        <path d='M519 530 h16' stroke='${SPEED_INK}' stroke-width='2'/>
        <text x='543' y='536' font-size='18' letter-spacing='1' fill='${SPEED_INK}'>真空光速</text>
        <text x='282' y='591' font-family='${MONO}' font-size='40' font-weight='700'>1.5</text>
        <text x='365' y='591' font-size='27'>亿</text>
        <text x='399' y='591' font-size='24'>公里</text>
        <text x='473' y='590' font-family='${MONO}' font-size='34' fill='#c5cddd'>÷</text>
        <text x='519' y='591' font-family='${MONO}' font-size='40' font-weight='700'>30</text>
        <text x='577' y='591' font-size='27'>万</text>
        <text x='611' y='591' font-size='24'>公里</text>
        <text x='674' y='591' font-size='24'>/ 秒</text>
        <path d='M397 590 L448 572 M609 590 L660 572' opacity='.78' fill='none' stroke='#ffbe78' stroke-width='1.8' stroke-linecap='round'/>
      </g>
      <g data-part='result'>
        <rect x='781' y='519' width='244' height='90' rx='10' fill='#292821' stroke='#947245' stroke-width='1.2'/>
        <text x='840' y='546' font-size='17' letter-spacing='2' fill='#eac68e'>传播用时</text>
        <text x='800' y='588' font-size='29' font-family='${MONO}' fill='#ffd68e'>≈</text>
        <text x='838' y='591' font-family='${MONO}' font-size='48' font-weight='700' fill='#ffe1a7'>${FULL_SECONDS}</text>
        <text x='939' y='590' font-size='27' fill='#ffe1a7'>秒</text>
      </g>
      <g data-part='conversion' opacity='0'>
        <text x='554' y='588' font-family='${MONO}' font-size='32' fill='#c5cddd'>=</text>
        <rect x='608' y='519' width='417' height='90' rx='10' fill='#212b2d' stroke='#697d74' stroke-width='1.2'/>
        <text x='816.5' y='584' text-anchor='middle' fill='${MINUTE_INK}' font-size='30'><tspan font-family='${MONO}' font-size='52' font-weight='700'>${MINUTES}</tspan> 分 <tspan fill='${REST_INK}' font-family='${MONO}' font-size='52' font-weight='700'>${REMAINDER}</tspan><tspan fill='${REST_INK}'> 秒</tspan></text>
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
    svg.setAttribute('aria-label', '同一条日地传播时间尺，五百秒分成八个六十秒和二十秒。');
    svg.style.display = 'block';
    // Preserve the inherited plate and measurement stacking at the cut.
    svg.innerHTML = artwork() + timeRuler() + resultBand() + distanceBracket();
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

  // Fade the disc-local warmth independently of the ring and the fixed arrival core.
  opacity('earth-warmth', 0.4 * (1 - ease(frame, 5, 134)));
  opacity('contact-ring', 0.24 - 0.12 * ease(frame, 6, 68));
  opacity('compression-note', 1 - ease(frame, 7, 32));
  opacity('distance', 1 - 0.26 * ease(frame, 14, 54));

  // Beat 1 establishes one minute. Beat 2 counts equal cells and then the remainder.
  const oldScale = 1 - ease(frame, 5, 22);
  for (const seconds of OLD_TICKS) opacity(`old-tick-${seconds}`, oldScale);
  const first = ease(frame, 17, 34);
  opacity('minute-0', first);
  for (let index = 1; index < MINUTES; index++) {
    const start = 56 + (index - 1) * 5;
    opacity(`minute-${index}`, ease(frame, start, start + 8));
  }
  opacity('unit', ease(frame, 23, 38));
  opacity('minute-span', ease(frame, 89, 103));
  const rest = ease(frame, 110, 129);
  opacity('remainder', rest);
  set('endpoint-ticks', 'd', `M${FROM} ${401 - 9 * first} V${415 + 9 * first} M${TO} ${401 - 9 * rest} V${415 + 9 * rest}`);

  // Beat 3 clears the operands while the original seconds card moves into the equality.
  opacity('operands', 1 - ease(frame, 141, 157));
  const dock = ease(frame, 154, 194);
  set('result', 'transform', `translate(${-498 * dock} 0)`);
  opacity('conversion', ease(frame, 200, 224));
}

export async function dispose() {
  const previous = mounted;
  mounted = null;
  if (previous) await previous.composition.dispose();
}
