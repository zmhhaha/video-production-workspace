// Both planes use the same pane divisions. Opaque wood and unlit floor
// occupy the gaps between panes and between projected patches respectively.
const OPENING = [[142, 94], [578, 141], [578, 309], [142, 369]];
const FOOTPRINT = [[534, 476], [831, 362], [1240, 556], [799, 703]];
const PANES = [[.023, .023, .48, .465], [.52, .023, .977, .465], [.023, .535, .48, .977], [.52, .535, .977, .977]];
const FLOOR = 'M0 462L729 349L1280 392V720H0Z';

function interpolate(a, b, t) { return a + (b - a) * t; }

function pane(quad, [left, top, right, bottom]) {
  const [a, b, c, d] = quad;
  return [[left, top], [right, top], [right, bottom], [left, bottom]].map(([u, v]) => {
    const point = a.map((coord, i) => interpolate(interpolate(coord, b[i], u), interpolate(d[i], c[i], u), v));
    return point.map(value => value.toFixed(2)).join(',');
  }).join(' ');
}

function floorDetails() {
  const joints = Array.from({length: 12}, (_, index) => {
    const x = -730 + index * 235;
    return `M${545 + (x - 545) * .34} 327L${x} 720`;
  }).join(' ');
  const seams = 'M0 509L1280 461 M0 558L1280 516 M0 619L1280 589 M0 697L1280 686';
  const grain = Array.from({length: 105}, (_, index) => {
    const u = ((index * 67 + 17) % 113) / 112;
    const v = ((index * 37 + 31) % 107) / 106;
    const x = (u * 1390 - 70).toFixed(1);
    const y = (400 + v * 323).toFixed(1);
    const length = 12 + (index * 29) % 71;
    return `M${x} ${y}q${length * .5} ${-2 * v} ${length} ${-3 * v}`;
  }).join(' ');
  return `
    <g id='boards' fill='none' stroke='currentColor'>
      <path d='${joints}' opacity='.54' stroke-width='1.6'/>
      <path d='${seams}' opacity='.33' stroke-width='1.4'/>
      <path d='${grain}' opacity='.28' stroke-width='.9'/>
    </g>`;
}

export function drawRoom() {
  const glazing = PANES.map(cell => `<polygon points='${pane(OPENING, cell)}'/>`).join('');
  const patches = PANES.map(cell => `<polygon points='${pane(FOOTPRINT, cell)}'/>`).join('');
  return `
    <defs>
      <linearGradient id='left-wall' x1='0' y1='.15' x2='1' y2='.8'>
        <stop stop-color='#495154'/><stop offset='.57' stop-color='#343f46'/><stop offset='1' stop-color='#242f38'/>
      </linearGradient>
      <linearGradient id='right-wall' x1='0' y1='0' x2='.95' y2='1'>
        <stop stop-color='#202a33'/><stop offset='.62' stop-color='#384148'/><stop offset='1' stop-color='#525052'/>
      </linearGradient>
      <linearGradient id='room-floor' x1='.27' y1='0' x2='.44' y2='1'>
        <stop stop-color='#3a383b'/><stop offset='.44' stop-color='#50433e'/><stop offset='1' stop-color='#745b4d'/>
      </linearGradient>
      <linearGradient id='glass' gradientUnits='userSpaceOnUse' x1='346' y1='100' x2='397' y2='357'>
        <stop stop-color='#89b9c9'/><stop offset='.60' stop-color='#d0ded8'/><stop offset='1' stop-color='#fff2c8'/>
      </linearGradient>
      <linearGradient id='warm-floor' gradientUnits='userSpaceOnUse' x1='748' y1='403' x2='1025' y2='675'>
        <stop stop-color='#ffe1a3'/><stop offset='.44' stop-color='#efb875'/><stop offset='1' stop-color='#ce8f59'/>
      </linearGradient>
      <radialGradient id='room-bounce' gradientUnits='userSpaceOnUse' cx='925' cy='496' r='330'>
        <stop stop-color='#f2a457' stop-opacity='.27'/><stop offset='1' stop-color='#e6a06c' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='pane-bloom' gradientUnits='userSpaceOnUse' cx='945' cy='423' r='162'>
        <stop stop-color='#fff1bf' stop-opacity='.68'/><stop offset='1' stop-color='#ffe3a7' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='room-vignette'>
        <stop offset='.52' stop-color='#121521' stop-opacity='0'/><stop offset='1' stop-color='#121521' stop-opacity='.29'/>
      </radialGradient>
      <clipPath id='floor-bound'><path d='${FLOOR}'/></clipPath>
      <clipPath id='light-panes'>${patches}</clipPath>
      <clipPath id='window-panes'>${glazing}</clipPath>
      ${floorDetails()}
    </defs>
    <rect width='1280' height='720' fill='url(#right-wall)'/>
    <path d='M0 0H729V349L0 462Z' fill='url(#left-wall)'/>
    <path d='M729 0V349' stroke='#192631' stroke-opacity='.5' stroke-width='3'/>
    <path d='M0 442L729 335L1280 377V392L729 349L0 462Z' fill='#2e2b30'/>
    <path d='M0 443L729 336L1280 377' fill='none' stroke='#8d8074' stroke-opacity='.34' stroke-width='2'/>
    <path d='${FLOOR}' fill='url(#room-floor)'/>
    <g clip-path='url(#floor-bound)'>
      <rect x='400' y='345' width='880' height='375' fill='url(#room-bounce)'/>
      <use href='#boards' color='#221e24'/>
      <g clip-path='url(#light-panes)'>
        <rect width='1280' height='720' fill='url(#warm-floor)'/>
        <rect data-ref='floorBloom' width='1280' height='720' fill='url(#pane-bloom)'/>
        <use href='#boards' color='#925b39'/>
      </g>
    </g>
    <path d='M106 62L607 127V327L106 413Z' fill='#202830'/>
    <path d='M116 73L594 133V324L116 397Z' fill='#816755'/>
    <path d='M130 83L585 137V316L130 382Z' fill='#3e393b'/>
    <polygon points='142,94 578,141 578,309 142,369' fill='#4f413a'/>
    <g clip-path='url(#window-panes)'>
      <rect x='140' y='90' width='440' height='283' fill='url(#glass)'/>
      <path d='M136 286Q234 246 322 279T584 261V377H136Z' fill='#8ba8a2' opacity='.38'/>
      <path d='M139 309Q263 284 348 303T581 285V376H139Z' fill='#678986' opacity='.28'/>
      <path d='M169 208Q238 188 351 210M299 226Q373 219 477 234' fill='none' stroke='#f5f2d9' stroke-opacity='.28' stroke-width='3'/>
    </g>
    <path d='M131 381L590 315L617 327L143 406L108 396Z' fill='#a08061'/>
    <path d='M108 396L143 406L617 327V337L144 418L108 408Z' fill='#503e36'/>
    <path d='M116 74L594 133M151 91L569 136M145 405L611 327' fill='none' stroke='#dfbb90' stroke-opacity='.48' stroke-width='2'/>
    <rect width='1280' height='720' fill='url(#room-vignette)'/>`;
}
