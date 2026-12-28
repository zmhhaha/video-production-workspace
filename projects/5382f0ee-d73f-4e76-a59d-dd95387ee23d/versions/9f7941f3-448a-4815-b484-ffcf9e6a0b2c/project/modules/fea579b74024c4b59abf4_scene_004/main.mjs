import {drawCharacter} from '/project/assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
import {createComposition} from '../../assets/film_composition.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as street} from './art/block_street.mjs';
import {draw as book} from './art/book.mjs';
import {draw as brush} from './art/ink_brush.mjs';
import {draw as egg} from './art/egg.mjs';

let film,c;
const R=Math.round,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const edge='#392039',rust='#973b2c',F='#ed7826',G='#ffbb37',H='#fff095';
const lip='#662438',cheek='#c25446',skin='#ffbb78',sun='#ffda92',light='#fff4c1';
const clip=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
function ease(f,a,b){const p=clip((f-a)/(b-a));return p*p*(3-2*p)}
function keys(f,...v){let n=v[1];for(let i=2;i<v.length;i+=2)n+=(v[i+1]-v[i-1])*ease(f,v[i-2],v[i]);return n}
const blink=(f,n)=>Math.max(0,1-Math.abs(f-n)/2);
function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
function at(x,y,fn,z=1,angle=0){c.save();c.translate(R(x),R(y));if(angle)c.rotate(angle);c.scale(z,z);fn();c.restore()}
function camera(x,y,z){c.translate(160,90);c.scale(z,z);c.translate(-x,-y)}
function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(y-v))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
function oval(x,y,w,h,k){h=R(h);for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.1))**2));r(x-a,y+i,a*2+1,1,k)}}
function gleam(x,y,s){if(s<1)return;let n=R(s);r(x-n,y,n*2+1,1,'#fffba3');r(x,y-n,1,2*n+1,'#ffffce');r(x-1,y-1,3,3,'#fffddd')}
function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}
function wash(color,opacity){c.save();c.globalAlpha=clip(opacity);r(-120,-80,600,360,color);c.restore()}

// The first_sun plate at its second stop. The aperture alone changes.
function town(frame,radius=20){
  street(c,frame,{stage:true,radius:9});
  const blues=['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee','#89dded','#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'];
  for(let j=3;j<=11;j++)r(88,4*j-5,32,5,blues[j]);
  for(let j=0;j<12;j++){let a=j*PI/6;for(let i=3;i<=5;i++)r(102+(radius+i)*cos(a),23+(radius+i)*sin(a),2,2,'#fff486')}
  function disc(y,rad,k){c.fillStyle=k;for(let j=-Math.ceil(rad);j<Math.ceil(rad);j++){let d=R(Math.sqrt(Math.max(0,rad*rad-(j+.5)**2))*2)*.5;if(d)c.fillRect(103-d,y+j,2*d,1)}}
  disc(24,radius,'#ef8634');disc(23.65,radius-.95,'#ffcf32');disc(22.8,radius-2.15,'#fff271');r(98,18,4,1,'#fffddd');
  for(let x of [99,106]){r(x,23,2,3,'#65353c');r(x,21,2,1,'#a14c2d');r(x-1,26,3,1,'#ff9858')}r(102,27,3,1,'#9a4836');
  oval(79,94,12,2,'#507891');at(79,58,()=>customer(334),.2);
  at(145,85,()=>egg(c,frame,{stage:true,distant:true}))
}
function windowFrame(frame,bottom){
  at(-182,bottom-168,()=>{
    c.scale(1.67,1.75);c.beginPath();c.rect(100,0,220,103);c.rect(131,8,154,88);c.clip('evenodd');room(c,frame,{stage:true,view:'wide'})
  })
}

// Cells in 32nds, including both dried groups.
const old=[
 [0,0,[16,3,3,13,8,3,8,13,2,2,17,1],[16,5,2,20,9,3,25,12,4,30,14,1],[13,13,2,17,16,4],[8,20,2,13,20,3,23,19,3,21,22,3,15,29,2]],
 [1,0,[8,7,2,14,7,3,24,6,3],[4,15,2,9,15,3,27,13,3],[16,7,3,15,16,3.5,13,21,3,9,26,2,4,29,1],[16,16,2,20,21,3,25,25,4,30,27,1]],
 [2,0,[3,10,2,12,8,3],[9,3,3,9,20,3,6,18,1],[3,16,3,13,12,1.5],[18,3,3,17,12,3,15,17,2,11,21,1],[14,9,2,23,7,3,23,16,3,25,19,3,29,20,3,29,15,1],[14,12,1,20,16,3],[7,23,2,4,27,3],[12,23,2,13,27,3],[18,23,2,20,27,3],[23,22,1,26,24,3,28,27,4]],
 [2,-2,[12,4,3,12,22,3,11,29,2],[5,9,2,12,8,3],[5,16,2,12,15,3],[3,24,3,12,21,2],[20,3,3,20,25,3,20,29,2],[20,9,2,27,8,3],[20,16,2,26,15,3],[20,23,2,29,22,3]],
 [3,-2,[16,2,3,16,8,3],[7,4,2,10,7,3],[25,3,3,22,7,1],[5,8,2,4,13,3],[6,9,2,27,8,3,25,12,1],[10,12,2,11,17,2],[11,12,2,22,12,2.5,21,17,2],[11,17,2,21,17,2],[7,20,2,7,26,2.6],[8,21,2,25,20,3,25,26,3,22,25,1],[16,17,3,16,25,3,16,30,2]],
 [.5,.5,[43,-7,1.6,48,-18,2,53,-7,1.6],[48,-18,2,48,-43,2,57,-45,1.5]]
];
const extra=old.slice(3,5).map(([col,row,...p])=>[col+2.16,row,...p]);
function path(col,row,p,k){
  const count=p.length*7,n=p.length/3-1;
  for(let j=0;j<=count;j++){const q=n*(j/count),i=Math.min(n-1,Math.floor(q)),a=i*3,s=d=>mix(p[a+d],p[a+d+3],q-i);let w=R(s(2));r(col*32-16+s(0)-w/2,row*32-16+s(1)-w/2,w,w,k)}
}
function manuscript(frame,X,Y,u,v,slant,tilt,indicate){
  const pos=(a,b)=>[X+u*a+slant*b,Y+tilt*a+v*b];
  const [x,y]=pos(-.1155/.059,.790125/.05275);
  book(c,frame,{stage:true,turn:1,unit:u/17,plane:[x,y,-slant/.05275,-v/.05275,u/.059,tilt/.059,0]});
  c.save();c.transform(u/32,tilt/32,slant/32,v/32,X,Y);
  r(-61,-126,19,514,'#c8754322');r(-60,-126,4,514,'#bd625045');r(-52,-126,3,514,'#fff9d7');
  if(indicate>0){
    // Light on just the two squares of the latest insertion, behind the dry strokes.
    const lifted=ease(frame.local_frame,162,174);
    c.save();c.globalAlpha=indicate*(.54+.35*lifted);r(116,-81,66,34,'#ffd44b');
    c.globalAlpha=indicate*lifted;r(116,-48,66,3,amber);r(116,-81,66,2,'#ffba25');
    r(118,-80,25,1,'#fffac5');r(156,-80,22,1,'#fffac5');c.restore()
  }
  for(const [col,row,...paths] of old)for(const p of paths)path(col,row,p,'#382334');
  for(const [col,row,...paths] of extra)for(const p of paths)path(col,row,p,'#201d32');
  c.restore();return pos
}

// Shoulder and elbow stay behind the shirt on the writing side.
function sleeve(a,e,w,size,far){
  const [x,y]=a,[u,v]=e,[p,q]=w,z=size/30;
  for(const [width,dy,col] of [[30,0,edge],[27,0,rust],[25,-1,F],[19,-3,far?'#fa9d24':G],[10,-7,far?G:'#ffdc57'],[3,-10,H]]){
    let h=R(dy*z),d=R(width*z);bar(x,y+h,u,v+h,d,col);bar(u,v+h,p,q+h,d-1,col)
  }
  at(u,v,()=>{r(-9,2,6,3,F);r(-6,5,8,3,F);r(-7,-10,6,2,H);r(6,8,5,2,rust)},z);
  at(p,q,()=>{r(-13,-14,25,28,edge);r(-11,-12,21,24,F);r(-10,-11,18,17,G);r(-10,-11,19,4,H);r(6,-8,2,15,'#ffdc57');for(let i=-7;i<=5;i+=5)r(i,6,2,5,rust)},z)
}
function holdBrush(frame,tip,angle,z,shoulder,elbowAt,squeeze){
  const [x,y]=tip,px=x-z*(91.5*cos(angle)-7*sin(angle)),py=y-z*(91.5*sin(angle)+7*cos(angle)),s=z*2.76;
  const w=[R(px-14*s),R(py+2*s)];
  sleeve(shoulder,elbowAt(w),w,27*s,true);
  at(px,py,()=>{
    r(-13,-9,23,20,lip);r(-9,-12,17,25,lip);r(-11,-7,20,17,cheek);r(-10,-9,17,15,skin);r(-9,-9,10,5,sun);
    for(let j=0;j<3;j++){let u=14-j-R(squeeze*2),v=-11+j*8;r(-1,v-1,u+2,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sun);r(u-4,v,3,2,light)}
  },s);
  brush(c,frame,{stage:true,x:px,y:py,angle,scale:z,face:1,letter});
  at(px,py,()=>{
    for(let j=2;j>=0;j--){let a=4-j,b=-9+j*7-R(squeeze);r(a,b,10,8,lip);r(a+1,b+1,8,5,cheek);r(a+1,b+1,7,4,skin);r(a+2,b+1,4,2,sun);r(a+3,b+1,3,1,light)}
    let t=R(-2+3*squeeze);r(t-7,-5,13,14,lip);r(t-4,-7,10,13,lip);r(t-5,-4,10,11,cheek);r(t-5,-4,10,8,skin);r(t-1,-5,5,6,sun);r(t,-4,3,2,light);r(t-8,0,7,6,skin);r(t-8,0,4,1,sun);r(t-5,6,4,1,cheek)
  },s)
}
function cleanCuff(shoulder,x,y,e,z,open){
  sleeve(shoulder,e,[x,y],42*z,false);
  at(x,y,()=>{
    r(11,-8,23,25,lip);r(18,-10,13,25,lip);r(14,-6,18,21,cheek);r(17,-8,12,14,skin);r(22,-7,7,5,sun);
    for(let j=0;j<3;j++){let a=23-j*2,b=-4+j*7+R((j-1)*open*3),w=12+R(open*(8-3*j));r(a,b,w,8,lip);r(a+1,b+1,w-3,5,skin);r(a+2,b+1,w-6,2,sun)}
    r(-21,-17,45,39,edge);r(-16,-22,35,42,edge);r(-19,-15,41,34,F);r(-15,-20,32,36,G);r(-17,-16,36,24,G);r(-15,-20,32,5,H);r(-18,-15,5,13,H);r(-12,-20,27,2,'#fffdbe');r(14,-17,4,29,F);r(19,-14,2,25,rust);
    for(let j=-12;j<13;j+=7){r(j,8,3,8,F);r(j,6,3,2,'#ffec70')}r(-17,-8,10,3,'#ffdb56')
  },z)
}
function face(f,t,x,y,s,emotion,look,down,shut,angle){
  at(x,y,()=>{
    drawCharacter(c,{part:'head',x:0,y:0,s,t,emotion,look,down,blink:shut});
    const fall=3+1.5*sin((f+646)*.08);
    at(-9*s,(fall-.8)*s,()=>{
      r(-2,-6,5,13,'#9e444a88');r(-4,-1,9,8,'#9e444a88');r(-1,-10,3,6,'#324461');r(-2,-7,5,7,'#324461');r(-4,-3,9,9,'#324461');r(-5,0,11,5,'#324461');r(-3,4,7,4,'#324461');r(-1,-6,3,11,'#51bde0');r(-3,-2,7,7,'#51bde0');r(-4,0,9,4,'#51bde0');r(-2,4,5,3,'#268abb');r(-2,-2,5,5,'#aaf8f2');r(-2,-3,2,4,'#fffef2');r(-3,0,2,3,'#fffef2');r(1,4,2,1,'#e5ffff')
    },.57*s*.44)
  },1,angle)
}
function listeningHand(x,y,amount){
  const wx=x-18*amount-18,wy=y+130-91*amount;
  sleeve([x-14,y+72],[x-34,y+113],[wx,wy],43,false);
  at(wx,wy,()=>{
    r(-11,-29,25,25,lip);r(-8,-32,19,30,lip);r(-9,-27,21,21,cheek);r(-6,-29,18,20,skin);r(-2,-26,13,11,sun);
    for(let i=0;i<3;i++){const x=-12+6*i,y=-39-i*2; r(x,y,9,19,lip);r(x+1,y+2,6,15,skin);r(x+3,y+1,4,11,sun);r(x+4,y+1,3,4,light)}
    bar(7,-17,17,-25,9,lip);bar(7,-17,17,-25,6,skin);bar(11,-22,17,-26,3,sun);r(-5,-13,12,5,skin);
    r(-19,-8,40,17,edge);r(-17,-6,36,13,F);r(-17,-6,32,9,G);r(-16,-6,31,3,H);for(let i=0;i<4;i++)r(-13+8*i,1,3,6,rust)
  },1.04,-.16-.24*amount)
}

// Comma. A local wrist with either a tucked fist, an index, or an upturned palm.
const black='#17162c',blue='#405479',ice='#a0dbe0';
function hand(side,pose){
  const [x,y,dx=0,dy=0,open=0]=pose;
  let bend=side*16+(x-side*19.13)*.35,el=R(y*.62+3+open*6);
  for(const [w,k,d] of [[6,'#ffeeba',0],[4,black,0],[2,'#353652',0],[1,'#7a91ab',-1]]){bar(12*side,4+d,bend,el+d,w,k);bar(bend,el+d,x,y+d,w,k)}
  if(dx||dy){
    for(let [w,k] of [[7,'#ffeeba'],[5,black],[2,blue]])bar(x,y,x+dx,y+dy,w,k);
    bar(x+dx*.45,y+dy*.45-1,x+dx,y+dy-1,1,ice);
    oval(x-side*2,y-3,3,3,'#ffeeba');oval(x-side*2,y-3,2,2,black)
  }
  if(open>.25){
    for(let [w,k] of [[6,'#ffeeba'],[4,black],[2,blue]]){for(let i=0;i<3;i++)bar(x,y+i-2,x+side*(3+i*2)*open,y-(5-1.5*i)*open,w,k);bar(x,y,x-2*side,y-5*open,w,k)}
    r(x+side*5-1,y-4*open,2,2,ice)
  }
  oval(x,y,4,4,'#ffeeba');oval(x,y,3,3,black);r(x-2,y-2,4,2,blue);r(x-1,y-2,2,1,ice);r(x+1,y,2,2,'#312d4d')
}
function comma(f,x,y,z,lean,gaze,down,left,right){
  at(x,y,()=>{
    for(let j=0;j<19;j++){
      let p=j/18,u=R(5+5*sin(PI*p)-12*p*p+2*sin((f+251)*.19-p*4)*p),v=j+8,d=R(7-6*p*p);
      r(u-d-1,v,2*d+3,1,'#ffeeba');r(u-d,v,2*d+1,1,black);if(d>1)r(u-d+1,v,2*d-1,1,'#28253f');if(j<14)r(u+d-2,v,2,1,blue);if(j>13)r(u-d,v,1,1,'#6a80a1')
    }
    oval(0,0,16,15,'#ffeeba');oval(0,0,15,14,black);oval(0,0,14,13,'#344465');oval(0,1,13,12,'#211f36');oval(-1,0,12,11,'#18182d');
    r(-12,-8,3,3,blue);r(-10,-10,5,2,'#5c749a');r(-8,-11,5,2,ice);r(-6,-11,3,1,'#ffffde');r(-11,-8,2,1,light);r(9,-9,2,2,'#82a8bf');r(12,-5,1,3,ice);r(10,8,2,2,blue);r(6,11,4,1,'#65517b');
    let closed=Math.max(blink(f,24),blink(f,151),blink(f,173),blink(f,219),blink(f,254)),shift=R(1.6*gaze),drop=R(down),joke=ease(f,218,224);
    for(let side of [-1,1]){
      let a=side*5+shift,b=drop-1;
      r(a-3,b+5,5,2,'#b85068');r(a-2,b+5,3,1,'#ff997b');
      if(closed>.45){bar(a-2,b,a+2,b-1,2,light);continue}
      oval(a,b,3,4,'#fffee0');r(a-2,b-2,5,5,'#fffefd');let u=a-1+R(gaze),v=b-2+drop;
      r(u,v,3,5,black);r(u,v+3,3,2,'#367b9c');r(u+1,v,2,2,'#ffffff');r(a-2,b-7+(side<0?1:0)-2*joke*side,4,1,'#ffe6a2');r(a-side*2,b-6-2*joke*side,2,1,'#ffc869')
    }
    let m=R(keys(f,0,2,3,1,7,3,11,1,16,3,21,1,26,0,141,2,147,3,151,0,156,3,160,1,165,3,172,0,179,2,183,3,188,1,193,3,199,1,206,3,213,0,220,1,226,3,231,1,236,3,240,1,246,3,252,1,257,3,263,1,267,3,273,0));
    if(!m){r(shift-3,drop+7,7,1,'#ff997b');r(shift-4,drop+6,2,1,light);r(shift+3,drop+6,2,1,light)}
    else{let w=2+R(joke*2);oval(shift,drop+7,w,m,'#883958');r(shift-w+1,drop+7-m+1,2*w-1,m,'#4b263c');r(shift-w+1,drop+6+m,2*w-1,1,'#ff9781');if(joke>.5&&m>1)r(shift-w+1,drop+7-m,2*w-1,1,light)}
    hand(-1,left);hand(1,right)
  },z,lean)
}

function eggRight(frame,f,t){
  const prior={...frame,local_frame:251+f},tilt=ease(f,6,29),turn=ease(f,7,26),reach=ease(f,3,13);
  at(40,15-24*tilt,()=>town(frame),1.54);windowFrame(prior,165-6*tilt);
  at(0,16*tilt,()=>{
    r(-2,132,325,51,'#38233e');r(0,134,320,11,'#ad503d');r(0,134,320,6,'#ffba59');r(0,134,320,2,'#ffef9f');
    for(let i=0;i<20;i++)r(9+(i*107)%312,137+i%4,4+i%11,1,'#d47038');
    r(0,143,320,3,'#f08d46');r(0,146,320,4,'#863b42');r(0,152,320,28,'#474060');r(0,155,320,5,'#554764');r(0,165,320,15,'#704057')
  });
  const hx=R(80-59*turn+4*ease(f,26,35)),hy=R(96-13*turn+1.3*sin(4*t));
  drawCharacter(c,{part:'shirt',x:hx-28+10*turn,y:hy+50,s:2.27,t});
  face(251+f,t,hx,hy,3.36,f>5&&f<18?'focus':'wow',keys(f,0,.9,5,-.1,12,1),1-ease(f,1,5)+ease(f,8,15),blink(f,7),.26-.15*turn);
  listeningHand(hx,hy,1-.69*ease(f,10,29));
  const drift=ease(f,1,16),cx=251+4*sin((251+f)*.13)-42*drift,cy=98+2*sin((251+f)*.3)-9*drift-7*sin(PI*drift);
  comma(f,cx,cy,.83+.11*drift,.22-.13*drift+.14*sin(PI*reach),1,1+sin(PI*ease(f,0,5)),[-19.13,-1.36+10*reach],[19.13+11*reach,.64+12*reach,10*reach,5*reach]);
  let b=sin(PI*ease(f,10,20));if(b>.05)for(let j=0;j<2;j++)bar(cx+40+j*3,cy+11+j*5,cx+40+j*3+R(b*5),cy+11+j*5-R(b*(6-4*j)),2,light)
}

// The close view is registered to the same (145.5,85.5) in the street.
function eggSizzle(frame,f){
  const open=ease(f,64,85),approach=ease(f,37,62);
  camera(-(28-8*approach)*(1-open),3*(1-open),1/(.415+.058*approach+.527*open));
  c.save();c.scale(7.5,8);c.translate(-145.5,-85.5);street(c,frame,{stage:true,radius:20});c.restore();
  egg(c,frame,{stage:true,cel:f})
}

// One turn of the hand recalls only the annulus already gained from word two.
const amber='#c45524',deskView={x:106,y:4,scale:1.05};
function link(f){
  const sweep=ease(f,181,208),turn=sweep+.43*sweep*(1-sweep);
  return {angle:2*PI*turn,visible:ease(f,155,160)*(1-ease(f,218,223))}
}
function solarTrace(f,cue){
  if(f<181||!cue.visible)return;
  // In the town coordinates of disc(). Keep the 13-block core, the real edge
  // at radius 20 and all of the sky outside the disc untouched.
  c.save();c.translate(103,24);c.globalAlpha=cue.visible;
  for(let y=-19;y<19;y++)for(let x=-19;x<19;x++){
    const u=x+.5,v=y+.5,d=Math.hypot(u,v);
    if(d<13||d>18.85)continue;
    let a=Math.atan2(-v,u);if(a<0)a+=2*PI;
    if(a>cue.angle)continue;
    const dash=(a*6/PI)%1<.79;
    let color=d<14.5?(dash?amber:'#ff9824'):d<16?'#ff9f1c':d<17.9&&dash?'#ffffcd':'#ffd44b';
    r(x,y,1,1,color)
  }
  const q=1-ease(f,208,212);
  if(q>0){const u=R(16*cos(cue.angle)),v=R(-16*sin(cue.angle));
    r(u-2,v-2,4,4,'#ef8123');gleam(u,v,3*q);r(u-1,v-1,2,2,'#ffffff')
  }
  c.restore()
}
function desk(frame,cue){
  at(deskView.x,deskView.y,()=>{town(frame);solarTrace(frame.local_frame,cue)},deskView.scale);
  at(-42,-3,()=>{c.scale(1.165,1.15);c.beginPath();c.rect(12,0,317,104);c.rect(127,6,159,90);c.clip('evenodd');room(c,frame,{view:'wide',stage:true})});
  r(0,107,320,12,edge);r(0,108,320,5,'#ffc762');r(0,108,320,2,'#fff0a4');r(0,113,320,2,'#b75838');r(0,116,320,3,'#474060');
  c.save();c.beginPath();c.rect(0,119,320,68);c.clip();c.translate(0,99);room(c,frame,{view:'detail',stage:true});c.restore()
}
function ruleGesture(f,cue){
  const point=ease(f,148,159),lift=ease(f,169,181),back=ease(f,208,222),spread=ease(f,222,230),j=sin(PI*ease(f,221,237));
  // Mirror the sweep in air. Index and highlight start and close together at
  // the right limb. The short arm can stay bent, clear of the solar face.
  const limb=R(deskView.x+123*deskView.scale)+2,level=R(deskView.y+24*deskView.scale);
  const lateral=11.5*(1-cos(cue.angle)),rise=sin(cue.angle);
  const u=limb+lateral,v=level-11.5*rise;
  const highX=limb+24+.80*lateral,highY=level+21-7*rise;
  const bend=sin(PI*lift),fold=sin(PI*back);
  // Pass between the cone and the iron before swinging out over the roof.
  let x=mix(223+11*point,highX,lift)+(-16+22*ease(f,174,179))*bend;
  let y=mix(101+12*point,highY,lift)-10*bend;
  x=mix(x,225+1.1*sin(f*.16),back)-10*fold;y=mix(y,108-2*j+sin(f*.25),back)-16*fold;
  const lean=-.065*(1-lift)-.027*back+.035*sin((f-225)*.23)*spread;
  const dx=-6+.07*lateral,dy=-6-3*rise;
  const a=mix(-16-2*point,u-highX-dx,lift)+4*bend,b=mix(10+point,v-highY-dy,lift);
  const tx=mix(-10*point,dx,lift)+6.5*bend,ty=mix(4*point,dy,lift)-3*bend;
  const left=[mix(a,-15-11*spread,back)+2*fold,mix(b,12-5*spread-2*j,back),tx*(1-back),ty*(1-back),spread];
  const right=[16+10*spread-3*bend,11-4*lift-1*spread-2*j+sin(f*.21)-4*bend,0,0,spread];
  c.save();c.globalAlpha=.9-.76*lift*(1-back);oval(x+6,148,13,2,'#665e9942');c.restore();
  comma(f,x,y,1,lean,-1,keys(f,142,0,151,1,168,1,176,-1,207,-1,220,0,227,-1,238,0,245,-1,255,0),left,right);
  // A single fleck follows the leading finger during the lift. No trail on the sky.
  const spark=ease(f,164,169)*(1-ease(f,181,184));
  if(spark>0)at(x,y,()=>{
    const px=R(left[0]+left[2])-3,py=R(left[1]+left[3])+R(3-4*lift);
    c.globalAlpha=spark;oval(px,py,2,2,'#ff9c23');gleam(px,py,3*spark)
  },1,lean)
}
function eggRule(frame,f,t){
  const out=ease(f,157,181),cue=link(f);
  camera(160+6*(1-out),90+4*(1-out),1+.05*(1-out));desk(frame,cue);
  manuscript(frame,139,164,13.8,11.4,-2.1,-.38,cue.visible);
  const glance=ease(f,146,156),lookUp=ease(f,171,185),hear=ease(f,211,226),laugh=ease(f,234,246),cart=ease(f,249,265);
  const hx=R(50+3*glance-7*lookUp+4*hear-3*laugh+6*cart),hy=R(61+5*glance-11*lookUp+7*hear-4*laugh+6*cart+sin(t*4));
  const tip=[130+1.3*sin(.081*f),130-2*lookUp-3*laugh+1.3*sin(.145*f)];
  for(let i=0;i<14;i++){let d=R(3-3*i/13);r(tip[0]-12+i*.57-d,136+i,2*d+1,1,'#4b60944a')}
  holdBrush(frame,tip,1.35+.025*sin(f*.096),.387,[72,110],w=>[w[0]-16,125-3*lookUp],.41+.13*glance-.25*laugh);
  drawCharacter(c,{part:'shirt',x:41,y:99+R(2*glance-3*lookUp),s:1.83,t});
  cleanCuff([24,120],86,166,[36,161],.81,.95-.38*laugh);
  face(f+251,t,hx,hy,2.28,f<154?'wow':f<177?'focus':f<211?'wow':f<238?'calm':'happy',keys(f,142,1,151,.38,163,.95,208,1,227,.74,244,.95,261,.45),keys(f,142,.6,152,1,171,1,185,-1,210,-1,222,1,249,1,263,.16),Math.max(blink(f,150),blink(f,174),blink(f,219),blink(f,242),blink(f,244)),.09+.16*glance-.36*lookUp+.25*hear-.23*laugh+.22*cart);
  ruleGesture(f,cue)
}

// Preserve the original street child's shoe, stain, grip and face in their local space.
// The only pose used in this scene is 334, settled after the first growth.
const berry='#ff6090',pink='#ff9eb0',milk='#ffe0cb',jam='#9d365c',indigo='#222039';
const HIT=280,FREE=266,XDROP=46,TOP=154;
function pinkDrop(x,bottom,w,h){
  let y=bottom-h;oval(x,y,w,h,jam);oval(x,y-1,w-1,h-1,berry);oval(x,y-2,w-2,Math.max(1,h-3),pink);r(x-2,y-3,3,2,'#fff9db');r(x+1,y+2,2,1,'#f13e7b')
}
function iceRun(f){
  if(f<235)return;
  let end=R(keys(f,235,65,241,69,249,78,258,93,264,99,265,97,266,92,269,91));
  for(let y=64;y<=end;y++){let x=XDROP+R(5*(1-ease(y,66,82))),d=R(2+1.5*sin(PI*clip((y-65)/26))-1.6*ease(y,89,98));r(x-d,y,2*d+1,1,jam);r(x-d+1,y,2*d-1,1,berry);if(d>1)r(x-d+1,y,2,1,pink);if(d>=3&&y%10>4)r(x-1,y,1,1,light)}
  if(f<FREE){let b=R(keys(f,235,67,241,72,249,81,257,95,262,101,265,106));let x=XDROP+R(5*(1-ease(end,66,82)));pinkDrop(x,b,R(3+2*ease(f,243,260)),R(3+3*ease(f,247,265)))}
}
function falling(f){
  if(f<FREE||f>=HIT)return;
  const u=clip((f-FREE)/(HIT-FREE)),bottom=R(mix(108,TOP,u*(.20+.80*u)));
  pinkDrop(XDROP,bottom,5,R(6+sin(PI*u)));
}
function stain(f){
  if(f<HIT)return;
  let p=ease(f,HIT,284),s=sin(PI*ease(f,HIT,287));
  let w=R(5+3*p+2*s),h=R(6-3*p);
  let x=XDROP,y=TOP+R(p)-(1-p)*h;
  oval(x,y,w,h,jam);oval(x,y-1,w-1,h-1,berry);oval(x-1,y-1,w-3,Math.max(1,h-2),pink);r(x-2,y-2,3,1,light);
  if(p>.55){r(x-6,y+1,4,3,jam);r(x-5,y+1,3,2,berry);r(x+3,y+1,3,2,berry);r(x+5,y-1,1,1,light)}
  if(s>.1){for(let [a,b] of [[-1,-.75],[1,-.9],[.3,-1.5]]){let d=7+(f-HIT)*.85;bar(x+a*d,TOP+b*d,x+a*(d+4*s),TOP+b*(d+4*s),2,light)}}
}
function sneaker(f,near){
  const blue1=near?'#263875':'#232f59',blue2=near?'#345ac0':'#30498c',blue3=near?'#5589ed':'#476aa0';
  const rise=near?keys(f,309,0,313,.04,318,.225,323,.146,328,.166):0;
  c.save();c.translate(6,179);c.rotate(-rise);c.translate(-6,-179);
  r(3,146,27,32,indigo);r(6,143,17,9,indigo);r(25,150,14,27,indigo);r(34,152,19,26,indigo);r(49,154,8,23,indigo);r(56,158,4,18,indigo);
  r(5,148,23,28,blue1);r(7,152,29,19,blue2);r(29,154,23,18,blue2);r(37,156,18,18,blue2);r(48,158,10,16,blue3);
  r(6,148,21,5,blue3);r(6,148,14,2,'#a6e3ef');r(5,152,4,17,blue1);r(6,165,16,5,blue1);r(22,166,36,6,blue1);r(8,159,3,6,'#708de3');
  r(11,158,11,2,'#82ceef');r(13,160,14,2,'#539ee8');r(14,162,12,1,'#90ecf3');r(11,156,4,2,blue3);
  for(let j=0;j<3;j++){let x=23+j*4,y=147+j*3;bar(x-2,y+5,x+5,y+1,5,blue1);bar(x-2,y+4,x+4,y,3,'#d4ecda');bar(x,y+2,x+4,y,1,light)}
  r(52,155,3,2,'#ffda74');r(55,157,2,2,'#ffdf82');r(57,159,1,6,'#fff1a1');
  r(2,170,58,9,indigo);r(5,177,51,3,indigo);r(4,171,54,5,'#6a9ac8');r(6,171,52,4,'#fff2ca');r(6,171,10,4,'#a0cee2');r(52,169,6,3,light);r(4,175,54,1,'#4585af');
  for(let i=0;i<6;i++)r(7+8*i,176,4,2,'#36365b');
  const rows=['        #        ','       ###       ','       ###       ','      #####      ','      #####      ','#################',' ############### ','  #############  ','   ###########   ','    #########    ','   ###########   ','   ####   ####   ','  ####     ####  ','  ##         ##  ','  #           #  '];
  for(let j=0;j<rows.length;j++){let i=0;while(i<17){if(rows[j][i]!=='#'){i++;continue}let start=i;while(rows[j][i]==='#')i++;let x=XDROP-8+start;r(x,TOP+j+1,i-start,1,'#ab5328');r(x,TOP+j,i-start,1,j>8?'#ffb31d':'#ffd32c');if(j<=8&&start<8)r(x,TOP+j,8-start,1,'#ffed59')}}
  r(40,159,5,1,'#fffeb2');r(45,156,1,3,'#fffeb2');r(49,163,2,1,'#ff911f');
  if(near){stain(f);gleam(54,155,3*sin(PI*ease(f,314,325)))}
  c.restore()
}
function head(f,reach,look){
  const hair='#49253a',cocoa='#76383e',lit='#ffe198',shade='#ed8956';
  c.save();c.translate(-6+7*reach+2*look,70+2*look);c.rotate(.31*look-.038*reach);c.translate(0,-70);
  r(-54,6,25,22,edge);r(-50,2,17,30,edge);r(-52,9,21,16,cocoa);r(-47,4,12,12,'#a44737');r(-52,8,13,4,'#d2693f');r(-51,24,16,4,hair);
  r(-40,4,77,63,edge);r(-35,0,68,73,edge);r(-26,8,65,50,edge);r(-37,6,70,59,hair);r(-34,2,65,39,cocoa);r(-32,57,18,14,hair);
  r(-27,21,65,47,lip);r(-21,29,56,44,lip);r(-13,63,43,13,lip);r(-24,24,60,41,shade);r(-20,40,53,31,shade);r(-11,61,39,13,shade);
  r(-14,29,49,36,skin);r(-8,46,40,24,skin);r(-6,68,34,4,skin);r(-3,32,38,31,lit);r(8,59,24,9,lit);r(34,33,2,28,'#fff3ba');r(32,63,2,4,H);
  r(-37,41,16,18,lip);r(-34,43,14,14,shade);r(-32,45,11,6,skin);r(-29,47,6,4,cheek);r(-29,50,3,4,cheek);r(-26,55,5,4,'#ffe895');
  r(-38,9,74,16,hair);r(-32,14,15,29,hair);r(-21,22,6,10,hair);r(-16,21,25,7,hair);r(2,18,10,13,hair);r(13,17,5,10,hair);r(23,20,11,7,hair);
  r(-36,8,68,10,cocoa);r(-26,4,54,13,'#98433a');r(-16,2,39,6,'#ae5236');r(-23,10,12,8,'#bc583e');r(-30,15,7,5,'#ac483d');
  for(let i=0;i<7;i++){let a=-26+i*8,b=6+(i-3)**2*.52;r(a,b,6,3,'#e7753c');r(a+2,b,3,2,'#ffbd59');r(a-1,b+5,4,2,'#b05239')}
  r(26,3,5,4,'#ffd05e');r(31,6,4,8,'#ffab42');r(34,12,2,9,'#ffe586');
  for(let j=0;j<2;j++){let x=-45+j*11;r(x,22-4*j,10,15,indigo);r(x+2,24-4*j,6,11,'#18a298');r(x+3,24-4*j,5,7,'#69efd0');r(x+4,25-4*j,3,2,light)}r(-38,25,7,7,edge);r(-37,26,5,5,G);
  let shut=Math.max(blink(f,202),blink(f,293)),glance=ease(f,290,296);
  for(let [x,w] of [[-10,14],[21,11]]){
    let top=R(36-4*glance+15*shut),h=50-top;
    bar(x,31-4*glance,x+w-3,30-3*glance,2,hair);
    if(h<=2){r(x,46,w,2,hair);continue}
    r(x-1,top-2,w+2,h+1,hair);r(x,top,w,h,'#fffde9');r(x,top,w,2,'#fdd3ae');r(x-2,top,2,3,hair);
    let a=x+w-9-R(2*glance),b=top+R(1+7*glance);r(a,b,8,50-b,indigo);r(a+1,46,6,4,'#934339');r(a+2,48,4,2,'#ffac45');r(a+4,b+1,4,4,'#ffffff');r(a+1,45,2,2,H)
  }
  r(-15,51,16,5,'#f88766');r(-13,50,11,2,'#ff9360');r(-10,52,2,2,light);r(-4,53,2,1,light);r(30,51,6,4,'#ff9572');r(15,48,3,4,shade);r(18,50,2,1,'#fff6ad');
  let gape=ease(f,204,227)*(1-ease(f,290,295));
  if(gape<.2){
    if(f<290){r(18,60,9,2,lip);r(25,58,3,3,lip)}else{r(19,59,10,5,lip);r(21,57,6,9,lip);r(22,62,5,3,'#ed6558')}
  }else{
    let w=R(7+10*gape),h=R(4+8*gape);r(34-w,56,w,h,lip);r(36-w,55,w-3,h+2,lip);r(36-w,58,w-4,h-3,'#942e46');r(36-w,56,w-6,2,'#fffade');r(39-w,56+h-5,w-3,5,'#ee5267');r(38-w,56+h-4,w-1,2,'#ff9c87');r(34,56+h-5,2,4,'#ff978c');r(36,56+h-4,1,2,'#ff978c');r(31,56+h-4,3,1,'#ffd19a')
  }c.restore()
}
function cone(f){
  r(45,69,23,20,lip);r(51,67,19,13,lip);r(53,69,16,9,skin);r(56,70,12,3,sun);
  for(let j=0;j<36;j++){let d=R(14-j*.36);r(61-d,67+j,2*d+1,1,'#783638');r(63-d,67+j,2*d-3,1,'#dc772e');r(63-d,67+j,d,1,'#ffbf53');if(d>4)r(61+d-3,67+j,2,1,'#fca142');for(let u=-d+2;u<=d-2;u++)if((j+u+18)%9===0||(j-u+18)%9===0)r(61+u,67+j,1,1,'#b65f31')}
  r(44,63,34,9,'#90323c');r(46,65,30,5,'#ffb632');r(46,66,29,2,'#fff6a3');r(48,69,25,1,'#e87324');
  oval(61,52,18,18,jam);oval(61,51,16,16,berry);oval(60,49,15,13,'#ff879d');oval(59,46,12,9,'#ffafaf');oval(62,42,9,5,'#ffd6b5');
  for(let [x,y,w] of [[48,61,5],[55,62,6],[64,62,6],[73,61,6]]){oval(x,y,w,5,jam);oval(x,y-1,w-1,5,berry);r(x-w+2,y-3,w+1,3,'#ff96a5')}
  r(45,49,2,7,milk);r(49,43,4,3,light);r(52,40,5,3,light);r(68,40,3,4,'#fff0c4');r(64,37,4,2,light);r(57,48,4,2,'#eb4b62');r(59,50,2,1,'#fb667c');r(69,51,3,2,'#cd345c');r(54,57,2,2,'#fff1c5');r(74,57,2,2,'#ffbbad');
  r(33,76,23,15,lip);r(38,73,20,20,lip);r(36,77,15,12,cheek);r(37,77,14,10,skin);
  for(let i=2;i>=0;i--){let x=43-i,y=72+i*6,w=22-i*3;r(x,y,w,9,lip);r(x-2,y+2,w+4,5,lip);r(x,y+1,w,6,'#e98151');r(x,y+1,w-1,4,skin);r(x+3,y+1,w-5,3,sun);r(x+w-6,y+1,4,1,light)}
  r(42,89,10,5,lip);r(43,89,8,3,skin);r(38,80,6,7,skin);r(37,83,2,3,sun);iceRun(f)
}
function customer(f){
  const reach=ease(f,193,224),tilt=ease(f,293,303);
  at(-33,21,()=>sneaker(f,false),.84);
  for(let [x,y] of [[-20,142],[14,149]]){bar(x*.58,116,x,y,22,edge);bar(x*.58,116,x,y,18,'#d8754f');bar(x*.58+3,119,x+2,y,12,skin);r(x-10,y-15,21,16,indigo);r(x-8,y-14,17,16,'#ffedbe');r(x-8,y-9,17,3,'#e96b3e');r(x-8,y-6,17,2,'#56abb3')}
  sneaker(f,true);
  bar(-13,85,-27,113,16,lip);bar(-13,85,-27,113,12,'#d9774c');r(-35,109,15,16,lip);r(-33,111,11,11,skin);r(-32,112,6,4,sun);
  r(-26,109,51,23,indigo);r(-23,112,45,20,'#2d5079');r(-21,118,41,10,'#487eab');r(-15,128,17,4,indigo);r(0,119,3,11,indigo);r(7,126,14,2,'#79c6c9');
  r(-26,71,50,48,edge);r(-23,73,45,43,'#e24a28');r(-17,73,38,42,'#ff8324');r(15,75,7,40,'#ffad2f');
  for(let j=0;j<3;j++){let b=79+14*j;r(-23,b,45,6,'#ffc782');r(-14,b,36,6,'#fff1b4');r(16,b,6,5,'#fff9d5')}
  r(-24,115,46,2,'#a83e2b');r(-22,73,42,6,lip);r(-20,74,38,4,'#ffbf50');
  head(f,reach,tilt);
  let x=R(6*(1-reach)+10*tilt),y=R(20*(1-reach)+13*tilt),ex=7+R(3*reach)+R(4*tilt),ey=108-R(7*reach)+R(5*tilt);
  for(let [w,k,h] of [[18,lip,0],[14,'#df7145',0],[12,skin,-1],[6,sun,-3],[2,light,-5]])bar(ex,ey+h,39+x,83+y+h,w,k);
  for(let [w,k] of [[24,edge],[20,'#db4326'],[15,'#ff8526']])bar(-10,84,ex,ey,w,k);
  bar(-12,91,0,81,6,'#ffeeba');bar(-3,102,10,91,6,'#ffeeba');bar(ex-5,ey+9,ex+10,ey-3,3,'#cc4b29');r(-15,80,7,3,'#ffce52');
  at(x,y,()=>cone(f));falling(f);
  let s=sin(PI*ease(f,294,308));if(s>.1){bar(-39,45,-39-13*s,45-6*s,3,light);bar(-40,55,-40-10*s,55+3*s,3,H)}
}
function cartDisplay(frame){
  c.save();c.beginPath();c.rect(-176,26,115,28);c.clip();c.translate(-161,54);c.scale(4,28/6);c.translate(-38,-76);street(c,frame,{stage:true,radius:13});c.restore()
}
function curb(frame){
  at(-395,-302,()=>street(c,frame,{stage:true,radius:13}),5);wash('#ffe6a3',.36);
  r(-250,114,510,200,'#738eaa');
  for(let i=0;i<7;i++)for(let j=-3;j<4;j++){let x=j*77+(i%2)*38-17,y=114+i*19;r(x,y,75,17,['#94bac2','#9abfc3','#8cb4c0','#a1c4be'][(i+j*j)%4]);r(x+1,y,73,2,'#bbd7ca');r(x+5,y+14,37,1,'#6e9cb2');r(x+47,y+7,8,2,'#b0d2c9')}
  for(let j=0;j<127;j++){let x=104-j*.83;r(x,114+j,220,1,'#fff18670');r(x-26,114+j,9,1,'#fff5ac44')}
  oval(-86,152,24,24,'#334361');oval(-86,152,16,16,'#edf5cf');r(-93,147,15,15,'#368e90');
  r(-205,20,154,137,'#244e67');r(-205,26,151,125,'#268e90');r(-205,74,149,6,'#84d9ad');r(-205,82,139,63,'#56c5ae');r(-74,70,8,75,'#97e6bc');
  cartDisplay(frame);r(-198,54,159,14,'#58374a');r(-196,54,155,4,'#fff4b4');r(-198,58,155,5,'#d07d49');r(-64,-55,10,110,'#633542');r(-61,-55,5,108,'#dc9150');r(-59,-55,2,104,'#ffe496');
  for(let i=-6;i<3;i++){let x=i*28-32;let k=i%2?'#fff4be':'#5adcae';r(x,-75,28,71,k);r(x,-4,28,14,'#2e626b');r(x+4,8,20,7,'#2e626b');r(x+1,-8,26,15,i%2?'#e6d89f':'#38ba98');r(x+5,3,18,9,i%2?'#e6d89f':'#38ba98');r(x+1,-55,4,50,i%2?'#fffad4':'#abf3bd')}
  oval(4,178,65,6,'#44638a66');oval(17,180,48,4,'#3b4a7077');oval(20,180,23,2,'#28365686')
}
function landing(frame,f){
  if(f<290){
    const a=ease(f,237,257),b=ease(f,251,266),d=ease(f,266,280);
    camera(27+10*a,55+24*a+37*b+29*d,2.48+.22*a-.9*b);
  }else if(f<308){camera(15,89,.90)}
  else camera(31,159,3.52);
  curb(frame);customer(f)
}

export async function mount(root,context){
  film=createComposition(root,{layers:[{id:'cels',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';film.layer('cels').appendChild(canvas);c=canvas.getContext('2d');
  film.own(()=>{canvas.remove();canvas.width=canvas.height=0})
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(274,context.local_frame)),frame={...context,local_frame:f},t=(context.start_frame+f)/24;
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';r(0,0,320,180,'#98dee0');
  // The cupped-ear pose at the incoming boundary uses the preceding cel.
  if(f<37)eggRight(frame,f,f===0?(context.start_frame-1)/24:t);else if(f<142)eggSizzle(frame,f);else eggRule(frame,f,t)
}
export async function dispose(){if(film)await film.dispose();film=null;c=null}
