import {drawCharacter} from '/project/assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as school} from './window/school.mjs';
import {draw as street} from './window/street.mjs';
import {draw as study} from './art/study.mjs';
import {draw as paper} from './art/paper.mjs';
import {draw as brush} from './art/brush.mjs';
import {draw as douhao} from './window/douhao.mjs';

let canvas,c;
const R=Math.round, clamp=u=>Math.max(0,Math.min(1,u));
const ease=u=>clamp(u)**2*(3-2*clamp(u));
const gate=(f,a,b)=>ease((f-a)/(b-a));
function track(f,keys){
  for(let i=1;i<keys.length;i++){
    const b=keys[i],a=keys[i-1];if(f>b[0])continue;
    const q=clamp((f-a[0])/(b[0]-a[0]));
    return a.slice(1).map((v,j)=>v+(b[j+1]-v)*q);
  }
  return keys[keys.length-1].slice(1);
}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
function disk(x,y,s,col){
  for(let j=-s;j<=s;j++){let k=R(Math.sqrt(s*s-j*j));rect(x-k,y+j,2*k+1,1,col)}
}
function cord(p,q,w,col,dx=0,dy=0){
  const n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])));
  for(let i=0;i<=n;i++)disk(p[0]+(q[0]-p[0])*i/n+dx,p[1]+(q[1]-p[1])*i/n+dy,w,col);
}
const edge='#392039',seam='#9b3e2b',shade='#ed7826',yellow='#ffbb37',sun='#fff095',rim='#a3f5e7';
const umber='#672537',palm='#ffbb78',skin='#ffda92',blush='#ed8155';
function sleeve(S,E,W,far){
  const angle=Math.atan2(W[1]-E[1],W[0]-E[0]),a=Math.cos(angle),b=Math.sin(angle);
  const end=[W[0]-4*a,W[1]-4*b];
  if(S){
    cord(S,E,11,edge);cord(S,E,9,shade);cord(S,E,7,yellow,1,-1);
    cord(S,E,3,'#ffda48',3,-3);disk(S[0]+3,S[1]-7,2,sun);
  }
  if(far&&!S)disk(E[0],E[1],9,shade);
  cord(E,end,10,edge);cord(E,end,8,shade);cord(E,end,6,far?'#ffac2c':yellow,0,-2);
  cord(E,end,3,far?yellow:'#ffdc4b',0,-5);
  cord([E[0]+2,E[1]],end,1,sun,1,-7);
  // Inverse sample the cuff so there are no cracks during wrist rotation.
  for(let u=-12;u<=12;u++)for(let v=-12;v<=12;v++){
    const i=R(u*a+v*b),j=R(-u*b+v*a);
    if(i< -8||i>1||Math.abs(j)>8)continue;
    const col=i===-8||i===1||Math.abs(j)===8?edge:j< -5?rim:j===-5?sun:j>4?shade:i===-5||i===-2?'#f29424':'#ffce3e';
    rect(W[0]+u,W[1]+v,1,1,col);
  }
}
function wipeHand(w,open){
  const [x,y]=w;
  function b(i,j,k,l,h){rect(x+i,y+j,k,l,h)}
  const k=R(3*open);
  b(0,-6,14,13,umber);b(4,-8,13+k,13,umber);b(11,-7,8+k,10,umber);b(17+k,-5,4,6,umber);b(5,5,8,3,umber);
  b(1,-5,12,10,blush);b(2,-5,13,9,palm);b(5,-7,11+k,8,skin);b(8,-6,10+k,6,skin);b(13,-4,7+k,4,skin);
  b(4,-3,11+k,5,skin);b(6,4,6,2,palm);b(10,1,4+k,2,blush);b(14,-3,5+k,1,blush);b(6,-7,7,1,'#fff5bc');b(16+k,-5,2,1,'#fff4af');
}
function handlePose(f){
  // Seat on the two supports until the grip has finished closing.
  const [x,y,angle]=track(f,[[0,148,125,-.28],[109,148,125,-.28],[111,149,119,-.28],[114,157,99,-.16],[116,159,84,.39],[118,152,77,1.02],[120,144,78,1.57],[123,145,91,1.73],[126,146,102,1.66],[128,146,103,1.65]]);
  return {x:R(x),y:R(y),angle};
}
function writingArm(f,rod,shoulder,front){
  const [x0,y0,ex,ey]=track(f,[[0,103,149,93,125],[86,103,149,93,125],[91,114,133,101,122],[96,129,109,108,116],[100,140,100,115,107],[103,146,108,116,110],[106,148,123,118,113],[109,148,125,118,113],[114,157,99,124,110],[116,159,84,125,104],[118,152,77,124,101],[120,144,78,122,104],[124,145,96,119,112],[128,146,103,119,114]]);
  const x=f<106?R(x0):rod.x,y=f<106?R(y0):rod.y;
  const E=[R(ex),R(ey)],W=[x-10,y-3];
  if(!front){
    // The far sleeve emerges from behind the pack strap. Keep the shoulder under the hoodie.
    cord(shoulder,E,12,edge);cord(shoulder,E,10,shade);
    cord(shoulder,E,7,'#fca82d',1,-2);cord(shoulder,E,4,'#ffd34b',2,-4);
    cord(shoulder,E,1,sun,3,-7);cord(shoulder,E,1,rim,5,-9);
    disk(E[0]-5,E[1]+3,2,seam);
  }
  if(front!==(f>=100))return;
  sleeve(null,E,W,true);
  disk(x-4,y-2,8,umber);disk(x+2,y-3,7,umber);disk(x-4,y-2,6,blush);disk(x+2,y-3,6,skin);
  if(f<100)fingers(x,y,-.28,0);
  return [x,y];
}
function fingers(x,y,angle,grip){
  // Three curling digits pass over the shaft. The pad and the far end of each finger stay behind it.
  const a=Math.cos(angle),b=Math.sin(angle);
  function at(u,v){return [x+a*u+b*v,y+b*u-a*v]}
  for(let i=2;i>=0;i--){
    const u=-2+i*4,v=2-5*grip+i*.65;
    const back=at(u-2,6-i*.55),tip=at(u+2-grip*2,v);
    cord(back,tip,3,umber);cord(back,tip,2,i===2?palm:skin);disk(tip[0],tip[1]+1,1,blush);
  }
  const base=[x-8,y-2],tip=[x-2,y+R(5-3*grip)];
  cord(base,tip,4,umber);cord(base,tip,3,palm);cord([x-8,y-3],[x-3,tip[1]-1],2,skin);rect(x-5,tip[1]-3,3,1,'#fff7c4');
}
function sweat(x,y,k){
  rect(x,y-3,1,3,'#fcf9be');rect(x-2,y+1,5,2,'#ce7350');rect(x-1,y,3,4,'#a95049');rect(x-1,y-1,3,4,'#81ccd8');rect(x-1,y-1,2,3,'#fffed6');if(k)rect(x+1,y-3,1,1,'#fff9bd');
}
function glyph(c,index){drawCharacter(c,{part:'glyph',x:0,y:0,s:1,color:'#592639',index})}
export async function mount(root,context){
  canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';root.appendChild(canvas);
  c=canvas.getContext('2d',{alpha:false});
}
export async function renderAt(context){
  const f=Math.min(128,Math.max(0,context.local_frame)),t=f/24;
  const frame={...context,local_frame:f},unit={unit:true};
  c.reset();c.imageSmoothingEnabled=false;c.save();c.scale(4,4);
  school(c,frame,unit);street(c,frame,unit);study(c,frame,{...unit,part:'room'});
  const lift=gate(f,107,119),watch=gate(f,86,106);
  douhao(c,frame,{...unit,x:269+3*Math.sin(t*2)-8*watch-24*gate(f,110,128),y:66+3*Math.sin(t*3)+10*watch+8*gate(f,114,128),look:-1,down:track(f,[[0,.4],[30,1],[52,-.15],[83,-.25],[102,1],[116,-.35],[128,.9]])[0],blink:1-gate(Math.abs(f-48),0,3),curl:2*Math.sin(t*4)-5*lift,lift});
  const [lean,dip]=track(f,[[0,0,0],[23,1,2],[41,2,1],[55,4,-1],[65,4,-1],[76,2,3],[86,1,4],[96,2,0],[107,6,3],[118,7,0],[128,7,3]]);
  const breath=R(Math.sin(t*5.2));
  const hx=71+R(lean),hy=52+R(dip)+breath,sx=63+R(lean*.74),sy=82+R(dip*.7)+breath;
  const rod=handlePose(f),S=[sx+27+R(7*watch),sy+11];
  writingArm(f,rod,S,false);
  rect(sx+40,sy+1,2,31-R(25*watch),rim);
  drawCharacter(c,{part:'shirt',x:sx,y:sy,s:1.8,t});
  // The locked face and the two sleeves share this moving collar.
  rect(hx+39,hy-17,2,30,rim);rect(hx+40,hy-8,1,13,'#ecf9cc');
  const blink=track(f,[[0,.21],[9,.21],[18,.45],[23,.44],[28,.83],[32,.38],[42,.34],[47,1],[51,.25],[68,.38],[74,1],[83,1],[89,.15],[99,0],[128,0]])[0];
  const look=track(f,[[0,.24],[32,.45],[40,1],[87,1],[90,.06],[96,.16],[104,.68],[113,.89],[122,.39],[128,.41]])[0];
  const down=(f<35||f>=88&&f<114||f>=121) ? .93 : .15;
  drawCharacter(c,{part:'head',x:hx,y:hy,s:2,look,down,blink,emotion:f<89?'pant':f<100?'calm':f<114?'happy':'focus',t});
  if(f<81)sweat(hx-14,hy-2+R(gate(f,8,77)*7),true);
  if(f>24&&f<90)sweat(hx+34,hy+15+R(gate(f,26,82)*7),false);
  study(c,frame,{...unit,part:'desk'});paper(c,frame,unit);
  const [ex,ey,wx,wy]=track(f,[[0,46,132,75,136],[58,46,132,75,136],[62,41,131,69,130],[66,29,119,54,108],[69,24,94,51,82],[72,35,74,62,59],[75,47,66,72,50],[77,47,66,72,50],[81,34,68,58,51],[85,24,73,62,64],[89,22,83,42,64],[94,25,110,52,99],[98,36,126,63,126],[103,47,132,76,136],[128,48,132,77,136]]).map(R);
  const contact=1-gate(f,59,70)+gate(f,95,103);
  if(contact>0){c.save();c.globalAlpha=.38*contact;rect(ex-17,140,wx-ex+30,4,'#643039');rect(wx-9,141,27,2,'#643039');c.restore()}
  sleeve([sx-15,sy+14],[ex,ey],[wx,wy],false);wipeHand([wx,wy],gate(f,65,75)-gate(f,85,94));
  const hand=writingArm(f,rod,S,true);
  if(f<116){c.save();c.globalAlpha=.46*(1-gate(f,109,116));rect(105,137,57,2,'#7e3736');rect(111,135,36,3,'#873837');c.restore()}
  study(c,frame,{...unit,part:'rest'});
  brush(c,frame,{...unit,...rod,glyph,shine:gate(f,113,127)});
  if(f<112)study(c,frame,{...unit,part:'lip'});
  if(hand)fingers(...hand,rod.angle,gate(f,104,109));
  c.restore();
  // Continuous push along the writing hand, resampling this same attached surface.
  const push=gate(f,4.56*24,128);
  if(push>0){const z=1+.112*push;c.drawImage(canvas,510*(1-1/z),340*(1-1/z),1280/z,720/z,0,0,1280,720)}
}
export async function dispose(){if(canvas){canvas.remove();canvas.width=0;canvas.height=0}canvas=null;c=null}
