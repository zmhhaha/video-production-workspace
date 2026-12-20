if(t<6.46){
  const inView=e(0,.38), mop=e(.51,.89)-e(1.56,1.93), swipe=e(.91,1.52);
  const see=e(2.28,2.68)-e(3.2,3.64),listen=e(3.29,3.72)-e(4.93,5.32);
  const one=e(5.02,5.38), point=e(6.0,6.49);
  const lean=arc(3.92,5.08), nod=arc(5.55,6.04);
  endRoom(12*inView);
  const x=R(102+9*inView-6*listen+6*point), y=R(67+34*(1-inView)+2*C(t*6)+6*listen+4*nod+9*point);
  shirt(x-4,y+40,2.59);
  const right=R(x+37+22*one+21*point),ry=R(154-61*one+57*point+4*S(t*5));
  arm(x+32,y+53,right,ry+1,20);
  const blink=Math.max(arc(.95,1.2),arc(2.15,2.35),arc(4.15,4.36),arc(5.56,5.72));
  heroHead(c,x,y,2.64,.98-.98*inView-.84*mop+.85*point,-.75*mop+.41*listen+point*.88,blink,(mop>.5||listen>.5)?'focus':'happy',t,voice);
  const tipX=R(x-56+mop*(39-17*swipe)+35*see+15*listen),tipY=R(y+73-(78+16*swipe)*mop-60*see-73*listen);
  const palmX=tipX-9,palmY=tipY+26;
  if(t<1.33) water(x-30-S(t*4)*2,y-2+t*6,.51*(1-swipe),0);
  finalSleeve(x-44,y+61,palmX-6,palmY+11,21);
  tile(palmX-12,palmY-10,27,25,skin,pink,tone);
  if(listen>.18){
    for(let i=0;i<3;i++)tile(palmX-12+8*i,palmY-22-5*i,10,29,skin,pink,tone);
    tile(palmX+4,palmY-6,18,10,skin,pink,tone);
    for(let j=0;j<2;j++){
      const u=arc(3.63+j*.45,4.49+j*.46),a=tipX-38-j*8,d=tipY+4;
      if(u>.2){stick(a,d,a-6*u,d-5*u,3,light);stick(a,d+8,a-6*u,d+13*u,3,light)}
    }
  }else{
    tile(tipX-6,tipY,11,31,skin,pink,tone);
    b(tipX-4,tipY+3,5,5,'#ffedb8');
    for(let j=0;j<2;j++)tile(palmX-12+8*j,palmY-13-j*5-(j+1)*4*mop,10,19+9*mop,skin,pink,tone);
    tile(palmX-5,palmY-1,19,11,skin,pink,tone);
  }
  if(t>1.18&&t<1.75)water(82-46*swipe,y-10+30*swipe,.53*arc(1.18,1.75),0);
  if(see>.5)pop(x-5,y+3,5*arc(2.7,3.17));
  if(one>.02){
    tile(right-3,ry-19+16*point,22,23,skin,pink,tone);
    const top=R(ry-12-30*one+42*point);
    tile(right,top,11,ry+16*point-top,skin,pink,tone);
    for(let k=0;k<2;k++)tile(right+10+k*6,ry-15+k*3+15*point,8,13,skin,pink,tone);
    tile(right+3,ry-7+15*point,17,10,skin,pink,tone);
    pop(right+5,top-8,6*arc(5.28,5.69));
  }
  desk(-4,150,330,37);stack(5,167,.95);
  finalPage(77,159,11,1);
  const z=R(245+6*C(t*5)+19*see),h=R(89+5*S(t*8)-11*one+10*point);
  comma(z,h,1.77+.14*lean,see>.5?'alarm':listen>.5?'normal':'joy',one>.5?-1:listen>.5?2:0,-1);
}else if(t<9.53){
  const slide=e(6.75,7.69),down=e(7.73,8.51),blank=e(8.48,9.13);
  desk(-4,-4,331,194);
  tile(12,8,296,176,'#176c70','#6adfba','#24465c');
  b(20,11,280,167,paper);
  b(28,22,259,1,red);
  for(let j=0;j<5;j++)tile(11,25+j*32,17,6,'#699baa','#b6f4ed',navy);
  const xx=41,yy=31,g=25;
  for(let k=0;k<=10;k++)b(xx+g*k,yy,1,126,line);
  for(let k=0;k<=5;k++)b(xx,yy+g*k,251,1,line);
  b(xx+1,yy+1,125,24,'#ffe38d');
  textLine('今天非常热',xx,yy,25);
  b(xx,yy+13,125,2,red);
  textLine('冰淇淋就顺着他的',xx,yy+25,25,'#4e3540');
  textLine('手指往下淌，啪嗒一声',xx,yy+50,25,'#4e3540');textLine('，',xx+245,yy+51,22,'#4e3540');
  textLine('滴在了鞋尖上。',xx,yy+75,25,'#4e3540');
  const fx=R(47+116*slide-112*down+115*blank),fy=R(59+100*down);
  b(xx+2,yy+102,247,23,'#ffe87b45');
  if(down>.8)pop(fx+12,fy-20,4*arc(8.48,9.42),'#f9a437');
  let cy=R(35+3*S(8*t)+103*down);
  comma(259+28*arc(7.8,8.5)+4*down,cy,.98+.19*blank,down>.4?'joy':'normal',-1,-1);
  tile(fx-27,fy+34,43,39,gold,light,honey);
  tile(fx-26,fy+23,44,30,skin,pink,tone);
  for(let j=0;j<2;j++)tile(fx-25+j*10,fy+17-5*j,12,22,skin,pink,tone);
  tile(fx-6,fy,14,38,skin,pink,tone);b(fx-3,fy+3,8,7,'#ffead1');
  tile(fx+6,fy+22,15,20,skin,pink,tone);
}else{
  endMeet(t-11.625,arc(9.8,10.35),e(9.67,10.42),0,arc(10.3,10.48),true);
}

