import {R,gate,key,mix,pixels} from './pixel.mjs';
// Track the actual end block of the archived tuft on its inverse-sampled grid.
function terminal(angle){
  const a=Math.cos(angle),b=Math.sin(angle);let best=0,X=0,Y=0;
  for(let j=30;j<=35;j++)for(let i=-5;i<=15;i++){
    const u=R(a*i+b*j),k=R(b*i-a*j)+1;
    if(u<=34&&u>best&&Math.abs(k)<=(u===34?0:1)){best=u;X=i+.5;Y=j+.85}
  }
  return [X,Y];
}
export function pose(f,g,{px,py,axis},pitch){
  const [hx,hy,nod]=key(f,[[0,47,54,.02],[6,47,54,.02],[19,53,60,.12],[35,55,62,.135]]);
  const x=R(hx),y=R(hy),blink=Math.max(0,1-Math.abs(f-7)/2.1);
  const face={x,y,t:g/24,look:1,down:.68+.32*gate(f,3,11),blink,emotion:f<16?'happy':'calm'};
  const take=gate(f,27,54),lift=gate(f,112,129);
  const angle=mix(1.3+.075*gate(f,7,24),Math.acos((px-axis+3.5)/37.4),take)-.19*lift;
  const [u,v]=terminal(angle);
  const tipX=mix(115.35,px,take)+14*lift;
  const tipY=mix(154.85+(pitch-1)*36.8-3*gate(f,6,24),py,take)-44*lift-2*Math.sin(lift*Math.PI);
  const gx=mix(106+2*gate(f,6,25),tipX-u*1.1,take);
  const length=1.1+(py-191)*take*(1-lift)/v;
  const gy=mix(118+(pitch-1)*36.8-3*gate(f,6,24),tipY-v*length,take);
  const w=[R(gx)-10,R(gy)+6],reach=gate(f,47,82);
  const a=[81+R((w[0]-116)*reach),104];
  const dx=w[0]-a[0],dy=w[1]-a[1],d=Math.hypot(dx,dy);
  const h=Math.sqrt(Math.max(0,30*30-d*d/4));
  const b=[R(mix(a[0]+dx/2-dy*h/d,w[0]-19,reach)),R(mix(a[1]+dy/2+dx*h/d,w[1]-25,reach))];
  if(reach>0){a[0]=R(mix(a[0],b[0]-14,reach));a[1]=R(mix(104,b[1]-26,reach))}
  return {x,y,nod,face,gx,gy,angle,a,b,w,tipX,tipY,length};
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
  oval(b[0]-5,b[1]+11,17,3,'#7a2b3b4f');fabric(c,[b,w],12);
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
export function freeHand(c){
  const {oval,line,r,patch}=pixels(c);
  oval(48,141,40,5,'#88313666');fabric(c,[[21,111],[17,132],[26,135],[52,136]],14);
  line(25,123,29,119,2,'#e67b29');line(25,124,32,123,1,'#ffdf5b');
  c.save();c.translate(52,136);
  patch(plum,-6,-11,11,23,-4,-13,9,26);patch('#e46127',-4,-10,8,20,-2,-11,5,22);
  patch(gold,-3,-10,5,16,-2,-11,4,2);r(-1,-10,1,17,light);
  oval(15,1,14,9,'#612735');oval(15,1,12,7,'#ee8254');oval(14,-1,12,6,'#ffbb78');
  patch('#ffda92',6,-5,15,3,9,-6,9,2,15,-4,10,4);r(12,-6,6,1,'#fff8ba');
  for(let i=0;i<3;i++){let x=13+i*5,y=3-i;line(x,y,x+1,y+4,1,'#b55045');r(x+2,y+1,2,2,'#ffda92')}
  c.restore();
}
