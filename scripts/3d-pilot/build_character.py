"""Shape + approved sheet views -> one rigged, textured, web-ready character (headless Blender, free).

    blender -b --python build_character.py -- shape.glb front-rgba.png side-rgba.png out_dir [config.json]

What it does, in order:
  1. loads the untextured shape (shape_local.py), turns it to face the camera, stands it on the floor at 1.1 units
     (the height of the Sari model), drops loose crumbs and thins it to a web-sized mesh;
  2. fits a small skeleton (20 bones, same names as the Sari rig where they match) from body measurements, and
     binds the mesh to it with Blender's automatic weights;
  3. paints the texture from the APPROVED sheet itself, not from an AI texture model: the front view is projected
     onto everything that faces forward, the side view onto both sides (mirrored), the back is filled from the
     side view (head and ponytail) and from the front view seen through the body (clothes), and anything hidden
     in both pictures (inner arms, under the hem) takes the nearest painted colour on the same body part;
  4. writes out_dir/<name>.glb plus four check renders (front, three-quarter, side, back).

`config.json` may override anything in DEFAULTS, most usefully the joint heights for another character.
"""
import json
import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree

DEFAULTS = {
    'name': 'maya',
    'height': 1.1,
    'yaw_deg': 0,  # turn about the vertical so the face looks toward Blender's -Y
    'tris': 36000,
    'tex': 2048,
    'uv_angle': 66,
    'face_slant': 0.5,  # head surfaces turned further from the camera than this are not painted from the front
    # joint heights as a share of body height; widths as a share of height (x outward from the middle)
    'hip_z': 0.315, 'knee_z': 0.175, 'ankle_z': 0.055, 'leg_x': 0.075,
    'spine_z': 0.40, 'chest_z': 0.50, 'neck_z': 0.615, 'head_z': 0.665, 'head_top_z': 0.93,
    'shoulder_z': 0.60, 'shoulder_x': 0.105, 'elbow_z': 0.47, 'elbow_x': 0.175, 'wrist_z': 0.355, 'wrist_x': 0.205,
    'hand_z': 0.30, 'hand_x': 0.215,
    'pony_root': [0.0, 0.10, 0.90], 'pony_mid': [0.0, 0.21, 0.80], 'pony_tip': [0.0, 0.24, 0.62],  # x, y(back), z
    'neck_cut_z': 0.63,  # above this the back is hair (side view); below it clothes (front view seen through)
    'ponytail': True,  # two extra bones for a ponytail (Maya); the rest of the family has none
    'arm_top_z': 0.7,  # the arms are looked for below this height
    'torso_from_z': 0.3, 'torso_half': 0.11,  # the back of the clothes: from this height up, this half-width
    'side_skin': False,  # True: the side picture also paints skin, ears and caps on the sides of the head, not hair only
    'back_spread': 0.45,  # how much of the front picture's width the back of the clothes reads (1 = all of it)
}


def args():
    a = sys.argv[sys.argv.index('--') + 1:]
    cfg = dict(DEFAULTS)
    if len(a) > 4:
        cfg.update(json.load(open(a[4])))
    return a[0], a[1], a[2], a[3], cfg


# ───────────────────────── mesh ─────────────────────────

def load_shape(path, cfg):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path)
    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    for o in bpy.context.scene.objects:
        o.select_set(o.type == 'MESH')
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    for o in list(bpy.context.scene.objects):
        if o != ob:
            bpy.data.objects.remove(o)
    ob.rotation_euler[2] += math.radians(cfg['yaw_deg'])
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    ob.data.materials.clear()

    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    # drop crumbs: islands with under 0.4 % of the vertices
    seen, islands = set(), []
    for v in bm.verts:
        if v in seen:
            continue
        stack, isl = [v], []
        seen.add(v)
        while stack:
            u = stack.pop()
            isl.append(u)
            for e in u.link_edges:
                w = e.other_vert(u)
                if w not in seen:
                    seen.add(w)
                    stack.append(w)
        islands.append(isl)
    limit = 0.004 * len(bm.verts)
    crumbs = [v for isl in islands if len(isl) < limit for v in isl]
    bmesh.ops.delete(bm, geom=crumbs, context='VERTS')
    print(f'islands {len(islands)}, crumbs removed {len(crumbs)} verts')
    bm.to_mesh(ob.data)
    bm.free()

    co = np.array([v.co[:] for v in ob.data.vertices])
    lo, hi = co.min(0), co.max(0)
    s = cfg['height'] / (hi[2] - lo[2])
    mid = (lo + hi) / 2
    for v in ob.data.vertices:
        v.co = Vector(((v.co.x - mid[0]) * s, (v.co.y - mid[1]) * s, (v.co.z - lo[2]) * s))

    tris = sum(len(p.vertices) - 2 for p in ob.data.polygons)
    if tris > cfg['tris']:
        m = ob.modifiers.new('thin', 'DECIMATE')
        m.ratio = cfg['tris'] / tris
        bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.ops.object.shade_smooth()
    ob.name = cfg['name']
    print('mesh', len(ob.data.vertices), 'verts', len(ob.data.polygons), 'faces')
    return ob


# ───────────────────────── skeleton ─────────────────────────

def joints(cfg):
    """Joint positions in Blender space (x toward her left, -y forward, z up), from the shares in cfg."""
    H = cfg['height']
    j = {}
    j['Hips'] = (0, 0.0, cfg['hip_z'] * H)
    j['Spine'] = (0, 0.0, cfg['spine_z'] * H)
    j['Spine01'] = (0, 0.0, cfg['chest_z'] * H)
    j['Neck'] = (0, 0.0, cfg['neck_z'] * H)
    j['Head'] = (0, 0.0, cfg['head_z'] * H)
    j['HeadTop'] = (0, 0.0, cfg['head_top_z'] * H)
    for side, sg in (('Left', 1), ('Right', -1)):
        j[side + 'Arm'] = (sg * cfg['shoulder_x'] * H, 0.0, cfg['shoulder_z'] * H)
        j[side + 'ForeArm'] = (sg * cfg['elbow_x'] * H, 0.0, cfg['elbow_z'] * H)
        j[side + 'Hand'] = (sg * cfg['wrist_x'] * H, 0.0, cfg['wrist_z'] * H)
        j[side + 'HandEnd'] = (sg * cfg['hand_x'] * H, 0.0, cfg['hand_z'] * H)
        j[side + 'UpLeg'] = (sg * cfg['leg_x'] * H, 0.0, cfg['hip_z'] * H)
        j[side + 'Leg'] = (sg * cfg['leg_x'] * H, 0.0, cfg['knee_z'] * H)
        j[side + 'Foot'] = (sg * cfg['leg_x'] * H, 0.0, cfg['ankle_z'] * H)
        j[side + 'Toe'] = (sg * cfg['leg_x'] * H, -0.07 * H, 0.012 * H)
    if cfg['ponytail']:
        for k in ('pony_root', 'pony_mid', 'pony_tip'):
            j[k] = tuple(c * H for c in cfg[k])
    return j


BONES = [  # name, head joint, tail joint, parent, connected
    ('Hips', 'Hips', 'Spine', None),
    ('Spine', 'Spine', 'Spine01', 'Hips'),
    ('Spine01', 'Spine01', 'Neck', 'Spine'),
    ('Neck', 'Neck', 'Head', 'Spine01'),
    ('Head', 'Head', 'HeadTop', 'Neck'),
    ('Ponytail', 'pony_root', 'pony_mid', 'Head'),
    ('Ponytail01', 'pony_mid', 'pony_tip', 'Ponytail'),
]
for S in ('Left', 'Right'):
    BONES += [
        (S + 'Arm', S + 'Arm', S + 'ForeArm', 'Spine01'),
        (S + 'ForeArm', S + 'ForeArm', S + 'Hand', S + 'Arm'),
        (S + 'Hand', S + 'Hand', S + 'HandEnd', S + 'ForeArm'),
        (S + 'UpLeg', S + 'UpLeg', S + 'Leg', 'Hips'),
        (S + 'Leg', S + 'Leg', S + 'Foot', S + 'UpLeg'),
        (S + 'Foot', S + 'Foot', S + 'Toe', S + 'Leg'),
    ]


def centre_joints(ob, j, cfg):
    """Moves each joint to the middle of the flesh around it: the shares only say roughly where a joint is."""
    co = np.array([v.co[:] for v in ob.data.vertices])
    H = cfg['height']

    def mid(name, radius, axes=(0, 1)):
        p = np.array(j[name])
        near = co[(np.abs(co[:, 2] - p[2]) < 0.012 * H) & (np.hypot(co[:, 0] - p[0], co[:, 1] - p[1]) < radius * H)]
        if len(near) < 8:
            return
        c = (near.min(0) + near.max(0)) / 2
        q = list(j[name])
        for a in axes:
            q[a] = float(c[a])
        j[name] = tuple(q)

    for S, sg in (('Left', 1), ('Right', -1)):
        for n, r in (('Leg', 0.06), ('Foot', 0.06)):
            mid(S + n, r)
        mid(S + 'UpLeg', 0.07, axes=(1,))
        mid(S + 'Arm', 0.07, axes=(1,))
        # the arm, wherever it points: from the shoulder to the fingertips (the outermost points on that side)
        side = co[(co[:, 0] * sg > cfg['shoulder_x'] * H) & (co[:, 2] < cfg['arm_top_z'] * H)]
        tip = side[np.argsort(-side[:, 0] * sg)[:40]].mean(0)
        sh = np.array(j[S + 'Arm'])
        for n, t in (('ForeArm', 0.47), ('Hand', 0.80)):
            g = sh + (tip - sh) * t
            near = side[np.linalg.norm(side - g, axis=1) < 0.05 * H]
            j[S + n] = tuple(float(c) for c in (near.mean(0) if len(near) > 8 else g))
        j[S + 'HandEnd'] = tuple(float(c) for c in tip)
    for n in ('Hips', 'Spine', 'Spine01', 'Neck'):
        mid(n, 0.2, axes=(1,))
    mid('Head', 0.12, axes=(1,))
    j['HeadTop'] = (0, j['Head'][1], j['HeadTop'][2])
    # the ponytail: everything that hangs behind the back of the body, above the waist
    pony = pony_mask(co, cfg) if cfg['ponytail'] else np.zeros(len(co), bool)
    if pony.sum() > 50:
        pc = co[pony]
        zs = np.sort(pc[:, 2])
        tip = pc[pc[:, 2] <= zs[int(len(zs) * 0.06)]].mean(0)
        top = pc[pc[:, 2] >= zs[int(len(zs) * 0.88)]].mean(0)
        j['pony_tip'] = (0.0, float(tip[1]), float(tip[2]))
        j['pony_mid'] = (0.0, float(top[1]), float(top[2]))
        j['pony_root'] = (0.0, float(j['Head'][1] + 0.07 * H), float(top[2] - 0.01 * H))
    return j


def pony_mask(co, cfg):
    H = cfg['height']
    ring = co[np.abs(co[:, 2] - 0.8 * H) < 0.02 * H]  # a slice through the forehead
    r = (ring[:, 0].max() - ring[:, 0].min()) / 2
    return (co[:, 1] > ring[:, 1].min() + 1.95 * r) & (co[:, 2] > 0.5 * H)


def bind_ponytail(ob, j, cfg):
    """The ponytail is what lies behind the ball of the head. Automatic weights hand the hanging ponytail to the back and shoulders. Give it to its own two bones."""
    co = np.array([v.co[:] for v in ob.data.vertices])
    idx = np.nonzero(pony_mask(co, cfg))[0]
    if not len(idx):
        return
    H = cfg['height']

    def seg_dist(p, a, b):
        a, b = np.array(a), np.array(b)
        t = np.clip(((p - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1)
        return np.linalg.norm(p - (a + t[:, None] * (b - a)), axis=1)

    pc = co[idx]
    d1 = seg_dist(pc, j['pony_root'], j['pony_mid'])
    d2 = seg_dist(pc, j['pony_mid'], j['pony_tip'])
    w1, w2 = 1 / (d1 + 0.01 * H) ** 2, 1 / (d2 + 0.01 * H) ** 2
    near_root = np.clip(1 - np.linalg.norm(pc - np.array(j['pony_root']), axis=1) / (0.09 * H), 0, 1)
    wh = near_root * (w1 + w2)
    tot = w1 + w2 + wh
    for g in ob.vertex_groups:
        g.remove([int(i) for i in idx])
    for name, w in (('Ponytail', w1 / tot), ('Ponytail01', w2 / tot), ('Head', wh / tot)):
        g = ob.vertex_groups[name]
        for i, x in zip(idx, w):
            if x > 0.01:
                g.add([int(i)], float(x), 'REPLACE')


def build_rig(ob, j):
    bones = [b for b in BONES if b[1] in j and b[2] in j]
    arm = bpy.data.armatures.new('rig')
    rig = bpy.data.objects.new('rig', arm)
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    for name, h, t, parent in bones:
        b = arm.edit_bones.new(name)
        b.head, b.tail = Vector(j[h]), Vector(j[t])
        if parent:
            b.parent = arm.edit_bones[parent]
            b.use_connect = (arm.edit_bones[parent].tail - b.head).length < 1e-5
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    rig.select_set(True)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    ok = len(ob.vertex_groups) > 0 and any(len(v.groups) for v in ob.data.vertices)
    print('automatic weights', 'ok' if ok else 'FAILED')
    return rig, ok


# ───────────────────────── texture ─────────────────────────

def load_rgba(path):
    img = bpy.data.images.load(path)
    w, h = img.size
    px = np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)[::-1]  # row 0 = top
    return px


def bleed(px, rounds=40):
    """Spreads the edge colours outward into the transparent area, so a sample just off the figure is still paint."""
    rgb, a = px[..., :3].copy(), (px[..., 3] > 0.5)
    for _ in range(5):  # the outermost pixels are a mix of figure and paper: do not paint with them
        a = a & np.roll(a, 1, 0) & np.roll(a, -1, 0) & np.roll(a, 1, 1) & np.roll(a, -1, 1)
    rgb[~a] = 0
    for _ in range(rounds):
        acc = np.zeros_like(rgb)
        cnt = np.zeros(a.shape, np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            acc += np.roll(rgb * a[..., None], (dy, dx), (0, 1))
            cnt += np.roll(a, (dy, dx), (0, 1))
        grow = (~a) & (cnt > 0)
        rgb[grow] = acc[grow] / cnt[grow][:, None]
        a = a | grow
    return rgb


def blur(a, r):
    """Box blur, three passes (close to a Gaussian), edges repeated. a: (h, w, c)."""
    r = max(1, int(r))
    for _ in range(3):
        for ax in (0, 1):
            pad = [(0, 0)] * a.ndim
            pad[ax] = (r, r)
            c = np.cumsum(np.pad(a, pad, mode='edge'), axis=ax, dtype=np.float64)
            hi_ = np.take(c, np.arange(2 * r, c.shape[ax]), axis=ax)
            lo_ = np.concatenate([np.zeros_like(np.take(c, [0], axis=ax)), np.take(c, np.arange(0, c.shape[ax] - 2 * r - 1), axis=ax)], axis=ax)
            a = (hi_ - lo_) / (2 * r + 1)
    return a


def bleed_blur(rgb, r):
    return blur(rgb.astype(np.float64), r).astype(np.float32)


def alpha_box(px):
    ys, xs = np.nonzero(px[..., 3] > 0.5)
    return xs.min(), xs.max(), ys.min(), ys.max()


def sample(rgb, u, v):
    """Bilinear sample at pixel coordinates (u across, v down)."""
    h, w = rgb.shape[:2]
    u = np.clip(u, 0, w - 1.001)
    v = np.clip(v, 0, h - 1.001)
    x0, y0 = u.astype(int), v.astype(int)
    fx, fy = (u - x0)[:, None], (v - y0)[:, None]
    return (rgb[y0, x0] * (1 - fx) * (1 - fy) + rgb[y0, x0 + 1] * fx * (1 - fy)
            + rgb[y0 + 1, x0] * (1 - fx) * fy + rgb[y0 + 1, x0 + 1] * fx * fy)


def silhouette(pts, tris, R=360):
    """Filled outline of the mesh seen flat-on. pts: (n, 2) in 0..1 (across, up). Row 0 = top."""
    mask = np.zeros((R, R), bool)
    p = pts * (R - 1)
    for t in tris:
        a, b, c = p[t[0]], p[t[1]], p[t[2]]
        x0, x1 = int(min(a[0], b[0], c[0])), int(max(a[0], b[0], c[0])) + 1
        y0, y1 = int(min(a[1], b[1], c[1])), int(max(a[1], b[1], c[1])) + 1
        d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(d) < 1e-9:
            continue
        gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
        w0 = ((b[1] - c[1]) * (gx - c[0]) + (c[0] - b[0]) * (gy - c[1])) / d
        w1 = ((c[1] - a[1]) * (gx - c[0]) + (a[0] - c[0]) * (gy - c[1])) / d
        ins = (w0 >= -0.01) & (w1 >= -0.01) & (w0 + w1 <= 1.01)
        mask[np.clip(R - 1 - gy[ins], 0, R - 1), np.clip(gx[ins], 0, R - 1)] = True
    return mask


def fit_view(mask, alpha, box, top=1.0):
    """Finds where the picture sits on the mesh outline: starts from the two bounding boxes, then nudges the
    scale and offset until the outlines overlap best. Returns (au, bu, av, bv): pixel = a * share + b, with the
    share measured across (0..1) and down from the top (0..1). `top` < 1 scores only that upper share (the head)."""
    R = mask.shape[0]
    x0, x1, y0, y1 = box
    q = [float(x1 - x0), float(x0), float(y1 - y0), float(y0)]
    gy, gx = np.mgrid[0:R, 0:R] / (R - 1)
    h, w = alpha.shape
    rows = int(R * top)

    def score(q):
        u = np.clip((q[0] * gx + q[1]).astype(int), 0, w - 1)
        v = np.clip((q[2] * gy + q[3]).astype(int), 0, h - 1)
        a, m = alpha[v, u][:rows], mask[:rows]
        return (a & m).sum() / max(1, (a | m).sum())

    best = score(q)
    first = best
    for step in (8, 4, 2, 1):
        moved = True
        while moved:
            moved = False
            for i in range(4):
                for d in (-step, step):
                    t = list(q)
                    t[i] += d
                    sc = score(t)
                    if sc > best + 1e-5:
                        q, best, moved = t, sc, True
    print(f'outline overlap {first:.3f} -> {best:.3f}')
    if DEBUG_DIR:
        u = np.clip((q[0] * gx + q[1]).astype(int), 0, w - 1)
        v = np.clip((q[2] * gy + q[3]).astype(int), 0, h - 1)
        dbg = np.dstack([mask, alpha[v, u], np.zeros_like(mask), np.ones_like(mask)]).astype(np.float32)
        img = bpy.data.images.new('dbg', R, R)
        img.pixels = dbg[::-1].ravel()
        img.filepath_raw = os.path.join(DEBUG_DIR, f'outline-{fit_view.count}.png')
        img.file_format = 'PNG'
        img.save()
        fit_view.count += 1
    return q


fit_view.count = 0
DEBUG_DIR = None


def share_out_uv(ob, cfg):
    """Gives the picture's room to what the eye looks at. Curly hair unwraps into thousands of crumbs, each with its
    own margin, which used to leave the face and the clothes a small corner of the picture. Crumbs are halved, the
    face is enlarged, and everything is packed again with a thin margin."""
    from bpy_extras import mesh_utils
    me = ob.data
    H = cfg['height']
    uvs = me.uv_layers.active.data
    islands = mesh_utils.mesh_linked_uv_islands(me)
    area = [sum(me.polygons[i].area for i in isl) for isl in islands]
    total = sum(area)
    small = big = 0
    for isl, a in zip(islands, area):
        k = 1.0
        if a < total / 3000:
            k, small = 0.5, small + 1
        else:
            cen = np.mean([me.polygons[i].center[:] for i in isl], axis=0)
            nrm = np.mean([me.polygons[i].normal[:] for i in isl], axis=0)
            if nrm[1] < -0.55 and cfg['neck_cut_z'] * H < cen[2] < cfg['head_top_z'] * H and abs(cen[0]) < 0.12 * H and a > total / 400:
                k, big = cfg.get('face_room', 1.5), big + 1
        if k == 1.0:
            continue
        loops = [l for i in isl for l in me.polygons[i].loop_indices]
        pts = np.array([uvs[l].uv[:] for l in loops])
        c = pts.mean(0)
        for l, q in zip(loops, c + (pts - c) * k):
            uvs[l].uv = q
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    try:
        bpy.ops.uv.select_all(action='SELECT')
        bpy.ops.uv.pack_islands(rotate=False, margin=0.0015)
        ok = True
    except Exception as e:  # noqa: BLE001 (any failure here only costs sharpness)
        ok = str(e)
    bpy.ops.object.mode_set(mode='OBJECT')
    print('uv islands', len(islands), 'crumbs halved', small, 'face islands enlarged', big, 'packed', ok)


def paint(ob, front_path, side_path, cfg, out_png):
    me = ob.data
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.quads_convert_to_tris()
    bpy.ops.uv.smart_project(angle_limit=math.radians(cfg['uv_angle']), island_margin=0.004)  # a wide angle keeps bumpy hair in a few big islands
    bpy.ops.object.mode_set(mode='OBJECT')
    if cfg.get('uv_share', True):
        share_out_uv(ob, cfg)

    N = cfg['tex']
    co = np.array([v.co[:] for v in me.vertices])
    no = np.array([v.normal[:] for v in me.vertices])
    uv = np.array([l.uv[:] for l in me.uv_layers.active.data])
    tri_v = np.array([p.vertices[:] for p in me.polygons])
    tri_l = np.array([p.loop_indices[:] for p in me.polygons])
    # dominant bone group per vertex -> body part
    part_of = {}
    for g in ob.vertex_groups:
        n = g.name
        part_of[g.index] = (4 if 'Hand' in n else 1 if 'Arm' in n else 2 if 'Leg' in n or 'Foot' in n else 3 if n in ('Head', 'Neck') or 'Pony' in n else 0) \
            + (10 if n.startswith('Left') else 20 if n.startswith('Right') else 0)
    vpart = np.zeros(len(me.vertices), int)
    for v in me.vertices:
        if v.groups:
            vpart[v.index] = part_of[max(v.groups, key=lambda g: g.weight).group]
    # coarse parts for painting: 0 body (trunk, skirt, legs, shoes), 3 head and hair, 11 / 21 her left / right arm,
    # 14 / 24 her hands (apart from the sleeves, so a hidden palm is filled with skin, not with the pale cuff)
    vpart = np.where((vpart % 10 == 1) | (vpart % 10 == 4), vpart, np.where(vpart == 3, 3, 0))

    # rasterise every triangle into texture space: position, normal and body part per texel
    pos = np.zeros((N, N, 3), np.float32)
    nor = np.zeros((N, N, 3), np.float32)
    part = np.zeros((N, N), np.int16)
    hit = np.zeros((N, N), bool)
    for t in range(len(tri_v)):
        p = uv[tri_l[t]] * N
        x0, x1 = int(max(0, math.floor(p[:, 0].min() - 1))), int(min(N - 1, math.ceil(p[:, 0].max() + 1)))
        y0, y1 = int(max(0, math.floor(p[:, 1].min() - 1))), int(min(N - 1, math.ceil(p[:, 1].max() + 1)))
        if x1 < x0 or y1 < y0:
            continue
        gx, gy = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
        d = (p[1, 1] - p[2, 1]) * (p[0, 0] - p[2, 0]) + (p[2, 0] - p[1, 0]) * (p[0, 1] - p[2, 1])
        if abs(d) < 1e-12:
            continue
        b0 = ((p[1, 1] - p[2, 1]) * (gx - p[2, 0]) + (p[2, 0] - p[1, 0]) * (gy - p[2, 1])) / d
        b1 = ((p[2, 1] - p[0, 1]) * (gx - p[2, 0]) + (p[0, 0] - p[2, 0]) * (gy - p[2, 1])) / d
        b2 = 1 - b0 - b1
        e = -0.6 / max(1.0, math.sqrt(abs(d)))  # a little over the edge, so islands get a painted rim
        inside = (b0 >= e) & (b1 >= e) & (b2 >= e)
        if not inside.any():
            continue
        yy, xx = np.nonzero(inside)
        w = np.stack([b0[inside], b1[inside], b2[inside]], 1)
        ty, tx = N - 1 - (yy + y0), xx + x0  # image row 0 = top
        strict = (w >= 0).all(1)
        keep = strict | ~hit[ty, tx]
        ty, tx, w = ty[keep], tx[keep], w[keep]
        vi = tri_v[t]
        pos[ty, tx] = w @ co[vi]
        nor[ty, tx] = w @ no[vi]
        part[ty, tx] = vpart[vi[int(np.argmax(w.sum(0)))]]
        hit[ty, tx] = True

    ys, xs = np.nonzero(hit)
    P = pos[ys, xs].astype(np.float64)
    Nn = nor[ys, xs].astype(np.float64)
    Nn /= np.maximum(np.linalg.norm(Nn, axis=1, keepdims=True), 1e-9)
    prt = part[ys, xs]
    print('texels', len(P), 'share of the picture used', round(float(hit.mean()), 3))

    # Is each texel seen by the front camera (looking along +y)? If not, which body part does the front camera see
    # at that spot? Head texels are also tested against a side camera (looking inward along x).
    bvh = BVHTree.FromObject(ob, bpy.context.evaluated_depsgraph_get())
    face_part = np.array([vpart[pl.vertices[0]] for pl in me.polygons])
    vis_f = np.zeros(len(P), bool)
    vis_s = np.zeros(len(P), bool)
    same = np.zeros(len(P), bool)
    eps = 0.004
    for i in range(len(P)):
        p, n = P[i], Nn[i]
        o = Vector(p + n * eps)
        if n[1] < -0.05:
            vis_f[i] = bvh.ray_cast(o, Vector((0, -1, 0)))[0] is None
        if not vis_f[i]:
            first = bvh.ray_cast(Vector((p[0], -10, p[2])), Vector((0, 1, 0)))
            same[i] = first[0] is not None and face_part[first[2]] == prt[i]
        if prt[i] == 3 and abs(n[0]) > 0.05:
            vis_s[i] = bvh.ray_cast(o, Vector((math.copysign(1, n[0]), 0, 0)))[0] is None

    front, side = load_rgba(front_path), load_rgba(side_path)
    f_rgb, s_rgb = bleed(front), bleed(side)
    lo, hi = co.min(0), co.max(0)
    span = hi - lo
    H = cfg['height']
    # front picture: across = x (her left is picture right); side picture: she looks to picture right, so
    # across = -y (forward). The side picture is used for the head and hair only, on both sides, and is lined up
    # on the head alone (the legs stand differently in the two pictures).
    nf = np.stack([(co[:, 0] - lo[0]) / span[0], (co[:, 2] - lo[2]) / span[2]], 1)
    ns = np.stack([(hi[1] - co[:, 1]) / span[1], (co[:, 2] - lo[2]) / span[2]], 1)
    qf = fit_view(silhouette(nf, tri_v), front[..., 3] > 0.5, alpha_box(front))
    qs = fit_view(silhouette(ns, tri_v), side[..., 3] > 0.5, alpha_box(side), top=1 - cfg['neck_cut_z'])
    down = 1 - (P[:, 2] - lo[2]) / span[2]
    back = np.clip(Nn[:, 1], 0, 1)
    # on the back of the dress the front picture is read nearer its edges, so the pocket and buttons stay in front
    x = P[:, 0].copy()
    torso = (prt == 0) & (P[:, 2] > cfg['torso_from_z'] * H)
    hw = cfg['torso_half'] * H
    spread = cfg['back_spread']
    if cfg.get('back_edge'):
        # the family: the half-width is the body's own outline at each height, so the back reads the plain cloth
        # along the sides of the front picture and never the apron, the pocket or the buttons in the middle
        body = co[vpart == 0]
        edges = np.linspace(lo[2], hi[2], 97)
        wz = np.array([np.percentile(np.abs(body[(body[:, 2] >= a) & (body[:, 2] < b)][:, 0]), 96) if ((body[:, 2] >= a) & (body[:, 2] < b)).sum() > 5 else 0.0 for a, b in zip(edges[:-1], edges[1:])])
        wz = np.convolve(np.pad(wz, 2, mode='edge'), np.ones(5) / 5, mode='valid')
        hw = np.interp(P[:, 2], (edges[:-1] + edges[1:]) / 2, wz) * cfg['back_edge']
    push = np.clip(back * 3, 0, 1) * torso
    if not cfg.get('back_edge'):
        x = np.where(push > 0, np.sign(x) * (((1 - spread) * hw + spread * np.abs(x)) * push + np.abs(x) * (1 - push)), x)
    fu = qf[0] * (x - lo[0]) / span[0] + qf[1]
    fv = qf[2] * down + qf[3]
    # round the back of the head the side picture is slid forward a little, so hair strands wrap instead of smearing
    wrap = back * np.clip(1 - np.abs(P[:, 0]) / (0.16 * H), 0, 1) * 0.1 * H
    su = qs[0] * (hi[1] - P[:, 1] + wrap) / span[1] + qs[1]
    sv = qs[2] * down + qs[3]
    cf, cs = sample(f_rgb, fu, fv), sample(s_rgb, su, sv)
    if cfg.get('back_edge'):
        # the back of the clothes: the cloth seen at the two sides of the front picture at that height, blended across
        k = np.clip((P[:, 0] / np.maximum(hw, 1e-6) + 0.7) / 1.4, 0, 1)
        k = (k * k * (3 - 2 * k))[:, None]
        if cfg.get('back_side'):  # one side of the front is covered (a braid): both halves read the other side
            k = np.full_like(k, 1.0 if cfg['back_side'] > 0 else 0.0)
        wob = spread * P[:, 0]
        left = sample(f_rgb, qf[0] * (-hw + wob - lo[0]) / span[0] + qf[1], fv)
        right = sample(f_rgb, qf[0] * (hw + wob - lo[0]) / span[0] + qf[1], fv)
    if cfg.get('back_zones'):
        # The back and the sides of the clothes: each garment takes its own cloth, cut as a small plain patch from the
        # front picture. The patch gives the colour (its middle value) and the weave (stripes, dots, knit: the patch
        # with its light and shade divided out), laid round the body like wallpaper, mirrored at every repeat so no
        # seam shows. zones: [[from this share of the height up, x, y, gain, half-size of the patch], ...], top first.
        zshare = (P[:, 2] - lo[2]) / span[2]
        flat = cf.copy()
        base_of = np.zeros((len(P), 3))
        done = np.zeros(len(P), bool)
        ring = cfg['torso_half'] * H * 1.15
        su_ = np.arctan2(P[:, 0], P[:, 1]) * ring * qf[0] / span[0]  # along the body's girth, in picture pixels
        sv_ = down * qf[2]
        seen_through = sample(f_rgb, qf[0] * (P[:, 0] - lo[0]) / span[0] + qf[1], fv)
        for z_from, px_, py_, *more in cfg['back_zones']:
            more = list(more) + [None] * 4
            gain = more[0] or 1
            half = int(more[1] or 26)
            strength = 1.0 if more[2] is None else more[2]  # how strongly the weave shows (0 = plain cloth)
            soft = int(more[3] or max(3, half // 4))  # light and shade broader than this many pixels are not weave
            patch = front[py_ - half:py_ + half + 1, px_ - half:px_ + half + 1, :3].astype(np.float64)
            base = np.median(patch.reshape(-1, 3), axis=0) * gain
            weave = 1 + (np.clip(patch / np.maximum(blur(patch, soft), 1e-3), 0.72, 1.35) - 1) * strength
            n = patch.shape[0]
            iu, iv = np.mod(su_.astype(int), 2 * n), np.mod(sv_.astype(int), 2 * n)
            iu, iv = np.where(iu < n, iu, 2 * n - 1 - iu), np.where(iv < n, iv, 2 * n - 1 - iv)
            pick = ~done & (zshare >= z_from)
            if z_from == 0 and cfg.get('match_below', True):
                # trousers and skirts: below the hips the back is the front picture seen through; the cloth laid on
                # above takes that brightness, so no band shows where the two meet
                band = (prt == 0) & (Nn[:, 1] > 0.5) & (P[:, 2] < cfg['torso_from_z'] * H) & (P[:, 2] > (cfg['torso_from_z'] - 0.07) * H)
                if band.sum() > 200:
                    base = base * np.clip(np.median(seen_through[band], axis=0) / np.maximum(base, 1e-3), 0.7, 1.45).mean() / 0.9
            flat[pick] = base * weave[iv[pick], iu[pick]]
            base_of[pick] = base
            done |= pick
        shade = np.clip(0.9 + 0.1 * Nn[:, 2:3], 0.8, 1.05)  # a touch darker under folds
        left = right = flat * shade
        k = np.zeros((len(P), 1))
        # where the arm leaves the body the cloth belongs to the sleeve, which the front picture paints by itself
        high = P[:, 2] > (cfg['shoulder_z'] - 0.13) * H
        beside = np.where(high, np.clip((cfg['shoulder_x'] * H * 1.3 - np.abs(P[:, 0])) / (cfg['shoulder_x'] * H * 0.22), 0, 1), 1.0)
        # ...and that line is drawn by place, not by which bone holds a point (that border is ragged)
        torso = ((prt == 0) | (high & (prt % 10 == 1))) & (P[:, 2] > cfg['torso_from_z'] * H)
        push = np.clip(back * 3, 0, 1) * torso
        # the sides of the body: the front picture smears there (one column of it stretched over the whole flank), so
        # they take the cloth too, but only where the picture shows that cloth (not a braid, an apron or a hand)
        cb = sample(bleed_blur(f_rgb, 6), fu, fv)
        tone = cb.sum(1) / np.maximum(base_of.sum(1), 1e-6)
        hue = np.linalg.norm(cb / np.maximum(cb.sum(1, keepdims=True), 1e-6) - base_of / np.maximum(base_of.sum(1, keepdims=True), 1e-6), axis=1)
        clothy = (tone > 0.3) & (tone < 1.8) & (hue < 0.1)
        rim = front[..., 3] > 0.5  # a spot at the very rim of the cut-out, or off it, shows paper or nothing: cloth too
        for _ in range(4):
            rim = rim & np.roll(rim, 1, 0) & np.roll(rim, -1, 0) & np.roll(rim, 1, 1) & np.roll(rim, -1, 1)
        off = ~rim[np.clip(fv.astype(int), 0, rim.shape[0] - 1), np.clip(fu.astype(int), 0, rim.shape[1] - 1)]
        flank = (clothy | off) * np.clip((Nn[:, 1] + 0.62) / 0.3, 0, 1) * (1.0 if cfg.get('flanks', True) else 0.0)
        low = ((prt == 0) | (high & (prt % 10 == 1))) & (P[:, 2] > (cfg['torso_from_z'] - cfg.get('flank_below', 0.06)) * H)
        push = np.maximum(push, flank * low) * beside
    if cfg.get('back_edge') or cfg.get('back_zones'):
        cf = cf * (1 - push[:, None]) + (left * (1 - k) + right * k) * push[:, None]
    # is the spot really on the figure in that picture? (a little way off the rim still counts: the fit is not exact)
    def on_figure(px, u, v, grow=14):
        a = px[..., 3] > 0.5
        for _ in range(grow):
            a = a | np.roll(a, 1, 0) | np.roll(a, -1, 0) | np.roll(a, 1, 1) | np.roll(a, -1, 1)
        h_, w_ = a.shape
        return a[np.clip(v.astype(int), 0, h_ - 1), np.clip(u.astype(int), 0, w_ - 1)]
    in_f, in_s = on_figure(front, fu, fv), on_figure(side, su, sv)
    head = prt == 3
    head_y = co[vpart == 3][:, 1].mean()

    # 1. what the front picture sees, it paints: the face, the glasses, the pocket
    #    (on the head only where the surface really faces the camera: at a slant the picture smears)
    facing = np.clip(-Nn[:, 1] * 1.6, 0, 1) ** 1.5
    facing = np.where(head, np.clip((-Nn[:, 1] - cfg['face_slant']) / 0.22, 0, 1), facing)
    wf = vis_f * facing * 4
    # 2. head and hair away from the front: the side picture (sides), slid round for the back
    #    (not the parts of the face that look forward but sit behind the glasses: those are filled in step 4)
    behind = P[:, 1] > head_y
    ws = head * np.maximum(vis_s * np.clip(np.abs(Nn[:, 0]), 0, 1) ** 2, np.maximum(back ** 2, behind * 0.05)) * ((Nn[:, 1] > -0.35) | behind)
    # 3. body away from the front: the front picture "seen through" the same body part. Stripes, dress and
    #    leggings run level, so they wrap round arms, body and legs without a seam.
    #    On the head the side picture is trusted for hair only (dark, or the teal hair tie): its face does not line
    #    up with this shape, so skin and ears away from the front are filled in step 4 from the skin beside them.
    r_, g_, b_ = cs[:, 0], cs[:, 1], cs[:, 2]
    if cfg['side_skin']:  # the family: dark hair only, so brown skin in shadow is not taken for hair
        hairlike = ((r_ < 0.5) & ((0.3 * r_ + 0.6 * g_ + 0.1 * b_) < 0.33)) | ((g_ > r_ * 1.15) & (b_ > r_))
    else:
        hairlike = ((r_ < 0.62) & ((0.3 * r_ + 0.6 * g_ + 0.1 * b_) < 0.5)) | ((g_ > r_ * 1.15) & (b_ > r_))
    lab_skin = np.zeros(len(P), bool)
    if cfg['side_skin']:  # trust the side picture for the whole side of the head (ear, cheek, cap), where it is seen square-on
        # only from the middle of the head backward and not round the back: further forward the two pictures disagree
        # (an eye lands on the temple), and round the back an ear would be painted twice
        direct = head * vis_s * np.clip((np.abs(Nn[:, 0]) - 0.45) / 0.3, 0, 1) ** 2 * (P[:, 1] > head_y - 0.02 * H) * np.clip(1 - back * 3, 0, 1)
        if cfg.get('side_labels', True):
            # 13 Dec: the side picture never lines up exactly with this shape, so skin painted from it showed a second
            # jaw line, a second ear, patches. Now it only says WHAT is at a spot. Hair and caps are still painted from
            # it (a strand out of place does not show); skin is filled smooth from the face's own skin (step 4).
            face = head & vis_f & (facing > 0.8) & (P[:, 2] < cfg.get('brow_z', 0.85) * H) & (np.abs(P[:, 0]) < 0.05 * H)
            skin_ref = np.median(cf[face], axis=0) if face.sum() > 50 else np.array([0.75, 0.5, 0.36])
            d_s = np.linalg.norm(cs - skin_ref, axis=1)
            warm = (r_ > g_ * 1.12) & (g_ > b_ * 1.05)
            skinny = ~hairlike & warm & (d_s < cfg.get('skin_tol', 0.33))
            lab_skin = head & skinny & in_s & ((back < 0.3) | bool(cfg.get('nape_skin'))) & (P[:, 2] < (cfg.get('brow_z', 0.85) + cfg.get('skin_above_brow', 0.035)) * H) & (P[:, 2] > cfg['neck_cut_z'] * H - 0.02 * H)
            direct = np.where(skinny, 0, direct)
            print('skin colour', skin_ref.round(2), 'side-of-head skin texels', int(lab_skin.sum()))
        ws = np.where(hairlike, ws, direct)
        if cfg.get('side_labels', True):
            # the front picture owns everything it can see, right up to the outline (the shape was made from it, so it
            # fits); the side picture only paints what turns away from the front. No second hairline, no second jaw.
            ws = ws * (Nn[:, 1] > cfg.get('side_from', -0.2))
    else:
        ws = ws * hairlike
    wt = (~head) * same * (1 - facing * vis_f)
    if cfg.get('back_zones'):
        wt = np.maximum(wt, (~head) * push)  # cloth laid on by hand is known, whatever the front camera sees there
    if cfg['side_skin']:
        # the sheet's cream paper clings to the rim of a cut-out (between curls, along a profile): never paint a head with it
        def paper(c):
            return (np.linalg.norm(c - np.array([0.98, 0.925, 0.79]), axis=1) < 0.16) & (c[:, 0] - c[:, 2] > 0.1)
        wf = np.where(head & (paper(cf) | ~in_f), 0, wf)
        ws = np.where(paper(cs) | ~in_s, 0, ws)
    wsum = wf + ws + wt
    col = (cf * (wf + wt)[:, None] + cs * ws[:, None]) / np.maximum(wsum, 1e-9)[:, None]
    known = wsum > 0.03
    # 4. hidden in every picture (under an arm, between the legs): the nearest painted texel of the same body part
    DEPTH = np.array([1, 3, 1])  # depth counts triple: skin behind the glasses takes skin beside it, not the frame
    jobs = [(pid, known & (prt == pid), ~known & (prt == pid)) for pid in np.unique(prt)]
    if cfg.get('brow_z'):
        # Above the eyebrows, whatever no picture saw is hair (the underside of a curl, the top of the head): fill it
        # from hair, never from the forehead beside it. Hair is told by the colour of the back of the head.
        behind_ = P[:, 1] > head_y + 0.04 * H
        back_head = known & head & behind_ & (P[:, 2] > cfg['brow_z'] * H)
        if back_head.sum() > 200:
            ref = np.median(col[back_head], axis=0)
            if cfg.get('nape_point'):  # hair below a cap: its colour is picked on the front picture
                nx_, ny_ = cfg['nape_point']
                nape = head & behind_ & ((P[:, 2] <= cfg['brow_z'] * H) | bool(cfg.get('nape_all'))) & (P[:, 2] > (cfg['neck_cut_z'] + 0.02) * H) & (back > 0.2)
                col[nape] = np.median(front[ny_ - 4:ny_ + 5, nx_ - 4:nx_ + 5, :3].reshape(-1, 3), axis=0)
                if cfg.get('nape_all'):
                    ref = col[nape][0]
                known = known | nape
            else:  # round the back of the head only hair is believed: an ear or a cheek painted there is rubbed out
                known = known & ~(head & behind_ & (back > 0.25) & (np.linalg.norm(col - ref, axis=1) > 0.3))
            hairy = known & head & (np.linalg.norm(col - ref, axis=1) < 0.24)
            up = head & ((P[:, 2] > cfg['brow_z'] * H) | (behind_ & (P[:, 2] > (cfg['neck_cut_z'] + 0.02) * H)))
            skin_todo = ~known & lab_skin
            up = up & ~skin_todo
            jobs = [(pid, known & (prt == pid), ~known & (prt == pid)) for pid in np.unique(prt)]
            jobs = [(pid, ok, todo & ~up & ~skin_todo) if pid == 3 else (pid, ok, todo) for pid, ok, todo in jobs] + [(3.5, hairy, ~known & up)]
            if skin_todo.any():  # the sides of the face, the ears, the nape: smooth skin taken from the face itself
                skin_src = known & head & (wf > 0.5) & (np.linalg.norm(col - skin_ref, axis=1) < 0.2)
                jobs.append((3.2, skin_src, skin_todo))
            print('face colour', ref.round(2), 'hair texels', int(hairy.sum()), 'to fill above the brows', int((~known & up).sum()))
    for pid, ok, todo in jobs:
        if pid == 3:  # never spread the shine of the lenses or the whites of the eyes over skin
            ok = ok & (col.mean(1) < 0.72)
        src = np.nonzero(ok)[0]
        dst = np.nonzero(todo)[0]
        if not len(dst):
            continue
        if not len(src):
            src = np.nonzero(known)[0]
        step = max(1, len(src) // 60000)
        src = src[::step]
        kd = KDTree(len(src))
        for k, i in enumerate(src):
            kd.insert(P[i] * DEPTH, k)
        kd.balance()
        for i in dst:
            near = kd.find_n(P[i] * DEPTH, 24 if pid == 3.2 else 12 if pid == 3 else 4)
            col[i] = np.mean([col[src[k]] for _, k, _ in near], axis=0)
    if lab_skin.any():
        # the filled skin, evened out: each spot takes the mean of the filled skin around it (twice), so no blotches
        idx = np.nonzero(lab_skin & ~known)[0]
        if len(idx) > 50:
            kd = KDTree(len(idx))
            for k, i in enumerate(idx):
                kd.insert(P[i], k)
            kd.balance()
            near = [[k for _, k, _ in kd.find_n(P[i], 40)] for i in idx]
            for _ in range(2):
                c = col[idx]
                col[idx] = np.array([c[n].mean(0) for n in near])
    print(f'painted: front {int((wf > 0.03).sum())}, head side {int((ws > 0.03).sum())}, wrapped {int((wt > 0.03).sum())}, hidden filled {int((~known).sum())}')

    if cfg.get('debug') == 'source':  # red = front picture, green = side picture, blue = wrapped front, white = filled
        col = np.stack([wf / np.maximum(wsum, 1e-9), ws / np.maximum(wsum, 1e-9), wt / np.maximum(wsum, 1e-9)], 1)
        col[~known] = 1
    tex = np.zeros((N, N, 3), np.float32)
    tex[ys, xs] = col
    filled = hit.copy()
    for _ in range(8):  # push colours past the island rims so mip-maps never pick up black
        acc = np.zeros_like(tex)
        cnt = np.zeros((N, N), np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            acc += np.roll(tex * filled[..., None], (dy, dx), (0, 1))
            cnt += np.roll(filled, (dy, dx), (0, 1))
        grow = ~filled & (cnt > 0)
        tex[grow] = acc[grow] / cnt[grow][:, None]
        filled |= grow

    if cfg.get('stick'):  # a free corner of the picture holds the walking stick's two colours (wood, rubber tip)
        B = 48
        spot = next(((y, x) for y in range(8, N - B - 8, 16) for x in range(8, N - B - 8, 16) if not filled[y:y + B, x:x + B].any()), None)
        if spot:
            y, x = spot
            tex[y:y + B, x:x + B // 2] = cfg['stick'].get('wood', [0.36, 0.17, 0.09])
            tex[y:y + B, x + B // 2:x + B] = cfg['stick'].get('tip', [0.12, 0.09, 0.08])
            cfg['_stick_uv'] = [((x + B * 0.25) / N, 1 - (y + B * 0.5) / N), ((x + B * 0.75) / N, 1 - (y + B * 0.5) / N)]
        print('stick colours at', spot)

    img = bpy.data.images.new(cfg['name'] + '-colour', N, N, alpha=False)
    img.pixels = np.dstack([tex, np.ones((N, N, 1), np.float32)])[::-1].ravel()
    img.filepath_raw = out_png
    img.file_format = 'PNG'
    img.save()

    mat = bpy.data.materials.new(cfg['name'])
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes['Principled BSDF']
    node = mat.node_tree.nodes.new('ShaderNodeTexImage')
    node.image = img
    mat.node_tree.links.new(node.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.78
    bsdf.inputs['Metallic'].default_value = 0.0
    ob.data.materials.append(mat)


# ───────────────────────── a prop in the hand ─────────────────────────

def add_stick(ob, rig, j, cfg):
    """Jiddo's walking stick: a separate little shape with its own bone ("Stick", child of the hand), so it follows
    the hand rigidly and never bends with the arm. It is stood so that it is upright and touches the floor when the
    arms hang by the sides (the gestures' rest pose, see `hang` in src/family3d/acting.ts)."""
    if '_stick_uv' not in cfg:
        print('stick skipped: no free corner in the picture')
        return
    S = cfg['stick'].get('hand', 'Left')
    H = cfg['height']
    sh, wrist, tip = (np.array(j[S + n]) for n in ('Arm', 'Hand', 'HandEnd'))
    grip = wrist + (tip - wrist) * cfg['stick'].get('grip', 0.55)
    arm = wrist - sh
    sg = 1 if arm[0] > 0 else -1
    hang = max(0.0, math.atan2(abs(arm[0]), -arm[2]) - 0.3) * sg  # the same sum as acting.ts

    def turn(p, a):  # about the shoulder, in the plane that faces the camera
        d = p - sh
        return sh + np.array([d[0] * math.cos(a) - d[2] * math.sin(a), d[1], d[0] * math.sin(a) + d[2] * math.cos(a)])

    rest = turn(grip, -hang)  # where the fist is when the arm hangs
    rest[1] += cfg['stick'].get('forward', 0.0) * H
    top, foot = rest + np.array([0, 0, 0.045 * H]), np.array([rest[0], rest[1], 0.004 * H])
    a, b = turn(top, hang), turn(foot, hang)  # back into the pose the model is built in
    axis = (b - a) / np.linalg.norm(b - a)
    side = np.cross(axis, [0, 1, 0]); side /= np.linalg.norm(side)
    fwd = np.cross(axis, side)
    r, n = cfg['stick'].get('radius', 0.0105) * H, 10
    L = float(np.linalg.norm(b - a))
    # rings from the rounded knob at the top down to the rubber tip: (distance along the stick, radius, colour)
    rings = [(-0.9 * r, 0.0, 0), (-0.6 * r, 0.95 * r, 0), (0.0, 1.25 * r, 0), (1.2 * r, 1.25 * r, 0), (2.2 * r, r, 0), (L - 4.5 * r, 0.92 * r, 0),
             (L - 4.4 * r, 1.12 * r, 1), (L - 0.5 * r, 1.12 * r, 1), (L, 0.6 * r, 1), (L, 0.0, 1)]
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.new('UVMap')
    loops = []
    for d, rad, c in rings:
        loops.append(([bm.verts.new(Vector(a + axis * d + (side * math.cos(k * 2 * math.pi / n) + fwd * math.sin(k * 2 * math.pi / n)) * max(rad, 1e-5))) for k in range(n)], c))
    for (r0, c0), (r1, c1) in zip(loops[:-1], loops[1:]):
        for k in range(n):
            f = bm.faces.new((r0[k], r0[(k + 1) % n], r1[(k + 1) % n], r1[k]))
            for l in f.loops:
                l[uvl].uv = cfg['_stick_uv'][max(c0, c1)]
            f.smooth = True
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    me = bpy.data.meshes.new('stick')
    bm.to_mesh(me)
    bm.free()
    st = bpy.data.objects.new('stick', me)
    bpy.context.scene.collection.objects.link(st)
    st.data.materials.append(ob.data.materials[0])
    st.vertex_groups.new(name='Stick').add(list(range(len(me.vertices))), 1.0, 'REPLACE')
    # its bone, added after the body was bound so that no part of the body follows it
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    eb = rig.data.edit_bones.new('Stick')
    eb.head, eb.tail = Vector(turn(rest, hang)), Vector(turn(rest, hang) + axis * 0.1 * H)
    eb.parent = rig.data.edit_bones[S + 'Hand']
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT')
    st.select_set(True)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.join()
    print('stick added:', len(me.vertices) if False else n * len(rings), 'points, length', round(L, 3), 'hang', round(hang, 3))


# ───────────────────────── checks and export ─────────────────────────

def renders(out_dir, cfg, tag='check'):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 24
    sc.cycles.use_denoising = False
    sc.render.resolution_x, sc.render.resolution_y = 560, 760
    sc.view_settings.view_transform = 'Standard'
    world = bpy.data.worlds.new('w')
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.92, 0.9, 0.86, 1)
    world.node_tree.nodes['Background'].inputs[1].default_value = 1.0
    sc.world = world
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy = 2.2
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = cfg['height'] * 1.12
    sc.collection.objects.link(cam)
    sc.camera = cam
    H = cfg['height']
    for name, deg in (('front', 0), ('threeq', 35), ('side', 90), ('back', 180)):
        a = math.radians(deg)
        cam.location = (-math.sin(a) * 4, -math.cos(a) * 4, H / 2)
        cam.rotation_euler = (math.pi / 2, 0, -a)
        sun.rotation_euler = (math.radians(55), 0, -a + math.radians(25))
        sc.render.filepath = os.path.join(out_dir, f'{tag}-{name}.png')
        bpy.ops.render.render(write_still=True)
    for o in (cam, sun):
        bpy.data.objects.remove(o)


def main():
    shape, front, side, out_dir, cfg = args()
    os.makedirs(out_dir, exist_ok=True)
    global DEBUG_DIR
    DEBUG_DIR = out_dir if cfg.get('debug') else None
    ob = load_shape(shape, cfg)
    if cfg.get('shape_only'):
        mat = bpy.data.materials.new('clay')
        ob.data.materials.append(mat)
        renders(out_dir, cfg, 'shape')
        return
    j = centre_joints(ob, joints(cfg), cfg)
    json.dump(j, open(os.path.join(out_dir, 'joints.json'), 'w'), indent=1)
    rig, ok = build_rig(ob, j)
    if cfg['ponytail']:
        bind_ponytail(ob, j, cfg)
    paint(ob, front, side, cfg, os.path.join(out_dir, cfg['name'] + '-colour.png'))
    if cfg.get('stick'):
        add_stick(ob, rig, j, cfg)
    renders(out_dir, cfg)
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=os.path.join(out_dir, cfg['name'] + '.glb'), export_format='GLB', export_yup=True,
                              export_animations=False, export_skins=True, export_image_format='AUTO')
    print('DONE weights_ok', ok)


main()
