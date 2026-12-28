import {createComposition} from '../../assets/film_composition.mjs';
import {drawCharacter} from '../../assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as street} from './art/block_street.mjs';
import {draw as sun} from './art/sun.mjs';
import {draw as spirit} from './art/comma.mjs';
import {draw as brush} from './art/ink_brush.mjs';
import {manuscript} from './paper.mjs';

let film,c;
const R=Math.round,S=Math.sin,C=Math.cos,PI=Math.PI;
const mix=(x,y,p)=>x+(y-x)*p;
function ease(f,a,b){let p=Math.max(0,Math.min(1,(f-a)/(b-a)));return p*p*(3-2*p)}
function track(f,...keys){
  let [t,x]=keys[0];
  for(const [b,y] of keys.slice(1)){if(f<=b)return mix(x,y,ease(f,t,b));t=b;x=y}return x
}
function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
function oval(x,y,w,h,k){
  for(let j=-h;j<=h;j++){const a=R(w*Math.sqrt(1-(j/(h+.37))**2));r(x-a,y+j,a*2+1,1,k)}
}
function bar(x,y,u,v,w,k){
  const n=Math.max(1,Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v))));
  for(let j=0;j<=n;j++)r(mix(x,u,j/n)-(w>>1),mix(y,v,j/n)-(w>>1),w,w,k)
}
function at(x,y,s,angle,fn){c.save();c.translate(R(x),R(y));if(angle)c.rotate(angle);c.scale(s,s);fn();c.restore()}
function shade(x,y,z){
  at(x,y,z,0,()=>{oval(0,0,15,3,'#5d70ab21');oval(0,0,12,2,'#455d9550');oval(1,0,8,1,'#45538955');r(-11,-1,5,1,'#bacdc7')})
}
const edge='#392039',rust='#973b2c',F='#ed7826',G='#ffbb37',H='#fff095';
const lip='#662438',cheek='#c25446',skin='#ffbb78',sunlit='#ffda92',light='#fff4c1';

// Camera origin is the first dry character. The book has its own foreshortening.
const lastPlane=[47,-97,24,21,-3,-1.25],deskPlane=[134,120,10.55,6,-.87,-1.4];
function camera(f){
  const rise=1-(1-ease(f,0,30))**2,follow=ease(f,148,190),lean=S(PI*ease(f,143,226));
  const z=mix(24/10.55,1,rise)+.034*lean;
  const x=mix(47,134,rise)-3*lean,y=mix(-97,120,rise)-9*follow;
  const plane=deskPlane.map((v,i)=>i<2?v:mix(lastPlane[i]*10.55/24,v,rise));
  return {rise,z,x,y,plane}
}
function world(cam){c.translate(cam.x,cam.y);c.scale(cam.z,cam.z);c.translate(-134,-120)}
function study(frame){
  r(-110,-100,630,420,'#59334c');
  c.save();c.translate(127,12);c.scale(1.08,1.08);
  street(c,frame,{stage:true,radius:9});
  sun(c,frame,{stage:true,cel:257,radius:23});c.restore();
  r(107,-2,224,91,'#fff9c01c');
  // The near view looks past the distant desk in the wide room plate.
  c.save();c.translate(0,-52.48);c.scale(1.05,1.38);
  c.beginPath();c.rect(-100,0,500,140);c.rect(126,4,162,92);c.clip('evenodd');
  room(c,frame,{stage:true,view:'wide'});c.restore();
  // Cut the diagonally lit worktop against the cool back of the sill.
  c.save();c.beginPath();c.moveTo(-110,113);c.lineTo(380,64);c.lineTo(380,292);c.lineTo(-110,292);c.closePath();c.clip();
  room(c,frame,{stage:true,view:'detail'});
  for(let x=-80;x<360;x++){let y=R(113-(x+110)*.1);r(x,y,1,3,'#593047');r(x,y+2,1,2,'#ffe08d');r(x,y+4,1,2,'#e99a43')}
  c.restore();
  for(let i=0;i<119;i++){r(338-i*.58,74+i,16,1,'#fff29940');r(358-i*.58,74+i,3,1,'#fff6b450')}
}
function body(frame,P){
  at(P.sx,P.sy,1,0,()=>{
    drawCharacter(c,{part:'shirt',x:0,y:0,s:1.43,t:frame.global_frame/24});
    // The outer pocket and little brass catch are visible above the desk.
    r(-51,3,13,35,edge);r(-49,5,9,30,'#245b9d');r(-49,6,6,4,'#33abc9');r(-47,5,3,2,'#9cece3');
    r(-53,12,17,22,edge);r(-51,14,13,17,'#1f4881');r(-51,14,12,14,'#2175ac');r(-51,15,12,4,'#38bccc');r(-50,14,11,1,'#9ff1e1');
    r(-48,17,6,7,'#173859');r(-47,18,4,4,G);r(-46,18,3,2,H);r(-48,26,7,1,'#47b8cc');
    r(-20,15,7,3,'#1a4777');r(-19,14,3,4,'#76d6ec')
  })
}
// Continuous sleeve outline across both segments. Seam and cuff turn with wrist.
function sleeve(a,e,w,far){
  const [x,y]=a,[u,v]=e,[p,q]=w,rot=Math.atan2(q-v,p-u);
  const size=far?21:24;
  for(const [cut,h,k] of [[0,0,edge],[3,0,rust],[5,-1,F],[9,-3,far?'#ff9c27':G],[14,-5,'#ffdb49'],[18,-7,H]]){
    const d=size-cut;bar(x,y+h,u,v+h,d,k);bar(u,v+h,p,q+h,d-1,k)
  }
  at(u,v,1,rot,()=>{r(-5,4,7,2,'#c75a24');r(-1,2,5,2,F);r(4,0,3,2,F);r(-7,-6,6,2,'#ffda4e');r(-2,-7,4,1,H)});
  at(p,q,far?.9:1,rot,()=>{
    r(-9,-12,14,25,edge);r(-7,-10,11,21,rust);r(-7,-9,10,17,F);r(-7,-9,9,13,G);r(-7,-9,8,3,H);r(-7,-10,6,1,'#fff8c4');
    for(let y=-5;y<=7;y+=4)r(-6,y,6,1,'#d96626');r(-8,4,1,5,'#ffd444')
  })
}
function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}
// Left, far side. The grip is the pivot of the brush and both layers of knuckles.
function farArm(frame,P){
  const {sx,sy,bx,by,ba}=P;
  const ex=R(mix(sx+21,bx-8,.54)+4),ey=R(mix(sy+9,by+7,.45)+5);
  sleeve([sx+19,sy+9],[ex,ey],[bx-7,by+9],true);
  at(bx,by,.73,-.18,()=>{
    r(-13,-9,23,20,lip);r(-9,-12,17,25,lip);r(-11,-7,20,17,cheek);r(-10,-9,17,15,skin);r(-9,-9,10,5,sunlit);
    for(let j=0;j<3;j++){let u=13-j,v=-11+j*8;r(-1,v-1,u+2,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sunlit);r(u-4,v,3,2,light)}
  });
  c.save();c.translate(bx,by);c.rotate(ba);c.scale(.314,.222);
  brush(c,frame,{stage:true,x:8.5,y:0,scale:1,face:1,letter});c.restore();
  at(bx,by,.73,-.18,()=>{
    for(let j=2;j>=0;j--){let a=4-j,b=-9+j*7;r(a,b,10,8,lip);r(a+1,b+1,8,5,cheek);r(a+1,b+1,7,4,skin);r(a+2,b+1,4,2,sunlit);r(a+3,b+1,3,1,light)}
    r(-8,-5,13,14,lip);r(-5,-7,10,13,lip);r(-6,-4,10,11,cheek);r(-6,-4,10,8,skin);r(-2,-5,5,6,sunlit);r(-1,-4,3,2,light);r(-9,0,7,6,skin);r(-9,0,4,1,sunlit);r(-6,6,4,1,cheek)
  })
}
function head(frame,P){
  const {hx,hy,angle,blink,look,down,talk,grin,round}=P;
  at(hx,hy,2.18,angle,()=>{
    drawCharacter(c,{part:'head',x:0,y:0,s:1,emotion:grin?'happy':'calm',t:frame.global_frame/24,look,down,blink});
    if(round&&talk>.24){
      const h=R(2+talk*2);r(4,10,6,h,'#682436');r(5,9,4,h+2,'#682436');r(5,10,4,h-1,'#482337');r(6,9+h,2,1,'#ff7771')
    }else if(talk>.36){
      let h=R(2+talk*3);r(2,9,9,h-1,'#612735');r(3,10,7,h-1,'#612735');r(4,9+h,5,1,'#612735');r(3,9,7,1,'#fff9d8');r(4,9+h-2,5,2,'#f96761');r(5,9+h-2,3,1,'#ff9975')
    }
  })
}
// Palm in its own frame, index on the thumb side. Cup, curl, point, offer.
function hand(h){
  const {x,y,angle,point,cup,open}=h;
  at(x,y,1,angle,()=>{
    const fan=cup+open;
    const fingers=[[-8,-2,-9-3*fan,-5-8*fan],[-4,-3,-5-2*fan,-7-11*fan],[0,-3,0,-7-13*fan],[5,-3,5+fan,-7-14*point-11*fan]];
    for(const [w,dx,dy,k] of [[7,0,0,lip],[5,0,0,cheek],[4,0,-1,skin],[2,1,-1,sunlit]]){
      for(const [a,b,u,v] of fingers)bar(a+dx,b+dy,u+dx,v+dy,w,k)
    }
    r(-10,-4,20,13,lip);r(-8,6,16,6,lip);r(-9,-4,18,11,cheek);r(-7,-4,15,14,skin);r(-6,-5,12,10,sunlit);r(-8,6,5,3,'#e97b51');
    if(fan<.66){
      for(let j=0;j<3;j++){let u=-10+j*5,v=-7-(j?2:0);r(u,v,6,9,lip);r(u+1,v+1,4,6,skin);r(u+1,v+1,4,3,sunlit);r(u+1,v+1,2,1,light);r(u+2,v+7,3,1,cheek)}
    }else{r(-5,2,5,2,'#ec8150');r(-7,-2,3,3,'#ffb46e');r(2,-5,3,5,'#ffebad')}
    const tx=-1+14*fan,ty=-2-7*fan;
    for(const [w,k,dy] of [[8,lip,0],[6,cheek,0],[5,skin,-1],[3,sunlit,-2]])bar(6,3+dy,tx,ty+dy,w,k);
    r(tx-1,ty-3,3,2,light);
    if(point>.75){r(4,-21,3,1,light);r(4,-15,2,1,'#e98751')}
  })
}
function nearArm(P,f){
  const {sx,sy,h}=P;
  const wx=R(h.x-11*S(h.angle)),wy=R(h.y+11*C(h.angle));
  sleeve([sx-19,sy+11],[h.ex,h.ey],[wx,wy],false);hand(h);
  const pop=S(PI*ease(f,125,140));
  if(pop>.05){
    for(const [x,y,dx,dy] of [[-9,-25,-6,-4],[-2,-30,-2,-6]]){const a=h.x+x,b=h.y+y;bar(a,b,a+dx*pop,b+dy*pop,3,'#b04f37');bar(a,b-1,a+dx*pop,b+dy*pop-1,2,'#fff6a8')}
  }
}
function acting(f){
  const T=(...p)=>track(f,...p),E=(a,b)=>ease(f,a,b),bump=(a,b)=>S(PI*E(a,b));
  const ear=E(83,94)-E(105,119),glance=E(63,71)-E(80,90),read=E(143,156)-E(195,212),wait=E(216,255),back=E(263,278);
  const laugh=bump(12,26),accent=bump(123,138),nod=bump(224,239);
  const breath=S((f-18)*.115)*(1-E(260,278));
  const sx=R(80+4*glance-6*ear+6*read+4*wait+back),sy=R(84+1.5*breath+2*laugh-2*accent+5*read+2*nod+4*wait);
  const hx=R(sx+4+4*glance-3*ear+3*read+breath+3*back);
  const hy=R(sy-32+4*(1-E(24,36))+2*laugh-3*glance+ear+4*read+2*nod-2*back);
  const angle=.081*(1-E(23,37))-.125*glance-.215*ear-.048*accent+.112*read-.094*wait+.05*nod+.043*back+.012*breath;
  const blink=Math.max(...[22,60,85,99,116,145,201,239,263].map(i=>Math.max(0,1-Math.abs(f-i)/2.5)));
  const look=T([0,1],[26,1],[33,-.26],[63,-.26],[68,1],[82,1],[89,-.21],[104,-.21],[109,-.35],[143,-.35],[153,.84],[173,.55],[192,.35],[204,-.26],[266,-.26],[272,1]);
  const down=T([0,1],[27,1],[32,0],[63,0],[68,-1],[81,-1],[88,-.2],[144,0],[151,1],[195,1],[205,0],[266,0],[272,-1]);
  let talk=0,round=false;
  for(const [a,b,q] of [[1,9],[10,18],[19,26],[27,34],[34,40],[41,47],[47,56,1],[58,64],[64,71],[71,78,1],[78,86],[88,94],[95,102,1],[102,109],[110,116],[116,122],[124,130,1],[130,137],[137,145],[148,155],[155,162],[162,170],[170,177],[177,184,1],[184,191],[192,199],[199,206],[206,213],[213,221,1],[222,229],[229,236],[237,243],[243,251],[252,259,1],[259,265],[266,274]]){if(f>=a&&f<b){talk=bump(a,b);round=!!q}}
  const grin=(f<28||f>=43&&f<53||f>=117&&f<145||f>=203&&f<222||f>=246&&f<273)&&!round;
  const spare=E(184,207);
  const bx=R(161+(sx-80)*.5+2*breath+2*spare),by=R(52+breath+2*read-3*spare);
  const ba=1.04+.038*breath+.045*read-.087*spare;
  // The tip reaches just left of 今, then travels beside rows 2, 4 and 6.
  // On the eighth row the wrist turns out and the palm unfolds toward the viewer.
  const h={
    x:R(T([0,79],[34,94],[71,92],[81,54],[90,36],[106,36],[119,37],[128,25],[140,27],[148,64],[158,104],[166,104],[179,100],[186,99],[195,103],[198,101],[206,87],[215,83],[235,87],[255,84],[278,83])),
    y:R(T([0,129],[35,133],[70,132],[81,101],[90,68],[105,68],[119,94],[128,77],[134,75],[140,80],[150,109],[158,115],[166,115],[178,137],[186,150],[195,162],[198,160],[206,147],[214,138],[234,134],[255,139],[278,138])),
    ex:R(T([0,48],[34,54],[70,52],[81,34],[90,27],[106,27],[119,32],[128,29],[140,31],[148,44],[158,65],[170,65],[184,61],[195,63],[215,51],[234,55],[250,53],[278,52])),
    ey:R(T([0,131],[40,132],[71,132],[81,122],[90,107],[106,107],[119,121],[128,112],[140,112],[150,127],[158,130],[170,132],[183,137],[195,141],[213,133],[235,134],[278,135])),
    angle:T([0,1.2],[70,1.26],[80,.71],[90,.25],[106,.25],[119,.36],[128,-.07],[140,.01],[150,1.2],[158,1.57],[166,1.57],[179,1.53],[186,1.53],[195,1.61],[212,1.06],[236,1.22],[260,1.14],[278,1.18]),
    point:E(122,128)-E(196,208),cup:E(76,87)-E(108,117),open:E(196,210)
  };
  return {sx,sy,hx,hy,angle,blink,look,down,talk,round,grin,bx,by,ba,h}
}
function paperShadows(P,f){
  const k=ease(f,148,155)-ease(f,198,212);
  c.save();c.globalAlpha=.55*ease(f,17,28);
  if(P.h.ey>120)shade(P.h.ex-2,P.h.ey+15,1.18);
  c.globalAlpha=.63*k;shade(P.h.x+16,P.h.y+9,.64);c.restore();
  const tx=P.bx+31.4*C(P.ba)-1.55*S(P.ba),ty=P.by+31.4*S(P.ba)+1.55*C(P.ba);
  for(let i=0;i<12;i++){const d=R(i*.13);r(tx-i-3,ty+19-d-i*.35,1,2*d+1,'#47649d46')}
}
function listenAlong(frame,f,cam){
  const T=(...p)=>track(f,...p),E=(a,b)=>ease(f,a,b),q=cam.rise;
  const shrug=1-E(3,15),arms=1-E(4,21),tail=1-E(8,23),lift=S(PI*E(6,26));
  const hover=S(.132*(f-31))*(1-E(261,278));
  const x=T([0,178],[4,177],[19,263],[32,293],[56,291],[83,294],[106,290],[137,287],[162,290],[194,290],[216,295],[255,292],[278,292]);
  const y=T([0,76],[6,93],[14,120],[28,104],[55,108],[74,98],[105,100],[130,103],[155,102],[189,115],[215,103],[255,101],[278,102])+2*hover*q;
  const z=mix(2.32,.66,q);
  const tilt=.058-.12*E(9,25)-.095*E(86,97)+.11*E(104,120)+.08*E(168,189)-.055*E(205,223);
  const look=T([0,0],[5,-1],[60,-1],[70,-.6],[90,-1],[198,-1],[211,0],[264,0],[275,-.84]);
  const down=T([0,0],[7,-1],[129,-.9],[159,0],[190,.82],[203,.65],[220,0],[263,0],[275,-1]);
  const left=[-13-10*arms,9-11*arms-3*lift,arms,0,0],right=[13+10*arms,9-11*arms+lift,arms,0,0];
  shade(x-5,T([0,159],[8,175],[14,181],[30,137],[63,136],[105,134],[186,147],[220,134],[278,134]),mix(1.52,.64,q));
  spirit(c,frame,{x,y,z,left,right,tilt,look,down,shrug,catchTail:tail})
}
export async function mount(root,context){
  film=createComposition(root,{layers:[{id:'cels',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  film.layer('cels').appendChild(canvas);c=canvas.getContext('2d');
  film.own(()=>{canvas.remove();canvas.width=canvas.height=0})
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(278,context.global_frame-context.start_frame));
  const frame={...context,local_frame:f,global_frame:context.start_frame+f};
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';
  const cam=camera(f),P=acting(f);
  c.save();world(cam);study(frame);farArm(frame,P);body(frame,P);c.restore();
  if(f===0)r(0,0,320,180,'#fff0c4');
  const plane=cam.plane.map((v,i)=>i===0?cam.x:i===1?cam.y:v*cam.z);
  manuscript(c,frame,f===0?lastPlane:plane,1-cam.rise);
  c.save();world(cam);paperShadows(P,f);head(frame,P);nearArm(P,f);c.restore();
  listenAlong(frame,f,cam)
}
export async function dispose(){if(film)await film.dispose();film=null;c=null}
