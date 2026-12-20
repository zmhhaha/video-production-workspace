function heroHead(c,x,y,s,look,down,blink,emotion,t,speech=-1) {
  const rnd=Math.round, hot=emotion==='pant', startle=emotion==='wow', intent=emotion==='focus', grin=emotion==='happy';
  const K='#261a29',D='#332438',M='#503242',L='#744047',A='#be6642',R='#ffa54d',G='#ffdb76',H='#fff8ba';
  const edge='#612735',skin='#ffbb78',light='#ffda92',pale='#ffe6ad',sh='#ee8254',deep='#bc5051';
  function r(x0,y0,w,h,col) {
    if(w<=0||h<=0) return;
    const X=rnd(x+(x0-20)*s),Y=rnd(y+(y0-18)*s);
    c.fillStyle=col;
    c.fillRect(X,Y,rnd(x+(x0+w-20)*s)-X,rnd(y+(y0+h-18)*s)-Y);
  }
  function blocks(color,coords) {
    for(let j=0;j<coords.length;j+=4) r(coords[j],coords[j+1],coords[j+2],coords[j+3],color);
  }
  const sw=rnd(1.2*Math.sin(t*6.7)+.5*Math.sin(t*19));
  blocks(K,[0,0,40,28,2,27,38,8,6,33,34,3]);
  blocks(D,[1,1,38,23,3,16,17,17]);
  blocks(M,[2,2,36,6,1,5,9,11]);blocks(L,[9,1,27,4,25,3,13,4]);blocks(A,[28,1,11,2,36,3,3,10]);
  blocks(edge,[6,13,33,22]);blocks(sh,[7,17,31,17]);blocks(skin,[13,19,25,14]);
  blocks(K,[11,0,21,3, 5,1,31,3, 2,3,36,5, 0,6,40,12, 0,16,14,12, 2,27,12,4, 6,30,9,3, 10,32,6,2, 11,1,4,5, 7,-3+sw,6,4, 5,-4+sw,5,3, 3,-2+sw,4,2, 10,-2+sw,6,5, 13,-1,5,4, 17,-3-sw,4,4, 20,-4-sw,5,2]);
  blocks(L,[7,-3+sw,3,1, 10,-2+sw,2,1, 12,-1+sw,2,1, 18,-2-sw,2,1, 21,-4-sw,3,1]);
  blocks(edge,[8,10,31,22, 10,31,28,3, 14,33,21,3, 35,19,5,9]);
  blocks(sh,[8,11,30,20,11,30,26,3,15,32,20,3]);
  blocks(skin,[12,12,25,19,14,28,22,4,17,32,17,2]);
  blocks(light,[17,13,21,15,20,25,17,6,23,31,11,2]);
  blocks(G,[37,10,1,20,36,30,1,2,35,32,1,1]);
  blocks(H,[37,13,1,6,38,20,1,7,37,26,1,3]);
  blocks(sh,[10,12,8,7,16,12,5,4,21,11,4,3,27,10,4,6,29,14,4,3,34,11,4,4]);
  blocks(deep,[9,16,3,10,12,14,2,8,14,15,2,2,17,13,3,2,20,12,3,1,27,10,1,4,32,13,3,2]);
  blocks(D,[1,7,38,6,3,5,34,5,6,2,29,7,11,1,21,6,1,13,12,13,3,21,7,7,5,28,5,3,9,25,3,5]);
  blocks(M,[2,7,3,10,4,5,8,8,7,3,27,5,12,2,19,6,18,1,13,3,9,8,5,4,16,6,12,4,25,5,9,6,32,5,6,4,35,9,4,4,28,9,4,3,2,21,4,4]);
  blocks(L,[5,6,6,4,8,4,10,4,14,2,12,3,22,1,8,5,26,2,7,6,31,3,4,6,35,6,3,4,21,7,4,2,12,7,2,3,4,11,3,4,1,12,2,2]);
  blocks(A,[7,6,5,1,9,4,5,2,15,3,8,2,25,2,6,3,28,5,4,2,32,3,3,3,35,6,3,4,37,10,2,3,32,9,2,2,20,5,2,1]);
  blocks(R,[19,1,12,1,23,2,5,1,29,2,5,2,34,3,3,3,36,6,3,2,37,8,2,4,35,6,1,3,32,4,1,2]);
  blocks(G,[26,1,5,1,32,2,3,1,35,3,2,2,37,5,1,3,38,7,1,2]);
  blocks(H,[30,1,2,1,34,2,2,1,36,3,1,1]);
  blocks(K,[2,17,4,3,4,16,4,2,6,14,3,2,8,14,4,8,10,19,3,4,11,12,3,7,14,11,4,5,17,10,5,4,21,9,4,3,25,9,2,4,26,12,4,2,29,12,3,4,31,10,3,3,34,11,3,3,37,12,2,3]);
  blocks(D,[8,11,4,7,10,15,2,5,13,9,4,5,16,10,4,2,17,11,1,2,23,8,3,2,26,10,4,3,28,12,3,2,30,14,1,1,32,10,2,2,35,11,2,2]);
  blocks(M,[13,11,2,3,9,14,2,3,26,9,2,3,29,10,2,3,34,10,2,2]);
  blocks(edge,[5,22,8,6,7,21,4,9,4,23,2,4]);
  blocks(sh,[6,23,7,5,8,22,3,7]);
  blocks(skin,[6,23,4,2,7,22,3,2,11,25,2,4,12,28,2,3]);
  blocks(deep,[7,25,2,2,9,24,2,3,9,27,1,1]);
  blocks('#fa845e',[12,26,8,3,14,25,5,1,34,26,4,2]);
  blocks('#ffab73',[12,26,2,1,17,28,3,1,15,29,2,1,33,27,1,1]);
  blocks('#ffe4aa',[14,26,1,1,16,26,1,1,36,26,1,1]);
  blocks(sh,[26,24,2,2,27,26,2,1]);
  r(28,24,1,2,pale);
  blocks(sh,[11,32,27,3,35,30,3,4]);blocks(skin,[14,32,23,2,33,29,4,4]);blocks(G,[37,29,1,5]);blocks(R,[38,27,1,8]);
  blocks(M,[1,2,6,5,2,16,3,6,4,26,3,4]);blocks(L,[5,2,5,2,10,1,6,3]);blocks(A,[33,2,4,2]);blocks(G,[36,1,3,2,38,2,1,5]);
  function eye(ex,wide) {
    const w=wide?8:6;
    const top=18-(startle?2:0)+(intent?1:0)+(hot?1:0);
    const end=25, height=Math.max(0,rnd((end-top)*(1-blink))), ey=end-height;
    const bY=(startle?12:grin?14:15)+(wide?0:1);
    const tilt=intent?1:hot?-1:0;
    r(ex,bY-(wide?tilt:0),wide?4:3,1,D);
    r(ex+(wide?4:3),bY+(wide?0:-tilt),wide?3:2,1,D);
    r(ex+1,bY+1,wide?5:4,1,edge);
    if(height<=1) {
      r(ex,23,w,1,K);
      r(ex+1,24,w-2,1,edge);
      return;
    }
    r(ex-1,ey+1,1,height-1,deep);
    r(ex,ey-1,w,2,K);
    r(ex,ey,w,height,'#fffcec');
    r(ex,ey,w,1,'#ffe4c7');
    const iw=wide?5:4, offset=rnd((w-iw)*(look+1)/2);
    const px=ex+offset,py=ey+(down>.45&&height>=5?1:0);
    const h=Math.max(1,end-py-(down<-.45&&height>=5?1:0));
    r(px,py,iw,h,'#2a1c2d');
    r(px+1,py+Math.max(0,h-2),iw-2,Math.min(2,h),'#9c4b39');
    if(h>3) {
      r(px+iw-2,py+1,2,2,'#ffffff');
      r(px+1,py+h-2,1,1,startle?'#fff49d':'#ffb457');
      if(startle) r(px+iw-3,py+2,1,1,'#ffea95');
    }
    r(ex+1,end,w-2,1,'#e4834e');
  }
  eye(15,true);eye(30,false);
  if(speech>=0){
    const open=rnd(4*speech);
    if(!open){
      if(grin){r(23,28,1,1,edge);r(24,29,5,1,edge);r(29,28,1,1,edge);}
      else if(hot){r(24,29,5,1,edge);r(23,30,1,1,edge);r(29,30,1,1,edge);}
      else r(24,29,5,1,edge);
    }else{
      const width=grin?8:startle?5:6, top=29-Math.floor(open/2), left=26-Math.floor(width/2);
      r(left,top,width,open+1,K);
      if(grin)r(left+1,top,width-2,1,'#fff8d8');
      if(open>=2)r(left+1,top+1,width-2,open-1,'#973944');
      if(open>=3)r(left+1,top+open-1,width-2,1,'#ff7880');
    }
  } else if(startle||hot){
    const w=startle?5:4,h=startle?5:3+rnd(Math.sin(t*15));
    const yy=29-rnd(h/2);
    r(24,yy,w,h,K);r(25,yy+1,w-2,h-1,'#96334a');
    r(25,yy+h-1,w-2,1,'#ff7771');r(25,yy+h,2,1,sh);
  } else if(grin) {
    blocks(edge,[22,27,9,3,23,30,7,1,24,31,5,1]);
    r(23,27,7,1,'#fff9d8');r(24,29,5,2,'#f96761');
  } else if(intent) {
    r(25,29,4,1,edge);r(26,30,2,1,'#ff9164');
  } else {
    r(23,28,1,1,edge);r(24,29,5,1,edge);r(29,28,1,1,edge);r(25,30,3,1,'#f49564');
  }
}

