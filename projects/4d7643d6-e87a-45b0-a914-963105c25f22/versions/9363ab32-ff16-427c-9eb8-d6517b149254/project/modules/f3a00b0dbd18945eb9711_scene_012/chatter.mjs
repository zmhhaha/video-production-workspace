import {zinc} from './zinc.mjs';
import {R,pixels,seed,gate} from './poses.mjs';

// Contact frame, foot on the sheet, size. The two volleys answer one another.
// The light in-between notes sit higher on the sheet, clear of the studs.
const beats=[
  [-6,126,99,.46],[-3,212,83,.56],[-1,71,92,.34],
  [2,96,119,1.08],[4,171,69,.46],[6,217,106,.87],[8,69,77,.42],
  [10,122,94,.93],[12,242,79,.44],[14,187,114,.82],[16,82,126,.52],
  [18,222,108,1.13],[19,103,71,.47],[21,126,118,.93],[23,180,85,.63],
  [25,78,98,.86],[26,242,120,.4],[29,199,98,1.02],[30,103,116,.57],
  [33,117,81,.76],[35,235,90,.69],[37,83,122,.65],[39,174,98,.47],
  [42,214,112,.91],[44,78,88,.44],[46,125,107,.75],[48,208,70,.43],
  [50,93,127,.89],[53,178,83,.67],[55,236,108,.81],[56,120,73,.37],
  [59,104,101,.79],[61,187,119,.67],[63,80,78,.44],[65,214,87,.88],
  [67,130,116,.94],[69,246,117,.4],[71,93,88,.62],[73,188,107,.98],
  [74,67,108,.48],[76,230,72,.45],[78,105,120,1.07],[80,123,81,.58],
  [82,222,104,1.04],[84,81,89,.55],[85,171,71,.39],[87,127,111,.95],
  [89,240,91,.53],[91,93,125,.72],[92,188,103,.88],[95,114,80,.7],
  [97,226,113,1],[99,78,92,.4],[101,188,78,.6],[103,103,117,.72]
];
const navy='#235381',sea='#167cc1',azure='#35bcf2',glow='#8cf6ff',ice='#d4ffff',white='#fffff8';

// Follow the corrugation coordinate down to the fold. On the inboard stream
// the raised shoulder of the right fastener diverts water around its rim.
function rill(p,f,at,x,y,d){
  const {r,oval}=p;
  const row=y-62+.11*x;
  const drift=.54+.56*(x-121-.54*row)/(96+.56*row);
  const slope=drift/(1-.11*drift);
  const front=Math.max(0,(f-at)*1.45);
  for(let i=0;i<=front;i++){
    const v=y+i;
    const bend=x===186 ? 16*gate(v,114,134)-8*gate(v,145,165) : 0;
    const u=R(x+slope*i+bend+1.5*Math.sin(i*.21+x)+.7*Math.sin(i*.52));
    if(v+R(.11*u)>183)break;
    const k=(i+400-f*1.68+x*5)%29;
    const w=R((d+1.1*Math.sin(.27*i)+.6*Math.cos(.6*i)+1.5*(k<5))*Math.min(1,.4+(front-i)/7));
    r(u-w-2,v,2*w+5,1,'#2a537a55');r(u-w,v,w*2+1,1,'#3f7196');
    r(u-w+1,v,w*2-1,1,k<6?'#5eb4d2':'#5496b5');
    r(u+R(w*.3),v,2,1,k<8?'#aff4f4':'#81cbdc');
    if(k<3)r(u+1,v,2,1,white);
    if(i===Math.floor(front)){oval(u,v,3,2,navy);oval(u,v-1,2,1,glow);r(u,v-1,2,1,white)}
  }
}
function film(p,f){
  const {r,oval}=p;
  // The cold blue half-shadow stops on the slope. Dry outer folds keep the sun.
  for(let x=0;x<320;x++){
    const m=(x-151)/123;if(Math.abs(m)>1)continue;
    const top=62-R(x*.11);
    const reach=R(122*Math.sqrt(1-m*m));
    r(x,top,1,reach,'#265ca42d');
    if(reach>42)r(x,top+5,1,reach-39,'#28538823');
  }
  for(const [at,x,y,s] of beats){
    if(at>f)break;
    const wet=s*(.24+.76*gate(f-at,0,8));
    const w=R(23*wet),h=R(8*wet);
    oval(x,y,w,h,'#244d763a');oval(x,y,w-3,h-1,'#24608a52');
    if(f>at+7)r(x-w*.3,y+h-2,w*.75,1,'#91cddb97');
  }
  rill(p,f,-9,96,125,4);rill(p,f,-4,223,111,5);
  if(f>14)rill(p,f,14,186,112,2.6);
  if(f>25)rill(p,f,25,76,99,2.4);
  if(f>42)rill(p,f,42,212,113,2.5);
  if(f>59)rill(p,f,59,105,100,2.3);
  for(let i=0;i<68;i++){
    const x=R(58+seed(6*i)*187),y=R(57+seed(i*13+9)*76);
    if(x<125+.53*(y-46)+10&&x>125+.53*(y-46)-18)continue;
    if(i%3===0)r(x-1,y+1,4,1,'#537898');
    r(x,y,1+i%3,1,'#b3e6ea');
    if((f+17*i)%37<4)r(x,y-1,2,2,white);
  }
}
function fall(p,x,y,s,n,id){
  const {r,oval,line}=p;
  const v=R(y+n*(12+seed(4*id)*5)+.19*n*n);
  if(v<0||n< -13)return;
  const slope=.115+.06*seed(32+id),u=R(x+(v-y)*slope);
  const length=R(12+21*s),w=R(2.8*s);
  for(let j=length;j>=4;j--){
    const a=u-R(j*slope);
    if(j<length-3)r(a-1,v-j,2,1,'#247ac3a1');
    r(a,v-j,1,1,j>length*.65?glow:ice);
    if(j<length*.46&&w>1)r(a+1,v-j,1,1,white);
  }
  oval(u,v-w-2,w,w+2,sea);oval(u,v-w-2,w-1,w+1,azure);
  r(u,v-w-4,1+(w>1),w+2,white);r(u-1,v-1,2,1,glow);
  if(s>.68)line(u-1,v-w*2-2,u-2,v-w*2-6,1,glow);
}
function pearl(p,x,y,k){
  const {oval,r}=p;
  if(k<1){r(x,y,1,2,sea);r(x,y,1,1,white);return}
  oval(x,y,k,k+1,sea);oval(x,y,k-1,k,glow);r(x,y-k,Math.min(2,k),k+1,white);
}

// One instantaneous transition at age zero. The two high ends curl outwards,
// shed their beads and fold in, leaving the low reflected streak on the metal.
function crown(p,x,y,s,n,id){
  const {oval,r,line}=p;
  const side=id%2?1:-1;
  const height=[.09,.49,.86,1,.94,.78,.56,.32,.15,.06,0,0,0][n];
  const w=R(s*[8,12,15,18,21,23,22,21,18,15,12,10,7][n]);
  const h=s*(19+5*seed(id+10))*height;
  const a=R((8+n*2.2)*s),b=R(1+s*n*.34);
  if(n<9){
    oval(x,y+1,w*.76,Math.max(1,s*4),navy);
    oval(x,y,w*.72,Math.max(1,s*3),azure);
  }
  if(n>0){
    for(const sign of [-1,1]){
      const tip=x+sign*a;
      r(tip-2,y,5,1,'#56b6de');r(tip-1,y-1,3,1,ice);
      line(tip-sign*2,y+1,tip-sign*R(a*.4),y+b,1,n<8?glow:'#81ccdc');
      if(n<8)line(tip-sign*3,y+1,tip-sign*R(a*.28),y+b-1,1,white);
    }
  }
  if(n<10){
    const spike=(q,b,d)=>Math.max(0,1-Math.abs(q-b)/d)**2;
    const mid=(seed(id*19+2)-.5)*.32;
    for(let j=-w;j<=w;j++){
      const t=j*side/w,z=Math.abs(t);
      const up=.2+.07*Math.sin(10*t+id)+.74*spike(t,mid,.33)+.54*spike(t,-.51,.29)+.35*spike(t,.4,.23)+(t<0?.85:.63)*z**4;
      const high=R(h*up)+1,low=R(h*.69*Math.max(0,(z-.48)/.52)**1.6);
      const u=x+j,v=y-high,H=high-low;
      if(H<=0)continue;
      r(u,v-1,1,H+2,sea);r(u,v,1,H,azure);
      if(H>3)r(u,v,1,H*.65,glow);
      r(u,v,1,Math.min(3,H),white);
      if(H>6&&j%4)r(u,v+3,1,Math.min(H-3,3),ice);
      if(z<.5&&H>4)r(u,y-2-R(z*4),1,2,ice);
    }
    r(x-w*.51,y,1+w,1,glow);r(x-w*.32,y+1,w*.57,1,white);
    if(n===0){oval(x,y-2,6*s,3*s,ice);r(x-2,y-6,4,6,white)}
  }
  // On the third exposure the pearls still belong to the lips.
  if(n>=2){
    for(let i=0;i<5;i++){
      const big=i<2,sign=(i%2?1:-1)*side;
      const travel=n-3,end=big?8:6;if(travel>=end)continue;
      const q=seed(i+id*19),u=travel/end;
      const dx=big?18+travel*(1.6+q):i===2?2+travel*.85:11+travel*3.5;
      const dy=big?(i===0?22:17):i===2?22:9+q*6;
      const v=dy*(1-u)+4*u*(1-u)*(10+q*11);
      if(n===2&&!big)continue;
      pearl(p,x+sign*dx*s,y-v*s,R(s*(big?2.1:1.2)));
      if(big&&n>=4&&n<=7&&s>.65)pearl(p,x+sign*(dx+4)*s,y-(v-5)*s,0);
    }
  }
}
// Fine drops behind the main volleys. Each resolves to a two-pronged tap.
function fineDrops(p,f){
  const {line,r}=p;
  for(let i=0;i<11;i++){
    const period=14+i%6,age=(f+9*i)%period;
    const id=i*901+Math.floor((f+9*i)/period);
    const x=R((i%2?72:171)+seed(id)*61),y=R(65+seed(27*id)*34);
    if(age<9){
      const v=R(y*(age/9)**1.2),u=x-R((y-v)*.15);
      line(u-3,v-16,u,v,1,'#2576b369');line(u-1,v-11,u+1,v,1,'#cfffffda');
      r(u,v-3,1,4,'#faffff');
    }else if(age<14){
      const n=age-9,h=[2,5,6,4,1][n];
      r(x-3,y,7,1,'#508fba');r(x-2,y-1,5,1,ice);
      for(const sign of [-1,1]){
        const u=x+sign*(n+2);
        if(n<3)line(x,y-1,u,y-h,1,glow);
        r(u,y-h,1,2,white);
      }
    }
  }
}
export function roofChatter(c,f){
  zinc(c);
  const p=pixels(c);film(p,f);fineDrops(p,f);
  const active=beats.map(([at,x,y,s],id)=>({x,y,s,id,n:f-at})).filter(d=>d.n>=-13&&d.n<=12);
  active.sort((a,b)=>a.y-b.y);
  for(const {x,y,s,n,id} of active)if(n>=0)crown(p,x,y,s,n,id);
  for(const {x,y,s,n,id} of active)if(n<0)fall(p,x,y,s,n,id);
}
