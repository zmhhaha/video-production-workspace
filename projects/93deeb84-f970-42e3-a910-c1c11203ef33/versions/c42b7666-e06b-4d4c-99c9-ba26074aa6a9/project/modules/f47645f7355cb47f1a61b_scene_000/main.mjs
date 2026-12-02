const SVG = 'http://www.w3.org/2000/svg';
const ID = 'f47645f7355cb47f1a61b_scene_000';
const PALM = { x: 716, y: 382 };
const SUN = { x: 350, y: 382, r: 366 };
const CUT = 78;
const DEPARTURE = 84;
const GOLD = '#ffce65';
const CORE = '#fff2bd';
const NAVY = '#0a1429';

const handOutline = `M -72 604
  C 99 591 223 531 344 473
  C 414 439 459 413 482 371
  C 502 334 509 302 539 269
  C 559 247 587 229 605 234
  C 620 237 621 253 609 269
  C 596 288 578 307 575 323
  C 572 338 583 349 602 348
  C 632 345 661 332 696 319
  C 750 298 787 286 838 274
  L 953 246
  C 978 240 997 244 1001 257
  C 1005 269 992 280 971 286
  L 849 329
  C 904 319 974 306 1025 298
  C 1055 293 1075 299 1077 313
  C 1079 326 1062 337 1037 342
  L 870 380
  C 918 376 971 365 1013 361
  C 1039 358 1054 365 1054 377
  C 1053 389 1037 398 1016 402
  L 864 434
  C 895 434 929 427 955 425
  C 978 423 991 429 991 441
  C 990 452 976 460 960 465
  C 896 482 850 502 800 517
  C 702 552 628 534 543 553
  C 440 588 364 646 268 699
  L 193 755 L -72 755 Z`;

let scene;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ease(frame, first, last) {
  const p = clamp((frame - first) / (last - first), 0, 1);
  return p * p * (3 - 2 * p);
}

function sample(index, salt) {
  const hash = Math.imul(index + 1, 0x9e3779b1) ^ salt;
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

function departureDistance(frame) {
  const elapsed = Math.max(0, frame - DEPARTURE);
  return elapsed < 8 ? elapsed * elapsed / 4 : 4 * (elapsed - 4);
}

export async function mount(root, context) {
  const svg = root.ownerDocument.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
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
      <linearGradient id='${ID}-room' x1='0' x2='1' y1='1' y2='0' gradientUnits='objectBoundingBox'>
        <stop stop-color='#454344'/><stop offset='.57' stop-color='#77716b'/><stop offset='1' stop-color='#a79b88'/>
      </linearGradient>
      <linearGradient id='${ID}-windowFall' x1='0%' x2='84%' y1='100%' y2='0%'>
        <stop stop-color='#d8bea0' stop-opacity='0'/><stop offset='1' stop-color='#f4dbab' stop-opacity='.48'/>
      </linearGradient>
      <linearGradient id='${ID}-arm' x1='140' x2='861' y1='676' y2='268' gradientUnits='userSpaceOnUse'>
        <stop stop-color='#53454a'/><stop offset='.47' stop-color='#886256'/><stop offset='1' stop-color='#ba8970'/>
      </linearGradient>
      <linearGradient id='${ID}-palmPlane' x1='512' x2='738' y1='531' y2='338' gradientUnits='userSpaceOnUse'>
        <stop stop-color='#df9e75' stop-opacity='0'/><stop offset='1' stop-color='#e9ab82' stop-opacity='.35'/>
      </linearGradient>
      <radialGradient id='${ID}-patch'>
        <stop stop-color='#ffdf9e' stop-opacity='.88'/><stop offset='.50' stop-color='#f8c577' stop-opacity='.64'/>
        <stop offset='.84' stop-color='#f6bb68' stop-opacity='.43'/><stop offset='1' stop-color='#ffd78d' stop-opacity='0'/>
      </radialGradient>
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
      <clipPath id='${ID}-handClip'><path d='${handOutline}'/></clipPath>
      <clipPath id='${ID}-sunClip'><circle cx='${SUN.x}' cy='${SUN.y}' r='${SUN.r}'/></clipPath>
    </defs>

    <g data-piece='room'>
      <rect width='1280' height='720' fill='${ref('room')}'/>
      <path d='M 865 0 H 1280 V 530 L 923 553 L 277 720 H 87 Z' fill='${ref('windowFall')}'/>
      <path d='M 1037 0 H 1070 L 491 720 H 441 Z M 0 170 L 1280 72 V 99 L 0 207 Z' fill='#484247' opacity='.17'/>
      <path d='M 0 558 L 1280 486 V 720 H 0 Z' fill='#4f4746' opacity='.22'/>
      <path d='M 0 558 L 1280 486' stroke='#d2b998' stroke-opacity='.21' stroke-width='2'/>
      <path d='${handOutline}' transform='translate(-12 22)' fill='#363237' opacity='.29'/>
      <g data-piece='hand'>
        <path d='${handOutline}' fill='${ref('arm')}'/>
        <g clip-path='${ref('handClip')}'>
          <path d='M 309 558 C 420 500 471 470 509 406 C 537 358 550 314 610 258 C 587 297 573 320 576 340 C 578 363 614 361 657 348 C 723 327 775 299 860 287 L 935 330 C 828 372 794 462 706 498 C 607 542 575 496 478 532 C 426 551 380 568 309 558 Z' fill='${ref('palmPlane')}'/>
          <path d='M 52 660 C 258 601 346 522 505 494 C 602 471 653 499 752 488 C 828 480 919 451 991 442 C 895 491 781 550 679 553 L 540 572 L 256 740 H 0 Z' fill='#5f4650' opacity='.29'/>
          <g data-piece='patch'>
            <ellipse cx='0' cy='0' rx='113' ry='66' transform='rotate(-20)' fill='${ref('patch')}'/>
            <path d='M -76 3 Q -35 -45 45 -39 Q 75 -38 85 -15 Q 79 15 32 35 Q -23 55 -65 37 Q -94 26 -76 3 Z' fill='#ffd28a' opacity='.18'/>
          </g>
          <g fill='none' stroke='#66473f' stroke-linecap='round'>
            <path d='M 535 393 C 578 396 605 424 610 469 M 631 391 C 656 377 686 371 710 371' opacity='.42' stroke-width='3.4'/>
            <path d='M 623 460 C 652 458 681 458 706 448 C 733 438 751 425 777 420 M 816 336 Q 826 347 829 361 M 831 384 Q 837 393 837 404 M 826 437 Q 832 443 832 452' opacity='.37' stroke-width='2.6'/>
          </g>
          <path d='${handOutline}' fill='none' stroke='#f6c29a' stroke-width='3.5' opacity='.33'/>
        </g>
      </g>
    </g>

    <g data-piece='space'>
      <rect width='1280' height='720' fill='${NAVY}'/>
      <g fill='#adc4df'>${stars}</g>
      <circle cx='${SUN.x}' cy='${SUN.y}' r='432' fill='${ref('aura')}'/>
      <circle cx='${SUN.x}' cy='${SUN.y}' r='${SUN.r}' fill='${ref('sun')}'/>
      <g clip-path='${ref('sunClip')}'>
        <path d='M -28 173 C 136 117 279 143 381 123 C 466 106 540 62 617 50 L 655 84 C 510 111 472 163 356 182 C 225 204 112 166 -28 233 Z' fill='#ffd389' opacity='.22'/>
        <path d='M -25 568 C 136 495 218 552 349 521 C 457 495 528 429 695 456 L 691 493 C 547 465 465 532 362 553 C 215 583 155 532 -25 607 Z' fill='#ad5336' opacity='.18'/>
        <path d='M -22 664 C 104 602 229 624 312 603 M 11 592 C 135 549 233 586 355 556 C 458 530 544 469 670 486 M 459 147 C 509 127 560 103 621 91' fill='none' stroke='#ffe0a0' stroke-width='2' opacity='.28'/>
        <circle cx='${SUN.x}' cy='${SUN.y}' r='365' fill='none' stroke='#ffce7e' stroke-width='2' opacity='.85'/>
      </g>
    </g>

    <g data-piece='photon'>
      <rect data-piece='trail' x='0' y='-1.25' width='0' height='2.5' fill='${ref('trail')}'/>
      <circle r='26' fill='${ref('coreGlow')}'/>
      <circle r='8.5' fill='${GOLD}'/>
      <circle r='5.5' fill='${CORE}'/>
    </g>`;

  const pieces = {};
  for (const node of svg.querySelectorAll('[data-piece]')) {
    pieces[node.getAttribute('data-piece')] = node;
  }
  scene = { svg, ...pieces };
  await renderAt(context);
  root.append(svg);
}

export async function renderAt(context) {
  const frame = clamp(context.global_frame - context.start_frame, 0, 120);
  const inSpace = frame >= CUT;
  const distance = departureDistance(frame);
  const patchSettle = ease(frame, 9, 32);
  const edgeLight = ease(frame, 0, 23);
  const photonAlpha = ease(frame, 23, 43);
  const trailLength = Math.min(64, distance);

  scene.room.setAttribute('display', inSpace ? 'none' : 'inline');
  scene.space.setAttribute('display', inSpace ? 'inline' : 'none');
  scene.hand.setAttribute('opacity', 0.68 + 0.32 * edgeLight);
  scene.patch.setAttribute('transform', `translate(${PALM.x + 27 * (1 - patchSettle)} ${PALM.y - 18 * (1 - patchSettle)}) scale(${0.76 + 0.24 * patchSettle})`);
  scene.patch.setAttribute('opacity', patchSettle);

  // One screen-space core is painted over both settings.
  scene.photon.setAttribute('transform', `translate(${PALM.x + distance} ${PALM.y})`);
  scene.photon.setAttribute('opacity', photonAlpha);
  scene.trail.setAttribute('x', -trailLength);
  scene.trail.setAttribute('width', trailLength);
}

export async function dispose() {
  scene?.svg.remove();
  scene = undefined;
}
