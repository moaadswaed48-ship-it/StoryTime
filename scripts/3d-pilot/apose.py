"""Lifts a character's hanging arms away from the body in a cut-out front view, with no AI: plain picture editing.

Why: the shape model welds an arm that touches the body onto it, and a welded arm cannot be raised. A picture with
the arms held out a little (an "A-pose") gives a shape whose arms are free.

How: each arm is a hand-drawn outline (a few points) with a shoulder point. The arm is lifted off the picture,
the strip of clothes it covered is mended from the cloth beside it (OpenCV "inpaint", a classic filter), and the
arm is put back turned outward about the shoulder. The second arm is the mirror image of the first unless given.

Usage: apose.py front-rgba.png out-rgba.png arms.json
arms.json: {"centre_x": 512, "angle": 32, "grow": 4, "arm": [[x, y], ...], "shoulder": [x, y], "cloth_edge": [[x, y], [x, y]]}
  arm         outline of the arm on the picture's left side, in pixels of the 1024 px view
  cloth_edge  two points on the edge of the clothes under that arm, top then bottom; right of that line is cloth
  right       optional {"arm", "shoulder", "cloth_edge"} for the arm on the picture's right, when it is not the mirror
              image of the left one (a braid over one shoulder, a hand on a walking stick)
  erase       optional list of outlines to rub out first (the walking stick)
  trim        optional list of outlines rubbed out of the finished picture, on both sides (a sleeve corner over the shoulder)
  rub         optional list of outlines rubbed out of the finished picture, as drawn (one side only)
  no_slivers  optional width in pixels: thinner strips are rubbed out of the finished picture
  paper, drop_like [[x, y, tolerance], ...], edge_unbounded, one_piece: clean-ups used for the family (see arms/)
"""
import json
import sys
import cv2
import numpy as np

src, out, cfg_path = sys.argv[1:4]
cfg = json.load(open(cfg_path))
im = cv2.imread(src, cv2.IMREAD_UNCHANGED)
h, w = im.shape[:2]
for outline in cfg.get('erase', []):
    cv2.fillPoly(im, [np.array(outline, np.int32)], (0, 0, 0, 0))
base = im.copy()
layers = []
for mirror in (False, True):
    flip = (lambda p: [2 * cfg['centre_x'] - p[0], p[1]]) if mirror else (lambda p: p)
    part = cfg
    if mirror and 'right' in cfg:  # drawn for this side: nothing to mirror
        part, flip = cfg['right'], (lambda p: p)
    arm = np.array([flip(p) for p in part['arm']], np.int32)
    sx, sy = flip(part['shoulder'])
    (ax, ay), (bx, by) = (flip(p) for p in part['cloth_edge'])
    mask = np.zeros((h, w), np.uint8)
    cv2.fillPoly(mask, [arm], 255)
    tight = mask.copy()
    if cfg.get('grow'):  # a few pixels wider, so no rim of the old arm is left behind
        mask = cv2.dilate(mask, np.ones((3, 3), np.uint8), iterations=cfg['grow'])
    yy, xx = np.mgrid[0:h, 0:w]
    keep = (xx - sx) ** 2 + (yy - sy) ** 2 < cfg.get('shoulder_radius', 26) ** 2  # the shoulder itself stays put
    lift = (mask > 0) & ~keep
    # the arm, on its own layer, turned outward about the shoulder
    layer = im.copy()
    layer[tight == 0] = 0
    if cfg.get('cloth_is_purple'):  # the rim of the dress that the outline caught stays on the body
        b, g, r = (layer[..., i].astype(np.float32) for i in range(3))
        layer[(b > g * 1.05) & (r > g * 1.25) & (r < 190)] = 0
    if cfg.get('paper'):  # the sheet's paper showing between arm and body: by colour, away from pale clothes
        b, g, r = (layer[..., i].astype(np.float32) for i in range(3))
        layer[(np.sqrt((r - 250) ** 2 + (g - 236) ** 2 + (b - 201) ** 2) < 22) & (b < g - 18)] = 0
    for (px, py, tol) in cfg.get('drop_like', []):  # cloth caught between the fingers: by its colour at a sample point
        ref = np.median(im[py - 3:py + 4, px - 3:px + 4, :3].reshape(-1, 3), axis=0)
        layer[np.sqrt(((layer[..., :3].astype(np.float32) - ref) ** 2).sum(-1)) < tol] = 0
    if cfg.get('paper_below_y'):  # scraps of the sheet's paper caught between hand and dress
        b, g, r = (layer[..., i].astype(np.float32) for i in range(3))
        paper = np.sqrt((r - 250) ** 2 + (g - 236) ** 2 + (b - 201) ** 2) < 30
        layer[paper & (np.mgrid[0:h, 0:w][0] > cfg['paper_below_y'])] = 0
    if cfg.get('light_below_y'):  # the same, where the paper is lit almost white along a dark sleeve
        b, g, r = (layer[..., i].astype(np.float32) for i in range(3))
        layer[(r > 228) & (g > 218) & (b > 185) & (np.mgrid[0:h, 0:w][0] > cfg['light_below_y'])] = 0
    # thin slivers (a hem line, a strip of paper along the cuff) would become flaps on the 3D shape: keep only
    # the solid arm, as one piece
    solid = cv2.morphologyEx((layer[..., 3] > 128).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(solid)
    solid = cv2.dilate((lab == 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))).astype(np.uint8), np.ones((3, 3), np.uint8))
    layer[solid == 0] = 0
    angle = cfg['angle'] * (1 if mirror else -1)
    M = cv2.getRotationMatrix2D((float(sx), float(sy)), angle, 1.0)
    layers.append(cv2.warpAffine(layer, M, (w, h), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0)))
    # under the arm: cloth on the body side of the edge line (mended), nothing on the other side
    side = (bx - ax) * (yy - ay) - (by - ay) * (xx - ax)
    cloth = lift & ((side < 0) if not mirror else (side > 0))
    if not cfg.get('edge_unbounded'):
        cloth &= (yy > ay) & (yy < by)
    base[lift] = 0
    mend = cv2.inpaint(np.ascontiguousarray(base[..., :3]), (lift & (base[..., 3] == 0)).astype(np.uint8) * 255, 6, cv2.INPAINT_TELEA)
    base[cloth, :3] = mend[cloth]
    base[cloth, 3] = 255
for layer in layers:
    a = layer[..., 3:4].astype(np.float32) / 255
    base[..., :3] = (layer[..., :3] * a + base[..., :3] * (1 - a)).astype(np.uint8)
    base[..., 3] = np.maximum(base[..., 3], layer[..., 3])
for outline in cfg.get('trim', []):  # a corner of the turned sleeve that sticks up over the shoulder (mirrored for the other side)
    for pts in (outline, [[2 * cfg['centre_x'] - x, y] for x, y in outline]):
        cv2.fillPoly(base, [np.array(pts, np.int32)], (0, 0, 0, 0))
for outline in cfg.get('rub', []):  # a scrap left on one side only (not mirrored)
    cv2.fillPoly(base, [np.array(outline, np.int32)], (0, 0, 0, 0))
if cfg.get('no_slivers'):  # strips thinner than this many pixels (left along a mended edge) would hang off the 3D shape as cords
    k = int(cfg['no_slivers'])
    solid = cv2.morphologyEx((base[..., 3] > 128).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    base[cv2.dilate(solid, np.ones((3, 3), np.uint8)) == 0] = 0
if cfg.get('one_piece'):  # stray slivers left behind would become crumbs on the shape
    n, lab, stats, _ = cv2.connectedComponentsWithStats((base[..., 3] > 128).astype(np.uint8))
    base[lab != 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))] = 0
cv2.imwrite(out, base)
