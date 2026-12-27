import {R,pixels,gate} from './poses.mjs';
// Quarter-pixel inset on the existing school. Parallel studs flank a fine
// fold between the two outer ribs, just above the cyan drip edge.
export function corner(c){
  const {r,oval}=pixels(c);
  for(let i=0;i<38;i++){
    const x=R(613+i*.79);
    r(x-4,540+i,4,1,'#648aa2');r(x,540+i,4,1,'#a4c1cb');r(x+3,540+i,2,1,'#fffada');
    r(x-12,540+i,7,1,'#79aeb538');
  }
  for(let x of [638,646]){oval(x,574,3,2,'#37566c');oval(x,573,2,1,'#75a5b3');r(x,572,2,1,'#ffffdd')}
}
// The first two crowns have fully collapsed. Both spots use their final pressure footprint.
const settled=[[96,119,157.5],[222,108,163.5]];
function mark(c,u,v){
  const {r}=pixels(c);c.save();c.translate(u,v);
  for(let i=-33;i<=33;i++){
    const l=R((12+.9*Math.sin(i*.53)+.8*Math.cos(i*.23))*Math.sqrt(1-(i/33.3)**2));
    const j=R(-.10*i+.68*Math.cos(i*.39+u));
    r(i,j-l,1,2*l+1,'#3d627e');
    if(l>1)r(i,j-l+1,1,2*l-1,'#5886a3');
    if(l>3)r(i,j-l+2,1,l+1,'#497590');
    if(l>6&&i<10)r(i,j+l-3,1,2,'#75a1ae');
  }
  c.restore();
}
export function dampCorner(c){
  c.save();c.scale(.25,.25);corner(c);c.restore();
  for(const [u,v,x] of settled){
    c.save();c.translate(x,142.26);c.scale(1/21,1/21);c.translate(-u,-v);mark(c,u,v);c.restore();
  }
}
// Keep the corresponding macro plate with the two marks for the return to this roof.
function skyline(c){
  const {r,patch}=pixels(c);
  r(0,0,320,80,'#bdf3ec');r(0,8,320,58,'#dcf6e4');r(0,20,320,49,'#fff8c9');
  patch('#fffde5',2,6,57,4,8,2,43,6,15,-2,17,7,31,0,9,6,57,7,14,2,77,3,12,1,151,12,48,2,158,9,26,4,161,6,15,4,164,3,8,5,188,10,4,2,245,5,72,2,268,1,31,6,276,-4,13,6);
  for(let i=0;i<110;i++){
    const y=R(14+5*Math.sin(i*.27)+2*Math.sin(i*1.73));
    r(i*3,y,3,45,'#8ed4d3');r(i*3,y+5,3,40,'#6cc4c1');
  }
  for(let i=0;i<20;i++){
    const x=i*18-6,w=13+i%5*2,y=20+R(5*Math.sin(3*i+.3)+5*Math.sin(i*.88));
    r(x,y,w,34,'#b5ded0');r(x,y,4,33,'#67adae');r(x-1,y,w+2,3,'#4a9ca6');
    r(x+1,y-2,w-2,2,'#73b9b4');r(x+2,y-2,w-5,1,'#f8edbb');
    if(i%3===0){r(x+5,y-8,4,7,'#6aa6ad');r(x+4,y-9,6,2,'#fff6c0')}
    for(let j=6;j<w-1;j+=5){r(x+j,y+5,3,6,'#4e94a3');r(x+j+1,y+5,1,4,'#88c5c6')}
    r(x,y+12,w,2,'#74bdb6');
  }
  for(let i=0;i<25;i++){
    c.save();c.translate(i*14-4,38+R(3*Math.sin(i*2)-.42*i));
    patch('#257d80',-12,0,26,16,-8,-6,18,7,-5,-9,10,5,6,-3,7,6,12,2,3,7);
    patch(i%3?'#47a77f':'#77b970',-10,0,8,5,-7,-6,16,7,-4,-9,9,9,3,-4,8,6,5,2,4,4,-4,5,5,3);
    patch('#b7d974',-4,-9,9,2,3,-7,5,3,7,-4,4,3,-5,-4,3,2,1,-2,5,2,12,2,3,2);
    c.restore();
  }
  r(0,0,320,62,'#d1fff028');
}
function rivet(c,x,y){
  c.save();c.translate(x,y);const {r,oval,patch}=pixels(c);
  oval(-5,3,12,5,'#3c627772');oval(-2,2,10,5,'#526e82');
  oval(0,1,10,6,'#253957');oval(0,0,9,5,'#84a9b5');oval(0,-1,8,5,'#293f61');
  oval(0,-3,7,5,'#4c7190');oval(1,-4,6,4,'#9dc5cd');oval(2,-5,4,2,'#edf9db');
  patch('#ffffff',1,-7,4,2,4,-6,2,2,6,-4,1,1,-5,3,4,1);
  r(-8,2,2,1,'#b4e0df');r(3,4,3,1,'#fff6c0');r(-7,-4,1,3,'#88c9dd');c.restore();
}
export function zinc(c,f=253){
  const {r,line}=pixels(c);skyline(c);
  for(let x=0;x<320;x++){
    const top=62-R(x*.11),eave=top+126;
    const stripe=(j,h,col)=>r(x,top+j,1,h,col);
    stripe(-6,6,'#345875');stripe(-5,3,'#8eb7bf');stripe(-4,1,'#f9ffe6');stripe(-1,2,'#45647d');
    r(x,eave,1,40,'#174661');r(x,eave+3,1,13,'#238386');r(x,eave+3,1,2,'#6ed4b9');r(x,eave+6,1,2,'#359e9a');
    r(x,eave+13,1,2,'#1f606e');r(x,eave+17,1,3,'#263851');r(x,eave+20,1,8,'#db955d');
    let first=0,last='';
    for(let j=0;j<=126;j++){
      const middle=121+.54*j,pitch=96+.56*j,band=(x-middle)/pitch;
      const dist=(band-R(band))*116;
      const sun=x+1.3*j,glare=sun>209&&sun<252||sun>373;
      let col=j<9?'#91b5c4':j<24?'#a8c5cd':j<43?'#b9d3d5':j<86?'#c6dadd':j<114?'#b7cfd6':'#a4c2ce';
      if(glare)col=j<39?'#d5e4dd':'#e6ece1';
      if(sun>258&&sun<267)col='#cededb';
      if(dist>21&&dist<36)col=glare?'#eaf1e4':'#d6e3df';
      if(dist>24&&dist<26||dist< -27&&dist> -30)col='#e5ede2';
      if(dist< -13&&dist> -23)col=glare?'#b5ced0':'#9ab9c7';
      if(dist>=-13&&dist< -8)col='#6f93aa';
      if(dist>=-8&&dist< -6)col='#3c617f';
      if(dist>=-6&&dist< -2)col='#557f99';
      if(dist>=-2&&dist<1)col='#84a9ba';
      if(dist>=1&&dist<4)col='#d3e6e0';
      if(dist>=4&&dist<7)col=glare?'#ffffef':'#fff8d0';
      if(dist>=7&&dist<9)col='#8baab9';
      if(j===121||j===122)col='#789caf';
      if(j===123)col='#f7f2ce';
      if(j>123)col=Math.abs(dist)<8?'#385677':'#54778e';
      if(j===126||last!==col){if(j>first)stripe(first,j-first,last);first=j;last=col}
    }
  }
  for(let i=0;i<146;i++){
    const x=(i*47+i*i*17)%331,y=65-R(x*.11)+(i*i*37+i*9)%113;
    const w=1+(13*i)%6;
    r(x,y,w,1,i%2?'#4e718537':'#fff9db75');
    if(i%7===1)r(x+w,y-1,3,1,'#fffeddac');
  }
  for(const [x,y,h,a] of [[23,96,26,.03],[52,93,12,.1],[132,67,13,.51],[151,92,14,.53],[163,99,21,.56],[179,77,14,.67],[255,83,21,1],[263,48,15,1.05],[17,147,21,.06]]){
    line(x,y,x+h*a,y+h,1,'#ffffde99');line(x+2,y+3,x+h*a+2,y+h,1,'#6a91a949');
  }
  rivet(c,155,147);rivet(c,202,142);
  const glint=R(6*gate(f,169,177)*(1-gate(f,177,187)));
  if(glint){r(205-glint,136,2*glint+1,1,'#fffedc');r(205,136-glint,1,2*glint+1,'#ffffff')}
  for(const [u,v] of settled)mark(c,u,v);
}
