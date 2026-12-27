import {R,key,gate,mix,pixels} from './poses.mjs';
const edge='#672537',peach='#ffbb78',gold='#ffda92',warm='#ed8155',cream='#fff4bb';
const ink='#392039',honey='#ed7826',yellow='#ffbb37',sun='#fff095',rim='#a3f5e7';
// Paint each sleeve around a shoulder, elbow and wrist. Only the second half
// of the writing arm comes around in front of the desk. The near arm is free.
export function sleeve(c,S,E,W,part){
  const {oval,cord,line}=pixels(c),front=part==='whole';
  const segments=[];
  if(part!=='lower')segments.push([S,E,[(S[0]+E[0])/2-3,(S[1]+E[1])/2]]);
  if(part!=='upper')segments.push([E,W,[(W[0]+E[0])/2,(W[1]+E[1])/2+2]]);
  for(const [radius,col,dy] of [[13,ink,0],[11,'#b0432e',0],[11,honey,-1],[9,front?yellow:'#ffa82b',-3],[4,'#ffda4d',-7],[1,sun,-11]]){
    for(const [a,b,m] of segments)cord(a,b,m,radius-(front?0:1),col,dy);
  }
  if(part==='upper')return;
  const angle=Math.atan2(W[1]-E[1],W[0]-E[0]),a=Math.cos(angle),b=Math.sin(angle);
  const pt=(u,v)=>[W[0]+u*a-v*b,W[1]+u*b+v*a];
  const bar=(u,v,j,k,w,col)=>{const A=pt(u,v),B=pt(j,k);line(A[0]-w/2,A[1]-w/2,B[0]-w/2,B[1]-w/2,w,col)};
  bar(-16,5,-12,0,2,honey);bar(-20,1,-15,0,2,honey);
  bar(-5,-8,-5,8,12,ink);bar(-5,-8,-5,8,9,honey);bar(-5,-9,-5,3,9,'#ffcc43');
  for(let j=-8;j<0;j+=4)bar(j,-9,j,9,1,'#dc6b21');
  bar(-9,-11,-1,-11,2,sun);bar(-8,-12,-4,-12,1,rim);
  if(front){oval(S[0]-4,S[1]-8,4,2,sun);oval(S[0]-6,S[1]-9,2,1,rim)}
}
export function farPalm(c,[x,y,angle,open,size]){
  const {oval}=pixels(c);
  c.save();c.translate(R(x),R(y));c.scale(size,size);
  oval(-4,-1,15,12,edge);oval(-4,-2,13,10,warm);oval(-4,-4,12,8,peach);oval(-5,-7,9,4,gold);
  c.restore();
}
// Same three curled fingers as the writing insert. Move them in the frame
// of the shaft. Extend the pads over the table edge as the hand comes back.
export function clasp(c,[x,y,angle,open,size,retreat]){
  const {oval,cord,r}=pixels(c),a=Math.cos(angle),b=Math.sin(angle);
  c.save();c.translate(R(x),R(y));c.scale(size,size);
  const P=(u,v)=>[a*u+b*v,b*u-a*v];
  for(let i=1;i>=-1;i--){
    const u=i*6,A=P(u-1,7),B=P(u-1+open*2,-2-4*open-(7-i*i)*retreat),M=P(u+2,4-6*retreat);
    cord(A,B,M,5,edge);cord(A,B,M,3,warm);cord(A,B,M,3,i===1?peach:gold,-1);
    oval(A[0],A[1]-2,2,1,cream);r(B[0]-2,B[1]-2,3,2,peach);
  }
  const A=[-13,1],B=[-2+3*open-7*retreat,1+open*4+5*retreat],M=[-6-5*retreat,5];
  cord(A,B,M,5,edge);cord(A,B,M,4,warm);cord(A,B,M,3,peach,-1);cord(A,B,M,2,gold,-2);
  oval(B[0]-1,B[1]-1,2,1,'#ffca8c');r(B[0]-3,B[1]-3,4,1,cream);c.restore();
}
// Screen-space pads. The first pad stays on one grain of wood until the
// second has taken the weight. The wrist and knuckles keep moving over it.
function padPath(f){
  return key(f,[[0,60,132,24,133],[45,61,132,25,133],[70,62,131,25,132],[83,59,129,23,132],[90,63,121,26,127],[95,72,133,32,136],[97,74,135,33,137],[101,80,129,39,134],[105,87,134,44,137],[107,88,135,45,138],[112,92,132,49,136],[117,94,133,51,136],[121,91,135,48,137],[124,88,132,43,136],[127,95,141,49,142],[130,98,145,52,144],[134,79,147,31,143],[138,57,137,16,132],[141,54,126,16,127],[143,56,128,18,128]]);
}
export function race(c,f,S){
  const {oval,cord,r,line}=pixels(c);
  const [x,y,ex,ey]=padPath(f),G=(a,b)=>gate(f,a,b);
  const ready=G(82,93),flat=G(120,127);
  const W=[x-14,y-3],E=[ex,ey];
  const [backX,backY,kneeX,kneeY,frontX,frontY,shinX,shinY]=key(f,[
    [82,58,141,53,137,73,140,74,134],
    [91,69,149,67,138,90,142,90,130],
    [95,71,161,66,148,91,145,95,136],
    [98,71,161,71,149,94,145,97,138],
    [101,71,161,76,144,103,150,101,133],
    [105,71,161,78,147,110,161,104,143],
    [107,71,161,78,149,110,161,105,144],
    [112,74,146,85,148,110,161,107,142],
    [116,80,147,91,151,110,161,108,144],
    [121,93,157,88,145,110,161,106,146],
    [127,115,155,106,149,119,154,111,146]
  ]);
  const [tilt]=key(f,[[123,.25],[127,.08],[130,.09],[134,.21],[138,.47],[141,.26],[143,.24]]);
  const P=(a,b)=>[x+a*Math.cos(tilt)-b*Math.sin(tilt),y+b*Math.cos(tilt)+a*Math.sin(tilt)];
  const blend=(v,u,z)=>[mix(v[0],u[0],z),mix(v[1],u[1],z)];
  const limb=(i,M,B)=>{
    const a=blend([x+5-i*4,y+4],P(6,i*4-5),flat);
    const m=blend(blend([x+11-i*3,y+5],M,ready),P(19-i,4*i-5),flat);
    const b=blend(blend([x+10-i*4,y+8],B,ready),P([28,30,27,22][i],i*5-5),flat);
    return [a,m,b];
  };
  const fingers=[limb(0,[shinX,shinY],[frontX,frontY-4]),limb(1,[kneeX,kneeY],[backX,backY-4]),limb(2,[x-5,y+10],[x-6,y+8]),limb(3,[x-10,y+7],[x-11,y+5])];
  fingers[1][0]=blend([x-3,y+5],P(6,-1),flat);
  oval((ex+x)/2-3,146+ready*13,24,3,'#9e3d3e45');
  c.save();c.globalAlpha=ready*(1-G(120,124));
  for(const [px,py] of [[backX,backY],[frontX,frontY]]){
    oval(px-2,162,7,1,'#8537365e');if(py>158)oval(px,162,5,1,'#692234ab');
  }
  c.globalAlpha=flat;oval(x+11,162,21,2,'#9d36354d');c.restore();
  sleeve(c,S,E,W,'whole');
  // One dry sweep. Its two short glints follow the actual return path
  // and are gone before the final look.
  if(f>=132&&f<=140){
    for(let i=0;i<2;i++){
      for(let j=0;j<=17;j++){
        const k=f-1.8-j*.19;if(k<129)continue;
        const [a,b]=padPath(k);r(a+21-j*.12,b+10+6*i-j*.15,j<12?3:2,j<8?2:1,i?'#ffe894':'#fff9be');
      }
    }
  }
  function digit(i,pass){
    const [A,M,B]=fingers[i],w=i>1?3:4;
    if(pass===0){cord(A,M,A,w,edge);cord(M,B,M,w,edge);return}
    const tint=i===1&&flat<.5?'#f9a468':peach;
    for(const [U,V] of [[A,M],[M,B]]){
      cord(U,V,U,w-1,warm);cord(U,V,U,w-2,tint,-1);
      line(U[0],U[1]-w+1,V[0],V[1]-w+1,1,gold);
    }
    oval(B[0],B[1]-1,w-2,1,gold);
  }
  for(let i=0;i<4;i++)digit(i,0);
  oval(x-2,y,15,11,edge);oval(x-2,y,13,10,warm);oval(x-2,y-2,13,8,peach);oval(x-2,y-5,11,5,gold);
  for(let i=0;i<4;i++)digit(i,1);
  if(flat>.5)for(let i=0;i<3;i++){const a=P(12,5*i-3),b=P(i===2?21:26,5*i-2);line(...a,...b,1,'#a84940')}
  const A=[x-6,y-4],B=blend([x+8,y+1],P(18,-11),flat),M=blend([x+5,y-9],P(6,-11),flat);
  cord(A,B,M,5,edge);cord(A,B,M,4,warm);cord(A,B,M,3,gold,-1);oval(B[0],B[1]-1,2,1,cream);
  oval(x-7,y-1,5,5,peach);r(x-10,y-7,5,2,cream);
  if(ready<.5){for(let j=0;j<3;j++){r(x-2+5*j,y+5,1,5,'#b85348');r(x-1+5*j,y+4,2,1,gold)}}
  for(const [hit,px] of [[95,71],[105,110]]){
    const d=f-hit;if(d>=0&&d<=3){
      for(const sign of [-1,1]){const a=px+sign*(6+d*2);line(a,159-d,a+sign*(4-d),155-d,1,'#fffaab');r(a,162,3-d,1,cream)}
    }
  }
}
