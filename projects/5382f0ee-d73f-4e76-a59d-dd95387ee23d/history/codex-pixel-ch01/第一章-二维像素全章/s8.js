if(t<1.64){
  towelPair(c,10.68+t,b,tile,arm,shirt,heroHead,comma,room,water,desk,0);
  if(t>.57&&t<1.22){
    const f=e(.57,1.22);
    for(let j=0;j<3;j++)pop(245-27*j+12*f,99+41*f-16*j,4*arc(.57+j*.07,1.13+j*.04))
  }
}else if(t<4.96){
  const approach=e(1.72,2.49),peek=arc(2.23,2.68),dash=e(2.71,3.045),smush=e(2.97,3.11)-e(3.39,3.65);
  const rebound=arc(3.38,3.93),away=e(3.48,4.06),returning=e(4.12,4.97);
  const xx=R(173+17*approach+45*dash-73*away-11*rebound-53*returning);
  const yy=R(107-27*approach-11*peek+12*dash-19*rebound+105*returning+2*S(t*9));
  const cam=e(1.69,2.61)*16;
  c.save();c.translate(R(-229-cam),-5);c.scale(1.78,1.78);room(c,t+12,0);c.restore();
  // Open pane beside them, framed by the sliding wooden sash.
  const sunX=R(164-cam);
  b(sunX-22,10,44,44,'#ffb329');b(sunX-20,12,40,39,'#ffdf2f');b(sunX-17,12,33,3,'#fff89a');
  for(let k of [-1,1]){
    b(sunX-2+9*k,24,4,5,'#6a3241');b(sunX-2+9*k,25,2,2,'#fff');
    b(sunX-3+9*k,20,6,2,'#ad4e37');b(sunX-4+13*k,31,7,4,'#ff8e38')
  }
  b(sunX-5,33,10,5,'#7e3737');b(sunX-2,36,4,6,'#eb6b63');
  water(sunX+15,25+6*e(1.69,3.81),.5,0);
  tile(269,1,11,156,'#af5c46','#ffbc64','#70394a');
  for(let j=0;j<4;j++){
    const k=j<2?0:1;
    stick(203+(j%2)*11+k*39,40+k*60,231+(j%2)*11+k*39,12+k*60,j%2?3:6,'#fbfff764')
  }
  tile(-4,151,329,32,'#ce7043','#fff6b6','#703242');b(0,153,320,5,'#ffc26d');
  const look=.99-.48*returning,lean=R(8*arc(2.35,3.69)),headY=86+19*returning+2*S(5*t);
  shirt(58+lean,headY+36,2.13);
  arm(29,headY+57,14,149,20);
  arm(94,headY+53,132,139,22);
  heroHead(c,54+lean,headY,2.38,look,.1+returning,arc(2.03,2.17)+arc(3.07,3.21),t<3.48?'wow':'focus',t,0);
  tile(116,140,31,17,skin,pink,tone);
  for(let j=0;j<3;j++)tile(118+j*9,139-j%2*3,11,11,skin,pink,tone);
  // Approaching the glass, squeezing flat, then peeling off with a bright ring.
  b(xx-25,153,50,3,'#92383a70');
  c.save();c.translate(xx,yy);c.scale(1+.30*smush-.08*rebound,1-.36*smush+.17*rebound);
  comma(0,0,1.67,smush>.3?'alarm':rebound>.4?'joy':'normal',returning>.3?-1:dash>.4?2:1,returning>.24?-1:1);
  if(smush>.15){
    b(-19,-13,11,4,'#fffef69f');
    b(15,5,8,4,'#ffddf7aa')
  }
  c.restore();
  if(t>3&&t<3.4){
    for(let j=0;j<8;j++){
      const a=P*j/4,u=e(3.02,3.35),w=12*(1-u);
      if(w>.8)stick(235+(40+10*u)*C(a),92+(24+10*u)*S(a),235+(40+w+10*u)*C(a),92+(24+w+10*u)*S(a),2,'#fffac4')
    }
  }
  if(t>3.36&&t<4.41){
    let m=arc(3.36,4.41);
    for(let j=0;j<7;j++)b(198+j*10,108+4*S(j*1.6),5,2*m,'#fff2c6aa')
  }
  desk(-10,184-39*returning,350,69);
  if(returning>.1){tile(24,187-35*returning,205,49,'#409985',light,navy);b(29,189-35*returning,195,42,paper)}
}else{
  const hop1=arc(5.16,5.54),hop2=arc(5.55,5.92),hop3=arc(5.96,6.31),end=arc(6.34,6.73);
  const px=R(46+68*e(5.16,5.54)+62*e(5.55,5.92)+62*e(5.96,6.31)+39*e(6.34,6.73)-75*e(6.9,7.58)+36*e(7.87,8.67));
  const search=e(6.91,7.52),pause=arc(7.59,8.36);
  const py=R(130-16*(hop1+hop2+hop3+end)-10*arc(6.87,7.56)+13*search-9*pause+3*S(t*8));
  const hits=[0,0,arc(5.34,5.71),arc(5.34,5.71),arc(5.68,6.06),arc(5.68,6.06),arc(6.06,6.46),arc(6.06,6.46),arc(6.46,6.88)];
  sheetThird(c,b,tile,desk,label,1,0,[1,1],hits);
  for(let j=0;j<3;j++){
    let a=[5.34,5.68,6.06][j],u=e(a,a+.21);
    b(86+j*62,87,56*u,2,['#fe9448','#e2692d','#ca4146'][j]);
    if(t>a&&t<a+.35)pop(116+j*62,40,6*arc(a,a+.35),'#fff8aa')
  }
  // No answers have appeared on the next line.
  if(t>6.83){
    let path=e(6.83,7.86);
    b(22,88,278,26,'#fff7bd5e');
    for(let j=0;j<3;j++)b(281-248*path+j*6,109,3,3,'#c45147')
  }
  b(px-17,170,35,3,'#9f575433');
  c.save();c.translate(px,py);c.rotate(-.23*arc(6.87,7.56)+.23*e(8.61,9.11));
  comma(0,0,1.28,search>.7?'alarm':'normal',t<6.85?1:t<8.46?-1:2,t<6.66?1:-1);c.restore();
  if(t>7.53){
    const u=e(7.53,8.38),q=arc(8.35,9.46);
    const x=R(41+6*q),y=R(205-103*u+3*S(t*4));
    c.save();c.translate(x,y);c.scale(.73,-.73);
    tile(79,-137,70,115,gold,light,honey);b(90,-136,8,96,'#ffd86a');
    pen(0,0,0);c.restore();
    if(u>.94){b(x-8,112,18,2,'#87344844');pop(x+9,104,3*q,'#ffb12e')}
  }
}
