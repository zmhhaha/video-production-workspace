const calligraphy=[[14336, 14448, 14448, 524256, 524287, 6398, 8000, 32540, 32568, 15280, 8135, 7238, 15878, 63248, 254872, 2093304, 1048572, 58254, 24967, 32135, 32642, 256], [24672, 24800, 522208, 522208, 14448, 117880, 117980, 113856, 16128, 2016, 992, 16256, 16368, 50160, 130944, 32760, 3146751, 3146496, 3670784, 4136704, 4193792, 2096128], [768, 9984, 58880, 50688, 1536, 28160, 32256, 8128, 3576, 104504, 235544, 111512, 63480, 62328, 58136, 62232, 1178396, 1679340, 2065862, 2031747, 1966080, 1572864], [3072, 3072, 64512, 65472, 4032, 9728, 65472, 59328, 32704, 28608, 28608, 28608, 32704, 944064, 4194240, 4194303, 13311, 58240, 123328, 114912, 98416, 24], [8192, 28800, 29120, 12736, 14528, 2037984, 2096240, 130160, 26232, 156540, 1040878, 254183, 24673, 286816, 1040480, 516192, 24672, 24672, 24672, 28672, 24576, 8192], [0, 1920, 3840, 3584, 32768, 260096, 130944, 4088, 3836, 3600, 3696, 3808, 1984, 1920, 1792, 3968, 15808, 30960, 520255, 4186119, 2064384, 0], [768, 1792, 1792, 1792, 65280, 65472, 4088, 2032, 1920, 3968, 8128, 12992, 30304, 123760, 522040, 2097144, 987132, 774, 771, 768, 768, 512]];
function paintStory(c,t) {
 const R=Math.round, S=Math.sin, C=Math.cos, P=Math.PI;
 const clamp=k=>Math.max(0,Math.min(1,k)), mix=(a,b,x)=>a+(b-a)*x,
 e=(a,b)=>{const v=clamp((t-a)/(b-a));return v*v*(3-2*v)}, arc=(a,b)=>S(P*clamp((t-a)/(b-a)));
 function b(x,y,w,h,col) {if(w<.5||h<.5)return;c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
 const ink='#392039', bark='#713647',gold='#ffbb37',honey='#ed7826',light='#fff095',skin='#ffbf80',tone='#de7650',pink='#ffdf9d';
 function stick(x,y,X,Y,d,col) {
   let m=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)))||1;
   for(let j=0;j<=m;j++) b(mix(x,X,j/m)-d/2,mix(y,Y,j/m)-d/2,d,d,col)
 }
 const pop=(x,y,k,cl='#fffbc0')=>{if(k<.6)return; b(x-k,y,2*k+1,1,cl);b(x,y-k,1,2*k+1,cl);if(k>3)b(x-1,y-1,3,3,cl)};
 const tile=(x,y,w,h,col,top,shade)=>{
   b(x,y,w,h,ink);b(x+1,y+1,w-2,h-2,shade);b(x+1,y+1,w-4,h-4,col);b(x+1,y+1,w-3,1,top);b(x+1,y+2,1,h-4,top);
 };
 function stack(x,y,k) {
   c.save();c.translate(R(x),R(y));c.scale(k,k);
   for(let j=0;j<3;j++){
     let xx=[0,4,1][j],yy=-8*j;
     tile(xx,yy,33-j*2,9,['#376d77','#bd5051','#477895'][j],'#ffc475','#643345');
     b(xx+5,yy+2,26-j*2,5,'#e8be83');b(xx+6,yy+2,24-j*2,2,'#ffe8b5');b(xx+2,yy+2,1,5,'#ffbc64');
   }
   c.restore()
 }
 function smallBrush(x,y,sl,d,hero) {
   const core=hero?'#eb9b36':'#a65931', w=hero?6:4;
   for(let r=d;r>=0;r--) {
     let xx=R(x+sl*r/d),yy=R(y-r);
     b(xx-w/2-1,yy,w+2,1,ink);b(xx-w/2,yy,w,1,r>d-6?'#294657':r<6?'#23626a':core);
     b(xx+w/2-2,yy,1,1,r>d-6?'#559087':'#ffdf73');
     if(r===d-6||r===d-8||r===6||r===8)b(xx-w/2,yy,w,1,'#ffe47e');
   }
   for(let j=0;j<14;j++){let n=R(Math.max(1,w+1-j*.5)); b(x-n/2-sl*j/d,y+j,n,1,j<3?'#713f33':'#24192b')}
 }
 function pot(x,y,k) {
   c.save();c.translate(R(x),R(y));c.scale(k,k);
   smallBrush(-4,-9,-13,41,false);smallBrush(3,-10,12,45,false);
   tile(-13,-28,26,28,'#238c88','#70ddd1','#215169');
   b(-13,-7,25,4,'#225771'); b(-10,-22,2,13,'#65dac2');b(6,-23,2,10,'#c6ffcf');
   b(-15,-30,30,5,ink);b(-14,-29,28,2,'#7be5c6'); b(-11,-5,21,1,'#ffc966');
   for(let i=0;i<3;i++){b(-4+i*3,-12-i*2,4,2,'#ffe7a6');b(-4+i*3,-14-i*2,2,2,'#fff0c7')}
   c.restore()
 }
 function desk(x,y,w,h) {
   tile(x,y,w,h,'#c26c38','#ffe67b','#8c4242');
   b(x+2,y+1,w-4,h-5,'#de8647');
   for(let j=0;j<40;j++){
     const n=(j*37+11)%(w-23);
     b(x+3+n,y+1+(j*7)%(h-6),4+j%17,1,j%3?'#da773f':'#f49e50')
   }
   for(let j=0;j<h-5;j++)b(x+w*.4-j*.34,y+j+1,w*.45,1,'#ffdf6a55');
   b(x+1,y+h-5,w-2,2,'#ffc168');b(x,y+h-2,w,1,bark)
 }
 function intro(){
   let u=clamp(t/2.65),pan=R(-75+75*(u*(2-u)));
   room(c,t,pan);c.save(); c.translate(-pan,0);
   for(let x of [167,294]){tile(x,101,11,55,'#a45136','#ec9743','#592836');b(x+2,115,7,11,bark)}
   tile(164,104,143,20,'#a45631','#da8243','#73383a');tile(179,108,53,13,'#af5630','#df8747','#873736');b(201,113,8,3,ink);b(203,113,4,2,'#ecab4d');
   desk(160,94,151,14);stack(274,88,.79);
   b(179,100,38,2,'#82453b');tile(179,95,37,6,'#20857d','#86d7ac','#176174');b(187,96,18,2,'#fff1b0');
   smallBrush(243,90,-2,29,true);pot(243,98,.44);
   let x=-52+183*clamp(t/2.33)+6*arc(2.25,2.65)+5*e(3.00,3.36);
   let drive=1-e(2.09,2.52), brake=arc(2.22,2.71);
   b(x-23,157,39,4,'#552f435d');b(x-16,157,30,2,'#411c3e70');
   runBoy(c,R(x),158,t*10.1,drive,brake,t);
   for(let j=0;j<5;j++){
     let u=(t*2.15+j*.22)%1,sz=R(3*(1-u)*drive);
     b(x-16-28*u,154-10*u-j*1.4,sz*2,sz,'#ffdb89')
   }
   if(t>2.55){pop(241,68,4*arc(2.68,3.28))}
   c.restore()
 }
 function shirt(x,y,k){
   c.save(); c.translate(R(x),R(y));c.scale(k,k);
   tile(-33,1,22,37,'#2667a4','#74dcfb','#223e76');b(-32,9,19,4,'#4ea7df');
   tile(-19,1,41,42,gold,light,honey);
   tile(-23,-2,46,13,'#ffb527','#ffed78','#e46127');
   b(-12,8,30,4,honey);b(-4,7,19,3,'#fac265');
   tile(-14,-2,6,35,'#2469ac','#80d5ef','#18436c');b(-13,15,4,4,'#ffc461');
   tile(16,-1,6,34,'#2672a6','#80d5ef','#174167');
   for(let z of [-1,1]){b(4+z*6,11,2,11,'#fff1a0');b(4+z*6,20,2,3,'#ac5431')}
   c.restore()
 }
 function sleeve(x,y,a,d,side){
   let dx=a-x,dy=d-y, dist=Math.hypot(dx,dy)||1;
   let bend=Math.sqrt(Math.max(0,30*30-dist*dist/4));
   let h=(x+a)/2 - dy/dist*bend*side, v=(y+d)/2 + Math.abs(dx)/dist*bend;v=Math.max(v,y+10);h=side<0?(x+a)/2-bend*.7:(x+a)/2+bend*.55;
   for(let [w,col,off] of [[20,ink,0],[16,honey,0],[14,gold,-1],[4,light,-6]]){
     stick(x,y+off,h,v+off,w,col);stick(h,v+off,a,d+off,w,col)
   }
   tile(a-10,d-7,19,15,'#e68030','#ffd557','#c44f26')
 }
 function hand(x,y,k){
   c.save();c.translate(R(x),R(y));c.scale(k,k);
   tile(-9,-7,18,14,skin,pink,tone);
   for(let j=0;j<3;j++){b(-6+j*5,0,1,5,'#d97750');b(-5+j*5,-1,3,2,'#ffda94')}
   b(-8,-6,12,2,'#ffe3a9');c.restore()
 }
 function pages(q){
   let spine=138;
   b(137,131,66,37,'#9d4939'); tile(spine-1,125,64,40,'#39837f','#92deb2','#184859');
   b(139,124,59,38,'#dfab73');b(139,123,59,36,'#fff2c8');
   if(q>.5){ b(77,128,62,38,'#522f4466');tile(76,125,63,40,'#35827f','#86d5a5','#184659');b(78,124,59,37,'#ecc393');b(78,123,58,36,'#fff2c8') }
   for(let i=q>.5?0:1;i<2;i++){
     let x=82+i*60;for(let j=0;j<5;j++)b(x,129+6*j,51,1,'#e79e75');
     for(let j=0;j<11;j++)b(x+j*5,129,1,24,'#eea580');
     b(x,126,51,1,'#efa788')
   }
   b(135,124,5,36,'#dea978');b(139,124,1,36,'#fae3ab');
   let w=R(61*C(P*q)),up=R(42*S(P*q));
   for(let j=0;j<=Math.abs(w);j++){
     const x=spine+j*Math.sign(w), y=R(122-up*(j/(Math.abs(w)||1)));
     b(x,y,1,39,ink);b(x,y+1,1,36,w>=0?'#238689':'#fff1c9');
     b(x,y+1,1,2,w>=0?'#73d6a8':'#fff8d7');
     if(w>=0&&j>6&&j<50){b(x,y+8,1,11,'#fce6a2');if(j>11&&j<42){b(x,y+11,1,2,'#bc7449');b(x,y+15,1,1,'#bc7449')}}
     if(w<0&&j>=5&&j<56){for(let g=0;g<5;g++)b(x,y+7+g*6,1,1,'#eaa477');if(j%5===0)b(x,y+7,1,24,'#ecad81')}
   }
   if(q>.5)b(137,124,2,36,'#ddac71')
 }
 function mid(){
   let enter=e(3.38,3.97),open=e(4.76,5.41),glance=e(5.84,6.16),reach=e(6.48,7.08),lift=e(7.11,7.7);
   let x=R(77+44*enter+22*reach-15*lift+4*arc(4.4,5.28)), y=R(58-11*arc(3.38,4.02)+4*arc(4.3,5.7)-4*glance+S(t*4)*1.5);
   c.save();c.translate(-77+R(6*enter-5*reach),-12);c.scale(1.50,1.50);room(c,t,0);c.restore();b(0,0,320,180,'#64313a13');
   shirt(x-5,y+29,1.86);heroHead(c,x,y,2,0.32+glance*.68,1-glance*.65-lift,Math.max(arc(4,4.16),arc(5.77,5.94)),t<3.92?'pant':t<5.55?'focus':t<6.33?'happy':'focus',t);
   desk(-5,116,330,69);
   stack(264,130,1.48); stack(4,145,1.53);
   let px=226-23*lift, py=118-23*lift;
   b(207,128,35,5,'#8434297c');smallBrush(px,py,-4+9*lift,75,true);pot(228,127,.92);
   if(lift>.96)smallBrush(px,py,-4+9*lift,75,true);
   let put=e(3.88,4.48);
   let ax=mix(76,91,put)+10*open,ay=120+16*put-9*arc(3.88,4.48);
   let rightX=mix(147,192,put)+29*reach-18*lift,rightY=mix(116,142,put)-15*arc(3.88,4.48)-61*reach-15*lift;
   pages(open);
   let flip=e(4.47,4.8)*(1-e(5.05,5.23)), release=e(5.41,5.83);
   rightX=mix(rightX,139+53*C(Math.min(open,.46)*P),flip);rightY=mix(rightY,144-38*S(open*P),flip);
   ax-=10*release;ay+=12*arc(4.74,5.65)-2*release;
   sleeve(x-34,y+41,ax-8,ay-4,-1);hand(ax,ay,1);
   sleeve(x+29,y+41,rightX-6,rightY-1,1); hand(rightX,rightY,1);
   if(reach>.91){b(rightX-6,rightY-4,13,2,pink);b(rightX+2,rightY-6,2,12,tone)}
   pop(222,44,5*arc(5.96,6.65));pop(213,56,3*arc(6.24,6.75));
 }
 function finish(){
   const rise=e(7.79,8.42), turn=e(8.32,9.22),amaze=e(9.17,9.48),beam=e(10.22,11.3);
   c.save();c.scale(2,2);c.translate(R(-72+6*rise),-22);room(c,t,0);c.restore();
   b(0,0,320,180,'#52335336');b(0,0,320,180,'#23173942');
   for(let rr=80;rr>17;rr-=4){c.globalAlpha=.022+.013*amaze;for(let j=-rr;j<rr;j+=2){let w=R(Math.sqrt(rr*rr-j*j));b(220-w,75+j,w*2,2,'#ffde70')}}
   c.globalAlpha=1;
   let x=R(91+7*rise-8*amaze+S(4*t)*2), y=R(95-10*rise-5*amaze+2*S(t*3));
   shirt(x-8,y+45,3);heroHead(c,x,y,3,1,.6-rise*.77+beam*.57,Math.max(arc(8.76,8.95),arc(10.03,10.16)), t<9.21?'focus':t<10.19?'wow':'happy',t);
   let px=R(229-14*rise+2*S(t*2.8)),py=R(38-33*rise+S(3*t)*2);
   for(let j=0;j<24;j++){
     let a=j*2.4,r=22+((j*11+t*11)%47),u=(t*.8+j*.317)%1,rr=(2+2*S(j*21))*Math.max(0,S(P*u))*amaze;
     pop(px+C(a)*r,80+S(a)*r*1.4,rr,j%2?'#fff26a':'#fffcca')
   }
   let hx=px-17,hy=py+128;
   for(let [d,k] of [[36,ink],[31,honey],[25,gold]]){stick(x+40,y+78,x+64,184,d,k);stick(x+64,184,hx-7,hy+6,d,k)}
   tile(hx-22,hy-10,27,30,honey,light,'#a7472f');
   tile(hx-10,hy-12,47,27,skin,pink,tone);
   c.save();c.translate(px,py);
   tile(-16,1,32,146,'#cb6e28','#fff078','#703134');
   b(-11,3,21,140,'#f6ab3f');b(9,3,4,136,'#ffe97f');b(-9,11,19,104,'#ffcc5a');
   for(let j=0;j<17;j++)b(j%2?12:-14,6+j*7,1,j%5+1,'#aa5527');
   for(let ny of [0,139]){
    tile(-17,ny,34,8,'#254351','#479c8c','#192339');b(6,ny+1,5,5,'#4b8679');b(-15,ny+7,30,2,'#ffe085');b(-16,ny+9,32,1,'#8d4234');
   }
   for(let j=0;j<28;j++){let len=R(21*(1-(j/28)**1.35));b(-len*.5-j*j*.012,149+j,len,1,j<5?'#9f5337':'#21182c');if(j<18)b(len*.26,149+j,2,1,'#5b3442')}
   for(let j=0;j<4;j++){
     let start=[10.4,10.64,10.92,11.16][j], glow=e(start-.04,start+.03), flare=arc(start-.06,start+.26);
     let yy=12+j*25;
     if(glow>0){c.globalAlpha=.32*glow;b(-13,yy-1,26,24,'#fffbc9');c.globalAlpha=1}
     for(let row=0;row<22;row++)for(let col=0;col<22;col++)if(calligraphy[j][row]&(1<<col)){
        let dx=R(12+(col-23)*turn),dy=yy+row;
        if(dx<12){b(dx+1,dy+1,1,1,'#ffe478');b(dx,dy,1,1,flare>.62?'#b04323':glow>.8?'#7f261a':'#4b2120')}
     }
     pop(15,yy+7,6*flare,'#fffbd7')
   }
   const gl=arc(8.35,9.31); if(gl>0){c.globalAlpha=.85*gl; b(-13+26*turn,11,3,102,'#fffaaf');c.globalAlpha=1}
   tile(-26,115,29,14,skin,pink,tone);b(-23,118,16,2,'#ffdaa0');b(-5,118,6,5,'#ffa379');
   for(let j=0;j<3;j++){tile(10+j,114+8*j,17-j,10,skin,pink,tone);b(12+j,116+8*j,7,4,'#ffdaa5')}
   c.restore()
 }
 c.save();c.imageSmoothingEnabled=false;
 if(t<3.375)intro();else if(t<7.792)mid();else finish();
 for(let i=0;i<18;i++){
   const v=(i*.17+t*.29)%1;
   c.globalAlpha=.49*S(v*P);b((i*67+S(t*.8+i)*8)%320,(i*17+v*21)%180,i%3===0?2:1,1,'#fff7af')
 }
 c.restore()
}
let surface,mini,screenCtx,inkCtx;
export async function mount(root,context){
 surface=document.createElement('canvas');surface.width=1280;surface.height=720;
 surface.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
 root.appendChild(surface);screenCtx=surface.getContext('2d');screenCtx.imageSmoothingEnabled=false;
 mini=document.createElement('canvas');mini.width=320;mini.height=180;inkCtx=mini.getContext('2d')
}
export async function renderAt(context){
 const t=(context.global_frame-context.start_frame)/24;
 paintStory(inkCtx,t);screenCtx.drawImage(mini,0,0,1280,720)
}
export async function dispose(){if(surface)surface.remove();surface=null;mini=null;screenCtx=null;inkCtx=null}
