export const R=Math.round,mix=(a,b,t)=>a+(b-a)*t;
export function gate(f,a,b){const t=Math.max(0,Math.min(1,(f-a)/(b-a)));return t*t*(3-2*t)}
export function seed(i){let n=Math.imul(0x45d9f3b,i^0x3b96556);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296}
export function key(f,keys){
  let a=keys[0];
  for(const b of keys.slice(1)){
    if(f<=b[0])return a.slice(1).map((v,i)=>mix(v,b[i+1],gate(f,a[0],b[0])));
    a=b;
  }
  return a.slice(1);
}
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
  // Rounded ends. Every colour pass shares the exact same elbow and wrist.
  function tube(points,w,col,dx=0,dy=0){
    for(let k=1;k<points.length;k++){
      const [x,y]=points[k-1],[u,v]=points[k],n=Math.ceil(Math.hypot(u-x,v-y))||1;
      for(let j=0;j<=n;j++)oval(mix(x,u,j/n)+dx,mix(y,v,j/n)+dy,w,w,col);
    }
  }
  return {r,patch,oval,line,tube};
}
// Each accent belongs to one hand and one of two neighbouring runs of zinc.
export const taps=[72,86,132,136,140,144,148,151,154,157,161,165];
