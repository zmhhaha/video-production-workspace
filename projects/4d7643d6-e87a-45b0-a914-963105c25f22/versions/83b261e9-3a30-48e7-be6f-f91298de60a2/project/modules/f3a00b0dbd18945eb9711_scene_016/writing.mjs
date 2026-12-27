import {R,mix,gate,key} from './tools.mjs';
import {traces,firstLine} from './ink.mjs';

// Local frames. A gap after the second comma is a dry pass over the sheet.
const score=[];
function line(row,words,starts){
  [...words].forEach((ch,col)=>score.push({row,col,ch,start:starts[col],end:starts[col+1],marks:traces[ch]}));
}
line(1,'雨点儿一颗挨着一颗，噼里啪啦地敲着屋顶，',[2,8,13,17,20,26,31,36,39,45,49,54,58,62,67,71,76,80,84,89,92]);
line(2,'操场上很快就积起了一个个小水洼',[101,106,110,114,118,122,126,130,134,137,140,144,148,152,157,163]);
function paperPoint(page,col,row,i,j){
  const [x,y,s,t]=page,v=4.5*(row+.125+.049*j),u=col+.123+i*.049;
  return [x+s*(-.59*v+u*(6.6+.046*v)),y+t*v];
}
function count(g,f){
  if(f<g.start)return 0;
  const q=Math.min(1,(f-g.start+.46)/(g.end-g.start-.54));
  return Math.max(1,Math.round(g.marks.length*q));
}
function endPoint(page,g,f){
  const mark=g.marks[Math.max(0,count(g,f)-1)];
  return paperPoint(page,g.col,g.row,mark[0],mark[1]);
}
export function manuscript(c,m){
  const [x,y,s,t]=m.page;
  c.save();c.translate(x,y);c.scale(s,t);c.translate(-139,-143);firstLine(c);c.restore();
  c.save();c.scale(.25,.25);
  for(const g of score){
    const n=count(g,m.f);if(!n)break;
    c.fillStyle=m.f>=g.end+6?'#472238':m.f>=g.end?'#392039':'#281632';
    for(let i=0;i<n;i++){
      const [u,v,w]=g.marks[i],a=paperPoint(m.page,g.col,g.row,u,v);
      const width=Math.max(2,R(w*1.34*s));
      c.fillRect(R(a[0]*4-width*.5),R(a[1]*4-width*.5),width,width);
    }
  }
  c.restore();
}

const pair=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
function action(page,f){
  const old=[165,160],last=[234,137];
  if(f<2){
    return {guide:pair(old,paperPoint(page,0,1,7,7),f*.45),tip:pair(old,endPoint(page,score[0],2),f*.45),dip:0,lift:0};
  }
  const g=score.find(x=>x.start<=f&&f<x.end);
  if(g){
    const age=(f-g.start+.45)/(g.end-g.start),dip=Math.sin(age*Math.PI);
    const guide=paperPoint(page,g.col,g.row,age*17-1,g.ch==='，'?11:7.6);
    return {guide,tip:endPoint(page,g,f),dip,lift:0};
  }
  if(f<101){
    const t=gate(f,92,100),lift=30*Math.sin(Math.PI*(f-91)/10)**.82;
    const tip=pair(endPoint(page,score[19],91),endPoint(page,score[20],101),t);
    const guide=pair(paperPoint(page,19,1,14,11),paperPoint(page,0,2,1,7.6),t);
    tip[1]-=lift;guide[1]-=lift*.71;
    return {tip,guide,lift,dip:0};
  }
  const t=gate(f,162,167),tip=pair(endPoint(page,score[34],162),last,t);
  tip[1]-=3*Math.sin(t*Math.PI);
  return {tip,guide:pair(paperPoint(page,14,2,15,8),last,t),lift:0,dip:0};
}

// During the final pan, keep the left edge at its frame 141 position.
// Add the rightward travel to the width, expanding around the old vertical centre.
function readingLens(f){
  const [left,top,width]=key(f,[[0,404,223,808],[23,40,124,888],[46,80,124,920],[67,248,116,908],[77,238,98,1004],[91,166,64,1110],[94,166,64,1110],[102,0,78,1048],[118,28,112,960],[141,152,116,928],[164,282,128,928]]);
  const gain=f>141?left-152:0;
  return [left-gain,top-gain*9/32,width+gain];
}

export function motion(f){
  const rise=gate(f,0,28),flow=gate(f,0,14),wrap=gate(f,91,101),settle=gate(f,162,167);
  const page=key(f,[[0,166,141,1.9,3.1],[24,91,109,1.63,2.62],[46,71,109,1.63,2.62],[67,64,109,1.63,2.62],[91,57,103,1.54,2.6],[101,81,103,1.54,2.6],[119,83,105,1.67,2.75],[142,73,105,1.67,2.75],[158,60,106,1.7,2.8]]);
  const lens=readingLens(f);
  const {guide,tip,dip,lift}=action(page,f);
  const k=key(f,[[0,1],[22,.82],[65,.82],[92,.76],[101,.76],[122,.82],[165,.875]])[0];
  // A turn of the wrist brings the point back to the left while the shoulder follows more slowly.
  const reach=Math.min(1,Math.max(0,(guide[0]-87)/166));
  const turnBack=gate(f,93,99)*(1-gate(f,102,120));
  const angle=mix(1.4,mix(1.49,.94,reach)+.014*dip,flow)*(1-settle)+1.05*settle+.51*turnBack;
  const cx=R(4*mix(guide[0]-mix(8,5,flow),228,settle))*.25;
  const cy=R(4*mix(guide[1]-26-flow*(4.2+9.4*wrap)+dip*1.5,97,settle))*.25;
  const u=cx-R(59*Math.cos(angle)+9.5*Math.sin(angle))*k;
  const v=cy-R(59*Math.sin(angle)-9.5*Math.cos(angle))*k;
  const follow=Math.min(u-58,.66*u-39);
  const lean=key(f,[[66,76],[83,82],[90,76],[95,60],[99,25],[103,18],[118,27]])[0];
  const weight=gate(f,65,82)*(1-gate(f,107,120));
  const x=R(mix(53,mix(follow,lean,weight),rise));
  const y=R(mix(57,56-8*gate(f,70,91)*(1-gate(f,102,119))+2*Math.cos(f*.084),rise));
  const side=R(mix(91,page[0]-10,rise)),desk=110-R(96*rise);
  const speech=f<2||f>=163||f>=45&&f<=48||f>=90&&f<=100?0:.52+.42*Math.cos((f-3)*1.46);
  const boy={f,x,y,chest:R(x-10-13*rise),collar:R(y+30-4*rise),scale:mix(2.25,1.94,rise),
    look:mix(.68,.9,flow)-.75*gate(f,85,92)*(1-gate(f,98,105)),tilt:.125+.059*flow+.026*Math.sin(f*.17),
    blink:Math.max(0,1-Math.abs(f-47)/3,1-Math.abs(f-95)/2.4,1-Math.abs(f-135)/2.6),
    emotion:f<6?'calm':'focus',speech,u,v,k,turn:1,
    elbow:[R(mix(98,(x+u)*.5+3,rise)),R(mix(109,Math.min(page[1]-20,78+5*reach+v*.05-lift*.47),rise))]};
  const trail=gate(f,89,96)*(1-gate(f,96,104));
  const spirit={x:43+R(4*trail-2*flow*Math.sin(f*.091)*(1-settle)),y:-46+R(6*flow+3*trail+1.5*flow*Math.sin(f*.21)*(1-settle)+2*settle),
    lean:2-R(3*trail),turn:-3,look:-.89+.52*flow-.55*trail,up:-1,alarm:.32*trail,
    lid:.02+.14*flow*(1-settle)+.69*Math.max(0,1-Math.abs(f-48)/2.8,1-Math.abs(f-94)/2.6),a:[-7,0],b:[7,0]};
  return {f,rise,lens,desk,side,page,tip,dip,lift,cx,cy,u,v,k,angle,boy,spirit};
}
