import {createComposition} from '../../assets/film_composition.mjs';
import {draw as study} from './art/study.mjs';
import {draw as brush} from './art/brush.mjs';
import {draw as douhao} from './window/douhao.mjs';
import {outside} from './window/exterior.mjs';

const R=Math.round;
let stage,canvas,c;
// The room is nearer than the school. Keep both projections fixed for the whole look.
function windowView(c,frame){
  const f=frame.local_frame;
  const continued={...frame,local_frame:182+f};
  c.save();c.translate(11.5,-9);c.scale(.75,.75);
  outside(c,continued,97.5+Math.round(4*(f/32+2.04*(1-Math.exp(-f/12))))/4);
  c.restore();
  c.save();c.translate(-139,-24);c.scale(1.5,1.5);
  for(const part of ['room','desk','rest','lip'])study(c,continued,{unit:true,part});
  c.restore();
}
// Only the live end of the raised brush enters from above. The hand is beyond the top crop.
function raisedPoint(c,frame){
  const f=frame.local_frame;
  const dy=R(2*Math.sin(f*.052)+Math.sin(f*.106));
  c.save();c.translate(37,-1+dy/4);c.scale(3.5,3.5);
  brush(c,frame,{x:0,y:0,unit:true,angle:Math.PI/2+.11,shine:1});
  c.restore();
  c.save();c.translate(-6,dy/4);
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  r(39,0,1,16,'#b4502e66');r(38,16,1,13,'#b4502e66');r(37,29,1,3,'#b4502e66');
  r(48,4,1,10,'#fff4a384');r(47,14,1,6,'#fff4a384');r(46,26,1,4,'#fff4a384');
  r(43,48,4,1,'#fff8be');r(47,48,2,1,'#fffef5');
  for(let j=0;j<34;j++){
    const t=j/34;
    r(R(32-4*t-3*t*t),78+j,1,1,'#8d637673');
    if(j<25)r(R(22-1.5*t+2*t*t),76+j,1,1,'#1b172e8a');
    if(j<23)r(R(49-2*t-11*t*t),75+j,1,1,'#cbfff6');
    if(j<18)r(R(39-2*t-15*t*t),89+j,1,1,'#b2dae299');
  }
  c.restore();
  // A single moving catchlight on the wet end. Its anchor travels with the very last hairs.
  const point={x:22,y:116+dy/4,light:Math.max(0,Math.min(1,(f-135)/5))};
  if(point.light>0){
    c.save();c.translate(point.x,point.y);c.globalAlpha=point.light;
    const flash=R(2*point.light+2*Math.max(0,1-Math.abs(f-144)/7));
    r(-1,-5,2,7,'#d38152');r(0,-6,1,7,'#ffdc7b');r(-1,1,1,2,'#ffefa2');
    r(0,-2-flash,1,3+2*flash,'#fffdd6');r(-1-flash,0,3+2*flash,1,'#fff8b3');
    if(flash>1)r(-1,-1,3,3,'#fffff6');
    c.restore();
  }
  return point;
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
  const f=Math.max(0,Math.min(159,context.local_frame));
  const frame={...context,local_frame:f};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  windowView(c,frame);
  const point=raisedPoint(c,frame);
  douhao(c,frame,{unit:true,point});
  c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();stage=null;canvas=null;c=null;
}
