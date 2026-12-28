// The same planks under the book. Window and sill retained for the next tilt up.
export function draw(ctx,frame,options={}){
  const c=ctx,o=options,R=Math.round,view=o.view||'detail',f=frame.local_frame||0;c.save();
  if(!o.stage)c.scale(4,4);
  const d='#352039',plum='#613047',edge='#813945',nut='#ac523c',gold='#ffbb63',hi='#ffe092';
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
        r(x,Y-h,w,h,d);r(x+1,Y-h+1,w-2,h-2,col);r(x+1,Y-h+3,1,h-4,'#ffffff20');r(x+1,Y-h+2,w-2,1,'#edb56b');r(x+1,Y-4,w-2,1,'#d58c57');if(w>5){r(x+2,Y-h+6,w-4,6,'#df9d66');r(x+3,Y-h+7,1,4,edge)}x+=w
      }
      r(-90,Y-3,164,4,'#291f4266');slab(-94,Y,176,7,'#944439','#e88549',plum);r(-80,Y+4,154,2,'#70304a')
    }
    r(-89,-7,166,143,'#35245240');slab(69,-10,15,151,'#773846','#bc5d42',plum);r(79,-8,3,136,'#cf6840');r(81,-8,1,131,gold);
    slab(-88,121,168,18,'#693449','#9c493b',plum);slab(82,-4,21,137,'#b15841','#fa9055',edge);r(85,3,3,106,'#963f40');r(98,-8,3,131,gold);r(91,15,1,43,'#ee8e55');
    r(84,21,8,4,d);r(85,21,5,3,gold);r(87,24,1,10,'#fc9d43');r(85,33,5,5,edge);r(86,34,3,3,'#fa5330');r(87,37,1,4,gold);r(85,41,5,8,'#bc3141');r(86,41,2,7,'#ff6432')
  }
  if(view==='wide'){
    r(-100,99,530,90,'#8d4544');r(309,-40,150,150,plum);library();
    r(101,-14,8,118,d);r(103,-12,5,116,nut);r(106,-10,2,114,hi);r(305,-10,8,122,d);r(305,-10,3,121,gold);r(310,-10,7,121,nut);
    for(let x of [121,288]){r(x,-10,5,110,'#844044');r(x+1,-10,3,108,'#c57142');r(x+1,-10,1,100,hi);r(x-3,3,11,4,nut);r(x-3,3,11,1,gold)}
    r(108,0,198,3,'#ee9750');r(108,3,198,1,'#ffe094');slab(96,96,231,10,nut,hi,plum);r(99,97,224,3,'#ffca6c');r(99,101,226,2,'#e78147');r(106,106,222,6,'#474060');r(102,112,213,19,'#704057');
    slant(127,4,-.95,16,133,'#ffdf8410');slant(151,4,-.95,36,133,'#ffdc6918');
    for(let j=0;j<21;j++){let x=16+(j*67)%137+2*Math.cos(j+f/40),y=10+(j*29)%116+3*Math.sin(.5*j+f/23);r(x,y,j%6?1:2,1,j%4?'#fff49c88':'#fffcd4')}
  }else{planks(-100,-31,550,260,52);slant(192,-4,-.75,94,211,'#ffce625c');slant(300,-4,-.75,18,204,'#fff29e65')}
  c.restore()
}
