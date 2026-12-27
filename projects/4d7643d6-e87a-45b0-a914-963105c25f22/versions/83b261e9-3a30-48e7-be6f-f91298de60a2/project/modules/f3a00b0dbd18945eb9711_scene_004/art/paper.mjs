// The unused sheet is still. Both ends of every grid line lie on the same plane.
export function draw(ctx,frame,options={}) {
  const c=ctx,R=Math.round;c.save();if(!options.unit)c.scale(4,4);
  function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),h)}
  for(let j=0;j<35;j++){
    const l=134-j*.63,w=143+j;
    r(l-4,141+j,w+6,1,'#84333165');r(l-1,140+j,w+2,1,'#aa6041');
    r(l,139+j,w,1,j===34?'#e3b66b':'#fff4cf');r(l,139+j,7,1,'#ffe6b3');
    r(l+11,139+j,87-j*1.3,1,'#fff9de');r(l+w-4,139+j,4,1,'#ffedbd');
  }
  // Half-block strokes leave room for lettering in the subsequent insert.
  c.scale(.5,.5);
  const grid='#e89b7b';
  function line(i,j){return 278-.59*j+i*(13.2+.046*j)}
  for(let j=0;j<=54;j++){
    if(j%9===0)r(line(0,j),286+j,line(20,j)-line(0,j)+1,1,grid);
    else for(let i=0;i<=20;i++)r(line(i,j),286+j,1,1,grid);
  }
  r(278,283,266,1,'#e59673');c.restore();
}
