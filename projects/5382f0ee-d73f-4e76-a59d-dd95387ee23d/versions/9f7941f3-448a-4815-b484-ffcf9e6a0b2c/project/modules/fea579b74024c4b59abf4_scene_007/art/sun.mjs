// Face coordinates are quarter town pixels, centred between the chimneys.
// The tip of the east ray and the big bead can also be posed for the later wipe.
export function draw(ctx,frame,options={}){
  const c=ctx,o=options,f=o.cel??frame.local_frame??257,R=Math.round,S=Math.sin,C=Math.cos,PI=Math.PI;
  c.save();if(!o.stage){c.fillStyle='#75cfed';c.fillRect(0,0,1280,720);c.translate(640,350);c.scale(3.3,3.3)}else{c.translate(103,24);c.scale(.25,.25)}
  const clip=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
  function ease(a,b){let q=clip((f-a)/(b-a));return q*q*(3-2*q)}
  const pulse=(a,b)=>S(PI*ease(a,b));
  function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
  function bar(x,y,u,v,w,k){let n=Math.ceil(Math.max(1,Math.abs(x-u),Math.abs(y-v)));for(let j=0;j<=n;j++)r(mix(x,u,j/n)-(w>>1),mix(y,v,j/n)-(w>>1),w,w,k)}
  function oval(x,y,w,h,k){for(let j=-h;j<h;j++){let d=R(w*Math.sqrt(Math.max(0,1-((j+.5)/h)**2)));r(x-d,y+j,2*d,1,k)}}
  const rad=R((o.radius??23)*4),deep='#6b2935',ink='#451f31',brown='#8c3730',orange='#f68528',gold='#ffc028',yellow='#ffdf3d',hot='#fff271',ivory='#fffde0';
  // Leave the bottom two diagonals free for the masonry caps.
  function ray(i){
    const a=i*PI/6,u=C(a),v=S(a),lo=rad+10,hi=rad+22;
    let j=i===3?rad+6:lo,k=i===3?rad+11:hi;
    for(const [w,dy,col] of [[11,0,'#f18b2e'],[9,-1,'#ffca33'],[6,-2,'#fff287'],[2,-4,'#ffffd6']])bar(j*u,j*v+dy,k*u,k*v+dy,w,col)
  }
  for(let i=1;i<12;i++)if(i!==2&&i!==4)ray(i);
  // Stepped bands keep the whole circumference and its darker lower lip.
  function disc(y,d,k){oval(0,y,d,d,k)}
  disc(0,rad,'#de692c');disc(-1,rad-2,'#f98c27');disc(-3,rad-4,'#ffb528');disc(-5,rad-7,'#ffcf32');disc(-6,rad-10,'#ffe03e');disc(-7,rad-14,'#ffeb53');disc(-7,rad-18,hot);
  function arc(a,b,d,w,k){for(let i=a;i<=b;i+=.4){let t=i*PI/180;r(d*C(t)-w/2,d*S(t)-w/2,w,w,k)}}
  arc(198,246,rad-5,4,'#fffbad');arc(249,261,rad-5,3,'#fffcbe');arc(272,310,rad-5,2,'#fff79b');arc(335,357,rad-6,3,'#ffe577');arc(44,86,rad-6,2,'#ffcc35');arc(110,148,rad-8,2,'#ffd844');
  for(let i=0;i<31;i++){let t=(i*2.4+.7),d=rad-11-(i*13)%15,x=R(C(t)*d),y=R(S(t)*d);if(y<0&&Math.abs(x)<48)continue;r(x,y,2+i%4,2,y>0?'#ffcf37':'#fff89c');if(i%3===0)r(x-2,y+2,2,2,'#fff7a4')}
  r(-56,-39,5,8,'#fff9af');r(-52,-44,8,8,'#fffcd2');r(-49,-47,8,5,'#ffffe6');r(-56,-31,3,3,ivory);r(-62,-25,4,5,ivory);r(-39,-49,3,3,ivory);
  const worry=ease(108,121),pinch=pulse(124,138),push=ease(221,246),strain=pulse(227,250);
  const lookUp=ease(138,150),roll=ease(189,209),follow=ease(192,211),blink=Math.max(pinch,pulse(169,175),.7*pulse(224,231));
  const leftRight=-.2+.28*lookUp+.9*follow-.17*push;
  const gazeY=.1-.99*lookUp+.4*follow-.18*push;
  const squint=.19*worry+.34*push;
  const heat=ease(110,141),strainY=R(pinch*3+strain*2);
  for(const side of [-1,1]){
    const x=side*39,y=17-strainY;
    oval(x,y,14+R(heat*3),7+R(heat*2),'#ffb235');oval(x,y,13,6,'#ff9344');oval(x,y-1,10,4,'#ff8050');
    for(let j=-1;j<=1;j++)bar(x-2+j*6,y+1,x+j*6,y-2,2,'#ffbc65');
    r(x-6,y-5,5,2,'#fff3ab');r(x+2,y-4,2,2,'#ffe7ae')
  }
  function eye(side){
    const x=side*23,y=2-strainY;
    const inner=side*(11+R(worry*1)),outer=side*35;
    const brow=R(-21+3*pinch+3*push+side*follow),tilt=R(worry*8+side*2*push);
    for(const [w,dy,k] of [[6,2,'#ffb140'],[5,0,'#792e2a'],[3,-1,'#9c3923']]){bar(inner,brow-tilt*.62+dy,x,brow+dy,w,k);bar(x,brow+dy,outer,brow+tilt*.4+dy,w-1,k)}
    const h=R((25-12*squint)*(1-blink)),top=y-Math.floor(h/2),end=top+h;
    if(h<6){bar(x-side*9,y,x+side*8,y-5,4,ink);bar(x-side*9,y,x+side*8,y+4,4,ink);return}
    r(x-10,top,20,h,'#a4472d');r(x-8,top-2,16,h+3,ink);r(x-11,top+2,22,h-4,ink);r(x-9,top,18,h,'#fffde5');r(x-7,top-1,14,h+2,'#fffde5');r(x-9,top,18,2,'#ffdcaa');
    const width=12,ph=Math.min(18,h-2),a=x-width/2+R(3*leftRight),b=top+R((h-ph)*(.5+.48*gazeY));
    r(a,b+1,width,ph-2,ink);r(a+1,b,width-2,ph,ink);r(a+2,b+ph-5,8,5,'#873031');r(a+3,b+ph-3,6,3,'#cc5227');r(a+4,b+ph-2,4,2,'#ff9f34');
    r(a+2,b+2,5,4,'#ffffff');r(a+2,b+3,3,4,ivory);r(a+8,b+6,2,2,'#ffea96');r(x-6,end+1,12,1,'#ffb542');
    if(push>.45){bar(x-8,top-1,x+8,top+side,3,ink)}
  }
  eye(-1);eye(1);
  // A silent, overheated pout. The corners tuck in with the effort.
  const mouthY=R(29-4*pinch-2*push),mouthX=R(4*follow-2*push);
  c.save();c.translate(mouthX,mouthY);
  if(worry<.4){r(-7,0,14,3,deep);r(-4,3,8,2,'#ffb048')}else if(push>.42||pinch>.52){
    for(let j=-10;j<10;j++){let h=R(1.4*S(j*.71+1));r(j,h,1,6,'#ffb047');r(j,h-1,1,4,deep)}r(-3,7,6,2,'#fffab2')
  }else{
    const h=R(3+5*heat+2*pulse(141,159)+2*pulse(176,195));
    r(-10,1,20,h,deep);r(-7,-1,14,h+4,deep);r(-8,2,16,h-1,'#8d3035');r(-6,h-3,12,5,'#f66741');r(-4,h-3,7,2,'#ffa565');r(-6,h+3,12,2,'#ffb33e');r(-4,h+5,8,1,'#fff8a2')
  }c.restore();
  // Same petrol rim, aqua core and white reflection as Yiming's temple.
  function bead(x,y,size,grow,stretch,flash){
    if(grow<=0)return;
    c.save();c.translate(R(x),R(y));c.scale(size*grow*(1-.45*stretch),size*grow*(1+stretch));
    const dark='#324461',sky='#51bde0',aqua='#aaf8f2',white='#fffef2';
    r(-3,-4,8,13,'#e887387a');r(-5,0,12,7,'#e887387a');r(-2,7,7,3,'#ffb33c');
    r(-1,-10,3,6,dark);r(-2,-7,5,7,dark);r(-4,-3,9,9,dark);r(-5,0,11,5,dark);r(-3,4,7,4,dark);
    r(-1,-6,3,11,sky);r(-3,-2,7,7,sky);r(-4,0,9,4,sky);r(-2,4,5,3,'#268abb');r(-2,-2,5,5,aqua);r(-2,-3,2,4,white);r(-3,0,2,3,white);r(1,4,2,1,'#e5ffff');r(-1,-8,2,3,aqua);r(3,1,1,2,'#ecfcff');
    if(flash>.15){let d=R(4*flash);r(-2-d,-2,d*2+1,1,white);r(-2,-2-d,1,d*2+1,white)}
    c.restore()
  }
  const tremble=S((f-161)*.94)*pulse(160,189);
  bead(-29,-40+3*roll,1.25,ease(143,154),.08*pulse(154,165),pulse(148,158));
  bead(-8,-60+2*roll,.92,ease(151,161),0,pulse(156,166));
  const bx=10+34*roll+1.5*tremble,by=-48+22*roll*roll+1.6*tremble;
  bead(bx,by,1.88,ease(132,145),.16*pulse(134,148)+.1*tremble+.22*pulse(190,209)-.09*pulse(208,215),Math.max(pulse(139,149),pulse(183,192),pulse(208,217)));
  // The single three o'clock ray hooks back across the rim. Its rounded
  // end stops outboard of the bead, with a thin strip of yellow between.
  const flex=ease(221,244),stretch=ease(231,250),quiver=pulse(245,257)*S(f*1.3);
  const a=[rad+10,0],b=[rad+14+13*flex+6*pulse(221,233),-2*flex],d=[rad+19-4*flex,-54*flex],e=[rad+22-38*flex-12*stretch+quiver,-32*flex+quiver];
  function beam(w,dy,k,shade=false){
    for(let j=0;j<=100;j++){let t=j/100,u=1-t;const at=i=>u**3*a[i]+3*u*u*t*b[i]+3*u*t*t*d[i]+t**3*e[i];let x=at(0),y=at(1);if(shade&&x*x+(y+6)**2>(rad-10)**2)continue;let width=R(w+2*flex*t**4);r(x-width*.5,y-width*.5+dy,width,width,k)}
  }
  if(flex>.1)beam(11,6,'#efa334',true);
  beam(11,0,'#d86b24');beam(9,-1,'#ffb626');beam(6,-2,'#fff287');beam(2,-4,'#ffffd6');
  if(stretch>.7){r(e[0]-4,e[1]-4,3,6,ivory);r(e[0]+1,e[1]-5,4,2,'#fffffb')}
  c.restore()
}
