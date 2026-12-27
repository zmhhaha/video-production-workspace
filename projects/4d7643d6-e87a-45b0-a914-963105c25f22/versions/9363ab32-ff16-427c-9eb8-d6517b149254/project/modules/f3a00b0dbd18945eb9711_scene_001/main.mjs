import {drawCharacter} from '/project/assets/art/project-cast-4d7643d6-e87a-45b0-a914-963105c25f22/yiming/character.mjs';
import {draw as study} from './art/study.mjs';
import {draw as paper} from './art/paper.mjs';
import {draw as brush} from './art/brush.mjs';

let canvas,c;
const R=Math.round,pi=Math.PI;
const sat=u=>Math.max(0,Math.min(1,u));
function ramp(t,a,b){const v=sat((t-a)/(b-a));return v*v*(3-2*v)}
function tween(a,b,k){return a+(b-a)*k}
function key(f,K){
  for(let i=1;i<K.length;i++){
    const a=K[i-1],b=K[i];if(b[0]<f)continue;
    const q=sat((f-a[0])/(b[0]-a[0]));
    return a.slice(1).map((x,j)=>tween(x,b[j+1],q));
  }
  return K[K.length-1].slice(1)
}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
// The close-up has a finer pixel pitch than the establishing shot. Scan-convert on the same square lattice throughout.
function face(col,pts){
  let a=180,b=0;
  for(const p of pts){a=Math.min(a,p[1]);b=Math.max(b,p[1])}
  c.fillStyle=col;
  for(let j=Math.max(0,R(a));j<Math.min(180,R(b));j++){
    const y=j+.5,X=[];
    for(let i=0;i<pts.length;i++){
      const p=pts[i],q=pts[(i+1)%pts.length];
      if((p[1]>y)!==(q[1]>y))X.push(R(p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1])));
    }
    X.sort((a,b)=>a-b);for(let i=1;i<X.length;i+=2)c.fillRect(X[i-1],j,X[i]-X[i-1],1);
  }
}
function region(map){return (col,...coords)=>{let v=[];for(let i=0;i<coords.length;i+=2)v.push(map(coords[i],coords[i+1]));face(col,v)}}
function line(a,b,col){
  const m=Math.max(Math.abs(R(b[0])-R(a[0])),Math.abs(R(b[1])-R(a[1])),1);
  for(let i=0;i<=m;i++)box(tween(a[0],b[0],i/m),tween(a[1],b[1],i/m),1,1,col);
}
function at(u,v){return [43+32*u-(5-.55*u)*v,105-2*u+31*v+.30*v*v]}
const cell=(n,x,y)=>at(n+x/32,y/32);
function table(frame){
  const f=frame.local_frame;
  c.save();c.translate(162,52);c.scale(4,4);c.translate(-161,-135);
  study(c,frame,{unit:true,part:'desk'});c.restore();
  const flat=region((x,y)=>[x,y]);
  flat('#bc462c55',0,0,160,0,38,108,0,108);
  flat('#fff49b7a',168,0,201,0,54,121,21,121);
  flat('#fff4ad66',205,0,212,0,65,121,58,121);
  flat('#ffe97a73',260,0,320,0,320,61,164,85);
  for(let i=0;i<118;i++){
    const x=(i*67+R(Math.sin(i*31)*21))%307,y=(i*13+i*i*7)%90;
    box(x,y,3+(i*47)%35,1,i%3===0?'#a7432628':'#fffaac55');
    if(i%5===0)box(x-8,y+1,9,1,'#c7532a4a');
  }
  c.save();c.translate(162,50);c.scale(3,3);c.translate(-161,-135);
  study(c,frame,{unit:true,part:'rest'});study(c,frame,{unit:true,part:'lip'});c.restore();
  for(let i=0;i<12;i++){
    const k=i*3.72+f*.077;if(Math.sin(k)<.06)continue;
    box(19+i*26+2*Math.sin(k*.6),8+i*37%53+2*Math.cos(k*.7),i%4===2?2:1,1,'#fff9ba');
  }
  // Enlarge the original stock, its shaded left edge and the shadow on the wood.
  c.save();c.translate(43,105);c.transform(4.85,-.30,1.75,6.65,0,0);c.translate(-139,-143);
  paper(c,frame,{unit:true});c.restore();
  // The hairlines on the wide prop were half-blocks. Re-rule the writing field at the insert's resolution.
  const onPage=region(at);
  onPage('#fff9de',-.39,-.52,20.2,-.52,20.2,6.15,-.39,6.15);
  onPage('#ffeabb',-.45,-.48,-.17,-.48,-.17,6.2,-.45,6.2);
  onPage('#ffedc13d',-.18,-.5,20,-.5,20,6,-.18,6);
  flat('#ffd39040',38,95,158,88,41,180,7,180,14,122);
  flat('#ffffec9a',168,92,258,85,130,180,49,180);
  flat('#fffef57a',264,90,285,89,154,180,134,180);
  flat('#ffe6b23d',320,100,320,180,218,180);
  for(let i=0;i<159;i++){
    const x=32+(i*43+R(9*Math.sin(10*i)))%293,y=100+(i*79+R(4*Math.cos(i*6)))%84;
    box(x,y,i%3+1,1,i%5===0?'#e59d6022':'#fffffc79');
  }
  line(at(0,-.23),at(20,-.23),'#db8566');line(at(0,-.20),at(20,-.20),'#f3ae80');
  for(let j=0;j<=6;j++){
    line(at(0,j),at(20,j),'#eb9f81');
    if(j<6)for(let i=0;i<=20;i++)line(at(i,j),at(i,j+1),'#eba184');
  }
}

// One time, contact in the 32-unit cell, loaded width. Subframe waypoints leave their marks even at the brisk spoken tempo.
const strokes=[
  [0,[24.96,3.7,7,2],[25,9,7.2,3.2],[25.88,25,5.9,3],[26,27,6.5,3.8]],
  [0,[26.1,15,7,4],[26.66,15.5,19,3.8],[27,15.3,26.6,3.4],[27.05,14.6,28,1.1]],
  [0,[27.38,18.3,12.8,1.7],[27.75,23.4,15.6,3.1],[28,25,18,3.8]],
  [1,[28.54,5.5,6,2],[28.65,8,6.7,3.5],[29.14,25,5,3.3],[29.26,25.8,6.2,3.2],[29.65,16.3,13,2.5]],
  [1,[29.76,14.5,12,2.9],[30,17,15,3.5],[30.36,18.1,20,3.7],[30.70,17.5,25,3.8],[30.91,15.4,27.5,4],[31,11,24.4,.9]],
  [2,[31.92,3.9,16.1,2.2],[32,6,16.6,4.2],[32.8,24,14.3,3.4],[33,27.5,15.1,4.5]],
  [3,[33.47,3,12.3,2.9],[33.69,11,11,2.8]],
  [3,[33.74,7.1,5.4,3.5],[34,7.3,14,3.2],[34.56,7.2,22,2.9]],
  [3,[34.65,3,24.3,3.3],[35,11.6,19.6,2.4]],
  [3,[35.06,14,6.4,3],[35.34,25.4,5.1,3],[35.46,25.4,5.8,3],[35.66,14.2,14.5,2.7],[36,27.4,13,3],[36.20,27,20,3.3],[36.37,25.8,25,3],[36.48,24.2,27.5,3.6],[36.51,20.6,25,1]],
  [3,[36.54,17.8,14.6,2.9],[36.63,14.6,19.6,2.9],[36.71,10.7,23,1]],
  [3,[36.74,23,14.6,2.9],[36.89,20,21.3,3],[37,14.5,27.5,1.5]],
  [4,[37.97,4.3,12.8,2.4],[38,9,13.1,3.9],[38.9,25,11.3,3.1],[39,27,11.8,4]],
  [4,[39.19,16,4,4.6],[39.76,15.7,11,4.2],[40,15,15.4,4.1],[40.37,13,20,3.8],[40.67,9.4,24,3.5],[41,3.2,28,.9]],
  [4,[41.16,16.5,13,2.7],[41.52,20,19.8,3.6],[41.86,24.8,25.1,4.6],[42,29.5,26.5,1.3]],
  [5,[42.97,3.2,5.7,2.1],[43,9,5.8,3.5],[43.44,27.3,4.9,3.1]],
  [5,[43.5,5.1,11,3],[44,5.4,27,2.7]],
  [5,[44.05,5.3,11.5,2.9],[44.55,26.7,10.1,2.8],[44.82,26.6,25.6,3.2],[44.9,25.8,27.2,3.1],[44.96,22.8,25.5,1]],
  [5,[45,15.9,6.6,3.1],[45.29,16,26,2.8]],
  [5,[45.31,8.7,15,1.7],[45.43,11.6,17,2.9]],
  [5,[45.45,8.7,21,1.7],[45.57,11.6,23,2.9]],
  [5,[45.6,19.3,14.6,1.7],[45.77,22.3,16.7,2.9]],
  [5,[45.8,19.1,20.5,1.7],[46,22.3,22.4,2.9]],
  [6,[46.96,15.8,5,3],[47,16,6.1,4.9],[47.48,16.25,11,4.2],[48,16.15,18.5,2.9]]
];
function dab(x,y,w,col){
  const a=Math.max(.6,w*.52),b=Math.max(.61,w*.50);
  for(let j=Math.ceil(y-b);j<=y+b;j++){
    const dx=a*Math.sqrt(Math.max(0,1-((j-y)/b)**2));
    const l=Math.ceil(x-dx),r=Math.floor(x+dx);if(r>=l)box(l,j,r-l+1,1,col);
  }
}
function writeTo(f){
  for(const [col,...path] of strokes){
    if(f<path[0][0])break;
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i];if(f<a[0])break;
      const q=sat((f-a[0])/(b[0]-a[0]));
      const len=Math.max(1,Math.ceil(3*q*Math.hypot(b[1]-a[1],b[2]-a[2])));
      for(let k=0;k<=len;k++){
        const z=q*k/len;
        const [x,y]=cell(col,tween(a[1],b[1],z),tween(a[2],b[2],z));
        const w=tween(a[3],b[3],z),age=f-tween(a[0],b[0],z);
        dab(x,y,w,age<2?'#21172e':age<5?'#301b32':'#392036');
        if(w>3.7&&k>1&&k<len-2&&age<3)box(x+.65,y-.8,1,1,'#59405a');
      }
    }
  }
}
function tip(f){
  if(f<25)return key(f,[[0,57,85],[3,56,82],[6,51,86],[10,46,102],[12,45,105],[15,46,104],[20,49,99],[22,49,101],[24,47,109]]);
  // Release to the right after contact. The destination for the next shot is cell(6,16,26).
  if(f>48)return cell(6,...key(f,[[49,22.2,20],[50,23.6,22.6],[51,22.8,23.5]]));
  for(const [n,...p] of strokes){
    if(f<=p[p.length-1][0])return cell(n,...key(f,p).slice(0,2));
  }
}
// Locate the actual last painted texel of the archived tapered bundle, including the hooked outer hair.
function nib(angle){
  const a=Math.cos(angle),b=Math.sin(angle);
  for(let j=36;j>=0;j--)for(let i=-36;i<=5;i++){
    const u=R(a*i+b*j),v=R(b*i-a*j);
    if(u>=30&&u<=34&&Math.abs(v+1)<=(u<32?2:u<34?1:0))return [i+.5,j+1];
  }
  return [-1,35];
}
function gripFromPoint(f){
  const [px,py]=tip(f);let mx=0,my=0;
  for(let i=-2;i<=2;i++){const [u,v]=tip(Math.max(0,Math.min(51,f+i)));const w=(3-Math.abs(i))/9;mx+=w*u;my+=w*v}
  const delta=key(f,[[0,1.65-pi/2],[6,.4],[12,.30],[20,.46],[25,.35],[33,.42],[42,.37],[46,.49],[47,.54],[48,.60],[49,.65],[51,.65]])[0];
  const angle=pi/2+delta+(f>=25&&f<=46?(mx-px)*.016:0);
  // Quantize foreshortening to whole output pixels at the quick reversals.
  const [i,j]=nib(angle),sy=f>=25&&f<=46?2+R((py-my)*.09)*.25:2;
  const x=R(px-i*2),y=R(py-j*sy)+1;
  const air=f<25?Math.max(0,111-py):f>48?3:0;
  return {x,y,px:R(px),py:R(py),angle,sy,air,pressure:ramp(f,6,12)*.5+.5*ramp(f,21,25)-.7*ramp(f,47,50)};
}
function cast(P){
  const {px,py,x,y,air}=P;
  const a=px-.92*air,b=py+.54*air;
  const q=region((x,y)=>[x,y]);
  q('#743b5118',a,b,a-18,b+3,x-58,y+36,x-91,y+35,x-107,y+18,x-48,y,a-9,b-8);
  q('#87434e21',a,b,a-13,b-1,a-26,b-9,a-23,b-17,a-13,b-12);
  if(air<2)q('#73374732',a,b+1,a-6,b,a-10,b-4,a-4,b-3);
}
const ink='#392039',honey='#ed7826',yellow='#ffbb37',sun='#fff095',rim='#a3f5e7';
const edge='#672537',peach='#ffbb78',gold='#ffda92',warm='#ed8155',cream='#fff4bb';
function sleeve(P){
  // The elbow stays above the field. The seam rolls around the wrist as the arm extends.
  const wx=P.x-27,wy=P.y-7,theta=.69-.22*sat(P.x/300);
  const a=Math.cos(theta),b=Math.sin(theta);
  const p=region((u,v)=>[wx+a*u-b*v,wy+b*u+a*v]);
  p(ink,-220,-39,-67,-30,-43,-29,-26,-25,-17,-27,-9,-21,-6,19,-22,24,-28,29,-49,28,-75,35,-220,37);
  p('#c34e27',-220,-36,-64,-27,-43,-26,-26,-22,-17,-24,-10,-19,-9,16,-24,22,-30,26,-51,25,-74,32,-220,34);
  p(honey,-220,-36,-65,-27,-43,-26,-26,-22,-17,-24,-9,-18,-16,15,-44,20,-67,25,-220,29);
  p(yellow,-220,-35,-70,-27,-40,-25,-17,-18,-12,3,-29,12,-52,10,-87,19,-220,21);
  p('#ffdb4c',-220,-33,-67,-26,-40,-24,-19,-18,-26,-8,-36,-9,-33,-4,-59,-7,-81,-2,-220,0);
  p(sun,-220,-35,-59,-27,-39,-24,-24,-20,-28,-17,-43,-21,-72,-22,-220,-28);
  p(rim,-220,-36,-55,-28,-37,-25,-32,-23,-71,-26,-220,-32);
  p('#dc5f22',-58,20,-31,12,-25,4,-28,15,-34,20);p(honey,-38,-2,-23,-13,-17,-11,-22,-5);
  p(ink,-23,-17,-18,-23,-2,-22,3,-16,3,19,-17,22,-21,16);
  p(honey,-20,-16,-17,-20,-3,-19,0,-15,1,16,-16,19,-19,15);
  p('#ffca40',-20,-16,-17,-20,-3,-19,0,-15,0,8,-17,11);
  for(let u=-16;u<=-5;u+=5)p('#f29022',u,-17,u+2,-17,u+3,14,u+1,16);
  p(sun,-20,-16,-17,-20,-3,-19,0,-15,-2,-12,-19,-11);p(rim,-18,-20,-4,-20,-3,-18,-18,-17);
}
function palm(P){
  const p=region((u,v)=>[P.x+u,P.y+v]);
  p(edge,-33,-2,-27,-18,-17,-19,-11,-23,4,-24,15,-19,21,-10,19,6,12,14,1,17,-12,15,-25,10);
  p(warm,-30,-2,-26,-16,-15,-17,-10,-21,4,-22,14,-17,19,-10,16,6,11,12,1,15,-12,13,-24,8);
  p(peach,-27,-5,-25,-14,-14,-16,-10,-21,4,-22,13,-17,17,-10,10,6,-4,11,-20,7);
  p(gold,-23,-10,-15,-15,-10,-21,4,-22,11,-17,5,-9,-10,-4);
  p(cream,-16,-15,-10,-21,4,-22,8,-19,-7,-19);
}
function fingers(P){
  const a=Math.cos(P.angle),b=Math.sin(P.angle);
  const over=region((v,u)=>[P.x+b*v+a*u,P.y-a*v+b*u]);
  function curl(u,r,shade){
    const start=-r+2-2*P.pressure;
    const p=(col,...v)=>over(col,...v.map((z,i)=>i%2?u+z:start+z));
    p(edge,0,-3,4,-6,18,-7,23,-4,23,3,19,7,5,7,0,4);
    p(warm,2,-2,5,-4,17,-5,21,-3,21,2,18,5,6,5,2,3);
    p(shade,2,-2,5,-4,17,-5,20,-3,19,0,15,2,4,2,2,1);
    p(gold,3,-2,5,-4,9,-4,10,0,7,2,4,1);
    p(cream,5,-4,9,-4,9,-2,4,-2);
  }
  curl(12,4,peach);curl(3,5,gold);curl(-6,4,gold);
  const p=region((x,y)=>[P.x+x+P.pressure,P.y+y]);
  p(edge,-28,-5,-22,-8,-15,-6,-7,-9,0,-8,4,-3,4,3,0,8,-10,12,-19,12,-26,7);
  p(warm,-26,-4,-22,-6,-14,-4,-7,-7,0,-6,2,-3,2,2,-1,6,-10,10,-18,10,-25,6);
  p(peach,-27,-6,-23,-11,-14,-6,-7,-7,0,-6,2,-3,2,1,-4,6,-16,8,-23,5);
  p(gold,-24,-7,-18,-10,-13,-6,-6,-7,0,-6,1,-3,-4,2,-14,4,-20,1);
  p('#ffc187',-10,-3,-6,-6,-1,-5,0,-1,-3,3,-8,3);
  p(cream,-10,-3,-6,-6,-1,-5,-1,-3,-6,-4,-9,-1);
}
function inscription(g,index){drawCharacter(g,{part:'glyph',index,x:0,y:0,s:1,color:'#592639'})}
export async function mount(root,context){
  canvas=root.ownerDocument.createElement('canvas');canvas.width=1280;canvas.height=720;
  canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';root.appendChild(canvas);
  c=canvas.getContext('2d',{alpha:false});
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(51,context.local_frame)),frame={...context,local_frame:f};
  c.reset();c.save();c.imageSmoothingEnabled=false;c.scale(4,4);
  const P=gripFromPoint(f);
  table(frame);cast(P);writeTo(f);
  sleeve(P);palm(P);
  c.save();c.translate(P.x,P.y);c.scale(2,P.sy);
  brush(c,frame,{unit:true,x:0,y:0,angle:P.angle,glyph:inscription,shine:ramp(f,3,20)});c.restore();
  fingers(P);
  // Near shoulder and bag strap in front of the desk, on the same side as the wider view.
  c.save();c.translate(0,109+R(2*ramp(f,25,50)));c.transform(1,-.22,.22,1,0,0);
  drawCharacter(c,{part:'shirt',x:-70,y:17,s:4,t:(f+129)/24});c.restore();
  c.restore();
}
export async function dispose(){
  if(canvas){canvas.remove();canvas.width=canvas.height=0}canvas=null;c=null;
}
