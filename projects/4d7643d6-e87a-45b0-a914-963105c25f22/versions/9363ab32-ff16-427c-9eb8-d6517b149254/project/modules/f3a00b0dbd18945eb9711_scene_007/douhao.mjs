import {R,snap,mix,gate,key,cubic,pixels} from './poses.mjs';
const outline='#24152e',ink='#33203f',violet='#513054',blue='#536597',teal='#94eef0',white='#fffdf0';
const step=.375;
// The free end has a single owner during contact. Its root is part of the brush.
export function pluck(f){
  const rest=[222,116.375,224.5,115.125,228,117.25];
  const bent=[223,115.625,225.5,118,223.375,122.375];
  const hair=[219.25,114.375,...key(f,[[0,...rest],[31,...rest],[40,...bent],[54,...bent],
    [55,222.5,116,225,116.5,225.75,120.125],[56,...rest],[58,222,116.125,225,115,228.125,114.625],
    [61,222,116.375,224.5,115.5,227.875,118.25],[64,222,116.375,224.5,115.125,228,116.875],[67,...rest]])];
  // Release across the blank margin above cell seven. Keep the sideways flick and its timing.
  const tip=f<31?key(f,[[0,229.25,119.875],[9,229.5,120.125],[21,231.25,122.625],[31,228,117.25]]):
    f<=54?hair.slice(6):key(f,[[54,223.375,122.375],[57,222.375,123.125],[61,227.5,124.75],[68,235,124.125],[74,236,123.875]]);
  const spine=key(f,[[0,274,132,229.25,150],[21,270,125,229,144],[31,269,125,230,140],
    [40,268.75,123.5,236,137],[53,268.5,123.375,236,137],[58,267,124,236.5,138],[68,269,123,239,142],[78,269,121,240,140]]);
  const tuck=gate(f,31,40)*(1-gate(f,61,68));
  return {tip,spine,hair,tuck};
}
export function embrace(c,frame,p,pose,paintBrush){
  const f=frame.local_frame;
  const [jx,jy]=p.at(24.67,.43),s=1.25/3.5;
  const rot=p.angle-(Math.PI/2+.11),a=Math.cos(rot),b=Math.sin(rot);
  const grip=(dx,dy)=>[jx+s*(a*dx-b*dy),jy+s*(b*dx+a*dy)];
  const far=grip(-21,-2),near=grip(16,15);
  const [hx,hy]=key(f,[[0,245.75,105.75],[14,246.5,106.375],[30,245,107.375],[41,244.75,107.5],[54,244.75,107.5],[59,245.5,106.375],[65,245.25,107],[74,246,103.75],[79,246,103.75]]);
  const x=snap(hx),y=snap(hy);
  function arm(front){
    const start=[x-10,y+(front?-3:2)],end=front?near:far;
    const joint=front?[224,95+(y-110)*.27]:[222,106+(y-110)*.3];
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
  arm(false);arm(true);tail(c,x,y,pose);
  c.save();c.translate(x,y);c.scale(step,step);portrait(c,f);c.restore();
  paintBrush();hand(false);hand(true);
}
function tail(c,x,y,pose){
  const [a,b,d,e]=pose.spine,[g,h]=pose.tip;
  c.save();c.scale(step,step);const {oval}=pixels(c);
  const spine=[];
  for(let i=0;i<=100;i++){
    // Lift the outer turn away from the ink on the page. Both endpoints remain fixed.
    // Sample the rim light and the silhouette from this same adjusted spine.
    const t=i/100,turn=pose.tuck*3*(1-t)*t**5;
    const tx=cubic(x+7.25,a,d,g,t)+15*turn;
    const ty=cubic(y+3.625,b,e,h,t)-11.25*turn;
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
  const {r,patch,oval,line}=pixels(c);
  const G=(a,b)=>gate(f,a,b),pulse=(a,b,d)=>G(a,b)*(1-G(b,d));
  const H=43;
  oval(0,0,46,H,outline);oval(0,-1,43,H-3,ink);
  oval(-1,-6,41,H-9,'#422849');oval(-4,-12,35,H-16,violet);oval(1,-14,33,H-20,'#59325a');
  patch(blue,-34,-26,13,6,-29,-30,15,7,-24,-34,41,6,-19,-36,35,6,-13,-39,24,6,15,-33,9,6,23,-28,6,7,29,-24,5,7,33,-20,5,10,37,-14,4,12,39,-5,4,12,37,5,4,9,34,13,3,6);
  patch('#6699b7',-29,-29,9,4,-22,-34,20,5,-16,-37,30,5,-8,-39,20,3,13,-35,7,5,20,-31,5,4,26,-27,5,5,31,-22,3,5,35,-17,3,6,38,-12,3,7,40,-5,2,9);
  patch(teal,-24,-32,11,3,-17,-36,12,3,-11,-39,21,3,10,-37,6,2,16,-34,6,2,23,-30,4,2,28,-26,3,3,35,-17,2,4,39,-10,2,7,40,-4,3,9,38,6,2,6,35,14,2,4);
  patch(white,-21,-31,5,3,-18,-34,11,5,-16,-35,8,2,-24,-28,4,2,-2,-34,5,3,4,-33,3,1,40,-5,2,4);
  const [tx,ty,dx,dy]=key(f,[[0,-9,0,-6,6],[14,-8,0,-5,7],[26,-9,1,-6,7],[31,-9,1,-7,5],[41,-10,2,-7,7],[54,-10,2,-7,7],[59,-9,0,-7,3],[66,-9,0,-7,4],[70,-7,-4,-6,-7],[75,-5,-6,-5,-7]]);
  const turn=R(tx),faceY=R(ty),sight=G(68,74);
  const squint=.23+.19*G(14,31)-.42*G(53,58),blink=pulse(61,63,65);
  function eye(i){
    const ex=turn+i*16,ey=faceY+(i===1?-1:0);
    const a=R(14+1.5*i),b=R(16+2*sight);
    const slit=squint*(i===1?.58:1.1);
    const top=R(mix(-b+b*.93*slit,2,blink)),bottom=R(mix(b-b*.45*slit,2,blink));
    const ux=R(dx),uy=R(dy),gleam=Math.max(top+2,uy-5);
    if(blink>.84){
      const j=ey+1;line(ex-10,j+2,ex-4,j-2,3,outline);line(ex-4,j-2,ex+4,j-2,3,outline);line(ex+4,j-2,ex+9,j+2,3,outline);
      line(ex-6,j+2,ex+6,j+2,1,'#ba7886');
    }else for(let j=top;j<=bottom;j++){
      const d=R(a*Math.sqrt(Math.max(0,1-(j/(b+.25))**2)));
      const span=(l,h,col)=>{l=Math.max(-d,l);h=Math.min(d,h);if(l<=h)r(ex+l,ey+j,h-l+1,1,col)};
      if(j===top||j===bottom)r(ex-d-1,ey+j+(j===top?-1:1),d*2+3,1,outline);
      span(-d,d,j===top||j===bottom?'#817493':j<top+3?'#a4e4ed':j>bottom-3?'#ffdcb7':white);
      const q=(j-uy)/10.25;
      if(Math.abs(q)<=1){
        const w=R(7*Math.sqrt(1-q*q));span(ux-w,ux+w,outline);
        if(w>2)span(ux-w+2,ux+w-2,q>.5?'#495382':'#211632');
        if(q>.6&&q<.92)span(ux-2,ux+2,'#7dbbd2');
      }
      if(sight>.4)for(let k=-d;k<=d;k++){
        const v=R(-8-(k-ux*.3)**2*.028);
        if(j===v||j===v-1)span(k,k,'#28bde9');
        if(j===v-2)span(k,k,'#145aa5');
        if(j===v+1)span(k,k,'#adffff');
      }
      if(j>=gleam&&j<=gleam+3-R(1.5*slit))span(ux-4,ux-1-R(slit),white);
      if(j===uy-1)span(ux+2,ux+3,white);
    }
    const lift=R(4*pulse(54,58,65)),tilt=R(3-4*sight+i*7*squint),t=ey+Math.min(-6,top)-5-lift;
    line(ex-8*i,t+tilt,ex,t,2,outline);line(ex,t,ex+8*i,t+1-tilt/2,2,outline);
  }
  eye(-1);eye(1);
  const cheek=faceY+R(16-4*squint);
  for(const d of [-1,1]){
    const a=R(turn*.73+d*22);oval(a,cheek,5,2,'#cd6d7d');r(a-4,cheek-1,8,2,'#f2998d');r(a-1,cheek-1,2,1,'#ffc79b');
  }
  const mx=turn-1,my=faceY+R(22-3*squint);
  const [w,h]=key(f,[[0,8,1],[12,5,1],[18,3,3],[30,3,1],[54,3,1],[58,4,4],[63,3,1],[76,6,1]]);
  if(h>1.65){
    oval(mx,my+1,w,h,outline);oval(mx,my+R(h)-1,Math.max(1,w-3),1,'#f47983');
  }else if(f<12||f>=70){
    line(mx-w,my-2,mx-4,my+1,2,'#ffb786');line(mx-4,my+1,mx+3,my+1,2,'#ffb786');line(mx+3,my+1,mx+w,my-3,2,'#ffb786');
  }else line(mx-w,my,mx+w,my-1,2,'#f79789');
}
