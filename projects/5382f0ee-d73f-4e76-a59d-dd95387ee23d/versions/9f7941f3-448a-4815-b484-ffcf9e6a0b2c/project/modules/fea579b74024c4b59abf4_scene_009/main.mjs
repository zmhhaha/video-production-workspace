import {createComposition} from '../../assets/film_composition.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as spirit} from './art/comma.mjs';
import {manuscript} from './paper.mjs';
import {withdraw} from './grip.mjs';

let film,c;
const R=Math.round, sin=Math.sin, PI=Math.PI;
const mix=(a,b,p)=>a+(b-a)*p;
function ease(f,a,b){let t=Math.max(0,Math.min(1,(f-a)/(b-a)));return t*t*(3-2*t)}
function track(f,...keys){
  let [t,x]=keys[0];
  for(const [s,y] of keys.slice(1)){if(f<=s)return mix(x,y,ease(f,t,s));x=y;t=s}return x
}
function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
function ellipse(x,y,w,h,k){
  for(let j=-h;j<=h;j++){const a=R(w*Math.sqrt(1-(j/(h+.37))**2));rect(x-a,y+j,a*2+1,1,k)}
}
function shade(x,y,z){
  c.save();c.translate(R(x),R(y));c.scale(z,z);
  ellipse(0,0,15,3,'#5d70ab21');ellipse(0,0,12,2,'#455d9550');ellipse(1,0,8,1,'#45538955');rect(-11,-1,5,1,'#bacdc7');c.restore()
}
// Keep the manuscript registered through both questions. The hand travels around
// the long middle line and doubles back to the blank after the full stop.
const readingPlane=[38,56,16,16,-.00001,0];
function compare(frame,f){
  const q=ease(f,1,30),from=[35,55,17.8,16.6,-1.95,-.55];
  const plane=readingPlane.map((v,i)=>mix(from[i],v,q));
  room(c,frame,{stage:true,view:'detail'});
  manuscript(c,frame,plane,{recall:ease(f,15,27),register:ease(f,1,25)});
  if(f<20)withdraw(c,frame,ease(f,0,17),q);
  if(f<6)return;
  const T=(...p)=>track(f,...p),E=(a,b)=>ease(f,a,b);
  const x=T([6,286],[21,254],[35,230],[54,223],[68,228],[85,269],[103,262],[118,285],[132,284],[151,252],[159,252],[173,281],[191,251],[211,245],[230,251],[251,244],[279,244],[289,257]);
  const y=T([6,-51],[22,34],[33,40],[48,34],[69,38],[85,70],[103,82],[115,101],[130,119],[139,144],[154,142],[161,142],[173,101],[190,44],[210,42],[227,50],[244,43],[255,46],[277,46],[289,73])+1.4*sin((f-14)*.17);
  const z=T([6,1.16],[32,1.36],[70,1.33],[86,1.12],[110,1.1],[137,1.04],[173,1.04],[193,1.38],[216,1.48],[237,1.38],[250,1.48],[276,1.48],[289,1.17]);
  const tilt=T([6,-.24],[27,.13],[38,-.11],[62,.065],[82,-.18],[101,-.05],[115,-.11],[130,.03],[146,.095],[157,.05],[179,-.11],[193,.03],[210,-.07],[229,.065],[239,0],[250,.235],[277,.235],[289,-.2]);
  const guide=E(19,32)-E(61,76)+E(75,87)-E(155,166);
  const ask=E(179,194)-E(231,247),listen=E(238,250)-E(277,287);
  const attention=T([6,0],[22,-1],[63,-.7],[77,-1],[102,-.66],[107,-1],[127,-.54],[133,-1],[157,-.54],[173,-.75],[180,0],[233,0],[252,-.23],[279,-.23],[285,-1]);
  const down=T([6,.8],[29,0],[70,.1],[78,.94],[102,.2],[110,.83],[125,.1],[133,.97],[158,.53],[173,.2],[179,0],[228,0],[249,-.17],[280,-.17],[286,.9]);
  const gy=T([18,7],[31,-6],[42,0],[59,3],[75,10],[87,11],[102,1],[109,10],[126,4],[134,10],[141,7],[151,9],[162,7]);
  const lift=sin(PI*E(197,216)),bend=sin(PI*E(211,230));
  const left=[-13-10*guide-9*ask,10+(gy-10)*guide-(11+6*lift)*ask,.9*ask,guide,0];
  const right=[13+9*ask+4.3*listen,10-(10+5*bend)*ask-12*listen,ask,0,listen];
  if(f>15){
    const appear=E(15,24);c.save();c.globalAlpha=appear*.75;
    shade(x-3,y+34*z,.82*z);c.restore()
  }
  spirit(c,frame,{stage:true,x,y,z,tilt,left,right,look:attention,down,question:ask,listen});
}
// The second camera uses the centre of the handwritten 啪 as its page origin.
// Open all the way to the full stop, keeping the strip of empty paper below.
const lastPlane=[47,-97,24,21,-3,-1.25];
function search(frame,f){
  const E=(a,b)=>ease(f,a,b),T=(...p)=>track(f,...p);
  const pull=E(346,369),bend=E(345,361)-E(379,384),catchTail=E(381,388);
  const shrug=E(393,400),pop=sin(PI*E(393,406));
  const flash=E(305,309)-E(318,325);
  const x=mix(218,178,pull)-bend*8+2*sin(PI*E(350,380));
  const y=T([290,121],[303,123],[310,113],[316,116],[329,118],[343,120],[365,82],[375,84],[381,76],[394,76],[400,70],[407,76],[414,76]);
  const z=mix(5.56,2.32,pull);
  const tight=[75,74-6*50,66,50,-5,-23];
  const plane=lastPlane.map((v,i)=>mix(tight[i],v,pull));
  rect(0,0,320,180,'#fff0c4');
  manuscript(c,frame,plane,{near:true,register:0,pull});
  const tilt=T([290,-.08],[305,-.035],[312,.048],[325,0],[344,-.04],[360,-.22],[370,-.12],[379,-.24],[382,0],[390,0],[399,.106],[409,.058]);
  const look=T([290,-1],[304,-1],[314,-.87],[330,-.66],[339,-.58],[346,-.14],[356,.4],[366,-.48],[374,.34],[381,-.25],[391,-.25],[395,0]);
  const down=T([290,-.66],[307,-.72],[322,-.48],[340,-.18],[345,1],[389,1],[395,0]);
  const stretch=E(349,365)-E(379,383);
  const left=[-13-3*stretch-10*shrug,9+3*bend-11*shrug-4*pop,shrug,0,0];
  const right=[13+6*stretch+10*shrug,9-3*bend-11*shrug-3*pop,shrug,0,0];
  shade(mix(210,173,pull)-4*bend,mix(327,159,pull),mix(2.25,1.52,pull)+.12*bend-.06*pop);
  spirit(c,frame,{stage:true,x,y,z,left,right,tilt,look,down,flash,bend,catchTail,shrug});
}
export async function mount(root,context){
  film=createComposition(root,{layers:[{id:'cels',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  film.layer('cels').appendChild(canvas);c=canvas.getContext('2d');
  film.own(()=>{canvas.remove();canvas.width=canvas.height=0})
}
export async function renderAt(context){
  const f=Math.min(414,Math.max(0,context.global_frame-context.start_frame)),frame={...context,local_frame:f};
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';
  // The question ends at 12.088156 s, between samples 290 and 291.
  if(f<291)compare(frame,f);else search(frame,f)
}
export async function dispose(){if(film)await film.dispose();film=null;c=null}
