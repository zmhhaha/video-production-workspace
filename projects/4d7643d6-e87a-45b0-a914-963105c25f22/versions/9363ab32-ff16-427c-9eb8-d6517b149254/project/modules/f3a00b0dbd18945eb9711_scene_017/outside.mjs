import {R,pixels,mix,gate,seed} from './tools.mjs';
import {dampCorner} from './zinc.mjs';
import {water,rain} from './water.mjs';

// Screen units are four physical pixels. The dolly starts only once the sky is visible between drops.
function camera(f){
  const t=gate(f,202,258),s=3.5*Math.pow(1.62/3.5,t);
  const x=mix(192,211,t),y=mix(74,46,t);
  return {f,s,x,y,X:u=>x+(u-219.5)*s,Y:v=>y+(v-28)*s};
}
function shadeTrack(c){
  const {r}=pixels(c),x=223,y=68;
  for(let j=48;j<84;j++){
    const d=(j-y)/16;if(Math.abs(d)>=1)continue;
    const w=42*Math.sqrt(1-d*d),a=R(x-w),b=Math.min(258,R(x+w));
    if(a>=b)continue;
    function strip(l,h,col){
      const start=Math.max(l,184),end=Math.min(b,h);if(start>=end)return;
      if(j<65&&end>219&&start<221){if(start<219)r(start,j,219-start,1,col);if(end>221)r(221,j,end-start,1,col)}
      else r(start,j,end-start,1,col);
    }
    strip(a-4,a,'#2559bb2e');strip(a,a+5,'#1859bb46');strip(a+5,b,'#173aaa5c');
  }
  r(205,71,1,4,'#f4eddfbc');r(203,71,6,1,'#fff7e6bd');
}
function familiar(c,m,bend){
  const {r}=pixels(c),{f}=m;
  c.save();c.globalAlpha=1-gate(f,191,219);shadeTrack(c);c.restore();
  c.save();c.translate(205.5,71.5);c.scale(1/22,1/22);c.translate(-70,-42);c.drawImage(bend.canvas,0,0);c.restore();
  for(let j=0;j<11;j++){
    const w=16+R(.7*j);r(175,44+j,w,1,'#2154ac43');r(183+R(.6*j),44+j,5,1,'#3874b06e');
    if(j>1)r(179+R(.5*j),44+j,13,1,'#24588d99');
  }
  c.save();c.translate(30,-90);dampCorner(c);c.restore();
  r(186,51,3,1,'#85d2e3');r(192,52,4,1,'#bceced');r(189,53,1,1,'#305278');r(191,53,1,1,'#305278');
  c.save();c.globalAlpha=1-gate(f,191,217);
  for(let j=35;j<84;j++){
    const a=R(53*Math.sqrt(1-((j-58)/32)**2));
    r(216-a,j,2*a,1,'#1b51b121');
  }
  c.restore();
}
function weather(c,m){
  const {f,X,Y,s}=m,{r,line}=pixels(c);
  const shade=1-gate(f,191,218),wet=gate(f,217,264);
  // Wash the distant streets in blue light, preserving a luminous break in the clouds.
  c.save();c.globalAlpha=shade;
  r(0,0,320,180,'#15469139');r(0,0,320,Y(32),'#bff7ff34');
  for(let j=0;j<9;j++){
    const y=Y(27.5)+j-4;
    r(X(206)-3*j,y,91+j*2,1,'#d3ffff93');r(X(214)-j,y,40+j*2,1,'#ffffd991');
  }
  c.restore();
  c.save();c.globalAlpha=.54+.36*shade;
  for(let j=0;j<140;j++){
    const x=X(82+seed(91*j)*212),y=Y(34+seed(71*j)*9);
    if(Math.abs(x-m.x)<s*12)continue;
    r(x,y,1+seed(j)*3,1,j%3?'#fffdcf90':'#74d6e6a1');
  }
  for(const [x,y,w] of [[173,28,14],[180,29,10],[191,32,7],[195,31,3],[241,29,10],[207,33,5],[235,27,4],[180,32,4]]){
    r(X(x),Y(y),w*s,1,'#ffffeb');r(X(x+1),Y(y)-1,w*s*.45,1,'#fbffed');
  }
  c.restore();
  // Fine tin seams and the paired catches on the near eave.
  for(let j=0;j<10;j++){
    const x=134+j*6;
    line(X(x),Y(45),X(x-7+14*j/9),Y(54),1,'#5076a3bd');
    line(X(x)+s*.75,Y(45),X(x-7+14*j/9)+s*.75,Y(54),1,'#fffddfce');
  }
  for(const x of [189.5,191.5]){
    const a=X(x),b=Y(53.4);r(a-2,b-1,5,3,'#234368');r(a-1,b-2,3,3,'#497a9c');r(a,b-2,2,1,'#ecfffa');
  }
  if(!wet)return;
  c.save();c.globalAlpha=wet;
  r(0,Y(35),320,150,'#143c7730');
  for(let j=0;j<11;j++){
    const w=R(.72*j);r(X(133-w),Y(44+j),(57+2*w)*s,2,'#4377a98a');
  }
  for(let j=0;j<30;j++){
    const a=.05+j*.1,x=223+Math.cos(a)*26,y=65+Math.sin(a)*8;
    if(x<198)continue;
    r(X(x),Y(y),s*2,1,'#9736459a');
  }
  r(X(204),Y(71),5*s,1,'#fff6dc');r(X(205),Y(71),1,4*s,'#fff6dc');
  c.restore();
}
function pennant(c,m){
  const {x,y,s,f}=m,{r,oval}=pixels(c),n=s/3.5;
  c.save();c.translate(R(x),R(y));
  const dark='#30264b',brass='#a05640',gold='#ffbd42',light='#fff9aa';
  const b=(i,j,w,h,color)=>r(i*n,j*n,Math.max(1,w*n),Math.max(1,h*n),color);
  // The brass cap starts at exactly y. Every highlight stays within its silhouette.
  b(-2,8,8,118,dark);b(-1,8,6,118,'#507798');b(1,10,4,116,'#a5cad3');b(3,10,2,116,'#fff9cb');
  b(-1,0,3,10,dark);b(-2,2,5,7,dark);b(-3,4,7,6,dark);b(-5,6,11,5,dark);b(-4,10,9,3,dark);
  b(0,1,1,5,light);b(-1,3,3,6,gold);b(-2,5,5,5,brass);b(-4,7,9,3,brass);b(-2,6,5,3,gold);b(0,4,2,4,light);b(1,6,2,2,'#ffffff');b(-3,11,7,1,light);
  b(5,14,4,3,dark);b(5,33,4,3,dark);
  const stir=gate(f,97,146)*(1-gate(f,147,167))+.9*gate(f,191,203);
  const phase=Math.min(f,167)*.107+Math.max(f-191,0)*.24;
  const width=R((46+7*stir)*n);
  for(let j=0;j<width;j++){
    const t=j/width,wave=Math.sin(t*7.4-phase),fold=Math.sin(t*9.5-phase*.76);
    const y0=R(n*(13+13*t+4*t*wave*stir)),h=R(n*(24+2*t+fold));
    const a=R(6*n)+j;
    r(a,y0,1,h,dark);
    if(j===0||j===width-1)continue;
    r(a,y0+1,1,h-2,fold<-.45?'#ac2544':'#de3240');
    r(a,y0+1,1,h*.66,fold<-.45?'#e7393c':fold<.45?'#ff5335':'#ff7240');
    r(a,y0+1,1,1,fold<0?'#ff653a':'#ffb259');
    if(fold>.45)r(a,y0+h-4,1,2,'#ff5d42');
  }
  b(8,15,1,18,'#ffac65');b(10,17,3,2,'#ffe590');c.restore();
}
export function exterior(c,frame,bend,school,street,bead){
  const m=camera(frame.local_frame);
  const light={...frame,local_frame:frame.global_frame-183};
  c.save();c.scale(4,4);
  school(c,light,{unit:true});street(c,frame,{unit:true});familiar(c,m,bend);c.restore();
  const left=219.5-m.x/m.s,top=28-m.y/m.s;
  c.drawImage(c.canvas,left*4,top*4,1280/m.s,720/m.s,0,0,1280,720);
  c.save();c.scale(4,4);weather(c,m);pennant(c,m);
  water(c,m,light,bead);rain(c,m);c.restore();
}
