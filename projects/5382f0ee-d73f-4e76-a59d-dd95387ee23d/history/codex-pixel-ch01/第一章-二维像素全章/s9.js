 if(t<1.08){
   let turn=S(4*P*t)*arc(.02,.72),nod=arc(.72,1.14),up=e(.59,.92);
   room(c,t,0);b(0,0,320,180,'#54335135');
   shirt(155,107,2.3);
   arm(113,129,76,141-30*up,27);
   arm(186,126,215,148,28);
   heroHead(c,151+10*turn,71+11*nod,2.36,.5+turn*.7,up,arc(.32,.45)+arc(.79,.94),up>.5?'focus':'normal',t,voice);
   desk(-8,148,340,45);
   tile(55,155,207,28,'#398d7e',aqua,'#1f4a65');b(60,153,196,25,paper);
   for(let i=0;i<3;i++)b(67,158+7*i,181,1,line);
   for(let i=0;i<9;i++)b(78+7*i,159,5,4,navy);
   tile(203,134+11*up,31,23,skin,pink,tone);
   for(let i=0;i<3;i++)tile(200+10*i,146+6*up,11,14,skin,pink,tone);
   heldBrush(74-7*up,145-30*up,1.07,0);
   comma(260,86-9*S(5*t),1.57,up>.5?'joy':'normal',up>.5?2:-1,-1);
   pop(42,66,6*arc(.67,1.06));pop(55,49,4*arc(.74,1.14));
 }else{
   const crossed=e(1.39,2.13),fold=e(2.24,2.89);
   const rising=e(2.58,3.06),retreat=e(8.87,9.34),memory=rising-retreat;
   const wrap1=e(5.16,5.44),wrap2=e(7.88,8.27);
   const scroll=R(memory*(60-30*wrap1-30*wrap2));
   const phrases=[cues.slice(14,25).concat(5.08),cues.slice(25,38).concat(7.78),cues.slice(38,42).concat(9.07,cues.slice(42),10.22)];
   const spans=phrases.map((times,j)=>times.reduce((n,v,i)=>n+e(v-.02,Math.min(v+.142,(times[i+1]||[5.17,7.9,10.27][j])-.01)),0));
   const q0=leafX+cell*spans[0],q1=leafX+cell*spans[1],q2=leafX+cell*spans[2];
   let xx=mix(mix(mix(25+176*crossed,q0,fold),q1,wrap1),q2,wrap2);
   let yy=mix(52-3*crossed,85+30*(wrap1+wrap2),fold)-11*(1-e(1.09,1.38))-19*arc(2.24,2.89)-8*(arc(5.16,5.44)+arc(7.88,8.27));
   let moving=spans[0]+spans[1]+spans[2];
   yy-=8*Math.abs(S(moving*P*2))*e(2.9,3.1);
   desk(-6,-8,332,200);
   c.save();c.translate(0,scroll);
   leaf(crossed,[9,...spans]);
   c.restore();
   bracePage(-30+41*e(1.07,1.46),119+15*S(t*1.1));
   if(memory>.01){
     let h=R(121*memory);
     b(0,0,320,h,'#352b54');b(0,h,320,2,'#c5825e');b(0,h+2,320,1,'#ffefac');
     c.save();c.beginPath();c.rect(0,0,320,h);c.clip();
     for(let i=0;i<40;i++){
       const x=R((i*89+7)%320),y=R((i*31+12+S(t+i)*4)%120);
       pop(x,y,1.6+S(i+3*t),i%3?'#8b6595':'#ffc99a');
     }
     const rel=(a,b)=>clamp((t-a)/(b-a));
     const r=7.56+1.74*rel(3,5.44)+1.62*rel(5.44,7.52)+.12*rel(7.52,7.68)+.64*rel(7.68,8.28)+1.27*rel(8.28,8.98)+.65*rel(8.98,9.35);
     memoryFrame(160,h-61,188,r);
     let bob=2*S(t*5)+5*arc(8.17,8.41);
     shirt(32,h-28+bob,1.18);
     heroHead(c,31,h-50+bob,1.28,.75,.6,arc(4.67,4.85)+arc(7.11,7.25),t<8.28?'focus':'happy',t,voice);
     c.restore();
   }
   let jump=arc(8.13,8.61);
   comma(268+19*memory,44+16*memory+4*S(5*t)-20*jump,1.24,t>=8.28?'joy':'normal',jump>.3?2:-1,-1);
   writeNib(xx+3+7*e(10.23,10.29),yy+scroll-6*e(10.23,10.29),.67);
 }
