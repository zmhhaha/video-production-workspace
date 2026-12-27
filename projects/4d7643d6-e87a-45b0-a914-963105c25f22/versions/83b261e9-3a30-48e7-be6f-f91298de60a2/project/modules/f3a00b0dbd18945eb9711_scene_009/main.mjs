import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as brush} from './art/brush.mjs';
import {outside} from './window.mjs';
import {dampCorner} from './zinc.mjs';
import {sheet} from './sheet.mjs';
import {embrace,performancePose,filaments} from './douhao.mjs';
import {nearBoy} from './yiming.mjs';
import {rain} from './rain.mjs';
import {track} from './track.mjs';
import {R,pixels,mix,gate} from './poses.mjs';

let stage,screen;
const angle=-.2,a=Math.cos(angle),b=Math.sin(angle);
const rod={x:183.25,y:119.5,angle,at:(u,v=0)=>[183.25+1.25*(a*u+b*v),119.5+1.25*(b*u-a*v)]};
function saddle(c,frame,part){
  c.save();c.translate(193,117.5);c.scale(1.25,1.25);c.translate(-161,-121);
  study(c,frame,{unit:true,part});c.restore();
}
function inkBrush(c,frame,pose){
  c.save();c.translate(rod.x,rod.y);c.scale(1.25,1.25);
  c.save();c.rotate(angle);c.beginPath();c.rect(-46,-12,67,24);c.rect(21,-4,2,8);c.rect(23,-3.5,5,7);c.rect(28,-4,9,8);c.restore();c.clip();
  brush(c,frame,{unit:true,x:0,y:0,angle,shine:1,glyph:(g,index)=>drawCharacter(g,{part:'glyph',index,x:-2,y:0,s:1,color:'#411e34'})});
  c.restore();filaments(c,pose);
}
function lighting(c,f){
  const {r,oval}=pixels(c);
  for(let j=0;j<30;j++){
    const x=206-j*1.32,w=63;
    r(x-12,111+j,10,1,'#fff6a02e');r(x,111+j,w,1,'#ffdb738f');
    r(x+4,111+j,w-8,1,'#fff59077');r(x+18,111+j,10,1,'#fffdd94c');
  }
  const [capX]=rod.at(-39);
  oval(capX-2,136,12,2,'#88313778');oval(capX,135,5,1,'#59213aca');
  oval(164,136,32,1,'#93352c44');
  for(let i=0;i<9;i++){
    const h=1+Math.sin(f*.074+i*27);
    if(h>1.48){const x=R(116+17*i+Math.sin(.032*f+i)),y=R(93+(i*11)%38+1.8*Math.cos(f*.051+i));
      if(x<203||y<93)r(x,y,1,1,'#fffbea');
    }
  }
}
function paperLight(c){
  const {oval,r}=pixels(c);
  for(let j=0;j<34;j++){
    const x=257-1.32*j;r(x,113+j,38,1,'#ffcd6d2b');r(x+5,113+j,5,1,'#fffedd7c');
  }
  oval(234,134,21,2,'#a4493f21');oval(231,134,14,1,'#8831371d');
  oval(188,135,19,1,'#71334059');
}
function campus(c,frame){
  const f=frame.local_frame;
  outside(c,{...frame,local_frame:frame.global_frame-183});dampCorner(c);
  if(f>=33)track(c,f);
  rain(c,f);
}
function tailSweep(c,frame){
  const f=frame.local_frame,dolly=gate(f,1,10),lift=gate(f,17,37),pass=gate(f,32,48);
  const z=32/3+3.7*dolly-3.1*lift+6*pass;
  const x=226+6*dolly-49*lift+44*pass,y=113.5-1.5*dolly-50*lift-14*pass;
  const tx=R(640-x*z),ty=R(360-y*z);
  // Match the previous placement exactly, then tilt through the opening.
  const follow=gate(f,40,78),closer=gate(f,76,110);
  const scale=mix(z*.375,7.2,lift)+.85*follow+4.55*closer;
  const fx=mix((640-tx-z*124.5)/(z*.375),166,lift)-7*follow+4*closer;
  const fy=mix((360-ty-z*50.625)/(z*.375),95,lift)+34*follow+14.5*closer;
  c.save();c.setTransform(scale,0,0,scale,640-fx*scale,360-fy*scale);campus(c,frame);c.restore();
  if(f>47)return;
  c.save();c.setTransform(z,0,0,z,tx,ty);
  c.save();c.globalAlpha=1-lift;c.fillStyle='#fff6cc63';c.fillRect(60,0,240,112);c.restore();
  c.save();c.translate(55,-4);c.scale(.75,1);c.globalAlpha=1-pass;study(c,{...frame,local_frame:frame.global_frame-183},{unit:true,part:'room'});c.restore();
  c.save();c.translate(13,-6);study(c,frame,{unit:true,part:'desk'});c.restore();
  lighting(c,frame.global_frame-886);sheet(c,frame);paperLight(c);saddle(c,frame,'rest');
  const pose=performancePose(f);
  embrace(c,frame,rod,pose,()=>inkBrush(c,frame,pose));
  saddle(c,frame,'lip');
  drawCharacter(c,{part:'shirt',x:112,y:108,s:2});
  drawCharacter(c,{part:'head',x:120,y:79,s:2,look:1,down:1-2*gate(f,17,25),emotion:'wow',t:frame.global_frame/24});
  c.restore();
}
function followFinger(c,frame){
  const f=frame.local_frame;
  // Survey and insert use one anchor. Keep the sleeve on the near side of the sill.
  const lean=gate(f,112,132),pass=gate(f,150,167),push=gate(f,158,191);
  const k=(4.75+.35*lean+1.35*pass)*Math.pow(44/6.45,push);
  const x=mix(229,70,push),y=mix(123,42,push);
  c.save();c.scale(4,4);c.translate(x,y);c.scale(k,k);c.translate(-175.5,-161.5);
  campus(c,frame);c.restore();
  if(f>=167)return;
  c.save();c.scale(4,4);
  c.save();c.translate(160,90);c.scale(1+pass,1+pass);c.translate(-295,-106);c.scale(1.47,1.55);
  study(c,{...frame,local_frame:frame.global_frame-183},{unit:true,part:'room'});c.restore();
  nearBoy(c,frame,drawCharacter);c.restore();
}
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;
  canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('film').appendChild(canvas);stage.own(()=>{canvas.remove();canvas.width=canvas.height=0});
  screen=canvas.getContext('2d',{alpha:false});
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(216,context.local_frame));
  const frame={...context,local_frame:f,global_frame:context.start_frame+f};
  screen.reset();screen.imageSmoothingEnabled=false;screen.fillStyle='#93dfe8';screen.fillRect(0,0,1280,720);
  if(f<112)tailSweep(screen,frame);else followFinger(screen,frame);
}
export async function dispose(){
  if(stage)await stage.dispose();screen=stage=null;
}
