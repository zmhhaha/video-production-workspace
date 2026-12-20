from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import json
out=Path(__file__).resolve().parent
prev=out.parent/'第一章-二维像素首段'
a=(prev/'action.js').read_text(encoding='utf-8')
glyphs=[]
for i,ch in enumerate('今天非常热'):
    f=ImageFont.truetype('C:/Windows/Fonts/simkai.ttf',115)
    im=Image.new('L',(164,164))
    ImageDraw.Draw(im).text((82,82),ch,font=f,anchor='mm',fill=255,stroke_width=1)
    glyph=im.crop(im.getbbox())
    glyph.thumbnail((32,32),Image.Resampling.LANCZOS)
    sq=Image.new('L',(32,32))
    sq.paste(glyph,((32-glyph.width)//2,(32-glyph.height)//2))
    glyphs.append([sum(1<<x for x in range(32) if sq.getpixel((x,y))>85) for y in range(32)])
boy=(prev/'boy.js').read_text(encoding='utf-8').split('function runBoy(')[0]
boy=boy.replace('emotion,t) {','emotion,t,speech=-1) {',1)
boy=boy.replace('  if(startle||hot){', '''  if(speech>=0){
    const open=rnd(4*speech);
    if(!open){
      if(grin){r(23,28,1,1,edge);r(24,29,5,1,edge);r(29,28,1,1,edge);}
      else if(hot){r(24,29,5,1,edge);r(23,30,1,1,edge);r(29,30,1,1,edge);}
      else r(24,29,5,1,edge);
    }else{
      const width=grin?8:startle?5:6, top=29-Math.floor(open/2), left=26-Math.floor(width/2);
      r(left,top,width,open+1,K);
      if(grin)r(left+1,top,width-2,1,'#fff8d8');
      if(open>=2)r(left+1,top+1,width-2,open-1,'#973944');
      if(open>=3)r(left+1,top+open-1,width-2,1,'#ff7880');
    }
  } else if(startle||hot){''')
(out/'boy.js').write_text(boy,encoding='utf8')
room=(prev/'room.js').read_text(encoding='utf8')
st=room.index('  r(sx-11');en=room.index('  // Houses')
room=room[:st]+'''  if(t>=7.56){c.save();c.translate(sx,sy);c.scale(1.64,1.64);c.translate(-sx,-sy)}
'''+room[st:en]+'''  if(t>=7.56)c.restore();
'''+room[en:]
(out/'room.js').write_text(room,encoding='utf8')
prefix=a[a.index('function paintStory'):a.index(' function smallBrush')]+a[a.index(' function desk'):a.index(' function intro')]+a[a.index(' function shirt'):a.index(' function sleeve')]
end=a[a.index('let surface,mini'):]
sun=(out/'sun.js').read_text(encoding='utf-8-sig') if (out/'sun.js').exists() else 'function sunShot(c,t){room(c,t,0)}'
(out/'action.js').write_text('const letters='+json.dumps(glyphs)+';\n'+sun+'\n'+prefix+(out/'scene.js').read_text(encoding='utf8')+'\n'+end,encoding='utf8')
