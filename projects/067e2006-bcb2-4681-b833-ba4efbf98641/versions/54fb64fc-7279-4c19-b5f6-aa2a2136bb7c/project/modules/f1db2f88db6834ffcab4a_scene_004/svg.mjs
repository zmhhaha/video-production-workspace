const SVG = 'http://www.w3.org/2000/svg';
export const NS = 'f1db2f88db6834ffcab4a_scene_004';
const GOLD = '#ffdb7d';

export function add(parent, tag, attributes = {}) {
  const element = parent.ownerDocument.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  parent.append(element);
  return element;
}

export function set(element, name, value) {
  element.setAttribute(name, String(value));
}

export function paint(defs, type, name, geometry, stops) {
  const id = `${NS}-${name}`;
  const gradient = add(defs, type, { id, ...geometry });
  for (const [offset, color, opacity = 1] of stops) {
    add(gradient, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity });
  }
  return `url(#${id})`;
}

export function drawReception(parent, defs, name) {
  const footprint = add(parent, 'g', {
    'data-object': 'palm_highlight', transform: 'translate(1019 340)', opacity: 0
  });
  const glow = paint(defs, 'radialGradient', `${name}-footprint-glow`, {}, [
    [0, '#ffdb7d', .70], [.50, '#ffdb7d', .30], [1, '#ffdb7d', 0]
  ]);
  const core = paint(defs, 'linearGradient', `${name}-footprint-core`, { x1: 0, x2: 1, y1: 0, y2: 1 }, [
    [0, '#fff4cc'], [.42, GOLD], [1, '#ffc064']
  ]);
  add(footprint, 'ellipse', { cx: 0, cy: 0, rx: 23, ry: 15, fill: glow });
  add(footprint, 'path', {
    d: 'M-10 0 C-8 -5 -2 -8 5 -7 C12 -6 15 -1 13 4 C10 9 2 10 -4 7 C-8 5 -11 3 -10 0 Z',
    fill: core
  });
  return footprint;
}
