"""Arm outlines read off the gridded views (display coordinates = 1024 px view / 1.024). Writes <name>-arms.json and an overlay."""
import json, sys, subprocess
import cv2, numpy as np
K = 1
def arm(inner, outer, shoulder, edge):
    return {'arm': inner + outer, 'shoulder': shoulder, 'cloth_edge': edge}
C = {
 'sari': dict(cx=510, angle=32, **arm([(402,410),(404,470),(406,540),(404,600),(400,632),(403,650),(408,700),(395,725)], [(270,725),(270,480),(375,410)], (408,440), [(404,470),(402,640)])),
 'amir': dict(cx=510, angle=32, **arm([(398,430),(403,500),(407,580),(404,625),(402,640),(402,700),(392,725)], [(270,725),(270,500),(375,430)], (404,455), [(403,500),(404,630)])),
 'lulu': dict(cx=510, angle=32, **arm([(420,425),(418,505),(404,560),(392,600),(384,625),(378,660),(368,700),(360,712)], [(260,712),(260,480),(370,425)], (412,462), [(420,510),(384,700)]), extra={'trim': [[(396,398),(431,398),(431,405),(411,432),(398,424)]]}),
 'layla': dict(cx=510, angle=32, **arm([(430,305),(440,400),(440,478),(426,500),(418,540),(412,580),(408,612)], [(300,615),(300,348),(400,348),(402,305)], (425,322), [(440,480),(406,615)]), extra={'drop_like': [[440,560,60]]}),
 'mama': dict(cx=510, angle=32, **arm([(438,300),(442,380),(446,446),(436,475),(424,520),(415,560),(408,590),(404,612)], [(300,620),(300,330),(400,300)], (428,322), [(446,446),(416,612)]),
              right=arm([(600,300),(598,380),(590,440),(593,475),(604,520),(616,560),(626,612)], [(760,620),(760,330),(650,300)], (608,322), [(590,446),(626,612)]),
              extra={'paper_below_y': 468, 'no_slivers': 11, 'rub': [[(611,566),(632,566),(632,628),(621,628)], [(585,472),(602,472),(602,494)]]}),
 # 13 Dec: the inner outline follows the sleeve's own edge; it used to take a strip of the shirt with it, which hung under the arm as a flap
 'baba': dict(cx=510, angle=26, **arm([(428,300),(417,340),(416,420),(416,448),(421,456),(421,486),(413,496),(398,514),(388,560),(396,640),(396,672)], [(280,672),(280,360),(390,300)], (428,325), [(419,340),(421,506)]), extra={'paper_below_y': 440}),
 'teta': dict(cx=510, angle=32, **arm([(415,425),(405,490),(396,540),(384,600),(370,648),(356,665),(352,735)], [(240,745),(240,560),(350,440)], (405,455), [(396,540),(356,740)])),
 'jiddo': dict(cx=510, angle=32, erase=[[(628,588),(684,588),(684,990),(626,990)]], **arm([(398,290),(408,400),(412,480),(408,545),(404,570),(404,660)], [(280,660),(280,340),(370,290)], (402,318), [(408,400),(410,545)]),
              right=arm([(604,290),(604,400),(608,470),(612,520),(625,545),(630,600)], [(770,600),(770,340),(650,285)], (612,318), [(604,400),(610,520)]), extra={'no_slivers': 11, 'light_below_y': 330, 'rub': [[(599,346),(612,346),(612,466),(601,466)]]}),
}
import os
HERE = os.path.dirname(os.path.abspath(__file__))
base = sys.argv[1]
for name in sys.argv[2:]:
    c = C[name]
    sc = lambda pts: [[round(x * K), round(y * K)] for x, y in pts]
    out = {'centre_x': round(c['cx'] * K), 'angle': c['angle'], 'grow': 4, 'arm': sc(c['arm']), 'shoulder': sc([c['shoulder']])[0], 'cloth_edge': sc(c['cloth_edge']), 'paper': name != 'mama', 'edge_unbounded': True, 'one_piece': True}
    if 'right' in c:
        r = c['right']; out['right'] = {'arm': sc(r['arm']), 'shoulder': sc([r['shoulder']])[0], 'cloth_edge': sc(r['cloth_edge'])}
    if 'erase' in c: out['erase'] = [sc(e) for e in c['erase']]
    out.update(c.get('extra', {}))
    json.dump(out, open(f'{HERE}/{name}-arms.json', 'w'))
    im = cv2.imread(f'{base}/{name}/front-rgba.png', cv2.IMREAD_UNCHANGED)
    a = im[..., 3:4] / 255; v = (im[..., :3] * a + np.array([200, 160, 120]) * (1 - a)).astype(np.uint8)
    flip = lambda p: [2 * out['centre_x'] - p[0], p[1]]
    cv2.polylines(v, [np.array(out['arm'], np.int32)], True, (0, 0, 255), 2)
    rr = out.get('right') or {'arm': [flip(p) for p in out['arm']], 'shoulder': flip(out['shoulder']), 'cloth_edge': [flip(p) for p in out['cloth_edge']]}
    cv2.polylines(v, [np.array(rr['arm'], np.int32)], True, (0, 0, 255), 2)
    for part in (out, rr):
        cv2.circle(v, tuple(part['shoulder']), 6, (0, 255, 0), -1)
        cv2.line(v, tuple(part['cloth_edge'][0]), tuple(part['cloth_edge'][1]), (255, 255, 0), 2)
    subprocess.run([sys.executable, f'{HERE}/../apose.py', f'{base}/{name}/front-rgba.png', f'{base}/{name}/front-apose-rgba.png', f'{HERE}/{name}-arms.json'], check=True)
    r = cv2.imread(f'{base}/{name}/front-apose-rgba.png', cv2.IMREAD_UNCHANGED)
    a = r[..., 3:4] / 255; r = (r[..., :3] * a + np.array([200, 160, 120]) * (1 - a)).astype(np.uint8)
    cv2.imwrite(f'{base}/{name}/apose-check.jpg', np.hstack([v, r])[100:800])
