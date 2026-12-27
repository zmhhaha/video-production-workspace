import {spots,blot} from './track.mjs';
import {R,seed,gate} from './poses.mjs';

// Each row gives the contact frame, target cell, final reach across the track,
// and optionally the slant of a narrow seam in the ground.
const count=[4,29,56];
const score=spots.map(([x,y],i)=>[count[i],x,y,[28,32,32][i]]);
score.push(
  [16,122,96,10],[22,145,87,9],[39,200,125,11],[45,146,99,10],[50,184,113,12],
  // At the third beat the fine drops catch the lips of the old prints.
  [56,216,105,22,-.58],[59,156,103,21,.51],[63,232,95,19],[65,169,100,21],
  [67,210,94,20],[68,149,114,18],[70,226,116,19],[72,182,92,24],
  [73,244,106,17],[74,168,119,18],[76,199,99,21],[78,156,91,19],
  // Leave a little space over the old seams for the second look.
  [82,267,94,12],[87,166,109,12],[89,127,87,14],[91,235,96,12],
  [94,217,123,17],[97,260,80,16],[101,113,97,16],[104,180,130,18],
  [107,138,78,16],[109,245,111,18],[113,210,85,17],[116,125,115,18],
  [118,270,90,16],[121,166,84,16],
  // The rain reaches the side of the T. Individual taps get closer together.
  [123,108,90,18],[125,240,72,17],[126,147,123,21],[128,194,80,18],
  [130,120,77,18],[132,216,130,20],[133,262,107,17],[135,102,106,17],
  [137,176,134,20],[138,243,90,18],[140,150,72,19],[141,126,126,19],
  [143,268,75,17],[145,191,138,19],[146,227,77,18],[147,100,85,18],
  [149,233,120,19],[150,117,107,20],[152,280,98,16],[153,164,128,21],
  [155,180,80,19],[156,98,118,16],[157,254,102,16],[158,203,132,20],
  [160,134,71,18],[162,227,89,14],[163,106,76,17],[164,170,110,21],
  [165,247,121,15],[167,195,76,17],[168,142,133,15],[169,277,86,18],
  [171,179,127,15],[172,222,118,20],[173,110,119,17],[175,262,84,14],
  [177,151,96,16],[178,226,75,18],[180,98,106,13],[182,186,133,17]
);
export function contacts(f){
  return score.map(([at,x,y,radius,seam=0],id)=>({x,y,radius,seam,id,age:f-at,large:id<3}));
}

// The pore pattern belongs to the clay as the size and number of impacts change.
function wick(field,drop){
  const {age,x,y,radius,id,large,seam}=drop;
  if(age<0)return;
  let reach=.12+.62*gate(age,0,6)+.26*gate(age,3,15);
  if(large)reach=.65+.21*gate(age,0,4)+.14*gate(age,2,17);
  if(seam)reach=.24+.45*gate(age,0,5)+.31*gate(age,2,14);
  const a=reach*radius,stretch=large?[1.39,1.41,1.37][id]:1.21+.23*seed(id*19);
  const b=a/stretch,spread=seam?1.56:1;
  const left=Math.max(83,Math.floor(x-a*spread-5)),right=Math.min(319,Math.ceil(x+a*spread+5));
  const top=Math.max(55,Math.floor(y-b-4)),bottom=Math.min(179,Math.ceil(y+b+4));
  for(let j=top;j<=bottom;j++){
    const dx=(.09+seam)*(j-y)+.85*Math.sin(.62*j+.012*x);
    for(let i=left;i<=right;i++){
      const p=320*j+i;
      const coast=1.45*(seed(p+917)-.5)+.67*Math.sin(i*.52+j*.16)+.55*Math.sin(i*.27-j*.43);
      const fibre=.73*Math.cos(.19*i+.22*j)+.48*Math.sin(.51*i-.33*j);
      const depth=a-Math.sqrt(((i-x-dx)*(seam?.84:1))**2+((j-y)*stretch)**2)+coast+fibre;
      if(depth>field[p])field[p]=depth;
    }
  }
  // A little spray settles on the grit beyond the ragged edge of the soaked area.
  if(large||age<6||id<8)return;
  for(let k=0;k<8;k++){
    const key=id*401+k,t=seed(key)*6.283,rad=radius*(.87+.47*seed(21*key));
    const u=R(x+Math.cos(t)*rad),v=R(y+Math.sin(t)*rad/stretch);
    if(u<84||v<56||u>=318||v>=179)continue;
    const p=u+320*v;
    field[p]=Math.max(field[p],1.2+seed(key*7)*2.5);
    if(k%3===0)field[p+1]=Math.max(field[p+1],1.25);
    if(k%5===0)field[p+321]=Math.max(field[p+321],.9);
  }
}
const edge=['','#a33d3b','#873441','#833444','#713042','#692a3d'];
function stain(p,x,y,d,prior){
  if(d<=0)return '';
  const rank=d<.96?1:d<2.4?2:d<4.35?3:d<5.6?4:d<8?5:6;
  if(prior>=rank)return '';
  const coarse=Math.sin(.083*x+.09*y)+.75*Math.cos(.151*y-.03*x)+.43*Math.sin(.37*y+.075*x);
  let col=rank===6?(coarse<-.85?'#61283d':coarse>.9?'#702b3f':'#67283e'):edge[rank];
  if(rank>=3){
    const grain=seed(7173+Math.floor(x/2)+y*199);
    if(grain<.029)col='#893849';
    if(grain>.978)col='#562439';
    if(seed(p*5+235)>.989)col='#98434b';
  }
  return col;
}
export function absorb(c,rain){
  const old=new Uint8Array(320*180),field=new Float32Array(320*180);
  for(const [i,[x,y,a,b]] of spots.entries())blot(c,x,y,a,b,i,old);
  for(const drop of rain)wick(field,drop);
  // Shade a single silhouette after combining all the arrivals. Overlap cannot leave rings.
  for(let y=55;y<180;y++){
    let start=83,last='';
    for(let x=83;x<=320;x++){
      const p=320*y+x;
      const col=x===320?'':stain(p,x,y,field[p],old[p]);
      if(last===col)continue;
      if(last){c.fillStyle=last;c.fillRect(start,y,x-start,1)}
      start=x;last=col;
    }
  }
}
