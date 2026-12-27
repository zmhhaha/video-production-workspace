import {R,gate,mix,seed,pixels,strike,veil} from './tools.mjs';

// Use the close zinc drawing's j and rib number as coordinates on the whole roof.
// At the first stop x = 121 + .54*j + rib*(96 + .56*j), y = 62 - round(.11*x) + j.
function camera(f){
  const open=gate(f,5,42),look=gate(f,49,88),follow=gate(f,85,125);
  const k=(a,b,c)=>mix(mix(a,b,open),c,look);
  const p=k(96,22.5,48),q=k(166.56,30,68);
  const u=k(121,213,212)-27*follow,v=k(189.04,238,266)-27*follow;
  const h=R(k(126,61,140)),base=k(62,62,-60),tilt=k(.11,.082,.12);
  const high=x=>R(base)-R(tilt*x),low=x=>high(x)+h;
  const X=(rib,t)=>mix(u+p*rib,v+q*rib,t);
  const point=(rib,t)=>{const x=R(X(rib,t));return [x,high(x)+R(h*t)]};
  const fixed=(x,y)=>{const j=y-62+R(x*.11);return point((x-121-.54*j)/(96+.56*j),j/126)};
  return {p,q,u,v,h,high,low,X,point,fixed,open,look,follow};
}
function behind(c,town,m){
  const {r}=pixels(c);
  const y=R(6*m.open-42*m.look),x=R(-10+9*m.open-4*m.follow);
  r(0,0,320,180,'#a9e0e3');
  c.drawImage(town,2,2,256,31,x,y-13,341,45);
  c.drawImage(town,0,31,119,39,x,y+30,180,56);
  c.drawImage(town,0,31,119,39,178+x,y+30,180,56);
  r(0,0,320,89,'#94e3ef38');r(0,y+72,320,114,'#528d85');
  for(let j=0;j<2;j++){
    const a=j?248:0;
    c.drawImage(town,0,44,76,19,a,y+52,76,27);
    c.drawImage(town,80,54,40,24,a,y+77,79,48);
    r(a,y+122,79,63,'#2e707b');
    for(let i=0;i<35;i++){
      const w=3+R(13*seed(83*i));
      r(a+seed(i)*68,y+126+seed(i*11)*51,w,1,i%2?'#76bdad':'#418d93');
    }
  }
  r(0,y+32,320,184,'#3277aa37');
}
function facade(c,m){
  const {r,oval}=pixels(c),s=m.q/30,L=R(m.X(-7.25,1)),H=R(m.X(2.15,1));
  const mid=m.X(-2.55,1);
  for(let x=Math.max(0,L);x<=Math.min(319,H);x++){
    const y=m.low(x);
    const band=(dy,h,col)=>r(x,y+R(s*dy),1,Math.max(1,R((dy+h)*s)-R(dy*s)),col);
    if(x>L+10*s&&x<H-10*s){
      const a=Math.abs((x-mid)/s),w=(a-18+128)%32;
      band(8,150,'#e9ae70');band(15,116,'#f7db9f');band(18,5,'#bc7461');
      for(let j=0;j<3;j++){
        const b=24+36*j;
        band(b+25,7,'#cb835c');band(b+26,2,'#2f687d');band(b+28,1,'#5ba2a3');
        if(w<3||w>=29)continue;
        band(b-1,27,'#284964');
        if(w>4&&w<28){
          band(b+1,22,'#347894');band(b+6,12,'#509bb3');
          band(b+14-.33*w,2,'#76bcca');band(b+19-.33*w,1,'#66afbf');
          if(w<7||w>16&&w<18)band(b+1,22,'#86c9cd');
          if(Math.abs(w-16)<1.1)band(b+1,23,'#204766');
          band(b+6,1,'#193d5c');
        }
        band(b+23,2,'#418493');band(b+25,1,'#fff0b5');
      }
      if(a<22){
        band(11,140,'#70394a');band(14,5,'#35a39b');
        if(a<20)band(20,130,'#ce764c');
        if(a<16)band(20,130,'#ffd38b');
        if(a<14){band(63,47,'#1a3350');if(a>1&&a<12)band(65,43,'#3f8799')}
      }
      band(12,17,'#10385fb1');band(28,7,'#12447560');band(34,64,'#28458050');
      if(((x-L)/s)%32<3)band(10,9,'#112b4a');
    }
    // Paint soffit and folded end separately so the water must round the blue lip.
    band(0,14,'#162946');band(0,10,'#19627a');band(1,7,'#279a99');band(1,1,'#94ebcf');
    band(3,1,'#49bba9');band(6,2,'#167b86');band(9,1,'#184065');band(11,1,'#284a65');
    if((x-L)%R(m.q)<1.5*s)band(2,7,'#24536a');
  }
  const u=R(mid),v=m.low(u)+R(38*s);
  if(v<=230&&u>=-45){
    for(const [d,col] of [[18,'#21425c'],[16,'#297987'],[14,'#5c3948'],[12,'#c38050'],[11,'#fff2bf']])oval(u,v,s*d,s*d,col);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;oval(u+Math.sin(a)*9*s,v-Math.cos(a)*9*s,.42*s,.42*s,'#805250');
    }
    r(u-s,v-7*s,2*s,8*s,'#253653');r(u,v-s,6*s,2*s,'#253653');oval(u,v,s,s,'#dc7347');
  }
  c.save();c.globalAlpha=.43*m.look;
  for(let x=0;x<320;x++)r(x,m.low(x)+11*s,1,180,'#08254b');
  c.restore();
}
function zinc(c,m){
  const {r}=pixels(c);
  for(let x=0;x<320;x++){
    const top=m.high(x);let prev='',start=0;
    if(x>=m.X(-7.25,0)-1&&x<=m.X(2.15,0)+1){
      r(x,top-6,1,7,'#345875');r(x,top-5,1,3,'#8eb7bf');r(x,top-4,1,1,'#ffffde');
    }
    for(let i=0;i<=m.h;i++){
      const t=i/m.h,j=t*126,p=mix(m.p,m.q,t),band=(x-mix(m.u,m.v,t))/p;
      const d=(band-R(band))*116,sun=121+.54*j+band*(96+.56*j)+1.3*j;
      const glare=sun>209&&sun<252||sun>373||Math.sin(.017*sun+.16)>.82;
      let col=j<9?'#6990ad':j<24?'#82a7bd':j<43?'#9ebfcd':j<86?'#b6d3d9':j<114?'#93b6c9':'#789fbb';
      if(glare)col=j<39?'#b0ccd3':'#d0e3dd';
      if(d>21&&d<36)col=glare?'#e3efe6':'#bdd9dd';
      if(d>24&&d<26||d< -27&&d> -30)col='#e0efed';
      if(d< -13&&d> -23)col=glare?'#8ab2c6':'#76a0ba';
      if(d>=-13&&d< -8)col='#567d9e';
      if(d>=-8&&d< -6)col='#24496e';
      if(d>=-6&&d< -2)col='#43668a';
      if(d>=-2&&d<1)col='#7ca4bd';
      if(d>=1&&d<4)col='#c2dfe2';
      if(d>=4&&d<8)col=glare?'#ffffff':'#fff7cc';
      if(d>=8&&d<10)col='#5584a4';
      if(j>=121&&j<123)col='#7395ac';
      if(j>=123)col=Math.abs(d)<8?'#324e74':'#426488';
      if(i===m.h-2)col='#d4f6e6';
      if(band< -7.25||band>2.15||i===m.h)col='';
      else if(band< -7.25+2/p||band>2.15-2/p)col='#30516d';
      if(col!==prev){if(prev)r(x,top+start,1,i-start,prev);start=i;prev=col}
    }
  }
  for(let k=0;k<380;k++){
    const [x,y]=m.point(-7.18+9.2*seed(130*k+1),.06+.88*seed(131*k));
    r(x,y,1+R(seed(k)*m.q*.033),1,k%2?'#335c863f':'#fffede7d');
  }
}
function rivet(c,x,y,s){
  const {r,oval,patch}=pixels(c);c.save();c.translate(x,y);
  if(s<.28){oval(0,1,2,1,'#244169');r(-1,-1,3,2,'#436180');r(0,-1,1,1,'#fffee1');c.restore();return}
  c.scale(s,s);
  oval(-5,3,12,5,'#3c627772');oval(-2,2,10,5,'#526e82');
  oval(0,1,10,6,'#253957');oval(0,0,9,5,'#84a9b5');oval(0,-1,8,5,'#293f61');
  oval(0,-3,7,5,'#4c7190');oval(1,-4,6,4,'#9dc5cd');oval(2,-5,4,2,'#edf9db');
  patch('#ffffff',1,-7,4,2,4,-6,2,2,6,-4,1,1,-5,3,4,1);
  r(-8,2,2,1,'#b4e0df');r(3,4,3,1,'#fff6c0');r(-7,-4,1,3,'#88c9dd');c.restore();
}
function oldMarks(c,m){
  const {r}=pixels(c);c.save();c.globalAlpha=.59*(1-m.open);
  for(const [u,v] of [[96,119],[222,108]]){
    const [x,y]=m.fixed(u,v),s=m.q/166.56;
    for(let i=-33;i<=33;i++){
      const l=R(s*(12+.9*Math.sin(i*.53)+.8*Math.cos(i*.23))*Math.sqrt(1-(i/33.3)**2));
      const j=R(y+s*(-.10*i+.68*Math.cos(i*.39+u)));
      r(x+i*s,j-l,1,2*l+1,'#3d627e');
      if(l>1)r(x+i*s,j-l+1,1,2*l-1,'#5886a3');
      if(l>3)r(x+i*s,j-l+2,1,l+1,'#497590');
      if(l>6&&i<10)r(x+i*s,j+l-3,1,2,'#75a1ae');
    }
  }
  c.restore();
}
// Each run has a rib fraction and one frame of arrival. The end of the run is the origin of its fall.
function runoff(c,m,f){
  const {r,oval}=pixels(c),sheet=gate(f,73,106);
  for(let n=-7;n<2;n++){
    for(let i=0;i<7;i++){
      const k=17*(n+7)+i+482,side=[0,-1,1,2,-2,3,-3][i];
      const at=64+[9,4,7,2,5,0,3,6,4][n+7]+(i===0?0:R(i*3.7+4*seed(k)));
      const rib=n+.5+side*.126+(seed(13*k)-.5)*.061;
      const age=f-at,reach=gate(f,at-59,at+5);
      const power=(i===0?.127:i<3?.065:.039)*(.75+.42*seed(k+15));
      const initial=i===0?.67:.37+.15*seed(k);
      const front=age<0?Math.min(.993,mix(initial,1,Math.pow(Math.max(0,1+age/55),1.65))):1;
      const end=R(front*m.h);
      if(i>2&&age< -24)continue;
      for(let j=0;j<end;j++){
        const t=j/m.h,p=mix(m.p,m.q,t),wave=6*t-f*.39+k;
        const x=R(m.X(rib,t)+p*(1-t)*(.031*Math.sin(9*t+k)+.022*Math.cos(13*t+k)));
        if(x< -15||x>334)continue;
        const y=m.high(x)+j;
        const w=Math.max(0,R(p*power*((i===0?.18:.08)+.28*reach+.1*Math.sin(wave*1.6))));
        const flash=Math.sin(29*t-f*.62+k)+.48*Math.sin(18*t-f*.35+k);
        r(x-w-1,y,w*2+3,1,'#276aa883');r(x-w,y,w*2+1,1,flash>.77?'#b1f4fb':'#63c1def0');
        if(flash>.34)r(x-w,y,1+w,1,flash>1?'#ffffff':'#cffffd');
        if(w>1)r(x+w,y,1,1,'#e5ffff');
      }
      const a=R(m.X(rib,1)),b=m.low(a);
      if(age<0||a< -12||a>332)continue;
      const breadth=Math.max(1,R(m.q*power*(.52+.24*sheet)));
      const length=R(1+age*1.84+.251*age*age);
      // A narrow neck turns over the bevel. Beads race down the bright side of each strand.
      for(let j=0;j<Math.min(211,length);j++){
        const phase=k+j*.18-f*.72;
        const bend=R((1-Math.exp(-j*.12))*(1.2*Math.sin(k)+.55*Math.cos(phase*.35))-.008*j);
        const x=a+bend,y=b+j;
        const w=Math.max(1,R(breadth*(.71+.20*Math.sin(phase)+.13*Math.cos(phase*2.7)+.6*Math.exp(-j*.11))));
        const shine=Math.sin(phase)+.35*Math.sin(phase*2.42);
        r(x-w-1,y,w*2+2,1,i<3?'#35b7ed87':'#5fcffe5c');
        r(x-w,y,w*2,1,i===0?'#85ecffbf':'#93f6ff79');
        if(shine>-.62||j<3)r(x-w,y,Math.max(1,w),1,shine>.62||j<3?'#f5ffff':'#c6fcffbf');
        if(w>=2&&shine<.78)r(x+1,y,1,1,'#3f95daf0');
        if(shine>.88)r(x+w,y,1,1,'#e6ffff');
      }
      oval(a,b,Math.max(1,breadth),1,'#dfffff');
      if(length<180){oval(a,b+length,Math.max(1,breadth),2,'#55c6fe');r(a-1,b+length-1,2,2,'#ffffff')}
      for(let d=0;d<3;d++){
        const z=(age+R(seed(2*k+d)*31))%32,dy=R(z*z*.21);
        if(dy>=length||dy<7)continue;
        const x=a+R((seed(k+5*d)-.5)*14);
        r(x,b+dy,1,2+R(z/7),'#70caff');r(x,b+dy+1,1,2,'#ffffff');
      }
    }
  }
}
function impacts(c,m,f){
  const scale=.49+m.q*.0057;
  for(let n=-7;n<2;n++)for(let i=0;i<9;i++){
    const id=901+(n+7)*377+i*23,period=22+R(10*seed(id)),offset=R(32*seed(id+4));
    const t=(f+offset+period)%period;
    for(let cycle=0;cycle<2;cycle++){
      const age=t-period*cycle,k=id+211*Math.floor((f+offset-age)/period);
      const depth=(i+.35+seed(k)*.4)/9;
      const [x,y]=m.point(n+.15+.7*seed(k+1),depth);
      if(x< -20||x>340||y<0)continue;
      if(depth>.7&&depth<.93&&Math.abs(n+.15+.7*seed(k+1))<.28)continue;
      strike(c,x,y,age,scale*(.64+.41*seed(k+9)+.18*depth),k);
    }
  }
  for(const [u,v,t] of [[96,119,-3],[222,108,2],[165,78,5],[275,128,8],[83,108,11],[214,88,14]]){
    strike(c,...m.fixed(u,v),f-t,1.78-.7*m.open,51+t);
  }
}
export function eaves(c,town,f,g){
  const m=camera(f);
  behind(c,town,m);facade(c,m);zinc(c,m);oldMarks(c,m);runoff(c,m,f);
  for(const [x,y] of [[155,147],[202,142]])rivet(c,...m.fixed(x,y),m.q/166.56);
  impacts(c,m,f);veil(c,g);
}
