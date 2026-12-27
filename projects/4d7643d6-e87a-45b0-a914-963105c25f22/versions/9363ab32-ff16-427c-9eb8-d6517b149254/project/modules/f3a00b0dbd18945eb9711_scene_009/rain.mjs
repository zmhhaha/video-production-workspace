import {seed,gate,R,mix,pixels} from './poses.mjs';
// The emitter occupies only a short segment of the low western arc.
function lip(x){return x<153?96+(x-153)*.18:101-5*((189-x)/36)**1.45}
function trajectory(i){
  const tin=i%5===0||i%5===2;
  const start=33+Math.floor(i*.94)+(i?Math.floor(seed(i*93)*2):0);
  const x=tin?155.4+8.2*seed(32*i+7):169.1+12.9*seed(32*i+7);
  // The inner curve takes the small background spray. Only the three larger
  // drops in track.mjs reach the near strip beyond the chalk at this stage.
  const y=tin?138.2+4.5*seed(i*37+1):157.45+1.48*seed(i*37+1)+.07*(x-174);
  const a=x-5.3-2.6*seed(i+422),b=lip(a);
  const flight=(tin?23:28)+Math.floor(6*seed(i*5+9));
  return {i,tin,x,y,a,b,start,land:start+flight+4};
}
const drops=Array.from({length:183},(_,i)=>trajectory(i));
function showerLight(c,f){
  const {r}=pixels(c);
  const length=R(61*gate(f,39,72));
  for(let i=0;i<length;i++){
    const l=149+i*.128+(i>44?9:0),w=i>44?14:24;
    r(l,i+98,w,1,'#156bb81e');r(l+3,i+98,w-5,1,'#135bad19');
    r(l+6,i+98,2,1,'#2fcbf425');
  }
}
function smallSplash(c,x,y,n,i){
  const {r,oval,line}=pixels(c);
  const q=Math.sin(Math.PI*n/7),u=n/7;
  if(n<5){oval(x,y,3+5*u,1,'#69c4e5');r(x-4,y-1,8,1,'#ecffff')}
  for(let d of [-1,1]){
    const a=x+d*(2+6*u),b=y-q*(5+2*seed(i*d));
    if(n<4)line(x+d,y-1,a,b,2,'#9af7ff');
    r(a,b,2,2,'#ffffff');if(n>1&&n<6)r(a+3*d,b-3,1,2,'#a5ffff');
  }
}
export function rain(c,f){
  if(f<33)return;
  showerLight(c,f);
  c.save();c.scale(.25,.25);
  const {r,oval,line}=pixels(c);
  for(const {x,y,land,tin} of drops){
    if(f<land)continue;
    const w=R(1+3*gate(f,land,land+6));
    oval(4*x,4*y,w,1,tin?'#325c7893':'#672840be');
  }
  for(const {x,y,a,b,start,land,i} of drops){
    if(f<start||f>=land+7)continue;
    if(f>=land){smallSplash(c,x*4,y*4,f-land,i);continue}
    const n=f-start;
    if(n<4){
      const X=R(4*a),Y=R(4*b);
      r(X-1,Y-2,3,n+4,'#1969c3');r(X,Y-1,1,n+3,'#89ffff');
      oval(X,Y+n,1+R(n*.5),n+1,'#1867bd');oval(X,Y+n,1,n,'#75e9ff');r(X,Y+n+1,1,1,'#fffce7');
      continue;
    }
    const t=(n-4)/(land-start-4),s=t*(.27+.73*t);
    const X=R(4*mix(a,x,s)),Y=R(4*mix(b+2.5,y,s));
    const L=R(3+t*(10+seed(i)*12)),U=R(L*(x-a)/(y-b));
    line(X-U-1,Y-L,X-1,Y-2,3,'#2161aeaf');
    line(X-U,Y-L,X,Y,2,'#62deff');line(X-U,Y-L,X,Y-3,1,'#f4ffff');
    if(t<.42||i%4===0){oval(X,Y,2,3,'#186ab9');oval(X,Y,1,2,'#5ee4fd');r(X,Y-2,1,2,'#ffffff')}
    else r(X,Y-3,2,3,'#efffff');
  }
  c.restore();
}
