// Tool space runs from the hanging cap towards the ink point. Two pixel densities.
export function draw(ctx,frame,options={}) {
  const c=ctx,o=options,R=Math.round; c.save();if(!o.stage)c.scale(4,4);
  c.translate(o.x??208,o.y??86);c.rotate(o.angle||0);let s=o.scale||1;c.scale(s,s);
  const D='#301c30',red='#85382d',bronze='#c66b30',gold='#ffb848',hi='#fff0a0';
  function r(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
  if(o.small){
    r(-3,-44,6,57,D);r(-2,-42,4,54,red);r(-1,-40,3,51,'#dc7e32');r(1,-38,1,48,gold);
    r(-3,-43,6,5,D);r(-2,-44,4,1,D);r(-2,-42,4,2,'#52beb1');r(-3,-38,6,1,hi);
    for(let y of [-34,-7,6]){r(-3,y,6,2,red);r(-3,y+1,6,1,gold)}
    if(o.face>0)for(let j=0;j<4;j++){r(-1,-29+5*j,2,3,red);r(0,-28+5*j,2,1,D)}
    r(-3,8,6,8,D);r(-2,9,4,3,'#346976');r(1,9,1,6,'#7ccfc7');r(-3,12,6,1,gold);r(-2,16,4,3,'#db9757');r(-3,18,6,5,D);r(-2,22,4,3,D);r(-1,25,2,2,D);r(0,26,1,2,D);r(1,19,1,4,o.wet?'#648fa3':'#815561');r(1,19,1,1,hi);
  } else {
    let turn=o.face??0;
    r(-148,-12,193,24,D);r(-145,-15,185,30,D);r(-144,-13,181,26,red);r(-141,-12,177,23,bronze);r(-136,-12,172,21,'#e8943c');r(-136,-11,172,18,'#f4af51');r(-135,-10,170,14,'#ffc561');
    r(-128,9,152,1,'#ffbf56');r(-129,12,162,1,'#ad5029');r(-146,-11,9,22,'#26334a');r(-147,-8,4,15,'#397d80');r(-145,-9,4,6,'#77dbbc');r(-143,-9,2,3,hi);
    for(let x of [-137,-132,-20,22]){r(x,-14,4,28,red);r(x,-13,2,24,bronze);r(x,-11,2,17,gold);r(x,-10,2,6,hi);r(x-1,11,5,1,'#733137')}
    for(let i=0;i<29;i++){let x=-125+(i*47)%138,y=-10+(i*13)%22;r(x,y,2+i%7,1,i%2?'#ffda7e':'#e7963d')}
    // Reveal is tied to the rotating facet. The final gold edge sits beyond all 22 glyph rows.
    let edge=R(12-24*turn);r(-128,edge,106,1,hi);r(-83,edge-1,41,1,'#fff9c4');r(-126,-12,17,1,'#ffdd7c');
    c.save();c.beginPath();c.rect(-127,-11,106,23);c.clip();
    if(o.letter)for(let j=0;j<4;j++){let u=-125+26*j,v=edge+1;o.letter(c,j,u,v+1,'#ffe290');o.letter(c,j,u,v,'#46202c')}
    c.restore();
    r(27,-15,21,30,D);r(30,-13,15,25,'#234054');r(32,-12,12,20,'#387079');r(33,-10,10,6,'#5bc6b6');r(33,-10,9,2,'#bbf3d2');r(32,8,13,2,'#386772');
    for(let x of [28,44]){r(x,-14,3,28,bronze);r(x,-11,3,19,gold);r(x,-10,3,4,hi)}
    // Root hairs and the tapered wet tuft, with one cool reflected band.
    for(let i=0;i<44;i++){let h=R(i<10?12+i*.22:14*(1-(i-10)/34)**1.35),b=R(7*(i/44)**2);
      r(48+i,b-h,1,2*h+1,D);if(h>2)r(48+i,b-h+2,1,2*h-3,i<6+(i%3)?'#c47b4d':'#211d33');if(i>4&&i<31)r(48+i,b-h+2,1,R(h*.35),'#3e3b57');if(i>10&&i<25)r(48+i,b-h+2,1,2,'#617492')
    }
    r(53,-10,3,4,'#ecba73');r(48,-5,7,2,'#ffdb89');r(59,-10,5,2,'#b9d6d4');r(63,-8,3,1,'#fff5c2');r(66,8,5,1,'#464760');r(74,-2,3,1,'#83869a')
  }
  c.restore()
}
