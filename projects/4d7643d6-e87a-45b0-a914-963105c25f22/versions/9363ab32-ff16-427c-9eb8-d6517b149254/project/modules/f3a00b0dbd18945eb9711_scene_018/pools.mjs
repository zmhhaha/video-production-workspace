import {R,gate,seed,pixels,strike,veil} from './tools.mjs';

// x, y, mature half-width and depth, first sky, full sky, then the points of entry.
const basins=[
  [163,101,59,33,134,169,[[172,163,101],[201,180,95],[213,141,106],[224,174,114],[231,151,90],[239,195,103]]],
  [268,83,39,23,151,189,[[189,261,85],[206,280,79],[223,254,81],[235,279,87]]],
  [258,146,52,26,163,201,[[197,246,144],[217,277,149],[228,240,141],[237,264,152]]],
  [372,111,54,39,175,209,[[205,359,117],[218,389,99],[226,360,101],[233,385,127],[241,350,119]]]
];
// Draw pixel rows of the irregular shoreline and use those same runs as a clip.
function basin(c,f,id,pond,town){
  const {r,oval}=pixels(c),[x,y,w,h,start,end,hits]=pond;
  const grow=gate(f,start,end);if(!grow)return;
  const a=R(w*grow),b=R(h*Math.sqrt(grow));if(a<1||b<1)return;
  const rows=[];
  for(let j=-b;j<=b;j++){
    const v=j/(b+.32),p=v*6+id*7;
    const q=(1+.074*Math.cos(p*1.6)+.034*Math.sin(p*3.1))*a*Math.sqrt(1-v*v);
    const m=x+v*[.09,-.24,.19,-.06][id]*a+grow*(3*Math.cos(p)-2*Math.sin(2*p))+1.6*(seed(j+449*id)-.5);
    const l=R(m-q+grow*2*Math.sin(2.64*p)),u=R(m+q);
    rows.push([l,y+j,u-l+1,v]);
  }
  for(const [l,j,d,v] of rows)r(l-3,j-3,d+6,7,'#4c2038');
  for(const [l,j,d,v] of rows){
    r(l-1,j-2,d+2,4,'#262342');r(l-1,j+1,d+3,2,'#984555');
    if(v>.46)r(l+2,j+1,d-4,1,'#e69774');
  }
  c.save();c.beginPath();
  for(const [l,j,d,v] of rows){
    c.rect(l,j,d,1);
    const col=v<-.87?'#223d6e':v<-.71?'#255286':v<-.47?'#286ca2':v<-.26?'#378abe':v<.18?'#4cacd2':v<.56?'#71d5ea':v<.84?'#9bebef':'#c3f6ee';
    r(l,j,d,1,col);
  }
  c.clip();
  // Inverted roofline and the same stepped summer clouds. Shift a row as a wave passes.
  c.save();c.globalAlpha=.32;
  for(const [l,j,d,v] of rows){
    const u=88+id*8+R(1.2*Math.cos(.58*j+.14*f));
    const sy=R(26-20*v);
    c.drawImage(town,u,sy,75,1,x-a-13,j,a*2+26,1);
  }
  c.restore();
  for(let i=0;i<16;i++){
    const k=id*100+i,j=y+R((seed(k)*1.65-.65)*b);
    const len=(.06+.5*seed(7*k))*a;
    const l=x+R((seed(17*k)*2.4-1.4)*a+Math.sin(.14*f+3*i)*1.8);
    r(l,j,len,i%4===0?2:1,i%2?'#d4ffff74':'#fffcdd9d');
    if(i%4===0)r(l+3,j+2,len*.64,1,'#e4ffffb5');
  }
  for(const [l,j,d,v] of rows){
    const w=1+R(.04*a*(1+Math.sin(.41*j))+.4*Math.sin(.37*f+j));
    r(l,j,w,1,'#194270c4');r(l+d-w,j,w,1,'#3787aba6');
    if(v>.2&&Math.cos(.22*j)>.1)r(l+w,j,2,1,'#d9ffff');
    if(v>.83)r(l+3,j,d-6,1,'#daffff69');
  }
  for(const [at,u,v] of hits){
    const t=f-at;if(t<0||t>40)continue;
    ripple(c,u,v,t,at===172);
  }
  c.restore();
  for(let k=0;k<5;k++){
    const theta=seed(k*17+id*13)*Math.PI*2,dx=R((w+10)*Math.cos(theta)),dy=R((h+8)*Math.sin(theta));
    const u=x+dx,v=y+dy;
    if(v<56||v>172||u<94||grow<.44+.075*k)continue;
    oval(u,v,4,2,'#41223c');oval(u,v,3,1,'#3878a7');r(u-1,v+1,3,1,'#caf8fd');
  }
}
function ripple(c,x,y,age,first){
  const {r}=pixels(c);
  function arc(t,strength){
    if(t<0||t>34)return;
    const rx=R(1.8+t*1.97-.014*t*t),ry=R(rx*.61);
    const n=R(rx*7),alpha=strength*(1-gate(t,18,34));
    let px,py;
    for(let pass=0;pass<2;pass++)for(let i=0;i<n;i++){
      const theta=i/n*6.283185,co=Math.cos(theta),si=Math.sin(theta);
      const a=x+R(rx*co),b=y+R(ry*si);
      if(a===px&&b===py)continue;px=a;py=b;
      c.globalAlpha=alpha;
      if(!pass)r(a,b,2,2,'#19609c');
      else{r(a,b-1,1,1,si<-.33?'#bdffff':'#ffffec');if(si>.28&&co>-.7)r(a,b,1,1,'#e9fffd')}
    }
    c.globalAlpha=1;
  }
  arc(age,1);arc(age-6,first?.9:.54);
}
export function pools(c,town,f,g){
  const {r,oval}=pixels(c);
  for(const [id,pond] of basins.entries())basin(c,f,id,pond,town);
  // Fine patter on the porous ground. Reserve the mirror of the first contact.
  for(let i=0;i<148;i++){
    const k=901+23*i,x=R(456*seed(k))-9,y=R(270*seed(k+1))-30;
    if(basins.some(([u,v,a,b])=>((x-u)/(a+6))**2+((y-v)/(b+5))**2<1.14))continue;
    const t=(g-3156+R(seed(k+4)*28))%29-22;
    if(t<0){
      const v=y+t*(5+3*seed(k+9)),u=x+.036*(y-v);
      if(u>91&&u<226&&v>42&&v<150)continue;
      r(u,v-5,1,6,'#bbe8ff80');r(u,v,1,2,'#e6faff');
    }else{
      if(!(x<=200&&y>30&&y<55||x>=55&&x<=84))oval(x,y,1+t*.64,1+t*.18,'#4b173655');
      if(t<4){r(x-t,y-t,1,1,'#faffff');r(x+t,y-2,1,1,'#bcf1ff');r(x-2,y,4,1,'#99c6e9')}
    }
  }
  veil(c,g,true);
  for(const pond of basins)for(const [at,x,y] of pond[6]){
    strike(c,x,y,f-at,at===172?2.15:1.05,at);
  }
}
