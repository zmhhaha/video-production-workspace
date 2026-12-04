import {createComposition} from '../../assets/film_composition.mjs';
import {bodyDiscs, starField} from './space-discs.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const FONT = 'FilmDistanceCJK';
const MONO = 'DejaVu Sans Mono, monospace';
const PATH = {left: 371, right: 945, y: 423};
const RULER = {left: 236, mid: 640, right: 1044, y: 390};
// Local frame cues relative to the frozen 18 s recording in-point.
const LAUNCH = 36;
const ARRIVAL = 140;
const TOTAL_SECONDS = 500;
let owned;

function clamp(value) { return Math.max(0, Math.min(1, value)); }
function mix(a, b, t) { return a + (b - a) * t; }
function ease(first, last, frame) {
  const p = clamp((frame - first) / (last - first));
  return p * p * (3 - 2 * p);
}

// One continuous simulation coordinate owns the trail, core and timer.
function propagation(frame) {
  const p = clamp((frame - LAUNCH) / (ARRIVAL - LAUNCH));
  const arrived = p === 1;
  const seconds = Math.floor(TOTAL_SECONDS * p);
  const x = mix(PATH.left, PATH.right, p);
  const pad = number => String(number).padStart(2, '0');
  return {x, arrived, moving: p > 0, display: `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`};
}

function completedCell(x) {
  const center = x + 202;
  return `
    <rect x='${x}' y='308' width='404' height='82' fill='#111d30'/>
    <rect x='${x}' y='308' width='404' height='82' fill='url(#ruler-fill)'/>
    <path d='M${x} 308h404' stroke='#f3ca7e' stroke-width='2'/>
    <path d='M${x + 13} 322v-7h11 M${x + 391} 322v-7h-11' fill='none' stroke='#b7c8da' stroke-opacity='.55'/>
    <text x='${center}' y='360' font-size='31' text-anchor='middle' font-family='${MONO}' fill='#f1f4f8'>300,000 <tspan font-size='22' fill='#b8c8da'>km</tspan></text>
    <g text-anchor='middle'>
      <path d='M${x + 20} 415v9h364v-9' fill='none' stroke='#f3ce8b' stroke-opacity='.72' stroke-width='1.4'/>
      <rect x='${center - 45}' y='412' width='90' height='26' rx='5' fill='#151c27'/>
      <text x='${center}' y='434' font-size='27' font-family='${MONO}' fill='#ffe2a6'>1 s</text>
    </g>`;
}

function exampleRuler() {
  return `
    <path d='M94 67H1186 M94 164H1186' stroke='#31435b' stroke-width='1'/>
    <text x='94' y='114' font-size='32' letter-spacing='3' fill='#edf3f8'>小例子</text>
    <text x='94' y='143' font-size='17' letter-spacing='1' fill='#9fb0c4'>按近似光速计算</text>
    <text x='1186' y='96' text-anchor='end' font-size='17' letter-spacing='2' fill='#adbed0'>真空光速</text>
    <text x='1186' y='134' text-anchor='end' font-size='26' font-family='${MONO}' fill='#eef3f8'>≈ 300,000 km/s</text>
    <g text-anchor='middle'>
      <text x='640' y='230' font-size='32' font-family='${MONO}' fill='#eff4fa'>600,000 <tspan font-size='22' fill='#c0ccdb'>km</tspan></text>
      <path d='M236 253H1044 M236 253v22 M1044 253v22' fill='none' stroke='#e1e9f3' stroke-width='1.6'/>
      <path d='M236 275v25 M1044 275v25' fill='none' stroke='#778ba3' stroke-dasharray='2 5'/>
    </g>
    ${completedCell(RULER.left)}${completedCell(RULER.mid)}
    <path d='M236 300V401 M640 300V401 M1044 300V401' stroke='#c1cddd' stroke-width='1.5'/>
    <text x='218' y='397' text-anchor='end' font-size='18' font-family='${MONO}' fill='#a5b7ca'>0</text>`;
}

function exampleCalculation() {
  return `
    <rect x='236' y='498' width='808' height='134' rx='5' fill='#0e1828' stroke='#31435b'/>
    <path d='M264 551H1016' stroke='#31435b'/>
    <text x='640' y='533' text-anchor='middle' font-size='23' letter-spacing='2' fill='#c5d2df'>时间 = 距离 ÷ 速度</text>
    <g font-family='${MONO}' font-size='30' text-anchor='middle' fill='#edf3f8'>
      <text x='378' y='601'>600,000 <tspan font-size='23'>km</tspan></text>
      <text x='506' y='601' fill='#b6c7da'>÷</text>
      <text x='672' y='601'>300,000 <tspan font-size='23'>km/s</tspan></text>
      <text x='826' y='601' fill='#b6c7da'>=</text>
      <rect x='862' y='568' width='146' height='48' rx='5' fill='#473521' stroke='#ba8f50'/>
      <text x='935' y='602' font-size='33' fill='#ffe2a6'>2 s</text>
    </g>`;
}

function drawSpace(svg) {
  svg.innerHTML = `
    <defs>
      <linearGradient id='space' x2='0.84' y2='1'>
        <stop stop-color='#101b2d'/><stop offset='.55' stop-color='#090f1f'/><stop offset='1' stop-color='#060b15'/>
      </linearGradient>
      <radialGradient id='corona'>
        <stop offset='.57' stop-color='#ffbd64' stop-opacity='.12'/><stop offset='.625' stop-color='#ffab42' stop-opacity='.26'/><stop offset='.69' stop-color='#f59637' stop-opacity='.09'/><stop offset='.83' stop-color='#e0803d' stop-opacity='.026'/><stop offset='1' stop-color='#d57c31' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='core-halo'>
        <stop stop-color='#fff4b3' stop-opacity='.92'/><stop offset='.34' stop-color='#ffc668' stop-opacity='.58'/><stop offset='1' stop-color='#ffb748' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='travel-gold' gradientUnits='userSpaceOnUse' x1='371' x2='945' y1='423' y2='423'>
        <stop stop-color='#be8542'/><stop offset='.45' stop-color='#e3a85b'/><stop offset='1' stop-color='#ffd48b'/>
      </linearGradient>
      <radialGradient id='surface-flash'>
        <stop stop-color='#fff5c5' stop-opacity='.91'/><stop offset='.24' stop-color='#ffd182' stop-opacity='.55'/><stop offset='1' stop-color='#ffad54' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='ruler-fill' x1='0' y1='0' x2='0' y2='1'>
        <stop stop-color='#62482d'/><stop offset='1' stop-color='#332a25'/>
      </linearGradient>
    </defs>
    <rect width='1280' height='720' fill='url(#space)'/>
    <g fill='#aabfdb'>${starField()}</g>
    <g data-ref='bodies'>
      <circle cx='228' cy='379' r='239' fill='url(#corona)'/>
      ${bodyDiscs()}
      <g text-anchor='middle' font-size='25' letter-spacing='3'>
        <text x='228' y='191' fill='#ffead0'>太阳</text>
        <text x='1043' y='249' fill='#c7e9ff'>地球</text>
      </g>
    </g>
    <g data-ref='ruler'>${exampleRuler()}</g>
    <line data-ref='axis' stroke='#8393a7' stroke-width='1.35'/>
    <g data-ref='exampleResult'>${exampleCalculation()}</g>

    <g data-ref='instruments'>
      <path d='M94 67H1186' stroke='#31435b'/>
      <text x='1186' y='98' text-anchor='end' font-size='17' fill='#a5b4c6' letter-spacing='.5'>天体大小和距离不按比例 · 播放加速示意</text>
      <g transform='translate(658 176)' text-anchor='middle'>
        <path data-ref='clockTrim' d='M-118 -45v47h14 M118 -45v47h-14' fill='none' stroke='#566b83' stroke-width='1.4'/>
        <text y='-55' font-size='21' letter-spacing='3' fill='#c0ccdb'>传播用时</text>
        <text data-ref='timer' y='-3' font-family='${MONO}' font-size='62' fill='#eff4fa'>00:00</text>
        <text y='27' font-size='15' letter-spacing='4' fill='#a5b4c6'>分 : 秒</text>
      </g>
      <path data-ref='direction' d='M634 402h46m-8-5 8 5-8 5' fill='none' stroke='#a7bbd2' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/>
      <g text-anchor='middle'>
        <path d='M371 439V534 M945 439V534' fill='none' stroke='#8397ad' stroke-opacity='.57' stroke-dasharray='2 5'/>
        <path d='M371 528v14 M945 528v14 M371 535H945' fill='none' stroke='#afbecf' stroke-width='1.6'/>
        <text x='658' y='574' font-size='21' fill='#c0ccdb' letter-spacing='1'>平均距离 <tspan font-family='${MONO}' font-size='27' fill='#edf3f8'>≈ 150,000,000 km</tspan></text>
      </g>
    </g>
    <g data-ref='math' font-family='${MONO}' text-anchor='middle'>
      <rect x='236' y='608' width='808' height='64' rx='5' fill='#0e1828' stroke='#31435b'/>
      <text data-ref='dividend' x='366' y='650' font-size='28' fill='#edf3f8'>150,000,000 <tspan font-size='20'>km</tspan></text>
      <g data-ref='divisor' fill='#edf3f8'>
        <text x='503' y='650' font-size='28' fill='#b6c7da'>÷</text>
        <text x='630' y='650' font-size='28'>300,000 <tspan font-size='20'>km/s</tspan></text>
      </g>
      <text data-ref='estimate' x='805' y='650' font-size='28' fill='#f4ce88'>≈ 500 s</text>
      <g data-ref='conversion'>
        <text x='888' y='650' font-size='24' fill='#b6c7da'>=</text>
        <rect x='906' y='619' width='126' height='42' rx='4' fill='#473521' stroke='#ba8f50'/>
        <text x='969' y='649' font-size='23' fill='#ffe2a6'>8 min 20 s</text>
      </g>
    </g>`;
}

function drawSignal(svg) {
  svg.innerHTML = `
    <defs>
      <linearGradient id='signal-line' gradientUnits='userSpaceOnUse' x1='371' x2='945' y1='423' y2='423'>
        <stop stop-color='#be8542'/><stop offset='.45' stop-color='#e3a85b'/><stop offset='1' stop-color='#ffd48b'/>
      </linearGradient>
      <radialGradient id='signal-halo'>
        <stop stop-color='#fff4b3' stop-opacity='.92'/><stop offset='.34' stop-color='#ffc668' stop-opacity='.58'/><stop offset='1' stop-color='#ffb748' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='signal-contact'>
        <stop stop-color='#fff5c5' stop-opacity='.91'/><stop offset='.24' stop-color='#ffd182' stop-opacity='.55'/><stop offset='1' stop-color='#ffad54' stop-opacity='0'/>
      </radialGradient>
      <clipPath id='contact-disc'><circle cx='1043' cy='391' r='104'/></clipPath>
    </defs>
    <g data-ref='trail' stroke='url(#signal-line)'>
      <line x1='371' y1='423' y2='423' stroke-width='8' opacity='.15'/>
      <line x1='371' y1='423' y2='423' stroke-width='2.5' opacity='.85'/>
    </g>
    <g clip-path='url(#contact-disc)'>
      <circle data-ref='contact' cx='945' cy='423' r='25' fill='url(#signal-contact)'/>
    </g>
    <g data-ref='core'>
      <circle r='13' fill='url(#signal-halo)'/><circle r='3.5' fill='#fff6d4'/>
    </g>`;
}

function refsIn(svg) {
  return Object.fromEntries(Array.from(svg.querySelectorAll('[data-ref]'), node => [node.dataset.ref, node]));
}

function svgLayer(doc, composition, id, draw) {
  const svg = doc.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
  svg.setAttribute('font-family', `${FONT}, sans-serif`);
  Object.assign(svg.style, {display: 'block', width: '100%', height: '100%', pointerEvents: 'none'});
  draw(svg);
  composition.layer(id).appendChild(svg);
  return refsIn(svg);
}

export async function mount(root, context) {
  const doc = root.ownerDocument;
  const composition = createComposition(root, {layers: [{id: 'space', order: 0}, {id: 'signal', order: 1}]});
  try {
    const url = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
    const font = new doc.defaultView.FontFace(FONT, `url('${url.href}')`);
    await font.load();
    doc.fonts.add(font);
    composition.own(() => doc.fonts.delete(font));
    await doc.fonts.ready;
    const space = svgLayer(doc, composition, 'space', drawSpace);
    const signal = svgLayer(doc, composition, 'signal', drawSignal);
    owned = {composition, refs: {...space, ...signal}, trailLines: Array.from(signal.trail.children)};
    await renderAt(context);
  } catch (error) {
    owned = undefined;
    await composition.dispose();
    throw error;
  }
}

function set(node, attr, value) { node.setAttribute(attr, value); }
function opacity(node, value) { set(node, 'opacity', value); }

export async function renderAt(context) {
  const {refs, trailLines} = owned;
  const last = context.end_frame - context.start_frame - 1;
  const f = Math.max(0, Math.min(last, context.global_frame - context.start_frame));

  // Leave the completed example by reshaping its neutral axis in place.
  const reframe = ease(6, 24, f);
  opacity(refs.ruler, 1 - ease(3, 14, f));
  opacity(refs.exampleResult, 1 - ease(5, 16, f));
  opacity(refs.bodies, ease(10, 24, f));
  const axisY = mix(RULER.y, PATH.y, reframe);
  set(refs.axis, 'x1', mix(RULER.left, PATH.left, reframe));
  set(refs.axis, 'x2', mix(RULER.right, PATH.right, reframe));
  set(refs.axis, 'y1', axisY);
  set(refs.axis, 'y2', axisY);
  const ready = ease(17, 27, f);
  opacity(refs.instruments, ready);
  opacity(refs.direction, 1 - .7 * ease(86, 129, f));
  opacity(refs.core, ready);

  const travel = propagation(f);
  const impact = travel.arrived ? 1 - ease(ARRIVAL, ARRIVAL + 20, f) : 0;
  for (const line of trailLines) set(line, 'x2', travel.x);
  opacity(refs.trail, travel.moving ? 1 : 0);
  set(refs.core, 'transform', `translate(${travel.x} ${PATH.y})`);
  set(refs.contact, 'r', 25 + 6 * impact);
  opacity(refs.contact, travel.arrived ? .19 + .81 * impact : 0);
  refs.timer.textContent = travel.display;
  set(refs.timer, 'fill', travel.arrived ? '#ffe2a6' : '#eff4fa');
  set(refs.clockTrim, 'stroke', travel.arrived ? '#dab270' : '#566b83');

  opacity(refs.math, ease(37, 45, f));
  opacity(refs.dividend, ease(37, 45, f));
  opacity(refs.divisor, ease(55, 64, f));
  opacity(refs.estimate, ease(103, 115, f));
  opacity(refs.conversion, travel.arrived ? 1 : 0);
}

export async function dispose() {
  const active = owned;
  owned = undefined;
  if (active) await active.composition.dispose();
}
