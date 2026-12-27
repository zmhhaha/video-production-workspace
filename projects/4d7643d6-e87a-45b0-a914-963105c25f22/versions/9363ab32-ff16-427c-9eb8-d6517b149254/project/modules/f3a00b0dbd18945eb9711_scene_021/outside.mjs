import {R,seed,gate,pixels} from './pixel.mjs';

// Post-gust state of the crossing. Keep the gaps between the painted stripes reflective.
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
}
function wetMetal(c,g){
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
    const x=111+R(i*10.8);r(x-5,55,2,5,'#24536a');
    if(i%3!==1){
      const n=6+i%3,b=55+n;
      r(x,54,1,n,'#80deed');oval(x,b,2,2,'#22577b');oval(x,b,1,2,'#61d2f4');r(x-1,b-1,2,2,'#ffffff');
    }
  }
}
export function afterRain(c,f,g,close,part){
  if(part==='road'){wetRoad(c,g-3687);return}
  const {r,oval}=pixels(c);
  c.save();c.globalAlpha=.14;
  r(0,0,320,120,'#1862a953');r(0,0,320,39,'#3164a848');r(0,11,320,25,'#55a8cf32');r(0,36,320,24,'#a3e5d720');c.restore();
  c.save();if(close){c.translate(45.75,14.25);c.scale(.75,.75)}
  oval(221,78,close?8:11,close?3:4,'#67283e');
  r(212,77,2,6,'#fff7dd');r(208,76,8,2,'#fffdf0');
  for(const [x,y,w] of [[217,79,2],[222,77,2],[222,81,2],[229,79,3]]){
    oval(x,y,w+1,1,'#276297');oval(x,y,w,1,'#54c8ec');r(x-w+1,y-1,w+1,1,'#c7fffd');r(x-1,y,2,1,'#ffffff');
  }
  wetMetal(c,g);
  for(const [x,y,t] of [[176,61,163],[197,63,168],[222,77,180]]){
    const h=R(4*(gate(f,t-5,t)-gate(f,t,t+7)));
    if(h>0){r(x-h-1,y,h*2+3,1,'#fffbd7');r(x,y-h,1,h*2+1,'#ffffff');r(x-1,y-1,3,3,'#ffffff')}
  }
  c.restore();
}
