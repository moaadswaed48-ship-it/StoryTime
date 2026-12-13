"""Find the front and side figures on each sheet and cut them out (uses scripts/3d-pilot/crop_views.cut)."""
import sys, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, f'{HERE}/..')
import cv2, numpy as np
from scipy import ndimage as ndi
from crop_views import cut
out = sys.argv[1]
boxes = {}
for name in sys.argv[2:]:
    bgr = cv2.imread(f'{HERE}/../../../docs/film/cast/{name}-sheet.jpg')
    c = bgr.astype(np.int32)
    bg = np.median(c[:20, :20].reshape(-1, 3), axis=0)
    fg = np.sqrt(((c - bg) ** 2).sum(-1)) > 40
    fg = ndi.binary_opening(fg, iterations=2)
    lab, n = ndi.label(fg)
    objs = ndi.find_objects(lab)
    big = []
    for i, sl in enumerate(objs):
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if h > 420:
            big.append((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop))
    big.sort()
    print(name, big)
    pad = 14
    H, W = bgr.shape[:2]
    bx = [(max(0, a - pad), max(0, b - pad), min(W, c_ + pad), min(H, d + pad)) for a, b, c_, d in big]
    boxes[name] = bx
    os.makedirs(f'{out}/{name}', exist_ok=True)
    for view, b in (('front', bx[0]), ('threeq', bx[1]), ('side', bx[2])):
        rgba = cut(bgr, b)
        cv2.imwrite(f'{out}/{name}/{view}-rgba.png', rgba)
json.dump(boxes, open(f'{out}/boxes.json', 'w'))
