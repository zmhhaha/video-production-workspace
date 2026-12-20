from pathlib import Path
import json
root=Path(__file__).resolve().parent
v3=root.parent/'第一章-二维像素第三段'
v4=root.parent/'第一章-二维像素第四段'
def read(p): return p.read_text(encoding='utf-8-sig')
def part(s,a,b): return s[s.index(a):s.index(b,s.index(a))]
def put(p,s): (root/p).write_text(s,encoding='utf8')
for name in ['boy.js','room.js']:
    put(name,read(v4/name))
s=read(v4/'action.js')
# Continue the street beyond the ice cream stand, keeping houses and bricks in perspective.
stall=read(v3/'stall.js').replace('320,','700,').replace('j<9;j++){\n   let x=j*42','j<18;j++){\n   let x=j*42').replace('j<18;j++){let x=j*19','j<38;j++){let x=j*19').replace('[124,302]','[124,302,525,644]').replace('j<6;j++){\n   let x=56','j<12;j++){\n   let x=56').replace('i<7;i++','i<13;i++')
stall=stall.replace('const reach=e(7.74,8.55),lean=e(8.18,8.96),lick=e(8.61,9.11);','const reach=.13,lean=.25,lick=0;')
stall=stall.replace('let drip=R(13*e(8.42,9.27));','let drip=3;').replace('shoe(185,144);','shoe(185,144);r(188,146,8,3,"fc80a6");r(191,148,3,4,"ff7495");').replace('const blink=t>8.01&&t<8.14||t>8.93&&t<9.04;', 'const blink=t>1.15&&t<1.28||t>9.66&&t<9.81;').replace('r(a-1,Y+5,6,10,hair);r(a,Y+6,2,3,','r(a+3,Y+5,6,10,hair);r(a+4,Y+6,2,3,').replace('r(a,Y+12,4,2','r(a+4,Y+12,4,2')
stall=stall.replace(' // Wheels, painted trim, canopy.',""" c.save();
 if(t>8){c.translate(-8,45);c.scale(.70,.70)}
 // Wheels, painted trim, canopy.""").replace(' // Girl\'s weight shifts forward onto the left sneaker.',""" if(t>1.35&&t<6){c.restore();c.restore();return}
 // Girl in profile.""").replace(' c.restore()\n}', ' c.restore();c.restore()\n}')
art=stall+'\n'+s[:s.index('function paintStory')]+'\n'
art+=read(root/'egg.js') if (root/'egg.js').exists() else 'function egg(c,t){c.fillStyle="#374355";c.fillRect(-113,-60,226,120);}'
art+='\n'+part(s,'function paintStory',' function pen(')+part(s,' function water(',' const lip=0;')
art+=part(s,' const soundInk=',' const cues=')
art+=read(root/'count.js') if (root/'count.js').exists() else ''
art+='\n'+read(root/'scene.js')+'\n'
spirit=part(s,' const night=',' function lastShoe(')
spirit=spirit.replace('for(let k of [-1,1]){','if(gesture!==3)for(let k of [-1,1]){',1).replace('arc(.68,.81)+arc(2.26,2.4)+arc(3.59,3.72)+arc(5.68,5.82)','arc(.31,.46)+arc(3.91,4.05)+arc(6.39,6.51)+arc(8.8,8.95)+arc(10.42,10.55)')
art+=spirit
art+="""
 function pickUp(){
    const time=t; const voice=0;
    function reprise(t){
      const e=()=>1,arc=()=>0;
"""+part(s,' function listen()','\n c.save();c.imageSmoothingEnabled=false;').replace("if(k<=0)continue;","if(k<=0)continue;").replace('for(let j=0;j<2;j++){\n     let a=j===0?9.75','c.globalAlpha=1-clamp(time/.23);for(let j=0;j<2;j++){\n     let a=j===0?9.75').replace('water(x+44','c.globalAlpha=1;water(x+44')+"""
      listen()
    }
    reprise(10.458+time)
 }
"""
art+=part(s,' function notebook()','   function stamp(').replace('function notebook()','function backdrop()')+' }\n'
art+=read(root/'cuts.js')+'\n'+s[s.index('let surface,mini,'):]
put('action.js',art)
qa=read(v4/'qa.cjs')
times=[0,.48,.82,1.07,1.33,1.58,2.06,2.53,3.14,3.67,4.6,5.13,5.64,6.12,6.87,7.25,7.7,8.28,9.25,9.79,10.22,10.74,11.04,11.39]
put('qa.cjs',qa[:qa.index('const times=')]+'const times='+json.dumps(times)+';\n'+qa[qa.index('times.forEach'):])

