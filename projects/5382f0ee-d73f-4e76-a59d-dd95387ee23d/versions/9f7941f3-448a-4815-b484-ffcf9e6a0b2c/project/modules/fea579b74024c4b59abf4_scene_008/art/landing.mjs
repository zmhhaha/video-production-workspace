// Left stall. Preserve the original child coordinates. The memory has its own camera and timing.
export function draw(ctx,frame,options={}){
  const c=ctx,o=options,R=Math.round,PI=Math.PI,sin=Math.sin;
  const edge='#392039',lip='#662438',cheek='#c25446',skin='#ffbb78',sun='#ffda92',light='#fff4c1',G='#ffbb37',H='#fff095';
  const clip=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
  function ease(f,a,b){const p=clip((f-a)/(b-a));return p*p*(3-2*p)}
  function keys(f,...v){let n=v[1];for(let i=2;i<v.length;i+=2)n+=(v[i+1]-v[i-1])*ease(f,v[i-2],v[i]);return n}
  const blink=(f,n)=>Math.max(0,1-Math.abs(f-n)/2);
  function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
  function at(x,y,fn,z=1){c.save();c.translate(R(x),R(y));c.scale(z,z);fn();c.restore()}
  function camera(x,y,z){c.translate(160,90);c.scale(z,z);c.translate(-x,-y)}
  function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
  function oval(x,y,w,h,k){h=R(h);for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.1))**2));r(x-a,y+i,a*2+1,1,k)}}
  function gleam(x,y,s){if(s<1)return;let n=R(s);r(x-n,y,n*2+1,1,'#fffba3');r(x,y-n,1,2*n+1,'#ffffce');r(x-1,y-1,3,3,'#fffddd')}
  function wash(color,opacity){c.save();c.globalAlpha=clip(opacity);r(-120,-80,600,360,color);c.restore()}
  const street=o.street||(()=>{});
  const berry='#ff6090',pink='#ff9eb0',milk='#ffe0cb',jam='#9d365c',indigo='#222039';
  const HIT=280,FREE=266,XDROP=46,TOP=154;
  function pinkDrop(x,bottom,w,h){
    let y=bottom-h;oval(x,y,w,h,jam);oval(x,y-1,w-1,h-1,berry);oval(x,y-2,w-2,Math.max(1,h-3),pink);r(x-2,y-3,3,2,'#fff9db');r(x+1,y+2,2,1,'#f13e7b')
  }
  function iceRun(f){
    if(f<235)return;
    let end=R(keys(f,235,65,241,69,249,78,258,93,264,99,265,97,266,92,269,91));
    for(let y=64;y<=end;y++){let x=XDROP+R(5*(1-ease(y,66,82))),d=R(2+1.5*sin(PI*clip((y-65)/26))-1.6*ease(y,89,98));r(x-d,y,2*d+1,1,jam);r(x-d+1,y,2*d-1,1,berry);if(d>1)r(x-d+1,y,2,1,pink);if(d>=3&&y%10>4)r(x-1,y,1,1,light)}
    if(f<FREE){let b=R(keys(f,235,67,241,72,249,81,257,95,262,101,265,106));let x=XDROP+R(5*(1-ease(end,66,82)));pinkDrop(x,b,R(3+2*ease(f,243,260)),R(3+3*ease(f,247,265)))}
  }
  function falling(f){
    if(f<FREE||f>=HIT)return;
    const u=clip((f-FREE)/(HIT-FREE)),bottom=R(mix(108,TOP,u*(.20+.80*u)));
    pinkDrop(XDROP,bottom,5,R(6+sin(PI*u)))
  }
  function closeCream(){
    c.scale(.5,.5);
    function pool(i,k){
      oval(-13,0,8-i,6-i,k);oval(-1,-2,16-i,8-i,k);
      oval(3,-5,10-i,6-i,k);oval(12,-1,9-i,6-i,k);
      oval(-4,4,6-i,5-i,k);oval(13,4,5-i,7-i,k);
      r(-19+i,1,7-2*i,17,k);oval(-16,17,4-i,5-i,k)
    }
    c.save();c.translate(-1,2);pool(0,'#27164199');c.restore();
    pool(0,'#702047');pool(1,'#d92e65');pool(2,berry);
    oval(-13,-1,6,3,'#ff83a0');oval(-3,-3,13,5,'#ff94ab');
    oval(3,-6,9,4,'#ffafaf');oval(11,-3,7,3,pink);
    oval(-5,1,5,4,'#ff83a0');oval(12,1,4,5,'#ff88a0');
    oval(1,-6,7,3,'#ffc4b5');r(6,-8,3,2,milk);
    r(-17,0,3,13,'#ff94ab');r(-17,4,1,7,'#ffd1bd');
    oval(-16,16,2,3,'#ff87a0');r(-17,15,2,3,'#ffc3b8');
    r(-17,16,1,2,light);r(-15,18,1,2,berry);
    r(-6,4,4,1,pink);r(12,5,2,2,pink);r(15,3,1,3,'#ffb4ad');
    r(-3,-1,3,2,'#ef4b6d');r(-1,1,2,1,berry);r(8,-3,2,2,'#ef5976');
    r(4,1,2,1,'#ffbfd1');r(-11,-1,2,1,'#ffd4bd');
    r(-16,-3,4,2,milk);r(-17,-2,2,2,light);r(-8,-5,3,2,milk);
    r(-5,-7,5,2,'#fff1d0');r(-2,-8,5,2,'#fff7d9');
    r(11,-5,3,2,milk);r(14,-4,2,2,light);r(16,-2,1,2,milk);
    if(o.sheen>0){c.save();c.globalAlpha=o.sheen;r(-6,-7,5,3,'#fffdef');r(-3,-8,5,2,'#ffffff');r(-8,-5,3,2,'#fff5ce');r(-17,2,2,4,'#fff1dc');r(12,-5,2,2,'#fffdef');c.restore()}
  }
  function windowCream(){
    const rim='#431536',rose='#ff347c';
    oval(-5,-3,12,7,rim);oval(-1,-5,9,6,rim);oval(4,-1,6,5,rim);
    r(-15,-3,7,12,rim);oval(-12,8,4,4,rim);oval(-4,1,5,5,rim);
    oval(-5,-3,10,5,rose);oval(-1,-5,7,4,rose);oval(4,-2,4,4,rose);
    r(-14,-3,5,11,rose);oval(-12,8,2,2,rose);oval(-4,1,3,3,rose);
    oval(-4,-5,8,3,pink);r(-12,-5,4,5,pink);r(-13,0,2,8,pink);
    r(-6,-8,6,3,'#ffe5cd');r(-9,-6,4,2,'#fff7d8');r(4,-4,2,2,'#ffe2b7')
  }
  function stain(f,rise){
    if(f<HIT)return;
    if(f>=287){
      c.save();c.translate(XDROP,TOP);c.rotate(rise);
      if(o.distant)windowCream();else closeCream();
      c.restore();return
    }
    let p=ease(f,HIT,284),s=sin(PI*ease(f,HIT,287));
    let w=R(5+3*p+2*s),h=R(6-3*p);
    let x=XDROP,y=TOP+R(p)-(1-p)*h;
    oval(x,y,w,h,jam);oval(x,y-1,w-1,h-1,berry);oval(x-1,y-1,w-3,Math.max(1,h-2),pink);r(x-2,y-3,3,2,light);
    if(p>.55){r(x-6,y+1,4,3,jam);r(x-5,y+1,3,2,berry);r(x+3,y+1,3,2,berry);r(x+5,y-1,1,1,light)}
    if(s>.1){for(let [a,b] of [[-1,-.75],[1,-.9],[.3,-1.5]]){let d=7+(f-HIT)*.85;bar(x+a*d,TOP+b*d,x+a*(d+4*s),TOP+b*(d+4*s),2,light)}}
  }
  function sneaker(f,near){
    const blue1=near?'#263875':'#232f59',blue2=near?'#345ac0':'#30498c',blue3=near?'#5589ed':'#476aa0';
    const rise=near?keys(f,309,0,313,.04,318,.225,323,.146,328,.166):0;
    c.save();c.translate(6,179);c.rotate(-rise);
    if(near&&o.distant)c.scale(1.16,1.16);
    c.translate(-6,-179);
    r(3,146,27,32,indigo);r(6,143,17,9,indigo);r(25,150,14,27,indigo);r(34,152,19,26,indigo);r(49,154,8,23,indigo);r(56,158,4,18,indigo);
    r(5,148,23,28,blue1);r(7,152,29,19,blue2);r(29,154,23,18,blue2);r(37,156,18,18,blue2);r(48,158,10,16,blue3);
    r(6,148,21,5,blue3);r(6,148,14,2,'#a6e3ef');r(5,152,4,17,blue1);r(6,165,16,5,blue1);r(22,166,36,6,blue1);r(8,159,3,6,'#708de3');
    r(11,158,11,2,'#82ceef');r(13,160,14,2,'#539ee8');r(14,162,12,1,'#90ecf3');r(11,156,4,2,blue3);
    for(let j=0;j<3;j++){let x=23+j*4,y=147+j*3;bar(x-2,y+5,x+5,y+1,5,blue1);bar(x-2,y+4,x+4,y,3,'#d4ecda');bar(x,y+2,x+4,y,1,light)}
    r(52,155,3,2,'#ffda74');r(55,157,2,2,'#ffdf82');r(57,159,1,6,'#fff1a1');
    r(2,170,58,9,indigo);r(5,177,51,3,indigo);r(4,171,54,5,'#6a9ac8');r(6,171,52,4,'#fff2ca');r(6,171,10,4,'#a0cee2');r(52,169,6,3,light);r(4,175,54,1,'#4585af');
    for(let i=0;i<6;i++)r(7+8*i,176,4,2,'#36365b');
    const rows=['        #        ','       ###       ','       ###       ','      #####      ','      #####      ','#################',' ############### ','  #############  ','   ###########   ','    #########    ','   ###########   ','   ####   ####   ','  ####     ####  ','  ##         ##  ','  #           #  '];
    if(near&&o.distant){
      for(let j=0;j<rows.length;j++)for(let i=0;i<17;i++)if(rows[j][i]==='#')r(XDROP-10+i,TOP+j-2,5,5,'#18204e')
    }
    for(let j=0;j<rows.length;j++){let i=0;while(i<17){if(rows[j][i]!=='#'){i++;continue}let start=i;while(rows[j][i]==='#')i++;let x=XDROP-8+start;r(x,TOP+j+1,i-start,1,'#ab5328');r(x,TOP+j,i-start,1,j>8?'#ffb31d':'#ffd32c');if(j<=8&&start<8)r(x,TOP+j,8-start,1,'#ffed59')}}
    r(40,159,5,1,'#fffeb2');r(45,156,1,3,'#fffeb2');r(49,163,2,1,'#ff911f');
    if(near){stain(f,rise);gleam(54,155,3*sin(PI*ease(f,314,325)))}
    c.restore()
  }
  function head(f,reach,look){
    const hair='#49253a',cocoa='#76383e',lit='#ffe198',shade='#ed8956';
    c.save();c.translate(-6+7*reach+2*look,70+2*look);c.rotate(.31*look-.038*reach);c.translate(0,-70);
    r(-54,6,25,22,edge);r(-50,2,17,30,edge);r(-52,9,21,16,cocoa);r(-47,4,12,12,'#a44737');r(-52,8,13,4,'#d2693f');r(-51,24,16,4,hair);
    r(-40,4,77,63,edge);r(-35,0,68,73,edge);r(-26,8,65,50,edge);r(-37,6,70,59,hair);r(-34,2,65,39,cocoa);r(-32,57,18,14,hair);
    r(-27,21,65,47,lip);r(-21,29,56,44,lip);r(-13,63,43,13,lip);r(-24,24,60,41,shade);r(-20,40,53,31,shade);r(-11,61,39,13,shade);
    r(-14,29,49,36,skin);r(-8,46,40,24,skin);r(-6,68,34,4,skin);r(-3,32,38,31,lit);r(8,59,24,9,lit);r(34,33,2,28,'#fff3ba');r(32,63,2,4,H);
    r(-37,41,16,18,lip);r(-34,43,14,14,shade);r(-32,45,11,6,skin);r(-29,47,6,4,cheek);r(-29,50,3,4,cheek);r(-26,55,5,4,'#ffe895');
    r(-38,9,74,16,hair);r(-32,14,15,29,hair);r(-21,22,6,10,hair);r(-16,21,25,7,hair);r(2,18,10,13,hair);r(13,17,5,10,hair);r(23,20,11,7,hair);
    r(-36,8,68,10,cocoa);r(-26,4,54,13,'#98433a');r(-16,2,39,6,'#ae5236');r(-23,10,12,8,'#bc583e');r(-30,15,7,5,'#ac483d');
    for(let i=0;i<7;i++){let a=-26+i*8,b=6+(i-3)**2*.52;r(a,b,6,3,'#e7753c');r(a+2,b,3,2,'#ffbd59');r(a-1,b+5,3,2,'#b05239')}
    r(26,3,5,4,'#ffd05e');r(31,6,4,8,'#ffab42');r(34,12,2,9,'#ffe586');
    for(let j=0;j<2;j++){let x=-45+j*11;r(x,22-4*j,10,15,indigo);r(x+2,24-4*j,6,11,'#18a298');r(x+3,24-4*j,5,7,'#69efd0');r(x+4,25-4*j,3,2,light)}r(-38,25,7,7,edge);r(-37,26,5,5,G);
    let shut=Math.max(blink(f,202),blink(f,293)),glance=ease(f,290,296);
    for(let [x,w] of [[-10,14],[21,11]]){
      let top=R(36-4*glance+15*shut),h=50-top;
      bar(x,31-4*glance,x+w-3,30-3*glance,2,hair);
      if(h<=2){r(x,46,w,2,hair);continue}
      r(x-1,top-2,w+2,h+1,hair);r(x,top,w,h,'#fffde9');r(x,top,w,2,'#fdd3ae');r(x-2,top,2,3,hair);
      let a=x+w-9-R(2*glance),b=top+R(1+7*glance);r(a,b,8,50-b,indigo);r(a+1,46,6,4,'#934339');r(a+2,48,4,2,'#ffac45');r(a+4,b+1,4,4,'#ffffff');r(a+1,45,2,2,H)
    }
    r(-15,51,16,5,'#f88766');r(-13,50,11,2,'#ff9360');r(-10,52,2,2,light);r(-4,53,2,1,light);r(30,51,6,4,'#ff9572');r(15,48,3,4,shade);r(18,50,2,1,'#fff6ad');
    let gape=ease(f,204,227)*(1-ease(f,290,295));
    if(gape<.2){
      if(f<290){r(18,60,9,2,lip);r(25,58,3,3,lip)}else{r(19,59,10,5,lip);r(21,57,6,9,lip);r(22,62,5,3,'#ed6558')}
    }else{
      let w=R(7+10*gape),h=R(4+8*gape);r(34-w,56,w,h,lip);r(36-w,55,w-3,h+2,lip);r(36-w,58,w-4,h-3,'#942e46');r(36-w,56,w-6,2,'#fffade');r(39-w,56+h-5,w-3,5,'#ee5267');r(38-w,56+h-4,w-1,2,'#ff9c87');r(31,56+h-5,3,1,'#ffd19a')
    }c.restore()
  }
  function cone(f){
    r(45,69,23,20,lip);r(51,67,19,13,lip);r(53,69,16,9,skin);r(56,70,12,3,sun);
    for(let j=0;j<36;j++){let d=R(14-j*.36);r(61-d,67+j,2*d+1,1,'#783638');r(63-d,67+j,2*d-3,1,'#dc772e');r(63-d,67+j,d,1,'#ffbf53');r(61+d-3,67+j,2,1,'#fca142');for(let u=-d+2;u<=d-2;u++)if((j+u+18)%9===0||(j-u+18)%9===0)r(61+u,67+j,1,1,'#b65f31')}
    r(44,63,34,9,'#90323c');r(46,65,30,5,'#ffb632');r(46,66,29,2,'#fff6a3');r(48,69,25,1,'#e87324');
    oval(61,52,18,18,jam);oval(61,51,16,16,berry);oval(60,49,15,13,'#ff879d');oval(59,46,12,9,'#ffafaf');oval(62,42,9,5,'#ffd6b5');
    for(let [x,y,w] of [[48,61,5],[55,62,6],[64,62,6],[73,61,6]]){oval(x,y,w,5,jam);oval(x,y-1,w-1,5,berry);r(x-w+2,y-3,w+1,3,'#ff96a5')}
    r(45,49,2,7,milk);r(49,43,4,3,light);r(52,40,5,3,light);r(68,40,3,4,'#fff0c4');r(64,37,4,2,light);r(57,48,2,2,'#eb4b62');r(59,50,2,1,'#fb667c');r(69,51,3,2,'#cd345c');r(54,57,2,2,'#fff1c5');r(74,57,2,2,'#ffbbad');
    r(33,76,23,15,lip);r(38,73,20,20,lip);r(36,77,15,12,cheek);r(37,77,14,10,skin);
    for(let i=2;i>=0;i--){let x=43-i,y=72+i*6,w=22-i*3;r(x,y,w,9,lip);r(x-2,y+2,w+4,5,lip);r(x,y+1,w,6,'#e98151');r(x,y+1,w-1,4,skin);r(x+3,y+1,w-5,3,sun);r(x+w-6,y+1,4,1,light)}
    r(42,89,10,5,lip);r(43,89,8,3,skin);r(38,80,6,7,skin);r(37,83,2,3,sun);iceRun(f)
  }
  function customer(f){
    const reach=ease(f,193,224),tilt=ease(f,293,303);
    at(-33,21,()=>sneaker(f,false),.84);
    for(let [x,y] of [[-20,142],[14,149]]){bar(x*.58,116,x,y,22,edge);bar(x*.58,116,x,y,18,'#d8754f');bar(x*.58+3,119,x+2,y,12,skin);r(x-10,y-15,21,16,indigo);r(x-8,y-14,17,16,'#ffedbe');r(x-8,y-9,17,3,'#e96b3e');r(x-8,y-6,17,2,'#56abb3')}
    sneaker(f,true);
    bar(-13,85,-27,113,16,lip);bar(-13,85,-27,113,12,'#d9774c');r(-35,109,15,16,lip);r(-33,111,11,11,skin);r(-32,112,6,4,sun);
    r(-26,109,51,23,indigo);r(-23,112,45,20,'#2d5079');r(-21,118,41,10,'#487eab');r(-15,128,17,4,indigo);r(0,119,3,11,indigo);r(7,126,14,2,'#79c6c9');
    r(-26,71,50,48,edge);r(-23,73,45,43,'#e24a28');r(-17,73,38,42,'#ff8324');r(15,75,7,40,'#ffad2f');
    for(let j=0;j<3;j++){let b=79+14*j;r(-23,b,45,6,'#ffc782');r(-14,b,36,6,'#fff1b4');r(16,b,6,5,'#fff9d5')}
    r(-24,115,46,2,'#a83e2b');r(-22,73,42,6,lip);r(-20,74,38,4,'#ffbf50');
    head(f,reach,tilt);
    let x=R(6*(1-reach)+10*tilt),y=R(20*(1-reach)+13*tilt),ex=7+R(3*reach)+R(4*tilt),ey=108-R(7*reach)+R(5*tilt);
    for(let [w,k,h] of [[18,lip,0],[14,'#df7145',0],[12,skin,-1],[6,sun,-3],[2,light,-5]])bar(ex,ey+h,39+x,83+y+h,w,k);
    for(let [w,k] of [[24,edge],[20,'#db4326'],[15,'#ff8526']])bar(-10,84,ex,ey,w,k);
    bar(-12,91,0,81,6,'#ffeeba');bar(-3,102,10,91,6,'#ffeeba');bar(ex-5,ey+9,ex+10,ey-3,3,'#cc4b29');r(-15,80,7,3,'#ffce52');
    at(x,y,()=>cone(f));falling(f);
    let s=sin(PI*ease(f,294,308));if(s>.1){bar(-39,45,-39-13*s,45-6*s,3,light);bar(-40,55,-40-10*s,55+3*s,3,H)}
  }
  function cartDisplay(frame){
    c.save();c.beginPath();c.rect(-176,26,115,28);c.clip();c.translate(-161,54);c.scale(4,28/6);c.translate(-38,-76);street(c,frame,{stage:true,radius:13});c.restore()
  }
  function curb(frame){
    at(-395,-302,()=>street(c,frame,{stage:true,radius:13}),5);wash('#ffe6a3',.36);
    r(-250,114,510,200,'#738eaa');
    for(let i=0;i<7;i++)for(let j=-3;j<4;j++){let x=j*77+(i%2)*38-17,y=114+i*19;r(x,y,75,17,['#94bac2','#9abfc3','#8cb4c0','#a1c4be'][(i+j*j)%4]);r(x+1,y,73,2,'#bbd7ca');r(x+5,y+14,37,1,'#6e9cb2');r(x+47,y+7,8,2,'#b0d2c9')}
    for(let j=0;j<127;j++){let x=104-j*.83;r(x,114+j,220,1,'#fff18670');r(x-26,114+j,9,1,'#fff5ac44')}
    oval(-86,152,24,24,'#334361');oval(-86,152,16,16,'#edf5cf');r(-93,147,15,15,'#368e90');
    r(-205,20,154,137,'#244e67');r(-205,26,151,125,'#268e90');r(-205,74,149,6,'#84d9ad');r(-205,82,139,63,'#56c5ae');r(-74,70,8,75,'#97e6bc');
    cartDisplay(frame);r(-198,54,159,14,'#58374a');r(-196,54,155,4,'#fff4b4');r(-196,58,155,5,'#d07d49');r(-64,-55,10,110,'#633542');r(-61,-55,5,108,'#dc9150');r(-59,-55,2,104,'#ffe496');
    for(let i=-6;i<3;i++){let x=i*28-32;let k=i%2?'#fff4be':'#5adcae';r(x,-75,28,71,k);r(x,-4,28,14,'#2e626b');r(x+4,8,20,7,'#2e626b');r(x+1,-8,26,15,i%2?'#e6d89f':'#38ba98');r(x+5,3,18,9,'#e6d89f');if(!(i%2))r(x+5,3,18,9,'#38ba98');r(x+1,-55,4,50,i%2?'#fffad4':'#abf3bd')}
    oval(4,178,65,6,'#44638a66');oval(17,180,48,4,'#3b4a7077');oval(20,180,23,2,'#28365686')
  }
  function landing(frame,f){
    if(f<290){
      const a=ease(f,237,257),b=ease(f,251,266),d=ease(f,266,280);
      camera(27+10*a,55+24*a+37*b+29*d,2.48+.22*a-.9*b)
    }else if(f<308){camera(15,89,.90)}
    else camera(31,159,3.52);
    curb(frame);customer(f)
  }
  // The memory plays forward. Stretch the almost-taste, then pay out the
  // original 14 frames of flight at unit speed and change owner at 199.
  function memory(n){
    let f=n<131?mix(193,235,(n-72)/59):n<185?mix(235,266,(n-131)/54):n<204?266+n-185:n<206?285+(n-204)*2.5:n<215?290+2*(n-206):Math.min(334,308+(n-215)*4.5);
    if(n<206){
      // Push in from the full figure. Keep the pavement under the sole,
      // leaving room at the other end for both eyes and the entire scoop.
      const near=ease(n,74,124),rim=ease(n,130,163),lower=ease(n,163,185);
      const zoom=.92+.13*near+.035*rim;
      const floor=187-2.5*near+3.5*lower;
      // Slide to the vertical through the fingertip. Lock through impact.
      const axis=XDROP-28/zoom;
      camera(mix(8+6*near,axis,rim),floor-90/zoom,zoom);
    }else if(n<215)camera(15,89,.90);
    else camera(21,103,1.11);
    curb(frame);customer(f);
    if(n>113&&n<126)gleam(69,40,2.6*sin(PI*ease(n,113,126)))
  }
  c.save();if(!o.stage)c.scale(4,4);
  if(o.distant)customer(o.cel??334);else if(o.recall)memory(frame.local_frame);else landing(frame,o.cel??334);
  c.restore()
}
