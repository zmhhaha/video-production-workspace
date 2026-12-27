import {R,gate,mix,pixels} from './pixel.mjs';
const ink='#291d34',navy='#303152',blue='#405a80',skin='#ffb470',gold='#ffda95',rust='#b33d37',red='#eb5840',light='#fff0bb';

// Same 320-unit street and elapsed frames from global 4095 as late_bus.
// Frame, flat shoe origin X, pelvis Y on arrival, heel angle, frames of double support.
// The first ten marks belong to the preceding shot, including its two future heels.
const marks=[
  [98,-6,96.6,.16,3], [124,26,96.5,.16,3],
  [150,58,96.5,.16,3], [176,91,96.6,.16,3],
  [202,126,97.3,.16,3], [225,149,95.6,.13,2],
  [240,165,94.95,.10,1], [247,178,95.7,.13,2],
  [268,204,95.7,.15,3], [291,230,95.7,.15,3],
  [317,238,94.95,.09,2], [346,246,94.95,.09,2],
  [374,257,95.1,.11,2], [402,266,95.05,.10,2],
  [431,277,95.1,.11,2], [459,286,95.05,.10,2]
];
const clamp=t=>Math.min(1,Math.max(0,t));
function shoe(f,i){
  const near=i%2===1,ground=near?146:142;
  const [land,x0,,heel]=marks[i];
  const [other,,, ,both]=marks[i+1],leave=other+both;
  const [next,x1,,arrival]=marks[i+2];
  const q=clamp((f-leave)/(next-leave));
  const extent=clamp((next-leave-6)/14);
  // Full roll on the crossing. Ease the ankle excursion as the steps shorten at the stop.
  const room=gate(x1-x0,16,39);
  const rise=mix(3,5.7,extent)-1.05*(1-room);
  const unload=i===6?.115:i===5?.16:mix(.14,.26,room);
  // Pin a real end of the sole. Between the rolls the entire sole is flat.
  // Lift begins only after the opposite heel has landed and accepted weight.
  const angle=-heel*(1-gate(f,land,land+Math.min(3,other-land-4)))
     +unload*gate(f,other-(i===6?1:4),leave)
     +.08*extent*(.5+.5*room)*Math.sin(Math.PI*gate(q,0,.42))
     -(unload+arrival)*gate(q,.15,.83);
  const lift=rise*Math.sin(Math.PI*q);
  const x=mix(x0,x1,gate(q,0,1));
  const pivot=angle<0?-6:13,si=Math.sin(angle),co=Math.cos(angle);
  const ox=x+pivot*(1-co),oy=ground-lift-pivot*si;
  return {near,x,ground,angle,ox,oy,lift,planted:f<=leave,ankle:[ox+8*si,oy-8*co]};
}

// Keep the incoming tangent through the far heel. Subsequent hip positions are
// midway between the original close-up footfalls. Match speeds at every knot.
const centres=[
  [268,191.04,1.26], [291,217,.91], [317,234,.39], [346,242,.30],
  [374,251.5,.35], [402,261.5,.35], [431,271.5,.34], [459,281.5,.34]
];
function travel(f){
  if(f<=268)return 186+(f-264)*1.26;
  let j=0;while(j<centres.length-2&&f>centres[j+1][0])j++;
  const [a,x,v]=centres[j],[b,y,w]=centres[j+1];
  const d=b-a,u=clamp((f-a)/d);
  return mix(x,y,gate(u,0,1))+d*u*(1-u)*((1-u)*v-u*w);
}
function passing(i){
  const [a,x]=marks[i],span=marks[i+1][0]-a;
  if(i<8)return clamp((x-travel(a))/(1.26*span));
  // Locate the vertical over the planted foot in the same eased centre path.
  let lo=0,hi=1;
  for(let k=0;k<13;k++){
    const mid=(lo+hi)*.5;
    if(travel(a+mid*span)<x)lo=mid;else hi=mid;
  }
  return (lo+hi)*.5;
}
function gait(f){
  let i=1;while(i<marks.length-3&&f>=marks[i+1][0])i++;
  const [land,,height]=marks[i], [next,,nextHeight]=marks[i+1];
  const t=clamp((f-land)/(next-land)),span=next-land;
  const feet=[shoe(f,i),shoe(f,i-1)].sort((a,b)=>Number(a.near)-Number(b.near));
  const x=travel(f);
  const soft=height+Math.min(.66,.037*span),high=94.3;
  const crest=Math.min(.68,Math.max(.43,passing(i)));
  const y= t<.12?mix(height,soft,gate(t,0,.12)):
           t<crest?mix(soft,high,gate(t,.12,crest)):
           mix(high,nextHeight,gate(t,crest,1));
  const turn=(i%2?1:-1)*Math.cos(t*Math.PI);
  return {x,y,feet,turn};
}
function leg(c,p,s){
  const {r,tube}=pixels(c),{near,ankle}=s;
  // Account for the same four-pixel depth offset at the hip and at the street.
  // Solve in continuous coordinates. Round the paint only, not the IK inputs.
  const side=near?1:-1,hip=[p.x+side*p.turn,p.y+side*2];
  const dx=ankle[0]-hip[0],dy=ankle[1]-hip[1],dist=Math.hypot(dx,dy);
  const flex=Math.sqrt(Math.max(2.25,21**2-dist*dist*.25));
  const knee=[hip[0]+dx/2+dy*flex/dist,hip[1]+dy/2-dx*flex/dist];
  const upper=[hip,knee],lower=[knee,ankle];
  tube(upper,7,ink);tube(lower,6,ink);tube(lower,4,near?blue:navy);tube(upper,5,near?blue:navy);
  tube(upper,2,near?'#5979a1':'#3b5276',2,0);tube(lower,1,near?'#6685a5':blue,3,0);
  tube(lower,1,'#27253e',-3,0);r(knee[0]-4,knee[1],6,2,navy);r(knee[0]-2,knee[1]+3,4,1,navy);
  c.save();c.translate(s.ox,s.oy);c.rotate(s.angle);
  r(-5,-13,10,8,ink);r(-4,-12,8,5,near?light:'#dfb898');r(-6,-15,12,4,ink);r(-5,-14,10,2,near?'#5e7f9e':blue);
  r(-6,-9,11,9,ink);r(-4,-7,13,7,ink);r(6,-6,5,6,ink);r(10,-5,3,5,ink);
  r(-5,-7,10,4,near?'#9d4837':'#73374a');r(-3,-6,10,4,near?'#b65b39':'#823844');r(5,-5,5,3,near?'#cf7246':'#974843');
  r(-5,-3,17,1,near?'#ffb76c':'#d78a68');r(-4,-7,3,1,'#ffea9f');r(4,-6,2,1,'#ffdb92');r(7,-5,3,1,'#ffdd9d');
  r(0,-8,2,3,ink);r(3,-7,1,2,ink);c.restore();
}
function body(c,p){
  const {r,tube,line,oval}=pixels(c),{x,y,sx,sy}=p;
  oval(x,y-1,14,9,ink);oval(x,y-2,12,8,blue);
  const spine=[[x,y-7],[sx,sy+3]];
  tube(spine,15,ink);tube(spine,13,rust);tube(spine,11,red,2,-2);tube(spine,4,'#ff814c',8,0);
  r(x-13,y-6,26,5,ink);r(x-11,y-5,22,2,'#664051');r(x+4,y-6,6,4,'#ffb253');r(x+5,y-5,4,2,'#814448');
  r(x-10,y,6,2,'#5a78a1');r(x-9,y+2,2,2,'#5a78a1');
  line(x+8,y-9,sx+8,sy+2,2,'#b53139');
  for(let i=0;i<3;i++)r(sx+7-i*(sx-x)/4,sy+9+i*6,2,2,light);
  r(sx-8,sy-14,16,16,ink);r(sx-6,sy-13,13,15,'#dc714c');
  for(let i=0;i<10;i++){
    r(sx-10+i,sy-6+i,13-i,1,'#ffedb6');r(sx+5,sy-6+i,7-i*.63,1,'#ffe094');
  }
  r(sx+2,sy,5,5,navy);r(sx+3,sy,4,2,'#51739a');
  line(sx+3,sy+4,x+1,y-12,3,navy);line(sx+2,sy+4,x-1,y-13,2,'#396188');
}
function fist(c,x,y,near){
  const {r,patch}=pixels(c);c.save();c.translate(x,y);
  patch(ink,-5,-5,10,11,-6,-2,13,6,-3,-7,7,3);
  patch(near?skin:'#ed885d',-4,-4,8,8,-2,-5,5,1,-5,-1,10,4);
  patch(near?gold:skin,-3,-4,5,3,1,-3,3,4,-5,-2,4,2);
  patch('#ac4843',-3,1,5,1,0,2,1,2,3,1,1,2);r(-2,-4,4,1,light);c.restore();
}
function swing(c,p,near){
  const {tube,line}=pixels(c),{sx,sy,phase,power,down}=p;
  const side=near?1:-1;
  // The shoulder leads, the elbow follows, the watch turns with the forearm.
  // Opposed shoulder travel keeps the chest quiet. Tuck the pump lower on the look down.
  const lead=side*Math.cos(phase+.24),wave=side*Math.cos(phase),follow=side*Math.cos(phase-.16);
  const a=-.30+wave*(.41+.50*power);
  const b=mix(.55+.48*follow,1.45+1.03*follow-.33*follow*follow-.12*down,power);
  const shoulder=[sx-side*5+(1+1.8*power)*lead,sy+(near?2:0)-lead*.9];
  const add=([x,y],angle,len)=>[x+len*Math.sin(angle),y+len*Math.cos(angle)];
  const elbow=add(shoulder,a,21),wrist=add(elbow,b,18),cuff=add(shoulder,a,12);
  const limb=[shoulder,elbow,wrist],sleeve=[shoulder,cuff];
  tube(limb,6,ink);tube(limb,4,near?'#eb7950':'#c65748');tube(limb,3,near?skin:'#f49359',0,-1);
  tube([elbow,wrist],1,near?gold:'#ffb370',0,-3);
  tube(sleeve,8,ink);tube(sleeve,6,near?red:rust);tube(sleeve,3,near?'#ff9950':red,0,-3);
  const dx=R(Math.cos(a)*6),dy=R(Math.sin(a)*6);
  line(cuff[0]-dx,cuff[1]+dy,cuff[0]+dx,cuff[1]-dy,3,near?light:'#ffc375');
  if(near)tube([add(elbow,b,9),add(elbow,b,11)],4,navy);
  fist(c,R(wrist[0]),R(wrist[1]),near);
}
function face(c,p,f){
  const {r,patch,line,oval}=pixels(c),{sx,sy,power,down}=p;
  const shock=gate(f,148,154);
  const blink=Math.max(0,1-Math.abs(f-159)/2,1-Math.abs(f-214)/2);
  c.save();c.translate(R(sx+3+2*power+down),R(sy-21+2*down));c.rotate(down*.19);
  // Square temples, swept hair, soft jaw and a small moustache.
  patch(ink,-16,-14,32,27,-13,-17,26,32,-8,10,22,8,-4,15,14,4,12,-8,6,22,16,1,5,6);
  patch('#c45b43',-12,-10,28,22,-8,9,21,7,12,-1,5,11);
  patch(skin,-8,-10,24,22,-5,8,19,7,0,14,12,3,14,2,5,4);
  patch(gold,-4,-10,18,15,1,1,14,9,6,9,8,5,16,2,3,2,2,15,9,1);
  patch('#f37c53',-6,4,8,4,-4,8,5,1,13,5,3,2);
  patch('#fff0ad',-5,4,4,1,14,-7,1,5,17,2,2,1);
  patch(ink,-17,-12,10,18,-15,-16,29,7,-11,-19,20,5,8,-17,8,6,14,-15,4,5,-20,-14,6,4,-16,-19,4,6,-12,-21,3,5,-7,-11,3,5);
  patch('#473047',-15,-12,7,13,-13,-15,25,5,-10,-17,17,4,-18,-13,4,2,-11,-19,2,4,-8,-9,3,2);
  patch('#674159',-11,-14,9,3,-7,-16,12,3,-12,-10,2,5,2,-15,9,3);
  patch('#b46551',-9,-16,5,1,-5,-17,11,1,6,-16,5,2,11,-14,4,2);
  patch('#ffb554',-3,-18,9,1,6,-17,4,1,10,-16,4,1,14,-14,2,2);
  patch('#92eff4',-17,-10,1,10,-15,-14,1,4,-13,-16,3,1);
  oval(-10,4,5,5,ink);oval(-10,4,4,4,'#e67751');oval(-10,3,3,3,skin);r(-11,3,3,2,'#bf5a42');r(-12,1,4,1,gold);
  for(const [x,w] of [[-4,8],[10,6]]){
    const h=R((6+shock)*(1-blink));
    if(h<2){r(x,2,w,2,ink);continue}
    r(x-1,4-h,w+1,h,ink);r(x,5-h,w-1,h-1,'#fffef1');
    const px=x+w-4-R(2*down),py=6-h+R(2*down);
    r(px,py,3,Math.min(5,4-py),ink);r(px+1,py,1,1,'#ffffff');
  }
  const lift=R(2*power);
  line(-5,-5,2,-6-lift,2,ink);line(10,-6-lift,15,-5,2,ink);
  r(6,2,1,4,'#de754d');r(7,5,3,1,'#bd5444');r(7,3,1,1,'#fff4a8');
  patch(ink,3,8,5,2,5,7,3,2,9,7,4,2,11,8,3,2);
  const open=R(1+shock+power*2+.6*Math.sin(f*.7));
  r(4,10,9,open,ink);r(5,9,6,1,ink);if(open>=3){r(5,10,6,1,'#fff9da');r(6,9+open,5,1,'#ff7971')}
  r(-1,12,1,2,'#ac5549');r(1,14,1,1,'#ac5549');r(-4,11,1,1,'#ac5549');
  if(f>=165){
    const t=(f-165)%23,dx=-8-R(12*gate(t,14,22)),dy=-5+R(8*gate(t,0,14))-R(7*gate(t,14,22));
    oval(dx,dy,2,3,'#273455');oval(dx,dy,1,2,'#64dcff');r(dx-1,dy-1,2,2,'#f1ffff');
  }
  c.restore();
}
function wetContact(c,f,feet){
  const {r,oval}=pixels(c);
  for(const s of feet){
    const a=s.angle;
    oval(s.x+3,s.ground+1,13-s.lift*.45,2,s.planted?'#38436844':'#3843682b');
    if(s.planted){
      const width=R(19-15*clamp(Math.abs(a)*6));
      r(s.x+(a>0?13-width:-6),s.ground,width,1,'#43345188');
    }
  }
  // The bright broken edge starts at the heel. Both legs are painted over it.
  for(let i=8;i<=13;i++){
    const t=f-marks[i][0];if(t<0||t>5)continue;
    const x=marks[i][1]-6,y=i%2?146:142;
    r(x-t-2,y+1,5+2*t,1,'#fff9cf');
    if(t>0){
      const h=R(3*Math.sin(t*.62));
      r(x-2-t,y-h,2,1,'#59b9ce');r(x-2-t,y-1-h,1,1,'#ffffff');
      r(x+t+2,y+1,3,1,'#a9e8eb');
    }
  }
}
export function commuter(c,f){
  const p=gait(f);
  const power=gate(f,152,174),drive=gate(f,147,158);
  const down=gate(f,212,220)-gate(f,245,254);
  // Accelerate only the shoulders. Opposed arm extremes at 240 and 247.
  const phase=(f-240)*Math.PI/7+.0042*Math.max(0,166-f)**2;
  const sx=p.x+3+drive*2+power*1.6-p.turn*.82-.48*power*Math.sin(phase);
  const sy=p.y-33+.55*power+down*.6;
  Object.assign(p,{sx,sy,power,down,phase});
  wetContact(c,f,p.feet);leg(c,p,p.feet[0]);leg(c,p,p.feet[1]);
  swing(c,p,false);body(c,p);swing(c,p,true);face(c,p,f);
}
