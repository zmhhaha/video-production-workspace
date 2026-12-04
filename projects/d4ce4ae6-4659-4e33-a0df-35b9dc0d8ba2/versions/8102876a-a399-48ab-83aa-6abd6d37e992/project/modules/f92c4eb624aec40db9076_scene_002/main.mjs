import {createComposition} from '../../assets/film_composition.mjs';
import {bodyDiscs, starField} from './outgoing-space.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const FONT = 'FilmDistanceCJK';
const MONO = 'DejaVu Sans Mono, monospace';
const ORIGINAL = {left: 371, right: 945, y: 423};
const RULER = {left: 236, mid: 640, right: 1044, y: 390};
const CELL_WIDTH = RULER.mid - RULER.left;
const FIRST_SECOND = 59;
const QUESTION = 80;
const SECOND_SECOND = 123;
let active;

function ease(from, to, frame) {
  const progress = Math.max(0, Math.min(1, (frame - from) / (to - from)));
  return progress * progress * (3 - 2 * progress);
}

function mix(from, to, progress) {
  return from + (to - from) * progress;
}

function cellGraphic(x, index) {
  const center = x + CELL_WIDTH / 2;
  return `
    <g>
      <rect x='${x}' y='308' width='${CELL_WIDTH}' height='82' fill='#111d30'/>
      <rect data-ref='fill${index}' x='${x}' y='308' width='0' height='82' fill='url(#ruler-fill)'/>
      <path data-ref='lip${index}' d='M${x} 308h${CELL_WIDTH}' stroke='#f3ca7e' stroke-width='2'/>
      <path d='M${x + 13} 322v-7h11 M${x + CELL_WIDTH - 13} 322v-7h-11' fill='none' stroke='#b7c8da' stroke-opacity='.55'/>
      <text x='${center}' y='360' font-size='31' text-anchor='middle' font-family='${MONO}' fill='#f1f4f8'>300,000 <tspan font-size='22' fill='#b8c8da'>km</tspan></text>
      <g data-ref='second${index}' text-anchor='middle'>
        <path d='M${x + 20} 415v9h${CELL_WIDTH - 40}v-9' fill='none' stroke='#f3ce8b' stroke-opacity='.72' stroke-width='1.4'/>
        <rect x='${center - 45}' y='412' width='90' height='26' rx='5' fill='#151c27'/>
        <text x='${center}' y='434' font-size='27' font-family='${MONO}' fill='#ffe2a6'>1 s</text>
      </g>
    </g>`;
}

function draw(svg) {
  svg.innerHTML = `
    <defs>
      <linearGradient id='space' x2='0.84' y2='1'>
        <stop stop-color='#101b2d'/><stop offset='.55' stop-color='#090f1f'/><stop offset='1' stop-color='#060b15'/>
      </linearGradient>
      <radialGradient id='corona'>
        <stop offset='.57' stop-color='#ffbd64' stop-opacity='.12'/><stop offset='.625' stop-color='#ffab42' stop-opacity='.26'/>
        <stop offset='.69' stop-color='#f59637' stop-opacity='.09'/><stop offset='.83' stop-color='#e0803d' stop-opacity='.026'/>
        <stop offset='1' stop-color='#d57c31' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='core-halo'>
        <stop stop-color='#fff4b3' stop-opacity='.92'/><stop offset='.34' stop-color='#ffc668' stop-opacity='.58'/>
        <stop offset='1' stop-color='#ffb748' stop-opacity='0'/>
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
      <text x='1206' y='77' text-anchor='end' font-size='18' fill='#a5b4c6' letter-spacing='1'>天体大小和距离不按比例</text>
    </g>
    <g data-ref='average' text-anchor='middle'>
      <path d='M371 436V534 M945 436V534' fill='none' stroke='#8397ad' stroke-opacity='.57' stroke-dasharray='2 5'/>
      <path d='M371 528v14 M945 528v14 M371 535H945' fill='none' stroke='#afbecf' stroke-width='1.6'/>
      <text x='658' y='581' font-size='20' letter-spacing='3' fill='#c0ccdb'>平均距离</text>
      <text x='658' y='635' font-size='43' fill='#edf3f8' font-family='${MONO}'>≈ 150,000,000 <tspan font-size='29' fill='#c0ccdb'>km</tspan></text>
    </g>
    <g data-ref='ruler'>
      <path d='M94 67H1186 M94 164H1186' stroke='#31435b' stroke-width='1'/>
      <text x='94' y='114' font-size='32' letter-spacing='3' fill='#edf3f8'>小例子</text>
      <text x='94' y='143' font-size='17' letter-spacing='1' fill='#9fb0c4'>按近似光速计算</text>
      <text x='1186' y='96' text-anchor='end' font-size='17' letter-spacing='2' fill='#adbed0'>真空光速</text>
      <text x='1186' y='134' text-anchor='end' font-size='26' font-family='${MONO}' fill='#eef3f8'>≈ 300,000 km/s</text>
      <g data-ref='total' text-anchor='middle'>
        <text x='640' y='230' font-size='32' font-family='${MONO}' fill='#eff4fa'>600,000 <tspan font-size='22' fill='#c0ccdb'>km</tspan></text>
        <path data-ref='span' d='M236 253H1044' fill='none' stroke='#e1e9f3' stroke-width='1.6'/>
        <path d='M236 253v22 M1044 253v22' fill='none' stroke='#e1e9f3' stroke-width='1.6'/>
        <path d='M236 275v25 M1044 275v25' fill='none' stroke='#778ba3' stroke-dasharray='2 5'/>
      </g>
      ${cellGraphic(RULER.left, 1)}${cellGraphic(RULER.mid, 2)}
      <path d='M236 300V401 M640 300V401 M1044 300V401' stroke='#c1cddd' stroke-width='1.5'/>
      <text x='218' y='397' text-anchor='end' font-size='18' font-family='${MONO}' fill='#a5b7ca'>0</text>
    </g>
    <line data-ref='axis' x1='371' y1='423' x2='945' y2='423' stroke='#8393a7' stroke-width='1.35'/>
    <circle data-ref='target' cx='945' cy='423' r='4' fill='#10273b' stroke='#b4cee3' stroke-width='1.35'/>
    <g data-ref='core' transform='translate(371 423)'>
      <circle r='13' fill='url(#core-halo)'/><circle r='3.5' fill='#fff6d4'/>
    </g>
    <g data-ref='formula'>
      <rect x='236' y='498' width='808' height='134' rx='5' fill='#0e1828' stroke='#31435b'/>
      <path d='M264 551H1016' stroke='#31435b'/>
      <text x='640' y='533' text-anchor='middle' font-size='23' letter-spacing='2' fill='#c5d2df'>时间 = 距离 ÷ 速度</text>
      <g data-ref='calculation' font-family='${MONO}' font-size='30' text-anchor='middle' fill='#edf3f8'>
        <text x='378' y='601'>600,000 <tspan font-size='23'>km</tspan></text>
        <text x='506' y='601' fill='#b6c7da'>÷</text>
        <text x='672' y='601'>300,000 <tspan font-size='23'>km/s</tspan></text>
      </g>
      <g data-ref='answer' font-family='${MONO}' text-anchor='middle'>
        <text x='826' y='601' font-size='30' fill='#b6c7da'>=</text>
        <rect x='862' y='568' width='146' height='48' rx='5' fill='#473521' stroke='#ba8f50'/>
        <text x='935' y='602' font-size='33' fill='#ffe2a6'>2 s</text>
      </g>
    </g>`;
  return Object.fromEntries(Array.from(svg.querySelectorAll('[data-ref]'), node => [node.dataset.ref, node]));
}

export async function mount(root, context) {
  const doc = root.ownerDocument;
  const composition = createComposition(root, {layers: [{id: 'diagram', order: 0}]});
  try {
    const fontURL = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
    const font = new doc.defaultView.FontFace(FONT, `url('${fontURL.href}')`);
    await font.load();
    doc.fonts.add(font);
    composition.own(() => doc.fonts.delete(font));
    await doc.fonts.ready;
    const svg = doc.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 1280 720');
    svg.setAttribute('font-family', `${FONT}, sans-serif`);
    Object.assign(svg.style, {display: 'block', width: '100%', height: '100%'});
    composition.layer('diagram').appendChild(svg);
    active = {composition, refs: draw(svg)};
    await renderAt(context);
  } catch (error) {
    active = undefined;
    await composition.dispose();
    throw error;
  }
}

function opacity(node, value) {
  node.setAttribute('opacity', value);
}

export async function renderAt(context) {
  const {refs} = active;
  const last = context.end_frame - context.start_frame - 1;
  const f = Math.max(0, Math.min(last, context.global_frame - context.start_frame));

  // Carry the shared axis out of the planet view and into the scale of the example.
  const reframe = ease(5, 25, f);
  opacity(refs.bodies, 1 - ease(0, 17, f));
  opacity(refs.average, 1 - ease(0, 10, f));
  opacity(refs.target, 1 - ease(0, 7, f));
  opacity(refs.core, 1 - ease(2, 10, f));
  opacity(refs.ruler, ease(11, 27, f));
  const axisY = mix(ORIGINAL.y, RULER.y, reframe);
  refs.axis.setAttribute('x1', mix(ORIGINAL.left, RULER.left, reframe));
  refs.axis.setAttribute('x2', mix(ORIGINAL.right, RULER.right, reframe));
  refs.axis.setAttribute('y1', axisY);
  refs.axis.setAttribute('y2', axisY);

  // Estimated recording beats begin at local frames 0, 80 and 123.
  const firstTravel = ease(30, FIRST_SECOND, f);
  const firstComplete = f >= FIRST_SECOND ? 1 : 0;
  const secondComplete = f >= SECOND_SECOND ? 1 : 0;
  refs.fill1.setAttribute('width', CELL_WIDTH * firstTravel);
  refs.fill2.setAttribute('width', CELL_WIDTH * secondComplete);
  opacity(refs.lip1, firstComplete);
  opacity(refs.second1, firstComplete);
  opacity(refs.lip2, secondComplete);
  opacity(refs.second2, secondComplete);
  opacity(refs.answer, secondComplete);

  const totalSpan = ease(QUESTION, QUESTION + 10, f);
  opacity(refs.total, totalSpan);
  const spanHalf = CELL_WIDTH * totalSpan;
  refs.span.setAttribute('d', `M${RULER.mid - spanHalf} 253H${RULER.mid + spanHalf}`);
  opacity(refs.formula, ease(90, 99, f));
  opacity(refs.calculation, ease(102, 113, f));
}

export async function dispose() {
  const owned = active;
  active = undefined;
  if (owned) await owned.composition.dispose();
}
