import {key,R,pixels,stroke,gate} from './poses.mjs';
const dark='#382038',shade='#9e382c',pumpkin='#ed7826',gold='#ffbb37',cream='#fff095';
const edge='#612735',peach='#ed8154',skin='#ffbb78',lit='#ffda92',shine='#fff5b6';
export function boyPose(p){
  const {f,reply,u,v,turn,carry}=p;
  const [x,y,tilt,chest,collar]=reply?key(f,[[114,59,51,.07,48,82],[120,57,48,-.012,48,82],[125,63,57,.204,50,86],[132,59,51,.051,48,83],[150,53,57,.125,43,87]]):key(f,[[0,74,60,.09,60,92],[5,75,62,.127,61,93],[12,71,53,-.036,57,86],[21,70,53,-.03,56,87],[32,64,56,.045,52,88],[50,59,59,.12,47,91]]);
  const [look,down]=key(f,[[0,.95,.78],[7,.95,.78],[14,.93,.3],[32,1,.35],[48,.84,1],[113,.84,1],[117,.9,.95],[132,.87,.95],[146,.68,1]]);
  const blink=Math.max(gate(f,4,6)*(1-gate(f,6,9)),gate(f,121,124)*(1-gate(f,124,127)));
  const emotion=f<7?'focus':f<14?'wow':f<21?'happy':'calm';
  const [a,b]=reply?key(f,[[114,117,101],[130,117,101],[144,100,99],[155,98,109]]):key(f,[[0,98,124],[22,100,123],[47,111,118],[64,114,117]]);
  const [speech]=key(f,[[0,0],[3,.7],[6,0],[12,0],[18,0],[21,.58],[25,0],[29,.74],[33,.2],[36,.97],[40,0],[44,.65],[48,.16],[51,.85],[56,.4],[60,0],[68,0],[72,.62],[76,.86],[78,.44],[81,.78],[85,.4],[90,.83],[94,.21],[99,.9],[103,.3],[108,.68],[111,0],[120,0],[123,.88],[127,0],[132,.65],[136,.34],[139,.9],[142,.27],[146,.64],[149,.31],[153,.8],[156,0]]);
  return {f,x:R(x),y:R(y),tilt,blink,look,down,emotion,chest:R(chest),collar:R(collar),speech,elbow:[R(a),R(b)],u,v,turn,carry};
}
export function speaking(c,b){
  if(b.speech<.1||b.emotion==='wow'||b.emotion==='happy')return;
  const {r}=pixels(c),w=R(7+8*b.speech),h=R(2+8*b.speech);
  const x=b.x+14-R(w/2),y=b.y+24-R(h/2);
  r(b.x+6,b.y+19,17,9,lit);r(b.x+7,b.y+28,15,2,skin);
  r(x+2,y,w-4,h+1,dark);r(x,y+1,w,h-2,dark);r(x+2,y+2,w-4,h-2,'#983047');
  if(w>10)r(x+2,y+1,w-4,2,'#fff8cb');
  r(x+3,y+h-2,w-6,2,'#ff7771');r(x+3,y+h+1,w-5,1,peach);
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
  const {oval}=pixels(c),w=[b.u-15,b.v-5+10*b.turn];
  sleeve(c,[b.chest+29,b.collar+12],b.elbow,w,true);
  c.save();c.translate(b.u-15,b.v-5);
  const y=4+R(2*b.turn);
  oval(9,y,14,13,edge);oval(9,y,12,11,peach);oval(10,y-2,12,10,skin);
  finger(c,7,11,15,12,4);c.restore();
}
// The thumb and upper knuckles are sampled with the rotating shaft.
export function closeFingers(c){
  const {oval,r}=pixels(c);
  c.save();c.translate(134,132);
  for(let i=3;i>=0;i--){
    const x=8-6*i,y=-13+i*2,u=11-6*i,v=-5+3*i;
    finger(c,x,y,u,v,4);oval(u,v-2,2,1,'#ffefab');r(x-1,y-3,3,1,shine);
  }
  finger(c,-5,9,6,5,5);oval(5,4,2,1,shine);c.restore();
}
export function nearArm(c,b){
  const {oval}=pixels(c);
  const d=b.tilt-.178,k=1,rest=1;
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
