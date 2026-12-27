import {R,gate,mix,pixels} from './pixel.mjs';

// From the window side the back of the line is a little closer to us.
// Two shoeprints in every starting pair. Each following x is the next planted ankle.
const flock=[
  {enter:62,land:86,g:151,steps:[108,118,128,137,147],at:[201,207,214,226,230,235],sky:'#66ceee',red:'#f45839'},
  {enter:68,land:94,g:154,steps:[111,121,130,139,148],at:[150,158,162,174,178,183],sky:'#76b6f1',red:'#fb7040'},
  {enter:75,land:102,g:157,steps:[114,121,127,134,141,148],at:[94,102,108,119,125,130,134],sky:'#73e1e9',red:'#e54943'}
];
const dark='#241b33',plum='#392545',blue='#25315a',indigo='#334981',sea='#347bbc',ice='#bcfbff';
const snap=x=>R(2*x)/2;
function walking(f,b){
  const {steps,at,g}=b;let j=0;
  while(f>=steps[j+1])j++;
  const u=Math.max(0,(f-steps[j])/(steps[j+1]-steps[j]));
  const arc=Math.sin(Math.PI*u),swing=gate(u,0,.94);
  const fixed=at[j+1],travel=mix(at[j],at[j+2],swing);
  const x=(fixed+mix(at[j],at[j+2],.72*u+.28*swing))/2;
  const feet=[0,1].map(side=>{
    const moving=(side===j%2);
    return {x:moving?travel:fixed,y:g-1.5*side-(moving?4.2*arc:0),side,up:moving?arc:0};
  });
  return {x,feet,bob:1.35*arc,nod:Math.sin(Math.PI*2*u),j,u};
}
function pose(f,b,i){
  const {enter,land,g,at}=b,age=f-land,run=walking(f,b);
  const u=Math.min(1,(f-enter)/(land-enter));
  const ease=[(4*u-u**4)/3,(3*u-u**3)/2,1-(1-u)**2.55][i];
  const x=snap(mix(41,run.x,ease));
  const loft=(24+1.6*i+3.4*Math.cos((f-enter)*.32+i*1.3))*(1-u**3);
  const reach=gate(age,-10,-2);
  const load=gate(age,0,2)-gate(age,2,6);
  const brace=gate(f,b.steps[0]-3,b.steps[0])-gate(f,b.steps[0],b.steps[0]+3);
  const y=snap(g-13-loft+2.4*load-run.bob+.8*brace);
  const feet=run.feet.map(a=>({ ...a, x:snap(mix(x-7+a.side*3,a.x+x-run.x,reach)),y:snap(mix(y+4,a.y-loft,reach)) }));
  const brake=gate(age,-8,-3);
  const beat=mix(Math.cos((f-enter)*.76+i*1.5-1.6),1,brake);
  const fold=gate(age,2,9);
  const tilt=R(-4*fold+3*beat*(1-fold)-5*load+3*run.nod);
  return {b,i,age,x,y,feet,loft,load,reach,beat,fold,tilt,run,brake,brace};
}

// Scanline shapes for the two long outside rectrices. Keep actual street color inside the V.
function poly(r,col,points){
  const ys=points.map(p=>p[1]);
  for(let y=Math.floor(Math.min(...ys));y<=Math.ceil(Math.max(...ys));y++){
    const xs=[];
    for(let j=0;j<points.length;j++){
      const [x0,y0]=points[j],[x1,y1]=points[(j+1)%points.length];
      if((y0>y)!==(y1>y))xs.push(R(mix(x0,x1,(y-y0)/(y1-y0))));
    }
    xs.sort((a,b)=>a-b);
    for(let k=0;k+1<xs.length;k+=2)r(xs[k],y,1+xs[k+1]-xs[k],1,col);
  }
}
function tail(c,p){
  const {r,line}=pixels(c),h=p.tilt;
  poly(r,dark,[[-12,-8],[-22,-7],[-38,h-11],[-51,h-16],[-46,h-10],[-29,h*.45],[-49,h+12],[-41,h+12],[-21,7],[-12,6]]);
  poly(r,blue,[[-16,-5],[-27,-5],[-44,h-11],[-25,h*.5],[-41,h+10],[-17,4]]);
  line(-42,h-11,-23,-4,1,sea);line(-38,h+8,-23,3,1,indigo);
  r(-32,h*.5-4,4,2,ice);r(-32,h*.5+4,4,2,'#9dcfed');
}
function farWing(c,p){
  const {r}=pixels(c),t=(1-p.fold)*(.5+.5*p.beat);
  if(t<.04)return;
  const h=R(9+46*t),s=R(26*t);
  poly(r,dark,[[-16,-2],[-16,-h*.4],[-7,-h*.67],[s-11,-h+6],[s,-h],[s-4,-h+14],[s-5,-h*.51],[11,-1]]);
  poly(r,blue,[[-13,-5],[-13,-h*.4],[-4,-h*.67],[s-4,-h+5],[s-8,-h*.49],[8,-7]]);
  poly(r,indigo,[[-10,-h*.43],[-5,-h*.62],[s-6,-h+6],[s-12,-h+16],[5,-h*.46]]);
  poly(r,sea,[[-11,-h*.44],[-5,-h*.63],[s-6,-h+6],[-4,-h*.58]]);
}
// Each rib gives (x, dorsal edge, ventral edge). Rotate through a foreshortened sail,
// then draw the same primaries along the flank as the wrist closes.
const raised=[[6,-8,0],[1,-20,3],[-7,-32,0],[-14,-39,-5],[-22,-45,-15],[-29,-48,-26],[-38,-51,-39],[-51,-54,-54]];
const level=[[6,-7,0],[1,-12,3],[-7,-15,5],[-14,-17,4],[-22,-18,2],[-29,-18,-2],[-39,-18,-10],[-51,-17,-17]];
const down=[[6,-7,2],[1,-8,13],[-7,-7,24],[-14,-3,30],[-22,4,35],[-29,13,38],[-37,23,39],[-45,39,39]];
const shut=[[6,-5,0],[3,-9,4],[-3,-11,6],[-8,-11,6],[-14,-10,5],[-20,-9,3],[-25,-7,0],[-31,-5,-5]];
function nearWing(c,p){
  const {r}=pixels(c),shape=p.beat>=0?raised:down;
  const ribs=level.map((row,j)=>row.map((v,k)=>mix(mix(v,shape[j][k],Math.abs(p.beat)),shut[j][k],p.fold)));
  for(let j=1;j<ribs.length;j++){
    const [a,b,d]=ribs[j-1],[u,v,w]=ribs[j];
    for(let x=R(a);x>R(u);x--){
      const t=(x-a)/(u-a),y=R(mix(b,v,t)),bottom=R(mix(d,w,t)),h=bottom-y+1;
      r(x,y,1,h,dark);
      if(h<5||x>=6)continue;
      r(x,y+2,1,h-4,blue);
      if(h<8)continue;
      r(x,y+2,1,R(h*.42),indigo);
      r(x,y+2,1,x<-13?1:2,sea);
      if(x>-22&&x<-6)r(x,y+2,1,1,p.b.sky);
      const z=R(y+.42*h);
      if(x<-8){
        r(x,z,1,2,'#496ba0');
        if(x>-20&&x<-12)r(x,z,1,1,'#8ac5eb');
        if(h>=13)r(x,bottom-R(h*.31),1,1,indigo);
      }else if(x<1){
        r(x,y+R(.23*h),1,2,x<-2?sea:'#4364a1');
      }
      if(x<=-12&&x>-16)r(x,z+2,1,1,ice);
    }
  }
}
function body(c,p){
  const {r,patch,oval}=pixels(c);
  oval(-1,0,22,14,dark);oval(-2,0,20,12,blue);
  oval(-4,-2,16,9,indigo);
  patch(sea,-14,-9,8,3,-9,-11,14,3,1,-10,8,3);
  patch(p.b.sky,-9,-11,10,1,-14,-9,6,1);
  poly(r,'#8db4ce',[[-21,0],[-5,1],[17,-4],[19,3],[15,8],[9,11],[6,12],[-9,12],[-16,8]]);
  poly(r,'#fff2ce',[[-19,1],[-1,1],[17,-6],[19,2],[14,8],[6,11],[-5,10],[-13,6]]);
  patch('#fffef0',-6,4,18,5,3,2,12,5,7,0,9,4,0,9,7,1);
  r(13,5,3,1,'#fff5a5');
}
function head(c,p){
  const {r,patch,oval,line}=pixels(c);
  const pitch=R(5*(1-p.reach)+p.load*2+p.brace*2+p.run.nod);
  c.save();c.translate(R(2*(1-p.reach)+p.run.nod*1.5),pitch);
  // Ink blue cap, rust gorget and a short triangular bill.
  oval(13,-11,14,13,dark);oval(14,-11,12,11,blue);
  patch(blue,1,-12,15,13,5,-7,18,7,7,-2,13,5);
  patch(indigo,3,-16,13,5,6,-20,14,5,9,-22,10,4,18,-19,5,4);
  patch(sea,5,-17,7,2,8,-20,11,3,13,-21,6,2,17,-19,5,2);
  patch(p.b.sky,6,-18,4,1,9,-20,6,2,13,-21,6,1,17,-20,3,1);
  patch(ice,9,-20,4,1,12,-21,3,1,5,-16,1,3);
  patch('#84354b',7,-4,15,6,11,0,10,4,14,4,4,2,20,-5,4,6);
  patch(p.b.red,10,-4,13,5,13,0,8,3,16,3,3,1,21,-7,4,5,22,-15,3,5);
  patch('#ff9855',14,-1,7,2,19,-3,4,3,23,-13,2,3,11,-3,3,1);
  patch('#ffcb81',19,-1,2,1,13,-2,2,1);
  patch(dark,25,-11,4,7,28,-10,3,5,30,-9,3,3,33,-8,2,2);
  patch('#ea8736',26,-9,3,3,29,-8,2,1);r(26,-9,3,1,'#ffe277');
  const blink=p.age===2||p.age===3&&p.i===1;
  if(blink){
    line(12,-8,16,-11,2,ice);line(16,-11,21,-8,2,ice);
  }else{
    const dy=p.age<4?1:0;
    oval(17,-10,6,6,dark);oval(17,-10,5,5,'#fff7db');
    oval(18,-10+dy,4,5,'#20142b');
    patch('#875064',16,-8+dy,5,2,17,-6+dy,3,1);
    r(17,-7+dy,2,1,'#f79763');r(16,-13+dy,3,3,'#ffffff');r(20,-9+dy,1,1,ice);
    line(12,-17,17,-16,1,dark);r(18,-16,3,1,dark);
  }
  patch('#f78768',6,-7,4,1,8,-6,3,1);r(7,-7,1,1,'#ffdd83');
  c.restore();
}
function leg(c,p,foot){
  const {line,r}=pixels(c);
  const side=foot.side,hip=side?4:-5,x=R(2*(foot.x-p.x)),y=R(2*(foot.y-p.y));
  const kx=R(mix(hip,x,.55))-3,ky=R(mix(8,y-1,.52));
  const color=side?'#513046':'#352035';
  line(hip-1,8,kx-1,ky,3,color);line(kx-1,ky,x-1,y-3,3,color);
  line(kx,ky+1,x,y-2,1,side?'#ac5652':'#eb8456');
  r(x-3,y-2,10,2,color);r(x-1,y-3,6,2,color);
  r(x+1,y-2,5,1,side?'#c75b3e':'#ff994f');
  if(foot.up>.48){r(x+4,y-3,4,2,color);r(x+4,y-3,3,1,'#ffb05b')}
}
function onWater(c,p){
  const {r,oval}=pixels(c),k=1-Math.min(1,p.loft/28),y=p.b.g;
  c.save();c.translate(p.x,y);c.scale(.5,.5);
  c.globalAlpha=.12+.16*k;oval(-2,1,28-7*k,4,'#284569');
  c.globalAlpha=.18*k;oval(0,3,15,2,'#423652');
  r(-15,7,28,2,blue);r(-10,9,26,1,sea);r(3,12,14,2,indigo);r(10,11,9,1,p.b.red);
  c.restore();
  for(const foot of p.feet){
    if(foot.y===y-1.5*foot.side){
      r(foot.x-1,foot.y,5,1,'#3c2c5073');
    }
  }
  const t=p.age;
  if(t>=0&&t<8){
    for(const side of [-1,1]){
      const x=p.b.at[side<0?0:1],v=y-(side>0?1.5:0);
      const h=R(4*Math.sin(t*Math.PI/7));
      r(x+side*t-2,v+1,4,1,'#7bbbc5');r(x+side*t-1,v,3,1,'#ffffff');
      if(t>0&&t<6){r(x+side*(3+t),v-h,2,1,'#4696c2');r(x+side*(3+t),v-h-1,1,1,'#f0ffff')}
    }
  }
}
export function procession(c,f){
  flock.forEach((b,i)=>{
    if(f<b.enter)return;
    const p=pose(f,b,i);onWater(c,p);
    c.save();c.translate(p.x,p.y);c.scale(.5,.5);
    farWing(c,p);tail(c,p);
    if(p.reach>0){leg(c,p,p.feet[1]);leg(c,p,p.feet[0])}
    body(c,p);head(c,p);nearWing(c,p);c.restore();
  });
}
