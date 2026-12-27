import {R,mix,gate,pixels} from './poses.mjs';
import {outside} from './window.mjs';
import {zinc,corner} from './zinc.mjs';

// Lip socket, break, school_scale target, then the oblique macro target.
export const falls=[
  {x:149,y:95,bud:80,free:101,reach:10.25,aim:157.5,hit:224,u:96,v:119,life:10},
  {x:165.5,y:98,bud:90,free:124,reach:8.25,aim:163.5,hit:247,u:222,v:108,life:6}
];
// One continuous outline from the belly seam down around the small lens.
// At release, close its top instead of masking the neck with a second disk.
function droplet(c,x,bottom,rad,stretch,light,neck=null){
  c.save();c.translate(R(x),R(bottom)-1);
  const {r}=pixels(c),h=R(rad*stretch),rx=R(rad);
  const stop=neck?neck.length+4:2*h;
  for(let i=0;i<=stop;i++){
    const v=(i-h)/(h+.27);
    let w=rad*Math.sqrt(Math.max(0,1-v*v));
    if(v>0)w*=1-Math.min(.63,Math.max(.08,(stretch-1)*1.65))*v;
    if(neck&&v>.32){
      const t=Math.min(1,(v-.32)/Math.max(.1,stop/h-1.32));
      const waist=rad*(.73-.68*neck.pinch);
      w=t<.52?mix(rad*.91,waist,gate(t,-.1,.52)):mix(waist,rad*1.22,gate(t,.53,1.2));
    }
    const l=Math.max(1,R(w));
    function span(a,b,col){a=Math.max(-l,R(a));b=Math.min(l,R(b));if(a<=b)r(a,-i,b-a+1,1,col)}
    span(-l,l,neck&&i>stop-3?'#137ed2':'#172f65');
    if(i===0||!neck&&i===stop)continue;
    span(-l+1,l-1,v<-.56?'#165ec0':'#1688dd');
    if(l<3)continue;
    span(-l+2,l-2,v<-.43?'#2682e5':v<.25?'#30baf9':'#29dffc');
    if(v>-.36&&v<.66)span(-l*.61,l-2,'#58eafa');
    if(v>-.08&&v<.5)span(-l*.48,l-3,'#98fbf7');
    if(v>-.6)span(l-3,l-2,'#b5ffff');
    if(v>-.75&&v<-.16)span(-l+2,-l+3,'#caffff');
    if(v>-.86&&v<-.68)span(-l*.62,l*.45,'#80faff');
    if(v>.06&&v<.49)span(l-5,l-3,'#ffffff');
    if(v>.4&&v<.62)span(l-6,l-4,'#fffde4');
    if(v<-.34&&v>-.53)span(-l+3,-l+4,'#ffffff');
  }
  if(light>0){const sx=R(rx*.43),sy=-R(h*1.43);r(sx,sy-light,1,light*2+1,'#fffde5');r(sx-light,sy,light*2+1,1,'#ffffff')}
  c.restore();
}
// Sample both shots from signed time to impact. The close lens separates
// the channels sideways and foreshortens the upper part of each trajectory.
function atDrop(d,f){
  const n=d.hit-f,p=Math.max(0,1-n/(d.hit-d.free));
  const x=mix(d.x,d.aim,p*(2-p)),y=mix(d.y+d.reach,142.26,p*(.92+.08*p));
  const gap=.58*n+22*(1-Math.exp(-n/21))+14.5*(1-Math.exp(-n/4.5));
  return {x,y,n,foot:d.v-gap};
}
function bud(c,f,d){
  if(f<=d.bud)return;
  const age=f-d.free,swelling=gate(f,d.bud,d.free-6),pull=gate(f,d.free-12,d.free);
  const rad=10.5*Math.sqrt(swelling);if(rad<1.5)return;
  const h=(d.reach-4.6)*swelling+4.6*pull;
  const {x,y}=atDrop(d,f);
  const wobble=age<0?0:.23*Math.exp(-age/6)*Math.cos(age*.48);
  const shine=R(Math.max(0,1-Math.abs(age+4)/6)*4);
  if(age<0){
    droplet(c,x*4,4*(d.y+h),rad,1,shine,{length:R(4*h),pinch:gate(age,-11,-.5)});
  }else{
    if(age<4){
      const {r}=pixels(c),l=5-age;
      for(let j=-2;j<l;j++){const w=R(1.24*(l-j));r(4*d.x-w,4*d.y+j,2*w+1,1,'#154d9e');r(4*d.x-w+1,4*d.y+j,w+1,1,'#60effb')}
    }
    droplet(c,x*4,4*y,rad,1.05+wobble,shine);
  }
}
export function edgePair(c,plate,f){
  const follow=gate(f,99,165),z=13+1.25*follow;
  const x=155-2*follow,y=107+17.5*follow;
  c.save();c.setTransform(z,0,0,z,R(640-x*z),R(360-y*z));
  outside(c,plate);c.scale(.25,.25);corner(c);
  for(const d of falls)bud(c,f,d);c.restore();
}
// White rims belong to the spray. Only a dark damp impression survives it.
function strike(c,d,age){
  const {r,oval}=pixels(c),t=Math.min(1,age/d.life);
  const grow=.24+.76*(1-(1-t)**3),size=R(33*grow);
  c.save();c.translate(d.u,d.v);
  for(let i=-size;i<=size;i++){
    const l=R((12+.9*Math.sin(i*.53)+.8*Math.cos(i*.23))*grow*Math.sqrt(1-(i/(size+.3))**2));
    const j=R(-.10*i+.68*Math.cos(i*.39+d.u));
    r(i,j-l,1,2*l+1,'#3d627e');
    if(l>1)r(i,j-l+1,1,2*l-1,'#5886a3');
    if(l>3)r(i,j-l+2,1,l+1,'#497590');
    if(l>6&&i<10)r(i,j+l-3,1,2,'#75a1ae');
  }
  if(t<1){
    const thrust=Math.sin(Math.PI*(.13+.87*t)),W=R(11+21*Math.sqrt(t)),H=R(33*thrust);
    oval(0,0,W,5,'#196caa');oval(0,-2,W-1,4,'#56dfee');
    // Curving jets drawn over one another with a common undercut.
    const rays=[[-1,.64],[-.53,.94],[-.12,.39],[.28,1.06],[.92,.69]];
    if(d===falls[1])c.scale(-1,1);
    for(const [pad,col] of [[1,'#1a598c'],[0,'#26b4e8']]){
      for(const [k,v] of rays){
        const h=R(v*H);
        for(let j=0;j<=h;j++){
          const u=j/Math.max(1,h),x=R(k*W*(.35+.8*u*u)),w=R(1+11*(1-u)**2)+pad;
          r(x-w,-j,2*w+1,1,col);
          if(!pad){r(x-w,-j,w,1,'#8efbff');if(u>.52)r(x-w,-j,2,1,'#edffff')}
        }
        oval(k*W*1.15,-h,1+pad,1+pad,pad?col:'#f5ffff');
      }
    }
    oval(0,-3,W-4,5,'#80faff');oval(0,-5,W-6,3,'#f3ffff');
    r(-W+5,1,W,2,'#edfefe');r(3,0,W-9,2,'#ffffff');
    if(age>0)for(const [dx,dy,lag,s] of [[-37,34,0,2],[-18,50,.08,2],[9,46,.06,2],[34,40,.13,3],[44,25,.02,1]]){
      const u=(t-lag)/(1-lag);if(u<0)continue;
      const x=dx*(.48+.61*u),y=-dy*4*u*(1-u);
      oval(x,y,s+1,s+1,'#25649e');oval(x,y,s,s,'#9ffffe');r(x,y-s,2,2,'#ffffff');
    }
  }
  c.restore();
}
export function roofPair(c,f){
  c.save();c.scale(4,4);zinc(c,f);
  for(const d of falls){
    const n=d.hit-f;
    if(n<=0){strike(c,d,-n);continue}
    const {foot}=atDrop(d,f),k=gate(f,161,d.hit);
    const x=d.u+(d===falls[0]?9:-9)*(1-k),rad=9+3*k;
    const flash=R(6*Math.max(0,1-Math.abs(n-36)/7));
    const stretch=1.055+.055*Math.sin(n*.22)+.34*gate(f,d.hit-10,d.hit-1);
    droplet(c,x,foot,rad,stretch,flash);
  }
  c.restore();
}
