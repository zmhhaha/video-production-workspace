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

// At rest the single tip lies in the unmarked margin above 一. Measure that
// location in the paper's own coordinates, relative to the first ruled cell.
// Use the settled tip only. Its little spring motion must never drag the paper.
const answerPage=[166,141,1.9,3.1];
const insertRise=9;
function registeredPage(reply,tilt){
  if(reply)return answerPage;
  const [x,y,s,t]=answerPage;
  const offsetX=R(59*Math.cos(1.12)+9.5*Math.sin(1.12))-.5;
  const offsetY=R(59*Math.sin(1.12)-9.5*Math.cos(1.12))+27;
  const paperU=(162+offsetX-x)/s,paperV=(58+offsetY-y)/t;
  const firstX=160+offsetX-1.75*paperU;
  const firstY=88-insertRise+offsetY-2.9*paperV;
  return [mix(106,firstX,tilt),mix(155,firstY,tilt),1.75,mix(2.25,2.9,tilt)];
}

// The entry field is the old desk elevation. The cut on the answer looks more steeply down the page.
export function pose(f){
  const reply=f>=114,turn=gate(f,25,55),tilt=gate(f,28,63),carry=gate(f,130,154);
  const press=gate(f,46,59),effort=gate(f,47,57)*(1-gate(f,57,66));
  const angle=turn*1.12+carry*.28;
  // Clear the top of the inscription, turn outside its left margin and only then dip.
  const [x,y]=reply?key(f,[[114,162,58],[129,162,58],[144,133,54],[146,133,57],[155,138,77]]):key(f,[[0,136,108],[12,136,108],[24,140,105],[47,160,87],[55,160,89],[64,160,88]]);
  const rise=reply?0:insertRise*tilt;
  const u=R(4*x)/4,v=R(4*(y-rise))/4,ca=Math.cos(angle),sa=Math.sin(angle);
  // In the rod's rest coordinates the wrist is (134,132). All four contacts follow this map.
  const project=(a,b)=>[u+(a-134)*ca-(b-132)*sa,v+(a-134)*sa+(b-132)*ca];
  const [cx,cy]=project(193,122.5).map(R);
  const palm=(a,b,sign)=>{
    const q=project(a,b),d=9-2*press-effort*.65;
    return [R(mix(q[0],cx+d*sign,turn)),R(mix(q[1],cy,turn))];
  };
  const left=palm(190,128,-1),right=palm(196,117,1);
  const [hx,hy,lean]=key(f,[[0,238,96,1],[7,238,96,1],[18,236,93,0],[31,240,88,-2],[40,242,93,-2],[49,238,104,1],[57,227,114,2],[66,232,108,1],[76,233,107,1],[86,233,107,1],[98,235,111,2],[106,234,110,2],[113,234,110,2]]);
  const [look,up,turnFace,lid]=key(f,[[0,-.94,-.35,-3,.12],[16,-.94,-.35,-3,.08],[22,-1,.94,-4,0],[41,-1,.94,-4,0],[46,-.95,-.7,-3,.13],[52,-.9,-.65,-3,.64],[58,-.9,-.65,-3,1],[62,-.9,-.65,-3,.95],[68,-1,-.92,-4,.15],[74,-1,-.95,-4,.04],[84,-1,-1,-4,.06],[96,-.92,-1,-3,0],[110,-.94,-1,-3,.03],[116,-1,.76,-4,.04],[127,-1,.76,-4,.04],[134,-.92,-1,-3,.12],[153,-.89,-1,-3,.02]]);
  const [ax,ay]=key(f,[[114,41,-27],[126,41,-29],[134,42,-30],[146,44,-35],[155,43,-46]]);
  const head=reply?[cx+R(ax),cy+R(ay)]:[R(hx),R(hy-rise)];
  const spirit={x:head[0],y:head[1],lean:reply?R(1+carry):R(lean),turn:R(turnFace),look,up,lid,alarm:.43*gate(f,81,91)*(1-gate(f,98,109)),a:left,b:right};
  const page=registeredPage(reply,tilt);
  // Keep the whole first line just below the tip in the side view, including its end stop.
  const lens=reply?key(f,[[114,56,34,1104],[128,56,34,1104],[155,404,223,808]]):key(f,[[0,96,56,1088],[4,96,56,1088],[23,73,79,1016],[60,410,262,811],[80,425,280,778],[113,425,280,778]]);
  return {f,u,v,turn,angle,project,tilt,reply,press,effort,carry,spirit,cx,cy,page,lens,fall:1};
}
