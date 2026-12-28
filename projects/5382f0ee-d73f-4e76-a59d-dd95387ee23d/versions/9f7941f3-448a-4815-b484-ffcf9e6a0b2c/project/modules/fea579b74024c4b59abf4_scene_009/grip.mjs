import {draw as brush} from './art/ink_brush.mjs';
import {drawCharacter} from '../../assets/art/project-cast-5382f0ee-d73f-4e76-a59d-dd95387ee23d/yiming/character.mjs';
// Keep the exact pose of cel 247 at the cut. The whole left grip leaves together.
export function withdraw(c,frame,p,q){
  const R=Math.round,sin=Math.sin,cos=Math.cos,PI=Math.PI;
  const edge='#392039',rust='#973b2c',F='#ed7826',G='#ffbb37',H='#fff095';
  const lip='#662438',cheek='#c25446',skin='#ffbb78',sun='#ffda92',light='#fff4c1';
  function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
  function at(x,y,fn,z=1,angle=0){c.save();c.translate(R(x),R(y));if(angle)c.rotate(angle);c.scale(z,z);fn();c.restore()}
  function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
  function letter(g,index,x,y,color){drawCharacter(g,{part:'glyph',index,x,y,s:1,color})}
  function sleeve(a,e,w,size){
    const [x,y]=a,[u,v]=e,[p,q]=w,z=size/30;
    for(const [width,dy,col] of [[30,0,edge],[27,0,rust],[25,-1,F],[19,-3,'#fa9d24'],[10,-7,G],[3,-10,H]]){
      let h=R(dy*z),d=R(width*z);bar(x,y+h,u,v+h,d,col);bar(u,v+h,p,q+h,d-1,col)
    }
    at(u,v,()=>{r(-9,2,6,3,F);r(-6,5,8,3,F);r(-7,-10,6,2,H);r(6,8,5,2,rust)},z);
    at(p,q,()=>{r(-13,-14,25,28,edge);r(-11,-12,21,24,F);r(-10,-11,18,17,G);r(-10,-11,19,4,H);r(6,-8,2,15,'#ffdc57');for(let i=-7;i<=5;i+=5)r(i,6,2,5,rust)},z)
  }
  const x=236.9578125+228*p,y=133.996875-31*p*p,gap=17.25+10*p;
  for(let i=0;i<14;i++){const d=R(i*.19);r(x-.25*gap+i,y+gap-d-i*.09,1,2*d+1,'#47649d46')}
  const turn=2.05+.025*sin(25*.26),angle=PI-turn-.1+.09*p,z=.5963*(1-.1*q),along=.9256*(1-.1*q);
  const s=z*2.76,squeeze=.39;
  const px=-100*along*cos(angle)+7*z*sin(angle),py=-100*along*sin(angle)-7*z*cos(angle);
  c.save();c.translate(x,y);c.rotate(turn);
  sleeve([px-113*s,py+136*s],[px-90*s,py+36*s],[R(px-14*s),R(py+2*s)],27*s);
  at(px,py,()=>{
    r(-13,-9,23,20,lip);r(-9,-12,17,25,lip);r(-11,-7,20,17,cheek);r(-10,-9,17,15,skin);r(-9,-9,10,5,sun);
    for(let j=0;j<3;j++){let u=14-j-R(squeeze*2),v=-11+j*8;r(-1,v-1,u+2,9,lip);r(0,v,u,6,skin);r(3,v,u-4,4,sun);r(u-4,v,3,2,light)}
  },s);
  c.save();c.translate(px,py);c.rotate(angle);c.scale(along,z);
  brush(c,frame,{stage:true,x:8.5,y:0,scale:1,face:1,letter});c.restore();
  at(px,py,()=>{
    for(let j=2;j>=0;j--){let a=4-j,b=-9+j*7-R(squeeze);r(a,b,10,8,lip);r(a+1,b+1,8,5,cheek);r(a+1,b+1,7,4,skin);r(a+2,b+1,4,2,sun);r(a+3,b+1,3,1,light)}
    let t=R(-2+3*squeeze);r(t-7,-5,13,14,lip);r(t-4,-7,10,13,lip);r(t-5,-4,10,11,cheek);r(t-5,-4,10,8,skin);r(t-1,-5,5,6,sun);r(t,-4,3,2,light);r(t-8,0,7,6,skin);r(t-8,0,4,1,sun);r(t-5,6,4,1,cheek)
  },s);c.restore();
  at(-50-55*p,-54-45*p,()=>drawCharacter(c,{part:'shirt',x:0,y:0,s:3.55,t:(2498+frame.local_frame)/24}),1,.31)
}
