export const R=Math.round,snap=x=>R(x*8)/8,mix=(a,b,v)=>a+(b-a)*v;
export function gate(f,a,b){const v=Math.max(0,Math.min(1,(f-a)/(b-a)));return v*v*(3-2*v)}
export function key(f,list){
  for(let i=1;i<list.length;i++){
    const a=list[i-1],b=list[i];
    if(f<=b[0])return a.slice(1).map((v,j)=>mix(v,b[j+1],gate(f,a[0],b[0])));
  }
  return list.at(-1).slice(1);
}
export function cubic(a,b,d,e,t){const s=1-t;return s*s*s*a+3*s*s*t*b+3*s*t*t*d+t*t*t*e}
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
  function cord(a,b,m,thick,col,dy=0){
    for(let j=0;j<=30;j++){
      const t=j/30,s=1-t;
      oval(s*s*a[0]+2*t*s*m[0]+t*t*b[0],s*s*a[1]+2*t*s*m[1]+t*t*b[1]+dy,thick,thick,col);
    }
  }
  return {r,patch,oval,line,cord};
}
export function seed(i){let n=Math.imul(0x45d9f3b,i^0x3b96556);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296}

// Smooth centreline, stepped contour. Each pass shares the same attachment points.
export function stroke(c,points,a,b,col,dx=0,dy=0){
  const {oval}=pixels(c);
  for(let i=0;i<=52;i++){
    const t=i/52,u=mix(a,b,t);
    const at=k=>cubic(points[k],points[k+2],points[k+4],points[k+6],t);
    oval(at(0)+dx,at(1)+dy,u,u,col);
  }
}
