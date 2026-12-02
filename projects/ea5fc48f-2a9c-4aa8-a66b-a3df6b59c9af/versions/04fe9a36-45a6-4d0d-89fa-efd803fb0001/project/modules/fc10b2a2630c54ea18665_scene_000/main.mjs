import * as THREE from '../../assets/three.module.min.js';
import { createComposition, projectWorldPoint } from '../../assets/film_composition.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const AXIS_Y = -0.05;
const SUN_X = -3.63;
const EARTH_X = 3.928;
const SUN_RADIUS = 1.33;
const EARTH_RADIUS = 0.77;
const ROTATION = -2.43;
const LAUNCH = SUN_X + SUN_RADIUS;
const ARRIVAL = EARTH_X - EARTH_RADIUS;
const FONT = 'SolarDistanceCJK';
const CAPTIONS = ['平均约 1.5 亿公里', '真空光速约 30 万公里/秒', '示意图，非等比例'];
const viewport = { width: WIDTH, height: HEIGHT };
let owned = null;

// Coarse equirectangular coastlines in longitude and latitude.
const land = [
  [[-17,15],[-15,24],[-8,29],[-5,36],[4,37],[11,34],[19,31],[32,31],[36,24],[44,12],[51,11],[44,1],[40,-6],[39,-15],[33,-25],[26,-34],[18,-35],[12,-26],[11,-18],[12,-7],[9,1],[3,6],[-6,4],[-12,7]],
  [[-10,36],[-10,43],[-3,44],[-1,48],[-5,49],[2,51],[8,54],[11,56],[10,59],[6,58],[4,62],[12,68],[20,71],[33,70],[38,66],[30,60],[28,56],[24,54],[19,54],[19,51],[29,55],[37,58],[38,64],[48,68],[63,69],[72,74],[91,74],[105,77],[122,73],[141,73],[160,69],[178,67],[178,61],[163,60],[151,57],[141,53],[137,45],[129,42],[125,36],[120,34],[121,29],[110,22],[108,16],[104,10],[105,2],[101,3],[99,11],[96,16],[94,20],[89,22],[86,20],[81,8],[77,8],[73,16],[72,21],[67,24],[58,25],[58,22],[51,15],[45,13],[43,17],[40,20],[35,30],[35,35],[31,37],[27,36],[24,39],[29,41],[35,42],[40,45],[34,46],[30,45],[29,41],[24,40],[23,37],[19,40],[15,45],[12,45],[16,39],[15,37],[11,43],[6,43],[3,42],[0,39],[-1,36]],
  [[-6,50],[-5,55],[-6,58],[-3,59],[0,56],[1,52]],
  [[-10,52],[-10,55],[-7,55],[-6,52]],
  [[48,-13],[50,-16],[48,-23],[44,-26],[43,-21],[45,-16]],
  [[-82,9],[-76,12],[-71,12],[-65,10],[-61,9],[-51,4],[-46,-1],[-35,-5],[-38,-13],[-42,-23],[-50,-28],[-54,-34],[-62,-39],[-67,-49],[-69,-55],[-74,-51],[-74,-43],[-72,-31],[-71,-19],[-76,-12],[-81,-5]],
  [[-168,65],[-158,70],[-141,68],[-128,71],[-115,69],[-100,73],[-83,72],[-76,66],[-65,59],[-60,54],[-55,52],[-64,47],[-70,44],[-76,37],[-81,30],[-80,25],[-84,29],[-90,29],[-96,26],[-97,21],[-91,18],[-87,21],[-86,16],[-82,9],[-79,8],[-83,8],[-88,15],[-96,16],[-105,20],[-113,29],[-118,33],[-124,40],[-125,50],[-133,55],[-140,60],[-151,58],[-160,61]],
  [[-73,77],[-59,80],[-43,83],[-23,80],[-19,74],[-24,68],[-40,63],[-45,60],[-52,64],[-57,71]],
  [[113,-22],[118,-19],[126,-15],[135,-12],[138,-17],[142,-11],[148,-21],[153,-27],[150,-36],[144,-39],[135,-34],[129,-32],[116,-35],[114,-29]],
  [[95,5],[100,1],[106,-6],[104,-6],[98,-2]],
  [[109,1],[117,7],[119,2],[116,-5],[110,-3]],
  [[130,32],[133,34],[136,35],[141,41],[144,44],[145,42],[141,37],[137,34],[134,33]],
  [[-180,-73],[-150,-76],[-121,-74],[-90,-74],[-63,-64],[-60,-72],[-32,-76],[0,-71],[34,-69],[70,-68],[104,-65],[140,-68],[180,-73],[180,-90],[-180,-90]]
];

function buildEarthMap(doc) {
  const atlas = doc.createElement('canvas');
  atlas.width = 1024;
  atlas.height = 512;
  const brush = atlas.getContext('2d', { alpha: false });
  if (!brush) throw new Error('Earth atlas requires Canvas2D');
  const ocean = brush.createLinearGradient(0, 0, 0, atlas.height);
  ocean.addColorStop(0, '#6394ad');
  ocean.addColorStop(0.23, '#226198');
  ocean.addColorStop(0.55, '#174b81');
  ocean.addColorStop(0.85, '#245c91');
  ocean.addColorStop(1, '#6394ad');
  brush.fillStyle = ocean;
  brush.fillRect(0, 0, atlas.width, atlas.height);

  brush.beginPath();
  for (const polygon of land) {
    polygon.forEach(([lon, lat], i) => {
      const x = (lon + 180) * atlas.width / 360;
      const y = (90 - lat) * atlas.height / 180;
      if (i === 0) brush.moveTo(x, y);
      else brush.lineTo(x, y);
    });
    brush.closePath();
  }
  brush.lineJoin = 'round';
  brush.lineWidth = 6;
  brush.strokeStyle = '#316f94';
  brush.stroke();

  const terrain = brush.createLinearGradient(0, 0, 0, atlas.height);
  for (const [stop, color] of [[0,'#e3e8e1'],[0.18,'#929b79'],[0.30,'#77926b'],[0.36,'#a6a57a'],[0.41,'#c4a26d'],[0.48,'#9ba063'],[0.54,'#608861'],[0.64,'#99966a'],[0.76,'#89997c'],[0.86,'#dce3d9'],[1,'#eef1ea']]) {
    terrain.addColorStop(stop, color);
  }
  brush.fillStyle = terrain;
  brush.fill();
  brush.save();
  brush.clip();
  const regions = [
    [18,23,88,31,'#ddba83'], [47,26,53,24,'#cdae79'], [83,33,74,21,'#d1bc96'],
    [20,0,54,34,'#3c794d'], [23,53,68,36,'#557b52'], [-62,-4,65,34,'#376f48'],
    [-113,35,55,32,'#b2976b'], [138,-24,62,32,'#cb966b']
  ];
  for (const [lon, lat, rx, ry, color] of regions) {
    brush.save();
    brush.translate((lon + 180) * atlas.width / 360, (90 - lat) * atlas.height / 180);
    brush.scale(rx, ry);
    const wash = brush.createRadialGradient(0, 0, 0, 0, 0, 1);
    wash.addColorStop(0, color);
    wash.addColorStop(1, color + '00');
    brush.fillStyle = wash;
    brush.fillRect(-1, -1, 2, 2);
    brush.restore();
  }
  brush.restore();
  return atlas;
}

const sphereVertex = `
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec3 vLocal;
  varying vec2 vMap;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vLocal = normal;
    vMap = uv;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }`;

const noiseGLSL = `
  float hash(vec3 cell) {
    cell = fract(cell * vec3(.1031, .1030, .0973));
    cell += dot(cell, cell.yxz + 33.33);
    return fract((cell.x + cell.y) * cell.z);
  }
  float grain(vec3 point) {
    vec3 cell = floor(point);
    vec3 t = fract(point);
    t = t * t * (3.0 - 2.0 * t);
    return mix(
      mix(mix(hash(cell), hash(cell+vec3(1,0,0)), t.x), mix(hash(cell+vec3(0,1,0)), hash(cell+vec3(1,1,0)), t.x), t.y),
      mix(mix(hash(cell+vec3(0,0,1)), hash(cell+vec3(1,0,1)), t.x), mix(hash(cell+vec3(0,1,1)), hash(cell+vec3(1,1,1)), t.x), t.y), t.z);
  }`;

const sunFragment = `
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec3 vLocal;
  ${noiseGLSL}
  void main() {
    vec3 p = normalize(vLocal);
    float face = max(dot(normalize(vNormal), normalize(cameraPosition - vWorld)), 0.0);
    vec3 warp = vec3(grain(p*5.0), grain(p*6.0+12.0), grain(p*5.0-8.0));
    float flow = grain(p*16.0 + 2.0*warp);
    float texture = .54*flow + .30*grain(p*49.0+3.0*warp) + .16*grain(p*124.0);
    float cells = smoothstep(.22, .79, texture);
    vec3 color = mix(vec3(.64,.115,.009), vec3(1.0,.56,.115), cells);
    color = mix(vec3(.60,.095,.009), color, .30+.70*pow(face,.40));
    color += vec3(.22,.095,.013) * pow(face, .75);
    color += vec3(.27,.063,.003) * (1.0-smoothstep(.035,.19,face));
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }`;

const earthFragment = `
  uniform sampler2D earthMap;
  uniform vec3 toSun;
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec3 vLocal;
  varying vec2 vMap;
  ${noiseGLSL}
  void main() {
    vec3 n = normalize(vNormal);
    vec3 p = normalize(vLocal);
    float incidence = dot(n, toSun);
    float day = smoothstep(-.11,.22,incidence);
    float face = max(dot(n,normalize(cameraPosition-vWorld)),0.0);
    vec3 ground = texture2D(earthMap, vMap).rgb;
    float continentTexture = .81 + .26*grain(p*38.0) + .14*grain(p*96.0);
    ground *= continentTexture;
    vec3 w = vec3(p.x*8.0,p.y*16.0,p.z*8.0);
    float streak = .62*grain(w+grain(w*.46)*2.7) + .25*grain(w*2.4) + .13*grain(w*5.3);
    float clouds = .31 * smoothstep(.54,.78,streak);
    ground = mix(ground, vec3(.69,.80,.88), clouds);
    vec3 color = ground * (.027 + day*(.56+.56*max(0.0,incidence)));
    color += vec3(.009,.026,.068) * pow(1.0-face,2.3) * (.15+.85*day);
    color += vec3(.002,.006,.014);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }`;

// Distance from the viewing ray to the center gives a thin, world-space halo.
function haloFragment(pulse) {
  return `
    uniform vec3 tint;
    uniform vec3 center;
    uniform float body;
    uniform float outerRadius;
    uniform float strength;
    uniform float lighting;
    varying vec3 vWorld;
    void main() {
      vec3 ray = normalize(vWorld-cameraPosition);
      vec3 delta = center-cameraPosition;
      float b = length(cross(ray,delta));
      float edge = (b-body)/(outerRadius-body);
      float opacity = ${pulse ? 'exp(-3.4 * max(0.0,edge))' : 'exp(-4.3 * max(0.0,edge)) * smoothstep(-.04,.04,edge)'};
      vec3 nearPoint = cameraPosition + ray*dot(ray,delta);
      float day = smoothstep(-.55,.56,-(nearPoint.x-center.x)/body);
      opacity *= strength * (1.0-smoothstep(.56,1.0,edge)) * mix(1.0,.19+.81*day,lighting);
      gl_FragColor = vec4(tint, opacity);
      #include <colorspace_fragment>
    }`;
}

function makeHalo(center, radius, width, color, strength, lighting, pulse, addSphere) {
  const material = new THREE.ShaderMaterial({
    vertexShader: sphereVertex, fragmentShader: haloFragment(pulse),
    uniforms: {
      center: { value: center.clone() }, body: { value: radius },
      outerRadius: { value: radius + width }, tint: { value: new THREE.Color(color) },
      strength: { value: strength }, lighting: { value: lighting }
    },
    side: THREE.BackSide, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  return addSphere(center, radius + width, material, 64, 40);
}

function makeLabels(layer, doc) {
  const style = doc.createElement('style');
  style.textContent = `@font-face { font-family: ${FONT}; src: url('/project/assets/NotoSansCJK-Regular.ttc') format('collection'); font-weight: 400; font-display: block; }`;
  layer.append(style);
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = doc.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 1280 720');
  Object.assign(svg.style, { display: 'block', width: '100%', height: '100%', pointerEvents: 'none' });
  layer.append(svg);

  return CAPTIONS.map((caption, i) => {
    const label = doc.createElementNS(svgNS, 'text');
    label.textContent = caption;
    label.setAttribute('font-family', `${FONT}, 'Noto Sans CJK SC', sans-serif`);
    label.setAttribute('font-size', i === 2 ? '22' : '36');
    label.setAttribute('text-anchor', i === 2 ? 'end' : 'middle');
    label.setAttribute('fill', ['#f7f8fa', '#e5ecf6', '#b6bdc8'][i]);
    if (i === 2) {
      label.setAttribute('x', '1232');
      label.setAttribute('y', '668');
    } else {
      label.setAttribute('opacity', '0');
    }
    svg.append(label);
    return label;
  });
}

export async function mount(root, context) {
  await dispose();
  const doc = root.ownerDocument;
  const comp = createComposition(root, { layers: [{ id: 'world', order: 0 }, { id: 'labels', order: 1 }] });
  owned = { comp };
  try {
    const labels = makeLabels(comp.layer('labels'), doc);
    await doc.fonts.load(`36px ${FONT}`, CAPTIONS.join(''));
    await doc.fonts.ready;

    const canvas = doc.createElement('canvas');
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, preserveDrawingBuffer: true });
    if (!gl) throw new Error('This module requires WebGL2');
    let renderer;
    comp.own(() => {
      if (renderer) {
        renderer.setAnimationLoop(null);
        renderer.dispose();
        renderer.forceContextLoss();
      } else {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
      canvas.remove();
    });
    renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: false, antialias: true });
    renderer.setSize(WIDTH, HEIGHT, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    Object.assign(canvas.style, { display: 'block', width: '100%', height: '100%' });
    comp.layer('world').append(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    const camera = new THREE.PerspectiveCamera(THREE.MathUtils.radToDeg(2*Math.atan(HEIGHT/2000)), WIDTH/HEIGHT, .08, 60);
    const viewProjection = new THREE.Matrix4();
    const sunCenter = new THREE.Vector3(SUN_X, AXIS_Y, 0);
    const earthCenter = new THREE.Vector3(EARTH_X, AXIS_Y, 0);
    const send = new THREE.Vector3(LAUNCH, AXIS_Y, 0);
    const receive = new THREE.Vector3(ARRIVAL, AXIS_Y, 0);

    function addSphere(center, radius, material, columns = 96, rows = 64) {
      const geometry = new THREE.SphereGeometry(radius, columns, rows);
      comp.own(() => { geometry.dispose(); material.dispose(); });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(center);
      scene.add(mesh);
      return mesh;
    }

    addSphere(sunCenter, SUN_RADIUS, new THREE.ShaderMaterial({ vertexShader: sphereVertex, fragmentShader: sunFragment }));
    makeHalo(sunCenter, SUN_RADIUS, .115, 0xff7d26, .46, 0, false, addSphere);

    const atlas = buildEarthMap(doc);
    const earthMap = new THREE.CanvasTexture(atlas);
    earthMap.colorSpace = THREE.SRGBColorSpace;
    earthMap.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    comp.own(() => { earthMap.dispose(); atlas.width = 1; atlas.height = 1; });
    const earth = addSphere(earthCenter, EARTH_RADIUS, new THREE.ShaderMaterial({
      uniforms: { earthMap: { value: earthMap }, toSun: { value: sunCenter.clone().sub(earthCenter).normalize() } },
      vertexShader: sphereVertex, fragmentShader: earthFragment
    }));
    earth.rotation.y = ROTATION;
    makeHalo(earthCenter, EARTH_RADIUS, .035, 0x6bbdff, .43, 1, false, addSphere);

    const spanGeometry = new THREE.BufferGeometry().setFromPoints([send, receive]);
    const spanMaterial = new THREE.LineBasicMaterial({ color: 0xabb3bf, transparent: true, opacity: .75, depthWrite: false });
    comp.own(() => { spanGeometry.dispose(); spanMaterial.dispose(); });
    const span = new THREE.Line(spanGeometry, spanMaterial);
    scene.add(span);

    const pulse = addSphere(send, .035, new THREE.MeshBasicMaterial({ color: 0xfff1cb }), 28, 18);
    const pulseHalo = makeHalo(send, .028, .090, 0xffc56f, .65, 0, true, addSphere);
    Object.assign(owned, { renderer, scene, camera, viewProjection, labels, pulse, pulseHalo });
    await renderAt(context);
  } catch (error) {
    await dispose();
    throw error;
  }
}

function ease(a, b, frame) {
  const t = THREE.MathUtils.clamp((frame-a)/(b-a), 0, 1);
  return t*t*(3-2*t);
}

export async function renderAt(context) {
  const { renderer, scene, camera, viewProjection, labels, pulse, pulseHalo } = owned;
  const frame = THREE.MathUtils.clamp(context.global_frame - context.start_frame, 0, 167);
  // Ease in projected scale with constant lens and motion along the view axis.
  camera.position.set(0, 0, 1 / THREE.MathUtils.lerp(1/4.10, 1/10, ease(0, 43, frame)));
  camera.updateMatrixWorld();
  viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);

  const travel = (frame - 88) / (152 - 88);
  pulse.visible = pulseHalo.visible = frame >= 88 && frame < 156;
  // Continue a few samples beneath the surface so the depth buffer owns capture.
  pulse.position.set(THREE.MathUtils.lerp(LAUNCH, ARRIVAL, travel), AXIS_Y, 0);
  pulseHalo.position.copy(pulse.position);
  pulseHalo.material.uniforms.center.value.copy(pulse.position);

  const middle = projectWorldPoint({
    point: [(LAUNCH + ARRIVAL)/2, AXIS_Y, 0], world_to_clip: viewProjection.elements, viewport
  });
  // Fixed baselines above and below the same optical axis.
  labels[0].setAttribute('x', middle.x);
  labels[0].setAttribute('y', middle.y - 33);
  labels[0].setAttribute('opacity', ease(51, 59, frame));
  labels[1].setAttribute('x', middle.x);
  labels[1].setAttribute('y', middle.y + 56);
  labels[1].setAttribute('opacity', ease(87, 95, frame));
  renderer.render(scene, camera);
}

export async function dispose() {
  const previous = owned;
  owned = null;
  if (previous) await previous.comp.dispose();
}
