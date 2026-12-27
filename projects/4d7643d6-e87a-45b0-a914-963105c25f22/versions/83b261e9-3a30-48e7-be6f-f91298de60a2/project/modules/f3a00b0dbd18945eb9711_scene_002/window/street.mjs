export function draw(ctx,frame,options={}) {
  const c=ctx,R=Math.round; c.save();if(!options.unit)c.scale(4,4);
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),w,h)}
  r(0,84,320,96,'#477a7d');
  for(let j=0;j<36;j++){
    const d=R(7+1.48*j);r(191-d,83+j,2*d,1,'#ffdfaa');r(193-d,83+j,2*d-4,1,j<8?'#edc18d':'#e6b37c');
    r(197-.54*j,83+j,2+R(j*.4),1,'#f6c992');
  }
  // Nearest cross street catches the glare off the pale dust.
  r(85,97,220,18,'#f2c28e');r(122,99,170,1,'#ffe4a4');r(173,96,41,4,'#f2c28e');
  for(let j=0;j<9;j++){
    for(let i=-4;i<=4;i++)r(189+i*(7+j*.18),98+j,4+R(j*.16),1,'#fffad6');
  }
  for(const [x,y,w] of [[180,92,6],[184,93,2],[197,88,4],[203,90,1],[160,108,15],[213,109,20],[183,96,9]])r(x,y,w,1,'#ffde9e');
  function awning(x,y,w,h,k){
    const a=k?'#54b987':'#3da8aa',b=k?'#a1e079':'#82ddd0';
    r(x+2,y+h,w-4,10,'#29636f');r(x+3,y+h,2,12,'#654459');r(x+w-5,y+h,2,12,'#694e53');
    r(x,y+h+7,w,4,'#aa7353');r(x+1,y+h+7,w-2,1,'#ffe4a1');
    for(let i=0;i<w-11;i+=5){r(x+6+i,y+h+5,4,2,i%2?'#ee8150':'#f1bb56');r(x+6+i,y+h+4,2,1,'#ffe583')}
    for(let j=0;j<h;j++){
      const dx=h-j;r(x+dx,y+j,w-2*dx,1,'#226784');
      for(let m=0;m<6;m++){const a0=R((w-2*dx-2)*m/6),a1=R((w-2*dx-2)*(m+1)/6);r(x+dx+1+a0,y+j,a1-a0,1,m%2===0?a:b)}
    }
    r(x+h,y,w-2*h,1,'#fff3bb');r(x,y+h, w,3,'#205670');
    for(let i=0;i<6;i++)r(x+1+i*(w-2)/6,y+h,R((w-2)/6)-1,2,i%2===0?'#237978':'#5fada0');
  }
  for(const side of [-1,1]){
    const at=(gap,w)=>side===1?191+gap:191-gap-w;
    awning(at(14,26),81,26,4,0);awning(at(24,38),86,38,6,1);awning(at(37,48),93,48,8,0);
    awning(at(61,58),103,58,9,1);
  }
  c.restore();
}
