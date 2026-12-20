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


