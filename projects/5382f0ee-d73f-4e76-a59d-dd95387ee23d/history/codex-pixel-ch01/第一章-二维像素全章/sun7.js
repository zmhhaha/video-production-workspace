function hotSun(c,t){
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
  const prep=e(3.42,3.74),expand=e(3.65,4.12),shock=e(3.8,4.07)-e(4.07,4.49);
  const R=49+round(10*expand),dx=round(35+11*expand);
  const x=160,y=67+round(8*expand);
  r(0,0,320,180,'4daee3');
  ['55bdea','63cdec','70d6ed','87dfed','9aebf3','bceff2','d5f5ed'].forEach((a,i)=>r(0,14+17*i,320,166-17*i,a));
  function cloud(a,b,k){
    const z=a+round((t+9)*k)+Math.sign(a-155)*dx;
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
    let a=round(16+(t+5.5)*10)-11*j,b=round(47+sin(t*3)*2)+9*j;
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
  // The cat scoots into the chimney shadow.
  const rush=e(3.95,4.87),catX=round(6+58*rush),catY=round(-9*Math.abs(sin(rush*Math.PI*2)));
  function cat(u,v,w,h,col='3b4968'){r(u+catX,v+catY,w,h,col)}
  cat(255,99,13,12);
  cat(257,92,10,10);cat(257,90,3,3);cat(264,90,3,3);
  cat(257,92,2,6,'f6be7c');cat(260,95,2,3,'ffeca3');cat(265,95,2,3,'ffeca3');
  for(let j=0;j<9;j++)cat(266+j,107+round(j*.42*sin(t*4)-j*j*.08-j*.8),3,3);
  for(let j=0;j<16;j++){
    let a=j*22,b=152+round(8*sin(j*7));
    r(a-7,b,36,30,'2f8272');r(a-5,b-6,29,17,'50ac5b');r(a,b-10,19,13,'80cc51');
    r(a+3,b-10,11,4,'cbeb77');r(a-1,b-7,6,4,'cbeb77');r(a+16,b+3,9,4,'80cc51')
  }
  // Heat ripples rise above the tiles.
  for(let j=0;j<4;j++){
    const x=[34,72,240,293][j],b=round(97+6*sin(t*5+j));
    for(let k=0;k<8;k++)r(x+2*sin(t*9+j*2+k*.64),b-k*3,2,3,expand>.5?'fff7a6b0':'ffffdd65')
  }
  const kick=shock;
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
  r(X+3,Y+2,D-6,D-8,'ffce27');r(X+4,Y+3,D-8,D-13,expand>.2?'ffde3b':'ffe83d');
  r(X+1,Y,D-2,3,'ffff8a');r(X+3,Y+3,D-6,3,'fff773');r(X+1,Y+3,2,D-9,'fff887');
  r(X+7,Y+7,9,3,'ffffa5');r(X+7,Y+9,4,4,'ffffa5');r(X+19,Y+7,4,2,'ffffa5');
  r(x+R-8,y+R-10,4,4,'ff9a25');r(x+R-12,y+R-7,5,3,'ff9a25');
  const eyeY=y-2+round(2*sin(t*5)),strain=e(3.78,4.15);
  const blink=t>3.59&&t<3.88||t>5.64&&t<5.79||t>8.45&&t<8.82;
  for(let side of [-1,1]){
    const a=x+side*round(R*.44),b=y+round(R*.24),h=a+side*round(R*.17);
    r(h-11,b-6,22,13,'ffa338');r(h-12,b-4,24,8,'ff892d');r(h-9,b-7,18,12,'ff892d');
    r(h-8,b-4,5,3,'ffc668');r(h-2,b-4,2,5,'ef6931');r(h+3,b-4,2,5,'ef6931');
    const by=eyeY-18-round(4*shock+3*sin(3*t));
    for(let j=-3;j<=3;j++)r(a+j*side*2,by-round(2*strain*j*.6),3,3,'974639');
    if(blink){for(let j=-2;j<=2;j++)r(a-4+2*Math.abs(j)*side,eyeY+2*j-3,5,3,'833c31')}
    else{
      let i=a-round(3*e(6.17,6.82)),v=eyeY-round(5*e(6.17,6.82))+round(6*e(7.94,8.54));
      r(a-7,eyeY-7,15,16,'fffabb');r(i-5,v-5,11,13,'462939');r(i-4,v-4,4,4,'ffffec');r(i+1,v+4,3,2,'db8142');
      r(a-7,eyeY-8,15,2,'974639')
    }
  }
  const jaw=round(5*shock+2*sin(t*9));
  r(x-12,y+10,24,9+jaw,'873034');r(x-9,y+8,18,14+jaw,'873034');r(x-9,y+15,18,4,'ff6e57');
  if(t>4.08||t<3.6){
    const k=round(5+2*sin(t*9));
    r(x-6,y+15,12,9+k,'ce5042');r(x-5,y+15,10,8+k,'ff8993');r(x-3,y+15,2,6,'e26971')
  }
  const sweep=e(8.33,8.77),lift=e(8.07,8.34),away=e(8.78,9.18);
  function bead(a,b,n){
    n=round(n);if(n<=0)return;
    r(a-n,b-n,2*n,2*n,'2c728d');r(a-n+1,b-n+1,2*n-2,2*n-2,'50d6f5');
    r(a-n+2,b-n+2,n-1,n-2,'faffff');r(a-n+2,b+n-3,2*n-4,2,'248cdd');
    spark(a+n-1,b-n,2+2*sin(t*8+a));
  }
  for(let j=0;j<5;j++){
    const a=x+39-j*19,slip=j===4?e(7.91,8.59):0;
    const n=e(6.33+j*.22,6.58+j*.22)*(j===4?1:1-e(8.34+j*.1,8.4+j*.1));
    bead(a-round(slip*8),y-37+(j%2)*4+round(55*slip),(6+j%2)*n)
  }
  if(t>=8.07){
    // Right fist skims the forehead above the eyes. Stray droplets fly clear.
    const hx=round(x+66-26*lift-77*sweep+112*away),hy=round(y+22-58*lift+11*away);
    const ex=round(x+94-22*lift-35*sweep+45*away),ey=round(y+20-55*lift+21*away);
    const line=(x1,y1,x2,y2,d,col)=>{const N=Math.max(1,Math.abs(x2-x1),Math.abs(y2-y1));for(let j=0;j<=N;j+=2)r(x1+(x2-x1)*j/N-d/2,y1+(y2-y1)*j/N-d/2,d,d,col)};
    for(let k of [[13,'b54d28'],[10,'ff9a1b'],[6,'ffdc38']]){
      line(x+R-3,y+11,ex,ey,...k);
      // Route the wrist across the brow, leaving the face readable.
      line(ex,ey,hx,hy,...k)
    }
    r(hx-13,hy-9,26,19,'ae492b');r(hx-11,hy-12,22,24,'ae492b');
    r(hx-11,hy-8,22,16,'ffcf20');r(hx-9,hy-10,18,21,'ffcf20');
    r(hx-9,hy-9,18,3,'fff279');r(hx-10,hy+7,20,3,'ffa322');
    for(let j=0;j<3;j++){r(hx-9,hy-5+j*5,8,2,'d9782e');r(hx-9,hy-5+j*5,5,1,'fff9ad')}
    for(let j=0;j<4;j++){
      const f=e(8.53+j*.05,8.95+j*.06);
      if(f>0)bead(x-33-74*f,y-32-18*sin(f*Math.PI)+j*8,4*(1-f))
    }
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
function sheetThird(c,b,tile,desk,label,slide,floatY,progress,hits){
  desk(-5,-4,332,201);
  tile(4,16,312,178,'#358579','#9ed7b2','#16415e');
  b(9,16,300,166,'#e8ad74');b(10,13,298,173,'#fff2c9');b(11,12,298,3,'#fffce3');
  b(11,16,5,165,'#ffd393');b(15,16,2,165,'#da956a');
  for(let j=0;j<5;j++)tile(4,24+j*35,13,6,'#50677d','#c4d8c1','#685055');
  for(let j=0;j<5;j++){
    b(21,54+j*31,280,1,'#efa373');
    for(let m=0;m<35;m++)b(22+8*m,69+j*31,4,1,'#f3ce9f')
  }
  for(let j=0;j<10;j++)b(21+31*j,54,1,130,'#efa373');
  b(21,48,280,2,'#cf5343');b(23,28,23,2,'#e8905d');b(23,35,43,2,'#e8905d');
  b(264,33,30,1,'#df8863');b(279,29,15,1,'#df8863');
  for(let j=0;j<165;j++)b(189-.72*j,16+j,79,1,'#fffbcc60');
  const ids=[0,1,2,3,2,3,2,3,4];
  for(let j=0;j<9;j++){
    const x=37+j*31-(j===8?62*(1-slide):0),q=hits[j]||0;
    const y=70-(j===8?floatY:0)-3*q;
    if(q>.08)b(x-15,55,29,29,q>.5?'#ffbe54':'#ffe398');
    if(j===6&&!progress[0]||j===7&&!progress[1])continue;
    c.save();c.translate(Math.round(x-16),Math.round(y-16));
    label(ids[j],0,0,j===6?progress[0]:j===7?progress[1]:1,j>=2&&j<=7?'#912b37':'#242039');
    c.restore()
  }
}
function towelPair(c,T,b,tile,arm,shirt,heroHead,comma,room,water,desk,voice){
  const E=(a,z)=>{let f=Math.max(0,Math.min(1,(T-a)/(z-a)));return f*f*(3-2*f)};
  const A=(a,z)=>Math.sin(Math.PI*Math.max(0,Math.min(1,(T-a)/(z-a))));
  const open=E(9.38,10.16),bow=E(11.30,12.23),nudge=E(11.39,11.98),osc=Math.sin(T*7);
  const x=132-25*bow,y=70+4*open+6*bow+2*osc-7*A(9.46,9.97);
  c.save();c.translate(-139,-8);c.scale(1.56,1.56);room(c,T,0);c.restore();
  // The wide window keeps the larger, flushed sun from the previous cut.
  b(181,6,48,48,'#ffbd2e');b(183,8,44,43,'#ffda2f');b(185,9,38,3,'#fff8a0');
  for(let k of [-1,1]){b(204+9*k,23,4,6,'#6c3141');b(204+9*k,24,2,2,'#fff');b(203+9*k,19,6,2,'#ad4e37');b(201+14*k,31,8,4,'#ff8e38')}
  b(200,32,10,5,'#7e3737');b(203,35,4,6,'#eb6b63');
  water(221,23+6*E(9.26,10.68),.53,0);
  // Strong silhouette against the bright window, arms below cheek level.
  const leftX=69-37*open+30*bow,rightX=200+50*open-74*nudge;
  const leftY=119-22*open+47*bow,rightY=118-29*open+48*nudge;
  shirt(x,y+35,2);
  for(let side of [-1,1]){
    let u=side>0?rightX:leftX,v=side>0?rightY:leftY;
    arm(x+side*33,y+49,u-10*side,v+8,23);
    tile(u-10,v-10,21,23,'#ffbf80','#ffe4a1','#df7657');
    tile(u-8-side*4,v-14,10,13,'#ffc583','#ffe7a8','#e47752');
    for(let j=0;j<3;j++)tile(u+side*7-5,v-9+6*j,11,7,'#ffc78a','#ffe196','#ee8c5c')
  }
  heroHead(c,x,y,2.23,1,Math.min(1,-1+1.3*open+.8*bow),A(10.37,10.50)+A(11.47,11.57),bow>.35?'focus':open>.4?'pant':'wow',T,voice);
  water(x-23,y+11+8*E(9.43,10.4),.85,0);
  desk(-5,149,330,58);
  tile(45,154,199,51,'#398b78','#6fc498','#192c56');tile(52,154,180,50,'#fff2c9','#fffcdd','#b9564a');
  b(64,161,153,1,'#d98344');for(let j=0;j<10;j++)b(64+j*17,161,1,20,'#ffb487');
  const emerge=E(9.76,10.35),climb=E(10.81,11.46),descend=E(11.49,11.97);
  const cx=211+39*climb-63*descend,cy=203-109*emerge-28*climb+35*descend+3*osc-14*A(10.83,11.45);
  if(emerge>0)comma(cx,cy,1.4,climb>.7?'joy':'alarm',climb>.7?-1:2,-1)
}
