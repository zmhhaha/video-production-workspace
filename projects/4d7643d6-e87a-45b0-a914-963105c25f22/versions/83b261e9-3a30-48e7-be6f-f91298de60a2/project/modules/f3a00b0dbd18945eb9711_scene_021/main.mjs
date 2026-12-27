import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as school} from './art/school.mjs';
import {draw as street} from './street.mjs';
import {draw as brush} from './art/brush.mjs';
import {draw as paper} from './art/paper.mjs';
import {afterRain} from './outside.mjs';
import {paperLight,writing,search} from './writing.mjs';
import {pose,arm,palm,fingers,freeHand} from './yiming.mjs';
import {perform} from './douhao.mjs';
import {R,gate,pixels} from './pixel.mjs';

let stage,c;
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  const el=root.ownerDocument.createElement('canvas');
  el.width=1280;el.height=720;el.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('film').appendChild(el);
  stage.own(()=>{el.remove();el.width=el.height=0});
  c=el.getContext('2d',{alpha:false});
}

function windowView(frame,close,f,g){
  c.save();
  if(!close){c.translate(-61,-19);c.scale(4/3,4/3)}
  school(c,{...frame,local_frame:g-183},{unit:true});
  c.restore();
  c.save();
  if(!close){c.translate(195,107);c.scale(4/3,.8);c.translate(-191,-102)}
  c.beginPath();c.rect(55,83,243,35);c.clip();
  street(c,frame,{unit:true});
  afterRain(c,f,g,close,'road');c.restore();
  afterRain(c,f,g,close,'campus');
  study(c,frame,{unit:true,part:'room'});
  c.fillStyle='#30162d40';c.fillRect(0,0,42,116);
}

function table(frame,close,f,q){
  const pitch=close?1.83:1;
  c.save();c.translate(0,117);c.scale(1,pitch);c.translate(0,-117);
  study(c,frame,{unit:true,part:'desk'});
  c.fillStyle='#a1f3ff';c.globalAlpha=.14;
  for(let j=0;j<53;j++){
    const x=216-j*1.34;
    c.fillRect(R(x),120+j,38,1);c.fillRect(R(x+43),120+j,8,1);
  }
  c.restore();
  c.save();c.translate(33,18*(pitch-1));
  study(c,frame,{unit:true,part:'rest'});study(c,frame,{unit:true,part:'lip'});c.restore();
  c.save();c.translate(195,117+20*pitch);c.scale(1.125,1.05*pitch);c.translate(-200,-139);
  paper(c,frame,{unit:true});paperLight(c,close,f,q);writing(c,close?1:0);c.restore();
  if(!close){
    c.save();c.globalAlpha=.38*gate(f,179,200);
    const {oval}=pixels(c);oval(114,158,5,1,'#a35242');oval(115,158,2,1,'#703441');c.restore();
  }
}

export async function renderAt(context){
  const f=Math.max(0,Math.min(203,context.local_frame)),g=context.start_frame+f;
  const frame={...context,local_frame:g-3495,global_frame:g};
  const close=f<89, q=search(f), p=pose(f,g);
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  if(close){c.translate(-120,-152.1747);c.scale(1.43,1.43)}
  windowView(frame,close,f,g);
  function actorPlane(){
    c.save();
    if(close){c.translate(57,136);c.scale(.91,.91);c.translate(-48,-136)}
  }
  actorPlane();arm(c,p,false);
  drawCharacter(c,{part:'shirt',x:42,y:87,s:2});
  c.fillStyle='#93344059';c.fillRect(31,p.y+38,45,4);
  c.save();c.translate(p.x,p.y);c.rotate(p.nod);c.translate(-p.x,-p.y);
  c.fillStyle='#94eaf3';c.fillRect(p.x+43,p.y-21,2,49);c.fillRect(p.x+40,p.y+28,4,9);
  drawCharacter(c,{part:'head',s:2.2,...p.face});c.restore();c.restore();
  table(frame,close,f,q);
  actorPlane();
  if(!close){
    // Only the part of the far sleeve already beyond the torso may cross the desk edge.
    c.save();c.beginPath();c.rect(86,117,50,36);c.clip();arm(c,p,false);c.restore();
  }
  arm(c,p,true);palm(c,p);
  c.save();c.translate(p.gx,p.gy);c.scale(1.1,1.1);
  const shine=gate(f,176,196);
  brush(c,frame,{unit:true,x:0,y:0,angle:p.angle,shine:shine<1?shine:0,glyph:(ctx,index)=>drawCharacter(ctx,{part:'glyph',index,x:0,y:0,s:1,color:'#482336'})});
  c.restore();fingers(c,p);freeHand(c,f,q);c.restore();
  if(!close)perform(c,f);
  c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();
  stage=null;c=null;
}
