import {R,snap,mix,gate,key,cubic,pixels} from './poses.mjs';
const outline='#24152e',ink='#33203f',violet='#513054',blue='#536597',teal='#94eef0',white='#fffdf0';
const step=.375;
// Weight is taken by the two hands on the wet knot. Only the head end of each arm travels.
export function performancePose(f){
  const head=key(f,[[0,246,103.75],[6,246,103.75],[15,246,104.375],[23,246.375,103.5],
    [32,246,104.25],[43,246.5,106.75],[47,246.5,106.875],[57,247.875,100.125],[63,248.25,99.75],
    [68,247.875,100.625],[74,246.25,105.75],[78,246.5,102.125],[84,246.375,103.625],
    [94,246.25,105.875],[101,246.25,106.125],[109,246,103.625],[114,246.75,103.125],
    [120,246.25,104.375],[127,246.75,102.875],[134,246.75,102.875],[143,246.25,104.625],
    [152,246,104.875],[164,246.75,102.375],[172,246.75,102.375]]);
  // Keep the hook out of the conversation. There is one punctuation space after the last vowel.
  const lift=gate(f,167,171);
  const tip=[snap(236-4.875*lift),snap(123.875-9.25*lift)];
  const spine=[269,121,240+1.25*lift,140-3.5*lift];
  return {head:head.map(snap),tip,spine};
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
    // Bend the far elbow slightly upward as the chin lowers to clear the free ends.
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
  const [a,b,d,e]=pose.spine,[g,h]=pose.tip;
  c.save();c.scale(step,step);const {oval}=pixels(c);
  const spine=[];
  // The round root stays inside the back of the head, so the visible curl can stay absolutely still.
  for(let i=0;i<=100;i++){
    const t=i/100,tx=cubic(253.25,a,d,g,t),ty=cubic(107.375,b,e,h,t);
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
  // Head turn, rise of the face, pupil offset and cant of the eye line.
  const [tx,ty,dx,dy,cant]=key(f,[[0,-5,-6,-5,-7,0],[6,-5,-6,-5,-7,0],[12,-7,-3,-6,-3,-1],
    [20,-3,0,-1,0,1],[26,-2,0,0,0,1],[32,-2,0,0,0,1],[43,-4,2,-1,3,0],[48,-4,2,-1,4,0],
    [58,0,-9,0,0,-1],[64,0,-9,0,0,-1],[74,-2,1,0,0,1],[79,0,-1,0,0,1],[85,0,-1,0,0,1],
    [91,-6,1,-6,6,-1],[97,-7,2,-7,6,-1],[103,-7,2,-7,6,-1],[109,-3,0,-3,3,0],
    [114,0,0,0,0,1],[122,0,0,0,0,1],[128,0,-2,0,0,-1],[135,0,-2,0,0,-1],
    [144,-1,1,0,0,1],[151,-1,1,0,0,1],[163,0,0,0,0,2],[172,0,0,0,0,2]]);
  const turn=R(tx),faceY=R(ty),sight=1-G(6,14);
  const stretch=G(45,57)*(1-G(65,74));
  const bright=pulse(74,79,87)+pulse(110,115,122)+G(151,164);
  const count=G(86,93)*(1-G(103,110));
  function eye(i){
    const ex=turn+i*16,ey=faceY+(i===1?-1:0)+R(i*cant);
    const a=R(14+1.5*i*(1-G(10,21)+count)+bright),b=R(16+2*sight+2*bright);
    // A lazy top lid closes first. The far eye peeks open just before the near one.
    const lazy=G(32,50+i)*(1-G(i<0?70:73,78));
    const shut=Math.max(lazy,pulse(106,108,111));
    const top=R(mix(-b+3*count,4,shut)),bottom=R(mix(b-2*count,4,shut));
    const ux=R(dx)-i*R(1.5*(1-sight)*(1-count)),uy=R(dy),gleam=Math.max(top+2,uy-5);
    if(bottom-top<4){
      // Lift the eyelids away from the upper lip at the biggest stretch.
      const j=ey+3-R(6*stretch);
      line(ex-11,j-2,ex-6,j+2,3,outline);line(ex-6,j+2,ex+5,j+2,3,outline);line(ex+5,j+2,ex+10,j-2,3,outline);
      line(ex-6,j+6,ex+5,j+6,1,'#ac667d');
      if(stretch>.5){r(ex-11,j+4,3,2,'#a26f99');r(ex+9,j+4,3,2,'#a26f99')}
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
    const lift=R(3*pulse(11,22,31)*(i>0?1:0)+4*bright+4*pulse(117,126,138)*(i<0?1:0));
    const tilt=R(-sight-3*lazy+count*i*4+bright),t=ey+Math.min(-10,top)-5-lift;
    line(ex-8*i,t+tilt,ex,t,2,outline);line(ex,t,ex+8*i,t+1-tilt/2,2,outline);
  }
  eye(-1);eye(1);
  const cheek=faceY+R(16-3*stretch);
  for(const d of [-1,1]){
    const a=R(turn*.73+d*(22+3*stretch)),j=cheek+R(cant*d);
    oval(a,j,5+stretch,2+stretch,'#cd6d7d');r(a-4,j-1,8,2,'#f2998d');r(a-1,j-1,2,1,'#ffc79b');
  }
  mouth(c,f,turn-1,faceY,stretch);
}
// Width and depth are independent so a held breath has a different contour from the vowels.
function mouth(c,f,x,faceY,stretch){
  const {r,line,oval}=pixels(c);
  const [width,depth]=key(f,[[0,6,1],[3,8,4],[7,7,2],[10,6,3],[14,4,4],[17,4,2],[21,8,4],[25,8,1],[28,4,3],[32,6,2],
    [36,5,4],[39,6,2],[44,4,5],[47,5,6],[54,11,13],[59,13,15],[63,13,15],[66,12,14],[70,7,7],[74,5,1],[77,9,1],
    [81,10,5],[85,8,1],[89,5,5],[92,5,1],[96,8,3],[101,6,2],[105,9,4],[109,6,1],[112,8,3],[116,10,1],
    [120,6,4],[124,5,1],[128,5,5],[132,9,1],[136,9,1],[140,8,4],[144,6,2],[147,10,5],[150,6,1],
    [153,5,4],[156,7,2],[159,9,3],[161,7,1],[164,9,5],[167,11,1],[172,11,1]]);
  const w=R(width),h=R(depth),y=faceY+R(22-stretch);
  if(h<2){
    const corner=R(w*.5);
    line(x-w,y-2,x-corner,y+1,2,'#ffb786');line(x-corner,y+1,x+corner,y+1,2,'#ffb786');line(x+corner,y+1,x+w,y-3,2,'#ffb786');
    if(w>8){r(x+w,y-4,2,2,'#ffb786');r(x-2,y+3,5,1,'#af5574')}
    return;
  }
  if(f>=41&&f<=73){
    oval(x,y+1,w+2,h+1,'#964569');oval(x,y,w+1,h+1,outline);oval(x,y,w-1,h-1,'#38152d');
    oval(x,y-1,w-2,h-3,'#220f28');
    if(h>5){
      const t=R(h*.29);oval(x,y+h-t-1,w-3,t,'#b13a5d');oval(x,y+h-t,w-4,t-1,'#ff7783');
      r(x-4,y+h-t-1,5,2,'#ffad94');r(x-3,y+h+1,7,1,'#ffad94');
    }
    return;
  }
  if(w<=5){oval(x,y,w,h,outline);oval(x,y+h-2,w-2,1,'#fb8582');return}
  for(let j=-1;j<=h+1;j++){
    const a=R(w*Math.sqrt(1-(Math.max(0,j)/(h+1.3))**2));
    r(x-a,y+j,2*a+1,1,outline);
    if(j===0)r(x-a+2,y+j,2*a-3,1,'#ffe9bd');
    if(j>=h-2&&j<h&&a>3)r(x-a+3,y+j,2*a-5,1,'#ff7885');
  }
  r(x-w-1,y-2,3,2,'#ffac8b');r(x+w-1,y-3,3,3,'#ffac8b');
}
