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
