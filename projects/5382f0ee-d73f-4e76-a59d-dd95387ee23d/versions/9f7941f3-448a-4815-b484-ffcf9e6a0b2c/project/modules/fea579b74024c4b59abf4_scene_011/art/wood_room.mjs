// Interior passes share the window aperture, vanishing direction and desk light.
export function draw(ctx,frame,options={}) {
  const c=ctx,o=options,R=Math.round,view=o.view||'wide', f=frame.local_frame||0; c.save();
  if(!o.stage){c.scale(4,4);c.fillStyle='#9edee4';c.fillRect(0,0,320,180)}
  const d='#352039', plum='#613047', edge='#813945',nut='#ac523c',gold='#ffbb63',hi='#ffe092';
  function r(x,y,w,h,k){c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))}
  function slab(x,y,w,h,k,l,b){r(x,y,w,h,d);r(x+1,y+1,w-2,h-2,b);r(x+1,y+1,w-3,h-4,k);r(x+1,y+1,w-3,1,l)}
  function slant(x,y,a,w,h,k){for(let i=0;i<h;i++)r(x+i*a,y+i,w,1,k)}
  function planks(x,y,w,h,step){
    r(x,y,w,h,'#d87a46');
    for(let i=0;i<=h;i+=step){let n=i/step,Y=y+i;r(x,Y,w,step,['#cf6641','#da7641','#e18145','#cf7144'][n%4]);r(x,Y,w,1,'#94423d');r(x,Y+1,w,1,'#fdac57');
      for(let j=0;j<19;j++){let a=x+(j*73+n*97)%w,b=Y+3+(j*31+n)%Math.max(1,step-5);r(a,b,(j*j+5*n)%21+2,1,j%3?'#bc5a3b':'#ee9250');if(j%4===0)r(a-3,b+1,4,1,'#ec914f')}
    }
  }
  function library(){
    r(-116,-40,218,195,plum);r(-100,-20,182,158,d);r(-86,-18,160,150,'#352744');
    let cols=['#7d4a50','#41708a','#395576','#b36542','#618578','#9b4351','#694264','#43628a','#628e91'];
    for(let i=0;i<4;i++){let Y=13+34*i,x=-79;
      for(let j=0;j<26&&x<69;j++){let n=j*13+i*17,w=4+n%6,h=15+(n*n+7*j)%14,col=cols[n%9];
        if((j+3*i)%9===1){for(let l=0;l<4;l++){slab(x+l%2*2,Y-5*l-5,19,6,cols[(n+l)%9],'#ac795b',plum);r(x+4,Y-5*l-3,13,2,'#c08c67')}x+=22;continue}
        r(x,Y-h,w,h,d);r(x+1,Y-h+1,w-2,h-1,col);r(x+1,Y-h+2,1,h-2,'#ffffff20');r(x+2,Y-h+3,w-3,1,'#edb56b');r(x+2,Y-4,w-3,1,'#d58c57');if(w>5){r(x+2,Y-h+6,w-4,6,'#df9d66');r(x+3,Y-h+7,1,4,edge)}x+=w
      }
      r(-90,Y-3,164,4,'#291f4266');slab(-94,Y,176,7,'#944439','#e88549',plum);r(-80,Y+4,154,2,'#70304a')
    }
    r(-89,-7,166,143,'#35245240');slab(69,-10,15,151,'#773846','#bc5d42',plum);r(79,-8,3,136,'#cf6840');r(81,-8,1,131,gold);
    slab(-88,121,168,18,'#693449','#9c493b',plum);slab(82,-4,21,137,'#b15841','#fa9055',edge);r(85,3,3,106,'#963f40');r(98,-8,3,131,gold);r(91,15,1,43,'#ee8e55');
    // Red knotted silk on an old brass cabinet pull.
    r(84,21,8,4,d);r(85,21,5,3,gold);r(87,24,1,10,'#fc9d43');r(85,33,5,5,edge);r(86,34,3,3,'#fa5330');r(87,37,1,4,gold);r(85,41,5,8,'#bc3141');r(86,41,2,7,'#ff6432')
  }
  function rack(){
    r(195,83,65,6,'#753543');r(189,88,67,2,'#7c38445c');slab(195,78,62,9,'#9d3e34','#fa9250',plum);slab(201,10,8,71,'#a54c35','#e8904f',plum);slab(245,10,8,71,'#9b493b','#d07542',plum);
    for(let x of [201,245]){r(x+4,20,1,52,gold);slab(x-2,73,12,7,nut,gold,plum);slab(x-2,6,12,9,nut,gold,plum);r(x+3,5,3,2,'#ffd16b')}
    slab(177,11,88,8,'#ad5337','#ffb458',plum);r(175,8,5,9,d);r(176,9,3,6,nut);r(176,8,3,2,hi);r(260,8,5,7,d);r(261,8,3,6,nut);r(261,8,3,2,hi);
    for(let x of [186,218,234]){r(x-3,15,7,5,d);r(x-2,15,5,3,'#e9a348');r(x-1,15,3,1,hi)}
    for(let [x,len,col] of [[218,45,'#c05339'],[234,37,'#488583']]){let y=18+len;r(x-2,16,5,len+3,d);r(x-1,17,3,len-1,col);r(x+1,19,1,len-6,gold);r(x-2,20,5,1,hi);r(x-3,y-6,7,6,d);r(x-3,y-5,7,1,'#a0cdd0');r(x-3,y-2,7,1,gold);r(x-2,y,5,7,'#6b3842');r(x-1,y,3,6,'#ffe0a3');r(x-1,y+5,3,5,d);r(x,y+10,1,2,d)}
    // Set the well clear of the open page. Ink surface at (232,100).
    for(let [y,w,h,k] of [[108,26,5,'#893e4355'],[101,24,10,d],[98,24,8,'#363050'],[94,22,12,'#5a5471'],[92,18,15,'#675e75'],[94,19,11,'#96a3aa'],[95,17,10,'#44435e'],[97,15,7,'#1a192f'],[98,17,5,'#1a192f']])r(232-w,y,w*2,h,k);
    r(215,94,9,1,'#ffedb2');r(243,104,8,1,'#bfd5c4');r(220,98,6,1,'#6484a0');r(236,101,5,1,'#464563');r(232,107,17,1,'#748699');
  }
  function stillLife(x,y){
    for(let i=0;i<3;i++){let a=x+i%2*3,b=y-i*6;slab(a,b,33,7,['#367d81',edge,'#545077'][i],gold,plum);r(a+5,b+2,26,3,'#ffca84');r(a+7,b+3,20,1,'#dc935c');r(a+2,b+2,2,1,hi)}
    x+=16;y-=13;slab(x-8,y-13,16,13,'#75b7bc','#d2f4cc','#437191');slab(x-9,y-14,18,4,'#a9dbbe','#ffedaf','#42667e');r(x-6,y-9,3,6,'#f9f2ba');r(x+2,y-8,3,3,'#427481');
    for(let i=0;i<7;i++){let u=i-3,h=11+((i*7)%5);for(let j=0;j<h;j++){let a=x+u*j*.46,b=y-14-j+Math.max(0,j-8)**2*.24;r(a,b,2,2,'#234c59');if(j>3)r(a+(u<0?-2:1),b-1,4,2,i%2?'#418a6b':'#6eb85a');if(j>8)r(a,b-2,3,1,'#bbdf62')}}
  }
  if(view==='wide'){
    r(-100,99,530,90,'#8d4544');r(309,-40,150,150,plum);library();
    r(101,-14,8,118,d);r(103,-12,5,116,nut);r(106,-10,2,114,hi);r(305,-10,8,122,d);r(305,-10,3,121,gold);r(310,-10,7,121,nut);
    for(let x of [121,288]){r(x,-10,5,110,'#844044');r(x+1,-10,3,108,'#c57142');r(x+1,-10,1,100,hi);r(x-3,3,11,4,nut);r(x-3,3,11,1,gold)}
    r(108,0,198,3,'#ee9750');r(108,3,198,1,'#ffe094');slab(96,96,231,10,nut,hi,plum);r(99,97,224,3,'#ffca6c');r(99,101,226,2,'#e78147');r(106,106,222,6,'#474060');r(102,112,213,19,'#704057');
    planks(-100,137,530,45,12);r(-91,135,500,46,'#321e485f');for(let i=0;i<10;i++)slant(i*42-60,137,(i-5)*.31,2,48,'#66303d');
    for(let x of [116,173,232]){slant(x,137,-1.68,52,45,'#ffc44db0');slant(x,137,-1.68,3,45,'#ffe58b79')}
    for(let y of [149,161,173])r(-80,y,500,1,'#72373c84');
    for(let x of [145,284]){slab(x+12,118,11,34,plum,nut,d);slab(x,129,13,38,nut,gold,plum);r(x+9,131,2,34,'#ff9650');slab(x-1,159,15,8,edge,'#d87545',d);slant(x,166,-1.64,15,15,'#39264277')}
    slab(132,128,190,15,'#a84939',gold,plum);r(136,134,181,2,'#823743');r(142,141,165,4,plum);r(145,143,12,6,edge);r(280,143,12,6,edge);
    slant(144,105,-.55,185,25,d);slant(145,106,-.55,182,23,'#da7442');slant(149,106,-.55,144,23,'#ffb357');slant(210,106,-1.7,32,23,'#ffdc70');
    for(let i=0;i<22;i++)r(147+(i*43)%154,108+i%20,3+i%6,1,'#ca673753');r(132,128,191,2,'#ffe391');r(132,131,191,2,edge);
    c.save();c.translate(110,72);c.scale(.4,.4);rack();c.restore();stillLife(267,113);
    // angled shafts and a few motes are painted behind the actor
    slant(127,4,-.95,16,133,'#ffdf8410');slant(151,4,-.95,36,133,'#ffdc6918');
    for(let j=0;j<21;j++){let x=16+(j*67)%137+2*Math.cos(j+f/40),y=10+(j*29)%116+3*Math.sin(.5*j+f/23);r(x,y,j%6?1:2,1,j%4?'#fff49c88':'#fffcd4')}
  } else if(view==='mid'){
    r(-64,-40,151,260,plum);r(84,-25,15,118,'#7a3743');r(93,-20,6,115,gold);r(98,-20,3,115,hi);r(101,-30,260,71,'#ffeeaa33');
    r(0,36,380,180,'#4b3b57');slab(92,35,310,19,nut,gold,plum);r(96,37,288,6,'#ffd574');r(95,36,288,2,'#fff0a2');r(110,54,265,7,'#44354a');
    c.save();c.beginPath();c.moveTo(79,196);c.lineTo(133,60);c.lineTo(390,60);c.lineTo(390,215);c.lineTo(79,215);c.clip();planks(70,60,322,156,31);slant(150,61,-.72,193,139,'#ffca624a');slant(259,61,-.72,35,139,'#fff1894d');c.restore();
    slant(133,60,-.4,4,150,'#ffcd65');r(134,60,225,2,hi);rack();c.save();c.translate(290,77);c.scale(1.7,1.7);stillLife(0,0);c.restore()
  } else {planks(-100,-31,550,260,52);slant(192,-4,-.75,94,211,'#ffce625c');slant(300,-4,-.75,18,204,'#fff29e65')}
  c.restore()
}
