import {R,gate,key,pixels} from './pixel.mjs';
const edge='#211529',shade='#30203e',berry='#533152',lilac='#795486',blue='#689ad3',ice='#b4f6ff';
function body(c,bend){
  const {r,oval,patch}=pixels(c);
  for(let j=0;j<=58;j++){
    const t=j/58;
    const [a,b]=key(j,[[0,-9,31],[13,-4,30],[23,2,28],[32,4,24],[41,0,18],[50,-7,7],[55,-14,-4],[58,-17,-14]]);
    const x=R(a+bend*t*t),w=R(b-a+1);
    r(x,j,w,1,edge);if(w>4)r(x+2,j,w-4,1,shade);
    if(w>8)r(x+3,j,R(w*.45),1,berry);
    if(w>11)r(x+3,j,2,1,'#ae6680');
    if(w>6)r(x+w-4,j,2,1,j>33?blue:lilac);
    if(w>11&&j>28)r(x+w-6,j,2,1,'#4e4270');
    if(j>19&&j<48)r(x+w-1,j,1,1,ice);
  }
  oval(0,0,31,29,edge);oval(0,-1,29,27,shade);oval(-1,-4,28,24,'#482e51');
  oval(-2,-6,26,21,'#352540');oval(-4,2,24,21,'#40243f');
  patch('#515288',-21,-20,5,5,-18,-22,9,5,-13,-25,25,5,-9,-26,17,3,6,-23,11,4,14,-21,6,4,17,-18,6,5,21,-14,4,6);
  patch(blue,-21,-21,6,3,-17,-23,8,3,-12,-25,11,3,-7,-27,16,3,6,-25,8,2,11,-23,6,2,17,-19,3,2,21,-16,2,3);
  patch(ice,-20,-21,5,2,-16,-23,5,2,-12,-25,5,2,-7,-27,11,2,6,-26,4,1,-28,-12,2,7,-30,-7,2,6);
  patch('#fffde9',-18,-22,6,3,-15,-24,5,2,-21,-20,4,3,-8,-23,3,2,2,-25,4,1);
  patch('#9c5874',18,15,5,2,17,17,4,2,15,20,3,2,14,23,2,1,-14,22,6,2,-8,24,8,1);
  patch('#663355',24,1,3,6,23,8,2,3,-24,13,4,3,-21,17,4,2);
}
function eye(c,x,y,w,h,look,down,lid){
  const {r,oval,line}=pixels(c);
  const z=R(h*(1-lid)),v=y+h-z;
  if(z<3){line(x-w,y+3,x-2,y-2,2,'#fffbeb');line(x-2,y-2,x+w-1,y+3,2,'#fffbeb');return}
  oval(x,v,w+1,z+1,edge);oval(x,v,w,z,'#a7dcf1');oval(x,v-1,w-1,z-1,'#fffdf0');
  const px=x+R(look*(w-5)),py=v+R(down*Math.max(0,z-7));
  const a=Math.min(5,w-2),b=Math.min(z-1,7);
  oval(px,py,a,b,'#20162d');oval(px+1,py+R(.55*b),a-2,R(.38*b),'#70406a');
  r(px-2,py+R(.69*b),3,1,'#e78985');
  if(b>=4){r(px-2,py-4,3,3,'#ffffff');r(px-1,py-5,2,1,'#ffffff');r(px+2,py+1,2,2,'#95eafa')}
}
function face(c,f){
  const {r,patch,line,oval}=pixels(c);
  const [look,down,turn]=key(f,[[89,-.9,1,-4],[95,-.9,1,-4],[100,-1,.08,-4],[108,-1,0,-4],[113,-.78,1,-2],[119,-.24,1,0],[124,-.71,1,-2],[129,-.27,1,0],[135,-1,.1,-4],[157,-1,.08,-4],[164,-1,-.82,-4],[170,-1,-.82,-4],[178,-1,.94,-3],[199,-1,.91,-3]]);
  const lid=Math.max(0,1-Math.abs(f-97)/2.3,gate(f,144,146)-gate(f,151,154),1-Math.abs(f-174)/2.2);
  c.save();c.translate(R(turn),R(down*1.45+3*(1-gate(f,94,100))));
  const brow=-16-R(3*(gate(f,96,102)-gate(f,107,112)));
  line(-20,brow+2,-16,brow,1,ice);r(-16,brow,5,1,ice);
  line(2,brow,8,brow-1,1,ice);line(8,brow-1,14,brow+1,1,ice);
  eye(c,-14,-3,8,10,look,down,lid);eye(c,6,-3,10,11,look,down,lid);
  patch('#b9536d',-24,7,6,3,-22,10,5,1,12,9,8,3,15,8,4,1);
  patch('#ff9b85',-23,7,2,2,-20,7,1,2,14,9,2,2,18,9,1,2);
  if(f>=109&&f<133||f>=143&&f<=155){
    oval(-5,14,7,5,edge);oval(-5,16,5,3,'#ef7282');r(-8,15,5,1,'#ffc598');r(-11,11,13,2,'#fffbd9');
  }else{line(-10,12,-6,15,2,'#ffc58c');line(-5,15,0,12,2,'#ffc58c')}
  c.restore();
}
function limb(c,h){
  const {tube}=pixels(c),a=h.near?[16,18]:[-24,8],w=[h.x+4,h.y+1];
  const dx=w[0]-a[0],dy=w[1]-a[1],d=Math.hypot(dx,dy);
  const length=h.near?22:21;
  const flex=Math.min(16,Math.sqrt(Math.max(8,length*length-d*d/4)));
  const elbow=[R(a[0]+dx/2+dy*flex/d),R(a[1]+dy/2-dx*flex/d)];
  const path=[a,elbow,w];
  tube(path,5,edge);tube(path,3,h.near?berry:shade);tube(path,1,h.near?lilac:'#686296',0,-2);
  tube([elbow,w],1,blue,0,-3);
}
function mitten(c,h){
  const {r,patch,oval}=pixels(c);
  c.save();c.translate(h.x,h.y);
  oval(0,0,8,7,edge);oval(0,-1,6,5,h.near?'#693d65':'#513456');
  patch('#846092',-5,-4,9,3,-6,-2,4,4,3,-2,2,4);
  patch(blue,-6,-4,3,3,-4,-6,7,2,3,-5,2,2);
  patch(ice,-5,-5,4,2,-2,-6,4,1,-6,-3,1,3);
  patch('#38203e',-3,1,1,3,1,0,1,4,4,0,1,3);
  patch('#f39b81',-5,3,2,1,-2,4,3,1,2,4,2,1);
  oval(3,-3,4,4,edge);oval(3,-3,3,3,lilac);r(1,-5,4,1,ice);r(2,-2,3,1,berry);c.restore();
}
// Two pairs of closely spaced, empty-handed taps. The second fist falls into the first one's rebound.
function duet(f){
  const [ax,ay,bx,by]=key(f,[[89,-26,28,-7,32],[100,-30,26,-8,30],[106,-38,23,-9,35],[110,-43,9,-12,39],[115,-43,46,-14,30],[118,-42,33,-17,50],[121,-42,14,-11,39],[124,-42,46,-14,29],[127,-42,35,-17,50],[132,-42,19,-10,30],[137,-39,28,-12,40],[145,-34,29,-10,31],[156,-33,27,-10,33],[172,-31,27,-8,31],[185,-29,27,-8,32]]);
  return [{x:R(ax),y:R(ay),near:false},{x:R(bx),y:R(by),near:true}];
}
function flick(c,h,dt){
  if(dt< -2||dt>1)return;
  const {line}=pixels(c);
  if(dt<0){line(h.x-7,h.y-14,h.x-8,h.y-6,1,ice);line(h.x-4,h.y-17,h.x-5,h.y-8,1,'#fffde8')}
  else {
    const s=dt*3;line(h.x-8-s,h.y+5,h.x-12-s,h.y+8,2,'#fffbc3');line(h.x-2,h.y+9+s,h.x-2,h.y+11+s,1,'#fffcec');
  }
}
export function perform(c,f){
  const [x,y,bend,roll]=key(f,[[89,268,58,0,-.1],[96,267,58,-1,-.09],[102,272,49,-6,.03],[106,271,52,-2,-.03],[111,272,47,2,.04],[116,270,53,-4,-.05],[121,271,49,2,.02],[126,269,54,-4,-.06],[132,271,49,4,.035],[138,270,52,0,0],[144,269,50,-2,.04],[149,267,54,1,-.045],[156,269,51,0,.01],[166,265,54,5,.095],[179,270,50,-3,-.07],[193,268,54,1,-.04],[202,269,52,0,-.04]]);
  const [a,b]=duet(f);
  c.save();c.translate(R(x),R(y));c.scale(.93,.93);c.rotate(roll);
  limb(c,a);body(c,bend);face(c,f);limb(c,b);
  for(const strike of [115,124]){flick(c,a,f-strike);flick(c,b,f-strike-3)}
  mitten(c,a);mitten(c,b);c.restore();
}
