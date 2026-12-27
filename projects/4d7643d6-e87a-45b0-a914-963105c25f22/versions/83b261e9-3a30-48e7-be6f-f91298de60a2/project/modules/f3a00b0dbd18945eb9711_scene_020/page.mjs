import {key,gate,pixels} from './pixel.mjs';
import {writing} from './writing.mjs';

function poly(c,points,color){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();
  if(color){c.fillStyle=color;c.fill()}else c.clip();
}
// Every slice uses the same paper coordinates, including the already dry words.
export function leaf(c,f,print){
  const alpha=gate(f,15,87),detail=gate(f,149,192);
  const angle=key(f,[[0,0],[97,0],[104,.48],[115,1.51],[121,1.35],[125,1.4],[135,0]])[0];
  function front(){
    print();
    if(alpha>0){
      c.save();poly(c,[[134,139],[277,139],[289,173],[112.7,173]]);
      c.globalAlpha=alpha*(.5-.1*detail);c.fillStyle='#e5fcff';c.fillRect(110,139,180,35);
      c.globalAlpha=alpha*.32;
      poly(c,[[194,139],[227,139],[182,174],[149,174]],'#ffffff');
      poly(c,[[232,139],[241,139],[196,174],[187,174]],'#ffffff');
      c.restore();
    }
    writing(c,detail);
  }
  if(!angle){front();return}
  // q = x + 2 y - 562.  q <= 0 stays in contact with the table.
  const top=q=>{const v=(q+7)/2.37;return [277+.37*v,139+v]};
  const low=q=>[214+q,174];
  const shadow=angle/1.5;
  c.save();c.globalAlpha=.24+.1*shadow;
  poly(c,[[210,176],[277,141],[291-22*shadow,170],[288-26*shadow,176]],'#813436');
  c.restore();
  c.save();poly(c,[[94,135],[292,135],[206,178],[94,178]]);front();c.restore();
  const {line}=pixels(c);
  let ox=0,oy=0;
  const stops=[0,10,20,31,45,60,75.29];
  for(let i=0;i<stops.length-1;i++){
    const u=stops[i],v=stops[i+1],a=angle*[.14,.47,.73,.96,1.16,1.36][i];
    const dx=.43*(Math.cos(a)-1),dy=.285*(Math.cos(a)-1)-.57*Math.sin(a);
    const endX=ox+(v-u)*dx,endY=oy+(v-u)*dy;
    const pos=([x,y],last)=>[x+(last?endX:ox),y+(last?endY:oy)];
    const A=pos(top(u)),B=pos(top(v),true),C=pos(low(v),true),D=pos(low(u));
    if(1+dx+2*dy>0){
      c.save();poly(c,[A,B,C,D],'#fff5cf');poly(c,[A,B,C,D]);
      c.transform(1+dx,dy,2*dx,1+2*dy,ox-dx*(562+u),oy-dy*(562+u));
      front();c.restore();
    }else {
      poly(c,[A,B,C,D],['#a6cbce','#abcfde','#c4e6ec','#e4f5ed','#fffbdc','#fff6ba'][i]);
      line(...A,...D,1,i===2?'#abd4dd':'#ebf8df');
    }
    line(...A,...B,1,'#845347');line(...D,...C,1,'#8f5947');
    line(D[0],D[1]-1,C[0],C[1]-1,1,'#fffcd6');
    ox=endX;oy=endY;
  }
}
