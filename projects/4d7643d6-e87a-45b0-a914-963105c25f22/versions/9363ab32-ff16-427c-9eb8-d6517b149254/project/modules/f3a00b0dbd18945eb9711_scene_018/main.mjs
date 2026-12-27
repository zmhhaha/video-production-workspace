import {createComposition} from '../../assets/film_composition.mjs';
import {draw as school} from './art/school.mjs';
import {eaves} from './eaves.mjs';
import {clay,soak} from './track.mjs';
import {pools} from './pools.mjs';
import {gate} from './tools.mjs';

let stage,screen,paint,town,track;
export async function mount(root,context){
  stage=createComposition(root,{layers:[{id:'film',order:0}]});
  function surface(w,h,show=false){
    const sheet=root.ownerDocument.createElement('canvas');
    sheet.width=w;sheet.height=h;
    if(show){
      sheet.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated';
      stage.layer('film').appendChild(sheet);
    }
    stage.own(()=>{sheet.remove();sheet.width=sheet.height=0});
    return sheet.getContext('2d',{alpha:false});
  }
  screen=surface(1280,720,true);paint=surface(464,270);town=surface(320,180);track=surface(464,270);
  track.save();track.translate(12,32);clay(track);soak(track);track.restore();
}
export async function renderAt(context){
  const f=Math.max(0,Math.min(241,context.local_frame)),g=context.start_frame+f;
  for(const c of [town,paint,screen]){c.reset();c.imageSmoothingEnabled=false}
  // Paint the original school on the mounted surface. Use this same field both for the skyline
  // around the zinc and for the inverted cloud bands in the mirrors of the track.
  school(screen,{...context,global_frame:g,local_frame:g-183});
  town.drawImage(screen.canvas,0,0,320,180);
  if(f<127){
    eaves(paint,town.canvas,f,g);
    screen.drawImage(paint.canvas,0,0,320,180,0,0,1280,720);
  }else{
    paint.drawImage(track.canvas,0,0);
    paint.save();paint.translate(12,32);pools(paint,town.canvas,f,g);paint.restore();
    // Hold the counting plate through the first splash. Open the field along the crossbar.
    const travel=gate(f,181,218),w=320+128*travel;
    screen.drawImage(paint.canvas,12-6*travel,32-23*travel,w,w*9/16,0,0,1280,720);
  }
}
export async function dispose(){
  if(stage)await stage.dispose();
  stage=screen=paint=town=track=null;
}
