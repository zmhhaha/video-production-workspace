import * as THREE from '../../assets/three.module.min.js';
import {createComposition, projectWorldPoint} from '../../assets/film_composition.mjs';
import {createInterior} from './interior.mjs';
import {createEarthMap, planetVertex, earthFragment, sunFragment} from './surfaces.mjs';

const WIDTH = 1280;
const HEIGHT = 720;
const SUN = {center: [228, 379], radius: 150, mark: [371, 423]};
const EARTH = {center: [1043, 391], radius: 104, mark: [945, 423]};
const SVG = 'http://www.w3.org/2000/svg';
let active;

function ease(from, to, frame) {
  const t = Math.max(0, Math.min(1, (frame - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

function world(x, y, z = 0) {
  return [x - WIDTH / 2, HEIGHT / 2 - y, z];
}

function surfaceMark({center, radius, mark}) {
  const dx = mark[0] - center[0];
  const dy = mark[1] - center[1];
  return world(...mark, Math.sqrt(radius * radius - dx * dx - dy * dy));
}

function canvasIn(layer) {
  const canvas = layer.ownerDocument.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  Object.assign(canvas.style, {width: '100%', height: '100%', display: 'block'});
  layer.appendChild(canvas);
  return canvas;
}

function svgIn(layer) {
  const node = layer.ownerDocument.createElementNS(SVG, 'svg');
  node.setAttribute('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);
  Object.assign(node.style, {width: '100%', height: '100%', display: 'block'});
  layer.appendChild(node);
  return node;
}

function starField() {
  const unit = n => {
    let bits = Math.imul(n ^ 0x743fd591, 0x45d9f3b);
    bits = Math.imul(bits ^ (bits >>> 16), 0x45d9f3b);
    return ((bits ^ (bits >>> 16)) >>> 0) / 4294967296;
  };
  return Array.from({length: 104}, (_, index) => {
    const key = index * 7 + 6034;
    const x = unit(key) * WIDTH;
    const y = unit(key + 1) * HEIGHT;
    if ((x > 360 && x < 970 && y > 396 && y < 625) || (x > 904 && y < 125)) return '';
    const r = 0.38 + unit(key + 2) ** 3 * 0.95;
    const alpha = 0.1 + unit(key + 3) ** 2 * 0.48;
    return `<circle cx='${x.toFixed(2)}' cy='${y.toFixed(2)}' r='${r.toFixed(2)}' opacity='${alpha.toFixed(2)}'/>`;
  }).join('');
}

function makeBackdrop(layer, ns) {
  const svg = svgIn(layer);
  svg.innerHTML = `
    <defs>
      <linearGradient id='${ns}-space' x2='0.84' y2='1'>
        <stop stop-color='#101b2d'/><stop offset='.55' stop-color='#090f1f'/><stop offset='1' stop-color='#060b15'/>
      </linearGradient>
      <radialGradient id='${ns}-corona'>
        <stop offset='.57' stop-color='#ffbd64' stop-opacity='.12'/>
        <stop offset='.625' stop-color='#ffab42' stop-opacity='.26'/>
        <stop offset='.69' stop-color='#f59637' stop-opacity='.09'/>
        <stop offset='.83' stop-color='#e0803d' stop-opacity='.026'/>
        <stop offset='1' stop-color='#d57c31' stop-opacity='0'/>
      </radialGradient>
    </defs>
    <rect width='1280' height='720' fill='url(#${ns}-space)'/>
    <g fill='#aabfdb'>${starField()}</g>
    <circle cx='${SUN.center[0]}' cy='${SUN.center[1]}' r='239' fill='url(#${ns}-corona)'/>`;
}

// A single projected pair controls both the measured path and the entire dimension.
function makeAnnotations(layer, ns, from, to) {
  const svg = svgIn(layer);
  const left = Math.round(from.x);
  const right = Math.round(to.x);
  const axisY = Math.round(from.y);
  const mid = (left + right) / 2;
  svg.innerHTML = `
    <defs>
      <radialGradient id='${ns}-light-core'>
        <stop stop-color='#fff4b3' stop-opacity='.92'/>
        <stop offset='.34' stop-color='#ffc668' stop-opacity='.58'/>
        <stop offset='1' stop-color='#ffb748' stop-opacity='0'/>
      </radialGradient>
    </defs>
    <g data-ref='labels' font-family='FilmDistanceCJK, sans-serif' fill='#e4ebf1'>
      <g text-anchor='middle' font-size='25' letter-spacing='3'>
        <text x='228' y='191' fill='#ffead0'>太阳</text>
        <text x='1043' y='249' fill='#c7e9ff'>地球</text>
      </g>
      <text x='1206' y='77' text-anchor='end' font-size='18' fill='#a5b4c6' letter-spacing='1'>天体大小和距离不按比例</text>
    </g>
    <g data-ref='path' fill='none' stroke='#8393a7' stroke-width='1.35'>
      <line data-ref='axis' x1='${left}' y1='${axisY}' x2='${left}' y2='${axisY}'/>
      <circle data-ref='target' cx='${right}' cy='${axisY}' r='4' fill='#10273b' stroke='#b4cee3'/>
    </g>
    <g data-ref='dimension' fill='none'>
      <path d='M${left} ${axisY + 13}V534 M${right} ${axisY + 13}V534' stroke='#8397ad' stroke-opacity='.57' stroke-dasharray='2 5'/>
      <path d='M${left} 528v14 M${right} 528v14' stroke='#afbecf' stroke-width='1.6'/>
      <path data-ref='bar' d='M${left} 535H${right}' stroke='#afbecf' stroke-width='1.6'/>
    </g>
    <g data-ref='readout' text-anchor='middle' font-family='FilmDistanceCJK, sans-serif'>
      <text x='${mid}' y='581' font-size='20' letter-spacing='3' fill='#c0ccdb'>平均距离</text>
      <text x='${mid}' y='635' font-size='43' fill='#edf3f8' font-family='DejaVu Sans Mono, monospace'>≈ 150,000,000 <tspan font-size='29' fill='#c0ccdb'>km</tspan></text>
    </g>
    <g data-ref='core' transform='translate(${left} ${axisY})'>
      <circle data-ref='halo' r='19' fill='url(#${ns}-light-core)'/>
      <circle data-ref='pearl' r='5' fill='#fff6d4'/>
    </g>`;
  const refs = Object.fromEntries(Array.from(svg.querySelectorAll('[data-ref]'), element => [element.dataset.ref, element]));
  return {refs, left, right};
}

export async function mount(root, context) {
  const document = root.ownerDocument;
  const composition = createComposition(root, {layers: [
    {id: 'space', order: 0}, {id: 'world', order: 1},
    {id: 'window', order: 2}, {id: 'ink', order: 3},
  ]});
  try {
    const fontURL = new URL('../../assets/NotoSansCJK-Regular.ttc', import.meta.url);
    const font = new document.defaultView.FontFace('FilmDistanceCJK', `url('${fontURL.href}')`);
    await font.load();
    document.fonts.add(font);
    composition.own(() => document.fonts.delete(font));
    await document.fonts.ready;

    makeBackdrop(composition.layer('space'), context.namespace);
    const canvas = canvasIn(composition.layer('world'));
    composition.own(() => { canvas.width = 0; canvas.height = 0; });
    const gl = canvas.getContext('webgl2', {alpha: true, antialias: true, premultipliedAlpha: true});
    if (!gl) throw new Error('WebGL2 is required for the Sun and Earth spheres');
    composition.own(() => gl.getExtension('WEBGL_lose_context')?.loseContext());
    const renderer = new THREE.WebGLRenderer({canvas, context: gl, alpha: true, antialias: true});
    composition.own(() => renderer.dispose());
    renderer.setPixelRatio(1);
    renderer.setSize(WIDTH, HEIGHT, false);
    renderer.setClearColor(0x000000, 0);

    const camera = new THREE.OrthographicCamera(-WIDTH / 2, WIDTH / 2, HEIGHT / 2, -HEIGHT / 2, 1, 2000);
    camera.position.z = 650;
    camera.updateMatrixWorld();
    const scene = new THREE.Scene();
    const mapCanvas = createEarthMap(document);
    composition.own(() => { mapCanvas.width = 0; mapCanvas.height = 0; });
    const map = new THREE.CanvasTexture(mapCanvas);
    map.wrapS = THREE.RepeatWrapping;
    composition.own(() => map.dispose());

    function addBody(body, fragmentShader, uniforms = {}) {
      const geometry = new THREE.SphereGeometry(body.radius, 96, 64);
      composition.own(() => geometry.dispose());
      const material = new THREE.ShaderMaterial({vertexShader: planetVertex, fragmentShader, uniforms});
      composition.own(() => material.dispose());
      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.set(...world(...body.center));
      scene.add(sphere);
      composition.own(() => scene.remove(sphere));
    }
    addBody(SUN, sunFragment);
    addBody(EARTH, earthFragment, {surfaceMap: {value: map}});

    const room = canvasIn(composition.layer('window'));
    composition.own(() => { room.width = 0; room.height = 0; });
    const paintRoom = createInterior(room);

    const matrix = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const projectMark = body => projectWorldPoint({point: surfaceMark(body), world_to_clip: matrix.toArray(), viewport: {width: WIDTH, height: HEIGHT}});
    const annotations = makeAnnotations(composition.layer('ink'), context.namespace, projectMark(SUN), projectMark(EARTH));
    active = {composition, renderer, scene, camera, room, paintRoom, annotations};
  } catch (error) {
    await composition.dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const {renderer, scene, camera, room, paintRoom, annotations} = active;
  const {refs, left, right} = annotations;
  const last = context.end_frame - context.start_frame - 1;
  const f = Math.max(0, Math.min(last, context.global_frame - context.start_frame));
  const roomOpacity = 1 - ease(0, 18, f);
  room.style.opacity = String(roomOpacity);
  room.style.visibility = roomOpacity > 0 ? 'visible' : 'hidden';
  if (roomOpacity > 0) paintRoom(f === 0);

  // Establish the bodies first, then the span, then hold its scale for reading.
  const pathProgress = ease(43, 68, f);
  refs.labels.setAttribute('opacity', ease(10, 31, f));
  refs.path.setAttribute('opacity', ease(43, 50, f));
  refs.axis.setAttribute('x2', left + (right - left) * pathProgress);
  refs.target.setAttribute('opacity', ease(61, 70, f));
  const measure = ease(84, 107, f);
  refs.dimension.setAttribute('opacity', ease(84, 96, f));
  refs.bar.setAttribute('stroke-dasharray', `${(right - left) * measure} ${right - left}`);
  refs.readout.setAttribute('opacity', ease(99, 120, f));
  refs.core.setAttribute('opacity', f === 0 ? 0 : 1);
  const settle = ease(6, 28, f);
  refs.halo.setAttribute('r', 19 - 6 * settle);
  refs.pearl.setAttribute('r', 5 - 1.5 * settle);
  renderer.render(scene, camera);
}

export async function dispose() {
  const owned = active;
  active = undefined;
  if (owned) await owned.composition.dispose();
}
