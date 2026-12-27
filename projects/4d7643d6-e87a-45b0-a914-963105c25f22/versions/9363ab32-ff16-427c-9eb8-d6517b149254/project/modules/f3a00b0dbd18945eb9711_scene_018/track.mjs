import {R,pixels,seed} from './tools.mjs';
export const spots=[[132,92,22,16,172],[189,119,26,18,183],[250,87,23,17,193]];
const cx=840,cy=-244;
function arc(x,a,b){return R(cy+b*Math.sqrt(Math.max(0,1-((x-cx)/a)**2)))}
// The tangent across the bar and the post running out to the wider lane are painted into the clay.
export function clay(c){
  const {r,patch}=pixels(c);
  const outer=x=>arc(x,1265,493);
  for(let x=-12;x<=452;x++){
    const a=arc(x,1322,531),b=outer(x),d=arc(x,1030,304),e=arc(x,882,213);
    const stripe=(y,h,col)=>{const t=Math.max(y,-156);if(t<y+h)r(x,t,1,y+h-t,col)};
    stripe(-156,435,'#ae4843');stripe(b+10,a-b-14,'#d96245');
    stripe(b-9,18,'#ffebce');stripe(b-8,12,'#fff7dd');stripe(b+8,3,'#de9e7f');
    stripe(d+6,b-d-16,'#ce5942');stripe(d+6,23,'#c05142');
    stripe(d-7,14,'#fff3d9');stripe(e+8,d-e-15,'#d0624c');
    stripe(e-7,15,'#f8ebcc');stripe(-156,149+e,'#77a465');
    if(x>=57&&x<=82)stripe(42,b-41,x<59?'#db997c':x<63?'#f8dec3':x>80?'#ffeaba':'#fff7df');
  }
  patch('#a83b37',12,32,188,23);patch('#efc299',12,32,188,21);
  patch('#fff7dd',13,31,186,20,58,47,24,14);
  patch('#fffdf0',14,32,153,4,25,36,37,3,65,43,11,40,133,37,63,2);
  patch('#f5dec9',13,49,44,3,82,49,115,3,17,46,7,3,60,59,3,32,59,100,3,13);
  patch('#d77d5b',12,31,4,1,181,51,7,1,59,81,2,4,127,30,4,2,197,46,3,2,153,33,3,1,63,98,2,1,76,72,1,2,78,116,2,3);
  for(let j=-142;j<258;j++){
    const u=R(110-1.33*j+Math.sin(j*.081)*3);
    r(-285,j,Math.max(0,u+285),1,'#57316938');r(u,j,29,1,'#7035791d');
    r(u+246,j,35,1,'#ffae5016');r(u+291,j,160,1,'#ffa55318');
  }
  for(let i=0;i<3350;i++){
    const x=R(seed(5*i)*888)-240,y=R(seed(5*i+1)*373)-110;
    if(y>arc(x,1322,531)-6)continue;
    const light=seed(5*i+2)>.55,w=1+Math.floor(3*seed(5*i+3));
    r(x,y,w,1,light?'#ffd28e50':'#701f3543');
    if(i%7===0){r(x-1,y+1,2,1,light?'#92263b32':'#ffbb7557');r(x+w+3,y,1,1,'#85243944')}
  }
}
// Mature contact field from the trial shower. Only settled footprints survive the cut.
const score=[
  [132,92,28],[189,119,32],[250,87,32],[122,96,10],[145,87,9],[200,125,11],[146,99,10],[184,113,12],
  [216,105,22,-.58],[156,103,21,.51],[232,95,19],[169,100,21],[210,94,20],[149,114,18],[226,116,19],[182,92,24],
  [244,106,17],[168,119,18],[199,99,21],[156,91,19],[267,94,12],[166,109,12],[127,87,14],[235,96,12],
  [217,123,17],[260,80,16],[113,97,16],[180,130,18],[138,78,16],[245,111,18],[210,85,17],[125,115,18],
  [270,90,16],[166,84,16],[108,90,18],[240,72,17],[147,123,21],[194,80,18],[120,77,18],[216,130,20],
  [262,107,17],[102,106,17],[176,134,20],[243,90,18],[150,72,19],[126,126,19],[268,75,17],[191,138,19],
  [227,77,18],[100,85,18],[233,120,19],[117,107,20],[280,98,16],[164,128,21],[180,80,19],[98,118,16],
  [254,102,16],[203,132,20],[134,71,18],[227,89,14],[106,76,17],[170,110,21],[247,121,15],[195,76,17],
  [142,133,15],[277,86,18],[179,127,15],[222,118,20],[110,119,17],[262,84,14],[151,96,16],[226,75,18],
  [98,106,13],[186,133,17]
];
export function soak(c){
  const field=new Float32Array(464*270),{r,oval}=pixels(c);
  for(const [id,[x,y,a,seam=0]] of score.entries()){
    const stretch=id<3?[1.39,1.41,1.37][id]:1.21+.23*seed(id*19);
    for(let j=Math.max(55,Math.floor(y-a));j<=y+a;j++){
      const dx=(.09+seam)*(j-y)+.85*Math.sin(.62*j+.012*x);
      for(let i=Math.max(83,x-2*a);i<=x+2*a;i++){
        const p=320*j+i,index=464*j+i;
        const coast=1.45*(seed(p+917)-.5)+.67*Math.sin(i*.52+j*.16)+.55*Math.sin(i*.27-j*.43);
        const fibre=.73*Math.cos(.19*i+.22*j)+.48*Math.sin(.51*i-.33*j);
        const d=a-Math.sqrt(((i-x-dx)*(seam?.84:1))**2+((j-y)*stretch)**2)+coast+fibre;
        field[index]=Math.max(d,field[index]);
      }
    }
  }
  r(-12,-32,464,270,'#28194722');
  for(let j=-30;j<236;j++){
    let start=-10,last='';
    for(let i=-10;i<=451;i++){
      const d=j<0||i<0?0:field[j*464+i];
      const coarse=Math.sin(.083*i+.09*j)+.75*Math.cos(.151*j-.03*i)+.43*Math.sin(.37*j+.075*i);
      const spread=1-((i-324)/175)**2-((j-110)/77)**2+.08*coarse+.046*Math.sin(j*.52+i*.17);
      const depth=Math.max(d,Math.min(11,spread*37));
      let col='';
      const chalk=j<=54&&i<=201||j<=arc(i,1030,304)+8;
      if(!chalk&&depth>0&&i<451&&j<arc(i,1265,493)-10){
        col=depth<1?'#a33d3b':depth<2.4?'#873441':depth<4.35?'#833444':depth<5.6?'#713042':depth<8?'#692a3d':coarse<-.85?'#61283d':coarse>.9?'#702b3f':'#67283e';
        const grain=seed(7173+Math.floor(i/2)+j*199);
        if(grain<.029)col='#893849';if(grain>.978)col='#562439';
        if(seed((j*320+i)*5+235)>.989)col='#98434b';
      }
      if(col!==last){if(last)r(start,j,i-start,1,last);start=i;last=col}
    }
  }
  for(let i=0;i<520;i++){
    const x=R(seed(i*3)*464)-12,y=R(seed(i*3+1)*270)-32;
    if((y>29&&y<55&&x<201)||(x>53&&x<85)||Math.abs(y-arc(x,1265,493))<11||Math.abs(y-arc(x,1030,304))<9)continue;
    const size=1+seed(i+21)*3;oval(x,y,size,size*.56,'#4d1b394c');r(x+1,y+1,2,1,'#ea87713c');
  }
}
