export const R=Math.round,mix=(a,b,t)=>a+(b-a)*t;
export function gate(f,a,b){const t=Math.max(0,Math.min(1,(f-a)/(b-a)));return t*t*(3-2*t)}
export function seed(i){let n=Math.imul(0x45d9f3b,i^0x3b96556);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296}
export function pixels(c){
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
  function patch(col,...a){for(let i=0;i<a.length;i+=4)r(a[i],a[i+1],a[i+2],a[i+3],col)}
  function oval(x,y,a,b,col){
    a=R(a);b=R(b);x=R(x);y=R(y);if(a<0||b<0)return;
    for(let j=-b;j<=b;j++){const w=R(a*Math.sqrt(1-(j/(b+.23))**2));r(x-w,y+j,2*w+1,1,col)}
  }
  function line(x,y,u,v,d,col){
    const n=Math.max(1,R(Math.max(Math.abs(u-x),Math.abs(v-y))));
    for(let j=0;j<=n;j++)r(mix(x,u,j/n),mix(y,v,j/n),d,d,col);
  }
  return {r,patch,oval,line};
}
// The shower continues on the dispersed lens clock. Local contacts are drawn separately.
export function veil(c,g,ground=false){
  const {r}=pixels(c);
  for(let i=0;i<(ground?172:146);i++){
    const k=901+23*i,v=seed(k+2),speed=5+v*8;
    const y=(seed(k+4)*311+speed*(g-3156))%311-48;
    const x=seed(k)*(ground?487:348)-18+.036*(150-y);
    const h=R(3+v*10);
    if(ground&&x>90&&x<229&&y>46&&y<150&&v>.36)continue;
    const col=i%3===0?'#70cdff69':'#d0faff74';
    r(x,y-h,1,h,col);r(x,y,1,1,v>.66?'#f8ffffdb':'#c9faff9c');
    if(v>.88)r(x+1,y-h-2,1,5,'#a4e6ff4c');
  }
}
// Tip, white contact root and the two sprays all refer to one point and one frame.
export function strike(c,x,y,t,s,k){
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
