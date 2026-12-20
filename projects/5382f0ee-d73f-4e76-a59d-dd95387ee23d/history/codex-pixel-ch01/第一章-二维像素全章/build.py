from pathlib import Path
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
os.chdir(Path(__file__).parent)
v5=Path('../第一章-二维像素第五段')
v4=Path('../第一章-二维像素第四段')
v3=Path('../第一章-二维像素第三段')
def read(p):return Path(p).read_text(encoding="utf-8-sig")
def part(s,a,b): return s[s.index(a):s.index(b,s.index(a))]
def optional(p,fallback=''):return read(p) if Path(p).exists() else fallback
info=json.loads(read('scenes.json'))
s=read(v5/'action.js')
d=read(v4/'action.js')
prev=read(v3/'scene.js')
def fontmap(text):
    font=ImageFont.truetype('C:/Windows/Fonts/simkai.ttf',100)
    m={}
    for ch in sorted(set(text)):
        if ch.isspace():continue
        im=Image.new('L',(144,144))
        ImageDraw.Draw(im).text((72,72),ch,font=font,anchor='mm',fill=255,stroke_width=1)
        if not im.getbbox():continue
        g=im.crop(im.getbbox())
        a=12 if ch in '，。、' else 29
        g.thumbnail((a,a),Image.Resampling.LANCZOS)
        dst=Image.new('L',(32,32));dst.paste(g,(3,18) if a==12 else ((32-g.width)//2,(32-g.height)//2))
        m[ch]=[sum(1<<x for x in range(32) if dst.getpixel((x,y))>86) for y in range(32)]
    return json.dumps(m,ensure_ascii=False,separators=(',',':'))
def build(n):
    row=info[n-1]
    v=[read(v5/'room.js'),read(v5/'boy.js'), s[:s.index('function paintStory')]]
    if n in [7,8,12]:v.append(optional('sun7.js','function hotSun(c,t){sunShot(c,11+t)}'))
    if n in [6,9,10]:
        v.append(read(v3/'stall.js').replace('function stallShot','function originalStall'))
    v.append(part(s,'function paintStory',' const cues='))
    v.append(part(d,' function pen(',' function water('))
    v.append(' const cues='+json.dumps(row['cues'])+';\n const voice=Math.max(...cues.map((v,j)=>arc(v-.025,v+Math.min(.25,(cues[j+1]||'+str(row['seconds'])+')-v)))); const lip='+('voice;' if n in [8,10] else '0;'))
    v.append(part(s,' function street()',' function hiss()'))
    v.append(part(s,' const night=',' function pickUp()'))
    v.append(part(s,' function backdrop()',' function tease()'))
    if n in [6,9,10]:
        v.append("function flashback(t){const e=(a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)},arc=(a,b)=>S(P*clamp((t-a)/(b-a)));"+part(prev,' function treat()','\n c.save();c.imageSmoothingEnabled=false;')+"\nif(t<9.30)originalStall(c,t);else treat()}")
    if n in [6,7]:v.append(optional('hover.js','function hoverPage(t){backdrop()}'))
    if n in [9,10]:v.append(optional('page9.js'))
    if n in [11,12]:v.append(optional('finale.js'))
    v.append("""function textLine(str,x,y,size,color=navy){
      let i=0;
      for(const ch of str){
        const data=characterBits[ch];
        if(size<25){
          const side=R(size);
          if(data)for(let v=0;v<side;v++)for(let u=0;u<side;u++){
            let hits=0;
            for(let k=0;k<3;k++){
              const row=data[Math.floor(32*(v+(k+.5)/3)/side)];
              for(let l=0;l<3;l++)if(row&(1<<Math.floor(32*(u+(l+.5)/3)/side)))hits++;
            }
            if(hits>0){
              const prev=c.globalAlpha;
              c.globalAlpha=prev*Math.min(1,hits/6);
              b(x+i*size+u,y+v,1,1,color);c.globalAlpha=prev;
            }
          }
          i++; continue;
        }
        if(data)for(let j=0;j<32;j++)for(let l=0;l<32;l++)if(data[j]&(1<<l)){
          const X=R(x+size*(i+l/32)),Y=R(y+size*j/32);
          b(X,Y,Math.max(1,R(x+size*(i+(l+1)/32))-X),Math.max(1,R(y+size*(j+1)/32)-Y),color)
        }
        i++;
      }
    }""")
    v+=['c.save(); c.imageSmoothingEnabled=false;\n{', read('s%d.js'%n),'}\nc.restore();\n}',s[s.index('let surface,mini,'):]]
    if n==6:
        for idx,block in enumerate(v):
            timer="const e=(a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)},arc=(a,b)=>S(P*clamp((t-a)/(b-a)));"
            v[idx]=block.replace("function countBoy(c,t) {","function countBoy(c,t) {"+timer).replace("'happy',t,0);","'happy',t,voice);").replace("function chef(x,y,z,look){","function chef(x,y,z,look,t){"+timer).replace("function street(){","function street(t){"+timer)
    import re
    chars=''.join(re.findall(r'[\u4e00-\u9fff，。！？“”…、：]',''.join(v)))+'。？！，“”……、'+''.join(it['narration'] for it in info[1:])
    v.insert(0,'const characterBits='+fontmap(chars)+';')
    Path('part%02d.mjs'%n).write_text('\n'.join(v)+'\n',encoding='utf8')
if __name__=='__main__':
    for x in sys.argv[1:]:build(int(x))

