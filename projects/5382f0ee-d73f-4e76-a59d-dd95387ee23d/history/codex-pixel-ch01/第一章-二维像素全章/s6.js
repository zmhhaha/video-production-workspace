 function one(){
   c.save();c.translate(-8,-22);c.scale(1.63,1.63);room(c,t+23,0);c.restore();
   b(0,0,320,180,'#351e443d');
   countBoy(c,11.42+Math.min(t,.6));
   desk(-3,150,333,44);stack(12,164,1.14);
   tile(97,153,129,24,'#358579',aqua,'#16415e');b(101,152,121,20,paper);b(159,152,2,20,line);
   for(let j=0;j<3;j++)b(104,156+5*j,113,1,'#ecad79');
   for(let j=0;j<7;j++)b(109+j*6,154,4,2,navy);
   let x=R(244+4*S((t+11.42)*8)),y=R(88+4*C((t+11.42)*11)-6*arc(.24,.72));
   chef(x,y,2,-1,11.42+t)
 }
 function countUp(){
   let u=e(2.34,2.69),step=arc(2.27,2.91),x=R(39-10*step),y=R(137+S(t*6)*2-12*step);
   c.save();c.translate(x,y);
   tile(-27,24,57,65,gold,light,honey);tile(-25,18,53,15,gold,light,honey);
   for(let i=0;i<4;i++)b(-20+10*i,24,4,8,'#ff9434');
   tile(-20,-12,44,34,skin,pink,tone);
   for(let j of [1,0]){
     let f=j?u:1;
     const xx=j?-18:5,yy=-14-32*f;
     const fx=xx+(j?-5:3)*f;
     if(f>.1)bar(xx+6,-4,fx+6,yy+5,13,skin);
     tile(fx,yy,14,14,skin,pink,tone);b(fx+2,yy+9,10,6,skin);
     b(fx+3,yy+2,8,4,pink);b(fx+3,yy+6,7,2,'#ffd0a0');
     if(j&&f<.85)tile(xx,-16,15,19,skin,pink,tone)
   }
   tile(-20,-8,14,18,skin,pink,tone);tile(-9,-8,13,18,skin,pink,tone);
   tile(0,0,25,12,skin,pink,tone);b(3,3,8,4,'#ffebc3');
   c.restore();
   const Y=R(29+2*S(t*6));
   tile(11,Y-18,91,34,'#a93643','#ffb459','#79223c');
   textLine(t<2.42?'头一回':'第二回',18,Y-15,26,'#fff9c5')
 }
 function recall(){
   if(t<2.33){
     c.save();c.translate(R(-2*e(.76,1.53)),R(-32*e(.74,1.43)));c.scale(1+.29*e(.74,1.43),1+.29*e(.74,1.43));flashback(12.03+.95*t);c.restore();
   }else{
     const focus=e(2.39,3.4);
     c.save();c.translate(R(-8-21*focus),R(-8-19*focus));c.scale(1.02+.14*focus,1.02+.14*focus);
     street(5.65+.05*t);c.restore();
   }
   countUp();
   const p=arc(1.08,2.14)+arc(3.51,4.34);
   pop(128,61,6*p);pop(272,93,5*p);
 }
 function ask(){
   let show=e(4.48,4.91),huh=arc(4.83,5.44),up=e(5.62,6.12),turn=e(6.92,7.5);
   let x=R(112+5*S(5*t)+6*huh+10*turn),y=R(90-10*show+3*C(t*7)+3*turn);
   c.save();c.translate(-85,-28);c.scale(1.95,1.95);room(c,t+19,0);c.restore();
   b(0,0,320,180,'#6d2c422b');
   shirt(x-5,y+45,3);
   const a=R(38+9*turn),v=R(159-30*show-7*huh+29*turn);
   arm(x-26,y+54,a,v+16,20);
   heroHead(c,x,y,3.03,-.31+.24*huh+1.26*turn,.27-.55*huh+.58*turn,arc(4.54,4.69)+arc(5.37,5.51)+arc(6.82,6.94),t>7.09?'focus':'happy',t,voice);
   tile(a-15,v+11,32,19,gold,light,honey);tile(a-20,v-2,37,18,skin,pink,tone);
   for(let j=0;j<3;j++)tile(a-24+j*10,v-6+j*1.5,13,12,skin,pink,tone);
   tile(a+7,v-12,12,20,skin,pink,tone);
   let bx=R(215+3*S(t*7)),by=R(163-47*show-17*up+29*turn+2*C(t*8));
   arm(x+37,y+62,bx-14,by+4,23);heldBrush(bx,by,.94,.49*up);
   let dx=R(275+3*C(t*6)),dy=R(132+5*S(t*9)-58*e(5.08,5.64)+22*turn);
   comma(dx,dy,1.33,t<6.17?'normal':'alarm',t>6.17?2:0,-1);
   if(t>4.72&&t<5.59){
     let q=arc(4.72,5.59);
     c.save();c.translate(44,54);c.scale(q,q);textLine('？',-19,-19,38,light);c.restore()
   }
   for(let j=0;j<3;j++)pop(245+23*j,31+7*(j%2),6*arc(6.2+.21*j,6.81+.21*j),light)
 }
 if(t<.75)one();
 else if(t<4.5)recall();
 else if(t<7.5)ask();
 else hoverPage(t);

