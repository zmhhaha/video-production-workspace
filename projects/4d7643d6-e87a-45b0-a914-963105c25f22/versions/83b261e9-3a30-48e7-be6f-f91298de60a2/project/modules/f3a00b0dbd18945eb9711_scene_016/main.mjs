import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as paper} from './art/paper.mjs';
import {draw as brush} from './art/brush.mjs';
import {outside,lanePlate} from './window.mjs';
import {R,mix,pixels} from './tools.mjs';
import {motion,manuscript} from './writing.mjs';
import {behind,embrace} from './comma.mjs';
import {farArm,nearArm,tiltHead,speaking,rod} from './boy.mjs';

let stage,screen,bend;
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  function surface(w,h,show){
    const canvas=root.ownerDocument.createElement('canvas');
    canvas.width=w;canvas.height=h;
    if(show){
      canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
      stage.layer('film').appendChild(canvas);
    }
    stage.own(()=>{canvas.remove();canvas.width=canvas.height=0});
    return canvas.getContext('2d',{alpha:show,willReadFrequently:show});
  }
  screen=surface(1280,720,true);bend=surface(320,180,false);lanePlate(bend);
}

function room(c,frame,m){
  const light={...frame,local_frame:frame.global_frame-1864};
  const {r}=pixels(c),[x,y]=m.page,s=m.rise,desk=m.desk;
  c.save();c.translate(0,desk-117);
  outside(c,frame,bend);
  r(0,110,320,10,'#733847');r(0,112,320,5,'#41223a');
  c.translate(0,-6);study(c,light,{part:'room',unit:true});c.restore();
  const widen=1+1.39*s;
  c.save();c.translate(x,desk);c.scale(widen,(180-desk)/63);c.translate(-166,-117);
  study(c,light,{part:'desk',unit:true});c.restore();
  c.save();c.translate(mix(113,x+32,s),mix(125,y-48,s));
  c.scale(1.75*m.k,1.75*m.k);c.translate(-161,-121);
  for(const part of ['rest','lip'])study(c,frame,{part,unit:true});c.restore();
  c.save();c.translate(m.side-91,desk);c.scale(1,(180-desk)/63);c.translate(0,-117);
  for(let j=117;j<180;j++){
    const u=91-R(.6*(j-117));
    r(-32,j,32+u,1,'#4d263a');r(-32,j,28+u,1,j%21===0?'#502639':'#733847');
    r(u-4,j,5,1,'#3c1c35');r(u-2,j,3,1,'#8a3534');r(u,j,2,1,'#f2923c');
    if(j<173)r(u+1,j,2,1,'#ffcf66');
  }
  c.restore();
}

// Yiming leans over the desk. Only his waist is behind its side, the hood and shoulders clear it.
function shoulders(c,m,b){
  const {r}=pixels(c);
  const above=m.page[1]-9;
  c.save();c.beginPath();c.moveTo(0,0);c.lineTo(145,0);c.lineTo(145,above);
  c.lineTo(m.page[0]+7,above);c.lineTo(m.page[0]-34,180);c.lineTo(0,180);c.closePath();c.clip();
  r(b.chest-36,b.collar+67,67,48,'#252139');r(b.chest-32,b.collar+72,61,39,'#344568');
  r(b.chest-23,b.collar+76,21,2,'#386fb0');
  drawCharacter(c,{part:'shirt',x:b.chest,y:b.collar,s:1.75});c.restore();
}

function sheet(c,m,frame){
  const [x,y,s,t]=m.page,{oval}=pixels(c);
  c.save();c.translate(x,y);c.scale(s,t);c.translate(-139,-143);
  paper(c,frame,{unit:true});
  c.save();c.globalAlpha=.23;
  for(let j=0;j<42;j++){
    const a=193-j*.87;
    c.fillStyle='#fffde6';c.fillRect(a,139+j*.5,56,.5);
    c.fillStyle='#fffce0a1';c.fillRect(a-7,139+j*.5,7,.5);
  }
  c.restore();c.restore();
  manuscript(c,m);
  c.save();
  const h=m.cy+14,shade=m.cx-16;
  oval(shade,h,18,3,'#98505215');oval(shade+4,h,12,2,'#98505210');
  c.globalAlpha=m.rise*.62;
  oval(m.cx+34,h+2,26,4,'#85435923');oval(m.cx+38,h,17,3,'#8543591d');
  c.globalAlpha=.55;oval(m.tip[0]-1,m.tip[1]+3+R(m.lift*.88),3,1,'#aa685554');c.restore();
}

export async function renderAt(context){
  const f=Math.max(0,Math.min(168,context.local_frame)),g=context.start_frame+f;
  const frame={...context,local_frame:f,global_frame:g};
  const c=screen,m=motion(f),b=m.boy;
  c.reset();c.imageSmoothingEnabled=false;c.fillStyle='#a5e7ec';c.fillRect(0,0,1280,720);
  c.save();c.scale(4,4);
  room(c,frame,m);
  farArm(c,b);shoulders(c,m,b);
  const background=c.getImageData(0,0,576,464);
  drawCharacter(c,{part:'head',x:b.x,y:b.y,s:b.scale,t:g/24,look:b.look,down:1,emotion:b.emotion,blink:b.blink});
  speaking(c,b);tiltHead(c,b,background);nearArm(c,b);
  sheet(c,m,frame);
  behind(c,m);
  rod(c,m,()=>brush(c,frame,{unit:true,x:150,y:125,angle:-.35,glyph:(g,index)=>drawCharacter(g,{part:'glyph',index,x:0,y:0,s:1,color:'#502132'})}));
  embrace(c,m);c.restore();
  const [left,top,width]=m.lens;
  c.drawImage(c.canvas,R(left),R(top),R(width),R(R(width)*9/16),0,0,1280,720);
}
export async function dispose(){
  if(stage)await stage.dispose();
  stage=screen=bend=null;
}
