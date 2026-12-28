// The drain is the origin. Its horizontal diameter in the street plate is 31 blocks.
export function draw(ctx,frame,options={}){
  const c=ctx,o=options,f=o.cel??frame.local_frame??141,R=Math.round,PI=Math.PI,S=Math.sin,C=Math.cos;
  c.save();if(!o.stage){c.scale(4,4);c.translate(160,90)}
  function r(x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
  function oval(x,y,w,h,k){h=R(h);for(let i=-h;i<=h;i++){let a=R(w*Math.sqrt(1-(i/(h+.25))**2));r(x-a,y+i,2*a+1,1,k)}}
  function bar(x,y,u,v,w,k){let n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));for(let i=0;i<=n;i++)r(x+(u-x)*i/n-(w>>1),y+(v-y)*i/n-(w>>1),w,w,k)}
  function ease(x,a,b){let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
  function star(x,y,w,k){w=R(w);if(w<1)return;r(x-w,y,2*w+1,1,k);r(x,y-w,1,2*w+1,k);if(w>3)r(x-1,y-1,3,3,k)}
  const dark='#282a48',deep='#343e5b',shine='#c9dfd5',milk='#fffeed',white='#fffffa';
  if(o.distant){
    oval(0,0,10,4,'#a45538');oval(-6,0,5,3,'#ffe3a3');oval(0,-1,9,4,milk);oval(6,0,4,2,white);oval(0,0,4,2,'#f28320');oval(0,-1,4,2,'#ffbb1c');oval(1,-2,3,2,'#ffda26');r(1,-3,2,1,white);r(-6,2,4,1,'#ffce76');c.restore();return
  }
  // Resolve the old brick joints at the larger scale, keeping the stagger of the course.
  function paving(){
    for(let i=0;i<6;i++)for(let j=7;j<=10;j++){
      let x=R((16*j+8*(i%2)-145.5)*7.5),y=R((73+5*i-85.5)*8);
      let k=['#b7d1cb','#aac9c9','#c1d8ca','#b3cecb'][(i*7+j*j)%4];
      r(x-2,y-3,117,38,'#82a8b1');r(x-1,y-1,115,36,'#6794a4');r(x+2,y,109,33,'#95b6b8');r(x,y+2,113,28,k);r(x+2,y,109,29,k);r(x+3,y,106,2,'#e1ead1');r(x+109,y+2,3,24,'#cfdfcb');r(x+3,y+29,106,2,'#96bab9');r(x+3,y+2,2,23,'#abd0c6');
      for(let q=0;q<15;q++){let u=x+7+(q*67+31*i)%93,v=y+4+(q*q*13+j*7)%23;r(u,v,1+q%7,1+q%2,q%3?'#6e9eac4a':'#f4f6cf77');if(q%4===0)r(u+2,v+2,3,1,'#eff3d497')}
      r(x+8,y,21,1,'#fffbcf');r(x+44,y+28,9,2,'#7fa9ac');r(x+47,y+26,3,2,'#9dbbb6');r(x+48,y+25,3,1,'#e3eacb')
    }
    for(let y=-108;y<110;y++){let x=128-y*.84;r(x,y,170,1,'#ffef9180');r(x-14,y,6,1,'#fff89d6b');r(-200,y,74-y*.72,1,'#3a629035')}
    for(let [x,y] of [[-146,52],[-128,55],[114,-74],[148,24],[-105,-70]]){r(x,y,6,2,'#718f9975');r(x+2,y-1,5,2,'#7cafac');r(x+4,y-1,3,1,'#fff8c8')}
  }
  function iron(){
    oval(0,0,125,68,'#d9dfbb');oval(-1,0,123,67,'#8ea8aa');oval(0,0,120,65,'#474962');oval(0,1,118,63,dark);oval(0,0,115,62,'#64748b');oval(0,-1,114,61,'#a8c5c5');oval(0,0,112,60,deep);oval(0,-1,109,58,'#728da2');oval(0,0,107,57,'#849fae');
    function arc(a,b,w,h,t,k){for(let j=a;j<=b;j++){let u=j*PI/180;r(w*C(u),h*S(u),t,t,k)}}
    for(let [a,b,k] of [[187,236,'#8ebcd4'],[241,249,'#bbd4d6'],[277,329,'#fff7bb'],[331,342,'#f8bf76'],[20,78,'#98b5c1'],[81,120,'#78a1bb'],[122,163,'#8d96ac']])arc(a,b,114,62,2,k);
    arc(275,350,107,57,2,shine);arc(71,104,107,57,2,'#9bbaca');arc(184,216,106,57,2,'#466087');
    for(let i=0;i<12;i++){
      let a=i*PI/6,b=a+PI/12,x=R(92*C(a)),y=R(48*S(a)),dx=R(-8*S(a)),dy=R(4*C(a));
      for(let [w,h,k] of [[6,2,'#b3cacf'],[6,0,'#47516b'],[4,0,'#1d233c'],[2,-1,'#303554']]){
        let n=20;for(let j=0;j<=n;j++){let l=2*j/n-1;oval(x+l*dx,y+h+l*dy,w,R(w*.58),k)}
      }
      x=R(93*C(b));y=R(49*S(b));oval(x,y,4,3,'#536680');oval(x,y-1,3,2,'#94b8c8');r(x-2,y-3,4,1,i>6?'#fff2c1':shine);r(x-1,y-1,3,1,deep);
      for(let j of [-1,1]){let t=b+j*.103;bar(86*C(t),45*S(t),102*C(t),54*S(t),2,'#526680');bar(86*C(t)+1,45*S(t)-1,102*C(t)+1,54*S(t)-1,1,'#b9cdda')}
    }
    oval(0,0,80,42,shine);oval(0,-1,80,42,deep);oval(0,0,77,40,'#8ab1b9');oval(0,0,75,39,'#465a73');oval(0,0,73,38,'#668499');
    for(let u=-6;u<=6;u++)for(let v=-6;v<=6;v++){let x=u*12+v%2*6,y=v*6;if(x*x+y*y*4>4400)continue;bar(x-3,y+2,x+3,y-1,2,'#455571');bar(x-3,y,x+3,y-3,1,'#95afb3')}
    arc(286,324,77,40,2,'#e8d297');arc(69,91,78,41,1,'#e0ad79');arc(95,130,78,41,1,'#c47c56');
    for(let i=0;i<100;i++){let t=i*2.3,l=81+(i*13)%27;let x=l*C(t),y=.524*l*S(t);if(Math.abs(l-93)<9)continue;r(x,y,1+i%3,1,i%2?'#bed4ce':'#465475')}
  }
  paving();iron();
  const crisp=ease(f,66,84);
  // One irregular footprint shared by the toasted bottom and all opaque layers.
  function whiteOfEgg(inset,dy,k){
    for(let y=-36;y<=35;y++){let a=100,b=-100;
      for(let [x0,y0,w,h] of [[-5,2,59,28],[31,-7,37,19],[32,11,29,13],[-38,-7,28,17],[-52,6,19,14],[-16,-17,26,14],[-20,20,25,12],[12,21,19,8]]){
        let v=(y-y0)/(h-inset*.57);if(Math.abs(v)>=1)continue;let d=(w-inset)*Math.sqrt(1-v*v);a=Math.min(a,x0-d);b=Math.max(b,x0+d)
      }
      if(b<a)continue;a=R(a+S(y*.75)*1.4+S(y*.33)*1.6);b=R(b+C(y*.6)*1.5);r(a,y+dy,b-a+1,1,k)
    }
  }
  whiteOfEgg(-2,2,'#4c3a4a');whiteOfEgg(0,1,'#b45428');whiteOfEgg(1,0,'#f89c3b');whiteOfEgg(2,-1,'#ffcc6e');whiteOfEgg(4,-2,'#fff0b7');whiteOfEgg(5,-3,'#cee0df');whiteOfEgg(7,-4,'#edf3e1');whiteOfEgg(10,-5,milk);
  oval(33,-11,24,11,white);oval(-34,-10,19,9,white);oval(-9,14,26,8,white);
  for(let i=0;i<41;i++){let a=i*.79,x=R((57+i%4)*C(a)),y=R((22+i%5)*S(a));r(x,y,2+i%3,1,i%5?'#f8db97':'#e9a550');r(x+1,y-1,2,1,white)}
  // Foreshortened fold rolls up from its anchored lower edge.
  function frill(x,y,w,h,slope){
    for(let i=-w;i<=w;i++){let m=1-(i/w)**2,d=R(m*h*crisp*(1+.13*S(i*.77))),v=y+R(S(.45*i)-m+i*slope-2*(1-m));
      r(x+i,v+2,1,3,'#c5652a');r(x+i,v-d,1,3+d,'#f8982d');r(x+i,v-d,1,2+d*.52,'#ffd471');r(x+i,v-d-2,1,3,'#fff3c2');r(x+i,v-d-3,1,2,white);if(i%6===1)r(x+i,v+1,1,1,'#aa4822')
    }
  }
  frill(48,18,12,13,-.4);frill(9,26,16,7,-.12);frill(-38,22,9,5,.55);
  // Light travels across the dome. The dark gold contact ellipse stays put.
  const wiggle=S((f-72)*.93)*ease(f,72,82)*(1-ease(f,86,110)),x=R(3+3.5*wiggle),y=R(-7+1.6*wiggle);
  oval(1,3,32,17,'#f7df9c');oval(2,3,30,16,'#ffcc51');oval(3,1,29,16,'#dc5722');oval(x,y+4,28,19,'#f77912');oval(x,y+3,27,18,'#ff9d0e');oval(x+1,y,26,18,'#ffb80b');oval(x+2,y-2,24,17,'#ffda19');oval(x+5,y-5,19,13,'#ffe837');oval(x+9,y-7,12,10,'#ffef78');
  r(x+4,y-15,12,4,'#fffbb5');r(x+9,y-13,10,5,white);r(x+13,y-8,8,3,'#fffbc0');r(x+19,y-1,3,3,white);r(x-17,y-9,4,2,'#fff287');r(x-23,y-4,3,5,'#ffe96e');r(x-16,y+11,6,2,'#ffdc47');r(x-11,y+14,14,1,'#ffce35');
  // Each blister has one foot. As its cap caves in the same coordinate owns the little crater and flecks.
  function blister(u,v,w,h,a,b,d){
    if(f<a)return;let grow=ease(f,a,b),burst=ease(f,b+1,d),p=grow*(1-burst),rad=R(w*grow*(1+.18*burst)),t=R(h*p);
    if(f>=d-1){oval(u,v,Math.max(2,rad*.66),2,'#f4cf83');oval(u,v-1,rad*.51,1,'#ce8652');r(u-1,v-2,4,1,white)}
    if(t>=2){
      oval(u,v,rad+2,2,'#e8a648');oval(u,v-1,rad,2,'#fccd69');let cy=v-R(t*.5),m=R(t*.5);
      oval(u,cy,rad,m,'#b87649');oval(u,cy-1,rad-1,m-1,'#ffd96f');oval(u,cy-2,rad-2,m-2,'#fff8cf');
      if(m>=5){oval(u-1,cy-1,rad-3,m-3,'#aecfd4');oval(u+1,cy-3,rad-4,m-4,'#e3efe3');r(u-R(.5*rad),cy+1,R(.76*rad),2,'#fff7c6');r(u+R(.52*rad),cy-3,3,3,white)}
      r(u-2,cy-m+2,R(rad*.68),2,white);r(u+2,cy-m+4,R(rad*.47),2,white);r(u-R(rad*.72),cy-1,2,2,white)
    }
    if(f>=d-2&&f<d+6){let q=(f-d+2)/8;for(let j=-2;j<=2;j++){let dx=(w+5)*j*.55,dy=-h*.56-7+j*j*2,tx=u+dx*q*1.55,ty=v-3+dy*S(q*2.5)-h*.6;let l=R(3*(1-q))+1;oval(tx,ty,l,l,'#ed9327');oval(tx,ty-1,l-1,l-1,white)}}
  }
  blister(-52,9,7,12,36,43,47);blister(-36,13,8,15,40,48,52);blister(-24,18,6,10,45,52,56);blister(-57,1,5,9,57,62,66);blister(-42,8,16,29,57,67,72);
  // A few broken steam strokes. Their sources stay on the white.
  for(let [a,u,v] of [[48,-52,3],[66,40,-16],[73,-38,0],[84,53,-2],[92,-48,-13],[103,31,-23],[111,-32,-18],[117,54,-8]]){let t=(f-a)/24;if(t<0||t>=1)continue;
    c.save();c.globalAlpha=.85*S(t*PI);for(let i=0;i<15;i++){let x=u+3*S(i*.38+t*8),y=v-t*38-i;r(x,y,2+(i<7?1:0),1,'#fffce5')}c.restore()
  }
  star(x+16,y-11,5*S(PI*ease(f,88,105)),white);star(80,-44,4*S(PI*ease(f,108,125)),milk);
  c.restore()
}
