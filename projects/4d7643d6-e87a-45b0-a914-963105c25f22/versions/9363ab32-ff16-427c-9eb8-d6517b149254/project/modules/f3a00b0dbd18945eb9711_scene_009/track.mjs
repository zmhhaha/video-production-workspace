import {R,gate,pixels,seed} from './poses.mjs';
// Coordinates for the following shot as well. T maps to (175.5,161.5) in school_scale.
export const spots=[[132,92,22,16,172],[189,119,26,18,183],[250,87,23,17,193]];
const cx=840,cy=-244;
function arc(x,a,b){return R(cy+b*Math.sqrt(Math.max(0,1-((x-cx)/a)**2)))}
// The tangent across the bar and the post running out to the wider lane are painted
// into the clay. Pigment chips and grains stay put throughout the move.
export function clay(c){
  const {r,patch}=pixels(c);
  const outer=x=>arc(x,1265,493);
  for(let x=-340;x<=2070;x++){
    const a=arc(x,1322,531),b=outer(x),d=arc(x,1030,304),e=arc(x,882,213);
    const stripe=(y,h,col)=>{const t=Math.max(y,-156);if(t<y+h)r(x,t,1,y+h-t,col)};
    stripe(-156,a+156,'#ae4843');stripe(b+10,a-b-14,'#d96245');
    stripe(b-9,18,'#ffebce');stripe(b-8,12,'#fff7dd');stripe(b+8,3,'#de9e7f');
    stripe(d+6,b-d-16,'#ce5942');stripe(d+6,23,'#c05142');
    stripe(d-7,14,'#fff3d9');stripe(e+8,d-e-15,'#d0624c');
    stripe(e-7,15,'#f8ebcc');stripe(-156,149+e,'#77a465');
    if(x>=57&&x<=82){
      stripe(42,b-41,x<59?'#db997c':x<63?'#f8dec3':x>80?'#ffeaba':'#fff7df');
    }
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
// Absorption darkens the ochre. No sky reflection until the puddles.
export function blot(c,x,y,rx,ry,id){
  const {r}=pixels(c);
  for(let j=-ry;j<=ry;j++){
    const m=Math.sqrt(1-(j/(ry+.25))**2),s=R(j*.09+Math.sin(id+.66*j));
    const l=R(rx*m+1.4*seed(171*id+j)),h=R(rx*m+1.5*seed(id+7*j));
    const a=x+s-l,w=h+l+1;
    r(a-1,y+j,w+2,1,'#a33d3b');r(a,y+j,w,1,'#873441');
    if(w>8&&Math.abs(j)<ry-1)r(a+2,y+j,w-4,1,'#713042');
    if(w>12&&Math.abs(j)<ry-3)r(a+4,y+j,w-9,1,j>ry*.52?'#833444':'#692a3d');
    if(j%2===0)r(a+R(w*seed(id*17+j)),y+j,2,1,'#ad4a4969');
  }
  for(let i=0;i<28;i++){
    const a=seed(i+77*id)*6.28,b=Math.sqrt(seed(i*123))*.9;
    r(x+b*rx*Math.cos(a),y+b*ry*Math.sin(a),i%3+1,1,i%2?'#904052':'#592639');
  }
}
function hit(c,x,y,n,id){
  const {oval,line,r}=pixels(c);
  if(n<0){
    if(n< -22)return;
    const a=R(x+n*3.5),b=y+18*n;
    line(a-7,b-38,a-1,b-6,3,'#76d4fbaf');line(a-3,b-26,a,b-3,2,'#e7ffff');
    oval(a,b-5,4,6,'#275e9f');oval(a,b-6,3,5,'#56cbf3');r(a-1,b-10,2,6,'#efffff');r(a+1,b-6,2,2,'#b8ffff');
    return;
  }
  if(n>8)return;
  const e=n/9,q=4*e*(1-e);
  if(n<5){
    const w=R(4+14*e);
    oval(x,y,w,3,'#49a0cf');oval(x,y-1,w-1,2,'#bcfaff');
    for(const d of [-1,1]){
      line(x+d*4,y-2,x+d*(w+4),y-5-7*q,3,'#81ebff');line(x+d*5,y-2,x+d*(w+4),y-6-7*q,1,'#ffffff');
    }
  }
  for(let i=0;i<7;i++){
    const a=(i-3)*8,b=10+seed(i+id*17)*19;
    const u=x+a*(.32+e),v=y-q*b-1+Math.abs(a)*e*.15;
    if(n<8-i%3){oval(u,v,1,2,'#51b6dd');r(u,v-2,2,2,'#f4ffff')}
  }
}
export function track(c,f){
  c.save();c.translate(175.5,161.5);c.scale(1/44,1/44);c.translate(-70,-42);
  clay(c);
  for(const [i,[x,y,a,b,t]] of spots.entries()){
    const n=f-t,k=.26+.58*gate(n,0,4)+.16*gate(n,3,10);
    if(n>=0)blot(c,x,y,R(a*k),R(b*k),i);
    hit(c,x,y,n,i);
  }
  c.restore();
}
