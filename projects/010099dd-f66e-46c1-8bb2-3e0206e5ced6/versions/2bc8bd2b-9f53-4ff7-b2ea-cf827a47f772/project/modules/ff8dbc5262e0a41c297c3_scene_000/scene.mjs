import * as THREE from '../../assets/three.module.min.js';

// Coordinates in this recipe are authored in screen pixels from the top left.
const WIDTH = 1280;
const HEIGHT = 720;
const CONTAINER = { width: 300, top: 304, bottom: 540, stroke: 12, color: '#33373d' };
const LEFT_X = 424;
const RIGHT_X = 856;
const DOT = { radius: 38, color: '#1764e8', startY: 220, restY: 464 };
const LAST_FRAME = 47;

let view = null;

function containerGeometry() {
  const { width, top, bottom, stroke } = CONTAINER;
  const outer = width / 2;
  const inner = outer - stroke;
  const floor = bottom - stroke;

  // A single concave silhouette gives each container two walls and a solid,
  // seamless floor. Local x is relative to the center of the opening.
  const outline = [
    [-outer, top], [-inner, top], [-inner, floor], [inner, floor],
    [inner, top], [outer, top], [outer, bottom], [-outer, bottom],
  ];
  const shape = new THREE.Shape();
  shape.moveTo(outline[0][0], HEIGHT - outline[0][1]);
  for (const [x, y] of outline.slice(1)) {
    shape.lineTo(x, HEIGHT - y);
  }
  shape.closePath();
  return new THREE.ShapeGeometry(shape);
}

function flatMaterial(color) {
  return new THREE.MeshBasicMaterial({ color, toneMapped: false });
}

function progress(frame, first, last) {
  return Math.max(0, Math.min(1, (frame - first) / (last - first)));
}

function smoothstep(u) {
  return u * u * (3 - 2 * u);
}

function dotPose(frame) {
  const fall = progress(frame, 5, 29);
  const travel = fall * fall * fall * (10 + fall * (-15 + 6 * fall));
  const centerY = DOT.startY + (DOT.restY - DOT.startY) * travel;

  // Begin the small uniform settling pulse only after the full disk is inside.
  const compress = smoothstep(progress(frame, 24, 29));
  const recover = smoothstep(progress(frame, 29, 33));
  const relax = smoothstep(progress(frame, 33, 36));
  const scale = frame >= 36 ? 1 : 1 - 0.055 * compress + 0.073 * recover - 0.018 * relax;
  return { centerY, scale };
}

export async function mount(root, context) {
  const canvas = root.ownerDocument.createElement('canvas');
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';

  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true });
  if (!gl) throw new Error('This scene requires WebGL2.');

  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: false, antialias: true });
  renderer.setPixelRatio(1);
  renderer.setSize(WIDTH, HEIGHT, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#ffffff');
  const camera = new THREE.OrthographicCamera(0, WIDTH, HEIGHT, 0, 0.1, 16);
  camera.position.z = 8;
  camera.updateMatrixWorld();

  const wallGeometry = containerGeometry();
  const wallMaterial = flatMaterial(CONTAINER.color);
  for (const centerX of [LEFT_X, RIGHT_X]) {
    const container = new THREE.Mesh(wallGeometry, wallMaterial);
    container.position.x = centerX;
    scene.add(container);
  }

  const dotGeometry = new THREE.CircleGeometry(DOT.radius, 128);
  const dotMaterial = flatMaterial(DOT.color);
  const dot = new THREE.Mesh(dotGeometry, dotMaterial);
  scene.add(dot);

  view = { canvas, gl, renderer, scene, camera, dot, wallGeometry, wallMaterial, dotGeometry, dotMaterial };
  try {
    root.appendChild(canvas);
    await renderAt(context);
  } catch (error) {
    await dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { gl, renderer, scene, camera, dot } = view;
  const frame = Math.max(0, Math.min(LAST_FRAME, context.global_frame - context.start_frame));
  const { centerY, scale } = dotPose(frame);
  dot.position.set(LEFT_X, HEIGHT - centerY, 0);
  dot.scale.set(scale, scale, 1);
  renderer.render(scene, camera);
  gl.finish();
}

export async function dispose() {
  if (!view) return;
  const { canvas, renderer, scene, wallGeometry, wallMaterial, dotGeometry, dotMaterial } = view;
  view = null;

  scene.clear();
  wallGeometry.dispose();
  wallMaterial.dispose();
  dotGeometry.dispose();
  dotMaterial.dispose();
  renderer.dispose();
  renderer.forceContextLoss();
  canvas.remove();
}
