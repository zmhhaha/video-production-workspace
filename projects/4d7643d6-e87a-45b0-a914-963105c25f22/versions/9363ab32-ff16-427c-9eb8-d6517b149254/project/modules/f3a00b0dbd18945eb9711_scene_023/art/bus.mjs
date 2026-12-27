export function draw(ctx,frame,options={}){
  const c=ctx,R=Math.round;
  c.save();if(!options.unit)c.scale(4,4);
  function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(R(x),R(y),R(w),R(h))}
  function disk(x,y,d,col){for(let j=-d;j<=d;j++){const w=R(Math.sqrt((d+.2)**2-j*j));r(x-w,y+j,w*2+1,1,col)}}
  const edge='#26374f',trim='#39627b',light='#fff7c8',red='#d74b40';
  // Enamel stop with a bus pictogram.
  r(226,35,5,69,edge);r(227,35,2,68,'#a6e4e5');r(224,101,9,4,trim);
  disk(228,29,12,edge);disk(228,29,11,light);disk(228,29,9,'#3478a0');
  r(223,24,11,10,light);r(225,23,7,2,light);r(224,26,9,4,'#3478a0');
  for(const x of [224,231]){r(x,31,2,2,'#3478a0');r(x,34,2,2,light)}
  c.translate(246,17);
  r(-4,89,160,6,'#365474');r(2,95,146,2,'#5884a0');
  for(const x of [11,63,134]){
    disk(x,84,11,edge);disk(x+2,84,9,'#312842');disk(x+2,84,6,trim);disk(x+2,84,5,'#bad8cb');disk(x+2,84,3,trim);r(x,81,2,2,'#ffffff');
  }
  r(0,8,154,74,edge);r(2,4,150,76,edge);r(6,1,143,8,edge);r(13,-1,125,6,edge);
  r(2,10,150,68,'#eab273');r(5,6,144,67,light);r(8,3,139,12,light);r(14,1,122,3,'#fffbdb');
  r(39,5,112,47,'#ffe29d');r(4,9,146,41,edge);
  r(6,10,28,7,trim);r(10,11,20,4,'#fca04b');r(11,11,17,1,'#ffd785');
  function glass(x,y,w,h){
    r(x,y,w,h,'#28435b');r(x,y+2,w,h-6,'#39768e');r(x+1,y+1,w-1,10,'#65aeb9');
    for(let j=0;j<h-3;j++){
      const l=R(w*.73-j*.50);if(l>=0&&l<w-1)r(x+l,y+j,2,1,'#9cd9d5');
      if(l>5)r(x+l-5,y+j,4,1,'#b4f9e85f');
    }
    r(x+1,y+1,w-2,1,'#b8efdd');
  }
  glass(6,19,13,29);glass(21,19,14,29);
  for(let i=0;i<4;i++){glass(62+i*22,14,19,33);r(62+i*22,20,19,2,edge)}
  r(2,53,150,25,red);r(40,53,112,25,'#ef6848');r(2,55,149,3,'#ffad51');
  r(2,60,150,5,light);r(39,6,2,72,'#ad573d');
  r(12,66,15,9,'#843745');for(let i=0;i<3;i++)r(13,67+i*3,13,1,'#e98253');
  for(const x of [7,32]){disk(x,69,5,edge);disk(x,69,4,'#f7a034');disk(x,69,3,'#fffbcf');r(x-1,67,2,2,'#ffffff')}
  r(-2,76,43,7,edge);r(0,77,39,3,'#c4d5ca');r(0,77,39,3,'#c4d5ca');r(12,76,15,6,edge);r(14,77,11,4,'#ebb745');
  r(42,12,18,69,edge);glass(44,14,6,48);glass(52,14,6,48);
  r(44,65,14,13,'#22465d');r(44,75,14,2,'#ffb356');r(44,70,13,1,'#adc3b9');r(51,13,1,62,'#152e4e');
  r(-6,20,12,2,edge);r(-8,21,5,11,edge);r(-7,22,3,7,'#60a1ab');r(-7,23,1,4,'#c5f2de');
  r(1,51,37,1,'#fffcd9');r(43,4,67,2,'#fffeda');r(37,10,1,39,'#ffdf91');
  disk(65,84,10,edge);disk(65,84,6,'#63849a');disk(65,84,4,'#c9dfd4');disk(65,84,2,trim);r(63,80,4,1,light);
  c.restore();
}
