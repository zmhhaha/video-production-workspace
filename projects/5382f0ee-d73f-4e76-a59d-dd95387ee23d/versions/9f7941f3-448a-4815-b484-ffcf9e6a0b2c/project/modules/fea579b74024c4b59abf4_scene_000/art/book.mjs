// A single hinge, defined by its near end and an axis in table space.
export function draw(ctx,frame,options={}) {
  const c=ctx,o=options; c.save();if(!o.stage)c.scale(4,4);
  const [x,y,dx,dy,bx,by,lift]=o.plane||[100,114,124,-24,54,45,62];
  const a=(o.turn??1)*Math.PI, curl=o.curl||0, k=o.unit||1;
  const p=(s,t,h=0)=>[x+dx*t+bx*s,y+dy*t+by*s-h];
  const leaf=(s,t,h=0)=>[x+dx*t+bx*s*Math.cos(a),y+dy*t+s*(by*Math.cos(a)-lift*Math.sin(a))-h];
  function poly(points,color,line,w){c.beginPath();for(let v of points)c.lineTo(...v);c.closePath();c.fillStyle=color;c.fill();if(line){c.strokeStyle=line;c.lineWidth=w*k;c.stroke()}}
  function seg(v,u,col,w){c.strokeStyle=col;c.lineWidth=w*k;c.beginPath();c.moveTo(...v);c.lineTo(...u);c.stroke()}
  function panel(fn,col,h,border,w){poly([fn(0,0,h),fn(0,1,h),fn(1,1,h),fn(1,0,h)],col,border,w)}
  const D='#472438',teal='#2d7377',paper='#fff6d5';
  function grid(fn){
    for(let i=0;i<=14;i++){let v=.086+i*.059;seg(fn(v,.078),fn(v,.922),'#d6ae895e',.57)}
    for(let i=0;i<=16;i++){let v=.078+i*.05275;seg(fn(.086,v),fn(.912,v),'#d8ab8866',.5)}
    seg(fn(.08,.94),fn(.92,.94),'#db918080',.85)
  }
  panel(p,'#69314660',-8*k,'#69314629',5);panel(p,teal,-5*k,D,3);panel(p,'#d59059',-3*k,D,1.4);panel(p,'#edc081',-1.6*k,'#fff0b3',1);panel(p,paper,0,'#fffdd9',1);grid(p);
  poly([p(.83,0),p(1,0),p(1,.108)],'#e0b77a');poly([p(.83,0),p(1,.108),p(.84,.097)],'#f9dfab','#e1ba84',.62);
  // The cover shows its ivory reverse as it passes edge-on.
  if(by*Math.cos(a)-lift*Math.sin(a)-dy*bx*Math.cos(a)/dx<0){let flat=(s,t,h)=>p(-s,t,h);if(a>3.02)panel(flat,'#71333c65',-4*k,D,1);panel(leaf,teal,-1*k,D,2.4);panel(leaf,'#fff0c7',0,'#ffe7a9',1);grid(leaf);
    poly([leaf(.24,0),leaf(.04,0),leaf(.04,1),leaf(.24,1)],'#edcb8f55');
  }else{
    panel(leaf,'#245364',0,D,2.6);panel(leaf,'#33868a',1*k,'#8bdaba',1);
    poly([leaf(.06,0,k),leaf(.06,1,k),leaf(.14,1,k),leaf(.14,0,k)],'#205164');
    poly([leaf(.26,.55,k),leaf(.26,.91,k),leaf(.69,.91,k),leaf(.69,.55,k)],'#ffe7a0','#643346',.85);
    seg(leaf(.9,.07,k),leaf(.9,.92,k),'#97d6a5',.85);seg(leaf(.17,.06,k),leaf(.17,.94,k),'#cfdd9d',.84);
    for(let t of [.09,.29,.49,.69,.89])seg(leaf(.05,t,k),leaf(.17,t,k),'#ffdb81',1.2);
    poly([leaf(.74,0,k),leaf(1,.13,k),leaf(1,0,k)],'#ffd17a')
  }
  if(a>1.55){
    seg(p(0,0),p(0,1),'#b4745f',1.3);seg(p(.025,0),p(.025,1),'#e5be82',1.7);
    if(curl>0)poly([p(.03,0),p(.19,0,curl),p(.48,0),p(.52,.72),p(.2,.8,curl*.3),p(.03,.84)],'#fff9dbb8')
  }
  poly([p(-.05,0),p(.035,0),p(.07,-.13),p(.025,-.105),p(-.01,-.14)],'#ad3742');seg(p(-.014,0),p(.02,-.08),'#ff7f45',1);c.restore()
}
