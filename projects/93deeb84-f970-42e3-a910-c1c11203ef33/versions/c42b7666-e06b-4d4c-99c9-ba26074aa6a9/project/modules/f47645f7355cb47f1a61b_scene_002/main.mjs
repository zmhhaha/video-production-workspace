const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f47645f7355cb47f1a61b_scene_002';
const FONT = `${ID}_cjk`;
const GOLD = '#ffce65';
const CORE = '#fff2bd';
const NAVY = '#0a1429';
const SUN = { x: 350, y: 382, r: 366 };
const EARTH_WORLD_X = 3093.75;
const END = 192;
let scene;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ease(frame, first, last) {
  const p = clamp((frame - first) / (last - first), 0, 1);
  return p * p * (3 - 2 * p);
}

function lerp(a, b, p) {
  return a + (b - a) * p;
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
    <line x1='202' y1='382' x2='1080' y2='382' stroke='#819bb8' stroke-width='1.5' opacity='.66'/>
    <circle data-piece='alternateEarth' cy='382' r='52' fill='none' stroke='#9bc9e7' stroke-width='2' stroke-dasharray='5 5'/>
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

    <g data-piece='photon'>
      <rect x='-48' width='48' y='-1.25' height='2.5' fill='${ref('trail')}'/>
      <g transform='scale(.72)'>
        <circle r='26' fill='${ref('coreGlow')}'/>
        <circle r='8.5' fill='${GOLD}'/>
        <circle r='5.5' fill='${CORE}'/>
      </g>
    </g>

    <g font-family='${FONT}, Noto Sans CJK SC, sans-serif' style='font-variant-numeric: tabular-nums'>
      <g fill='#b8cce1' text-anchor='middle' font-size='21' letter-spacing='2'>
        <text x='202' y='537'>太阳</text>
        <text x='1080' y='472'>地球</text>
      </g>
      <g data-piece='bracket' fill='none' stroke='#93aecb' stroke-linecap='round'>
        <path data-piece='bracketRule' stroke-width='2'/>
        <path data-piece='bracketEnds' stroke-width='2'/>
        <path data-piece='bracketGuides' stroke-width='1' stroke-dasharray='3 6' opacity='.55'/>
      </g>

      <g data-piece='speedInset'>
        <rect x='348' y='495' width='584' height='145' rx='12' fill='#101f35' stroke='#59728e' stroke-width='1.3'/>
        <path d='M 600 517 V 618' stroke='#58728c' stroke-opacity='.55'/>
        <text x='386' y='531' font-size='17' fill='#bdcee2' letter-spacing='1'>一秒内走过</text>
        <path d='M 386 562 H 570' stroke='#677f9b' stroke-width='2'/>
        <line x1='386' y1='562' x2='570' y2='562' stroke='${GOLD}' stroke-opacity='.74' stroke-width='2.5'/>
        <path d='M 386 552 V 573 M 570 552 V 573' stroke='#acbfd5' stroke-width='1.5'/>
        <g transform='translate(570 562)'>
          <circle r='15' fill='${ref('coreGlow')}'/>
          <circle r='5.5' fill='${GOLD}'/>
          <circle r='3' fill='${CORE}'/>
        </g>
        <g fill='#acbfd5' font-size='17' text-anchor='middle'>
          <text x='386' y='605'>0秒</text><text x='570' y='605'>1秒</text>
        </g>
        <text x='626' y='542' fill='#b8cce1' font-size='21'>真空中</text>
      </g>

      <g data-piece='workSurface'>
        <rect x='183' y='484' width='989' height='145' rx='12' fill='#101f35' stroke='#476079' stroke-width='1.2'/>
        <path d='M 861 501 V 611' stroke='#58728c' stroke-opacity='.5'/>
      </g>
      <g data-piece='operandCaptions' fill='#abc4dd' font-size='18' letter-spacing='2'>
        <text x='320' y='518' text-anchor='middle'>日地距离</text>
        <text x='632' y='518' text-anchor='middle'>真空光速</text>
      </g>
      <text data-piece='distanceLabel' text-anchor='middle' fill='#dfedff' font-size='39'><tspan data-piece='distanceApprox' font-size='24' fill='#b8cce1'>平均约 </tspan><tspan>1.5</tspan><tspan font-size='32'>亿</tspan><tspan data-piece='distanceUnit' font-size='32'>公里</tspan></text>
      <text data-piece='speedLabel' fill='#ffda8c' font-size='33'><tspan data-piece='speedApprox' font-size='24'>约</tspan><tspan>30万</tspan><tspan data-piece='speedUnit' font-size='27'>公里</tspan><tspan font-size='27'>／秒</tspan></text>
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
        <text data-piece='seconds' x='892' y='572'>500<tspan font-size='32'>秒</tspan></text>
        <text data-piece='minutes' x='892' y='572'><tspan font-size='28'>约</tspan>8<tspan font-size='30'>分</tspan>20<tspan font-size='30'>秒</tspan></text>
      </g>
      <text data-piece='variationNote' x='892' y='608' fill='#b5d4ec' font-size='20'>随地日距离略有变化</text>
      <text x='1216' y='675' text-anchor='end' fill='#aebfd6' font-size='18' letter-spacing='1'>示意图，非等比例</text>
    </g>`;

  const pieces = {};
  for (const node of svg.querySelectorAll('[data-piece]')) {
    pieces[node.getAttribute('data-piece')] = node;
  }

  const fontUrl = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
  const face = new doc.defaultView.FontFace(FONT, `url('${fontUrl.href}')`);
  let loadedFace;
  try {
    await face.load();
    doc.fonts.add(face);
    loadedFace = face;
  } catch {
    // Reuse the predecessor's system CJK fallback when TTC loading fails.
  }
  await doc.fonts.ready;
  scene = { svg, doc, loadedFace, ...pieces };
  await renderAt(context);
  root.append(svg);
  await doc.fonts.ready;
}

function place(node, x, y, scale = 1) {
  node.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
}

function opacity(node, value) {
  node.setAttribute('opacity', value);
}

function renderEquation(frame) {
  const distanceTravel = ease(frame, 3, 30);
  const speedTravel = ease(frame, 9, 37);
  const unitCancellation = ease(frame, 48, 58);
  const returnFocus = ease(frame, 173, 191);
  const operands = lerp(1, .32, returnFocus);

  // These are the incoming label nodes. Their number and unit travel together.
  place(scene.distanceLabel, lerp(641, 279, distanceTravel),
    lerp(149, 570, distanceTravel) - 43 * Math.sin(Math.PI * distanceTravel),
    lerp(1, 1.08, distanceTravel));
  place(scene.speedLabel, lerp(626, 529, speedTravel), lerp(589, 570, speedTravel),
    lerp(1, 1.19, speedTravel));
  opacity(scene.distanceApprox, 1 - ease(frame, 11, 26));
  opacity(scene.speedApprox, 1 - ease(frame, 15, 29));
  opacity(scene.speedInset, 1 - ease(frame, 8, 28));
  opacity(scene.distanceUnit, lerp(1, .31, unitCancellation));
  opacity(scene.speedUnit, lerp(1, .31, unitCancellation));
  opacity(scene.distanceLabel, operands);
  opacity(scene.speedLabel, operands);

  const equationBuild = ease(frame, 28, 42);
  opacity(scene.workSurface, equationBuild * lerp(1, .39, returnFocus));
  opacity(scene.operandCaptions, equationBuild * operands);
  opacity(scene.division, equationBuild * operands);

  // The two result strings share a baseline and origin.
  const secondsIn = ease(frame, 46, 57);
  const reexpress = ease(frame, 78, 94);
  opacity(scene.equals, secondsIn * lerp(1, .6, returnFocus));
  opacity(scene.seconds, secondsIn * (1 - reexpress));
  opacity(scene.minutes, reexpress);
  opacity(scene.variationNote, ease(frame, 121, 138) * (1 - .55 * returnFocus));
}

function renderDistanceVariation(frame) {
  // Move only the ruler endpoint and the outline representing it.
  const extension = ease(frame, 108, 139) * (1 - ease(frame, 150, 174));
  const endpoint = 1080 + 44 * extension;
  const bracketRest = lerp(1, .63, ease(frame, 14, 40));
  scene.alternateEarth.setAttribute('cx', endpoint);
  opacity(scene.alternateEarth, .78 * extension);
  scene.bracketRule.setAttribute('d', `M 202 183 H ${endpoint}`);
  scene.bracketEnds.setAttribute('d', `M 202 172 V 194 M ${endpoint} 172 V 194`);
  scene.bracketGuides.setAttribute('d', `M 202 197 V 253 M ${endpoint} 197 V ${lerp(318, 330, extension)}`);
  opacity(scene.bracket, lerp(bracketRest, 1, extension));
}

export async function renderAt(context) {
  const frame = clamp(context.global_frame - context.start_frame, 0, END);
  place(scene.photon, 912 + .225 * frame, SUN.y);
  renderDistanceVariation(frame);
  renderEquation(frame);
}

export async function dispose() {
  if (!scene) return;
  scene.svg.remove();
  if (scene.loadedFace) scene.doc.fonts.delete(scene.loadedFace);
  scene = undefined;
}
