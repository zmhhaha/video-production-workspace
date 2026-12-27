import {R,seed,pixels,taps} from './pixel.mjs';

// Continue the dispersed lens clock and seed field across the cut.
function veil(c,g){
  const {r}=pixels(c);
  for(let i=0;i<146;i++){
    const k=901+23*i,v=seed(k+2),speed=5+v*8;
    const y=(seed(k+4)*311+speed*(g-3156))%311-48;
    const x=seed(k)*348-18+.036*(150-y);
    const h=R(3+v*10);
    const col=i%3===0?'#70cdff69':'#d0faff74';
    r(x,y-h,1,h,col);r(x,y,1,1,v>.66?'#f8ffffdb':'#c9faff9c');
    if(v>.88)r(x+1,y-h-2,1,5,'#a4e6ff4c');
  }
}
// Contact, spray and the incoming drop share the old strike origin.
function strike(c,x,y,t,s,k){
  if(t< -21||t>10)return;
  const {r,line,oval}=pixels(c);
  if(t<0){
    const d=-t*(5+2*s-.105*t),a=R(x+d*.036),b=R(y-d);
    const w=R(1.3*s),h=R(2.4*s);
    if(b< -34)return;
    r(a,b-h-R(s*10),1,R(s*10)+1,'#a4e9ff9a');r(a,b-h-R(s*5),1,R(s*5)+1,'#f1ffff');
    oval(a,b-h,w,h,'#246bb0');oval(a,b-h,w-1,h-1,'#50defe');r(a,b-h*1.7,1,Math.max(1,h-1),'#ffffff');
    return;
  }
  const rim='#2581b9',white='#fffffa',aqua='#8df6ff';
  x=R(x);y=R(y);
  if(t<7){
    const height=R(s*(t<1?1.8:6*Math.sin(.5*t))),w=R(s*(2+.96*t));
    oval(x,y+1,w,R(s),'#2377aa');oval(x,y,w,0,aqua);r(x-w*.64,y-1,w*1.28,2,white);
    for(const side of [-1,1]){
      const u=x+side*w,b=y-height+side*(k%2);
      line(x,y,u,b,Math.max(1,R(s*1.65)),rim);
      line(x,y-1,u,b-1,Math.max(1,R(s*1.2)),aqua);
      line(x+side*2,y-1,u,b-2,Math.max(1,R(s*.76)),white);
      r(u,b-2,Math.max(1,R(s*1.4)),Math.max(1,R(s*1.7)),white);
    }
    if(t<5)r(x-1,y-height*.53,Math.max(1,R(1.55*s)),Math.max(1,height*.57),white);
  }
  if(t<2)return;
  for(let i=0;i<5;i++){
    const u=x+(i%2?1:-1)*R((1+seed(k+i)*1.13)*t*s),v=y-R((3.7+seed(k*13+i)*1.4-.51*t)*t*s);
    if(v>=y)continue;
    const w=Math.max(1,R(s*(i%3?.85:1.5)));
    r(u,v,w,w+1,'#45bde1');r(u,v-1,w,w,white);
  }
}
function foregroundStreet(c,g){
  const {r}=pixels(c);
  r(72,93,222,23,'#25677e');
  for(let j=0;j<21;j++){
    const w=17+R(j*2.35);r(195-w,93+j,2*w,1,j<5?'#4c92aa':'#63a8bd');
    r(195-w,93+j,3,1,'#95d6d2');r(193+w,93+j,3,1,'#95d6d2');
  }
  for(let i=0;i<76;i++){
    const x=147+seed(i)*85,y=95+seed(i+55)*17;
    r(x,y,1+seed(i*17)*8,1,i%2?'#9de3dd':'#397ca0');
    if(i%8===0)r(x,y+(g+i)%3,2,1,'#d2f8ee');
  }
  for(let i=-3;i<=3;i++)r(193+7*i,106,5,3,'#d9f4e0');
  for(const [x,w] of [[88,59],[238,50]]){
    r(x,95,w,17,'#173d60');
    for(let j=0;j<7;j++)r(x-j,91+j,w+2*j,1,j===0?'#ffe79d':j<4?'#307d87':'#54baad');
    for(let k=0;k<w;k+=7){
      r(x+k-2,98,6,4,'#194461');r(x+k-2,98,6,3,k%2?'#6cd2b8':'#ffb973');
      r(x+k,102,1,9,'#2f7390');r(x+k+3,103,2,2,'#ffbb78');
    }
  }
}
function wetMetal(c,g){
  const {r,oval}=pixels(c);
  // Pinned footprint 133..190 at ridge, 125..198 at the eave.
  r(115,38,80,3,'#345875');r(116,38,77,1,'#d4f6e6');
  for(let j=0;j<14;j++){
    const L=116-R(j*.7),w=77+2*R(j*.7);
    r(L-1,40+j,w+2,1,'#30516d');
    r(L,40+j,w,1,j<3?'#6990ad':j<7?'#9ebfcd':j<11?'#b6d3d9':'#789fbb');
    for(let i=0;i<10;i++){
      const x=L+R((w-3)*i/9);
      r(x,40+j,3,1,'#567d9e');r(x+2,40+j,1,1,'#fff7cc');
      if(i===9)continue;
      const z=29*j/14-(g-3253)*.62+i*11;
      r(x+4,40+j,4,1,'#639cbb');r(x+5,40+j,2,1,Math.sin(z)>.77?'#d7ffff':'#65cbe5');
    }
  }
  for(const x of [190,194]){r(x-1,51,3,2,'#244169');r(x,51,1,1,'#fffee1')}
  r(105,54,98,7,'#162946');r(105,54,98,5,'#167b86');r(105,54,98,3,'#279a99');
  r(105,55,98,1,'#94ebcf');r(105,60,98,1,'#284a65');
  r(111,61,88,22,'#10385f4a');
  for(const [d,col] of [[8,'#21425c'],[7,'#297987'],[6,'#5c3948'],[5,'#fff2bf']])oval(154,65,d,d,col);
  r(154,62,1,4,'#253653');r(154,65,3,1,'#253653');
  // The subsidiary trickles break up earlier. Through them the tower is still visible.
  for(let i=0;i<9;i++){
    const x=111+R(i*10.8);
    r(x-5,55,2,5,'#24536a');
    for(let j=0;j<4;j++){
      const k=17*i+482+j,a=x+[0,-3,2,4][j],h=(j?9:22)+R(seed(k)*11);
      c.save();c.globalAlpha=(i===4?.48:.98)*(j?.51:.92);
      for(let b=0;b<h;b++){
        const phase=k+b*.54-(g-3253)*.72;
        const shine=Math.sin(phase)+.35*Math.sin(phase*2.42);
        const m=a+R((1-Math.exp(-b*.12))*(.6*Math.sin(k)+.35*Math.cos(phase*.35))-.008*b);
        r(m-1,54+b,j?2:4,1,j?'#5fcffe5c':'#35b7ed87');
        r(m,54+b,j?1:2,1,j?'#93f6ff79':'#85ecffbf');
        if(shine>(j?.3:-.62)||b<3)r(m,54+b,1,1,shine>.7||b<3?'#f5ffff':'#c6fcffbf');
      }
      const dy=(g*2+R(seed(k+22)*37))%32;r(a,55+dy,1,2,'#e6ffff');c.restore();
    }
    oval(x,54,2,1,'#dfffff');
  }
}
export function weather(c,f,g){
  const {r,oval}=pixels(c);
  foregroundStreet(c,g);
  r(0,0,320,120,'#1862a953');r(0,0,320,39,'#3164a848');
  r(0,11,320,25,'#55a8cf32');r(0,36,320,24,'#a3e5d720');
  // Four low mirrors along the T, on the wet clay.
  oval(221,78,8,3,'#67283e');r(212,77,2,5,'#fff7dd');r(210,76,7,2,'#fffdf0');
  for(const [x,y,w] of [[217,79,2],[222,78,1],[222,81,2],[227,79,2]]){oval(x,y,w,1,'#286ca2');r(x-1,y,2,1,'#71d5ea');r(x,y+(g+x)%2,1,1,'#ffffec')}
  wetMetal(c,g);
  for(let i=0;i<16;i++){
    const k=901+377*i,period=22+R(10*seed(k)),offset=R(32*seed(k+4));
    const t=(g-3253+offset)%period;
    for(const age of [t,t-period]){
      const id=k+211*Math.floor((g-3253+offset-age)/period);
      strike(c,116+i*5+R(seed(id+1)*3),40+R(11*seed(id)),age,.38+.18*seed(id+9),id);
    }
  }
  for(const [i,at] of [41,45,48,53,99,102,104,106,109,112,...taps].entries()){
    const x=126+(i%2)*35+R(17*seed(16*i));
    strike(c,x,40+i%4,f-at,i>=12?1.38:.92,i+90);
  }
  for(let i=0;i<85;i++){
    const k=1061+i*17,y=(seed(k)*149+(g-3156)*(3+2*seed(k+4)))%149-18;
    r(83+seed(k+6)*183-y*.036,y,1,3+i%4,'#d0faff52');
  }
  veil(c,g);
}
