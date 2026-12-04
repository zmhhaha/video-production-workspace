// Fixed orthographic translation of the outgoing space view into SVG.
// Keep the editable longitude/latitude contours and the original surface palettes.
const LAND = [
  [[-17,15],[-16,22],[-10,31],[-6,36],[4,37],[12,34],[19,31],[25,32],[32,31],[34,27],[39,16],[44,12],[51,11],[48,5],[42,-2],[40,-12],[35,-18],[34,-25],[29,-32],[20,-35],[16,-29],[12,-18],[12,-7],[9,2],[1,6],[-7,5],[-13,8]],
  [[-10,36],[-9,43],[-2,44],[-5,48],[1,50],[7,54],[10,57],[14,56],[18,59],[24,60],[29,65],[25,69],[18,69],[12,64],[6,62],[5,58],[12,67],[23,71],[36,70],[43,67],[54,69],[60,71],[74,72],[82,73],[93,77],[106,75],[116,73],[133,72],[145,71],[161,69],[177,67],[177,61],[166,59],[158,53],[143,54],[139,47],[132,42],[127,35],[121,32],[121,23],[113,21],[109,18],[107,10],[105,1],[100,5],[97,15],[93,21],[88,22],[85,18],[80,8],[76,9],[72,18],[69,23],[61,25],[57,24],[55,16],[47,12],[43,13],[39,21],[35,28],[35,35],[30,38],[27,41],[23,40],[24,36],[20,38],[17,43],[13,45],[11,43],[15,40],[16,38],[12,38],[8,44],[3,43],[-2,43],[-5,36]],
  [[-10,51],[-10,55],[-6,55],[-6,52]], [[-6,50],[-3,53],[-5,58],[-2,59],[1,53],[1,51]],
  [[-24,64],[-17,66],[-13,65],[-15,63],[-22,63]],
  [[-54,60],[-59,65],[-57,73],[-67,77],[-61,81],[-44,84],[-28,82],[-17,77],[-22,71],[-35,66],[-42,62]],
  [[-167,66],[-151,71],[-135,69],[-128,70],[-113,69],[-96,73],[-82,73],[-74,69],[-65,67],[-62,60],[-59,54],[-53,50],[-57,46],[-66,46],[-70,42],[-75,37],[-80,26],[-82,25],[-85,30],[-92,29],[-97,26],[-98,20],[-93,17],[-87,21],[-86,16],[-82,9],[-78,8],[-78,11],[-84,14],[-91,15],[-98,18],[-106,22],[-111,29],[-116,32],[-123,40],[-124,49],[-132,55],[-142,60],[-154,57],[-162,56],[-158,61]],
  [[-79,8],[-75,11],[-69,12],[-61,10],[-55,6],[-51,3],[-46,-1],[-38,-4],[-34,-8],[-37,-15],[-39,-20],[-45,-24],[-49,-28],[-53,-33],[-58,-38],[-62,-43],[-67,-53],[-73,-52],[-75,-44],[-72,-35],[-71,-27],[-70,-20],[-75,-15],[-79,-8],[-81,-4],[-78,1]],
  [[48,-13],[50,-17],[47,-24],[44,-26],[43,-22],[44,-17]],
  [[99,6],[104,1],[107,-5],[104,-6],[100,-2],[96,4]], [[107,-6],[114,-7],[116,-9],[109,-8]],
  [[110,1],[113,6],[118,7],[119,3],[117,-4],[111,-3]], [[120,18],[123,18],[125,11],[124,6],[121,10]],
  [[131,32],[135,34],[139,38],[141,44],[145,44],[141,36],[137,33]],
  [[112,-22],[115,-16],[122,-18],[129,-14],[136,-12],[138,-17],[142,-17],[143,-11],[148,-19],[153,-27],[151,-34],[146,-39],[139,-36],[135,-33],[126,-34],[117,-35],[114,-31]],
  [[-180,-76],[-150,-74],[-120,-73],[-94,-72],[-73,-68],[-63,-64],[-62,-72],[-39,-75],[-18,-71],[12,-70],[40,-69],[67,-67],[101,-66],[135,-68],[166,-71],[180,-76],[180,-90],[-180,-90]],
];

const OCEAN = [[0, '#517e9f'], [.26, '#2269a0'], [.59, '#185187'], [1, '#437a9c']];
const GROUND = [[0, '#d6e6ea'], [.24, '#83a99f'], [.36, '#a7a985'], [.46, '#c7b183'], [.52, '#78a394'], [.72, '#62968f'], [.9, '#d6e6ea']];
const channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
const palette = stops => stops.map(([position, hex]) => [position, channels(hex)]);
const water = palette(OCEAN);
const ground = palette(GROUND);
const ice = channels('#d7e6e9');
const sunlightLength = Math.hypot(1, .065, .095);

function mix(a, b, t) { return a + (b - a) * t; }
function fract(x) { return x - Math.floor(x); }
function smooth(x) { return x * x * (3 - 2 * x); }
function smoothstep(lo, hi, x) { return smooth(Math.min(1, Math.max(0, (x - lo) / (hi - lo)))); }

function ramp(stops, t) {
  for (let i = 1; i < stops.length; i++) {
    if (t > stops[i][0]) continue;
    const [a, low] = stops[i - 1];
    const [b, high] = stops[i];
    return low.map((value, ch) => mix(value, high[ch], (t - a) / (b - a)));
  }
  return stops[stops.length - 1][1];
}

const coasts = LAND.map(points => ({
  points, west: Math.min(...points.map(p => p[0])), east: Math.max(...points.map(p => p[0])),
  south: Math.min(...points.map(p => p[1])), north: Math.max(...points.map(p => p[1])),
}));

function atlas(lon, lat) {
  const vertical = .5 - lat / 180;
  for (let coast = coasts.length - 1; coast >= 0; coast--) {
    const {points, west, east, south, north} = coasts[coast];
    if (lon < west || lon > east || lat < south || lat > north) continue;
    let inside = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [x0, y0] = points[j];
      const [x1, y1] = points[i];
      if ((y0 > lat) !== (y1 > lat) && lon < mix(x0, x1, (lat - y0) / (y1 - y0))) inside = !inside;
    }
    if (inside) return coast === 5 ? ice : ramp(ground, vertical);
  }
  return ramp(water, vertical);
}

function earthShade(x, y, z) {
  const longitude = 45 + Math.atan2(x, z) * 180 / Math.PI;
  const latitude = Math.asin(Math.max(-1, Math.min(1, y))) * 180 / Math.PI;
  const base = atlas(longitude, latitude);
  const angle = (-x + .065 * y + .095 * z) / sunlightLength;
  const day = smoothstep(-.055, .26, angle);
  const rim = (1 - z) ** 4 * .82;
  const wash = Math.sin(x * 22 + Math.sin(y * 18) * 2 + z * 6) * Math.sin(y * 31 - z * 11);
  const cloud = .09 * smoothstep(.45, .91, wash);
  const litBias = [.025, .058, .092];
  const darkBias = [.019, .032, .065];
  const nightRim = [.06, .12, .23];
  const dayRim = [.24, .62, .92];
  return base.map((color, i) => {
    const lit = (color + cloud) * (.68 + .43 * Math.max(angle, 0)) + litBias[i];
    const dark = (color + cloud) * .15 + darkBias[i];
    return mix(mix(dark, lit, day), mix(nightRim[i], dayRim[i], day), rim);
  });
}

function hash(x, y, z) {
  const px = fract(x * .1913), py = fract(y * .1271), pz = fract(z * .1031);
  const dot = px * (py + 19.19) + py * (pz + 19.19) + pz * (px + 19.19);
  return fract((px + py + dot * 2) * (pz + dot));
}

function field(x, y, z, frequency) {
  x *= frequency; y *= frequency; z *= frequency;
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  const u = smooth(fract(x)), v = smooth(fract(y)), w = smooth(fract(z));
  const lower = mix(mix(hash(i,j,k), hash(i+1,j,k), u), mix(hash(i,j+1,k), hash(i+1,j+1,k), u), v);
  const upper = mix(mix(hash(i,j,k+1), hash(i+1,j,k+1), u), mix(hash(i,j+1,k+1), hash(i+1,j+1,k+1), u), v);
  return mix(lower, upper, w);
}

const solarEdge = [.97, .47, .15];
const solarCenter = [1, .94, .77];
const solarLimb = [1, .68, .30];
const reliefColor = [.055, .20, .28];

function sunShade(x, y, z) {
  const relief = field(x,y,z,7) * .54 + field(x,y,z,36) * .30 + field(x,y,z,95) * .16;
  const center = z ** .46;
  const rim = (1 - z) ** 12 * .85;
  return solarEdge.map((edge, i) => mix(mix(edge, solarCenter[i], center) + reliefColor[i] * (relief - .48), solarLimb[i], rim));
}

// Sample the inherited shader recipes once on the static camera plane.
// Merge each horizontal run of equal paint into one vector subpath.
function disc(id, cx, cy, radius, shade) {
  const pitch = 2;
  const colors = new Map();
  const right = cx + radius;
  for (let y = cy - radius; y < cy + radius; y += pitch) {
    let paint = '';
    let runStart = cx - radius;
    for (let x = cx - radius; x <= right; x += pitch) {
      let nextPaint = '';
      const nx = (x + pitch / 2 - cx) / radius;
      const ny = (cy - y - pitch / 2) / radius;
      const distance = Math.hypot(nx, ny);
      if (x < right && distance <= 1 + Math.SQRT2 / radius) {
        const scale = Math.max(1, distance);
        const nz = Math.sqrt(Math.max(0, 1 - distance * distance));
        const rgb = shade(nx / scale, ny / scale, nz).map(channel => Math.max(0, Math.min(255, 4 * Math.round(channel * 255 / 4))));
        nextPaint = `rgb(${rgb.join(',')})`;
      }
      if (paint === nextPaint) continue;
      if (paint) {
        if (!colors.has(paint)) colors.set(paint, []);
        const width = x - runStart;
        colors.get(paint).push(`M${runStart} ${y}h${width}v${pitch}h${-width}z`);
      }
      paint = nextPaint;
      runStart = x;
    }
  }
  const paths = Array.from(colors, ([paint, runs]) => `<path fill='${paint}' d='${runs.join('')}'/>`).join('');
  return `<defs><clipPath id='${id}'><circle cx='${cx}' cy='${cy}' r='${radius}'/></clipPath></defs>
    <g clip-path='url(#${id})' shape-rendering='crispEdges'>${paths}</g>`;
}

export function bodyDiscs() {
  return disc('outgoing-sun', 228, 379, 150, sunShade) + disc('outgoing-earth', 1043, 391, 104, earthShade);
}

export function starField() {
  const unit = n => {
    let bits = Math.imul(n ^ 0x743fd591, 0x45d9f3b);
    bits = Math.imul(bits ^ (bits >>> 16), 0x45d9f3b);
    return ((bits ^ (bits >>> 16)) >>> 0) / 4294967296;
  };
  return Array.from({length: 104}, (_, index) => {
    const key = index * 7 + 6034;
    const x = unit(key) * 1280;
    const y = unit(key + 1) * 720;
    if ((x > 360 && x < 970 && y > 396 && y < 625) || (x > 904 && y < 125)) return '';
    const r = .38 + unit(key + 2) ** 3 * .95;
    const alpha = .1 + unit(key + 3) ** 2 * .48;
    return `<circle cx='${x.toFixed(2)}' cy='${y.toFixed(2)}' r='${r.toFixed(2)}' opacity='${alpha.toFixed(2)}'/>`;
  }).join('');
}
