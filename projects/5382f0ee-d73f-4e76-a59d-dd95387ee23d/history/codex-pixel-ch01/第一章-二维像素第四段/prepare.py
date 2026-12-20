from pathlib import Path
import json
from PIL import Image, ImageDraw, ImageFont
root=Path(__file__).resolve().parent
v2=root.parent/'第一章-二维像素第二段'
v3=root.parent/'第一章-二维像素第三段'
def read(path): return path.read_text(encoding='utf-8-sig')
def part(s,a,b): return s[s.index(a):s.index(b,s.index(a))]
def put(p,s): (root/p).write_text(s,encoding='utf-8')
put('boy.js',read(v3/'boy.js'))
put('room.js',read(v3/'room.js').replace('c.scale(1.64,1.64)','c.scale(t>17?2.18:1.64,t>17?2.18:1.64)'))
source=read(v2/'action.js')
prev=read(v3/'scene.js')
art=source[:source.index('function sunShot')]
if (root/'sun.js').exists():
    art+=read(root/'sun.js')
else:
    art+=part(source,'function sunShot','function paintStory')
art+='\n'+part(source,'function paintStory',' const cues=')+part(source,' const paper=',' function finger(')+part(source,' function pen(',' const grid=')+part(source,' function water(',' function boySweat(')
art+=' const lip=0;\n'+part(prev,' const night=',' function popOut(').replace('arc(3.4,3.53)','arc(3.59,3.72)')
# Match the final position of the previous shot.
art+=" function lastShoe(t){const e=()=>1,arc=()=>0;\n"+part(prev,' function treat()','\n c.save();c.imageSmoothingEnabled=false;')+'\n treat();}\n'
font=ImageFont.truetype('C:/Windows/Fonts/simkai.ttf',100)
im=Image.new('L',(128,128))
ImageDraw.Draw(im).text((64,64),'滋',font=font,anchor='mm',fill=255,stroke_width=2)
im=im.crop(im.getbbox()).resize((26,26),Image.Resampling.LANCZOS)
mask=[sum(1<<x for x in range(26) if im.getpixel((x,y))>=95) for y in range(26)]
art+=' const soundInk='+json.dumps(mask)+';\n'
put('action.js',art+read(root/'scene.js')+'\n'+source[source.index('let surface,mini,'):])
qa=read(v3/'qa.cjs')
times=[0,.6,1.14,1.62,1.98,2.42,2.88,3.34,3.72,4.16,4.62,5.14,5.7,6.14,6.38,6.79,7.1,7.69,8.16,8.75,9.22,9.64,9.87,10.27]
put('qa.cjs',qa[:qa.index('const times=')]+'const times='+json.dumps(times)+';\n'+qa[qa.index('times.forEach'):])
