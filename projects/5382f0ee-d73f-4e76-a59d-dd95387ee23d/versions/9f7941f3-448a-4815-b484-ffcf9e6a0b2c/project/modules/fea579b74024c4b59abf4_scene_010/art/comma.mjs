// Inherit the shrug from compare_feet cel 414. In this passage the spirit listens.
export function draw(ctx,frame,options={}){
  const c=ctx,f=frame.local_frame??0;
  const {x=640,y=302,z=10,tilt=0,left=[-23,-2,1,0,0],right=[23,-2,1,0,0],look=0,down=0,catchTail=0,shrug=0}=options;
  const R=Math.round,S=Math.sin,PI=Math.PI,mix=(a,b,q)=>a+(b-a)*q;
  const black='#17162c',blue='#405479',ice='#a0dbe0',rim='#ffeeba',light='#fff4c1',deep='#100f24';
  const unit=z>1.7?.5:1,Q=a=>R(a/unit)*unit;
  function r(a,b,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(Q(a),Q(b),Math.max(unit,Q(w)),Math.max(unit,Q(h)))}
  function oval(x,y,w,h,k){
    c.beginPath();
    for(let j=-h;j<=h;j+=unit){let d=Q(w*Math.sqrt(Math.max(0,1-(j/(h+.14))**2)));c.rect(Q(x-d),Q(y+j),2*d+unit,unit)}
    c.fillStyle=k;c.fill()
  }
  function line(x,y,u,v,w,k){
    const n=Math.max(1,Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v))/unit));
    for(let j=0;j<=n;j++)r(mix(x,u,j/n)-w/2,mix(y,v,j/n)-w/2,w,w,k)
  }
  const shut=Math.max(...[10,56,93,148,208,263].map(t=>Math.max(0,1-Math.abs(f-t)/2)));
  const swing=1.65*S((1415+f)*.19-4)*(1-catchTail);
  function tail(){
    const p0=[4,7],p1=[13+2*catchTail,14+7*catchTail],p2=[8-7*catchTail+swing,24+5*catchTail],p3=[-7-5*catchTail+swing,26-6*catchTail];
    for(const [dk,ox,oy,col] of [[.85,0,0,rim],[0,0,0,black],[-.96,.15,0,'#364a70'],[-1.45,0,-.5,'#262742'],[-2.7,-1,-1,'#1b192f']]){
      for(let j=0;j<=46;j++){let a=j/46,b=1-a,d=7-6*a**1.55+dk;
        if(d<.4)continue;
        const v=i=>p0[i]*b**3+3*p1[i]*b*b*a+3*p2[i]*b*a*a+p3[i]*a**3;
        oval(v(0)+ox,v(1)+oy,d,d,col)
      }
    }
    line(11,15+2*catchTail,10,17+2*catchTail,1,'#7d9ab3');
    if(catchTail>.65)r(-10,22,2,1,'#85a3b9')
  }
  function arm(side,[u,v,fan]){
    const a=side*(16+2*fan),b=Q(v*.55+4+fan*4);
    for(const [w,k,dy] of [[6,rim,0],[4.6,black,0],[2.6,'#343553',0],[1,'#7289ab',-1]]){line(11.5*side,4+dy,a,b+dy,w,k);line(a,b+dy,u,v+dy,w,k)}
  }
  function palm(side,[u,v,fan],outline){
    c.save();c.translate(Q(u),Q(v));c.scale(side,1);
    const fingers=[];
    if(fan>.1)fingers.push([1,-.5,6*fan,-3.2*fan],[1,.5,6*fan,.25*fan],[-1,0,-1.2,-4.4*fan]);
    for(const [w,k] of (outline?[[4.5,rim]]:[[3.45,black],[1.7,blue]])){
      for(const p of fingers)line(...p,w,k);
      oval(0,0,w-.33,w-.65,k)
    }
    if(outline){c.restore();return}
    oval(0,0,2.55,2.55,'#2c3051');r(-2,-2,3.5,1.5,'#5e7d9f');r(-1.5,-2,2,.8,ice);
    if(fan>.4){r(1,.5,1.5,1,black);r(3,-2.5,2,1,ice);r(-1.8,-4,1.5,1,ice)}c.restore()
  }
  function head(){
    oval(0,0,15,14,black);oval(0,0,14,13,'#344465');oval(0,1,13,12,'#211f36');oval(-1,0,12,11,'#18182d');
    r(-12,-8,3,3,blue);r(-10,-10,5,2,'#5c749a');r(-8,-11,5,2,ice);r(-6,-11,3,1,'#ffffde');r(-11,-8,2,1,light);
    r(9,-9,2,2,'#82a8bf');r(12,-5,1,3,ice);r(10,8,2,2,blue);r(6,11,4,1,'#65517b');
    if(z>1.7){
      r(-7,-12,5,1,'#6687a8');r(-12,-5,1.5,2,'#4d6b91');r(-13,-2,1,5,'#405a80');r(-11,6,1,1.5,'#617492');
      r(5,-12,2,.7,'#7997ab');r(11,-7,1,1.5,'#dceac8');r(13,-3,1,3,'#6f95ae');r(11,4,1.5,2,'#3b5178');
      r(8,9,1.5,1,'#7493ab');r(3,11,.7,1,'#76547a');r(-8,9,2,1,'#3b4768')
    }
  }
  function eye(s){
    const a=Q(5.15*s+2.1*look),b=Q(-1+down*1.7);
    const bw=3.4,h=Q(4*(1-shut));
    const furrow=-1.1*shrug,brow=Q(b-6.6-.6*shrug);
    const bx=a+2*s;
    line(bx,brow+.55-furrow*.65,a,brow,1.18,'#ffe6a2');line(a,brow,a-2.2*s,brow+.2+furrow*.88,1.12,'#ffcd76');
    const cx=a+2.1*s,cy=Q(b+5.45);
    oval(cx,cy,2.9,1.1,'#983c60');r(cx-2.3,cy-.8,4.7,1.25,'#f87772');r(cx-1.6,cy-.85,1.3,.65,'#ffbf8f');
    if(shrug>.25){r(cx+1.2,cy-.6,.7,1.4,'#ffb67f');r(cx-.4,cy,.65,1.05,'#ffc184')}
    if(h<=1){line(a-2.7,b+.5,a,b-1.3,1.35,light);line(a,b-1.3,a+2.7,b+.5,1.35,light);return}
    oval(a,b,bw,h,'#fff8ce');oval(a,b-.4,bw-.42,h-.51,'#ffffff');
    const px=Q(a+1.26*look),py=Q(b+(h-2.17)*down);
    oval(px,py,1.87,Math.min(h-.55,2.68),deep);
    r(px-1.05,py+1,2.55,1.5,'#245783');r(px-.36,py+1.8,1.5,.65,'#61cad9');
    r(px+.2,py-2,1.5,1.52,'#fffefa');r(px-1.15,py+.42,.75,.75,'#fff6b2')
  }
  function mouth(){
    const a=Q(2*look),v=Q(5.7+down*1.62);
    if(shrug<.2){line(a-3,v-.5,a-1.5,v+.65,1.08,light);r(a-1.5,v,3.5,1,'#ff997b');line(a+1.5,v+.65,a+3,v-.5,1.08,light);return}
    const w=Q(2.6+1.1*shrug),h=Q(1+shrug);
    r(a-w,v-1,2*w,h,'#f47971');r(a-w+.86,v,2*w-1.7,h,'#d6465c');r(a-w+.55,v-.6,2*w-1.1,h-.73,'#6c253f');
    r(a-w,v-1,2*w,1,light);r(a-1.55,v+h-1.7,3.4,1.25,'#ff8982');if(shrug>.3)r(a+w-.45,v-1.74,1,1.55,light)
  }
  c.save();c.translate(R(x*2)/2,R(y*2)/2);c.scale(z,z);
  c.save();c.rotate(tilt);oval(0,0,16,15,rim);palm(-1,left,true);palm(1,right,true);c.restore();
  c.save();c.rotate(tilt*.25);tail();c.restore();
  c.rotate(tilt);arm(-1,left);arm(1,right);head();eye(-1);eye(1);mouth();palm(-1,left,false);palm(1,right,false);c.restore()
}
