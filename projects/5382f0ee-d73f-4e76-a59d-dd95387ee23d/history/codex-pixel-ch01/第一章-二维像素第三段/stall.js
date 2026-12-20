function stallShot(c,t){
 c.save();
 const S=Math.sin,R=Math.round,m='502b3d',skin='ffc38a',lite='ffe2a8',shade='e98861',hair='302238',white='fff7da',red='ed4545',mint='57d9af';
 function r(x,y,w,h,a){if(w>0&&h>0){c.fillStyle='#'+a;c.fillRect(R(x),R(y),R(w),R(h))}}
 function e(a,b){const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)}
 function bar(x,y,u,v,w,a){let n=Math.max(1,Math.abs(u-x),Math.abs(v-y));for(let j=0;j<=n;j++)r(x+(u-x)*j/n-w/2,y+(v-y)*j/n-w/2,w,w,a)}
 function box(x,y,w,h,a,b=m,d=2){r(x,y,w,h,b);r(x+d,y+d,w-d*2,h-d*2,a)}
 const reach=e(7.74,8.55),lean=e(8.18,8.96),lick=e(8.61,9.11);
 // A sunlit street behind the cart.
 r(0,0,320,180,'79dafa');r(0,18,320,61,'9aeaf6');r(0,32,320,51,'c9f4eb');
 for(let j=0;j<6;j++){
   let x=56*j+Math.floor(t*3),y=13+S(j*2)*9;r(x,y,35,3,'fffce5');r(x+10,y-6,17,7,'fffce5')
 }
 for(let j=0;j<9;j++){
   let x=j*42-15,y=38+(j*7%15);
   r(x,y,40,53,'f9dcab');r(x,y,8,53,'c5ab94');
   for(let i=0;i<5;i++)r(x-2+i*3,y-3*i,45-i*6,4,i?'5eb3bd':'438697');
   r(x+11,y-11,20,2,'87d3c3');
   for(let k=0;k<4;k++)for(let i=0;i<3;i++){let a=x+10+k*7,b=y+8+i*11;r(a,b,5,8,'75b2b2');r(a,b,4,3,'aae1ce')}
 }
 r(0,86,320,21,'88b35a');
 for(let j=0;j<18;j++){let x=j*19,y=77+R(4*S(j*2));r(x,y,25,17,'4ba16b');r(x+3,y-4,13,12,'8cce58');r(x+5,y-4,7,3,'d7eb75')}
 for(let x of [124,302]){
   r(x-4,56,8,41,'865857');r(x-4,56,3,41,'e49258');
   for(let j=0;j<4;j++){let a=x-27+j*13,b=44+R(S(j*2)*8);r(a,b,22,25,'308474');r(a-1,b-6,20,24,'59ba66');r(a+4,b-10,14,14,'9cd14a');r(a+3,b-10,7,5,'e0ed6d')}
 }
 r(0,95,320,6,'ffe0a2');r(0,101,320,6,'c98668');r(0,107,320,73,'ecb77c');
 for(let j=0;j<5;j++)for(let i=-1;i<7;i++){const x=i*60+j%2*30,y=108+j*16;r(x,y,59,15,['ffdf9f','f8d596','ffe4a9'][(i+1+j*2)%3]);r(x+3,y,55,1,'ffecba');r(x+12,y+8,6,2,'d59d6e44')}
 r(0,0,320,180,'fff9d52b');r(0,145,160,12,'ba796f80');r(0,138,121,19,'96586955');
 // Wheels, painted trim, canopy.
 for(let x of [22,124]){
   r(x-11,127,22,27,'36243a');r(x-14,131,28,19,'36243a');box(x-9,132,18,17,'fdda96','745060');box(x-4,136,8,8,'f08b44')
 }
 box(-6,85,156,54,'ea5848');r(0,90,141,37,'f77153');r(0,128,147,7,'a73943');r(0,132,145,2,'ffc768');
 for(let i=0;i<10;i++){r(4+i*14,94,2,33,'fb8757');r(7+i*14,94,1,33,'db5448')}
 for(let x of [4,131]){box(x,28,8,61,'b35d47');r(x+2,33,2,51,'ffad62')}
 box(-7,82,165,11,'ffcf75');r(0,84,155,3,white);
 for(let j=0;j<5;j++){
   let x=10+j*23;
   box(x,71,23,13,'a9e1de','467988');r(x+2,68-j%2*4,19,8,['ffd476','ffa2ae','8cd9b2','ae7066','fff1ac'][j]);
   r(x+5,66-j%2*4,11,3,white);r(x+2,73,19,2,'edffff')
 }
 r(0,40,153,43,'bff5ff23');r(151,40,2,42,'538395');r(9,46,2,31,'effcff');r(145,42,3,37,'b1eef2');
 for(let j=0;j<4;j++)bar(27+j*36,65,36+j*36,53,2,'fffbeaab');
 for(let j=0;j<9;j++){
   let x=-6+18*j,y=32+R(S(j*.7+t*5));
   r(x,0,18,y,j%2?'fff5d6':'ef544a');r(x+1,4,5,y-7,j%2?'ffffef':'ff8262');
   r(x,y,18,10,j%2?'e4b98e':'bb3546');r(x+2,y+9,14,4,j%2?'e4b98e':'bb3546');r(x,y,18,2,'ffe9a4');
 }
 // Painted strawberry cone emblem.
 r(46,96,53,30,'a93347');r(49,93,47,35,'a93347');r(51,95,43,31,white);r(48,99,49,24,white);
 for(let j=0;j<6;j++)r(65+j,110+j*2,15-j*2,2,'d48238');
 r(62,102,21,8,'ff809a');r(65,99,15,6,'ff809a');r(69,97,5,4,'db3852');
 // Heat ripples.
 for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   let yy=R((140+t*25+j*27)%67);r(164+j*39+S(t*11+k+j)*2,102-yy-k*3,2,3,'ffffd3a8')
 }
 // Girl's weight shifts forward onto the left sneaker.
 r(174,155,88,7,'ad6c7177');r(182,156,71,4,'a3556477');
 function limb(x,y,a,b,w){bar(x,y,a,b,w+4,m);bar(x,y,a,b,w,shade);bar(x-1,y-1,a-1,b-1,w-2,skin)}
 limb(228,115,207,145,10);limb(245,115,248,145,10);
 function shoe(x,y){
   box(x+12,y-10,14,14,white);r(x+14,y-6,10,2,'ff7662');
   box(x+6,y-1,22,14,'b72e48');box(x,y+3,28,12,red);
   r(x+8,y+1,17,9,red);r(x+2,y+5,10,6,white);r(x+5,y+3,6,3,white);r(x+2,y+10,24,3,'ffd9af');
   r(x+12,y+3,6,2,white);r(x+14,y+6,6,2,white)
 }
 shoe(185,144);shoe(229,144);
 const x=R(246-6*lean),b=R(2*S(t*7)-reach*3+lean*4);
 const cx=R(185+15*reach),cy=R(78-21*reach+2*lean),hx=cx+4,hy=cy+22;
 // Blouse and dress.
 box(x-21,74+b,37,31,white);box(x+10,79+b,13,19,white);
 limb(x+17,97+b,x+20,111+b,8);box(x+13,107+b,14,13,skin);
 box(x-16,80+b,28,27,mint);
 for(let a of [x-17,x+5]){box(a,76+b,8,17,'36bca1');r(a+2,88+b,4,4,'ffe480')}
 for(let k=0;k<6;k++){
   let w=k*2+15;r(x-w-4,98+b+4*k,2*w+3,6,m);r(x-w-2,98+b+4*k,2*w-1,4,k===5?'258c88':'45caa9');
   r(x-w+1,98+b+4*k,9,4,'85efc0');r(x+5+k,98+b+4*k,4,4,'259b8b')
 }
 r(x-24,117+b,44,2,'e4ffbe');
 box(x-29,82+b,15,16,white);
 limb(x-22,95+b,hx,hy,9);
 // Black bob with pink ribbons.
 const X=x+2-R(lean),Y=R(45+b);
 function bow(a,d){
   box(a-10,d-7,10,16,'ff6082');box(a,d-5,9,12,'ec3d6a');r(a-7,d-4,4,4,'ffa6ad');r(a-2,d-2,6,6,'ff9da6')
 }
 r(X+22,Y+3,19,21,hair);r(X+29,Y+17,16,16,hair);r(X+33,Y+30,9,8,hair);
 r(X+26,Y+9,5,12,'523450');bow(X+31,Y+3+R(S(t*11)*2));
 r(X-32,Y-23,62,48,hair);r(X-26,Y-29,50,59,hair);r(X-29,Y-26,56,50,hair);
 r(X-31,Y-21,44,12,'59374a');r(X-24,Y-26,36,9,'503248');
 r(X-26,Y-21,10,3,'95615c');r(X-14,Y-21,15,3,'75475b');r(X+5,Y-21,6,3,'714253');
 box(X-31,Y-6,50,37,skin);r(X-29,Y-4,38,27,'ffd397');r(X-26,Y+23,33,4,'ffbe89');
 box(X+14,Y+6,12,15,skin);r(X+16,Y+9,6,7,shade);
 for(let j=0;j<7;j++){let h=[8,4,4,7,4,7,19][j];r(X-32+j*7,Y-11,7,h,hair)}
 r(X+16,Y-13,5,25,hair);r(X+20,Y+21,9,13,hair);r(X+25,Y-8,3,13,'593b56');
 bow(X-25,Y-19);
 const blink=t>8.01&&t<8.14||t>8.93&&t<9.04;
 for(let a of [X-24,X-4]){
   r(a-1,Y+1-R(lean*2),8,2,'723943');
   if(!blink){r(a,Y+5,8,10,'fff5d6');r(a-1,Y+5,6,10,hair);r(a,Y+6,2,3,'fffbee');r(a,Y+12,4,2,'884140')}
   else{r(a-2,Y+10,9,2,m);r(a,Y+8,5,2,m)}
   r(a-2,Y+16,9,4,'ff8e7d')
 }
 r(X-19,Y+19,11,3+R(6*lick),'933e49');r(X-17,Y+21,6,1+R(5*lick),'fa777c');
 if(lick>.3){r(X-18-R(8*lick),Y+22,R(9*lick),4,'ae394c');r(X-18-R(7*lick),Y+22,R(8*lick),3,'ff8594')}
 const dy=R(8*e(7.68,8.7));r(X+8,Y+3+dy,5,8,'4abfe2');r(X+9,Y+1+dy,3,6,'b6ffff');r(X+10,Y+4+dy,2,3,'ffffff');
 // Waffle held upright. Drip forms on the free edge above the white toe.
 for(let j=0;j<12;j++){
   const w=12-R(j*.86),yy=cy+8+2*j;
   r(cx-w-1,yy,2*w+2,2,'93432d');r(cx-w+1,yy,2*w-2,2,'f4ae4c');
   for(let k=1-w;k<w-1;k++)if((j*2+k)%7===0||(j*2-k)%7===0)r(cx+k,yy,1,2,'bf6736')
 }
 box(cx-6,cy+19,18,12,skin);r(cx+6,cy+16,6,8,skin);r(cx-3,cy+21,5,2,lite);r(cx-4,cy+25,8,1,shade);
 box(cx-12,cy+9,24,6,'ffe28c','a95436',1);
 const rim='8b3656';
 r(cx-16,cy-7,32,18,rim);r(cx-11,cy-13,22,26,rim);r(cx-14,cy-10,28,21,rim);
 r(cx-14,cy-6,28,15,'df507a');r(cx-10,cy-11,20,21,'ff87ac');r(cx-12,cy-8,24,14,'ff87ac');r(cx-14,cy-4,27,9,'ff87ac');
 r(cx-9,cy-8,10,3,'ffdae0');r(cx-11,cy-5,4,4,'ffdae0');r(cx+4,cy-5,3,2,'df507a');r(cx-4,cy+2,3,2,'de345f');
 let drip=R(13*e(8.42,9.27));r(cx-15,cy+5,6,6+drip,rim);r(cx-14,cy+4,4,6+drip,'ff87ac');
 if(drip>2){r(cx-16,cy+6+drip,8,6,rim);r(cx-15,cy+6+drip,6,5,'ff87ac');r(cx-14,cy+7+drip,2,2,'ffdae0')}
 c.restore()
}
