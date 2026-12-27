import {R,seed,pixels} from './pixel.mjs';
import {draw as bus} from './art/bus.mjs';
// The stalls seen through the window, redrawn from just above the pavement.
function tree(c,x,y,s,i){
  c.save();c.translate(x,y);c.scale(s,s);
  const {patch,r}=pixels(c);
  patch('#21727b',-19,-5,36,19,-15,-11,27,20,-10,-16,15,10,-6,-20,8,7,12,2,12,7,-22,3,6,6);
  patch('#319885',-17,-6,24,14,-12,-11,17,7,-8,-17,10,7,2,-12,8,12,6,-7,10,13,15,1,5,4);
  patch('#67bc78',-12,-12,11,7,-7,-17,10,6,-4,-20,6,9,-19,-4,9,5,0,-9,8,4,7,-6,6,4);
  for(let j=0;j<22;j++){
    const u=R(seed(i*41+j)*32)-16,v=R(seed(i*31+93+j)*14)+Math.abs(u)*.76-19;
    r(u,v,2+j%4,j%2+1,j%3?'#a4db75':'#e4f3a2');r(u-2,v+2,3,2,'#54b575');
  }
  c.restore();
}
function stall(c,x,y,w,h,blue){
  const {r}=pixels(c),edge='#24566c';
  c.save();c.translate(x,y);
  const hem=R(h*.32),n=8;
  r(3,hem,w-6,h-hem,edge);r(6,hem,w-12,h-hem,'#296e72');
  for(const k of [6,w-10]){r(k,hem,4,h-hem,'#684659');r(k+1,hem,2,h-hem,'#b97a57')}
  r(1,h-5,w-2,5,'#356172');r(3,h-13,w-6,10,'#996053');r(3,h-12,w-6,3,'#dc965b');
  for(let k=0;k<3;k++){
    const a=6+k*R((w-8)/3);r(a,h-9,2,6,'#683d4b');
    for(let i=0;i<3;i++){
      const X=a+1+i*5,Y=h-17-(i===1?3:0);
      r(X,Y,5,5,k%2?'#f28347':'#f9b44a');r(X+1,Y,2,1,'#fff8ae');r(X+3,Y-2,2,2,'#82c269');
    }
  }
  r(1,h-13,w-2,2,'#ffe199');
  const a=blue?'#3da8aa':'#54b987',b=blue?'#82ddd0':'#a1e079';
  for(let j=0;j<=hem;j++){
    const l=R(.8*(hem-j)),len=w-2*l-2;
    r(l,j,len+2,1,edge);
    for(let i=0;i<n;i++)r(l+1+R(len*i/n),j,R(len*(i+1)/n)-R(len*i/n),1,i%2?a:b);
    if(j===1||j===hem-1)r(l+1,j,len,1,'#fffdcb');
  }
  for(let i=0;i<n;i++){
    const l=R(w*i/n),len=R(w*(i+1)/n)-l;
    r(l,hem,len,5,edge);r(l+1,hem+4,len-2,2,edge);r(l+1,hem,len-1,3,i%2?'#228282':'#6cc398');r(l+2,hem+2,len-3,2,i%2?'#288988':'#53aa98');
    if(i%3===1)r(l+1,hem+4,1,3,'#d0ffff');
  }
  r(.8*hem,0,w-1.6*hem,1,'#ffefb7');c.restore();
}
function streetDepth(c){
  const {r,line}=pixels(c);
  for(const k of [-1,1]){
    for(let i=0;i<9;i++){
      const x=k<0?69-i*21:193+i*21,y=R(seed(i+8*k)*30)-14;
      r(x,y,27,97,'#82bdb7');r(x+4,y+2,21,77,'#fbdda6');r(x-3,y-2,32,4,'#317d91');
      r(x,y-5,25,4,'#4aa8af');r(x+2,y-6,18,2,'#b6eee1');
      for(let j=0;j<3;j++){r(x+6+j*6,y+6,4,9,'#448b9c');r(x+7+j*6,y+6,2,6,'#a4e1d7')}
    }
    for(let i=0;i<6;i++)tree(c,146+k*(45+19*i),43-i*2,.85+i*.14,i+k);
  }
  r(-80,48,510,70,'#498e92');
  for(let j=0;j<58;j++){
    const d=9+R(j*1.76);
    r(146-d,48+j,2*d,1,'#ffe7af');r(148-d,48+j,2*d-4,1,'#62a6b6');
    r(146-d*.83,48+j,1.66*d,1,j<15?'#85cbd5':'#9fdee2');
    r(146-d*.48,48+j,d*.84,1,'#d4f6ed');
    if(j%4===0)r(146-d*.8,48+j,d*.24,1,'#f9f9d0');
  }
  for(const side of [-1,1]){
    const at=(gap,w)=>side===1?146+gap:146-gap-w;
    stall(c,at(18,32),44,32,19,true);stall(c,at(34,48),44,48,30,false);
    stall(c,at(56,64),44,64,41,true);
  }
  r(-90,-70,510,175,'#cefff16b');
  for(let i=0;i<4;i++){tree(c,29-36*i,13,1.65,i+13);tree(c,283+i*39,10,1.7,i+20)}
  stall(c,-30,39,92,63,false);stall(c,-71,28,83,79,true);stall(c,228,37,96,64,true);
  r(-82,98,146,8,'#629494');r(-82,99,146,2,'#ffe5ae');r(-82,105,146,3,'#35647a');
  line(64,99,83,86,2,'#ffe8ba');
}
function pavement(c,f){
  const {r,oval}=pixels(c);
  r(-90,107,520,150,'#5999b1');
  for(let j=0;j<94;j++){
    const y=j+107,d=88+.76*j+R(5*seed(j));
    r(147-d,y,2*d,1,j<18?'#8ad5d9':j<62?'#71b7ca':'#67a7c0');
    r(143-d*.48,y,d*.93,1,j<18?'#c2f1e7':j<62?'#8bcfda':'#7bbdd0');
    if(j<36)r(65-1.3*j,107+j,48,1,'#97d6d4');
    const w=56+14*seed(j+76);r(-82,y,w+64,1,'#377e96');
    r(249+seed(j)*7,y,144,1,j<11?'#396d88':j<31?'#779faa':'#568ea8');
    if(j<64){
      const x=242+R(6*seed(j+10));
      r(x,y,111,1,j<14?'#385e7a':j<38?'#ce8c71':'#a5c3bc');
      r(x+32,y,9+seed(j)*6,1,'#5d8092');r(x+62,y,26,1,'#4d8091');
      r(x+6,y,8,1,'#f1d394');
    }
  }
  for(let i=0;i<230;i++){
    const x=R(seed(i+130)*443)-60,y=R(108+seed(i+33)*84);
    r(x,y,2+seed(i+7)*24,1,['#52a3bb99','#c7f7ed80','#91d8dd77','#507ca35c'][i%4]);
  }
  // Each ankle landing is three pixels left of its stripe centre at y=144.
  for(let i=0;i<10;i++){
    const X=25+26*i;
    for(let y=117;y<=168;y++){
      const scale=1+(y-144)*.00315,x=R(151+(X-9-151)*scale),w=R(18*scale);
      r(x,y+2,w,1,'#4b839e');r(x,y,w,1,y<121?'#e3f4e0':y>163?'#cce7dd':'#fffce1');
      if(y===117||y===123||y===162)r(x,y,w,1,'#fffef2');
    }
  }
  for(const [x,y,len] of [[9,112,33],[67,173,27],[124,111,21],[230,113,13],[242,175,39],[302,136,34],[289,156,12]]){
    r(x,y,len,1,'#d1ffff');r(x-4,y+2,len*.54,1,'#b1edf5');
    const h=R(3*Math.max(0,Math.sin(f*.09+x)));
    if(h>0){r(x-h+3,y,2*h+1,1,'#fffef2');r(x+3,y-h,1,2*h+1,'#fffef2')}
  }
  oval(228,104,10,2,'#408397');
}
export function market(c,f){
  streetDepth(c);pavement(c,f);bus(c,{local_frame:f},{unit:true});
  for(let i=0;i<7;i++)tree(c,-58+26*i,-30-Math.floor(i*4),2.1,72+i);
}
