import * as THREE from '../../assets/three.module.min.js';
import { createComposition } from '../../assets/film_composition.mjs';
import { makeEstuaryMatch, drawEstuaryMatch, node, sheet, FONT } from './estuary-match.mjs';

const WIDTH = 1280, HEIGHT = 720, START = 2784, END = 3168;
const clamp = v => Math.max(0, Math.min(1, v));
const mix = (a, b, p) => a + (b - a) * p;
const smooth = (a, b, x) => { const p = clamp((x - a) / (b - a)); return p * p * (3 - 2 * p); };
const mod = (a, b) => ((a % b) + b) % b;
const gauss = v => Math.exp(-v * v);
const rgb = value => new THREE.Color(value);
function noise(key) {
  let h = Math.imul(key ^ 0x5b4a39, 0x45d9f3b);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function field(x, z, seed) {
  const i = Math.floor(x), j = Math.floor(z);
  const a = smooth(0, 1, x - i), b = smooth(0, 1, z - j), k = seed + 17123 * i + 613 * j;
  return mix(mix(noise(k), noise(k + 17123), a), mix(noise(k + 613), noise(k + 17736), a), b);
}

// Lift the preceding drawing's actual contour paths into a plan. +X remains downstream.
function traceCoast(source) {
  const length = source.getTotalLength();
  const points = Array.from({length: 251}, (_, i) => {
    const p = source.getPointAtLength(length * i / 250);
    return [(p.x - 704) * .074, (p.y - 202) * .20];
  });
  return points.map(([x, z], i) => {
    const [endX, endZ] = points[(i + 1) % points.length];
    const dx = endX - x, dz = endZ - z;
    return {x, z, dx, dz, inverse: 1 / (dx * dx + dz * dz || 1)};
  });
}
function signedDistance(segments, x, z) {
  let inside = false, distance = Infinity;
  for (const s of segments) {
    const dx = x - s.x, dz = z - s.z;
    if ((s.z > z) !== (s.z + s.dz > z) && x < s.x + s.dx * dz / s.dz) inside = !inside;
    const p = clamp((dx * s.dx + dz * s.dz) * s.inverse);
    distance = Math.min(distance, (dx - p * s.dx) ** 2 + (dz - p * s.dz) ** 2);
  }
  return Math.sqrt(distance) * (inside ? 1 : -1);
}
const streamZ = x => -1.6 + 4.4 * Math.sin((x + 104) * .079) + 2.4 * Math.sin((x + 104) * .035);
const armZ = x => streamZ(x) - (1 - smooth(-149, -104, x)) * (27 + 2 * Math.sin(x * .17));
const otherZ = x => 38 + .14 * (x + 125) + 3 * Math.sin(x * .1);
const ridgeZ = x => 21 + 4 * Math.sin((x + 122) * .069);
const waterLevel = x => .027 * Math.max(0, -x - 48);
function makeGround(contours) {
  const {near, far, cap} = contours;
  return function sample(x, z) {
    const broad = field(x * .083, z * .081, 760), grain = field(x * .45, z * .41, 9330);
    const coastal = smooth(-69, -49, x);
    let elevation = 0, distance = -20, beach = 0, drySpit = 0;
    if (coastal > 0) {
      const a = signedDistance(near, x, z), b = signedDistance(far, x, z);
      distance = Math.max(a, b);
      const foot = Math.max(0, distance);
      const lowSpit = gauss((x + 5) / 18) * gauss((z - 17) / 14);
      const cape = gauss((x - 9) / 16) * gauss((z + 26) / 13);
      elevation = distance < 0 ? -.24 - 2.5 * smooth(0, 15, -distance)
        : .21 + (.92 + .25 * broad) * smooth(0, 8, foot)
          + (4.8 - 3.7 * lowSpit) * smooth(1, 24, foot) + cape * 4.8 * smooth(0, 12, foot)
          + (broad - .44) * 2.0 * smooth(2, 14, foot);
      beach = 1 - smooth(.9, 5.5, distance);
      if (x > -14 && x < 2 && z > 8 && z < 24) drySpit = smooth(-.4, 1.1, signedDistance(cap, x, z));
    }
    if (coastal < 1) {
      const u = 1 - smooth(-112, -54, x);
      const d = Math.min(Math.abs(z - streamZ(x)), x < -104 ? Math.abs(z - armZ(x)) : Infinity,
        x < -111 ? Math.abs(z - otherZ(x)) : Infinity);
      const width = mix(4.9, 1.75, u);
      const shelf = smooth(width * .69, width + 5, d);
      const divide = (14 + 4 * Math.sin(x * .13)) * gauss((z - ridgeZ(x)) / 8) * gauss((x + 132) / 30);
      const back = (15 + 12 * broad) * gauss((z + 46 + 8 * Math.sin(x * .052)) / 17) * gauss((x + 145) / 50);
      const farRange = (18 + 16 * broad) * gauss((x + 170) / 32) * (.49 + .51 * Math.sin(z * .095 + .7) ** 2);
      const rolling = (3 + broad * 4) * smooth(4, 21, d) * (.45 + .55 * u);
      const inland = waterLevel(x) - .58 + shelf * (1.22 + rolling + divide + back + farRange + (grain - .5) * (1.1 + 1.8 * u));
      elevation = mix(inland, elevation, coastal);
      beach = mix(.63 * (1 - smooth(width, width + 4, d)), beach, coastal);
    }
    return {elevation, broad, grain, beach, drySpit, distance};
  };
}
function surfaceGrid(bounds, step, sample) {
  const [x0, x1, z0, z1] = bounds;
  const cols = Math.ceil((x1 - x0) / step), rows = Math.ceil((z1 - z0) / step);
  const positions = [], colors = [], indices = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const x = mix(x0, x1, i / cols), z = mix(z0, z1, j / rows);
      const [y, c] = sample(x, z);
      positions.push(x, y, z);
      colors.push(c.r, c.g, c.b);
      if (i < cols && j < rows) {
        const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1;
        indices.push(a, c, b, b, c, c + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
function addLandscape(scene, ground, owned) {
  const moss = rgb('#697b60'), olive = rgb('#929276'), dark = rgb('#404e45');
  const wet = rgb('#766e58'), dune = rgb('#c1aa81'), earth = rgb('#837761');
  const color = new THREE.Color();
  const geo = surfaceGrid([-206, 92, -97, 112], .71, (x, z) => {
    const p = ground(x, z);
    color.copy(moss).lerp(olive, smooth(.35, .88, p.broad) * .9)
      .lerp(dark, smooth(.55, .89, p.grain) * .42).lerp(earth, smooth(.63, .94, p.broad) * .45)
      .lerp(wet, p.beach * .72).lerp(dune, Math.max(p.drySpit * .96, .55 * p.beach * smooth(.38, .74, p.grain)))
      .multiplyScalar(.94 + .15 * p.grain);
    return [p.elevation, color];
  });
  const material = new THREE.MeshStandardMaterial({vertexColors: true, roughness: 1});
  scene.add(new THREE.Mesh(geo, material));
  owned.push(geo, material);
}
function addSky(scene, owned) {
  const geo = new THREE.SphereGeometry(420, 28, 16);
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: {horizon: {value: rgb('#c0cfc5')}, zenith: {value: rgb('#829fa6')}, warm: {value: rgb('#e5ddc4')}},
    vertexShader: `varying vec3 skyPoint;
      void main(){ skyPoint=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 skyPoint; uniform vec3 horizon,zenith,warm;
      void main(){ vec3 dir=normalize(skyPoint);
        vec3 color=mix(horizon,zenith,smoothstep(-.03,.54,dir.y));
        float light=pow(max(0.,dot(dir,normalize(vec3(-.5,.25,-.4)))),5.);
        float haze=.5+.5*sin(23.*dir.y+2.7*sin(dir.z*6.)+1.3*cos(dir.x*8.));
        color=mix(color,warm,light*(.31+.18*haze)); gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  });
  const sky = new THREE.Mesh(geo, material);
  sky.renderOrder = -2;
  scene.add(sky);
  owned.push(geo, material);
}
function addWater(scene, ground, owned) {
  const sea = rgb('#4e707e'), silt = rgb('#9c9b80'), river = rgb('#678e98');
  const color = new THREE.Color();
  const geo = surfaceGrid([-205, 105, -215, 215], 1.45, (x, z) => {
    const coastal = smooth(-65, -46, x);
    const d = ground(x, z).distance;
    const flats = coastal * (1 - smooth(0, 10, Math.abs(d))) * (1 - smooth(18, 55, x));
    const plume = gauss((z + 2.5 - .16 * x) / (7.2 + .21 * Math.max(x, 0))) * gauss((x - 7) / 25);
    color.copy(sea).lerp(river, .68 * (1 - coastal)).lerp(silt, .44 * flats + .29 * plume * (1 - flats));
    return [waterLevel(x), color];
  });
  const material = new THREE.ShaderMaterial({
    vertexColors: true,
    uniforms: {clock: {value: 116}, tidal: {value: 0}, horizon: {value: rgb('#abc1bd')}, gloss: {value: rgb('#a5c1be')}},
    vertexShader: `varying vec3 vTint,vWorld;
      void main(){ vTint=color; vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vTint,vWorld; uniform float clock,tidal; uniform vec3 horizon,gloss;
      void main(){
        vec2 p=vWorld.xz; float x=p.x-clock*1.05;
        float a=sin(x*2.67+p.y*.36+1.4*sin(p.y*.77+x*.32));
        float b=sin(x*.96-p.y*.61+.5*cos(p.y*.93-clock*.28));
        float coast=exp(-pow((p.x-4.)/17.,2.)-pow((p.y+1.)/13.,2.));
        float salt=sin(.65*p.x+.57*p.y+clock*1.1+1.4*sin(.32*p.x-.41*p.y-clock*.95));
        vec3 ink=vTint*(1.+.062*b+.043*a+.06*tidal*coast*salt);
        vec3 eye=cameraPosition-vWorld; float d=length(eye);
        float grazing=1.-clamp(normalize(eye).y,0.,1.);
        ink=mix(ink,gloss,.11*grazing+.19*pow(max(0.,a*b),4.));
        ink=mix(ink,horizon,.74*smoothstep(58.,237.,d));
        gl_FragColor=vec4(ink,1.);
        #include <colorspace_fragment>
      }`
  });
  scene.add(new THREE.Mesh(geo, material));
  owned.push(geo, material);
  return material.uniforms;
}

// Each moving stroke is reconstructed in a world-space lane with a feathered head and tail.
function createTraces(scene, count, ink, owned) {
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(new Float32Array(count * 18), 3).setUsage(THREE.DynamicDrawUsage);
  const strength = new THREE.BufferAttribute(new Float32Array(count * 6), 1).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', position);
  geometry.setAttribute('strength', strength);
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: {ink: {value: rgb(ink)}},
    vertexShader: `attribute float strength; varying float a;
      void main(){a=strength; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying float a; uniform vec3 ink;
      void main(){gl_FragColor=vec4(ink,a);
        #include <colorspace_fragment>
      }`
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  owned.push(geometry, material);
  return {position, strength, count};
}
function stroke(traces, index, tail, head, half, alpha) {
  const [x, y, z] = tail, [a, b, c] = head;
  const h = Math.hypot(a - x, c - z) || 1, nx = (c - z) * half / h, nz = (x - a) * half / h;
  traces.position.array.set([x,y,z, (x+a)/2+nx,(y+b)/2,(z+c)/2+nz, a,b,c, x,y,z, a,b,c, (x+a)/2-nx,(y+b)/2,(z+c)/2-nz], index * 18);
  traces.strength.array.set([0,alpha,alpha*.48,0,alpha*.48,alpha*.76], index * 6);
}
function stockTraces(scene, ground, resources) {
  const crest = createTraces(scene, 116, '#f5e1b4', resources);
  const capLine = createTraces(scene, 100, '#d1c3a6', resources);
  const courses = createTraces(scene, 180, '#d8ebdf', resources);
  const tidal = createTraces(scene, 40, '#d6c5a0', resources);
  const point = (x, z, delta = .18) => [x, ground(x, z).elevation + delta, z];
  function draw(t, seconds) {
    const ridge1 = smooth(3.12, 4.08, t), ridge2 = ridge1 * (1 - .48 * smooth(5.53, 6.2, t));
    const river1 = smooth(5.48, 6.3, t), river2 = river1 * (1 - .37 * smooth(8.06, 8.92, t));
    const salt = smooth(8.00, 9.24, t) * (1 - .39 * smooth(10.5, 11.56, t));
    for (let i = 0; i < crest.count; i++) {
      const x = -156 + i * .42;
      const p = i / crest.count;
      stroke(crest, i, point(x, ridgeZ(x)), point(x + .62, ridgeZ(x + .62)), .24, ridge2 * smooth(0, .14, p) * (1 - smooth(.80, 1, p)));
    }
    for (let i = 0; i < capLine.count; i++) {
      const side = i < 50 ? -1 : 1, lane = Math.floor((i % 50) / 10);
      const p = mod(seconds * .52 + (i % 10) * .109 + .073 * lane, 1);
      const x = -145 + 6.1 * lane + 4.2 * p;
      const z = ridgeZ(x) + side * (1 + 12.8 * p);
      stroke(capLine, i, point(x, z, .14), point(x + .65, z + side * 1.9, .14), .21, .85 * ridge1 * (1 - .72 * smooth(5.6, 7.4, t)) * smooth(0, .19, p) * (1 - smooth(.8, 1, p)));
    }
    for (let i = 0; i < courses.count; i++) {
      const key = 12801 + i * 7, seed = noise(key), lane = noise(key + 1);
      if (i < 108) {
        // Same seed family, global epoch and continuing ebb drift as the inherited surface.
        const speed = 1.6 + lane * 2.5;
        const x = -41 + mod(seed * 115 + speed * (seconds - 116) + .074 * ((5 + 19 * lane) * 116 + .42 * 1164.46), 115);
        const spread = smooth(-19, 56, x);
        const zAt = k => mix(-.7, -2 + .20 * k, spread) + (lane - .5) * mix(11, 64, spread) + .69 * Math.sin(.21 * k + i);
        const length = .8 + 2.5 * noise(key + 2) + 1.6 * spread;
        const alpha = (.54 + .18 * lane) * smooth(-41, -38, x) * (1 - smooth(67, 74, x));
        stroke(courses, i, [x, waterLevel(x) + .063, zAt(x)], [x + length, waterLevel(x + length) + .063, zAt(x + length)], .10 + .11 * spread, alpha);
      } else {
        const isArm = i % 3 === 0, isOther = i % 9 === 1;
        const start = isOther ? -150 : isArm ? -148 : -154;
        const end = isOther ? -114 : isArm ? -104 : -39;
        const x = start + mod(seed * (end - start) + seconds * (2.3 + .59 * lane), end - start);
        const length = 1.4 + 1.9 * noise(key + 2);
        const zAt = k => (isOther ? otherZ(k) : isArm ? armZ(k) : streamZ(k)) + (lane - .5) * mix(2.05, 4.2, smooth(-105, -54, k));
        const alpha = (.45 + .5 * river2) * smooth(start, start + 5, x) * (1 - smooth(end - 5, end, x));
        stroke(courses, i, [x, waterLevel(x) + .08, zAt(x)], [x + length, waterLevel(x + length) + .08, zAt(x + length)], .13 + .13 * river1, alpha);
      }
    }
    for (let i = 0; i < tidal.count; i++) {
      const k = 9200 + i * 31, p = mod(seconds * (.133 + .014 * (i % 4)) + noise(k), 1);
      const x = -7 + 42 * p, lane = noise(k + 1) - .5;
      const zAt = (xx, q) => lane * (11 + 19 * q) + .18 * xx + 2.4 * Math.sin(.21 * xx + 7 * lane - 1.45 * t);
      stroke(tidal, i, [x,.089,zAt(x,p)], [x+2.5,.089,zAt(x+2.5,p+.06)], .17, .71 * salt * smooth(0,.15,p) * (1-smooth(.76,1,p)));
    }
    for (const buffer of [crest, capLine, courses, tidal]) {
      buffer.position.needsUpdate = true;
      buffer.strength.needsUpdate = true;
    }
    return salt;
  }
  return draw;
}

function makeInset(svg, id) {
  const out = node(svg, 'g');
  const defs = node(out, 'defs');
  const clip = node(defs,'clipPath',{id:id+'-stone-crop'});
  node(clip,'rect',{width:342,height:185,rx:5});
  const wetStone = node(defs,'linearGradient',{id:id+'-stone-light',x1:0,y1:0,x2:'.55',y2:1});
  for (const [offset,color] of [[0,'#a9ad9d'],[.46,'#777f75'],[1,'#505a56']]) node(wetStone,'stop',{offset,'stop-color':color});
  const shine = node(defs,'radialGradient',{id:id+'-stone-wash'});
  node(shine,'stop',{offset:0,'stop-color':'#dfe8d6','stop-opacity':.63});
  node(shine,'stop',{offset:1,'stop-color':'#dfe8d6','stop-opacity':0});
  const box = node(out,'g',{transform:'translate(45 486)'});
  node(box,'rect',{x:-4,y:1,width:350,height:195,rx:8,fill:'#1c3438',opacity:.32});
  const art = node(box,'g',{'clip-path':`url(#${id}-stone-crop)`});
  const path = (d,attrs) => node(art,'path',{d,...attrs});
  node(art,'rect',{width:342,height:185,fill:`url(#${id}-stone-light)`});
  path('M0 99Q86 75 123 70L225 0H0Z',{fill:'#5f6d63'});
  path('M0 138L145 185H0Z',{fill:'#64706a'});
  path('M217 185L300 111L342 115V185Z',{fill:'#727a6d'});
  node(art,'ellipse',{cx:179,cy:43,rx:186,ry:47,transform:'rotate(-14 179 43)',fill:`url(#${id}-stone-wash)`});
  for (let i = 0; i < 420; i++) {
    const k=35101+i*9;
    node(art,'ellipse',{cx:342*noise(k),cy:185*noise(k+1),rx:.35+3.55*noise(k+2),ry:.22+1.24*noise(k+3),fill:i%3?'#3d4d46':'#d7d5b6',opacity:.11+.20*noise(k+4)});
  }
  path('M178 51Q183 48 191 51L211 62Q213 66 207 68L176 73Q172 73 173 67Z',{fill:'#b4a285',stroke:'#686858','stroke-width':1.3});
  path('M179 54L191 53L207 63',{fill:'none',stroke:'#d2c4a3','stroke-width':1.2});
  const seam = 'M-23 25C33 42 67 60 109 76S173 88 207 111S283 149 363 178';
  path(seam,{fill:'none',stroke:'#bfc5ac','stroke-width':15,opacity:.53,transform:'translate(0 2)'});
  path(seam,{fill:'none',stroke:'#303b37','stroke-width':12.6});
  path(seam,{fill:'none',stroke:'#49666d','stroke-width':6.9});
  const stream = path(seam,{fill:'none',stroke:'#cde6dc','stroke-width':2.1,'stroke-linecap':'round',pathLength:360,'stroke-dasharray':'16 48 8 27','stroke-opacity':.91});
  const feeder = 'M153 39C149 56 127 64 122 80';
  path(feeder,{fill:'none',stroke:'#6a8c91','stroke-width':3.3,'stroke-linecap':'round',opacity:.77});
  const arrival = path(feeder,{fill:'none',stroke:'#e0e9d6','stroke-width':1.6,pathLength:60,'stroke-dasharray':'7 53','stroke-linecap':'round'});
  node(box,'rect',{width:342,height:185,rx:5,stroke:'#e5debe','stroke-width':1.3,fill:'none'});
  return {out, box, stream, arrival};
}
function addTag(svg, word) {
  const group = node(svg,'g');
  const line = node(group,'path',{stroke:'#f2e6c8','stroke-width':1.35,fill:'none'});
  const dot = node(group,'circle',{r:3,fill:'#f3e4bd',stroke:'#4a645e','stroke-width':1.4});
  const label = node(group,'g');
  const width = word.length * 20 + 19;
  node(label,'rect',{x:0,y:-17,width,height:34,rx:4,fill:'#283d3b','fill-opacity':.92,stroke:'#d9dcc1','stroke-opacity':.58});
  const text = node(label,'text',{x:width/2,y:6.6,'text-anchor':'middle','font-family':`${FONT}, Noto Sans CJK SC, sans-serif`,'font-size':19,fill:'#f9edcf'});
  text.textContent=word;
  return {group,line,dot,label,width};
}
function showTag(tag, camera, ground, origin, dx, dy, weight) {
  const vector = new THREE.Vector3(...origin);
  const ndc = vector.clone().project(camera);
  let visible = weight > .001 && Math.abs(ndc.x) < .92 && Math.abs(ndc.y) < .9 && ndc.z > -1 && ndc.z < 1;
  if (visible) {
    const eye = camera.position;
    const steps = Math.ceil(eye.distanceTo(vector) / .9);
    for (let i=1;i<steps;i++) {
      const p=i/steps, x=mix(eye.x,vector.x,p), z=mix(eye.z,vector.z,p), y=mix(eye.y,vector.y,p);
      if (ground(x,z).elevation > y + .22) { visible = false; break; }
    }
  }
  tag.group.setAttribute('opacity', visible ? weight : 0);
  if (!visible) return;
  const x=(ndc.x+1)*WIDTH/2, y=(1-ndc.y)*HEIGHT/2;
  const end=x+dx, labelX=dx<0?end-tag.width:end;
  tag.label.setAttribute('transform',`translate(${labelX} ${y+dy})`);
  tag.line.setAttribute('d',`M${x} ${y}L${x+dx*.57} ${y+dy}H${end}`);
  tag.dot.setAttribute('cx',x);
  tag.dot.setAttribute('cy',y);
}

let mounted;
export async function mount(root, context) {
  const composition = createComposition(root,{layers:[{id:'world',order:0},{id:'notes',order:1},{id:'match',order:2}]});
  try {
    const doc = root.ownerDocument;
    const face = new FontFace(FONT, `url(${new URL('../../assets/NotoSansCJK-Regular.ttc',import.meta.url).href})`);
    try {
      await face.load();
      doc.fonts.add(face);
      composition.own(() => doc.fonts.delete(face));
    } catch { /* Keep the film's CJK fallback stack. */ }
    await doc.fonts.ready;
    const id = context.namespace;
    const matchSVG = sheet(composition.layer('match'));
    const match = makeEstuaryMatch(matchSVG, id+'-match-');
    const ground = makeGround({near:traceCoast(match.near),far:traceCoast(match.far),cap:traceCoast(match.cap)});
    const annotations = sheet(composition.layer('notes'));
    const tags = [addTag(annotations,'分水岭'),addTag(annotations,'汇流'),addTag(annotations,'河口')];
    const inset = makeInset(annotations,id);
    const canvas = doc.createElement('canvas');
    canvas.style.cssText='display:block;width:100%;height:100%';
    composition.layer('world').appendChild(canvas);
    const gl = canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true});
    if (!gl) throw new Error('WebGL2 is required for the sea-side view');
    let renderer;
    const resources=[];
    composition.own(() => {
      for (const item of resources) item.dispose();
      renderer?.dispose();
      const extension = gl.getExtension('WEBGL_lose_context');
      if (extension && !gl.isContextLost()) extension.loseContext();
      canvas.remove();
    });
    renderer = new THREE.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false});
    renderer.setPixelRatio(1);
    renderer.setSize(WIDTH,HEIGHT,false);
    const scene=new THREE.Scene();
    scene.fog=new THREE.Fog('#aebfba',83,255);
    const camera=new THREE.PerspectiveCamera(42,WIDTH/HEIGHT,.2,680);
    const skylight=new THREE.HemisphereLight('#eef5e5','#7a7867',2.05);
    const sun=new THREE.DirectionalLight('#ffeed0',1.42);
    sun.position.set(-45,65,-58);
    scene.add(skylight,sun);
    addSky(scene,resources);
    addLandscape(scene,ground,resources);
    const water = addWater(scene,ground,resources);
    const drawTraces = stockTraces(scene,ground,resources);
    mounted={composition,match,matchSVG,annotations,renderer,scene,camera,ground,water,drawTraces,tags,inset};
    await renderAt(context);
  } catch (error) {
    mounted=undefined;
    await composition.dispose();
    throw error;
  }
}
export async function renderAt(context) {
  const frame=Math.max(START,Math.min(END,context.global_frame)), t=(frame-START)/24, seconds=frame/24;
  const {match,matchSVG,annotations,renderer,scene,camera,ground,water,drawTraces,tags,inset}=mounted;
  const matchVisible=frame<START+12;
  matchSVG.style.visibility=matchVisible?'visible':'hidden';
  annotations.style.visibility=matchVisible?'hidden':'visible';
  if (matchVisible) drawEstuaryMatch(match,seconds);
  // Low reverse angle settles, then the foreground drops in frame as the valley opens behind it.
  const lift = smooth(1.12, 5.0, t), settle = smooth(.5, 1.42, t);
  camera.position.set(mix(39.2-.75*settle,63,lift),mix(3.15,31.5,lift),mix(20,14,lift));
  camera.fov=mix(39,43,lift);
  camera.lookAt(mix(-18,-52,lift),mix(1.1,4.9,lift),mix(.75,-5,lift));
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  water.clock.value=seconds;
  water.tidal.value=drawTraces(t,seconds);
  renderer.render(scene,camera);

  const rx=-131, rz=ridgeZ(rx);
  showTag(tags[0],camera,ground,[rx,ground(rx,rz).elevation+.76,rz],-34,-26,smooth(4.10,4.59,t)*(1-.36*smooth(6.9,8.4,t)));
  showTag(tags[1],camera,ground,[-104,waterLevel(-104)+.45,streamZ(-104)],40,-32,smooth(5.85,6.53,t)*(1-.33*smooth(8.9,10.1,t)));
  showTag(tags[2],camera,ground,[1,.45,0],53,-19,smooth(8.21,8.92,t));
  const recall=smooth(11.6,12.76,t);
  inset.out.setAttribute('opacity',recall);
  inset.out.setAttribute('transform',`translate(0 ${12*(1-recall)})`);
  inset.stream.setAttribute('stroke-dashoffset',-mod(seconds*48,109));
  inset.arrival.setAttribute('stroke-dashoffset',-mod(seconds*42,60));
}
export async function dispose() {
  const state=mounted;
  mounted=undefined;
  if (state) await state.composition.dispose();
}
