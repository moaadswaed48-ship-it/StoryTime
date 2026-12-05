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
    'tex': 1024,
    # joint heights as a share of body height; widths as a share of height (x outward from the middle)
    'hip_z': 0.315, 'knee_z': 0.175, 'ankle_z': 0.055, 'leg_x': 0.075,
    'spine_z': 0.40, 'chest_z': 0.50, 'neck_z': 0.615, 'head_z': 0.665, 'head_top_z': 0.93,
    'shoulder_z': 0.60, 'shoulder_x': 0.105, 'elbow_z': 0.47, 'elbow_x': 0.175, 'wrist_z': 0.355, 'wrist_x': 0.205,
    'hand_z': 0.30, 'hand_x': 0.215,
    'pony_root': [0.0, 0.10, 0.90], 'pony_mid': [0.0, 0.21, 0.80], 'pony_tip': [0.0, 0.24, 0.62],  # x, y(back), z
    'neck_cut_z': 0.63,  # above this the back is hair (side view); below it clothes (front view seen through)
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

    for S in ('Left', 'Right'):
        for n, r in (('Leg', 0.06), ('Foot', 0.06), ('ForeArm', 0.055), ('Hand', 0.05), ('HandEnd', 0.05)):
            mid(S + n, r)
        mid(S + 'UpLeg', 0.07, axes=(1,))
        mid(S + 'Arm', 0.07, axes=(1,))
    for n in ('Hips', 'Spine', 'Spine01', 'Neck'):
        mid(n, 0.2, axes=(1,))
    mid('Head', 0.12, axes=(1,))
    j['HeadTop'] = (0, j['Head'][1], j['HeadTop'][2])
    return j


def build_rig(ob, j):
    arm = bpy.data.armatures.new('rig')
    rig = bpy.data.objects.new('rig', arm)
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    for name, h, t, parent in BONES:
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


def paint(ob, front_path, side_path, cfg, out_png):
    me = ob.data
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.quads_convert_to_tris()
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.006)
    bpy.ops.object.mode_set(mode='OBJECT')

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
        part_of[g.index] = (1 if 'Arm' in n or 'Hand' in n else 2 if 'Leg' in n or 'Foot' in n else 3 if n in ('Head', 'Neck') or 'Pony' in n else 0) \
            + (10 if n.startswith('Left') else 20 if n.startswith('Right') else 0)
    vpart = np.zeros(len(me.vertices), int)
    for v in me.vertices:
        if v.groups:
            vpart[v.index] = part_of[max(v.groups, key=lambda g: g.weight).group]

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
    print('texels', len(P))

    # is each texel seen by the front camera (looking along +y) and by a side camera (looking inward along x)?
    bvh = BVHTree.FromObject(ob, bpy.context.evaluated_depsgraph_get())
    vis_f = np.zeros(len(P), bool)
    vis_s = np.zeros(len(P), bool)
    eps = 0.004
    for i in range(len(P)):
        p, n = P[i], Nn[i]
        o = Vector(p + n * eps)
        if n[1] < -0.05:
            vis_f[i] = bvh.ray_cast(o, Vector((0, -1, 0)))[0] is None
        if abs(n[0]) > 0.05:
            vis_s[i] = bvh.ray_cast(o, Vector((math.copysign(1, n[0]), 0, 0)))[0] is None

    front, side = load_rgba(front_path), load_rgba(side_path)
    f_rgb, s_rgb = bleed(front), bleed(side)
    fx0, fx1, fy0, fy1 = alpha_box(front)
    sx0, sx1, sy0, sy1 = alpha_box(side)
    lo, hi = co.min(0), co.max(0)
    # front picture: across = x (her left is picture right), down = -z
    fu = fx0 + (P[:, 0] - lo[0]) / (hi[0] - lo[0]) * (fx1 - fx0)
    fv = fy1 - (P[:, 2] - lo[2]) / (hi[2] - lo[2]) * (fy1 - fy0)
    # side picture: she looks to picture right, so across = -y (forward), down = -z; used for both sides
    su = sx0 + (hi[1] - P[:, 1]) / (hi[1] - lo[1]) * (sx1 - sx0)
    sv = sy1 - (P[:, 2] - lo[2]) / (hi[2] - lo[2]) * (sy1 - sy0)
    cf, cs = sample(f_rgb, fu, fv), sample(s_rgb, su, sv)

    wf = vis_f * np.clip(-Nn[:, 1], 0, 1) ** 2
    ws = vis_s * np.clip(np.abs(Nn[:, 0]), 0, 1) ** 2 * 0.8
    # the back: hair from the side view above the neck, clothes from the front view seen through the body below it
    back = np.clip(Nn[:, 1], 0, 1) ** 2
    hair = P[:, 2] > cfg['neck_cut_z'] * cfg['height']
    wbs, wbf = back * hair, back * ~hair
    wsum = wf + ws + wbs + wbf
    col = (cf * (wf + wbf)[:, None] + cs * (ws + wbs)[:, None]) / np.maximum(wsum, 1e-9)[:, None]
    known = wsum > 0.03
    # hidden in every picture: take the nearest painted texel of the same body part
    for pid in np.unique(prt):
        src = np.nonzero(known & (prt == pid))[0]
        dst = np.nonzero(~known & (prt == pid))[0]
        if not len(dst):
            continue
        if not len(src):
            src = np.nonzero(known)[0]
        step = max(1, len(src) // 60000)
        src = src[::step]
        kd = KDTree(len(src))
        for k, i in enumerate(src):
            kd.insert(P[i], k)
        kd.balance()
        for i in dst:
            near = kd.find_n(P[i], 4)
            col[i] = np.mean([col[src[k]] for _, k, _ in near], axis=0)
    print(f'painted: front {int((wf > 0.03).sum())}, side {int((ws > 0.03).sum())}, hidden filled {int((~known).sum())}')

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
    ob = load_shape(shape, cfg)
    if cfg.get('shape_only'):
        mat = bpy.data.materials.new('clay')
        ob.data.materials.append(mat)
        renders(out_dir, cfg, 'shape')
        return
    j = centre_joints(ob, joints(cfg), cfg)
    json.dump(j, open(os.path.join(out_dir, 'joints.json'), 'w'), indent=1)
    rig, ok = build_rig(ob, j)
    paint(ob, front, side, cfg, os.path.join(out_dir, cfg['name'] + '-colour.png'))
    renders(out_dir, cfg)
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=os.path.join(out_dir, cfg['name'] + '.glb'), export_format='GLB', export_yup=True,
                              export_animations=False, export_skins=True, export_image_format='AUTO')
    print('DONE weights_ok', ok)


main()
