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
