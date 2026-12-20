const letters=[[57344, 122880, 122880, 122880, 126976, 258048, 423936, 931840, 1842176, 3677696, 7343616, 31459072, 65139584, 130278336, 1065599456, 4286808304, 4261412920, 983068, 2095118, 4194179, 1974144, 917504, 917504, 458752, 458752, 229376, 229376, 114688, 114688, 49152, 49152, 0], [0, 0, 8126464, 8372224, 8388352, 262016, 32256, 61440, 61440, 28672, 14708736, 33452032, 67106816, 8388592, 32752, 29664, 28672, 63488, 129024, 243712, 465920, 990720, 1969664, 3933952, 16254912, 32506336, 132120824, 2145386559, 4290772999, 2130706432, 0, 0], [786432, 3932160, 3935232, 3685376, 3700736, 3684352, 504903680, 536360960, 267925504, 3686392, 1589240, 1587440, 1587200, 133707776, 267927488, 66600944, 1587680, 1587200, 1587200, 1041774592, 2146975616, 1073233919, 1849855, 1841182, 1842176, 1842176, 1842176, 1842176, 1842176, 1841152, 1835008, 524288], [57344, 3268608, 15851520, 16368384, 3720960, 1887744, 63360512, 268427296, 536870880, 520101856, 260964464, 10485368, 2031160, 920632, 1018904, 523264, 63488, 3260416, 16769152, 16777088, 14741376, 14730112, 14730112, 14729600, 16564608, 7913856, 7913856, 3194880, 49152, 49152, 49152, 16384], [1835008, 3932672, 3936000, 3673600, 3673600, 3673600, 54005248, 133725696, 133988224, 134193120, 60788608, 27004416, 27033088, 27016704, 30379904, 27201528, 564006654, 599723580, 868158984, 1060343296, 1057083328, 2113990592, 2080405248, 2013267712, 51251232, 522074208, 1042053232, 1042053232, 2081976440, 2013274232, 805306424, 24]];
function sunShot(c,t){
  c.save();
  const sin=Math.sin, round=Math.round;
  function r(x,y,w,h,col){
    if(w<.5||h<.5)return;
    c.fillStyle='#'+col;c.fillRect(round(x),round(y),round(w),round(h));
  }
  function e(a,b){const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
  function spark(x,y,n){
    n=round(n);if(n<1)return;
    r(x-n,y,2*n+1,1,'fff592');r(x,y-n,1,2*n+1,'fff592');
    if(n>=3)r(x-1,y-1,3,3,'fffdf4')
  }
  const expand=e(7.22,7.44),puff=e(7.14,7.27);
  const bounce=e(7.34,7.45)-e(7.45,7.59);
  const R=22+round(14*expand+4*bounce),dx=round(18*e(7.27,7.62)+3*bounce);
  const x=160,y=67;
  r(0,0,320,180,'4daee3');
  ['55bdea','63cdec','70d6ed','87dfed','9aebf3','bceff2','d5f5ed'].forEach((a,i)=>r(0,14+17*i,320,166-17*i,a));
  function cloud(a,b,k){
    const z=a+round(t*k)+Math.sign(a-155)*dx;
    r(z+6,b,62,6,'c0e9f9');r(z,b,54,4,'f6ffea');r(z+6,b-6,48,7,'f6ffea');
    r(z+14,b-12,27,9,'fefff4');r(z+20,b-16,14,6,'fefff4');
    r(z+40,b-8,5,4,'dbf7f7');r(z+41,b-4,25,5,'dbf7f7');r(z+50,b-6,10,5,'fffeea');
    r(z+58,b-2,12,5,'fffeea');r(z-8,b+6,31,2,'ebfcf8');
    r(z+41,b+10,17,2,'ddf8f5');r(z+64,b+7,12,1,'e8fdef')
  }
  cloud(-24,45,2);cloud(35,83,1.4);cloud(188,36,2.5);cloud(254,90,1.3);
  r(22,96,34,2,'d6faf2');r(204,108,68,2,'f3ffef');
  for(let j=0;j<15;j++){
    let a=j*23-6,b=116+j*11%17;
    r(a,b,21,50,'73bacd');r(a,b,7,50,'69a6bf');r(a+3,b-4,11,4,'83c7d4');
    for(let k=0;k<4;k++)r(a+9,b+4+5*k,9,2,'b3e4dd')
  }
  // A distant pair of swifts.
  for(let j=0;j<2;j++){
    let a=round(16+(t-6)*10)-11*j,b=round(47+sin(t*3)*2)+9*j;
    let wing=round(2*sin(t*13+j));
    r(a,b,3,2,'3d7993');r(a-2,b-wing,2,2,'3d7993');r(a+3,b-wing,2,2,'3d7993');
    r(a-4,b-wing*2,2,1,'3d7993');r(a+5,b-wing*2,2,1,'3d7993')
  }
  function house(a,b,w,roof,cornice){
    r(a,b+3,w,69,'ffe7a0');r(a,b+3,13,66,'c78e68');r(a,b+3,w,6,'ac7357');
    for(let j=0;j<5;j++){
      let u=a+16+j*12;
      if(u+9>a+w)break;
      r(u,b+13,9,14,'aa6651');r(u+1,b+14,7,12,'316382');r(u+2,b+15,5,4,'7fd3d2');r(u-1,b+26,11,2,'fff3bb')
    }
    r(a-4,b,w+8,5,'255370');
    for(let j=0;j<5;j++){
      let W=w+6-6*j;
      r(a-3+3*j,b-3*j-3,W,3,roof);
      r(a-3+3*j,b-3*j-3,W,1,cornice);
      for(let k=5;k<W;k+=11)r(a-3+3*j+k,b-3*j-2,1,2,'18497177')
    }
    r(a+11,b-17,w-22,3,cornice)
  }
  house(94,153,66,'338794','67cfc0');house(165,147,68,'378aa6','58c2cb');
  r(50,93,12,33,'984e4b');r(55,93,7,33,'cd7350');r(49,93,15,4,'8b4948');r(49,91,15,2,'ffbb73');
  house(8,123,80,'246583','479cae');house(232,128,84,'278485','68cfaa');
  // Cat on the roof, ears and tail in silhouette.
  r(255,99,13,12,'3b4968');r(257,92,10,10,'3b4968');r(257,90,3,3,'3b4968');r(264,90,3,3,'3b4968');
  r(257,92,2,6,'f6be7c');r(260,95,2,2,'ffeca3');r(265,95,1,2,'ffeca3');
  for(let j=0;j<9;j++)r(266+j,107+round(j*.42*sin(t*4)-j*j*.08),3,3,'3b4968');
  for(let j=0;j<16;j++){
    let a=j*22,b=152+round(8*sin(j*7));
    r(a-7,b,36,30,'2f8272');r(a-5,b-6,29,17,'50ac5b');r(a,b-10,19,13,'80cc51');
    r(a+3,b-10,11,4,'cbeb77');r(a-1,b-7,6,4,'cbeb77');r(a+16,b+3,9,4,'80cc51')
  }
  // Glow and radiating pixels. The shape stays fixed after the first bounce.
  const kick=e(7.30,7.44)-e(7.44,7.76);
  if(kick>.1)r(0,0,320,180,kick>.6?'fff29d4a':'ffef9320');
  for(let j=0;j<4;j++){
    let q=R+7+j*6;r(x-q,y-q,q*2,q*2,'fff38522')
  }
  for(let j=0;j<16;j++){
    let ang=j*Math.PI/8,v=Math.cos(ang),w=sin(ang),base=R/Math.max(Math.abs(v),Math.abs(w));
    let length=round(5+2*sin(t*5+j*3)+kick*7)+(j%4?0:3);
    for(let k=0;k<length;k++){
      const q=base+6+k;
      r(x+q*v-1,y+q*w-1,3,3,k<length*.5?'ffdc51':'fffaa0')
    }
    if(j%2){
      let q=base+18+j%5+kick*13;
      spark(x+v*q,y+w*q,1+kick*4+2*sin(t*6+j))
    }
  }
  const X=x-R,Y=y-R,D=R*2;
  r(X,Y,D,D,'f58a29');r(X+2,Y+1,D-4,D-4,'ffb528');
  r(X+3,Y+2,D-6,D-8,'ffce27');r(X+4,Y+3,D-8,D-13,'ffe83d');
  r(X+1,Y,D-2,3,'ffff8a');r(X+3,Y+3,D-6,3,'fff773');r(X+1,Y+3,2,D-9,'fff887');
  r(X+7,Y+7,9,3,'ffffa5');r(X+7,Y+9,4,4,'ffffa5');r(X+19,Y+7,4,2,'ffffa5');
  r(x+R-8,y+R-10,4,4,'ff9a25');r(x+R-12,y+R-7,5,3,'ff9a25');
  const eyeY=y-3+round(e(11.28,11.51)*3),peep=e(11.44,11.62)-e(12.16,12.47);
  const blink=(t>7.17&&t<7.31)||(t>11.77&&t<11.88);
  for(let side of [-1,1]){
    const a=x+side*round(R*.44),b=y+round(R*.24),N=round(4+5*puff);
    let h=a+side*round(R*.20);
    r(h-N+1,b-N+2,N*2-2,N*2-4,'ffaa32');r(h-N,b-3,N*2,6,'ff9136');r(h-N+2,b-5,2*N-4,9,'ff9136');
    r(h-N+2,b-3,4,2,'ffc767');r(h-1,b-3,2,3,'ef7441');r(h+3,b-3,2,3,'ef7441');
    let by=eyeY-11-round(3*expand+peep*(side>0?6:1));
    r(a-4,by,8,2,'974639');r(a-5,by+1,2,2,'974639');r(a+3,by+1,2,2,'974639');
    if(blink){r(a-4,eyeY,8,2,'833c31');r(a+3*side-1,eyeY-2,2,2,'833c31')}
    else{
      const w=R>28?4:3,ey=a-round(peep*2);
      r(ey-w,eyeY-w,w*2,2*w+2,'6b3332');r(ey-w+1,eyeY-w-1,w*2-2,1,'6b3332');
      r(ey-w+1,eyeY-w,w*2-2,2*w,'462939');r(ey-w+1,eyeY-w+1,3,3,'ffffec');r(ey+1,eyeY+w-1,2,2,'db8142')
    }
  }
  if(t<7.14){r(x-4,y+6,8,2,'923c33');r(x-6,y+4,2,3,'923c33');r(x+4,y+4,2,3,'923c33')}
  else{
    const q=y+9+round(2*peep);
    r(x-4,q,8,3,'9b4237');r(x-6,q-2,3,3,'9b4237');r(x+3,q-2,3,3,'9b4237');
    r(x-2,q+3,4,1,'ff9633')
  }
  // Wooden reveal and sill.
  for(let a of [0,304]){
    r(a,0,16,180,'632f3c');r(a+2,0,11,180,'a35641');r(a+4,0,5,180,'c76c48');r(a+10,0,2,180,'ffad5a');
    r(a+1,32,2,33,'71373c');r(a+4,120,2,21,'93433b')
  }
  r(0,0,320,6,'723539');r(0,5,320,3,'da7d49');
  r(0,162,320,18,'8d4340');r(8,162,304,7,'ffbd70');r(0,169,320,3,'ffd88e');r(0,172,320,4,'c26b49');
  r(42,166,104,1,'ffdb8e');r(193,164,57,1,'ffdc91');
  c.restore()
}

function paintStory(c,t) {
 const R=Math.round, S=Math.sin, C=Math.cos, P=Math.PI;
 const clamp=k=>Math.max(0,Math.min(1,k)), mix=(a,b,x)=>a+(b-a)*x,
 e=(a,b)=>{const v=clamp((t-a)/(b-a));return v*v*(3-2*v)}, arc=(a,b)=>S(P*clamp((t-a)/(b-a)));
 function b(x,y,w,h,col) {if(w<.5||h<.5)return;c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
 const ink='#392039', bark='#713647',gold='#ffbb37',honey='#ed7826',light='#fff095',skin='#ffbf80',tone='#de7650',pink='#ffdf9d';
 function stick(x,y,X,Y,d,col) {
   let m=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)))||1;
   for(let j=0;j<=m;j++) b(mix(x,X,j/m)-d/2,mix(y,Y,j/m)-d/2,d,d,col)
 }
 const pop=(x,y,k,cl='#fffbc0')=>{if(k<.6)return; b(x-k,y,2*k+1,1,cl);b(x,y-k,1,2*k+1,cl);if(k>3)b(x-1,y-1,3,3,cl)};
 const tile=(x,y,w,h,col,top,shade)=>{
   b(x,y,w,h,ink);b(x+1,y+1,w-2,h-2,shade);b(x+1,y+1,w-4,h-4,col);b(x+1,y+1,w-3,1,top);b(x+1,y+2,1,h-4,top);
 };
 function stack(x,y,k) {
   c.save();c.translate(R(x),R(y));c.scale(k,k);
   for(let j=0;j<3;j++){
     let xx=[0,4,1][j],yy=-8*j;
     tile(xx,yy,33-j*2,9,['#376d77','#bd5051','#477895'][j],'#ffc475','#643345');
     b(xx+5,yy+2,26-j*2,5,'#e8be83');b(xx+6,yy+2,24-j*2,2,'#ffe8b5');b(xx+2,yy+2,1,5,'#ffbc64');
   }
   c.restore()
 }
 function desk(x,y,w,h) {
   tile(x,y,w,h,'#c26c38','#ffe67b','#8c4242');
   b(x+2,y+1,w-4,h-5,'#de8647');
   for(let j=0;j<40;j++){
     const n=(j*37+11)%(w-23);
     b(x+3+n,y+1+(j*7)%(h-6),4+j%17,1,j%3?'#da773f':'#f49e50')
   }
   for(let j=0;j<h-5;j++)b(x+w*.4-j*.34,y+j+1,w*.45,1,'#ffdf6a55');
   b(x+1,y+h-5,w-2,2,'#ffc168');b(x,y+h-2,w,1,bark)
 }
 function shirt(x,y,k){
   c.save(); c.translate(R(x),R(y));c.scale(k,k);
   tile(-33,1,22,37,'#2667a4','#74dcfb','#223e76');b(-32,9,19,4,'#4ea7df');
   tile(-19,1,41,42,gold,light,honey);
   tile(-23,-2,46,13,'#ffb527','#ffed78','#e46127');
   b(-12,8,30,4,honey);b(-4,7,19,3,'#fac265');
   tile(-14,-2,6,35,'#2469ac','#80d5ef','#18436c');b(-13,15,4,4,'#ffc461');
   tile(16,-1,6,34,'#2672a6','#80d5ef','#174167');
   for(let z of [-1,1]){b(4+z*6,11,2,11,'#fff1a0');b(4+z*6,20,2,3,'#ac5431')}
   c.restore()
 }
 const cues=[.08,.28,.52,1.04,1.32,1.56,1.72,2.52,2.68,2.8,2.96,3.2,3.6,3.76,3.88,4.12,4.4,5.2,5.4,5.68,5.84,6.08,6.36,7.6,7.8,8.08,8.32,8.6,9.4,10.64,10.88,11.08,11.2,11.48,11.76,11.88,12.08,12.24,12.4,12.56];
 function mouth(){
  let v=0;for(let j=0;j<cues.length;j++){let dur=Math.min(cues[j+1]?cues[j+1]-cues[j]+.02:.34, j===28?.46:.31);
   v+=arc(cues[j]-.03,cues[j]+dur-.03)*([10,16,28,37].includes(j)?1:.78)
  }return Math.min(v,1)
 }
 const paper='#fff2c9',line='#efa373',red='#cf5343',navy='#242039';
 function bar(u,v,x,y,w,k){stick(u,v,x,y,w+2,ink);stick(u,v,x,y,w,k)}
 function label(i,x,y,f,color){
  // Rasterized ink, exposed by stroke groups. The centre stroke of 常 lands last.
  if(f<=0)return;
  for(let j=0;j<32;j++){
   const m=letters[i][j]; for(let a=0;a<32;a++){
    if(!((m>>>a)&1))continue;
    let q=(j*.81+a*.19)/32;
    if(i===2)q=(a>16?.53:0)+.45*(.84*j+.16*(a%16))/32;
    if(i===3)q=j>17&&a>=13&&a<=18?.78+.22*(j-17)/15:(.77*j+.12*a)/36;
    if(f>=q)b(x+a,y+j,1,1,color)
   }
  }
 }
 function finger(x,y,up){
   // The fingertip always stays below the first row.
   const h=R(34+up*3);
   for(let j=0;j<2;j++){
    let k=j?0:2,col=j?skin:ink;
    b(x-16-k,y+4-k,14+2*k,h+17,col);
    b(x-14-k,y-k,10+2*k,6+2*k,col);
    b(x-19-k,y+h-2-k,37+2*k,35+2*k,col);
    b(x+15-k,y+h+8-k,12+2*k,23+2*k,col)
   }
   b(x-15,y+4,3,h+1,pink);b(x-12,y+2,7,2,'#ffe6b0');b(x-6,y+5,4,h-4,'#f39362');
   b(x-13,y+9,8,10,'#ffcfa3');b(x-11,y+7,6,3,'#ffdbb2');b(x-11,y+21,7,1,tone);
   for(let i=0;i<3;i++)tile(x-3+i*9,y+h-4+i*3,11,17,skin,pink,tone);
   b(x-17,y+h+15,25,6,'#ffaa6a');tile(x-22,y+h+26,49,18,gold,light,honey);
   tile(x-26,y+h+35,58,50,gold,light,honey)
 }
 function pen(x,y,lit){
   // The nib sits at the origin, the fingers grip the clear section below the engraving.
   x=R(x);y=R(y);
   c.save();c.translate(x,y);
   for(let j=0;j<23;j++){let w=R(2+Math.min(j*.54,(25-j)*.79));b(j*.73-w/2,-j,w,2,navy);if(w>6)b(j*.73+w/2-3,-j,2,1,'#623f52')}
   for(let [k,m,off] of [[ink,16,0],['#b85a26',13,0],['#f1a23d',9,1],['#ffe279',3,4]])stick(15+off,-21,128+off,-169,m,k);
   for(let j=0;j<2;j++){
     let x=16+6*j,y=-21-8*j;
     bar(x-6,y-4,x+6,y+4,4,'#276272');stick(x-4,y-6,x+7,y+1,2,'#ffe682')
   }
   tile(69,-67,45,47,gold,light,honey);
   tile(38,-66,43,41,skin,pink,tone);
   for(let j=0;j<3;j++)tile(39+j*7,-65+j*10,23-j*3,13,skin,pink,tone);
   tile(27,-60,14,30,skin,pink,tone);b(29,-41,8,7,'#ffdbb0');
   if(lit)pop(-2,-4,lit);
   c.restore()
 }
 const grid=(a)=>61+43*a;
 function page(){
   desk(-10,-5,344,194);
   b(10,19,293,163,'#894439');tile(3,12,292,183,'#2b8587','#87e1b4','#153c50');
   b(8,11,281,174,'#edb67a');b(9,9,276,174,paper);b(12,9,273,2,'#fffbe2');
   b(16,10,7,170,'#d98658');b(18,10,3,170,'#fdc992');b(23,10,10,170,'#ffdda6');
   for(let j=0;j<4;j++){tile(11,25+44*j,16,6,'#50677d','#c4d8c1','#685055')}
   for(let j=0;j<4;j++){
     b(39,39+44*j,217,1,j===0?red:line);b(39,38+44*j,217,1,'#f8c38f');
     for(let n=0;n<21;n++)b(40+n*10,61+44*j,3,1,'#eea97760')
   }
   for(let j=0;j<6;j++)b(39+j*43,40,1,132,line)
   b(39,34,217,1,'#d86853');b(39,30,39,2,'#db735a');b(39,26,17,2,'#e7956f');
   b(224,24,32,1,'#e6855e');b(236,20,20,1,'#e6855e');
   for(let j=0;j<160;j++) b(38+(j*79)%240,12+(j*43)%170,1+(j%3),1,'#ab61390e')
   for(let j=0;j<170;j++){let u=R(170-j*.75);b(u,10+j,64,1,'#fffbd953');b(u-20,10+j,8,1,'#fffbd93d')}
   // A little clipping of the ink stone and resting brush at the edge.
   tile(301,40,37,68,'#54465a','#907180','#34263e');tile(306,45,31,55,'#261e30','#43304a','#151626');
   b(309,50,2,21,'#8d7a90');b(311,48,6,2,'#8d7a90');
   const q=e(5.32,5.82), heatX=R(grid(2)+86*q),heatY=R(45-7*arc(5.32,5.82));
   const read=t>=7.6, top=45;
   const readTimes=[7.6,7.8,8.08,8.32,8.60];
   const writeTimes=[.02,.27,6.03,6.34,.51],ends=[.24,.48,6.32,6.77,.82];
   let fingerX=0,fy=0;
   for(let j of [0,1,2,3,4]){
      let x=j===4?heatX:grid(j),y=j===4?heatY:top;
      const f=clamp((t-writeTimes[j])/(ends[j]-writeTimes[j]));
      let accent=read?arc(readTimes[j]-.07,readTimes[j]+.29):0;
      if(t>5.4&&t<6.8&&(j===2||j===3)){
        c.globalAlpha=.45*arc(5.44,6.85);b(x-20,41,40,40,'#ffc730');c.globalAlpha=1
      }
      if(read&&(j===2||j===3))b(x-20,42,40,39,'#ffdf75')
      if(accent>.02){b(x-20,42,40,39,'#ffc348');b(x-16,78,32,2,'#c74b2d')}
      label(j,x-16,y,f,read&&j>=2&&j<4?'#9a301f':navy);
   }
   if(t<2.49){
     const u=e(.79,1.01),x=grid(0)+43*e(1.23,1.42)+43*e(1.59,1.76);
     const tap=arc(.96,1.26)+arc(1.34,1.63)+arc(1.72,2.15);
     fingerX=x+9;fy=191-u*96-9*tap-23*e(2.08,2.4);
     b(x-13,80,26*clamp(tap),2,red);
     finger(fingerX,Math.max(fy,84),tap);
     const j=t<.27?0:t<.51?1:2;
     const ff=clamp((t-writeTimes[j===2?4:j])/(ends[j===2?4:j]-writeTimes[j===2?4:j]));
     pen(grid(j)-10+ff*20+7*S(4*P*ff)+88*e(.80,1.08),top+ff*30-44*e(.80,1.04),0)
   }else if(t<7.2){
     if(t<5.97){
      let u=e(5.08,5.37);pen(291-147*u,87-51*u,0);
      pop(190,27,4*arc(5.53,5.94));pop(149,58,4*arc(5.49,5.91))
     }else{
      let k=t<6.34?2:3;
      let f=clamp((t-writeTimes[k])/(ends[k]-writeTimes[k]));
      let xx=grid(k)+(k===2?(f<.5?-6:7)+S(8*P*f)*6:11*S(f*P*6)*(1-e(6.60,6.70)));
      let yy=top+29*(k===2?(f*2)%1:f);
      pen(xx+85*e(6.75,6.95),yy-70*e(6.75,6.95),5*arc(6.73,6.96))
      pop(grid(3),79,7*arc(6.77,6.99),'#ff9d12');pop(grid(3)+6,71,6*arc(6.81,7.05))
     }
   }else{
     const x=grid(0)+43*(e(7.64,7.8)+e(7.89,8.08)+e(8.16,8.32)+e(8.41,8.6));
     b(46,86,x-31,2,red);
     pop(x+11,87,3,'#e16d26');
     finger(x+9,91+2*S(t*15)+26*e(8.8,9.10),0)
   }
 }
 function water(x,y,k,squish){
   c.save();c.translate(R(x),R(y));c.scale(k*(1+squish*.55),k*(1-squish*.38));
   for(let j=-18;j<=0;j++){
     const w=R(j< -7?(18+j)*.65+1:Math.sqrt(64-(j+7)**2));
     b(-w,j,w*2,2,'#225075');b(-w+1,j,w*2-2,1,j>-6?'#24ade0':'#60eff9');
     if(j>-12&&j<-4)b(2-w,j,2,1,'#edffed')
   }
   b(-4,-2,7,2,'#81fafa');b(-1,-14,2,3,'#ffffff');c.restore()
 }
 function heldBrush(x,y,z,drip){
   c.save();c.translate(R(x),R(y));c.scale(z,z);
   tile(-9,-85,18,93,'#e78e37','#ffdd61','#a14b26');b(5,-78,2,74,light);
   for(let y of [-87,7]){tile(-10,y,20,9,'#275666','#73a797',navy);b(-8,y+8,16,2,light)}
   for(let j=0;j<24;j++){let w=R(13*(1-(j/24)**1.4)); b(-w/2-j*j*.015,17+j,w,1,j<3?'#a4582d':navy)}
   if(drip>0){
      let k=R(7*drip);
      b(-7-k,39-k/3,2*k,2*k,navy);b(-7-k,38,1,4,'#43345a');b(-7-k+3,41,3,2,'#bacafa');if(k>5){b(-10,45,2,2,light);b(-5,45,2,2,light)}
   }
   tile(-28,-15,23,31,gold,light,honey);
   tile(-19,-22,16,28,skin,pink,tone);tile(-16,-11,19,13,skin,pink,tone);
   for(let j=0;j<3;j++)tile(4,-19+j*8,14,10,skin,pink,tone);
   c.restore()
 }
 function arm(x,y,X,Y,w){
    let k=mix(x,X,.53), l=mix(y,Y,.53)+11;
    for(const [d,shade,o] of [[w+3,ink,0],[w,honey,0],[w-4,gold,-2],[4,light,3-w/2]]) {
      stick(x,y+o,k,l+o,d,shade);stick(k,l+o,X,Y+o,d,shade);
    }
    tile(X-9,Y-w*.44,14,w*.96,'#ee8930',light,'#b8502f');
    b(X-6,Y-w*.34,2,w*.58,gold)
 }
 function boySweat(){
   const drop=e(2.62,3.34),pat=arc(3.33,3.48),idea=e(4.16,4.52),lift=e(2.32,3.22),inward=e(3.4,3.87),away=e(4.44,5.11);
   let x=R(150+4*S(t*6)+12*idea-5*drop);
   let y=R(74+3*S(6*t)+7*inward-11*idea+4*arc(4.72,5.08));
   c.save(); c.translate(-214,-24);c.scale(2.25,2.25);room(c,t,0);c.restore();b(0,0,320,180,'#5e2a522c');
   shirt(x-8,y+43,3.05);
   // Lean into the drop. The fingertip catches it on the accented word.
   let fx=R(x-65+7*lift+19*inward), fy=R(174-46*lift+5*pat+19*inward+52*away);
   arm(x-41,y+66,54,173,25);bar(54,173,fx-24,fy+16,24,honey);
   heroHead(c,x,y,3,-.95+1.74*idea,.62+.24*inward-idea,Math.max(arc(2.39,2.56),arc(3.39,3.57),arc(4.16,4.3)),t<3.55?'pant':t<4.26?'focus':'happy',t,mouth());
   const bx=R(256+6*S(5*t)-10*away),by=R(142+4*S(8*t)-20*idea+43*away);
   arm(x+44,y+71,bx-21,by,24);heldBrush(bx,by,.95,0);
   tile(fx-50,fy+9,33,42,gold,light,honey);
   tile(fx-33,fy+7,33,27,skin,pink,tone);
   tile(fx-25,fy,39,13,skin,pink,tone); b(fx+2,fy+3,8,4,'#ffd295');
   for(let i=0;i<3;i++)tile(fx-19,fy+11+7*i,20-3*i,10,skin,pink,tone)
   let wx=mix(x-37,fx,e(2.61,3.29)), wy=mix(y-3,fy,Math.pow(drop,1.85));
   water(wx,wy,.37+.75*e(2.26,3.19),pat);
   if(t>3.3&&t<3.85){
     for(let i=0;i<5;i++){const r=arc(3.3,3.85),ang=3.38+.62*i;
       b(fx+C(ang)*24*r,fy-7+r*22*S(ang),3*r,4*r,'#82faff')}
   }
   pop(wx-7,wy-11,4*arc(3.48,3.95));pop(x+53,y-25,6*arc(4.33,4.99));
   for(let j=0;j<3;j++) {
     let a=-1.07+j*.48,k=arc(4.22,5);
     if(k>.2)bar(x+74+7*C(a),y-26+7*S(a),x+74+(7+15*k)*C(a),y-26+(7+15*k)*S(a),3,light)
   }
 }
 function notice(){
   let wake=e(9.19,9.49),jump=arc(9.32,9.81),lean=e(9.66,10.33);
   let x=R(117-16*wake+29*lean),y=R(90-11*wake-9*jump+S(t*6)*2);
   c.save();c.translate(-142-R(38*lean),-10);c.scale(1.9,1.9);room(c,t,0);c.restore();
   for(let i=0;i<75;i++)b(310-i*2,0,2,180,'#ffcf5324');
   shirt(x-8,y+43,3);
   heroHead(c,x,y,3,.5+.5*wake,.84-1.84*wake,Math.max(arc(9.16,9.34),arc(10.18,10.34)),t<9.24?'happy':'wow',t,t<9.82?mouth():.34+mouth()*.55);
   let xx=220+8*jump-11*lean,yy=163-19*wake-8*jump;
   arm(x+36,159,xx-17,yy+3,23);heldBrush(xx,yy,.74,0);
   for(let j=0;j<3;j++){
     let a=3.08+j*.53,k=arc(9.29,9.93);
     if(k>.14)bar(x-64+4*C(a),y-20+4*S(a),x-64+17*k*C(a),y-20+17*k*S(a),3,'#fff08b')
   }
   if(t>9.35){pop(x+32,y+4,3*arc(9.36,9.91));pop(x,y+3,3*arc(9.38,9.84))}
 }
 function inkDot(){
   desk(-5,-4,332,190);
   tile(-12,33,288,164,'#349389','#7be5c6','#184859');b(0,29,272,162,paper)
   for(let j=0;j<4;j++)b(0,43+j*43,248,1,line);
   for(let j=0;j<6;j++)b(10+j*43,44,1,135,line);
   for(let j=0;j<5;j++)label(j,-27+j*43,49,1,navy);
   const q=e(12.56,12.99);
   tile(48,121,144,74,gold,light,honey);tile(39,121,40,71,honey,light,'#b04f26');
   for(let i=0;i<4;i++)b(47+i*8,125,3,70,gold);
   heldBrush(233,35-6*q,2,q);
   pop(208,114,4*arc(12.67,13))
 }
 c.save();c.imageSmoothingEnabled=false;
 if(t<2.25)page();
 else if(t<5.08)boySweat();
 else if(t<6.955)page();
 else if(t<7.75)sunShot(c,t);
 else if(t<9.0)page();
 else if(t<11.17)notice();
 else if(t<12.57)sunShot(c,t);
 else inkDot();
 c.restore()
}

let surface,mini,screenCtx,inkCtx;
export async function mount(root,context){
 surface=document.createElement('canvas');surface.width=1280;surface.height=720;
 surface.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
 root.appendChild(surface);screenCtx=surface.getContext('2d');screenCtx.imageSmoothingEnabled=false;
 mini=document.createElement('canvas');mini.width=320;mini.height=180;inkCtx=mini.getContext('2d')
}
export async function renderAt(context){
 const t=(context.global_frame-context.start_frame)/24;
 paintStory(inkCtx,t);screenCtx.drawImage(mini,0,0,1280,720)
}
export async function dispose(){if(surface)surface.remove();surface=null;mini=null;screenCtx=null;inkCtx=null}
