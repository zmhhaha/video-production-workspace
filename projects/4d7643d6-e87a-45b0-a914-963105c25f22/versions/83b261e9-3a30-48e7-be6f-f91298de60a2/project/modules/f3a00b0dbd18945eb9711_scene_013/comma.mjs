import {R,pixels,key,gate,stroke} from './poses.mjs';
const K='#211733',D='#32203e',M='#463052',L='#715177',blue='#629ad0',aqua='#9ce9ed',sun='#fffacb';

// The head may turn and lean. All four coordinates of the grip are invariants.
export function inkPose(f){
  const [x,y,lean]=key(f,[
    [0,242,111,-2],[4,242,113,-1],[13,245,108,0],[22,245,107,0],[29,244,111,1],
    [35,244,111,1],[47,237,115,2],[57,237,113,2],[68,237,115,2],
    [75,237,115,2],[86,240,111,-2],[94,240,112,-2],[101,240,111,-2],
    [107,242,113,0],[115,246,115,3],[128,246,115,3],[138,243,111,0],
    [149,244,108,0],[159,242,111,-1],[170,242,111,-1],[180,245,114,2],
    [189,245,114,2],[197,243,110,0],[201,243,110,0],[213,240,114,-1],
    [224,239,112,-1],[231,239,112,-1],[242,233,118,2],[248,233,118,2],
    [257,234,112,0],[264,233,115,-1],[268,233,114,-1]
  ]);
  const [look,up,turn]=key(f,[
    [0,-1,1,-5],[2,-1,1,-5],[9,0,0,0],[33,0,0,0],
    [43,.53,1,3],[70,.53,1,3],[76,.36,1,2],[84,-1,1,-5],
    [103,-1,1,-5],[110,-.65,.36,-3],[128,-.65,.36,-3],[136,0,0,0],
    [149,0,0,0],[154,-.63,.95,-3],[164,-.63,.95,-3],[171,.04,0,0],
    [194,.04,0,0],[201,0,0,0],[210,-.91,-.95,-4],[225,-.91,-.95,-4],
    [233,-1,.08,-3],[246,-1,.08,-3],[253,0,0,0]
  ]);
  const [lid]=key(f,[
    [0,0],[2,0],[5,.88],[8,0],[33,0],[37,.43],[42,0],[73,0],[77,.55],[81,0],
    [108,0],[114,1],[121,1],[127,0],[173,0],[179,.86],[184,.86],[190,0],
    [224,0],[229,.52],[233,0],[245,0],[248,1],[252,0],[289,0],[292,1],[296,0]
  ]);
  return {x:R(x),y:R(y),lean:R(lean),turn:R(turn),look,up,lid,f,lift:gate(f,3,22),tuck:gate(f,229,242)};
}
export function behind(c,p){
  const a=p.lift;
  const q=[p.x-20,p.y-5,198-3*a,86-9*a,162,91-9*a,180,122];
  stroke(c,q,5,4,K);stroke(c,q,3,2,M);stroke(c,q,1,0,blue,0,-2);
}
function stillTail(c){
  const x=215,y=140;
  const {r,oval}=pixels(c);
  const path=[257,115,268,165,204+(x-198)*.6+8,173,x,y];
  stroke(c,path,13,2,K);stroke(c,path,11,1,D);stroke(c,path,7,0,M,2,0);
  stroke(c,path,1,0,'#68517f',3,3);
  for(let i=2;i>=0;i--){
    const u=203+i*3,v=124-i*2;
    const q=[186+i*2,115-i,194+i*2,116-i,197+i*3,124-i*3,u,v];
    stroke(c,q,1.5,0,'#321d3b');r(u,v,1,1,K);
    r(193+i*2,117-i*2,2,1,'#98b9d3');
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
// Phrase accents in frames. A narrow round opening, a spread vowel, and a closed smile.
const vowels=[
  [0,0,0],[4,4,5],[8,3,2],[12,6,6],[16,5,2],[22,7,8],[26,6,5],[29,0,0],
  [33,3,4],[37,4,2],[42,6,6],[48,4,2],[53,4,6],[58,4,1],[64,7,4],[69,0,0],
  [73,3,3],[78,4,7],[83,5,2],[89,7,7],[94,5,4],[99,0,0],
  [103,6,3],[108,4,5],[113,5,2],[118,7,6],[122,4,2],[128,4,5],[134,0,0],
  [139,0,0],[143,7,7],[148,6,2],[154,6,6],[159,4,3],[163,4,5],[168,0,0],
  [173,6,3],[178,4,7],[182,4,3],[186,5,4],[191,0,0],[200,0,0],
  [205,6,6],[210,4,3],[214,6,5],[218,7,2],[222,3,4],[227,7,7],[230,4,2],
  [235,4,5],[240,5,3],[243,0,0],[248,6,7],[252,6,2],[256,6,4],
  [259,0,0],[263,7,7],[266,6,4],[268,0,0]
];
function mouth(c,f,u){
  const {r}=pixels(c);
  const [w,h]=key(f,vowels).map(R);
  if(h<2){
    r(u-4,12,8,1,'#ffbd94');r(u-6,10,2,3,'#ffbb8e');r(u+4,10,2,3,'#ffbb8e');r(u-2,13,5,1,'#9d536f');
    return;
  }
  const v=11-R(h*.23);
  for(let j=0;j<h;j++){
    const a=R(w*Math.sqrt(1-((j-h*.25)/(.81*h))**2));
    r(u-a-1,v+j,2*a+3,1,'#1d142b');
    if(j>0&&a>0)r(u-a+1,v+j,a*2-1,1,j<h*.55?'#70254b':'#ec6a76');
  }
  if(w>=5)r(u-w+1,v,w*2-1,1,'#fff5cf');
  r(u-R(w*.46),v+h,R(w*.92)+1,1,'#ffbd94');
  if(h>=5)r(u-1,v+h-2,3,1,'#ffac8d');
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
  eye(c,p,mid-10,-4-p.lean,-1);eye(c,p,mid+10,-4+p.lean,1);
  mouth(c,p.f,mid);
  c.restore();
}
// Window light catches the exposed point as the elbow rises. The ink
// stays within the bundle between the hands. Three loose hairs are at rest.
function glancingLight(c,a){
  const {patch}=pixels(c);c.save();c.globalAlpha=a;
  patch('#755371',188,114,8,1,192,113,5,1,196,112,2,1,190,117,5,1,195,118,2,1);
  patch('#81b4d5',191,109,6,1,197,110,2,1,189,115,4,1,193,114,2,1);
  patch('#fff6ce',193,109,2,1,199,110,1,1);c.restore();
}
export function embrace(c,p){
  const a=p.lift;
  stillTail(c);glancingLight(c,a);hand(c,181,123,true,a);face(c,p);
  // Curve up over the point. The hand stays put as the shoulder draws in.
  const arm=[p.x-24-2*p.tuck,p.y+6-2*p.tuck,212-p.tuck,115-23*a,209-16*a,98-12*a,189,105];
  stroke(c,arm,5,4,K);stroke(c,arm,3,3,M);stroke(c,arm,1,1,L,-1,-2);
  c.save();c.globalAlpha=a*.86;stroke(c,arm,0,1,blue,0,-3);c.restore();
  hand(c,188,105,false,a);
}
