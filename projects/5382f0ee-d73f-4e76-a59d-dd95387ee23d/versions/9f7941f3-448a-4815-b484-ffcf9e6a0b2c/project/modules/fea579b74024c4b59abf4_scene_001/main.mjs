import {drawCharacter} from '/project/assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as street} from './art/block_street.mjs';
import {draw as book} from './art/book.mjs';
import {draw as brush} from './art/ink_brush.mjs';

let surface,c;
const R=Math.round,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const edge='#392039',rust='#973b2c',F='#ed7826',G='#ffbb37',H='#fff095';
const lip='#662438',cheek='#c25446',skin='#ffbb78',sun='#ffda92',light='#fff4c1';
const clip=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
function ease(f,a,b){const p=clip((f-a)/(b-a));return p*p*(3-2*p)}
function keys(f,...v){let n=v[1];for(let i=2;i<v.length;i+=2)n+=(v[i+1]-v[i-1])*ease(f,v[i-2],v[i]);return n}
const blink=(f,n)=>Math.max(0,1-Math.abs(f-n)/2);
function r(x,y,w,h,k){c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
function at(x,y,fn,z=1,angle=0){c.save();c.translate(R(x),R(y));if(angle)c.rotate(angle);c.scale(z,z);fn();c.restore()}
function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(y-v))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
function oval(x,y,w,h,k){for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.1))**2));r(x-a,y+i,a*2+1,1,k)}}
function gleam(x,y,s){if(s<1)return;let n=R(s);r(x-n,y,n*2+1,1,'#fffba3');r(x,y-n,1,2*n+1,'#ffffce');r(x-1,y-1,3,3,'#fffddd')}
function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}

// The last study_mark cel, including its exact facet, knuckles and displaced shadow.
function knuckle(x,y,w,h){
  r(x+4,y,w-8,h,lip);r(x,y+4,w,h-6,lip);r(x+2,y+5,w-4,h-10,cheek);r(x+5,y+2,w-10,h-10,skin);r(x+6,y+3,w-12,9,sun);r(x+7,y+3,w-14,3,light);r(x+4,y+12,3,6,sun);r(x+w-6,y+6,2,9,'#f4834d')
}
function lastFacet(frame){
  const t=274/24,x=208,y=89,angle=.105;
  room(c,frame,{stage:true,view:'detail'});book(c,frame,{stage:true,plane:[26,97,349,-74,172,145,0],unit:3,turn:1});
  drawCharacter(c,{part:'shirt',x:-83,y:139,s:6,t});drawCharacter(c,{part:'head',x:-69,y:56,s:6,t,look:.94,down:1,emotion:'focus'});
  oval(256,150,38,3,'#47447825');oval(264,151,24,2,'#47447817');
  at(x,y,()=>{
    bar(-105,131,-31,75,68,edge);bar(-105,131,-31,75,61,F);bar(-105,124,-31,68,48,G);bar(-105,111,-31,55,17,H);
    r(-72,44,68,54,edge);r(-69,48,61,45,F);r(-67,48,55,32,G);r(-67,48,53,6,H);
    r(-48,2,73,60,lip);r(-40,43,58,28,lip);r(-45,7,68,51,cheek);r(-37,39,51,28,cheek);r(-43,7,61,45,skin);r(-40,43,48,16,skin);
    knuckle(-24,-33,26,58);knuckle(-2,-30,25,60);knuckle(17,-22,20,52)
  },1,angle);
  brush(c,frame,{stage:true,x,y,angle,scale:1,face:1,letter});
  at(x,y,()=>{
    for(let j=2;j>=0;j--){let xx=R(12-5*j),yy=10+13*j;r(xx,yy,25,16,lip);r(xx+2,yy+2,20,12,cheek);r(xx+1,yy+1,18,10,skin);r(xx+4,yy+1,13,5,sun);r(xx+7,yy+1,9,2,light)}
    r(-23,-5,29,39,lip);r(-18,-10,19,6,lip);r(-28,13,31,30,lip);r(-30,24,28,22,lip);r(-21,-3,24,37,cheek);r(-16,-8,16,7,skin);r(-21,-3,21,32,skin);r(-26,14,24,26,skin);r(-29,25,21,20,skin);r(-18,-5,17,16,sun);r(-20,-2,17,10,light);r(-17,-3,13,2,'#fffadb');r(-21,12,7,4,sun);r(-25,19,7,4,sun);r(-17,26,15,2,'#eb8051');r(-13,30,8,2,'#eb8051')
  },1,angle)
}

// Manuscript strokes use (column, row, pressure) knots in a 32 unit square.
// Locations are relative to the centre of 今. Only the final dot is still wet at the ellipsis.
const old=[
  [0,0,[16,3,3,13,8,3,8,13,2,2,17,1],[16,5,2,20,9,3,25,12,4,30,14,1],[13,13,2,17,16,4],[8,20,2,13,20,3,23,19,3,21,22,3,15,29,2]],
  [1,0,[8,7,2,14,7,3,24,6,3],[4,15,2,9,15,3,27,13,3],[16,7,3,15,16,3.5,13,21,3,9,26,2,4,29,1],[16,16,2,20,21,3,25,25,4,30,27,1]],
  [2,0,[3,10,2,12,8,3],[9,3,3,9,20,3,6,18,1],[3,16,3,13,12,1.5],[18,3,3,17,12,3,15,17,2,11,21,1],[14,9,2,23,7,3,23,16,3,25,19,3,29,20,3,29,15,1],[14,12,1,20,16,3],[7,23,2,4,27,3],[12,23,2,13,27,3],[18,23,2,20,27,3]]
];
const dot=[23,22,1,26,24,3,28,27,4];
const fei=[
  [12,4,3,12,22,3,11,29,2],[5,9,2,12,8,3],[5,16,2,12,15,3],[3,24,3,12,21,2],
  [20,3,3,20,25,3,20,29,2],[20,9,2,27,8,3],[20,16,2,26,15,3],[20,23,2,29,22,3]
];
const chang=[
  [16,2,3,16,8,3],[7,4,2,10,7,3],[25,3,3,22,7,1],[5,8,2,4,13,3],
  [6,9,2,27,8,3,25,12,1],[10,12,2,11,17,2],[11,12,2,22,12,2.5,21,17,2],[11,17,2,21,17,2],
  [7,20,2,7,26,2.6],[8,21,2,25,20,3,25,26,3,22,25,1],[16,17,3,16,25,3,16,30,2]
];
function pointOn(path,p){
  let last=path.length/3-1,q=last*clip(p),i=Math.min(last-1,Math.floor(q)),n=i*3;
  return [0,1,2].map(j=>mix(path[n+j],path[n+3+j],q-i))
}
function trace(path,end,dx,dy,ink){
  // Clamp the sampled domain too, so a finished stroke never thins out over time.
  const limit=clip(end),count=Math.ceil(limit*path.length*7);
  for(let j=0;j<=count;j++){let [x,y,w]=pointOn(path,limit*j/Math.max(1,count));w=R(w);x=R(dx+x-w/2);y=R(dy+y-w/2);r(x,y,w,w,ink)}
}
const nibs=[];
function stroke(a,b,x,y,path){nibs.push({a,b,x,y,path})}
stroke(1,5,48,-16,dot);
stroke(130,135,0,0,[43,-7,1.6,48,-18,2,53,-7,1.6]);
stroke(137,141,0,0,[48,-18,2,48,-43,2,57,-45,1.5]);
function word(paths,col,times){paths.forEach((path,i)=>stroke(times[i][0],times[i][1],col*32-16,-80,path))}
word(fei,2,[[146,148],[148.45,149.45],[150,151],[151.4,152.5],[153,155],[155.4,156.35],[156.85,157.8],[158.2,159.35]]);
word(chang,3,[[161,162],[162.4,163],[163.4,164],[164.45,165],[165.4,166.8],[167.2,168],[168.35,169.45],[169.8,170.65],[171,172],[172.45,174.5],[175,177]]);
function onStroke(n,f){let [x,y]=pointOn(n.path,(f-n.a)/(n.b-n.a));return [x+n.x,y+n.y]}
function writingPoint(f){
  let n=nibs[0];
  for(const m of nibs){
    if(f<m.a){let p=clip((f-n.b)/(m.a-n.b)),a=onStroke(n,n.b),b=onStroke(m,m.a);return [mix(a[0],b[0],p),mix(a[1],b[1],p)-5*sin(p*PI),false]}
    if(f<=m.b)return [...onStroke(m,f),true];n=m
  }
  return [...onStroke(n,n.b),false]
}
// Project both book axes and every pen or reading target from this one grid.
function page(frame,f,X,Y,u,vy){
  const U=[u,-.071*u],V=[-.135*u,vy*u], pos=(a,b)=>[X+U[0]*a+V[0]*b,Y+U[1]*a+V[1]*b];
  const [x,y]=pos(-.1155/.059,.790125/.05275);
  book(c,frame,{stage:true,turn:1,unit:u/17,plane:[x,y,-V[0]/.05275,-V[1]/.05275,U[0]/.059,U[1]/.059,0]});
  c.save();c.transform(U[0]/32,U[1]/32,V[0]/32,V[1]/32,X,Y);
  r(-61,-126,19,514,'#c8754322');r(-60,-126,4,514,'#bd625045');r(-52,-126,3,514,'#fff9d7');
  for(const [col,row,...paths] of old)for(const p of paths)trace(p,1,col*32-16,row*32-16,'#382334');
  for(const n of nibs)if(f>=n.a)trace(n.path,(f-n.a)/(n.b-n.a),n.x,n.y,f<n.b+9?'#201c32':'#382334');
  c.restore();return pos
}

// Both links share the elbow and the same value bands all the way to the cuff.
function sleeve(a,e,w,size,far){
  const [x,y]=a,[u,v]=e,[p,q]=w,z=size/30;
  for(const [width,dy,col] of [[30,0,edge],[27,0,rust],[25,-1,F],[19,-3,far?'#fa9d24':G],[10,-7,far?G:'#ffdc57'],[3,-10,H]]){
    let h=R(dy*z),d=R(width*z);bar(x,y+h,u,v+h,d,col);bar(u,v+h,p,q+h,d-1,col)
  }
  at(u,v,()=>{r(-9,2,6,3,F);r(-6,5,8,3,F);r(-7,-10,6,2,H);r(6,8,5,2,rust)},z);
  at(p,q,()=>{r(-13,-14,25,28,edge);r(-11,-12,21,24,F);r(-10,-11,18,17,G);r(-10,-11,19,4,H);r(6,-8,2,15,'#ffdc57');for(let i=-7;i<=5;i+=5)r(i,6,2,5,rust)},z)
}
function droplet(x,y,amount){
  if(amount<.09)return;at(x,y,()=>{
    r(-1,-2,3,6,'#17162c');r(-3,2,7,4,'#17162c');oval(0,7,5,5,'#17162c');oval(0,7,4,4,'#252037');r(-4,6,2,3,'#415271');r(-3,4,3,2,'#a0dbe0');r(-2,4,2,1,'#ffffde');r(2,9,2,1,'#6f91a7');r(-1,11,3,1,'#423556')
  },amount)
}
// Left grip is solved back from the tip of the full bamboo drawing (91.5,7).
function holdBrush(frame,tip,angle,z,shoulder,elbowAt,squeeze,amount,pressed){
  const [x,y]=tip,px=x-z*(91.5*cos(angle)-7*sin(angle)),py=y-z*(91.5*sin(angle)+7*cos(angle)),s=z*2.76;
  const w=[R(px-14*s),R(py+2*s)];
  sleeve(shoulder,elbowAt(w),w,27*s,true);
  at(px,py,()=>{
    r(-13,-9,23,20,lip);r(-9,-12,17,25,lip);r(-11,-7,20,17,cheek);r(-10,-9,17,15,skin);r(-9,-9,10,5,sun);
    for(let j=0;j<3;j++){let u=14-j-R(squeeze*2),v=-11+j*8;r(-1,v-1,u+2,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sun);r(u-4,v,3,2,light)}
  },s);
  brush(c,frame,{stage:true,x:px,y:py,angle,scale:z,face:1,letter});
  if(pressed){r(x-2,y-2,3,3,'#241c2e');r(x-1,y-3,1,1,'#53627a')}
  droplet(x,y,amount);
  at(px,py,()=>{
    for(let j=2;j>=0;j--){let a=4-j,b=-9+j*7-R(squeeze);r(a,b,10,8,lip);r(a+1,b+1,8,5,cheek);r(a+1,b+1,7,4,skin);r(a+2,b+1,4,2,sun);r(a+3,b+1,3,1,light)}
    let t=R(-2+3*squeeze);r(t-7,-5,13,14,lip);r(t-4,-7,10,13,lip);r(t-5,-4,10,11,cheek);r(t-5,-4,10,8,skin);r(t-1,-5,5,6,sun);r(t,-4,3,2,light);r(t-8,0,7,6,skin);r(t-8,0,4,1,sun);r(t-5,6,4,1,cheek)
  },s)
}
function handShadow(x,y,z){oval(R(x-6*z),R(y+5*z),R(11*z),R(3*z),'#524e802d')}
function pointing(shoulder,x,y,z,retract=0,turn=0){
  // Pivot the index at its pad. The wrist follows the pad round the outside of 热.
  const angle=-1.49*turn,dx=-24-6*turn,dy=26+8*turn;
  const wx=x+z*(dx*cos(angle)-dy*sin(angle)),wy=y+z*(dx*sin(angle)+dy*cos(angle));
  const el=[mix(mix(shoulder[0],wx,.48)-12,wx-33,turn),mix(mix(shoulder[1],wy,.5)+35,231,turn)];
  sleeve(shoulder,el,[wx,wy],29*z,false);
  at(x,y,()=>{
    const a=R(-6*turn),b=R(8*turn);
    at(a,b,()=>{
      r(-23,12,21,18,lip);r(-18,9,17,21,lip);r(-21,13,18,15,cheek);r(-20,12,17,13,skin);r(-18,12,12,8,sun);
      for(let j=2;j>=0;j--){let i=-5-4*j,h=12+5*j;r(i,h,9,8,lip);r(i,h+1,7,6,skin);r(i+1,h+1,6,3,sun);r(i+4,h+1,2,2,light)}
      r(-18,13,7,3,sun);r(-20,16,5,3,sun);r(-17,24,5,1,cheek)
    });
    let u=-2-R(5*retract),v=3+R(7*retract);
    for(const [width,k,offset] of [[9,lip,0],[7,cheek,0],[6,skin,-1],[3,sun,-2]])bar(a-12,b+14+offset,u,v+offset,width,k);
    r(u-2,v-2,4,2,light)
  },z,angle)
}
function tug(shoulder,bx,by,pull){
  const x=bx+23+R(18*pull),y=by+10+R(6*pull);
  sleeve(shoulder,[shoulder[0]-2,by+49],[x-18,y+17],37,false);
  at(x,y,()=>{r(-16,-6,30,24,lip);r(-12,-10,23,29,lip);r(-13,-5,25,20,cheek);r(-12,-6,22,18,skin);r(-8,-7,17,9,sun)});
  for(let [w,h,k] of [[17,2,rust],[14,2,F],[10,0,G],[4,-5,H]])bar(bx+4,by+9+h,x+6,y+h,w,k);
  at(x,y,()=>{for(let j=2;j>=0;j--){let a=4-j*8;r(a,-10,11,15,lip);r(a+1,-8,8,11,cheek);r(a+1,-8,7,8,skin);r(a+3,-8,5,5,sun);r(a+3,-8,4,2,light)}r(-13,5,15,9,lip);r(-14,6,13,6,skin);r(-10,6,8,3,sun)})
}
function sweat(x,y,s,f){
  let grow=ease(f,28,54)*(1-ease(f,99,109)),fall=keys(f,39,0,62,4,76,7,86,8,103,17);
  if(f>=125){grow=.57;fall=3+1.5*sin(f*.08)}
  if(grow<.08)return;
  at(x-9*s,y+(fall-.8)*s,()=>{
    r(-2,-6,5,13,'#9e444a88');r(-4,-1,9,8,'#9e444a88');r(-1,-10,3,6,'#324461');r(-2,-7,5,7,'#324461');r(-4,-3,9,9,'#324461');r(-5,0,11,5,'#324461');r(-3,4,7,4,'#324461');r(-1,-6,3,11,'#51bde0');r(-3,-2,7,7,'#51bde0');r(-4,0,9,4,'#51bde0');r(-2,4,5,3,'#268abb');r(-2,-2,5,5,'#aaf8f2');r(-2,-3,2,4,'#fffef2');r(-3,0,2,3,'#fffef2');r(1,4,2,1,'#e5ffff')
  },grow*s*.44)
}
function face(f,t,x,y,s,emotion,look,down,shut){
  x=R(x);y=R(y);drawCharacter(c,{part:'head',x,y,s,t,emotion,look,down,blink:shut});
  sweat(x,y,s,f);
  if(emotion==='focus'&&sin((f-1)*.88)>.22&&((f>=25&&f<57)||(f>89&&f<102)||f>235)){
    at(x+6.5*s,y+11*s,()=>{r(-2,-1,5,2,'#422136');r(-1,0,3,1,'#c14548')},s)
  }
}
function interior(frame,back){
  if(back>0){
    at(140,back-67,()=>street(c,frame,{stage:true}),2.7);
    at(-31,back-178,()=>room(c,frame,{stage:true,view:'wide'}),1.7);
  }
  at(0,back,()=>room(c,frame,{stage:true,view:'detail'}));
  r(0,back,320,2,'#7f3940');r(0,back+2,320,1,'#ffe585');
  for(let j=0;j<15;j++)r(57+j*19+sin(frame.local_frame/23+j)*3,back-4-j*7+2*cos(j+frame.local_frame/18),j%4?1:2,1,'#fff7b39c')
}
function firstShort(frame,f,t){
  const pullBack=ease(f,9,40),recoil=ease(f,41,61),idea=ease(f,99,112),lean=ease(f,113,124);
  const back=R(-32+112*pullBack),u=47-28*pullBack-2*recoil,X=109+80*pullBack,Y=125+22*pullBack;
  interior(frame,back);
  const pos=page(frame,f,X,Y,u,.92-.11*pullBack);
  const collar=keys(f,58,0,70,1,76,.63,83,1,93,.78,99,0);
  let hx=R(-31+128*pullBack-12*recoil+4*collar-5*idea+10*lean),hy=R(28+37*pullBack-3*recoil+3*collar-5*idea+12*lean+sin(t*5));
  const hs=4.7-1.35*pullBack,bx=hx-15,by=R(hy+16*hs),body=hs*.64;
  const [a,b]=onStroke(nibs[0],f),p=pos(a/32,b/32),lift=ease(f,5,13);
  const tip=[mix(p[0],keys(f,13,247,32,252,58,243,78,240,91,246,99,237,108,242,116,235,124,219),lift),mix(p[1],keys(f,13,78,41,113,68,114,88,116,97,101,104,108,112,98,124,126),lift)];
  const z=.82-.374*pullBack,angle=keys(f,1,1.09,5,1.13,14,.69,40,1.02,71,.93,93,.86,102,1,112,.93,124,1.23);
  handShadow(tip[0]-6*lift,tip[1]+22*lift,z*1.55);
  holdBrush(frame,tip,angle,z,[bx+17*body,by+11],w=>[mix(70,(bx+17*body+w[0])/2+7,pullBack),mix(58,(by+11+w[1])/2+9,pullBack)],ease(f,90,97),0,f<=5);
  drawCharacter(c,{part:'shirt',x:bx,y:by,s:body,t});
  const near=[bx-body*6,by+19];
  if(f>=57&&f<101)tug(near,bx,by,collar);else{
    let scan=keys(f,4,-.45,11,0,13,0,17,1,19,1,24,2,26,2,32,3,40,3),ret=ease(f,40,57),out=ease(f,100,112);
    let [x,y]=pos(scan,.68+.16*Math.abs(sin((f-11)*.51)));
    x=mix(x,bx+28,ret)+50*out;y=mix(y,by+1,ret)+61*out+48*(1-ease(f,4,11));
    if(f>6&&f<43)handShadow(x,y,1);
    pointing(near,x,y,1.6-.42*pullBack,ret*(1-out))
  }
  const emotion=f<24?'focus':f<32?'wow':f<58?'focus':f<90?'pant':f<104?'focus':f<113?'wow':f<120?'happy':'focus';
  const look=keys(f,13,.1,29,1,50,.94,59,.65,69,-1,81,-.94,89,.4,97,.98,114,.65,124,.94);
  face(f,t,hx,hy,hs,emotion,look,1,Math.max(blink(f,38),blink(f,85),blink(f,103)));
  if(f>=104&&f<118){let g=sin((f-104)/14*PI);gleam(hx+78,hy-31,7*g);gleam(hx+69,hy-46,3*g)}
}
function firstAdd(frame,f,t){
  const track=ease(f,135,150),read=ease(f,179,188),up=ease(f,215,225);
  const X=107+7*track-8*read+5*up,Y=128+17*track-9*read+10*up,u=34-3*track-.5*read;
  interior(frame,-8+7*track+12*up);
  const pos=page(frame,f,X,Y,u,.9);
  let [a,b,touch]=writingPoint(Math.min(177,Math.max(130,f)));
  const start=ease(f,125,130),clear=ease(f,177,185),jump=sin(ease(f,141,146)*PI);
  if(f<130){a+=9*(1-start);b-=20*(1-start);touch=false}
  if(f>177)touch=false;
  let tip=pos(a/32,b/32);tip[1]-=jump*5;
  tip=[mix(tip[0],254+3*cos(t*4)-6*up,clear),mix(tip[1],49+2*sin(t*4)-6*up,clear)-5*sin(clear*PI)];
  let tilt=1.06+.09*track-.61*clear-.13*jump;
  let z=.61-.04*track-.025*clear;
  if(f>=146){let d=a-(f<161?64:96);tilt-=.009*d*(1-clear);z+=.005*(b+64)*(1-clear)}
  const hx=R(-20+7*read+6*up),hy=R(41+8*track-10*up+sin(t*6)),hs=4.32,bx=hx-17,by=hy+71;
  handShadow(tip[0]-14*clear,tip[1]+28*clear+5*jump,1.4);
  holdBrush(frame,tip,tilt,z,[bx+46,by+7],w=>[R(w[0]*.54+11),R(w[1]*.46+57-20*clear)],.95-.32*clear,ease(f,179,185),touch);
  drawCharacter(c,{part:'shirt',x:bx,y:by,s:2.9,t});
  const col=keys(f,125,-.55,173,-.55,182,0,185,0,190,1,192,1,198,2.08,200,2.08,205,3,207,3,213,2,218,2,225,1.6);
  const row=keys(f,125,1.4,173,1.2,182,.71,186,.78,190,.73,192,.74,198,-1.32,200,-1.24,205,-1.32,207,-1.28,213,.73,218,.74,225,1.85);
  let [x,y]=pos(col,row);
  // Wrap around the empty square to keep both rows clear on the reread.
  let turn=ease(f,183,192)-ease(f,214,224);
  x+=23*sin(ease(f,192,198)*PI)+14*sin(ease(f,207,213)*PI);
  handShadow(x+6*turn,y,.88);pointing([bx-6,by+17+21*turn],x,y,1.26,0,turn);
  if(up>0){for(let j=0;j<150;j++)r(286-j*.93-22*up,j,25,1,'#fff49f42');gleam(249,25,7*sin(PI*up))}
  face(f,t,hx,hy,hs,f<178?'focus':f<220?'happy':'wow',keys(f,125,.72,160,1,178,.9,183,.28,205,1,215,.8,220,1),1-2*up,Math.max(blink(f,144),blink(f,217)))
}

// first_sun. Pixel coverage of the rim ends on the boundaries of columns 90 and 116.
// The town, both chimney caps, centre and little face have fixed coordinates.
function skyRuler(frame,f){
  const radius=9+4*ease(f,289,299);
  c.save();c.translate(40,15);c.scale(1.54,1.54);
  street(c,frame,{stage:true,radius:9});
  // Cover just the small disc and its twelve rays with the original bands of clear sky.
  const blues=['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee','#89dded','#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'];
  for(let j=3;j<=11;j++)r(88,4*j-5,32,5,blues[j]);
  for(let j=0;j<12;j++){let a=j*PI/6;for(let i=3;i<=5;i++)r(102+(radius+i)*cos(a),23+(radius+i)*sin(a),2,2,'#fff486')}
  function disc(y,rad,k){
    c.fillStyle=k;for(let j=-Math.ceil(rad);j<Math.ceil(rad);j++){let d=Math.round(Math.sqrt(Math.max(0,rad*rad-(j+.5)**2))*2)*.5;if(d)c.fillRect(103-d,y+j,2*d,1)}
  }
  disc(24,radius,'#ef8634');disc(23.65,radius-.95,'#ffcf32');disc(22.8,radius-2.15,'#fff271');
  r(98,18,4,1,'#fffddd');
  for(let x of [99,106]){r(x,23,2,3,'#65353c');r(x,21,2,1,'#a14c2d');r(x-1,26,3,1,'#ff9858')}r(102,27,3,1,'#9a4836');
  c.restore();
  // Just inside the desk. The posts and the ledge are between the street and his shoulder.
  at(-182,-3,()=>{
    c.scale(1.67,1.75);c.beginPath();c.rect(100,0,220,103);c.rect(131,8,154,88);c.clip('evenodd');
    room(c,frame,{stage:true,view:'wide'})
  })
}
function cleanCuff(shoulder,p){
  const x=R(73+50*p),y=R(211-114*p);
  const elbow=[R(35+47*p),R(202-43*p)];
  sleeve(shoulder,elbow,[x,y],42,false);
  at(x,y,()=>{
    r(11,-8,23,25,lip);r(18,-10,13,25,lip);r(14,-6,18,21,cheek);r(17,-8,12,14,skin);r(22,-7,7,5,sun);
    for(let j=0;j<3;j++){let a=23-j*2,b=-4+j*7;r(a,b,12,8,lip);r(a+1,b+1,9,5,skin);r(a+2,b+1,6,2,sun)}
    r(-21,-17,45,39,edge);r(-16,-22,35,42,edge);r(-19,-15,41,34,F);r(-15,-20,32,36,G);r(-17,-16,36,24,G);r(-15,-20,32,5,H);r(-18,-15,5,13,H);r(-12,-20,27,2,'#fffdbe');r(14,-17,4,29,F);r(19,-14,2,25,rust);
    for(let j=-12;j<13;j+=7){r(j,8,3,8,F);r(j,6,3,2,'#ffec70')}r(-17,-8,10,3,'#ffdb56')
  })
}
function firstSun(frame,f,t){
  skyRuler(frame,f);
  const stare=ease(f,287,298),glance=ease(f,299,304),wipe=ease(f,301,311);
  const hx=R(11+keys(f,226,4,236,-5,252,2,284,5,298,-2,311,6)),hy=R(101+keys(f,226,6,237,-2,252,2,286,0,298,6,311,2)+sin(4*t));
  const bx=hx-9+R(10*wipe),by=hy+53;
  const x=R(144+2*cos(4*t)-8*glance),y=R(52+2*sin(4*t)+5*glance);
  holdBrush(frame,[x,y],.29+.023*sin(t*4)+.065*glance,.5,[bx+34,by+9],w=>[w[0]-1,105],.58,1.08,false);
  drawCharacter(c,{part:'shirt',x:bx,y:by,s:2.23,t});
  const shut=Math.max(blink(f,231),blink(f,271),keys(f,226,.1,231,.68,238,.51,249,.25,264,.45,283,.62,292,.52,298,0));
  face(f,t,hx,hy,3.36,stare>.28?'wow':f<242?'pant':'focus',1-.28*stare+.25*glance,-1+.91*glance,shut);
  cleanCuff([bx-4,by+16],wipe)
}
export async function mount(root,context){
  surface=root.ownerDocument.createElement('canvas');surface.width=1280;surface.height=720;surface.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';root.appendChild(surface);c=surface.getContext('2d')
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(311,context.local_frame)),frame={...context,local_frame:f},t=(context.start_frame+f)/24;
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';r(0,0,320,180,'#43263c');
  if(f===0)lastFacet(frame);else if(f<125)firstShort(frame,f,t);else if(f<226)firstAdd(frame,f,t);else firstSun(frame,f,t)
}
export async function dispose(){if(surface){surface.remove();surface.width=surface.height=0}surface=null;c=null}
