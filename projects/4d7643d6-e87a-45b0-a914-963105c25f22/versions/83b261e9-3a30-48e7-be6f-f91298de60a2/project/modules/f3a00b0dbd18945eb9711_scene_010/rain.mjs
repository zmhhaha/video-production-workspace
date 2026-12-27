import {pixels,R,seed} from './poses.mjs';
const sea='#2666a3',blue='#38b7ed',sky='#78e5ff',ice='#b5fcff',white='#fafff6';

function airborne(brush,drop){
  const {x,y,large,age,id}=drop;
  const {r,oval,line}=brush;
  const speed=large?[24,18,17][id]:14+seed(id*33)*7;
  const v=R(y+age*speed);if(v<0)return;
  const slope=.166+.057*seed(id*27),u=R(x+(v-y)*slope);
  if(large){
    line(u-9,v-45,u-3,v-11,3,'#64cefa92');
    line(u-6,v-36,u-2,v-8,3,'#79eeff');line(u-5,v-32,u-1,v-10,1,white);
    r(u-3,v-17,4,9,sea);oval(u,v-6,5,6,'#224c89');oval(u-1,v-9,4,6,sea);
    oval(u,v-7,4,5,blue);oval(u-1,v-10,3,4,sky);
    r(u-2,v-14,2,3,ice);r(u,v-12,2,6,white);r(u+2,v-9,1,2,ice);
    r(u-3,v-6,1,2,sky);r(u-2,v-3,5,1,ice);
  }else{
    const len=R(13+seed(id+905)*14),l=R(len*slope);
    if(id%4===1){
      line(u-l,v-len,u,v-1,1,ice);r(u-1,v-5,2,5,sky);r(u,v-4,1,3,white);return;
    }
    line(u-l-1,v-len,u-1,v-3,2,'#49c4fbad');line(u-l,v-len+3,u,v-1,1,white);
    if(id%3){oval(u,v-3,2,3,sea);oval(u,v-3,1,2,sky);r(u,v-5,1,3,white)}
    else {r(u-1,v-5,2,5,ice);r(u,v-3,1,3,white)}
  }
}

// A low foot pinned to the contact, then curved jets and a handful of free beads.
function burst(brush,drop){
  const {r,oval,line}=brush;
  const {id,x,y,age:n}=drop;
  if(n>11)return;
  const swell=[8,13,16,18,19,20,19,14,8][n];
  if(n<=7){
    const h=[4,5,5,4,3,2,1,1][n];
    oval(x,y,swell,h,'#287cb9');oval(x,y-1,swell-1,h-1,sky);
    r(x-swell+4,y-2,2*swell-8,2,white);
    if(n===0){line(x-3,y-15,x-1,y-4,3,ice);oval(x,y-4,5,5,sky);r(x-2,y-8,4,7,white)}
    if(n>2)r(x-swell+5,y+1,swell,1,ice);
  }
  if(n<6){
    const lift=[4,11,15,13,8,3][n];
    for(let side of [-1,1]){
      const reach=swell+3+side*(id-1);
      const high=side===(id===1?-1:1);
      const tip=y-lift+(high?-2:2);
      // Build a taper with a concave inner edge.
      for(let k=0;k<=reach;k++){
        const u=k/reach,X=x+k*side;
        const Y=R(y-(y-tip)*u**2.5);
        const w=R((2+4*Math.sin(u*3.14))*(1-.46*u));
        r(X,Y-w,1,w+2,blue);r(X,Y-w-1,1,w,sky);r(X,Y-w-1,1,2,white);
      }
      oval(x+side*reach,tip-2,2,2,sky);r(x+side*reach-1,tip-4,3,2,white);
    }
    if(n>0){
      const j=x+3-id*2;
      oval(j,y-3,5,lift*.46,blue);oval(j+1,y-5,3,lift*.4,ice);
      r(j,y-5-R(lift*.4),2,4,white);r(x-5,y-3,11,2,white);
    }
  }
  for(let i=0;i<8;i++){
    const life=8+((i+id)%5),t=n/life;
    if(t<=0||t>=1)continue;
    const dx=(i-3.5)*8+seed(i*223+id)*3;
    const height=12+18*seed(id*77+i+37);
    const X=R(x+dx*(.28+.88*t)),Y=R(y-3-height*4*t*(1-t)+(i%2?6:-4)*t);
    const a=(i%3===0&&n<8)?2:1;
    if(t<.32)line(X,Y,X-dx*.08,Y+5,2,sky);
    oval(X,Y,a,a+1,blue);r(X-a+1,Y-a-1,a+1,a+1,white);
    if(i%2&&n>=3&&n<7)r(X-3,Y+3,1,2,ice);
    if(n===life-1)r(X-1,Y+1,3,1,sky);
  }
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
  // Vary the breakup of the two lips and the vertical kick on each tiny contact.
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
  for(const d of rain){
    if(d.age<0)continue;
    if(d.large)burst(brush,d);else tap(brush,d);
  }
  for(const d of rain)if(d.age<0)airborne(brush,d);
}
