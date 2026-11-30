import * as THREE from '../../assets/three.module.min.js';

const WIDTH = 1280;
const HEIGHT = 720;
const MIDLINE_Y = 360;
const LEFT_X = 430;
const RIGHT_X = 850;
const BOX_SIZE = 200;
const STROKE = 4;
const DOT_RADIUS = 14;
const BACKGROUND_COLOR = 0x202328;
const LEFT_BOX_COLOR = 0xffffff;
const RIGHT_BOX_COLOR = 0xffffff;
const DOT_COLOR = 0x3b82f6;

// Scene-relative cues within the confirmed 168-frame recording interval.
const MOVE_START = 52;
const SETTLED = 150;

let mounted = null;

function flatMaterial(color) {
  return new THREE.MeshBasicMaterial({ color, transparent: false, opacity: 1, toneMapped: false });
}

function makeBox(centerX, material, rectangle) {
  const box = new THREE.Group();
  box.position.set(centerX, HEIGHT - MIDLINE_Y, 0);
  const barOffset = (BOX_SIZE - STROKE) / 2;
  for (const sign of [-1, 1]) {
    const horizontal = new THREE.Mesh(rectangle, material);
    horizontal.position.y = sign * barOffset;
    horizontal.scale.set(BOX_SIZE, STROKE, 1);
    box.add(horizontal);

    const vertical = new THREE.Mesh(rectangle, material);
    vertical.position.x = sign * barOffset;
    vertical.scale.set(STROKE, BOX_SIZE - 2 * STROKE, 1);
    box.add(vertical);
  }
  return box;
}

function centerXAt(frame) {
  // Clamping extends the two holds to any seeks outside the scene.
  const u = Math.max(0, Math.min(1, (frame - MOVE_START) / (SETTLED - MOVE_START)));
  const progress = u * u * (3 - 2 * u);
  return LEFT_X + (RIGHT_X - LEFT_X) * progress;
}

export async function mount(root, context) {
  const canvas = root.ownerDocument.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: true });
  if (!gl) throw new Error('WebGL2 is required for this scene.');

  const renderer = new THREE.WebGLRenderer({ canvas, context: gl });
  renderer.setPixelRatio(1);
  renderer.setSize(WIDTH, HEIGHT, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  canvas.style.display = 'block';
  canvas.style.width = '1280px';
  canvas.style.height = '720px';

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BACKGROUND_COLOR);
  const camera = new THREE.OrthographicCamera(0, WIDTH, HEIGHT, 0, 0.1, 20);
  camera.position.z = 10;

  const rectangle = new THREE.PlaneGeometry(1, 1);
  const circle = new THREE.CircleGeometry(DOT_RADIUS, 96);
  const leftMaterial = flatMaterial(LEFT_BOX_COLOR);
  const rightMaterial = flatMaterial(RIGHT_BOX_COLOR);
  const dotMaterial = flatMaterial(DOT_COLOR);
  const dot = new THREE.Mesh(circle, dotMaterial);

  // Keep the predecessor's mesh order and depth separation. The disk
  // covers each intersected bar locally while retaining its full silhouette.
  scene.add(makeBox(LEFT_X, leftMaterial, rectangle), makeBox(RIGHT_X, rightMaterial, rectangle), dot);
  mounted = { canvas, renderer, camera, scene, dot, rectangle, circle, leftMaterial, rightMaterial, dotMaterial };
  try {
    root.appendChild(canvas);
    await renderAt(context);
  } catch (error) {
    await dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { renderer, scene, camera, dot } = mounted;
  const frame = context.global_frame - context.start_frame;
  dot.position.set(centerXAt(frame), HEIGHT - MIDLINE_Y, 1);
  renderer.render(scene, camera);
}

export async function dispose() {
  if (!mounted) return;
  const { canvas, renderer, scene, rectangle, circle, leftMaterial, rightMaterial, dotMaterial } = mounted;
  mounted = null;
  scene.clear();
  rectangle.dispose();
  circle.dispose();
  leftMaterial.dispose();
  rightMaterial.dispose();
  dotMaterial.dispose();
  renderer.dispose();
  renderer.forceContextLoss();
  canvas.remove();
}
