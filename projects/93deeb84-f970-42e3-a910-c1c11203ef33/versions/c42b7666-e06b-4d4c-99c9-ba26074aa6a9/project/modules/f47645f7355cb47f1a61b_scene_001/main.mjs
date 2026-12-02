const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f47645f7355cb47f1a61b_scene_001';
const GOLD = '#ffce65';
const CORE = '#fff2bd';
const NAVY = '#0a1429';
const FONT = `${ID}_cjk`;
const SUN = { x: 350, y: 382, r: 366 };
const EARTH_WORLD_X = 3093.75;
const WIDE = { zoom: .32, sunX: 202, earthX: 1080 };
const TRACK = { x0: 386, x1: 570, y: 562 };
const END = 168;
let scene;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ramp(frame, first, last) {
  return clamp((frame - first) / (last - first), 0, 1);
}

function ease(frame, first, last) {
  const p = ramp(frame, first, last);
  return p * p * (3 - 2 * p);
}

function lerp(a, b, p) {
  return a + (b - a) * p;
}

// The camera reveals a wider crop of the same planar solar artwork.
function planarCamera(frame) {
  const pullback = ease(frame, 2, 42);
  const zoom = lerp(1, WIDE.zoom, pullback);
  const sunX = lerp(SUN.x, WIDE.sunX, pullback);
  return { zoom, sunX, earthX: sunX + (EARTH_WORLD_X - SUN.x) * zoom };
}

// Preserve the predecessor's 4 px/frame tangent, then ease to a wide-shot drift.
function photonX(frame) {
  const slow = .225;
  const t = Math.min(16, frame);
  return 844 + 4 * t - (4 - slow) * t * t / 32 + slow * Math.max(0, frame - 16);
}

function sample(index, salt) {
  const hash = Math.imul(index + 1, 0x9e3779b1) ^ salt;
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

export async function mount(root, context) {
  const doc = root.ownerDocument;
  const svg = doc.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
  svg.setAttribute('lang', 'zh-CN');
  svg.setAttribute('aria-hidden', 'true');
  Object.assign(svg.style, { position: 'absolute', inset: '0', display: 'block', width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'none' });

  const ref = (name) => `url(#${ID}-${name})`;
  const stars = Array.from({ length: 48 }, (_, i) => {
    const x = 25 + sample(i, 0x1c615b) * 1230;
    const y = 22 + sample(i, 0x8f91c50c) * 676;
    const r = i % 11 === 0 ? 1.7 : 0.9;
    const opacity = i % 11 === 0 ? 0.48 : 0.27;
    return `<circle cx='${x.toFixed(2)}' cy='${y.toFixed(2)}' r='${r}' opacity='${opacity}'/>`;
  }).join('');

  svg.innerHTML = `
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

    <rect width='1280' height='720' fill='${NAVY}'/>
    <g fill='#adc4df'>${stars}</g>
    <line data-piece='baseline' y1='382' y2='382' stroke='#819bb8' stroke-width='1.5'/>
    <g data-piece='camera'>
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

    <g data-piece='photon'>
      <rect data-piece='trail' y='-1.25' height='2.5' fill='${ref('trail')}'/>
      <g data-piece='core'>
        <circle r='26' fill='${ref('coreGlow')}'/>
        <circle r='8.5' fill='${GOLD}'/>
        <circle r='5.5' fill='${CORE}'/>
      </g>
    </g>

    <g data-piece='annotations' font-family='${FONT}, Noto Sans CJK SC, sans-serif' style='font-variant-numeric: tabular-nums'>
      <g data-piece='names' fill='#b8cce1' text-anchor='middle' font-size='21' letter-spacing='2'>
        <text data-piece='sunName' y='537'>太阳</text>
        <text data-piece='earthName' y='472'>地球</text>
      </g>
      <g fill='none' stroke='#93aecb' stroke-linecap='round'>
        <path data-piece='bracketRule' stroke-width='2'/>
        <path data-piece='bracketEnds' stroke-width='2'/>
        <path data-piece='bracketGuides' stroke-width='1' stroke-dasharray='3 6' opacity='.55'/>
      </g>
      <text data-piece='distanceLabel' x='641' y='149' text-anchor='middle' fill='#dfedff' font-size='39'><tspan font-size='24' fill='#b8cce1'>平均约 </tspan><tspan>1.5</tspan><tspan font-size='32'>亿公里</tspan></text>

      <g data-piece='speedInset'>
        <rect x='348' y='495' width='584' height='145' rx='12' fill='#101f35' stroke='#59728e' stroke-width='1.3'/>
        <path d='M 600 517 V 618' stroke='#58728c' stroke-opacity='.55'/>
        <text x='386' y='531' font-size='17' fill='#bdcee2' letter-spacing='1'>一秒内走过</text>
        <path d='M 386 562 H 570' stroke='#677f9b' stroke-width='2'/>
        <line data-piece='oneSecondTrace' x1='386' y1='562' y2='562' stroke='${GOLD}' stroke-opacity='.74' stroke-width='2.5'/>
        <path d='M 386 552 V 573 M 570 552 V 573' stroke='#acbfd5' stroke-width='1.5'/>
        <g data-piece='secondMarker'>
          <circle r='15' fill='${ref('coreGlow')}'/>
          <circle r='5.5' fill='${GOLD}'/>
          <circle r='3' fill='${CORE}'/>
        </g>
        <g fill='#acbfd5' font-size='17' text-anchor='middle'>
          <text x='386' y='605'>0秒</text><text x='570' y='605'>1秒</text>
        </g>
        <g data-piece='speedLabel'>
          <text x='626' y='542' fill='#b8cce1' font-size='21'>真空中</text>
          <text x='626' y='589' fill='#ffda8c' font-size='33'><tspan font-size='24'>约</tspan><tspan>30万</tspan><tspan font-size='27'>公里／秒</tspan></text>
        </g>
      </g>
      <text data-piece='scaleNote' x='1216' y='675' text-anchor='end' fill='#aebfd6' font-size='18' letter-spacing='1'>示意图，非等比例</text>
    </g>`;

  const pieces = {};
  for (const node of svg.querySelectorAll('[data-piece]')) {
    pieces[node.getAttribute('data-piece')] = node;
  }

  // Register a locally admitted face under a module-specific family name.
  const fontUrl = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
  const face = new doc.defaultView.FontFace(FONT, `url('${fontUrl.href}')`);
  let loadedFace;
  try {
    await face.load();
    doc.fonts.add(face);
    loadedFace = face;
  } catch {
    // The explicit system CJK stack can cover a host without TTC support.
  }
  scene = { svg, doc, loadedFace, ...pieces };
  await renderAt(context);
  root.append(svg);
  await doc.fonts.ready;
}

function place(node, x, y) {
  node.setAttribute('transform', `translate(${x} ${y})`);
}

function opacity(node, value) {
  node.setAttribute('opacity', value);
}

export async function renderAt(context) {
  const frame = clamp(context.global_frame - context.start_frame, 0, END);
  const { zoom, sunX, earthX } = planarCamera(frame);
  scene.camera.setAttribute('transform', `translate(${sunX} 382) scale(${zoom}) translate(-350 -382)`);
  scene.baseline.setAttribute('x1', sunX);
  scene.baseline.setAttribute('x2', earthX);
  opacity(scene.baseline, .66 * ease(frame, 33, 48));

  const reform = ease(frame, 4, 42);
  const trailLength = lerp(64, 48, reform);
  place(scene.photon, photonX(frame), SUN.y);
  scene.core.setAttribute('transform', `scale(${lerp(1, .72, reform)})`);
  scene.trail.setAttribute('x', -trailLength);
  scene.trail.setAttribute('width', trailLength);

  // Screen annotations track their own reveal envelopes and stay readable during the pullback.
  scene.sunName.setAttribute('x', sunX);
  scene.earthName.setAttribute('x', earthX);
  opacity(scene.names, ease(frame, 37, 49));
  opacity(scene.scaleNote, ease(frame, 30, 42));
  const mid = (sunX + earthX) / 2;
  const span = ease(frame, 43, 62);
  scene.bracketRule.setAttribute('d', `M ${lerp(mid, sunX, span)} 183 H ${lerp(mid, earthX, span)}`);
  scene.bracketEnds.setAttribute('d', `M ${sunX} 172 V 194 M ${earthX} 172 V 194`);
  scene.bracketGuides.setAttribute('d', `M ${sunX} 197 V 253 M ${earthX} 197 V 318`);
  opacity(scene.bracketRule, span);
  opacity(scene.bracketEnds, ease(frame, 57, 65));
  opacity(scene.bracketGuides, ease(frame, 57, 65));
  opacity(scene.distanceLabel, ease(frame, 56, 69));

  // This independent inset measures one screen second from start tick to end tick.
  const tickX = lerp(TRACK.x0, TRACK.x1, ramp(frame, 109, 133));
  place(scene.secondMarker, tickX, TRACK.y);
  scene.oneSecondTrace.setAttribute('x2', tickX);
  opacity(scene.speedInset, ease(frame, 84, 99));
  opacity(scene.speedLabel, ease(frame, 112, 131));
}

export async function dispose() {
  if (!scene) return;
  scene.svg.remove();
  if (scene.loadedFace) scene.doc.fonts.delete(scene.loadedFace);
  scene = undefined;
}
