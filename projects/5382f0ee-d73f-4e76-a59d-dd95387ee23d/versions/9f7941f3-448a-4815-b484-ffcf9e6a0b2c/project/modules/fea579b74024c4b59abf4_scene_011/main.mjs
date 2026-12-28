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
function at(x,y,s,angle,fn){c.save();c.translate(x,y);if(angle)c.rotate(angle);c.scale(s,s);fn();c.restore()}
function shade(x,y,z){
  at(x,y,z,0,()=>{oval(0,0,15,3,'#5d70ab21');oval(0,0,12,2,'#455d9550');oval(1,0,8,1,'#45538955');r(-11,-1,5,1,'#bacdc7')})
}
const edge='#392039',rust='#973b2c',F='#ed7826',G='#ffbb37',H='#fff095';
const lip='#662438',cheek='#c25446',skin='#ffbb78',sunlit='#ffda92',light='#fff4c1';

// Both framings use the very same town point for the face and both chimneys.
function outside(frame,x,y,z){
  at(x,y,z,0,()=>{
    c.translate(-103,-24);street(c,frame,{stage:true,radius:9});
    sun(c,frame,{stage:true,radius:23})
  })
}
function camera(f){
  const read=ease(f,60,75),follow=ease(f,85,116),settle=ease(f,125,157);
  const z=1+.42*read-.14*follow+.06*settle;
  const x=160-11*read+22*follow+4*settle,y=90-25*read+32*follow+2*settle;
  const sill=71+17*read-37*follow;
  const plane=[134,111-5*follow,10.55,6+.45*follow,-.87,-1.4+.22*follow];
  return {x,y,z,sill,read,follow,plane}
}
function windowView(frame,{read,follow,sill}){
  r(0,0,320,180,'#59334c');
  outside(frame,238.24+34*read-14*follow,28.92+9*read-13*follow,1.08+.16*read-.28*follow);
  r(107,-11,224,sill+20,'#fff9c01c');
  c.save();c.translate(-12*read,sill-132.48);c.scale(1.05+.06*read,1.38);
  c.beginPath();c.rect(-100,0,500,140);c.rect(126,4,162,92);c.clip('evenodd');
  room(c,{...frame,local_frame:278+frame.local_frame},{stage:true,view:'wide'});c.restore();
}
function worktop(frame){
  c.save();c.translate(0,-9);
  c.beginPath();c.moveTo(-110,113);c.lineTo(380,64);c.lineTo(380,292);c.lineTo(-110,292);c.closePath();c.clip();
  room(c,frame,{stage:true,view:'detail'});
  for(let x=-80;x<360;x++){let y=R(113-(x+110)*.1);r(x,y,1,3,'#593047');r(x,y+2,1,2,'#ffe08d');r(x,y+4,1,2,'#e99a43')}
  c.restore();
  for(let i=0;i<119;i++){r(338-i*.58,65+i,16,1,'#fff29940');r(358-i*.58,65+i,3,1,'#fff6b450')}
}
function body(frame,P){
  at(P.sx,P.sy,1,0,()=>{
    drawCharacter(c,{part:'shirt',x:0,y:0,s:1.43,t:frame.global_frame/24});
    r(-51,3,13,35,edge);r(-49,5,9,30,'#245b9d');r(-49,6,6,4,'#33abc9');r(-47,5,3,2,'#9cece3');
    r(-53,12,17,22,edge);r(-51,14,13,17,'#1f4881');r(-51,14,12,14,'#2175ac');r(-51,15,12,4,'#38bccc');r(-50,14,11,1,'#9ff1e1');
    r(-48,17,6,7,'#173859');r(-47,18,4,4,G);r(-46,18,3,2,H);r(-48,26,7,1,'#47b8cc');
    r(-20,15,7,3,'#1a4777');r(-19,14,3,4,'#76d6ec')
  })
}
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
function head(frame,P){
  const {hx,hy,angle,blink,look,down,talk,emotion,round}=P;
  at(hx,hy,2.18,angle,()=>{
    drawCharacter(c,{part:'head',x:0,y:0,s:1,emotion,t:frame.global_frame/24,look,down,blink});
    if(round&&talk>.21){
      const h=R(2+talk*2);r(4,10,6,h,'#682436');r(5,9,4,h+2,'#682436');r(5,10,4,h-1,'#482337');r(6,9+h,2,1,'#ff7771')
    }else if(talk>.32){
      let h=R(2+talk*3);r(2,9,9,h-1,'#612735');r(3,10,7,h-1,'#612735');r(4,9+h,5,1,'#612735');r(3,9,7,1,'#fff9d8');r(4,9+h-2,5,2,'#f96761');r(5,9+h-2,3,1,'#ff9975')
    }
  })
}
// His right palm folds back down onto the near margin.
function nearArm(P){
  const {sx,sy,h}=P;
  const wx=R(h.x-11*S(h.angle)),wy=R(h.y+11*C(h.angle));
  sleeve([sx-19,sy+11],[h.ex,h.ey],[wx,wy],false);
  at(h.x,h.y,1,h.angle,()=>{
    const fan=h.open;
    const fingers=[[-8,-2,-9-3*fan,-5-8*fan],[-4,-3,-5-2*fan,-7-11*fan],[0,-3,0,-7-13*fan],[5,-3,5+fan,-7-11*fan]];
    for(const [w,dx,dy,k] of [[7,0,0,lip],[5,0,0,cheek],[4,0,-1,skin],[2,1,-1,sunlit]]){
      for(const [a,b,u,v] of fingers)bar(a+dx,b+dy,u+dx,v+dy,w,k)
    }
    r(-10,-4,20,13,lip);r(-8,6,16,6,lip);r(-9,-4,18,11,cheek);r(-7,-4,15,14,skin);r(-6,-5,12,10,sunlit);r(-8,6,5,3,'#e97b51');
    r(-5,2,5,2,'#ec8150');r(-7,-2,3,3,'#ffb46e');r(2,-5,3,5,'#ffebad');
    const tx=-1+14*fan,ty=-2-7*fan;
    for(const [w,k,dy] of [[8,lip,0],[6,cheek,0],[5,skin,-1],[3,sunlit,-2]])bar(6,3+dy,tx,ty+dy,w,k);
    r(tx-1,ty-3,3,2,light)
  })
}
function acting(f){
  const E=(a,b)=>ease(f,a,b),T=(...p)=>track(f,...p),bump=(a,b)=>S(PI*E(a,b));
  const idea=bump(52,68),read=E(58,74),lean=E(85,115),measure=bump(129,158),doubt=E(116,126);
  const breath=S((f-52)*.15)*(1-E(162,182));
  const sx=R(85-2*read+8*lean+7*measure),sy=R(79-5*idea+2*read+10*lean+3*measure+breath);
  const hx=R(sx+7-4*read+5*lean+3*measure),hy=R(sy-34-3*idea+2*read+4*lean-2*doubt-3*bump(161,180));
  const angle=-.051-.071*idea+.093*read+.114*lean-.068*doubt+.082*measure-.09*bump(161,182);
  const blink=Math.max(...[62,91,118,154].map(i=>Math.max(0,1-Math.abs(f-i)/2.2)));
  const look=T([52,1],[63,1],[68,.27],[76,1],[89,.9],[103,.08],[119,.14],[127,-.18],[132,.05],[139,1],[148,1],[154,.21],[161,.21],[166,.9],[174,.94],[179,.36]);
  const down=T([52,-1],[60,-1],[66,0],[80,.14],[90,1],[137,1],[143,.34],[148,.42],[153,1]);
  const emotion=f<55?'calm':f<61?'wow':f<68?'calm':f<103?'happy':f<113?'calm':f<165?'focus':f<171?'wow':'focus';
  let talk=0,round=false;
  for(const [a,b,q] of [[53,58],[58,63,1],[67,72,1],[72,76],[76,81],[81,85,1],[85,90],[90,94],[94,98],[98,103],[103,109],[109,114,1],[119,124],[124,129,1],[129,136],[136,141],[157,162],[162,167,1],[167,173],[173,178],[178,184,1]]){if(f>=a&&f<b){talk=bump(a,b);round=!!q}}
  const h={x:R(83+8*read+9*lean),y:R(129+4*read+6*lean),ex:R(52+8*read+9*lean),ey:R(126+7*read+5*lean),angle:1.18+.51*read+.14*lean,open:1-.26*read};
  return {sx,sy,hx,hy,angle,blink,look,down,talk,round,emotion,h}
}
// In desk space the sixth row climbs towards the right. Its punctuation leaves
// a narrow route for the tuft. Use the centreline of the bent hairs there.
function paperClearance(f,plane,angle,length,width,height){
  const [X,Y,dx,dy,slant,tilt]=plane;
  const reserve=ease(f,105,107)-ease(f,153,158);
  const forward=ease(f,127,136)-ease(f,151,158);
  const sweep=ease(f,135,144)-ease(f,147,153);
  // Roll towards the viewer before travelling along the slope. The hand
  // stays above the writing while the gathered point passes below it.
  length=mix(length,.358+.003*sweep,forward);
  width=mix(width,.287,reserve);
  width=mix(width,.26+.008*sweep,forward);
  const slope=-tilt/dx,pitch=dy+slope*slant;
  const across=S(angle)+slope*C(angle);
  const offset=mix(-height,6.55,forward);
  const distance=1.76*pitch+offset;
  const fraction=Math.max(0,1-distance/(44*length*across));
  const curl=7*width*(1-fraction*fraction);
  const gap=X+4.216*dx+6.24*slant;
  const start=gap+(distance*C(angle)-curl)/across;
  const tx=mix(start,X+7.92*dx+8*slant,sweep);
  const row=Y+dy*8+tilt*(tx-X-8*slant)/dx;
  return {length,width,reserve,forward,tx,ty:row+offset,row}
}
// Solve backwards for the one grip. During the roll the fingers ride up
// the shaft a fraction of a palm. Use that same offset in both transforms.
function suspension(f,cam,P){
  const E=(a,b)=>ease(f,a,b),T=(...p)=>track(f,...p);
  const turn=E(60,75),reach=E(87,114),raise=E(130,157),show=E(60,72)-E(81,92);
  const angle=T([52,.953],[58,1.027],[73,.066],[81,.066],[92,.71],[111,1.39],[125,1.493],[144,1.096],[158,1.405],[184,1.405]);
  const [X,Y,dx,dy,slant,tilt]=cam.plane;
  const col=T([87,4],[111,3.51],[119,3.51],[126,2.8],[132,2.96],[144,7.92],[147,7.92],[157,4.35]);
  const height=T([88,15],[111,3.7],[115,4.4],[128,3.65],[134,3.7],[145,5.9],[157,7.2]);
  const path=paperClearance(f,cam.plane,angle,.314+.06*turn+.008*reach+.074*raise+.008*show,.222+.106*turn-.024*reach+.041*raise+.036*show,height);
  const {length,width,reserve,forward}=path;
  const pivot=8.5+16*forward;
  const span=(91.5+pivot)*length;
  const u=span*C(angle)-7*width*S(angle),v=span*S(angle)+7*width*C(angle);
  const rowX=X+dx*col+slant*8,baseY=Y+tilt*col+dy*8;
  const rowY=mix(baseY,path.row,reserve);
  const x=mix(mix(T([52,166],[58,165],[74,187],[81,187],[94,180]),rowX-u,reach),path.tx-u,reserve);
  const y=mix(mix(T([52,40],[58,37],[74,53],[80,53],[92,66]),baseY-height-v,reach),path.ty-v,reserve);
  const tip=[x+u,y+v],handSize=.73+.14*turn+.13*reach+.044*raise;
  const wrist=[R(x-7-4*reach),R(y+9-11*reach)];
  const ex=R(mix(P.sx+19,wrist[0],.54)+4-7*reach);
  const ey=R(mix(P.sy+9,wrist[1]-2,.45)+5+6*turn-23*reach);
  return {x,y,angle,width,length,reach,show,tip,height,rowY,handSize,wrist,elbow:[ex,ey],rot:-.18+.24*turn-.21*reach,reserve,forward,pivot}
}
function shadows(P,b){
  c.save();c.globalAlpha=.55;shade(P.h.ex-2,P.h.ey+15,1.18);
  c.globalAlpha=.5*b.reach;shade(P.h.x+5,P.h.y+14,.82);c.restore();
  const [tx,ty]=b.tip;
  // Project the forward arc onto the near grid. Even here the point and
  // the end of its cast are separated in both dimensions.
  const x=tx-3-b.height*.58*b.reach-2*b.forward;
  const y=mix(ty+19,b.rowY+2.4,b.reach)+9.1*b.forward;
  c.save();c.translate(x,y);c.rotate(-.114);
  const amount=.38+.62*b.reach;
  for(let i=0;i<32;i++){
    const w=i<12?.45+i*.14:i<18?2.2:i<20?1.85:1.24;
    const a=amount*(1-ease(i,12,31));
    c.globalAlpha=.12*a;r(-i,-w-1,1,2*w+2,'#5279b6');
    c.globalAlpha=.23*a;r(-i,-w,1,2*w,'#486ba2');
    c.globalAlpha=.18*a;r(-i,-w/2,1,Math.max(1,w),'#304f8d')
  }
  c.restore()
}
function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}
// Fingers behind the handle, handle, thumb and pads in front.
function grip(frame,b){
  const {x,y,angle,length,width,handSize,rot,pivot}=b;
  at(x,y,handSize,rot,()=>{
    r(-13,-9,23,20,lip);r(-9,-12,17,25,lip);r(-11,-7,20,17,cheek);r(-10,-9,17,15,skin);r(-9,-9,10,5,sunlit);
    for(let j=0;j<3;j++){let u=13-j,v=-11+j*8;r(-1,v-1,u+2,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sunlit);r(u-4,v,3,2,light)}
  });
  c.save();c.translate(x,y);c.rotate(angle);c.scale(length,width);
  // Continue the reflected ivory edge around the ferrule on the pass.
  if(b.reach>0){
    c.save();c.translate(pivot-8.5,0);c.globalAlpha=b.reach*.91;
    if(b.forward>0){c.save();c.globalAlpha=b.forward;r(30,-20,29,40,'#fff8cf');c.restore()}
    for(let i=0;i<44;i++){
      const h=R(i<10?12+i*.22:14*(1-(i-10)/34)**1.35),v=R(7*(i/44)**2);
      const rim=R(1.4*b.reserve+1.2*b.forward);
      r(55+i-rim,v-h-3-rim,4+2*rim,2*h+7+2*rim,'#fff8cf')
    }
    c.restore()
  }
  brush(c,frame,{stage:true,x:pivot,y:0,scale:1,face:1,letter});c.restore();
  at(x,y,handSize,rot,()=>{
    for(let j=2;j>=0;j--){let a=4-j,b=-9+j*7;r(a,b,10,8,lip);r(a+1,b+1,8,5,cheek);r(a+1,b+1,7,4,skin);r(a+2,b+1,4,2,sunlit);r(a+3,b+1,3,1,light)}
    // Roll the thumb pad toward the ferrule to clear the last incised character.
    c.translate(4.1*b.show,.8*b.reach);
    r(-8,-5,13,14,lip);r(-5,-7,10,13,lip);r(-6,-4,10,11,cheek);r(-6,-4,10,8,skin);r(-2,-5,5,6,sunlit);r(-1,-4,3,2,light);r(-9,0,7,6,skin);r(-9,0,4,1,sunlit);r(-6,6,4,1,cheek)
  })
}
function watch(frame,b){
  const f=frame.local_frame,E=(a,d)=>ease(f,a,d),T=(...p)=>track(f,...p);
  const drift=S((f-52)*.16)*(1-E(164,184));
  const x=T([52,292],[58,291],[74,242],[83,242],[101,266],[114,272],[132,272],[145,267],[160,270]);
  const y=T([52,102],[58,99],[74,85],[82,86],[105,110],[120,119],[131,121],[146,114],[160,120])+2*drift;
  const z=.66+.08*E(57,80)+.1*E(91,115);
  const down=mix(-1,Math.min(1,(b.tip[1]-y)/34),E(62,76));
  const startle=E(97,110),hush=E(130,146);
  const left=[-13+5*hush,9-3*startle+2*hush,0],right=[13-6*hush,9-2*startle+hush,0];
  const tilt=-.022-.18*startle+.055*S((f-52)*.18)*(1-E(161,181));
  shade(x-5,T([52,134],[77,121],[118,154],[156,155]),.64+.14*startle);
  spirit(c,frame,{x,y,z,left,right,tilt,look:-.84-.16*E(59,73),down,shrug:.28*startle+.21*hush,catchTail:.34*hush})
}
function wait(frame){
  const f=frame.local_frame,cam=camera(f),P=acting(f),b=suspension(f,cam,P);
  windowView(frame,cam);
  c.save();c.translate(160,90);c.scale(cam.z,cam.z);c.translate(-cam.x,-cam.y);
  worktop(frame);body(frame,P);manuscript(c,frame,cam.plane);shadows(P,b);
  c.save();c.beginPath();c.rect(P.sx+31-4*b.show,P.sy-74,215,173);c.clip();
  sleeve([P.sx+19,P.sy+9],b.elbow,b.wrist,true);c.restore();
  head(frame,P);nearArm(P);grip(frame,b);watch(frame,b);c.restore()
}
export async function mount(root,context){
  film=createComposition(root,{layers:[{id:'cels',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  film.layer('cels').appendChild(canvas);c=canvas.getContext('2d');
  film.own(()=>{canvas.remove();canvas.width=canvas.height=0})
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(184,context.global_frame-context.start_frame));
  const frame={...context,local_frame:f,global_frame:context.start_frame+f};
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';
  if(f<52)outside(frame,158,69,3.5);else wait(frame)
}
export async function dispose(){if(film)await film.dispose();film=null;c=null}
