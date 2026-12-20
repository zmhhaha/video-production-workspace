from pathlib import Path
import json
from PIL import Image,ImageFont,ImageDraw
parent=Path(__file__).resolve().parent
prev=parent.parent/'第一章-二维像素第二段'
for f in ['boy.js','room.js']:
    (parent/f).write_bytes((prev/f).read_bytes())
text=(prev/'action.js').read_text(encoding='utf-8')
art=text[:text.index(' const cues=')]+text[text.index(' const paper='):text.index(' function finger(')]+text[text.index(' function heldBrush('):text.index(' function boySweat(')]
end=text[text.index('let surface,mini,'):]
font=ImageFont.truetype('C:/Windows/Fonts/simkai.ttf',100)
marks=[]
for ch in '逗号':
    im=Image.new('L',(144,144))
    ImageDraw.Draw(im).text((72,72),ch,font=font,anchor='mm',fill=255,stroke_width=1)
    g=im.crop(im.getbbox())
    g.thumbnail((24,24),Image.Resampling.LANCZOS)
    dst=Image.new('L',(24,24));dst.paste(g,((24-g.width)//2,(24-g.height)//2))
    marks.append([sum(1<<x for x in range(24) if dst.getpixel((x,y))>83) for y in range(24)])
stall=(parent/'stall.js').read_text(encoding='utf-8-sig') if (parent/'stall.js').exists() else 'function stallShot(c,t){room(c,t,0)}'
scene=(parent/'scene.js').read_text(encoding='utf8')
(parent/'action.js').write_text(stall+'\nconst nameMarks='+json.dumps(marks)+';\n'+art+scene+'\n'+end,encoding='utf8')
qa=(prev/'qa.cjs').read_text(encoding='utf-8')
qa=qa[:qa.index('const times=')]+'const times=[.0,.25,1,1.6,2.18,2.89,3.42,4.03,4.96,5.36,6.45,7.35,7.88,8.98,9.58,10.36,10.92,11.18,11.41,11.67,11.84,12.5,13.18,13.83]\n'+qa[qa.index('times.forEach'):]
(parent/'qa.cjs').write_text(qa,encoding='utf8')
