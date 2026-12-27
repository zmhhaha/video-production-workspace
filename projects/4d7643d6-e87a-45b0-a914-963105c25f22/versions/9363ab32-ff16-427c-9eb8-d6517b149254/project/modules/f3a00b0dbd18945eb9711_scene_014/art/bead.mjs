// One connected water lens. Coordinates are relative to the lowest edge, directly above the flag.
// Measure both sides of each scan line, including the tucked-in crown and the heavy lower lip.
const left=[],right=[];
function edge(rows,a,b,c,d){
  for(let i=0;i<480;i++){
    const t=i/480,s=1-t;
    const at=k=>s*s*s*a[k]+3*s*s*t*b[k]+3*s*t*t*c[k]+t*t*t*d[k];
    const y=at(1),j=Math.floor(y);
    if(j>=0&&j<78&&Math.abs(y-j-.5)<.12) rows[j]=Math.round(at(0));
  }
}
edge(left,[108,0],[101,0],[99,5],[81,9]);
edge(left,[81,9],[54,15],[0,17],[0,44]);
edge(left,[0,44],[0,66],[54,66],[91,73]);
edge(left,[91,73],[106,76],[116,78],[127,78]);
edge(right,[108,0],[117,0],[119,5],[134,10]);
edge(right,[134,10],[157,18],[198,21],[198,44]);
edge(right,[198,44],[198,65],[160,78],[127,78]);
// Distance to the contour keeps the bands continuous around the tight ends.
function distance(x,y){
  let n=Math.min(24,x-left[y],right[y]-1-x,y,77-y);
  for(let j=1;j<=n;j++)for(const k of [y-j,y+j]){
    const dx=Math.max(0,Math.min(x-left[k],right[k]-1-x));
    n=Math.min(n,Math.hypot(dx,j));
  }
  return n;
}
const runs=[];
for(let j=0;j<78;j++){
  const row=[];runs.push(row);
  for(let i=left[j];i<right[j];i++){
    const d=distance(i,j),sun=i>141,under=j>44,west=i<43;
    const q=j-3*Math.sin(i*.043)-1.5*Math.sin(i*.12);
    let col=q<14?'#1377c7e8':q<21?'#118ed9d1':q<29?'#19b5e6c2':q<39?'#44e0f7ad':q<46?'#75f5f891':q<53?'#38d9f7ac':q<59?'#129cedc9':'#116ad8e3';
    if(d<13&&under)col='#1668d9d9';
    if(d<9)col=under?'#1455bfeb':sun?'#20c1f5da':'#0c83ddef';
    if(d<6.5)col=under?'#177be5':sun?'#55e9fa':'#28c4f9';
    if(d<4.6)col=under?'#24bcfe':'#a2fff9';
    if(d<2.9)col=under?'#83f9ff':sun?'#f2ffff':'#caffff';
    if(d<1.45)col=under?'#1060b2':'#1a94de';
    if(d<.78)col=under?'#193f7e':west?'#1f508b':'#1b69af';
    if(row.length&&row.at(-1)[2]===col)row.at(-1)[1]++;else row.push([i,1,col]);
  }
}
export function draw(ctx,frame,options={}){
  const c=ctx,{x=189,y=96,unit=false}=options,R=Math.round;
  const f=frame.local_frame||0,phase=(f-115)*Math.PI/39;
  c.save();if(!unit)c.scale(4,4);c.translate(x-127,y-78);
  // The high crown lags the belly. Shift the reflected sky and gleams along with the upper rows.
  const offsets=runs.map((row,j)=>j<43?R(12*Math.sin(phase)*(1-j/43)**2)/4:0);
  const r=(x,y,w,h,col)=>{
    c.fillStyle=col;const i=R(x),k=R(y);
    for(let j=k;j<k+h;j++)c.fillRect(i+offsets[j],j,w,1);
  };
  for(let j=0;j<78;j++) for(const [i,w,col] of runs[j])r(i,j,w,1,col);
  function glints(col,...coords){for(let j=0;j<coords.length;j+=4)r(coords[j],coords[j+1],coords[j+2],coords[j+3],col)}
  // Bent patches of the summer clouds seen through the water.
  for(let x=10;x<188;x++){
    const v=(x-102)/92;
    const a=41-7*v*v+2*Math.sin(x/20+.45*Math.sin(phase));
    if(x<75||x>135){
      const m=x<76?x-10:187-x;
      const h=Math.max(1,Math.min(9,10-Math.floor(m/8)+R(Math.sin(x*.23)*2)));
      r(x,a,1,h,'#bcfff9a3');
      if(m<39)r(x,a+h,1,2,'#7becfbe7');
      if(m>15&&m<51)r(x,a-1,1,1,'#ebffff99');
    }
    if(x>40&&x<154){
      const b=54-6*Math.sin((x-51)*.025)+.005*(x-111)**2+1.3*Math.sin(phase-x*.05);
      if(x>=55&&x<149)r(x,b,1,2,'#9dfaff78');
      if(x>73&&x<135)r(x,b,1,1,'#e3ffff82');
    }
  }
  glints('#bafefaad',21,34,14,3,26,32,12,3,31,30,8,3,38,33,8,4,49,36,11,2,164,32,9,4,153,34,14,5,146,37,23,3,136,40,19,2,93,38,18,1,114,37,7,1);
  glints('#78f3ff',16,48,4,4,19,51,7,4,24,54,10,3,32,56,12,3,42,58,13,2,57,60,9,1,68,61,4,1,141,65,10,1,151,63,6,1,157,61,6,2,163,59,5,2,168,57,3,2,173,54,3,2,78,19,12,2,87,17,11,2,97,15,5,1);
  glints('#e9ffff',23,53,4,2,27,55,8,2,35,57,5,1,156,63,5,1,162,60,5,2,169,57,2,1,10,39,2,6,12,35,3,4,15,32,3,3,19,30,2,2,99,9,5,2,103,6,5,3,109,6,2,1);
  // A broad specular facet towards the sun and a string of short reflections around the belly.
  glints('#a3fbff',130,17,7,3,135,18,10,4,141,20,11,5,149,23,12,5,159,26,5,4,164,30,4,3,173,33,8,5,177,36,6,6);
  glints('#fffff4',133,17,5,3,137,18,6,4,142,20,6,4,146,21,6,5,151,23,6,5,156,25,4,4,161,29,2,2,173,33,5,4,176,36,5,5,180,41,2,2,166,30,2,2,118,10,3,1,121,11,4,1);
  glints('#c0fcff',91,68,8,1,100,69,7,2,108,71,10,2,117,72,13,3,131,73,6,1);
  glints('#ffffff',106,72,4,1,112,73,4,2,118,72,5,4,117,73,7,2,126,74,3,1,134,73,2,1);
  const b=Math.max(0,1-Math.abs(f-105)/9,1-Math.abs(f-147)/10);
  const n=R(b*4);if(n){r(120,72-n,1,4+n,'#fffde5');r(117-n,73,7+2*n,1,'#fffde5')}
  const sweep=R(4*Math.max(0,1-Math.abs(f-129)/12));
  if(sweep){const sx=R(145+(f-129)*.85),sy=R(21+(f-129)*.32);r(sx,sy-sweep,1,2*sweep+2,'#ffffe5');r(sx-sweep-1,sy,sweep*2+3,1,'#ffffff')}
  c.restore();
}
