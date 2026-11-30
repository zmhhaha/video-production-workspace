import * as THREE from '../../assets/three.module.min.js';

const WIDTH = 1280;
const HEIGHT = 720;

// Layout is specified in frame pixels, with y measured down from the top.
const CONTAINER = {
  centerX: [432, 848],
  outerWidth: 288,
  mouthY: 296,
  bottomY: 528,
  wall: 16,
  color: '#333333',
};
const DOT = {
  radius: 32,
  color: '#1765e5',
  outsideY: 212,
  insideY: 414,
};

// Offsets on the host's silent 48-frame scene interval.
const DEPARTURE_FRAME = 2;
const ABOVE_LEFT_FRAME = 12;
const ABOVE_RIGHT_FRAME = 30;
const ARRIVAL_FRAME = 40;
const DARKEN_START_FRAME = 20;
const RIGHT_WALL_COLOR = '#283848';

let mounted = null;

function containerGeometry() {
  const halfWidth = CONTAINER.outerWidth / 2;
  const innerHalfWidth = halfWidth - CONTAINER.wall;
  const depth = CONTAINER.bottomY - CONTAINER.mouthY;
  const innerFloor = -depth + CONTAINER.wall;

  // A single opaque U silhouette. The mouth faces positive world y.
  const outline = new THREE.Shape();
  outline.moveTo(-halfWidth, 0);
  outline.lineTo(-halfWidth, -depth);
  outline.lineTo(halfWidth, -depth);
  outline.lineTo(halfWidth, 0);
  outline.lineTo(innerHalfWidth, 0);
  outline.lineTo(innerHalfWidth, innerFloor);
  outline.lineTo(-innerHalfWidth, innerFloor);
  outline.lineTo(-innerHalfWidth, 0);
  outline.closePath();
  return new THREE.ShapeGeometry(outline);
}

function easedProgress(frame, start, end) {
  const progress = Math.min(1, Math.max(0, (frame - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

function placeDisk(dot, frame) {
  // Each leg finishes before the next begins. During the traverse the disk's
  // lower edge is at y=244, a full 52 px above both rims.
  const rise = easedProgress(frame, DEPARTURE_FRAME, ABOVE_LEFT_FRAME);
  const traverse = easedProgress(frame, ABOVE_LEFT_FRAME, ABOVE_RIGHT_FRAME);
  const descent = easedProgress(frame, ABOVE_RIGHT_FRAME, ARRIVAL_FRAME);
  const [leftX, rightX] = CONTAINER.centerX;
  const lift = DOT.insideY - DOT.outsideY;
  const x = leftX + (rightX - leftX) * traverse;
  const y = DOT.insideY - lift * rise + lift * descent;
  dot.position.set(x, HEIGHT - y, 0);
}

export async function mount(root, context) {
  if (mounted) throw new Error('Scene is already mounted');

  const canvas = root.ownerDocument.createElement('canvas');
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw new Error('This scene requires WebGL2');

  const resources = { canvas, gl, renderer: null, geometries: [], materials: [] };
  mounted = resources;
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: false });
    resources.renderer = renderer;
    renderer.setPixelRatio(1);
    renderer.setSize(WIDTH, HEIGHT, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#ffffff');
    const camera = new THREE.OrthographicCamera(0, WIDTH, HEIGHT, 0, 0.1, 20);
    camera.position.z = 10;

    const walls = containerGeometry();
    resources.geometries.push(walls);
    const gray = new THREE.MeshBasicMaterial({ color: CONTAINER.color });
    const rightWall = gray.clone();
    const rightWallTarget = new THREE.Color(RIGHT_WALL_COLOR);
    resources.materials.push(gray, rightWall);
    for (const [index, centerX] of CONTAINER.centerX.entries()) {
      const container = new THREE.Mesh(walls, index === 0 ? gray : rightWall);
      container.position.set(centerX, HEIGHT - CONTAINER.mouthY, 0);
      scene.add(container);
    }

    const disk = new THREE.CircleGeometry(DOT.radius, 128);
    resources.geometries.push(disk);
    const blue = new THREE.MeshBasicMaterial({ color: DOT.color });
    resources.materials.push(blue);
    const dot = new THREE.Mesh(disk, blue);
    scene.add(dot);

    Object.assign(resources, { scene, camera, dot, gray, rightWall, rightWallTarget });
    root.appendChild(canvas);
    await renderAt(context);
  } catch (error) {
    await dispose();
    throw error;
  }
}

export async function renderAt(context) {
  if (!mounted) throw new Error('Scene must be mounted before rendering');
  const { renderer, scene, camera, dot, gray, rightWall, rightWallTarget } = mounted;
  const frame = context.global_frame - context.start_frame;
  placeDisk(dot, frame);

  // Reach the deeper gray before descent, with the exact inherited gray at entry.
  const emphasis = easedProgress(frame, DARKEN_START_FRAME, ABOVE_RIGHT_FRAME);
  rightWall.color.lerpColors(gray.color, rightWallTarget, emphasis);
  renderer.render(scene, camera);
}

export async function dispose() {
  if (!mounted) return;
  const { renderer, gl, canvas, scene, geometries, materials } = mounted;
  mounted = null;
  if (scene) scene.clear();
  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) material.dispose();
  if (renderer) {
    renderer.dispose();
    renderer.forceContextLoss();
  } else {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  canvas.remove();
}
