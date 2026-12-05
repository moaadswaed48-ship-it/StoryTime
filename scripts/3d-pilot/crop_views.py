"""Cut one character's views out of an approved cast sheet. Free and local: no paid or online AI call.

Two cut-outs are merged, because each fails where the other works:
  - a colour key (the sheet background is plain cream): exact on the body, but it eats the white shoes;
  - rembg with the open "isnet-general-use" model, run on this machine: exact on the shoes and floor shadow, but
    it fades pale sleeves.
Above the shoe band the two are joined; inside the band rembg alone decides. Only the biggest shape is kept, then
each view is padded to a square 1024 px RGBA picture plus a white-background copy.

Usage: crop_views.py sheet.jpg outdir name:x0,y0,x1,y1[:flip] ...
Needs numpy, scipy, opencv, rembg and onnxruntime (scripts/3d-pilot/README.md lists the pinned versions).
"""
import sys
import cv2
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from rembg import new_session, remove

SESSION = None


def cut(bgr, box, flip=False, shoe_band=0.13):
    global SESSION
    SESSION = SESSION or new_session('isnet-general-use')
    x0, y0, x1, y1 = box
    crop = bgr[y0:y1, x0:x1]
    c = crop.astype(np.int32)
    h, w = c.shape[:2]
    corners = np.concatenate([c[:12, :12].reshape(-1, 3), c[:12, -12:].reshape(-1, 3)])
    strict = np.sqrt(((c - np.median(corners, axis=0)) ** 2).sum(-1)) < 13
    lab, _ = ndi.label(strict)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    back = np.isin(lab, edge[edge > 0])
    holes, n = ndi.label(strict & ~back)  # enclosed background: between the legs, under an arm
    sizes = ndi.sum(np.ones_like(holes), holes, range(1, n + 1))
    hole = np.isin(holes, 1 + np.flatnonzero(sizes > 120))
    key = ndi.binary_opening(~(back | hole), iterations=1)
    key = ndi.binary_closing(np.pad(key, 8), structure=np.ones((7, 7)))[8:-8, 8:-8]  # mends nicks in pale stripes
    key[int(h * (1 - shoe_band)):] = False
    big = Image.fromarray(cv2.cvtColor(crop, cv2.COLOR_BGR2RGB)).resize((w * 2, h * 2), Image.LANCZOS)
    net = np.asarray(remove(big, session=SESSION).resize((w, h), Image.LANCZOS))[..., 3] > 128
    fg = (key | net) & ~hole
    lab, n = ndi.label(fg)
    fg = lab == 1 + int(np.argmax(ndi.sum(np.ones_like(lab), lab, range(1, n + 1))))
    alpha = cv2.GaussianBlur((ndi.binary_erosion(fg) * 255).astype(np.uint8), (0, 0), 0.8)
    rgba = np.dstack([crop, alpha])
    ys, xs = np.nonzero(alpha > 40)
    rgba = rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    if flip:
        rgba = rgba[:, ::-1]
    side = int(max(rgba.shape[:2]) * 1.12)
    sq = np.zeros((side, side, 4), np.uint8)
    oy, ox = (side - rgba.shape[0]) // 2, (side - rgba.shape[1]) // 2
    sq[oy:oy + rgba.shape[0], ox:ox + rgba.shape[1]] = rgba
    return cv2.resize(sq, (1024, 1024), interpolation=cv2.INTER_LANCZOS4)


if __name__ == '__main__':
    sheet, outdir = cv2.imread(sys.argv[1]), sys.argv[2]
    for spec in sys.argv[3:]:
        parts = spec.split(':')
        rgba = cut(sheet, tuple(int(v) for v in parts[1].split(',')), flip=len(parts) > 2)
        cv2.imwrite(f'{outdir}/{parts[0]}-rgba.png', rgba)
        a = rgba[..., 3:4] / 255
        cv2.imwrite(f'{outdir}/{parts[0]}-white.png', (rgba[..., :3] * a + 255 * (1 - a)).astype(np.uint8))
