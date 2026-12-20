function stallShot(c,t){
 c.save();
 const S=Math.sin,R=Math.round,m='502b3d',skin='ffc38a',lite='ffe2a8',shade='e98861',hair='302238',white='fff7da',red='ed4545',mint='57d9af';
 function r(x,y,w,h,a){if(w>0&&h>0){c.fillStyle='#'+a;c.fillRect(R(x),R(y),R(w),R(h))}}
 function e(a,b){const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)}
 function bar(x,y,u,v,w,a){let n=Math.max(1,Math.abs(u-x),Math.abs(v-y));for(let j=0;j<=n;j++)r(x+(u-x)*j/n-w/2,y+(v-y)*j/n-w/2,w,w,a)}
 function box(x,y,w,h,a,b=m,d=2){r(x,y,w,h,b);r(x+d,y+d,w-d*2,h-d*2,a)}
 const reach=.13,lean=.25,lick=0;
 // A sunlit street behind the cart.
 r(0,0,700,180,'79dafa');r(0,18,700,61,'9aeaf6');r(0,32,700,51,'c9f4eb');
 for(let j=0;j<12;j++){
   let x=56*j+Math.floor(t*3),y=13+S(j*2)*9;r(x,y,35,3,'fffce5');r(x+10,y-6,17,7,'fffce5')
 }
 for(let j=0;j<18;j++){
   let x=j*42-15,y=38+(j*7%15);
   r(x,y,40,53,'f9dcab');r(x,y,8,53,'c5ab94');
   for(let i=0;i<5;i++)r(x-2+i*3,y-3*i,45-i*6,4,i?'5eb3bd':'438697');
   r(x+11,y-11,20,2,'87d3c3');
   for(let k=0;k<4;k++)for(let i=0;i<3;i++){let a=x+10+k*7,b=y+8+i*11;r(a,b,5,8,'75b2b2');r(a,b,4,3,'aae1ce')}
 }
 r(0,86,700,21,'88b35a');
 for(let j=0;j<38;j++){let x=j*19,y=77+R(4*S(j*2));r(x,y,25,17,'4ba16b');r(x+3,y-4,13,12,'8cce58');r(x+5,y-4,7,3,'d7eb75')}
 for(let x of [124,302,525,644]){
   r(x-4,56,8,41,'865857');r(x-4,56,3,41,'e49258');
   for(let j=0;j<4;j++){let a=x-27+j*13,b=44+R(S(j*2)*8);r(a,b,22,25,'308474');r(a-1,b-6,20,24,'59ba66');r(a+4,b-10,14,14,'9cd14a');r(a+3,b-10,7,5,'e0ed6d')}
 }
 r(0,95,700,6,'ffe0a2');r(0,101,700,6,'c98668');r(0,107,700,73,'ecb77c');
 for(let j=0;j<5;j++)for(let i=-1;i<13;i++){const x=i*60+j%2*30,y=108+j*16;r(x,y,59,15,['ffdf9f','f8d596','ffe4a9'][(i+1+j*2)%3]);r(x+3,y,55,1,'ffecba');r(x+12,y+8,6,2,'d59d6e44')}
 r(0,0,700,180,'fff9d52b');r(0,145,160,12,'ba796f80');r(0,138,121,19,'96586955');
 c.save();
 if(t>8){c.translate(-8,45);c.scale(.70,.70)}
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
 if(t>1.35&&t<6){c.restore();c.restore();return}
 // Girl in profile.
 r(174,155,88,7,'ad6c7177');r(182,156,71,4,'a3556477');
 function limb(x,y,a,b,w){bar(x,y,a,b,w+4,m);bar(x,y,a,b,w,shade);bar(x-1,y-1,a-1,b-1,w-2,skin)}
 limb(228,115,207,145,10);limb(245,115,248,145,10);
 function shoe(x,y){
   box(x+12,y-10,14,14,white);r(x+14,y-6,10,2,'ff7662');
   box(x+6,y-1,22,14,'b72e48');box(x,y+3,28,12,red);
   r(x+8,y+1,17,9,red);r(x+2,y+5,10,6,white);r(x+5,y+3,6,3,white);r(x+2,y+10,24,3,'ffd9af');
   r(x+12,y+3,6,2,white);r(x+14,y+6,6,2,white)
 }
 shoe(185,144);r(188,146,8,3,"fc80a6");r(191,148,3,4,"ff7495");shoe(229,144);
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
 const blink=t>1.15&&t<1.28||t>9.66&&t<9.81;
 for(let a of [X-24,X-4]){
   r(a-1,Y+1-R(lean*2),8,2,'723943');
   if(!blink){r(a,Y+5,8,10,'fff5d6');r(a+3,Y+5,6,10,hair);r(a+4,Y+6,2,3,'fffbee');r(a+4,Y+12,4,2,'884140')}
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
 let drip=3;r(cx-15,cy+5,6,6+drip,rim);r(cx-14,cy+4,4,6+drip,'ff87ac');
 if(drip>2){r(cx-16,cy+6+drip,8,6,rim);r(cx-15,cy+6+drip,6,5,'ff87ac');r(cx-14,cy+7+drip,2,2,'ffdae0')}
 c.restore();c.restore()
}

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


function egg(c,t){
  c.save();
  const S=Math.sin,C=Math.cos,R=Math.round,P=Math.PI;
  function r(x,y,w,h,k){
    if(w<.5||h<.5)return;
    c.fillStyle='#'+k;c.fillRect(R(x),R(y),R(w),R(h));
  }
  function e(a,b){const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
  function pulse(a,b,d){return e(a,b)-e(b,d)}
  function ov(x,y,a,b,k){
    b=R(b);
    for(let j=-b;j<b;j++){
      const w=R(a*Math.sqrt(1-((j+.5)/b)**2));
      r(x-w,y+j,w*2,1,k)
    }
  }
  function glint(x,y,k){
    const n=R(k);if(n<1)return;
    r(x-n,y,n*2+1,1,'fff894');r(x,y-n,1,n*2+1,'fff894');
    if(n>2)r(x-1,y-1,3,3,'fffee4');
    if(n>6){r(x-3,y-1,7,3,'fffee4');r(x-1,y-3,3,7,'fffee4')}
  }
  // Cast-iron rim with sunlit top lip and inset tread.
  ov(3,6,117,61,'673b4570');ov(1,5,115,59,'472f407f');
  ov(0,3,114,59,'29283a');ov(0,1,113,59,'474052');
  ov(0,-1,113,58,'776975');ov(0,-2,111,57,'ac9385');
  ov(0,-1,110,56,'57556a');ov(0,-2,108,54,'79818a');
  ov(0,-1,103,51,'3b394f');ov(0,0,101,49,'ac9384');
  ov(0,-1,99,48,'3d4056');
  for(let j=-5;j<=5;j++)for(let i=-7;i<=7;i++){
    const x=i*13,y=j*8-1;
    if((Math.abs(x)+5)**2/9801+(Math.abs(y)+3)**2/2304>1)continue;
    r(x-6,y-3,12,7,'212a42');r(x-6,y-3,11,6,'686577');
    r(x-5,y-2,9,4,(i+j)%2?'656779':'747380');
    r(x-6,y-3,11,1,'a8988c');r(x-6,y-2,1,4,'8e878a');r(x+4,y-2,1,4,'535365');
  }
  for(let i=0;i<24;i++){
    const a=i*P/12,x=R(105*C(a)),y=R(52*S(a))-1;
    if(i%3===0){r(x-3,y-1,6,4,'313449');r(x-2,y-2,4,4,'656376');r(x-2,y-2,4,1,'ddbc91');r(x-1,y-1,2,2,'363345')}
    else r(x-1,y,3,1,'b9a08e')
  }
  for(let side of [-1,1]){let x=side*87;
    r(x-6,-7,12,13,'b69580');r(x-6,-8,12,12,'4f4754');r(x-4,-6,8,9,'25243e');r(x-3,-1,6,3,'34354f')
  }
  // Sunlight catches on the metal, then the gold calligraphic nib descends.
  glint(-76,-40,5*S(t*4+.1));glint(94,24,4*S(t*4-1.8));
  if(t<1.13){c.restore();return}
  const stroke=e(1.13,1.43),impact=pulse(1.34,1.47,1.68);
  if(t<1.58){
    const q=1-e(1.41,1.58),ax=R(37*(1-stroke)),ay=R(-58*(1-stroke));
    for(let i=0;i<30;i++){
      const a=i/30,w=R((2+10*S(a*P))*q),xx=ax+R(i*i/50),yy=ay-i;
      r(xx-w-4,yy,2*w+8,1,'ffe95058');r(xx-w,yy,2*w,1,'ffb51a');
      r(xx-w*.7,yy,w*1.4,1,'ffec54');r(xx-w*.6,yy,w*.8,1,'fffbd7')
    }
    glint(ax,ay,9+6*impact);
  }
  if(impact>.02){
    ov(0,0,76*impact,38*impact,'ffe75862');
    for(let i=0;i<11;i++){
      const a=i*2*P/11,l=12+58*e(1.37,1.68);
      glint(l*C(a),l*.64*S(a),impact*(4+i%4))
    }
  }
  if(t<1.33){c.restore();return}
  const hit=e(1.33,1.52),first=e(1.5,1.96),second=e(2.38,2.94),white=e(1.57,2.16),cooked=e(2.44,3.47);
  const wave=pulse(1.53,1.77,2.27)+pulse(2.41,2.65,3.18);
  const a=R(45*first+28*second+wave*3),b=R(24*first+15*second+wave*2);
  if(a>1){
    // Asymmetric scalloped white, crinkled edge and a second wave of albumen.
    function whiteLayer(rx,ry,off,col){
      rx=R(rx);ry=R(ry);if(rx<1||ry<1)return;
      for(let j=-ry;j<ry;j++){
        const u=(j+.5)/ry,z=Math.sqrt(1-u*u),l=R(rx*z*(1+.041*S(14*u)+.055*S(9*u+2)+.026*C(25*u))),h=R(rx*z*(1+.07*C(10*u+1)+.038*S(16*u)+.025*S(33*u)));
        r(-l,j+off,l+h,1,col)
      }
    }
    whiteLayer(a+2,b+3,4,'48233688');
    whiteLayer(a+1,b+1,3,cooked>.53?'973e26':'e39a4e85');
    whiteLayer(a,b,2,cooked>.42?'dd6c24':'fff2a49a');
    whiteLayer(a-1,b-1,1,cooked>.32?'ffb343':'fff4b485');
    whiteLayer(a-3,b-2,0,'ffebafc4');
    whiteLayer(Math.min(a-4,48*white+28*cooked),Math.min(b-4,21*white+15*cooked),0,'fffbdc');
    whiteLayer(Math.min(a-6,40*white+24*cooked),Math.min(b-8,18*white+13*cooked),-1,'fffff6');
    // Crisp flecks and tiny pores.
    for(let j=0;j<38;j++){
      let u=2*P*j/38,xx=(a-5-j%8)*C(u),yy=(b-4-j%6)*S(u);
      if(j/42<cooked){
        r(xx,yy,j%3+1,1,j%2?'ef9c3b':'ffcb61');
        if(j%3===0)r(xx+2,yy+1,2,2,'fff292')
      }
    }
    for(let j=0;j<22;j++){
      const u=j*P*2/22,xx=(a-10-j%5)*C(u),yy=(b-8-j%3)*S(u);
      const tick=t-1.52-j%4*.042;
      const f=Math.max(0,Math.min(1,tick/.35)),g=Math.max(0,Math.min(1,(tick-.88)/.46));
      const k=R(1+S(f*P)*3.5+S(g*P)*4.5+(.5+.5*S(t*5+j*7))*cooked);
      if(a>18&&tick>0){ov(xx,yy,k,k,'eec272');ov(xx,yy-1,k-1,k-1,'fff2a8');r(xx-1,yy-k,2,1,'ffffff')}
    }
  }
  // Two distinct bursts of crackling droplets.
  for(let burst of [1.52,2.40])for(let j=0;j<17;j++){
    let f=(t-burst-.028*(j%6))/.47;if(f<0||f>1)continue;
    let ang=2*P*j/17,q=(burst<2?31:58)+f*(20+j%6*3);
    let x=q*C(ang),y=q*.55*S(ang)-4*f*(1-f)*(10+j%7*3),n=2+j%3;
    if(f>.7)glint(x,y,4*(1-f)*4);
    else{ov(x,y,n,n,'f19929');ov(x-1,y-1,n-1,n-1,'fff7b6');r(x-2,y-n,2,1,'fffef4')}
  }
  // The yolk plays one squash, stretch, hop and landing.
  const leap=Math.max(0,1-((t-5.225)/.215)**2);
  const squish=pulse(1.47,1.55,1.84)+pulse(4.84,4.98,5.04)+pulse(5.4,5.47,5.65);
  const stretch=pulse(5.00,5.07,5.19)+pulse(5.30,5.4,5.47);
  const form=e(1.30,1.41);
  const w=R((15*form+10*hit)*(1+.17*squish-.09*stretch)),h=R((15*form+5*hit)*(1-.3*squish+.18*stretch));
  const x=R(8*(1-hit)+2*S((t-5.01)*P*2)*leap),y=R(10-h-46*(1-hit)+10*form*(1-hit)-29*leap);
  ov(3,7,25-8*leap-13*(1-hit),9-leap*4,'aa4f2454');
  ov(x,y+1,w+1,h+1,'b95420');ov(x,y,w,h,'ed7920');ov(x,y-2,w-1,h-2,'ffa914');
  if(form>.7){
    ov(x-1,y-4,w-3,h-5,'ffcf19');ov(x-4,y-6,w-8,h-9,'ffe540');
  ov(x-w*.36,y-h*.55,6,3,'fff388');r(x-w*.36-3,y-h*.55-2,7,2,'fffde1');r(x+1,y-h*.66,3,2,'fffcd7');
  r(x+w-5,y-5,2,5,'ffd73e');
  }
  if(t>1.7){
    const blink=squish>.42||(t>2.4&&t<2.55)||(t>4&&t<4.11)||(t>6.19&&t<6.33);
    for(let z of [-1,1]){
      const u=x+z*R(w*.40),v=y+1;
      ov(u+3*z,v+5,5,2,'ff832a');
      if(blink||leap>.34){
        r(u-3,v,2,2,'673042');r(u+1,v,2,2,'673042');r(u-2,v-2,4,2,'673042')
      }else{
        r(u-2,v-3,5,7,'65252b');r(u-1,v-2,3,5,'44213a');r(u-1,v-2,2,2,'fffee2')
      }
    }
    if(leap>0||t>2.44&&t<3.09){ov(x,y+5,4,4,'772b34');r(x-2,y+5,4,3,'fe8a6e')}
    else{r(x-4,y+3,2,3,'76292f');r(x+2,y+3,2,3,'76292f');r(x-2,y+5,4,2,'76292f')}
  }
  if(leap>0)for(let z of [-1,1]){glint(34*z,y-8,7*leap);glint(43*z,y+2,4*leap)}
  if(t>=3.35){
    for(let j=0;j<5;j++){
      let x=[-51,-32,0,34,51][j],base=[-14,-23,-29,-22,-10][j];
      if(j===2&&leap>0)continue;
      for(let i=0;i<16;i++){
        const f=(t*1.25+j*.42-i*.055),k=(1-i/16)*e(3.35,3.68)*(.68+.32*S(f*6.28));
        r(x+5*S(t*4+i*.42+j*3)-i*.33,base-3*i,2+3*k,3,k>.65?'fff7cae0':k>.4?'fffcefae':k>.16?'ffffea6a':'ffffff21')
      }
    }
  }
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
 const soundInk=[786432, 1835008, 4070400, 1981496, 931964, 473208, 14921840, 33521760, 33550336, 4194178, 1966031, 1842974, 14572574, 32435740, 31977056, 16775008, 8388528, 4145072, 3948472, 16662044, 32472860, 33554334, 67108831, 63959006, 58819548, 16777420];
 function countBoy(c,t) {
   // The shoulders twitch first. Keep his mouth shut while the ink drop is speaking.
   const lift=e(10.94,11.305), tip=e(11.07,11.34);
   const dip=arc(10.75,11.02), kick=arc(11.15,11.36);
   const giggle=arc(10.51,10.69)+.6*arc(10.69,10.83);
   const x=R(79+2*dip-4*lift), y=R(73+4*dip-2*giggle-3*lift-2*kick);
   const shoulderY=y+51-R(giggle*2+3*dip);
   c.save();
   // Back sleeve and the raised forearm. The elbow stays planted close to the desk.
   const ex=R(121+19*lift),ey=R(158-15*lift);
   const a=.05+1.37*lift+.1*kick, wx=R(ex+39*C(a)),wy=R(ey-39*S(a));
   const palmX=R(wx+11*C(a)),palmY=R(wy-11*S(a)-1);
   for(const [d,shade,dy] of [[26,ink,0],[22,'#cb5127',0],[19,honey,-1],[13,gold,-2],[4,light,-7]]) {
     stick(x+23,shoulderY+dy,ex,ey+dy,d,shade);
     stick(ex,ey+dy,wx,wy+dy,d,shade);
   }
   shirt(x+1,shoulderY-10,2.28);
   arm(x-46,shoulderY+6,x-38,164,24);
   heroHead(c,x,y,2.65,1,.06+.45*dip-.23*tip,
     Math.min(1,1.22*arc(10.735,10.93)),'happy',t,0);
   // Turn the fist from palm down to palm in. The index unfolds last.
   const tx=palmX+6,ty=R(palmY-11-21*tip-3*kick);
   tile(wx-9,wy-7,21,16,honey,light,'#b04137');
   b(wx-6,wy-5,15,5,gold);
   b(wx-6,wy+3,3,4,gold);
   b(wx-1,wy+3,3,4,gold);
   tile(palmX-11,palmY-10,24,22,skin,pink,tone);
   tile(tx-5,ty,11,palmY+2-ty,skin,pink,tone);
   b(tx-3,ty+2,4,5,'#ffe7a6');
   b(tx-4,palmY-7,8,11,skin);
   b(tx-1,palmY-4,6,8,pink);
   b(tx-3,palmY-10,4,1,'#f1996b');
   // Foreshortened curled fingers and opposing thumb.
   for(let j=2;j>=0;j--){
     const px=palmX-12+R(5.5*j),py=palmY-6-R(3*j);
     tile(px,py,8,12,skin,pink,tone);
     b(px+2,py+2,4,3,pink);
   }
   tile(palmX-8,palmY-3,17,10,skin,pink,tone);
   b(palmX+1,palmY-1,5,4,'#ffe5a5');
   b(palmX+6,palmY,4,6,skin);
   b(palmX-5,palmY+7,10,2,'#fba16b');
   c.restore();
 }

 const cues=[.12,.4,.68,1.52,1.8,2.4,2.68,3.56,3.76,4.08,4.32,4.48,4.64,4.84,5,5.28,5.88,6.08,6.24,6.36,6.56,6.8,7.56,7.76,7.92,8.08,8.24,8.4,9.28,9.48,9.64,9.8,9.96,10.16,10.36,10.56,10.72,10.92,11.2];
 const lip=Math.max(...cues.map((v,j)=>arc(v-.025,v+Math.min(j===15?.37:.25,(cues[j+1]||11.45)-v))));
 function pointer(){
   pickUp();
   let rise=e(.0,.24),tilt=e(.38,.73);
   let x=R(233+8*rise+4*tilt),y=R(232-170*rise+16*tilt-9*arc(.23,.63));
   const px=R(x+45+6*tilt),py=R(y+9+15*tilt);
   stick(x-17,y+5,x-34,y+11,6,night);b(x-39,y+6,10,10,night);
   stick(x+18,y+2,px,py,7,night);b(px-5,py-6,11,12,night);stick(px,py,px+6,py+6,5,night);
   b(px-2,py-5,5,2,sheen);
   comma(x,y,1.88,t>.41?'alarm':'normal',3,1);
   if(t>.46){
    for(let j=0;j<3;j++){
      let f=arc(.46,.92),a=.24+j*.55;
      bar(px-7+11*C(a),py+9+11*S(a),px-7+(11+f*11)*C(a),py+9+(11+f*11)*S(a),3,light)
    }
   }
 }
 function street(){
   const sweep=e(.86,1.39),inward=e(1.38,3.25),pull=e(3.31,3.88),up=e(4.33,4.97),end=t>8.9;
   // The cart and the cooktop stay in a single coordinate system during the push into the street.
   const z=end?.54+.037*e(8.94,10.53):.74+.29*sweep+.21*inward-.32*pull+.09*up;
   const xx=end?250+9*e(8.94,10.53):338-178*sweep+37*pull-4*up, yy=end?128+2*S(t*4):155-53*sweep-4*inward+3*pull+6*up;
   c.save();c.translate(R(xx),R(yy));c.scale(z,z);c.translate(-451,-217);
   b(-50,-210,790,620,'#77d9eb');
   for(let j=0;j<7;j++){b(48+j*94,-15,48,7,'#f6ffff');b(54+j*94,-20,20,6,'#fff')}
   stallShot(c,t);
   // Stone kerb and the warm, sun-baked road.
   b(-20,166,740,15,'#885861');b(-20,166,740,7,'#ffd094');b(-20,166,740,2,'#fff0b8');
   for(let j=0;j<15;j++)b(j*53,166,3,9,'#ce8261');
   b(-20,177,740,250,'#976867');
   for(let j=0;j<9;j++)for(let k=-1;k<11;k++){
     let x=81*k+(j%2)*41,y=177+j*25;
     b(x,y,80,24,['#db9470','#e59c75','#dfa079','#e9a57a'][(j+17*k+96)%4]);
     b(x+2,y+1,73,2,'#ffc888');b(x+4,y+20,22,2,'#c9795f');
     b(x+12+(j*23+k*6)%41,y+8,6,2,'#f8bf8b');b(x+26+(j*5+k*8)%39,y+15,3,2,'#ffc58b')
   }
   for(let j=0;j<141;j++){b(581-.7*j,166+j,130,1,'#7c496933');b(257-.59*j,166+j,36,1,'#732e561c')}
   for(let j=0;j<6;j++){b(32+j*134,296,73,8,'#f8d38a');b(35+j*134,296,66,2,'#fff6c6')}
   c.save();c.translate(451,217);egg(c,t);c.restore();c.restore()
 }
 function hiss(){
   for(const [j,a] of [[0,1.52],[1,1.8],[2,2.4],[3,2.68]]){
     let u=clamp((t-a+.04)/.56),k=(e(a-.04,a+.06)-e(a+.27,a+.52))*(1+.22*arc(a,a+.18));
     if(k<.02)continue;
     let x=j<2?50+j*32:239+(j-2)*32,y=53-j%2*11-25*u;
     c.save();c.translate(R(x),R(y));c.scale(k,k);
     for(let d of [3,1,0]){
       let col=d===3?'#762837':d===1?'#fff49a':'#8b2338';
       for(let r=0;r<26;r++)for(let p=0;p<26;p++)if(soundInk[r]&(1<<p))b(p-13-d,r-13-d,2*d+1,2*d+1,col)
     }
     c.restore()
   }
 }
 function brunch(){
   street();
   if(t<1.44){
     let slide=e(.79,1.39);
     comma(261+134*slide,65-35*slide+10*S(t*10),1.25,'alarm',0,1)
   }
   if(t>1.43&&t<3.32)hiss();
   if(t>3.26){
     const hop=arc(4.77,5.42),show=e(3.3,3.8),hover=arc(3.66,4.07);
     let x=R(56*show-45*(1-show)+4*C(t*6)),y=R(82-19*show-9*hover+5*S(t*7)-19*hop);
     comma(x,y,1.58+.23*show,t<4.67?'alarm':'joy',t<4.56?1:2,1);
     pop(x-24,y-20,5*arc(4.64,5.28));pop(x+27,y-18,5*arc(5,5.66))
   }
 }
 function showWords(){
   backdrop();
   let first=e(5.93,6.25),second=e(6.38,6.72);
   for(let j=0;j<7;j++){
     let x=46+j*38,k=j===2||j===3?first:j===4||j===5?second:0;
     let pulse=j===2||j===3?arc(5.94,6.4):j===4||j===5?arc(6.45,7.16):0;
     if(k>0)b(x-18,51,36*k,37,j<4?'#ffe481':'#ffb06a');
     label([0,1,2,3,2,3,4][j],x-16,53-pulse*3,1,k>0?'#8f292d':navy)
   }
   b(106,90,70*first,3,'#ce5428');b(182,90,70*second,3,'#cb3730');
   const x=R(94+76*second+10*e(7.1,7.46)),y=R(130+3*S(t*11)-7*arc(6.1,6.45)-6*arc(6.5,6.93));
   let X=140+76*second,Y=104-12*(arc(6.09,6.38)+arc(6.53,6.94));
   stick(x-12,y+1,x-28,y-7,5,night);
   b(x-32,y-10,8,8,night);
   stick(x+16,y+3,x+32,y+1,6,night);stick(x+32,y+1,X,Y,6,night);
   b(X-5,Y-4,10,9,night);b(X-2,Y-6,5,6,indigo);b(X-3,Y-3,4,2,sheen);
   comma(x,y,1.68,'normal',3,1);
   pop(143,42,6*arc(6.12,6.5),'#f96627');pop(219,41,7*arc(6.56,7.17),'#ef6431')
 }
 function stretch(){
   sunShot(c,t+3.3);
   const wide=e(7.88,8.4),lift=arc(8.04,8.82);
   let x=R(64+2*S(t*7)),y=R(113-17*wide-6*lift+3*C(t*8));
   // He mimes a circle. The sun itself stays at the second size.
   for(let side of [-1,1]){
     let prev=[x+side*18,y+7];
     for(let j=0;j<18;j++){
       let a=1.16-j*.155*wide;
       let u=mix(x+side*(20+j*.96),x+side*(2+41*C(a)),wide),v=mix(y+8-j*.73,y+39*S(a)-6,wide);
       stick(prev[0],prev[1],u,v,6,night);prev=[u,v]
     }
     b(prev[0]-5,prev[1]-6,11,11,night);b(prev[0]-2,prev[1]-6,6,3,sheen);
     if(wide>.5)pop(x+side*36,y-47,lift*6,light)
   }
   comma(x,y,1.87,t>8?'joy':'normal',3,1)
 }



 const night='#1b142e',indigo='#302852',sheen='#8673b2',aqua='#98f5ee', peach='#fc8670';
 function comma(x,y,size,mood,gesture,dir){
   const wave=S(t*12),n=R,blink=arc(.31,.46)+arc(3.91,4.05)+arc(6.39,6.51)+arc(8.8,8.95)+arc(10.42,10.55);
   c.save();c.translate(n(x),n(y));c.scale(size,size);
   const lift=mood==='joy'?6:0;
   if(gesture!==3)for(let k of [-1,1]){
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

 function pickUp(){
    const time=t; const voice=0;
    function reprise(t){
      const e=()=>1,arc=()=>0;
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
   c.globalAlpha=1-clamp(time/.23);for(let j=0;j<2;j++){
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
   c.globalAlpha=1;water(x+44,y+20+11*turn,.62,.05)
 }
      listen()
    }
    reprise(10.458+time)
 }
 function backdrop(){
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
 }
 function chef(x,y,z,look){
   const idea=e(9.66,9.92)+.13*arc(9.8,10.08);
   const widen=e(9.79,10.18),up=arc(10.53,11.33);
   for(let d of [-1,1]){
     const tx=R(x+d*z*(19+7*widen)),ty=R(y+z*(3-9*widen-9*up+3*S(t*10+d)));
     stick(x+d*z*11,y+7,x+d*18*z,y+17,5,night);stick(x+d*18*z,y+17,tx,ty,5,night);
     if(t>9.71){
       c.save();c.translate(tx,ty);c.scale(idea,idea);
       const silver='#e1faff',shade='#739db4';
       tile(-3,-22,7,37,shade,silver,'#425472');
       b(-2,-20,2,32,silver);
       if(d===1){
         for(let j=-12;j<=11;j++){
           let w=R(Math.sqrt(13*13-j*j)*.66);
           b(-w,-29+j,2*w,1,ink);b(-w+2,-29+j,2*w-4,1,shade);
           b(-w+3,-29+j,Math.max(w-2,1),1,silver)
         }
         pop(5,-36,5*arc(10.65,11.23))
       }else{
         b(-9,-26,19,8,night);b(-8,-25,16,5,shade);b(-7,-24,13,2,silver);
         for(let j of [-7,0,7]){b(j-2,-40,5,16,night);b(j-1,-39,3,16,silver)}
       }
       c.restore()
     }
     b(tx-6,ty-5,12,11,night);b(tx-4,ty-4,8,5,indigo);b(tx-3,ty-4,4,2,sheen)
   }
   comma(x,y,z,t>10.58?'joy':'normal',3,look);
   if(idea>0){
     c.save();c.translate(R(x),R(y-z*11));c.scale(idea,idea);
     const cream='#fffee2',grey='#a0c4d4';
     tile(-21,-22,42,21,cream,'#fff',grey);
     for(let i=-1;i<=1;i++){
       let X=i*15,Y=-24+Math.abs(i)*5;
       for(let q of [2,0]){
         let col=q?ink:cream;
         b(X-9-q,Y-8-q,18+2*q,19+2*q,col);b(X-13-q,Y-4-q,26+2*q,11+2*q,col)
       }
     }
     b(-18,-16,36,12,cream);b(-26,-17,4,5,grey);
     b(-21,-13,4,5,grey);b(-9,-18,3,10,grey);b(8,-17,3,9,grey);
     b(-18,-7,36,4,grey);b(-11,-6,21,2,'#c8f4eb');c.restore()
   }
 }
 function tease(){
   street();
   let rise=e(8.95,9.4),flip=e(9.47,10.27);
   let x=R(159+22*rise-9*flip),y=R(230-158*rise+3*flip+3*S(t*7));
   chef(x,y,1.56+.09*flip,1-2*flip);
   for(let j=0;j<6;j++){let a=.4+j*P/3;pop(x+C(a)*63,y+S(a)*55,6*arc(9.71,10.24),light)}
 }
 function retort(){
   c.save();c.translate(-8,-22);c.scale(1.63,1.63);room(c,t+12,0);c.restore();
   b(0,0,320,180,'#351e443d');
   countBoy(c,t);
   desk(-3,150,333,44);stack(12,164,1.14);
   tile(97,153,129,24,'#358579',aqua,'#16415e');b(101,152,121,20,paper);b(159,152,2,20,line);
   for(let j=0;j<3;j++)b(104,156+5*j,113,1,'#ecad79');
   for(let j=0;j<7;j++)b(109+j*6,154,4,2,navy);
   let x=R(244+4*S(t*8)),y=R(88+4*C(t*11)-8*arc(11.11,11.48));
   chef(x,y,2,-1);
 }
 c.save();c.imageSmoothingEnabled=false;
 if(t<.75)pointer();
 else if(t<5.875)brunch();
 else if(t<7.458)showWords();
 else if(t<8.958)stretch();
 else if(t<10.54)tease();
 else retort();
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
