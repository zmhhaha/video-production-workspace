 const pointGold='#ffe072',pointPink='#ffbb9c',pointBlue='#aaeee1';
 const focusOld=t>=1.4&&t<3.43,focusNew=t>=4.2&&t<7.32;
 const shortWash=[[0,0,2,pointGold],[0,2,2,pointGold],[0,8,1,pointGold]];
 const vividWash=[[2,0,3,pointBlue],[3,5,1,pointPink],[3,8,3,pointBlue]];
 const sounds=[[3,0,2,pointPink]];
 const fields=focusOld?shortWash.slice(0,t<2?1:t<2.67?2:3):
              focusNew?vividWash.slice(0,t<5.23?1:t<5.87?2:3):[];
 const mask=(e(.85,1.32)-e(3.12,3.55));
 function hideExtra(){
   const y=R(-10+mask*73);
   if(y<1)return;
   tile(99,y-98,84,48,skin,pink,tone);
   for(let j=0;j<2;j++){
     const x=103+38*j;
     tile(x,y-79,38,79,skin,pink,tone);
     b(x+3,y-29,31,1,'#e88a5d');b(x+4,y-28,27,1,'#ffdda6');
     b(x+7,y-23,23,19,'#db704b');b(x+8,y-23,21,18,'#ffd399');
     b(x+9,y-22,19,3,'#ffefbe');b(x+8,y-19,3,8,'#ffe4ac');
   }
 }
 function wordPointer(){
   if(!focusOld&&!focusNew)return;
   const [row,col,width]=fields[fields.length-1];
   const u=focusOld?(width===1?0:e(1.68,1.79)*(1-e(1.98,2.05))+e(2.3,2.41)):
     (row===2?e(4.4,4.49)+e(4.63,4.72):col===5?0:e(6.1,6.2)+e(6.39,6.49));
   const x=R(leafX+cell*(col+.5+u)),y=leafY+stepY*row+21;
   const k=row===0?'#c04932':col===5?'#ce4463':'#267584';
   b(x-8,y,17,2,k);
   b(x-2,y+2,5,1,k);
   pop(x+7,y+1,1.5+2*voice,'#fffdf0');
 }
 const frame=e(7.88,8.26)-e(10.01,10.42),ear=e(10.18,10.65)-e(12.86,13.23);
 const sound=arc(12.77,13.21)+.6*arc(13.21,13.49);
 const sky=e(7.32,7.79),close=e(12.02,12.44);
 const peer=e(13.8,14.24)-e(15.73,15.89),swing=e(14.77,15.15),shock=arc(15.82,16.12),shrug=e(16.27,16.65);
 const exit=1-e(13.41,13.81);
 const sideTrack=e(5.48,5.82)-sky;
 const xf=R(268+23*sideTrack-10*sky-25*close-21*peer+42*swing*peer-42*shrug);
 const yf=R(44+3*S(t*6)-15*arc(.09,.56)+101*e(5.91,6.79)-65*sky-11*close-10*sound+17*peer-13*shock-14*arc(16.34,16.84));
 function notebook(){
   const wash=shortWash.concat(vividWash);
   if(t>=10.42)wash.push(...sounds);
   c.save();c.beginPath();c.rect(0,0,320,180);c.clip();
   c.translate(R(-12*sky-222*close),R(23*sky+47*close));
   const k=1-.27*sky;
   c.scale(k,k);
   c.beginPath();c.rect(5,11,310,189);c.clip();
   leaf(1,undefined,wash);
   c.restore();
 }
 function ask(){
   const high=arc(9.1,9.6)+arc(11.11,11.61);
   if((t>8.98&&t<10.31)||(t>11.06&&t<12.3)){
     const x=t<10.31?258:268,y=18-8*high;
     textLine('？',x+1,y+2,23,night);textLine('？',x,y,23,light);
   }
 }
 function roundHand(x,y){
   b(x-4,y-2,8,5,night);b(x-3,y-3,6,7,night);b(x-1,y-2,3,1,sheen);
 }
 function animateHero(){
   const into=e(16.43,17.06);
   if(!into)return;
   const x=R(-66+143*into),y=R(79+3*S(t*20));
   shirt(x,y+26,2.08);
   heroHead(c,x,y,2.13,.9,.25,0,'happy',t,-1);
 }
 function friend(){
   const z=1.24-.14*sideTrack+.94*sky+.31*close+.1*sound+.13*shock;
   const side=-1+sky-ear-(1-2*swing)*peer;
   const mood=shrug>.5?'joy':(shock>.01||sound>.01||peer||frame>.5)?'alarm':'normal';
   if(t<7.32){
     comma(xf,yf,z,t<.5?'joy':'normal',t<.6?2:t>=5.76&&t<6.53?0:-1,-1);return;
   }
   c.save();c.translate(xf,yf);
   c.scale(z*(1-.46*arc(14.78,15.13)),z*(1-.09*peer+.08*shock));
   const lean=R(4*side*peer);
   c.translate(lean,0);
   comma(0,0,1,mood,3,side);
   if(peer>.42){
     let sign=swing>.5?1:-1;
     b(-10,-6,20,5,indigo);
     for(let k of [-1,1]){
       const x=5*k+sign*2;
       b(x-2,-1,4,5,light);b(x-1,1,2,3,'#fff');
       b(x-2,-3,5,1,'#ac96c7');
     }
   }
   for(let k of [-1,1]){
     let f=frame,g=k<0?ear:0;
     const reach=19-9*f-4*g+4*shrug;
     const y=3+S(t*9+k)*1.5-5*f-6*g-10*shrug+6*peer;
     stick(12*k,4,k*reach,y,3,night);
     roundHand(k*reach,y);
     if(f>.4){
       let x=R(k*reach);
       b(x-1,-7,3,10,night);b(x-1,-6,1,8,sheen);
       b(x-(k>0?5:1),1,7,2,night);b(x-(k>0?5:1),1,6,1,sheen);
       b(x-(k>0?6:1),-7,8,2,night);b(x-(k>0?5:1),-7,6,1,sheen);
       b(x-(k>0?5:0),-8,6,1,aqua);b(x,-7,1,9,aqua);b(x-(k>0?5:0),2,6,1,aqua);
     }
     if(g>.45){
       b(-18,-9,5,12,night);b(-17,-8,3,10,sheen);b(-16,-7,2,8,indigo);b(-20,-7,3,8,night);
     }
     if(shrug>.45){
       b(k*reach-4,y-2,9,2,night);b(k*reach-3,y-2,7,1,sheen);
     }
   }
   if(shrug>.05){
     b(10,-10,3,4,aqua);b(11,-12,1,3,aqua);b(10,-9,1,2,'#fff');
   }
   c.restore();
 }
 function bars(x,y,m,r){
   for(let i of [-1,0,1]){
     const length=(i?8:11)*r;
     if(length<1)continue;
     stick(x+m*7,y+i*7,x+m*(7+length),y+i*(7+length*.45),4,bark);
     stick(x+m*7,y+i*7,x+m*(7+length),y+i*(7+length*.45),2,light);
   }
 }
 if(t<7.32){
   desk(-4,-4,330,194);
   c.save();c.translate(-R(25*sideTrack),0);
   leaf(1,undefined,fields);hideExtra();wordPointer();
   c.restore();
   bracePage(11-45*e(.04,.59),108);
   const out=e(.09,.7);
   if(out<1)writeNib(265+85*out,139+36*out,.67);
   friend();
 }else{
   room(c,t,0);b(0,0,320,180,'#27194380');
   animateHero();
   desk(-4,118-42*(1-sky),330,77+42*(1-sky));
   if(t<12.48)notebook();
   const corner=e(13.35,14.05);
   if(corner){
     const x=R(-141+121*corner);
     tile(x,138,137,77,'#358579',aqua,'#16415e');
     b(x+1,136,129,75,paper);
     b(x+1,144,116,1,line);b(x+1,168,116,1,line);
     for(let i=0;i<=6;i++)b(x+2+i*19,144,1,24,'#f6c49b');
     b(x+22,145,56,23,pointBlue);textLine('了鞋尖上。',x+2,146,19,navy);
   }
   const shadeR=24+R(8*peer-4*shock-6*arc(16.34,16.84));
   b(xf-shadeR,150,2*shadeR,7,'#90404488');b(xf-shadeR+4,148,2*shadeR-8,11,'#84374b66');
   if(t>=12.09&&t<13.81){
     const progress=e(12.09,12.39)*exit;
     if(progress>.04){
       let at=11.1+.58*clamp((t-12.09)/.75)+1.45*clamp((t-12.84)/.78);
       memoryFrame(87,70,Math.max(4,R(136*progress)),at);
       for(let i of [0,1]){
         const jump=arc(12.8+i*.2,13.09+i*.2);
         if(t<12.8+i*.2||t>13.61)continue;
         const x=46+43*i,y=111-10*jump;
         for(const k of [-2,0,2])for(const j of [-2,0,2])textLine('啪嗒'[i],x+k,y+j,34,navy);
         textLine('啪嗒'[i],x,y,34,light);
       }
     }
   }
   ask();friend();
   if(frame>.4){
     pop(xf-24,yf-17,3+3*arc(8.26,8.79));pop(xf+22,yf+2,4*arc(8.76,9.32));
   }
   if(ear>.3||sound)bars(xf-46,yf-8,-1,.63*ear+.58*sound);
   if(shock)bars(xf+36,yf-15,1,shock);
   if(peer>.68){
     const k=swing>.5?1:-1;
     bars(xf+k*22,148,k,.6+.4*S(19*t));
   }
   if(shrug>.5){
      pop(xf-59,yf-33,6*arc(16.53,17.06));pop(xf+56,yf+2,4*arc(16.64,17.26));
   }
 }
