// Carried skyline plate through the roofs. The page camera excludes the window.
export function draw(ctx,frame,options={}) {
  const c=ctx,o=options,R=Math.round;c.save();
  if(!o.stage){c.scale(6.4,6.4);c.translate(2,6)}
  const r=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(R(x),R(y),R(w),R(h))};
  const snow='#fff8ce',sky='#89dded';
  r(-90,-70,430,200,'#4bb4de');
  for(let i=0;i<13;i++)r(-90,i*4-5,430,5,['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee',sky,'#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'][i]);
  for(let [x,y,w] of [[-28,11,58],[16,33,54],[134,20,58],[174,10,53],[119,38,45]]){
    r(x,y,w,3,'#bfefeb');r(x+7,y-3,w-14,5,'#e2f9e9');r(x+14,y-6,16,6,'#fffce3');r(x+19,y-9,8,3,'#fffce3');r(x+7,y-4,12,2,'#fffce3');r(x-5,y,19,1,'#fffce3');r(x+w+4,y,6,1,snow)
  }
  for(let i=-6;i<20;i++){let x=13*i,y=46-((i*i+12)%13);if(x>70&&x<125)continue;r(x,y,11,24,'#78c6d1');r(x+2,y-2,5,3,'#80cfd5');r(x+8,y,3,19,'#6dbac7');for(let j=0;j<3;j++)r(x+2,y+3+j*4,2,2,'#c9eddf')}
  for(let x of [83,116]){r(x,41,7,14,'#38647a');r(x+1,42,5,12,'#c57660');r(x+4,42,2,11,'#ffd391');r(x,41,7,3,'#814752');r(x,41,7,1,'#ffe2a7');r(x+1,46,3,1,'#e69669');r(x+3,49,2,1,'#e69669')}
  function house(x,y,w,k){
    r(x,y+6,w,37,k);r(x,y+8,w,5,'#7ca2af');r(x,y+10,4,28,'#75a0af');
    for(let q=x+6;q<x+w-4;q+=11){r(q,y+14,7,11,'#57869e');r(q+1,y+15,5,8,'#375775');r(q+4,y+15,2,5,'#85c7cc');r(q-1,y+23,9,1,'#ffdeb0')}
    for(let i=0;i<10;i++){let b=R(i*.7);r(x+4-b,y+i,w-8+2*b,1,['#487892','#83caca','#4d96aa','#407a90','#5397a8','#427d92','#336581','#5090a0','#38637c','#304b68'][i]);if(i>0&&i<9)for(let j=0;j<w-6;j+=5)r(x+5-b+j,y+i,1,1,i%3?'#67acb9':'#93cbbd')}
    r(x-3,y+7,4,2,'#44738c');r(x+w-1,y+7,4,2,'#5b8697')
  }
  house(66,52,73,'#f5cf9f');house(124,47,64,'#ffebb9');house(12,44,59,'#f9dfa7');house(175,31,50,'#f49e71');house(-27,33,53,'#e5a478');
  const blues=['#58bde3','#5cc3e7','#62c8e9','#6acce9','#71d2ed','#7cd8ee','#89dded','#93e4ef','#a6eaf0','#b5f0ed','#caf3e8','#d7f7e6','#dcf6df'];
  for(let j=3;j<=10;j++)r(88,4*j-5,32,4,blues[j]);c.restore()
}
