export const R=Math.round,mix=(a,b,v)=>a+(b-a)*v;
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
  return {r,patch,oval,line};
}
export function seed(i){let n=Math.imul(0x45d9f3b,i^0x3b96556);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296}
export function stroke(c,points,a,b,col,dx=0,dy=0){
  const {oval}=pixels(c);
  for(let i=0;i<=52;i++){
    const t=i/52,u=mix(a,b,t);
    const at=k=>cubic(points[k],points[k+2],points[k+4],points[k+6],t);
    oval(at(0)+dx,at(1)+dy,u,u,col);
  }
}

// The finial stays at 28. The drop has one downward impulse, then holds.
export function action(f){
  const slip=gate(f,28,35),squeeze=gate(f,115,123);
  const flex=gate(f,28,36)+.12*gate(f,32,36)*(1-gate(f,36,42));
  const fall=gate(f,65,77);
  const grip=gate(f,112,118);
  const [dx,dy]=key(f,[[0,0,0],[119,0,0],[130,2,-26],[135,2,-24]]);
  return {slip,flex,squeeze,fall,grip,dx:R(dx*4)/4,dy:R(dy*4)/4};
}
