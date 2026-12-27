import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as room} from './art/study.mjs';
import {draw as school} from './art/school.mjs';
import {draw as pen} from './art/brush.mjs';
import {draw as paper} from './art/paper.mjs';
import {weather} from './weather.mjs';
import {listener,arm,palm,fingers,nearSleeve} from './listener.mjs';
import {perform} from './douhao.mjs';
import {writing} from './writing.mjs';

let stage,c;
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  const el=root.ownerDocument.createElement('canvas');
  el.width=1280;el.height=720;el.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('film').appendChild(el);
  stage.own(()=>{el.remove();el.width=el.height=0});
  c=el.getContext('2d',{alpha:false});
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(191,context.local_frame)),g=context.start_frame+f;
  const frame={...context,local_frame:f,global_frame:g};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  c.save();c.translate(-61,-19);c.scale(4/3,4/3);
  school(c,{...frame,local_frame:g-183},{unit:true});c.restore();
  weather(c,f,g);
  room(c,frame,{unit:true,part:'room'});
  c.fillStyle='#30162d40';c.fillRect(0,0,42,116);
  const p=listener(f,g);
  arm(c,p,false);
  drawCharacter(c,{part:'shirt',x:42,y:87,s:2});
  c.fillStyle='#93344059';c.fillRect(31,p.y+38,45,4);
  c.fillStyle='#94eaf3';c.fillRect(p.x+43,p.y-21,2,49);c.fillRect(p.x+40,p.y+28,4,9);
  drawCharacter(c,{part:'head',s:2.2,...p.face});
  room(c,frame,{unit:true,part:'desk'});
  c.save();c.translate(33,0);room(c,frame,{unit:true,part:'rest'});room(c,frame,{unit:true,part:'lip'});c.restore();
  c.save();c.translate(195,137);c.scale(1.125,1.05);c.translate(-200,-139);
  paper(c,frame,{unit:true});writing(c);c.restore();
  arm(c,p,true);palm(c,p);
  c.save();c.translate(p.gx,p.gy);c.scale(1.1,1.1);
  pen(c,frame,{unit:true,x:0,y:0,angle:p.angle,glyph:(ctx,index)=>drawCharacter(ctx,{part:'glyph',index,x:0,y:0,s:1,color:'#482336'})});
  c.restore();fingers(c,p);nearSleeve(c,p);
  perform(c,f);c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();
  stage=null;c=null;
}
