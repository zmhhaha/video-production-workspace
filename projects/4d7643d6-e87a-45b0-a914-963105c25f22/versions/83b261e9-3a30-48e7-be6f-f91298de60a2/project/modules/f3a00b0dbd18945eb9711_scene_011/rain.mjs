import {pixels,R,seed} from './poses.mjs';
const sea='#2666a3',blue='#38b7ed',sky='#78e5ff',ice='#b5fcff',white='#fafff6';
// Only fine taps remain in flight at frame 1864. The count's large crowns finished by 1754.
function airborne(brush,drop){
  const {x,y,age,id}=drop;
  const {r,oval,line}=brush;
  const speed=14+seed(id*33)*7;
  const v=R(y+age*speed);if(v<0)return;
  const slope=.166+.057*seed(id*27),u=R(x+(v-y)*slope);
  const len=R(13+seed(id+905)*14),l=R(len*slope);
  if(id%4===1){
    line(u-l,v-len,u,v-1,1,ice);r(u-1,v-5,2,5,sky);r(u,v-4,1,3,white);return;
  }
  line(u-l-1,v-len,u-1,v-3,2,'#49c4fbad');line(u-l,v-len+3,u,v-1,1,white);
  if(id%3){oval(u,v-3,2,3,sea);oval(u,v-3,1,2,sky);r(u,v-5,1,3,white)}
  else {r(u-1,v-5,2,5,ice);r(u,v-3,1,3,white)}
}
function tap(brush,drop){
  const {x,y,id,age:n}=drop;
  if(n>=6)return;
  const {r,line,oval}=brush;
  const t=n/6,q=t*(1-t)*4,thin=id%4===1;
  if(n<4){
    const w=(thin?2:3)+n;oval(x,y,w,1,'#4399c5');r(x-w+1,y-1,2*w-1,1,white);
    if(n===0)r(x-1,y-5,2,4,ice);
  }
  for(let s of [-1,1]){
    const k=seed(id*421+3*s),high=s===(id%3===1?-1:1);
    const u=R(x+s*(2+t*(7+6*k))),v=R(y-2-q*(high?7+k*6:3+k*4));
    if(n<=(high?2:1))line(x+s*2,y-1,u,v,thin?1:2,sky);
    if(n<5||high){r(u,v,2,3,blue);r(u,v,2,2,white)}
    if(n>0&&n<5&&k>.3)r(u+3*s,v-2,1,2,ice);
  }
  if(n>0&&n<=3&&!thin){
    r(x+1,y-2-n*2,2,4-n,sky);r(x+1,y-3-n*2,2,2,white);
    if(id%2===0)r(x-3,y-3-n*2,1,2,ice);
  }
}
export function shower(c,rain){
  const brush=pixels(c);
  for(const d of rain)if(d.age>=0&&!d.large)tap(brush,d);
  for(const d of rain)if(d.age<0)airborne(brush,d);
}
