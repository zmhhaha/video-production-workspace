// The ink spirit. Coordinates at palm size, half-steps in the close drawings.
export function draw(ctx,frame,options={}){
  const c=ctx,f=frame.local_frame??414;
  const {x=640,y=302,z=10,tilt=0,left=[-23,-2,1,0,0],right=[23,-2,1,0,0],look=0,down=0,question=0,listen=0,flash=0,bend=0,catchTail=0,shrug=0}=options;
  const R=Math.round,S=Math.sin,PI=Math.PI,mix=(a,b,q)=>a+(b-a)*q;
  const black='#17162c',blue='#405479',ice='#a0dbe0',rim='#ffeeba',light='#fff4c1',deep='#100f24';
  const unit=z>1.7?.5:1, Q=a=>R(a/unit)*unit;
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
  const pulse=(a,b)=>S(PI*Math.max(0,Math.min(1,(f-a)/(b-a))));
  const shut=Math.max(...[21,70,107,163,183,235,279,300,334,378,392].map(t=>Math.max(0,1-Math.abs(f-t)/2)));
  const caught=f>=381&&f<393,wide=flash+.65*Number(caught);
  const still=f>=381&&f<394||f>=410;
  const swing=still?0:1.65*S((1000+f)*.19-4);
  // One continuous tapered stroke. The free end folds back after the double take.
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
  function arm(side,[u,v,fan,point,cup]){
    const a=side*(16+2*fan+5*cup),b=Q(v*.55+4+fan*4+3*cup);
    for(const [w,k,dy] of [[6,rim,0],[4.6,black,0],[2.6,'#343553',0],[1,'#7289ab',-1]]){line(11.5*side,4+dy,a,b+dy,w,k);line(a,b+dy,u,v+dy,w,k)}
  }
  function palm(side,[u,v,fan,point,cup],outline){
    c.save();c.translate(Q(u),Q(v));c.scale(side,1);
    const fingers=[];
    if(fan>.1){fingers.push([1,-.5,6*fan,-3.2*fan],[1,.5,6*fan,.25*fan],[-1,0,-1.2,-4.4*fan])}
    if(point>.1)fingers.push([1,0,7*point,-1*point]);
    if(cup>.1)fingers.push([-.55,-1,-1.6,-6*cup],[1,-1,1.5,-5.5*cup],[1,.5,3.1,-3.25*cup],[-1,1,-3*cup,-1]);
    for(const [w,k] of (outline?[[4.5,rim]]:[[3.45,black],[1.7,blue]])){
      for(const p of fingers)line(...p,w,k);
      oval(0,0,w-.33,w-.65,k)
    }
    if(outline){c.restore();return}
    oval(0,0,2.55,2.55,'#2c3051');r(-2,-2,3.5,1.5,'#5e7d9f');r(-1.5,-2,2,.8,ice);
    if(fan>.4){r(1,.5,1.5,1,black);r(3,-2.5,2,1,ice);r(-1.8,-4,1.5,1,ice)}
    if(cup>.5){line(-1,-4,-1.5,-5.8,.9,ice);r(1,-5.6,1,2,ice);r(-2,.3,1.5,1.5,blue)}
    if(point>.5)line(1,-1,5*point,-1.5,1,ice);c.restore()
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
    const a=Q(5.15*s+2.1*look),b=Q(-1+down*1.7+1.8*bend);
    const bw=3.4+.35*wide,h=Q((4+.72*wide-.42*listen)*(1-shut));
    const furrow=1.4*bend-1.1*shrug;
    const brow=Q(b-6.6-.85*wide-s*(.88*question+.92*listen)-.6*shrug-.45*pulse(189,216));
    const bx=a+2*s;
    line(bx,brow+.55-furrow*.65,a,brow,1.18,'#ffe6a2');line(a,brow,a-2.2*s,brow+.2+furrow*.88,1.12,'#ffcd76');
    const cx=a+2.1*s,cy=Q(b+5.45);
    oval(cx,cy,2.9,1.1,'#983c60');r(cx-2.3,cy-.8,4.7,1.25,'#f87772');r(cx-1.6,cy-.85,1.3,.65,'#ffbf8f');
    if(shrug>.25||bend>.5){r(cx+1.2,cy-.6,.7,1.4,'#ffb67f');r(cx-.4,cy,.65,1.05,'#ffc184')}
    if(h<=1||shrug>.6&&s>0&&f>=400&&f<=405){
      line(a-2.7,b+.5,a,b-1.3,1.35,light);line(a,b-1.3,a+2.7,b+.5,1.35,light);return
    }
    oval(a,b,bw,h,'#fff8ce');oval(a,b-.4,bw-.42,h-.51,'#ffffff');
    const px=Q(a+1.26*look),py=Q(b+(h-2.17)*down);
    oval(px,py,1.87,Math.min(h-.55,2.68),deep);
    r(px-1.05,py+1,2.55,1.5,'#245783');r(px-.36,py+1.8,1.5,.65,'#61cad9');
    r(px+.2,py-2,1.5,1.52,'#fffefa');r(px-1.15,py+.42,.75,.75,'#fff6b2');
    if(flash>.25){const d=2.43*flash;r(px-d,py-.5,d*2,.85,'#ffc342');r(px-.5,py-d,.85,d*2,'#ffcf4e');r(px-1,py-1,2,2,'#fffce0')}
  }
  // Small shapes follow phrase accents. Holds have a closed mouth.
  function mouth(){
    let m=0;
    for(const [a,b] of [[7,16],[17,26],[34,43],[43,51],[52,61],[62,70],[82,91],[92,101],[102,110],[110,118],[119,128],[128,135],[136,144],[145,157],[176,185],[185,194],[194,202],[202,211],[211,219],[219,229],[248,255],[255,263],[263,274],[289,297],[298,306],[307,313],[313,321],[325,332],[332,340],[341,349],[350,357],[358,366],[367,374],[380,388],[394,399],[399,405],[405,413]])m=Math.max(m,pulse(a,b));
    const a=Q(2*look),v=Q(5.7+down*1.62+bend);
    if(caught||bend>.52||listen>.55||f>=289&&f<306||flash>.55){
      const h=Q(1.08+1.15*m+.6*wide);oval(a,v,1.44+.36*wide,h,'#ffb184');oval(a,v,1,h-.68,'#57243d');r(a-.55,v+h-.8,1,.5,'#ff726d');return
    }
    if(m<.22&&shrug<.2){
      line(a-3,v-.5,a-1.5,v+.65,1.08,light);r(a-1.5,v,3.5,1,'#ff997b');line(a+1.5,v+.65,a+3,v-.5,1.08,light);return
    }
    const w=Q(2.6+1.1*shrug+.68*m),h=Q(1+2.4*m+shrug);
    r(a-w,v-1,2*w,h,'#f47971');r(a-w+.86,v,2*w-1.7,h,'#d6465c');r(a-w+.55,v-.6,2*w-1.1,h-.73,'#6c253f');
    r(a-w,v-1,2*w,1,light);r(a-1.55,v+h-1.7,3.4,1.25,'#ff8982');
    if(shrug>.3)r(a+w-.45,v-1.74,1,1.55,light)
  }
  c.save();c.translate(R(x*2)/2,R(y*2)/2);c.scale(z,z);
  // Paint the rim behind the silhouette. Black runs through the base of the
  // tail and into both wrists even at the extremes of the listening pose.
  c.save();c.rotate(tilt);oval(0,0,16,15,rim);palm(-1,left,true);palm(1,right,true);c.restore();
  c.save();c.rotate(tilt*.25);tail();c.restore();
  c.rotate(tilt);arm(-1,left);arm(1,right);head();eye(-1);eye(1);mouth();palm(-1,left,false);palm(1,right,false);
  function accent(side,amount,color){
    if(amount<.05)return;
    for(let i=0;i<2;i++){const x=side*(16+i*2),y=-13+4*i;line(x,y,x+side*amount*(4+i),y-amount*(4-i*3),1.55,'#cb6f38');line(x,y-.6,x+side*amount*(4+i),y-.6-amount*(4-i*3),.94,color)}
  }
  accent(1,pulse(246,259),'#fff997');accent(1,pulse(306,317),'#fff686');accent(-1,pulse(380,389),'#ffe36b');
  c.restore()
}
