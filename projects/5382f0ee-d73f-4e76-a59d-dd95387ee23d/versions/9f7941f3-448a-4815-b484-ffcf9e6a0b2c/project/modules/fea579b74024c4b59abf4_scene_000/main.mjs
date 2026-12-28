import {drawCharacter} from '/project/assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
import {draw as street} from './art/block_street.mjs';
import {draw as room} from './art/wood_room.mjs';
import {draw as book} from './art/book.mjs';
import {draw as brush} from './art/ink_brush.mjs';
let surface, c;
const R=Math.round, sin=Math.sin, cos=Math.cos, PI=Math.PI;
const edge='#392039', rust='#973b2c', F='#ed7826', G='#ffbb37', H='#fff095';
const lip='#662438', cheek='#c25446', skin='#ffbb78', sun='#ffda92',light='#fff4c1';
const clamp=x=>Math.max(0,Math.min(1,x));
function ease(f,a,b){let p=clamp((f-a)/(b-a));return p*p*(3-2*p)}
function keys(f,...pairs){let v=pairs[1];for(let i=2;i<pairs.length;i+=2)v+=(pairs[i+1]-pairs[i-1])*ease(f,pairs[i-2],pairs[i]);return v}
const blink=(f,n)=>Math.max(0,1-Math.abs(f-n)/2);
function r(x,y,w,h,k){c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(y-v))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
function at(x,y,fn){c.save();c.translate(R(x),R(y));fn();c.restore()}
function oval(x,y,w,h,k){for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.1))**2));r(x-a,y+i,a*2+1,1,k)}}
// Continue the far fist out of the last running swing as the shoes plant.
function reachForCover(f,x,y,brake){
  const sweep=ease(f,36,45),extend=ease(f,44,77),land=ease(f,73,84);
  const ax=x+8+R(2*brake),ay=y-38+R(4*brake);
  const ex=x+10+R(7*sweep+3*extend),ey=y-26+R(2*brake-4*sweep-extend+3*land);
  // Pass above the near edge, then settle at the loose gold corner (154,127).
  const u=R(x+11+13*sweep+8*extend+3*land);
  const v=R(y-22-16*sweep-4*ease(f,46,66)+3*ease(f,66,78)+9*land);
  for(let [k,w,b] of [[edge,10,0],[rust,8,0],[F,8,-1],[G,5,-2],[H,2,-3]]){
    bar(ax,ay+b,ex,ey+b,w,k);bar(ex,ey+b,u-3,v+1+b,w,k)
  }
  const open=R(4*ease(f,37,42));
  r(u-4,v-4,8,9,lip);r(u-3,v-3,6,7,skin);r(u-2,v-3,5,4,sun);
  r(u,v-3,4+open,4,lip);r(u-1,v-2,4+open,2,sun);r(u,v-2,2+open,1,light);
  r(u,v+1,5,3,lip);r(u-2,v+1,6,2,skin);r(u,v+2,3,1,cheek);r(u-2,v-3,2,1,light)
}
function arrival(frame,f,t){
  const track=R(43*(1-ease(f,0,51)));
  at(107+track*.74,0,()=>street(c,frame,{stage:true}));
  at(track,0,()=>{
    room(c,frame,{view:'wide',stage:true});
    book(c,frame,{stage:true,plane:[141,121,36,-6,13,6,18],turn:0,unit:.47});
    brush(c,frame,{stage:true,small:true,x:184.4,y:93.6,scale:.4});
    let drive=1-ease(f,27,37),brake=keys(f,31,0,36,.44,39,.22,42,1,47,0,50,.14,54,0);
    const x=R(f<30?-7+3.5*f:98+14*(1-(1-clamp((f-30)/8))**2)), y=155;
    let phase=.8+f*.424;
    oval(x-5,y+1,21,3,'#57304874');oval(x,y,14,1,'#582338aa');
    const run=(b)=>drawCharacter(c,{part:'run',x,y,t,phase,drive,brake:b});
    if(f<37)run(brake);else{
      reachForCover(f,x,y,brake);
      // Keep both soles planted as the loaded pack rebounds above the waist.
      c.save();c.beginPath();c.rect(x-28,y-18,65,22);c.clip();run(.22);c.restore();
      const kick=R(keys(f,37,0,39,0,42,5,46,-1,49,1,52,0));
      c.save();c.beginPath();c.rect(x-33,y-45-kick,22,28);c.clip();c.translate(0,-kick);run(brake);c.restore();
      // The jaw and chest overlap the root. Exclude the original trailing fist.
      const top=f>=51?y-46:y-96;
      c.save();c.beginPath();c.rect(x-11,top,55,y-37-top);c.rect(x-11,y-37,21,19);
      if(f<51)c.rect(x-38,y-96,27,51-kick);c.clip();run(brake);c.restore();
      if(f>=51){let lean=R(5*ease(f,56,80));drawCharacter(c,{part:'head',x:x+2+lean,y:93+R(sin(5*t))+R(4*ease(f,40,79)),s:1,t,look:.95,down:1,emotion:f<65?'happy':'focus',blink:blink(f,67)})}
    }
  })
}
// A two-link sleeve. The elbow stays on the under side of the shoulder-wrist chord.
function sleeve(ax,ay,x,y,far){
  let dx=x-ax,dy=y-ay,l=Math.max(1,Math.hypot(dx,dy)),bend=Math.min(32,Math.sqrt(Math.max(20,44*44-l*l*.25)));
  let ex=R(ax+.5*dx-dy*bend/l),ey=R(ay+.5*dy+dx*bend/l);
  for(let [w,h,k] of [[29,0,edge],[25,0,rust],[24,-1,F],[18,-3,far?'#f59c28':G],[9,-7,far?G:'#ffdc57'],[3,-10,H]]){bar(ax,ay+h,ex,ey+h,w,k);bar(ex,ey+h,x,y+h,w-1,k)}
  r(ex-8,ey+2,5,3,F);r(ex-6,ey+5,8,3,F);r(ex-5,ey-10,7,2,H);
  let u=x-.13*(x-ex),v=y-.13*(y-ey);
  bar(u,v,x,y,25,edge);bar(u,v,x,y,21,F);bar(u,v-3,x,y-3,15,G);bar(u,v-8,x,y-8,4,H);r(x-8,y+5,2,4,rust);r(x-4,y+5,2,4,rust)
}
function flatHand(x,y,pinch){
  at(x,y,()=>{
    r(-11,-7,20,15,lip);r(-7,-10,14,19,lip);r(-9,-6,17,12,cheek);r(-8,-7,16,11,skin);r(-7,-8,11,8,sun);
    for(let i=2;i>=0;i--){let l=[14,15,12][i]-pinch*i*2,h=-7+i*5;
      r(2,h-1,l-2,7,lip);r(0,h,l-2,5,i===0?sun:skin);r(l-4,h,2,3,light);r(5,h+4,l-7,1,cheek)
    }
    r(-5,-8,7,2,light);r(-7,5,8+pinch*7,5,lip);r(-6,4,6+pinch*7,4,skin);r(-3,4,4,1,sun)
  })
}
function palm(x,y,hold,front){
  at(x,y,()=>{
    if(!front){r(-12,-9,21,20,lip);r(-7,-12,16,25,lip);r(-10,-8,19,17,cheek);r(-9,-10,16,17,skin);r(-8,-10,9,6,sun);
      for(let j=0;j<3;j++){let u=13-j*2-R(hold*3),v=-11+j*8;r(0,v-1,u+1,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sun);r(u-4,v,3,2,light)}
    } else {let thumb=R(-8+9*hold);r(thumb-6,-5,12,14,lip);r(thumb-3,-7,9,13,lip);r(thumb-4,-4,9,10,cheek);r(thumb-4,-4,9,8,skin);r(thumb-1,-5,5,6,sun);r(thumb,-4,3,2,light);r(thumb-6,0,6,5,skin);r(thumb-6,0,3,1,sun)}
  })
}
function deskAction(frame,f,t){
  const opening=ease(f,88,107), press=ease(f,108,117), aim=ease(f,156,177);
  const cam=R(14*aim),drop=R(4*aim);
  at(87-cam,-179+drop,()=>{c.scale(2.3,2.3);street(c,frame,{stage:true})});
  at(-cam,drop,()=>{
    room(c,frame,{stage:true,view:'mid'});
    const lean=R(keys(f,85,6,98,-3,118,3,137,-2,157,0,177,14,192,20,198,11));
    const hx=79+lean,hy=R(keys(f,85,57,99,52,118,59,146,54,159,55,177,53,191,57,198,53)+sin(f*.17));
    const bx=68+lean,by=96+R((hy-55)*.5);
    // The open left leaf sits behind both the far arm and the leaning chest.
    book(c,frame,{stage:true,plane:[137,139,85,-17,39,33,47],turn:opening,curl:6*(1-press)});
    // The inkstone sits beyond the top corner. Carry horizontally before descending.
    let grip=ease(f,174,179),lift=ease(f,180,185),carry=ease(f,185,190),dip=ease(f,186,190),up=ease(f,191,198);
    const px=186-7*lift+35*carry-28*up,py=54-10*lift+35*dip-20*up,angle=-.12*lift-.58*carry-.38*up;
    let turn=opening*PI, release=ease(f,97,103);
    let x=137+29*cos(turn)+12*sin(turn),y=132+33*cos(turn)-47*sin(turn);
    x+=(155-x)*release;y+=(97-y)*release;
    if(f>=107){
      x=keys(f,107,155,117,163,138,148,151,145,159,145,168,170,173,173,177,186);
      y=keys(f,107,97,117,122,138,124,151,122,159,122,168,67,173,54,177,54)
    }
    if(f>=177){x=px;y=py}
    x=R(x);y=R(y);
    if(f<161)oval(x-3,R(139+(y-130)*.58),18,4,'#78416126');
    // Draw the whole far sleeve through the shoulder, then let the shirt and strap mask it.
    sleeve(bx+33,by+12,x-12,y+4,true);
    r(bx-29,by+58,59,41,edge);r(bx-26,by+60,54,38,'#344568');r(bx-19,by+68,5,24,'#386fb0');r(bx+12,by+68,4,26,'#252139');
    drawCharacter(c,{part:'shirt',x:bx,y:by,s:1.6,t});
    let curl=ease(f,161,166);
    if(curl<.55)flatHand(x,y,1-release);else palm(x,y,grip,false);
    if(f>=190&&f<=194){let n=f-190;r(228-n,100,4,1,'#a1cbd2');r(234+n,99,3,1,'#6fa0b2')}
    brush(c,frame,{stage:true,small:true,x:R(px),y:R(py),angle,face:up,wet:f>=190});
    if(curl>=.55)palm(x,y,grip,true);
    const w=keys(f,85,105,101,111,118,132,141,142,170,143),q=keys(f,85,151,101,156,121,157,145,152,174,151);
    sleeve(bx-10,by+15,w-12,q+1,false);flatHand(w,q,0);
    const eyes=keys(f,85,1,98,.65,108,1,133,.45,151,.66,159,1,174,.79,181,.92,192,1,198,.81);
    drawCharacter(c,{part:'head',x:hx,y:hy,s:2.65,t,look:eyes,down:keys(f,85,1,98,.42,110,1,154,1,162,0,180,0,191,.89,198,-.28),emotion:f<103?'focus':f<135?'happy':f<160?'calm':f<193?'focus':'wow',blink:Math.max(blink(f,111),blink(f,151))})
  })
}
function knuckle(x,y,w,h){
  r(x+4,y,w-8,h,lip);r(x,y+4,w,h-6,lip);r(x+2,y+5,w-4,h-10,cheek);r(x+5,y+2,w-10,h-10,skin);r(x+6,y+3,w-12,9,sun);r(x+7,y+3,w-14,3,light);r(x+4,y+12,3,6,sun);r(x+w-6,y+6,2,9,'#f4834d')
}
function inscription(frame,f,t){
  const turn=ease(f,199,227),push=ease(f,199,224),tip=ease(f,269,274);
  const x=R(203+5*push),y=R(91-9*push+7*tip),angle=.39*(1-turn)+.105*tip,z=.84+.16*push;
  room(c,frame,{stage:true,view:'detail'});
  book(c,frame,{stage:true,plane:[47-21*push,97,349,-74,172,145,0],unit:3,turn:1});
  drawCharacter(c,{part:'shirt',x:-83,y:139,s:6,t});
  drawCharacter(c,{part:'head',x:-56-R(push*13),y:52+R(4*tip),s:6,t,look:.94,down:tip,emotion:f<220?'wow':'focus',blink:blink(f,232)});
  // Below the point the paper is still empty. Its cool shadow is displaced.
  oval(x+48,y+52+R(9*tip),38,3,'#47447825');oval(x+56,y+53+R(9*tip),24,2,'#47447817');
  c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z);
  bar(-105,131,-31,75,68,edge);bar(-105,131,-31,75,61,F);bar(-105,124,-31,68,48,G);bar(-105,111,-31,55,17,H);
  r(-72,44,68,54,edge);r(-69,48,61,45,F);r(-67,48,55,32,G);r(-67,48,53,6,H);
  r(-48,2,73,60,lip);r(-40,43,58,28,lip);r(-45,7,68,51,cheek);r(-37,39,51,28,cheek);r(-43,7,61,45,skin);r(-40,43,48,16,skin);
  knuckle(-24,-33,26,58);knuckle(-2,-30,25,60);knuckle(17,-22,20,52);
  c.restore();
  brush(c,frame,{stage:true,x,y,angle,scale:z,face:turn,letter:(g,index,u,v,color)=>drawCharacter(g,{part:'glyph',index,x:u,y:v,s:1,color})});
  c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z);
  for(let j=2;j>=0;j--){let xx=R(12-5*j),yy=10+13*j;r(xx,yy,25,16,lip);r(xx+2,yy+2,20,12,cheek);r(xx+1,yy+1,18,10,skin);r(xx+4,yy+1,13,5,sun);r(xx+7,yy+1,9,2,light)}
  const slide=R(18*ease(f,201,221));
  at(slide-18,0,()=>{
    r(-23,-5,29,39,lip);r(-18,-10,19,6,lip);r(-28,13,31,30,lip);r(-30,24,28,22,lip);r(-21,-3,24,37,cheek);r(-16,-8,16,7,skin);r(-21,-3,21,32,skin);r(-26,14,24,26,skin);r(-29,25,21,20,skin);r(-18,-5,17,16,sun);r(-20,-2,17,10,light);r(-17,-3,13,2,'#fffadb');r(-21,12,7,4,sun);r(-25,19,7,4,sun);r(-17,26,15,2,'#eb8051');r(-13,30,8,2,'#eb8051')
  });c.restore()
}
export async function mount(root,context){
  surface=root.ownerDocument.createElement('canvas');surface.width=1280;surface.height=720;surface.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';root.appendChild(surface);c=surface.getContext('2d')
}
export async function renderAt(context){
  const f=Math.min(274,Math.max(0,context.local_frame)),frame={...context,local_frame:f};
  c.reset();c.imageSmoothingEnabled=false;c.scale(4,4);c.lineJoin='bevel';r(0,0,320,180,'#43263c');
  if(f<85)arrival(frame,f,f/24);else if(f<199)deskAction(frame,f,f/24);else inscription(frame,f,f/24)
}
export async function dispose(){if(surface){surface.remove();surface.width=surface.height=0}surface=null;c=null}
