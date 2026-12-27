import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as street} from './art/street.mjs';
import {draw as brush} from './art/brush.mjs';
import {draw as paper} from './art/paper.mjs';
import {R,mix,gate,pixels} from './pixel.mjs';
import {campus,wetRoad} from './outside.mjs';
import {perform} from './douhao.mjs';
import {page,nib} from './writing.mjs';
import {pose,arm,palm,fingers,freeHand} from './yiming.mjs';
import {market} from './market.mjs';
import {commuter} from './walk.mjs';

let stage,c;
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  const el=root.ownerDocument.createElement('canvas');
  el.width=1280;el.height=720;el.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('film').appendChild(el);
  stage.own(()=>{el.remove();el.width=el.height=0});
  c=el.getContext('2d',{alpha:false});
}
function windowView(frame,g){
  campus(c,frame,g,false);
  c.save();c.translate(195,107);c.scale(4/3,.8);c.translate(-191,-102);
  c.beginPath();c.rect(55,83,243,35);c.clip();
  street(c,frame,{unit:true});wetRoad(c,g-3687);c.restore();
  campus(c,frame,g,true);
  study(c,frame,{unit:true,part:'room'});
  c.fillStyle='#30162d40';c.fillRect(0,0,42,116);
}
function desk(frame,f,pitch,p){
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
  paper(c,frame,{unit:true});page(c,f);c.restore();
  c.save();const {oval}=pixels(c);
  const a=gate(f,7,53),b=gate(f,112,121);
  c.globalAlpha=(.38-.18*a)*(1-b);
  const sx=mix(114,p.tipX-1,a),sy=mix(158,p.tipY+1,a);
  oval(sx,sy,5-2*a,1,'#a35242');oval(sx+1,sy,2-a,1,'#703441');c.restore();
}
function writingCamera(f){
  const pitch=1+.83*gate(f,11,42),push=gate(f,42,80);
  const s=1+.43*gate(f,11,42)+.92*push;
  const left=120/1.43*gate(f,11,42)+12.8*push;
  c.translate(-left*s,180-(117+63*pitch-18.5*push)*s);c.scale(s,s);
  return pitch;
}
function atDesk(frame,f,g){
  const pitch=writingCamera(f),p=pose(f,g,nib(f),pitch);
  windowView(frame,g);arm(c,p,false);
  drawCharacter(c,{part:'shirt',x:42,y:87,s:2});
  c.fillStyle='#93344059';c.fillRect(31,p.y+38,45,4);
  c.save();c.translate(p.x,p.y);c.rotate(p.nod);c.translate(-p.x,-p.y);
  c.fillStyle='#94eaf3';c.fillRect(p.x+43,p.y-21,2,49);c.fillRect(p.x+40,p.y+28,4,9);
  drawCharacter(c,{part:'head',s:2.2,...p.face});c.restore();
  desk(frame,f,pitch,p);
  c.save();c.beginPath();c.rect(86,117,210,80);c.clip();arm(c,p,false);c.restore();
  arm(c,p,true);palm(c,p);
  c.save();c.translate(p.gx,p.gy);c.scale(1.1,p.length);
  const shine=gate(f,16,39);
  brush(c,frame,{unit:true,x:0,y:0,angle:p.angle,shine:shine<1?shine:0,glyph:(ctx,index)=>drawCharacter(ctx,{part:'glyph',index,x:0,y:0,s:1,color:'#482336'})});
  c.restore();fingers(c,p);freeHand(c);perform(c,f);
}
function lateBus(frame,f,g){
  // Settle before he starts pumping his arms. The surface and shoes share this transform.
  const u=gate(f,138,167),s=mix(.735,1,u);
  c.translate(160,90);c.scale(s,s);c.translate(-mix(151,160,u),-mix(64,90,u));
  c.fillStyle='#97dfe9';c.fillRect(-100,-100,540,360);
  c.save();c.translate(146,48);c.scale(.68,.68);c.translate(-194,-92);
  c.beginPath();c.rect(-60,-19,425,111);c.clip();campus(c,frame,g,false);campus(c,frame,g,true);c.restore();
  market(c,f);commuter(c,f);
}
export async function renderAt(context){
  const f=Math.min(264,Math.max(0,context.local_frame)),g=context.start_frame+f;
  const frame={...context,local_frame:g-3495,global_frame:g};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  if(f<138)atDesk(frame,f,g);else lateBus(frame,f,g);
  c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();stage=null;c=null;
}
