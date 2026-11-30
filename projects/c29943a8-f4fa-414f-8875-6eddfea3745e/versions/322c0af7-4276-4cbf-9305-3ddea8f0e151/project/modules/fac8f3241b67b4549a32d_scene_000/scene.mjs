import * as THREE from '../../assets/three.module.min.js';

const WIDTH = 1280;
const HEIGHT = 720;
const CENTERLINE = 360;
const LEFT_CENTER = 430;
const RIGHT_CENTER = 850;
const SQUARE_SIZE = 200;
const STROKE = 8;
const DOT_RADIUS = 14;
const DOT_START = 240;
const CHARCOAL = '#17191D';
const FRAME_WHITE = '#FFFFFF';
const DOT_BLUE = '#3590FF';
const MOVE_FRAME = 51;
const SETTLE_FRAME = 125;

let mounted;

function addSquare(scene, horizontalBar, verticalBar, material, id, centerX) {
  const square = new THREE.Group();
  square.name = id;
  square.position.set(centerX, HEIGHT - CENTERLINE, 0);
  const inset = (SQUARE_SIZE - STROKE) / 2;

  // Horizontal bars own the corners. The shorter vertical bars meet them flush.
  for (const direction of [-1, 1]) {
    const horizontal = new THREE.Mesh(horizontalBar, material);
    horizontal.position.y = direction * inset;
    square.add(horizontal);

    const vertical = new THREE.Mesh(verticalBar, material);
    vertical.position.x = direction * inset;
    square.add(vertical);
  }
  scene.add(square);
}

function dotX(frame) {
  if (frame <= MOVE_FRAME) return DOT_START;
  if (frame >= SETTLE_FRAME) return LEFT_CENTER;
  const u = (frame - MOVE_FRAME) / (SETTLE_FRAME - MOVE_FRAME);
  const progress = u * u * (3 - 2 * u);
  return DOT_START + (LEFT_CENTER - DOT_START) * progress;
}

export async function mount(root, context) {
  await dispose();
  const canvas = root.ownerDocument.createElement('canvas');
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: true });
  if (!gl) throw new Error('WebGL2 is required for this scene');

  const owned = { canvas, gl, renderer: null, geometries: [], materials: [] };
  mounted = owned;
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: false, antialias: true });
    owned.renderer = renderer;
    renderer.setPixelRatio(1);
    renderer.setSize(WIDTH, HEIGHT, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(CHARCOAL);
    const camera = new THREE.OrthographicCamera(0, WIDTH, HEIGHT, 0, 0.1, 20);
    camera.position.z = 10;

    const horizontalBar = new THREE.PlaneGeometry(SQUARE_SIZE, STROKE);
    const verticalBar = new THREE.PlaneGeometry(STROKE, SQUARE_SIZE - 2 * STROKE);
    const disc = new THREE.CircleGeometry(DOT_RADIUS, 96);
    owned.geometries.push(horizontalBar, verticalBar, disc);
    const white = new THREE.MeshBasicMaterial({ color: FRAME_WHITE, toneMapped: false });
    const blue = new THREE.MeshBasicMaterial({ color: DOT_BLUE, toneMapped: false });
    owned.materials.push(white, blue);

    addSquare(scene, horizontalBar, verticalBar, white, 'left-frame', LEFT_CENTER);
    addSquare(scene, horizontalBar, verticalBar, white, 'right-frame', RIGHT_CENTER);
    const dot = new THREE.Mesh(disc, blue);
    dot.name = 'blue-dot';
    // The opaque disc is nearer the camera, so the white bar never cuts through it.
    dot.position.set(DOT_START, HEIGHT - CENTERLINE, 1);
    scene.add(dot);
    Object.assign(owned, { scene, camera, dot });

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
  dot.position.x = dotX(frame);
  renderer.render(scene, camera);
}

export async function dispose() {
  const owned = mounted;
  mounted = undefined;
  if (!owned) return;
  for (const geometry of owned.geometries) geometry.dispose();
  for (const material of owned.materials) material.dispose();
  if (owned.renderer) {
    owned.renderer.dispose();
    owned.renderer.forceContextLoss();
  } else {
    owned.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  owned.canvas.remove();
}
