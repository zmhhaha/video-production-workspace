import { add, paint, NS } from './svg.mjs';

function rect(parent, x, y, width, height, fill) {
  return add(parent, 'rect', { x, y, width, height, fill });
}

function path(parent, d, fill, extra = {}) {
  return add(parent, 'path', { d, fill, ...extra });
}

function drawWindow(parent, defs) {
  const window = add(parent, 'g', { 'data-object': 'window_frame' });
  const daylight = paint(defs, 'linearGradient', 'pane', { x1: '.17', y1: '0', x2: '.78', y2: '1' }, [
    [0, '#fbf8dc'], [.51, '#e6f0db'], [1, '#c3d6b4']
  ]);
  const clip = add(defs, 'clipPath', { id: `${NS}-pane-cut` });
  rect(clip, 0, 0, 574, 330, '#fff');
  const view = add(window, 'g', { 'clip-path': `url(#${NS}-pane-cut)` });
  rect(view, 0, 0, 574, 330, daylight);
  path(view, 'M0 232 Q69 193 137 210 T264 190 Q324 169 389 189 Q491 223 578 175 V337 H0 Z', '#cbdcbf');
  path(view, 'M0 281 Q86 244 175 268 Q233 285 311 244 Q386 212 475 257 Q523 278 578 252 V336 H0 Z', '#abc6a6');
  path(view, 'M0 317 C74 284 175 296 247 316 C323 333 401 272 476 285 C520 291 552 303 579 296 V336 H0 Z', '#92b398');
  path(view, 'M66 0 H152 L76 330 H0 Z M438 0 H459 L368 330 H347 Z', '#fffdf0', { opacity: .24 });

  // The reveal, mullion and sill establish room scale with opaque overlaps.
  path(window, 'M573 0 H618 V362 L573 330 Z', '#d3cdb7');
  rect(window, 573, 0, 17, 332, '#fff8e7');
  rect(window, 587, 0, 5, 332, '#eee7d0');
  rect(window, 184, 0, 16, 334, '#7d9c83');
  rect(window, 177, 0, 16, 334, '#fcf5e1');
  rect(window, 180, 0, 4, 334, '#fffdf2');
  path(window, 'M0 330 H575 L623 357 H0 Z', '#fffaed');
  path(window, 'M0 357 H623 V372 H0 Z', '#e7dac1');
  path(window, 'M0 372 H616 L588 390 H0 Z', '#b9ac90', { opacity: .21 });
}

function drawPlant(parent, defs) {
  const plant = add(parent, 'g', { 'data-object': 'window_plant' });
  const greens = paint(defs, 'linearGradient', 'leaves', { x1: 0, y1: 0, x2: '.9', y2: 1 }, [
    [0, '#b7c681'], [.45, '#75996b'], [1, '#3e6a57']
  ]);
  const sideLight = paint(defs, 'linearGradient', 'leaf-edge', { x1: 0, y1: '.15', x2: 1, y2: '.8' }, [
    [0, '#fff1ad'], [.54, '#eadb8d'], [1, '#c5c87e', .17]
  ]);
  const ceramic = paint(defs, 'linearGradient', 'ceramic', { x1: 0, y1: 0, x2: 1, y2: '.1' }, [
    [0, '#e4d6b0'], [.37, '#c2c69f'], [1, '#899e84']
  ]);
  add(plant, 'ellipse', { cx: 667, cy: 626, rx: 97, ry: 12, fill: '#727d62', opacity: .13 });
  add(plant, 'ellipse', { cx: 636, cy: 623, rx: 62, ry: 12, fill: '#9b9e82' });
  add(plant, 'ellipse', { cx: 636, cy: 619, rx: 60, ry: 9, fill: '#ddd7b7' });
  path(plant, 'M577 548 C579 572 584 601 597 617 Q636 630 675 617 C688 601 692 573 695 548 Z', ceramic);
  path(plant, 'M592 564 C595 582 598 600 606 611', 'none', { stroke: '#f9eecb', 'stroke-width': 2, opacity: .65 });
  add(plant, 'ellipse', { cx: 636, cy: 548, rx: 60, ry: 17, fill: '#e3dcb9' });
  add(plant, 'ellipse', { cx: 636, cy: 548, rx: 52, ry: 11, fill: '#625d48' });
  path(plant, 'M637 548 C620 515 646 471 630 428 C623 404 612 385 604 361 M636 501 Q661 467 690 458 M634 450 Q604 447 574 428 M621 406 Q655 382 675 385', 'none', {
    stroke: '#5f7e5a', 'stroke-width': 4, 'stroke-linecap': 'round'
  });

  const leafShapes = [
    { name: 'young', d: 'M675 385 C678 354 711 333 748 343 C727 372 705 395 675 385 Z', vein: 'M675 385 Q708 361 744 345' },
    { name: 'right', d: 'M683 462 C697 429 740 416 782 431 C760 466 718 480 683 462 Z', vein: 'M683 462 Q722 441 775 432' },
    { name: 'left', d: 'M583 433 C555 451 512 431 491 388 C531 386 570 402 583 433 Z', vein: 'M583 433 Q547 406 499 392' },
    { name: 'top', d: 'M607 372 C573 362 546 321 550 271 C584 287 618 324 607 372 Z', vein: 'M607 372 Q578 325 551 275' }
  ];
  let topLeaf;
  const stillClip = add(defs, 'clipPath', { id: `${NS}-leaf-light-still`, clipPathUnits: 'userSpaceOnUse' });
  const topClip = add(defs, 'clipPath', { id: `${NS}-leaf-light-top`, clipPathUnits: 'userSpaceOnUse' });
  for (const leaf of leafShapes) {
    const group = add(plant, 'g', { 'data-leaf': leaf.name });
    path(group, leaf.d, '#5b815e');
    path(group, leaf.d, greens);
    path(group, leaf.vein, 'none', { stroke: '#e5e7af', opacity: .62, 'stroke-width': 1.15 });
    if (leaf.name === 'top') {
      topLeaf = group;
      path(topClip, leaf.d, '#fff');
    } else {
      path(stillClip, leaf.d, '#fff');
    }
  }

  // Keep the compound highlight path for both clips so its gradient has the original bounds.
  const edges = 'M550 270 C544 318 569 358 607 372 C581 355 563 319 550 270 Z M489 387 C510 391 545 397 569 416 C549 396 515 384 489 387 Z M673 384 C697 353 721 342 750 343 C715 336 688 349 673 384 Z M684 462 C711 435 741 427 782 431 C742 420 705 429 684 462 Z';
  const stillLight = add(plant, 'g', { 'clip-path': `url(#${NS}-leaf-light-still)` });
  path(stillLight, edges, sideLight);
  const topLeafLight = add(plant, 'g', { 'clip-path': `url(#${NS}-leaf-light-top)` });
  path(topLeafLight, edges, sideLight);
  return { topLeaf, topLeafLight };
}

function drawHand(parent, defs) {
  const hand = add(parent, 'g', { 'data-object': 'open_palm' });
  const skin = paint(defs, 'linearGradient', 'skin', { x1: '.24', y1: '.12', x2: '.75', y2: '.94' }, [
    [0, '#f9d4a9'], [.43, '#edb38d'], [.78, '#d78d70'], [1, '#bf7762']
  ]);
  const cuff = paint(defs, 'linearGradient', 'woven-cuff', { x1: '.1', y1: 0, x2: '.7', y2: 1 }, [
    [0, '#809f89'], [.4, '#557b6a'], [1, '#365e55']
  ]);
  const outline = [
    'M1280 460 C1219 433 1157 396 1113 367',
    'C1082 346 1071 327 1060 303 C1050 283 1047 256 1031 248',
    'C1018 241 1008 252 1011 267 C1014 280 1023 298 1026 310',
    'C1028 318 1022 321 1014 317 C985 304 930 245 904 224',
    'C890 212 876 218 877 231 C878 244 923 283 967 328',
    'C931 307 885 269 856 250 C839 238 824 245 829 260',
    'C834 274 903 322 947 353 C905 335 865 307 837 293',
    'C822 285 810 293 815 306 C820 319 885 354 926 380',
    'C887 370 860 351 837 344 C821 339 814 350 822 362',
    'C833 376 890 399 928 419 C970 443 1000 455 1049 458',
    'C1124 467 1201 531 1280 569 Z'
  ].join(' ');
  path(hand, outline, '#e5a586');
  const mask = add(defs, 'clipPath', { id: `${NS}-hand-cut` });
  path(mask, outline, '#fff');
  const palmSurface = add(hand, 'g', { 'clip-path': `url(#${NS}-hand-cut)` });
  path(palmSurface, outline, skin);

  const warmthInk = paint(defs, 'radialGradient', 'palm-wash', {}, [
    [0, '#fff2b8', .95], [.43, '#ffe690', .72], [.76, '#ffd681', .30], [1, '#ffd681', 0]
  ]);
  const warmth = add(palmSurface, 'circle', { cx: 0, cy: 0, r: 1, fill: warmthInk, opacity: 0 });
  const creases = add(palmSurface, 'g', { 'stroke-linecap': 'round', fill: 'none' });
  path(creases, 'M1056 311 C1040 332 1047 363 1070 382 C1085 396 1102 403 1115 417', 'none', { stroke: '#b66c53', 'stroke-width': 2, opacity: .38 });
  path(creases, 'M960 373 C982 373 1003 384 1028 389 C1042 392 1053 393 1066 398 M946 397 C968 394 993 408 1017 415', 'none', { stroke: '#a95d4a', 'stroke-width': 1.7, opacity: .35 });
  path(creases, 'M906 253 L912 244 M922 278 L931 270 M874 284 L880 275 M895 310 L904 302 M858 328 L863 319 M872 372 L878 362', 'none', { stroke: '#b97759', 'stroke-width': 1.6, opacity: .35 });
  path(creases, 'M879 232 C902 249 933 281 953 299 M838 254 C873 274 912 305 934 321 M823 301 Q862 319 891 338 M1019 257 C1031 255 1035 280 1041 290', 'none', { stroke: '#fff1ca', 'stroke-width': 3.4, opacity: .63 });

  const sleeve = add(parent, 'g', { 'data-object': 'sleeve' });
  path(sleeve, 'M1172 403 C1148 424 1125 468 1116 488 C1172 517 1232 559 1280 597 V448 Z', '#517767');
  path(sleeve, 'M1172 403 C1148 424 1125 468 1116 488 C1172 517 1232 559 1280 597 V448 Z', cuff);
  path(sleeve, 'M1172 403 C1151 424 1130 460 1116 488 L1134 498 C1151 466 1172 434 1190 410 Z', '#9db19a');
  path(sleeve, 'M1185 409 C1165 433 1147 464 1130 495', 'none', { stroke: '#d9dab5', 'stroke-width': 1.4, opacity: .75 });
  path(sleeve, 'M1191 438 C1225 448 1253 465 1280 473 M1175 466 C1217 483 1247 510 1280 524 M1158 488 C1200 513 1249 546 1280 568', 'none', { stroke: '#c2ceb0', 'stroke-width': 1.6, opacity: .23 });
  return { palmSurface, warmth };
}

export function drawRoom(parent, defs) {
  const wall = paint(defs, 'linearGradient', 'plaster', { x1: '0', y1: '0', x2: '1', y2: '1' }, [
    [0, '#fff9ea'], [.57, '#f5efdd'], [1, '#dce2cb']
  ]);
  const sun = paint(defs, 'linearGradient', 'room-light', { x1: '0', y1: '.1', x2: '1', y2: '.76' }, [
    [0, '#fff4cb', .83], [.66, '#fff4cd', .47], [1, '#fff3cd', 0]
  ]);
  const room = add(parent, 'g', { 'data-object': 'window_room' });
  rect(room, 0, 0, 1280, 720, wall);
  path(room, 'M478 0 H671 L1280 370 V487 Z', sun);
  path(room, 'M519 0 H567 L1248 380 L1215 389 Z', '#fff6d6', { opacity: .42 });
  drawWindow(room, defs);
  path(room, 'M0 641 H1280 V720 H0 Z', '#dedfc8');
  path(room, 'M0 641 H1280 V651 H0 Z', '#faf4df');
  path(room, 'M0 651 H1280 V655 H0 Z', '#cdd1b9');
  const leaves = drawPlant(room, defs);
  const { palmSurface, warmth } = drawHand(room, defs);
  return { palmSurface, warmth, ...leaves };
}
