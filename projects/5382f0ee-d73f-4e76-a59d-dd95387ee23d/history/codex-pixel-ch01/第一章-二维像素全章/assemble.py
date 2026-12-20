from pathlib import Path
import os,sys,subprocess as sp,json,hashlib,numpy as np,wave,shutil
os.chdir(Path(__file__).resolve().parent)
info=json.loads(Path("scenes.json").read_text(encoding="utf8"))
short=['首','第二','第三','第四','第五']
clips=[Path('../第一章-二维像素'+s+'段/'+n+'.mp4') for s,n in zip(short,('first','second','third','fourth','fifth'))]+[Path('part%02d.mp4'%i) for i in range(6,13)]
target=Path('观看版')
singles=target/'分段'
singles.mkdir(parents=True,exist_ok=True)
def sh(*args,cap=False):
    return sp.run(args,stdout=sp.PIPE if cap else None,check=True).stdout
def probe(f):
    return json.loads(sh('ffprobe','-v','error','-show_chapters','-show_streams','-of','json',f,cap=True))
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
def audio(f):return np.frombuffer(sh('ffmpeg','-xerror','-v','error','-i',f,'-map','0:a','-ac','1','-ar','48000','-f','f32le','-',cap=True),dtype='<f4')
def corr(a,b):
    return float((a@b)/np.sqrt((a@a)*(b@b)))
def checkMedia(f,n):
    a=probe(f)
    v=next(s for s in a['streams'] if s['codec_type']=='video')
    w=next(s for s in a['streams'] if s['codec_type']=='audio')
    assert int(v['nb_frames'])==n and abs(float(v['duration'])-n/24)<.002 and abs(float(w['duration'])-n/24)<.003
    assert (v['width'],v['height'],v['avg_frame_rate'],w['sample_rate'])==(1280,720,'24/1','48000')
    return a
def verify(k,master):
    f,row=clips[k],info[k]
    count=row['end']-row['start']
    rec=json.loads(f.with_name(f.stem+'-receipt.json').read_text(encoding='utf-8-sig'))
    assert sha(f)==rec['video_sha256'] and rec['audio_sha256']==row['sha'] and rec['frame_count']==count
    if k>=5: assert rec['source_sha256']==hashlib.sha256(f.with_suffix('.mjs').read_text(encoding='utf8').encode()).hexdigest()
    checkMedia(f,count)
    a=audio(f)[:count*2000]
    b=master[row['start']*2000:row['end']*2000]
    c=corr(a,b)
    print('%02d %d frames raw/rendered correlation %.6f'%(k+1,count,c))
    assert c>.99
    if k==5: assert abs(a[int(9.18*48000):]).max()<0.001
    name='%02d '%(k+1)+row['title'].split('｜')[-1]+'.mp4'
    dest=singles/name
    if not dest.is_file() or sha(dest)!=sha(f):shutil.copyfile(f,dest)
    return dict(name=name,frames=count,start=row['start'],audio_correlation=c,sha=sha(f))
def frames(f):
    md=sh('ffmpeg','-xerror','-v','error','-i',f,'-map','0:v','-vf','scale=320:180:flags=area','-f','framemd5','-',cap=True)
    return [x.split(b',')[-1] for x in md.splitlines() if x and x[0]!=35]
def assemble(i,j,name,master):
    start=info[i]['start']
    end=info[j-1]['end']
    segments=info[i:j]
    count=end-start
    meta=';FFMETADATA1\ntitle=救命！我的作文成真了｜第一章·落笔成真\n'
    lst='ffconcat version 1.0\n'
    for k,row in enumerate(segments,i):
        meta+='[CHAPTER]\nTIMEBASE=1/24\nSTART=%d\nEND=%d\ntitle=%02d %s\n'%(row['start']-start,row['end']-start,k+1,row['title'].split('｜')[-1])
        lst+="file '%s'\nduration %.9f\n"%(clips[k].as_posix(),(row['end']-row['start'])/24)
    Path('index.ffmeta').write_text(meta,encoding='utf8')
    Path('index.ffconcat').write_text(lst,encoding='utf8')
    dest=target/name
    tmp=Path('joining.mp4')
    sh('ffmpeg','-y','-v','error','-f','concat','-safe','0','-i','index.ffconcat','-i','chapter-audio.wav','-f','ffmetadata','-i','index.ffmeta',
       '-filter_complex',f'[1:a]atrim=start_sample={start*2000}:end_sample={end*2000},asetpts=PTS-STARTPTS[voice]',
       '-map','0:v','-map','[voice]','-map_metadata','2','-map_chapters','2','-metadata:s:a:0','language=zho',
       '-c:v','copy','-bsf:v','setts=pts=PTS-STARTPTS:dts=DTS-STARTPTS','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp)
    result=checkMedia(tmp,count)
    assert len(result['chapters'])==len(segments)
    for row,ch in zip(segments,result['chapters']):
        assert abs(float(ch['start_time'])-(row['start']-start)/24)<.002 and abs(float(ch['end_time'])-(row['end']-start)/24)<.002
    merged=frames(tmp)
    assert len(merged)==count
    track=audio(tmp)[:count*2000]
    for k,row in enumerate(segments,i):
        m,n=row['start']-start,row['end']-start
        assert merged[m:n]==frames(clips[k]),k
        assert corr(track[m*2000:n*2000],master[(start+m)*2000:(start+n)*2000])>.99
    tmp.replace(dest)
    print(name,count,count/24,sha(dest))
    return dest
if __name__=='__main__':
    master=audio('chapter-audio.wav')
    assert len(master)==3378*2000
    n=int(sys.argv[1]) if len(sys.argv)>1 else 12
    data=[verify(k,master) for k in range(n)]
    if n==12:
        Path('evidence.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
        assemble(0,12,'第一章·落笔成真.mp4',master)
        assemble(5,12,'第06至12段.mp4',master)
    elif n==8:assemble(5,8,'第06至08段.mp4',master)
