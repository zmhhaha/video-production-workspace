import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as school} from './art/school.mjs';
import {draw as bead} from './art/bead.mjs';
import {draw as paper} from './art/paper.mjs';
import {draw as brush} from './art/brush.mjs';
import {outside,lanePlate} from './window.mjs';
import {R,pixels,pose,gate} from './poses.mjs';
import {boyPose,farArm,nearArm,tiltHead,speaking} from './boy.mjs';
import {behind,embrace,filament} from './comma.mjs';
import {rod} from './rod.mjs';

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

// Only these seven cells have been touched.
const sentence=[
  [0,2047,64,64,80,72,68,66,64,64,64],
  [0,1022,4,8,16,32,32,32,32,160,64],
  [0,0,0,0,1,2047,0,0,0,0,0],
  [256,318,260,1928,272,319,277,421,1801,17,39],
  [32,32,32,2047,48,80,72,132,260,514,1025],
  [2047,32,32,1022,546,818,682,546,818,682,550],
  [48,48,48,48,48,32,32,0,0,48,48]
];
function firstLine(c){
  for(let j=0;j<11;j++)for(let k=0;k<7;k++)for(let i=0;i<11;i++){
    if(!(sentence[k][j]&(1024>>i)))continue;
    c.fillStyle='#472238';
    const v=.42+j*.326;
    c.fillRect(139-.59*v+(k+.098+i*.074)*(6.6+.046*v),143+v,.56,.408);
  }
}
function deskSide(c){
  const {r}=pixels(c);
  for(let j=117;j<180;j++){
    const x=91-R(.6*(j-117));
    r(x-4,j,5,1,'#3c1c35');r(x-2,j,3,1,'#8a3534');r(x,j,2,1,'#f2923c');
    if(j<173)r(x+1,j,2,1,'#ffcf66');
  }
}
function page(c,m,frame){
  const [x,y,s,t]=m.page,{oval,r}=pixels(c);
  c.save();c.translate(x,y);c.scale(s,t);c.translate(-139,-143);
  paper(c,frame,{unit:true});
  // Warm reflected skylight across the unused part. Keep the marks above it.
  if(m.tilt){
    c.save();c.globalAlpha=m.tilt*(m.reply?.23:.59);
    for(let j=0;j<42;j++){
      const a=193-j*.87;
      c.fillStyle='#fffde6';c.fillRect(a,139+j*.5,56,.5);
      c.fillStyle='#fffce0a1';c.fillRect(a-7,139+j*.5,7,.5);
    }
    c.restore();
  }
  firstLine(c);c.restore();
  c.save();c.globalAlpha=.16*(1-m.tilt);
  oval(88,159,19,2,'#7f342c66');oval(79,158,9,2,'#6c24345c');
  for(let i=0;i<50;i++)r(81+i,157-R(i*.22),3,2,'#76333a19');
  c.restore();
  c.save();c.globalAlpha=m.tilt;
  oval(m.cx-16,m.cy+14,18,3,'#98505215');oval(m.cx-12,m.cy+14,12,2,'#98505210');
  if(m.reply){
    const v=filament(m);
    c.globalAlpha=gate(m.f,148,155)*.55;oval(v[6]-1,163,3,1,'#aa685554');
  }
  c.restore();
}
function camera(c,m){
  const [left,top,width]=m.lens,w=R(width),h=R(w*9/16);
  c.imageSmoothingEnabled=false;
  c.drawImage(c.canvas,R(left),R(top),w,h,0,0,1280,720);
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(157,context.local_frame)),g=context.start_frame+f;
  const frame={...context,local_frame:f,global_frame:g},light={...frame,local_frame:g-1864};
  const m=pose(f),b=boyPose(m),c=screen,{r}=pixels(c);
  c.reset();c.imageSmoothingEnabled=false;c.fillStyle='#a5e7ec';c.fillRect(0,0,1280,720);
  c.save();c.scale(4,4);
  const lift=R(m.reply?7:27*m.tilt),deskY=117-lift;
  c.save();c.translate(0,-lift);
  outside(c,frame,bend,school,bead);
  r(0,110,320,10,'#733847');r(0,112,320,5,'#41223a');
  c.save();c.translate(0,-6);study(c,light,{part:'room',unit:true});c.restore();
  c.translate(0,117);c.scale(1,1+lift/63);c.translate(0,-117);
  study(c,light,{part:'desk',unit:true});c.restore();
  function saddle(part){
    c.save();c.translate(m.reply?113:163-52*m.tilt,m.reply?125:121-26*m.tilt);c.scale(1.75,1.75);c.translate(-161,-121);
    study(c,frame,{part,unit:true});c.restore();
  }
  // The wrist has come forward of the jade peaks. Its sleeve must stay continuous.
  if(m.turn>.01){saddle('rest');saddle('lip')}
  c.save();c.translate(0,deskY);c.scale(1,1+lift/63);c.translate(0,-117);deskSide(c);c.restore();
  farArm(c,b);
  c.save();c.beginPath();c.moveTo(0,0);c.lineTo(135,0);c.lineTo(135,deskY);c.lineTo(91,deskY);c.lineTo(53,180);c.lineTo(0,180);c.closePath();c.clip();
  drawCharacter(c,{part:'shirt',x:b.chest,y:b.collar,s:1.75});c.restore();
  const background=c.getImageData(0,0,544,464);
  drawCharacter(c,{part:'head',x:b.x,y:b.y,s:2.25,t:g/24,look:b.look,down:b.down,emotion:b.emotion,blink:b.blink});
  speaking(c,b);tiltHead(c,b,background);nearArm(c,b);
  page(c,m,frame);behind(c,m);
  if(m.turn<=.01)saddle('rest');
  rod(c,m,()=>brush(c,frame,{unit:true,x:150,y:125,angle:-.35,glyph:(g,index)=>drawCharacter(g,{part:'glyph',index,x:0,y:0,s:1,color:'#502132'})}));
  if(m.turn<=.01)saddle('lip');
  embrace(c,m);c.restore();camera(c,m);
}
export async function dispose(){
  if(stage)await stage.dispose();
  stage=screen=bend=null;
}
