"""核对《落笔成真》原片的独立预览回执。默认只读取文件。"""
import argparse
import hashlib
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CHAPTER = Path('第一章-二维像素全章')
EARLY = ('首', '第二', '第三', '第四', '第五')
NAMES = ('first', 'second', 'third', 'fourth', 'fifth')


def text(path):
    return path.read_text(encoding='utf-8-sig')


def check(actual, expected, label):
    if actual != expected:
        raise SystemExit(f'校验失败 · {label}')


def segment(n):
    if n <= 5:
        return Path(f'第一章-二维像素{EARLY[n-1]}段') / NAMES[n-1]
    return CHAPTER / f'part{n:02d}'


def source(root, n):
    base = root / segment(n)
    if n <= 5:
        parts = [text(base.parent / f) for f in ('room.js', 'boy.js', 'action.js')]
        return ('\n\n'.join(parts) + '\n').encode()
    return text(base.with_suffix('.mjs')).encode()


def verify(root, media=None):
    scenes = json.loads(text(ROOT / CHAPTER / 'scenes.json'))
    clips = json.loads(text(ROOT / CHAPTER / 'evidence.json'))
    check((len(scenes), len(clips)), (12, 12), '段数')
    start = 0
    for n, (scene, clip) in enumerate(zip(scenes, clips), 1):
        base = segment(n)
        receipt = json.loads(text(ROOT / f'{base}-receipt.json'))
        check(receipt['kind'], 'independent-canvas-preview', base)
        check((receipt['fps'], receipt['dimensions']), (24, [1280, 720]), base)
        check(hashlib.sha256(source(root, n)).hexdigest(), receipt['source_sha256'], f'{base} 源码')
        clock = receipt['clock']
        check(clock['segment_id'], scene['id'], base)
        check(clock['anchors'], scene['anchors'], f'{base} 词点')
        check([p['start_seconds'] for p in clock['anchors']], scene['cues'], f'{base} 提示点')
        check((clock['recording_sha256'], receipt['audio_sha256']), (scene['sha'],) * 2, base)
        check((scene['start'], clip['start']), (start, start), f'{base} 起始帧')
        start += receipt['frame_count']
        check((scene['end'], clip['frames']), (start, receipt['frame_count']), f'{base} 帧数')
        check(clip['sha'], receipt['video_sha256'], f'{base} 视频记录')
        if media:
            video = media / base.with_suffix('.mp4')
            check(hashlib.sha256(video.read_bytes()).hexdigest(), clip['sha'], video)
    check(start, 3378, '总帧数')
    if media:
        for name, sha in json.loads(text(ROOT / 'media.json')).items():
            check(hashlib.sha256((media / name).read_bytes()).hexdigest(), sha, name)
        print('原始分段视频、母带和观看版摘要一致')
    print('12 段源码和时间轴与回执一致，共 3378 帧')


def rebuild(root):
    # 只在临时目录重放各次构建，避免改写历史模块和 QA 脚本。
    for folder in [segment(i).parent for i in range(1, 6)] + [CHAPTER]:
        (root / folder).mkdir()
        for path in (ROOT / folder).iterdir():
            if path.suffix in ('.js', '.cjs', '.py') or path.name == 'scenes.json':
                shutil.copyfile(path, root / folder / path.name)
    for n in range(2, 6):
        subprocess.run([sys.executable, '-B', 'prepare.py'], cwd=root / segment(n).parent, check=True)

    # 第 9 段才引入小字号抗锯齿。恢复第 6–8 段当时的生成模板。
    builder = root / CHAPTER / 'build.py'
    final = text(builder)
    begin = final.index('        if(size<25){')
    end = final.index('        if(data)for(let j=0;j<32;j++)', begin)
    builder.write_bytes((final[:begin] + final[end:]).encode())
    subprocess.run([sys.executable, '-B', 'build.py', '6', '7', '8'], cwd=builder.parent, check=True)
    builder.write_bytes(final.encode())
    subprocess.run([sys.executable, '-B', 'build.py', '9', '10', '11', '12'], cwd=builder.parent, check=True)
    verify(root)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--media', type=Path, help='原始媒体所在的六个目录的共同父目录')
    parser.add_argument('--rebuild', action='store_true', help='在临时副本中从源部件重建并复核')
    parser.add_argument('--export', type=Path, help='将 12 个已核验模块写入新目录')
    args = parser.parse_args()
    verify(ROOT, args.media)
    if args.rebuild:
        with tempfile.TemporaryDirectory() as tmp:
            rebuild(Path(tmp))
    if args.export:
        args.export.mkdir(parents=True, exist_ok=False)
        for n in range(1, 13):
            (args.export / f'part{n:02d}.mjs').write_bytes(source(ROOT, n))


if __name__ == '__main__':
    main()
