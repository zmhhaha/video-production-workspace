function room(c,t,pan) {
  const p=Math.round(pan),s=Math.sin;
  c.save(); c.translate(-p,0);
  function r(x,y,w,h,col){c.fillStyle='#'+col;c.fillRect(Math.round(x),Math.round(y),w,h)}
  const dark='43273b',wood='884540',sun='ffde8c',cream='fff3be';
  function beam(x,y,w,h){r(x,y,w,h,'522c39');r(x+1,y,w-2,h-1,'915046');r(x+1,y,w-2,1,'e58651');r(x+4,y+1,w-7,1,'bb6240')}
  function post(x,y,h){r(x,y,8,h,dark);r(x+1,y,6,h,'90433c');r(x+4,y,3,h,'b35d41');r(x+6,y,1,h,'ea9356');for(let i=7;i<h-9;i+=27)r(x+3,y+i,1,8,'793739')}
  function plant(x,y,n){
    for(let k=-2;k<3;k++){
      const q=k<0?-1:1;
      for(let j=0;j<8;j++){
        let xx=x+k*j*.9+q*s(t*2+k)*(j*.12), yy=y-2-j*(2-Math.abs(k)*.53);
        r(xx-2,yy,5-j%2,4,'264353');r(xx-1,yy,4,3,k%2?'298376':'37906a');
        if(j>2)r(xx,yy,3,j>5?2:1,j>5?'c1de65':'7fb747')
      }
    }
    r(x-8,y,16,n,dark);r(x-7,y+1,14,n-2,'994139');r(x-3,y+1,9,n-2,'e77647');
    r(x-9,y-2,18,4,'733738');r(x-6,y-2,15,3,'fc9c55');r(x+4,y-2,5,1,'ffe087');r(x+4,y+3,1,n-5,'ffc05e')
  }
  // Walls and light bouncing off the honey-coloured floor.
  r(-85,0,420,180,'d88758');r(-85,13,420,84,'f0aa68');
  for(let x=-72;x<330;x+=18){r(x,13,2,83,'e99a60');r(x+2,13,1,83,'f7b970')}
  r(-85,91,420,47,'994d43');
  for(let x=-82;x<330;x+=14){r(x,94,12,40,'ad5c46');r(x,94,1,40,'c1714d');r(x+9,110,1,13,'a55343')}
  beam(-85,89,418,6);beam(-85,130,418,8);beam(-85,2,418,10);r(-85,0,418,5,'68323b');
  r(-85,138,425,42,'713945');
  const floor=['9e5150','ac5950','bd6651','c96b50','d97e54'];
  for(let j=0;j<4;j++){
    const y=[138,145,154,166][j],h=[6,8,11,14][j];
    for(let k=-3;k<6;k++){
      let x=k*78+((j*39)%78);
      r(x,y,77,h,floor[j+((k+3)%2)]);r(x,y,77,1,'fba86e75');r(x+7,y+3,24,1,'81414a60');r(x+26,y+2,12,1,'81414a60');r(x+56,y+h-2,9,1,'ffd58260')
    }
  }
  // Sun patches, interrupted by the window bars.
  for(let j=0;j<42;j++){
    const x=80-j*1.4;
    r(x-5,138+j,169,1,'ffbf5e35');
    for(let k=0;k<3;k++){const a=x+k*52; r(a,138+j,46,1,'ffe08b70');r(a+2,138+j,42,1,'ffeb9170')}
  }
  // Door with bright glass panes and a brass latch.
  r(-74,4,88,135,dark);r(-67,10,74,127,'8e4340');r(-64,12,68,124,'b35a41');
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    let x=-61+i*21,y=17+j*27;
    r(x,y,20,26,'73313b');r(x+2,y+2,16,22,'fff2b6');r(x+2,y+14,16,10,'fed77e');r(x+2,y+2,16,2,'eb9958');
    r(x+4,y+15,4,4,'ffea94');r(x+8,y+11,5,4,'fff8d1')
  }
  r(-61,76,61,52,'83403f');r(-59,78,57,49,'c66a44');r(-57,80,53,45,'ad5640');
  r(-8,71,6,14,'71333c');r(-12,75,8,7,'522835');r(-11,75,6,5,'d57a3a');r(-11,75,6,2,sun);
  post(-75,7,132);post(7,7,132);beam(-76,3,92,7);
  // Bookcase with varied folio spines, brass label holders and stacked volumes.
  r(7,138,98,5,'50233899');r(18,11,92,125,'953c3e80');r(15,8,90,131,dark);r(20,14,78,119,'58303d');
  const inks=[['275165','38777a'],['89394a','ca5450'],['74464b','b96e4e'],['474265','5b5a83'],['426458','739761'],['9e5339','dc9352'],['604761','89617a']];
  function stack(x,y,k){
    for(let j=0;j<k;j++){
      let a=x+(j*5%3),b=y-4-j*4;
      r(a,b,20,4,inks[(j+2)%7][1]);r(a+1,b+1,18,2,'fad49d');r(a,b,3,4,inks[(j+2)%7][0])
    }
  }
  for(let j=0;j<4;j++){
    let y=38+j*25;
    r(20,y-20,78,5,'352237');
    for(let k=0;k<12;k++){
      let i=j*14+k;
      const x=22+k*6,h=[18,17,17,14,16,15,18,14,13,16,15][(j*7+k)%11],a=inks[(i*3+Math.floor(i/3))%7];
      if(j===0&&k>7||j===1&&k<4||j===2&&k>7||j===3&&k<4)continue;
      r(x,y-h,5,h,a[0]);r(x+1,y-h,4,h-1,a[1]);r(x+4,y-h,1,h-1,'ffd99933');r(x+1,y-h+2,4,1,'ffc57d');
      r(x+1,y-3,4,1,'edaa62');if(k%3===0)r(x+2,y-h+5,2,4,'edb87b');
    }
    if(j===0)stack(71,y,3);
    if(j===1)stack(22,y,4);
    if(j===2)plant(82,y-8,8);
    if(j===3)stack(22,y,3);
    beam(18,y,84,5)
  }
  for(let x of [21,60]){r(x,119,37,13,'ad5543');r(x+1,120,35,10,'8f413b');r(x+13,122,10,5,'572b35');r(x+14,122,8,3,'e7994d');r(x+15,122,6,1,sun)}
  post(14,10,128);post(97,10,128);beam(10,6,99,7);beam(12,132,96,7);r(13,6,95,1,sun);
  // Blue hourglass shaped porcelain jar and a framed mountain print.
  r(111,21,24,29,'bb6b4c');r(110,20,24,29,'82413c');r(112,22,20,25,'ffe0a1');r(114,25,16,19,'d3905c');
  r(123,27,4,4,'fff2be');for(let i=0;i<8;i++){r(114+i,36-i,1,8+i,'a56654');r(122+i,29+i,1,15-i,'a56654')}
  for(let i=0;i<16;i++)r(114+i,35+Math.abs(10-i),1,Math.max(0,9-Math.abs(10-i)),'664250')
  // Wide open summer window. Pan speed drops with distance.
  const far=Math.round(p*.64),mid=Math.round(p*.36);
  c.save();c.beginPath();c.rect(146,5,153,85);c.clip();
  r(146,5,153,85,'69d4ed');r(146,18,153,18,'81ddf1');r(146,33,153,26,'a7ecf3');r(146,45,153,20,'d6f4de');
  for(let k=0;k<4;k++){
    let x=139+k*54+far+Math.round(t*(1+k%2)), y=15+(k%3)*7;
    r(x,y,32,4,'d7f9ed');r(x+5,y-3,18,5,'fffbea');r(x+10,y-6,9,4,'fffcef');r(x-5,y+2,14,2,'fffbea');r(x+29,y+6,10,1,'edfcee')
  }
  for(let k=0;k<15;k++){
    let x=115+16*k+far,y=32+(k*7)%13;
    r(x,y,14,28,'8ac7cd');r(x+3,y-3,6,4,'8ac7cd');r(x,y,4,25,'72b3c2');
    for(let j=0;j<3;j++)r(x+6,y+3+j*5,5,2,'c8eded')
  }
  const sx=221+Math.round(p*.32), sy=24;
  if(t>=7.56){c.save();c.translate(sx,sy);c.scale(t>17?2.18:1.64,t>17?2.18:1.64);c.translate(-sx,-sy)}
  r(sx-11,sy-11,22,22,'fff39450');r(sx-9,sy-9,18,18,'ffed8270');
  for(let i=0;i<8;i++){
    let a=i*Math.PI/4, rad=10+Math.round(1.1*s(t*3+i*2));
    r(sx+Math.cos(a)*rad-1,sy+s(a)*rad-1,2,2,'fffbb1')
  }
  r(sx-7,sy-7,14,14,'ffa331');r(sx-6,sy-6,12,12,'ffe449');r(sx-5,sy-6,10,2,'ffff9c');
  r(sx-4,sy-1,1,2,'9c4e39');r(sx+3,sy-1,1,2,'9c4e39');r(sx-2,sy+2,4,1,'cb6a27');
  if(t>=7.56)c.restore();
  // Houses and tree crowns.
  for(let i=0;i<8;i++){
    let x=119+i*29+mid,y=42+(i*11)%9;
    r(x,y,28,24,'a2afa1');r(x+6,y,22,24,i%2?'ffd590':'ffedb9');
    for(let k=0;k<3;k++)for(let j=0;j<2;j++){
      let a=x+8+k*7,b=y+3+j*7;r(a,b,4,5,'a6725b');r(a,b,4,4,'409198');r(a,b,2,2,'82d9d0')
    }
    for(let k=0;k<4;k++)r(x-1+k*2,y-k*2,30-k*4,2,k===0?'2c6178':k===3?'78cfb7':'31969b')
  }
  r(140,65,170,25,'659398');r(140,67,170,22,'ffd999');r(140,69,170,19,'c2b29a');r(140,70,170,19,'bfc2ae');
  for(let k=0;k<8;k++){
    let x=136+29*k+mid;
    r(x+1,75,13,2,'fff4c5');r(x-5,66,13,2,'819474');r(x,54,3,13,'886051');r(x-6,55,15,7,'23695e');r(x-7,52,13,7,'35985f');
    r(x-4,49,11,7,'74bf50');r(x-4,49,6,2,'c7e968');r(x+4,55,5,4,'519c46')
  }
  const x=169+Math.round(p*.15);
  r(x-5,80,34,2,'929b90');
  for(let a of [x+4,x+20]){r(a,76,4,5,'473e4b');r(a,77,3,2,'7f7080');r(a,55,2,16,'924836')}
  r(x+2,69,24,8,'963749');r(x+3,70,22,6,'f3664b');r(x,68,28,2,'fff4bb');
  for(let j=0;j<5;j++)r(x+5+j*4,66-j%2,3,2,['f69b4c','c35558','78aa4d'][j%3]);
  for(let j=0;j<7;j++){
    let a=x+j*4;
    r(a,57,4,5,j%2?'f7efe2':'e3443f');r(a,62,4,3,j%2?'ffdfa2':'b33244');r(a,56,4,1,j%2?'fffccc':'fd7858')
  }
  let u=249+Math.round(p*.15);r(u+2,81,20,2,'f6ddb1');r(u,77,23,5,'4d5863');r(u+3,76,17,7,'49515c');r(u+1,78,21,2,'6d797a');
  for(let j=0;j<5;j++)r(u+4+j*3,77,1,4,'3b454e');
  c.restore();
  post(138,3,90);post(299,3,90);beam(136,0,174,7);
  for(let x of [149,292]){r(x,7,3,81,'944639');r(x+2,7,1,81,'ffbb63')}
  r(146,85,153,5,'fcbb73');beam(133,89,178,6);r(135,88,175,2,'ffdb82');
  plant(285,77,11);
  // Angled window light and a handful of drifting dust motes.
  for(let y=7;y<154;y+=2){
    const x=149-(y-7)*.9;
    for(let k=0;k<2;k++)r(x+57*k,y,k?39:22,2,'ffef9919');
    r(x+30,y,4,2,'fff2b529');
  }
  for(let k=0;k<22;k++){
    let x=31+(k*37)%210+s(k+t*.54)*4,y=13+((k*29+154-t*(2+k%3))%141);
    r(x,y,k%6?1:2,1,s(t*2+k)>.2?'fff8bcdf':'ffefa363')
  }
  c.restore();
}
