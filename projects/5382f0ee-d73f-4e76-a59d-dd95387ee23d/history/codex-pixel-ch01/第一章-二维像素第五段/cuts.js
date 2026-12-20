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

