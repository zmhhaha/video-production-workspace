import {R,gate,mix,pixels,seed} from './tools.mjs';

// In the telephoto insert, separate the two planes in depth. Keep the tip on a registered pixel.
function gap(f){
  const t=Math.min(1,Math.max(0,(f-96)/71));
  const remaining=3-2.75*(.25*t+.75*t*t*(2-t));
  return Math.max(3,R(remaining*11.5));
}
const curve=u=>u*u*(u<0?.00465:.0067);
const pitch=2.52,height=2.06;
function rowShift(j){return (j%2)*.5+.14*Math.sin(j*5)}
function owner(i,j){
  const id=(j+8)*163+i+66;
  const x=(i+rowShift(j)+.5+.49*(seed(id*13)-.5))*pitch;
  const d=(j+.5+.46*(seed(id*31)-.5))*height;
  const at=191+(j===0?0:Math.max(1,R(j*1.7+seed(id*47)*2-1)));
  return {id,x,d,at};
}
// Sample the original water painting directly from its 4x screen grid.
function lens(c,light,bead){
  const ground=c.getImageData(0,0,792,312);c.clearRect(0,0,198,78);
  bead(c,light,{unit:true,x:127,y:78});
  const rgba=c.getImageData(0,0,792,312).data;c.putImageData(ground,0,0);
  const rows=[];
  for(let i=0;i<198;i++){
    let end=-1;const col=[];
    for(let j=0;j<78;j++){
      const p=4*((j*4+2)*792+i*4+2);
      if(rgba[p+3]===0)continue;
      col[j]='rgba('+rgba[p]+','+rgba[p+1]+','+rgba[p+2]+','+(rgba[p+3]/255)+')';end=j;
    }
    rows.push(col.slice(0,end+1).reverse());
  }
  return rows;
}
function connected(c,m,light,bead){
  const {x,y,s,f}=m,low=R(y)-gap(f),rows=lens(c,light,bead);
  const drift=Math.min(167,f)-96;
  for(let a=0;a<320;a++){
    const u=(a-x)/s,bottom=low-R(curve(u)*s);
    const col=rows[127+Math.floor(u)];if(!col)continue;
    const flick=Math.sin(.11*u+.073*drift),ripple=Math.sin(.28*u-.051*drift);
    for(let b=bottom-1;b>=0;b--){
      const d=(bottom-b-.5)/s,j=Math.floor(d/height),i=Math.floor(u/pitch-rowShift(j));
      if(f>=191&&f>=owner(i,j).at)continue;
      let color=col[Math.floor(d)];if(!color)continue;
      // The lower edge follows the same continuous contour at finer pixel pitch.
      if(d<.39)color='#1a3d82';
      else if(d<.79)color='#1070ce';
      else if(d<1.36)color='#b9ffff';
      else if(d<2.14)color='#50efff';
      else if(d<3.1+.37*flick)color='#15b3fa';
      else if(d<3.65+.37*flick)color='#258dfa';
      if(d>7&&d<8.22+.75*flick)color='#114fbdc9';
      if(d>10.4+flick*1.2&&d<11.1+flick*1.2+.22*ripple)color='#4cccf5cd';
      if(d>13.6+2*ripple&&d<15+2*ripple&&flick>.03)color='#63eeff7a';
      if(d>1.1&&d<1.75&&Math.cos(u*.5+flick)>.1)color='#f1ffff';
      if(Math.abs(d-2.42-.34*flick)<.26&&ripple>.17)color='#b6ffff';
      if(f>=191&&owner(i,j).at===f+1&&d%height<.5)color='#b2ffff';
      c.fillStyle=color;c.fillRect(a,b,1,1);
    }
  }
  if(f>=191)return;
  const {r}=pixels(c);
  for(const [u,d,w] of [[-11,4,7],[12,6,4],[-32,5,5],[27,3,3]]){
    const k=R(w*Math.max(0,1-Math.abs(drift-28-u*.69)/10));if(!k)continue;
    const a=R(x+s*u),b=low-R((curve(u)+d)*s);
    r(a-k,b,k*2+1,1,'#ffffff');r(a,b-k,1,k*2+1,'#ffffff');
  }
}
function drop(c,x,y,r,t,id){
  const {oval,r:box}=pixels(c);
  x=R(x);y=R(y);r=R(r);
  const h=R(r*(1+t*.65));
  if(r<1){box(x,y,1,1+R(t*2),id%2?'#279ce8':'#e2ffff');return}
  oval(x,y,r,h,'#1861b8');oval(x,y-1,r-1,h-1,'#21c5fb');
  if(r>1){oval(x,y+1,r-1,h-2,'#73f6ff');box(x,y+h-1,r,1,'#b4ffff')}
  box(x,y-h+1,Math.max(1,r-1),Math.max(1,r-2),'#ffffff');
  if(r>2)box(x-2,y-h+2,1,1,'#e6ffff');
}
// Every relinquished patch has one home position. Both the mask above and the departing water use owner(i,j).
function spray(c,m){
  const {f,s,X,Y}=m;
  for(let j=0;j<19;j++)for(let i=-47;i<27;i++){
    const {id,x,d,at}=owner(i,j),age=f-at;if(age<0)continue;
    const sourceY=28-3/3.5-curve(x)-d;
    if(sourceY< -9||Math.abs(x)>72)continue;
    const drift=(seed(63*id)-.5)*.97,side=x<0?-1:1;
    const fall=(.016+.021*seed(id*9))*age*age+(.48*seed(123*id)-.29)*age;
    const y=sourceY+fall;
    if(y>114)continue;
    const spread=(1-Math.exp(-age*.064))*14;
    let u=x+drift*spread+side*3.9*gate(age,0,6)*Math.exp(-Math.abs(x)/4);
    if(y>24&&y<65)u=side*Math.max(Math.abs(u),3.4*gate(y,24,27));
    const a=X(219.5+u),b=Y(y);
    if(a< -6||a>326||b< -8||b>186)continue;
    const t=gate(age,9,29),r=s*(.37+.52*seed(id*27))*(1-.55*t);
    drop(c,a,b,r,t,id);
    if(id%3===0&&age<22){
      drop(c,a+side*(3+age*.13),b-4-age*.25,r*.4,t,id+1);
    }
  }
}
export function water(c,m,light,bead){
  if(m.f<218)connected(c,m,light,bead);
  if(m.f>=191&&m.f<287)spray(c,m);
}
function hit(c,x,y,age,k){
  const {r}=pixels(c);
  const w=1+age,h=R(2*Math.sin(age*.78));
  r(x-w,y,2*w+1,1,'#b4f9ffad');
  if(age<3){r(x-1,y-1,3,1,'#ffffff');r(x-w,y-h,1,1,'#e1ffff');r(x+w,y-h-1,1,1,'#ffffff')}
}
// The high layers of the lens continue to feed the shower beyond the top of the crop.
export function rain(c,m){
  const {f,X,Y,s}=m;if(f<203)return;
  const {r}=pixels(c);
  for(let i=0;i<1160;i++){
    const k=i*23+901,x0=89+seed(k)*204,depth=seed(k+2);
    const roof=x0>132&&x0<193&&depth<.61,track=x0>198&&x0<252&&depth<.68;
    const ground=roof?45+9*seed(k+19):track?65+10*seed(k+19):84+36*seed(k+19);
    const speed=1.73+depth*1.32+.54*seed(k+8),travel=(ground+12)/speed;
    const first=203+Math.floor(32*seed(k+4)),period=Math.ceil(travel+6+9*seed(k+3));
    if(first>f)continue;
    const age=(f-first)%period,air=age-travel;
    const y=-12+speed*age,x=x0+.036*(ground-y);
    if(air>=0){
      if(air<4&&depth>.31&&(roof||track||ground>93))hit(c,R(X(x0)),R(Y(ground)),Math.floor(air),k);
      continue;
    }
    if(y>24&&y<66&&Math.abs(x-219.7)<2.9)continue;
    const a=R(X(x)),b=R(Y(y)),len=R(s*(.51+1.42*depth+seed(k+7)));
    if(a<0||a>320||b<0||b>190)continue;
    const col=y<36?(i%3===0?'#1479cfb3':'#329bdf8c'):i%3===0?'#6fd7ffb5':'#c0faffaf';
    r(a,b-len,1,len,col);r(a,b,1,1,depth>.62?'#ffffff':'#befaff');
    if(depth>.9){r(a+1,b-len-1,1,2,'#99dcfee6');r(a-1,b-1,1,2,'#64cdfcbe')}
  }
}
