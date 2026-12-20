function sunShot(c,t){
  c.save();
  const sin=Math.sin, round=Math.round;
  function r(x,y,w,h,col){
    if(w<.5||h<.5)return;
    c.fillStyle='#'+col;c.fillRect(round(x),round(y),round(w),round(h));
  }
  function e(a,b){const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
  function spark(x,y,n){
    n=round(n);if(n<1)return;
    r(x-n,y,2*n+1,1,'fff592');r(x,y-n,1,2*n+1,'fff592');
    if(n>=3)r(x-1,y-1,3,3,'fffdf4')
  }
  const expand=e(7.22,7.44),puff=e(7.14,7.27);
  const bounce=e(7.34,7.45)-e(7.45,7.59);
  const R=22+round(14*expand+4*bounce),dx=round(18*e(7.27,7.62)+3*bounce);
  const x=160,y=67;
  r(0,0,320,180,'4daee3');
  ['55bdea','63cdec','70d6ed','87dfed','9aebf3','bceff2','d5f5ed'].forEach((a,i)=>r(0,14+17*i,320,166-17*i,a));
  function cloud(a,b,k){
    const z=a+round(t*k)+Math.sign(a-155)*dx;
    r(z+6,b,62,6,'c0e9f9');r(z,b,54,4,'f6ffea');r(z+6,b-6,48,7,'f6ffea');
    r(z+14,b-12,27,9,'fefff4');r(z+20,b-16,14,6,'fefff4');
    r(z+40,b-8,5,4,'dbf7f7');r(z+41,b-4,25,5,'dbf7f7');r(z+50,b-6,10,5,'fffeea');
    r(z+58,b-2,12,5,'fffeea');r(z-8,b+6,31,2,'ebfcf8');
    r(z+41,b+10,17,2,'ddf8f5');r(z+64,b+7,12,1,'e8fdef')
  }
  cloud(-24,45,2);cloud(35,83,1.4);cloud(188,36,2.5);cloud(254,90,1.3);
  r(22,96,34,2,'d6faf2');r(204,108,68,2,'f3ffef');
  for(let j=0;j<15;j++){
    let a=j*23-6,b=116+j*11%17;
    r(a,b,21,50,'73bacd');r(a,b,7,50,'69a6bf');r(a+3,b-4,11,4,'83c7d4');
    for(let k=0;k<4;k++)r(a+9,b+4+5*k,9,2,'b3e4dd')
  }
  // A distant pair of swifts.
  for(let j=0;j<2;j++){
    let a=round(16+(t-6)*10)-11*j,b=round(47+sin(t*3)*2)+9*j;
    let wing=round(2*sin(t*13+j));
    r(a,b,3,2,'3d7993');r(a-2,b-wing,2,2,'3d7993');r(a+3,b-wing,2,2,'3d7993');
    r(a-4,b-wing*2,2,1,'3d7993');r(a+5,b-wing*2,2,1,'3d7993')
  }
  function house(a,b,w,roof,cornice){
    r(a,b+3,w,69,'ffe7a0');r(a,b+3,13,66,'c78e68');r(a,b+3,w,6,'ac7357');
    for(let j=0;j<5;j++){
      let u=a+16+j*12;
      if(u+9>a+w)break;
      r(u,b+13,9,14,'aa6651');r(u+1,b+14,7,12,'316382');r(u+2,b+15,5,4,'7fd3d2');r(u-1,b+26,11,2,'fff3bb')
    }
    r(a-4,b,w+8,5,'255370');
    for(let j=0;j<5;j++){
      let W=w+6-6*j;
      r(a-3+3*j,b-3*j-3,W,3,roof);
      r(a-3+3*j,b-3*j-3,W,1,cornice);
      for(let k=5;k<W;k+=11)r(a-3+3*j+k,b-3*j-2,1,2,'18497177')
    }
    r(a+11,b-17,w-22,3,cornice)
  }
  house(94,153,66,'338794','67cfc0');house(165,147,68,'378aa6','58c2cb');
  r(50,93,12,33,'984e4b');r(55,93,7,33,'cd7350');r(49,93,15,4,'8b4948');r(49,91,15,2,'ffbb73');
  house(8,123,80,'246583','479cae');house(232,128,84,'278485','68cfaa');
  // Cat on the roof, ears and tail in silhouette.
  r(255,99,13,12,'3b4968');r(257,92,10,10,'3b4968');r(257,90,3,3,'3b4968');r(264,90,3,3,'3b4968');
  r(257,92,2,6,'f6be7c');r(260,95,2,2,'ffeca3');r(265,95,1,2,'ffeca3');
  for(let j=0;j<9;j++)r(266+j,107+round(j*.42*sin(t*4)-j*j*.08),3,3,'3b4968');
  for(let j=0;j<16;j++){
    let a=j*22,b=152+round(8*sin(j*7));
    r(a-7,b,36,30,'2f8272');r(a-5,b-6,29,17,'50ac5b');r(a,b-10,19,13,'80cc51');
    r(a+3,b-10,11,4,'cbeb77');r(a-1,b-7,6,4,'cbeb77');r(a+16,b+3,9,4,'80cc51')
  }
  // Glow and radiating pixels. The shape stays fixed after the first bounce.
  const kick=e(7.30,7.44)-e(7.44,7.76);
  if(kick>.1)r(0,0,320,180,kick>.6?'fff29d4a':'ffef9320');
  for(let j=0;j<4;j++){
    let q=R+7+j*6;r(x-q,y-q,q*2,q*2,'fff38522')
  }
  for(let j=0;j<16;j++){
    let ang=j*Math.PI/8,v=Math.cos(ang),w=sin(ang),base=R/Math.max(Math.abs(v),Math.abs(w));
    let length=round(5+2*sin(t*5+j*3)+kick*7)+(j%4?0:3);
    for(let k=0;k<length;k++){
      const q=base+6+k;
      r(x+q*v-1,y+q*w-1,3,3,k<length*.5?'ffdc51':'fffaa0')
    }
    if(j%2){
      let q=base+18+j%5+kick*13;
      spark(x+v*q,y+w*q,1+kick*4+2*sin(t*6+j))
    }
  }
  const X=x-R,Y=y-R,D=R*2;
  r(X,Y,D,D,'f58a29');r(X+2,Y+1,D-4,D-4,'ffb528');
  r(X+3,Y+2,D-6,D-8,'ffce27');r(X+4,Y+3,D-8,D-13,'ffe83d');
  r(X+1,Y,D-2,3,'ffff8a');r(X+3,Y+3,D-6,3,'fff773');r(X+1,Y+3,2,D-9,'fff887');
  r(X+7,Y+7,9,3,'ffffa5');r(X+7,Y+9,4,4,'ffffa5');r(X+19,Y+7,4,2,'ffffa5');
  r(x+R-8,y+R-10,4,4,'ff9a25');r(x+R-12,y+R-7,5,3,'ff9a25');
  const eyeY=y-3+round(e(11.28,11.51)*3),peep=e(11.44,11.62)-e(12.16,12.47);
  const blink=(t>7.17&&t<7.31)||(t>11.77&&t<11.88);
  for(let side of [-1,1]){
    const a=x+side*round(R*.44),b=y+round(R*.24),N=round(4+5*puff);
    let h=a+side*round(R*.20);
    r(h-N+1,b-N+2,N*2-2,N*2-4,'ffaa32');r(h-N,b-3,N*2,6,'ff9136');r(h-N+2,b-5,2*N-4,9,'ff9136');
    r(h-N+2,b-3,4,2,'ffc767');r(h-1,b-3,2,3,'ef7441');r(h+3,b-3,2,3,'ef7441');
    let by=eyeY-11-round(3*expand+peep*(side>0?6:1));
    r(a-4,by,8,2,'974639');r(a-5,by+1,2,2,'974639');r(a+3,by+1,2,2,'974639');
    if(blink){r(a-4,eyeY,8,2,'833c31');r(a+3*side-1,eyeY-2,2,2,'833c31')}
    else{
      const w=R>28?4:3,ey=a-round(peep*2);
      r(ey-w,eyeY-w,w*2,2*w+2,'6b3332');r(ey-w+1,eyeY-w-1,w*2-2,1,'6b3332');
      r(ey-w+1,eyeY-w,w*2-2,2*w,'462939');r(ey-w+1,eyeY-w+1,3,3,'ffffec');r(ey+1,eyeY+w-1,2,2,'db8142')
    }
  }
  if(t<7.14){r(x-4,y+6,8,2,'923c33');r(x-6,y+4,2,3,'923c33');r(x+4,y+4,2,3,'923c33')}
  else{
    const q=y+9+round(2*peep);
    r(x-4,q,8,3,'9b4237');r(x-6,q-2,3,3,'9b4237');r(x+3,q-2,3,3,'9b4237');
    r(x-2,q+3,4,1,'ff9633')
  }
  // Wooden reveal and sill.
  for(let a of [0,304]){
    r(a,0,16,180,'632f3c');r(a+2,0,11,180,'a35641');r(a+4,0,5,180,'c76c48');r(a+10,0,2,180,'ffad5a');
    r(a+1,32,2,33,'71373c');r(a+4,120,2,21,'93433b')
  }
  r(0,0,320,6,'723539');r(0,5,320,3,'da7d49');
  r(0,162,320,18,'8d4340');r(8,162,304,7,'ffbd70');r(0,169,320,3,'ffd88e');r(0,172,320,4,'c26b49');
  r(42,166,104,1,'ffdb8e');r(193,164,57,1,'ffdc91');
  c.restore()
}
