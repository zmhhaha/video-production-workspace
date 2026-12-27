import {R,pixels,key,gate,stroke} from './poses.mjs';
const K='#211733',D='#32203e',M='#463052',L='#715177',blue='#629ad0',aqua='#9ce9ed',sun='#fffacb';
export function inkPose(f){
  const [x,y,lean]=key(f,[[0,249,113,1],[9,247,111,.4],[15,248,112,1],[23,243,110,-2],[29,242,111,-2],[38,246,114,0],[48,245,112,-1],[61,247,111,0],[66,246,112,-1],[73,247,114,0],[81,248,110,1],[86,245,114,0],[90,244,112,-1],[105,246,113,0],[114,247,111,0],[123,242,110,-2],[132,242,111,-2]]);
  const [look,up]=key(f,[[0,.52,1],[12,.52,1],[18,-1,1],[33,-1,1],[39,-.18,.03],[50,-.25,.09],[57,-.91,.88],[70,-.93,.93],[84,-.2,.3],[91,0,0],[112,0,.1],[118,-1,1]]);
  const [lid]=key(f,[[0,0],[12,0],[14,.65],[17,0],[32,0],[36,.17],[44,.04],[62,.03],[66,.15],[75,.68],[80,1],[82,1],[86,0],[110,0],[115,.35],[119,0]]);
  const start=gate(f,66,81),abort=gate(f,82,86);
  const yawn=start*(1-abort);
  const [talk]=key(f,[[0,.1],[3,.72],[7,.16],[10,.7],[14,.2],[18,.87],[22,.3],[26,.83],[32,0],[35,0],[38,.6],[40,.23],[44,.52],[47,0],[50,.7],[53,.1],[56,.76],[59,.15],[63,.5],[66,0],[89,0],[94,.44],[97,.03],[101,.5],[105,.06],[109,.44],[111,.05],[115,.52],[120,0]]);
  return {x:R(x),y:R(y),lean:R(lean),look,up,lid,yawn,talk,f};
}
// The far wrist passes behind the binding to take the tuft from below.
export function behind(c,p){
  const q=[p.x-20,p.y-5,198,86,162,91,180,122];
  stroke(c,q,5,4,K);stroke(c,q,3,2,M);stroke(c,q,1,0,blue,0,-2);
}
function sweep(c,p){
  const cycle=(p.f+7)%24;
  const [x,y,pull]=key(cycle,[[0,203,124,0],[1,200,127,.5],[2,197,130,1],[3,196,136,-.27],[5,199,140,.11],[8,204,138,0],[14,209,133,0],[18,209,130,0],[22,206,130,0],[24,203,124,0]]);
  const {r,oval}=pixels(c);
  const path=[p.x+15,p.y+4,p.x+26,165,204+(x-198)*.6,173,x,y];
  stroke(c,path,13,2,K);stroke(c,path,11,1,D);stroke(c,path,7,0,M,2,0);
  stroke(c,path,1,0,'#68517f',3,3);
  // Roots stay in the ink bundle. The tips ride the tail only through contact.
  for(let i=2;i>=0;i--){
    const u=203-6*pull+i*3,v=124+6*pull-i*2;
    const q=[186+i*2,115-i,194+i*2,116-i,197-4*pull+i*3,124-i*3,u,v];
    stroke(c,q,1.5,0,'#321d3b');r(u,v,1,1,K);
    r(193+i*2,117-i*2,2,1,'#98b9d3');
  }
  oval(x,y,2,2,K);r(x-1,y-1,2,2,aqua);r(x,y+3,1,3,blue);
}
function hand(c,x,y,up){
  c.save();c.translate(x,y);c.scale(1,up?-1:1);
  const {oval,r,patch}=pixels(c);
  oval(0,0,7,5,K);oval(0,0,5,4,M);
  for(let i=0;i<3;i++){
    const k=i*4-4,j=i===1?3:2;
    oval(k,j,2,4,K);oval(k,j,1,3,L);r(k-1,j+1,2,2,blue);r(k,j+3,1,1,aqua);
  }
  oval(-5,-1,3,3,K);oval(-5,-1,2,2,'#825a85');
  patch(aqua,-6,-3,3,1,-3,-4,5,1,2,-3,2,1);c.restore();
}
function eye(c,p,x,y,side){
  const {r,oval,line}=pixels(c);
  const close=p.lid,h=R(10*(1-close)),cy=y+R(close*3);
  if(h<2){
    line(x-7,cy+1,x-2,cy-2,2,'#d0fcff');line(x-2,cy-2,x+2,cy-2,2,'#ffffec');line(x+2,cy-2,x+7,cy+1,2,'#fffbd9');
    return;
  }
  oval(x,cy,9,h+1,K);oval(x,cy,8,h,'#b5dcf0');oval(x,cy-1,8,h-1,'#fffde9');
  const u=x+R(p.look*3)-side,v=cy-R(p.up*Math.min(3,h*.3));
  const b=Math.min(h-1,6);
  oval(u,v,5,b,'#221832');oval(u+1,v+1,3,b-2,'#52365e');
  if(h>=5){
    oval(u,v-1,4,b-2,'#211731');r(u+1,v-4,3,3,'#ffffff');r(u+2,v-5,2,1,'#cffffd');
    r(u-2,v+2,2,1,'#79c7f0');r(u-1,v+4,2,1,'#ffc882');
  }
  if(h>7){r(x-4,cy-h-4,6,1,'#95719a');r(x-6,cy-h-3,3,1,L)}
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
  patch('#df7481',-23,6,7,2,12,7,8,2);patch('#ffb894',-22,6,2,1,-19,6,1,1,14,7,2,1,17,7,1,1);
  const mid=R(-3+2*p.look);
  eye(c,p,mid-10,-4-p.lean,-1);eye(c,p,mid+10,-4+p.lean,1);
  const u=mid,v=12;
  if(p.yawn>.04){
    const a=R(3+4*p.yawn),b=R(2+6*p.yawn);
    oval(u,v,a+1,b+1,'#261629');oval(u,v,a,b,'#ffa685');oval(u,v,a-1,b-1,'#571f3c');
    oval(u,v-1,a-2,b-2,'#250f2c');oval(u,v+R(b*.49),a-3,Math.max(1,b*.25),'#f76a78');r(u-2,v+b-2,3,1,'#ffc294');
  }else if(p.talk>.12){
    const h=R(p.talk*5);oval(u,v,6,h+1,'#20122c');r(u-4,v-h,9,2,'#fff1ca');oval(u,v+h-1,3,1,'#ff7780');
  }else{
    const t=p.f>=85&&p.f<=92?0:2;
    r(u-4,v,8,1,'#ffbd94');r(u-6,v-t,2,t+1,'#ffbb8e');r(u+4,v-t,2,t+1,'#ffbb8e');r(u-2,v+1,5,1,'#9d536f');
  }
  c.restore();
}
export function embrace(c,p){
  sweep(c,p);hand(c,181,123,true);face(c,p);
  const arm=[p.x-24,p.y+6,212,115,209,98,189,105];
  stroke(c,arm,5,4,K);stroke(c,arm,3,3,M);stroke(c,arm,1,1,L,-1,-2);
  hand(c,188,105,false);
}
