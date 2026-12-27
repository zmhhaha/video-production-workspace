import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as brush} from './art/brush.mjs';
import {outside} from './window/exterior.mjs';
import {sheet} from './sheet.mjs';
import {embrace} from './douhao.mjs';
import {R,snap,key,mix,gate,pixels} from './poses.mjs';
import {sleeve,farPalm,clasp,race} from './arms.mjs';

let stage,canvas,c;
const unit={unit:true};
// The pivot is eight brush cells in front of the writing grip. Lock it to the
// notch first. The butt still has a short arc to travel before it can carry weight.
function setDown(f){
  const [x,y,angle]=key(f,[[0,140,78,Math.PI/2+.11],[10,142,80,Math.PI/2+.11],[18,145,77,1.54],[28,157,81,1.1],[37,173,89,.54],[43,187,104,.14],[48,193,117.5,-.044],[54,193,117.5,-.2]]);
  const a=Math.cos(angle),b=Math.sin(angle);
  const p={x:snap(x-10*a),y:snap(y-10*b),angle,a,b};
  p.at=(u,v=0)=>[p.x+1.25*(a*u+b*v),p.y+1.25*(b*u-a*v)];
  const [gx,gy,turn]=key(f,[[0,0,0,0],[60,0,0,0],[65,-6,-15,.12],[70,-23,-20,.32],[78,-55,-16,.14],[84,-66,-10,.2]]);
  const retreat=gate(f,69,84),size=1-.16*retreat;
  p.grip=[p.x+gx,p.y+gy,angle+turn,gate(f,59,65)*(1-gate(f,71,83)),size,retreat];
  p.wrist=[p.grip[0]-15*size,p.grip[1]-2*size];
  p.elbow=key(f,[[0,114,105],[18,115,103],[29,120,101],[39,127,106],[49,132,117],[58,132,119],[68,124,114],[80,110,121],[85,105,124]]);
  return p;
}
function acting(f){
  const [x,y,look,down]=key(f,[[0,62,56,.9,.7],[8,67,60,.48,1],[16,68,61,.38,1],[22,65,57,.98,-.88],[29,62,54,1,-1],[37,64,56,.98,-.55],[45,69,59,.75,.96],[53,71,60,.77,1],[59,69,57,.97,-.6],[65,65,54,1,-1],[73,66,56,1,.12],[81,63,58,.95,.2],[90,60,60,-.13,1],[97,61,61,.1,1],[102,64,59,.32,1],[106,66,61,.62,1],[113,67,58,.48,.95],[121,66,59,.62,1],[126,68,60,.86,.86],[132,64,55,1,-.1],[138,61,56,1,.02],[143,62,56,1,.02]]);
  const blink=Math.max(...[19,44,86,123].map(t=>Math.max(0,1-Math.abs(f-t)/2.4)));
  const wide=(f>=21&&f<39)||(f>=58&&f<=71)||(f>=125&&f<132);
  const shut=f<2||f>=42&&f<=47||f>=75&&f<=79||f>=107&&f<=110||f>=132;
  return {x:R(x),y:R(y),s:2.2,look,down,blink,emotion:shut?'focus':wide?'wow':'pant'};
}
// The head and hoodie are the archived drawings. Speech beats use the
// original open and closed mouth poses. Sweat catches the light on his temple.
function worry(h,f){
  const {r,line}=pixels(c);
  const t=gate(f,47,74)*(1-gate(f,82,87)),s=gate(f,122,137);
  if(t>.14||s>.14){
    const n=Math.max(t,s),x=h.x-14,y=R(h.y+4+10*n);
    r(x,y-4,2,6,'#9e4544');r(x-1,y,4,4,'#9e4544');r(x,y+3,2,2,'#9e4544');
    r(x,y-3,1,5,'#d5fff3');r(x,y,3,3,'#6bbedd');r(x,y,2,2,'#ffffff');
  }
  if(f>=132){
    const x=h.x,y=h.y;
    line(x-10,y-3,x+4,y-8,2,'#382037');line(x+21,y-7,x+32,y-3,2,'#382037');
    if(f<=139){r(x+9,y+22,11,6,'#481f35');r(x+11,y+21,7,8,'#481f35');r(x+12,y+25,6,3,'#cf4a54');r(x+11,y+22,8,2,'#fff2c2')}
    else {line(x+7,y+26,x+11,y+24,2,'#60253a');line(x+11,y+24,x+17,y+24,2,'#60253a');line(x+17,y+24,x+20,y+26,2,'#60253a')}
  }
}
function rest(frame,part){
  c.save();c.translate(193,117.5);c.scale(1.25,1.25);c.translate(-161,-121);
  study(c,frame,{unit:true,part});c.restore();
}
function inkBrush(frame,p){
  c.save();c.translate(p.x,p.y);c.scale(1.25,1.25);
  // Tuck in the fibres under the two hands, rotating the mask with the shaft.
  c.save();c.rotate(p.angle);c.beginPath();c.rect(-46,-12,67,24);c.rect(21,-4,2,8);c.rect(23,-3.5,5,7);c.rect(28,-4,9,8);c.restore();c.clip();
  brush(c,frame,{...unit,x:0,y:0,angle:p.angle,shine:1,glyph:(g,index)=>drawCharacter(g,{part:'glyph',index,x:0,y:0,s:1,color:'#592639'})});c.restore();
}
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'story',order:0}]});
  canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;
  canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('story').appendChild(canvas);c=canvas.getContext('2d',{alpha:false});
  const owned=canvas;stage.own(()=>{owned.remove();owned.width=owned.height=0});
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(143,context.local_frame));
  const frame={...context,local_frame:f,global_frame:context.start_frame+f};
  const plate={...frame,local_frame:558+f};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  c.fillStyle='#80cfce';c.fillRect(0,0,320,180);
  // In this view (189,101) and (189,118) project together through the open window.
  c.save();c.translate(92,-45);c.scale(.75,.75);outside(c,plate,[101,1,1],true);c.restore();
  study(c,plate,{...unit,part:'room'});
  const h=acting(f),p=setDown(f),sx=R(52+(h.x-62)*.68),sy=R(88+(h.y-56)*.69);
  const near=[sx-18,sy+16],far=[sx+30,sy+14];
  sleeve(c,far,p.elbow,p.wrist,'upper');
  drawCharacter(c,{part:'shirt',x:sx,y:sy,s:2});
  study(c,plate,{...unit,part:'desk'});
  sheet(c,frame);
  const {oval}=pixels(c),[capX]=p.at(-39);
  const weight=gate(f,38,54);
  c.save();c.globalAlpha=weight;oval(capX-2,136,12,2,'#88313778');oval(capX,135,5,1,'#59213aca');
  oval(164,136,32,1,'#93352c44');oval(234,138,21,2,'#91314042');
  c.globalAlpha=gate(f,79,84);oval(115,121,11,2,'#9736329a');c.restore();
  rest(frame,'rest');
  c.save();c.beginPath();c.rect(0,0,320,143-26*gate(f,70,81));c.clip();
  sleeve(c,far,p.elbow,p.wrist,'lower');c.restore();
  farPalm(c,p.grip);
  drawCharacter(c,{part:'head',...h,t:frame.global_frame/24});worry(h,f);
  embrace(c,frame,p,()=>inkBrush(frame,p));
  rest(frame,'lip');clasp(c,p.grip);
  race(c,f,near);
  c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();stage=null;canvas=null;c=null;
}
