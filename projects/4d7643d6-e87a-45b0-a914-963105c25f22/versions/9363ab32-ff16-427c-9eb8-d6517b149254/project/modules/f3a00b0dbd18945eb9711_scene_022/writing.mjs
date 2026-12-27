import {gate,mix} from './pixel.mjs';
const rows=['下了一场大雨！','雨点儿一颗挨着一颗，噼里啪啦地敲着屋顶，','操场上很快就积起了一个个小水洼。','雨停了，大家都出来走走。'];
// Same nib coordinates as the earlier insert. A space is a break between strokes.
const strokes={
  下:'12d2 626e 76b9',了:'12c275 757c6e4d',一:'17d7',场:'304b 0545 0d5a 61c156d6ccbead 965b b67d',大:'15d5 7176654a2c0d 8599bcdd',雨:'11d1 1e15d5ddcebd 727d 3749 3a5c 97b9 9abc',
  点:'7076 73c3 252a 25b5ba 29b9 2b0e 5c6e 8b9e bbde',儿:'4148291c0d 919cadddda',颗:'1218585212 1555 313e 0a6a 3a0e 3a6d 71d1 a184 7a74c4ca a6aa8d6e aace',
  挨:'303d2e1d 0444 0956 9064d3 b1d4 8659 76c6 59d9 969b7d5e 9ade',着:'4152 91a0 12d2 24c4 7276 06e6 563a0d 4e48c8ce 4aca 4ccc 4ece',
  噼:'131a3a3313 615942 41626545 494d7d7949 90a1 83d3 9487 c4b7 77e7 89d9 a7ae',里:'2128b8b121 25b5 727d 1bcb 0ede',
  啪:'131a3a3313 515d4e 3565 3967 a083 838dcd c3cd 83c3 88c8',啦:'131a3a3313 505d4e 3565 3967 a0b2 74d4 86ab c6ac 7ded',地:'314b 0555 0d5a 626c7ddddb 47d3daab 909b',
  敲:'3052 0373 2527474525 090e 09797e6e 2b4b4d2d2b 9096 93d3 86d6bb8e 98de',屋:'11190d 11c1c414 26d6 7669b9 a7ca 4bcb 898e 2ede',顶:'0171 414d3e1d 71d1 a183 7a74d4da a6aa8d6e abde',
  操:'303e1d 0545 0856 7173b3b171 5558989555 a5a8d8d5a5 4bdb 9a9e 9b5e 9bde',上:'707d 75d5 0ddd',很:'4005 440a 373e 6169c9c161 65c5 696d9b 98bcde daac',快:'303e 1408 4456 54c4c9 49e9 908b5e 99bacd',
  就:'3042 0373 1565681815 384d2e 2a0c 5a6c 85e5 a08a6e a6acbddddeea c1d3',积:'5103 313e 0666 360c 375a 8288d8d282 9b6e bbde',起:'3036 0353 0757 373c 3959 192c 1c0e 2c5ddeee 71c1c676 767b9cdcda',个:'70633507 73a5d7 767e',小:'707d6e4d 350b a5db',
  水:'04555a2c0d 717d5e3d 7799dc d397',洼:'1123 0526 2a0e 9096 63c3 46e6 989d 59d9 3eee',
  停:'403305 343e 8092 52e2 6466c6c464 4858e8ea 484a 6aca 9a9e7e',家:'6072 1315 13d3c5 35b5 752809 57898d7e5e 781b 8a1e c69a 999abced',
  都:'1353 3036 0676 7147080a 282d6d6828 2b6b 929e 92d2b7d9dcbdad',出:'2226c6c2 707d 1a1dcdca',来:'23c3 3446 b496 17d7 707e 775a1d 779ace',走:'33b3 7076 16d6 767d 79c9 382c0e 3a5c8ded',
  '！':'8189 8c8d','，':'4b4d3e'
};
const close={
  场:'303b 0545 0d5a 61c156e6dcceae 965b b69b6e',颗:'1117676111 1464 313e 0969 390d 396c 81e1 b194 8b84d4db b6ba9d7e bbde',
  噼:'020a2a2202 41472b 41717444 474d7d7747 a0b2 83e3 9496 d4c6 87e7 9ada b7be',
  啪:'020b2b2202 505d4e 3474 3977 a083 838ddd 83d3dd 88d8',啦:'020b2b2202 505d4e 3474 3977 a0b2 84e4 96ac d6bd 7ded',
  敲:'3042 0373 1517676515 090e 09797e6e 2b5b5d2d2b a0a6 a3e3 86d6bb8e 98bced',
  屋:'21290e 21d1d424 36d6 6649b8 a7c9 4bcb 898d 2ede',就:'3042 0373 1565681815 484d3e2e 2a0d 5a7c 85e5 a0997d6e b6bccedeea c1e3'
};
const starts=[54,59,65,69,72,76,81,86,90,94,100,106,113];
function cell(row,col){
  const v=9*row+4.5,w=6.6+.023*v;
  return {x:139-.295*v+col*w,y:143+row*4.5,w};
}
// Return the last point actually inked, even during a partially drawn stroke.
function trace(c,ch,d,t){
  if(ch==='。'){
    const a=2*Math.PI*t;
    if(c)c.arc(5,12,2.5,0,a);return [5+2.5*Math.cos(a),12+2.5*Math.sin(a)];
  }
  const paths=(d>.22&&close[ch]||strokes[ch]).split(' ');
  let left=paths.length*t,x=0,y=0;
  for(const chain of paths){
    const count=chain.length/2-1,limit=count*Math.min(left,1);
    x=parseInt(chain[0],16)+1;y=parseInt(chain[1],16)+1;
    if(c)c.moveTo(x,y);
    for(let j=0;j<limit;j++){
      const u=Math.min(1,limit-j);
      x=mix(x,parseInt(chain[j*2+2],16)+1,u);y=mix(y,parseInt(chain[j*2+3],16)+1,u);
      if(c)c.lineTo(x,y);
    }
    if(--left<=0)break;
  }
  return [x,y];
}
function progress(f,i){return Math.max(0,Math.min(1,(f-starts[i]+1)/(starts[i+1]-starts[i])))}
export function nib(f){
  let i=0;while(i<11&&f>=starts[i+1])i++;
  const [a,b]=trace(null,rows[3][i],1,progress(f,i)),{x,y,w}=cell(3,i);
  const px=195+1.125*(x+.66+a*(w-1.32)/16-200),py=153.6+1.9215*(y+.4+b*3.72/16-139);
  const axis=195+1.125*(x+w*(.28+.45*progress(f,i))-200);
  return {px,py,axis};
}
function poly(c,points,color){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();
  if(color){c.fillStyle=color;c.fill()}else c.clip();
}
export function page(c,f){
  const d=gate(f,11,42);
  c.save();poly(c,[[134,139],[277,139],[289,173],[112.7,173]]);
  c.globalAlpha=.5-.1*d;c.fillStyle='#e5fcff';c.fillRect(110,139,180,35);
  c.globalAlpha=.32;poly(c,[[194,139],[227,139],[182,174],[149,174]],'#ffffff');
  poly(c,[[232,139],[241,139],[196,174],[187,174]],'#ffffff');
  c.globalAlpha=.38*gate(f,111,126);poly(c,[[200,156.9],[211,156.9],[206,161],[195,161]],'#fff19a');c.restore();
  rows.forEach((row,j)=>[...row].forEach((ch,i)=>{
    const t=j===3?progress(f,i):1;if(t<=0)return;
    const {x,y,w}=cell(j,i);
    c.save();c.translate(x+.66,y+.4);c.scale((w-1.32)/16,3.72/16);
    c.strokeStyle=j===3?'#38192f':'#492139';c.lineWidth=1.29+d*(close[ch]?-.09:.05)+(j===3?.12:0);
    c.lineCap='square';c.lineJoin='round';c.beginPath();trace(c,ch,d,t);c.stroke();c.restore();
  }));
}
