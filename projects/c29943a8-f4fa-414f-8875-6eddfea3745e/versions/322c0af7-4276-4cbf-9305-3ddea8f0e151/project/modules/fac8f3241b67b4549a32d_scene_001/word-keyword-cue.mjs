import * as scene from "/project/modules/fac8f3241b67b4549a32d_scene_001/scene.mjs";
const cues = [{"start":20,"end":24,"text":"\u53f3\u8fb9"}];
let label;

export async function mount(root, context) {
  await scene.mount(root, context);
  label = document.createElement('div');
  label.setAttribute('data-word-keyword', '');
  Object.assign(label.style, {
    position: 'absolute', left: '50%', bottom: '8%', zIndex: '10',
    transform: 'translate(-50%, 0)', maxWidth: '80%',
    textAlign: 'center', boxSizing: 'border-box',
    background: '#102239', color: '#f8f9fa', padding: '0.27em 0.55em',
    borderRadius: '0.3em', border: '3px solid #69e2c1', fontWeight: '700',
    fontFamily: 'sans-serif', fontSize: 'clamp(22px, 4vw, 52px)', pointerEvents: 'none',
  });
  label.hidden = true;
  root.appendChild(label);
}

export async function renderAt(context) {
  await scene.renderAt(context);
  const frame = context.local_frame;
  const cue = cues.find(item => item.start <= frame && frame < item.end);
  label.hidden = !cue;
  if (cue) {
    label.textContent = cue.text;
    const progress = Math.min(1, (frame - cue.start) / 4);
    label.style.transform = 'translate(-50%, ' + (0.25 * (1 - progress)) + 'em)';
  }
}

export async function dispose() {
  label?.remove();
  await scene.dispose();
}
