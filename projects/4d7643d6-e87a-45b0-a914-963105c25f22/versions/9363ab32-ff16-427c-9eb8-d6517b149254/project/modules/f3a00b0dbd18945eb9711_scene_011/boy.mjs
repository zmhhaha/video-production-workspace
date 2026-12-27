import {key,R,gate,pixels,stroke} from './poses.mjs';
const dark='#382038',shade='#9e382c',pumpkin='#ed7826',gold='#ffbb37',cream='#fff095';
const edge='#612735',peach='#ed8154',skin='#ffbb78',lit='#ffda92',shine='#fff5b6';
export function boyPose(f){
  const [x,y,tilt]=key(f,[[0,58,59,.025],[10,59,60,.03],[19,58,59,.02],[29,52,55,-.065],[39,53,56,-.042],[49,52,58,-.028],[66,63,58,.155],[71,64,58,.18],[80,62,58,.158],[104,62,59,.16],[118,64,57,.186],[132,64,57,.178]]);
  const [look,down]=key(f,[[0,1,.95],[18,1,.95],[24,-.1,-.9],[31,.22,-.72],[58,.3,-.6],[67,.47,-.65],[132,.39,-.72]]);
  const [blink]=key(f,[[0,0],[18,0],[20,1],[22,0],[61,0],[68,1],[80,1],[85,0],[103,0],[108,.42],[116,0]]);
  const [chest,collar]=key(f,[[0,45,91],[19,46,91],[36,42,89],[51,42,90],[67,48,91],[112,48,91],[122,49,90]]);
  return {f,x:R(x),y:R(y),tilt,blink,look,down,chest:R(chest),collar:R(collar),emotion:f<66?'focus':'calm'};
}
// The actor has already painted onto the visible film canvas. Sample its changed cells
// about the neck on the same lattice so that even the leaning pose has square pixels.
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
  const [ex,ey,x,y]=key(b.f,[[0,103,111,133,102],[14,104,110,134,101],[18,104,111,134,102],[26,101,121,119,109],[35,94,126,103,119],[42,95,125,104,119]]);
  const {oval}=pixels(c);
  oval(110,127,14,2,'#963d374e');
  sleeve(c,[b.chest+29,b.collar+12],[ex,ey],[x,y],true);
  c.save();c.translate(R(x),R(y));
  const {patch}=pixels(c);
  const curl=gate(b.f,17,29);
  oval(9,-2,11,10,edge);oval(9,-2,9,8,peach);oval(10,-4,9,6,skin);
  finger(c,10,-7,18-5*curl,-9+2*curl,4);
  finger(c,17-4*curl,-9+2*curl,33-15*curl,-13+9*curl,4);
  for(let i=0;i<3;i++)finger(c,13-i*2,-2+i*3,18-i*2,-4+i*4,3);
  oval(9,0,6,5,skin);finger(c,7,-3,13,-1,3);
  patch(shine,6,-8,6,1,12,-9,3,1);
  c.restore();
}
export function nearArm(c,b){
  const {oval}=pixels(c);
  const [ex,ey,wx,wy,a,splay]=key(b.f,[[0,15,145,47,154,-.04,0],[37,15,145,47,154,-.04,0],[43,14,147,46,156,.045,0],[51,5,143,39,133,-.64,.28],[59,2,134,27,106,-1.22,.8],[66,5,128,24,90,-1.57,1],[71,6,127,25,89,-1.58,1],[81,5,128,23,90,-1.57,1],[105,5,128,23,91,-1.57,1],[118,6,127,25,89,-1.58,1]]);
  const x=R(wx),y=R(wy);
  if(b.f<53){c.save();c.globalAlpha=1-gate(b.f,43,53);oval(61,163,15,2,'#8132316d');c.restore()}
  sleeve(c,[b.chest-21,b.collar+18],[R(ex),R(ey)],[x,y],false);
  const point=(u,v)=>[R(x+Math.cos(a)*u-Math.sin(a)*v),R(y+Math.sin(a)*u+Math.cos(a)*v)];
  const P=point(9,0);
  oval(...P,11,10,dark);oval(...P,9,9,peach);
  for(let i=0;i<4;i++){
    const s=-6+i*4;
    const end=point(19+[0,4,3,0][i]+splay*(3+i),s*(1+.32*splay)+3*(1-splay));
    finger(c,...point(11,s),...end,4);
  }
  oval(...point(10,0),8,8,skin);oval(...point(12,-1),7,6,lit);
  finger(c,...point(6,4),...point(11+5*splay,7+3*splay),4);
  oval(...point(7,2),4,4,skin);oval(...point(11,-3),3,1,shine);
}
