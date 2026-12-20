function stallShot(c,t){
 c.save();
 const S=Math.sin,R=Math.round,m='502b3d',skin='ffc38a',lite='ffe2a8',shade='e98861',hair='302238',white='fff7da',red='ed4545',mint='57d9af';
 function r(x,y,w,h,a){if(w>0&&h>0){c.fillStyle='#'+a;c.fillRect(R(x),R(y),R(w),R(h))}}
 function e(a,b){const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)}
 function bar(x,y,u,v,w,a){let n=Math.max(1,Math.abs(u-x),Math.abs(v-y));for(let j=0;j<=n;j++)r(x+(u-x)*j/n-w/2,y+(v-y)*j/n-w/2,w,w,a)}
 function box(x,y,w,h,a,b=m,d=2){r(x,y,w,h,b);r(x+d,y+d,w-d*2,h-d*2,a)}
 const reach=e(7.74,8.55),lean=e(8.18,8.96),lick=e(8.61,9.11);
 // A sunlit street behind the cart.
 r(0,0,320,180,'79dafa');r(0,18,320,61,'9aeaf6');r(0,32,320,51,'c9f4eb');
 for(let j=0;j<6;j++){
   let x=56*j+Math.floor(t*3),y=13+S(j*2)*9;r(x,y,35,3,'fffce5');r(x+10,y-6,17,7,'fffce5')
 }
 for(let j=0;j<9;j++){
   let x=j*42-15,y=38+(j*7%15);
   r(x,y,40,53,'f9dcab');r(x,y,8,53,'c5ab94');
   for(let i=0;i<5;i++)r(x-2+i*3,y-3*i,45-i*6,4,i?'5eb3bd':'438697');
   r(x+11,y-11,20,2,'87d3c3');
   for(let k=0;k<4;k++)for(let i=0;i<3;i++){let a=x+10+k*7,b=y+8+i*11;r(a,b,5,8,'75b2b2');r(a,b,4,3,'aae1ce')}
 }
 r(0,86,320,21,'88b35a');
 for(let j=0;j<18;j++){let x=j*19,y=77+R(4*S(j*2));r(x,y,25,17,'4ba16b');r(x+3,y-4,13,12,'8cce58');r(x+5,y-4,7,3,'d7eb75')}
 for(let x of [124,302]){
   r(x-4,56,8,41,'865857');r(x-4,56,3,41,'e49258');
   for(let j=0;j<4;j++){let a=x-27+j*13,b=44+R(S(j*2)*8);r(a,b,22,25,'308474');r(a-1,b-6,20,24,'59ba66');r(a+4,b-10,14,14,'9cd14a');r(a+3,b-10,7,5,'e0ed6d')}
 }
 r(0,95,320,6,'ffe0a2');r(0,101,320,6,'c98668');r(0,107,320,73,'ecb77c');
 for(let j=0;j<5;j++)for(let i=-1;i<7;i++){const x=i*60+j%2*30,y=108+j*16;r(x,y,59,15,['ffdf9f','f8d596','ffe4a9'][(i+1+j*2)%3]);r(x+3,y,55,1,'ffecba');r(x+12,y+8,6,2,'d59d6e44')}
 r(0,0,320,180,'fff9d52b');r(0,145,160,12,'ba796f80');r(0,138,121,19,'96586955');
 // Wheels, painted trim, canopy.
 for(let x of [22,124]){
   r(x-11,127,22,27,'36243a');r(x-14,131,28,19,'36243a');box(x-9,132,18,17,'fdda96','745060');box(x-4,136,8,8,'f08b44')
 }
 box(-6,85,156,54,'ea5848');r(0,90,141,37,'f77153');r(0,128,147,7,'a73943');r(0,132,145,2,'ffc768');
 for(let i=0;i<10;i++){r(4+i*14,94,2,33,'fb8757');r(7+i*14,94,1,33,'db5448')}
 for(let x of [4,131]){box(x,28,8,61,'b35d47');r(x+2,33,2,51,'ffad62')}
 box(-7,82,165,11,'ffcf75');r(0,84,155,3,white);
 for(let j=0;j<5;j++){
   let x=10+j*23;
   box(x,71,23,13,'a9e1de','467988');r(x+2,68-j%2*4,19,8,['ffd476','ffa2ae','8cd9b2','ae7066','fff1ac'][j]);
   r(x+5,66-j%2*4,11,3,white);r(x+2,73,19,2,'edffff')
 }
 r(0,40,153,43,'bff5ff23');r(151,40,2,42,'538395');r(9,46,2,31,'effcff');r(145,42,3,37,'b1eef2');
 for(let j=0;j<4;j++)bar(27+j*36,65,36+j*36,53,2,'fffbeaab');
 for(let j=0;j<9;j++){
   let x=-6+18*j,y=32+R(S(j*.7+t*5));
   r(x,0,18,y,j%2?'fff5d6':'ef544a');r(x+1,4,5,y-7,j%2?'ffffef':'ff8262');
   r(x,y,18,10,j%2?'e4b98e':'bb3546');r(x+2,y+9,14,4,j%2?'e4b98e':'bb3546');r(x,y,18,2,'ffe9a4');
 }
 // Painted strawberry cone emblem.
 r(46,96,53,30,'a93347');r(49,93,47,35,'a93347');r(51,95,43,31,white);r(48,99,49,24,white);
 for(let j=0;j<6;j++)r(65+j,110+j*2,15-j*2,2,'d48238');
 r(62,102,21,8,'ff809a');r(65,99,15,6,'ff809a');r(69,97,5,4,'db3852');
 // Heat ripples.
 for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   let yy=R((140+t*25+j*27)%67);r(164+j*39+S(t*11+k+j)*2,102-yy-k*3,2,3,'ffffd3a8')
 }
 // Girl's weight shifts forward onto the left sneaker.
 r(174,155,88,7,'ad6c7177');r(182,156,71,4,'a3556477');
 function limb(x,y,a,b,w){bar(x,y,a,b,w+4,m);bar(x,y,a,b,w,shade);bar(x-1,y-1,a-1,b-1,w-2,skin)}
 limb(228,115,207,145,10);limb(245,115,248,145,10);
 function shoe(x,y){
   box(x+12,y-10,14,14,white);r(x+14,y-6,10,2,'ff7662');
   box(x+6,y-1,22,14,'b72e48');box(x,y+3,28,12,red);
   r(x+8,y+1,17,9,red);r(x+2,y+5,10,6,white);r(x+5,y+3,6,3,white);r(x+2,y+10,24,3,'ffd9af');
   r(x+12,y+3,6,2,white);r(x+14,y+6,6,2,white)
 }
 shoe(185,144);shoe(229,144);
 const x=R(246-6*lean),b=R(2*S(t*7)-reach*3+lean*4);
 const cx=R(185+15*reach),cy=R(78-21*reach+2*lean),hx=cx+4,hy=cy+22;
 // Blouse and dress.
 box(x-21,74+b,37,31,white);box(x+10,79+b,13,19,white);
 limb(x+17,97+b,x+20,111+b,8);box(x+13,107+b,14,13,skin);
 box(x-16,80+b,28,27,mint);
 for(let a of [x-17,x+5]){box(a,76+b,8,17,'36bca1');r(a+2,88+b,4,4,'ffe480')}
 for(let k=0;k<6;k++){
   let w=k*2+15;r(x-w-4,98+b+4*k,2*w+3,6,m);r(x-w-2,98+b+4*k,2*w-1,4,k===5?'258c88':'45caa9');
   r(x-w+1,98+b+4*k,9,4,'85efc0');r(x+5+k,98+b+4*k,4,4,'259b8b')
 }
 r(x-24,117+b,44,2,'e4ffbe');
 box(x-29,82+b,15,16,white);
 limb(x-22,95+b,hx,hy,9);
 // Black bob with pink ribbons.
 const X=x+2-R(lean),Y=R(45+b);
 function bow(a,d){
   box(a-10,d-7,10,16,'ff6082');box(a,d-5,9,12,'ec3d6a');r(a-7,d-4,4,4,'ffa6ad');r(a-2,d-2,6,6,'ff9da6')
 }
 r(X+22,Y+3,19,21,hair);r(X+29,Y+17,16,16,hair);r(X+33,Y+30,9,8,hair);
 r(X+26,Y+9,5,12,'523450');bow(X+31,Y+3+R(S(t*11)*2));
 r(X-32,Y-23,62,48,hair);r(X-26,Y-29,50,59,hair);r(X-29,Y-26,56,50,hair);
 r(X-31,Y-21,44,12,'59374a');r(X-24,Y-26,36,9,'503248');
 r(X-26,Y-21,10,3,'95615c');r(X-14,Y-21,15,3,'75475b');r(X+5,Y-21,6,3,'714253');
 box(X-31,Y-6,50,37,skin);r(X-29,Y-4,38,27,'ffd397');r(X-26,Y+23,33,4,'ffbe89');
 box(X+14,Y+6,12,15,skin);r(X+16,Y+9,6,7,shade);
 for(let j=0;j<7;j++){let h=[8,4,4,7,4,7,19][j];r(X-32+j*7,Y-11,7,h,hair)}
 r(X+16,Y-13,5,25,hair);r(X+20,Y+21,9,13,hair);r(X+25,Y-8,3,13,'593b56');
 bow(X-25,Y-19);
 const blink=t>8.01&&t<8.14||t>8.93&&t<9.04;
 for(let a of [X-24,X-4]){
   r(a-1,Y+1-R(lean*2),8,2,'723943');
   if(!blink){r(a,Y+5,8,10,'fff5d6');r(a-1,Y+5,6,10,hair);r(a,Y+6,2,3,'fffbee');r(a,Y+12,4,2,'884140')}
   else{r(a-2,Y+10,9,2,m);r(a,Y+8,5,2,m)}
   r(a-2,Y+16,9,4,'ff8e7d')
 }
 r(X-19,Y+19,11,3+R(6*lick),'933e49');r(X-17,Y+21,6,1+R(5*lick),'fa777c');
 if(lick>.3){r(X-18-R(8*lick),Y+22,R(9*lick),4,'ae394c');r(X-18-R(7*lick),Y+22,R(8*lick),3,'ff8594')}
 const dy=R(8*e(7.68,8.7));r(X+8,Y+3+dy,5,8,'4abfe2');r(X+9,Y+1+dy,3,6,'b6ffff');r(X+10,Y+4+dy,2,3,'ffffff');
 // Waffle held upright. Drip forms on the free edge above the white toe.
 for(let j=0;j<12;j++){
   const w=12-R(j*.86),yy=cy+8+2*j;
   r(cx-w-1,yy,2*w+2,2,'93432d');r(cx-w+1,yy,2*w-2,2,'f4ae4c');
   for(let k=1-w;k<w-1;k++)if((j*2+k)%7===0||(j*2-k)%7===0)r(cx+k,yy,1,2,'bf6736')
 }
 box(cx-6,cy+19,18,12,skin);r(cx+6,cy+16,6,8,skin);r(cx-3,cy+21,5,2,lite);r(cx-4,cy+25,8,1,shade);
 box(cx-12,cy+9,24,6,'ffe28c','a95436',1);
 const rim='8b3656';
 r(cx-16,cy-7,32,18,rim);r(cx-11,cy-13,22,26,rim);r(cx-14,cy-10,28,21,rim);
 r(cx-14,cy-6,28,15,'df507a');r(cx-10,cy-11,20,21,'ff87ac');r(cx-12,cy-8,24,14,'ff87ac');r(cx-14,cy-4,27,9,'ff87ac');
 r(cx-9,cy-8,10,3,'ffdae0');r(cx-11,cy-5,4,4,'ffdae0');r(cx+4,cy-5,3,2,'df507a');r(cx-4,cy+2,3,2,'de345f');
 let drip=R(13*e(8.42,9.27));r(cx-15,cy+5,6,6+drip,rim);r(cx-14,cy+4,4,6+drip,'ff87ac');
 if(drip>2){r(cx-16,cy+6+drip,8,6,rim);r(cx-15,cy+6+drip,6,5,'ff87ac');r(cx-14,cy+7+drip,2,2,'ffdae0')}
 c.restore()
}

const nameMarks=[[0, 0, 507904, 261148, 31800, 196720, 523808, 474624, 199680, 261168, 129150, 229438, 232472, 105520, 1038384, 2096944, 130872, 511, 8134, 16776704, 8384512, 1015808, 0, 0], [24576, 131008, 126912, 57792, 24960, 31104, 65408, 896, 8380416, 8388606, 4095, 1566, 62208, 130944, 115648, 114688, 49152, 57344, 57344, 57344, 32256, 31744, 14336, 6144]];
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
 const cues=[.08,.2,.84,1,1.16,1.28,1.44,1.64,2.56,2.72,2.88,3.04,3.16,3.28,3.48,3.64,3.8,4,4.72,4.88,5,5.16,5.4,5.92,6.08,6.24,6.44,6.6,6.92,7.56,7.76,7.88,8.04,8.2,8.28,8.4,8.6,8.8];
 const lip=Math.max(...cues.map((v,j)=>arc(v-.025,v+Math.min(.24,(cues[j+1]||9)-v))));
 const night='#1b142e',indigo='#302852',sheen='#8673b2',aqua='#98f5ee', peach='#fc8670';
 function comma(x,y,size,mood,gesture,dir){
   const wave=S(t*12),n=R,blink=arc(.68,.81)+arc(2.26,2.4)+arc(3.4,3.53)+arc(5.68,5.82);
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
 function popOut(){
   desk(-5,-4,332,190);
   tile(-12,33,288,164,'#349389','#7be5c6','#184859');b(0,29,272,162,paper)
   for(let j=0;j<4;j++)b(0,43+j*43,248,1,line);
   for(let j=0;j<6;j++)b(10+j*43,44,1,135,line);
   for(let j=0;j<5;j++)label(j,-27+j*43,49,1,navy);
   let swipe=e(.18,.67)-e(.84,1.37),exit=e(1.45,2.06),sx=R(39+29*swipe-51*exit),sy=R(121-25*swipe+70*exit);
   tile(sx+9,sy,144,82,gold,light,honey);tile(sx,sy,40,88,honey,light,'#b04f26');
   for(let j=0;j<4;j++)b(sx+8+j*8,sy+4,3,85,gold);
   const lift=e(.03,.49);
   heldBrush(233+39*lift,29-74*lift,2,1-e(.02,.11));
   if(t<.042)return;
   let k=e(.04,.46),jump=arc(.04,.79),x=219-7*k+6*arc(.68,1.84)-14*e(1.7,2.45), y=117-75*jump-37*e(.82,1.17)+6*S(10*t);
   b(x-22,148,44,4,'#8f54602e');b(x-12,147,24,5,'#732b4a25');
   comma(x,y,.43+k*1.26,t<1.99?'alarm':'normal',t<1.78?2:0,-1);
   for(let j=0;j<7;j++){
    const f=e(.05,.5),a=P*(j+2)/6, w=4*(1-e(.39,.77));b(218+C(a)*41*f,111-S(a)*49*f+32*e(.36,.77),w,w,indigo)
   }
   if(t>.8&&t<1.95)for(let j=0;j<3;j++){let k=arc(.82,1.84);bar(x-31,y-14+j*10,x-31-10*k,y-21+j*16,2,gold)}
 }
 function meet(){
   let k=e(2.33,2.8),bounce=arc(3.58,4.17);
   c.save();c.translate(-7,-21);c.scale(1.63,1.63);room(c,t+8,0);c.restore();
   b(0,0,320,180,'#351e443d');
   let x=78+7*S(4*t)-6*bounce,y=74-8*k+3*S(t*5)+3*bounce;
   shirt(x-6,y+41,2.65);heroHead(c,x,y,2.64,1,.23-.55*bounce,arc(3.31,3.47),t<3.91?'wow':'smile',t);
   desk(-2,148,325,43);stack(10,161,1.12);b(120,154,128,23,'#9f5838');
   tile(118,152,128,23,'#248679',aqua,'#134468');b(121,151,122,20,paper);b(180,151,2,20,line);
   for(let j=0;j<3;j++)b(125,155+5*j,111,1,'#efae7c');
   arm(x+33,128,144,115,21);heldBrush(163,113,1.12,0);
   let dx=232+4*C(t*7)+6*bounce,dy=81-13*k+5*S(9*t)-16*bounce;
   comma(dx,dy,2.23,t>3.65?'joy':'normal',t>3.61?2:-1,-1);
   for(let j=0;j<6;j++){const a=j*1.047+t*.7;pop(dx+C(a)*56,dy+S(a)*48,(3+j%3)*arc(3.41,4.58),light)}
   if(t>3.65){
     let py=122+60*(1-e(3.65,3.83));
     tile(202,py,72,34,'#b43e41','#ffbc67','#7e2737');
     for(let j=0;j<2;j++)for(let row=0;row<24;row++)for(let n=0;n<24;n++)if(nameMarks[j][row]&(1<<n))b(210+j*31+n,py+4+row,1,1,'#fff8c4')
   }
 }
 function explain(){
   desk(-6,-6,339,199);tile(11,17,299,181,'#257676','#99d6b5','#22435a');b(15,17,288,171,paper);
   b(23,18,4,166,'#e5a869');b(29,19,3,163,'#f3d5a0');
   for(let i=0;i<4;i++)b(52,32+44*i,216,1,red);
   for(let i=0;i<6;i++)b(52+i*43,32,1,132,line);
   const u=e(4.83,5.22),v=e(5.25,5.51);
   for(let j=0;j<5;j++){
     let xx=58+j*43,q=j===2?u:j===3?v:0;
     if(q>0)b(xx-4,36,40*q,37,'#ffe179');
     label(j,xx,38,1,q>0?'#a02924':navy)
   }
   b(143,75,84*e(5.05,5.53),3,'#ef7032');
   comma(83+30*u+40*v,124+S(9*t)*5,1.68,'normal',1,1);
   pop(157+47*v,34,5*arc(5,5.75),'#ffb018')
 }
 function bigSun(){
   // The enlarged sun is held at the previous shot's size throughout this explanation.
   sunShot(c,t+5.3);
   const rise=e(5.9,6.38),puff=arc(6.27,7.24);
   comma(255-13*rise+4*S(7*t),150-50*rise+4*S(9*t),1.56,t>6.49?'joy':'normal',t<6.32?-1:2,-1);
   for(let j=0;j<5;j++){
     const a=3.25+j*.67;
     pop(160+55*C(a),67+52*S(a),puff*5,'#fffad1')
   }
 }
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
 c.save();c.imageSmoothingEnabled=false;
 if(t<2.38)popOut();
 else if(t<4.58)meet();
 else if(t<5.89)explain();
 else if(t<7.56)bigSun();
 else if(t<9.30)stallShot(c,t);
 else treat();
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
