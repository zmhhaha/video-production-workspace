// Local longitudinal coordinate u increases from the sealed cap towards the point.
export function draw(ctx,frame,options={}) {
  const c=ctx, {x=148,y=125,angle=-.28,glyph,shine=0}=options;
  const a=Math.cos(angle),b=Math.sin(angle);c.save();if(!options.unit)c.scale(4,4);c.translate(x,y);
  // Inverse sample onto the same square grid at every tilt.
  for(let j=-42;j<=42;j++)for(let i=-42;i<=42;i++){
    const u=Math.round(a*i+b*j),v=Math.round(b*i-a*j),d=Math.abs(v);
    if(u< -40||u>34||d>5)continue;
    let col;
    if(u<18){
      if(d>4)continue;
      col=d===4?'#452035':v===-3?'#a34328':v===3?'#ffe589':'#ef9a40';
      if(u<=-35||u>=13){
        col=d===4||u===-40?'#2b1930':v===2?'#886072':'#493042';
        if((u===-35||u===14||u===16)&&d<4)col=v<0?'#dd7635':'#fff4a0';
      }else if(u< -9&&d<3)col=shine>.4?'#ffe58b':'#ffbd5f';
      else if(d<3&&(u===-9||u===10))col='#b95926';
    }else{
      const w=u<21?4:u<26?5:u<28?4:u<30?3:u<32?2:u<34?1:0;
      const k=v+(u>29?1:0);if(Math.abs(k)>w)continue;
      col=Math.abs(k)===w?'#26182c':k<=-2?'#39213b':k>=1?'#65415b':'#41253e';
      if(u<=20&&Math.abs(k)<w)col=k>0?'#e5b77d':'#9c6253';
      if(k===w-1&&u>21&&u<28)col='#96c8d2';
      if(k===1&&(u===24||u===25))col='#fff1c9';
    }
    c.fillStyle=col;c.fillRect(i,j,1,1);
  }
  c.rotate(angle-Math.PI/2);
  if(glyph){
    for(let i=0;i<4;i++){c.save();c.translate(-2.25,-33.5+6*i);c.scale(.25,.25);glyph(c,i);c.restore()}
  }
  if(shine>0&&shine<1){c.fillStyle='#fffeda';c.fillRect(3,-35+Math.round(shine*42),1,5);c.fillRect(2,-33+Math.round(shine*42),3,1)}
  c.restore();
}
