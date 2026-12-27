import {draw as paper} from './art/paper.mjs';
import {draw as brush} from './art/brush.mjs';
import {R,mix,gate,pixels,snap} from './poses.mjs';
// Finished pressure paths of the first line. Coordinates are in the same 32-unit cells as the writing insert.
const marks=[
 [[3.7,7,2,9,7.2,3.2,25,5.9,3,27,6.5,3.8],[15,7,4,15.5,19,3.8,15.3,26.6,3.4,14.6,28,1.1],[18.3,12.8,1.7,23.4,15.6,3.1,25,18,3.8]],
 [[5.5,6,2,8,6.7,3.5,25,5,3.3,25.8,6.2,3.2,16.3,13,2.5],[14.5,12,2.9,17,15,3.5,18.1,20,3.7,17.5,25,3.8,15.4,27.5,4,11,24.4,.9]],
 [[3.9,16.1,2.2,6,16.6,4.2,24,14.3,3.4,27.5,15.1,4.5]],
 [[3,12.3,2.9,11,11,2.8],[7.1,5.4,3.5,7.3,14,3.2,7.2,22,2.9],[3,24.3,3.3,11.6,19.6,2.4],[14,6.4,3,25.4,5.1,3,25.4,5.8,3,14.2,14.5,2.7,27.4,13,3,27,20,3.3,25.8,25,3,24.2,27.5,3.6,20.6,25,1],[17.8,14.6,2.9,14.6,19.6,2.9,10.7,23,1],[23,14.6,2.9,20,21.3,3,14.5,27.5,1.5]],
 [[4.3,12.8,2.4,9,13.1,3.9,25,11.3,3.1,27,11.8,4],[16,4,4.6,15.7,11,4.2,15,15.4,4.1,13,20,3.8,9.4,24,3.5,3.2,28,.9],[16.5,13,2.7,20,19.8,3.6,24.8,25.1,4.6,29.5,26.5,1.3]],
 [[3.2,5.7,2.1,9,5.8,3.5,27.3,4.9,3.1],[5.1,11,3,5.4,27,2.7],[5.3,11.5,2.9,26.7,10.1,2.8,26.6,25.6,3.2,25.8,27.2,3.1,22.8,25.5,1],[15.9,6.6,3.1,16,26,2.8],[8.7,15,1.7,11.6,17,2.9],[8.7,21,1.7,11.6,23,2.9],[19.3,14.6,1.7,22.3,16.7,2.9],[19.1,20.5,1.7,22.3,22.4,2.9]],
 [[15.8,5,3,16,6.1,4.9,16.25,11,4.2,16.15,18.5,2.9],[16,26,5.8,16,26,5.8]]
];
export function sheet(c,frame,room,push,p){
  const sx=mix(room.s,2.22,push),sy=mix(room.s,3,push);
  const x0=snap(mix(room.x+139*room.s,10,push)),y0=snap(mix(room.y+143*room.s,76,push));
  c.save();c.translate(x0,y0);c.scale(sx,sy);c.translate(-139,-143);paper(c,frame,{unit:true});c.restore();
  c.save();c.scale(.25,.25);
  const {oval,r}=pixels(c);
  for(const [n,strokes] of marks.entries())for(const a of strokes){
    for(let j=3;j<a.length;j+=3){
      const steps=Math.max(1,Math.ceil(3*Math.hypot(a[j]-a[j-3],a[j+1]-a[j-2])));
      for(let k=0;k<=steps;k++){
        const v=k/steps,u=n+mix(a[j-3],a[j],v)/32,h=mix(a[j-2],a[j+1],v)*9/32;
        const x=x0+(u*(13.2+.046*h)-.59*h)*sx/2,y=y0+h*sy/2;
        const t=mix(a[j-1],a[j+2],v);
        oval(4*x+1,4*y+2,t*sx*.392,t*sy*.288,'#392036');
      }
    }
  }
  if(push>0){
    c.globalAlpha=push;
    for(let j=0;j<60;j++)r(17+((j*151)%1245),327+((j*j*7)%331),5+j%13,3,'#eb9f681a');
    oval(4*p.jx-97,628,77,12,'#7d39421f');oval(4*p.jx-98,629,47,7,'#68314b1e');
    oval(743,643,152,18,'#70305016');
  }
  c.restore();
}
// A stepped outline is used for the sleeves as well as for the pads of the fingers.
function shape(c,map){
  return (col,...xy)=>{
    const v=[];let t=180,b=0;
    for(let i=0;i<xy.length;i+=2){const q=map(xy[i],xy[i+1]);v.push(q);t=Math.min(t,q[1]);b=Math.max(b,q[1])}
    c.fillStyle=col;
    for(let j=Math.max(0,R(t));j<Math.min(180,R(b));j++){
      const row=[],y=j+.5;
      for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length];if((a[1]>y)!==(b[1]>y))row.push(R(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])))}
      row.sort((a,b)=>a-b);for(let i=1;i<row.length;i+=2)c.fillRect(row[i-1],j,row[i]-row[i-1],1);
    }
  };
}
const ink='#392039',honey='#ed7826',yellow='#ffbb37',sun='#fff095',rim='#a3f5e7';
const edge='#672537',peach='#ffbb78',gold='#ffda92',warm='#ed8155',cream='#fff4bb';
export function boyArm(c,p,S,E,pass){
  const k=1.64*p.k,wx=p.x-27*k,wy=p.y-6*k;
  const {cord,oval}=pixels(c);
  const back=pass==='back',a=back?[S.x+14*S.s,S.y+6*S.s]:[E.x,E.y],b=back?[E.x,E.y]:[wx,wy];
  const m=[(a[0]+b[0])/2+2,(a[1]+b[1])/2+5];
  const w=R(15*k);
  cord(a,b,m,w,ink);cord(a,b,m,w-3,'#c34e27');cord(a,b,m,w-4,honey,-2);
  cord(a,b,m,w-7,yellow,-4);cord(a,b,m,4,'#ffda48',7-w);cord(a,b,m,1,rim,3-w);
  if(back)return;
  oval(a[0]-4,a[1],w-6,w-5,honey);oval(a[0]-3,a[1]-6,w-6,w-8,yellow);
  const theta=Math.atan2(wy-E.y,wx-E.x),u=Math.cos(theta),v=Math.sin(theta);
  const q=shape(c,(x,y)=>[wx+k*(x*u-y*v),wy+k*(x*v+y*u)]);
  q(honey,-26,-9,-17,-12,-7,-9,-12,0,-18,-7);
  q(ink,-17,-15,-12,-18,0,-17,4,-13,4,15,-12,17,-16,12);
  q(honey,-15,-13,-12,-16,-1,-15,2,-12,2,13,-11,15,-14,11);
  q('#ffca40',-15,-13,-12,-16,-1,-15,2,-12,2,7,-12,9);
  for(let x=-12;x<=-3;x+=4)q('#ef8a1e',x,-14,x+1,-14,x+2,11,x,13);
  q(sun,-15,-12,-12,-16,-1,-15,2,-12,0,-10,-13,-10);
  q(rim,-13,-15,-3,-15,-4,-13,-14,-13);
  const h=shape(c,(x,y)=>[p.x+k*x,p.y+k*y]);
  h(edge,-33,-2,-27,-18,-17,-19,-11,-23,4,-24,15,-19,21,-10,19,6,12,14,1,17,-12,15,-25,10);
  h(warm,-30,-2,-26,-16,-15,-17,-10,-21,4,-22,14,-17,19,-10,16,6,11,12,1,15,-12,13,-24,8);
  h(peach,-27,-5,-25,-14,-14,-16,-10,-21,4,-22,13,-17,17,-10,10,6,-4,11,-20,7);
  h(gold,-23,-10,-15,-15,-10,-21,4,-22,11,-17,5,-9,-10,-4);
  h(cream,-16,-15,-10,-21,4,-22,8,-19,-7,-19);
}
function fingers(c,P){
  const a=Math.cos(P.angle),b=Math.sin(P.angle),k=1.64*P.k,pressure=.22+.65*P.load;
  const over=shape(c,(v,u)=>[P.x+k*(b*v+a*u),P.y+k*(-a*v+b*u)]);
  function curl(u,r,shade){
    const start=-r+2-2*pressure;
    const p=(col,...v)=>over(col,...v.map((z,i)=>i%2?u+z:start+z));
    p(edge,0,-3,4,-6,18,-7,23,-4,23,3,19,7,5,7,0,4);
    p(warm,2,-2,5,-4,17,-5,21,-3,21,2,18,5,6,5,2,3);
    p(shade,2,-2,5,-4,17,-5,20,-3,19,0,15,2,4,2,2,1);
    p(gold,3,-2,5,-4,9,-4,10,0,7,2,4,1);p(cream,5,-4,9,-4,9,-2,4,-2);
  }
  curl(12,4,peach);curl(3,5,gold);curl(-6,4,gold);
  const p=shape(c,(x,y)=>[P.x+k*(x+pressure),P.y+k*y]);
  p(edge,-28,-5,-22,-8,-15,-6,-7,-9,0,-8,4,-3,4,3,0,8,-10,12,-19,12,-26,7);
  p(warm,-26,-4,-22,-6,-14,-4,-7,-7,0,-6,2,-3,2,2,-1,6,-10,10,-18,10,-25,6);
  p(peach,-27,-6,-23,-11,-14,-6,-7,-7,0,-6,2,-3,2,1,-4,6,-16,8,-23,5);
  p(gold,-24,-7,-18,-10,-13,-6,-6,-7,0,-6,1,-3,-4,2,-14,4,-20,1);
  p('#ffc187',-10,-3,-6,-6,-1,-5,0,-1,-3,3,-8,3);p(cream,-10,-3,-6,-6,-1,-5,-1,-3,-6,-4,-9,-1);
}
export function raisedPoint(c,frame,p,grip,actor){
  const f=frame.local_frame,G=(a,b)=>gate(f,a,b);
  // At first the wrist is above the crop. Parallax brings the whole grip into view.
  const {r}=pixels(c);
  c.save();c.translate(p.x,p.y);c.scale(p.k,p.k);
  if(p.load>0){
    c.beginPath();c.rect(-200,-200,400,272);
    for(let j=72;j<128;j++){
      const h=gate(j,72,84)*(1-gate(j,96,113)),w=R(22-10*p.load*h),x=R(2-.11*j);c.rect(x-w,j,2*w,1);
    }
    c.clip();
  }
  c.save();c.scale(3.5,3.5);
  brush(c,frame,{unit:true,x:0,y:0,angle:p.angle,shine:1,glyph:(g,index)=>actor(g,{part:'glyph',index,x:0,y:0,s:1,color:'#592639'})});c.restore();
  c.translate(-43,1);
  r(39,0,1,16,'#b4502e66');r(38,16,1,13,'#b4502e66');r(37,29,1,3,'#b4502e66');
  r(48,4,1,10,'#fff4a384');r(47,14,1,6,'#fff4a384');r(46,26,1,4,'#fff4a384');
  r(43,48,4,1,'#fff8be');r(47,48,2,1,'#fffef5');
  for(let j=0;j<34;j++){
    const t=j/34;
    r(R(32-4*t-3*t*t),78+j,1,1,'#8d637673');
    if(j<25)r(R(22-1.5*t+2*t*t),76+j,1,1,'#1b172e8a');
    if(j<23)r(R(49-2*t-11*t*t),75+j,1,1,'#cbfff6');
    if(j<18)r(R(39-2*t-15*t*t),89+j,1,1,'#b2dae299');
    if(p.load>0&&j<19){r(24+R(4*p.load-t*2),78+j,2,1,'#241932');r(25+R(4*p.load-t*2),78+j,1,1,'#ce8d7e')}
  }
  if(f<56){
    c.save();c.translate(28,116);c.globalAlpha=1-G(39,55);
    const flash=2+R(2*G(34,41)*(1-G(41,47)));
    r(-1,-5,2,7,'#d38152');r(0,-6,1,7,'#ffdc7b');r(-1,1,1,2,'#ffefa2');
    r(0,-2-flash,1,3+2*flash,'#fffdd6');r(-1-flash,0,3+2*flash,1,'#fff8b3');r(-1,-1,3,3,'#fffff6');c.restore();
  }
  c.restore();fingers(c,grip);
}
