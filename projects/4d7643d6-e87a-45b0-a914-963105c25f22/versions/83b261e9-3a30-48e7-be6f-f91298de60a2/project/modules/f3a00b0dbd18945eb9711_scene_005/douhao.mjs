import {R,snap,mix,gate,key,cubic,pixels} from './poses.mjs';
const outline='#24152e',ink='#33203f',violet='#513054',blue='#536597',teal='#94eef0',white='#fffdf0';
// The ink head stays upright. Rotate the original two curled grips about the
// compressed waist of the bristles. The arms bend to keep the body outside.
export function embrace(c,frame,p,paintBrush){
  const f=frame.local_frame,G=(a,b)=>gate(f,a,b),pulse=(a,b,d)=>G(a,b)*(1-G(b,d));
  const {r,patch,oval,line,cord}=pixels(c);
  const [jx,jy]=p.at(24.67,.43),s=1.25/3.5;
  const turn=G(12,48),settle=pulse(47,50,55)+.7*pulse(53,56,62);
  const x=snap(jx+s*(73+15*turn+3*Math.sin(f*.1))),y=snap(jy+s*(-29+20*turn+7*settle+3*Math.sin(f*.14)));
  const rot=p.angle-(Math.PI/2+.11),a=Math.cos(rot),b=Math.sin(rot);
  const grip=(dx,dy)=>[(jx-x)/s+a*dx-b*dy,(jy-y)/s+a*dy+b*dx];
  const far=grip(-21,-2),near=grip(16,15);
  function local(){c.save();c.translate(x,y);c.scale(s,s)}
  function arm(front){
    const root=front?[26,21+3*turn]:[-29,16],end=front?near:far;
    // Swing the crook low enough for the eyes to follow Yiming's hand.
    const joint=front?[mix(-10,-42,turn),mix(67,65,turn)]:[-66,39];
    cord(root,end,joint,7,outline);cord(root,end,joint,4,front?'#63395f':ink);cord(root,end,joint,2,front?blue:violet,-3);
    if(front)cord(root,end,joint,1,'#9986ab',-4);
  }
  function hand(front){
    const [px,py]=front?near:far;c.save();c.translate(px,py);c.rotate(rot);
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
  function tail(){
    const [a,b,d,e,g,h]=key(f,[[0,60,50,44,81,6,71],[30,57,55,36,79,2,68],[46,64,46,60,70,26,71],[53,61,50,47,84,8,72],[63,58,47,44,77,4,72],[105,60,51,47,80,8,69],[136,61,47,49,82,6,71]]);
    const spine=[];
    for(let i=0;i<=64;i++){
      const t=i/64;spine.push([cubic(20,a,d,g,t),cubic(10,b,e,h,t),23*(1-t)**.87+1]);
    }
    for(const [dx,dy,shrink,col] of [[0,0,0,outline],[0,-1,3,ink],[1,-1,5,'#423051']]){
      for(const [tx,ty,w] of spine)oval(tx+dx,ty+dy,w-shrink,w-shrink,col);
    }
    for(let i=11;i<60;i++){
      const [u,v,w]=spine[i],a=spine[i-1],b=spine[i+1],len=Math.max(.01,Math.hypot(b[0]-a[0],b[1]-a[1]));
      const x=(b[1]-a[1])/len,y=(a[0]-b[0])/len;
      oval(u+x*(w-5),v+y*(w-5),2,2,blue);
      if(i>16&&i<49)oval(u+x*(w-3),v+y*(w-3),1,1,teal);
    }
  }
  function portrait(){
    const squint=.31*pulse(38,49,61),squash=R(5*settle),H=43-squash;
    oval(0,0,46,H,outline);oval(0,-1,43,H-3,ink);
    oval(-1,-6,41,H-9,'#422849');oval(-4,-12,35,H-16,violet);oval(1,-14,33,H-20,'#59325a');
    c.save();c.translate(0,squash);
    patch(blue,-34,-26,13,6,-29,-30,15,7,-24,-34,41,6,-19,-36,35,6,-13,-39,24,6,15,-33,9,6,23,-28,6,7,29,-24,5,7,33,-20,5,10,37,-14,4,12,39,-5,4,12,37,5,4,9,34,13,3,6);
    patch('#6699b7',-29,-29,9,4,-22,-34,20,5,-16,-37,30,5,-8,-39,20,3,13,-35,7,5,20,-31,5,4,26,-27,5,5,31,-22,3,5,35,-17,3,6,38,-12,3,7,40,-5,2,9);
    patch(teal,-24,-32,11,3,-17,-36,12,3,-11,-39,21,3,10,-37,6,2,16,-34,6,2,23,-30,4,2,28,-26,3,3,35,-17,2,4,39,-10,2,7,40,-4,3,9,38,6,2,6,35,14,2,4);
    patch(white,-21,-31,5,3,-18,-34,11,5,-16,-35,8,2,-24,-28,4,2,-2,-34,5,3,4,-33,3,1,40,-5,2,4);c.restore();
    const blink=Math.max(pulse(48,51,55),pulse(117,119,122));
    const sight=1-G(12,22),watch=G(78,88)*(1-G(130,139));
    const turn=R(-9+14*sight),faceY=R(-5-sight+5*watch);
    function eye(i){
      const ex=turn+i*16,ey=faceY+(i===1?-1:0);
      const a=R(14+1.5*i*(1-1.32*sight)),b=R(16+sight);
      const slit=squint*(i===1?.78:.96);
      const top=R(mix(-b+b*.93*slit,2,blink)),bottom=R(mix(b-b*.45*slit,2,blink));
      const ux=R(-6+10*sight),uy=R(-5-3*sight+10*watch);
      const gleam=Math.max(top+2,uy-5);
      if(blink>.84){
        line(ex-11*i,ey+4,ex+10*i,ey-2,3,outline);line(ex-10*i,ey+7,ex+8*i,ey+1,2,'#edb7ac');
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
        if(sight>.8)for(let k=-d;k<=d;k++){
          const v=R(-8-(k-ux*.3)**2*.028);
          if(j===v||j===v-1)span(k,k,'#28bde9');
          if(j===v-2)span(k,k,'#145aa5');
          if(j===v+1)span(k,k,'#adffff');
        }
        if(j>=gleam&&j<=gleam+3-R(1.5*slit))span(ux-4,ux-1-R(slit),white);
        if(j===uy-1)span(ux+2,ux+3,white);
      }
      const tilt=R(4+2*squint-6*sight),t=ey+top-5;
      line(ex-8*i,t+tilt,ex,t,2,outline);line(ex,t,ex+8*i,t+1-tilt/2,2,outline);
    }
    eye(-1);eye(1);
    const cheek=faceY+R(16-4*squint);
    for(const d of [-1,1]){
      const a=R(turn*.73+d*22);oval(a,cheek,5,2,'#cd6d7d');r(a-4,cheek-1,8,2,'#f2998d');r(a-1,cheek-1,2,1,'#ffc79b');
    }
    const mx=turn-1,my=faceY+R(22-3*squint);
    if(sight>.62||f>126){oval(mx,my,4,4,outline);oval(mx,my+2,2,1,'#ff897c')}
    else{line(mx-5,my,mx-2,my-2,2,'#fbad89');line(mx-2,my-2,mx+5,my-1,2,'#fbad89')}
  }
  local();arm(false);tail();portrait();c.restore();paintBrush();
  local();hand(false);arm(true);hand(true);c.restore();
}
