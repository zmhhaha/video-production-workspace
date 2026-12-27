import {R,pixels,stroke,gate} from './tools.mjs';
import {loose} from './comma.mjs';
const dark='#382038',shade='#9e382c',pumpkin='#ed7826',gold='#ffbb37',cream='#fff095';
const edge='#612735',peach='#ed8154',skin='#ffbb78',lit='#ffda92',shine='#fff5b6';
export function speaking(c,b){
  if(b.speech<.18)return;
  const {r}=pixels(c),w=R(6+6*b.speech),h=R(2+6*b.speech);
  const x=b.x+R(6.4*b.scale)-R(w/2),y=b.y+R(11*b.scale)-R(h/2);
  r(x-1,y-1,w+2,h+2,lit);
  r(x+2,y,w-4,h+1,dark);r(x,y+1,w,h-2,dark);r(x+2,y+2,w-4,h-2,'#983047');
  if(w>10)r(x+2,y+1,w-4,2,'#fff8cb');
  r(x+3,y+h-2,w-6,2,'#ff7771');r(x+3,y+h+1,w-5,1,peach);
}
export function tiltHead(c,b,before){
  const src=new Uint32Array(c.getImageData(0,0,576,464).data.buffer);
  const under=new Uint32Array(before.data.buffer),mask=new Uint32Array(144*116);
  const A=Math.cos(b.tilt),B=Math.sin(b.tilt);
  for(let j=0;j<116;j++)for(let i=0;i<144;i++){
    const dx=i+.5-b.x,dy=j+.5-b.y;
    const x=Math.floor(b.x+dx*A+dy*B),y=Math.floor(b.y+dy*A-dx*B);
    if(x<0||y<0||x>=144||y>=116)continue;
    const k=(y*4+2)*576+4*x+2;
    if(under[k]!==src[k])mask[j*144+i]=src[k];
  }
  for(let j=0;j<116;j++)for(let i=0;i<144;i++){
    const k=j*144+i;let color=mask[k];
    if(!color&&mask[k+1]&&i<23&&j>15&&j<80)color=0xffe4c27c;
    if(!color)continue;
    for(let v=0;v<4;v++){const start=(j*4+v)*576+i*4;under.fill(color,start,start+4)}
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
  const {oval}=pixels(c),w=[b.u-15*b.k,b.v+5*b.k];
  sleeve(c,[b.chest+29,b.collar+12],b.elbow,w,true);
  c.save();c.translate(b.u,b.v);c.scale(b.k,b.k);c.translate(-15,-5);
  oval(9,6,14,13,edge);oval(9,6,12,11,peach);oval(10,4,12,10,skin);
  finger(c,7,11,15,12,4);c.restore();
}
function closeFingers(c){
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
  const d=b.tilt-.178;
  const x=25+b.x-64-R(15*d+2)+3-R(10*gate(b.f,0,30)),y=89+b.y-57+R(27-24*d),a=-1.17+d*.5;
  sleeve(c,[b.chest-21,b.collar+18],[6+R((x-25)*.6+3),127+R((y-89)*.65)],[x,y],false);
  const point=(u,v)=>[R(x+Math.cos(a)*u-Math.sin(a)*v),R(y+Math.sin(a)*u+Math.cos(a)*v)];
  const P=point(9,0);oval(...P,11,10,dark);oval(...P,9,9,peach);
  for(let i=0;i<4;i++){
    const s=-6+i*4,end=point(21+[0,4,3,0][i],s*1.32);
    finger(c,...point(11,s),...end,4);
  }
  oval(...point(10,0),8,8,skin);oval(...point(12,-1),7,6,lit);
  finger(c,...point(6,4),...point(16,10),4);
  oval(...point(7,2),4,4,skin);oval(...point(11,-3),3,1,shine);
}

// Rotate the same compressed tuft, inscription and curled fingertips around the grip.
export function rod(c,m,draw){
  const box=[65*4,90*4,150*4,80*4];
  const ground=c.getImageData(...box);
  c.clearRect(65,90,150,80);
  c.save();c.translate(163,121);c.scale(1.75,1.75);c.translate(-161,-121);draw();c.restore();
  const plane=c.getImageData(...box),ink=new Uint32Array(plane.data.buffer);
  for(let x=172;x<205;x++){
    const dy=R(19*Math.max(0,(x-173)/28)**1.6)*4;
    for(let y=55*4-1;y>=6*4;y--){
      const i=y*600+(x-65)*4;
      for(let n=0;n<4;n++)ink[i+n]=y-dy<24?0:ink[i+n-dy*600];
    }
  }
  c.putImageData(plane,box[0],box[1]);loose(c);closeFingers(c);
  const tile=new Uint32Array(c.getImageData(...box).data.buffer);c.putImageData(ground,box[0],box[1]);
  const left=Math.max(0,R(m.u*4)-310),width=620;
  const dst=c.getImageData(left,0,width,720),field=new Uint32Array(dst.data.buffer);
  const A=Math.cos(m.angle)/m.k,B=Math.sin(m.angle)/m.k;
  for(let j=0;j<720;j++){
    const dy=j+.5-m.v*4;
    for(let i=0;i<width;i++){
      const dx=left+i+.5-m.u*4;
      const x=Math.floor(276+dx*A+dy*B),y=Math.floor(168+dy*A-dx*B);
      if(x<0||y<0||x>=600||y>=320)continue;
      if(x>448&&dy>4*(m.cy-m.v+5*m.k))continue;
      const col=tile[y*600+x];if((col>>>24)>98)field[j*width+i]=col|0xff000000;
    }
  }
  c.putImageData(dst,left,0);
}
