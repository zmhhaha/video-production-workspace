// Fixed geography of the window. All distances below are in the opening 320 by 180 field.
export function draw(ctx,frame,options={}) {
  const c=ctx, R=Math.round;
  c.save(); if(!options.unit)c.scale(4,4);
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
  function patch(x,y,a,col){for(let i=0;i<a.length;i+=4)r(x+a[i],y+a[i+1],a[i+2],a[i+3],col)}
  const seed=i=>((Math.imul(i+71,15731)^Math.imul(i+9,97813))>>>2)%937/937;
  r(0,0,320,180,'#97dfe9');
  for(const [y,col] of [[12,'#aaeaf0'],[23,'#baf0ed'],[33,'#d5f4e8'],[43,'#fff2c6']])r(0,y,320,65-y,col);
  function cloud(x,y){
    patch(x,y,[0,0,60,2,6,-3,35,3,10,-6,12,4,19,-9,20,7,23,-13,10,5,35,-6,9,6,41,-3,10,5,-6,3,20,1,20,4,29,1],'#fffad9');
    patch(x,y,[8,0,35,2,24,-4,9,4,33,-2,7,4,56,0,7,1],'#ffefca');
  }
  cloud(101,24); cloud(243,23);cloud(151,38);
  r(176,20,14,1,'#fffbdf');r(192,19,4,1,'#fffbdf');
  // Distant ridges cut into a bright haze, then roof stacks and small towers.
  for(let i=0;i<160;i++){
    const y=R(39+4*Math.sin(i*.19)+3*Math.sin(i*.34)+seed(i)*2);
    r(i*2,y,2,48,'#8dd4d2');r(i*2,y+6,2,40,'#71c6c1');
  }
  for(let i=0;i<33;i++){
    const x=i*10-2,y=R(36+seed(i+19)*15)+(i===22?7:0),w=7+R(seed(29+i)*7);
    const roof=i%2?'#55a7b1':'#46969d';
    r(x,y,w,30,'#afe1cf');r(x,y,3,28,'#71b5b8');r(x-1,y,w+2,2,roof);
    r(x+1,y-2,w-2,2,roof);r(x+3,y-3,w-6,1,'#d5efca');
    for(let j=4;j<w-1;j+=4)r(x+j,y+4,2,3,'#599ba9');
    if(i%3===0){r(x+2,y-6,2,5,'#559ca8');r(x+2,y-7,3,1,'#ebefbe')}
  }
  function tree(x,y,k){
    const a=k?'#237780':'#378e89',b=k?'#30a28b':'#5eb785';
    patch(x,y,[-8,0,16,10,-6,-4,11,6,-3,-7,6,4,6,3,5,6],a);
    patch(x,y,[-6,-3,8,6,-3,-6,6,6,2,-3,5,5,0,3,4,2,6,2,3,2],b);
    patch(x,y,[-3,-7,5,2,0,-5,4,2,4,-3,2,2,-5,-1,3,1],k?'#9bce70':'#c6de78');
  }
  for(let i=0;i<30;i++)tree(i*11,51+R(seed(30+i)*6),i%2);
  r(0,63,320,51,'#568e8a');r(122,57,130,24,'#efcd93');
  // Terracotta running oval. Lane T at the left turn closest to the zinc eave.
  function oval(x,y,a,b,col){
    for(let j=-b;j<=b;j++){const dx=R(a*Math.sqrt(1-(j/(b+.35))**2));r(x-dx,y+j,2*dx+1,1,col)}
  }
  oval(223,66,30,11,'#b85244');oval(223,65,30,11,'#e77b50');
  oval(223,65,28,10,'#fff5c9');oval(223,65,27,9,'#d96548');
  oval(223,65,24,7,'#ffefc6');oval(223,65,23,6,'#e57550');
  oval(223,65,20,5,'#ffefcc');oval(223,65,19,4,'#91bc64');
  r(205,71,1,4,'#fffbd3');r(204,71,5,1,'#fffee1');
  r(226,62,1,7,'#dce68b');r(211,64,4,2,'#c4d76e');
  // Staff and the slack little red flag. Finial remains above the town.
  r(219,30,2,36,'#42677a');r(220,30,1,35,'#fff5c5');r(218,29,3,2,'#815047');r(219,28,1,2,'#fff9b9');
  r(217,65,6,2,'#507d81');r(218,64,4,2,'#f8edbe');
  for(let i=0;i<10;i++){let y=32+R(i*.46);r(221+i,y,1,6+(i%6>3?1:0),'#bd4351');r(221+i,y,1,4,i<4?'#ff533c':'#f46745')}
  r(222,34,1,1,'#ffde70');
  // The classroom block. A clock over the doors is its only sign.
  r(129,53,66,27,'#306279');r(131,55,61,23,'#fff0b1');r(131,59,61,3,'#e8b474');
  for(const y of [62,71]){
    for(let i=0;i<8;i++){
      const x=132+8*i;r(x,y,6,6,'#387b91');r(x+1,y+1,4,4,'#5da8bd');r(x+1,y+1,1,3,'#c3e7d6');r(x+3,y,1,6,'#2e6880');r(x-1,y+5,7,1,'#de9457');
    }
    r(129,y+6,65,1,'#287788');
  }
  r(126,54,71,6,'#285675');r(125,55,73,3,'#259397');r(126,55,72,1,'#7adac2');
  for(let j=0;j<11;j++){
    const dx=R(j*.74);r(133-dx,44+j,57+2*dx,1,j<2?'#b9d2d0':'#e1e9de');
    for(let i=0;i<10;i++){
      const x=R(134-dx+(54+2*dx)*i/9);r(x,44+j,2,1,'#85acb8');r(x+2,44+j,1,1,'#fffcea');
    }
  }
  r(132,43,60,2,'#6d929f');r(133,43,57,1,'#fff8cb');r(189,53,1,1,'#405f72');r(191,53,1,1,'#405f72');
  r(153,57,16,23,'#b8714e');r(155,57,12,22,'#ffdf95');r(156,71,10,8,'#24536b');r(158,72,6,7,'#4d9598');r(160,72,1,7,'#253c61');
  r(152,56,18,3,'#326879');r(154,54,14,2,'#368b93');r(157,52,8,3,'#367687');
  oval(161,62,5,5,'#805056');oval(161,62,4,4,'#fffad9');r(161,59,1,4,'#3b5e70');r(161,62,3,1,'#3b5e70');
  for(let i=0;i<5;i++){tree(78+i*10,64+i%2*7,i%2);tree(253+i*12,64+i%2*8,i%2)}
  r(119,79,137,4,'#3c7c83');r(119,78,137,2,'#ffe3a1');
  for(let x=121;x<256;x+=6)r(x,77,2,5,'#629a91');
  r(182,78,18,6,'#f5d39e');for(const x of [181,198]){r(x,75,4,9,'#805557');r(x+1,76,3,7,'#eca162');r(x-1,74,6,2,'#fff5b7')}
  const hot=Math.max(0,Math.sin((frame.local_frame||0)*.092-.7));
  if(hot>.2){c.globalAlpha=hot*.87;r(174,47,9,1,'#fffbd3');r(178,45,1,5,'#ffffeb');r(142,51,5,1,'#ffffed')}
  c.restore();
}
