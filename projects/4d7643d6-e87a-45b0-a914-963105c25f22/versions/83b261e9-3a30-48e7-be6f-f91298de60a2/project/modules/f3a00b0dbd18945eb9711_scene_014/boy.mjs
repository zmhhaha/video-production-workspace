import {key,R,pixels,stroke,gate,mix} from './poses.mjs';
const dark='#382038',shade='#9e382c',pumpkin='#ed7826',gold='#ffbb37',cream='#fff095';
const edge='#612735',peach='#ed8154',skin='#ffbb78',lit='#ffda92',shine='#fff5b6';
export function boyPose(f,move){
  const [x,y,tilt,chest,collar]=key(f,[
    [0,66,58,.07,50,90],[4,66,58,.07,50,90],[18,68,60,.135,51,91],
    [44,68,60,.135,51,91],[60,66,56,-.035,50,89],[73,66,56,-.035,50,89],
    [84,62,55,-.09,48,89],[98,65,55,-.085,50,89],[109,74,61,.1,58,92],
    [117,77,65,.165,62,95],[120,77,65,.165,62,95],[130,74,59,.085,60,91],[136,74,60,.09,60,92]
  ]);
  const [look,down]=key(f,[[0,-.17,.1],[4,-.17,.1],[9,.93,.87],[49,.93,.87],[54,1,-.9],[99,1,-.9],[103,.6,1],[117,.6,1],[129,.95,.78]]);
  const blink=gate(f,100,102)*(1-gate(f,102,105));
  const emotion=f<70?'calm':f<102?'wow':'focus';
  // Position of the shaft inside the closing fist. The desk hand leads, the ear hand trails.
  const [u,v,a,b]=key(f,[
    [0,119,124,95,125],[99,119,124,95,125],[104,121,117,94,123],
    [109,129,110,95,120],[115,134,132,100,133],[119,134,132,100,133],
    [130,134,132,98,122],[135,134,132,98,124]
  ]);
  return {f,x:R(x),y:R(y),tilt,blink,look,down,emotion,chest:R(chest),collar:R(collar),
    u:R(u)+move.dx,v:R(v)+move.dy,elbow:[R(a),R(b)],open:gate(f,100,109),grip:move.grip};
}
export function tiltHead(c,b,before){
  const src=new Uint32Array(c.getImageData(0,0,544,464).data.buffer);
  const under=new Uint32Array(before.data.buffer),mask=new Uint32Array(136*116);
  const A=Math.cos(b.tilt),B=Math.sin(b.tilt);
  for(let j=0;j<116;j++)for(let i=0;i<136;i++){
    const dx=i+.5-b.x,dy=j+.5-b.y;
    const x=Math.floor(b.x+dx*A+dy*B),y=Math.floor(b.y+dy*A-dx*B);
    if(x<0||y<0||x>=136||y>=116)continue;
    const k=(y*4+2)*544+4*x+2;
    if(under[k]!==src[k])mask[j*136+i]=src[k];
  }
  for(let j=0;j<116;j++)for(let i=0;i<136;i++){
    const k=j*136+i;let color=mask[k];
    if(!color&&mask[k+1]&&i<23&&j>15&&j<80)color=0xffe4c27c;
    if(!color)continue;
    for(let v=0;v<4;v++){const start=(j*4+v)*544+i*4;under.fill(color,start,start+4)}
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
  const {oval,patch}=pixels(c),k=b.open;
  c.save();c.globalAlpha=1-k;oval(110,127,14,2,'#963d374e');c.restore();
  sleeve(c,[b.chest+29,b.collar+12],b.elbow,[b.u-15,b.v-5],true);
  c.save();c.translate(b.u-15,b.v-5);
  const y=-2+6*k;
  oval(9,y,11+3*k,10+3*k,edge);oval(9,y,9+3*k,8+3*k,peach);oval(10,y-2,9+3*k,6+4*k,skin);
  if(!k){
    finger(c,10,-7,13,-7,4);finger(c,13,-7,18,-4,4);
    for(let i=0;i<3;i++)finger(c,13-i*2,-2+i*3,18-i*2,-4+i*4,3);
    oval(9,0,6,5,skin);finger(c,7,-3,13,-1,3);
    patch(shine,6,-8,6,1,12,-9,3,1);
  }else{
    finger(c,7,-3+14*k,13+6*k-4*b.grip,-1+18*k-5*b.grip,4);
  }
  c.restore();
}
// Knuckles come over the upper rim of the shaft. The thumb rolls up from below it.
export function closeFingers(c,b){
  const {oval,r}=pixels(c),k=b.open,g=b.grip;
  if(!k)return;
  c.save();c.translate(b.u,b.v);
  const on=(start,spread,bent)=>R(mix(mix(start,spread,k),bent,g));
  for(let i=3;i>=0;i--){
    const x=on(-3-i*2,7-4*i,8-6*i),y=on(-12+i*3,-8+i,-13+i*2);
    const u=on(3-i*2,[18,14,9,3][i],11-6*i),v=on([-9,-8,-4,0][i],[-5,-2,0,2][i],-5+3*i);
    finger(c,x,y,u,v,4);
    if(g>.2){oval(u,v-2,2,1,'#ffefab');r(x-1,y-3,3,1,shine)}
  }
  if(g>.18){
    const y=R(12-3*g);
    finger(c,-5,y,R(-4+10*g),R(y+2-6*g),5);oval(R(-5+10*g),R(y+1-6*g),2,1,shine);
  }
  c.restore();
}
export function nearArm(c,b){
  const {oval}=pixels(c);
  const d=b.tilt-.178,k=1,rest=gate(b.f,94,114);
  const x=25+b.x-64-R(15*d+2*k)+R(3*rest),y=89+b.y-57+R(4*k-24*d+23*rest),a=-1.58+d*.5-.08*k+.49*rest;
  sleeve(c,[b.chest-21,b.collar+18],[6+R((x-25)*.6+3*k),127+R((y-89)*.65)],[x,y],false);
  const point=(u,v)=>[R(x+Math.cos(a)*u-Math.sin(a)*v),R(y+Math.sin(a)*u+Math.cos(a)*v)];
  const P=point(9,0);
  oval(...P,11,10,dark);oval(...P,9,9,peach);
  for(let i=0;i<4;i++){
    const s=-6+i*4;
    const end=point(19+[0,4,3,0][i]+3+i-rest*(1+i),s*1.32);
    finger(c,...point(11,s),...end,4);
  }
  oval(...point(10,0),8,8,skin);oval(...point(12,-1),7,6,lit);
  finger(c,...point(6,4),...point(16,10),4);
  oval(...point(7,2),4,4,skin);oval(...point(11,-3),3,1,shine);
}
