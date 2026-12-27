import {pixels,seed,R,gate} from './poses.mjs';
import {clay} from './track.mjs';
import {absorb,contacts} from './soak.mjs';
import {dampCorner} from './zinc.mjs';

function shadeTrack(c){
  const {r}=pixels(c),x=223,y=68;
  for(let j=48;j<84;j++){
    const d=(j-y)/16;if(Math.abs(d)>=1)continue;
    const w=42*Math.sqrt(1-d*d),a=R(x-w),b=Math.min(258,R(x+w));
    if(a>=b)continue;
    function strip(l,h,col){
      const start=Math.max(l,184),end=Math.min(b,h);if(start>=end)return;
      if(j<65&&end>219&&start<221){if(start<219)r(start,j,219-start,1,col);if(end>221)r(221,j,end-start,1,col)}
      else r(start,j,end-start,1,col);
    }
    strip(a-4,a,'#2559bb2e');strip(a,a+5,'#1859bb46');strip(a+5,b,'#173aaa5c');
  }
  r(205,71,1,4,'#f4eddfbc');r(203,71,6,1,'#fff7e6bd');
}
function lane(c,plate,g){
  plate.reset();plate.imageSmoothingEnabled=false;
  clay(plate);absorb(plate,contacts(g-1687));
  c.save();c.translate(205.5,71.5);c.scale(1/22,1/22);c.translate(-70,-42);
  c.drawImage(plate.canvas,0,0);c.restore();
}
function nearby(c){
  const {r,patch}=pixels(c);
  r(110,84,150,22,'#4b9c99');r(133,85,103,9,'#95c6a9');
  for(let j=0;j<21;j++){
    const w=8+R(j*.85),x=191-R(j*.82);
    r(x-w,84+j,2*w,1,'#edba75');r(x-w+2,84+j,w,1,'#ffdc93');
    if(j%6<2)r(x,84+j,1,1,'#fff5be');
  }
  for(let i=0;i<13;i++){
    const x=i<7?95+i*12:206+(i-7)*12,y=84+R(seed(i)*5);
    patch(i%3?'#25767b':'#32877b',x,y,14,14,x+3,y-3,8,3,x-2,y+3,16,6);
    patch(i%3?'#5cb473':'#66a95e',x+2,y,7,5,x+5,y-2,5,4,x+8,y+2,5,3);
    r(x+5,y-2,5,1,'#dbdf71');
  }
  for(const [x,y,col] of [[120,94,'#2d7584'],[151,92,'#b05b3a'],[204,96,'#327c88'],[242,92,'#256779']]){
    for(let j=0;j<7;j++){r(x-j,y+j,29+2*j,1,col);if(j<5)r(x+5-j,y+j,10,1,'#ffeba549')}
    r(x-7,y+7,43,2,'#264361');r(x-7,y+6,43,1,'#72c5ac');r(x-2,y+8,34,12,'#ba8654');
  }
}
// A level reflection confined to the damp sheet. Nothing rises from the metal.
function reflection(c,f){
  const {r}=pixels(c);
  const n=gate(f,77,88)*(1-gate(f,91,103));
  if(n<=0)return;
  c.save();c.globalAlpha=n;
  const x=R(184+gate(f,78,101)*7);
  r(x-3,50,8,1,'#7edaf0');r(x-1,50,4,1,'#f6ffed');r(x+3,51,2,1,'#bafaff');
  r(186,52,2,1,'#a7f3fb');r(193,52,2,1,'#fffedd');c.restore();
}
export function outside(c,frame,bend,school,bead){
  const g=frame.global_frame,f=frame.local_frame;
  const {r}=pixels(c);
  const parallax=R(24*gate(f,201,248))/4;
  c.save();c.translate(-22,3+parallax);c.scale(1.25,1);
  school(c,{...frame,local_frame:g-183},{unit:true});
  nearby(c);shadeTrack(c);lane(c,bend,Math.min(2135,g));
  for(let j=0;j<11;j++){
    const w=16+R(.7*j);r(175,44+j,w,1,'#2154ac43');r(183+R(.6*j),44+j,5,1,'#3874b06e');
    if(j>1)r(179+R(.5*j),44+j,13,1,'#24588d99');
  }
  c.save();c.translate(30,-90);dampCorner(c);c.restore();
  r(186,51,3,1,'#85d2e3');r(192,52,4,1,'#bceced');r(189,53,1,1,'#305278');r(191,53,1,1,'#305278');
  reflection(c,f);
  bead(c,{...frame,local_frame:g-183},{x:219.5,y:15,unit:true});
  c.restore();
}
