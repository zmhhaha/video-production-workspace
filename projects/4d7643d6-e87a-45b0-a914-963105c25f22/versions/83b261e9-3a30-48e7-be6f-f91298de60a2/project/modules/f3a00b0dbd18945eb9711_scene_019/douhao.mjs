import {R,gate,key,mix,taps,pixels} from './pixel.mjs';
const edge='#211529',shade='#30203e',berry='#533152',lilac='#795486',blue='#689ad3',ice='#b4f6ff',honey='#ffca7d';

// The same ink contour turns from the round cheek into a trailing, narrowing hook.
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
    if(j>19&&j<48)r(x+w-1,j,1,ice);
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
function eye(c,x,y,w,h,look,down,lid,smiling){
  const {r,oval,line}=pixels(c);
  const z=R(h*(1-lid)),v=y+h-z;
  if(z<3){
    line(x-w,y+3,x-2,y+(smiling?-2:4),2,'#fffbeb');line(x-2,y+(smiling?-2:4),x+w-1,y+3,2,'#fffbeb');return;
  }
  oval(x,v,w+1,z+1,edge);oval(x,v,w,z,'#a7dcf1');oval(x,v-1,w-1,z-1,'#fffdf0');
  const px=x+R(look*(w-5)),py=v+R(down*Math.max(0,z-7));
  const a=Math.min(5,w-2),b=Math.min(z-1,7);
  oval(px,py,a,b,'#20162d');oval(px+1,py+R(.55*b),a-2,R(.38*b),'#70406a');
  r(px-2,py+R(.69*b),3,1,'#e78985');
  if(b>=4){r(px-2,py-4,3,3,'#ffffff');r(px-1,py-5,2,1,'#ffffff');r(px+2,py+1,2,2,'#95eafa')}
}
function face(c,f){
  const {r,patch,oval,line}=pixels(c);
  const [look,down,turn]=key(f,[[0,-.96,-.97,-3],[7,-1,.15,-3],[26,-.7,.5,0],[34,-.72,.3,0],[39,-1,-1,-4],[61,-1,-.8,-4],[68,-.47,1,0],[87,-.74,.8,0],[94,-.98,-1,-4],[111,-1,-.9,-4],[121,-.7,.9,-1],[142,-.56,.96,0],[153,-.95,.1,-2],[165,-.74,.22,0],[176,-.72,.15,-1],[183,-1,-.88,-4]]);
  const lid=Math.max(0,1-Math.abs(f-31)/2.3,1-Math.abs(f-93)/2,gate(f,163,166)-gate(f,173,177));
  const lift=R(2*(gate(f,5,13)-gate(f,28,35)+gate(f,116,126)-gate(f,131,137)));
  c.save();c.translate(R(turn),R(down*1.45));
  const brow=-16-lift;
  line(-20,brow+2,-16,brow,1,ice);r(-16,brow,5,1,ice);
  line(2,brow,8,brow-1,1,ice);line(8,brow-1,14,brow+1,1,ice);
  eye(c,-14,-3,8,10,look,down,lid,f>160);eye(c,6,-3,10,11,look,down,lid,f>160);
  patch('#b9536d',-24,7,6,3,-22,10,5,1,12,9,8,3,15,8,4,1);
  patch('#ff9b85',-23,7,2,2,-20,7,1,2,14,9,2,2,18,9,1,2);
  // The long closed-eye smile bridges the burst of taps and the look out of the window.
  const laugh=f>=161&&f<176;
  let open=0;
  for(const t of [3,9,14,21,26,36,42,47,54,61,67,74,80,87,97,104,110,116,123,132,136,140,144,154,160,166,171,177,183])open=Math.max(open,1-Math.abs(f-t)/3.9);
  const w=laugh?9:open>.48?7:6,h=laugh?8:R(2+6*open);
  const u=-5;
  if(f>185||open<.16&&!laugh){line(u-5,12,u-1,15,2,'#ffc58c');line(u,15,u+5,12,2,'#ffc58c')}
  else {
    r(u-w,11,2*w+1,3,edge);oval(u,11+R(h*.38),w-1,R(h*.64),edge);
    r(u-w+2,11,2*w-3,2,'#fff5d2');
    if(h>3){oval(u,11+h-2,w-3,2,'#eb5569');r(u-2,10+h,5,1,'#ffb38f')}
  }
  c.restore();
}

// Two separate columns of short downstrokes. A hand starts falling while its partner is still low.
function handPose(f,near){
  const base=near?[[0,-28,28],[8,-24,28],[19,-14,26],[34,-15,24],[52,-17,26],[61,-19,22],[70,-17,20],[78,-17,20],[86,-20,45],[95,-20,24],[106,-28,25],[111,-28,25],[124,-16,21],[135,-16,21],[166,-16,21],[171,-19,23],[181,-12,28]]:
    [[0,-53,13],[6,-51,15],[17,-45,-20],[25,-46,-16],[34,-40,6],[45,-51,-7],[53,-53,-6],[64,-52,-3],[72,-55,34],[82,-51,3],[92,-52,3],[106,-48,16],[111,-48,16],[125,-52,-5],[132,-52,-5],[165,-52,-5],[173,-41,6],[181,-32,25]];
  let [x,y]=key(f,base),age=50,weight=0;
  for(let i=2+near;i<taps.length;i+=2){
    const t=f-taps[i],rush=i>=6;
    const a=gate(t,rush?-3:-4,0)*(1-gate(t,.6,rush?3.9:5.2));
    if(a>weight){weight=a;age=t}
  }
  const fall=near?46:34;
  y=mix(y,fall,weight);x-=R(weight*(near?3:4));
  const point=!near&&f>=39&&f<=56;
  const open=!near&&f>=10&&f<30;
  return {x:R(x),y:R(y),age,weight,point,open,near};
}
function limb(c,h){
  const {tube}=pixels(c),a=h.near?[16,18]:[-24,8],w=[h.x+4,h.y+1];
  const dx=w[0]-a[0],dy=w[1]-a[1],d=Math.hypot(dx,dy);
  const length=h.near?22:20;
  const flex=Math.min(16,Math.sqrt(Math.max(8,length*length-d*d/4)));
  const elbow=[R(a[0]+dx/2+dy*flex/d),R(a[1]+dy/2-dx*flex/d)];
  const path=[a,elbow,w];
  tube(path,5,edge);tube(path,3,h.near?berry:shade);tube(path,1,h.near?lilac:'#686296',0,-2);
  tube([elbow,w],1,blue,0,-3);
}
function mitten(c,h){
  const {r,patch,oval,line,tube}=pixels(c);
  c.save();c.translate(h.x,h.y);
  if(h.point||h.open){
    const rays=h.open?[[0,-11],[-6,-10],[-10,-5],[-10,1],[7,-6]]:[[-14,-5]];
    for(const col of [edge,berry])for(const p of rays)tube([[0,1],p],col===edge?3:2,col);
    for(const [x,y] of rays)r(x-1,y-2,3,1,ice);
  }
  oval(0,0,8,7,edge);oval(0,-1,6,5,h.near?'#693d65':'#513456');
  patch('#846092',-5,-4,9,3,-6,-2,4,4,3,-2,2,4);
  patch(blue,-6,-4,3,3,-4,-6,7,2,3,-5,2,2);
  patch(ice,-5,-5,4,2,-2,-6,4,1,-6,-3,1,3);
  patch('#38203e',-3,1,1,3,1,0,1,4,4,0,1,3);
  patch('#f39b81',-5,3,2,1,-2,4,3,1,2,4,2,1);
  if(!h.open&&!h.point){
    oval(3,-3,4,4,edge);oval(3,-3,3,3,lilac);r(1,-5,4,1,ice);r(2,-2,3,1,berry);
  }
  if(h.weight>.16&&h.age<1){
    r(-8,-14,1,8,'#e5ffff');r(-6,-18,1,7,'#645284');r(-6,-10,1,3,ice);
  }
  if(h.age===0||h.age===1){
    const z=h.age*2;line(-9-z,6,-13-z,3,1,'#fffbd3');r(-13-z,8,5,1,honey);
    r(-6,9+z,11,1,'#fffdda');r(8+z,7,4,1,honey);
  }
  c.restore();
}
export function perform(c,f){
  const [x,y]=key(f,[[0,253,75],[5,252,78],[19,260,54],[28,260,60],[37,259,58],[49,256,56],[60,258,59],[68,259,56],[75,259,60],[83,259,55],[89,259,60],[99,258,58],[109,257,61],[121,260,56],[128,261,53],[146,261,57],[161,260,55],[166,260,58],[170,263,52],[176,261,56],[186,257,59]]);
  let kick=0;
  for(const at of taps)kick=Math.max(kick,Math.max(0,1-Math.abs(f-at-.6)/2.3));
  const bend=(5*Math.sin(f*.105-1)+3*Math.sin(.246*f))*(1-gate(f,174,188));
  const a=handPose(f,0),b=handPose(f,1);
  c.save();c.translate(R(x),R(y+2*kick));
  limb(c,a);body(c,bend);face(c,f);limb(c,b);mitten(c,a);mitten(c,b);
  c.restore();
}
