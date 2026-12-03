// Downstream SVG coast and section from the appearance reference, sampled only at outgoing ebb.
const WIDTH = 1280, HEIGHT = 720, MOUTH = 704;
const SVG = 'http://www.w3.org/2000/svg';
export const FONT = 'WatershedAnnotation008';
const clamp = p => Math.max(0, Math.min(1, p));
const mix = (a,b,p) => a+(b-a)*p;
const mod = (a,b) => ((a%b)+b)%b;
const smooth = (a,b,x) => {const p=clamp((x-a)/(b-a)); return p*p*(3-2*p);};
const n = v => Number(v.toFixed(2));
const xy = ([x,y]) => `${n(x)} ${n(y)}`;
const poly = points => `M${points.map(xy).join('L')}`;
const FAR_SHORE = 'M-20 181C97 150 191 180 294 164S484 130 579 143C652 153 732 151 801 133C841 123 874 117 904 115Q924 113 930 124Q904 126 894 143C876 174 851 169 831 162Q805 148 791 119C772 87 762 83 734 64Q705 42 683 16L677 -20H-20Z';
const NEAR_SHORE = `M-20 297C92 263 167 269 262 289C345 307 405 303 468 288C515 278 565 274 609 269Q666 262 ${MOUTH} 252C690 275 664 286 633 295C571 313 546 330 531 351C485 417 381 435 343 521L284 750H-20Z`;
const DRY_CAP = `M551 294Q615 269 ${MOUTH} 252Q681 275 636 289Q594 301 565 309Z`;
const BED = 'M0 522C127 510 242 527 356 536C471 545 531 578 618 597C689 613 765 620 827 647C920 687 1087 677 1280 684';
const WATER_CUT = 'M0 454H1280V684C1087 677 920 687 827 647C765 620 689 613 618 597C531 578 471 545 356 536C242 527 127 510 0 522Z';
function noise(key) {
  let h = Math.imul(key ^ 0x5b4a39, 0x45d9f3b);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function node(parent, tag, attrs = {}) {
  const el = parent.ownerDocument.createElementNS(SVG,tag);
  for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
  parent.appendChild(el);
  return el;
}
export function sheet(parent) {
  const svg = node(parent,'svg',{viewBox:'0 0 1280 720','aria-hidden':'true'});
  svg.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
  return svg;
}
function path(parent,d,attrs) { return node(parent,'path',{d,...attrs}); }
function opacity(el,value) { el.setAttribute('opacity',n(value)); }
function gradient(defs,id,attrs,stops,kind='linearGradient') {
  const fill=node(defs,kind,{id,...attrs});
  for (const [offset,color,alpha=1] of stops) node(fill,'stop',{offset,'stop-color':color,'stop-opacity':alpha});
  return `url(#${id})`;
}
function clip(defs,id,d) {return path(node(defs,'clipPath',{id}),d);}
const ref = id => `url(#${id})`;
function fineLine(parent,d,stroke,width,alpha=1) {
  return path(parent,d,{fill:'none',stroke,'stroke-width':width,'stroke-linecap':'round',opacity:alpha});
}
function type(parent,words,x,y,attrs={}) {
  const label=node(parent,'text',{x,y,fill:'#fff0d7','font-size':23,'font-family':`${FONT}, Noto Sans CJK SC, Noto Sans SC, sans-serif`,'text-anchor':'middle',...attrs});
  label.textContent=words;
  return label;
}
function annotation(parent,text,x,y,point,direction,width) {
  const label=node(parent,'g');
  const startX=direction==='right'?x+width:x;
  const bend=direction==='right'?startX+24:startX-24;
  const leader=`M${startX} ${y}H${bend}L${xy(point)}`;
  fineLine(label,leader,'#3a3d34',4.2);
  fineLine(label,leader,'#f1e7ce',1.45);
  node(label,'circle',{cx:point[0],cy:point[1],r:3.1,fill:'#deeee1',stroke:'#344747','stroke-width':1});
  node(label,'rect',{x,y:y-21,width,height:42,rx:6,fill:'#293a36','fill-opacity':.95,stroke:'#efe7cd','stroke-opacity':.63});
  type(label,text,x+width/2,y+8);
}
function scatter(parent,{seed,count,y0,y1,width,stroke,opacity:alpha}) {
  const marks=[];
  for(let i=0;i<count;i++) {
    const k=seed+i*13;
    const x=WIDTH*noise(k), y=mix(y0,y1,noise(k+1)), length=width*(.24+.76*noise(k+2));
    marks.push(`M${xy([x,y])}q${xy([length*.45,-length*.115])} ${xy([length,-length*.04])}`);
  }
  fineLine(parent,marks.join(''),stroke,1.2,alpha);
}
function makeCoast(scene,defs,id) {
  const sky=gradient(defs,id+'air',{x2:'.28',y2:'1'},[[0,'#c9d5ca'],[.7,'#a2b9b6'],[1,'#819e9f']]);
  node(scene,'rect',{width:WIDTH,height:HEIGHT,fill:sky});
  path(scene,'M0 92Q132 22 244 72T480 62Q591 8 718 70T912 83L1060 115H0Z',{fill:'#a1b0a2'});
  path(scene,'M0 103Q98 45 188 84T345 79Q449 34 525 80T665 86Q733 69 807 112L909 143H0Z',{fill:'#859785'});
  const sea=gradient(defs,id+'sea',{x1:'.8',y1:'0',x2:'.25',y2:'1'},[[0,'#a4baba'],[.16,'#73949b'],[.47,'#5d8592'],[.85,'#4e707e'],[1,'#395a67']]);
  const seaShape='M0 118Q650 112 1280 103V720H0Z';
  path(scene,seaShape,{fill:sea});
  clip(defs,id+'seaShape',seaShape);
  const wet=node(scene,'g',{'clip-path':ref(id+'seaShape')});
  const silt=gradient(defs,id+'silt',{cx:'.38',cy:'.44',r:'.56'},[[0,'#c2af8c',.7],[.4,'#b5aa8b',.4],[1,'#a69d7e',0]],'radialGradient');
  const plume=node(wet,'ellipse',{cx:707,cy:246,rx:334,ry:58,fill:silt,opacity:.6});
  const shadeFill=gradient(defs,id+'shadow',{},[[0,'#213b4b',0],[.48,'#213b4b',.24],[1,'#213b4b',0]],'radialGradient');
  const cloud=node(wet,'ellipse',{cx:1050,cy:235,rx:356,ry:90,fill:shadeFill});
  scatter(wet,{seed:2001,count:410,y0:108,y1:712,width:33,stroke:'#c3d8cd',opacity:.25});
  scatter(wet,{seed:4069,count:310,y0:126,y1:716,width:27,stroke:'#33525c',opacity:.29});
  const glints=Array.from({length:3},(_,i)=>fineLine(wet,'',['#ccdfd2','#a3c3bf','#e0e6cc'][i],[1.8,1.4,2.2][i],[.52,.58,.54][i]));
  path(scene,FAR_SHORE,{fill:'#9b9278',stroke:'#a7b29b','stroke-width':21,'stroke-linejoin':'round'});
  path(scene,NEAR_SHORE,{fill:'#9b9278',stroke:'#adad91','stroke-width':34,'stroke-linejoin':'round'});
  const farFill=gradient(defs,id+'farLand',{x1:'.15',y1:'.27',x2:'.44',y2:'1'},[[0,'#a0aea0'],[.54,'#819277'],[1,'#506c60']]);
  const nearFill=gradient(defs,id+'nearLand',{x1:'.15',y1:'.08',x2:'.46',y2:'1'},[[0,'#8e9677'],[.38,'#697b60'],[1,'#3c5149']]);
  const far=path(scene,FAR_SHORE,{fill:farFill,stroke:'#5d7465','stroke-width':2.5});
  const near=path(scene,NEAR_SHORE,{fill:nearFill,stroke:'#5d7465','stroke-width':2.5});
  clip(defs,id+'far',FAR_SHORE);
  clip(defs,id+'near',NEAR_SHORE);
  const farGroup=node(scene,'g',{'clip-path':ref(id+'far')});
  const nearGroup=node(scene,'g',{'clip-path':ref(id+'near')});
  path(farGroup,'M-35 103Q77 67 133 88T300 90Q393 78 453 101T645 108Q710 94 777 126L817 135Q729 144 648 126T444 119Q328 108 250 127T109 112Q40 104 -35 136Z',{fill:'#b1b59a',opacity:.54});
  path(farGroup,'M742 19Q775 45 819 68T914 115L930 124Q846 125 807 91T743 64Z',{fill:'#566963',opacity:.8});
  path(farGroup,'M757 53Q792 62 814 86T902 121Q866 137 827 109T757 53Z',{fill:'#a6a287',opacity:.8});
  path(nearGroup,'M-20 310Q122 273 260 304T493 294Q548 287 609 282T704 251Q664 281 630 290T515 328Q413 368 293 340T-20 372Z',{fill:'#ada586',opacity:.64});
  path(nearGroup,'M0 396Q96 353 182 379T386 374Q449 348 510 350L472 411Q391 441 376 469Q247 424 183 434T0 453Z',{fill:'#495d50',opacity:.7});
  const cap=path(nearGroup,DRY_CAP,{fill:'#c1aa81'});
  for(const [group,seed,y0,y1] of [[nearGroup,400,262,720],[farGroup,610,2,182]]) {
    scatter(group,{seed,count:530,y0,y1,width:12,stroke:'#d5c49b',opacity:.26});
    scatter(group,{seed:seed+5,count:410,y0,y1,width:11,stroke:'#344a42',opacity:.29});
  }
  fineLine(scene,`M-8 307Q120 271 264 301T480 296Q600 275 ${MOUTH} 255`,'#e0cda5',1.5,.65);
  fineLine(scene,'M823 164Q872 182 903 143Q914 132 931 128','#d6ccaf',1.5,.69);
  const markers=node(scene,'g');
  annotation(markers,'沙嘴',492,345,[672,271],'right',77);
  annotation(markers,'岬角',961,78,[924,123],'left',77);
  path(markers,`M${MOUTH} 163V201M${MOUTH} 222V247M${MOUTH-8} 163h16M${MOUTH-8} 247h16`,{fill:'none',stroke:'#f5e5c8','stroke-width':1.8,opacity:.85});
  type(markers,'口门',MOUTH,218,{'font-size':20,'paint-order':'stroke fill',stroke:'#435d5e','stroke-width':5});
  return {glints,plume,cloud,near,far,cap};
}
function arrow(x,y,sign,size) {
  const tail=x-sign*size, back=x-sign*10;
  return `M${xy([tail,y+1.5])}Q${xy([x-sign*size*.5,y-2])} ${xy([x,y])}M${xy([back,y-6.5])}L${xy([x,y])}L${xy([back,y+6.5])}`;
}
function makeSection(scene,defs,id) {
  clip(defs,id+'sectionReveal','M0 399H1280V720H0Z');
  clip(defs,id+'wetSection',WATER_CUT);
  const root=node(scene,'g',{'clip-path':ref(id+'sectionReveal')});
  const ground=gradient(defs,id+'sediment',{x1:'.05',y1:'.05',x2:'.22',y2:'1'},[[0,'#79715b'],[.61,'#62564a'],[1,'#483f38']]);
  node(root,'rect',{x:0,y:399,width:WIDTH,height:321,fill:ground});
  const rock=node(root,'g');
  for(let i=0;i<6;i++) {
    const y=519+32*i;
    fineLine(rock,`M-20 ${y}Q143 ${y-27} 339 ${y+3}T629 ${y+75}Q859 ${y+163} 1292 ${y+168}`,i%2?'#a48a6c':'#413c34',i%2?2:6,.46);
  }
  scatter(rock,{seed:7204,count:480,y0:456,y1:720,width:10,stroke:'#c5ad88',opacity:.31});
  const wet=node(root,'g',{'clip-path':ref(id+'wetSection')});
  const saline=gradient(defs,id+'saline',{x1:'.18',y1:'0',x2:'.84',y2:'.81'},[[0,'#527e88'],[.5,'#375c70'],[1,'#294a61']]);
  path(wet,WATER_CUT,{fill:saline});
  const fresh=gradient(defs,id+'fresh',{x1:'.06',y1:'0',x2:'.87',y2:'.32'},[[0,'#779693'],[.56,'#5c8791'],[1,'#528192']]);
  const upperWater=path(wet,'',{fill:fresh});
  const upperClip=clip(defs,id+'upperLane','');
  const mixStrips=Array.from({length:10},()=>path(wet,'',{fill:'#86aea9',opacity:0}));
  const wisps=fineLine(wet,'','#c2d5be',1.35,.58);
  const upper=node(wet,'g',{'clip-path':ref(id+'upperLane')});
  const ebb=[fineLine(upper,'','#35535c',6.8,.73),fineLine(upper,'','#fff1ce',3.5)];
  fineLine(root,BED,'#443f34',5,.96);
  fineLine(root,BED,'#cfb78e',1.5,.87);
  fineLine(root,'M0 454H1280','#d5e2cd',2.1,.95);
  const register=node(root,'g',{opacity:.88});
  path(register,`M${MOUTH} 430V463M${MOUTH} 471v132`,{fill:'none',stroke:'#e5dbc1','stroke-width':1.45,'stroke-dasharray':'4 5'});
  fineLine(register,`M${MOUTH-12} 454h24`,'#fff1d0',3.2);
  node(root,'rect',{x:0,y:399,width:WIDTH,height:43,fill:'#283e3e'});
  fineLine(root,'M0 399H1280','#d6c49d',1.4,.85);
  type(root,'河道',57,428,{'text-anchor':'start','font-size':21});
  type(root,'外海',1223,428,{'text-anchor':'end','font-size':21});
  type(root,'口门纵剖',MOUTH,428,{'font-size':21});
  annotation(root,'表层较淡',78,574,[183,477],'right',121);
  annotation(root,'近底较咸',1104,622,[1065,626],'left',124);
  annotation(root,'混合带',890,577,[862,536],'left',100);
  const phase=node(root,'g');
  node(phase,'rect',{x:53,y:639,width:151,height:49,rx:6,fill:'#263b3d',stroke:'#cfc4a5','stroke-width':1.15});
  type(phase,'退潮',111,672,{'font-size':27});
  fineLine(phase,arrow(177,663,1,22),'#f3e8c9',2.7);
  return {upperWater,upperClip,mixStrips,wisps,ebb};
}
export function makeEstuaryMatch(svg,id) {
  const defs=node(svg,'defs');
  const coast=makeCoast(svg,defs,id+'est-');
  const section=makeSection(svg,defs,id+'sec-');
  return {...coast,section};
}
function interfaceY(x,t) {
  const mouthWeight=Math.exp(-(((x-MOUTH-68)/289)**2));
  return 492+67*smooth(280,1155,x)+mouthWeight*7*Math.sin(x*.025-t*1.45);
}
function interfaceWidth(x) {return 1.6+36*Math.exp(-(((x-MOUTH-76)/293)**2));}
function interfacePoints(t,fraction) {
  return Array.from({length:97},(_,i)=>{const x=WIDTH*i/96;return [x,interfaceY(x,t)+fraction*interfaceWidth(x)];});
}
export function drawEstuaryMatch(match,seconds) {
  const t=seconds-101, ebbTravel=134*((6.62-6.00)*.5+t-6.62);
  const {section}=match;
  const marks=[[],[],[]];
  for(let i=0;i<138;i++) {
    const k=12801+i*7, depth=noise(k+1);
    const drift=seconds*(5+19*depth)+.42*ebbTravel;
    const x=mod(noise(k)*1350+drift,1350)-34;
    const spread=smooth(300,1120,x);
    const y=mix(198,228,smooth(120,535,x))+(depth-.5)*mix(45,177,spread);
    const length=(8+18*noise(k+2))*(1+.54*spread);
    marks[i%3].push(`M${xy([x,y])}q${xy([length*.43,-2-2*spread])} ${xy([length,-.55])}`);
  }
  match.glints.forEach((el,i)=>el.setAttribute('d',marks[i].join('')));
  match.plume.setAttribute('transform',`translate(${n(37+11*Math.sin(t*.65))} 5) rotate(-5 704 246)`);
  opacity(match.plume,.84);
  match.cloud.setAttribute('transform',`translate(${n(55*Math.sin(.26*t)+47)} ${n(7*Math.sin(.3*t))})`);
  opacity(match.cloud,.94);
  const upper=poly(interfacePoints(t,0))+'V454H0Z';
  section.upperWater.setAttribute('d',upper);
  section.upperClip.setAttribute('d',upper);
  section.mixStrips.forEach((strip,i)=>{
    const a=interfacePoints(t,(i-5)/5), b=interfacePoints(t,(i-4)/5);
    strip.setAttribute('d',poly(a.concat(b.reverse()))+'Z');
    opacity(strip,.44*Math.sin(Math.PI*(i+.5)/10));
  });
  const wisps=[];
  for(let i=0;i<20;i++) {
    const x=500+mod(43*i+23*t,520);
    const y=interfaceY(x,t)+(noise(8820+i)-.5)*interfaceWidth(x);
    wisps.push(`M${xy([x,y+3])}q17 -13 33 -3`);
  }
  section.wisps.setAttribute('d',wisps.join(''));
  const arrows=[];
  for(let i=0;i<7;i++) {
    const x=235+mod(i*151+82+ebbTravel,1057);
    const y=470+15*smooth(365,1100,x)+6*Math.sin(i*4.4);
    arrows.push(arrow(x,y,1,36+16*noise(5500+i*9)));
  }
  section.ebb.forEach(el=>el.setAttribute('d',arrows.join('')));
}
