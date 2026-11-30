import { element as svg, gradient, seeded } from './diagram.mjs';

const PALM = `M 1226 469
  C 1183 469 1137 461 1100 446
  C 1069 435 1031 429 999 420
  C 970 412 953 403 929 392 L 875 370
  C 862 364 859 357 863 351 C 868 345 881 347 893 350 L 944 366
  C 925 353 903 344 879 333 L 830 309
  C 818 302 813 294 819 287 C 825 280 836 283 850 288 L 906 308 L 953 331
  C 935 314 904 301 885 289 L 844 265
  C 833 258 832 250 838 245 C 845 239 857 243 868 248 L 916 270
  C 944 282 963 297 984 310
  C 975 298 960 283 944 270 L 908 242
  C 899 235 898 227 904 224 C 911 220 921 225 932 231
  L 971 255 C 993 268 1011 291 1028 309 C 1039 320 1055 326 1067 323
  C 1080 319 1079 302 1074 289 C 1068 276 1064 267 1070 261
  C 1077 254 1086 262 1093 271 C 1107 289 1108 307 1122 326
  C 1137 347 1144 367 1159 376 C 1181 389 1211 391 1245 399 Z`;

function path(parent, d, fill, attributes = {}) {
  return svg(parent, 'path', { d, fill, ...attributes });
}

function clip(defs, id, shape, geometry) {
  const region = svg(defs, 'clipPath', { id, clipPathUnits: 'userSpaceOnUse' });
  svg(region, shape, geometry);
  return `url(#${id})`;
}

function roomPaints(defs, prefix) {
  const palette = {};
  function paint(key, kind, geometry, stops) {
    const id = `${prefix}_room_${key}`;
    gradient(defs, kind, id, geometry, stops);
    palette[key] = `url(#${id})`;
  }
  paint('wall', 'linearGradient', { x1: '7%', y1: '16%', x2: '100%', y2: '93%' }, [
    [0, '#faf4e7'], [0.58, '#f0e8d7'], [1, '#d6cdb5']
  ]);
  paint('glass', 'linearGradient', { x1: '18%', y1: '0%', x2: '80%', y2: '100%' }, [
    [0, '#eef4db'], [0.5, '#d9e7cd'], [1, '#b4cbb0']
  ]);
  paint('daylight', 'linearGradient', { x1: '0%', y1: '0%', x2: '90%', y2: '88%' }, [
    [0, '#fffdf4', 0.86], [0.54, '#fff3cf', 0.41], [1, '#fff3cf', 0]
  ]);
  paint('skin', 'linearGradient', { x1: '20%', y1: '4%', x2: '76%', y2: '100%' }, [
    [0, '#f2ca9e'], [0.45, '#eab48c'], [0.72, '#d28e72'], [1, '#b66d60']
  ]);
  paint('pool', 'radialGradient', {}, [
    [0, '#fff1b7', 0.96], [0.4, '#ffe6a8', 0.8], [0.74, '#ffcc87', 0.39], [1, '#ffbf79', 0]
  ]);
  paint('cloth', 'linearGradient', { x1: '12%', y1: '12%', x2: '75%', y2: '96%' }, [
    [0, '#91a28a'], [0.45, '#647c6a'], [1, '#3f5c55']
  ]);
  paint('leaf', 'linearGradient', { x1: '7%', y1: '8%', x2: '84%', y2: '88%' }, [
    [0, '#aec28a'], [0.42, '#75965f'], [1, '#476f52']
  ]);
  paint('leafGold', 'linearGradient', { x1: '0%', y1: '12%', x2: '100%', y2: '89%' }, [
    [0, '#fff0ab'], [0.57, '#e8d795', 0.82], [1, '#c9c37b', 0.19]
  ]);
  return palette;
}

function makeWindow(parent, defs, prefix, colors) {
  const window = svg(parent, 'g', { 'data-object': 'window_frame' });
  path(window, 'M 708 62 H 1218 V 573 H 674 L 692 533 Z', '#a28c71', { opacity: 0.13 });
  svg(window, 'rect', { x: 702, y: 43, width: 524, height: 505, fill: '#cabda4' });
  svg(window, 'rect', { x: 714, y: 54, width: 512, height: 484, fill: '#fbf6e5' });
  const pane = { x: 738, y: 77, width: 462, height: 435 };
  const exterior = svg(window, 'g', { 'clip-path': clip(defs, `${prefix}_glassClip`, 'rect', pane) });
  svg(exterior, 'rect', { ...pane, fill: colors.glass });
  path(exterior, 'M 709 348 Q 766 280 825 314 Q 858 260 919 291 Q 967 250 1023 286 Q 1102 219 1220 265 V 527 H 709 Z', '#bad1ab');
  path(exterior, 'M 709 420 Q 763 357 827 389 Q 864 324 936 371 Q 993 311 1075 363 Q 1131 312 1220 343 V 536 H 709 Z', '#a9c09a');
  path(exterior, 'M 747 525 C 823 459 871 465 932 480 C 1001 394 1071 459 1109 418 Q 1172 404 1210 441 V 531 Z', '#91ae8d');
  const stipple = seeded(23109);
  for (let i = 0; i < 63; i++) {
    const x = 742 + 449 * stipple();
    const y = 382 + 127 * stipple();
    const radius = 1 + 3.1 * stipple();
    svg(exterior, 'circle', { cx: x, cy: y, r: radius, fill: '#eff0cb', opacity: 0.13 + 0.19 * stipple() });
  }
  path(exterior, 'M 721 91 L 775 68 H 825 L 1213 310 V 359 Z', colors.daylight);
  path(exterior, 'M 741 130 L 1208 400 V 442 L 735 170 Z', colors.daylight, { opacity: 0.64 });
  svg(window, 'rect', { ...pane, fill: 'none', stroke: '#c0bb9f', 'stroke-width': 2 });
  path(window, 'M 955 76 H 970 V 513 H 955 Z M 737 180 H 1201 V 193 H 737 Z', '#f5f0dc');
  path(window, 'M 968 77 V 512 M 738 192 H 1200', 'none', { stroke: '#c4bea5', 'stroke-width': 2 });
  path(window, 'M 695 526 H 1238 L 1266 551 H 668 Z', '#f7edda');
  path(window, 'M 668 551 H 1266 V 562 H 668 Z', '#d8c6ac');
  path(window, 'M 668 551 H 1266', 'none', { stroke: '#fff8e9', 'stroke-width': 2 });
}

function makePlant(parent, colors) {
  const plant = svg(parent, 'g');
  path(plant, 'M 1199 490 Q 1171 366 1159 288 Q 1156 249 1169 209', 'none', { stroke: '#5e7959', 'stroke-width': 4, 'stroke-linecap': 'round' });
  path(plant, 'M 1192 459 Q 1215 337 1246 298 M 1179 403 Q 1148 360 1124 350', 'none', { stroke: '#658262', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  path(plant, 'M 1164 240 C 1158 207 1177 178 1200 172 C 1196 196 1189 224 1164 240 Z', colors.leaf);
  path(plant, 'M 1219 331 C 1217 304 1241 276 1264 266 C 1259 299 1241 324 1219 331 Z', colors.leaf);
  path(plant, 'M 1177 399 C 1149 398 1121 377 1110 344 C 1143 352 1170 369 1177 399 Z', colors.leaf);
  path(plant, 'M 1164 239 Q 1175 210 1196 177 M 1222 326 Q 1235 302 1259 272', 'none', { stroke: '#b5c796', opacity: 0.66, 'stroke-width': 1.6 });
  const leaf = svg(plant, 'g', { 'data-object': 'window_leaf' });
  path(leaf, 'M 1159 288 C 1133 285 1091 283 1062 226 C 1107 231 1144 246 1159 288 Z', '#527752');
  path(leaf, 'M 1159 288 C 1133 285 1091 283 1062 226 C 1107 231 1144 246 1159 288 Z', colors.leaf);
  path(leaf, 'M 1067 231 Q 1118 251 1159 288 M 1129 267 Q 1108 266 1095 261 M 1113 254 Q 1105 242 1097 240 M 1143 275 Q 1135 260 1129 256', 'none', { stroke: '#c9d3a1', opacity: 0.72, 'stroke-width': 1.65, 'stroke-linecap': 'round' });
  const leafGold = path(leaf, 'M 1062 226 C 1107 231 1144 246 1159 288 C 1140 255 1104 239 1068 233 Z', colors.leafGold);
  svg(plant, 'ellipse', { cx: 1207, cy: 532, rx: 58, ry: 8, fill: '#7d705b', opacity: 0.14 });
  path(plant, 'M 1164 471 H 1248 L 1236 523 Q 1207 536 1177 523 Z', '#c2947b');
  path(plant, 'M 1164 471 H 1190 L 1199 529 Q 1185 528 1177 523 Z', '#deb99c');
  svg(plant, 'ellipse', { cx: 1206, cy: 471, rx: 43, ry: 9, fill: '#e0b79b' });
  svg(plant, 'ellipse', { cx: 1206, cy: 471, rx: 35, ry: 5, fill: '#836c56' });
  return { leaf, leafGold };
}

function makeHand(parent, defs, prefix, colors) {
  const hand = svg(parent, 'g', { 'data-object': 'palm' });
  path(hand, PALM, '#c9896c');
  const skin = svg(hand, 'g', { 'clip-path': clip(defs, `${prefix}_palmClip`, 'path', { d: PALM }) });
  path(skin, PALM, colors.skin);
  path(skin, 'M 811 263 C 900 296 947 347 1004 355 C 1049 361 1078 347 1087 324 C 1110 359 1090 409 1068 420 C 1019 416 948 391 911 364 Z', '#f5bb90', { opacity: 0.57 });
  path(skin, 'M 921 385 C 981 395 1030 424 1097 415 C 1140 409 1162 425 1231 433 L 1235 488 H 950 Z', '#b97062', { opacity: 0.43 });
  const palmLight = svg(skin, 'g');
  const palmPool = svg(palmLight, 'ellipse', { cx: 1042, cy: 364, rx: 77, ry: 45, transform: 'rotate(19 1042 364)', fill: colors.pool });
  const creases = [
    ['M 976 341 C 996 348 1015 356 1039 355 C 1065 354 1092 344 1106 356', 2.4, 0.58],
    ['M 1010 394 C 1043 391 1060 397 1085 408', 2.1, 0.46],
    ['M 1079 331 C 1060 355 1070 386 1096 403', 2.1, 0.54],
    ['M 949 369 C 967 375 986 382 995 392', 1.5, 0.37],
    ['M 953 331 Q 963 341 962 352 M 983 312 Q 993 323 991 333', 1.6, 0.46],
    ['M 866 272 Q 865 281 872 287 M 886 307 Q 883 316 889 323 M 909 355 Q 909 363 913 367', 1.4, 0.38],
    ['M 929 251 Q 928 258 935 264 M 1079 278 Q 1090 280 1094 289', 1.4, 0.34]
  ];
  for (const [d, width, opacity] of creases) {
    path(skin, d, 'none', { stroke: '#9e6154', 'stroke-width': width, opacity, 'stroke-linecap': 'round' });
  }
  path(skin, 'M 910 225 C 935 236 960 257 982 273 M 842 245 Q 874 251 904 270 M 981 335 C 1012 351 1040 353 1068 341', 'none', { stroke: '#ffe5b9', 'stroke-width': 2, opacity: 0.79, 'stroke-linecap': 'round' });
  path(hand, PALM, 'none', { stroke: '#ac745f', 'stroke-width': 1.5, 'stroke-opacity': 0.68, 'stroke-linejoin': 'round' });
  const sleeve = svg(hand, 'g', { 'data-object': 'sleeve' });
  path(sleeve, 'M 1172 379 Q 1211 368 1238 381 L 1310 407 V 611 L 1225 539 Q 1192 509 1153 482 Q 1167 435 1172 379 Z', '#4c6658');
  path(sleeve, 'M 1172 379 Q 1211 368 1238 381 L 1310 407 V 611 L 1225 539 Q 1192 509 1153 482 Q 1167 435 1172 379 Z', colors.cloth);
  path(sleeve, 'M 1198 377 Q 1196 437 1175 499 L 1153 482 Q 1167 431 1172 379 Z', '#92a48e');
  path(sleeve, 'M 1185 380 Q 1183 432 1163 485 M 1194 379 Q 1192 437 1173 494 M 1210 385 Q 1208 454 1187 506', 'none', { stroke: '#dae0be', 'stroke-width': 1.4, opacity: 0.58 });
  path(sleeve, 'M 1206 461 Q 1246 465 1293 501 M 1197 487 Q 1231 502 1261 532', 'none', { stroke: '#3e5b50', 'stroke-width': 2, opacity: 0.48 });
  return { hand, palmLight, palmPool };
}

export function buildRoom(art, defs, prefix) {
  const group = svg(art, 'g', { display: 'none' });
  const colors = roomPaints(defs, prefix);
  const wall = svg(group, 'g', { 'data-object': 'window_backdrop' });
  svg(wall, 'rect', { width: 1280, height: 720, fill: colors.wall });
  path(wall, 'M 0 2 H 276 L 758 300 L 729 433 L 0 93 Z', colors.daylight, { opacity: 0.56 });
  path(wall, 'M 675 562 H 1265 L 1280 632 V 720 H 829 Z', '#aa977e', { opacity: 0.09 });
  makeWindow(group, defs, prefix, colors);
  const plant = makePlant(group, colors);
  const hand = makeHand(group, defs, prefix, colors);
  return { group, ...plant, ...hand };
}
