function egg(c,t){
  c.save();
  const S=Math.sin,C=Math.cos,R=Math.round,P=Math.PI;
  function r(x,y,w,h,k){
    if(w<.5||h<.5)return;
    c.fillStyle='#'+k;c.fillRect(R(x),R(y),R(w),R(h));
  }
  function e(a,b){const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
  function pulse(a,b,d){return e(a,b)-e(b,d)}
  function ov(x,y,a,b,k){
    b=R(b);
    for(let j=-b;j<b;j++){
      const w=R(a*Math.sqrt(1-((j+.5)/b)**2));
      r(x-w,y+j,w*2,1,k)
    }
  }
  function glint(x,y,k){
    const n=R(k);if(n<1)return;
    r(x-n,y,n*2+1,1,'fff894');r(x,y-n,1,n*2+1,'fff894');
    if(n>2)r(x-1,y-1,3,3,'fffee4');
    if(n>6){r(x-3,y-1,7,3,'fffee4');r(x-1,y-3,3,7,'fffee4')}
  }
  // Cast-iron rim with sunlit top lip and inset tread.
  ov(3,6,117,61,'673b4570');ov(1,5,115,59,'472f407f');
  ov(0,3,114,59,'29283a');ov(0,1,113,59,'474052');
  ov(0,-1,113,58,'776975');ov(0,-2,111,57,'ac9385');
  ov(0,-1,110,56,'57556a');ov(0,-2,108,54,'79818a');
  ov(0,-1,103,51,'3b394f');ov(0,0,101,49,'ac9384');
  ov(0,-1,99,48,'3d4056');
  for(let j=-5;j<=5;j++)for(let i=-7;i<=7;i++){
    const x=i*13,y=j*8-1;
    if((Math.abs(x)+5)**2/9801+(Math.abs(y)+3)**2/2304>1)continue;
    r(x-6,y-3,12,7,'212a42');r(x-6,y-3,11,6,'686577');
    r(x-5,y-2,9,4,(i+j)%2?'656779':'747380');
    r(x-6,y-3,11,1,'a8988c');r(x-6,y-2,1,4,'8e878a');r(x+4,y-2,1,4,'535365');
  }
  for(let i=0;i<24;i++){
    const a=i*P/12,x=R(105*C(a)),y=R(52*S(a))-1;
    if(i%3===0){r(x-3,y-1,6,4,'313449');r(x-2,y-2,4,4,'656376');r(x-2,y-2,4,1,'ddbc91');r(x-1,y-1,2,2,'363345')}
    else r(x-1,y,3,1,'b9a08e')
  }
  for(let side of [-1,1]){let x=side*87;
    r(x-6,-7,12,13,'b69580');r(x-6,-8,12,12,'4f4754');r(x-4,-6,8,9,'25243e');r(x-3,-1,6,3,'34354f')
  }
  // Sunlight catches on the metal, then the gold calligraphic nib descends.
  glint(-76,-40,5*S(t*4+.1));glint(94,24,4*S(t*4-1.8));
  if(t<1.13){c.restore();return}
  const stroke=e(1.13,1.43),impact=pulse(1.34,1.47,1.68);
  if(t<1.58){
    const q=1-e(1.41,1.58),ax=R(37*(1-stroke)),ay=R(-58*(1-stroke));
    for(let i=0;i<30;i++){
      const a=i/30,w=R((2+10*S(a*P))*q),xx=ax+R(i*i/50),yy=ay-i;
      r(xx-w-4,yy,2*w+8,1,'ffe95058');r(xx-w,yy,2*w,1,'ffb51a');
      r(xx-w*.7,yy,w*1.4,1,'ffec54');r(xx-w*.6,yy,w*.8,1,'fffbd7')
    }
    glint(ax,ay,9+6*impact);
  }
  if(impact>.02){
    ov(0,0,76*impact,38*impact,'ffe75862');
    for(let i=0;i<11;i++){
      const a=i*2*P/11,l=12+58*e(1.37,1.68);
      glint(l*C(a),l*.64*S(a),impact*(4+i%4))
    }
  }
  if(t<1.33){c.restore();return}
  const hit=e(1.33,1.52),first=e(1.5,1.96),second=e(2.38,2.94),white=e(1.57,2.16),cooked=e(2.44,3.47);
  const wave=pulse(1.53,1.77,2.27)+pulse(2.41,2.65,3.18);
  const a=R(45*first+28*second+wave*3),b=R(24*first+15*second+wave*2);
  if(a>1){
    // Asymmetric scalloped white, crinkled edge and a second wave of albumen.
    function whiteLayer(rx,ry,off,col){
      rx=R(rx);ry=R(ry);if(rx<1||ry<1)return;
      for(let j=-ry;j<ry;j++){
        const u=(j+.5)/ry,z=Math.sqrt(1-u*u),l=R(rx*z*(1+.041*S(14*u)+.055*S(9*u+2)+.026*C(25*u))),h=R(rx*z*(1+.07*C(10*u+1)+.038*S(16*u)+.025*S(33*u)));
        r(-l,j+off,l+h,1,col)
      }
    }
    whiteLayer(a+2,b+3,4,'48233688');
    whiteLayer(a+1,b+1,3,cooked>.53?'973e26':'e39a4e85');
    whiteLayer(a,b,2,cooked>.42?'dd6c24':'fff2a49a');
    whiteLayer(a-1,b-1,1,cooked>.32?'ffb343':'fff4b485');
    whiteLayer(a-3,b-2,0,'ffebafc4');
    whiteLayer(Math.min(a-4,48*white+28*cooked),Math.min(b-4,21*white+15*cooked),0,'fffbdc');
    whiteLayer(Math.min(a-6,40*white+24*cooked),Math.min(b-8,18*white+13*cooked),-1,'fffff6');
    // Crisp flecks and tiny pores.
    for(let j=0;j<38;j++){
      let u=2*P*j/38,xx=(a-5-j%8)*C(u),yy=(b-4-j%6)*S(u);
      if(j/42<cooked){
        r(xx,yy,j%3+1,1,j%2?'ef9c3b':'ffcb61');
        if(j%3===0)r(xx+2,yy+1,2,2,'fff292')
      }
    }
    for(let j=0;j<22;j++){
      const u=j*P*2/22,xx=(a-10-j%5)*C(u),yy=(b-8-j%3)*S(u);
      const tick=t-1.52-j%4*.042;
      const f=Math.max(0,Math.min(1,tick/.35)),g=Math.max(0,Math.min(1,(tick-.88)/.46));
      const k=R(1+S(f*P)*3.5+S(g*P)*4.5+(.5+.5*S(t*5+j*7))*cooked);
      if(a>18&&tick>0){ov(xx,yy,k,k,'eec272');ov(xx,yy-1,k-1,k-1,'fff2a8');r(xx-1,yy-k,2,1,'ffffff')}
    }
  }
  // Two distinct bursts of crackling droplets.
  for(let burst of [1.52,2.40])for(let j=0;j<17;j++){
    let f=(t-burst-.028*(j%6))/.47;if(f<0||f>1)continue;
    let ang=2*P*j/17,q=(burst<2?31:58)+f*(20+j%6*3);
    let x=q*C(ang),y=q*.55*S(ang)-4*f*(1-f)*(10+j%7*3),n=2+j%3;
    if(f>.7)glint(x,y,4*(1-f)*4);
    else{ov(x,y,n,n,'f19929');ov(x-1,y-1,n-1,n-1,'fff7b6');r(x-2,y-n,2,1,'fffef4')}
  }
  // The yolk plays one squash, stretch, hop and landing.
  const leap=Math.max(0,1-((t-5.225)/.215)**2);
  const squish=pulse(1.47,1.55,1.84)+pulse(4.84,4.98,5.04)+pulse(5.4,5.47,5.65);
  const stretch=pulse(5.00,5.07,5.19)+pulse(5.30,5.4,5.47);
  const form=e(1.30,1.41);
  const w=R((15*form+10*hit)*(1+.17*squish-.09*stretch)),h=R((15*form+5*hit)*(1-.3*squish+.18*stretch));
  const x=R(8*(1-hit)+2*S((t-5.01)*P*2)*leap),y=R(10-h-46*(1-hit)+10*form*(1-hit)-29*leap);
  ov(3,7,25-8*leap-13*(1-hit),9-leap*4,'aa4f2454');
  ov(x,y+1,w+1,h+1,'b95420');ov(x,y,w,h,'ed7920');ov(x,y-2,w-1,h-2,'ffa914');
  if(form>.7){
    ov(x-1,y-4,w-3,h-5,'ffcf19');ov(x-4,y-6,w-8,h-9,'ffe540');
  ov(x-w*.36,y-h*.55,6,3,'fff388');r(x-w*.36-3,y-h*.55-2,7,2,'fffde1');r(x+1,y-h*.66,3,2,'fffcd7');
  r(x+w-5,y-5,2,5,'ffd73e');
  }
  if(t>1.7){
    const blink=squish>.42||(t>2.4&&t<2.55)||(t>4&&t<4.11)||(t>6.19&&t<6.33);
    for(let z of [-1,1]){
      const u=x+z*R(w*.40),v=y+1;
      ov(u+3*z,v+5,5,2,'ff832a');
      if(blink||leap>.34){
        r(u-3,v,2,2,'673042');r(u+1,v,2,2,'673042');r(u-2,v-2,4,2,'673042')
      }else{
        r(u-2,v-3,5,7,'65252b');r(u-1,v-2,3,5,'44213a');r(u-1,v-2,2,2,'fffee2')
      }
    }
    if(leap>0||t>2.44&&t<3.09){ov(x,y+5,4,4,'772b34');r(x-2,y+5,4,3,'fe8a6e')}
    else{r(x-4,y+3,2,3,'76292f');r(x+2,y+3,2,3,'76292f');r(x-2,y+5,4,2,'76292f')}
  }
  if(leap>0)for(let z of [-1,1]){glint(34*z,y-8,7*leap);glint(43*z,y+2,4*leap)}
  if(t>=3.35){
    for(let j=0;j<5;j++){
      let x=[-51,-32,0,34,51][j],base=[-14,-23,-29,-22,-10][j];
      if(j===2&&leap>0)continue;
      for(let i=0;i<16;i++){
        const f=(t*1.25+j*.42-i*.055),k=(1-i/16)*e(3.35,3.68)*(.68+.32*S(f*6.28));
        r(x+5*S(t*4+i*.42+j*3)-i*.33,base-3*i,2+3*k,3,k>.65?'fff7cae0':k>.4?'fffcefae':k>.16?'ffffea6a':'ffffff21')
      }
    }
  }
  c.restore()
}
