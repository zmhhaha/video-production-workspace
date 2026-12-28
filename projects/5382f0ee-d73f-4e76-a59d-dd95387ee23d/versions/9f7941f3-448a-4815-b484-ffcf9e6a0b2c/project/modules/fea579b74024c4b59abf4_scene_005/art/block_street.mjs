// Outside the sill. One town coordinate system for the skyline, the road and the solar ruler.
export function draw(ctx,frame,options={}) {
  const c=ctx,o=options,R=Math.round; c.save();
  if(!o.stage){c.scale(6.4,6.4);c.translate(2,6)}
  const r=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))};
  const oval=(x,y,w,h,k)=>{for(let i=-h;i<=h;i++){let d=R(w*Math.sqrt(1-(i/(h+.4))**2));r(x-d,y+i,d*2+1,1,k)}};
  const line=(x,y,u,v,k)=>{let n=Math.max(1,Math.abs(x-u),Math.abs(y-v));for(let i=0;i<=n;i++)r(x+(u-x)*i/n,y+(v-y)*i/n,1,1,k)};
  const dark='#334361', snow='#fff8ce',sky='#89dded';
  r(-90,-70,430,200,'#4bb4de');
  for(let i=0;i<13;i++)r(-90,i*4-5,430,5,['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee',sky,'#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'][i]);
  for(let [x,y,w] of [[-28,11,58],[16,33,54],[134,20,58],[174,10,53],[119,38,45]]){
    r(x,y,w,3,'#bfefeb');r(x+7,y-3,w-14,5,'#e2f9e9');r(x+14,y-6,16,6,'#fffce3');r(x+19,y-9,8,3,'#fffce3');r(x+7,y-4,12,2,'#fffce3');r(x-5,y,19,1,'#fffce3');r(x+w+4,y,6,1,snow)
  }
  for(let i=-6;i<20;i++){let x=13*i,y=46-((i*i+12)%13);if(x>70&&x<125)continue; r(x,y,11,24,'#78c6d1');r(x+2,y-2,5,3,'#80cfd5');r(x+8,y,3,19,'#6dbac7');for(let j=0;j<3;j++)r(x+2,y+3+j*4,2,2,'#c9eddf')}
  // The centre never follows the rays. Future radii are 13, 20 and 23.
  const sx=103,sy=24,a=o.radius||9;
  for(let i=0;i<12;i++){let u=Math.cos(i*Math.PI/6),v=Math.sin(i*Math.PI/6); for(let j=a+3;j<=a+5;j++)r(sx+j*u,sy+j*v,2,2,'#fff48e')}
  oval(sx,sy,a,a,'#f49435');oval(sx,sy-1,a-1,a-1,'#ffdc3e');oval(sx,sy-2,a-2,a-3,'#fff271');r(98,18,4,1,'#fffddd');
  for(let x of [99,106]){r(x,23,2,3,'#65353c');r(x,21,2,1,'#a14c2d');r(x-1,26,3,1,'#ff9858')}r(102,27,3,1,'#9a4836');
  for(let x of [83,116]){r(x,41,7,14,'#38647a');r(x+1,42,5,12,'#c57660');r(x+4,42,2,11,'#ffd391');r(x,41,7,3,'#814752');r(x,41,7,1,'#ffe2a7');r(x+1,46,3,1,'#e69669');r(x+3,49,2,1,'#e69669')}
  function house(x,y,w,k){
    r(x,y+6,w,37,k);r(x,y+8,w,5,'#7ca2af');r(x,y+10,4,28,'#75a0af');
    for(let q=x+6;q<x+w-4;q+=11){r(q,y+14,7,11,'#57869e');r(q+1,y+15,5,8,'#375775');r(q+4,y+15,2,5,'#85c7cc');r(q-1,y+23,9,1,'#ffdeb0')}
    for(let i=0;i<10;i++){let b=R(i*.7);r(x+4-b,y+i,w-8+2*b,1,['#487892','#83caca','#4d96aa','#407a90','#5397a8','#427d92','#336581','#5090a0','#38637c','#304b68'][i]); if(i>0&&i<9)for(let j=0;j<w-6;j+=5)r(x+5-b+j,y+i,1,1,i%3?'#67acb9':'#93cbbd')}
    r(x-3,y+7,4,2,'#44738c');r(x+w-1,y+7,4,2,'#5b8697')
  }
  house(66,52,73,'#f5cf9f');house(124,47,64,'#ffebb9');house(12,44,59,'#f9dfa7');house(175,31,50,'#f49e71');house(-27,33,53,'#e5a478');
  for(let i=0;i<43;i++)r(125+i,58-((i-21)**2/90),1,1,dark);
  for(let i=0;i<5;i++){let x=128+8*i,y=58-R((x-146)**2/90);r(x,y,6,5,['#ed7063',snow,'#46b397','#fff2cd','#eba84a'][i]);r(x+1,y+3,4,4,i%2?'#e6efcf':'#8ecbdd');r(x+2,y,1,1,dark)}
  r(-80,68,390,42,'#98bbc0');r(-80,68,390,3,'#fcdda3');r(-80,71,390,2,'#65889d');
  for(let i=0;i<7;i++)for(let j=-6;j<19;j++){let x=16*j+(i%2)*8,y=73+5*i;r(x,y,15,4,['#b7d1cb','#aac9c9','#c1d8ca','#b3cecb'][(i*7+j*j)%4]);r(x+2,y,7,1,'#dbe5ce')}
  for(let [x,y] of [[8,56],[21,61],[77,62],[172,58],[189,50],[203,53]]){
    r(x-1,y,3,19,dark);for(let j=0;j<14;j++){let u=x+((j*7)%17)-9,v=y+((j*j*5)%11)-7;r(u,v,9,8,'#358388');r(u+1,v-2,8,6,'#56b67f');r(u+4,v-2,4,3,'#a4d960');r(u+6,v-3,2,2,'#e2ec85')}
    r(x-6,y+12,13,6,'#b15a49');r(x-7,y+11,15,2,'#fc9c55')
  }
  // Low balcony and a bicycle with a cane basket, beyond the action lane.
  r(179,59,46,3,dark);for(let i=0;i<12;i++)r(180+i*4,52,1,8,dark);r(178,51,47,2,'#695374');
  c.save();c.translate(12,-2);
  for(let x of [97,112]){oval(x,72,5,5,dark);oval(x,72,4,4,'#91b9ba');r(x-1,71,2,2,snow)}
  for(let p of [[97,72,101,66],[101,66,106,72],[97,72,106,72],[106,72,110,66],[110,65,112,72],[110,65,101,66]])line(...p,'#b84c3c');r(98,64,5,2,dark);r(109,62,2,4,dark);r(111,64,7,5,'#875047');r(112,65,5,3,'#ffd46b');c.restore();
  let x=145,y=85;oval(x,y,16,8,'#dbe2c6');oval(x,y,15,7,'#414968');oval(x,y,13,6,'#7b9bab');oval(x,y,10,5,dark);oval(x,y,9,4,'#658397');oval(x,y,4,2,dark);oval(x,y,2,1,'#92afbb');
  for(let i=0;i<12;i++){let t=i*Math.PI/6;r(x+12*Math.cos(t)-1,y+5*Math.sin(t),2,1,'#293753')}
  // Mint cart, scalloped shade and a strawberry cone finial.
  oval(47,91,28,4,'#678c9e');for(let x of [36,63]){oval(x,89,5,5,dark);oval(x,89,3,3,'#edf5cf');r(x-1,88,3,3,'#368e90')}
  r(29,77,41,12,dark);r(30,78,39,9,'#279592');r(32,80,35,6,'#75e1bc');r(27,76,45,3,'#6c494c');r(27,76,45,1,snow);
  for(let x of [32,66]){r(x,62,2,15,'#734c4d');r(x+1,64,1,12,'#d09765')}
  for(let i=0;i<4;i++){r(38+i*6,73,5,3,'#b67766');oval(40+i*6,72,2,2,['#ff8875',snow,'#80ce97','#f4b45c'][i])}
  r(27,61,44,7,'#275673');r(30,58,38,4,'#285972');
  for(let i=0;i<9;i++){let xx=27+i*5;r(xx,61,5,7,i%2?'#fffbd3':'#78ecbb');r(xx,66,5,3,i%2?'#e9dca9':'#3db599');r(xx+1,69,3,1,dark);r(31+i*4,59,4,2,i%2?snow:'#60cfab')}
  for(let i=0;i<9;i++){r(44+R(i/2),52+i,11-2*R(i/2),1,'#9c5344');r(45+R(i/2),52+i,9-2*R(i/2),1,i%2?'#ef9639':'#ffce70')}
  oval(49,50,6,5,'#ac4a57');oval(49,49,5,5,'#ff8790');r(47,45,5,2,'#ffcfaa');r(45,48,2,2,'#fff5d3');r(42,52,15,2,'#f55478');r(54,53,2,3,'#f55478');
  c.restore()
}
