import {gate,key} from './pixel.mjs';
// The same dry pen paths, in fifteenths of an em, at both viewing distances.
const rows=['下了一场大雨！','雨点儿一颗挨着一颗，噼里啪啦地敲着屋顶，','操场上很快就积起了一个个小水洼。'];
const strokes={
  下:'12d2 626e 76b9',了:'12c275 757c6e4d',一:'17d7',场:'304b 0545 0d5a 61c156d6ccbead 965b b67d',大:'15d5 7176654a2c0d 8599bcdd',雨:'11d1 1e15d5ddcebd 727d 3749 3a5c 97b9 9abc',
  点:'7076 73c3 252a 25b5ba 29b9 2b0e 5c6e 8b9e bbde',儿:'4148291c0d 919cadddda',颗:'1218585212 1555 313e 0a6a 3a0e 3a6d 71d1 a184 7a74c4ca a6aa8d6e aace',
  挨:'303d2e1d 0444 0956 9064d3 b1d4 8659 76c6 59d9 969b7d5e 9ade',着:'4152 91a0 12d2 24c4 7276 06e6 563a0d 4e48c8ce 4aca 4ccc 4ece',
  噼:'131a3a3313 615942 41626545 494d7d7949 90a1 83d3 9487 c4b7 77e7 89d9 a7ae',里:'2128b8b121 25b5 727d 1bcb 0ede',
  啪:'131a3a3313 515d4e 3565 3967 a083 838dcd c3cd 83c3 88c8',啦:'131a3a3313 505d4e 3565 3967 a0b2 74d4 86ab c6ac 7ded',地:'314b 0555 0d5a 626c7ddddb 47d3daab 909b',
  敲:'3052 0373 2527474525 090e 09797e6e 2b4b4d2d2b 9096 93d3 86d6bb8e 98de',屋:'11190d 11c1c414 26d6 7669b9 a7ca 4bcb 898e 2ede',顶:'0171 414d3e1d 71d1 a183 7a74d4da a6aa8d6e abde',
  操:'303e1d 0545 0856 7173b3b171 5558989555 a5a8d8d5a5 4bdb 9a9e 9b5e 9bde',上:'707d 75d5 0ddd',很:'4005 440a 373e 6169c9c161 65c5 696d9b 98bcde daac',快:'303e 1408 4456 54c4c9 49e9 908b5e 99bacd',
  就:'3042 0373 1565681815 384d2e 2a0c 5a6c 85e5 a08a6e a6acbddddeea c1d3',积:'5103 313e 0666 360c 375a 8288d8d282 9b6e bbde',起:'3036 0353 0757 373c 3959 192c 1c0e 2c5ddeee 71c1c676 767b9cdcda',个:'70633507 73a5d7 767e',小:'707d6e4d 350b a5db',
  水:'04555a2c0d 717d5e3d 7799dc d397',洼:'1123 0526 2a0e 9096 63c3 46e6 989d 59d9 3eee'
};
const close={
  场:'303b 0545 0d5a 61c156e6dcceae 965b b69b6e',颗:'1117676111 1464 313e 0969 390d 396c 81e1 b194 8b84d4db b6ba9d7e bbde',
  噼:'020a2a2202 41472b 41717444 474d7d7747 a0b2 83e3 9496 d4c6 87e7 9ada b7be',
  啪:'020b2b2202 505d4e 3474 3977 a083 838ddd 83d3dd 88d8',啦:'020b2b2202 505d4e 3474 3977 a0b2 84e4 96ac d6bd 7ded',
  敲:'3042 0373 1517676515 090e 09797e6e 2b5b5d2d2b a0a6 a3e3 86d6bb8e 98bced',
  屋:'21290e 21d1d424 36d6 6649b8 a7c9 4bcb 898d 2ede',就:'3042 0373 1565681815 484d3e2e 2a0d 5a7c 85e5 a0997d6e b6bccedeea c1e3'
};
function mark(c,ch,x,y,w,h,detail){
  c.save();c.translate(x,y);c.scale(w/16,h/16);
  c.strokeStyle='#492139';c.lineWidth=1.29+detail*(close[ch]?-.09:.05);c.lineCap='square';c.lineJoin='round';c.beginPath();
  if(ch==='。')c.arc(5,12,2.5,0,2*Math.PI);
  else {
    const path=ch==='！'?'8189 8c8d':ch==='，'?'4b4d3e':(detail>.22&&close[ch]||strokes[ch]);
    for(const chain of path.split(' '))for(let i=0;i+1<chain.length;i+=2){
      const a=parseInt(chain[i],16)+1,b=parseInt(chain[i+1],16)+1;
      if(!i)c.moveTo(a,b);else c.lineTo(a,b);
    }
  }
  c.stroke();c.restore();
}
function cell(row,col){
  const v=9*row+4.5,w=6.6+.023*v;
  return {x:139-.295*v+col*w,y:143+row*4.5,w};
}
export function writing(c,detail=0){
  rows.forEach((row,j)=>[...row].forEach((ch,i)=>{
    const {x,y,w}=cell(j,i);mark(c,ch,x+.66,y+.4,w-1.32,3.72,detail);
  }));
}
// The light is on the row being read. The raised index stays in the empty lane below both rows.
export function search(f){
  const [col,row,lift]=key(f,[[0,-1.9,1,7],[9,-1.9,1,7],[15,3.6,1,5],[23,8.5,1,5],[28,10.5,1,6],[34,13.55,1,5],[36,15.1,1,6],[42,4.7,2,6],[49,12.6,2,2.5],[53,15.34,2,0],[78,15.34,2,0],[82,11.3,2,8],[88,-2.4,2,9]]);
  const {x,y,w}=cell(row,col);
  const worldX=195+1.125*(x-200),worldY=153.6+1.9215*(156.5-139);
  return {x,y,w,ix:48+(worldX-57)/.91,iy:136+(worldY-136)/.91+1.6+lift};
}
function poly(c,points,color){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();
  if(color){c.fillStyle=color;c.fill()}else c.clip();
}
export function paperLight(c,detail,f,q){
  c.save();poly(c,[[134,139],[277,139],[289,173],[112.7,173]]);
  c.globalAlpha=detail?.4:.5;c.fillStyle='#e5fcff';c.fillRect(110,139,180,35);
  c.globalAlpha=.32;
  poly(c,[[194,139],[227,139],[182,174],[149,174]],'#ffffff');
  poly(c,[[232,139],[241,139],[196,174],[187,174]],'#ffffff');
  if(detail){
    const old=cell(0,4),hot=gate(f,1,7)-gate(f,10,19)+gate(f,56,65)-gate(f,78,88);
    c.globalAlpha=.82*hot;
    poly(c,[[old.x+.95,143.4],[old.x+old.w+.34,143.4],[old.x+old.w-.15,147.45],[old.x-.25,147.45]],'#ffda6f');
    c.fillStyle='#ffad3b';c.fillRect(old.x+.24,146.94,old.w-.75,.46);
    const sun=gate(f,56,61)-gate(f,61,67);
    c.fillStyle='#fffef2';c.fillRect(old.x+old.w-1.8*sun,143,3.6*sun,.44);c.fillRect(old.x+old.w-.28,143-sun*1.15,.56,sun*2.3);
    const strength=gate(f,10,14)-gate(f,36,38)+gate(f,40,43)-gate(f,56,65);
    const spread=1-.62*gate(f,49,53);
    for(let i=0;i<4;i++){
      c.globalAlpha=(i===3?.56:.2)*strength;
      const a=(1.8-i*.36)*q.w*spread;
      c.fillStyle='#ffd359';c.fillRect(q.x-a,q.y+.43,2*a,3.99);
    }
    c.globalAlpha=.9*strength;c.fillStyle='#ff9e38';c.fillRect(q.x-q.w*.62,q.y+4.13,q.w*1.12,.44);
    c.globalAlpha=.2*(gate(f,9,15)-gate(f,78,86));
    c.fillStyle='#97627a';c.fillRect(q.x-3.5,156.8,5.6,2.6);c.fillRect(q.x-6,159.4,18,11);
  }
  c.restore();
}
