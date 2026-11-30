#!/usr/bin/env python3
"""Replace a range of film frames with re-rendered ones and encode the film once, without redrawing anything else.

    python3 splice.py flatten --shots shots.json --cues cues.json --render RENDER --flat FLAT [--range 600-612]
    python3 splice.py patch   --shots shots.json --render RENDER --patch PATCH --range 600-612 [--shot S6]
    python3 splice.py encode  --flat FLAT --audio mix.wav --out film.mp4 [--fps 24] [--lufs -16] [--crf 20]
    python3 splice.py fix     --shots shots.json --cues cues.json --render RENDER --patch PATCH --range 600-612 \\
                              --flat FLAT [--audio mix.wav --out film.mp4]
    python3 splice.py video   --video old.mp4 --patch PATCH --range 600-612 --out new.mp4
    python3 splice.py --selftest

Folders
  RENDER  what the Blender harness writes: RENDER/<shot id>/fNNNN.png, NNNN = film frame number. Shots that share
          a dissolve both hold the dissolve frames.
  PATCH   the re-rendered frames, same layout (the harness run with --out PATCH --frames 600-612 --shots S6), or flat
          PATCH/fNNNN.png when only one shot is patched.
  FLAT    one picture per film frame, f0001.png ... with the fades and dissolves of cues.json applied: what is encoded
          and what qc.py scans.
  --range one or more frame ranges, e.g. 600-612 or 300-302,450 (all fixes of one round go into ONE encode).

flatten  builds FLAT from RENDER (all frames, or only --range). Fade-in, fade-out and dissolve come from the
         "transitions" of cues.json; a fade's first (fade-in) or last (fade-out) frame is black.
patch    copies PATCH frames over RENDER for --range. Refuses when a patch frame is missing, unfinished (.tmp-*) or
         a different size, so a half-finished re-render can never be spliced. The replaced originals are kept in
         RENDER/.replaced/<time>/ and every patch is logged in RENDER/splice-log.json.
encode   one H.264 encode of FLAT with the sound, gain set so the sound reaches --lufs (default -16) with the true
         peak kept at or under -1.5 dBTP. Refuses when a frame is missing, unreadable or unfinished.
fix      patch + flatten of the range + encode (when --out is given), in that order, stopping at the first refusal.
video    the fallback when only an MP4 exists: unpack it, replace the range, encode once with the old sound copied.
         One extra generation of compression; prefer frame folders.
Exit code: 0 done, 1 refused or failed. Standard library + Pillow; ffmpeg/ffprobe for encode and video.
"""
import argparse
import datetime
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

from PIL import Image

PNG_HEAD = b'\x89PNG\r\n\x1a\n'


def die(msg):
    print('REFUSED: ' + msg)
    sys.exit(1)


def valid_png(path, min_size=200):
    """Same test as the Blender harness: the file starts like a PNG and ends with its IEND chunk. (A rendered frame
    is never under 200 bytes; a flattened all-black fade frame can be, so FLAT is checked with a smaller floor.)"""
    try:
        if os.path.getsize(path) < min_size:
            return False
        with open(path, 'rb') as f:
            head = f.read(8)
            f.seek(-12, 2)
            tail = f.read(12)
        return head == PNG_HEAD and tail[4:8] == b'IEND'
    except OSError:
        return False


def parse_range(s):
    """'600-612' or '300-302,450' -> sorted list of film frame numbers."""
    out = set()
    for part in (s or '').split(','):
        m = re.fullmatch(r'\s*(\d+)\s*(?:-\s*(\d+))?\s*', part)
        if not m:
            die(f'--range must look like 600-612 or 300-302,450 (got {s!r})')
        a, b = int(m.group(1)), int(m.group(2) or m.group(1))
        if a > b or a < 1:
            die(f'--range {part}: first must be >= 1 and <= last')
        out.update(range(a, b + 1))
    return sorted(out)


def describe(frames):
    runs, start = [], frames[0]
    for x, y in zip(frames, frames[1:] + [None]):
        if y != x + 1:
            runs.append(f'{start}' if start == x else f'{start}-{x}')
            start = y
    return ','.join(runs)


def load(path):
    with open(path) as f:
        return json.load(f)


def unfinished(folder):
    out = []
    for root, _, files in os.walk(folder):
        if '.replaced' in root:
            continue
        out += [os.path.join(root, f) for f in files if f.startswith('.tmp-')]
    return out


def owners(shots, n):
    """Shots that draw frame n (two inside a dissolve)."""
    return [s for s in shots if s.get('render_first', s['first']) <= n <= s.get('render_last', s['last'])]


def main_shot(shots, n):
    return next(s for s in shots if s['first'] <= n <= s['last'])


# ---------------------------------------------------------------- flatten
def flatten(shots_path, cues_path, render, flat, rng=None):
    S = load(shots_path)
    C = load(cues_path) if cues_path else {}
    shots, total = S['shots'], S['frames']
    tr = C.get('transitions', [])
    frames = rng or list(range(1, total + 1))
    if frames[-1] > total:
        die(f'range ends at {frames[-1]}, the film has {total} frames')
    left = unfinished(render)
    if left:
        die(f'{len(left)} unfinished pictures in {render} (a render is still running?): {left[:3]}')
    need, missing = {}, []
    for n in frames:
        d = next((t for t in tr if t.get('type') == 'dissolve' and t['first'] <= n <= t['last']), None)
        ids = [d['from'], d['to']] if d else [main_shot(shots, n)['id']]
        paths = [os.path.join(render, sid, f'f{n:04d}.png') for sid in ids]
        missing += [p for p in paths if not valid_png(p)]
        need[n] = (paths, d)
    if missing:
        die(f'{len(missing)} pictures missing or broken, e.g. {missing[:4]}')
    os.makedirs(flat, exist_ok=True)
    size = None
    for n, (paths, d) in need.items():
        im = Image.open(paths[0]).convert('RGB')
        if d:
            im2 = Image.open(paths[1]).convert('RGB')
            im = Image.blend(im, im2, (n - d['first'] + 1) / (d['last'] - d['first'] + 2))
        size = size or im.size
        if im.size != size:
            die(f'frame {n} is {im.size}, earlier frames are {size}')
        for t in tr:
            if t['first'] <= n <= t['last'] and t.get('type') == 'fade-in':
                im = Image.blend(Image.new('RGB', im.size), im, (n - t['first']) / (t['last'] - t['first'] + 1))
            if t['first'] <= n <= t['last'] and t.get('type') == 'fade-out':
                im = Image.blend(Image.new('RGB', im.size), im, (t['last'] - n) / (t['last'] - t['first'] + 1))
        tmp = os.path.join(flat, f'.tmp-f{n:04d}.png')
        im.save(tmp, compress_level=1)
        os.replace(tmp, os.path.join(flat, f'f{n:04d}.png'))
    print(f'flatten: wrote frames {describe(frames)} to {flat}')
    return 0


# ---------------------------------------------------------------- patch
def find_patch(patch, sid, n, allow_flat=True):
    paths = [os.path.join(patch, sid, f'f{n:04d}.png')]
    if allow_flat:
        paths.append(os.path.join(patch, f'f{n:04d}.png'))
    for p in paths:
        if os.path.exists(p):
            return p
    return None


def patch_frames(shots_path, render, patch, rng, only=None):
    shots = load(shots_path)['shots']
    frames = rng
    left = unfinished(patch)
    if left:
        die(f'the re-render is not finished: {len(left)} .tmp- pictures in {patch}. Wait for it to end.')
    plan, problems = [], []
    for n in frames:
        targets = [s for s in owners(shots, n) if not only or s['id'] == only]
        if not targets:
            problems.append(f'frame {n} belongs to no shot' + (f' {only}' if only else ''))
        for s in targets:
            # inside a dissolve two shots draw frame n: a flat PATCH/fNNNN.png cannot say which one it is
            src = find_patch(patch, s['id'], n, allow_flat=len(targets) == 1)
            dst = os.path.join(render, s['id'], f'f{n:04d}.png')
            if not src:
                problems.append(f'{s["id"]} f{n}: no patch picture' + (
                    ' (frame is in a dissolve: put it in PATCH/<shot>/ or give --shot)' if len(targets) > 1 else ''))
                continue
            if not valid_png(src):
                problems.append(f'{s["id"]} f{n}: patch picture is not a complete PNG')
                continue
            if os.path.exists(dst):
                with Image.open(src) as x, Image.open(dst) as y:
                    if x.size != y.size:
                        problems.append(f'{s["id"]} f{n}: patch is {x.size}, the film is {y.size}')
                        continue
            plan.append((src, dst))
    if problems:
        die(f'{len(problems)} problems, nothing replaced: ' + '; '.join(problems[:6]))
    stamp = datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
    keep = os.path.join(render, '.replaced', stamp)
    for src, dst in plan:
        if os.path.exists(dst):
            k = os.path.join(keep, os.path.relpath(dst, render))
            os.makedirs(os.path.dirname(k), exist_ok=True)
            shutil.copy2(dst, k)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        tmp = os.path.join(os.path.dirname(dst), '.tmp-' + os.path.basename(dst))
        shutil.copy2(src, tmp)
        os.replace(tmp, dst)
    log = os.path.join(render, 'splice-log.json')
    hist = load(log) if os.path.exists(log) else []
    hist.append({'when': stamp, 'frames': describe(frames), 'shot': only, 'pictures': len(plan), 'from': os.path.abspath(patch),
                 'originals_kept_in': keep})
    with open(log, 'w') as f:
        json.dump(hist, f, indent=1)
    print(f'patch: replaced {len(plan)} pictures for frames {describe(frames)}; originals kept in {keep}')
    return 0


# ---------------------------------------------------------------- encode
def measure(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-map', '0:a:0', '-af', 'ebur128=peak=true',
                        '-f', 'null', '-'], capture_output=True, text=True)
    tail = r.stderr[r.stderr.rfind('Summary:'):] if 'Summary:' in r.stderr else ''
    i = re.search(r'I:\s*(-?[\d.]+)\s*LUFS', tail)
    p = re.search(r'Peak:\s*(-?[\d.]+)\s*dBFS', tail)
    return (float(i.group(1)) if i else None), (float(p.group(1)) if p else None)


def encode(flat, audio, out, fps=24, lufs=-16.0, crf=20, expect=None):
    left = unfinished(flat)
    if left:
        die(f'{len(left)} unfinished pictures in {flat}')
    nums = sorted(int(m.group(1)) for f in os.listdir(flat) if (m := re.fullmatch(r'f(\d+)\.png', f)))
    if not nums:
        die(f'no fNNNN.png pictures in {flat}')
    total = expect or nums[-1]
    gaps = sorted(set(range(1, total + 1)) - set(nums))
    if gaps or nums[0] != 1:
        die(f'{len(gaps)} frames missing from {flat}, e.g. {gaps[:8]}; finish or patch them before encoding')
    bad = [n for n in nums if n <= total and not valid_png(os.path.join(flat, f'f{n:04d}.png'), 60)]
    if bad:
        die(f'{len(bad)} broken pictures, e.g. {bad[:8]}')
    cmd = ['ffmpeg', '-y', '-v', 'error', '-framerate', str(fps), '-start_number', '1',
           '-i', os.path.join(flat, 'f%04d.png')]
    gain = 0.0
    facts = {'frames': total, 'fps': fps}
    if audio:
        I, tp = measure(audio)
        if I is not None:
            gain = lufs - I
            if tp is not None and tp + gain > -1.5:
                gain = -1.5 - tp
        facts.update(sound_lufs_before=I, sound_peak_before=tp, gain_db=round(gain, 2))
        cmd += ['-i', audio, '-af', f'volume={gain:.2f}dB', '-c:a', 'aac', '-b:a', '160k', '-shortest']
    cmd += ['-frames:v', str(total), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
            '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-profile:v', 'high', '-level', '4.0',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out]
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        die('ffmpeg failed: ' + r.stderr[-500:])
    facts['size_mb'] = round(os.path.getsize(out) / 1e6, 2)
    print(f'encode: {out} ({facts["size_mb"]} MB, {total} frames, sound gain {gain:+.2f} dB). Run qc.py on it next.')
    return 0


# ---------------------------------------------------------------- video
def video(src, patch, rng, out, crf=18):
    left = unfinished(patch)
    if left:
        die(f'the re-render is not finished: {len(left)} .tmp- pictures in {patch}')
    frames = rng
    tmp = tempfile.mkdtemp(prefix='splice-video-')
    try:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-map', '0:v:0', '-start_number', '1',
                            os.path.join(tmp, 'f%04d.png')], capture_output=True, text=True)
        if r.returncode != 0:
            die('could not unpack the video: ' + r.stderr[-300:])
        fr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                        'stream=r_frame_rate,width,height', '-of', 'json', src],
                                       capture_output=True, text=True).stdout)['streams'][0]
        num, den = fr['r_frame_rate'].split('/')
        fps = float(num) / float(den)
        total = len([f for f in os.listdir(tmp) if f.endswith('.png')])
        if frames[-1] > total:
            die(f'range ends at {frames[-1]}, the video has {total} frames')
        found = []
        for n in frames:
            p = os.path.join(patch, f'f{n:04d}.png')
            if not os.path.exists(p):
                hits = [os.path.join(root, f) for root, _, fs in os.walk(patch) for f in fs if f == f'f{n:04d}.png']
                if len(hits) != 1:
                    die(f'frame {n}: {"no" if not hits else "more than one"} patch picture in {patch}')
                p = hits[0]
            with Image.open(p) as im:
                if im.size != (fr['width'], fr['height']):
                    die(f'frame {n}: patch is {im.size}, the video is {fr["width"]}x{fr["height"]}')
            found.append((n, p))
        for n, p in found:
            Image.open(p).convert('RGB').save(os.path.join(tmp, f'f{n:04d}.png'), compress_level=1)
        cmd = ['ffmpeg', '-y', '-v', 'error', '-framerate', f'{fps:g}', '-start_number', '1',
               '-i', os.path.join(tmp, 'f%04d.png'), '-i', src, '-map', '0:v', '-map', '1:a?', '-c:a', 'copy',
               '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf),
               '-movflags', '+faststart', out]
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            die('ffmpeg failed: ' + r.stderr[-400:])
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f'video: replaced frames {describe(frames)}, wrote {out} (one re-encode; sound copied unchanged)')
    return 0


# ---------------------------------------------------------------- self-test
def selftest():
    tmp = tempfile.mkdtemp(prefix='splice-selftest-')
    shots = {'fps': 24, 'frames': 48, 'shots': [
        {'id': 'S1', 'first': 1, 'last': 24, 'render_last': 28},
        {'id': 'S2', 'first': 25, 'last': 48, 'render_first': 21}]}
    cues = {'fps': 24, 'frames': 48, 'transitions': [
        {'type': 'fade-in', 'first': 1, 'last': 4}, {'type': 'dissolve', 'from': 'S1', 'to': 'S2', 'first': 21, 'last': 28},
        {'type': 'fade-out', 'first': 45, 'last': 48}]}
    sp, cp = os.path.join(tmp, 'shots.json'), os.path.join(tmp, 'cues.json')
    json.dump(shots, open(sp, 'w'))
    json.dump(cues, open(cp, 'w'))
    render, patch, flat = (os.path.join(tmp, x) for x in ('render', 'patch', 'flat'))

    def pic(col, path):
        # a flat colour with two rows of noise at the bottom, so the PNG is big enough to pass the harness check
        im = Image.new('RGB', (64, 36), col)
        im.paste(Image.frombytes('RGB', (64, 2), os.urandom(64 * 2 * 3)), (0, 34))
        im.save(path)
    for s, col in (('S1', (200, 60, 60)), ('S2', (60, 60, 200))):
        sh = next(x for x in shots['shots'] if x['id'] == s)
        os.makedirs(os.path.join(render, s))
        for n in range(sh.get('render_first', sh['first']), sh.get('render_last', sh['last']) + 1):
            pic(col, os.path.join(render, s, f'f{n:04d}.png'))
    flatten(sp, cp, render, flat)
    px = lambda n: Image.open(os.path.join(flat, f'f{n:04d}.png')).getpixel((5, 5))
    assert px(1) == (0, 0, 0) and px(10) == (200, 60, 60) and px(48) == (0, 0, 0), (px(1), px(10), px(48))
    mid = px(24)
    assert 60 < mid[0] < 200 and 60 < mid[2] < 200, mid
    print('  ok  flatten: fade-in from black, dissolve S1->S2 blended, fade-out to black')
    os.makedirs(os.path.join(patch, 'S1'))
    for n in range(10, 14):
        pic((60, 200, 60), os.path.join(patch, 'S1', f'f{n:04d}.png'))
    try:
        patch_frames(sp, render, patch, parse_range('10-15'))
        raise AssertionError('an incomplete patch was accepted')
    except SystemExit as e:
        assert e.code == 1
    open(os.path.join(patch, 'S1', '.tmp-f0014.png'), 'w').close()
    try:
        patch_frames(sp, render, patch, parse_range('10-13'))
        raise AssertionError('a running re-render was accepted')
    except SystemExit as e:
        assert e.code == 1
    os.remove(os.path.join(patch, 'S1', '.tmp-f0014.png'))
    Image.new('RGB', (64, 36)).save(os.path.join(patch, 'f0024.png'))
    try:
        patch_frames(sp, render, patch, parse_range('24'))
        raise AssertionError('a flat patch inside a dissolve was accepted')
    except SystemExit as e:
        assert e.code == 1
    os.remove(os.path.join(patch, 'f0024.png'))
    print('  ok  refuses a patch with missing frames, one still rendering, and a flat one inside a dissolve')
    patch_frames(sp, render, patch, parse_range('10-13'))
    flatten(sp, cp, render, flat, parse_range('10-13'))
    assert px(10) == (60, 200, 60) and px(14) == (200, 60, 60) and px(9) == (200, 60, 60)
    kept = os.listdir(os.path.join(render, '.replaced'))
    assert kept and os.path.exists(os.path.join(render, 'splice-log.json'))
    print('  ok  patch replaced exactly frames 10-13, kept the originals and logged it')
    if shutil.which('ffmpeg'):
        wav = os.path.join(tmp, 'mix.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=330:duration=2',
                        '-ac', '2', '-ar', '48000', wav], check=True)
        out = os.path.join(tmp, 'film.mp4')
        encode(flat, wav, out, expect=48)
        n = subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries',
                            'stream=nb_read_frames', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout
        assert int(n) == 48, n
        I, _ = measure(out)
        assert I is not None and abs(I - (-16.0)) < 1.5, I
        os.remove(os.path.join(flat, 'f0030.png'))
        try:
            encode(flat, wav, os.path.join(tmp, 'bad.mp4'), expect=48)
            raise AssertionError('encoded with a missing frame')
        except SystemExit as e:
            assert e.code == 1
        print(f'  ok  encode: 48 frames, sound at {I:.1f} LUFS; refuses when a frame is missing')
        vp = os.path.join(tmp, 'vpatch')
        os.makedirs(vp)
        for k in range(20, 23):
            pic((250, 250, 250), os.path.join(vp, f'f{k:04d}.png'))
        out2 = os.path.join(tmp, 'film2.mp4')
        video(out, vp, parse_range('20-21,22'), out2)
        t = os.path.join(tmp, 'extract'); os.makedirs(t)
        subprocess.run(['ffmpeg', '-v', 'error', '-i', out2, '-vf', "select='eq(n\\,20)'", '-vsync', '0',
                        os.path.join(t, 'x.png')], check=True)
        v = Image.open(os.path.join(t, 'x.png')).convert('RGB').getpixel((30, 18))
        assert min(v) > 230, v
        print('  ok  video: frames 20-22 of an MP4 replaced, one re-encode')
    shutil.rmtree(tmp, ignore_errors=True)
    print('SELFTEST PASS')


def main():
    if '--selftest' in sys.argv:
        selftest()
        return 0
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0],
                                 formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument('--selftest', action='store_true', help='run the built-in test and stop')
    sub = ap.add_subparsers(dest='cmd')
    p = sub.add_parser('flatten')
    p.add_argument('--shots', required=True); p.add_argument('--cues'); p.add_argument('--render', required=True)
    p.add_argument('--flat', required=True); p.add_argument('--range')
    p = sub.add_parser('patch')
    p.add_argument('--shots', required=True); p.add_argument('--render', required=True)
    p.add_argument('--patch', required=True); p.add_argument('--range', required=True); p.add_argument('--shot')
    p = sub.add_parser('encode')
    p.add_argument('--flat', required=True); p.add_argument('--audio'); p.add_argument('--out', required=True)
    p.add_argument('--fps', type=int, default=24); p.add_argument('--lufs', type=float, default=-16.0)
    p.add_argument('--crf', type=int, default=20); p.add_argument('--frames', type=int)
    p = sub.add_parser('fix')
    p.add_argument('--shots', required=True); p.add_argument('--cues'); p.add_argument('--render', required=True)
    p.add_argument('--patch', required=True); p.add_argument('--range', required=True); p.add_argument('--shot')
    p.add_argument('--flat', required=True); p.add_argument('--audio'); p.add_argument('--out')
    p.add_argument('--lufs', type=float, default=-16.0); p.add_argument('--crf', type=int, default=20)
    p = sub.add_parser('video')
    p.add_argument('--video', required=True); p.add_argument('--patch', required=True)
    p.add_argument('--range', required=True); p.add_argument('--out', required=True)
    p.add_argument('--crf', type=int, default=18)
    a = ap.parse_args()
    if a.cmd == 'flatten':
        return flatten(a.shots, a.cues, a.render, a.flat, parse_range(a.range) if a.range else None)
    if a.cmd == 'patch':
        return patch_frames(a.shots, a.render, a.patch, parse_range(a.range), a.shot)
    if a.cmd == 'encode':
        return encode(a.flat, a.audio, a.out, a.fps, a.lufs, a.crf, a.frames)
    if a.cmd == 'fix':
        rng = parse_range(a.range)
        S = load(a.shots)
        patch_frames(a.shots, a.render, a.patch, rng, a.shot)
        flatten(a.shots, a.cues, a.render, a.flat, rng)
        if a.out:
            return encode(a.flat, a.audio, a.out, S.get('fps', 24), a.lufs, a.crf, S.get('frames'))
        return 0
    if a.cmd == 'video':
        return video(a.video, a.patch, parse_range(a.range), a.out, a.crf)
    ap.print_help()
    return 1


if __name__ == '__main__':
    sys.exit(main())
