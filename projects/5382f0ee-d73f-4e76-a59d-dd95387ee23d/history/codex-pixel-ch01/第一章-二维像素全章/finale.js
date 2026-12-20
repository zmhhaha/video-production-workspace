function endRoom(pan){
  c.save();c.translate(R(-86+pan),-6);c.scale(1.73,1.73);room(c,t+14,0);c.restore();
  b(0,0,320,180,'#42274640');
  for(let j=0;j<14;j++){
    const x=R(158+((j*61+8*t)%163)), y=R(130-((j*47+6*t)%120));
    b(x,y,1+(j%2),1+(j%2),S(j+5*t)>.2?'#fff7bd':'#ffe77867');
  }
}
function finalPage(x,y,g,z){
  c.save();c.translate(R(x),R(y));c.scale(z,z);
  tile(-9,-9,14*g+20,4*g+21,'#277a79','#aedfb4','#154e59');
  tile(-6,-8,14*g+13,4*g+15,'#e9a460','#fffebc','#c28762');
  b(-5,-7,14*g+11,4*g+11,paper);
  b(-6,-7,14*g+12,3,'#fffce6');
  for(let j=0;j<=14;j++)b(g*j,0,1,4*g,line);
  for(let j=0;j<=4;j++)b(0,g*j,14*g+1,1,line);
  for(let j=0;j<4;j++){
    b(-9,j*g+1,7,3,ink);b(-9,j*g,6,2,'#75abb4');b(-8,j*g,3,1,light);
  }
  for(let j=0;j<4*g;j++)b(8*g-.65*j,j,4*g,1,'#fffbd141');
  const hue='#513645';
  textLine('今天非常热',0,0,g,'#965245');
  b(0,g*.57,5*g,1,red);
  textLine('啪嗒一声，',0,g,g,hue);
  textLine('滴在了鞋尖上。',0,2*g,g,hue);
  c.restore();
}
function finalSleeve(x,y,wristX,wristY,d){
  const midX=R((x+wristX)*.5-10),midY=R((y+wristY)*.5+13);
  for(const [w,col,dy] of [[d+4,ink,0],[d,honey,0],[d-5,gold,-2],[4,light,3-d/2]]){
    stick(x,y+dy,midX,midY+dy,w,col);stick(midX,midY+dy,wristX,wristY+dy,w,col);
  }
  tile(wristX-12,wristY-8,24,17,gold,light,honey);
  for(let j=-1;j<=1;j++)b(wristX-1+j*5,wristY-5,2,9,honey);
}
function endMeet(u,v,w,up,open,smile){
  endRoom(-10+up*7);
  const lift=R(13*up),x=R(90-6*up+2*v),y=R(63+3*S(u*5)+5*v-4*up);
  const handX=R(172+4*up),handY=R(116-lift+S(u*5));
  shirt(x-4,y+31,2.09);
  arm(x+27,y+47,handX-15,handY-2,18);
  heroHead(c,x,y,2.08,.08+.94*up+.48*v,.24+.47*v-.74*up,open,smile?'happy':'focus',t,voice);
  desk(-4,121,330,69);
  const ax=58+8*w, ay=120-13*w;
  finalPage(ax,ay,11+w,1);
  finalSleeve(x-30,y+48,ax-14,ay+8,16);
  tile(ax-21,ay-5,18,17,skin,pink,tone);
  for(let j=0;j<3;j++)tile(ax-9,ay-7+j*6,14-j,7,skin,pink,tone);
  heldBrush(handX,handY,.88,0);
  const cx=R(251-11*w+5*S(u*4)),cy=R(80+6*S(u*6)+12*w-14*up);
  comma(cx,cy,1.48+.14*w,smile?'normal':'alarm',w>.6?-1:0,-1);
  if(up>.7)pop(handX+6,handY-61,R(3+2*S(u*7)));
}
