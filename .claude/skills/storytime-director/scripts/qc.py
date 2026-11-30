#!/usr/bin/env python3
"""Scan a finished film (MP4) or a folder of film frames for the faults that slip past a quick look.

    python3 qc.py FILM.mp4|FRAMES_DIR --out REPORT_DIR [--shots shots.json] [--cues cues.json]
                  [--audio mix.wav] [--fps 24] [--expect-frames 720] [--lufs -16]
    python3 qc.py --selftest

Picture checks, every frame
  black / blank   a black frame, or one flat colour (a picture that never rendered), outside declared fades
  jump            a sudden full-picture change inside a shot (a frame from the wrong shot, a missing or stale
                  picture); cuts declared in shots.json are expected and not counted
  tiling          a 3x3 mosaic of small copies, grid seams at the thirds (a contact sheet or tile render that leaked
                  into the film), or one ninth of the picture blacked out for a single frame (a lost render tile)
  flashes         more than 3 opposite brightness swings in any second (photosensitivity rule), and any sudden
                  brightening inside a shot
  frozen          the picture stands still for 0.5 s or more outside the holds declared in cues.json
  dark            a stretch darker than a phone screen in daylight can show, outside fades
Sound checks (MP4 audio, or --audio)
  loudness        integrated loudness near the target (default -16 LUFS), true peak at or under -1.5 dBTP,
                  no sudden loud moment (momentary loudness jumping 12 LU within half a second), no dead air > 3 s
Length checks
  frame count, duration and audio length against cues.json / shots.json ("frames") or --expect-frames

Writes to REPORT_DIR: qc-report.md (plain words), qc-report.json, frames.csv (numbers per frame), contact.jpg (one
picture per second), cuts.jpg and strips/cut-NNNN.jpg (the last 3 frames before and first 3 after every cut, to be
looked at by eye), problems/fNNNN.jpg (5 frames around every failure).
Exit code: 0 no failures, 1 failures, 2 could not read the input.

Frame numbers are film frames, 1-based: frame N starts at (N - 1) / fps s. A frame folder must be flat (one picture
per film frame, named with its number, e.g. f0001.png); flatten a Blender render first (splice.py flatten).
Needs ffmpeg/ffprobe on PATH for MP4 and sound; numpy and Pillow.
"""
import argparse
import csv
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFont

AW, AH = 192, 108           # analysis size (16:9); cells of the 3x3 grid are 64 x 36
SW = 320                    # width of a picture in strips and sheets
TH = dict(
    black_mean=0.025, black_p99=0.08,   # black frame: mean luma and 99th percentile under these (0..1)
    blank_std=0.008,                    # one flat colour
    jump_hist=0.20, jump_ratio=4.0,     # histogram distance to the previous frame, and how many times the local median
    jump_diff=0.06,                     # ... together with a mean absolute difference above this
    mosaic_corr=0.80, mosaic_means=0.03, mosaic_std=0.04,
    seam_ratio=2.5,                     # step across all four third-lines vs. the usual step between neighbours
                                        # (hedgehog film: at most 1.6; a 3x3 contact sheet of its frames: 3.3)
    flash_step=0.10, flash_max=3,       # opposite swings of mean luma >= 0.10; more than 3 in any 1 s fails
    bright_step=0.15,                   # a single brightening this big inside a shot is a warning
    cut_bright=0.30,                    # brightness jump at a cut worth a note
    frozen_diff=0.0015, frozen_frames=12,
    dark_mean=0.06, dark_frames=24,
    lufs_ok=1.0, lufs_warn=2.0, tp_fail=-1.0, tp_warn=-1.5, jump_lu=12.0, dead_lufs=-50.0, dead_s=3.0,
)
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'


def font(size):
    try:
        return ImageFont.truetype(FONT, size)
    except OSError:
        return ImageFont.load_default()


# ---------------------------------------------------------------- input
def probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries',
                        'stream=codec_type,width,height,r_frame_rate,nb_frames,duration:format=duration',
                        '-of', 'json', path], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f'ffprobe could not read {path}: {r.stderr.strip()[-300:]}')
    j = json.loads(r.stdout)
    v = next((s for s in j['streams'] if s['codec_type'] == 'video'), None)
    a = next((s for s in j['streams'] if s['codec_type'] == 'audio'), None)
    num, den = (v['r_frame_rate'].split('/') + ['1'])[:2]
    return dict(width=v['width'], height=v['height'], fps=float(num) / float(den),
                nb_frames=int(v['nb_frames']) if v.get('nb_frames', 'N/A') != 'N/A' else None,
                v_duration=float(v.get('duration') or j['format']['duration']),
                a_duration=float(a['duration']) if a and a.get('duration') else None, has_audio=a is not None)


def list_frames(folder):
    files = [f for f in os.listdir(folder) if f.lower().endswith(('.png', '.jpg', '.jpeg'))
             and not f.startswith('.')]
    if not files:
        raise SystemExit(f'no pictures in {folder} (a Blender shot tree must be flattened first: splice.py flatten)')
    nums = []
    for f in files:
        m = re.findall(r'(\d+)', f)
        nums.append(int(m[-1]) if m else None)
    if None in nums or len(set(nums)) != len(nums):
        files.sort()
        return [(i + 1, os.path.join(folder, f)) for i, f in enumerate(files)]
    return sorted((n, os.path.join(folder, f)) for n, f in zip(nums, files))


def decode(src, w, h, frames=None):
    """Yields (film frame number, RGB uint8 array h x w x 3). `frames` limits which are yielded (MP4: all decoded)."""
    if os.path.isdir(src):
        for n, p in list_frames(src):
            if frames is not None and n not in frames:
                continue
            try:
                im = Image.open(p).convert('RGB').resize((w, h), Image.BOX)
            except OSError:
                yield n, None
                continue
            yield n, np.asarray(im)
        return
    cmd = ['ffmpeg', '-v', 'error', '-i', src, '-map', '0:v:0', '-vf', f'scale={w}:{h}:flags=area,format=rgb24',
           '-f', 'rawvideo', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    size = w * h * 3
    n = 0
    try:
        while True:
            buf = p.stdout.read(size)
            if len(buf) < size:
                break
            n += 1
            if frames is None or n in frames:
                yield n, np.frombuffer(buf, np.uint8).reshape(h, w, 3)
    finally:
        p.stdout.close()
        p.wait()


# ---------------------------------------------------------------- per-frame numbers
def luma(rgb):
    return (rgb[..., 0] * 0.2126 + rgb[..., 1] * 0.7152 + rgb[..., 2] * 0.0722) / 255.0


def cells(g):
    ch, cw = g.shape[0] // 3, g.shape[1] // 3
    return [g[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw] for r in range(3) for c in range(3)]


def mosaic_score(cs):
    """Mean correlation between the nine cells, each shrunk to 16 x 9 and normalised."""
    vs = []
    for c in cs:
        h, w = c.shape
        s = c[:h - h % 4, :w - w % 4].reshape(h // 4, 4, w // 4, 4).mean(axis=(1, 3)).ravel()
        s = s - s.mean()
        nrm = np.linalg.norm(s)
        vs.append(s / nrm if nrm > 1e-6 else s)
    M = np.array(vs)
    C = M @ M.T
    iu = np.triu_indices(9, 1)
    return float(C[iu].mean())


def seam_score(g):
    """How much sharper the steps across the four third-lines are than ordinary neighbour steps (minimum of the four)."""
    dx = np.abs(np.diff(g, axis=1)).mean(axis=0)     # step between column x and x+1
    dy = np.abs(np.diff(g, axis=0)).mean(axis=1)
    base_x, base_y = np.median(dx) + 1e-4, np.median(dy) + 1e-4
    w, h = g.shape[1], g.shape[0]
    xs = [max(dx[int(round(w * k / 3)) - 2:int(round(w * k / 3)) + 1]) / base_x for k in (1, 2)]
    ys = [max(dy[int(round(h * k / 3)) - 2:int(round(h * k / 3)) + 1]) / base_y for k in (1, 2)]
    return float(min(xs + ys))


def analyse(src):
    rows, prev_g, prev_h = [], None, None
    for n, rgb in decode(src, AW, AH):
        if rgb is None:
            rows.append(dict(n=n, unreadable=True))
            prev_g = prev_h = None
            continue
        g = luma(rgb.astype(np.float32))
        hist = np.histogram(g, bins=32, range=(0, 1))[0] / g.size
        cs = cells(g)
        row = dict(n=n, mean=float(g.mean()), std=float(g.std()), p99=float(np.percentile(g, 99)),
                   diff=float(np.abs(g - prev_g).mean()) if prev_g is not None else 0.0,
                   hist=float(0.5 * np.abs(hist - prev_h).sum()) if prev_h is not None else 0.0,
                   mosaic=mosaic_score(cs), seam=seam_score(g),
                   cmean=[float(c.mean()) for c in cs], cstd=[float(c.std()) for c in cs])
        rows.append(row)
        prev_g, prev_h = g, hist
    return rows


# ---------------------------------------------------------------- film plan (optional)
def load_plan(shots_path, cues_path):
    plan = dict(shots=[], cuts=set(), fades=[], dissolves=[], holds=[], frames=None, fps=None)
    if shots_path:
        with open(shots_path) as f:
            S = json.load(f)
        plan['shots'] = S.get('shots', [])
        plan['frames'], plan['fps'] = S.get('frames'), S.get('fps')
        plan['cuts'] = {s['first'] for s in plan['shots'][1:]}
    if cues_path:
        with open(cues_path) as f:
            C = json.load(f)
        plan['frames'] = plan['frames'] or C.get('frames')
        plan['fps'] = plan['fps'] or C.get('fps')
        for t in C.get('transitions', []):
            rng = (t['first'], t['last'])
            (plan['dissolves'] if t.get('type') == 'dissolve' else plan['fades']).append(rng)
        plan['holds'] = [(h['first'], h['last']) for h in C.get('holds', [])]
        if not plan['cuts']:
            plan['cuts'] = {c['frame'] for c in C.get('cuts', [])}
    return plan


def within(n, ranges, pad=0):
    return any(a - pad <= n <= b + pad for a, b in ranges)


def shot_name(plan, n):
    for s in plan['shots']:
        if s['first'] <= n <= s['last']:
            return s['id']
    return ''


# ---------------------------------------------------------------- decisions
def judge(rows, plan, fps):
    ev = dict(unreadable=[], black=[], blank=[], jump=[], cut_seen=[], cut_quiet=[], mosaic=[], seam=[], dropout=[],
              flash=[], bright=[], cut_bright=[], frozen=[], dark=[])
    good = [r for r in rows if not r.get('unreadable')]
    ev['unreadable'] = [r['n'] for r in rows if r.get('unreadable')]
    fades = plan['fades']
    trans = plan['fades'] + plan['dissolves']
    hist = np.array([r['hist'] for r in good])
    for i, r in enumerate(good):
        n = r['n']
        if r['mean'] < TH['black_mean'] and r['p99'] < TH['black_p99']:
            if not within(n, fades):
                ev['black'].append(n)
        elif r['std'] < TH['blank_std'] and not within(n, fades):
            ev['blank'].append(n)
        if r['mosaic'] > TH['mosaic_corr'] and np.std(r['cmean']) < TH['mosaic_means'] and r['std'] > TH['mosaic_std']:
            ev['mosaic'].append(n)
        if r['seam'] > TH['seam_ratio'] and r['std'] > TH['mosaic_std']:
            ev['seam'].append(n)
        lo, hi = max(0, i - 6), min(len(good), i + 7)
        nb = np.concatenate([hist[lo:i], hist[i + 1:hi]])
        med = float(np.median(nb)) if len(nb) else 0.0
        is_jump = r['hist'] > TH['jump_hist'] and r['hist'] > TH['jump_ratio'] * med and r['diff'] > TH['jump_diff']
        if n in plan['cuts']:
            if is_jump or within(n, plan['dissolves']):
                ev['cut_seen'].append(n)        # a cut inside a dissolve is meant to be gradual
            else:
                ev['cut_quiet'].append(n)
        elif is_jump and i > 0 and not within(n, trans, pad=1) and not any(abs(n - c) <= 1 for c in plan['cuts']):
            ev['jump'].append(n)
    flat = set(ev['black'] + ev['blank'])
    ev['jump'] = [n for n in ev['jump'] if n not in flat and n - 1 not in flat]   # counted as black/blank already
    # one cell lost for a single frame
    for i in range(1, len(good) - 1):
        a, b, c = good[i - 1], good[i], good[i + 1]
        if b['n'] - a['n'] != 1 or c['n'] - b['n'] != 1 or b['n'] in flat:
            continue
        for k in range(9):
            lost = b['cstd'][k] < TH['blank_std'] and (b['cmean'][k] < TH['black_mean'] or b['cmean'][k] > 0.97)
            if lost and abs(a['cmean'][k] - b['cmean'][k]) > 0.08 and abs(c['cmean'][k] - b['cmean'][k]) > 0.08 \
                    and a['cstd'][k] > 0.02 and c['cstd'][k] > 0.02:
                ev['dropout'].append(b['n'])
                break
    # brightness swings
    means = [(r['n'], r['mean']) for r in good]
    swings = []
    for (n0, m0), (n1, m1) in zip(means, means[1:]):
        d = m1 - m0
        if abs(d) >= TH['flash_step']:
            swings.append((n1, 1 if d > 0 else -1))
        if n1 in plan['cuts'] and abs(d) >= TH['cut_bright']:
            ev['cut_bright'].append(n1)
        elif d >= TH['bright_step'] and not within(n1, trans, pad=1) and n1 not in plan['cuts'] \
                and n0 not in flat and n1 not in flat:
            ev['bright'].append(n1)
    flashes = [s for k, s in enumerate(swings) if k and swings[k - 1][1] != s[1]]
    for k, (n, _) in enumerate(flashes):
        inwin = [f for f, _ in flashes if n <= f < n + fps]
        if len(inwin) > TH['flash_max']:
            ev['flash'].append(n)
    # frozen and dark stretches
    def stretches(test, min_len, allowed):
        out, start, last = [], None, None
        for r in good:
            ok = test(r) and not within(r['n'], allowed)
            if ok and start is None:
                start = r['n']
            if ok:
                last = r['n']
            if not ok and start is not None:
                if last - start + 1 >= min_len:
                    out.append((start, last))
                start = None
        if start is not None and last - start + 1 >= min_len:
            out.append((start, last))
        return out
    ev['frozen'] = stretches(lambda r: r['diff'] < TH['frozen_diff'] and r['n'] > good[0]['n'], TH['frozen_frames'],
                             plan['holds'] + fades)
    ev['dark'] = stretches(lambda r: r['mean'] < TH['dark_mean'], TH['dark_frames'], fades)
    return ev


# ---------------------------------------------------------------- sound
def loudness(path, target):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-map', '0:a:0',
                        '-af', 'ebur128=peak=true:framelog=verbose', '-f', 'null', '-'],
                       capture_output=True, text=True)
    err = r.stderr
    if 'Summary:' not in err:
        return dict(status='NOT RUN', detail='ffmpeg ebur128 gave no summary: ' + err.strip()[-200:])
    tail = err[err.rfind('Summary:'):]

    def num(pat, s):
        m = re.search(pat, s)
        return None if not m or 'inf' in m.group(1) else float(m.group(1))
    I = num(r'I:\s*(-?[\d.]+|-inf)\s*LUFS', tail)
    lra = num(r'LRA:\s*(-?[\d.]+)\s*LU', tail)
    tp = num(r'Peak:\s*(-?[\d.]+|-inf)\s*dBFS', tail)
    M = [(float(t), float(m)) for t, m in re.findall(r't:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+|-inf)', err)
         if m != '-inf']
    out = dict(integrated_lufs=I, lra_lu=lra, true_peak_dbtp=tp, target_lufs=target, problems=[], status='PASS')
    if I is None:
        out.update(status='FAIL', detail='the sound is silent')
        return out
    off = abs(I - target)
    if off > TH['lufs_warn']:
        out['status'] = 'FAIL'
        out['problems'].append(f'loudness {I:.1f} LUFS is {off:.1f} LU from the target {target}')
    elif off > TH['lufs_ok']:
        out['status'] = 'WARN'
        out['problems'].append(f'loudness {I:.1f} LUFS is {off:.1f} LU from the target {target}')
    if tp is not None and tp > TH['tp_fail']:
        out['status'] = 'FAIL'
        out['problems'].append(f'true peak {tp:.1f} dBTP is above {TH["tp_fail"]} (may distort on phones)')
    elif tp is not None and tp > TH['tp_warn']:
        out['status'] = out['status'] if out['status'] == 'FAIL' else 'WARN'
        out['problems'].append(f'true peak {tp:.1f} dBTP is above {TH["tp_warn"]}')
    jumps, dead, ds = [], [], None
    for k, (t, m) in enumerate(M):
        back = [mm for tt, mm in M[max(0, k - 5):k] if t - tt <= 0.5]
        if back and m - min(back) >= TH['jump_lu'] and m >= I + 6:
            if not jumps or t - jumps[-1] > 1.0:
                jumps.append(round(t, 1))
        if m < TH['dead_lufs']:
            ds = t if ds is None else ds
        else:
            if ds is not None and t - ds >= TH['dead_s']:
                dead.append((round(ds, 1), round(t, 1)))
            ds = None
    if ds is not None and M and M[-1][0] - ds >= TH['dead_s']:
        dead.append((round(ds, 1), round(M[-1][0], 1)))
    if jumps:
        out['status'] = out['status'] if out['status'] == 'FAIL' else 'WARN'
        out['problems'].append('sudden loud moment at ' + ', '.join(f'{t} s' for t in jumps) +
                               ' (momentary loudness jumps >= 12 LU within 0.5 s)')
    if dead:
        out['status'] = out['status'] if out['status'] == 'FAIL' else 'WARN'
        out['problems'].append('no sound at all for ' + ', '.join(f'{a}-{b} s' for a, b in dead))
    out['max_momentary_lufs'] = max(m for _, m in M) if M else None
    out['sudden_loud_s'] = jumps
    out['dead_air_s'] = dead
    return out


# ---------------------------------------------------------------- pictures for eyes
def label_tile(arr, text, w=SW, edge=None):
    im = Image.fromarray(arr).resize((w, w * arr.shape[0] // arr.shape[1]), Image.LANCZOS)
    pad = 22
    T = Image.new('RGB', (im.width, im.height + pad), (22, 22, 26))
    T.paste(im, (0, pad))
    d = ImageDraw.Draw(T)
    d.text((4, 3), text, fill=(236, 236, 236), font=font(13))
    if edge:
        d.rectangle([0, pad, im.width - 1, T.height - 1], outline=edge, width=3)
    return T


def hstack(tiles, gap=4, bg=(22, 22, 26)):
    W = sum(t.width for t in tiles) + gap * (len(tiles) - 1)
    H = max(t.height for t in tiles)
    S = Image.new('RGB', (W, H), bg)
    x = 0
    for t in tiles:
        S.paste(t, (x, 0))
        x += t.width + gap
    return S


def vstack(ims, gap=8, bg=(22, 22, 26), head=None):
    W = max(i.width for i in ims)
    hh = 28 if head else 0
    S = Image.new('RGB', (W, hh + sum(i.height for i in ims) + gap * (len(ims) - 1)), bg)
    if head:
        ImageDraw.Draw(S).text((6, 6), head, fill=(242, 190, 92), font=font(16))
    y = hh
    for i in ims:
        S.paste(i, (0, y))
        y += i.height + gap
    return S


def sheets(src, out, rows, plan, ev, fps, W, H):
    first, last = rows[0]['n'], rows[-1]['n']
    cuts = sorted(plan['cuts']) or sorted(ev['cut_seen'] + ev['jump'])
    over = list(range(first + fps // 2, last + 1, fps))
    for s in plan['shots']:
        over += [s['first'], s['last']]
    over = sorted({n for n in over if first <= n <= last})
    probs = sorted(set(ev['black'] + ev['blank'] + ev['jump'] + ev['mosaic'] + ev['seam'] + ev['dropout'] +
                       ev['flash'][:5] + ev['bright'] + [a for a, _ in ev['frozen']] + ev['unreadable']))[:40]
    need = set(over)
    for c in cuts:
        need.update(range(c - 3, c + 3))
    for p in probs:
        need.update(range(p - 2, p + 3))
    need = {n for n in need if first <= n <= last}
    got = {n: a for n, a in decode(src, W, H, need) if a is not None}
    os.makedirs(os.path.join(out, 'strips'), exist_ok=True)
    tiles = [label_tile(got[n], f'f{n}  {shot_name(plan, n)}  {(n - 1) / fps:.1f}s', w=240) for n in over if n in got]
    cols = 8
    if tiles:
        lines = [hstack(tiles[k:k + cols]) for k in range(0, len(tiles), cols)]
        vstack(lines, head=f'contact sheet: one picture a second plus the first and last of each shot').save(
            os.path.join(out, 'contact.jpg'), quality=85)
    strip_imgs = []
    for c in cuts:
        ts = []
        for n in range(c - 3, c + 3):
            if n in got:
                ts.append(label_tile(got[n], f'f{n} {shot_name(plan, n)}', edge=(242, 190, 92) if n == c else None))
        if ts:
            st = hstack(ts)
            st.save(os.path.join(out, 'strips', f'cut-{c:04d}.jpg'), quality=85)
            strip_imgs.append(vstack([st], head=f'cut at f{c} ({(c - 1) / fps:.2f} s): '
                                     f'{shot_name(plan, c - 1)} -> {shot_name(plan, c)}'))
    if strip_imgs:
        for k in range(0, len(strip_imgs), 12):
            name = 'cuts.jpg' if k == 0 else f'cuts-{k // 12 + 1}.jpg'
            vstack(strip_imgs[k:k + 12], gap=14).save(os.path.join(out, name), quality=85)
    if probs:
        os.makedirs(os.path.join(out, 'problems'), exist_ok=True)
        for p in probs:
            ts = [label_tile(got[n], f'f{n} {shot_name(plan, n)}', edge=(230, 80, 80) if n == p else None)
                  for n in range(p - 2, p + 3) if n in got]
            if ts:
                hstack(ts).save(os.path.join(out, 'problems', f'f{p:04d}.jpg'), quality=85)
    return len(cuts), len(over), len(probs)


# ---------------------------------------------------------------- report
def fmt_frames(ns, fps, limit=12):
    if not ns:
        return 'none'
    runs, s, p = [], ns[0], ns[0]
    for n in ns[1:]:
        if n == p + 1:
            p = n
            continue
        runs.append((s, p))
        s = p = n
    runs.append((s, p))
    txt = ', '.join(f'f{a}' if a == b else f'f{a}-{b}' for a, b in runs[:limit])
    return txt + (f' (+{len(runs) - limit} more)' if len(runs) > limit else '')


def main_run(a):
    src = a.input
    is_video = not os.path.isdir(src)
    info = probe(src) if is_video else None
    plan = load_plan(a.shots, a.cues)
    fps = a.fps or plan['fps'] or (round(info['fps']) if info else 24)
    expect = a.expect_frames or plan['frames']
    if is_video:
        W = SW * 2
        H = int(round(W * info['height'] / info['width'] / 2) * 2)
    else:
        n0, p0 = list_frames(src)[0]
        with Image.open(p0) as im:
            W, H = SW * 2, int(round(SW * 2 * im.height / im.width / 2) * 2)
    os.makedirs(a.out, exist_ok=True)
    rows = analyse(src)
    if not rows:
        print('no frames decoded')
        return 2
    ev = judge(rows, plan, fps)
    checks = []

    def add(name, status, detail):
        checks.append(dict(check=name, status=status, detail=detail))
    nums = [r['n'] for r in rows]
    missing = sorted(set(range(1, (expect or nums[-1]) + 1)) - set(nums))
    # length
    det = [f'{len(rows)} frames decoded']
    st = 'PASS'
    if expect:
        det.append(f'{expect} expected')
        if len(rows) != expect or missing:
            st = 'FAIL'
            if missing:
                det.append(f'missing {fmt_frames(missing, fps)}')
    if is_video:
        det.append(f'video {info["v_duration"]:.3f} s')
        if expect and abs(info['v_duration'] - expect / fps) > 1.0 / fps + 1e-3:
            st = 'FAIL'
            det.append(f'expected {expect / fps:.3f} s')
        if info['a_duration'] is not None:
            det.append(f'audio {info["a_duration"]:.3f} s')
            if abs(info['a_duration'] - info['v_duration']) > 1.0 / fps + 0.03:
                st = 'FAIL'
                det.append('audio and picture lengths differ by more than one frame')
        elif not a.audio:
            st = 'FAIL' if st == 'FAIL' else 'WARN'
            det.append('the film has no sound track')
    add('length', st, '; '.join(det))
    add('unreadable pictures', 'FAIL' if ev['unreadable'] else 'PASS', fmt_frames(ev['unreadable'], fps))
    add('black frames', 'FAIL' if ev['black'] else 'PASS',
        fmt_frames(ev['black'], fps) + ('' if plan['fades'] else ' (no fades declared: give --cues)'))
    add('blank (one-colour) frames', 'FAIL' if ev['blank'] else 'PASS', fmt_frames(ev['blank'], fps))
    add('jumps inside a shot', 'FAIL' if ev['jump'] else 'PASS',
        fmt_frames(ev['jump'], fps) + ('' if plan['cuts'] else ' (no shot table: every jump is listed; give --shots)'))
    tiling = sorted(set(ev['mosaic'] + ev['seam'] + ev['dropout']))
    add('tiling (3x3 mosaic, grid seams, lost tile)', 'FAIL' if tiling else 'PASS',
        f'mosaic {fmt_frames(ev["mosaic"], fps)}; seams {fmt_frames(ev["seam"], fps)}; '
        f'lost tile {fmt_frames(ev["dropout"], fps)}')
    add('flashing (more than 3 swings a second)', 'FAIL' if ev['flash'] else 'PASS', fmt_frames(ev['flash'], fps))
    add('sudden brightening inside a shot', 'WARN' if ev['bright'] else 'PASS', fmt_frames(ev['bright'], fps))
    add('frozen picture outside holds', 'WARN' if ev['frozen'] else 'PASS',
        ', '.join(f'f{x}-{y} ({(y - x + 1) / fps:.1f} s)' for x, y in ev['frozen']) or 'none')
    add('dark stretches', 'WARN' if ev['dark'] else 'PASS',
        ', '.join(f'f{x}-{y} ({(y - x + 1) / fps:.1f} s)' for x, y in ev['dark']) or 'none')
    if plan['cuts']:
        add('cuts from the shot table', 'PASS' if not ev['cut_quiet'] else 'NOTE',
            f'{len(ev["cut_seen"])} of {len(plan["cuts"])} show a clear change of picture (or sit inside a declared dissolve)'
            + (f'; little change at {fmt_frames(ev["cut_quiet"], fps)} (fine for a dissolve or a matched cut; '
               'look at the strip)' if ev['cut_quiet'] else ''))
    if ev['cut_bright']:
        add('big brightness change at a cut', 'NOTE', fmt_frames(ev['cut_bright'], fps) +
            ' (can startle small children; consider a softer transition)')
    snd = None
    if a.audio or (is_video and info['has_audio']):
        snd = loudness(a.audio or src, a.lufs)
        d = snd.get('detail') or (f'{snd["integrated_lufs"]:.1f} LUFS (target {a.lufs}), true peak '
                                  f'{snd["true_peak_dbtp"]:.1f} dBTP, loudness range {snd["lra_lu"]:.1f} LU')
        if snd.get('problems'):
            d += '; ' + '; '.join(snd['problems'])
        add('sound loudness', snd['status'], d)
    else:
        add('sound loudness', 'NOT RUN', 'no sound track and no --audio given')
    ncut, nover, nprob = sheets(src, a.out, rows, plan, ev, fps, W, H)
    with open(os.path.join(a.out, 'frames.csv'), 'w', newline='') as f:
        wr = csv.writer(f)
        wr.writerow(['frame', 'shot', 'mean', 'std', 'p99', 'diff', 'hist', 'mosaic', 'seam'])
        for r in rows:
            if r.get('unreadable'):
                wr.writerow([r['n'], shot_name(plan, r['n']), 'unreadable'])
                continue
            wr.writerow([r['n'], shot_name(plan, r['n'])] +
                        [f'{r[k]:.4f}' for k in ('mean', 'std', 'p99', 'diff', 'hist', 'mosaic', 'seam')])
    fails = [c for c in checks if c['status'] == 'FAIL']
    warns = [c for c in checks if c['status'] == 'WARN']
    verdict = 'FAIL' if fails else ('PASS with warnings' if warns else 'PASS')
    not_checked = [
        'Whether the film is good: story, acting, charm, camera. Only eyes judge that.',
        'Whether anything on the do-not-show list appears (teeth, glowing eyes, text, looming shadows ...): look at '
        'contact.jpg, cuts.jpg and the strips yourself.',
        'Small glitches that do not change the whole picture (a hand popping, a flickering shadow, a hair through a '
        'face). The scan works on the whole frame at 192 x 108.',
        'Red flashes and flashes covering less than a quarter of the picture (the flash test uses average '
        'brightness).',
        'Whether every action has its sound and the sound is in sync: listen at full speed.',
        'Screen direction, eyelines and character sizes across cuts: read the cut strips.',
    ]
    rep = dict(input=os.path.abspath(src), verdict=verdict, fps=fps, frames=len(rows), expected_frames=expect,
               checks=checks, sound=snd, thresholds=TH, sheets=dict(cut_strips=ncut, contact_frames=nover,
                                                                    problem_strips=nprob),
               not_checked=not_checked, events={k: v for k, v in ev.items()})
    with open(os.path.join(a.out, 'qc-report.json'), 'w') as f:
        json.dump(rep, f, indent=1, default=lambda o: list(o) if isinstance(o, (set, tuple)) else str(o))
    L = [f'# QC report: {os.path.basename(os.path.abspath(src))}', '',
         f'**Result: {verdict}.** {len(fails)} failed, {len(warns)} warnings, {len(checks)} checks. '
         f'{len(rows)} frames at {fps} fps ({len(rows) / fps:.2f} s).', '',
         '| Check | Result | Detail |', '|---|---|---|']
    L += [f'| {c["check"]} | {c["status"]} | {c["detail"]} |' for c in checks]
    L += ['', '## Look at these yourself', '',
          f'- `contact.jpg`: {nover} pictures (one a second, plus the first and last of each shot).',
          f'- `cuts.jpg` and `strips/`: the 3 frames before and after each of {ncut} cuts.',
          f'- `problems/`: 5 frames around each of {nprob} flagged frames.' if nprob else '- `problems/`: nothing flagged.',
          '', '## Not checked by this script', '']
    L += [f'- {t}' for t in not_checked]
    with open(os.path.join(a.out, 'qc-report.md'), 'w') as f:
        f.write('\n'.join(L) + '\n')
    print('\n'.join(L[:len(checks) + 6]))
    print(f'\nreport: {os.path.join(a.out, "qc-report.md")}')
    return 1 if fails else 0


# ---------------------------------------------------------------- self-test
def selftest():
    tmp = tempfile.mkdtemp(prefix='qc-selftest-')
    fr = os.path.join(tmp, 'frames')
    os.makedirs(fr)
    W, H, N = 384, 216, 96
    yy, xx = np.mgrid[0:H, 0:W]
    rng = np.random.default_rng(7)

    def scene(n, kind):
        if kind == 'a':     # a soft hill and a sun moving right, noise like a render
            img = np.zeros((H, W, 3), np.float32)
            img[..., 0], img[..., 1], img[..., 2] = 120 + 60 * yy / H, 170 - 40 * yy / H, 220 - 90 * yy / H
            hill = yy > 140 + 25 * np.sin(xx / 60.0 + n * 0.05)
            img[hill] = (90, 150, 70)
            sun = (xx - (60 + n * 2)) ** 2 + (yy - 50) ** 2 < 400
            img[sun] = (250, 220, 150)
        else:               # a second shot: a room
            img = np.zeros((H, W, 3), np.float32)
            img[...] = (190, 140, 100)
            img[yy > 150] = (110, 80, 60)
            box = (abs(xx - 200 - n) < 40) & (abs(yy - 110) < 50)
            img[box] = (60, 120, 180)
        img += rng.normal(0, 2.0, img.shape)
        return np.clip(img, 0, 255).astype(np.uint8)
    bad = {}
    for n in range(1, N + 1):
        img = scene(n, 'a' if n <= 48 else 'b')
        if n <= 4:
            img = (img * ((n - 1) / 4.0)).astype(np.uint8)          # declared fade-in
        if n == 20:
            img[:] = 0; bad['black'] = n                            # stray black frame
        if n == 30:
            small = np.asarray(Image.fromarray(scene(n, 'a')).resize((W // 3, H // 3)))
            img = np.tile(small, (3, 3, 1)); bad['mosaic'] = n      # 3x3 tiling glitch
        if n == 36:
            img = scene(n, 'b'); bad['jump'] = n                    # a frame from the wrong shot
        if n == 60:
            img[72:144, 128:256] = 0; bad['dropout'] = n            # a lost render tile
        if n == 64:                                                 # a 3x3 sheet of nine different pictures
            grid = Image.new('RGB', (W, H))
            for k in range(9):
                tile = scene(5 + k * 9, 'a' if k % 2 else 'b')
                tile = (tile * (0.6 + 0.05 * k)).astype(np.uint8)
                grid.paste(Image.fromarray(tile).resize((W // 3, H // 3)), ((k % 3) * (W // 3), (k // 3) * (H // 3)))
            img = np.asarray(grid).copy(); bad['sheet'] = n
        if 70 <= n <= 78:
            img = scene(n, 'b') if n % 2 else np.clip(scene(n, 'b').astype(int) + 90, 0, 255).astype(np.uint8)
        if n == 80:
            still = scene(80, 'b')
        if 80 <= n <= 95:
            img = still                                             # frozen outside a hold
        Image.fromarray(img).save(os.path.join(fr, f'f{n:04d}.png'))
    shots = {'fps': 24, 'frames': N, 'shots': [{'id': 'S1', 'first': 1, 'last': 48}, {'id': 'S2', 'first': 49, 'last': N}]}
    cues = {'fps': 24, 'frames': N, 'transitions': [{'type': 'fade-in', 'first': 1, 'last': 4}], 'holds': []}
    for name, obj in (('shots.json', shots), ('cues.json', cues)):
        with open(os.path.join(tmp, name), 'w') as f:
            json.dump(obj, f)
    rows = analyse(fr)
    plan = load_plan(os.path.join(tmp, 'shots.json'), os.path.join(tmp, 'cues.json'))
    ev = judge(rows, plan, 24)
    assert ev['black'] == [bad['black']], ev['black']
    assert bad['mosaic'] in ev['mosaic'] or bad['mosaic'] in ev['seam'], (ev['mosaic'], ev['seam'])
    assert bad['jump'] in ev['jump'], ev['jump']
    assert bad['dropout'] in ev['dropout'], ev['dropout']
    assert bad['sheet'] in ev['seam'] + ev['mosaic'], ('contact sheet not found', ev['seam'])
    assert ev['flash'], 'flashing not found'
    assert any(a <= 85 and b >= 94 for a, b in ev['frozen']), ev['frozen']
    assert 49 in ev['cut_seen'], ev['cut_seen']
    assert not [n for n in ev['black'] + ev['blank'] if n <= 4], 'fade-in frames must not count as black'
    clean = set(range(5, 19)) | set(range(40, 48))
    assert not clean & set(ev['jump'] + ev['mosaic'] + ev['seam'] + ev['dropout'] + ev['black']), 'false alarm'
    print('  ok  stray black frame, 3x3 tiling, 3x3 sheet of other pictures, wrong-shot frame, lost tile, flashing, '
          'frozen stretch found')
    print('  ok  declared fade-in and the real cut not counted; clean frames raised nothing')
    # the whole run, with a short tone as sound, through an MP4
    if shutil.which('ffmpeg'):
        wav = os.path.join(tmp, 'tone.wav')
        mp4 = os.path.join(tmp, 'film.mp4')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'sine=frequency=440:duration={N / 24}',
                        '-af', 'volume=-12dB', '-ac', '2', '-ar', '48000', wav], check=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', os.path.join(fr, 'f%04d.png'),
                        '-i', wav, '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac',
                        '-shortest', mp4], check=True)
        ns = argparse.Namespace(input=mp4, out=os.path.join(tmp, 'report'), shots=os.path.join(tmp, 'shots.json'),
                                cues=os.path.join(tmp, 'cues.json'), audio=None, fps=None, expect_frames=None,
                                lufs=-16.0)
        code = main_run(ns)
        assert code == 1, 'the broken test film must fail'
        rep = json.load(open(os.path.join(tmp, 'report', 'qc-report.json')))
        st = {c['check']: c['status'] for c in rep['checks']}
        assert st['black frames'] == 'FAIL' and st['length'] == 'PASS', st
        assert os.path.exists(os.path.join(tmp, 'report', 'strips', 'cut-0049.jpg'))
        print('  ok  MP4 run: report, cut strip and loudness written; the broken film fails as it should')
    shutil.rmtree(tmp, ignore_errors=True)
    print('SELFTEST PASS')


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0],
                                 formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument('input', nargs='?', help='a film (.mp4) or a flat folder of film frames')
    ap.add_argument('--out', help='folder for the report and the sheets')
    ap.add_argument('--shots', help='shots.json: expected cuts, shot names, film length')
    ap.add_argument('--cues', help='cues.json: fades, dissolves and holds that are allowed to be black or still')
    ap.add_argument('--audio', help='a separate sound file to measure (e.g. the mix before encoding)')
    ap.add_argument('--fps', type=int)
    ap.add_argument('--expect-frames', type=int)
    ap.add_argument('--lufs', type=float, default=-16.0, help='loudness target (default -16 LUFS)')
    ap.add_argument('--selftest', action='store_true')
    a = ap.parse_args()
    if a.selftest:
        selftest()
        return 0
    if not a.input or not a.out:
        ap.error('give the film (or frame folder) and --out')
    if not os.path.exists(a.input):
        print(f'not found: {a.input}')
        return 2
    return main_run(a)


if __name__ == '__main__':
    sys.exit(main())
