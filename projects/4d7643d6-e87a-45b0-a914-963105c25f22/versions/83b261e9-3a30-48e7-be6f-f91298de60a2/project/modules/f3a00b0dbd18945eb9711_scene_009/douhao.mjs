import {R,snap,mix,gate,key,cubic,pixels} from './poses.mjs';
const outline='#24152e',ink='#33203f',violet='#513054',blue='#536597',teal='#94eef0',white='#fffdf0';
const step=.375;
// Endpoints in table coordinates. Use the last part of the hook as a curved contact surface.
const fringe=[
  [219.25,114.375,222,116.375,224.5,115.125,228,117.25],
  [218.25,113.875,222.75,114.75,225.25,113.125,228.5,115.125],
  [218.75,112.25,222.875,112.5,225.5,111.375,228.875,113.125],
  [218.25,111.25,221.875,110.75,225.75,110.125,227.875,111.375]
];
function hook(tip,spine,t){return [cubic(253.25,spine[0],spine[2],tip[0],t),cubic(107.375,spine[1],spine[3],tip[1],t)]}
export function performancePose(f){
  const head=key(f,[[0,246.75,102.375],[4,248,100.5],[11,246.75,104],[14,246,104.5],[19,247.75,100.875],[24,247.5,101.5],[31,247,100]]).map(snap);
  const h=f<18?f:18+(f-18)%14;
  const tip=key(h,[[0,231.125,114.625],[1,231.125,114.625],[4,232,108.625],[6,227.875,111.375],[11,225.625,117.25],[12,225.625,117.25],[15,228.125,125],[17,232,119.5],[18,232,116],[20,230,111.25],[22,228,112],[25,226.25,115],[28,231,120.25],[32,232,116]]).map(snap);
  const spine=key(h,[[0,269,121,241.25,136.5],[5,266,118,239,133],[11,269,129,231,143],[12,269,129,231,143],[16,271,129,245,137],[18,269,122,243,138],[22,267,120,236,135],[25,269,124,233,139],[32,269,122,243,138]]);
  const hairs=fringe.map(([x,y,u,v,p,q,j,k],i)=>{
    const rank=3-i,t=1-rank*.032;
    const [hx,hy]=hook(tip,spine,t);
    let bend=gate(h,5+rank*.7,6+rank*.7)*(1-gate(h,12,13));
    bend+=gate(h,20+rank*.55,22+rank*.55)*(1-gate(h,25,26));
    const spring=key(h,[[0,0],[12,0],[13,2.7],[15,-1.4],[17,.6],[19,0],[25,0],[26,1.1],[28,-.7],[30,0]])[0];
    const dx=bend*(hx-j)-spring*.4,dy=bend*(hy-k)+spring*(1+i*.07);
    return [x,y,u,v+.1*dy,p+dx*.24-.7*bend,q+dy*.44,j+dx,k+dy];
  });
  return {head,tip,spine,hairs};
}
export function filaments(c,pose){
  c.save();c.scale(.125,.125);const {oval}=pixels(c);
  for(const [x,y,u,v,p,q,j,k] of pose.hairs){
    for(let n=0;n<=56;n++){
      const t=n/56,X=8*cubic(x,u,p,j,t),Y=8*cubic(y,v,q,k,t),w=R(3.9-2.4*t);
      oval(X,Y,w,w,'#301831');if(n>4&&n<37)oval(X,Y-1,1,1,'#8c6371');
    }
  }
  c.restore();
}
export function embrace(c,frame,p,pose,paintBrush){
  const f=frame.local_frame;
  const [jx,jy]=p.at(24.67,.43),s=1.25/3.5;
  const rot=p.angle-(Math.PI/2+.11),a=Math.cos(rot),b=Math.sin(rot);
  const grip=(dx,dy)=>[jx+s*(a*dx-b*dy),jy+s*(b*dx+a*dy)];
  const far=grip(-21,-2),near=grip(16,15);
  const [x,y]=pose.head;
  function arm(front){
    const start=[x-10,y+(front?-3:2)],end=front?near:far;
    const relief=gate(y,103.75,106.25);
    const joint=front?[224,95+(y-110)*.27]:[222,106+(y-110)*.3-2.5*relief];
    const u=point=>point.map(n=>n/step);
    c.save();c.scale(step,step);const {cord}=pixels(c);
    for(const [w,col,h] of [[7,outline,0],[4,front?'#63395f':ink,0],[2,front?blue:violet,-3],[1,front?'#9ddde6':'#7b7499',-4]])cord(u(start),u(end),u(joint),w,col,h);
    c.restore();
  }
  function hand(front){
    const [px,py]=front?near:far;c.save();c.translate(px,py);c.scale(s,s);c.rotate(rot);
    const {r,patch,oval,line,cord}=pixels(c);
    const sign=front?-1:1;
    const curled=front?[[6,-12],[17,-6],[16,1],[13,7]]:[[8,-12],[18,-6],[17,1],[14,8]];
    const fan=curled.map(([u,v],i)=>[sign*u,v,i]);
    for(let pass=0;pass<2;pass++){
      const col=pass===0?outline:front?'#654269':violet;
      for(const [u,v,i] of fan)cord([sign*3,(i-1)*3],[u,v],[u*.65,v*.85-2],pass===0?4:2,col);
      oval(0,0,pass===0?11:8,pass===0?10:8,col);
    }
    for(const [u,v,i] of fan){
      r(u-1,v-2,4,2,i<2?teal:blue);r(u-2,v-1,1,2,'#a9e4e8');
      line(u-5*sign,v-2,u,v-2,1,teal);line(u-6*sign,v+2,u,v+2,1,outline);r(u+2*sign,v-1,1,3,'#ffdc95');
    }
    oval(0,1,6,5,front?'#80557a':'#58375d');
    patch(blue,-7,-5,10,3,-4,-7,8,3,3,-5,3,2,6,-4,2,5);
    patch(teal,-5,-7,8,2,2,-6,3,1,6,-4,1,3);r(-5,-7,3,1,white);
    r(-4,1,6,2,'#bb7b92');r(-2,1,3,1,'#ffd39e');c.restore();
  }
  arm(false);arm(true);tail(c,pose);
  c.save();c.translate(x,y);c.scale(step,step);portrait(c,f);c.restore();
  paintBrush();hand(false);hand(true);
}
function tail(c,pose){
  c.save();c.scale(step,step);const {oval}=pixels(c);
  const spine=[];
  for(let i=0;i<=100;i++){
    const t=i/100,[tx,ty]=hook(pose.tip,pose.spine,t);
    spine.push([tx/step,ty/step,23*(1-t)**.87+1]);
  }
  for(const [dx,dy,shrink,col] of [[0,0,0,outline],[0,-1,3,ink],[1,-1,5,'#423051']]){
    for(const [tx,ty,w] of spine)oval(tx+dx,ty+dy,w-shrink,w-shrink,col);
  }
  for(let i=14;i<95;i++){
    const [u,v,w]=spine[i],a=spine[i-1],b=spine[i+1],len=Math.max(.01,Math.hypot(b[0]-a[0],b[1]-a[1]));
    const X=(b[1]-a[1])/len,Y=(a[0]-b[0])/len;
    oval(u+X*(w-4),v+Y*(w-4),2,2,blue);
    if(i>21&&i<81)oval(u+X*(w-3),v+Y*(w-3),1,1,teal);
    if(i>26&&i<38)oval(u+X*(w-3),v+Y*(w-3),1,1,white);
    if(i>52&&i<82)oval(u-X*(w-4),v-Y*(w-4),1,1,'#b46575');
  }
  c.restore();
}
function portrait(c,f){
  const {r,patch,oval,line}=pixels(c),H=43;
  oval(0,0,46,H,outline);oval(0,-1,43,H-3,ink);
  oval(-1,-6,41,H-9,'#422849');oval(-4,-12,35,H-16,violet);oval(1,-14,33,H-20,'#59325a');
  patch(blue,-34,-26,13,6,-29,-30,15,7,-24,-34,41,6,-19,-36,35,6,-13,-39,24,6,15,-33,9,6,23,-28,6,7,29,-24,5,7,33,-20,5,10,37,-14,4,12,39,-5,4,12,37,5,4,9,34,13,3,6);
  patch('#6699b7',-29,-29,9,4,-22,-34,20,5,-16,-37,30,5,-8,-39,20,3,13,-35,7,5,20,-31,5,4,26,-27,5,5,31,-22,3,5,35,-17,3,6,38,-12,3,7,40,-5,2,9);
  patch(teal,-24,-32,11,3,-17,-36,12,3,-11,-39,21,3,10,-37,6,2,16,-34,6,2,23,-30,4,2,28,-26,3,3,35,-17,2,4,39,-10,2,7,40,-4,3,9,38,6,2,6,35,14,2,4);
  patch(white,-21,-31,5,3,-18,-34,11,5,-16,-35,8,2,-24,-28,4,2,-2,-34,5,3,4,-33,3,1,40,-5,2,4);
  const [tx,ty,dx,dy,cant]=key(f,[[0,0,0,0,0,2],[5,-5,2,-6,6,-1],[12,-6,2,-6,7,0],[16,-6,0,-5,2,-1],[20,-5,-5,-5,-7,0],[36,-5,-5,-5,-7,0]]);
  const turn=R(tx),faceY=R(ty),sight=gate(f,16,21);
  const bright=1-gate(f,5,10)*.7+gate(f,15,20)*.7;
  const count=gate(f,2,6)*(1-gate(f,12,16));
  function eye(i){
    const ex=turn+i*16,ey=faceY+(i===1?-1:0)+R(i*cant);
    const a=R(14+1.5*i*count+bright),b=R(16+2*sight+2*bright);
    const shut=gate(f,12,14)*(1-gate(f,14,16));
    const top=R(mix(-b+3*count,4,shut)),bottom=R(mix(b-2*count,4,shut));
    const ux=R(dx)-i*R(1.5*(1-sight)*(1-count)),uy=R(dy),gleam=Math.max(top+2,uy-5);
    if(bottom-top<4){
      const j=ey+3;
      line(ex-11,j+2,ex-6,j-3,3,outline);line(ex-6,j-3,ex+5,j-3,3,outline);line(ex+5,j-3,ex+10,j+2,3,outline);
      line(ex-6,j+6,ex+5,j+6,1,'#ac667d');
    }else for(let j=top;j<=bottom;j++){
      const d=R(a*Math.sqrt(Math.max(0,1-(j/(b+.25))**2)));
      const span=(l,h,col)=>{l=Math.max(-d,l);h=Math.min(d,h);if(l<=h)r(ex+l,ey+j,h-l+1,1,col)};
      if(j===top||j===bottom)r(ex-d-1,ey+j+(j===top?-1:1),d*2+3,1,outline);
      if(j===top&&shut>.08){r(ex-d+1,ey+j-2,d*2-1,2,outline);r(ex-d+3,ey+j-4,2*d-5,1,'#936083')}
      span(-d,d,j===top||j===bottom?'#817493':j<top+3?'#a4e4ed':j>bottom-3?'#ffdcb7':white);
      const q=(j-uy)/(10.25+bright);
      if(Math.abs(q)<=1){
        const w=R((7+bright)*Math.sqrt(1-q*q));span(ux-w,ux+w,outline);
        if(w>2)span(ux-w+2,ux+w-2,q>.5?'#495382':'#211632');
        if(q>.6&&q<.92)span(ux-2,ux+2,'#7dbbd2');
      }
      if(sight>.4)for(let k=-d;k<=d;k++){
        const v=R(-8-(k-ux*.3)**2*.028);
        if(j===v||j===v-1)span(k,k,'#28bde9');
        if(j===v-2)span(k,k,'#145aa5');
        if(j===v+1)span(k,k,'#adffff');
      }
      if(j>=gleam&&j<=gleam+3+R(bright)&&shut<.5)span(ux-4,ux-1+R(bright),white);
      if(j===uy-1)span(ux+2,ux+3,white);
      if(bright>.6&&j===uy+6)span(ux+3,ux+4,'#fff0a9');
    }
    const lift=R(4*bright),tilt=R(-sight+count*i*4+bright),t=ey+Math.min(-10,top)-5-lift;
    line(ex-8*i,t+tilt,ex,t,2,outline);line(ex,t,ex+8*i,t+1-tilt/2,2,outline);
  }
  eye(-1);eye(1);
  for(const d of [-1,1]){
    const a=R(turn*.73+d*22),j=faceY+16+R(cant*d);
    oval(a,j,5,2,'#cd6d7d');r(a-4,j-1,8,2,'#f2998d');r(a-1,j-1,2,1,'#ffc79b');
  }
  const x=turn-1,y=faceY+22,w=11,corner=6;
  const h=R(6*gate(f,6,12)*(1-gate(f,17,21)));
  if(h<2){
    line(x-w,y-2,x-corner,y+1,2,'#ffb786');line(x-corner,y+1,x+corner,y+1,2,'#ffb786');line(x+corner,y+1,x+w,y-3,2,'#ffb786');
    r(x+w,y-4,2,2,'#ffb786');r(x-2,y+3,5,1,'#af5574');
  }else{
    oval(x,y+1,w,h,outline);r(x-8,y-1,17,2,'#ffe9bd');oval(x,y+h-1,5,1,'#ff7885');
    r(x-w-1,y-2,3,2,'#ffac8b');r(x+w-1,y-3,3,3,'#ffac8b');
  }
}
