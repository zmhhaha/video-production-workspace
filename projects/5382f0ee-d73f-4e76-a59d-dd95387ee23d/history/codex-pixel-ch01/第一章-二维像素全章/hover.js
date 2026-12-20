 function hoverPage(ht){
   backdrop();
   for(let j=0;j<7;j++){
     const x=46+38*j;
     if(j>=2&&j<6)b(x-18,52,36,35,j<4?'#ffe481':'#ffb06a');
     label([0,1,2,3,2,3,4][j],x-16,53,1,j>1&&j<6?'#922938':navy)
   }
   b(106,90,70,3,'#ce5428');b(182,90,70,3,'#cb3730');
   const breath=S(ht*4),d=clamp((ht-7.48)/.52),w=clamp((ht-8.94)/.23);
   const x=R(255+(1-d)*23),y=R(32-(1-d)*23+breath*1.6);
   b(249,47,15,2,'#6e334045');b(252,46,9,4,'#6e334033');
   b(255,50,1,38,'#bf4934');
   pen(x,y,0);
   const xx=R(237+3*S(ht*3.1)),yy=R(126+3*S(ht*5.4));
   b(xx-23,162,44,3,'#72394722');
   comma(xx,yy,1.42,'alarm',3,-1);
   for(const k of [-1,1]){
      const kx=xx+k*8, ky=yy+9;
      stick(xx+k*16,yy+3,xx+k*24,yy+13,4,night);
      stick(xx+k*24,yy+13,kx,ky,4,night);
      b(kx-8,ky-4,16,9,night);b(kx-6,ky-4,11,6,indigo);b(kx-4,ky-3,6,2,sheen)
   }
   // Four silent beats. The nib stays above the page until the next recording.
   const a=clamp((ht-7.54)/.32), exit=clamp((ht-12.8)/.28),scale=(1-exit)*a;
   if(scale>.01){
     c.save();c.translate(104,R(128+2*C(ht*5)));c.scale(scale,scale);
     tile(-62,-22,131,39,'#ffebae','#fffbce','#e58855');
     tile(-59,-19,125,32,'#9f3540','#ef8051','#71263d');
     textLine('你猜呢？',-48,-16,26,'#fff6c4');c.restore()
   }
   for(let j=0;j<4;j++){
     let q=clamp(ht-9.12-j);
     if(ht>=9.12&&exit<1){
       const dx=62+30*j,dy=R(158-4*S(q*P));
       b(dx-5,dy-4,11,10,night);b(dx-4,dy-3,9,8,q<=0?'#fff7d6':'#f87938');
       b(dx-3,dy-2,4,2,light);pop(dx,dy-7,S(q*P)*5,'#ef692e')
     }
   }
 }
