import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '/project/assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as school} from './art/school.mjs';
import {draw as street} from './window/street.mjs';
import {draw as bead} from './art/bead.mjs';
import {insert} from './insert.mjs';

const R=Math.round,cut=115,unit={unit:true};
const gate=(f,a,b)=>{const t=Math.min(1,Math.max(0,(f-a)/(b-a)));return t*t*(3-2*t)};
let stage,canvas,c;
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
function patch(x,y,col,...blocks){for(let j=0;j<blocks.length;j+=4)r(x+blocks[j],y+blocks[j+1],blocks[j+2],blocks[j+3],col)}
function cumulus(x,y,k){
  c.save();c.translate(x,y);c.scale(k,1);
  patch(0,0,'#e5ffef',0,0,99,4,7,-5,71,7,9,-12,55,8,13,-16,29,5,16,-20,18,8,22,-23,8,5,37,-13,19,6,44,-15,11,7,59,-9,12,7,67,-6,15,6,79,-3,12,5,94,1,13,2,111,2,6,1);
  patch(0,0,'#fffbdc',0,-1,52,5,8,-7,43,6,12,-13,28,8,18,-19,15,8,24,-22,6,6,34,-15,5,6,40,-10,6,6,46,-14,7,7,51,-12,4,4,57,-6,8,3,51,-3,21,4,66,-5,9,3,74,-1,11,2,89,1,7,1);
  patch(0,0,'#b4e9ee',6,4,52,3,13,7,17,1,29,2,43,3,38,0,18,3,45,-2,7,2,63,3,22,2,74,2,7,2,79,3,15,1,1,-2,15,4,10,-5,10,3,15,-3,9,1);
  c.restore();
}
function sky(f){
  const bands=['#47b1ea','#55bced','#5cc7ee','#65cef2','#75d4ef','#7ddaf1','#8cddec','#97dfe9'];
  for(let j=0;j<8;j++)r(0,j*12,320,12,bands[j]);
  for(let j=0;j<91;j++){
    const x=299-j*1.4;
    r(x,j,49,1,'#fff8c51b');r(x-15,j,10,1,'#fff7c51b');r(x-59,j,26,1,'#fff9cb0f');
  }
  const d=R((f-114)*.034);
  cumulus(-27+d,46,1);cumulus(337+d,62,-1);
  cumulus(-4+d,86,1);cumulus(386+d,89,-1);
  patch(0,0,'#d4f6f0',0,55,51,1,43,52,14,1,54,55,6,1,299,68,21,1,275,70,18,1,248,8,27,1,271,6,8,1,47,14,14,1,62,13,7,1,72,13,2,1,15,90,60,1,85,89,12,1,110,93,16,1);
  patch(0,0,'#fffcd9',47,65,16,1,59,64,10,1,69,65,3,1,260,83,9,1,265,82,22,1,278,80,16,2,283,78,5,2);
}
// The school plate ends just outside the old jamb. Continue the far hill and roofs to the right.
function rightBank(){
  r(290,90,30,51,'#97dfe9');r(290,102,30,33,'#aaeaf0');r(290,113,30,23,'#baf0ed');r(290,123,30,13,'#d5f4e8');
  for(let i=0;i<16;i++)r(290+i*2,127-R(5*Math.sin(i*.3)),2,37,'#82cfce');
  for(const [x,y] of [[289,136],[299,131],[311,138]]){
    r(x,y,12,26,'#99d4c7');r(x,y,4,26,'#65a7ae');r(x-1,y,14,2,'#478f9a');r(x+1,y-2,10,2,'#55a5ad');r(x+3,y-3,6,1,'#f7f7c0');
    for(let j=0;j<3;j++)r(x+2+3*j,y+4,2,3,'#428899');
  }
  r(290,147,30,33,'#328381');
}
function tree(x,y,i){
  patch(x,y,'#195869',-12,1,24,13,-9,-4,18,7,-4,-8,11,7,8,5,9,9,10,0,4,6);
  patch(x,y,i?'#267f75':'#289883',-11,1,12,7,-8,-3,15,6,-4,-7,10,7,6,-2,4,8,9,2,3,4,1,6,6,4,8,8,4,4);
  patch(x,y,i?'#68b95c':'#89cc5d',-6,-4,6,4,-3,-7,10,3,1,-4,8,3,6,-2,5,3,11,0,3,3,-10,3,4,1,0,3,4,2);
  patch(x,y,'#d4e865',0,-8,7,2,6,-5,3,2,8,-3,3,1,-3,-5,3,1);
}
function flanks(){
  for(let i=0;i<5;i++){tree(297+12*i,147+(i%2)*4,i%2);tree(13*i,148+R(3*Math.sin(i)),i%2)}
  for(let k=0;k<2;k++){
    const x=k?264:2,y=k?158:161;
    r(x,y,48,21,'#de985f');r(x+4,y,41,18,'#ffd392');r(x,y+3,48,3,'#8c5851');
    for(let i=0;i<5;i++){r(x+5+8*i,y+7,6,7,'#2b586e');r(x+6+8*i,y+8,2,5,'#7ac7ca')}
    for(let j=0;j<10;j++){
      r(x+7-j,y-8+j,32+2*j,1,j===0?'#97dfb9':j===9?'#153f61':'#26788a');
      for(let i=0;i<6;i++)r(x+7-j+R(i*(6+.4*j)),y-8+j,2,1,'#3e9a9f');
    }
  }
  for(const [x,y,i] of [[-2,170,1],[13,177,0],[36,175,1],[53,166,0],[70,174,1],[239,176,0],[256,166,1],[294,180,0],[314,165,1]])tree(x,y,i);
}
function shadeTrack(f){
  if(f<cut)return;
  // World coordinates of the oval. Shade bends up at the classroom and skirts the flag on its plinth.
  const u=gate(f,117,180),x=285-62*u,y=59+9*u;
  for(let j=48;j<84;j++){
    const d=(j-y)/16;if(Math.abs(d)>=1)continue;
    const w=42*Math.sqrt(1-d*d),a=R(x-w),b=Math.min(258,R(x+w));
    if(a>=b)continue;
    function strip(l,h,col){
      const start=Math.max(l,184),end=Math.min(b,h);
      if(start>=end)return;
      if(j<65&&end>219&&start<221){if(start<219)r(start,j,219-start,1,col);if(end>221)r(221,j,end-221,1,col)}
      else r(start,j,end-start,1,col);
    }
    strip(a-4,a,'#2559bb2e');strip(a,a+5,'#1859bb50');strip(a+5,b,'#113fa976');
  }
}
function outside(frame,wide){
  const f=frame.local_frame;
  c.save();c.translate(-30,90);
  school(c,frame,unit);street(c,frame,unit);shadeTrack(f);
  // Cool edge against the bright haze on the flag finial.
  r(218,28,1,1,'#34607f');r(220,28,1,1,'#34607f');r(219,28,1,1,'#fffba7');
  c.restore();
  if(wide){rightBank();flanks()}
  sky(f);
  if(f>=85){
    const bottom=84+(f-114)*.2-2.25*(Math.max(0,90-f)/5)**2;
    bead(c,frame,{unit:true,x:189,y:R(bottom*4)/4});
  }
}
function innerWindow(frame,pan){
  // Keep the first band of blue clear of the lintel and the flag on the same vertical as in the wide.
  c.save();c.translate(-284.25,pan-476.25);c.scale(2.5,2.5);outside(frame,false);c.restore();
  c.save();c.translate(-418,pan-312.5);c.scale(2.5,2.5);
  r(160,-8,150,9,'#6f3441');r(160,-6,150,4,'#914033');r(160,-7,150,1,'#b35632');
  study(c,frame,{unit:true,part:'room'});
  patch(0,0,'#8b3d34',172,1,25,1,196,2,12,1,227,1,34,1,275,2,15,1,182,-4,39,1,249,-5,42,1);
  patch(0,0,'#ffce58',180,4,24,1,205,3,8,1,244,4,26,1,232,8,14,1);
  c.restore();
}
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'story',order:0}]});
  canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;
  canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';stage.layer('story').appendChild(canvas);
  c=canvas.getContext('2d',{alpha:false});
  stage.own(()=>{canvas.remove();canvas.width=canvas.height=0});
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(182,context.local_frame)),frame={...context,local_frame:f};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  if(f<cut){
    const pan=R(329*gate(f,48,82));
    if(pan>18)innerWindow(frame,pan);
    if(f<82){
      insert(c,frame,pan);
      if(pan<76){
        c.save();c.translate(0,111+pan);c.transform(1,-.22,.22,1,0,0);
        drawCharacter(c,{part:'shirt',x:-70,y:17,s:4,t:context.global_frame/24});c.restore();
      }
    }
  }else outside(frame,true);
  c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();stage=null;canvas=null;c=null;
}
