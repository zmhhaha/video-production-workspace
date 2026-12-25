function heroHead(c,x,y,s,look,down,blink,emotion,t) {
  const rnd=Math.round, hot=emotion==='pant', startle=emotion==='wow', intent=emotion==='focus', grin=emotion==='happy';
  const K='#261a29',D='#332438',M='#503242',L='#744047',A='#be6642',R='#ffa54d',G='#ffdb76',H='#fff8ba';
  const edge='#612735',skin='#ffbb78',light='#ffda92',pale='#ffe6ad',sh='#ee8254',deep='#bc5051';
  function r(x0,y0,w,h,col) {
    if(w<=0||h<=0) return;
    const X=rnd(x+(x0-20)*s),Y=rnd(y+(y0-18)*s);
    c.fillStyle=col;
    c.fillRect(X,Y,rnd(x+(x0+w-20)*s)-X,rnd(y+(y0+h-18)*s)-Y);
  }
  function blocks(color,coords) {
    for(let j=0;j<coords.length;j+=4) r(coords[j],coords[j+1],coords[j+2],coords[j+3],color);
  }
  const sw=rnd(1.2*Math.sin(t*6.7)+.5*Math.sin(t*19));
  blocks(K,[0,0,40,28,2,27,38,8,6,33,34,3]);
  blocks(D,[1,1,38,23,3,16,17,17]);
  blocks(M,[2,2,36,6,1,5,9,11]);blocks(L,[9,1,27,4,25,3,13,4]);blocks(A,[28,1,11,2,36,3,3,10]);
  blocks(edge,[6,13,33,22]);blocks(sh,[7,17,31,17]);blocks(skin,[13,19,25,14]);
  blocks(K,[11,0,21,3, 5,1,31,3, 2,3,36,5, 0,6,40,12, 0,16,14,12, 2,27,12,4, 6,30,9,3, 10,32,6,2, 11,1,4,5, 7,-3+sw,6,4, 5,-4+sw,5,3, 3,-2+sw,4,2, 10,-2+sw,6,5, 13,-1,5,4, 17,-3-sw,4,4, 20,-4-sw,5,2]);
  blocks(L,[7,-3+sw,3,1, 10,-2+sw,2,1, 12,-1+sw,2,1, 18,-2-sw,2,1, 21,-4-sw,3,1]);
  blocks(edge,[8,10,31,22, 10,31,28,3, 14,33,21,3, 35,19,5,9]);
  blocks(sh,[8,11,30,20,11,30,26,3,15,32,20,3]);
  blocks(skin,[12,12,25,19,14,28,22,4,17,32,17,2]);
  blocks(light,[17,13,21,15,20,25,17,6,23,31,11,2]);
  blocks(G,[37,10,1,20,36,30,1,2,35,32,1,1]);
  blocks(H,[37,13,1,6,38,20,1,7,37,26,1,3]);
  blocks(sh,[10,12,8,7,16,12,5,4,21,11,4,3,27,10,4,6,29,14,4,3,34,11,4,4]);
  blocks(deep,[9,16,3,10,12,14,2,8,14,15,2,2,17,13,3,2,20,12,3,1,27,10,1,4,32,13,3,2]);
  blocks(D,[1,7,38,6,3,5,34,5,6,2,29,7,11,1,21,6,1,13,12,13,3,21,7,7,5,28,5,3,9,25,3,5]);
  blocks(M,[2,7,3,10,4,5,8,8,7,3,27,5,12,2,19,6,18,1,13,3,9,8,5,4,16,6,12,4,25,5,9,6,32,5,6,4,35,9,4,4,28,9,4,3,2,21,4,4]);
  blocks(L,[5,6,6,4,8,4,10,4,14,2,12,3,22,1,8,5,26,2,7,6,31,3,4,6,35,6,3,4,21,7,4,2,12,7,2,3,4,11,3,4,1,12,2,2]);
  blocks(A,[7,6,5,1,9,4,5,2,15,3,8,2,25,2,6,3,28,5,4,2,32,3,3,3,35,6,3,4,37,10,2,3,32,9,2,2,20,5,2,1]);
  blocks(R,[19,1,12,1,23,2,5,1,29,2,5,2,34,3,3,3,36,6,3,2,37,8,2,4,35,6,1,3,32,4,1,2]);
  blocks(G,[26,1,5,1,32,2,3,1,35,3,2,2,37,5,1,3,38,7,1,2]);
  blocks(H,[30,1,2,1,34,2,2,1,36,3,1,1]);
  blocks(K,[2,17,4,3,4,16,4,2,6,14,3,2,8,14,4,8,10,19,3,4,11,12,3,7,14,11,4,5,17,10,5,4,21,9,4,3,25,9,2,4,26,12,4,2,29,12,3,4,31,10,3,3,34,11,3,3,37,12,2,3]);
  blocks(D,[8,11,4,7,10,15,2,5,13,9,4,5,16,10,4,2,17,11,1,2,23,8,3,2,26,10,4,3,28,12,3,2,30,14,1,1,32,10,2,2,35,11,2,2]);
  blocks(M,[13,11,2,3,9,14,2,3,26,9,2,3,29,10,2,3,34,10,2,2]);
  blocks(edge,[5,22,8,6,7,21,4,9,4,23,2,4]);
  blocks(sh,[6,23,7,5,8,22,3,7]);
  blocks(skin,[6,23,4,2,7,22,3,2,11,25,2,4,12,28,2,3]);
  blocks(deep,[7,25,2,2,9,24,2,3,9,27,1,1]);
  blocks('#fa845e',[12,26,8,3,14,25,5,1,34,26,4,2]);
  blocks('#ffab73',[12,26,2,1,17,28,3,1,15,29,2,1,33,27,1,1]);
  blocks('#ffe4aa',[14,26,1,1,16,26,1,1,36,26,1,1]);
  blocks(sh,[26,24,2,2,27,26,2,1]);
  r(28,24,1,2,pale);
  blocks(sh,[11,32,27,3,35,30,3,4]);blocks(skin,[14,32,23,2,33,29,4,4]);blocks(G,[37,29,1,5]);blocks(R,[38,27,1,8]);
  blocks(M,[1,2,6,5,2,16,3,6,4,26,3,4]);blocks(L,[5,2,5,2,10,1,6,3]);blocks(A,[33,2,4,2]);blocks(G,[36,1,3,2,38,2,1,5]);
  function eye(ex,wide) {
    const w=wide?8:6;
    const top=18-(startle?2:0)+(intent?1:0)+(hot?1:0);
    const end=25, height=Math.max(0,rnd((end-top)*(1-blink))), ey=end-height;
    const bY=(startle?12:grin?14:15)+(wide?0:1);
    const tilt=intent?1:hot?-1:0;
    r(ex,bY-(wide?tilt:0),wide?4:3,1,D);
    r(ex+(wide?4:3),bY+(wide?0:-tilt),wide?3:2,1,D);
    r(ex+1,bY+1,wide?5:4,1,edge);
    if(height<=1) {
      r(ex,23,w,1,K);
      r(ex+1,24,w-2,1,edge);
      return;
    }
    r(ex-1,ey+1,1,height-1,deep);
    r(ex,ey-1,w,2,K);
    r(ex,ey,w,height,'#fffcec');
    r(ex,ey,w,1,'#ffe4c7');
    const iw=wide?5:4, offset=rnd((w-iw)*(look+1)/2);
    const px=ex+offset,py=ey+(down>.45&&height>=5?1:0);
    const h=Math.max(1,end-py-(down<-.45&&height>=5?1:0));
    r(px,py,iw,h,'#2a1c2d');
    r(px+1,py+Math.max(0,h-2),iw-2,Math.min(2,h),'#9c4b39');
    if(h>3) {
      r(px+iw-2,py+1,2,2,'#ffffff');
      r(px+1,py+h-2,1,1,startle?'#fff49d':'#ffb457');
      if(startle) r(px+iw-3,py+2,1,1,'#ffea95');
    }
    r(ex+1,end,w-2,1,'#e4834e');
  }
  eye(15,true);eye(30,false);
  if(startle||hot){
    const w=startle?5:4,h=startle?5:3+rnd(Math.sin(t*15));
    const yy=29-rnd(h/2);
    r(24,yy,w,h,K);r(25,yy+1,w-2,h-1,'#96334a');
    r(25,yy+h-1,w-2,1,'#ff7771');r(25,yy+h,2,1,sh);
  } else if(grin) {
    blocks(edge,[22,27,9,3,23,30,7,1,24,31,5,1]);
    r(23,27,7,1,'#fff9d8');r(24,29,5,2,'#f96761');
  } else if(intent) {
    r(25,29,4,1,edge);r(26,30,2,1,'#ff9164');
  } else {
    r(23,28,1,1,edge);r(24,29,5,1,edge);r(29,28,1,1,edge);r(25,30,3,1,'#f49564');
  }
}

function runBoy(c,x,y,phase,drive,brake,t) {
  const sin=Math.sin,cos=Math.cos,max=Math.max,round=Math.round;
  const K='#352036',D='#252139',M='#344568',B='#386fb0',C='#40b6cc',L='#a7f1ed',
        F='#ef8127',G='#ffba2f',Y='#ffe05b',H='#fff8cc',Z='#973b2c',R='#ef4939';
  const u=drive, b=brake, st=sin(phase), air=st*st*u;
  const ground=round(y), cx=round(x), bottom=ground-24-round(4*air-4*b+.4*sin(6*t));
  function r(a,q,w,h,color){
    c.fillStyle=color;c.fillRect(round(a),round(q),round(w),round(h));
  }
  function bar(a,q,j,k,w,col){
    const m=max(1,Math.ceil(max(Math.abs(j-a),Math.abs(k-q))));
    for(let l=0;l<=m;l++)r(a+(j-a)*l/m-(w>>1),q+(k-q)*l/m-(w>>1),w,w,col);
  }
  function leg(side){
    const hip=cx+round(side*(4-3*u)),kn=side*st*u, lift=side*cos(phase)*u;
    const kx=hip+round(kn*9+max(0,lift)*7+3*b+2*u);
    const ky=bottom+round(9-max(0,kn)*5+max(0,-kn)*2-b);
    const fx=cx+round(side*(6-5*u)+kn*16-max(0,lift)*12+side*5*b);
    const fy=ground-5-round(max(0,lift)*10+max(0,-kn)*4+air*2);
    bar(hip,bottom,kx,ky,11,D);bar(kx,ky,fx,fy,9,D);
    bar(kx,ky,fx,fy,6,M);bar(hip,bottom,kx,ky,8,M);
    bar(hip+2,bottom,kx+2,ky,3,B);
    r(kx-3,ky,7,2,D);
    r(fx-4,fy-4,8,6,D);r(fx-3,fy-4,6,4,H);r(fx-3,fy-3,6,1,R);
    r(fx-5,fy-1,11,6,K);r(fx+4,fy,7,5,K);
    r(fx-4,fy,10,4,R);r(fx+5,fy+1,5,2,'#ffe9bc');
    r(fx-4,fy+3,14,1,H);r(fx-2,fy+1,4,1,H);r(fx+4,fy,2,1,H);
  }
  const sx=cx+round(4*u+2*b),sy=bottom-20;
  function arm(side){
    const far=side>0, a=-side*st*u;
    const ax=sx+(far?8:-6), ay=sy+6;
    const ex=ax+round(a*9-u*3+side*(1+2*b)),ey=ay+round(8-4*a*u-3*b);
    const fx=ex+round(1+8*u+3*b),fy=ey+round(8-u*(10+5*a)-4*b);
    bar(ax,ay,ex,ey,10,Z);bar(ex,ey,fx,fy,9,Z);
    bar(ax,ay,ex,ey,8,far?F:G);bar(ex,ey,fx,fy,7,far?F:G);
    bar(ax,ay-2,ex,ey-2,4,far?G:Y);bar(ex,ey-2,fx,fy-2,3,Y);
    r(fx-4,fy-4,8,8,'#783439');r(fx-3,fy-3,6,6,'#eb8856');r(fx-2,fy-3,5,4,'#ffd594');
    r(fx,fy,3,2,'#ffb671');r(fx+1,fy-1,2,1,H);
  }
  leg(1);leg(-1);arm(1);
  const bx=sx-24-round(3*u+b*2),by=sy-1-round(2*u*sin(2*phase-1)+b*5);
  r(bx+3,by,16,26,D);r(bx,by+3,20,21,D);
  r(bx+3,by+2,14,22,B);r(bx+1,by+4,15,17,B);r(bx+4,by+1,10,2,L);
  r(bx+2,by+3,11,7,C);r(bx+1,by+7,13,2,M);r(bx+7,by+7,3,4,G);r(bx+8,by+7,2,2,H);
  r(bx-2,by+12,13,11,D);r(bx-1,by+13,11,8,B);r(bx-1,by+13,11,2,C);
  r(bx+2,by+16,4,3,'#ff9f34');r(bx+3,by+16,2,1,H);
  r(cx-11,bottom-8,22,11,D);r(cx-10,bottom-5,18,6,M);
  bar(sx,sy+9,cx,bottom-9,21,K);bar(sx,sy+8,cx,bottom-9,19,F);
  bar(sx+3,sy+7,cx+3,bottom-9,14,G);r(sx+5,sy+5,5,10,Y);
  r(cx-8,bottom-3,18,2,Z);r(cx-7,bottom-4,15,1,G);r(cx+1,bottom-9,7,4,'#ffce3e');
  r(sx-13,sy-2,24,7,Z);r(sx-12,sy-1,22,5,F);r(sx-11,sy-2,20,3,Y);
  r(sx-10,sy+2,6,11,D);r(sx-9,sy+2,4,10,C);r(sx-8,sy+4,3,7,B);
  r(sx+3,sy+4,1,6,H);r(sx+7,sy+4,1,5,H);
  arm(-1);
  const hy=sy-18+round(.9*sin(13*t)*u+1.5*b+sin(5*t));
  const hx=sx+round(2+3*u+2*b);
  const blink=max(0,1-Math.abs(t-1.57)*14,1-Math.abs(t-2.79)*16);
  heroHead(c,hx,hy,1,.88,.74-.64*u,blink,u>.6?'happy':b>.4?'wow':'pant',t);
}

const calligraphy=[[14336, 14448, 14448, 524256, 524287, 6398, 8000, 32540, 32568, 15280, 8135, 7238, 15878, 63248, 254872, 2093304, 1048572, 58254, 24967, 32135, 32642, 256], [24672, 24800, 522208, 522208, 14448, 117880, 117980, 113856, 16128, 2016, 992, 16256, 16368, 50160, 130944, 32760, 3146751, 3146496, 3670784, 4136704, 4193792, 2096128], [768, 9984, 58880, 50688, 1536, 28160, 32256, 8128, 3576, 104504, 235544, 111512, 63480, 62328, 58136, 62232, 1178396, 1679340, 2065862, 2031747, 1966080, 1572864], [3072, 3072, 64512, 65472, 4032, 9728, 65472, 59328, 32704, 28608, 28608, 28608, 32704, 944064, 4194240, 4194303, 13311, 58240, 123328, 114912, 98416, 24], [8192, 28800, 29120, 12736, 14528, 2037984, 2096240, 130160, 26232, 156540, 1040878, 254183, 24673, 286816, 1040480, 516192, 24672, 24672, 24672, 28672, 24576, 8192], [0, 1920, 3840, 3584, 32768, 260096, 130944, 4088, 3836, 3600, 3696, 3808, 1984, 1920, 1792, 3968, 15808, 30960, 520255, 4186119, 2064384, 0], [768, 1792, 1792, 1792, 65280, 65472, 4088, 2032, 1920, 3968, 8128, 12992, 30304, 123760, 522040, 2097144, 987132, 774, 771, 768, 768, 512]];
function paintCharacter(c,pose={}){
 const {part,x,y,t=0,s=1,emotion='calm',look=.85,down=0,blink=0,drive=1,phase=t*10.1,brake=0}=pose;
 if(part==='head'){heroHead(c,x,y,s,look,down,blink,emotion,t);return}
 if(part==='glyph'){
   const bits=calligraphy[pose.index];
   c.fillStyle=pose.color||'#482336';
   for(let j=0;j<22;j++) for(let i=0;i<22;i++) if(bits[j]&(1<<i)) c.fillRect(Math.round(x+i*s),Math.round(y+j*s),s,s);
   return
 }
 if(part==='shirt'){
   const ink='#392039',gold='#ffbb37',honey='#ed7826',light='#fff095',R=Math.round;
 function b(x,y,w,h,col) {if(w<.5||h<.5)return;c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
 const tile=(x,y,w,h,col,top,shade)=>{
   b(x,y,w,h,ink);b(x+1,y+1,w-2,h-2,shade);b(x+1,y+1,w-4,h-4,col);b(x+1,y+1,w-3,1,top);b(x+1,y+2,1,h-4,top);
 };
 function shirt(x,y,k){
   c.save(); c.translate(R(x),R(y));c.scale(k,k);
   tile(-33,1,22,37,'#2667a4','#74dcfb','#223e76');b(-32,9,19,4,'#4ea7df');
   tile(-19,1,41,42,gold,light,honey);
   tile(-23,-2,46,13,'#ffb527','#ffed78','#e46127');
   b(-12,8,30,4,honey);b(-4,7,19,3,'#fac265');
   tile(-14,-2,6,35,'#2469ac','#80d5ef','#18436c');b(-13,15,4,4,'#ffc461');
   tile(16,-1,6,34,'#2672a6','#80d5ef','#174167');
   for(let z of [-1,1]){b(4+z*6,11,2,11,'#fff1a0');b(4+z*6,20,2,3,'#ac5431')}
   c.restore()
 }

   shirt(x,y,s);return
 }
 runBoy(c,x,y,phase,drive,brake,t)
}

// This observer reports only completed actor calls. Lettering is a separate brush prop.
let completedActorDraws=0;
export function drawCharacter(ctx, pose={}) {
  const result=paintCharacter(ctx,pose);
  if(pose.part!=='glyph') completedActorDraws++;
  return result;
}
export function characterDrawCount(){return completedActorDraws}
