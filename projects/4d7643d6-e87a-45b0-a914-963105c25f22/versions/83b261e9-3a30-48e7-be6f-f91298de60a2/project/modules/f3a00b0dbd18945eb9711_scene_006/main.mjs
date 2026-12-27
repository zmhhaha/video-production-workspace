import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as brush} from './art/brush.mjs';
import {outside} from './window.mjs';
import {sheet} from './sheet.mjs';
import {embrace} from './douhao.mjs';
import {R,mix,gate,pixels,cubic} from './poses.mjs';

let stage, screen;
const unit={unit:true};
// Dimensions in the previous desk field. Both sides of the embrace use this socket.
const angle=-.2, a=Math.cos(angle), b=Math.sin(angle);
const rod={x:183.25,y:119.5,angle,at:(u,v=0)=>[183.25+1.25*(a*u+b*v),119.5+1.25*(b*u-a*v)]};
const strand=[219.25,114.375,222,116.375,224.5,115.125,228,117.25];

// Start in reading position, let the eyes lead the tilt, then favour the
// free edge. Leave the full underside of the curling tail inside the crop.
function view(f){
  const out=gate(f,1.88*24,81),back=gate(f,4.52*24,139);
  const crane=gate(f,55,82);
  return {x:199-8*out+33*back,y:116.25-32.75*crane+31.875*back,scale:8.8-2.8*out+6*back,sky:crane-back,back};
}
function saddle(c,frame,part){
  c.save();c.translate(193,117.5);c.scale(1.25,1.25);c.translate(-161,-121);
  study(c,frame,{unit:true,part});c.restore();
}
function inkBrush(c,frame){
  c.save();c.translate(rod.x,rod.y);c.scale(1.25,1.25);
  c.save();c.rotate(angle);c.beginPath();c.rect(-46,-12,67,24);c.rect(21,-4,2,8);c.rect(23,-3.5,5,7);c.rect(28,-4,9,8);c.restore();c.clip();
  brush(c,frame,{...unit,x:0,y:0,angle,shine:1,glyph:(g,index)=>drawCharacter(g,{part:'glyph',index,x:-2,y:0,s:1,color:'#411e34'})});
  const f=frame.local_frame;
  if(f>43&&f<65){
    c.rotate(angle);c.scale(.125,.125);const {r}=pixels(c);
    const x=R(mix(-256,-74,gate(f,43,65)));
    c.globalAlpha=gate(f,43,48)*(1-gate(f,59,65));
    r(x-31,-24,54,48,'#fff79826');r(x-24,-24,5,48,'#fffcc236');
    r(x-17,-24,34,3,'#fff6a6');r(x-8,-26,17,7,'#ffffcd');r(x-2,-31,4,17,'#fffff5');
  }
  c.restore();
  // One quiet filament, continuous with the damp underside. No deflection yet.
  c.save();c.scale(.125,.125);const {oval}=pixels(c);
  const [x,y,u,v,p,q,j,k]=strand;
  for(let n=0;n<=56;n++){
    const t=n/56,X=8*cubic(x,u,p,j,t),Y=8*cubic(y,v,q,k,t),w=R(3.9-2.4*t);
    oval(X,Y,w,w,'#301831');if(n>4&&n<37)oval(X,Y-1,1,1,'#8c6371');
  }
  c.restore();
}
function lighting(c,f){
  const {r,oval}=pixels(c);
  // A sliver of window sun, along the same diagonal as the room light.
  for(let j=0;j<30;j++){
    const x=206-j*1.32,w=63;
    r(x-12,111+j,10,1,'#fff6a02e');r(x,111+j,w,1,'#ffdb738f');
    r(x+4,111+j,w-8,1,'#fff59077');r(x+18,111+j,10,1,'#fffdd94c');
  }
  const [capX]=rod.at(-39);
  oval(capX-2,136,12,2,'#88313778');oval(capX,135,5,1,'#59213aca');
  oval(164,136,32,1,'#93352c44');oval(234,138,21,2,'#91314042');
  oval(231,138,14,1,'#79313829');
  for(let i=0;i<9;i++){
    const h=1+Math.sin(f*.074+i*27);
    if(h>1.48){const x=R(116+17*i+Math.sin(.032*f+i)),y=R(93+(i*11)%38+1.8*Math.cos(f*.051+i));
      if(x<203||y<93)r(x,y,1,1,'#fffbea');
    }
  }
}
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;
  canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('film').appendChild(canvas);
  stage.own(()=>{canvas.remove();canvas.width=canvas.height=0});
  screen=canvas.getContext('2d',{alpha:false});
}
export async function renderAt(context){
  const f=Math.min(157,Math.max(0,context.local_frame));
  const frame={...context,local_frame:f},plate={...frame,local_frame:context.start_frame+f-183};
  const c=screen,lens=view(f),z=lens.scale;
  c.reset();c.imageSmoothingEnabled=false;c.fillStyle='#93dfe8';c.fillRect(0,0,1280,720);
  c.save();c.setTransform(z,0,0,z,R(640-lens.x*z),R(360-lens.y*z));
  // The far town, window and writing plane have separate scales in this low view.
  c.save();c.translate(82.75,18);c.scale(.5,.5);outside(c,plate);c.restore();
  c.fillStyle='rgba(255,246,204,'+(.29-.255*lens.sky+.12*lens.back)+')';c.fillRect(60,0,240,112);
  c.save();c.translate(55,-6);c.scale(.75,1);study(c,plate,{...unit,part:'room'});c.restore();
  c.save();c.translate(13,-6);study(c,plate,{...unit,part:'desk'});c.restore();
  lighting(c,f);sheet(c,frame);saddle(c,frame,'rest');
  embrace(c,frame,rod,strand,()=>inkBrush(c,frame));
  saddle(c,frame,'lip');c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();screen=stage=null;
}
