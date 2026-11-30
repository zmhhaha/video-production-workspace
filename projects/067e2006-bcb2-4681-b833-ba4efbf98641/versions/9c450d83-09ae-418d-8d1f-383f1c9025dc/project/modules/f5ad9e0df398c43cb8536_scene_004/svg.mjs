// The room uses these same SVG and object-space seed helpers as its predecessor.
const SVG = 'http://www.w3.org/2000/svg';

export function element(parent, name, attributes = {}) {
  const node = parent.ownerDocument.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  parent.appendChild(node);
  return node;
}

export function gradient(defs, kind, id, geometry, stops) {
  const paint = element(defs, kind, { id, ...geometry });
  for (const [offset, color, opacity = 1] of stops) {
    element(paint, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity });
  }
}

export function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(1664525, value) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}
