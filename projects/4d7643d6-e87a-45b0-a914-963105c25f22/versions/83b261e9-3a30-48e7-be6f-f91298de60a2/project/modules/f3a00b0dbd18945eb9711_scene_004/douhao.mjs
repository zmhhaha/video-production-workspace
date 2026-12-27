import {R,snap,mix,gate,key,cubic,pixels} from './poses.mjs';
const outline='#24152e',ink='#33203f',violet='#513054',blue='#536597',teal='#94eef0',white='#fffdf0';
// Origin is the centre of the ink head, in the window portrait's original ink units.
export function catchTip(c,frame,p,paintBrush){
  const f=frame.local_frame,G=(a,b)=>gate(f,a,b),pulse=(a,b,d)=>G(a,b)*(1-G(b,d));
  const {r,patch,oval,line,cord}=pixels(c);
  const fly=G(51,63),recoil=pulse(97,102,109),sight=G(112,121);
  const [x,y]=key(f,[[0,259,109],[9,256,105],[21,248,91],[34,243,89],[40,245,89],[51,264,101],[55,258,96],[66,217,68],[74,212,73],[84,216,79],[96,214,82],[101,207,89],[107,214,82],[114,212,85],[127,212,83]]);
  // Register the two resting sizes at exactly three and four device pixels per ink cell.
  const s=mix(mix(1,.75,G(3,43)),1,G(51,80));
  const jx=(p.jx-x)/s,jy=(p.jy-y)/s;
  const targetX=(p.x-15*p.k-x)/s,targetY=(p.y+117*p.k-y)/s;
  const [hx,hy,lx,ly]=key(f,[[0,-66,25,-30,51],[12,-67,24,-32,50],[26,-69,21,-39,46],[39,-70,17,-45,44],[50,-57,16,-30,41],[55,-68,23,-41,47],[67,-77,29,-36,56]]);
  const bind=G(61,83),flip=G(66,78);
  // The far hand opens on the other side of the tuft. Both wrists then key to the same fibre centre.
  const [a,b,d,e]=key(f,[[0,-45,-1,43,19],[84,-45,-1,43,19],[95,-40,-2,36,16],[97,-37,-2,32,15],[103,-21,-2,16,15]]);
  const far=[mix(hx,jx+a,bind),mix(hy,jy+b,bind)];
  const near=[mix(lx,jx+d,bind),mix(ly,jy+e,bind)];
  function local(){c.save();c.translate(snap(x),snap(y));c.scale(s,s)}
  function arm(front){
    const root=front?[26,21]:[-29,16],end=front?near:far;
    const joint=front?[mix(-16,-10,bind),mix(63,73,bind)-6*p.load]:[mix(-52,-66,bind),mix(28,39,bind)];
    cord(root,end,joint,7,outline);cord(root,end,joint,4,front?'#63395f':ink);cord(root,end,joint,2,front?blue:violet,-3);
    if(front)cord(root,end,joint,1,'#9986ab',-4);
  }
  function hand(front){
    const [px,py]=(front?near:far).map(R);c.save();c.translate(px,py);
    const angle=Math.atan2(py-targetY,px-targetX),ca=Math.cos(angle),sa=Math.sin(angle);
    const opening=front?G(60,78):flip;
    const sign=front?-1:1;
    const spread=front?[[5,-13],[15,-10],[17,0],[11,12]]:[[6,-14],[15,-9],[17,1],[13,12]];
    const curled=front?[[6,-12],[17,-6],[16,1],[13,7]]:[[8,-12],[18,-6],[17,1],[14,8]];
    const fan=[[front?-10:-8,-14],[-22,-5],[front?-20:-19,front?4:5],[front?-12:-11,front?12:14]].map(([u,v],i)=>{
      const l=sign*mix(spread[i][0],curled[i][0],p.load),h=mix(spread[i][1],curled[i][1],p.load);
      return [R(mix(ca*u-sa*v,l,opening)),R(mix(sa*u+ca*v,h,opening)),i];
    });
    for(let pass=0;pass<2;pass++){
      const col=pass===0?outline:front?'#654269':violet;
      for(const [u,v,i] of fan){
        const w=pass===0?4:2;
        cord([mix(i===0?2:-2,sign*3,opening),(i-1)*3],[u,v],[u*.65,v*.85-2*p.load],w,col);
      }
      oval(0,0,pass===0?11:8,pass===0?10:8,col);
    }
    for(const [u,v,i] of fan){
      r(u-1,v-2,4,2,i<2?teal:blue);r(u-2,v-1,1,2,'#a9e4e8');
      if(i>0&&opening<.5)line(u+2,v+2,u+5,v+2,1,'#392442');
      if(opening>=.5){
        line(u-5*sign,v-2,u,v-2,1,teal);line(u-6*sign,v+2,u,v+2,1,outline);
        if(p.load>.45)r(u+2*sign,v-1,1,3,'#ffdc95');
      }
    }
    oval(0,1,6,5,front?'#80557a':'#58375d');
    patch(blue,-7,-5,10,3,-4,-7,8,3,3,-5,3,2,6,-4,2,5);
    patch(teal,-5,-7,8,2,2,-6,3,1,6,-4,1,3);r(-5,-7,3,1,white);
    if(p.load<.45){line(0,-2,-4,1,2,'#492952');line(-4,1,-2,3,1,'#492952')}
    else{r(-4,1,6,2,'#bb7b92');r(-2,1,3,1,'#ffd39e')}
    c.restore();
  }
  function tail(){
    const end0=43+2*Math.sin((159+f)*.092);
    const [a,b,d,e,g,h]=key(f,[[0,52,49,35,69,18,end0],[17,52,51,31,80,5,61],[35,54,50,33,75,11,53],[50,48,38,24,67,17,39],[58,51,39,76,48,76,18],[66,56,26,99,33,100,7],[77,56,35,82,66,59,61],[90,62,50,49,81,14,73],[101,57,54,43,83,6,69],[110,63,46,51,82,14,74],[121,61,51,43,83,7,72],[135,60,50,44,81,6,71]]);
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
    const squint=.4*pulse(13,26,37)+.51*pulse(40,50,58);
    const squash=R(2*squint+5*pulse(39,50,57)+3*pulse(54,60,68)+6*recoil-2*pulse(104,108,115));
    const H=43-squash;
    oval(0,0,46,H,outline);oval(0,-1,43,H-3,ink);
    oval(-1,-6,41,H-9,'#422849');oval(-4,-12,35,H-16,violet);oval(1,-14,33,H-20,'#59325a');
    c.save();c.translate(0,squash);
    patch(blue,-34,-26,13,6,-29,-30,15,7,-24,-34,41,6,-19,-36,35,6,-13,-39,24,6,15,-33,9,6,23,-28,6,7,29,-24,5,7,33,-20,5,10,37,-14,4,12,39,-5,4,12,37,5,4,9,34,13,3,6);
    patch('#6699b7',-29,-29,9,4,-22,-34,20,5,-16,-37,30,5,-8,-39,20,3,13,-35,7,5,20,-31,5,4,26,-27,5,5,31,-22,3,5,35,-17,3,6,38,-12,3,7,40,-5,2,9);
    patch(teal,-24,-32,11,3,-17,-36,12,3,-11,-39,21,3,10,-37,6,2,16,-34,6,2,23,-30,4,2,28,-26,3,3,35,-17,2,4,39,-10,2,7,40,-4,3,9,38,6,2,6,35,14,2,4);
    patch(white,-21,-31,5,3,-18,-34,11,5,-16,-35,8,2,-24,-28,4,2,-2,-34,5,3,4,-33,3,1,40,-5,2,4);
    c.restore();
    const blink=Math.max(pulse(32,34,36),G(97,101)*(1-G(105,110)));
    const turn=R(-13+18*sight),faceY=R(9-3*fly-12*sight-3*recoil);
    function eye(i){
      const ex=turn+i*16,ey=faceY+(i===1?-1:0);
      const a=R(14+1.5*i*(1-1.32*sight)),b=R(16+sight);
      const slit=squint*(i===1?.78:.96);
      const top=R(mix(-b+b*.93*slit,2,blink)),bottom=R(mix(b-b*.45*slit,2,blink));
      const direction=Math.atan2(targetY-ey,targetX-ex);
      const ux=R(mix((a-6)*Math.cos(direction),4,sight)),uy=R(mix((a-6)*Math.sin(direction),-8,sight));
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
        if(f<45){
          c.save();c.globalAlpha*=1-G(8,32);
          if(j>=uy-5&&j<=uy-1)span(ux-3,ux-2,'#fff8be');
          if(j===uy-3)span(ux-5,ux,'#fff8be');
          if(j===uy+1||j===uy+2)span(ux-3,ux-2,'#ffbd54');c.restore();
        }
      }
      const tilt=R(5+2*squint-7*sight),t=ey+top-5;
      line(ex-8*i,t+tilt,ex,t,2,outline);line(ex,t,ex+8*i,t+1-tilt/2,2,outline);
    }
    eye(-1);eye(1);
    const cheek=faceY+R(16-4*squint);
    for(const d of [-1,1]){
      const a=R(turn*.73+d*22);oval(a,cheek,5,2,'#cd6d7d');r(a-4,cheek-1,8,2,'#f2998d');r(a-1,cheek-1,2,1,'#ffc79b');
    }
    const mx=turn-1,my=faceY+R(22-3*squint);
    if(f>=97&&f<=110){oval(mx,my,8,4,outline);r(mx-6,my-2,12,4,white);r(mx+1,my-2,1,4,'#dec6ac')}
    else if(sight>.62){oval(mx,my,4,4,outline);oval(mx,my+2,2,1,'#ff897c')}
    else{line(mx-5,my,mx-2,my-2,2,'#fbad89');line(mx-2,my-2,mx+5,my-1,2,'#fbad89')}
  }
  local();arm(false);tail();portrait();
  if(f<76)hand(false);
  c.restore();paintBrush();
  local();if(f>=76)hand(false);arm(true);hand(true);c.restore();
}
