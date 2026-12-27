import {key,R,pixels,stroke} from './poses.mjs';
const dark='#382038',shade='#9e382c',pumpkin='#ed7826',gold='#ffbb37',cream='#fff095';
const edge='#612735',peach='#ed8154',skin='#ffbb78',lit='#ffda92',shine='#fff5b6';
export function boyPose(f){
  // While he attends to each question the palm follows the ear. The elbow stays low.
  const [x,y,tilt,relax]=key(f,[
    [0,64,57,.178,0],[6,64,57,.178,0],[24,62,56,.048,1],
    [36,62,56,.048,1],[54,67,58,.035,.84],[72,67,58,.035,.84],
    [88,66,55,-.025,.65],[101,66,55,-.025,.65],
    [114,69,59,.235,0],[129,69,59,.235,0],[149,63,56,.045,.75],
    [164,63,56,.045,.75],[181,66,58,.164,.12],[192,66,58,.164,.12],
    [201,65,57,.11,.48],[222,69,62,.175,.75],[239,69,62,.175,.75],
    [256,66,57,.055,1],[264,66,59,.08,1],[268,66,58,.07,1]
  ]);
  const [look,down]=key(f,[
    [0,.39,-.72],[8,.39,-.72],[13,.91,.75],[40,.91,.75],
    [45,.96,0],[76,.96,0],[81,.45,-.86],[131,.45,-.86],
    [137,.94,.7],[165,.94,.7],[172,.45,-.73],[191,.45,-.73],
    [198,.88,.76],[211,.88,.76],[219,.35,1],[240,.35,1],
    [251,-.17,.1]
  ]);
  const [blink]=key(f,[[0,0],[13,0],[16,1],[20,0],[108,0],[114,1],[124,1],[130,0],[176,0],[181,.75],[186,0],[241,0],[244,1],[248,0],[313,0],[317,1],[322,0]]);
  return {f,x:R(x),y:R(y),tilt,relax,blink,look,down,chest:49+R((x-64)*.32),collar:90+R((y-57)*.35)};
}
// Resample the visible actor about the neck to keep square pixels when he tilts.
export function tiltHead(c,b,before){
  const src=new Uint32Array(c.getImageData(0,0,496,464).data.buffer);
  const under=new Uint32Array(before.data.buffer),mask=new Uint32Array(124*116);
  const A=Math.cos(b.tilt),B=Math.sin(b.tilt);
  for(let j=0;j<116;j++)for(let i=0;i<124;i++){
    const dx=i+.5-b.x,dy=j+.5-b.y;
    const x=Math.floor(b.x+dx*A+dy*B),y=Math.floor(b.y+dy*A-dx*B);
    if(x<0||y<0||x>=124||y>=116)continue;
    const k=(y*4+2)*496+4*x+2;
    if(under[k]!==src[k])mask[j*124+i]=src[k];
  }
  for(let j=0;j<116;j++)for(let i=0;i<124;i++){
    const k=j*124+i;let color=mask[k];
    if(!color&&mask[k+1]&&i<23&&j>15&&j<80)color=0xffe4c27c;
    if(!color)continue;
    for(let v=0;v<4;v++){const start=(j*4+v)*496+i*4;under.fill(color,start,start+4)}
  }
  c.putImageData(before,0,0);
}
function sleeve(c,S,E,W,far){
  const {oval,line}=pixels(c);
  const [x,y]=S,[a,b]=E,[u,v]=W;
  const upper=[x,y,x-2,y+6,a,b,a,b],lower=[a,b,a,b,u,v,u,v];
  const d=far?10:13;
  for(const [inset,dy,col] of [[0,0,dark],[2,0,shade],[2,-1,pumpkin],[4,-2,far?'#f9992d':gold]]){
    stroke(c,upper,d-inset,d-inset,col,0,dy);stroke(c,lower,d-inset,d-2-inset,col,0,dy);
  }
  const len=Math.hypot(v-b,u-a),nx=(v-b)/len,ny=-(u-a)/len;
  line(a+nx*(d-6),b+ny*(d-6),u+nx*(d-6),v+ny*(d-6),3,far?gold:'#ffe95b');
  if(!far){
    oval(x-2,y-4,7,5,gold);line(x-7,y-6,x-2,y-9,3,cream);
    line(a-7,b-4,a-3,b-7,2,'#ffd24b');line(a+1,b+5,a+5,b+3,2,shade);
  }
  for(let k=0;k<10;k++){
    const wx=u+k*ny*.81,wy=v-k*nx*.81,l=d-2;
    const col=k===0||k===9?dark:k===1||k===8?shade:k===4?pumpkin:'#ffb637';
    line(wx-nx*l-1,wy-ny*l-1,wx+nx*l-1,wy+ny*l-1,2,col);
    if(k>1&&k<8)oval(wx+nx*(l-2),wy+ny*(l-2),1,1,cream);
  }
}
function finger(c,x,y,u,v,a=3){
  const p=[x,y,x,y,u,v,u,v];
  stroke(c,p,a+1,a,edge);stroke(c,p,a,a-1,peach);stroke(c,p,a-1,a-1,lit,0,-1);
}
export function farArm(c,b){
  const {oval,patch}=pixels(c);
  oval(110,127,14,2,'#963d374e');
  sleeve(c,[b.chest+29,b.collar+12],[95,125],[104,119],true);
  c.save();c.translate(104,119);
  oval(9,-2,11,10,edge);oval(9,-2,9,8,peach);oval(10,-4,9,6,skin);
  finger(c,10,-7,13,-7,4);finger(c,13,-7,18,-4,4);
  for(let i=0;i<3;i++)finger(c,13-i*2,-2+i*3,18-i*2,-4+i*4,3);
  oval(9,0,6,5,skin);finger(c,7,-3,13,-1,3);
  patch(shine,6,-8,6,1,12,-9,3,1);c.restore();
}
export function nearArm(c,b){
  const {oval}=pixels(c);
  const d=b.tilt-.178,k=b.relax;
  const x=25+b.x-64-R(15*d+2*k),y=89+b.y-57+R(4*k-24*d),a=-1.58+d*.5-.08*k;
  sleeve(c,[b.chest-21,b.collar+18],[6+R((x-25)*.6+3*k),127+R((y-89)*.65)],[x,y],false);
  const point=(u,v)=>[R(x+Math.cos(a)*u-Math.sin(a)*v),R(y+Math.sin(a)*u+Math.cos(a)*v)];
  const P=point(9,0);
  oval(...P,11,10,dark);oval(...P,9,9,peach);
  for(let i=0;i<4;i++){
    const s=-6+i*4;
    const end=point(19+[0,4,3,0][i]+3+i,s*1.32);
    finger(c,...point(11,s),...end,4);
  }
  oval(...point(10,0),8,8,skin);oval(...point(12,-1),7,6,lit);
  finger(c,...point(6,4),...point(16,10),4);
  oval(...point(7,2),4,4,skin);oval(...point(11,-3),3,1,shine);
}
