import {createComposition} from '../../assets/film_composition.mjs';
import {draw as school} from './art/school.mjs';
import {pixels,R} from './poses.mjs';
import {dampCorner} from './zinc.mjs';
import {clay} from './track.mjs';
import {contacts,absorb} from './soak.mjs';
import {shower} from './rain.mjs';

let stage,screen;
// The same shadow on the oval, exposed below the outside turn at lower left.
function shadeTrack(c){
  const {r}=pixels(c),x=223,y=68;
  for(let j=48;j<84;j++){
    const d=(j-y)/16;if(Math.abs(d)>=1)continue;
    const w=42*Math.sqrt(1-d*d),a=R(x-w),b=Math.min(258,R(x+w));
    if(a>=b)continue;
    function strip(l,h,col){
      const start=Math.max(l,184),end=Math.min(b,h);if(start>=end)return;
      if(j<65&&end>219&&start<221){if(start<219)r(start,j,219-start,1,col);if(end>221)r(221,j,end-start,1,col)}
      else r(start,j,end-start,1,col);
    }
    strip(a-4,a,'#2559bb2e');strip(a,a+5,'#1859bb46');strip(a+5,b,'#173aaa5c');
  }
  r(205,71,1,4,'#f4eddfbc');r(203,71,6,1,'#fff7e6bd');
}
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  const canvas=root.ownerDocument.createElement('canvas');
  canvas.width=1280;canvas.height=720;
  canvas.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
  stage.layer('film').appendChild(canvas);
  stage.own(()=>{canvas.remove();canvas.width=canvas.height=0});
  screen=canvas.getContext('2d',{alpha:false});
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(176,context.local_frame));
  const c=screen;
  c.reset();c.imageSmoothingEnabled=false;
  c.fillStyle='#93dfe8';c.fillRect(0,0,1280,720);
  c.save();c.scale(4,4);
  // Fixed final registration of follow_finger. Project the school behind the insert.
  c.save();c.translate(70,42);c.scale(44,44);c.translate(-175.5,-161.5);
  c.save();c.translate(-30,90);
  school(c,{...context,local_frame:context.start_frame+f-183},{unit:true});
  shadeTrack(c);c.restore();
  // Keep the twin-stud roof registered off to the left for the return to the window.
  dampCorner(c);c.restore();
  clay(c);
  const rain=contacts(f);
  absorb(c,rain);
  shower(c,rain);
  c.restore();
}
export async function dispose(){
  if(stage)await stage.dispose();
  screen=stage=null;
}
