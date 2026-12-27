import {R} from './poses.mjs';
import {loose} from './comma.mjs';
import {closeFingers} from './boy.mjs';

// Use the attached canvas as a transparent work area, then put the field back.
// Shift each column of the wet hairs by its inherited sag before rotating the wrist.
export function rod(c,m,draw){
  const box=[65*4,90*4,150*4,80*4];
  const ground=c.getImageData(...box);
  c.clearRect(65,90,150,80);
  c.save();c.translate(163,121);c.scale(1.75,1.75);c.translate(-161,-121);draw();c.restore();
  const plane=c.getImageData(...box),ink=new Uint32Array(plane.data.buffer);
  for(let x=172;x<205;x++){
    const dy=R(19*Math.max(0,(x-173)/28)**1.6)*4;
    for(let y=55*4-1;y>=6*4;y--){
      const i=y*600+(x-65)*4;
      for(let n=0;n<4;n++)ink[i+n]=y-dy<24?0:ink[i+n-dy*600];
    }
  }
  c.putImageData(plane,box[0],box[1]);loose(c,m);closeFingers(c);
  const tile=new Uint32Array(c.getImageData(...box).data.buffer);c.putImageData(ground,box[0],box[1]);
  const rect=[240,0,700,720],dst=c.getImageData(...rect),field=new Uint32Array(dst.data.buffer);
  const A=Math.cos(m.angle),B=Math.sin(m.angle);
  for(let j=0;j<720;j++){
    const dy=j+.5-m.v*4;
    for(let i=0;i<700;i++){
      const dx=240+i+.5-m.u*4;
      const x=Math.floor(276+dx*A+dy*B),y=Math.floor(168+dy*A-dx*B);
      if(x<0||y<0||x>=600||y>=320)continue;
      // Tuck only the last few millimetres. The ferrule and the full grip stay solid.
      if(m.press&&x>448&&dy>4*(m.cy-m.v+7-2*m.press))continue;
      const col=tile[y*600+x];if((col>>>24)>98)field[j*700+i]=col|0xff000000;
    }
  }
  c.putImageData(dst,240,0);
}
