import {createComposition} from '../../assets/film_composition.mjs';
import {bodyDiscs, starField} from './space-discs.mjs';
import {drawRoom} from './window-room.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const FONT = 'FilmDistanceCJK';
const MONO = 'DejaVu Sans Mono, monospace';
const ZERO = 371;
const AVERAGE = 945;
const AXIS_Y = 423;
const WINDOW_CUT = 102;
let owned;

function outgoingSpace() {
  return `
    <defs>
      <linearGradient id='space' x2='0.84' y2='1'>
        <stop stop-color='#101b2d'/><stop offset='.55' stop-color='#090f1f'/><stop offset='1' stop-color='#060b15'/>
      </linearGradient>
      <radialGradient id='corona'>
        <stop offset='.57' stop-color='#ffbd64' stop-opacity='.12'/><stop offset='.625' stop-color='#ffab42' stop-opacity='.26'/><stop offset='.69' stop-color='#f59637' stop-opacity='.09'/><stop offset='.83' stop-color='#e0803d' stop-opacity='.026'/><stop offset='1' stop-color='#d57c31' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='signal-line' gradientUnits='userSpaceOnUse' x1='371' x2='945' y1='423' y2='423'>
        <stop stop-color='#be8542'/><stop offset='.45' stop-color='#e3a85b'/><stop offset='1' stop-color='#ffd48b'/>
      </linearGradient>
      <radialGradient id='signal-contact'>
        <stop stop-color='#fff5c5' stop-opacity='.91'/><stop offset='.24' stop-color='#ffd182' stop-opacity='.55'/><stop offset='1' stop-color='#ffad54' stop-opacity='0'/>
      </radialGradient>
      <clipPath id='contact-disc'><circle cx='1043' cy='391' r='104'/></clipPath>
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
    <line x1='371' y1='423' x2='945' y2='423' stroke='#8393a7' stroke-width='1.35'/>
    <path d='M94 67H1186' stroke='#31435b'/>
    <text data-ref='oldNote' x='1186' y='98' text-anchor='end' font-size='17' fill='#a5b4c6' letter-spacing='.5'>天体大小和距离不按比例 · 播放加速示意</text>
    <g data-ref='clock' transform='translate(658 176)' text-anchor='middle'>
      <path d='M-118 -45v47h14 M118 -45v47h-14' fill='none' stroke='#dab270' stroke-width='1.4'/>
      <text y='-55' font-size='21' letter-spacing='3' fill='#c0ccdb'>传播用时</text>
      <text y='-3' font-family='${MONO}' font-size='62' fill='#ffe2a6'>08:20</text>
      <text y='27' font-size='15' letter-spacing='4' fill='#a5b4c6'>分 : 秒</text>
    </g>
    <path data-ref='direction' d='M634 402h46m-8-5 8 5-8 5' fill='none' stroke='#a7bbd2' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/>
    <g data-ref='bracket' text-anchor='middle'>
      <path d='M371 439V534 M945 439V534' fill='none' stroke='#8397ad' stroke-opacity='.57' stroke-dasharray='2 5'/>
      <path d='M371 528v14 M945 528v14 M371 535H945' fill='none' stroke='#afbecf' stroke-width='1.6'/>
      <text x='658' y='574' font-size='21' fill='#c0ccdb' letter-spacing='1'>平均距离 <tspan font-family='${MONO}' font-size='27' fill='#edf3f8'>≈ 150,000,000 km</tspan></text>
    </g>
    <g data-ref='math' font-family='${MONO}' text-anchor='middle'>
      <rect x='236' y='608' width='808' height='64' rx='5' fill='#0e1828' stroke='#31435b'/>
      <text x='366' y='650' font-size='28' fill='#edf3f8'>150,000,000 <tspan font-size='20'>km</tspan></text>
      <g fill='#edf3f8'>
        <text x='503' y='650' font-size='28' fill='#b6c7da'>÷</text>
        <text x='630' y='650' font-size='28'>300,000 <tspan font-size='20'>km/s</tspan></text>
      </g>
      <text x='805' y='650' font-size='28' fill='#f4ce88'>≈ 500 s</text>
      <text x='888' y='650' font-size='24' fill='#b6c7da'>=</text>
      <rect x='906' y='619' width='126' height='42' rx='4' fill='#473521' stroke='#ba8f50'/>
      <text x='969' y='649' font-size='23' fill='#ffe2a6'>8 min 20 s</text>
    </g>
    <g stroke='url(#signal-line)'>
      <line x1='371' y1='423' x2='945' y2='423' stroke-width='8' opacity='.15'/>
      <line x1='371' y1='423' x2='945' y2='423' stroke-width='2.5' opacity='.85'/>
    </g>
    <g clip-path='url(#contact-disc)'>
      <circle data-ref='contact' cx='945' cy='423' r='25' fill='url(#signal-contact)'/>
    </g>`;
}

// A single zero and a single average guide define all three distances.
function comparisonRuler() {
  return `
    <g data-ref='diagramHeading'>
      <text x='94' y='129' font-size='31' letter-spacing='2' fill='#edf3f8'>日地距离与传播用时</text>
      <text x='1186' y='98' text-anchor='end' font-size='17' letter-spacing='1' fill='#a5b4c6'>距离变化放大示意</text>
    </g>
    <g data-ref='averageLabel'>
      <text x='${AVERAGE - 10}' y='400' text-anchor='end' font-size='27' fill='#ffe2a6'>平均距离 · 约 8 分 20 秒</text>
    </g>
    <g data-ref='guide'>
      <path d='M${AVERAGE} 277V404 M${AVERAGE} 442V553' stroke='#e3b16f' stroke-opacity='.54' stroke-dasharray='3 6'/>
      <path d='M${ZERO} 280V552' stroke='#adc0d4' stroke-width='1.5' stroke-opacity='.78'/>
      <circle cx='${ZERO}' cy='${AXIS_Y}' r='5' fill='#ffe2a6'/>
      <text x='${ZERO}' y='588' text-anchor='middle' font-size='21' fill='#d1dce9'>太阳端 · 零点</text>
    </g>
    ${comparisonRow('near', 859, 322, '较近', '用时略短')}
    ${comparisonRow('far', 1031, 524, '较远', '用时略长')}`;
}

function comparisonRow(id, endpoint, y, position, result) {
  return `
    <line data-ref='${id}Line' x1='${ZERO}' y1='${y}' x2='${ZERO}' y2='${y}' stroke='#a3c7e4' stroke-width='2.4'/>
    <g data-ref='${id}End'>
      <path d='M${ZERO - 5} ${y}h10 M${endpoint} ${y - 7}v14' stroke='#d5e8f8' stroke-width='2'/>
      <text x='${endpoint - 10}' y='${y - 22}' text-anchor='end' font-size='25' fill='#e3edf7'><tspan fill='#a5bdd6'>${position}</tspan> · ${result}</text>
    </g>`;
}

function lightCore() {
  return `
    <defs><radialGradient id='signal-halo'>
      <stop stop-color='#fff4b3' stop-opacity='.92'/><stop offset='.34' stop-color='#ffc668' stop-opacity='.58'/><stop offset='1' stop-color='#ffb748' stop-opacity='0'/>
    </radialGradient></defs>
    <g data-ref='core' transform='translate(${AVERAGE} ${AXIS_Y})'>
      <circle r='13' fill='url(#signal-halo)'/><circle r='3.5' fill='#fff6d4'/>
    </g>`;
}

function attachSvg(doc, composition, id, markup) {
  const svg = doc.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
  svg.setAttribute('font-family', `${FONT}, sans-serif`);
  Object.assign(svg.style, {display: 'block', width: '100%', height: '100%', pointerEvents: 'none'});
  svg.innerHTML = markup;
  composition.layer(id).appendChild(svg);
  return Object.fromEntries(Array.from(svg.querySelectorAll('[data-ref]'), node => [node.dataset.ref, node]));
}

export async function mount(root, context) {
  const doc = root.ownerDocument;
  const composition = createComposition(root, {layers: [{id: 'space', order: 0}, {id: 'room', order: 1}, {id: 'signal', order: 2}]});
  try {
    const url = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
    const font = new doc.defaultView.FontFace(FONT, `url('${url.href}')`);
    await font.load();
    doc.fonts.add(font);
    composition.own(() => doc.fonts.delete(font));
    await doc.fonts.ready;
    const space = attachSvg(doc, composition, 'space', outgoingSpace() + comparisonRuler());
    const room = attachSvg(doc, composition, 'room', drawRoom());
    const signal = attachSvg(doc, composition, 'signal', lightCore());
    owned = {composition, refs: {...space, ...room, ...signal}};
    await renderAt(context);
  } catch (error) {
    owned = undefined;
    await composition.dispose();
    throw error;
  }
}

function ease(first, last, frame) {
  const t = Math.max(0, Math.min(1, (frame - first) / (last - first)));
  return t * t * (3 - 2 * t);
}

function opacity(node, value) { node.setAttribute('opacity', value); }

export async function renderAt(context) {
  const {refs, composition} = owned;
  const last = context.end_frame - context.start_frame - 1;
  const frame = Math.max(0, Math.min(last, context.global_frame - context.start_frame));
  const windowVisible = frame >= WINDOW_CUT;
  composition.layer('space').style.visibility = windowVisible ? 'hidden' : 'visible';
  composition.layer('room').style.visibility = windowVisible ? 'visible' : 'hidden';

  // Establish the inherited arrival, then keep its average point on the same ruler.
  opacity(refs.bodies, 1 - ease(9, 35, frame));
  opacity(refs.oldNote, 1 - ease(7, 23, frame));
  opacity(refs.clock, 1 - ease(24, 48, frame));
  opacity(refs.direction, .3 * (1 - ease(7, 18, frame)));
  opacity(refs.bracket, 1 - ease(13, 32, frame));
  opacity(refs.math, 1 - ease(7, 24, frame));
  opacity(refs.contact, .19 * (1 - ease(9, 35, frame)));
  opacity(refs.diagramHeading, ease(24, 36, frame));
  opacity(refs.averageLabel, ease(20, 37, frame));
  opacity(refs.guide, ease(28, 42, frame));

  const extent = ease(35, 58, frame);
  refs.nearLine.setAttribute('x2', ZERO + (859 - ZERO) * extent);
  refs.farLine.setAttribute('x2', ZERO + (1031 - ZERO) * extent);
  opacity(refs.nearLine, ease(35, 40, frame));
  opacity(refs.farLine, ease(35, 40, frame));
  opacity(refs.nearEnd, ease(53, 65, frame));
  opacity(refs.farEnd, ease(53, 65, frame));

  // Match cut at the second estimated beat. The core stays in the same pixels.
  opacity(refs.core, 1 - ease(WINDOW_CUT + 5, WINDOW_CUT + 34, frame));
  opacity(refs.floorBloom, .64 + .36 * ease(WINDOW_CUT, WINDOW_CUT + 30, frame));
}

export async function dispose() {
  const active = owned;
  owned = undefined;
  if (active) await active.composition.dispose();
}
