if(t<.37){
  endMeet(t,0,1,e(.03,.38)*.6,arc(.1,.24),true);
}else if(t<2.1){
  hotSun(c,7.88+1.34*(t-.37)/1.73);
}else if(t<5.4){
  const idea=e(2.27,2.76),turn=e(2.48,3.12),lift=e(3.46,4.14),note=arc(4.16,4.77);
  const close=e(3.34,4.18),back=arc(4.9,5.52), lean=e(4.29,5.4);
  c.save();const z=1+.34*close;
  c.translate(R(-160*(z-1)),R(-63*(z-1)));c.scale(z,z);
  endRoom(-2-8*close);
  const x=R(91+11*idea-9*lift+3*note),y=R(66+1.6*S(6*t)-6*idea+3*turn+4*lean);
  const px=R(172+13*lift+6*lean+2*back),py=R(116-30*lift-4*note+17*lean);
  shirt(x-4,y+31,2.1);
  arm(x+21,y+46,px-14,py-7,16);
  heroHead(c,x,y,2.08,1,-.91+1.59*turn-.5*lift+lean*.58,Math.max(arc(2.35,2.49),arc(3.36,3.50),arc(4.92,5.08)),t<2.4?'focus':t<2.79?'wow':'happy',t,voice);
  pop(x+34,y-34,7*arc(2.38,2.94));
  pop(x+44,y-24,3*arc(2.56,3.14));
  desk(-4,121,330,69);
  finalPage(66,107,12,1);
  finalSleeve(x-28,y+44,52,118,16);
  tile(45,103,18,17,skin,pink,tone);
  for(let j=0;j<3;j++)tile(56,100+j*6,14-j,7,skin,pink,tone);
  heldBrush(px,py,.88,0);
  for(let i=0;i<4;i++)textLine('落笔成真'[i],px-6,py-64+11*i,11,'#76312d');
  const yLight=py-66+44*e(3.68,4.56);
  pop(px+6,yLight,5*arc(3.62,4.66));
  pop(px-7,py-51,3*arc(3.90,4.31));
  const cy=R(91+S(t*6)*3-26*lift+18*lean),cx=R(244+4*C(t*6)-6*lift);
  comma(cx,cy,1.40,lift>.3?'alarm':'normal',lift>.7?2:-1,-1);
  c.restore();
}else{
  // The still sunlit window and the untouched paper share the last frame.
  const down=e(5.37,6.1), open=e(6.07,6.93), hesitate=arc(6.35,6.93),settle=e(6.86,7.3);
  c.save();c.translate(-184,-13);c.scale(1.6,1.6);room(c,t+23,0);c.restore();
  b(0,0,320,180,'#64345035');
  desk(-5,69,334,127);tile(10,79,302,109,'#297876','#9ce0d5','#173e5e');
  b(15,84,288,104,'#ca774a');b(19,81,284,100,paper);b(19,81,284,3,'#ffffda');
  for(let j=0;j<3;j++)tile(14,99+34*j,14,6,'#3e7390','#b0e9e8',navy);
  const grid=26;
  for(let j=0;j<11;j++)b(32+j*grid,88,1,94,line);
  for(let j=0;j<4;j++)b(32,88+j*grid,261,1,line);
  textLine('滴在了鞋尖上。',31,87,26,'#503444');
  b(32,140,261,1,'#ec9a6a');
  // The thumb stays fixed. The index moves away two squares, leaving the empty row visible.
  const right=R(58+52*open),rise=R(8*e(5.58,5.91));
  const palmY=R(163-rise);
  tile(-12,palmY+6,64,31,gold,light,honey);
  tile(22,palmY-3,52,38,skin,pink,tone);
  const joint=R(57+34*open);
  bar(56,palmY+16,joint,palmY-4,18,skin);
  bar(joint,palmY-4,right+7,palmY-20,15,skin);
  for(let j=0;j<2;j++)tile(30+13*j,palmY,14,23,skin,pink,tone);
  tile(18,palmY-32,14,43,skin,pink,tone);
  tile(right,palmY-32,14,17,skin,pink,tone);
  stick(joint,palmY-4,right+7,palmY-19,12,skin);
  stick(joint-4,palmY-6,right+4,palmY-17,4,pink);
  for(let q of [18,right]){
    b(q+3,palmY-28,7,7,'#ffe1a9');
    b(q+3,palmY-19,7,2,'#f29d6d');
  }
  for(let j=0;j<3;j++){
    const mark=arc(5.79+.41*j,6.49+.41*j);
    if(mark>.1)pop(45+26*j,129,3.8*mark,'#ffad34');
  }
  const ax=R(55+18*open),ay=R(44-4*open+2*S(t*8));
  const arms=R(28+25*open+4*hesitate);
  for(const d of [-1,1]){
    const xx=ax+arms*d,yy=ay+R(7-11*open);
    stick(ax+13*d,ay+5,xx,yy,4,'#1b142e');
    b(xx-4,yy-3,8,7,'#1b142e');b(xx-3,yy-5,6,10,'#1b142e');
    b(xx-2,yy-2,3,2,'#8673b2');
  }
  comma(ax,ay,1.43,'alarm',3,1);
  const tipX=R(219-9*down+5*hesitate-5*settle),tipY=R(63+50*down-14*hesitate+7*settle);
  const width=R(10+6*down+4*settle);
  b(tipX-width,130,width*2,3,'#d6805668');b(tipX-width*.6,129,width*1.2,3,'#b7704f77');
  tile(tipX+103,tipY-61,121,42,gold,light,honey);
  pen(tipX,tipY,0);
  for(let j=0;j<11;j++){
    const k=(t*16+j*33)%62;
    b(97+((j*29)%129)-k*.33,67-k,2,2,'#ffef9f');
  }
  pop(tipX-10,tipY-5,4*arc(6.92,7.54));
}
