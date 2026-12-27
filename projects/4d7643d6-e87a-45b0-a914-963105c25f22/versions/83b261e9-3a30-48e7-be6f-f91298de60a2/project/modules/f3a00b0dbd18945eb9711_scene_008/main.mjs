import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as brush} from './art/brush.mjs';
import {outside} from './window.mjs';
import {dampCorner} from './zinc.mjs';
import {sheet} from './sheet.mjs';
import {embrace,performancePose} from './douhao.mjs';
import {R,pixels,cubic} from './poses.mjs';

let stage,screen;
const angle=-.2,a=Math.cos(angle),b=Math.sin(angle);
const rod={x:183.25,y:119.5,angle,at:(u,v=0)=>[183.25+1.25*(a*u+b*v),119.5+1.25*(b*u-a*v)]};
function saddle(c,frame,part){
  c.save();c.translate(193,117.5);c.scale(1.25,1.25);c.translate(-161,-121);
  study(c,frame,{unit:true,part});c.restore();
}
// All four roots are within the compressed point. The lowest hair is the one that sprang back.
const fringe=[
  [219.25,114.375,222,116.375,224.5,115.125,228,117.25],
  [218.25,113.875,222.75,114.75,225.25,113.125,228.5,115.125],
  [218.75,112.25,222.875,112.5,225.5,111.375,228.875,113.125],
  [218.25,111.25,221.875,110.75,225.75,110.125,227.875,111.375]
];
function inkBrush(c,frame){
  c.save();c.translate(rod.x,rod.y);c.scale(1.25,1.25);
  c.save();c.rotate(angle);c.beginPath();c.rect(-46,-12,67,24);c.rect(21,-4,2,8);c.rect(23,-3.5,5,7);c.rect(28,-4,9,8);c.restore();c.clip();
  brush(c,frame,{unit:true,x:0,y:0,angle,shine:1,glyph:(g,index)=>drawCharacter(g,{part:'glyph',index,x:-2,y:0,s:1,color:'#411e34'})});
  c.restore();
  c.save();c.scale(.125,.125);const {oval}=pixels(c);
  for(const [x,y,u,v,p,q,j,k] of fringe){
    for(let n=0;n<=56;n++){
      const t=n/56,X=8*cubic(x,u,p,j,t),Y=8*cubic(y,v,q,k,t),w=R(3.9-2.4*t);
      oval(X,Y,w,w,'#301831');if(n>4&&n<37)oval(X,Y-1,1,1,'#8c6371');
    }
  }
  c.restore();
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
function roomToYawn(c,frame,plate){
  // The near grid is 120 by 67.5 table units. A portrait pixel covers exactly four output pixels.
  const z=32/3;
  c.save();c.setTransform(z,0,0,z,R(640-226*z),R(360-113.5*z));
  // A single registration for sky, flag, rivets and both impressions on the distant tin.
  c.save();c.translate(124.5,50.625);c.scale(.375,.375);outside(c,plate);dampCorner(c);c.restore();
  c.fillStyle='#fff6cc63';c.fillRect(60,0,240,112);
  c.save();c.translate(55,-4);c.scale(.75,1);study(c,plate,{unit:true,part:'room'});c.restore();
  c.save();c.translate(13,-6);study(c,plate,{unit:true,part:'desk'});c.restore();
  lighting(c,frame.global_frame-886);sheet(c,frame);paperLight(c);saddle(c,frame,'rest');
  const pose=performancePose(frame.local_frame);
  embrace(c,frame,rod,pose,()=>inkBrush(c,frame));
  saddle(c,frame,'lip');c.restore();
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
  const f=Math.max(0,Math.min(172,context.local_frame)),g=context.start_frame+f;
  const frame={...context,local_frame:f,global_frame:g};
  screen.reset();screen.imageSmoothingEnabled=false;screen.fillStyle='#93dfe8';screen.fillRect(0,0,1280,720);
  roomToYawn(screen,frame,{...frame,local_frame:g-183});
}
export async function dispose(){
  if(stage)await stage.dispose();screen=stage=null;
}
