import { createComposition } from '../../assets/film_composition.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f01e81b0a89cd4a629f62_scene_000';
const WIDTH = 1280;
const HEIGHT = 720;
const AXIS_Y = 355;
const SUN = { x: 180, radius: 78 };
const EARTH = { x: 1100, radius: 62 };
const FROM = SUN.x + SUN.radius;
const TO = EARTH.x - EARTH.radius;
const ARROW = TO - 8;
const CJK = 'Noto Sans CJK SC, Noto Sans SC, Microsoft YaHei, PingFang SC, sans-serif';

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
    // Keep room for the current question and the next shot's distance bracket.
    if (x < 710 && y < 158 || y > 170 && y < 250 || Math.abs(y - AXIS_Y) < 26) continue;
    const radius = index % 13 === 0 ? 1.35 : 0.65 + (index % 3) * 0.12;
    const opacity = index % 13 === 0 ? 0.43 : 0.13 + (index % 5) * 0.045;
    marks.push(`<circle cx='${x}' cy='${y}' r='${radius}' opacity='${opacity}'/>`);
  }
  return marks.join('');
}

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
        <stop stop-color='#b2f4f1'/><stop offset='.40' stop-color='#66c9da'/>
        <stop offset='1' stop-color='#264461'/>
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

    <g data-part='route' opacity='0' fill='none'>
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

    <g data-part='earth' transform='translate(${EARTH.x} ${AXIS_Y})' opacity='0'>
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
    <g data-part='departure' transform='translate(${FROM} ${AXIS_Y})' opacity='0'>
      <circle r='22' fill='${ref('pin-glow')}'/>
      <circle data-part='pin-ring' r='6' fill='none' stroke='#ffd58a' stroke-width='1' opacity='0'/>
      <circle r='7.2' fill='#ffcd73' opacity='.44'/>
      <circle r='4.7' fill='#ffe2a1'/>
      <circle r='2.6' fill='#fff8dc'/>
    </g>

    <g font-family='${CJK}' fill='#f3eddf'>
      <text x='72' y='72' font-size='17' fill='#b4bdd0' letter-spacing='3'>日地光路</text>
      <text x='69' y='135' font-size='52' font-weight='700' letter-spacing='1'>阳光要走多久？</text>
      <g data-part='sun-label' text-anchor='middle'>
        <path d='M${SUN.x - 10} 448 H${SUN.x + 10}' stroke='#eeb46f' stroke-width='1.5'/>
        <text x='${SUN.x}' y='479' font-size='24' letter-spacing='2'>太阳</text>
      </g>
      <g data-part='earth-label' text-anchor='middle' opacity='0'>
        <path d='M${EARTH.x - 10} 448 H${EARTH.x + 10}' stroke='#7accd6' stroke-width='1.5'/>
        <text x='${EARTH.x}' y='479' font-size='24' letter-spacing='2'>地球</text>
      </g>
      <path d='M1005 655 H1026' stroke='#66778e' stroke-width='1'/>
      <text x='1208' y='661' text-anchor='end' font-size='16' fill='#aab7cb' letter-spacing='1'>尺寸与距离均为示意</text>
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
    svg.setAttribute('aria-label', '光点标在太阳右缘，光路指向地球朝日侧');
    svg.style.display = 'block';
    svg.innerHTML = artwork();
    composition.layer('plate').append(svg);
    composition.own(() => svg.remove());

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

  // Establish both fixed bodies before revealing the connection.
  opacity('sun', 0.64 + 0.36 * ease(frame, 0, 23));
  opacity('sun-label', ease(frame, 10, 28));
  opacity('earth', ease(frame, 30, 58));
  opacity('earth-label', ease(frame, 42, 63));

  // Light the solar anchor first. The leader stays off the route axis.
  opacity('departure', ease(frame, 60, 68));
  opacity('departure-label', ease(frame, 63, 73) * (1 - ease(frame, 117, 140)));

  // Reveal the entire fixed line and its fixed arrow with one opacity.
  opacity('route', ease(frame, 68, 82));
  set('pin-ring', 'r', 6 + 20 * ease(frame, 84, 122));
  opacity('pin-ring', 0.65 * ease(frame, 82, 91) * (1 - ease(frame, 91, 122)));
}

export async function dispose() {
  const previous = mounted;
  mounted = null;
  if (previous) await previous.composition.dispose();
}
