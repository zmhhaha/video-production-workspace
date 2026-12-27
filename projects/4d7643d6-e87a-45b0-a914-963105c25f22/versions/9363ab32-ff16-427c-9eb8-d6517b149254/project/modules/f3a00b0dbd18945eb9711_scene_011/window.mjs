import {pixels,seed,R} from './poses.mjs';
import {clay} from './track.mjs';
import {absorb,contacts} from './soak.mjs';
import {dampCorner} from './zinc.mjs';
import {shower} from './rain.mjs';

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
// Return the insert to its tangent. Continue even the four drops in flight across the cut.
function lane(c,plate,g){
  plate.reset();plate.imageSmoothingEnabled=false;
  clay(plate);const rain=contacts(g-1687);absorb(plate,rain);shower(plate,rain);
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
function showerBand(c,g){
  const {r,oval,line}=pixels(c);
  for(let i=0;i<29;i++){
    const track=i>=16,L=19+(i*13)%8;
    const age=(g+37*i)%L;
    const x=R((track?203:183)+seed(15+i*21)*(track?11:12)),y=track?71+R(3*seed(31*i)):47+R(5*seed(i+29));
    const a=track?14:9;
    if(age<14){
      const t=(age+1)/15,v=R(a+(y-a)*t*(.72+.28*t)),u=R(x+(v-y)*.12);
      r(u-1,v-3,1,4,'#2975da9c');r(u,v-3,1,4,'#acf6ff');r(u,v-1,1,1,'#fcfff9');
    }else if(age<19){
      const n=age-14;
      if(track){if(n<2)r(x,y-1,1,1,'#e1fbff');continue}
      const h=[1,3,5,3,1][n],w=1+R(n*.65);
      oval(x,y,2,1,'#357ead');line(x,y-1,x-w,y-h,1,'#efffff');line(x,y-1,x+w,y-h+1,1,'#c1ffff');
      if(n===2)r(x-w-1,y-h-2,1,2,'#ffffff');
    }
  }
}
export function outside(c,frame,bend,school,bead){
  const g=frame.start_frame+frame.local_frame;
  const {r}=pixels(c);
  c.save();c.translate(-22,3);c.scale(1.25,1);
  school(c,{...frame,local_frame:g-183},{unit:true});
  nearby(c);shadeTrack(c);lane(c,bend,g);
  // Cool reflected sky is limited to the shoulder of the roof, beneath the lens.
  for(let j=0;j<11;j++){
    const w=16+R(.7*j);r(175,44+j,w,1,'#2154ac43');r(183+R(.6*j),44+j,5,1,'#3874b06e');
  }
  c.save();c.translate(30,-90);dampCorner(c);c.restore();
  showerBand(c,g);
  bead(c,{...frame,local_frame:g-183},{x:219.5,y:15,unit:true});
  c.restore();
}
