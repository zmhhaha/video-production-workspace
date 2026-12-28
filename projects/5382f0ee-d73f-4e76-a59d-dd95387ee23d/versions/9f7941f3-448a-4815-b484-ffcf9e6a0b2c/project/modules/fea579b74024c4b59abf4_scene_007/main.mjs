import {drawCharacter} from '/project/assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
import {createComposition} from '../../assets/film_composition.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as street} from './art/block_street.mjs';
import {draw as book} from './art/book.mjs';
import {draw as brush} from './art/ink_brush.mjs';
import {draw as egg} from './art/egg.mjs';
import {draw as landing} from './art/landing.mjs';
import {draw as summer} from './art/sun.mjs';

let film,c;
const R=Math.round,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const edge='#392039',rust='#973b2c',F='#ed7826',G='#ffbb37',H='#fff095';
const lip='#662438',cheek='#c25446',skin='#ffbb78',sun='#ffda92',light='#fff4c1';
const clip=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
function ease(f,a,b){const p=clip((f-a)/(b-a));return p*p*(3-2*p)}
function keys(f,...v){let n=v[1];for(let i=2;i<v.length;i+=2)n+=(v[i+1]-v[i-1])*ease(f,v[i-2],v[i]);return n}
const blink=(f,n)=>Math.max(0,1-Math.abs(f-n)/2);
const peak=(f,n,len)=>ease(f,n-len,n)*(1-ease(f,n,n+len));
function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
function at(x,y,fn,z=1,angle=0){c.save();c.translate(R(x),R(y));if(angle)c.rotate(angle);c.scale(z,z);fn();c.restore()}
function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
function oval(x,y,w,h,k){h=R(h);for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.1))**2));r(x-a,y+i,a*2+1,1,k)}}
function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}

// The last sun pose is held while Comma takes over the conversation.
function town(frame){
  street(c,frame,{stage:true,radius:9});
  const blues=['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee','#89dded','#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'];
  for(let j=3;j<=10;j++)r(88,4*j-5,32,4,blues[j]);
  summer(c,frame,{stage:true,radius:23,cel:257});
  oval(79,94,12,2,'#507891');at(79,58,()=>landing(c,frame,{stage:true,distant:true,cel:334}),.2);
  at(145,85,()=>egg(c,frame,{stage:true,distant:true}))
}
function desk(frame){
  at(169,1,()=>town(frame),.84);
  const veil=c.createRadialGradient(254,22,10,254,22,67);
  veil.addColorStop(0,'#fff2c100');veil.addColorStop(1,'#fff2c16b');
  r(135,-20,192,101,veil);
  at(-22,-53,()=>{c.scale(1.54,1.38);c.beginPath();c.rect(0,0,325,104);c.rect(127,6,159,90);c.clip('evenodd');room(c,frame,{view:'wide',stage:true})});
  r(0,80,320,12,edge);r(0,81,320,5,'#ffc762');r(0,81,320,2,'#fff0a4');r(0,86,320,2,'#b75838');r(0,89,320,3,'#474060');
  for(let i=0;i<5;i++){r(196-i,81+i,54,1,'#fff3a4');r(254-i,81+i,4,1,'#ffe895')}
  c.save();c.beginPath();c.rect(0,92,320,144);c.clip();c.translate(0,72);room(c,frame,{view:'detail',stage:true});c.restore()
}

// Dry paths in 32nds of the very same book cells. No writing clock here.
const old=[
 [0,0,[16,3,3,13,8,3,8,13,2,2,17,1],[16,5,2,20,9,3,25,12,4,30,14,1],[13,13,2,17,16,4],[8,20,2,13,20,3,23,19,3,21,22,3,15,29,2]],
 [1,0,[8,7,2,14,7,3,24,6,3],[4,15,2,9,15,3,27,13,3],[16,7,3,15,16,3.5,13,21,3,9,26,2,4,29,1],[16,16,2,20,21,3,25,25,4,30,27,1]],
 [2,0,[3,10,2,12,8,3],[9,3,3,9,20,3,6,18,1],[3,16,3,13,12,1.5],[18,3,3,17,12,3,15,17,2,11,21,1],[14,9,2,23,7,3,23,16,3,25,19,3,29,20,3,29,15,1],[14,12,1,20,16,3],[7,23,2,4,27,3],[12,23,2,13,27,3],[18,23,2,20,27,3],[23,22,1,26,24,3,28,27,4]],
 [2,-2,[12,4,3,12,22,3,11,29,2],[5,9,2,12,8,3],[5,16,2,12,15,3],[3,24,3,12,21,2],[20,3,3,20,25,3,20,29,2],[20,9,2,27,8,3],[20,16,2,26,15,3],[20,23,2,29,22,3]],
 [3,-2,[16,2,3,16,8,3],[7,4,2,10,7,3],[25,3,3,22,7,1],[5,8,2,4,13,3],[6,9,2,27,8,3,25,12,1],[10,12,2,11,17,2],[11,12,2,22,12,2.5,21,17,2],[11,17,2,21,17,2],[7,20,2,7,26,2.6],[8,21,2,25,20,3,25,26,3,22,25,1],[16,17,3,16,25,3,16,30,2]],
 [.5,.5,[43,-7,1.6,48,-18,2,53,-7,1.6],[48,-18,2,48,-43,2,57,-45,1.5]]
];
const pair=offset=>old.slice(3,5).map(([col,row,...p])=>[col+offset,row,...p]);
function path(col,row,p,k){
  const count=p.length*7,n=p.length/3-1;
  for(let j=0;j<=count;j++){let q=j/count*n,i=Math.min(n-1,Math.floor(q)),a=3*i;
    const point=d=>mix(p[a+d],p[a+d+3],q-i);let w=R(point(2));
    r(col*32-16+point(0)-w/2,row*32-16+point(1)-w/2,w,w,k)
  }
}
function manuscript(frame,[X,Y,u,v,slant,tilt]){
  const pos=(a,b)=>[X+u*a+slant*b,Y+tilt*a+v*b];
  const [x,y]=pos(-.1155/.059,.790125/.05275);
  book(c,frame,{stage:true,turn:1,unit:u/17,plane:[x,y,-slant/.05275,-v/.05275,u/.059,tilt/.059,0]});
  c.save();c.transform(u/32,tilt/32,slant/32,v/32,X,Y);
  r(-61,-126,19,514,'#c8754322');r(-60,-126,4,514,'#bd625045');r(-52,-126,3,514,'#fff9d7');
  for(let j=-120;j<124;j+=2){let a=175-.69*j;r(a,j,143,2,'#fffef04b');r(a-29,j,13,2,'#fffde75b')}
  for(const [group,k] of [[old,'#382334'],[pair(2.16),'#201d32'],[pair(4.32),'#13192e']])
    for(const [col,row,...paths] of group)for(const p of paths)path(col,row,p,k);
  c.restore();return pos
}

function sleeve(a,e,w,size,far){
  const [x,y]=a,[u,v]=e,[p,q]=w,z=size/30;
  for(const [width,dy,col] of [[30,0,edge],[27,0,rust],[25,-1,F],[19,-3,far?'#fa9d24':G],[10,-7,far?G:'#ffdc57'],[3,-10,H]]){
    let h=R(dy*z),d=R(width*z);bar(x,y+h,u,v+h,d,col);bar(u,v+h,p,q+h,d-1,col)
  }
  at(u,v,()=>{r(-9,2,6,3,F);r(-6,5,8,3,F);r(-7,-10,6,2,H);r(6,8,5,2,rust)},z);
  at(p,q,()=>{r(-13,-14,25,28,edge);r(-11,-12,21,24,F);r(-10,-11,18,17,G);r(-10,-11,19,4,H);r(6,-8,2,15,'#ffdc57');for(let i=-7;i<=5;i+=5)r(i,6,2,5,rust)},z)
}
// The far hand never changes grip. The end of the tuft is the pivot.
function holdBrush(frame,x,y,angle,z,shoulder,elbow,gap){
  const s=z*2.76,squeeze=.39;
  const px=x-z*(91.5*cos(angle)-7*sin(angle)),py=y-z*(91.5*sin(angle)+7*cos(angle));
  for(let i=0;i<11;i++){let d=R(3.1*(1-i/10));r(x-gap*.25-7+i*.7-d,y+gap-10+i,1+2*d,1,'#47649d55')}
  sleeve(shoulder,elbow,[R(px-14*s),R(py+2*s)],27*s,true);
  at(px,py,()=>{
    r(-13,-9,23,20,lip);r(-9,-12,17,25,lip);r(-11,-7,20,17,cheek);r(-10,-9,17,15,skin);r(-9,-9,10,5,sun);
    for(let j=0;j<3;j++){let u=14-j-R(squeeze*2),v=-11+j*8;r(-1,v-1,u+2,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sun);r(u-4,v,3,2,light)}
  },s);
  brush(c,frame,{stage:true,x:px,y:py,angle,scale:z,face:1,letter});
  at(px,py,()=>{
    for(let j=2;j>=0;j--){let a=4-j,b=-9+j*7-R(squeeze);r(a,b,10,8,lip);r(a+1,b+1,8,5,cheek);r(a+1,b+1,7,4,skin);r(a+2,b+1,4,2,sun);r(a+3,b+1,3,1,light)}
    let t=R(-2+3*squeeze);r(t-7,-5,13,14,lip);r(t-4,-7,10,13,lip);r(t-5,-4,10,11,cheek);r(t-5,-4,10,8,skin);r(t-1,-5,5,6,sun);r(t,-4,3,2,light);r(t-8,0,7,6,skin);r(t-8,0,4,1,sun);r(t-5,6,4,1,cheek)
  },s)
}
// Right arm, palm seen from its back. Fold the last three fingers under
// the index when the search begins. Cuff and wrist use the same joint.
function readerHand(shoulder,elbow,wrist,z,angle,fan,point){
  const [x,y]=wrist;
  sleeve(shoulder,elbow,wrist,37*z,false);
  at(x,y,()=>{
    r(8,-9,23,25,lip);r(17,-11,14,29,lip);r(11,-7,18,22,cheek);r(14,-8,14,18,skin);
    const h=R(10*fan);
    for(const [w,k] of [[10,lip],[7,cheek],[5,sun]])bar(18,-4,21+h*.28,-8-h,w,k);
    for(let j=3;j>=0;j--){
      const u=25-Math.max(0,j-1)*2,v=-8+j*7;
      const a=j===0?39+10*point+6*fan:40-j*2+fan*(9-j*2)-point*(5+j);
      const b=v+R(fan*(j-1)*5);
      for(let [w,k,d] of [[9,lip,0],[7,cheek,0],[6,skin,-1],[3,sun,-2]])bar(u,v+d,a,b+d,w,k);
      r(a-3,b-3,5,3,'#ffdb9d');r(a-2,b-3,3,1,light);if(j===0)r(a-8,b-3,1,3,'#e98051')
    }
    r(13,-9,12,18,skin);r(18,-11,8,11,skin);r(19,-11,6,4,sun);r(18,9,6,4,'#f99864');r(21,13,3,2,skin);
    r(-17,-15,34,33,edge);r(-13,-19,27,37,edge);r(-15,-13,30,28,F);r(-12,-17,24,31,G);r(-12,-16,25,5,H);r(-14,-12,5,14,H);r(-9,-16,19,2,'#fffdbe');r(10,-11,3,23,F);r(14,-11,1,22,rust);
    for(let j=-10;j<11;j+=6){r(j,6,3,7,F);r(j,4,3,2,'#ffec70')}r(-10,-7,9,2,'#ffdb56')
  },z,angle)
}
function face(f,t,x,y,s,angle,look,down){
  const shut=Math.max(blink(f,19),blink(f,48),blink(f,94));
  const emotion=f<19||f>=53&&f<73?'wow':f>=81?'focus':'calm';
  at(x,y,()=>{
    drawCharacter(c,{part:'head',x:0,y:0,s,t,emotion,look,down,blink:shut});
    const fall=3+1.5*sin((1646+f)*.08);
    at(-9*s,(fall-.8)*s,()=>{
      r(-2,-6,5,13,'#9e444a88');r(-4,-1,9,8,'#9e444a88');r(-1,-10,3,6,'#324461');r(-2,-7,5,7,'#324461');r(-4,-3,9,9,'#324461');r(-5,0,11,5,'#324461');r(-3,4,7,4,'#324461');r(-1,-6,3,11,'#51bde0');r(-3,-2,7,7,'#51bde0');r(-4,0,9,4,'#51bde0');r(-2,4,5,3,'#268abb');r(-2,-2,5,5,'#aaf8f2');r(-2,-3,2,4,'#fffef2');r(-3,0,2,3,'#fffef2');r(1,4,2,1,'#e5ffff')
    },.57*s*.44)
  },1,angle)
}

const black='#17162c',blue='#405479',ice='#a0dbe0',rim='#ffeeba';
function smallHand(side,x,y,open,point){
  let bend=side*16+(x-side*19.13)*.35,el=R(y*.62+3+open*5);
  for(const [w,k,d] of [[6,rim,0],[4,black,0],[2,'#353652',0],[1,'#7a91ab',-1]]){bar(12*side,4+d,bend,el+d,w,k);bar(bend,el+d,x,y+d,w,k)}
  at(x,y,()=>{
    c.scale(side,1);
    if(open>.12){
      for(let [w,k] of [[5,rim],[3,black],[1,blue]]){bar(-1,0,5*open,-open,w,k);bar(0,0,1,-3*open,w,k)}
    }
    if(point>.2){for(const [w,k] of [[5,rim],[3,black],[1,blue]])bar(1,0,1,6*point,w,k)}
    oval(0,0,4,4,rim);oval(0,0,3,3,black);r(-2,-2,4,2,blue);r(-1,-2,2,1,ice);r(1,0,2,2,'#312d4d');
    if(open>.45){r(2,-2,4,3,black);r(2,-2,3,1,ice);r(0,-4,2,3,black)}
    if(point>.5)r(0,2,3,3,black)
  })
}
// Only the speaker has mouth cels. His eyes lead the next gesture.
function comma(f,x,y,z,lean,look,down,left,right,question=0){
  const shift=R(2*look),drop=R(1.5*down);
  const shut=Math.max(...[11,42,84,113,154,179,211].map(q=>blink(f,q)));
  const beats=[3,8,14,20,26,34,40,45,52,57,63,69,74,80,85,91,96,102,108,114,120,127,133,140,149,156,162,168,175,181,187,193,199,205,211,217,223];
  const talk=R(4*Math.max(...beats.map((n,i)=>peak(f,n,i%4?3:5)*(i%3===1?.58:1))));
  at(x,y,()=>{
    for(let j=0;j<19;j++){
      let p=j/18,u=R(5+5*sin(PI*p)-12*p*p+2*sin((1000+f)*.19-p*4)*p),v=j+8,d=R(7-6*p*p);
      r(u-d-1,v,2*d+3,1,rim);r(u-d,v,2*d+1,1,black);if(d>1)r(u-d+1,v,2*d-1,1,'#28253f');if(j<14)r(u+d-2,v,2,1,blue);if(j>13)r(u-d,v,1,1,'#6a80a1')
    }
    oval(0,0,16,15,rim);oval(0,0,15,14,black);oval(0,0,14,13,'#344465');oval(0,1,13,12,'#211f36');oval(-1,0,12,11,'#18182d');
    r(-12,-8,3,3,blue);r(-10,-10,5,2,'#5c749a');r(-8,-11,5,2,ice);r(-6,-11,3,1,'#ffffde');r(-11,-8,2,1,light);r(9,-9,2,2,'#82a8bf');r(12,-5,1,3,ice);r(10,8,2,2,blue);r(6,11,4,1,'#65517b');
    for(let side of [-1,1]){
      let a=side*5+shift,b=drop-1;
      r(a-3,b+5,5,2,'#b85068');r(a-2,b+5,3,1,'#ff997b');
      if(shut>.45){bar(a-2,b,a+2,b-1,2,light);continue}
      oval(a,b,3,4,'#fffee0');r(a-2,b-2,5,5,'#fffefd');let u=a-1+R(look),v=b-2+R(down);
      r(u,v,3,5,black);r(u,v+3,3,2,'#367b9c');r(u+1,v,2,2,'#ffffff');
      let brow=R(b-7+(side<0?1:0)-question*(1+side));r(a-2,brow,4,1,'#ffe6a2');r(a-side*2,brow+1,2,1,'#ffc869')
    }
    let v=drop+6;
    if(talk>0){r(shift-3,v,6,talk,'#a43e58');r(shift-2,v,4,talk+1,'#ec5465');r(shift-2,v+talk-1,4,2,'#ff9081');if(talk>2)r(shift-2,v,4,1,light)}
    else{r(shift-3,v+1,6,1,'#ff997b');r(shift-4,v,2,1,light);r(shift+2,v,2,1,light)}
    smallHand(-1,...left);smallHand(1,...right)
  },z,lean)
}

function friendWindow(frame,f,t){
  const stop=ease(f,12,32),aside=ease(f,45,61),lower=ease(f,86,119),nod=ease(f,91,114);
  const zoom=1+.34*lower;
  c.translate(160,90);c.scale(zoom,zoom);c.translate(-160,-81-38*lower);
  desk({...frame,local_frame:f+475});
  manuscript(frame,[110,160,18,15,-2.35,-.57]);
  const bx=77-6*stop+4*aside-7*nod;
  const tipX=256.43+3*peak(f,6,6)-54*stop-52*lower;
  holdBrush(frame,tipX,111.39-5*peak(f,6,7)-stop+lower,.96-.43*stop-.07*lower,.46,[bx+36,104],[169-41*stop-19*lower,85+20*stop],21-6*stop+5*lower);
  drawCharacter(c,{part:'shirt',x:R(bx),y:R(98+3*stop+2*nod),s:2.18,t});
  const lift=peak(f,6,7),fold=ease(f,15,31);
  readerHand([bx-21,123],[48-19*fold,155+5*fold],[91+7*lift-37*fold,134-6*lift+29*fold],.96,-.25+.22*fold,1-fold,.14+.48*nod);
  const turn=ease(f,51,67);
  face(f,t,87-9*stop+9*turn-13*nod,58-2*lift+3*stop-2*turn+9*nod,2.58,-.154+.12*stop+.12*turn+.16*nod,1-.66*ease(f,11,20)+.61*turn-.53*nod,-1+.86*ease(f,10,24)+.81*turn+.31*nod);
  // First stop the gesture, then vacate the lit length of sill beside him.
  const dart=ease(f,0,11),push=ease(f,11,17)-.34*ease(f,18,26),show=ease(f,46,57)*(1-ease(f,81,93));
  const sx=keys(f,0,279,11,205,19,202,30,214,43,219,59,281,81,279,93,263,106,206,119,166);
  const sy=keys(f,0,77,6,64,11,34,17,48,26,41,43,52,59,68,78,65,90,53,102,60,119,74)+sin(f*.22)*1.3;
  const liftPalm=ease(f,0,8),rest=ease(f,25,35),sink=ease(f,89,116);
  const armY=-2-6*liftPalm+21*push+2*rest;
  oval(sx-4,145,14,2,'#4b609434');oval(sx-4,145,9,1,'#4b609429');
  comma(f,sx,sy,1.09,-.19+.22*dart-.18*show-.13*sink,-ease(f,1,7)+1.95*peak(f,45,9),-1+ease(f,2,10)+.92*show+.92*sink,
    [-17-3*dart-4*show+5*sink,armY+5*show+5*sink,Math.max(show,liftPalm-rest),.25*sink],
    [17+3*dart-6*rest+2*sink,armY-3*rest-6*show,liftPalm-rest,0],show)
}

// Only the paper can answer. Three successive dips go to the uninked
// border above the pairs. The index searches below, in the opposite margin.
function friendPage(frame,f,t){
  const settle=ease(f,120,135),pull=ease(f,174,196);
  room(c,frame,{view:'detail',stage:true});
  const plane=[70-6*settle,125-4*settle-5*pull,23+settle,19+settle,-3.13,-.76];
  const pos=manuscript(frame,plane);
  const hover=peak(f,197,14);
  holdBrush(frame,88-6*pull,64-7*pull-2*hover,.54+.08*pull,.59,[-95,57],[-40,34],26);
  at(-42,104,()=>drawCharacter(c,{part:'shirt',x:0,y:0,s:2.88,t}),1,.31);
  const col=keys(f,120,-.92,153,-.72,167,-.08,174,0,186,1,191,1.05,203,2,212,2.96,216,2.86);
  const [tx,ty]=pos(col,0);
  const seek=ease(f,154,168),angle=-.30+.045*peak(f,188,24),z=1.24;
  const tipY=ty+15+6*(1-seek)-3*peak(f,208,6);
  const wrist=[tx-z*(49*cos(angle)+8*sin(angle)),tipY-z*(49*sin(angle)-8*cos(angle))];
  oval(tx-16,tipY+8,23,4,'#66496532');oval(tx-7,tipY+6,10,2,'#76506430');
  readerHand([-48,134],[wrist[0]*.44-31,184],wrist,z,angle,0,1);
  const index=ease(f,133,143)+ease(f,151,161);
  const [px,py]=pos(2.5+2.16*index,-2);
  const dip=peak(f,128,6)+peak(f,146,6)+peak(f,164,6);
  // Travel above the last strokes, then descend on their right. Keep
  // the pointing arm tucked until the face clears the writing.
  const across=ease(f,166,176),change=ease(f,172,185),spread=ease(f,180,186);
  const turn=ease(f,171,181),ask=ease(f,180,186);
  const x=mix(px+20,277,across)+10*peak(f,176,8);
  const y=mix(py-51+4*dip,103,change)+change*(2*sin((f-186)*.2)-4*peak(f,186,6));
  oval(x-4,134+23*change,15,2,'#4b609431');oval(x-4,134+23*change,9,1,'#4b60942b');
  const ext=1-ease(f,166,175),palm=spread+.17*peak(f,186,5);
  comma(f,x,y,1.23,-.08+.08*dip-.13*peak(f,176,8)+.2*ask,-.82+.82*peak(f,188,9),1-1.35*turn+.65*ease(f,191,202),
    [-15-7*palm,7+(9+5*dip)*ext+2*spread,palm,(.24+.76*dip)*ext],
    [14+8*palm,7-6*dip-3*turn+palm,palm,0],ask)
}
export async function mount(root,context){
  film=createComposition(root,{layers:[{id:'cels',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';film.layer('cels').appendChild(canvas);c=canvas.getContext('2d');
  film.own(()=>{canvas.remove();canvas.width=canvas.height=0})
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(228,context.local_frame)),frame={...context,local_frame:f};
  const t=(1924+f)/24;
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';r(0,0,320,180,'#98dee0');
  if(f<120)friendWindow(frame,f,t);else friendPage(frame,f,t)
}
export async function dispose(){if(film)await film.dispose();film=null;c=null}
