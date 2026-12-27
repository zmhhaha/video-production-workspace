// Composite in passes so that the far shoulder, table and brush each own their overlap.
export function draw(ctx,frame,options={}) {
  const c=ctx, R=Math.round, part=options.part, f=frame.local_frame||0;
  c.save();if(!options.unit)c.scale(4,4);
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
  function p(x,y,col,rects){for(let i=0;i<rects.length;i+=4)r(x+rects[i],y+rects[i+1],rects[i+2],rects[i+3],col)}
  const plum='#41223a',walnut='#733847',cedar='#af5434',toffee='#da7738',gold='#ffb54a',sun='#ffeb95';
  function jamb(x){
    r(x,0,16,120,plum);r(x+2,0,12,116,cedar);r(x+3,0,5,115,walnut);r(x+10,0,4,111,toffee);r(x+14,7,2,105,gold);
    p(x,0,'#a24636',[6,12,1,26,8,29,1,23,4,83,1,11,11,5,1,27,12,85,1,13]);
  }
  if(!part||part==='room'){
    r(0,0,50,120,'#351f35');
    for(let tier=0;tier<3;tier++){
      const y=35+tier*40;
      for(let i=0;i<5;i++){
        const x=i*9-2,h=21+(i*7+tier*5)%14;
        const col=['#843844','#356275','#b66043','#9a4937','#304764'][(tier+i)%5];
        r(x,y-h,8,h,col);r(x+6,y-h,1,h,'#cf8054');r(x+1,y-h+2,4,9,'#d49160');r(x+1,y-h+3,3,6,'#f8bd79');r(x,y-5,7,1,'#dc905b');r(x,y-3,7,1,'#bc6752');
      }
      r(0,y-1,47,2,'#542337');r(0,y,46,7,'#77333a');r(0,y,44,1,toffee);r(0,y+5,46,3,'#351d30');
    }
    jamb(42);r(58,0,2,110,sun);r(58,13,1,28,'#fffed0');
    r(296,0,24,116,walnut);jamb(302);r(296,6,3,106,gold);r(296,18,1,81,sun);r(306,0,3,105,'#562b3d');
    r(42,0,278,9,plum);r(49,0,253,6,cedar);r(57,3,238,2,toffee);r(58,7,239,2,gold);r(67,8,124,1,sun);
    for(let j=0;j<12;j++){r(57,9+j,13-j,1,toffee);r(283+j,9+j,14-j,1,'#bf6236')}
    r(48,110,260,9,cedar);r(49,110,251,2,'#fff2a0');r(55,112,247,2,gold);r(42,115,269,4,plum);r(72,113,96,1,sun);
    // Afternoon light coming through the open upper corner.
    for(let j=0;j<110;j++){
      const x=173-1.34*j;r(x,j,31,1,'#fff2a425');r(x+36,j,8,1,'#fff9bb2b');r(x+91,j,58,1,'#fff6a517');
      if(j>8){r(60,j,236,1,'#ffe7af12');r(x+148,j,5,1,'#fff9b619')}
    }
    function leaf(x,y,k){
      const dark=k?'#215359':'#286e60',mid=k?'#40865a':'#5baa50';
      p(x,y,dark,[-7,1,9,2,-4,-1,10,3,-1,-3,9,3,4,-5,6,3]);
      p(x,y,mid,[-5,1,4,1,-3,-1,5,2,0,-2,5,1,3,-4,6,2]);r(x+2,y-4,6,1,k?'#95b543':'#d8e64b');
    }
    for(let i=0;i<5;i++){r(293-7*i,8+2*i,9,2,'#75523b');r(292-3*i,10+5*i,3,6,'#386145')}
    for(const a of [[260,15,0],[270,16,1],[278,23,0],[283,13,0],[291,18,1],[284,29,1],[292,25,0],[278,34,0]])leaf(...a);
    for(let i=0;i<16;i++){
      const x=25+(53*i)%243+Math.sin(f*.024+i),y=12+(23*i)%97+.75*Math.sin(i*3+f*.032);
      if(Math.sin(i*41+f*.07)>.02)r(x,y,i%5===0?2:1,1,'#fff9bc');
    }
  }
  if(!part||part==='desk'){
    r(0,117,320,63,plum);r(0,119,320,55,'#be6038');r(0,119,320,2,'#f99b45');
    for(let j=0;j<53;j++){
      let start=108-j*1.35;r(start,120+j,328-start,1,'#f69a44');r(start+14,120+j,151,1,'#ffb853');r(start+30,120+j,92,1,'#ffcb63');r(start-18,120+j,12,1,'#df7633');
    }
    for(let i=0;i<144;i++){
      const x=(i*71+R(26*Math.sin(i*67)))%320,y=121+(i*39+i*i*5)%51,w=3+(i*47)%29;
      r(x,y,w,1,i%3===0?'#ffed912f':'#92333229');if(i%5===1)r(x+w,y-1,6,1,'#9c36302b');
    }
    for(let y of [133,154]){r(0,y,320,1,'#7e2f3145');r(0,y+1,320,1,'#fff09a4f')}
    r(0,172,320,1,gold);r(0,173,320,1,walnut);r(0,174,320,6,'#914039');r(0,175,320,2,cedar);r(82,172,178,1,sun);
    // Thread bound volumes at the right end of the desk.
    for(let i=0;i<3;i++){
      let x=[267,272,269][i], y=128-i*8;
      r(x-1,y-2,59,10,plum);r(x+1,y,55,6,'#d68c55');r(x+2,y,52,4,'#ffda85');r(x+6,y+3,18,1,'#efb362');
      r(x,y-2,59,2,i===1?'#ad4241':'#2d6472');r(x,y+6,59,1,i===1?'#a44136':'#24465b');
      r(x,y,3,6,walnut);r(x+6,y-2,1,8,'#ffecb1');r(x+8,y-2,1,8,'#fff6b1');
    }
    for(let i=0;i<6;i++){r(269+i,110-i,52,1,'#286075');r(274+i,110-i,2,1,'#ffe29c')}
    r(275,105,45,1,'#7bc0a6');r(275,110,38,1,'#3e8a8d');
    // Small celadon water pot, with a painted blue wave at the foot.
    p(292,88,plum,[-7,0,16,19,-10,5,22,11,-11,7,24,7,-6,-2,14,6]);
    p(292,88,'#327283',[-6,2,14,16,-9,6,20,9,-5,-1,12,5,-10,8,22,6]);
    p(292,88,'#69bbac',[-6,4,13,11,-9,7,15,6,-5,14,8,2,-4,0,11,2]);
    p(292,88,'#d8f4bd',[-6,-1,13,1,-7,6,9,4,-9,8,4,4,-5,5,5,1,2,8,5,2,-6,14,4,1]);
    r(287,88,11,1,'#204363');r(283,96,3,2,'#fffcd4');r(288,94,3,1,'#fffdd6');
    // Low carved ink stone, partially in the shadow of the bookcase.
    r(-3,153,48,16,'#742f35');r(0,156,43,11,plum);r(0,162,42,2,'#583043');
    for(let j=0;j<12;j++){let x=R(4-j*.55);r(x,148+j,43,1,'#39233a');r(x+1,148+j,41,1,'#685062');if(j>1&&j<10)r(x+4,148+j,34,1,'#281f36')}
    p(0,0,'#cd8c67',[6,148,39,1,41,150,4,1,17,151,12,1,28,152,5,1,3,159,23,1]);r(11,153,7,1,'#8f6372');
  }
  if(!part||part==='rest'){
    // Two jade peaks. The low saddle takes the rod at (161,121) before the binding.
    p(161,135,'#a843375c',[-22,0,38,2,-19,-2,36,3]);
    for(let x=-12;x<=17;x++){
      const high=R(Math.max(4,16-Math.abs(x+5)*1.55,10-Math.abs(x-1)*.3,20-Math.abs(x-6)*1.88,9-Math.abs(x-12)*1.3));
      r(161+x,135-high,1,high,plum);
      r(161+x,137-high,1,high-2,x< -4||x>1&&x<7||x>10?'#58bdaa':'#277885');
      r(161+x,136-high,1,1,'#fff5ac');
      r(161+x,135-R(high*.48),1,R(high*.48),'#225672');
    }
    p(161,135,plum,[-13,-2,32,3,-12,-4,30,3]);
    p(161,135,'#368e8c',[-11,-3,27,2,2,-8,3,4,6,-12,2,7,10,-7,3,3]);
    p(161,135,'#acf0c7',[-10,-3,20,1,4,-12,1,4,5,-15,1,3,11,-7,2,1]);
  }
  if(!part||part==='lip'){
    p(161,135,'#1b485e',[-6,-7,10,2,-5,-10,3,4,-4,-12,2,3]);
    p(161,135,'#8ed4ac',[-4,-11,2,3,-3,-9,3,1]);
  }
  c.restore();
}
