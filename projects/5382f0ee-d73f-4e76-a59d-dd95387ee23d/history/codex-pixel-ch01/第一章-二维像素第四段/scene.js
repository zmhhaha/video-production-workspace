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


