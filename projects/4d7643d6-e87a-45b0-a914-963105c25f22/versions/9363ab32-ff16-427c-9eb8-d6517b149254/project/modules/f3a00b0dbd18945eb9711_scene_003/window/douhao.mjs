// Close drawing of the window sprite. One original head radius is 15, here it is 46.
const R=Math.round, mix=(a,b,t)=>a+(b-a)*t;
function smooth(t){const v=Math.max(0,Math.min(1,t));return v*v*(3-2*v)}
function keys(t,list){
  for(let i=1;i<list.length;i++){
    const a=list[i-1],b=list[i];
    if(t<=b[0])return a.slice(1).map((v,j)=>mix(v,b[j+1],smooth((t-a[0])/(b[0]-a[0]))));
  }
  return list[list.length-1].slice(1);
}
function bez(a,b,d,e,t){const s=1-t;return s*s*s*a+3*s*s*t*b+3*s*t*t*d+t*t*t*e}
export function draw(ctx,frame,options={}) {
  const c=ctx,f=frame.local_frame;
  const gate=(a,b)=>smooth((f-a)/(b-a));
  const pulse=(a,b,d)=>gate(a,b)*(1-gate(b,d));
  // Preserve the field look through the blink. The shoulders sink on reopening, the eyes turn first.
  const [x,y]=keys(f,[[0,255,82],[10,252,78],[23,251,78],[31,252,81],[42,245,83],[46,245,83],[56,258,81],[61,258,81],[70,249,86],[74,249,86],[80,250,79],[85,255,73],[88,254,75],[93,258,68],[96,257,70],[102,257,64],[109,255,68],[119,253,72],[129,250,74],[136,250,76],[143,254,108],[148,257,107],[153,260,109],[159,259,109]]);
  // q_field is between f80 and f81. Three stops: finial, staff, near white lane.
  const [look,down]=keys(f,[[0,-.94,.36],[5,-.69,-.91],[17,-.66,-.98],[29,-.78,-.86],[37,-1,-.58],[43,-1,-.61],[48,-.32,-1],[53,.82,-.82],[58,.87,-.78],[64,-1,.3],[73,-1,.35],[78,-.74,-.93],[80,-.74,-.93],[84,-.95,-.02],[88,-.95,.02],[92,-.82,.48],[96,-.82,.48],[100,-.8,.94],[110,-.8,.92],[124,-.86,.8],[133,-.83,.84],[138,-1,.2],[159,-1,.2]]);
  const squint=gate(28,36)*(1-gate(59,65));
  const blink=Math.max(pulse(59,61,64),pulse(133,135,137));
  const shock=gate(80,84)*(1-gate(125,140));
  const open=gate(138,153),curl=gate(122,150);
  const awe=gate(0,5)*(1-gate(23,32));
  const breath=pulse(81,84,89)+pulse(89,92,97)+pulse(97,101,109);
  const fly=gate(127,140);
  const refocus=gate(135,139),tuck=gate(136,145);
  const point=options.point??{x:22,y:116,light:0};
  const headX=R(options.x??x),headY=R(options.y??y);
  const scale=options.scale??1;
  const targetX=(point.x-headX)/scale,targetY=(point.y-headY)/scale;
  c.save();if(!options.unit)c.scale(4,4);
  c.translate(headX,headY);c.scale(scale,scale);
  const outline='#24152e',ink='#33203f',violet='#513054',blue='#536597',teal='#94eef0',white='#fffdf0';
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
  function patch(col,...a){for(let i=0;i<a.length;i+=4)r(a[i],a[i+1],a[i+2],a[i+3],col)}
  function oval(x,y,a,b,col){
    a=R(a);b=R(b);x=R(x);y=R(y);if(a<0||b<0)return;
    for(let j=-b;j<=b;j++){const w=R(a*Math.sqrt(1-(j/(b+.23))**2));r(x-w,y+j,2*w+1,1,col)}
  }
  function line(x,y,u,v,d,col){
    const n=Math.max(1,R(Math.max(Math.abs(x-u),Math.abs(y-v))));
    for(let j=0;j<=n;j++)r(mix(x,u,j/n),mix(y,v,j/n),d,d,col);
  }
  function cord(a,b,m,thick,col,dy=0){
    for(let j=0;j<=30;j++){
      const t=j/30,s=1-t;
      oval(s*s*a[0]+2*t*s*m[0]+t*t*b[0],s*s*a[1]+2*t*s*m[1]+t*t*b[1]+dy,thick,thick,col);
    }
  }
  // Drop the leading wrist below the track before extending. The trailing wrist arcs across the sill.
  const [hx,hy,lx,ly]=keys(f,[
    [0,-46,26,46,27],[13,-48,20,47,23],[26,-48,20,47,23],[39,-50,16,45,29],[46,-50,16,45,29],
    [56,-45,27,49,15],[61,-45,27,49,15],[68,-48,24,46,24],[76,-48,24,46,24],
    [85,-50,16,49,18],[88,-50,19,47,22],[93,-51,13,49,14],[97,-49,18,46,21],[103,-50,12,48,12],
    [112,-47,17,44,23],[126,-43,21,40,28],[136,-43,23,35,32],[141,-49,25,27,38],
    [146,-61,26,-4,54],[153,-67,25,-31,51],[159,-66,25,-30,51]
  ]);
  function arm(near){
    const a=near?[26,21]:[-29,16],b=near?[lx,ly]:[hx,hy];
    const elbow=gate(138,151);
    const m=near?[mix(47,-16,elbow),mix(38,63,open)]:[mix(-43,-52,open),mix(33,28,open)];
    cord(a,b,m,7,outline);cord(a,b,m,4,near?'#63395f':ink);cord(a,b,m,2,near?blue:violet,-3);
    if(near)cord(a,b,m,1,'#9986ab',-4);
  }
  function hand(near){
    const k=near?gate(142,152):gate(138,148);
    const side=near?1-2*gate(138,147):-1;
    const px=R(near?lx:hx),py=R(near?ly:hy);
    c.save();c.translate(px,py);
    // Turn the two finger fans about their wrists. The opening between the long fingers sights the hair.
    const angle=Math.atan2(py-targetY,px-targetX);
    const ca=Math.cos(angle),sa=Math.sin(angle);
    const fingers=[[-3,-5,near?-10:-8,-14],[2,-5,-22,-5],[5,0,near?-20:-19,near?4:5],[2,4,near?-12:-11,near?12:14]];
    const fan=fingers.map(([a,b,u,v],i)=>{
      // Keep the near thumb folded until it has cleared the speaking mouth.
      const spread=near&&i===0?gate(145,153):k;
      return [R(mix(a*side,ca*u-sa*v,spread)),R(mix(b,sa*u+ca*v,spread)),i];
    });
    for(let pass=0;pass<2;pass++){
      const col=pass===0?outline:near?'#654269':violet;
      for(const [u,v,i] of fan){
        const w=(pass===0?5:3)-R(k*.8);
        cord([i===0?2:-2,(i-1)*3],[u,v],[u*.65,v*.85],w,col);
      }
      oval(0,0,pass===0?11:8,pass===0?10:8,col);
    }
    if(k>.35){
      for(const [u,v,i] of fan){r(u-1,v-2,4,2,i<2?teal:blue);r(u-2,v-1,1,2,'#a9e4e8')}
      for(const [u,v] of fan.slice(1))line(u+2,v+2,u+5,v+2,1,'#392442');
    }
    oval(0,1,6,5,near?'#80557a':'#58375d');
    patch(blue,-7,-5,10,3,-4,-7,8,3,3,-5,3,2,6,-4,2,5);
    patch(teal,-5,-7,8,2,2,-6,3,1,6,-4,1,3);r(-5,-7,3,1,white);
    if(k>.5){line(0,-2,-4,1,2,'#492952');line(-4,1,-2,3,1,'#492952')}
    else{r(-5,5,7,1,'#ad697b');r(-7,2,4,1,ink)}
    c.restore();
  }
  arm(false);
  // A tapered volume follows one bent spine. The tip follows a few frames behind the head.
  const lag=keys(f,[[0,0],[15,4],[33,0],[46,9],[60,-9],[76,6],[85,-3],[97,4],[110,-6],[125,0],[152,0]])[0];
  const tail=[];
  for(let i=0;i<=64;i++){
    const t=i/64;
    const tx=bez(20,34+20*curl-2*tuck,8+10*curl+17*tuck,-17+20*curl+lag+15*tuck,t);
    const ty=bez(10,55+4*curl-10*tuck,71+7*curl-9*tuck,78-30*curl+2*Math.sin(f*.092)-5*tuck,t);
    tail.push([tx,ty,23*(1-t)**.87+1]);
  }
  for(const [dx,dy,shrink,col] of [[0,0,0,outline],[0,-1,3,ink],[1,-1,5,'#423051']]){
    for(const [tx,ty,w] of tail)oval(tx+dx,ty+dy,w-shrink,w-shrink,col);
  }
  for(let i=11;i<60;i++){
    const [u,v,w]=tail[i],a=tail[i-1],b=tail[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const x=(b[1]-a[1])/d,y=(a[0]-b[0])/d;
    oval(u+x*(w-5),v+y*(w-5),2,2,blue);
    if(i>16&&i<49)oval(u+x*(w-3),v+y*(w-3),1,1,teal);
  }
  const squash=R(squint*2+3*pulse(130,135,141)-breath*2);
  const H=43-squash;
  oval(0,0,46,H,outline);oval(0,-1,43,H-3,ink);
  oval(-1,-6,41,H-9,'#422849');oval(-4,-12,35,H-16,violet);
  oval(1,-14,33,H-20,'#59325a');
  // Broad patches of sky colour on the ink, including the two white flecks from the small sprite.
  c.save();c.translate(0,squash);
  patch(blue,-34,-26,13,6,-29,-30,15,7,-24,-34,41,6,-19,-36,35,6,-13,-39,24,6,15,-33,9,6,23,-28,6,7,29,-24,5,7,33,-20,5,10,37,-14,4,12,39,-5,4,12,37,5,4,9,34,13,3,6);
  patch('#6699b7',-29,-29,9,4,-22,-34,20,5,-16,-37,30,5,-8,-39,20,3,13,-35,7,5,20,-31,5,4,26,-27,5,5,31,-22,3,5,35,-17,3,6,38,-12,3,7,40,-5,2,9);
  patch(teal,-24,-32,11,3,-17,-36,12,3,-11,-39,21,3,10,-37,6,2,16,-34,6,2,23,-30,4,2,28,-26,3,3,35,-17,2,4,39,-10,2,7,40,-4,3,9,38,6,2,6,35,14,2,4);
  patch(white,-21,-31,5,3,-18,-34,11,5,-16,-35,8,2,-24,-28,4,2,-2,-34,5,3,4,-33,3,1,40,-5,2,4);
  c.restore();
  const turn=R(10*look-3*refocus),pitch=R(down*6);
  const faceY=pitch+R(1+3*squint+7*refocus);
  function eye(i){
    const ex=turn+i*16,ey=faceY+(i===1?-1:0);
    const a=R(14+1.5*i*(-look)+shock),b=R(16+2*awe+shock*3);
    const slit=squint*(i===1?.78:.96);
    const high=R(-b+(b*.93)*slit),low=R(b-b*.45*slit);
    const top=R(mix(high,2,blink)),bottom=R(mix(low,2,blink));
    const direction=Math.atan2(targetY-ey,targetX-ex);
    const ux=R(mix(look*(a-6)*.92,(a-6)*Math.cos(direction),refocus));
    const uy=R(mix(down*(b-7)*.84+(slit*6),(a-6)*Math.sin(direction),refocus));
    const rx=R(7.2+awe-shock*1.5),ry=R(9.5+awe-shock*1.3);
    const gleam=Math.max(top+2,uy-5);
    for(let j=top;j<=bottom;j++){
      const d=R(a*Math.sqrt(Math.max(0,1-(j/(b+.25))**2)));
      const span=(l,h,col)=>{l=Math.max(-d,l);h=Math.min(d,h);if(l<=h)r(ex+l,ey+j,h-l+1,1,col)};
      if(j===top||j===bottom)r(ex-d-1,ey+j+(j===top?-1:1),d*2+3,1,outline);
      span(-d,d,j===top||j===bottom?'#817493':j<top+3?'#a4e4ed':j>bottom-3?'#ffdcb7':white);
      const q=(j-uy)/(ry+.25);
      if(Math.abs(q)<=1){
        const w=R(rx*Math.sqrt(1-q*q));span(ux-w,ux+w,outline);
        if(w>2)span(ux-w+2,ux+w-2,q>.5?'#495382':'#211632');
        if(q>.6&&q<.92)span(ux-2,ux+2,'#7dbbd2');
      }
      // The lower blue lip turns up at its edges inside both eyes. Clip the reflection to the eye.
      if(down<.05&&blink<.25){
        for(let k=-d;k<=d;k++){
          const y=R(-4-(k-ux*.3)**2*.028-3*down-3*Math.max(0,look)-Math.max(0,f-80));
          if(j===y||j===y-1)span(k,k,'#28bde9');
          if(j===y-2)span(k,k,'#145aa5');
          if(j===y+1)span(k,k,'#adffff');
          if(j===y&&k>0&&k<5)span(k,k,'#f3ffff');
        }
      }
      if(j>=gleam&&j<=gleam+3-R(1.5*slit))span(ux-4,ux-1-R(slit),white);
      if(j===uy-1)span(ux+2,ux+3,white);
      if(refocus>0&&point.light>0){
        c.save();c.globalAlpha*=point.light;
        if(j>=uy-5&&j<=uy-1)span(ux-3,ux-2,'#fff8be');
        if(j===uy-3)span(ux-5,ux,'#fff8be');
        if(j===uy+1||j===uy+2)span(ux-3,ux-2,'#ffbd54');
        c.restore();
      }
    }
    if(blink>.85){r(ex-a+1,ey,2*a-1,3,outline);r(ex-a+4,ey+3,2*a-6,1,'#e6adc0')}
    const tilt=R(2*squint+5*fly-4*shock);
    const t=ey+top-5-R(2*shock);
    line(ex-8*i,t+tilt,ex,t,2,outline);line(ex,t,ex+8*i,t+1-tilt/2,2,outline);
  }
  eye(-1);eye(1);
  const cheek=faceY+R(17+shock*3-4*squint-refocus);
  for(const d of [-1,1]){
    const a=R(turn*.73+d*(26-4*refocus));oval(a,cheek,5,2,'#cd6d7d');r(a-4,cheek-1,8,2,'#f2998d');r(a-1,cheek-1,2,1,'#ffc79b');
  }
  const mx=turn-1,my=faceY+R(23+shock-3*squint-refocus);
  const [mw,mh]=keys(f,[[0,4,1],[4,4,4],[8,5,2],[13,6,6],[21,5,4],[28,3,1],[36,5,1],[40,4,3],[44,4,1],[49,5,3],[53,4,1],[57,4,3],[62,5,1],[66,5,3],[72,3,2],[78,3,1],[80,3,1],[84,6,6],[88,4,1],[92,7,6],[96,5,2],[101,7,6],[107,4,2],[112,5,4],[116,5,1],[121,6,4],[124,4,2],[129,6,4],[134,4,2],[139,7,4],[144,6,2],[149,6,4],[155,5,1]]);
  if(mh>=2){
    oval(mx,my,mw+1,mh+1,'#1a1028');oval(mx,my+1,mw-1,mh-1,'#9e3e59');
    oval(mx,my+mh-2,Math.max(1,mw-2),1,'#ff9183');r(mx-2,my+mh,4,1,'#ffcc95');
    if(shock>.35&&mh>3)r(mx-mw+2,my-mh+1,mw*2-4,2,'#fff0cf');
  }else{line(mx-mw,my,mx-2,my-2,2,'#fbad89');line(mx-2,my-2,mx+mw,my-1,2,'#fbad89')}
  hand(false);arm(true);hand(true);
  c.restore();
}
