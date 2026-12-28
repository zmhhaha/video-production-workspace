import {drawCharacter} from '/project/assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
import {createComposition} from '../../assets/film_composition.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as street} from './art/block_street.mjs';
import {draw as brush} from './art/ink_brush.mjs';
import {draw as egg} from './art/egg.mjs';
import {draw as landing} from './art/landing.mjs';
import {draw as summer} from './art/sun.mjs';
import {manuscript} from './paper.mjs';

let film,c;
const R=Math.round,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const edge='#392039',rust='#973b2c',F='#ed7826',G='#ffbb37',H='#fff095';
const lip='#662438',cheek='#c25446',skin='#ffbb78',sun='#ffda92',light='#fff4c1';
const clip=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
function ease(f,a,b){const p=clip((f-a)/(b-a));return p*p*(3-2*p)}
function keys(f,...v){let n=v[1];for(let i=2;i<v.length;i+=2)n+=(v[i+1]-v[i-1])*ease(f,v[i-2],v[i]);return n}
const blink=(f,n)=>Math.max(0,1-Math.abs(f-n)/2);
const peak=(f,n,len)=>ease(f,n-len,n)*(1-ease(f,n,n+len));
function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
function at(x,y,fn,z=1,angle=0){c.save();c.translate(R(x),R(y));if(angle)c.rotate(angle);c.scale(z,z);fn();c.restore()}
function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
function oval(x,y,w,h,k){h=R(h);for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.1))**2));r(x-a,y+i,a*2+1,1,k)}}
function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}

// Preserve the window painting and the held third sun for the reaction.
function town(frame){
  street(c,frame,{stage:true,radius:9});
  const blues=['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee','#89dded','#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'];
  for(let j=3;j<=10;j++)r(88,4*j-5,32,4,blues[j]);
  summer(c,frame,{stage:true,radius:23,cel:257});
  oval(79,94,12,2,'#507891');at(79,58,()=>landing(c,frame,{stage:true,distant:true,cel:334}),.2);
  at(145,85,()=>egg(c,frame,{stage:true,distant:true}))
}
function desk(frame){
  at(169,1,()=>town(frame),.84);
  const veil=c.createRadialGradient(254,22,10,254,22,67);
  veil.addColorStop(0,'#fff2c100');veil.addColorStop(1,'#fff2c16b');
  r(135,-20,192,101,veil);
  at(-22,-53,()=>{c.scale(1.54,1.38);c.beginPath();c.rect(0,0,325,104);c.rect(127,6,159,90);c.clip('evenodd');room(c,frame,{view:'wide',stage:true})});
  r(0,80,320,12,edge);r(0,81,320,5,'#ffc762');r(0,81,320,2,'#fff0a4');r(0,86,320,2,'#b75838');r(0,89,320,3,'#474060');
  for(let i=0;i<5;i++){r(196-i,81+i,54,1,'#fff3a4');r(254-i,81+i,4,1,'#ffe895')}
  c.save();c.beginPath();c.rect(0,92,320,144);c.clip();c.translate(0,72);room(c,frame,{view:'detail',stage:true});c.restore()
}
function sleeve(a,e,w,size,far){
  const [x,y]=a,[u,v]=e,[p,q]=w,z=size/30;
  for(const [width,dy,col] of [[30,0,edge],[27,0,rust],[25,-1,F],[19,-3,far?'#fa9d24':G],[10,-7,far?G:'#ffdc57'],[3,-10,H]]){
    let h=R(dy*z),d=R(width*z);bar(x,y+h,u,v+h,d,col);bar(u,v+h,p,q+h,d-1,col)
  }
  at(u,v,()=>{r(-9,2,6,3,F);r(-6,5,8,3,F);r(-7,-10,6,2,H);r(6,8,5,2,rust)},z);
  at(p,q,()=>{r(-13,-14,25,28,edge);r(-11,-12,21,24,F);r(-10,-11,18,17,G);r(-10,-11,19,4,H);r(6,-8,2,15,'#ffdc57');for(let i=-7;i<=5;i+=5)r(i,6,2,5,rust)},z)
}
// The far palm and the gripping fingers lie on opposite sides of the cane.
// The projected tip stays on the path even as the pressure changes its pitch.
function holdBrush(frame,x,y,angle,z,shoulder,elbow,gap,load=0,along=0){
  const s=z*2.76,squeeze=.39+.24*load;
  angle-=load*.052;
  let px=x-z*(91.5*cos(angle)-7*sin(angle)),py=y-z*(91.5*sin(angle)+7*cos(angle));
  if(along){
    // Final insert only. In this more overhead view the grip is eight and
    // a half bamboo units behind the origin, on the same plain facet.
    px=x-100*along*cos(angle)+7*z*sin(angle);
    py=y-100*along*sin(angle)-7*z*cos(angle);
    elbow=[px-90*s,py+36*s];shoulder=[px-113*s,py+136*s];
  }else{
    for(let i=0;i<11;i++){let d=R(3.1*(1-i/10));r(x-gap*.25-7+i*.7-d,y+gap-10+i,1+2*d,1,'#47649d55')}
  }
  sleeve(shoulder,elbow,[R(px-14*s),R(py+2*s)],27*s,true);
  at(px,py,()=>{
    r(-13,-9,23,20,lip);r(-9,-12,17,25,lip);r(-11,-7,20,17,cheek);r(-10,-9,17,15,skin);r(-9,-9,10,5,sun);
    for(let j=0;j<3;j++){let u=14-j-R(squeeze*2),v=-11+j*8;r(-1,v-1,u+2,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sun);r(u-4,v,3,2,light)}
  },s);
  if(along){
    c.save();c.translate(px,py);c.rotate(angle);c.scale(along,z);
    brush(c,frame,{stage:true,x:8.5,y:0,scale:1,face:1,letter});c.restore()
  }else brush(c,frame,{stage:true,x:px,y:py,angle,scale:z,face:1,letter});
  if(load>.01){c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z);for(let i=0;i<14;i++){let d=(1-i/14)*load*3.3;r(-i-1,-d-1,2,2*d+1,'#241b31')}c.restore()}
  at(px,py,()=>{
    for(let j=2;j>=0;j--){let a=4-j,b=-9+j*7-R(squeeze);r(a,b,10,8,lip);r(a+1,b+1,8,5,cheek);r(a+1,b+1,7,4,skin);r(a+2,b+1,4,2,sun);r(a+3,b+1,3,1,light)}
    let t=R(-2+3*squeeze);r(t-7,-5,13,14,lip);r(t-4,-7,10,13,lip);r(t-5,-4,10,11,cheek);r(t-5,-4,10,8,skin);r(t-1,-5,5,6,sun);r(t,-4,3,2,light);r(t-8,0,7,6,skin);r(t-8,0,4,1,sun);r(t-5,6,4,1,cheek)
  },s)
}
function readerHand(shoulder,elbow,wrist,z,angle,fan,point){
  const [x,y]=wrist;
  sleeve(shoulder,elbow,wrist,37*z,false);
  at(x,y,()=>{
    r(8,-9,23,25,lip);r(17,-11,14,29,lip);r(11,-7,18,22,cheek);r(14,-8,14,18,skin);
    const h=R(10*fan);
    for(const [w,k] of [[10,lip],[7,cheek],[5,sun]])bar(18,-4,21+h*.28,-8-h,w,k);
    for(let j=3;j>=0;j--){
      const u=25-Math.max(0,j-1)*2,v=-8+j*7;
      const a=j===0?39+10*point+6*fan:40-j*2+fan*(9-j*2)-point*(5+j);
      const b=v+R(fan*(j-1)*5);
      for(let [w,k,d] of [[9,lip,0],[7,cheek,0],[6,skin,-1],[3,sun,-2]])bar(u,v+d,a,b+d,w,k);
      r(a-3,b-3,5,3,'#ffdb9d');r(a-2,b-3,3,1,light);if(j===0)r(a-8,b-3,1,3,'#e98051')
    }
    r(13,-9,12,18,skin);r(18,-11,8,11,skin);r(19,-11,6,4,sun);r(18,9,6,4,'#f99864');r(21,13,3,2,skin);
    r(-17,-15,34,33,edge);r(-13,-19,27,37,edge);r(-15,-13,30,28,F);r(-12,-17,24,31,G);r(-12,-16,25,5,H);r(-14,-12,5,14,H);r(-9,-16,19,2,'#fffdbe');r(10,-11,3,23,F);r(14,-11,1,22,rust);
    for(let j=-10;j<11;j+=6){r(j,6,3,7,F);r(j,4,3,2,'#ffec70')}r(-10,-7,9,2,'#ffdb56')
  },z,angle)
}
function face(f,t,x,y,s,angle,look,down){
  const shut=Math.max(blink(f,9),blink(f,17));
  const emotion=f<18?'pant':f<55?'focus':'calm';
  at(x,y,()=>{
    drawCharacter(c,{part:'head',x:0,y:0,s,t,emotion,look,down,blink:shut});
    if(f>=18&&f<25){let h=R(4*peak(f,21,3));if(h>0)at(6*s,11*s,()=>{r(-2,-1,5,h,lip);r(-1,h-2,3,1,'#fe8169')},s)}
    const fall=3+1.5*sin((1875+f)*.08);
    at(-9*s,(fall-.8)*s,()=>{
      r(-2,-6,5,13,'#9e444a88');r(-4,-1,9,8,'#9e444a88');r(-1,-10,3,6,'#324461');r(-2,-7,5,7,'#324461');r(-4,-3,9,9,'#324461');r(-5,0,11,5,'#324461');r(-3,4,7,4,'#324461');r(-1,-6,3,11,'#51bde0');r(-3,-2,7,7,'#51bde0');r(-4,0,9,4,'#51bde0');r(-2,4,5,3,'#268abb');r(-2,-2,5,5,'#aaf8f2');r(-2,-3,2,4,'#fffef2');r(-3,0,2,3,'#fffef2');r(1,4,2,1,'#e5ffff')
    },.57*s*.44)
  },1,angle)
}
const black='#17162c',blue='#405479',ice='#a0dbe0',rim='#ffeeba';
function smallHand(side,x,y,open,point){
  let bend=side*16+(x-side*19.13)*.35,el=R(y*.62+3+open*5);
  for(const [w,k,d] of [[6,rim,0],[4,black,0],[2,'#353652',0],[1,'#7a91ab',-1]]){bar(12*side,4+d,bend,el+d,w,k);bar(bend,el+d,x,y+d,w,k)}
  at(x,y,()=>{
    c.scale(side,1);
    if(open>.12)for(let [w,k] of [[5,rim],[3,black],[1,blue]]){bar(-1,0,5*open,-open,w,k);bar(0,0,1,-3*open,w,k)}
    if(point>.2)for(const [w,k] of [[5,rim],[3,black],[1,blue]])bar(1,0,1,6*point,w,k);
    oval(0,0,4,4,rim);oval(0,0,3,3,black);r(-2,-2,4,2,blue);r(-1,-2,2,1,ice);r(1,0,2,2,'#312d4d');
    if(open>.45){r(2,-2,4,3,black);r(2,-2,3,1,ice);r(0,-4,2,3,black)}
    if(point>.5)r(0,2,3,3,black)
  })
}
// Comma listens. Only the eyes and the two little palms answer.
function comma(f,x,y,z,lean,look,down,left,right,question=0){
  const shift=R(2*look),drop=R(1.5*down),shut=Math.max(blink(f,243),blink(f,264),blink(f,283));
  at(x,y,()=>{
    for(let j=0;j<19;j++){
      let p=j/18,u=R(5+5*sin(PI*p)-12*p*p+2*sin((1000+f)*.19-p*4)*p),v=j+8,d=R(7-6*p*p);
      r(u-d-1,v,2*d+3,1,rim);r(u-d,v,2*d+1,1,black);if(d>1)r(u-d+1,v,2*d-1,1,'#28253f');if(j<14)r(u+d-2,v,2,1,blue);if(j>13)r(u-d,v,1,1,'#6a80a1')
    }
    oval(0,0,16,15,rim);oval(0,0,15,14,black);oval(0,0,14,13,'#344465');oval(0,1,13,12,'#211f36');oval(-1,0,12,11,'#18182d');
    r(-12,-8,3,3,blue);r(-10,-10,5,2,'#5c749a');r(-8,-11,5,2,ice);r(-6,-11,3,1,'#ffffde');r(-11,-8,2,1,light);r(9,-9,2,2,'#82a8bf');r(12,-5,1,3,ice);r(10,8,2,2,blue);r(6,11,4,1,'#65517b');
    for(let side of [-1,1]){
      let a=side*5+shift,b=drop-1;
      r(a-3,b+5,5,2,'#b85068');r(a-2,b+5,3,1,'#ff997b');
      if(shut>.45){bar(a-2,b,a+2,b-1,2,light);continue}
      oval(a,b,3,4,'#fffee0');r(a-2,b-2,5,5,'#fffefd');let u=a-1+R(look),v=b-2+R(down);
      r(u,v,3,5,black);r(u,v+3,3,2,'#367b9c');r(u+1,v,2,2,'#ffffff');
      let brow=R(b-7+(side<0?1:0)-question*(1+side));r(a-2,brow,4,1,'#ffe6a2');r(a-side*2,brow+1,2,1,'#ffc869')
    }
    let v=drop+6;r(shift-3,v+1,6,1,'#ff997b');r(shift-4,v,2,1,light);r(shift+2,v,2,1,light);
    smallHand(-1,...left);smallHand(1,...right)
  },z,lean)
}
function opening(frame,f,t){
  room(c,frame,{view:'detail',stage:true});
  manuscript(c,frame,[64,116,24,20,-3.13,-.76]);
  const p=ease(f,0,7);
  holdBrush(frame,82+12*p,57-8*p,.62+.14*p,.59,[-95,57],[-40,34],26+6*p);
  at(-42,104,()=>drawCharacter(c,{part:'shirt',x:0,y:0,s:2.88,t}),1,.31);
  const tx=132.64-26*p,ty=128.8264+9*p,z=1.24,a=-.30;
  const wrist=[tx-z*(49*cos(a)+8*sin(a)),ty-z*(49*sin(a)-8*cos(a))];
  oval(tx-16,ty+8,23,4,'#66496532');oval(tx-7,ty+6,10,2,'#76506430');
  readerHand([-48,134],[wrist[0]*.44-31,184],wrist,z,a,0,1);
  oval(273,157,15,2,'#4b609431');oval(273,157,9,1,'#4b60942b');
  comma(228+f,277,103+2*sin((42+f)*.2),1.23,.12,-.82,.3-p,[-22,9,1,0],[22,5,1,0],1)
}
function answer(frame,f,t){
  const take=ease(f,4,10),nod=ease(f,18,24),shake=keys(f,4,0,8,-1,12,1,16,-.64,19,0);
  c.translate(0,-6+10*take-11*nod);desk({...frame,local_frame:f+704});
  // This angle must leave the first cell beyond the right edge of the shirt,
  // even at the nod. Project both rows and the caret on the same sheet.
  const plane=[131,148,16.5,13.75,-2.15,-.5225];
  manuscript(c,frame,plane);
  const bx=66+2*shake+3*nod,move=ease(f,18,28);
  holdBrush(frame,162+10*take-29*move,108-12*take+33*move,.80+.34*move,.465,[bx+34,107],[136,104+6*nod],19+10*take-29*move);
  drawCharacter(c,{part:'shirt',x:R(bx),y:R(99+4*nod),s:2.18,t});
  // Invert the extended index pose at the blank cell under the insertion.
  // The cuff, thumb and pad retreat together below the ink.
  const fold=ease(f,4,19),z=.96,a=-.27;
  const padX=plane[0]+1.5*plane[2]-1,padY=plane[1]+plane[3]+.5;
  const startX=padX-z*(49*cos(a)+8*sin(a));
  const startY=padY-z*(49*sin(a)-8*cos(a));
  const wrist=[mix(startX,57,fold),mix(startY,182,fold)];
  readerHand([bx-21,124],[45-5*fold,157],wrist,z,mix(a,-.07,fold),.5*fold,1-fold);
  face(f,t,74+9*shake+3*nod,62+7*nod-2*take,2.47,.045+.113*shake+.185*nod,.76+.22*shake-.2*nod,.52+.47*nod);
  const shy=ease(f,11,21),back=ease(f,17,28);
  // Give the last 常 a clear edge beside the open palm.
  const x=284+13*back,y=131-24*back+2*sin(f*.36);
  oval(x-5,166,12,2,'#4b609434');
  comma(f+228,x,y,1.03,.12-.20*shy,-1,-.74+.99*shy,[-22+10*shy,8+3*shy,1-shy,0],[22-9*shy,5+5*shy,1-shy,0],1-shy)
}
function cross(frame,f,t){
  room(c,frame,{view:'detail',stage:true});
  const follow=ease(f,28,40),returning=ease(f,40,49),lower=ease(f,51,68);
  const X=99-15*follow+26*returning+31*lower,Y=108-4*returning-19*lower;
  const plane=[X,Y,20+3*lower,17+3*lower,-2.6-.42*lower,-.67-.1*lower];
  const {x,y,gap,load}=manuscript(c,frame,plane);
  const stretch=ease(f,28,39)-ease(f,39,46),slip=ease(f,46,53)-ease(f,53,59);
  const angle=1.12-.36*stretch-.14*slip-.09*lower+.055*sin(f*.29);
  holdBrush(frame,x,y,angle,.55+.065*lower,[8+31*stretch,30],[42+83*stretch+9*returning+23*slip,14-6*stretch+8*returning+18*lower],gap,load);
  const bx=-42+14*stretch+10*lower;
  at(bx,71,()=>drawCharacter(c,{part:'shirt',x:0,y:0,s:3.06,t}),1,.31);
  const wrist=[X-83-4*lower,Y+58+8*lower];
  oval(wrist[0]+31,wrist[1]+3,31,6,'#5449732d');
  readerHand([bx-12,112],[bx-6,173],wrist,1.23,-.15,.61,0);
  face(f,t,bx+10,39+5*sin(f*.14),3.4,.29,.81,1);
  const retreat=ease(f,26,36),watch=ease(f,42,55),bob=peak(f,51,7);
  // The upper strike ends at page (8,-65/32). The page moves right
  // during the lift. Descend outside that moving corner before banking in.
  let sx=281+12*retreat-25*watch+17*lower,sy=91-49*retreat+44*watch-5*bob+7*lower+2*sin(f*.31);
  if(f>=36&&f<=67){
    const outside=ease(f,39,45)*(1-ease(f,46,51));
    const around=ease(f,46,56);
    sx=281+12*retreat+2*outside-25*around+17*lower;
    sy=91-49*retreat+62*ease(f,40,51)-18*ease(f,52,63)-5*bob+7*lower+2*sin(f*.31);
  }
  oval(sx-7,sy+50,14,2,'#4b60942b');
  comma(228+f,sx,sy,1.16,-.14+.29*retreat-.30*watch,-.96,.44+.43*stretch,[-13,10-10*stretch,.62*stretch,0],[13,10-5*stretch,.25*stretch,0],stretch)
}

// The insert opens from the right end of the same sheet. Frame the longest
// row including its comma, with a strip of empty paper for the far wrist.
function finish(frame,f,t){
  room(c,frame,{view:'detail',stage:true});
  const back=1-(1-ease(f,222,235))**2.8;
  const plane=[mix(-60,35,back),mix(-45,55,back),mix(24.6,17.8,back),
    mix(23,16.6,back),mix(-2.71,-1.95,back),mix(-.77,-.55,back)];
  const [,Y,u,v,,tilt]=plane;
  const tip=manuscript(c,frame,plane);
  const lift=clip((f-245.45)/1.55);
  const x=tip.x+3.5*lift,y=tip.y+16.75*lift,gap=tip.gap-16.75*lift;
  // The nib moves into the unmarked interline when the point comes up.
  // Unroll the cane as the tip gets closer to the dry strokes of 淌.
  const roomAbove=(y-Y-4*v-12*tilt)/u;
  const pitch=mix(.155+.15*ease(roomAbove,1.37,2.16),.10,lift);
  const turn=2.05+.025*sin((f-222)*.26);
  for(let i=0;i<14;i++){
    const d=R(i*.19);
    r(x-.25*gap+i,y+gap-d-i*.09,1,2*d+1,'#47649d46')
  }
  c.save();c.translate(x,y);c.rotate(turn);
  holdBrush(frame,0,0,PI-turn-pitch+tip.load*.052,.0335*u,null,null,gap,tip.load,.052*u);
  c.restore();
  at(-50,-54,()=>drawCharacter(c,{part:'shirt',x:0,y:0,s:3.55,t}),1,.31)
}
export async function mount(root,context){
  film=createComposition(root,{layers:[{id:'cels',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';film.layer('cels').appendChild(canvas);c=canvas.getContext('2d');
  film.own(()=>{canvas.remove();canvas.width=canvas.height=0})
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(247,context.local_frame)),frame={...context,local_frame:f};
  const t=(context.global_frame-context.local_frame+f)/24;
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';r(0,0,320,180,'#98dee0');
  if(f<4)opening(frame,f,t);
  else if(f<25)answer(frame,f,t);
  else if(f<72)cross(frame,f,t);
  else if(f<222)landing(c,frame,{stage:true,recall:true,street});
  else finish(frame,f,t)
}
export async function dispose(){if(film)await film.dispose();film=null;c=null}
