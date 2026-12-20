if(t<.92){
  hoverPage(13.08+t)
}else if(t<3.50){
  const skew=e(1.03,1.37), f=clamp((t-2.625)/.21),g=clamp((t-2.85)/.203);
  const pulses=[1.32,1.52,1.76,1.96,2.24,2.40,2.68,2.88,3.08].map(tm=>arc(tm-.08,tm+.20));
  sheetThird(c,b,tile,desk,label,skew,12*arc(1.03,1.37),[f,g],pulses);
  for(let j=0;j<3;j++){
    let a=[1.76,2.24,2.68][j],u=e(a,a+.35);
    b(86+j*62,89,56*u,2,['#fe9448','#e2692d','#ca4146'][j]);
    if(j===2)for(let k=0;k<7;k++)pop(207+k*10,48-7*S(k*4),5*arc(3.04+k*.02,3.3+k*.03),'#ff9b2d')
  }
  const approach=e(2.31,2.63),exit=e(3.053,3.24);
  let ax=223+(f<.5?-6:7)+S(f*P*8)*5,ay=57+25*((f*2)%1);
  if(t>=2.835){ax=254+9*S(g*P*6)*(1-g);ay=57+25*g}
  const tx=mix(251,ax,approach)+68*exit,ty=mix(30,ay,approach)-87*exit;
  if(t<2.68){b(tx-6,70-10*approach,13,3,'#74324244');b(tx-4,71-10*approach,9,1,'#68303f66')}
  pen(tx,ty,6*arc(3.05,3.21));
  const hop=arc(.95,1.5)+arc(1.75,2.21)+arc(2.34,2.69);
  const px=217-98*e(.95,1.69)+64*e(1.72,2.34)+52*e(2.36,3.13);
  b(px-17,154,36,3,'#c3896f55');
  comma(px,132-15*hop,1.14,t>3.02?'alarm':'look',t>3.02?2:1,1)
}else if(t<9.2){
  hotSun(c,t);
  if(t>=4.32&&t<5.71){
    const inOut=e(4.32,4.66)-e(5.35,5.71);
    const yy=252-125*inOut;
    shirt(50,yy+34,2.1);heroHead(c,49,yy,2.2,1,-1,arc(5.18,5.29),'wow',t,voice);
    comma(266,yy+3-8*arc(4.54,5.3),1.45,'alarm',2,-1)
  }
}else{
  towelPair(c,t,b,tile,arm,shirt,heroHead,comma,room,water,desk,voice)
}
