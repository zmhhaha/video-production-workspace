import {R,gate,key,pixels} from './pixel.mjs';

export function listener(f,g,read){
  // A short inhale, an unhurried shut-eye smile, then the gaze leads the bow.
  const [x,y,nod]=key(f,[[0,48,56,0],[31,48,56,0],[49,50,56,0],[66,46,50,-.065],[78,45,51,-.05],[89,47,53,-.03],[112,49,55,0],[134,49,55,0],[142,49,55,0],[154,57,64,.15],[166,59,65,.16]]);
  // The wrist moves out before the cap could touch the forward-tilted hair.
  const [gx,gy,angle]=key(f,[[0,116,94,1.30],[22,117,94,1.30],[46,121,91,1.28],[69,120,86,1.26],[88,121,89,1.25],[104,121,85,1.29],[129,122,87,1.29],[140,123,87,1.31],[154,132,89,1.39],[164,132,93,1.37],[192,131,113,1.37]]);
  const look=.36+.58*gate(f,22,42)-.23*gate(f,142,150);
  const down=-.83+.88*gate(f,24,41)+.95*gate(f,142,146);
  const wind=key(f,[[0,0],[53,0],[64,1],[71,.58],[78,.94],[87,.4],[95,.58],[108,.11],[124,0]])[0];
  const blink=Math.max(0,1-Math.abs(f-19)/2.4,gate(f,56,64)-gate(f,85,95),1-Math.abs(f-145)/2.5);
  const face={x:R(x),y:R(y),t:g/24,look,down,blink,emotion:'calm'};
  const a=[81,104],w=[R(gx)-10,R(gy)+6],dx=w[0]-a[0],dy=w[1]-a[1],d=Math.hypot(dx,dy);
  const h=Math.sqrt(Math.max(0,30*30-d*d/4));
  const b=[R(a[0]+dx/2-dy*h/d),R(a[1]+dy/2+dx*h/d)];
  return {x:R(x),y:R(y),face,gx:R(gx),gy:R(gy),angle,a,b,w,wind,nod,read};
}
// Re-expose a little of the lit forehead under the original, rising locks.
export function fringe(c,p,head){
  const lift=R(8*p.wind);if(!lift)return;
  const X=i=>R(p.x+(i-20)*2.2),Y=j=>R(p.y+(j-18)*2.2);
  const {r,line}=pixels(c);
  for(const [i,k,b,d] of [[13,19,16,.55],[19,25,15,.9],[25,30,15,1],[30,33,16,1.15],[33,38,15,.8]]){
    const n=R(lift*d),x=X(i),w=X(k)-x,y=Y(b);
    r(x,y-n-1,w,n+1,i<19?'#ffbb78':'#ffda92');
    r(x,y-n-1,w,3,'#ee8254');
    c.save();c.beginPath();c.rect(x,Y(7),w,y-n-Y(7));c.clip();c.translate(0,-n);head();c.restore();
  }
  // Backlit tips are attached to the lit edge of the crown.
  for(let i=0;i<3;i++){
    const u=X(35-i*4),v=Y(2)-i;
    const n=R(lift*(i===1?1.45:1));
    for(let j=0;j<n;j++){
      const x=u-R(j*j/(n+.1)*1.38),w=R(9-6*j/n);
      r(x,v-j,w,1,'#332438');r(x+w-3,v-j,2,1,'#bc6647');r(x+w-1,v-j,1,1,'#fff6ac');
    }
  }
  if(lift>=5){line(X(32)-lift,Y(1)-lift,X(33)-4,Y(1)-lift+1,1,'#a7f5ff')}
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
  const {oval,r,patch,line}=pixels(c),t=p.read;
  const wx=52+R(32*t),wy=136+R(24*t);
  oval(wx-4,wy+5,40,5,'#88313666');
  fabric(c,[[21,111],[17+14*t,132+12*t],[26+20*t,135+14*t],[wx,wy]],14);
  line(25+15*t,123+14*t,29+15*t,119+14*t,2,'#e67b29');line(25+15*t,124+14*t,32+15*t,123+14*t,1,'#ffdf5b');
  c.save();c.translate(wx,wy);
  patch(plum,-6,-11,11,23,-4,-13,9,26);patch('#e46127',-4,-10,8,20,-2,-11,5,22);
  patch(gold,-3,-10,5,16,-2,-11,4,2);r(-1,-10,1,17,light);
  oval(15,1,14,9,'#612735');oval(15,1,12,7,'#ee8254');oval(14,-1,12,6,'#ffbb78');
  patch('#ffda92',6,-5,15,3,9,-6,9,2,15,-4,10,4);r(12,-6,6,1,'#fff8ba');
  for(let i=0;i<3;i++){let x=13+i*5,y=3-i;line(x,y,x+1,y+4,1,'#b55045');r(x+2,y+1,2,2,'#ffda92')}
  c.restore();
}
