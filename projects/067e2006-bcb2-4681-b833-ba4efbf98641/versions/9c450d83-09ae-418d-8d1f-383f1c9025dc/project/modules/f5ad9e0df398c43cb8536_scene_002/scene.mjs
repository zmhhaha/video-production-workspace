import { buildDiagram, element, label } from './diagram.mjs';

const LAST_FRAME = 167;
const Y = 360;
const RESULT_X = 972;
const BASELINE = 403;
const GOLD = '#ffdf9f';
let scene;

function ease(frame, start, end) {
  const t = Math.max(0, Math.min(1, (frame - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

function set(node, attrs) {
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
}

function at(x, y) {
  return `translate(${x} ${y})`;
}

function resultText(parent, parts) {
  const text = element(parent, 'text', { x: RESULT_X, y: BASELINE, fill: GOLD, 'font-size': 58, 'text-anchor': 'middle' });
  for (const [value, size] of parts) element(text, 'tspan', { 'font-size': size }).textContent = value;
  return text;
}

function buildEquation(lettering) {
  const equation = element(lettering, 'g', { 'data-object': 'equation_symbols' });
  const divide = label(equation, '÷', { x: 432, y: BASELINE - 1, 'text-anchor': 'middle', fill: '#a7c7db', 'font-size': 40 });
  const approx = label(equation, '≈', { x: 789, y: BASELINE - 1, 'text-anchor': 'middle', fill: '#a7c7db', 'font-size': 39 });
  const distanceRule = element(equation, 'path', { d: 'M 169 430 H 397', fill: 'none', stroke: '#bce9f4', 'stroke-width': 2, 'stroke-linecap': 'round' });
  const result = element(equation, 'g', { 'data-object': 'travel_time' });
  const seconds = resultText(result, [['500', 58], ['秒', 33]]);
  const minutes = resultText(result, [['约', 30], ['8', 58], ['分', 33], ['20', 58], ['秒', 33]]);
  const rule = element(result, 'path', { d: 'M 864 430 H 1080', fill: 'none', stroke: '#e9bc76', 'stroke-width': 1.6, 'stroke-linecap': 'round' });
  const caveat = label(result, '随地日距离略有变化', { x: RESULT_X, y: 472, 'text-anchor': 'middle', fill: '#b5cddb', 'font-size': 22, 'letter-spacing': 1 });
  return { equation, divide, approx, distanceRule, seconds, minutes, rule, caveat };
}

export async function mount(root, context) {
  await dispose();
  const diagram = buildDiagram(root, context.namespace);
  const owned = { ...diagram, ...buildEquation(diagram.lettering) };
  scene = owned;
  const fonts = root.ownerDocument.fonts;
  try {
    await fonts.load(`400 24px '${diagram.font}'`, '平均约1.5亿公里真空中约30万公里/秒太阳地球示意图，非等比例传播过程压缩呈现÷≈500秒8分20秒随地日距离略有变化');
  } catch {
    // Keep the same local CJK fallback chain as the preceding shot.
  }
  await fonts.ready;
  if (scene === owned) await renderAt(context);
}

function placeRoute(frame) {
  const lift = ease(frame, 1, 30) * (1 - ease(frame, 146, LAST_FRAME));
  const scale = mix(1, 0.86, lift);
  const focusY = mix(Y, 205, lift);
  const layout = `${at(640, focusY)} scale(${scale}) ${at(-640, -Y)}`;
  set(scene.route, { transform: layout });
  set(scene.journey, { transform: layout });
  set(scene.names, { transform: layout });

  // Screen-space x keeps moving right during the diagram's scale changes.
  const progress = frame / LAST_FRAME;
  const pulseX = 936 + 60 * (0.73 * progress + 0.27 * progress ** 4);
  const diagramX = 640 + (pulseX - 640) / scale;
  set(scene.ray, { transform: `${at(diagramX, Y)} scale(0.76)` });
  set(scene.leader, { d: `M ${pulseX} 378 V 391 L 824 418 V 423` });
  const detach = ease(frame, 0, 12);
  set(scene.brackets, { opacity: 1 - detach });
  set(scene.projections, { opacity: 0.8 * (1 - detach) });
  set(scene.track, { opacity: 1 - 0.30 * lift });
}

function assembleOperands(frame) {
  const distanceMove = ease(frame, 1, 28);
  const speedMove = ease(frame, 4, 32);
  const away = ease(frame, 143, 155);
  set(scene.distance, {
    transform: at(mix(0, -387, distanceMove), mix(0, BASELINE - 232, distanceMove) - 9 * away),
    opacity: 1 - away
  });
  set(scene.speedText, {
    transform: at(mix(0, -222, speedMove), mix(0, BASELINE - 518, speedMove) - 9 * away),
    opacity: 1 - away
  });
  const detach = 1 - ease(frame, 0, 12);
  set(scene.distanceQualifier, { opacity: detach });
  set(scene.speedQualifier, { opacity: detach });
  set(scene.leader, { opacity: 0.62 * detach });
  set(scene.leaderDot, { opacity: detach });

  // The distance term briefly carries the variability cue. Speed stays fixed.
  const distanceCue = ease(frame, 95, 104) * (1 - ease(frame, 123, 139));
  set(scene.distanceValue, { fill: distanceCue > 0 ? '#f5fcff' : '#e8f5fc' });
  set(scene.distanceRule, { opacity: 0.78 * distanceCue });
}

function showTravelTime(frame) {
  set(scene.equation, { opacity: 1 - ease(frame, 143, 155) });
  set(scene.divide, { opacity: ease(frame, 19, 29) });
  set(scene.approx, { opacity: ease(frame, 30, 39) });
  // Fixed center and baseline make seconds and minutes readings of one result.
  const secondsIn = ease(frame, 32, 42);
  set(scene.seconds, { opacity: secondsIn * (1 - ease(frame, 65, 71)) });
  set(scene.minutes, { opacity: ease(frame, 71, 78) });
  set(scene.rule, { opacity: 0.62 * secondsIn });
  const caveatIn = ease(frame, 109, 121);
  set(scene.caveat, { opacity: caveatIn, transform: at(0, 5 * (1 - caveatIn)) });
}

export async function renderAt(context) {
  const frame = Math.max(0, Math.min(LAST_FRAME, context.global_frame - context.start_frame));
  placeRoute(frame);
  assembleOperands(frame);
  showTravelTime(frame);
}

export async function dispose() {
  if (scene) scene.art.remove();
  scene = undefined;
}
