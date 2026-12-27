import {R,gate,key,pixels} from './pixel.mjs';

export function listener(f,g){
  const [x,y]=key(f,[[0,45,59],[9,47,60],[21,49,57],[37,48,58],[61,49,57],[76,49,60],[82,49,58],[89,49,60],[104,48,58],[123,49,57],[136,49,60],[141,49,58],[146,49,60],[155,48,58],[163,47,61],[174,46,58],[184,48,56]]).map(R);
  const [gx,gy,angle]=key(f,[[0,144,98,.7],[6,144,98,.7],[21,123,90,1.12],[34,116,94,1.30],[46,116,95,1.30],[79,115,94,1.31],[110,116,95,1.29],[134,115,94,1.31],[161,116,96,1.28],[184,116,94,1.3]]);
  const look=.32+.67*gate(f,3,11)-.63*gate(f,172,180);
  const down=-.8+1.5*gate(f,2,9)-.8*gate(f,11,21)+.9*gate(f,62,71)-.9*gate(f,94,100)+.42*gate(f,127,132)-1.15*gate(f,171,181);
  const blink=Math.max(0,1-Math.abs(f-29)/2.3,1-Math.abs(f-102)/2.2,gate(f,156,159)-gate(f,164,168));
  const emotion=f>=13&&f<179?'happy':'calm';
  const face={x,y,t:g/24,look,down,blink,emotion};
  const a=[81,104],w=[R(gx)-10,R(gy)+6],dx=w[0]-a[0],dy=w[1]-a[1],d=Math.hypot(dx,dy);
  const h=Math.sqrt(Math.max(0,30*30-d*d/4));
  const b=[R(a[0]+dx/2-dy*h/d),R(a[1]+dy/2+dx*h/d)];
  return {x,y,face,gx:R(gx),gy:R(gy),angle,a,b,w,relax:R(9*gate(f,5,28))};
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
export function nearSleeve(c,p){
  const {oval,r,patch,line}=pixels(c),lift=p.relax;
  oval(48,141,40,5,'#88313666');
  fabric(c,[[21,111],[17,132],[26,135],[52,127+lift]],14);
  line(25,123,29,119,2,'#e67b29');line(25,124,32,123,1,'#ffdf5b');
  c.save();c.translate(52,127+lift);
  patch(plum,-6,-11,11,23,-4,-13,9,26);patch('#e46127',-4,-10,8,20,-2,-11,5,22);
  patch(gold,-3,-10,5,16,-2,-11,4,2);r(-1,-10,1,17,light);
  oval(15,1,14,9,'#612735');oval(15,1,12,7,'#ee8254');oval(14,-1,12,6,'#ffbb78');
  patch('#ffda92',6,-5,15,3,9,-6,9,2,15,-4,10,4);r(12,-6,6,1,'#fff8ba');
  for(let i=0;i<3;i++){let x=13+i*5,y=3-i;line(x,y,x+1,y+4,1,'#b55045');r(x+2,y+1,2,2,'#ffda92')}
  c.restore();
}
