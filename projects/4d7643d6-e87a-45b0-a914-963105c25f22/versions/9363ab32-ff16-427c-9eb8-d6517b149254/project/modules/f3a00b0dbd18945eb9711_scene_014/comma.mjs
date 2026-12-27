import {R,pixels,key,gate,stroke} from './poses.mjs';
const K='#211733',D='#32203e',M='#463052',L='#715177',blue='#629ad0',aqua='#9ce9ed',sun='#fffacb';

// The tuft bows about the ferrule. The same bend function places both sets of fingers.
function sag(x,flex){return flex*19*Math.max(0,(x-173)/28)**1.6}
export function flexTuft(c,box,under,flex){
  const [left,top,w,h]=box;
  const bg=new Uint32Array(under.data.buffer);
  const drawn=new Uint32Array(c.getImageData(...box).data.buffer);
  const paint=bg.slice();
  for(let i=0;i<w;i++){
    const dy=R(sag(172+Math.floor(i/4),flex))*4;
    for(let j=0;j<h-dy;j++){
      const p=j*w+i;
      if(drawn[p]!==bg[p])paint[p+dy*w]=drawn[p];
    }
  }
  bg.set(paint);c.putImageData(under,left,top);
}
export function inkPose(f,move){
  const {slip,flex,squeeze}=move;
  const [x,y,lean]=key(f,[
    [0,233,114,-1],[3,233,114,-1],[16,231,116,1],[23,231,116,1],
    [28,232,114,2],[36,242,124,-2],[42,241,120,-1],[46,241,120,-1],
    [56,242,117,1],[78,242,117,1],[89,244,120,2],[99,244,120,2],
    [106,241,121,-2],[115,241,121,-2],[122,236,122,2],[129,237,125,2],[136,236,120,1]
  ]);
  const [look,up,turn]=key(f,[[0,0,0,0],[2,0,0,0],[8,-1,-.68,-4],[28,-1,-.68,-4],
    [34,-.94,-.24,-3],[46,-.94,-.24,-3],[51,.45,1,2],[96,.45,1,2],[103,-1,.1,-4],[121,-1,.1,-4],[130,-.94,-.35,-3]]);
  const [lid]=key(f,[[0,0],[16,0],[24,.29],[28,.42],[30,0],[112,0],[120,.8],[123,.8],[130,.12]]);
  const alarm=gate(f,28,31)*(1-gate(f,112,120));
  const lo=181+9*slip,hi=188+8*slip;
  const a=[R(lo),R(123-3*slip+sag(lo,flex)-squeeze)];
  const b=[R(hi),R(105-3*slip+sag(hi,flex)+squeeze)];
  return {a,b,x:R(x),y:R(y),lean:R(lean),turn:R(turn),look,up,lid,alarm,f,slip,flex,squeeze};
}
export function behind(c,p){
  const k=p.slip;
  const q=[p.x-20,p.y-5,195+5*k,77+12*k,162+10*k,82+12*k,p.a[0]-1,p.a[1]-1];
  stroke(c,q,5,4,K);stroke(c,q,3,2,M);stroke(c,q,1,0,blue,0,-2);
}
function stillTail(c,p){
  const [x,y]=key(p.f,[[0,215,140],[30,215,140],[40,224,149],[50,222,146],[119,222,146],[130,225,156],[136,221,147]]).map(R);
  const {r,oval}=pixels(c);
  const path=[p.x+24,p.y+1,268+p.slip*6,165+(p.y-114)*.45,204+(x-198)*.6+8,173+(y-140)*.56,x,y];
  stroke(c,path,13,2,K);stroke(c,path,11,1,D);stroke(c,path,7,0,M,2,0);
  stroke(c,path,1,0,'#68517f',3,3);
  for(let i=2;i>=0;i--){
    const k=p.flex,u=203+i*3-3*k,v=124-i*2+10*k;
    const q=[186+i*2+2*k,115-i+6*k,194+i*2,116-i+9*k,197+i*3,124-i*3+10*k,u,v];
    stroke(c,q,1.5,0,'#321d3b');r(u,v,1,1,K);
    r(193+i*2,117-i*2+9*k,2,1,'#98b9d3');
  }
  oval(x,y,2,2,K);r(x-1,y-1,2,2,aqua);r(x,y+3,1,3,blue);
}
function hand(c,x,y,up,light){
  c.save();c.translate(x,y);c.scale(1,up?-1:1);
  const {oval,r,patch}=pixels(c);
  oval(0,0,7,5,K);oval(0,0,5,4,M);
  for(let i=0;i<3;i++){
    const k=i*4-4,j=i===1?3:2;
    oval(k,j,2,4,K);oval(k,j,1,3,L);r(k-1,j+1,2,2,blue);r(k,j+3,1,1,aqua);
    c.save();c.globalAlpha=light;
    r(k-1,j-1,2,2,'#9574a3');r(k-1,j+2,2,1,aqua);r(k,j+3,1,1,sun);
    c.restore();
  }
  oval(-5,-1,3,3,K);oval(-5,-1,2,2,'#825a85');
  patch(aqua,-6,-3,3,1,-3,-4,5,1,2,-3,2,1);c.restore();
}
function eye(c,p,x,y,side){
  const {r,oval,line}=pixels(c);
  const close=p.lid,h=R((10+2*p.alarm)*(1-close)),cy=y+R(close*3);
  if(h<5&&p.squeeze>0){
    line(x-7,cy-2*side,x+5,cy+2*side,2,'#d0fcff');line(x-6,cy-2*side,x+4,cy+2*side,1,'#fffce4');
    return;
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
function mouth(c,p,u){
  const {r,oval}=pixels(c);
  if(p.f<11){
    r(u-4,12,8,1,'#ffbd94');r(u-6,10,2,3,'#ffbb8e');r(u+4,10,2,3,'#ffbb8e');r(u-2,13,5,1,'#9d536f');
  }else if(p.alarm>.2){
    const b=R(2+3*p.alarm-2*gate(p.f,41,49));
    oval(u,14,4,b+1,'#211327');oval(u,14,3,b,'#852f50');oval(u,15,2,b-2,'#f47179');r(u-1,15+b,3,1,'#ffc6a4');
  }else{
    r(u-4,12,8,1,'#ffbb90');r(u-5,13,2,1,'#ffa078');r(u+3,13,2,1,'#ffa078');
    if(p.squeeze>.3){r(u-5,11,10,2,'#fff9cf');r(u-3,13,6,1,'#d87376')}
  }
}
function face(c,p){
  const {r,patch,oval}=pixels(c),x=p.x,y=p.y;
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
  eye(c,p,mid-10,-4-p.lean,-1);eye(c,p,mid+10,-4+p.lean,1);mouth(c,p,mid);
  c.restore();
}
function glancingLight(c,p){
  const {patch,r}=pixels(c);c.save();c.globalAlpha=1-p.slip;
  patch('#755371',188,114,8,1,192,113,5,1,196,112,2,1,190,117,5,1,195,118,2,1);
  patch('#81b4d5',191,109,6,1,197,110,2,1,189,115,4,1,193,114,2,1);
  patch('#fff6ce',193,109,2,1,199,110,1,1);c.restore();
  if(p.slip){
    c.save();c.globalAlpha=p.slip;
    for(let i=178;i<195;i++){
      const y=R(114-.35*(i-182)+sag(i,p.flex));
      r(i,y-1,1,1,'#977298');r(i,y+2,1,1,'#674469');
      if(i<190)r(i,y-4,1,1,'#87b6ce');
    }
    const sweep=gate(p.f,28,39),x=R(179+9*sweep);
    r(x,111+sag(x,p.flex)-3*sweep,3,1,'#fffee5');c.restore();
  }
}
export function embrace(c,p){
  stillTail(c,p);glancingLight(c,p);hand(c,...p.a,true,1);face(c,p);
  const k=p.slip;
  const arm=[p.x-26,p.y+4,211+6*k,92+12*k,193+8*k,86+9*k,p.b[0]+1,p.b[1]];
  stroke(c,arm,5,4,K);stroke(c,arm,3,3,M);stroke(c,arm,1,1,L,-1,-2);
  c.save();c.globalAlpha=.86;stroke(c,arm,0,1,blue,0,-3);c.restore();
  hand(c,...p.b,false,1);
}
