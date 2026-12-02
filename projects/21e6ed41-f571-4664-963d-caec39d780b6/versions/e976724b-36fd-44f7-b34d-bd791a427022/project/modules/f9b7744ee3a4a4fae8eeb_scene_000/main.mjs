import * as THREE from '../../assets/three.module.min.js';
import { createComposition, projectWorldPoint } from '../../assets/film_composition.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const AXIS_Y = 0.288;
const SUN = { x: -7.168, radius: 2.26 };
const EARTH = { x: 7.68, radius: 1.25 };
const START = SUN.x + SUN.radius;
const END = EARTH.x - EARTH.radius;
const MID = (START + END) / 2;
let shot;

// Simplified, editable coastlines in longitude and latitude.
const landContours = [
  [[-168,66],[-162,60],[-151,58],[-142,60],[-134,56],[-128,52],[-125,45],[-124,39],[-119,33],[-115,30],[-110,24],[-106,23],[-103,19],[-97,16],[-92,15],[-88,17],[-85,12],[-80,8],[-77,9],[-83,15],[-87,21],[-91,22],[-96,19],[-98,25],[-96,29],[-90,30],[-85,30],[-81,25],[-80,32],[-75,35],[-74,41],[-67,45],[-60,46],[-58,51],[-65,55],[-76,57],[-78,62],[-88,63],[-95,70],[-112,72],[-129,70],[-141,69],[-154,71]],
  [[-126,74],[-121,69],[-105,70],[-97,74],[-86,73],[-78,79],[-90,83],[-107,79],[-114,75]],
  [[-61,48],[-54,49],[-53,53],[-58,54]],
  [[-74,78],[-67,73],[-55,68],[-48,60],[-43,60],[-39,65],[-23,71],[-18,77],[-24,82],[-45,84],[-62,81]],
  [[-80,8],[-75,11],[-70,12],[-63,10],[-60,8],[-52,5],[-49,0],[-42,-3],[-35,-6],[-36,-12],[-42,-22],[-48,-26],[-50,-30],[-56,-37],[-62,-39],[-63,-46],[-68,-55],[-74,-51],[-76,-43],[-74,-34],[-71,-23],[-75,-15],[-80,-7],[-81,0]],
  [[-85,22],[-79,24],[-74,21],[-78,20]],
  [[-26,64],[-22,67],[-15,67],[-13,65],[-19,63]],
  [[-8,50],[-6,54],[-6,58],[-3,59],[1,54],[0,51]],
  [[-11,52],[-10,55],[-7,55],[-6,52]],
  [[-10,36],[-9,43],[-2,44],[-5,48],[1,51],[5,53],[8,55],[11,54],[9,58],[5,60],[13,67],[26,72],[33,70],[37,65],[48,67],[61,69],[69,74],[92,77],[111,75],[125,73],[144,72],[163,68],[179,67],[179,62],[164,59],[156,53],[140,49],[135,42],[129,40],[125,34],[120,37],[120,31],[117,24],[109,21],[106,11],[103,5],[99,8],[98,15],[93,20],[90,22],[84,20],[81,12],[77,7],[73,13],[70,22],[64,24],[59,24],[55,27],[50,28],[49,22],[43,13],[40,16],[38,22],[35,28],[34,31],[36,36],[29,40],[27,37],[23,38],[22,42],[16,45],[13,44],[16,40],[14,39],[10,44],[7,44],[3,43],[0,40],[-2,36]],
  [[-17,15],[-16,22],[-10,29],[-5,35],[5,37],[12,34],[19,32],[26,32],[32,31],[35,25],[38,19],[43,12],[51,11],[48,5],[42,-1],[40,-9],[38,-15],[34,-19],[35,-24],[31,-29],[26,-34],[19,-35],[16,-31],[12,-23],[12,-17],[10,-10],[9,-2],[10,3],[6,5],[-2,5],[-7,4],[-12,8]],
  [[49,-12],[51,-16],[49,-24],[45,-26],[43,-22],[44,-16]],
  [[112,-22],[114,-29],[115,-34],[123,-35],[131,-32],[138,-35],[145,-39],[150,-36],[153,-28],[150,-22],[146,-18],[142,-11],[139,-16],[136,-13],[130,-12],[125,-15],[121,-18]],
  [[95,5],[101,2],[106,-6],[112,-7],[114,-9],[105,-8],[100,-4]],
  [[109,1],[114,7],[119,5],[119,0],[116,-4],[111,-3]],
  [[131,-2],[141,-2],[150,-6],[151,-10],[144,-9],[138,-6]],
  [[130,31],[135,34],[140,37],[141,42],[145,44],[144,40],[142,36],[137,34],[132,31]],
  [[-180,-74],[-145,-75],[-110,-73],[-85,-71],[-65,-65],[-57,-63],[-61,-73],[-33,-77],[-8,-72],[23,-70],[62,-67],[93,-67],[130,-66],[155,-71],[179,-74],[180,-90],[-180,-90]]
];

function makeLandAtlas() {
  const width = 512;
  const height = 256;
  const texels = new Uint8Array(width * height);
  const column = (longitude) => Math.ceil((longitude + 180) * width / 360 - 0.5);
  for (let row = 0; row < height; row++) {
    const latitude = (row + 0.5) / height * 180 - 90;
    for (const contour of landContours) {
      const crossings = [];
      for (let i = 0; i < contour.length; i++) {
        const [x0, y0] = contour[i];
        const [x1, y1] = contour[(i + 1) % contour.length];
        if ((y0 > latitude) !== (y1 > latitude)) {
          crossings.push(x0 + (x1 - x0) * (latitude - y0) / (y1 - y0));
        }
      }
      crossings.sort((a, b) => a - b);
      for (let i = 0; i + 1 < crossings.length; i += 2) {
        texels.fill(255, row * width + column(crossings[i]), row * width + column(crossings[i + 1]));
      }
    }
  }
  const atlas = new THREE.DataTexture(texels, width, height, THREE.RedFormat);
  atlas.wrapS = THREE.RepeatWrapping;
  atlas.magFilter = THREE.LinearFilter;
  atlas.minFilter = THREE.LinearMipmapLinearFilter;
  atlas.generateMipmaps = true;
  atlas.needsUpdate = true;
  return atlas;
}

const surfaceVertex = `
  varying vec3 vLocal;
  varying vec3 vWorld;
  void main() {
    vLocal = normal;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const noiseSource = `
  float hashCell(vec3 p) {
    p = fract(p * vec3(0.1031, 0.11369, 0.13787));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f*f*(3.0 - 2.0*f);
    return mix(
      mix(mix(hashCell(i), hashCell(i + vec3(1,0,0)), f.x),
          mix(hashCell(i + vec3(0,1,0)), hashCell(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hashCell(i + vec3(0,0,1)), hashCell(i + vec3(1,0,1)), f.x),
          mix(hashCell(i + vec3(0,1,1)), hashCell(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
`;

const earthFragment = `
  varying vec3 vLocal;
  varying vec3 vWorld;
  uniform sampler2D landAtlas;
  ${noiseSource}
  void main() {
    vec3 n = normalize(vLocal);
    vec3 eye = normalize(cameraPosition - vWorld);
    vec3 tilted = vec3(0.990*n.x - 0.141*n.y, 0.141*n.x + 0.990*n.y, n.z);
    vec3 p = normalize(vec3(tilted.x, 0.982*tilted.y + 0.189*tilted.z,
                           -0.189*tilted.y + 0.982*tilted.z));
    float latitude = asin(clamp(p.y, -1.0, 1.0));
    float longitude = atan(p.x, p.z) - 0.49;
    vec2 uv = vec2(longitude / 6.2831853 + 0.5, latitude / 3.1415926 + 0.5);
    vec2 coast = vec2(noise3(p * 78.0), noise3(p.zxy * 69.0 + 3.4)) - 0.5;
    float land = smoothstep(0.27, 0.73, texture2D(landAtlas, uv + coast * 0.0055).r);
    float relief = 0.70 * noise3(p * 18.0) + 0.30 * noise3(p * 64.0);
    float desertBand = (abs(latitude) - 0.43) / 0.19;
    float desert = exp(-desertBand * desertBand);
    vec3 rock = mix(vec3(0.21, 0.35, 0.25), vec3(0.64, 0.51, 0.33), desert * 0.83);
    rock *= 0.74 + 0.52 * relief;
    vec3 sea = mix(vec3(0.054, 0.209, 0.403), vec3(0.092, 0.365, 0.58), relief);
    vec3 albedo = mix(sea, rock, land);
    float ice = smoothstep(1.03, 1.24, abs(latitude) + 0.10 * relief) * mix(0.34, 0.83, land);
    albedo = mix(albedo, vec3(0.68, 0.79, 0.84), ice);

    // The coastline, cloud streaks and terminator stay attached to the sphere.
    float twist = noise3(p * 4.7 + vec3(4.0, 8.0, 2.0));
    vec3 flow = p * vec3(10.5, 18.0, 10.5) + vec3(3.0, 6.0, 2.0) * twist;
    float wisps = 0.67 * noise3(flow) + 0.23 * noise3(flow * 2.25) + 0.10 * noise3(flow * 5.1);
    float clouds = smoothstep(0.53, 0.80, wisps) * (0.24 + 0.37 * twist);
    albedo = mix(albedo, vec3(0.78, 0.86, 0.90), clouds);
    float day = pow(smoothstep(-0.32, 0.89, -n.x), 0.63);
    float rim = pow(1.0 - clamp(dot(n, eye), 0.0, 1.0), 4.0);
    vec3 blueAir = vec3(0.10, 0.38, 0.69) * rim * (0.14 + 0.61 * day);
    vec3 color = albedo * (0.14 + 0.91 * day) + blueAir + vec3(0.008, 0.012, 0.023);
    gl_FragColor = vec4(color, 1.0);
  }
`;

const sunFragment = `
  varying vec3 vLocal;
  varying vec3 vWorld;
  ${noiseSource}
  void main() {
    vec3 p = normalize(vLocal);
    vec3 eye = normalize(cameraPosition - vWorld);
    float facing = max(0.0, dot(p, eye));
    float flow = noise3(p * 7.0 + 2.8);
    float mottles = noise3(p * 24.0 + 2.4 * vec3(flow, -flow, flow));
    float cells = noise3(p * 104.0 + 1.6 * mottles);
    float granules = noise3(p * 199.0);
    float grain = 0.46*mottles + 0.34*cells + 0.20*granules;
    float heat = clamp(0.21 + 0.43*sqrt(facing) + 0.49*(grain - 0.29), 0.0, 1.0);
    vec3 color = mix(vec3(0.92, 0.30, 0.065), vec3(1.0, 0.86, 0.48), heat);
    color += vec3(0.065, 0.065, 0.049) * smoothstep(0.58, 0.83, grain);
    gl_FragColor = vec4(color, 1.0);
  }
`;

const glowVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function makeGlow(size, fragmentShader) {
  return new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({
    vertexShader: glowVertex, fragmentShader, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending
  }));
}

function makeLabel(layer, text, styles) {
  const element = layer.ownerDocument.createElement('div');
  element.textContent = text;
  Object.assign(element.style, { position: 'absolute', margin: '0', whiteSpace: 'nowrap', ...styles });
  layer.appendChild(element);
  return element;
}

function clamp(value, low, high) {
  return Math.min(high, Math.max(low, value));
}
function smooth(value) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

export async function mount(root, context) {
  const composition = createComposition(root, { layers: [{ id: 'space', order: 0 }, { id: 'labels', order: 1 }] });
  const doc = root.ownerDocument;
  try {
    const space = composition.layer('space');
    const overlay = composition.layer('labels');
    Object.assign(space.style, { overflow: 'hidden', background: '#000' });
    Object.assign(overlay.style, { pointerEvents: 'none', color: '#e8edf4', fontFamily: 'SolarFilmCJK, Noto Sans CJK SC, sans-serif' });
    const fontUrl = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url).href;
    const face = new FontFace('SolarFilmCJK', `url(${fontUrl})`);
    try {
      await face.load();
      doc.fonts.add(face);
      composition.own(() => { doc.fonts.delete(face); });
    } catch {
      // The CSS font stack covers platforms that reject a collection font.
    }

    const canvas = doc.createElement('canvas');
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: true });
    if (!gl) throw new Error('This shot requires the admitted WebGL2 runtime');
    let renderer;
    composition.own(() => {
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
      } else {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
      canvas.remove();
    });
    renderer = new THREE.WebGLRenderer({ canvas, context: gl });
    renderer.setPixelRatio(1);
    renderer.setSize(WIDTH, HEIGHT, false);
    renderer.setClearColor(0x000000, 1);
    Object.assign(canvas.style, { display: 'block', width: `${WIDTH}px`, height: `${HEIGHT}px` });
    space.appendChild(canvas);

    const scene = new THREE.Scene();
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan(HEIGHT / 1600));
    const camera = new THREE.PerspectiveCamera(fov, WIDTH / HEIGHT, 0.1, 80);
    function addMesh(mesh, x, z = 0) {
      mesh.position.set(x, AXIS_Y, z);
      scene.add(mesh);
      composition.own(() => {
        scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      return mesh;
    }

    const atlas = makeLandAtlas();
    composition.own(() => atlas.dispose());
    addMesh(new THREE.Mesh(new THREE.SphereGeometry(EARTH.radius, 96, 64), new THREE.ShaderMaterial({
      vertexShader: surfaceVertex, fragmentShader: earthFragment, uniforms: { landAtlas: { value: atlas } }
    })), EARTH.x);
    addMesh(new THREE.Mesh(new THREE.SphereGeometry(SUN.radius, 96, 64), new THREE.ShaderMaterial({
      vertexShader: surfaceVertex, fragmentShader: sunFragment
    })), SUN.x);

    addMesh(makeGlow(8, `
      varying vec2 vUv;
      void main() {
        float r = length(vUv - 0.5) * 4.0;
        float closeGlow = exp(-7.9 * max(0.0, r - 1.06));
        float wideGlow = exp(-3.5 * max(0.0, r - 1.02));
        float alpha = (0.18 * closeGlow + 0.046 * wideGlow) * (1.0 - smoothstep(1.50, 1.92, r));
        gl_FragColor = vec4(1.0, 0.44, 0.10, alpha);
      }
    `), SUN.x, -0.26);

    // Both physical endpoints land on the planet surfaces along the center axis.
    const route = addMesh(new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, END - START, 12),
      new THREE.MeshBasicMaterial({ color: '#928879' })
    ), MID);
    route.rotation.z = Math.PI / 2;
    const core = addMesh(new THREE.Mesh(
      new THREE.SphereGeometry(0.061, 24, 16),
      new THREE.MeshBasicMaterial({ color: '#fff4d7' })
    ), START);
    const pulseGlow = addMesh(makeGlow(0.48, `
      varying vec2 vUv;
      void main() {
        float r = length(vUv - 0.5) * 2.0;
        float alpha = 0.72 * exp(-5.8*r*r) * (1.0 - smoothstep(0.55, 1.0, r));
        gl_FragColor = vec4(1.0, 0.62, 0.25, alpha);
      }
    `), START);

    const aligned = { transform: 'translate(-50%, -50%)', lineHeight: '1.35', letterSpacing: '0.025em' };
    const distance = makeLabel(overlay, '平均约 1.5 亿公里', { ...aligned, fontSize: '32px' });
    const speed = makeLabel(overlay, '真空光速约 30 万公里/秒', { ...aligned, fontSize: '26px', color: '#d4dae4' });
    makeLabel(overlay, '示意图，非等比例', { right: '50px', bottom: '38px', fontSize: '20px', color: '#b1bac8', lineHeight: '1.4' });
    await doc.fonts.ready;

    shot = { composition, renderer, scene, camera, core, pulseGlow, distance, speed };
    await renderAt(context);
  } catch (error) {
    shot = undefined;
    await composition.dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { renderer, scene, camera, core, pulseGlow, distance, speed } = shot;
  const frame = clamp(context.global_frame - context.start_frame, 0, 167);
  const pullback = smooth(frame / 47);
  camera.position.set(6.72 * (1 - pullback), 0.205 * (1 - pullback), 4.15 + (16 - 4.15) * pullback);
  camera.updateMatrixWorld();

  const elapsed = clamp(frame - 60, 0, 89);
  const approach = Math.max(0, elapsed - 73);
  const travel = (elapsed - 0.84 * approach * approach / 32) / (89 - 0.84 * 8);
  const pulseX = START + (END - START) * travel;
  core.visible = pulseGlow.visible = frame >= 60 && frame <= 149;
  core.position.x = pulseGlow.position.x = pulseX;
  pulseGlow.scale.setScalar(1 - 0.65 * smooth((frame - 144) / 5));

  const worldToClip = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const midpoint = projectWorldPoint({
    point: [MID, AXIS_Y, 0],
    world_to_clip: worldToClip.toArray(),
    viewport: { width: WIDTH, height: HEIGHT }
  });
  distance.style.left = speed.style.left = `${midpoint.x}px`;
  distance.style.top = `${midpoint.y - 49}px`;
  speed.style.top = `${midpoint.y + 47}px`;
  distance.style.opacity = String(smooth((frame - 47) / 12));
  speed.style.opacity = String(smooth((frame - 95) / 12));
  renderer.render(scene, camera);
}

export async function dispose() {
  const owned = shot;
  shot = undefined;
  if (owned) await owned.composition.dispose();
}
