import {R,pixels,key,gate,stroke,mix,cubic} from './poses.mjs';
const K='#211733',D='#32203e',M='#463052',L='#715177',blue='#629ad0',aqua='#9ce9ed',sun='#fffacb';

// Arc behind the tuft, near arm comes round over the rim in embrace.
export function behind(c,m){
  const p=m.spirit,k=m.turn,[a,b]=p.a;
  const q=[p.x-20,p.y-5,mix(202,p.x-24,k),mix(65,p.y-9,k),mix(174,a-20,k),mix(70,b-28,k),a-1,b-1];
  stroke(c,q,5,4,K);stroke(c,q,3,2,M);stroke(c,q,1,0,blue,0,-2);
}
function stillTail(c,p){
  const x=p.x-15,y=p.y+27;
  const {r,oval}=pixels(c);
  const path=[p.x+24,p.y+1,p.x+38,p.y+47.7,p.x-10.2,p.y+56.92,x,y];
  stroke(c,path,13,2,K);stroke(c,path,11,1,D);stroke(c,path,7,0,M,2,0);
  stroke(c,path,1,0,'#68517f',3,3);
  oval(x,y,2,2,K);r(x-1,y-1,2,2,aqua);r(x,y+3,1,3,blue);
}
function hand(c,x,y,up,m){
  c.save();c.translate(x,y);c.rotate(Math.PI*.5*m.turn);c.scale(1,up?-1:1);
  const {oval,r,patch}=pixels(c);
  oval(0,0,7,5,K);oval(0,0,5,4,M);
  for(let i=0;i<3;i++){
    const k=i*4-4,j=(i===1?3:2)-R(m.press*gate(m.f,71,82));
    oval(k,j,2,4,K);oval(k,j,1,3,L);r(k-1,j+1,2,2,blue);r(k,j+3,1,1,aqua);
    r(k-1,j-1,2,2,'#9574a3');r(k-1,j+2,2,1,aqua);r(k,j+3,1,1,sun);
  }
  oval(-5,-1,3,3,K);oval(-5,-1,2,2,'#825a85');
  patch(aqua,-6,-3,3,1,-3,-4,5,1,2,-3,2,1);c.restore();
}
function eye(c,p,x,y,side){
  const {r,oval,line}=pixels(c);
  const close=p.lid,h=R((10+2*p.alarm)*(1-close)),cy=y+R(close*3);
  if(h<5){
    line(x-7,cy-2*side,x+5,cy+2*side,2,'#d0fcff');line(x-6,cy-2*side,x+4,cy+2*side,1,'#fffce4');return;
  }
  const a=8+R(p.alarm);
  oval(x,cy,a+1,h+1,K);oval(x,cy,a,h,'#b5dcf0');oval(x,cy-1,a,h-1,'#fffde9');
  const u=x+R(p.look*(3+2*p.alarm))-side,v=cy-R(p.up*Math.min(3+2*p.alarm,h*.45));
  const b=Math.min(h-1,6-R(2*p.alarm));
  oval(u,v,5-R(2*p.alarm),b,'#221832');oval(u+1,v+1,3-R(2*p.alarm),b-2,'#52365e');
  if(h>=5){
    oval(u,v-1,4-R(2*p.alarm),b-2,'#211731');r(u+1,v-4,3-R(p.alarm),3-R(p.alarm),'#ffffff');r(u+2,v-5,2,1,'#cffffd');
    r(u-2,v+2,2,1,'#79c7f0');r(u-1,v+b-2,2,1,'#ffc882');
  }
  if(h>7){r(x-4,cy-h-4,6,1,'#95719a');r(x-6,cy-h-3,3,1,L)}
}
function mouth(c,m,u){
  const {r,oval}=pixels(c);
  if(m.f>=108){
    r(u-4,12,8,1,'#ffbd94');r(u-6,10,2,3,'#ffbb8e');r(u+4,10,2,3,'#ffbb8e');r(u-2,13,5,1,'#9d536f');
  }else if(m.f>=69||m.f>=23&&m.f<44){
    const b=m.f>=85?3:2;oval(u,12,3,b+1,K);oval(u,12,2,b,'#9a4463');r(u-1,12+b,3,1,'#ffc6a4');
  }else{
    r(u-4,12,8,1,'#ffbb90');r(u-5,13,2,1,'#ffa078');r(u+3,13,2,1,'#ffa078');
    r(u-5,11,10,2+R(m.effort*2),'#fff9cf');r(u-3,13+R(m.effort*2),6,1,'#d87376');
  }
}
function face(c,m){
  const p=m.spirit,{r,patch,oval}=pixels(c),x=p.x,y=p.y;
  c.save();c.translate(x,y);
  oval(0,0,29,26,K);oval(0,-1,27,24,D);oval(0,-4,26,21,M);oval(1,-5,24,19,'#51365b');
  oval(0,2,25,20,D);oval(-2,5,24,16,'#372441');
  patch(blue,-28,-6,1,10,-27,-11,2,6,-25,-14,2,5,-23,-16,2,3,-21,-18,3,3,-18,-20,3,2,-15,-22,4,2,-11,-24,8,2,-3,-25,9,2,6,-24,5,2,11,-22,4,2,15,-20,3,2,18,-18,3,2,21,-16,2,2);
  patch(aqua,-26,-10,1,5,-24,-14,1,5,-22,-16,2,3,-20,-17,2,2,-17,-20,4,2,-13,-21,4,2,-9,-23,7,2,-2,-24,6,1);
  patch('#91739e',19,-14,3,2,21,-12,2,4,23,-10,2,3,24,-7,2,5,25,0,2,4,-8,-19,8,1,3,-20,8,2);
  patch(sun,9,-20,5,2,13,-18,5,2,16,-16,3,2,21,-11,2,2,-17,-20,5,1,-12,-22,4,1);
  const shift=R((p.turn+5)*.46);
  patch('#df7481',-23+shift,6,7,2,12+shift,7,8,2);patch('#ffb894',-22+shift,6,2,1,-19+shift,6,1,1,14+shift,7,2,1,17+shift,7,1,1);
  const mid=p.turn;
  eye(c,p,mid-10,-4-p.lean,-1);eye(c,p,mid+10,-4+p.lean,1);mouth(c,m,mid);
  c.restore();
}

// Settle the three previously bent ends back into the fist before it opens a hair's breadth.
export function loose(c,m){
  const {r}=pixels(c);
  for(let i=2;i>=0;i--){
    const k=gate(m.f,42+i,53+i),u=mix(200+i*3,193,k),v=mix(134-i*2,122,k);
    const q=[188+i*2,121-i,mix(194+i*2,191,k),mix(125-i,120,k),mix(197+i*3,192,k),mix(134-i*3,121,k),u,v];
    stroke(c,q,1.5,0,'#321d3b');r(u,v,1,1,K);
    if(k<.5)r(193+i*2,126-i*2,2,1,'#98b9d3');
  }
  for(let i=178;i<195;i++){
    const y=R(114-.35*(i-182)+19*((i-173)/28)**1.6);
    r(i,y-1,1,1,'#977298');r(i,y+2,1,1,'#674469');
    if(i<190)r(i,y-4,1,1,'#87b6ce');
  }
  const x=188;r(x,108+19*((x-173)/28)**1.6,3,1,'#fffee5');
  if(m.f>3&&m.f<20){
    const l=R(5*Math.sin((m.f-3)*Math.PI/17));
    r(201-l,131,l*2+1,1,sun);r(201,131-l,1,2*l+1,'#ffffff');
  }
}
// One path from between both palms. Render on the quarter grid to keep even the bent tip connected.
export function filament(m){
  const {f,cx,cy,carry}=m;
  const length=gate(f,82,96),bend=gate(f,84,95)*(1-gate(f,95,105));
  const [lag]=key(f,[[0,0],[92,2.5],[101,-1.6],[108,0],[130,0],[139,1.5],[147,-5],[155,0]]);
  const x=cx+.5,y=cy+1;
  const dx=-1+8.5*carry+lag,dy=5+length*21-1*carry;
  return [x,y,x-1.2,y+dy*.38,x+2.5+bend*3-1.6*carry,y+dy*.77,x+dx,y+dy];
}
function single(c,m){
  if(m.f<84)return;
  const v=filament(m),{r,oval}=pixels(c);
  c.save();c.scale(.25,.25);
  const at=(t,k)=>R(4*cubic(v[k],v[k+2],v[k+4],v[k+6],t));
  const gloss=gate(m.f,92,103);
  for(let i=0;i<=136;i++){
    const t=i/136,x=at(t,0),y=at(t,1),d=t<.29?3:2;
    r(x-d,y-1,d*2+1,3,t<.36?'#30152d':'#241329');
    if(t>.13&&t<.77)r(x-d+1,y-1,1,2,'#6a3d58');
    if(Math.abs(t-.13-.66*gloss)<.09)r(x+1,y-1,1,2,'#a3d9e2');
  }
  const x=at(1,0),y=at(1,1),d=R(5*gate(m.f,85,95));
  if(d>1){
    oval(x,y-5,d,6,K);oval(x,y-4,d-2,4,'#492744');r(x-1,y,3,2,K);
    r(x-3,y-7,2,4,'#8ed5e6');r(x-2,y-8,2,2,sun);
    const spark=R(8*Math.max(0,1-Math.abs(m.f-104)/5));
    if(spark){r(x-spark-2,y-8,1+spark*2,1,'#fffffc');r(x-2,y-spark-8,1,spark*2+1,'#fffffc')}
  }
  c.restore();
}
export function embrace(c,m){
  const p=m.spirit,k=m.turn;
  stillTail(c,p);single(c,m);hand(c,...p.a,true,m);face(c,m);
  const arm=[p.x-26,p.y+4,mix(219,p.x-22,k),mix(80,p.y+16,k),mix(203,p.b[0]+10,k),mix(71,p.b[1]-3,k),p.b[0]+1,p.b[1]];
  stroke(c,arm,5,4,K);stroke(c,arm,3,3,M);stroke(c,arm,1,1,L,-1,-2);
  c.save();c.globalAlpha=.86;stroke(c,arm,0,1,blue,0,-3);c.restore();
  hand(c,...p.b,false,m);
}
