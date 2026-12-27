import {createComposition} from '../../assets/film_composition.mjs';
import {draw as street} from './art/street.mjs';
import {gate, R, seed, pixels} from './pixel.mjs';
import {campus} from './outside.mjs';
import {market} from './market.mjs';
import {commuter} from './walk.mjs';
import {procession} from './swallows.mjs';

let stage,c;
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'crossing',order:0}]});
  const el=root.ownerDocument.createElement('canvas');
  el.width=1280;el.height=720;el.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('crossing').appendChild(el);
  stage.own(()=>{el.remove();el.width=el.height=0});
  c=el.getContext('2d',{alpha:false});
}

// The green market cloth reflected in strips of standing water beyond the ends of the paint.
function reflectedMarket(frame,amount){
  const {r}=pixels(c);
  c.save();c.globalAlpha=.28*amount;c.beginPath();
  for(let j=0;j<26;j++){
    if(j===4||j===7||j===16||j===22)continue;
    c.rect(0,170+j,102+R(21*seed(j+33)),1);
    if(j>9)c.rect(204+R(15*seed(j+98)),170+j,93,1);
  }
  c.clip();c.translate(154,302);c.scale(1.23,-1.08);c.translate(-191,0);
  street(c,frame,{unit:true});c.restore();
  c.save();c.globalAlpha=amount;
  for(let j=0;j<53;j++){
    const x=R(seed(j+65)*331),y=171+R(seed(228+j)*23);
    r(x,y,2+seed(j+25)*23,1,['#39759f55','#88d7e299','#dbfff58a'][j%3]);
  }
  r(86,180,21,1,'#bbefed');r(166,178,8,1,'#d9fffc');r(212,184,28,1,'#99dee3');
  c.restore();
}
function set(frame,push){
  const g=frame.global_frame;
  c.fillStyle='#97dfe9';c.fillRect(-100,-100,540,360);
  c.save();c.translate(146,48);c.scale(.68,.68);c.translate(-194,-92);
  c.beginPath();c.rect(-60,-19,425,111);c.clip();campus(c,frame,g,false);campus(c,frame,g,true);c.restore();
  market(c,g-4095);
  reflectedMarket(frame,push);
  c.save();c.fillStyle='#c3f3f2';c.globalAlpha=.26*push;c.fillRect(0,0,320,107);c.restore();
  commuter(c,g-4095);
}
function lens(f){
  const push=gate(f,2,51),follow=gate(f,107,140);
  const width=R(1280-448*push-32*follow),height=R(width*9/16);
  const left=R(216*push+108*follow),top=R(296*push+20*follow);
  return {push,width,height,left,top,shift:Math.max(0,top+height-720)};
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(140,context.local_frame)),g=context.start_frame+f;
  const frame={...context,global_frame:g,local_frame:f};
  const {push,width,height,left,top,shift}=lens(f);
  c.reset();c.imageSmoothingEnabled=false;
  c.save();c.setTransform(4,0,0,4,0,-shift);
  set(frame,push);procession(c,f);c.restore();
  // Copy only from the just reconstructed plate. This keeps the small squares on one raster through the push.
  if(width<1280)c.drawImage(c.canvas,left,top-shift,width,height,0,0,1280,720);
}
export async function dispose(){
  if(stage)await stage.dispose();stage=null;c=null;
}
