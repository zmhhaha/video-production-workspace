import {R,mix,gate,key} from './tools.mjs';
import {traces,firstLine} from './ink.mjs';
const lines=['雨点儿一颗挨着一颗，噼里啪啦地敲着屋顶，','操场上很快就积起了一个个小水洼'];
function paperPoint(page,col,row,i,j){
  const [x,y,s,t]=page,v=4.5*(row+.125+.049*j),u=col+.123+i*.049;
  return [x+s*(-.59*v+u*(6.6+.046*v)),y+t*v];
}
// Last twelfth of the circumference stays open through frame 18.
const progress=f=>f>=19?1:Math.max(0,(f-2)*.055);
function circle(t){
  const a=-1.98+2*Math.PI*t;
  return [235.2+3.02*Math.cos(a),139+2.92*Math.sin(a)];
}
export function manuscript(c,m){
  const [x,y,s,t]=m.page;
  c.save();c.translate(x,y);c.scale(s,t);c.translate(-139,-143);firstLine(c);c.restore();
  c.save();c.scale(.25,.25);
  for(const [row,line] of lines.entries())for(const [col,ch] of [...line].entries()){
    c.fillStyle=m.f===0&&ch==='洼'?'#392039':'#472238';
    for(const [u,v,w] of traces[ch]){
      const a=paperPoint(m.page,col,row+1,u,v),width=Math.max(2,R(w*1.34*s));
      c.fillRect(R(a[0]*4-width*.5),R(a[1]*4-width*.5),width,width);
    }
  }
  c.fillStyle=m.f<27?'#26132d':'#472238';
  if(m.f>=2)for(let i=0;i<=R(progress(m.f)*200);i++){
    const [u,v]=circle(i/200),w=i>58&&i<139?6:5;
    c.fillRect(R(u*4-w*.5),R(v*4-w*.5),w,w);
  }
  c.restore();
}
export function movement(f){
  const at=(a,b)=>gate(f,a,b),page=[60,106,1.7,2.8];
  const lens=key(f,[[0,152,91,1058],[15,651,317,508],[25,651,317,508],[50,336,90,915],[62,336,90,915],[78,341,65,908],[95,310,68,943]]);
  const k=.875,angle=1.05,point=circle(progress(f));
  const lift=at(22,48),slip=at(64,72),flex=1-at(67,77),catchUp=at(71,85);
  const [anchorX,anchorY]=key(f,[[0,228,97],[18,228,97],[44,226,88],[55,226,88],[64,228,92],[71,228,93],[80,236,110],[95,239,108]]);
  const d=at(0,2)*(1-lift),dip=at(1,3)*(1-at(19,24));
  const cx=anchorX+d*(point[0]-234)*.52,cy=anchorY+d*(point[1]-136.32)*.38;
  const tip=[mix(mix(234,point[0],at(0,2)),cx+1.25,lift),mix(mix(137,point[1],at(0,2)),cy+14,lift)];
  // The gripping hand and wood always share this pivot. The squeezed hair springs straight after clearing the two palms.
  const u=Math.min(cx,228)-33.25-10*slip-21*(1-flex)-4*catchUp;
  const v=Math.min(cy,93)-40.25-16*slip+3*catchUp;
  const blink=Math.max(0,1-Math.abs(f-36)/3,1-Math.abs(f-68)/2.6);
  const x=90-R(3*lift+4*slip),y=56-R(2*lift+3*slip);
  const boy={f:168+f,x,y,chest:x-23,collar:y+26,scale:1.94,look:.9,down:1-at(79,89)*1.66,
    tilt:.184+.026*Math.sin(168*.17)-.06*lift-.12*at(72,91),blink,emotion:f<71?'focus':'wow',u,v,k,
    elbow:[R((x+u)*.5+3),R(85-5*lift-8*slip)]};
  const [hx,hy]=key(f,[[0,43,-38],[20,43,-38],[36,42,-36],[48,43,-40],[61,44,-38],[68,45,-35],[76,43,-31],[84,39,-38],[90,38,-44],[95,38,-43]]);
  const alarm=at(59,66),lookUp=at(77,84);
  const span=7+2*at(63,68)-3*at(68,73)+5*at(73,80)-1*at(85,95);
  const spirit={x:hx,y:hy,lean:2-R(4*lookUp),turn:-3-R(2*lookUp),look:-.37-.5*alarm+.48*lookUp,up:-1+2*lookUp,alarm,
    lid:.02+.96*Math.max(0,1-Math.abs(f-38)/6,1-Math.abs(f-71)/2.6),a:[-span,0],b:[span,0]};
  return {f,lens,page,tip,dip,lift,flex,slip,cx,cy,u,v,k,angle,boy,spirit};
}
