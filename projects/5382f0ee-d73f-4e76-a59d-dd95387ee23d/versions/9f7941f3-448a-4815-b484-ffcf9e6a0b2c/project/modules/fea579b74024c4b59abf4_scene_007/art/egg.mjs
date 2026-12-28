// Distant egg_sizzle cel. No later camera revisits the insert.
export function draw(ctx,frame,options={}){
  const c=ctx,o=options,R=Math.round;c.save();if(!o.stage){c.translate(640,360);c.scale(42,42)}
  function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
  function oval(x,y,w,h,k){h=R(h);for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.25))**2));r(x-a,y+i,2*a+1,1,k)}}
  const milk='#fffeed',white='#fffffa';
  oval(0,0,10,4,'#a45538');oval(-6,0,5,3,'#ffe3a3');oval(0,-1,9,4,milk);oval(6,0,4,2,white);oval(0,0,4,2,'#f28320');oval(0,-1,4,2,'#ffbb1c');oval(1,-2,3,2,'#ffda26');r(1,-3,2,1,white);r(-6,2,4,1,'#ffce76');c.restore()
}
