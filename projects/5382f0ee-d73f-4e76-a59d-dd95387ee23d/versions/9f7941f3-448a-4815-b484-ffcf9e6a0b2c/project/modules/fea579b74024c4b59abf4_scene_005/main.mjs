import {drawCharacter} from '/project/assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
import {createComposition} from '../../assets/film_composition.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as street} from './art/block_street.mjs';
import {draw as book} from './art/book.mjs';
import {draw as brush} from './art/ink_brush.mjs';
import {draw as egg} from './art/egg.mjs';
import {draw as landing} from './art/landing.mjs';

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
function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(y-v))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
function oval(x,y,w,h,k){h=R(h);for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.1))**2));r(x-a,y+i,a*2+1,1,k)}}
function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}

// Two eye-line cuts to the existing end poses. A change in the reflected
// light stays inside each surface, with no change in its footprint.
function recalls(frame,f){
  if(f<58){
    landing(c,frame,{stage:true,street,cel:334,sheen:keys(f,12,0,21,1,34,0)})
  }else{
    c.translate(160,90);
    c.save();c.scale(7.5,8);c.translate(-145.5,-85.5);street(c,frame,{stage:true,radius:20});c.restore();
    egg(c,frame,{stage:true,sheen:keys(f,69,0,81,1,94,0)})
  }
}

// Preserve the solar register of egg_rule. The two outside edges lie at 83 and 123.
function town(frame,radius=20){
  street(c,frame,{stage:true,radius:9});
  const blues=['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee','#89dded','#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'];
  for(let j=3;j<=11;j++)r(88,4*j-5,32,5,blues[j]);
  for(let j=0;j<12;j++){let a=j*PI/6;for(let i=3;i<=5;i++)r(102+(radius+i)*cos(a),23+(radius+i)*sin(a),2,2,'#fff486')}
  function disc(y,rad,k){c.fillStyle=k;for(let j=-Math.ceil(rad);j<Math.ceil(rad);j++){let d=R(Math.sqrt(Math.max(0,rad*rad-(j+.5)**2))*2)*.5;if(d)c.fillRect(103-d,y+j,2*d,1)}}
  disc(24,radius,'#ef8634');disc(23.65,radius-.95,'#ffcf32');disc(22.8,radius-2.15,'#fff271');r(98,18,4,1,'#fffddd');
  for(let x of [99,106]){r(x,23,2,3,'#65353c');r(x,21,2,1,'#a14c2d');r(x-1,26,3,1,'#ff9858')}r(102,27,3,1,'#9a4836');
  oval(79,94,12,2,'#507891');at(79,58,()=>landing(c,frame,{stage:true,distant:true,cel:334}),.2);
  at(145,85,()=>egg(c,frame,{stage:true,distant:true}))
}
function desk(frame){
  at(169,1,()=>town(frame),.84);
  // Thin the window wash only at the left child's scoop and toe.
  const veil=c.createRadialGradient(244,67,9,244,67,13);
  veil.addColorStop(0,'#fff2c100');veil.addColorStop(1,'#fff2c14d');
  r(140,0,180,80,veil);
  at(-22,-53,()=>{c.scale(1.54,1.38);c.beginPath();c.rect(0,0,325,104);c.rect(127,6,159,90);c.clip('evenodd');room(c,frame,{view:'wide',stage:true})});
  r(0,80,320,12,edge);r(0,81,320,5,'#ffc762');r(0,81,320,2,'#fff0a4');r(0,86,320,2,'#b75838');r(0,89,320,3,'#474060');
  c.save();c.beginPath();c.rect(0,92,320,88);c.clip();c.translate(0,72);room(c,frame,{view:'detail',stage:true});c.restore()
}

// Brush paths in the old page's 32nds of a cell. The two groups share
// the same character width and have a little extra space between groups.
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
function manuscript(frame,X,Y,u,v,slant,tilt){
  const pos=(a,b)=>[X+u*a+slant*b,Y+tilt*a+v*b];
  const [x,y]=pos(-.1155/.059,.790125/.05275);
  book(c,frame,{stage:true,turn:1,unit:u/17,plane:[x,y,-slant/.05275,-v/.05275,u/.059,tilt/.059,0]});
  c.save();c.transform(u/32,tilt/32,slant/32,v/32,X,Y);
  r(-61,-126,19,514,'#c8754322');r(-60,-126,4,514,'#bd625045');r(-52,-126,3,514,'#fff9d7');
  for(let j=-120;j<76;j+=2){let a=175-.69*j;r(a,j,143,2,'#fffef04b');r(a-29,j,13,2,'#fffde75b')}
  for(const [col,row,...paths] of old)for(const p of paths)path(col,row,p,'#382334');
  for(const [col,row,...paths] of extra)for(const p of paths)path(col,row,p,'#201d32');
  c.restore();return pos
}

function sleeve(a,e,w,size,far){
  const [x,y]=a,[u,v]=e,[p,q]=w,z=size/30;
  for(const [width,dy,col] of [[30,0,edge],[27,0,rust],[25,-1,F],[19,-3,far?'#fa9d24':G],[10,-7,far?G:'#ffdc57'],[3,-10,H]]){
    let h=R(dy*z),d=R(width*z);bar(x,y+h,u,v+h,d,col);bar(u,v+h,p,q+h,d-1,col)
  }
  at(u,v,()=>{r(-9,2,6,3,F);r(-6,5,8,3,F);r(-7,-10,6,2,H);r(6,8,5,2,rust)},z);
  at(p,q,()=>{r(-13,-14,25,28,edge);r(-11,-12,21,24,F);r(-10,-11,18,17,G);r(-10,-11,19,4,H);r(6,-8,2,15,'#ffdc57');for(let i=-7;i<=5;i+=5)r(i,6,2,5,rust)},z)
}
// The hand is built outwards from a single grip point. The near thumb
// covers the bamboo throughout, including when the last two fingers relax.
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

function face(f,t,x,y,s,angle,look,down){
  const aperture=R(keys(f,117,1,119,2,121,1,125,4,128,0,132,0,135,3,139,1,143,3,146,1,149,3,152,1,155,4,159,2,162,1,166,3,170,4,174,0,179,0,182,4,186,1,189,3,193,1,197,2,201,4,203,1,207,3,210,1,214,3,217,0));
  const shut=Math.max(blink(f,140),blink(f,184));
  at(x,y,()=>{
    drawCharacter(c,{part:'head',x:0,y:0,s,t,emotion:aperture>=3?'happy':'calm',look,down,blink:shut});
    if(aperture>0&&aperture<3){
      at(6*s,11*s,()=>{r(-3,-1,7,2,lip);r(-2,-1,5,aperture+1,lip);r(-1,aperture-1,4,1,'#fa7365');if(aperture>1)r(-2,-1,5,1,light)},s)
    }
    const fall=3+1.5*sin((f+1171)*.08);
    at(-9*s,(fall-.8)*s,()=>{
      r(-2,-6,5,13,'#9e444a88');r(-4,-1,9,8,'#9e444a88');r(-1,-10,3,6,'#324461');r(-2,-7,5,7,'#324461');r(-4,-3,9,9,'#324461');r(-5,0,11,5,'#324461');r(-3,4,7,4,'#324461');r(-1,-6,3,11,'#51bde0');r(-3,-2,7,7,'#51bde0');r(-4,0,9,4,'#51bde0');r(-2,4,5,3,'#268abb');r(-2,-2,5,5,'#aaf8f2');r(-2,-3,2,4,'#fffef2');r(-3,0,2,3,'#fffef2');r(1,4,2,1,'#e5ffff')
    },.57*s*.44)
  },1,angle)
}

const black='#17162c',blue='#405479',ice='#a0dbe0';
function hand(side,x,y,open){
  let bend=side*16+(x-side*19.13)*.35,el=R(y*.62+3+open*6);
  for(const [w,k,d] of [[6,'#ffeeba',0],[4,black,0],[2,'#353652',0],[1,'#7a91ab',-1]]){bar(12*side,4+d,bend,el+d,w,k);bar(bend,el+d,x,y+d,w,k)}
  if(open>.25){
    for(let [w,k] of [[6,'#ffeeba'],[4,black],[2,blue]]){for(let i=0;i<3;i++)bar(x,y+i-2,x+side*(3+i*2)*open,y-(5-1.5*i)*open,w,k);bar(x,y,x-2*side,y-5*open,w,k)}
    r(x+side*5-1,y-4*open,2,2,ice)
  }
  oval(x,y,4,4,'#ffeeba');oval(x,y,3,3,black);r(x-2,y-2,4,2,blue);r(x-1,y-2,2,1,ice);r(x+1,y,2,2,'#312d4d')
}
function comma(f){
  const tuck=ease(f,120,140),follow=ease(f,148,167),wait=ease(f,176,199),breath=sin(PI*ease(f,199,216));
  const x=269+8*tuck-11*follow+5*wait,y=103-9*tuck+12*follow-8*wait-2*breath;
  const lean=.04-.18*follow+.22*wait,shift=R(-1.6+1.6*wait),drop=R(follow-wait);
  const closed=Math.max(blink(f,132),blink(f,178),blink(f,201));
  oval(x-5,147,14,2,'#4b609434');oval(x-5,147,9,1,'#4b609429');
  at(x,y,()=>{
    for(let j=0;j<19;j++){
      let p=j/18,u=R(5+5*sin(PI*p)-12*p*p+2*sin((f+525)*.19-p*4)*p),v=j+8,d=R(7-6*p*p);
      r(u-d-1,v,2*d+3,1,'#ffeeba');r(u-d,v,2*d+1,1,black);if(d>1)r(u-d+1,v,2*d-1,1,'#28253f');if(j<14)r(u+d-2,v,2,1,blue);if(j>13)r(u-d,v,1,1,'#6a80a1')
    }
    oval(0,0,16,15,'#ffeeba');oval(0,0,15,14,black);oval(0,0,14,13,'#344465');oval(0,1,13,12,'#211f36');oval(-1,0,12,11,'#18182d');
    r(-12,-8,3,3,blue);r(-10,-10,5,2,'#5c749a');r(-8,-11,5,2,ice);r(-6,-11,3,1,'#ffffde');r(-11,-8,2,1,light);r(9,-9,2,2,'#82a8bf');r(12,-5,1,3,ice);r(10,8,2,2,blue);r(6,11,4,1,'#65517b');
    for(let side of [-1,1]){
      let a=side*5+shift,b=drop-1;
      r(a-3,b+5,5,2,'#b85068');r(a-2,b+5,3,1,'#ff997b');
      if(closed>.45){bar(a-2,b,a+2,b-1,2,light);continue}
      oval(a,b,3,4,'#fffee0');r(a-2,b-2,5,5,'#fffefd');let u=a-1+R(wait-1),v=b-2+drop;
      r(u,v,3,5,black);r(u,v+3,3,2,'#367b9c');r(u+1,v,2,2,'#ffffff');r(a-2,b-7+(side<0?1:0)-wait,4,1,'#ffe6a2');r(a-side*2,b-6-wait,2,1,'#ffc869')
    }
    r(shift-3,drop+7,7,1,'#ff997b');r(shift-4,drop+6,2,1,light);r(shift+3,drop+6,2,1,light);
    for(let side of [-1,1])hand(side,side*(26-10*tuck-5*wait),8+side*2+2*tuck-4*wait,1-tuck)
  },1.09,lean)
}

// Keep the forearm above both pairs. The point clears even the thin
// red guide. The blue shadow still ends just left of the next cell centre.
function hover(frame,f,pos,body){
  const travel=ease(f,150,174),settle=ease(f,171,180),arc=sin(PI*travel);
  const col=2+4.32*travel+.27*(1-ease(f,141,150))+.08*ease(f,166,173)*(1-settle);
  const [x,line]=pos(col,-2),y=line-keys(f,117,17,127,19,138,17,150,20,160,21,174,18,180,16);
  const angle=keys(f,117,1.60,129,1.64,142,1.61,150,1.72,163,1.22,173,.88,180,.94);
  const z=.435+.025*travel;
  const shadowX=x-6+2*travel,shadowY=y+7+4*ease(f,160,174)+5*settle;
  for(let i=0;i<11;i++){let d=R(3.1*(1-i/10));r(shadowX-7+i*.7-d,shadowY-10+i,1+2*d,1,'#47649d55')}
  const elbow=w=>[w[0]-10-21*travel,99-3*arc-8*travel];
  holdBrush(frame,[x,y],angle,z,[body+36,109-6*travel],elbow,keys(f,117,.4,147,.7,165,.8,180,.15))
}
function guessWait(frame,f,t){
  desk(frame);
  const pos=manuscript(frame,110,160,18,15,-2.35,-.57);
  const invite=ease(f,117,126),bend=ease(f,138,152),reach=ease(f,149,172),back=ease(f,176,190),ask=ease(f,197,211);
  const body=R(61+4*bend+12*reach-3*back);
  hover(frame,f,pos,body);
  // The nearer edge of the table hides the lower right corner of the hoodie.
  c.save();c.beginPath();c.moveTo(0,83);c.lineTo(137,83);c.lineTo(84,180);c.lineTo(0,180);c.closePath();c.clip();
  drawCharacter(c,{part:'shirt',x:body,y:101+R(2*bend-2*back),s:2.18,t});c.restore();
  cleanCuff([body-23,126],63,161,[31+4*reach,162],.91,.55-.24*reach);
  const hx=74-4*invite+10*bend+16*reach-9*back+2*ask;
  const hy=keys(f,117,66,124,60,131,63,142,66,154,70,168,68,180,65,190,61,201,65,211,61,217,63);
  const angle=.11-.19*invite+.22*bend+.013*reach-.20*back-.037*ask;
  const gaze=keys(f,117,.48,122,-.24,137,-.24,142,.85,160,1,176,.86,183,-.24);
  const down=keys(f,117,.2,123,-.17,138,0,143,.95,176,.9,182,-.15);
  face(f,t,hx,hy,2.58,angle,gaze,down);comma(f)
}

export async function mount(root,context){
  film=createComposition(root,{layers:[{id:'cels',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';film.layer('cels').appendChild(canvas);c=canvas.getContext('2d');
  film.own(()=>{canvas.remove();canvas.width=canvas.height=0})
}
export async function renderAt(context){
  // Frames 219..314 are the recorded interval's trailing hold. Freeze the
  // entire drawing there, including the actor's hair, paper and dust.
  const local=Math.max(0,Math.min(314,context.local_frame));
  const f=Math.min(local,218),frame={...context,local_frame:f};
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';r(0,0,320,180,'#98dee0');
  if(f<117)recalls(frame,f);else guessWait(frame,f,(context.start_frame+f)/24)
}
export async function dispose(){if(film)await film.dispose();film=null;c=null}
