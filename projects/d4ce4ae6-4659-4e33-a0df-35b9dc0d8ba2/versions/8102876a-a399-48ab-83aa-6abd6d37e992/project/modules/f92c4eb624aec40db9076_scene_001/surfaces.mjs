// Editable coastlines in longitude and latitude. The prime display meridian is 45° E.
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

export function createEarthMap(document) {
  const canvas = document.createElement('canvas');
  const width = canvas.width = 1024;
  const height = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas2D is required for the authored Earth atlas');
  const ocean = ctx.createLinearGradient(0, 0, 0, height);
  ocean.addColorStop(0, '#517e9f');
  ocean.addColorStop(0.26, '#2269a0');
  ocean.addColorStop(0.59, '#185187');
  ocean.addColorStop(1, '#437a9c');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, width, height);
  const ground = ctx.createLinearGradient(0, 0, 0, height);
  ground.addColorStop(0, '#d6e6ea');
  ground.addColorStop(0.24, '#83a99f');
  ground.addColorStop(0.36, '#a7a985');
  ground.addColorStop(0.46, '#c7b183');
  ground.addColorStop(0.52, '#78a394');
  ground.addColorStop(0.72, '#62968f');
  ground.addColorStop(0.9, '#d6e6ea');
  ctx.lineJoin = 'round';
  // Duplicate at atlas seams. A physical surface UV carries the contours to the limb.
  for (const coast of LAND) {
    for (const turn of [-1, 0, 1]) {
      ctx.beginPath();
      coast.forEach(([lon, lat], i) => {
        const x = width * (0.25 + (lon - 45) / 360 + turn);
        const y = height * (0.5 - lat / 180);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = '#497f98';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = coast === LAND[5] ? '#d7e6e9' : ground;
      ctx.fill();
    }
  }
  return canvas;
}

export const planetVertex = `
  varying vec3 surfaceNormal;
  varying vec2 atlas;
  void main() {
    surfaceNormal = normal;
    atlas = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const earthFragment = `
  uniform sampler2D surfaceMap;
  varying vec3 surfaceNormal;
  varying vec2 atlas;
  void main() {
    vec3 n = normalize(surfaceNormal);
    vec3 sunward = normalize(vec3(-1.0, 0.065, 0.095));
    float angle = dot(n, sunward);
    float day = smoothstep(-0.055, 0.26, angle);
    float rim = pow(1.0 - max(n.z, 0.0), 4.0);
    vec3 base = texture2D(surfaceMap, atlas).rgb;
    float wash = sin(n.x*22.0 + sin(n.y*18.0)*2.0 + n.z*6.0) * sin(n.y*31.0 - n.z*11.0);
    base += 0.09 * smoothstep(0.45, 0.91, wash);
    vec3 lit = base * (0.68 + 0.43 * max(angle, 0.0)) + vec3(0.025, 0.058, 0.092);
    vec3 dark = base * 0.15 + vec3(0.019, 0.032, 0.065);
    vec3 blueRim = mix(vec3(0.06, 0.12, 0.23), vec3(0.24, 0.62, 0.92), day);
    gl_FragColor = vec4(mix(mix(dark, lit, day), blueRim, rim * 0.82), 1.0);
  }
`;

export const sunFragment = `
  varying vec3 surfaceNormal;
  float hash(vec3 p) {
    p = fract(p * vec3(0.1913, 0.1271, 0.1031));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }
  float field(vec3 p) {
    vec3 i = floor(p);
    vec3 t = fract(p);
    t = t*t*(3.0 - 2.0*t);
    return mix(
      mix(mix(hash(i), hash(i+vec3(1,0,0)), t.x), mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), t.x), t.y),
      mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), t.x), mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), t.x), t.y), t.z);
  }
  void main() {
    vec3 n = normalize(surfaceNormal);
    float relief = field(n * 7.0) * 0.54 + field(n * 36.0) * 0.30 + field(n * 95.0) * 0.16;
    float center = pow(max(n.z, 0.0), 0.46);
    float rim = pow(1.0 - max(n.z, 0.0), 12.0);
    vec3 color = mix(vec3(0.97, 0.47, 0.15), vec3(1.0, 0.94, 0.77), center);
    color += vec3(0.055, 0.20, 0.28) * (relief - 0.48);
    color = mix(color, vec3(1.0, 0.68, 0.30), rim * 0.85);
    gl_FragColor = vec4(color, 1.0);
  }
`;
