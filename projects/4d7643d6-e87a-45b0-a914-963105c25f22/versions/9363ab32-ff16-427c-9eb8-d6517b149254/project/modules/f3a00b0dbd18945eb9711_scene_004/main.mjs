import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {outside} from './window/exterior.mjs';
import {sheet,boyArm,raisedPoint} from './desk.mjs';
import {catchTip} from './douhao.mjs';
import {key,gate,mix,R,snap} from './poses.mjs';

let stage,canvas,c;
const cut=136;
// Measured along the fixed vertical line x=189. Opposing changes in breadth and
// depth travel with the same lens, including its cloud reflections and white lip.
function water(f){
  if(f<cut)return [104.5+2.75*(1-(1-f/cut)**1.36),1,1];
  return key(f,[[136,107.25,1,1],[154,109,.966,1.079],[162,92,1.058,.886],[170,105,.977,1.052],[177,97.5,1.017,.969],[184,101,1,1]]);
}
function interior(frame,f){
  const pull=gate(f,3,43),push=gate(f,51,80);
  const field=(a,b,d)=>mix(mix(a,b,pull),d,push);
  const room={x:field(-139,-61,-334),s:field(1.5,1.28,2.59),sill:field(141,126,5)};
  room.y=room.sill-110*room.s;
  const plate={...frame,local_frame:341+f};
  c.save();c.translate(snap(field(11.5,16,9)),snap(field(-9,-9,-139)));
  const z=field(.75,.68,.84);c.scale(z,z);outside(c,plate,water(f),true);c.restore();
  c.save();c.translate(snap(room.x),snap(room.y));c.scale(room.s,room.s);
  for(const part of ['room','desk','rest','lip'])study(c,plate,{unit:true,part});
  c.restore();
  const load=gate(f,97,103);
  const [kick,drop]=key(f,[[0,0,0],[96,0,0],[101,-4,4],[106,1,-1],[112,0,0]]);
  // One set of landmarks for the rigid shaft, the yielding tuft and all the hands.
  const p={x:snap(field(37,105,147)+kick),y:snap(field(-.75,32,26)+drop+.45*Math.sin(.17*f)*(1-push)),k:field(1,.72,1),load,angle:Math.PI/2+.11};
  p.jx=p.x-8*p.k;p.jy=p.y+86*p.k;
  // Start higher on the shaft, as in the previous crop. The thumb settles closer
  // to the binding as the camera backs out, still well above the tuft.
  const high=44*(1-pull);
  const grip={...p,x:p.x-Math.cos(p.angle)*high,y:p.y-Math.sin(p.angle)*high};
  sheet(c,frame,room,push,p);
  const turn=gate(f,23,38);
  const head={x:R(field(-81,12,-83)+3*turn),y:R(field(52,58,-20)+3*turn),s:field(2.8,2.25,3.5)};
  const shoulder={x:head.x-R(6*head.s),y:R(head.y+15*head.s),s:head.s};
  const bend={x:field(-46,52,24),y:field(-40,105,44)};
  // The far arm emerges past the right edge of the hoodie, with the elbow below the wrist.
  boyArm(c,grip,shoulder,bend,'back');
  c.save();c.beginPath();c.rect(0,0,320,room.sill+7*room.s);c.clip();
  drawCharacter(c,{part:'shirt',...shoulder});c.restore();
  boyArm(c,grip,shoulder,bend,'front');
  drawCharacter(c,{part:'head',...head,emotion:'focus',blink:gate(f,26,28)*(1-gate(f,28,31)),look:.91,down:mix(-.85,.89,turn),t:frame.global_frame/24});
  catchTip(c,frame,p,()=>raisedPoint(c,frame,p,grip,drawCharacter));
}
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'story',order:0}]});
  canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;
  canvas.style.cssText='width:100%;height:100%;display:block;image-rendering:pixelated';
  stage.layer('story').appendChild(canvas);
  c=canvas.getContext('2d',{alpha:false});
  const owned=canvas;stage.own(()=>{owned.remove();owned.width=owned.height=0});
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(216,context.local_frame));
  const frame={...context,local_frame:f,global_frame:context.start_frame+f};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  c.fillStyle='#328381';c.fillRect(0,0,320,180);
  if(f<cut)interior(frame,f);
  else outside(c,{...frame,local_frame:341+f},water(f),false);
  c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();stage=null;canvas=null;c=null;
}
