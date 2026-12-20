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
  // Pick up the last pose from the first enlargement. One inflation on pang.
  const prep=e(7.61,7.92), expand=e(7.86,8.19),puff=1+prep*.35;
  const shock=e(7.96,8.23)-e(8.23,8.60);
  const R=36+round(13*expand),dx=round(18+17*e(7.95,8.40));
  const x=160,y=67;
  r(0,0,320,180,'4daee3');
  ['55bdea','63cdec','70d6ed','87dfed','9aebf3','bceff2','d5f5ed'].forEach((a,i)=>r(0,14+17*i,320,166-17*i,a));
  function cloud(a,b,k){
    const z=a+round((t+5.5)*k)+Math.sign(a-155)*dx;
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
    let a=round(16+(t-.5)*10)-11*j,b=round(47+sin(t*3)*2)+9*j;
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
  // A startled rooftop cat: tuck, take off, stretch the paws, then settle.
  const fly=Math.max(0,1-((t-8.36)/.22)**2),surprise=e(8.08,8.19);
  const land=e(8.51,8.59)-e(8.59,8.72);
  const catX=round(7*surprise),catY=round(-21*fly+3*land);
  r(251+catX,111,23,2,'28656c');
  function cat(u,v,w,h,col='3b4968'){r(u+catX,v+catY,w,h,col)}
  cat(255,99,13,12-3*land);
  cat(257-2*surprise,92,10,10);cat(257-2*surprise,90,3,3);cat(264-2*surprise,90,3,3);
  cat(257-2*surprise,92,2,6,'f6be7c');cat(260-2*surprise,95,2,2+surprise,'ffeca3');cat(265-2*surprise,95,1+surprise,2+surprise,'ffeca3');
  if(fly>0){cat(256,110,3,5*fly);cat(264,110,3,5*fly);cat(255,110+5*fly,4,2);cat(263,110+5*fly,4,2)}
  for(let j=0;j<9;j++)cat(266+j,107+round(j*.42*sin(t*4)-j*j*.08-surprise*j*.8),3,3);
  if(t>8.1&&t<8.48){spark(253,70,3);spark(280,63,2)}
  for(let j=0;j<16;j++){
    let a=j*22,b=152+round(8*sin(j*7));
    r(a-7,b,36,30,'2f8272');r(a-5,b-6,29,17,'50ac5b');r(a,b-10,19,13,'80cc51');
    r(a+3,b-10,11,4,'cbeb77');r(a-1,b-7,6,4,'cbeb77');r(a+16,b+3,9,4,'80cc51')
  }
  // Heat ripples rise above the tiles.
  for(let j=0;j<4;j++){
    const x=[34,72,240,293][j],b=round(97+6*sin(t*5+j));
    for(let k=0;k<8;k++)r(x+2*sin(t*9+j*2+k*.64),b-k*3,2,3,expand>.5?'fff7a6b0':'ffffdd65')
  }
  const kick=shock;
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
  r(X+3,Y+2,D-6,D-8,'ffce27');r(X+4,Y+3,D-8,D-13,expand>.6?'ffde3b':'ffe83d');
  r(X+1,Y,D-2,3,'ffff8a');r(X+3,Y+3,D-6,3,'fff773');r(X+1,Y+3,2,D-9,'fff887');
  r(X+7,Y+7,9,3,'ffffa5');r(X+7,Y+9,4,4,'ffffa5');r(X+19,Y+7,4,2,'ffffa5');
  r(x+R-8,y+R-10,4,4,'ff9a25');r(x+R-12,y+R-7,5,3,'ff9a25');
  const eyeY=y+round(3*prep-5*expand),peep=e(7.24,7.54)-e(7.83,8.02);
  const blink=t>7.71&&t<8.07;
  for(let side of [-1,1]){
    const a=x+side*round(R*.44),b=y+round(R*.24),N=round(4+5*puff);
    let h=a+side*round(R*.20);
    r(h-N+1,b-N+2,N*2-2,N*2-4,'ffaa32');r(h-N,b-3,N*2,6,'ff9136');r(h-N+2,b-5,2*N-4,9,'ff9136');
    r(h-N+2,b-3,4,2,'ffc767');r(h-1,b-3,2,3,'ef7441');r(h+3,b-3,2,3,'ef7441');
    let by=eyeY-14-round(6*expand+peep*(side>0?6:1)+3*shock);
    r(a-4,by,8,2,'974639');r(a-5,by+1,2,2,'974639');r(a+3,by+1,2,2,'974639');
    if(blink){
      for(let j=-2;j<=2;j++)r(a-4+2*Math.abs(j)*side,eyeY+2*j-3,5,3,'833c31')
    }
    else{
      const w=4+round(2*expand),ey=a-round(peep*2)+round(2*e(8.44,8.67));
      r(ey-w,eyeY-w,w*2,2*w+2,'6b3332');r(ey-w+1,eyeY-w-1,w*2-2,1,'6b3332');
      r(ey-w+1,eyeY-w,w*2-2,2*w,'462939');r(ey-w+1,eyeY-w+1,3,3,'ffffec');r(ey+1,eyeY+w-1,2,2,'db8142')
    }
  }
  if(t<7.62){
    r(x-4,y+9,8,3,'9b4237');r(x-6,y+7,3,3,'9b4237');r(x+3,y+7,3,3,'9b4237')
  }else if(t<8.16){
    const n=round(2+3*prep);
    r(x-n,y+7,n*2,10,'843740');r(x-n-1,y+9,n*2+2,6,'843740');r(x-2,y+13,4,3,'ff8551')
  }else{
    r(x-7,y+12,14,4,'893843');r(x-10,y+9,20,5,'893843');r(x-13,y+7,4,5,'893843');r(x+9,y+7,4,5,'893843');
    r(x-5,y+13,10,3,'ff8772');r(x-3,y+15,6,9,'ff8993');r(x-2,y+23,4,2,'c55651');r(x,y+16,1,4,'e26971')
  }
  if(t>8.21){
    const down=e(8.23,8.94),h=round(7*e(8.21,8.43)),a=x+R-9,b=y-29+round(31*down);
    if(h>0){
      for(let j=0;j<h;j++){const w=1+Math.floor(j*.8);r(a-w,b-h+j*2,2*w+1,2,'2c98c3');r(a-w+1,b-h+j*2,2*w-1,2,'68eaff')}
      r(a-h*.78,b+h-2,round(h*1.56),3,'2c98c3');r(a-h*.51,b+h,round(h*1.02),2,'2c98c3');r(a-3,b+h-2,6,2,'68eaff');r(a-2,b+1,2,3,'fcffee')
    }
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
 const lip=0;
 const night='#1b142e',indigo='#302852',sheen='#8673b2',aqua='#98f5ee', peach='#fc8670';
 function comma(x,y,size,mood,gesture,dir){
   const wave=S(t*12),n=R,blink=arc(.68,.81)+arc(2.26,2.4)+arc(3.59,3.72)+arc(5.68,5.82);
   c.save();c.translate(n(x),n(y));c.scale(size,size);
   const lift=mood==='joy'?6:0;
   for(let k of [-1,1]){
      const handY=gesture===k?-10:gesture===2?-10+2*wave:2+2*S(t*10+k)-lift, handX=k*(gesture===k?24:19);
      stick(12*k,3,handX,handY,3,night);
      b(handX-3,handY-2,6,5,night);b(handX-2,handY-3,4,7,night);b(handX,handY-2,2,1,sheen);
      if(gesture===k)stick(handX,handY,handX+4*k,handY-3,3,night)
   }
   // Bent, tapering tail and a moving blue glint make a walking punctuation mark.
   for(let j=0;j<15;j++){const xx=7-.09*j*j+2*S(t*7+j/4),ww=11-j*.62;b(xx-ww/2,j+8,ww,2,night);if(j<11)b(xx+ww*.2,j+8,1,1,sheen)}
   for(let j=-14;j<=13;j++){
     let w=n(Math.sqrt(14.4*14.4-j*j));b(-w,j,2*w,1,night);
     if(j>=-12&&j<9)b(-w+2,j,w*2-4,1,indigo);
     if(j>-11&&j<2)b(-w+2,j,w*2-5,1,'#48406e');
     if(j>-11&&j<-4)b(-w+3,j,3,1,sheen);
   }
   b(-7,-12,8,1,'#aba3ea');b(-10,-9,4,3,'#e4feff');b(-7,-10,3,2,'#fbffff');b(8,-8,2,2,sheen);
   const d=n(dir*1.6);
   for(const k of [-1,1]){
     let xx=k*5+d;
     const h=Math.max(1,n((mood==='alarm'?7:5)*(1-blink)));
     if(mood==='joy'){b(xx-2,-1,5,1,'#fffcb0');b(xx-1,-2,3,1,light);b(xx-2,0,1,1,light);b(xx+2,0,1,1,light)}
     else{
       b(xx-2,2-h,4,h,'#fff293');if(h>2)b(xx-1,2-h,2,2,'#fff');
       b(xx-2,-h-1,4,1,'#ac96c7')
     }
     b(k*9-2+d,3,4,2,'#db6580');b(k*9-1+d,3,2,1,'#ffb080')
   }
   let gap=n(4*lip)+(mood==='alarm'?1:0);
   b(d-3,4,6,2+gap,night);b(d-2,5,4,gap,'#bd4771');b(d-2,5+gap,4,1,'#ff9b88');
   if(mood==='joy')b(d-2,4,4,1,'#fffac6');
   c.restore()
 }
 function lastShoe(t){const e=()=>1,arc=()=>0;
 function treat(){
   const edge='#502b3d', pink1='#ff87ac',pink2='#ffdae0',pink3='#df507a',linePink='#8b3656',shoeRed='#ed4545',shoeShadow='#b72e48',white='#fff7da';
   // One moving shot. The drip stays in world coordinates through the tilt to the shoe.
   const flow=e(9.73,10.92),drop=clamp((t-11.04)/.64),wet=e(11.68,12.1);
   let Y=74+60*flow+11*drop+244*drop*drop;
   let cam=R(27*flow+46*drop+244*drop*drop+4*arc(11.69,11.86));
   c.save();c.translate(0,-cam);
   b(0,0,320,500,'#a4e8ed');b(0,13,320,80,'#cdf2e1');b(0,72,320,170,'#f0cf8e');
   for(let j=0;j<4;j++){
     b(j*94-32,26+j%2*18,88,139,'#edb070');b(j*94-32,26+j%2*18,13,139,'#c97a47');
     for(let k=0;k<3;k++)tile(j*94-9,k*36+50,36,26,'#4085a6','#c7f2e5','#295371');
   }
   for(let j=0;j<17;j++){
     let xx=j*22-9,yy=141+S(j*7)*9;
     b(xx,yy,28,41,'#346b60');b(xx+3,yy-4,25,29,'#70b457');b(xx+6,yy-6,15,8,'#b7da6b')
   }
   b(0,178,320,37,'#ffe29a');b(0,188,320,22,'#d39970');b(0,208,320,300,'#d6a079');
   for(let j=0;j<6;j++){
     const y=216+48*j;
     for(let k=0;k<5;k++){
       const x=k*109-(j%2)*62-16;
       b(x,y,106,46,'#fac78a');b(x,y,106,4,'#ffe5a6');b(x+5,y+6,97,39,'#f8bd80');
       b(x+16,y+18,12,3,'#ffd69b');b(x+39,y+31,21,2,'#eca577');b(x+45,y+12,4,2,'#dc9166')
     }
   }
   for(let j=0;j<220;j++)b(265-j*.65,275+j,256,1,'#92507531');
   tile(216,183,65,218,'#ffc48b','#ffddaa','#ce745c');
   b(219,194,17,155,'#ed9962');b(263,215,12,122,'#ffdaa1');
   for(let j=0;j<226;j++){
     let n=R(243-j*.32);b(n,j,320-n,1,'#1e525c');b(n+4,j,320-n,1,'#3da590');b(n+12,j,50,1,'#66d5a5');b(n+25,j,13,1,'#9bf0b8')
   }
   b(175,217,145,8,'#226266');b(179,210,141,4,'#ffefa8');b(184,229,136,5,'#f6f4cb');
   tile(210,314,76,91,white,'#fff','#deb3a0');b(212,318,72,6,'#65d6ae');b(212,332,72,3,'#41ab9a');
   // Palm, cone and fingers, with the melt following their left silhouette.
   bar(206,131,334,171,45,skin);stick(224,116,330,149,6,pink);
   tile(124,87,108,64,skin,pink,tone);
   for(let j=0;j<107;j++){
     let w=R(53-45*j/107);
     b(156-w,62+j,w*2,1,'#78353a');b(158-w,62+j,2*w-4,1,'#f4ae4c');
     for(let h=4;h<2*w-4;h++)if(((h-w+j+108)%18<2)||((h-w-j+180)%18<2))b(156-w+h,62+j,1,1,'#bf6736')
   }
   tile(102,65,110,13,'#f4ae4c','#ffe28c','#bf6736');
   for(let j=0;j<3;j++){let x=109+6*j;tile(x,88+j*19,61-4*j,22,skin,pink,tone);b(x+7,94+j*19,18,8,'#ffdda8');b(x+33,94+j*19,2,6,'#eb8957')}
   tile(180,77,28,59,skin,pink,tone);b(185,82,16,16,'#ffdbac');
   for(let j=-44;j<30;j++){
      let w=R(58*Math.sqrt(1-(j/46)**2));
      b(156-w,53+j,w*2,1,linePink);b(159-w,53+j,2*w-6,1,j>15?pink3:pink1);
      if(j<-18)b(166-w,55+j,Math.max(1,1.38*w),1,'#ffb5c9')
   }
   for(let j=0;j<4;j++){tile(103+25*j,67,29,12+(j%2)*6,pink1,pink1,pink3);b(106+j*25,64,23,10,pink1)}
   for(let j=0;j<4;j++){let x=143+13*j; b(x,56+4*(j%2),6,5,'#ee678f');b(x-21,42+4*(j%2),5,2,'#ffbaca')}
   for(let j=0;j<3;j++)b(118+j*11,19+4*(2-j),9,4,pink2);
   for(let j=0;j<12;j++){let x=124+(j*29)%68,y=27+(j*31)%38;
     b(x,y,j%2?7:3,j%2?3:6,[pink2,'#e24760','#ee8055','#fff2ad'][j%4])}
   b(120,27,19,6,pink2);b(116,32,8,9,pink2);
   const dropX=113+10*flow;
   for(let j=0;j<58*flow;j++){
     let w=R((1-j/120)*12),x=112+10*j/58;
     b(x-w/2,75+j,w+2,1,linePink);b(x-w/2+1,75+j,w,1,pink1);b(x-w/2+2,75+j,2,1,pink2)
   }
   // White toe, double eyelets, stitching and flexible sole.
   const tuck=arc(11.68,11.97),wiggle=arc(12.83,13.16)+.7*arc(13.19,13.53);
   b(61,449,246,17,'#86546348');b(85,453,206,10,'#80465561');
   c.save();c.translate(0,R(4*tuck-5*wiggle));
   tile(183,355,110,82,shoeRed,'#ff926a',shoeShadow);
   b(211,355,70,14,edge);b(219,354,58,9,'#dca79c');b(217,369,69,10,shoeShadow);
   for(let j=0;j<53;j++){
     const x=R(194-1.8*Math.min(44,j));
     b(x,367+j,292-x,1,edge);b(x+4,367+j,284-x,1,shoeRed);
     b(x+11,367+j,18,1,'#ff7854')
   }
   tile(67,415,227,41,'#ffd9af',white,'#bd7771');b(72,442,215,5,'#e69364');
   b(78,407,102,30,edge);b(86,397,88,22,edge);b(102,389,56,17,edge);
   b(106,393,50,10,white);b(90,401,77,27,white);b(81,412,90,22,white);
   b(88,421,78,11,'#f9dcae');b(70,433,220,5,white);b(118,401,24,4,'#fff');
   b(173,410,117,23,shoeRed);b(284,393,6,41,shoeShadow);
   for(let j=0;j<3;j++){let x=200-j*13,y=379+j*11;
     tile(x,y,10,10,shoeShadow,edge,edge);stick(x+5,y+6,x-14,y-8,6,white)}
   b(236,389,10,30,'#fff6b5');b(226,399,30,10,'#fff6b5');b(241,405,4,5,'#ffe295');
   if(t>=11.68){
     let w=R(12+21*wet+6*tuck);
     b(123-w,389,2*w,10,linePink);b(124-w,387,2*w-2,10,pink1);
     b(117,390,12,11+18*wet,pink3);b(118,389,9,10+18*wet,pink1);
     b(102,389,8,6+12*wet,pink1);b(138,391,7,4+8*wet,pink1);b(108,389,22,3,pink2);b(119,394,2,16*wet,pink2);
     // The shoe joins the joke with a smiling face under its strawberry fringe.
     const happy=e(12.51,12.95);
     if(happy>0){
       c.globalAlpha=happy;
       for(let x of [98,149]){b(x,412,11,3,edge);b(x+3,409,6,4,edge);b(x,418,11,4,'#ff9984')}
       b(119,421,16,4,edge);b(123,424,9,3,edge);b(123,423,9,2,'#fe8076');c.globalAlpha=1
     }
   }
   c.restore();
   if(t<11.68){
     let x=dropX,y=Y;
     if(drop>0&&drop<.21){b(120,129,6,(y-124),'#df507a');b(121,129,3,y-124,pink1)}
     let k=.48+.52*e(10.23,11.18);
     c.save();c.translate(R(x),R(y));c.scale(k,k*1.15);
     for(let j=-20;j<10;j++){
       let w=j<-3?R(1+(j+20)*.56):R(Math.sqrt(121-(j+1)**2));
       b(-w,j,2*w,1,linePink);if(w>=2)b(-w+2,j,2*w-4,1,pink1);
       if(j>-9&&j<3)b(-w+4,j,3,1,pink2)
     }c.restore();
     if(drop>.22){b(x+22,y-49,2,32,'#fff2ad');b(x-19,y-28,2,22,white);b(x+11,y-27,1,9,white)}
   }else{
     let u=clamp((t-11.68)/.43),j=arc(11.68,12.11);
     for(let z=-3;z<=3;z++){
       let x=123+u*z*26,y=389-j*(51-4*Math.abs(z))+u*9;
       b(x,y,8*j,11*j,linePink);b(x+1,y+1,6*j,8*j,pink1)
     }
     pop(73,372,8*arc(12.28,12.93),white);pop(168,369,9*arc(12.61,13.24),white);pop(110,366,7*arc(13.08,13.81),white)
   }
   c.restore()
 }
 treat();}
 const soundInk=[786432, 1835008, 4070400, 1981496, 931964, 473208, 14921840, 33521760, 33550336, 4194178, 1966031, 1842974, 14572574, 32435740, 31977056, 16775008, 8388528, 4145072, 3948472, 16662044, 32472860, 33554334, 67108831, 63959006, 58819548, 16777420];
 const cues=[.16,.36,.56,.72,.88,1.04,1.76,1.96,2.16,2.4,2.6,2.84,3.72,3.88,4.16,4.36,4.48,5.04,5.28,5.64,5.88,6.12,6.32,6.52,7.24,7.52,7.76,8,8.24,8.36,8.52,9.16,9.28,9.4,9.6,9.76,9.92,10.12];
 const voice=Math.max(...cues.map((v,j)=>arc(v-.025,v+Math.min(.24,(cues[j+1]||10.5)-v))));
 function yum(){
   const z=e(.05,.8),chew=arc(.49,.94);
   c.save();c.translate(R(z*19),-R(77*z));c.scale(1+z*.86,1+z*.86);c.translate(-R(47*z),0);
   lastShoe(13.92+t);
   if(chew>.01){
     b(119,104,16,4+5*chew,ink);b(122,106,10,3+5*chew,'#cd4063');
     b(123,106-8*chew,7,5+8*chew,'#ff879a');b(124,106-8*chew,4,1,'#ffdac4')
   }
   let k=arc(.13,1.32);
   for(let j=0;j<2;j++){
     const x=R(82+j*83+S(t*8+j)*2),y=R(70-z*16+j*8);
     c.save();c.translate(x,y);c.scale(k,k);
     for(let p of [-1,1]){b(4*p-3,-5,6,6,'#aa344d');b(4*p-2,-4,4,3,'#fe506c')}
     for(let q=0;q<7;q++){b(-7+q,q-1,14-2*q,1,'#a82442');b(-6+q,q-1,12-2*q,1,'#ff6071')}
     b(-5,-3,2,2,'#ffe6d1');c.restore()
   }
   pop(101,61,5*arc(.3,.91),'#ffffcc');pop(157,85,5*arc(.68,1.37),'#fffcbe');
   c.restore()
 }
 function thought(v){
   if(v<.01)return;
   const white='#fff8d6',roll=arc(1.89,2.4),gulp=arc(2.35,2.78)+.79*arc(2.72,3.36);
   c.save();c.translate(223,R(54+2*S(t*6)));c.scale(v,v);
   function cloud(x,y,w,h){
     for(let j of [3,0]){
       const k=j?ink:white;
       b(x-w-j,y-h+9,2*w+2*j,2*h-18,k);b(x-w+5-j,y-h+4,2*w-10+2*j,2*h-8,k);
       b(x-w+11-j,y-h-j,2*w-22+2*j,2*h+2*j,k)
     }
   }
   cloud(0,0,81,45);
   tile(-78,34,12,12,white,white,'#ffc691');tile(-87,46,7,7,white,white,'#ffbc8a');
   c.translate(-18,R(-roll*6-5*gulp-3));
   // A second mouth opens under the sole. Its red tongue belongs to the thought bubble.
   let jaw=R(16*gulp);
   b(-45,7,88,10+jaw,ink);b(-39,10,76,4+jaw,'#993448');
   if(jaw>1){
     for(let a=0;a<6;a++)b(-36+a*12,11,9,Math.min(4,jaw),white);
     b(-32,13+jaw*.38,27,1+jaw*.61,'#842644');b(-29,13+jaw*.38,21,1+jaw*.61,'#ff6485');
     b(-21,15+jaw*.45,2,5,'#d9456a');b(-28,15+jaw*.45,4,4,'#ffb7ad')
   }
   tile(-47,15+jaw,95,7,'#fdcc99',white,'#994a5a');
   for(let j=0;j<9;j++)b(-43+j*10,20+jaw,6,3,ink);
   tile(1,-23,47,32,'#ed4140','#ff7858','#aa2c43');b(9,-23,30,5,ink);b(12,-23,22,2,'#fc9870');
   for(let j=0;j<22;j++){
     let x=R(6-1.6*j);
     b(x,-19+j,34-x,1,ink);b(x+3,-18+j,33-x,1,'#ed4140')
   }
   b(-45,-3,40,14,ink);b(-39,-9,30,9,ink);b(-42,-1,36,12,white);b(-36,-7,25,13,white);
   tile(-47,6,96,7,'#fff3c4',white,'#db8e76');
   b(-36,-8,23,4,'#ff86a1');b(-31,-4,4,3,'#ff86a1');
   for(let j=0;j<3;j++)stick(6-j*6,-13+j*5,-2-j*6,-18+j*5,3,white);
   b(24,-12,5,16,light);b(18,-6,17,5,light);
   for(let x of [-33,-18]){b(x,-2,3,6,ink);b(x+1,-1,1,2,'#fff')}
   c.restore();
   if(t>2.45){
     let q=e(2.45,2.74)+.15*arc(2.73,3.02);
     c.save();c.translate(223+52*v,53-5*gulp);c.scale(q*v,q*v);
     for(let d of [2,0]){
       let col=d?'#852438':'#fa6933';
       for(let [x,y,w,h] of [[-8,-17,16,5],[-12,-13,5,7],[7,-13,5,9],[2,-6,7,5],[-3,-2,7,6],[-3,10,6,6]])b(x-d,y-d,w+2*d,h+2*d,col)
     }
     b(-7,-16,9,1,white);c.restore()
   }
 }
 function mischief(){
   const imagine=e(1.71,2.01)-e(3.36,3.65),aha=e(3.52,3.91),spring=arc(3.61,4.22),write=e(4.39,4.88),laugh=arc(2.76,3.21);
   c.save();c.translate(-8,-22);c.scale(1.63,1.63);room(c,t+9,0);c.restore();
   b(0,0,320,180,'#351e443d');
   let x=R(75+5*S(t*4)+19*aha+9*write),y=R(78+2*S(t*7)+4*laugh-10*aha-6*spring+23*write);
   shirt(x-6,y+39,2.68);
   heroHead(c,x,y,2.62,1,.38-imagine*1.3+.64*write,Math.max(arc(1.46,1.61),arc(2.87,3.08),arc(3.49,3.62),arc(4.51,4.64)),t<1.73?'wow':t<4.55?'happy':'focus',t,voice);
   desk(-2,148,325,43);stack(10,161,1.12);b(120,154,128,23,'#9f5838');
   tile(118,152,128,23,'#248679',aqua,'#134468');b(121,151,122,20,paper);b(180,151,2,20,line);
   for(let j=0;j<3;j++)b(125,155+5*j,111,1,'#efae7c');
   const bx=R(164-13*imagine+22*aha+8*write),by=R(119+14*imagine-26*aha-4*spring+22*write+2*S(t*8)),scale=.99-.27*imagine;
   arm(x+32,y+52,bx-18,by+2,21);heldBrush(bx,by,scale,.76*write);
   let d=e(1.48,1.85)-e(3.52,3.99);
   let dx=249+6*S(t*5)+7*d+10*spring+19*aha,dy=77+4*S(t*9)+52*d-14*spring;
   comma(dx,dy,1.85-.68*d-.16*aha,t<1.75?'joy':t<2.48?'normal':'alarm',t>2.51?2:-1,-1);
   if(t>2.35)water(dx+16,dy-2+10*e(2.37,3.31),.55*e(2.36,2.62),0);
   thought(imagine);
   for(let j=0;j<3;j++){
     let a=-1.03+j*.55,k=arc(3.59,4.37);
     if(k>.12)bar(210+C(a)*3,45+S(a)*7,210+C(a)*(3+15*k),45+S(a)*(7+15*k),3,light)
   }
   pop(168,24,7*arc(3.72,4.24));pop(207,83,6*arc(4.02,4.56));
 }
 function notebook(){
   desk(-4,-4,330,194);
   tile(5,16,310,177,'#358579','#9ed7b2','#16415e');
   b(10,16,299,166,'#e8ad74');b(11,13,294,171,paper);b(12,12,294,3,'#fffce3');
   b(13,16,9,165,'#ffd393');b(17,16,3,165,'#da956a');
   for(let j=0;j<5;j++)tile(7,25+j*35,16,6,'#50677d','#c4d8c1','#685055');
   for(let j=0;j<4;j++){
     b(27,50+j*38,267,1,line);
     for(let m=0;m<38;m++)b(28+7*m,69+j*38,3,1,'#f2c399')
   }
   for(let j=0;j<8;j++)b(27+j*38,50,1,129,line);
   b(27,45,267,1,red);b(27,29,23,2,'#e8905d');b(27,35,43,2,'#e8905d');
   b(264,33,30,1,'#df8863');b(279,29,15,1,'#df8863');
   for(let j=0;j<165;j++)b(189-.72*j,16+j,79,1,'#fffbcc60');
   function stamp(x,y,scale,hot){
     if(scale<.02)return;
     c.save();c.translate(x,y);c.scale(scale,scale);
     for(let j=0;j<8;j++){
       let a=P*j/4;stick(C(a)*16,S(a)*16,C(a)*20,S(a)*20,3,'#f27529')
     }
     b(-13,-13,26,26,'#bf4529');b(-11,-11,22,22,'#ffb124');b(-10,-9,18,17,'#ffe651');b(-9,-10,14,3,'#fff5b1');
     for(let k of [-1,1]){b(k*6-1,-4,3,5,ink);b(k*7-2,2,5,2,'#ff8847')}
     b(-3,4,6,hot?5:2,ink);if(hot)b(-2,6,4,4,'#fc6668');c.restore()
   }
   const row=[0,1,2,3,2,3,4],ticks=[5.04,5.28,5.64,5.88,6.12,6.32,6.52], X=i=>46+i*38;
   const slide=e(5.28,5.59),jump=arc(5.28,5.59);
   for(let j=0;j<7;j++){
     let x=j===6?X(4)+76*slide:X(j), y=j===6?53-9*jump:53;
     let f=j===4?clamp((t-6.055)/.22):j===5?clamp((t-6.292)/.193):1;
     let pulse=arc(ticks[j]-.06,ticks[j]+.24),pairOne=j===2||j===3,pairTwo=j===4||j===5;
     if(pairOne&&t>=5.58)b(x-18,52,36,35,'#ffe481');
     if(pairTwo&&t>=5.92)b(x-18,52,36*e(5.92,6.07),35,'#ffb06a');
     if(pulse>.15)b(x-17,52,35,35,j>=4?'#ff9c44':'#ffd053');
     label(row[j],x-16,y-2*pulse,f,pairTwo||pairOne&&t>=5.58?'#922938':navy);
   }
   for(let j=0;j<2;j++){
     const a=j===0?5.58:6.085,u=e(a,a+.42);
     const x=X(2+2*j)-16;
     b(x,90,70*u,3,j===0?'#ce5428':'#cb3730');
     stamp(x+35,126,(j===0?.8:1.25)*(e(a+.22,a+.43)+.15*arc(a+.32,a+.56)),j);
   }
   const f=clamp((t-6.055)/.22),g=clamp((t-6.292)/.193);
   let ax=X(4)+(f<.5?-6:7)+S(f*P*8)*6,ay=54+29*((f*2)%1);
   if(t>=6.275){ax=X(5)+9*S(g*P*6)*(1-g);ay=54+29*g}
   const approach=e(5.7,6.06),exit=e(6.485,6.625);
   pen(mix(274,ax,approach)+48*exit*exit*exit,mix(25,ay,approach)-96*exit,6*arc(6.45,6.62));
   pop(X(4),37,6*arc(5.65,6.14),'#f8792e');pop(X(5),88,6*arc(6.47,6.72));
   pop(X(6)+11,39,8*arc(6.5,6.94),'#ff8228');
 }
 function listen(){
   let turn=e(9.05,9.45),lean=e(9.45,10.17),start=arc(9.71,10.12);
   c.save();c.translate(R(-110-42*turn),-17);c.scale(1.96,1.96);room(c,t+9,0);c.restore();
   b(0,0,320,180,'#86285037');
   let x=R(110-21*turn+26*lean-5*start),y=R(79+S(t*7)*2+9*lean-6*start);
   shirt(x-9,y+47,3.05);
   let X=x-48-14*turn,Y=169-84*turn-6*start;
   arm(x-42,153,X,Y+34,21);
   heroHead(c,x,y,3.07,1,-.91+1.13*turn+.5*lean,arc(9.07,9.225),t<9.37?'wow':'focus',t,voice);
   // Palm following the near ear as he tries to locate the sizzle.
   tile(X-12,Y+28,30,26,gold,light,honey);
   tile(X-12,Y+6,28,30,skin,pink,tone);
   for(let j=0;j<3;j++)tile(X-13+8*j,Y-8-4*j,10,26,skin,pink,tone);
   tile(X+6,Y+15,19,10,skin,pink,tone);b(X-9,Y+15,7,13,'#ffdea2');
   let xx=196+6*lean;
   arm(x+35,y+58,xx-16,155+lean*10,18);heldBrush(xx,155+lean*10,.7,0);
   for(let j=0;j<2;j++){
     let a=j===0?9.75:9.91,k=e(a-.03,a+.08)+.22*arc(a,a+.18);
     if(k<=0)continue;
     c.save();c.translate(R(234+43*j+13*(1-k)-3*lean),R(65-j*17+2*S(t*9+j)));c.scale(k*1.22,k*1.22);
     for(let d of [2,1,0]){
       let col=d===2?'#7e283b':d===1?'#ffef9e':'#6e122a';
       for(let y=0;y<26;y++)for(let h=0;h<26;h++)if(soundInk[y]&(1<<h))b(h-13-d,y-13-d,2*d+1,2*d+1,col)
     }c.restore()
   }
   for(let j=0;j<3;j++){
     let A=9.17+.15*j, u=arc(A,A+.54)+arc(A+.58,A+1.09);
     if(u<.04)continue;
     let X=298-17*j-9*u,Y=119+5*S(13*t+j);
     for(let k=0;k<17;k++){
       const xx=X+3.2*S(.48*k+14*t+j);
       b(xx,Y-k*1.85*u,4,4,'#c34416');b(xx+1,Y-k*1.85*u,2,3,'#ffef94');
     }
   }
   water(x+44,y+20+11*turn,.62,.05)
 }
 c.save();c.imageSmoothingEnabled=false;
 if(t<1.25)yum();
 else if(t<4.8333)mischief();
 else if(t<6.9583)notebook();
 else if(t<8.9583)sunShot(c,t);
 else listen();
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
