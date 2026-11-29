import * as THREE from '../../assets/three.module.min.js';

// Coordinates in this recipe are authored in screen pixels from the top left.
const WIDTH = 1280;
const HEIGHT = 720;
const CONTAINER = { width: 300, top: 304, bottom: 540, stroke: 12, color: '#33373d' };
const LEFT_X = 424;
const RIGHT_X = 856;
const RIGHT_DESTINATION_COLOR = '#181b20';
const DOT = { radius: 38, color: '#1764e8', travelY: 220, restY: 464 };
const LAST_FRAME = 47;
const LIFT_START = 2;
const CROSS_START = 14;
const LOWER_START = 28;
const REST_START = 40;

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

function easedProgress(frame, first, last) {
  const u = Math.max(0, Math.min(1, (frame - first) / (last - first)));
  return u * u * (3 - 2 * u);
}

function dotPose(frame) {
  const lift = easedProgress(frame, LIFT_START, CROSS_START);
  const cross = easedProgress(frame, CROSS_START, LOWER_START);
  const lower = easedProgress(frame, LOWER_START, REST_START);

  // The clamped travel intervals enforce axis-aligned motion. During the
  // crossing the disk's bottom is at y=258, 46 px above both rims.
  return {
    centerX: LEFT_X + (RIGHT_X - LEFT_X) * cross,
    centerY: DOT.restY + (DOT.travelY - DOT.restY) * (lift - lower),
    cross,
  };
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
  const rightWallMaterial = wallMaterial.clone();
  const rightDestinationColor = new THREE.Color(RIGHT_DESTINATION_COLOR);

  const leftContainer = new THREE.Mesh(wallGeometry, wallMaterial);
  leftContainer.position.x = LEFT_X;
  scene.add(leftContainer);

  const rightContainer = new THREE.Mesh(wallGeometry, rightWallMaterial);
  rightContainer.position.x = RIGHT_X;
  scene.add(rightContainer);

  const dotGeometry = new THREE.CircleGeometry(DOT.radius, 128);
  const dotMaterial = flatMaterial(DOT.color);
  const dot = new THREE.Mesh(dotGeometry, dotMaterial);
  scene.add(dot);

  view = {
    canvas, gl, renderer, scene, camera, dot, wallGeometry, wallMaterial,
    rightWallMaterial, rightDestinationColor, dotGeometry, dotMaterial,
  };
  try {
    root.appendChild(canvas);
    await renderAt(context);
  } catch (error) {
    await dispose();
    throw error;
  }
}

export async function renderAt(context) {
  const { gl, renderer, scene, camera, dot, wallMaterial, rightWallMaterial, rightDestinationColor } = view;
  const frame = Math.max(0, Math.min(LAST_FRAME, context.global_frame - context.start_frame));
  const { centerX, centerY, cross } = dotPose(frame);
  dot.position.set(centerX, HEIGHT - centerY, 0);

  // The destination reaches its final shade at the start of the descent.
  rightWallMaterial.color.lerpColors(wallMaterial.color, rightDestinationColor, cross);
  renderer.render(scene, camera);
  gl.finish();
}

export async function dispose() {
  if (!view) return;
  const { canvas, renderer, scene, wallGeometry, wallMaterial, rightWallMaterial, dotGeometry, dotMaterial } = view;
  view = null;

  scene.clear();
  wallGeometry.dispose();
  wallMaterial.dispose();
  rightWallMaterial.dispose();
  dotGeometry.dispose();
  dotMaterial.dispose();
  renderer.dispose();
  renderer.forceContextLoss();
  canvas.remove();
}
