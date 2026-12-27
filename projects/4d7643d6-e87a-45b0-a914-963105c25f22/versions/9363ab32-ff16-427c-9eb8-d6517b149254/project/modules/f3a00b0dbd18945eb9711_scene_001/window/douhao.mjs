// A single ink comma with eyes in the head and a separate flexible tail.
export function draw(ctx,frame,options={}) {
  const c=ctx,R=Math.round,{x=270,y=64,look=-1,down=.35,blink=0,curl=0,lift=0}=options;
  c.save();if(!options.unit)c.scale(4,4);c.translate(R(x),R(y));
  const outline='#24152e',ink='#33203f',violet='#513054',blue='#536597',teal='#94eef0',white='#fffdf0';
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
  function batch(col,a){for(let i=0;i<a.length;i+=4)r(a[i],a[i+1],a[i+2],a[i+3],col)}
  function ball(x,y,a,b,col){for(let j=-b;j<=b;j++){const d=R(a*Math.sqrt(1-(j/(b+.15))**2));r(x-d,y+j,d*2+1,1,col)}}
  // Hook sweeps left to a thin ink tip.
  for(let j=0;j<19;j++){
    const q=j/18, edge=R(14-16*q*q+curl*q*q),w=R(11*(1-q*q)+1);
    r(edge-w,7+j,w+2,1,outline);if(w>2)r(edge-w+2,7+j,w-1,1,ink);if(w>4)r(edge-1,7+j,2,1,blue);
    if(j>4&&j<15)r(edge+1,7+j,1,1,'#88e3e6');
  }
  ball(0,0,15,14,outline);ball(0,-1,14,13,ink);ball(-1,-4,12,9,violet);
  batch(blue,[-11,-9,5,2,-8,-11,14,2,-6,-13,10,2,5,-11,4,2,9,-9,2,2,11,-7,2,4,13,-4,1,6]);
  batch(teal,[-8,-11,4,1,-5,-13,8,1,3,-12,4,1,7,-10,2,1,11,-6,1,2,13,-4,1,5,12,3,1,3,11,7,1,2]);
  batch(white,[-6,-12,4,2,-8,-10,2,1,0,-11,2,1]);
  function eye(ex,wide){
    const h=R(5*(1-blink));
    if(h<2){r(ex-3,3,7,1,'#eccdda');return}
    ball(ex,5-h,wide?5:4,h,white);
    const u=ex+R(look*2),v=5-h+R(down*2);
    ball(u,v,2,Math.min(h-1,3),outline);r(u-1,v-1,2,2,white);r(u,v+2,1,1,'#68abc7');
  }
  eye(-8,false);eye(2,true);
  batch('#e88783',[-12,6,3,1,7,6,4,2]);r(-5,8,3,1,'#fab48d');if(lift>.4)r(-5,7,3,1,'#f58b87');
  for(const d of [-1,1]){
    const hx=d*(15+R(2*lift)),hy=9-R((d<0?6:3)*lift);
    r(d===1?11:-16,hy-1,6,3,outline);ball(hx,hy,3,3,outline);ball(hx,hy,2,2,violet);r(hx-1,hy-2,3,1,teal);r(hx-2,hy+1,2,1,blue);r(hx+d*3,hy-1,1,2,blue);
  }
  c.restore();
}
