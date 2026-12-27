import {R,mix,gate,key,pixels} from './poses.mjs';
const edge='#392039',shade='#ac422e',orange='#ed7826',sun='#ffbb37',lemon='#ffe064',light='#fff095';
// Near sleeve in front of the blue strap. Keep the other shoulder behind the coat.
function forearm(c,A,W){
  const {oval,line,r}=pixels(c),[ax,ay]=A,[wx,wy]=W;
  const d=Math.hypot(wx-ax,wy-ay),u=(wx-ax)/d,v=(wy-ay)/d;
  const a=(61*61-57*57+d*d)/(2*d),b=Math.sqrt(Math.max(0,61*61-a*a));
  const ex=R(ax+u*a-v*b),ey=R(ay+v*a+u*b);
  const elbow=[ex,ey];
  function stroke([x,y],[p,q],ra,rb,col,dy=0){
    const n=R(Math.hypot(q-y,p-x));
    for(let i=0;i<=n;i+=2){const t=i/n,k=mix(ra,rb,t);oval(mix(x,p,t),mix(y,q,t)+dy,k,k,col)}
  }
  for(const [dk,dy,col] of [[0,0,edge],[-3,0,shade],[-5,-2,orange],[-9,-6,sun],[-15,-13,lemon]]){
    stroke(A,elbow,24+dk,20+dk,col,dy);stroke(elbow,W,20+dk,16+dk,col,dy);
  }
  line(ax-10,ay-17,ax+6,ay-20,3,light);line(ex-13,ey+2,ex-4,ey-3,3,orange);
  line(ex-1,ey-2,ex+6,ey-10,3,orange);r(ex+4,ey-13,7,3,light);
  const rot=Math.atan2(wy-ey,wx-ex);
  c.save();c.translate(wx,wy);c.rotate(rot);
  r(-12,-17,15,34,edge);r(-10,-15,11,30,shade);r(-10,-15,11,25,orange);r(-10,-15,10,17,sun);r(-10,-15,10,4,light);
  for(let j=-8;j<13;j+=5){r(-10,j,10,2,'#e78527');r(-10,j-1,10,1,lemon)}
  c.restore();
}
// Fold the three smaller digits under the index. The wrist is shared with the cuff.
function pointer(c,x,y,angle,reach){
  const {patch,r,oval}=pixels(c);
  const k='#582439',s='#ffbb78',d='#eb7b52',h='#ffda92',w='#fff6bc';
  c.save();c.translate(x,y);c.rotate(angle);c.scale(1.5,1.5);
  const end=R(18+16*reach),j=R(5*(1-reach));
  patch(k,-3,-7,11,15,4,-9,13,18,8,-5,12,14,10,6,7,5);
  patch(d,-2,-6,12,13,4,-8,11,16,8,-4,11,12,11,6,5,4);
  patch(s,-2,-6,14,10,4,-8,12,12,9,-5,9,11);
  for(let i=0;i<3;i++){
    const px=19-i*2,py=1+i*4;
    oval(px,py,4,3,k);oval(px,py,3,2,d);r(px-2,py-2,5,2,h);r(px,py-2,2,1,w);
  }
  r(12,-10+j,end-12,7,k);oval(end,-7+j,3,3,k);
  r(10,-9+j,end-10,5,s);oval(end,-7+j,2,2,s);
  r(10,-9+j,end-9,3,h);r(13,-9+j,end-13,1,w);r(end-3,-8+j,5,2,w);
  r(17,-5+j,end-17,1,d);r(end-9,-7+j,1,2,d);
  patch(h,-1,-6,7,4,5,-8,9,7,3,-4,6,4);
  patch(w,4,-8,6,2,0,-6,6,1);
  patch('#a44242',11,-2,7,1,10,-1,2,4,12,3,6,2,17,1,2,3);
  patch(s,6,-1,10,3,8,1,9,2);patch(h,9,-2,7,3,14,0,3,2);r(14,-2,2,2,w);
  c.restore();
}
export function nearBoy(c,frame,drawCharacter){
  const f=frame.local_frame,t=frame.global_frame/24,pass=gate(f,150,167);
  const [x,y]=key(f,[[112,31,62],[117,34,60],[127,52,69],[133,53,70],[144,58,71],[153,56,72],[167,57,71]]).map(R);
  const shoulder=[x-37,y+63],s=3;
  const [wx,wy,rotation]=key(f,[[112,59,202,-.4],[125,73,197,-.52],[131,76,191,-.49],[136,96,166,-.34],[142,127,145,-.12],[146,129,146,-.11],[151,128,145,-.11],[158,126,144,-.12]]);
  const blink=gate(f,117,119)*(1-gate(f,119,121));
  c.save();c.translate(-R(216*pass),R(46*pass));
  drawCharacter(c,{part:'shirt',x:x-12,y:y+48,s});
  drawCharacter(c,{part:'head',x,y,s,t,look:.57+.43*gate(f,114,123),down:.12+.88*gate(f,115,123),blink,emotion:f<120?'wow':'focus'});
  forearm(c,shoulder,[R(wx),R(wy)]);pointer(c,R(wx),R(wy),rotation,gate(f,132,141));
  c.restore();
}
