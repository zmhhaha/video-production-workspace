const SVG = 'http://www.w3.org/2000/svg';
const WIDTH = 1280;
const HEIGHT = 720;
const SOURCE = 320;
const RECEIVER = 930;
const AXIS = 380;
const DESK = 'M0 464 L1280 300 V571 L0 662 Z';
const PATCH = [[-134,-29],[46,-29],[134,29],[-46,29]];
const CORE = [[-7,-7],[7,-7],[7,7],[-7,7]];
const CUE = { launch: 73, arrive: 238, resultFade: 303, returnStart: 306, returnEnd: 325 };
let view;

const clamp = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, u) => a + (b - a) * u;
function ease(frame, start, end) {
  const u = clamp((frame - start) / (end - start));
  return u * u * (3 - 2 * u);
}

// Join corresponding corners of the two silhouettes about their common center.
function lightShape(spread) {
  const points = CORE.map(([x, y], i) => [mix(x, PATCH[i][0], spread), mix(y, PATCH[i][1], spread)]);
  const round = mix(0.5, 0.035, spread);
  const toward = (a, b) => a.map((n, i) => mix(n, b[i], round)).join(' ');
  let path = 'M' + toward(points[0], points[3]);
  for (let i = 0; i < points.length; i++) {
    const corner = points[i];
    const next = points[(i + 1) % points.length];
    path += ' Q' + corner.join(' ') + ' ' + toward(corner, next);
    path += ' L' + toward(next, corner);
  }
  return path + ' Z';
}

function sample(index, salt) {
  const n = Math.sin(index * 127.1 + salt * 71.9) * 43758.5453;
  return n - Math.floor(n);
}

function artwork(prefix) {
  const id = (name) => prefix + '-' + name;
  const paint = (name) => `url(#${id(name)})`;
  const grain = Array.from({ length: 96 }, (_, i) => {
    const x = -160 + 1450 * sample(i, 1);
    const y = 327 + 366 * sample(i, 2);
    const w = 45 + 340 * sample(i, 3);
    const bow = 5 * sample(i, 4) - 2;
    const ink = i % 3 === 0 ? '#ffe2ad' : '#582f21';
    return `<path d='M${x} ${y} q${w * .35} ${-w * .031 + bow} ${w} ${-w * .085}' stroke='${ink}' stroke-opacity='${.07 + .12 * sample(i, 5)}' stroke-width='${.55 + 1.5 * sample(i, 6)}'/>`;
  }).join('');
  const foliage = Array.from({ length: 68 }, (_, i) => {
    const x = 101 + 349 * sample(i, 7);
    const y = 194 + 102 * sample(i, 8) - (x - 220) * .105;
    const fill = ['#aab69a','#93a38b','#c6c6a1','#789385'][i % 4];
    return `<ellipse cx='${x}' cy='${y}' rx='${8 + 23 * sample(i, 9)}' ry='${5 + 13 * sample(i, 10)}' fill='${fill}' opacity='${.26 + .32 * sample(i, 11)}'/>`;
  }).join('');
  const stars = Array.from({ length: 99 }, (_, i) => {
    const x = 30 + 1220 * sample(i, 12);
    const y = 20 + 680 * sample(i, 13);
    const edgeWeight = (x < 195 || x > 1095 || y < 57 || y > 620) ? 1 : .48;
    return `<circle cx='${x}' cy='${y}' r='${.55 + 1.05 * sample(i, 14)}' fill='#a7c8e5' opacity='${(.08 + .28 * sample(i, 15)) * edgeWeight}'/>`;
  }).join('');
  return `
    <defs>
      <linearGradient id='${id('plaster')}' x1='0' y1='0' x2='1' y2='.78' gradientUnits='objectBoundingBox'>
        <stop stop-color='#f4e3c7'/><stop offset='.53' stop-color='#ddc3a5'/><stop offset='1' stop-color='#a57962'/>
      </linearGradient>
      <radialGradient id='${id('wallLight')}' cx='.24' cy='.18' r='.72'>
        <stop stop-color='#fff2cb' stop-opacity='.77'/><stop offset='1' stop-color='#fff0bb' stop-opacity='0'/>
      </radialGradient>
      <linearGradient id='${id('sky')}' x2='0' y2='1'>
        <stop stop-color='#8daab2'/><stop offset='.65' stop-color='#d5d9c2'/><stop offset='1' stop-color='#f2dbb3'/>
      </linearGradient>
      <linearGradient id='${id('trim')}' x2='1' y2='1'>
        <stop stop-color='#fff2d7'/><stop offset='.5' stop-color='#e8cfaa'/><stop offset='1' stop-color='#b59170'/>
      </linearGradient>
      <linearGradient id='${id('wood')}' x1='0' y1='1' x2='.96' y2='.03'>
        <stop stop-color='#8d5440'/><stop offset='.45' stop-color='#bb8058'/><stop offset='.78' stop-color='#c69164'/><stop offset='1' stop-color='#ac7654'/>
      </linearGradient>
      <linearGradient id='${id('apron')}' x2='.3' y2='1'>
        <stop stop-color='#9b6248'/><stop offset='.54' stop-color='#6d3b2c'/><stop offset='1' stop-color='#43291e'/>
      </linearGradient>
      <linearGradient id='${id('ray')}' gradientUnits='userSpaceOnUse' x1='304' y1='187' x2='962' y2='386'>
        <stop stop-color='#fff6d5' stop-opacity='.44'/><stop offset='.46' stop-color='#ffeaba' stop-opacity='.26'/><stop offset='1' stop-color='#ffda93' stop-opacity='.12'/>
      </linearGradient>
      <linearGradient id='${id('gold')}' x1='.04' y1='.15' x2='.9' y2='.73'>
        <stop stop-color='#fff5c8'/><stop offset='.54' stop-color='#ffe5a6'/><stop offset='1' stop-color='#ffc96d'/>
      </linearGradient>
      <linearGradient id='${id('ceramic')}' x1='0' y1='0' x2='1' y2='.2'>
        <stop stop-color='#9a705b'/><stop offset='.22' stop-color='#d9b499'/><stop offset='.5' stop-color='#f3d7b6'/><stop offset='1' stop-color='#ae8064'/>
      </linearGradient>
      <radialGradient id='${id('navy')}' cx='.55' cy='.48' r='.72'>
        <stop stop-color='#192e49'/><stop offset='.59' stop-color='#101d32'/><stop offset='1' stop-color='#080f20'/>
      </radialGradient>
      <radialGradient id='${id('solar')}' cx='.64' cy='.38' r='.68'>
        <stop stop-color='#ffe2a5'/><stop offset='.52' stop-color='#da9a52'/><stop offset='.84' stop-color='#a9542d'/><stop offset='1' stop-color='#6c2c23'/>
      </radialGradient>
      <radialGradient id='${id('sunHalo')}'>
        <stop offset='.53' stop-color='#db8e47' stop-opacity='.33'/><stop offset='.67' stop-color='#db8e47' stop-opacity='.19'/><stop offset='1' stop-color='#db8e47' stop-opacity='0'/>
      </radialGradient>
      <radialGradient id='${id('ocean')}' cx='.25' cy='.3' r='.82'>
        <stop stop-color='#8bc3db'/><stop offset='.42' stop-color='#467fae'/><stop offset='.76' stop-color='#235581'/><stop offset='1' stop-color='#142742'/>
      </radialGradient>
      <linearGradient id='${id('terminator')}' x1='.16' y1='.24' x2='.95' y2='.7'>
        <stop offset='.35' stop-color='#08142b' stop-opacity='0'/><stop offset='1' stop-color='#080f22' stop-opacity='.86'/>
      </linearGradient>
      <radialGradient id='${id('contact')}'>
        <stop stop-color='#ffe5a8' stop-opacity='.9'/><stop offset='.32' stop-color='#ffcd76' stop-opacity='.45'/><stop offset='1' stop-color='#ffac54' stop-opacity='0'/>
      </radialGradient>
      <clipPath id='${id('glassClip')}'><rect x='111' y='74' width='322' height='203' rx='1'/></clipPath>
      <clipPath id='${id('deskClip')}'><path d='${DESK}'/></clipPath>
      <clipPath id='${id('solarClip')}'><circle cx='246' cy='380' r='74'/></clipPath>
      <clipPath id='${id('earthClip')}'><circle cx='990' cy='380' r='60'/></clipPath>
      <filter id='${id('soft')}' x='-.5' y='-.6' width='2' height='2.2'><feGaussianBlur stdDeviation='5'/></filter>
      <filter id='${id('wide')}' x='-.7' y='-.7' width='2.4' height='2.4'><feGaussianBlur stdDeviation='13'/></filter>
    </defs>
    <g data-node='room'>
      <rect width='1280' height='720' fill='${paint('plaster')}'/>
      <rect width='1280' height='555' fill='${paint('wallLight')}'/>
      <path d='M1084 0 L1280 0 V447 L1029 475 Z' fill='#634339' opacity='.095'/>
      <path d='M0 450 L1280 282 V322 L0 503 Z' fill='#714735' opacity='.23' filter='${paint('wide')}'/>
      <rect x='94' y='62' width='365' height='240' rx='6' fill='#604432' opacity='.44' filter='${paint('wide')}'/>
      <rect x='91' y='54' width='360' height='244' rx='3' fill='${paint('trim')}' stroke='#a58569' stroke-width='2'/>
      <rect x='104' y='67' width='336' height='217' fill='#8b6d57'/>
      <g clip-path='${paint('glassClip')}'>
        <rect x='111' y='74' width='322' height='203' fill='${paint('sky')}'/>
        <path d='M90 117 Q162 99 208 119 T391 114 T469 123 M70 152 Q170 140 242 150 T486 139' fill='none' stroke='#f9ead0' stroke-opacity='.56' stroke-width='13' filter='${paint('soft')}'/>
        <path d='M86 229 Q149 180 214 211 T335 198 Q394 175 456 198 V283 H86 Z' fill='#a1ac92'/>
        ${foliage}
        <path d='M110 75 H435 L250 173 H111 Z' fill='#f7f6dc' opacity='.095'/>
      </g>
      <path d='M272 71 V280 M109 174 H436' stroke='#96795d' stroke-width='15'/>
      <path d='M268 71 V278 M109 170 H436' stroke='#f1dabb' stroke-width='11'/>
      <path d='M263 75 V272 M113 165 H432' stroke='#fff2d8' stroke-width='1.5' opacity='.75'/>
      <path d='M90 282 H449 L473 295 H71 Z' fill='#f1d9b5'/>
      <path d='M71 295 H473 V304 H71 Z' fill='#ac886d'/>
      <path d='${DESK}' fill='${paint('wood')}'/>
      <g fill='none' clip-path='${paint('deskClip')}'>
        <path d='M-40 522 L1300 377 M-30 595 L1300 475' stroke='#6d422f' opacity='.36' stroke-width='2'/>
        <path d='M-40 525 L1300 380 M-30 598 L1300 478' stroke='#ffd099' opacity='.29'/>
        ${grain}
      </g>
      <path d='M0 662 L1280 571 V720 H0 Z' fill='${paint('apron')}'/>
      <path d='M0 662 L1280 571 V583 L0 678 Z' fill='#d29768' opacity='.62'/>
      <path d='M0 664 L1280 573' stroke='#f7c691' stroke-opacity='.53' stroke-width='2'/>
      <path d='M0 692 L1280 592' stroke='#452b22' stroke-opacity='.34' stroke-width='3'/>
      <g fill='${paint('ray')}'>
        <path d='M116 79 L427 79 L1064 410 L882 410 Z' opacity='.55' filter='${paint('wide')}'/>
        <path d='M110 177 L259 177 L978 351 L800 351 Z M278 177 L434 177 L1064 409 L886 409 Z' filter='${paint('soft')}'/>
        <path d='M113 80 L426 80 L1064 409 L886 409 Z' opacity='.28'/>
      </g>
      <g>
        <path d='M138 541 L309 521 L395 552 L219 578 Z' fill='#543324' opacity='.42' filter='${paint('soft')}'/>
        <path d='M140 526 L312 507 L387 540 L212 565 L140 540 Z' fill='#6b5040'/>
        <path d='M144 528 L212 553 L382 532 L382 542 L212 563 L144 538 Z' fill='#ead2ac'/>
        <path d='M135 522 L306 502 L389 533 L211 556 Z' fill='#879180' stroke='#5f6c5e' stroke-width='2'/>
        <path d='M152 524 L308 506 L372 532 L214 552 Z' fill='none' stroke='#bac1a2' opacity='.63'/>
        <ellipse cx='465' cy='477' rx='62' ry='13' fill='#624031' opacity='.48' filter='${paint('soft')}'/>
        <path d='M465 430 C496 414 516 439 497 452 Q482 467 465 463' fill='none' stroke='#9f745e' stroke-width='11'/>
        <path d='M465 427 C497 412 510 434 495 447 Q484 458 472 457' fill='none' stroke='#e3bb9a' stroke-width='6'/>
        <path d='M397 422 L404 465 C411 486 473 487 479 464 L486 422 Z' fill='${paint('ceramic')}'/>
        <ellipse cx='441.5' cy='422' rx='44.5' ry='13' fill='#f1d9b8'/>
        <ellipse cx='441.5' cy='423' rx='39' ry='9' fill='#714c3d'/>
        <path d='M410 425 Q441 417 473 425 Q447 438 410 425 Z' fill='#9e6a44'/>
        <path d='M410 440 Q410 459 417 468' fill='none' stroke='#fbe3bb' stroke-opacity='.51' stroke-width='2.5'/>
      </g>
    </g>
    <g data-node='diagram' opacity='0'>
      <rect width='1280' height='720' fill='${paint('navy')}'/>
      ${stars}
      <g fill='none' stroke='#597795'>
        <path d='M112 380 H1168' opacity='.15'/>
        <path d='M${SOURCE} ${AXIS} H${RECEIVER}' stroke='#8da9c5' stroke-width='1.5' opacity='.65'/>
        <path d='M442 374 V386 M564 374 V386 M686 374 V386 M808 374 V386' opacity='.44'/>
        <path d='M603 231 V243 H647 V231' opacity='.42'/>
      </g>
      <circle cx='246' cy='380' r='112' fill='${paint('sunHalo')}'/>
      <circle cx='246' cy='380' r='74' fill='${paint('solar')}' stroke='#e4ab68' stroke-width='1.2'/>
      <g clip-path='${paint('solarClip')}' fill='none' stroke-linecap='round'>
        <path d='M173 390 Q202 345 242 351 T321 321 M184 421 Q216 369 254 382 T325 350 M193 447 Q222 412 248 422 T323 386' stroke='#ffd496' stroke-width='7' opacity='.19' filter='${paint('soft')}'/>
        <path d='M174 386 Q218 345 242 356 T306 341 M190 421 Q221 383 253 395 T318 366 M205 437 Q224 417 256 427 T319 390 M191 347 Q218 322 263 330' stroke='#fff0bd' opacity='.25' stroke-width='1.8'/>
        <path d='M199 399 Q229 375 254 382 M244 345 Q266 354 294 341 M265 424 Q290 418 312 394' stroke='#98462b' opacity='.32' stroke-width='4'/>
      </g>
      <circle cx='990' cy='380' r='63' fill='none' stroke='#82bde2' opacity='.26' stroke-width='2'/>
      <circle cx='990' cy='380' r='60' fill='${paint('ocean')}'/>
      <g clip-path='${paint('earthClip')}'>
        <path d='M952 332 L973 323 L994 327 L1004 338 L1022 342 L1027 355 L1014 365 L1000 360 L992 369 L978 367 L973 375 L961 371 L957 357 L942 350 Z M978 372 L1003 367 L1014 377 L1011 390 L999 406 L994 418 L982 419 L974 405 L966 399 L967 383 Z M1016 371 L1030 363 L1049 369 L1055 386 L1041 392 L1033 382 L1025 385 Z M1024 409 L1038 406 L1045 416 L1035 425 L1020 423 Z' fill='#8eb7a2' opacity='.84'/>
        <path d='M943 362 Q963 344 986 349 T1022 338 M938 382 Q959 365 981 371 M988 394 Q1008 385 1038 392 M952 412 Q981 393 997 404 T1041 406 M960 430 Q979 421 1005 425' fill='none' stroke='#e2f4f9' stroke-width='4' stroke-linecap='round' opacity='.42' filter='${paint('soft')}'/>
        <path d='M950 359 Q972 346 984 352 M992 397 Q1016 388 1034 395 M957 414 Q977 401 988 405' fill='none' stroke='#e4f2f7' stroke-width='2' stroke-linecap='round' opacity='.42'/>
        <circle cx='990' cy='380' r='60' fill='${paint('terminator')}'/>
      </g>
      <path d='M990 320 A60 60 0 0 0 966 435' fill='none' stroke='#b3ddef' stroke-width='1.3' opacity='.68'/>
      <circle data-node='sourceFocus' cx='${SOURCE}' cy='${AXIS}' r='16' fill='none' stroke='#c7dae8' stroke-width='1.7' opacity='0'/>
      <circle data-node='receiverRing' cx='${RECEIVER}' cy='${AXIS}' r='13' fill='none' stroke='#bed8e8' stroke-width='1.8'/>
    </g>
    <g data-node='lightClip'>
      <g data-node='light'>
        <circle data-node='contact' r='44' fill='${paint('contact')}' opacity='0'/>
        <path data-node='lightHalo' fill='${paint('gold')}' filter='${paint('soft')}'/>
        <path data-node='lightCore' fill='${paint('gold')}'/>
      </g>
    </g>
    <g data-node='type' fill='#edf5fb' font-family='system-ui, Noto Sans CJK SC, Microsoft YaHei, sans-serif' style='font-variant-numeric:tabular-nums' opacity='0'>
      <g data-node='distance' text-anchor='end'>
        <text x='582' y='124' font-size='24' fill='#a9c4dd' letter-spacing='2'>日地平均距离</text>
        <text x='582' y='184' font-size='48' font-weight='600'>约 1.5 亿公里</text>
      </g>
      <text data-node='operator' x='631' y='184' text-anchor='middle' font-size='47' fill='#bed3e4'>÷</text>
      <g data-node='speed'>
        <text x='680' y='124' font-size='24' fill='#a9c4dd' letter-spacing='2'>光速</text>
        <text x='680' y='184' font-size='48' font-weight='600'>约 30 万公里/秒</text>
      </g>
      <g font-size='32' text-anchor='middle'>
        <text x='246' y='509'>太阳</text><text x='1009' y='485'>地球</text>
      </g>
      <text x='640' y='657' text-anchor='middle' font-size='22' fill='#a1b6cd' letter-spacing='2'>传播示意 · 尺寸和距离未按比例</text>
      <g data-node='timer' text-anchor='middle' opacity='0'>
        <path d='M0 12 V34' stroke='#aec0d3' stroke-opacity='.65'/>
        <text data-node='seconds' x='0' y='70' font-size='33' fill='#fff0c8' font-weight='600'/>
      </g>
      <g data-node='result' text-anchor='middle' opacity='0'>
        <path d='M930 404 V449 H830' fill='none' stroke='#cfb685' stroke-width='1.3' opacity='.66'/>
        <text x='830' y='515' font-size='43' fill='#fff0cb'>约 500 秒</text>
        <text x='830' y='582' font-size='58' font-weight='650' fill='#ffe2a2'>≈ 8 分 20 秒</text>
      </g>
    </g>`;
}

export async function mount(root, context) {
  await dispose();
  const doc = root.ownerDocument;
  const svg = doc.createElementNS(SVG, 'svg');
  const prefix = context.namespace + '-sunlight';
  svg.setAttribute('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', '窗边的阳光与日地光行时间');
  svg.setAttribute('lang', 'zh-CN');
  svg.style.display = 'block';
  svg.innerHTML = artwork(prefix);
  root.appendChild(svg);
  const nodes = Object.fromEntries(Array.from(svg.querySelectorAll('[data-node]'), (node) => [node.getAttribute('data-node'), node]));
  view = { svg, nodes, deskClip: `url(#${prefix}-deskClip)` };
  if (doc.fonts) await doc.fonts.ready;
  await renderAt(context);
}

export async function renderAt(context) {
  if (!view) return;
  const { nodes, deskClip } = view;
  const f = Math.max(0, Math.min(335, context.global_frame - context.start_frame));
  const entry = ease(f, 37, 59);
  const returning = ease(f, CUE.returnStart, CUE.returnEnd);
  const diagram = entry * (1 - returning);
  const spread = 1 - ease(f, 38, 58) + ease(f, 308, CUE.returnEnd);
  const focus = ease(f, 59, 70) * (1 - ease(f, 74, 82));

  // Mask the receiving core out before introducing it at the Sun. Only the
  // timed leg assigns a moving position to a visible core.
  const p = clamp((f - CUE.launch) / (CUE.arrive - CUE.launch));
  const arrived = f >= CUE.arrive;
  const x = f < 67 ? RECEIVER : mix(SOURCE, RECEIVER, p);
  const visibility = f < 67 ? 1 - ease(f, 61, 66) : ease(f, 68, 73);
  const seconds = arrived ? 500 : Math.min(499, Math.floor(500 * p));
  const hitGlow = arrived ? (.26 + .74 * (1 - ease(f, CUE.arrive, CUE.arrive + 20))) * (1 - ease(f, 305, 314)) : 0;
  const opacity = (name, value) => nodes[name].setAttribute('opacity', String(value));

  opacity('diagram', diagram);
  opacity('type', diagram);
  opacity('sourceFocus', focus * .92);
  opacity('receiverRing', (.5 + .5 * (1 - ease(f, 59, 72))) * (1 - ease(f, 303, 312)));
  opacity('distance', ease(f, 73, 82));
  opacity('operator', ease(f, 131, 140));
  opacity('speed', ease(f, 154, 163));
  opacity('timer', f >= CUE.launch && !arrived ? 1 : 0);
  nodes.timer.setAttribute('transform', `translate(${x} ${AXIS})`);
  nodes.seconds.textContent = `用时 ${seconds} 秒`;
  opacity('result', arrived ? 1 - ease(f, CUE.resultFade, 311) : 0);

  nodes.light.setAttribute('transform', `translate(${x} ${AXIS})`);
  nodes.lightClip.setAttribute('clip-path', spread > 0 ? deskClip : 'none');
  opacity('light', visibility);
  opacity('contact', hitGlow);
  const outline = lightShape(spread);
  nodes.lightHalo.setAttribute('d', outline);
  nodes.lightCore.setAttribute('d', outline);
  opacity('lightHalo', mix(.96, .83, spread));
  opacity('lightCore', mix(1, .78, spread));
}

export async function dispose() {
  if (view) view.svg.remove();
  view = undefined;
}
