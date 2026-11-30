#!/usr/bin/env python3
"""Check a film's shot table (shots.json) against its timing file (cues.json) before anything is drawn.

    python3 validate.py SHOTS.json [CUES.json] [--age 2-3|4-5|6-8] [--strict] [--json OUT.json]
    python3 validate.py --selftest

What it checks
  Structure   every shot has the fields the director needs; frames start at 1, run without gaps or overlaps and
              end at the film's last frame; render ranges only reach past a shot where a dissolve needs them.
  Age limits  shot lengths and film length for the age group (docs/story-room/age-*.md section 3, style bible
              section 7); for ages 2-3 never two cuts within 3 s; a held last picture.
  Camera      lens in a sane range; banned moves (handheld, shake, whip pan, zoom, dutch tilt, fast orbit).
  Continuity  every character is in the cast table; every shot names a light key that exists; screen direction
              per character matches the film's rule unless the shot says why it crosses.
  Cues        same fps and length as the shots; every cut lands on a shot boundary and every boundary has a cut;
              every sync frame of a shot is a key action in the cues at the same frame; every key action has a
              sound; all three sound layers exist; quiet stretches (kept for the later voice) sit inside one shot;
              a near-silence before the turn.

Errors must be fixed. Warnings must be fixed or justified: a shot with "exception": "why" turns its length warnings
into notes. --strict makes every unjustified warning an error (use it for the final film).
Exit code: 0 pass, 1 fail, 2 could not read the files.
Standard library only. Frame N of the film starts at (N - 1) / fps seconds (same rule as the Blender harness).
"""
import argparse
import json
import os
import shutil
import sys
import tempfile

AGE = {
    # shot_min/shot_max: the usual range ("mostly"); hard_min: shorter than this is an error.
    # film: proposed film length in seconds; cut_gap: minimum seconds between two cuts; end_hold: seconds of still
    # picture at the end. Sources: docs/story-room/age-*.md section 3, docs/film/STYLE-BIBLE.md sections 7-8.
    '2-3': dict(shot_min=6, shot_max=12, hard_min=4, film=(120, 180), cut_gap=3.0, end_hold=3.0, reaction=2.0),
    '4-5': dict(shot_min=4, shot_max=10, hard_min=3, film=(240, 300), cut_gap=2.0, end_hold=2.0, reaction=1.0),
    '6-8': dict(shot_min=3, shot_max=12, hard_min=2, film=(360, 480), cut_gap=1.5, end_hold=2.0, reaction=1.0),
}
FRAMINGS = {'extreme-wide', 'wide', 'full', 'medium', 'medium-close', 'close', 'extreme-close', 'insert', 'macro',
            'over-shoulder', 'two-shot', 'pov'}
ANGLES = {'eye-level', 'child-eye', 'low', 'ground', 'high', 'top-down', 'over-shoulder'}
MOVE_WORDS = {'locked', 'push', 'pull', 'pan', 'tilt', 'truck', 'track', 'crane', 'arc', 'drift', 'settle', 'rise',
              'focus', 'follow', 'hold'}
BANNED_MOVES = ('handheld', 'shake', 'whip', 'zoom', 'dutch', 'orbit', 'spin', 'snap')
SHOT_FIELDS = ('id', 'first', 'last', 'framing', 'angle', 'lens_mm', 'move', 'focus', 'characters', 'action',
               'emotion', 'why', 'light')
LAYERS = ('ambience', 'foley', 'music')


class Report:
    def __init__(self):
        self.errors, self.warnings, self.notes = [], [], []

    def e(self, code, msg):
        self.errors.append((code, msg))

    def w(self, code, msg):
        self.warnings.append((code, msg))

    def n(self, code, msg):
        self.notes.append((code, msg))

    def codes(self):
        return {c for c, _ in self.errors}, {c for c, _ in self.warnings}


def sec(frames, fps):
    return frames / fps


def is_int(v):
    return isinstance(v, int) and not isinstance(v, bool)


def check_shots(S, r, age):
    fps = S.get('fps')
    total = S.get('frames')
    if not is_int(fps) or fps <= 0:
        r.e('E-FPS', 'shots.json: "fps" must be a whole number (24 for our films)')
        fps = 24
    elif fps != 24:
        r.w('W-FPS', f'shots.json: fps is {fps}; StoryTime films are 24 fps')
    if not is_int(total) or total <= 0:
        r.e('E-FRAMES', 'shots.json: "frames" (the film length in frames) is missing')
        total = None
    shots = S.get('shots')
    if not isinstance(shots, list) or not shots:
        r.e('E-SHOTS', 'shots.json: "shots" must be a non-empty list')
        return fps, total, []
    cast = {k: v for k, v in (S.get('cast') or {}).items() if not k.startswith('_')}     # _keys are notes
    light = {k: v for k, v in (S.get('light') or {}).items() if not k.startswith('_')}
    if not cast:
        r.w('W-CAST', 'shots.json: no "cast" table (character id -> height_m, palette); sizes cannot be checked')
    for cid, c in cast.items():
        if not isinstance(c, dict) or not isinstance(c.get('height_m'), (int, float)):
            r.e('E-CAST', f'cast "{cid}": give "height_m" (real height in metres, used in every shot)')
    if not light:
        r.e('E-LIGHT', 'shots.json: no "light" table (light key name -> description); each shot must name one')
    sd = S.get('screenDirection')
    travel = {}
    if not sd:
        r.w('W-SCREEN', 'shots.json: no "screenDirection" (the line of action and which way each character travels)')
    elif isinstance(sd, dict):
        travel = sd.get('travel', {}) or {}
    ids = set()
    prev = None
    for i, sh in enumerate(shots):
        sid = sh.get('id', f'#{i + 1}')
        if sid in ids:
            r.e('E-ID', f'{sid}: shot id used twice')
        ids.add(sid)
        miss = [k for k in SHOT_FIELDS if k not in sh or sh[k] in (None, '')]
        if miss:
            r.e('E-FIELD', f'{sid}: missing {", ".join(miss)}')
        a, b = sh.get('first'), sh.get('last')
        if not (is_int(a) and is_int(b)) or a > b:
            r.e('E-RANGE', f'{sid}: "first" and "last" must be whole frame numbers with first <= last')
            prev = None
            continue
        if prev is None and i == 0 and a != 1:
            r.e('E-START', f'{sid}: the film must start at frame 1 (starts at {a})')
        if prev is not None:
            if a > prev[1] + 1:
                r.e('E-GAP', f'{sid}: gap of {a - prev[1] - 1} frames after {prev[0]} (frames {prev[1] + 1}-{a - 1})')
            elif a <= prev[1]:
                r.e('E-OVERLAP', f'{sid}: overlaps {prev[0]} by {prev[1] - a + 1} frames')
        prev = (sid, b)
        rf, rl = sh.get('render_first', a), sh.get('render_last', b)
        if rf > a or rl < b:
            r.e('E-RENDER', f'{sid}: render range {rf}-{rl} must contain the shot {a}-{b}')
        n = b - a + 1
        s = sec(n, fps)
        lim = AGE[age]
        exc = sh.get('exception')
        if s < lim['hard_min']:
            (r.n if exc else r.e)('E-SHORT', f'{sid}: {s:.1f} s is shorter than {lim["hard_min"]} s, too fast for '
                                  f'ages {age}' + (f' (exception: {exc})' if exc else ''))
        elif s < lim['shot_min'] or s > lim['shot_max']:
            (r.n if exc else r.w)('W-LENGTH', f'{sid}: {s:.1f} s; ages {age} want mostly {lim["shot_min"]}-'
                                  f'{lim["shot_max"]} s per shot' + (f' (exception: {exc})' if exc else ''))
        if sh.get('framing') and sh['framing'] not in FRAMINGS:
            r.w('W-FRAMING', f'{sid}: framing "{sh["framing"]}" is not one of {sorted(FRAMINGS)}')
        if sh.get('angle') and sh['angle'] not in ANGLES:
            r.w('W-ANGLE', f'{sid}: angle "{sh["angle"]}" is not one of {sorted(ANGLES)}')
        lens = sh.get('lens_mm')
        if lens is not None:
            if not isinstance(lens, (int, float)) or not 12 <= lens <= 200:
                r.e('E-LENS', f'{sid}: lens_mm {lens} is outside 12-200 mm')
            elif sh.get('framing') in ('close', 'extreme-close', 'macro') and lens < 35:
                r.w('W-LENS', f'{sid}: a {sh["framing"]} on a {lens} mm lens bends faces; use 50-100 mm')
            elif sh.get('framing') in ('extreme-wide', 'wide') and lens > 50:
                r.w('W-LENS', f'{sid}: a {sh["framing"]} on {lens} mm flattens the place; 24-35 mm is usual')
        mv = str(sh.get('move', '')).lower()
        bad = [b_ for b_ in BANNED_MOVES if b_ in mv]
        if bad:
            r.e('E-MOVE', f'{sid}: camera move "{mv}" uses {", ".join(bad)}, which we never use (style bible §5)')
        elif mv:
            for tok in mv.replace('+', ' ').replace(',', ' ').split():
                if tok.split('-')[0] not in MOVE_WORDS:
                    r.w('W-MOVE', f'{sid}: camera move word "{tok}" unknown; use {sorted(MOVE_WORDS)}')
        for c in sh.get('characters') or []:
            if cast and c not in cast:
                r.e('E-CHAR', f'{sid}: character "{c}" is not in the cast table')
        if sh.get('light') and light and sh['light'] not in light:
            r.e('E-LIGHTKEY', f'{sid}: light "{sh["light"]}" is not a key of the "light" table')
        if sh.get('characters') and not sh.get('eyeline'):
            r.w('W-EYELINE', f'{sid}: say where each character looks ("eyeline"), so cuts match')
        for c, d in (sh.get('screen') or {}).items():
            want = travel.get(c)
            if want and d != want and not sh.get('crossing'):
                r.w('W-CROSS', f'{sid}: {c} moves {d}, but the film rule is {want}; flip it or give "crossing": why')
    if total is not None and prev is not None and prev[1] != total:
        r.e('E-END', f'the last shot ends at frame {prev[1]}, the film has {total} frames')
    if total is not None:
        lo, hi = AGE[age]['film']
        s = sec(total, fps)
        msg = f'film is {s:.1f} s; ages {age} films are planned at {lo}-{hi} s (docs/story-room/age-{age}.md §3)'
        if S.get('purpose') == 'test':
            if not lo <= s <= hi:
                r.n('N-FILMLEN', msg + ' (marked as a test film)')
        elif not lo <= s <= hi:
            r.w('W-FILMLEN', msg)
    return fps, total, shots


def shot_of(shots, frame):
    for sh in shots:
        if sh['first'] <= frame <= sh['last']:
            return sh
    return None


def check_cues(C, shots, fps, total, r, age):
    if C.get('fps') != fps:
        r.e('E-CUEFPS', f'cues.json fps {C.get("fps")} differs from shots.json fps {fps}')
    if total is not None and C.get('frames') != total:
        r.e('E-CUELEN', f'cues.json frames {C.get("frames")} differs from shots.json frames {total}')
    total = total or C.get('frames') or 0

    def inside(f):
        return is_int(f) and 1 <= f <= total
    good = [s for s in shots if is_int(s.get('first')) and is_int(s.get('last'))]
    by_id = {s.get('id'): s for s in good}
    boundaries = {s['first'] for s in good[1:]}
    cuts = C.get('cuts', [])
    cut_frames = []
    for c in cuts:
        f = c.get('frame')
        if not inside(f):
            r.e('E-CUT', f'cut {c} is outside the film')
            continue
        cut_frames.append(f)
        if f not in boundaries:
            r.e('E-CUTSHOT', f'cut at frame {f} is not the first frame of a shot')
        elif c.get('to') and by_id.get(c['to'], {}).get('first') != f:
            r.e('E-CUTSHOT', f'cut at frame {f} says it goes to {c["to"]}, which starts elsewhere')
    for b in sorted(boundaries - set(cut_frames)):
        r.e('E-NOCUT', f'shot boundary at frame {b} ({shot_of(good, b)["id"]}) has no cut in cues.json')
    gap = AGE[age]['cut_gap']
    cf = sorted(set(cut_frames))
    for x, y in zip(cf, cf[1:]):
        if (y - x) / fps < gap:
            r.e('E-CUTGAP', f'cuts at frames {x} and {y} are {(y - x) / fps:.1f} s apart; ages {age} need {gap} s')
    for t in C.get('transitions', []):
        a, b = t.get('first'), t.get('last')
        if not (inside(a) and inside(b)) or a > b:
            r.e('E-TRANS', f'transition {t} is outside the film')
            continue
        if t.get('type') == 'dissolve':
            fa, fb = by_id.get(t.get('from')), by_id.get(t.get('to'))
            if not fa or not fb:
                r.e('E-TRANS', f'dissolve {a}-{b}: "from" and "to" must be shot ids')
                continue
            if fa.get('render_last', fa['last']) < b or fb.get('render_first', fb['first']) > a:
                r.e('E-DISSOLVE', f'dissolve {a}-{b}: {fa["id"]} must draw up to {b} and {fb["id"]} from {a} '
                    '(set render_last / render_first)')
    actions = {}
    for a in C.get('actions', []):
        f, aid = a.get('frame'), a.get('id')
        if not inside(f) or not aid:
            r.e('E-ACTION', f'key action {a} needs an "id" and a frame inside the film')
            continue
        actions[aid] = a
        sh = by_id.get(a.get('shot')) if a.get('shot') else shot_of(good, f)
        if sh is None or not sh.get('render_first', sh['first']) <= f <= sh.get('render_last', sh['last']):
            r.e('E-ACTIONSHOT', f'key action "{aid}" at frame {f} is not inside shot {a.get("shot")}')
    for sh in good:
        for k, v in (sh.get('sync') or {}).items():
            if k not in actions:
                r.e('E-SYNC', f'{sh["id"]}: sync "{k}" (frame {v}) is not a key action in cues.json')
            elif actions[k]['frame'] != v:
                r.e('E-SYNC', f'{sh["id"]}: sync "{k}" is frame {v} in shots.json but {actions[k]["frame"]} in cues')
    sounds = C.get('sounds', [])
    layers = set()
    for s in sounds:
        layers.add(s.get('layer'))
        if s.get('layer') not in LAYERS:
            r.e('E-LAYER', f'sound "{s.get("id")}": layer must be one of {LAYERS}')
        for k in ('frame', 'first', 'last'):
            if k in s and not inside(s[k]):
                r.e('E-SOUND', f'sound "{s.get("id")}": {k} {s[k]} is outside the film')
        if s.get('voice'):
            r.e('E-VOICE', f'sound "{s.get("id")}": no voice yet; voices come later per language (master plan stage 10)')
    for L in LAYERS:
        if L not in layers:
            r.w('W-LAYER', f'no {L} sound in cues.json; every film has ambience, foley and music')
    for aid, a in actions.items():
        hit = [s for s in sounds if s.get('for') == aid or
               (is_int(s.get('frame')) and abs(s['frame'] - a['frame']) <= 3)]
        if not hit:
            r.w('W-NOSOUND', f'key action "{aid}" (frame {a["frame"]}) has no sound; every action has one')
    for q in C.get('quiet', []):
        a, b = q.get('first'), q.get('last')
        if not (inside(a) and inside(b)) or a > b:
            r.e('E-QUIET', f'quiet stretch {q.get("id")} is outside the film')
            continue
        sa, sb = shot_of(good, a), shot_of(good, b)
        if sa is None or sa is not sb:
            r.e('E-QUIET', f'quiet stretch {q.get("id")} ({a}-{b}) crosses a cut; keep it inside one shot')
        if (b - a + 1) / fps < 1.5:
            r.w('W-QUIET', f'quiet stretch {q.get("id")} is {(b - a + 1) / fps:.1f} s; a spoken line needs >= 1.5 s')
        if not q.get('stretch'):
            r.w('W-STRETCH', f'quiet stretch {q.get("id")}: say what keeps moving when it is lengthened for a voice '
                '("stretch": breathing, blinking, leaves)')
    if not C.get('quiet'):
        r.w('W-NOQUIET', 'no quiet stretches: the voice (stage 10) needs room in every shot that will carry a line')
    beats = {b.get('id'): b for b in C.get('beats', [])}
    for k in ('setup', 'turn', 'ending'):
        if k not in beats:
            r.w('W-BEAT', f'no "{k}" beat in cues.json')
    turn = beats.get('turn', {}).get('frame')
    sil = C.get('silences', [])
    if turn and not any(is_int(s.get('last')) and s['last'] <= turn + 2 and s['last'] >= turn - 4 * fps
                        for s in sil):
        r.w('W-SILENCE', f'no near-silence in the 4 s before the turn (frame {turn})')
    holds = C.get('holds', [])
    need = AGE[age]['end_hold']
    end = [h for h in holds if h.get('last') == total]
    if not end or (end[0]['last'] - end[0]['first'] + 1) / fps < need:
        r.w('W-ENDHOLD', f'the film should end on a still picture held >= {need} s ("holds" ending at frame {total})')
    if not any(is_int(h.get('first')) and h['first'] <= 2 * fps for h in holds):
        r.w('W-OPENHOLD', 'the film should open on a held, still picture (style bible §7)')


def run(shots_path, cues_path, age_arg, strict):
    r = Report()
    try:
        with open(shots_path) as f:
            S = json.load(f)
        C = None
        if cues_path:
            with open(cues_path) as f:
                C = json.load(f)
    except (OSError, ValueError) as ex:
        print(f'could not read: {ex}')
        return None, 2
    age = age_arg or S.get('ageGroup') or (C or {}).get('ageGroup')
    if age not in AGE:
        print(f'age group unknown ({age}); give --age 2-3, 4-5 or 6-8 or "ageGroup" in shots.json')
        return None, 2
    fps, total, shots = check_shots(S, r, age)
    if C is not None:
        check_cues(C, shots, fps, total, r, age)
    else:
        r.w('W-NOCUES', 'no cues.json given: cuts, actions and sound were not checked')
    fail = bool(r.errors) or (strict and bool(r.warnings))
    return (r, age, fps, total, fail), (1 if fail else 0)


def show(res, shots_path, cues_path, strict):
    r, age, fps, total, fail = res
    print(f'VALIDATE {shots_path}' + (f' + {cues_path}' if cues_path else ''))
    if total:
        print(f'  ages {age}, {total} frames = {total / fps:.1f} s at {fps} fps')
    for title, rows in (('ERRORS (fix these)', r.errors), ('WARNINGS (fix or justify)', r.warnings),
                        ('NOTES', r.notes)):
        print(f'{title}: {len(rows)}')
        for c, m in rows:
            print(f'  {c:13s} {m}')
    print('RESULT:', 'FAIL' if fail else 'PASS', '(strict)' if strict else '')


def selftest():
    good_s = {
        'ageGroup': '2-3', 'fps': 24, 'frames': 480,
        'cast': {'kit': {'height_m': 0.2}}, 'light': {'day': 'low sun from frame right'},
        'screenDirection': {'rule': 'home is screen left', 'travel': {'kit': 'L>R'}},
        'purpose': 'test',
        'shots': [
            dict(id='S1', first=1, last=192, framing='wide', angle='eye-level', lens_mm=28, move='locked',
                 focus='deep', characters=['kit'], action='a', emotion='calm', why='w', light='day',
                 eyeline='at the ball', screen={'kit': 'L>R'}),
            dict(id='S2', first=193, last=480, render_last=480, framing='close', angle='eye-level', lens_mm=85,
                 move='push-in', focus='eyes', characters=['kit'], action='b', emotion='joy', why='w',
                 light='day', eyeline='up', sync={'wave': 300}),
        ]}
    good_c = {
        'fps': 24, 'frames': 480,
        'cuts': [{'frame': 193, 'to': 'S2'}],
        'actions': [{'id': 'wave', 'frame': 300, 'shot': 'S2'}],
        'sounds': [{'id': 'bed', 'layer': 'ambience', 'first': 1, 'last': 480},
                   {'id': 'tune', 'layer': 'music', 'first': 1, 'last': 480},
                   {'id': 'swish', 'layer': 'foley', 'frame': 300, 'for': 'wave'}],
        'beats': [{'id': 'setup', 'frame': 1}, {'id': 'turn', 'frame': 300}, {'id': 'ending', 'frame': 400}],
        'silences': [{'first': 260, 'last': 296}],
        'quiet': [{'id': 'q1', 'first': 20, 'last': 80, 'stretch': 'breathing'}],
        'holds': [{'first': 1, 'last': 30}, {'first': 400, 'last': 480}],
    }
    tmp = tempfile.mkdtemp(prefix='validate-selftest-')

    def go(S, C, strict=False):
        ps, pc = os.path.join(tmp, 's.json'), os.path.join(tmp, 'c.json')
        with open(ps, 'w') as f:
            json.dump(S, f)
        with open(pc, 'w') as f:
            json.dump(C, f)
        res, code = run(ps, pc, None, strict)
        return res[0].codes(), code

    (errs, warns), code = go(good_s, good_c)
    assert code == 0 and not errs, (errs, warns)
    assert not warns, warns
    cases = [
        ('gap', lambda S, C: S['shots'][1].update(first=200), 'E-GAP'),
        ('banned move', lambda S, C: S['shots'][0].update(move='whip-pan'), 'E-MOVE'),
        ('sync mismatch', lambda S, C: C['actions'][0].update(frame=310), 'E-SYNC'),
        ('cut off boundary', lambda S, C: C['cuts'][0].update(frame=190), 'E-CUTSHOT'),
        ('too short', lambda S, C: (S['shots'][0].update(last=72), S['shots'][1].update(first=73),
                                     C['cuts'][0].update(frame=73)), 'E-SHORT'),
        ('unknown char', lambda S, C: S['shots'][0].update(characters=['ghost']), 'E-CHAR'),
        ('fps mismatch', lambda S, C: C.update(fps=25), 'E-CUEFPS'),
        ('quiet across cut', lambda S, C: C['quiet'][0].update(last=250), 'E-QUIET'),
    ]
    for name, mut, want in cases:
        S, C = json.loads(json.dumps(good_s)), json.loads(json.dumps(good_c))
        mut(S, C)
        (errs, _), code = go(S, C)
        assert want in errs and code == 1, (name, errs)
        print(f'  ok  {name:18s} -> {want}')
    S, C = json.loads(json.dumps(good_s)), json.loads(json.dumps(good_c))
    C['sounds'] = [s for s in C['sounds'] if s['layer'] != 'foley']
    (errs, warns), code = go(S, C)
    assert 'W-NOSOUND' in warns and code == 0
    (_, _), code = go(S, C, strict=True)
    assert code == 1
    print('  ok  missing sound      -> W-NOSOUND (fails only with --strict)')
    shutil.rmtree(tmp, ignore_errors=True)
    print('SELFTEST PASS')


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0],
                                 formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument('shots', nargs='?')
    ap.add_argument('cues', nargs='?')
    ap.add_argument('--age', choices=sorted(AGE))
    ap.add_argument('--strict', action='store_true', help='unjustified warnings fail too (final film)')
    ap.add_argument('--json', help='also write the findings to this file')
    ap.add_argument('--selftest', action='store_true')
    a = ap.parse_args()
    if a.selftest:
        selftest()
        return 0
    if not a.shots:
        ap.error('give SHOTS.json (and CUES.json)')
    res, code = run(a.shots, a.cues, a.age, a.strict)
    if res is None:
        return code
    show(res, a.shots, a.cues, a.strict)
    if a.json:
        r = res[0]
        with open(a.json, 'w') as f:
            json.dump({'result': 'FAIL' if res[4] else 'PASS', 'age': res[1], 'errors': r.errors,
                       'warnings': r.warnings, 'notes': r.notes}, f, indent=1)
    return code


if __name__ == '__main__':
    sys.exit(main())
