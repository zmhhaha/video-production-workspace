import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as school} from './art/school.mjs';
import {draw as bead} from './art/bead.mjs';
import {draw as paper} from './art/paper.mjs';
import {draw as brush} from './art/brush.mjs';
import {outside} from './window.mjs';
import {R,pixels,key} from './poses.mjs';
import {boyPose,farArm,nearArm,tiltHead} from './boy.mjs';
import {inkPose,behind,embrace} from './comma.mjs';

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
    return canvas.getContext('2d',{alpha:false,willReadFrequently:show});
  }
  screen=surface(1280,720,true);
  bend=surface(320,180,false);
}

// Inherited ink. Only these seven cells have ever been touched.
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

// A single continuous shot. Reframe the entire completed bitmap together,
// including the knuckles, the ink point and the lip of the rest.
function camera(c,f){
  const [left,top,width]=key(f,[
    [0,0,0,1280],[28,0,0,1280],[55,184,7,1040],[67,184,7,1040],
    [89,132,5,1040],[94,132,5,1040],[117,0,0,1280],
    [201,0,0,1280],[248,52,60,1168]
  ]);
  const w=R(width),h=R(w*9/16);
  if(w===1280)return;
  c.imageSmoothingEnabled=false;
  c.drawImage(c.canvas,R(left),Math.min(720-h,R(top)),w,h,0,0,1280,720);
}

export async function renderAt(context){
  const f=Math.min(364,Math.max(0,context.local_frame));
  const g=context.start_frame+f;
  const frame={...context,local_frame:f,global_frame:g};
  const c=screen,{r,oval}=pixels(c);
  c.reset();c.imageSmoothingEnabled=false;c.fillStyle='#a5e7ec';c.fillRect(0,0,1280,720);
  c.save();c.scale(4,4);
  outside(c,frame,bend,school,bead);
  r(0,110,320,10,'#733847');r(0,112,320,5,'#41223a');
  const light={...frame,local_frame:g-1864};
  c.save();c.translate(0,-6);study(c,light,{part:'room',unit:true});c.restore();
  study(c,light,{part:'desk',unit:true});
  const boy=boyPose(f);
  farArm(c,boy);
  c.save();c.beginPath();c.moveTo(0,0);c.lineTo(135,0);c.lineTo(135,117);c.lineTo(91,117);c.lineTo(53,180);c.lineTo(0,180);c.closePath();c.clip();
  drawCharacter(c,{part:'shirt',x:boy.chest,y:boy.collar,s:1.75});c.restore();
  deskSide(c);
  const background=c.getImageData(0,0,496,464);
  drawCharacter(c,{part:'head',x:boy.x,y:boy.y,s:2.25,t:g/24,look:boy.look,down:boy.down,emotion:'calm',blink:boy.blink});
  tiltHead(c,boy,background);
  nearArm(c,boy);
  c.save();c.translate(106,155);c.scale(1.75,2.25);c.translate(-139,-143);
  paper(c,frame,{unit:true});firstLine(c);c.restore();
  oval(88,159,19,2,'#7f342c66');oval(79,158,9,2,'#6c24345c');
  for(let i=0;i<50;i++)r(81+i,157-R(i*.22),3,2,'#76333a19');
  const pose=inkPose(f);
  behind(c,pose);
  c.save();c.translate(163,121);c.scale(1.75,1.75);c.translate(-161,-121);
  study(c,frame,{part:'rest',unit:true});
  brush(c,frame,{unit:true,x:150,y:125,angle:-.35,glyph:(g,index)=>drawCharacter(g,{part:'glyph',index,x:0,y:0,s:1,color:'#502132'})});
  study(c,frame,{part:'lip',unit:true});c.restore();
  embrace(c,pose);
  c.restore();
  camera(c,f);
}
export async function dispose(){
  if(stage)await stage.dispose();
  stage=screen=bend=null;
}
