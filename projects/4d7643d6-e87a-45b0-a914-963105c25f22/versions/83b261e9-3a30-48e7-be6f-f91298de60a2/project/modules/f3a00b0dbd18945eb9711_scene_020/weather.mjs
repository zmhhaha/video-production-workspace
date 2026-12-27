import {R,seed,gate,pixels} from './pixel.mjs';

// Retire a rain path once its last in-flight sample passes the sill.
function veil(c,g,f){
  const {r}=pixels(c);
  for(let i=0;i<85;i++){
    const k=1061+i*17,v=3+2*seed(k+4),y=(seed(k)*149+(g-3156)*v)%149-18;
    if(f<3||y>v*(f-2)+3*f)r(83+seed(k+6)*183-y*.036,y,1,3+i%4,'#d0faff52');
  }
  for(let i=0;i<146;i++){
    const k=901+23*i,v=seed(k+2),speed=5+v*8;
    const y=(seed(k+4)*311+speed*(g-3156))%311-48;
    if(f>2&&y<(f-2)*speed-24*seed(k+6))continue;
    const x=seed(k)*348-18+.036*(150-y);
    const h=R(3+v*10);
    const col=i%3===0?'#70cdff69':'#d0faff74';
    r(x,y-h,1,h,col);r(x,y,1,1,v>.66?'#f8ffffdb':'#c9faff9c');
    if(v>.88)r(x+1,y-h-2,1,5,'#a4e6ff4c');
  }
}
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
      line(x,y,u,b,Math.max(1,R(s*1.65)),rim);line(x,y-1,u,b-1,Math.max(1,R(s*1.2)),aqua);
      line(x+side*2,y-1,u,b-2,Math.max(1,R(s*.76)),white);
      r(u,b-2,Math.max(1,R(s*1.4)),Math.max(1,R(s*1.7)),white);
    }
    if(t<5)r(x-1,y-height*.53,Math.max(1,R(1.55*s)),Math.max(1,height*.57),white);
  }
  if(t<2)return;
  for(let i=0;i<5;i++){
    const u=x+(i%2?1:-1)*R((1+seed(k+i)*1.13)*t*s),v=y-R((3.7+seed(k*13+i)*1.4-.51*t)*t*s);
    if(v>=y)continue;
    const w=Math.max(1,R(s*(i%3?.85:1.5)));r(u,v,w,w+1,'#45bde1');r(u,v-1,w,w,white);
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
// Running colour below the awnings is broken by opaque, continuous painted bars.
function wetRoad(c,f){
  const {r}=pixels(c);
  for(let j=0;j<29;j++){
    const d=j<14?Math.min(23,8+R(j*1.48)):j<20?24:36;
    r(191-d,83+j,2*d,1,j<7?'#5096ae':'#68aabd');
    r(192-R(d*.7),83+j,d+R(d*.4),1,j<10?'#7ec7cf':'#a1e6eb');
    r(192-R(d*.39),83+j,d*.64,1,'#bff3ef');
    for(const dir of [-1,1]){
      const x=191+dir*(d-2);r(x-2,83+j,5,1,j%3?'#317e97':'#3d9aa2');
      if(j%5!==0)r(x-dir*5-2,83+j,4,1,j%4?'#7fe2ca':'#ffe69f');
    }
    if(j%2)r(190-d*.32+seed(j)*d*.63,83+j,2+seed(j+6)*6,1,'#e9fff5');
  }
  for(let j=0;j<9;j++)for(let i=-3;i<=3;i++){
    const x=191+i*(6.3+j*.18)-2,w=4+R(j*.14);
    r(x,99+j,w,1,'#4c9eae');r(x,98+j,w,1,'#fffce1');
  }
  for(const [x,y] of [[170,108],[202,94],[182,91],[217,108]]){
    if(Math.sin(x+f*.09)>.68){r(x-2,y,5,1,'#fffddc');r(x,y-1,1,3,'#ffffff')}
  }
  // The loose lower valances react before the hair does.
  for(const [x,y,w,delay] of [[215,92,38,0],[228,101,48,2],[129,92,38,4],[106,101,48,6]]){
    const t=f-39-delay;
    if(t<=0||t>33)continue;
    const force=gate(t,0,6)-gate(t,18,33);
    for(let i=0;i<6;i++){
      const d=R(force*(1.6+1.6*Math.sin(.47*t+i*1.16))),a=x+R(i*w/6);
      r(a,y-1,w/6,4,'#175773');r(a-d,y-d,w/6,3,i%2?'#96e5ad':'#269693');
      r(a-d,y-d,w/6,1,i%2?'#fffac3':'#87e8d2');
    }
  }
}
function wetMetal(c,g,f){
  const {r,oval}=pixels(c);
  r(115,38,80,3,'#345875');r(116,38,77,1,'#d4f6e6');
  for(let j=0;j<14;j++){
    const L=116-R(j*.7),w=77+2*R(j*.7);
    r(L-1,40+j,w+2,1,'#30516d');
    r(L,40+j,w,1,j<3?'#6990ad':j<7?'#9ebfcd':j<11?'#b6d3d9':'#789fbb');
    for(let i=0;i<10;i++){
      const x=L+R((w-3)*i/9);
      r(x,40+j,3,1,'#567d9e');r(x+2,40+j,1,1,'#fff7cc');
      if(i===9)continue;
      const z=29*j/14-(Math.min(g,3708)-3253)*.62+i*11;
      r(x+4,40+j,4,1,'#639cbb');r(x+5,40+j,2,1,Math.sin(z)>.77?'#d7ffff':'#65cbe5');
    }
  }
  for(const x of [190,194]){r(x-1,51,3,2,'#244169');r(x,51,1,1,'#fffee1')}
  r(105,54,98,7,'#162946');r(105,54,98,5,'#167b86');r(105,54,98,3,'#279a99');
  r(105,55,98,1,'#94ebcf');r(105,60,98,1,'#284a65');
  r(111,61,88,22,'#10385f4a');
  for(const [d,col] of [[8,'#21425c'],[7,'#297987'],[6,'#5c3948'],[5,'#fff2bf']])oval(154,65,d,d,col);
  r(154,62,1,4,'#253653');r(154,65,3,1,'#253653');
  for(let i=0;i<9;i++){
    const x=111+R(i*10.8);
    r(x-5,55,2,5,'#24536a');
    for(let j=0;j<4;j++){
      const k=17*i+482+j,a=x+[0,-3,2,4][j],h=(j?9:22)+R(seed(k)*11);
      const flow=1-gate(f,2+(i%3),j?11:16+i%5);
      c.save();c.globalAlpha=(i===4?.48:.98)*(j?.51:.92);
      for(let b=0;b<R(h*flow);b++){
        const phase=k+b*.54-(g-3253)*.72;
        const shine=Math.sin(phase)+.35*Math.sin(phase*2.42);
        const m=a+R((1-Math.exp(-b*.12))*(.6*Math.sin(k)+.35*Math.cos(phase*.35))-.008*b);
        r(m-1,54+b,j?2:4,1,j?'#5fcffe5c':'#35b7ed87');r(m,54+b,j?1:2,1,j?'#93f6ff79':'#85ecffbf');
        if(shine>(j?.3:-.62)||b<3)r(m,54+b,1,1,shine>.7||b<3?'#f5ffff':'#c6fcffbf');
      }
      const dy=(g*2+R(seed(k+22)*37))%32;if(dy<h*flow||f<3)r(a,55+dy,1,2,'#e6ffff');c.restore();
    }
    if(f<14)oval(x,54,2,1,'#dfffff');
    if(i%3!==1&&f>8){
      const n=R(gate(f,8,20)*(6+i%3)),b=55+n;
      r(x,54,1,n,'#80deed');oval(x,b,2,2,'#22577b');oval(x,b,1,2,'#61d2f4');r(x-1,b-1,2,2,'#ffffff');
    }
    const dt=f-(9+i%4*2);if(i%2&&dt>=0&&dt<8)oval(x,63+.52*dt*dt,1,2,'#ecfffe');
  }
}
export function weather(c,f,g,open){
  const {r,oval}=pixels(c);
  const clear=gate(f,4,41);
  if(f>2){c.save();c.translate(-61*(1-open),-19*(1-open));c.scale((4-open)/3,(4-open)/3);wetRoad(c,f);c.restore()}
  if(open<1){
    c.save();c.translate(-4*open,-10*open);c.globalAlpha=1-gate(f,14,33);foregroundStreet(c,g);c.restore();
  }
  c.save();c.globalAlpha=1-clear*.86;
  r(0,0,320,120,'#1862a953');r(0,0,320,39,'#3164a848');r(0,11,320,25,'#55a8cf32');r(0,36,320,24,'#a3e5d720');c.restore();
  c.save();c.translate(61*.75*open,19*.75*open);c.scale(1-.25*open,1-.25*open);
  oval(221,78,8,3,'#67283e');r(212,77,2,5,'#fff7dd');r(210,76,7,2,'#fffdf0');
  for(const [x,y,w] of [[217,79,2],[222,78,1],[222,81,2],[227,79,2]]){oval(x,y,w,1,'#286ca2');r(x-1,y,2,1,'#71d5ea');r(x,y+(Math.min(3708,g)+x)%2,1,1,'#ffffec')}
  wetMetal(c,g,f);
  for(let i=0;i<16;i++){
    const k=901+377*i,period=22+R(10*seed(k)),offset=R(32*seed(k+4));
    const t=(g-3253+offset)%period;
    for(const age of [t,t-period]){
      if(f-age>10)continue;
      const id=k+211*Math.floor((g-3253+offset-age)/period);
      strike(c,116+i*5+R(seed(id+1)*3),40+R(11*seed(id)),age,.38+.18*seed(id+9),id);
    }
  }
  c.restore();if(f<32)veil(c,g,f);
}

// Broken streaks of reflected light keep the two gusts on curved paths.
export function air(c,f){
  const {r}=pixels(c);
  function stream(start,duration,path){
    const u=(f-start)/duration;if(u<0||u>1.38)return;
    c.save();
    for(let i=0;i<3;i++){
      for(let j=0;j<70;j++){
        const t=u-.004*j-i*.058;if(t<0||t>1||i===1&&j>42||i===2&&j>25)continue;
        const [x,y]=path(t);
        c.globalAlpha=(1-j/72)*(.17+.41*Math.sin(Math.PI*t));
        r(x,y+[0,4,-5][i]+i*Math.sin(t*9),2,1,i===0?'#ffffff':'#cfffff');
      }
    }
    c.restore();
  }
  stream(41,29,t=>[231-195*t+10*Math.sin(8*t),96-82*t+11*Math.sin(6.28*t)]);
  stream(52,27,t=>[205-117*t,101-54*t+9*Math.sin(8*t)]);
  stream(83,24,t=>[205+76*t+15*Math.sin(4*t),93+48*t-10*Math.sin(5*t)]);
}
