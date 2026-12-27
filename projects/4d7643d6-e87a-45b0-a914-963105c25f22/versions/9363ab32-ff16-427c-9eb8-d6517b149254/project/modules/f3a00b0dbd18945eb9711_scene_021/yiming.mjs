import {R,gate,key,mix,pixels} from './pixel.mjs';

export function pose(f,g){
  const [x,y,nod]=key(f,[[0,59,65,.16],[56,59,65,.16],[88,59,65,.16],[89,56,64,.13],[92,56,64,.13],[100,49,53,-.055],[109,50,56,0],[122,52,58,.04],[134,51,56,0],[143,49,54,-.035],[148,49,58,.035],[153,48,54,-.03],[160,49,55,0],[168,47,51,-.095],[181,50,55,.035],[198,47,54,.02]]);
  const [gx,gy,angle]=key(f,[[0,131,113,1.37],[19,129,110,1.35],[52,130,108,1.34],[69,131,109,1.35],[88,129,102,1.34],[89,120,95,1.32],[103,119,90,1.31],[124,117,93,1.32],[142,119,92,1.34],[150,118,94,1.32],[171,117,91,1.31],[182,111,95,1.35],[195,106,115,1.31],[200,106,118,1.30]]);
  const [look,down]=key(f,[[0,.71,1],[91,.71,1],[97,1,-.25],[109,1,-.2],[114,.97,.81],[128,1,.69],[134,1,-.12],[157,1,-.12],[162,.84,-.95],[170,.84,-.95],[177,1,.68]]);
  const blink=Math.max(0,1-Math.abs(f-94)/2.3,gate(f,143,146)-gate(f,149,152),1-Math.abs(f-160)/1.9);
  let emotion='calm';
  if(f>=89&&f<103)emotion='wow';
  if(f>=106&&f<110||f>=116&&f<121||f>=126&&f<136||f>=142&&f<156||f>=163&&f<169||f>=175)emotion='happy';
  const face={x:R(x),y:R(y),t:g/24,look,down,blink,emotion};
  const a=[81,104],w=[R(gx)-10,R(gy)+6],dx=w[0]-a[0],dy=w[1]-a[1],d=Math.hypot(dx,dy);
  const h=Math.sqrt(Math.max(0,30*30-d*d/4));
  const b=[R(a[0]+dx/2-dy*h/d),R(a[1]+dy/2+dx*h/d)];
  return {x:R(x),y:R(y),face,gx:R(gx),gy:R(gy),angle,a,b,w,nod};
}
const plum='#392039',orange='#ed7826',gold='#ffbb37',lemon='#ffe05b',light='#fff095';
function fabric(c,points,size){
  const {tube}=pixels(c);
  tube(points,size,plum);tube(points,size-2,'#bb492d');tube(points,size-3,orange,0,-1);
  tube(points,size-5,gold,0,-3);tube(points,size-8,lemon,0,-6);tube(points,1,light,0,3-size);
}
export function arm(c,p,front){
  const {a,b,w}=p;
  if(!front){fabric(c,[a,b],13);return}
  const {r,line,oval}=pixels(c);
  oval(b[0]-5,b[1]+11,17,3,'#7a2b3b4f');
  fabric(c,[b,w],12);
  line(b[0]-5,b[1]+5,b[0]+2,b[1]+5,2,'#db652b');
  const dx=(w[0]-b[0])/30,dy=(w[1]-b[1])/30;
  for(const [l,d,col] of [[4,4,plum],[7,3,'#e46127'],[6,2,gold],[11,2,'#f18d22']]){
    const u=w[0]-l*dx,v=w[1]-l*dy;line(u+8*dy,v-8*dx,u-8*dy,v+8*dx,d,col);
  }
  r(w[0]-7,w[1]-4,3,2,light);
}
export function palm(c,p){
  c.save();c.translate(p.gx,p.gy);const {oval,patch}=pixels(c);
  oval(-3,1,12,11,plum);oval(-3,0,10,9,'#d76046');oval(-5,-1,9,8,'#ffac71');
  patch('#682638',-9,-10,13,5,-7,-12,9,3,5,-6,5,12);
  patch('#ffda92',-8,-9,12,5,-6,-10,7,4);c.restore();
}
export function fingers(c,p){
  const {r,patch,tube}=pixels(c);c.save();c.translate(p.gx,p.gy);
  for(const [x,y,w] of [[4,4,6],[3,-1,8],[2,-6,9]]){
    r(x-1,y-2,w+2,7,'#612735');r(x-2,y-1,w+3,5,'#612735');r(x,y-1,w,5,'#ec8353');r(x-1,y,w,3,'#ffbb78');r(x,y-1,w-1,2,'#ffe6ad');
  }
  const thumb=[[-10,1],[-6,-2],[-2,-1],[1,2]];
  tube(thumb,5,'#612735');tube(thumb,4,'#ee8254');tube(thumb,3,'#ffbb78',0,-1);
  patch('#ffda92',-10,-4,8,3,-5,-3,5,3,-2,0,5,3);patch('#fff8ba',-8,-5,4,1,-1,0,3,1);
  c.restore();
}
function cuff(c,wx,wy,t){
  const {r,patch}=pixels(c);c.save();c.translate(wx,wy);c.rotate(-.86*t);
  patch(plum,-6,-11,11,23,-4,-13,9,26);patch('#e46127',-4,-10,8,20,-2,-11,5,22);
  patch(gold,-3,-10,5,16,-2,-11,4,2);r(-1,-10,1,17,light);c.restore();
}
function knuckles(c,wx,wy){
  const {r,oval,patch,line}=pixels(c);c.save();c.translate(wx,wy);
  oval(15,1,14,9,'#612735');oval(15,1,12,7,'#ee8254');oval(14,-1,12,6,'#ffbb78');
  patch('#ffda92',6,-5,15,3,9,-6,9,2,15,-4,10,4);r(12,-6,6,1,'#fff8ba');
  for(let i=0;i<3;i++){let x=13+i*5,y=3-i;line(x,y,x+1,y+4,1,'#b55045');r(x+2,y+1,2,2,'#ffda92')}
  c.restore();
}
function pointing(c,px,py,t,f){
  const {r,patch,oval,tube}=pixels(c);
  const edge='#612735',skin='#ffbb78',shade='#ee8254',sun='#ffda92';
  c.save();c.translate(px,py);
  const top=R(-5-13*t),i=R(8-12*t),flex=R(2*(gate(f,51,56)-gate(f,60,69)));
  const finger=[[i+1,-4],[i,top+5],[i,top]];
  const base=[[-9,11*t],[-4,3],[1,0]];
  const thumb=[[-6,5],[-10,-1],[-12,-4-flex]];
  for(const [col,s] of [[edge,0],[shade,1],[skin,2]]){
    tube(base,9-s,col);oval(1,-s,13-s,11-s,col);tube(thumb,5-s,col);tube(finger,4-(s>0?1:0),col,0,s===2?-1:0);
  }
  patch(sun,-7,-6,13,7,-4,1,8,3,-14,-6-flex,4,4,-11,-4,4,5);
  r(i-2,top-2,4,Math.max(3,-top+1),sun);r(i-1,top-3,3,2,'#fff6bd');
  patch('#ffe9af',i-2,top-1,5,4,i-1,top-2,3,2);r(i-2,top+3,4,1,'#f39764');
  for(let j=2;j>=0;j--){
    const x=3+j*5,y=-9+j*j+flex;
    oval(x,y+2,4,5,edge);oval(x,y+2,3,4,shade);oval(x,y,3,3,skin);r(x-2,y-2,4,2,sun);r(x-1,y-3,2,1,'#ffeeb7');
    r(x-3,y+5,6,3,skin);r(x-2,y+4,4,1,'#da784f');
  }
  r(-10,-1,2,4,'#e4734d');r(-9,3,3,1,'#e4734d');r(-5,8,7,1,'#ee8b54');
  c.restore();
}
export function freeHand(c,f,q){
  const {oval,line}=pixels(c);
  const near=f<89,read=near?1:1-gate(f,89,103),t=near?gate(f,4,10):1-gate(f,89,96);
  const u=52+R(32*read),v=136+R(24*read);
  const px=R(mix(u+15,near?q.ix+4:96,t)-6*Math.sin(Math.PI*t)),py=R(mix(v+1,near?q.iy+22:162,t));
  const wx=R(px-15+6*t),wy=R(py-1+13*t);
  const e=[17+14*read,132+12*read],b=[26+20*read,135+14*read];
  if(near){
    // The bottom of the paper insert is at actor y=242. Bring the elbow below this edge.
    e[1]=mix(144,282,t);
    b[0]=mix(46,wx-33,t);b[1]=mix(149,wy+43,t);
  }
  if(!near||!t)oval(wx-4,wy+5,40,5,'#88313666');
  const path=near&&t===1?[b,[wx,wy]]:[[21,111],e,b,[wx,wy]];
  fabric(c,path,14);
  line(25+15*read,123+14*read,29+15*read,119+14*read,2,'#e67b29');line(25+15*read,124+14*read,32+15*read,123+14*read,1,'#ffdf5b');
  if(t>0){pointing(c,px,py,t,f);cuff(c,wx,wy,t)}
  else {cuff(c,wx,wy,0);knuckles(c,wx,wy)}
}
