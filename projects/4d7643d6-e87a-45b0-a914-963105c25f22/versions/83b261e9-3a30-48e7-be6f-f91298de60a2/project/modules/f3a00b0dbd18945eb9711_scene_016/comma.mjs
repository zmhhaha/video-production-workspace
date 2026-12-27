import {R,pixels,gate,stroke,mix,cubic} from './tools.mjs';
const K='#211733',D='#32203e',M='#463052',L='#715177',blue='#629ad0',aqua='#9ce9ed',sun='#fffacb';
function origin(c,m){c.save();c.translate(m.cx,m.cy);c.scale(m.k,m.k)}
export function behind(c,m){
  origin(c,m);
  const p=m.spirit,[a,b]=p.a;
  const q=[p.x-20,p.y-5,p.x-24,p.y-9,a-20,b-28,a-1,b-1];
  stroke(c,q,5,4,K);stroke(c,q,3,2,M);stroke(c,q,1,0,blue,0,-2);c.restore();
}
function stillTail(c,p,f){
  const lag=gate(f,92,98)*(1-gate(f,98,107));
  const x=p.x-15+R(lag*7),y=p.y+27-R(lag*5);
  const {r,oval}=pixels(c);
  const path=[p.x+24,p.y+1,p.x+38+lag*6,p.y+47.7,p.x-10.2+lag*9,p.y+56.92,x,y];
  stroke(c,path,13,2,K);stroke(c,path,11,1,D);stroke(c,path,7,0,M,2,0);
  stroke(c,path,1,0,'#68517f',3,3);
  oval(x,y,2,2,K);r(x-1,y-1,2,2,aqua);r(x,y+3,1,3,blue);
}
function hand(c,x,y,up){
  c.save();c.translate(x,y);c.rotate(Math.PI*.5);c.scale(1,up?-1:1);
  const {oval,r,patch}=pixels(c);
  oval(0,0,7,5,K);oval(0,0,5,4,M);
  for(let i=0;i<3;i++){
    const k=i*4-4,j=i===1?2:1;
    oval(k,j,2,4,K);oval(k,j,1,3,L);r(k-1,j+1,2,2,blue);r(k,j+3,1,1,aqua);
    r(k-1,j-1,2,2,'#9574a3');r(k-1,j+2,2,1,aqua);r(k,j+3,1,1,sun);
  }
  oval(-5,-1,3,3,K);oval(-5,-1,2,2,'#825a85');
  patch(aqua,-6,-3,3,1,-3,-4,5,1,2,-3,2,3-1,1);c.restore();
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
  eye(c,p,mid-10,-4-p.lean,-1);eye(c,p,mid+10,-4+p.lean,1);
  if(m.f<9){
    r(mid-4,12,8,1,'#ffbd94');r(mid-6,10,2,3,'#ffbb8e');r(mid+4,10,2,3,'#ffbb8e');r(mid-2,13,5,1,'#9d536f');
  }else{
    r(mid-3,12,7,1,'#ffa27b');r(mid-2,13,4,1,'#ad5b76');
    if(m.f>84&&m.f<108){r(mid-4,12,9,2,'#fff5ce');r(mid-2,14,5,1,'#e78778')}
  }
  c.restore();
}

// Compressed ends, attached in the original unturned brush coordinates.
export function loose(c){
  const {r}=pixels(c);
  for(let i=2;i>=0;i--){
    const q=[188+i*2,121-i,191,120,192,121,193,122];
    stroke(c,q,1.5,0,'#321d3b');r(193,122,1,1,K);
  }
  for(let i=178;i<195;i++){
    const y=R(114-.35*(i-182)+19*((i-173)/28)**1.6);
    r(i,y-1,1,1,'#977298');r(i,y+2,1,1,'#674469');
    if(i<190)r(i,y-4,1,1,'#87b6ce');
  }
  const x=188;r(x,108+19*((x-173)/28)**1.6,3,1,'#fffee5');
}
export function filament(m){
  const x=m.cx+.5*m.k,y=m.cy+m.k,[u,v]=m.tip;
  const spring=gate(m.f,0,8),dy=v-y;
  return [x,y,x-1.2+m.lift*.16,y+dy*.38,x+.9+spring*(u-x-6)*.3-m.dip*1.25,y+dy*.77,u,v];
}

// Bound the suspended portion in sheet coordinates. The first line has seven marks.
// After the return the whole second line is also behind this one strand.
function oldRows(c,m,v){
  if(m.f===0)return null;
  const [x,y,s,t]=m.page,rows=m.f<92?1:2;
  const l=Math.max(0,Math.floor(4*Math.min(v[0],v[2],v[4],v[6]))-8);
  const r=Math.min(1280,Math.ceil(4*Math.max(v[0],v[2],v[4],v[6]))+9);
  const a=Math.max(0,Math.floor(4*(y-1.15*t)),Math.floor(4*v[1])-3);
  const b=Math.min(720,Math.ceil(4*(y+(4.5*rows+.38)*t)),Math.ceil(4*v[7])+4);
  if(a>=b||l>=r||rows===1&&l>4*(x+s*52))return null;
  const rect=[l,a,r-l,b-a],ground=c.getImageData(...rect);
  return {rect,ground,rows};
}

// Carry a cool window glint across the projecting length. Resolve coverage once
// per changed pixel so repeated samples of the curve cannot build up dark ink.
function reflectedStrand(c,m,area){
  if(!area)return;
  const {rect,ground,rows}=area,[l,a,w,h]=rect,[x,y,s,t]=m.page;
  const hair=c.getImageData(...rect),src=ground.data,out=hair.data;
  const deep=[75,131,181],sky=[88,162,201],rim=[163,237,238];
  const oldInk=[56,44,75],oldShine=[78,75,112];
  for(let j=0;j<h;j++){
    const v=((a+j+.5)*.25-y)/t;
    const falloff=gate(v,-1.1,.28)*(1-gate(v,4.5*rows-.18,4.5*rows+.38))*gate(m.f,0,2);
    if(!falloff)continue;
    let last=-1;
    for(let i=w-1;i>=0;i--){
      const p=4*(i+j*w);
      if(out[p]===src[p]&&out[p+1]===src[p+1]&&out[p+2]===src[p+2])continue;
      if(last<0)last=i;
      const col=(((l+i+.5)*.25-x)/s+.59*v)/(6.6+.046*v);
      const start=rows===2?gate(col,7,7.8)*4.5:0;
      const cover=falloff*gate(col,-.73,-.08)*(rows===1?1-gate(col,7,7.8):gate(v,start-1.1,start+.28));
      if(!cover)continue;
      const glint=i===last,lit=glint?rim:i===last-1?sky:deep;
      const under=glint?oldShine:oldInk,paper=gate(src[p+1],56,178);
      for(let k=0;k<3;k++)out[p+k]=R(mix(out[p+k],mix(under[k],lit[k],paper),cover));
    }
  }
  c.putImageData(hair,l,a);
}
function single(c,m){
  const v=filament(m),{r,oval}=pixels(c);
  const area=oldRows(c,m,v);
  c.save();c.scale(.25,.25);
  const at=(t,k)=>R(4*cubic(v[k],v[k+2],v[k+4],v[k+6],t));
  for(let i=0;i<=184;i++){
    const t=i/184,x=at(t,0),y=at(t,1),d=t<.29?3:m.f>6&&t>.6?1:2;
    r(x-d,y-1,d*2+1,3,t<.36?'#30152d':'#241329');
    if(t>.13&&t<.77)r(x-d+1,y-1,1,2,'#6a3d58');
    if(Math.abs(t-.79)<.09)r(x+1,y-1,1,2,'#a3d9e2');
  }
  const x=at(1,0),y=at(1,1),d=R(5-2.5*gate(m.f,0,4)+m.dip);
  oval(x,y-d,d,d+1,K);oval(x,y-d+1,d-2,d-1,'#492744');r(x-1,y,3,2,K);
  r(x-d+2,y-d-2,2,d-1,'#8ed5e6');r(x-d+3,y-d-3,2,2,sun);
  c.restore();
  reflectedStrand(c,m,area);
}
export function embrace(c,m){
  const p=m.spirit;
  origin(c,m);stillTail(c,p,m.f);c.restore();single(c,m);
  origin(c,m);hand(c,...p.a,true);face(c,m);
  const arm=[p.x-26,p.y+4,p.x-22,p.y+16,p.b[0]+10,p.b[1]-3,p.b[0]+1,p.b[1]];
  stroke(c,arm,5,4,K);stroke(c,arm,3,3,M);stroke(c,arm,1,1,L,-1,-2);
  c.save();c.globalAlpha=.86;stroke(c,arm,0,1,blue,0,-3);c.restore();
  hand(c,...p.b,false);c.restore();
}
