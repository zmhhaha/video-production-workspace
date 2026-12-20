 const paperRows=['今天非常非常非常热','小朋友还没来得及舔一口，','冰淇淋就顺着他的手指往下淌，','啪嗒一声，滴在了鞋尖上。'];
 const leafX=27, leafY=41, cell=19, stepY=30;
 function leaf(strike=1,amount=[9,12,14,12],wash=[]){
   backdrop();
   b(25,24,278,160,paper);
   for(let i=0;i<156;i++)b(188-.64*i,24+i,80,1,'#fffdd455');
   b(27,25,23,2,'#e8905d');b(27,30,43,2,'#e8905d');
   b(264,28,30,1,'#df8863');b(279,24,15,1,'#df8863');
   b(27,35,267,1,red);
   for(let row=0;row<5;row++){
     let y=leafY+stepY*row;
     for(let j=0;j<=14;j++)b(leafX+cell*j,y-2,1,24,'#f6c49b');
     b(leafX,y-2,267,1,line);b(leafX,y+21,267,1,line);
     for(let [r,start,count,col] of wash)if(row===r)b(leafX+1+start*cell,y-1,count*cell-1,22,col);
     if(row===4)continue;
     c.save(); c.beginPath(); c.rect(leafX,y,R(cell*amount[row])+1,20);c.clip();
     textLine(paperRows[row],leafX,y,cell,row===0?'#624158':navy);
     c.restore();
   }
   if(strike>0){
     let n=R(176*strike);
     for(let j=0;j<n;j++)b(25+j,52-3*j/176,1,1,'#7d3352');
     b(24+n,52-3*n/176,2,2,'#7d3352');
   }
 }
 function writeNib(x,y,size=.64){
   c.save();c.translate(R(x),R(y));c.scale(size,-size);
   bar(110,-49,248,-208,68,honey);stick(111,-41,257,-209,50,gold);
   stick(130,-41,267,-202,6,'#ffe076');
   pen(0,0,0);c.restore()
 }
 function bracePage(x,y){
   tile(x-42,y+24,51,70,gold,light,honey);
   tile(x-31,y-5,37,40,skin,pink,tone);
   for(let j=0;j<3;j++)tile(x-29+j*11,y-20-(j===1?5:0),12,34,skin,pink,tone);
   tile(x-3,y+5,15,24,skin,pink,tone);
   b(x,y+8,8,7,'#ffdbb0');
 }
 function memoryFrame(x,y,w,at){
   let h=R(w*9/16);
   x=R(x-w/2);y=R(y-h/2);
   b(x-2,y-1,w+9,h+8,'#6e364d78');
   tile(x-5,y-5,w+10,h+10,'#fff6ce','#fffff7','#ef9b55');
   b(x-2,y-2,w+4,h+4,'#a3544a');b(x-1,y-1,w+2,h+2,'#fffddd');
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);c.scale(w/320,h/180);
   flashback(at);c.restore();
   for(let i of [-1,1]){
     let cx=i<0?x-5:x+w+5,cy=i<0?y+5:y+h-5;
     pop(cx,cy,4+S(t*10),'#fffde5');pop(cx+8*i,cy-i*9,2);
   }
 }
