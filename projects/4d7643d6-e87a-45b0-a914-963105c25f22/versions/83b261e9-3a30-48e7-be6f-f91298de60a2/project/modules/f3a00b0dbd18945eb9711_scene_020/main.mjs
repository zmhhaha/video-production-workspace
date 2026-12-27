import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as room} from './art/study.mjs';
import {draw as school} from './art/school.mjs';
import {draw as street} from './art/street.mjs';
import {draw as pen} from './art/brush.mjs';
import {draw as paper} from './art/paper.mjs';
import {weather,air} from './weather.mjs';
import {listener,arm,palm,fingers,nearSleeve,fringe} from './listener.mjs';
import {perform} from './douhao.mjs';
import {leaf} from './page.mjs';
import {R,gate} from './pixel.mjs';

let stage,c;
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  const el=root.ownerDocument.createElement('canvas');
  el.width=1280;el.height=720;el.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('film').appendChild(el);
  stage.own(()=>{el.remove();el.width=el.height=0});
  c=el.getContext('2d',{alpha:false});
}

// Keep the bottom of the table at the foot of the image throughout the tilt.
function camera(f){
  const open=gate(f,2,40),read=gate(f,149,192);
  const z=1+.43*read,pitch=1+.83*read;
  c.translate(-120*read,180-z*(117+63*pitch));c.scale(z,z);
  return {open,read,pitch};
}
function desk(frame,pitch,f){
  c.save();c.translate(0,117);c.scale(1,pitch);c.translate(0,-117);
  room(c,frame,{unit:true,part:'desk'});
  const clear=gate(f,12,65);
  c.fillStyle='#a1f3ff';c.globalAlpha=clear*.14;
  for(let j=0;j<53;j++){
    const x=216-j*1.34;
    c.fillRect(R(x),120+j,38,1);c.fillRect(R(x+43),120+j,8,1);
  }
  c.restore();
  c.save();c.translate(33,18*(pitch-1));
  room(c,frame,{unit:true,part:'rest'});room(c,frame,{unit:true,part:'lip'});c.restore();
  c.save();c.translate(195,117+20*pitch);c.scale(1.125,1.05*pitch);c.translate(-200,-139);
  leaf(c,f,()=>paper(c,frame,{unit:true}));c.restore();
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(203,context.local_frame)),g=context.start_frame+f;
  const frame={...context,local_frame:f+192,global_frame:g};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  const {open,read,pitch}=camera(f);
  c.save();c.translate(-61*(1-open),-19*(1-open));c.scale((4-open)/3,(4-open)/3);
  school(c,{...frame,local_frame:g-183},{unit:true});
  c.save();c.beginPath();c.rect(99-44*open,84-open,168+75*open,35);c.clip();
  street(c,frame,{unit:true});c.restore();c.restore();
  weather(c,f,g,open);
  room(c,frame,{unit:true,part:'room'});
  c.fillStyle='#30162d40';c.fillRect(0,0,42,116);
  const p=listener(f,g,read),s=1-.09*open;
  function actorPlane(){c.save();c.translate(48+9*open,136);c.scale(s,s);c.translate(-48,-136)}
  actorPlane();arm(c,p,false);
  drawCharacter(c,{part:'shirt',x:42,y:87,s:2});
  c.fillStyle='#93344059';c.fillRect(31,p.y+38,45,4);
  c.save();c.translate(p.x,p.y);c.rotate(p.nod);c.translate(-p.x,-p.y);
  c.fillStyle='#94eaf3';c.fillRect(p.x+43,p.y-21,2,49);c.fillRect(p.x+40,p.y+28,4,9);
  const head=()=>drawCharacter(c,{part:'head',s:2.2,...p.face});
  head();fringe(c,p,head);c.restore();c.restore();
  desk(frame,pitch,f);
  actorPlane();arm(c,p,true);palm(c,p);
  c.save();c.translate(p.gx,p.gy);c.scale(1.1,1.1);
  pen(c,frame,{unit:true,x:0,y:0,angle:p.angle,glyph:(ctx,index)=>drawCharacter(ctx,{part:'glyph',index,x:0,y:0,s:1,color:'#482336'})});
  c.restore();fingers(c,p);nearSleeve(c,p);c.restore();
  perform(c,f,open);air(c,f);c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();
  stage=null;c=null;
}
