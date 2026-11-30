"""A04 "Slow, Slow, Together": the set. One world for the whole film (the hill, the path, trees, clouds, flowers
and the red field on top); each shot builds only the detail near its camera (`focus`, an x range).

Everything is drawn with the toon kit (src/studio3d/toon); surfaces come from whatever look the kit is set to, so
this file does not change when the look changes.
"""
import math
import os
import random
import sys

import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", ".."))
sys.path.insert(0, HERE)

from toon import core, materials, outline, presets, props, shapes  # noqa: E402
import land  # noqa: E402

H = land.H
PATH_W = 1.5


def path_y(x):
    """Centre line of the path: a gentle wobble round y = -0.25 (both walkers stay on it)."""
    return -0.25 + 0.22 * math.sin(x / 9.0) * min(1.0, max(0.0, (64.0 - x) / 6.0))


def on_path(x, y):
    d = abs(y - path_y(x))
    return max(0.0, min(1.0, (PATH_W * 0.5 - d) / 0.12 + 0.5))


def G(x, y):
    """The ground a foot or a stick stands on (the path lies 3 cm above the grass)."""
    return H(x, y) + 0.03 * on_path(x, y)


# ------------------------------------------------------------------ templates (instanced many times)
_TEMPLATES = {}


def _template(name, build):
    """Build a small prop once into its own collection (not in the scene) for instancing."""
    if name in _TEMPLATES:
        return _TEMPLATES[name]
    root = build()
    objs = [root] + list(root.children_recursive)
    coll = bpy.data.collections.new("tpl_" + name)
    for o in objs:
        for c in list(o.users_collection):
            c.objects.unlink(o)
        coll.objects.link(o)
    root.location = (0, 0, 0)
    _TEMPLATES[name] = coll
    return coll


def instance(coll, loc, rot_z=0.0, scale=1.0, name="inst"):
    o = bpy.data.objects.new(name, None)
    o.instance_type = "COLLECTION"
    o.instance_collection = coll
    o.location = loc
    o.rotation_euler = (0, 0, rot_z)
    o.scale = (scale, scale, scale)
    bpy.context.scene.collection.objects.link(o)
    return o


def flower(petal, centre, n=6, size=0.05, height=0.22, petal_w=0.55, seed=0, stem="#2fa34f", name="flower"):
    """A simple round flower: n soft petals round a centre on a thin stem (daisy, buttercup, clover)."""
    root = core.empty(name)
    top = (0.0, 0.0, height)
    st = shapes.tube(name + "_stem", [(0, 0, 0), (0.005, 0, height * 0.5), top], [0.006, 0.005, 0.004],
                     parent=root, segs=6, steps=6)
    materials.paint(st, materials.make("stem", stem))
    outline.add(st, role="detail")
    balls = []
    for i in range(n):
        a = i / n * 2 * math.pi + seed
        balls.append((math.cos(a) * size * 0.62, math.sin(a) * size * 0.62, 0.0, size * petal_w, (1, 1, 0.42)))
    head = shapes.cluster(name + "_petals", balls, parent=root, loc=top, segs=12, rings=6)
    head.rotation_euler = (math.radians(40), 0, math.radians(seed * 50))
    materials.paint(head, materials.make(name + "_petal", petal))
    outline.add(head, role="detail")
    c = shapes.ball(name + "_c", size * 0.34, (1, 1, 0.75), parent=head, loc=(0, 0, size * 0.18), segs=12, rings=6)
    materials.paint(c, materials.make(name + "_centre", centre, rim=0))
    return root


FLOWERS = {
    "anemone": lambda: props.anemone((0, 0, 0), height=0.3, size=0.07, seed=1),
    "anemone_b": lambda: props.anemone((0, 0, 0), height=0.24, size=0.062, seed=4, petal="#e0302f"),
    "anemone_c": lambda: props.anemone((0, 0, 0), height=0.34, size=0.074, seed=7, petal="#ff4a3d"),
    "daisy": lambda: flower("#fffaf0", "#ffc928", n=9, size=0.042, height=0.2, petal_w=0.42, seed=2, name="daisy"),
    "butter": lambda: flower("#ffd23a", "#f29b1d", n=5, size=0.034, height=0.24, petal_w=0.6, seed=3, name="butter"),
    "clover": lambda: flower("#d978d0", "#f7c8f0", n=7, size=0.03, height=0.14, petal_w=0.55, seed=5,
                             name="clover"),
    "tuft": lambda: props.tuft((0, 0, 0), size=0.24, seed=3),
    "tuft_b": lambda: props.tuft((0, 0, 0), size=0.18, seed=8, colour="#38bd57"),
}


class Swayer:
    """Flowers and tufts that nod in the wind, posed on drawings. amount(frame) scales the sway (0 = still)."""

    def __init__(self):
        self.items = []

    def add(self, obj, phase, amp=1.0):
        self.items.append((obj, phase, amp, tuple(obj.rotation_euler)))

    def pose(self, frame, amount=1.0):
        t = frame / 24.0
        gust = 0.75 + 0.25 * math.sin(t * 0.7)
        for o, ph, amp, r0 in self.items:
            a = amount * amp * gust
            o.rotation_euler = (r0[0] + math.radians(4.0 * a * math.sin(t * 2.1 + ph)),
                                r0[1] + math.radians(3.0 * a * math.sin(t * 1.7 + ph * 1.3)), r0[2])


# ------------------------------------------------------------------ the set
def build_land(focus, colours):
    fx0, fx1 = focus
    xs = sorted(set(np.round(np.concatenate([np.arange(-70, 150.01, 2.5), np.arange(fx0, fx1 + 0.01, 0.35)]), 3)))
    ys = sorted(set(np.round(np.concatenate([np.arange(-50, 150.01, 2.5), np.arange(-9.0, 9.01, 0.3)]), 3)))
    rows = [[(x, y, H(x, y)) for x in xs] for y in ys]
    g = colours
    band = [(1.6, g["hill"][0]), (4.6, g["hill"][1]), (7.4, g["hill"][2])]
    o = props.land(lambda x, y: 0.0, g, bands=band, extent=(-2, 2, -2, 2), step=2.0)
    fine = shapes.sheet("land_fine", rows)
    old = o.data
    for m in old.materials:
        fine.data.materials.append(m)
    o.data = fine.data
    bpy.data.objects.remove(fine)
    bpy.data.meshes.remove(old)
    return o


def build_path(colours):
    pts = []
    x = -40.0
    while x <= 64.5:
        pts.append((x, path_y(x)))
        x += 1.0
    if materials.STATE["variant"] == "storybook":     # the storybook look's own path: pebbles, grass over its edges
        return props.path(pts, lambda t: PATH_W if t < 0.92 else PATH_W * 0.8, H, colours)
    rows = []
    for (px, py) in pts:
        w = PATH_W if px < 56 else PATH_W * (1 - 0.25 * min(1.0, (px - 56) / 8))
        row = []
        for k in (-1.0, -0.7, -0.35, 0.0, 0.35, 0.7, 1.0):
            y = py + w * 0.5 * k
            row.append((px, y, H(px, y) + 0.03 - 0.012 * abs(k) ** 3))
        rows.append(row)
    o = shapes.sheet("path", rows)
    materials.paint(o, materials.make("path_mat", colours["path"], rim=0, gloss=-1, pattern=dict(
        kind="speckle", color=colours["path_mark"], scale=3.2, size=0.42)))
    return o


def build(scene, focus, time="morning", variant="cel", keepout=(), flowers=True, field=None, rocks=True,
          density=1.0, seed=1, crest=False):
    """Builds the set for one shot. focus: (x0, x1), the stretch of path the shot sees close up.
    keepout: [(x, y, r)] places where nothing may stand (camera, characters' feet).
    field: (x0, x1, y0, y1) for the red anemone field, or None. Returns a dict with the swaying things."""
    env = presets.apply(scene, time, variant)
    g = presets.ground_colours(time)
    build_land(focus, g)
    build_path(g)
    rnd = random.Random(seed)
    sway = Swayer()

    def free(x, y, r=0.3):
        if on_path(x, y) > 0.0 and abs(y - path_y(x)) < PATH_W * 0.5 + 0.15:
            return False
        for kx, ky, kr in keepout:
            if (x - kx) ** 2 + (y - ky) ** 2 < (kr + r) ** 2:
                return False
        return True

    # clouds, far trees, near trees (fixed in the world: every shot sees the same ones)
    for i, (x, y, z, s) in enumerate([(-30, 95, 27, 7.5), (15, 120, 31, 9.0), (48, 98, 26, 6.5), (85, 125, 30, 8.5),
                                      (-70, 120, 29, 8.0), (120, 95, 27, 7.0), (5, 60, 24, 5.0)]):
        props.cloud((x, y, z), s, seed=i)
    trees = [(-14.0, 8.5, 3.8, 1.8, 1), (-21.0, 3.0, 3.2, 1.5, 4), (-9.0, 15.0, 3.5, 1.7, 2), (6.0, 11.0, 3.4, 1.6, 6),
             (16.0, 9.5, 3.0, 1.4, 3), (30.0, 12.0, 3.4, 1.6, 5), (44.0, 9.0, 3.1, 1.5, 7), (52.0, 13.0, 3.6, 1.7, 8),
             (79.0, 8.0, 3.8, 1.8, 9), (86.0, -4.0, 3.4, 1.6, 10), (-26.0, -14.0, 3.6, 1.7, 11),
             (20.0, -15.0, 3.2, 1.5, 12), (70.0, 15.0, 3.3, 1.6, 13)]
    for (x, y, h, c, sd) in trees:
        if free(x, y, 1.5):
            props.tree((x, y, H(x, y) - 0.05), height=h, crown=c, seed=sd,
                       leaf="#22b05c" if sd % 2 else "#18a86a", leaf_mark="#7fe05e" if sd % 2 else "#62dc7a")
    bushes = [(-6.0, 2.3, 0.7), (-1.5, 3.0, 0.55), (9.0, 2.2, 0.6), (18.0, 2.6, 0.7), (24.0, 2.2, 0.5),
              (33.0, 2.4, 0.65), (41.0, 2.8, 0.55), (48.0, 2.4, 0.6), (54.0, 3.0, 0.7), (-11.0, -3.2, 0.7),
              (12.0, -3.6, 0.6), (36.0, -3.4, 0.55), (46.5, -3.8, 0.6)]
    for i, (x, y, s) in enumerate(bushes):
        if free(x, y, s + 0.4):
            props.bush((x, y, H(x, y) - 0.05), s, seed=i + 2)
    if rocks:
        for (x, y, s) in [(-4.5, 3.6, 0.55), (21.0, 3.4, 0.6), (39.0, -3.0, 0.45)]:
            if free(x, y, s):
                props.rock((x, y, H(x, y) - 0.08), s)
        rx, ry = land.ROCK
        props.rock((rx, ry, H(rx, ry) - 0.06), 1.0)

    story = materials.STATE["variant"] == "storybook"
    if flowers and story:
        # the storybook garden pieces: planted beds of many small flowers and chunky grass, one mesh per kind
        from toon import storybook_world as W
        x0, x1 = focus
        line = [(x, path_y(x)) for x in np.arange(x0 - 6, x1 + 6.01, 1.0)]

        def keep(x, y):
            return free(x, y, 0.08) and -9 < y < 10

        near = W.along_path(line, PATH_W, int((x1 - x0 + 12) * 16 * density), spread=(0.15, 2.6), seed=seed + 3,
                            keep=keep)
        W.flower_bed(near, H, seed=seed + 3, name="bed_near")
        far = W.along_path(line, PATH_W, int((x1 - x0 + 12) * 7 * density), spread=(2.6, 7.5), seed=seed + 4,
                           keep=keep, power=1.0)
        W.flower_bed(far, H, seed=seed + 4, name="bed_far", size=(0.07, 0.11), height=(0.28, 0.55), leaves=2)
        red = W.along_path(line, PATH_W, int((x1 - x0 + 12) * 1.2 * density), spread=(0.2, 3.0), seed=seed + 6,
                           keep=keep)
        W.flower_bed(red, H, kinds=("poppy",), palette=["#e63a34", "#ee4a3c"], seed=seed + 6, name="bed_anemones",
                     height=(0.22, 0.4))
        spots = W.along_path(line, PATH_W, int((x1 - x0 + 12) * 45 * density), spread=(0.0, 8.0), seed=seed + 7,
                             keep=keep, power=1.3)
        W.grass(spots, H, seed=seed + 7, name="meadow_grass")
    # flowers and tufts near the shot's stretch of path: instanced, so hundreds cost little
    if flowers and not story:
        tpl = {k: _template(k, f) for k, f in FLOWERS.items()}
        x0, x1 = focus
        # flowers grow in clumps (a bed of one kind with a few tufts), thicker along the path's edges
        n_clumps = int((x1 - x0) * 2.2 * density)
        beds = ["daisy", "butter", "clover", "daisy", "butter", "anemone"]
        for i in range(n_clumps):
            cx = rnd.uniform(x0 - 4, x1 + 4)
            side = -1 if rnd.random() < 0.5 else 1
            cy = path_y(cx) + side * (PATH_W * 0.5 + 0.35 + rnd.expovariate(1 / 1.8))
            if cy < -9 or cy > 10:
                continue
            kind = rnd.choice(beds)
            for j in range(rnd.randint(7, 16)):
                x = cx + rnd.gauss(0, 0.32)
                y = cy + rnd.gauss(0, 0.26)
                if not free(x, y, 0.06):
                    continue
                k = kind if rnd.random() < 0.72 else rnd.choice(["tuft", "tuft_b"])
                s = rnd.uniform(0.85, 1.35)
                o = instance(tpl[k], (x, y, H(x, y) - 0.01), rnd.uniform(0, 6.28), s, name=k)
                sway.add(o, rnd.uniform(0, 6.28), 1.0 if "tuft" not in k else 0.5)
        for i in range(int((x1 - x0) * 3 * density)):          # single tufts in the grass between the beds
            x = rnd.uniform(x0 - 4, x1 + 4)
            y = rnd.uniform(-8, 9)
            if free(x, y, 0.1):
                o = instance(tpl["tuft" if i % 2 else "tuft_b"], (x, y, H(x, y) - 0.01), rnd.uniform(0, 6.28),
                             rnd.uniform(0.8, 1.3), name="tuft")
                sway.add(o, rnd.uniform(0, 6.28), 0.5)
    if crest:
        # seen from the foot of the hill, the plateau is hidden behind its own shoulder: big flowers along the
        # crest make the red patch on top read from far away (only built for the far shots)
        tpl = {k: _template(k, FLOWERS[k]) for k in ("anemone", "anemone_b", "anemone_c")}
        y = -9.0
        while y < 10.0:
            x = 45.5
            while x < 53.0:
                px, py = x + rnd.uniform(-0.3, 0.3), y + rnd.uniform(-0.3, 0.3)
                if free(px, py, 0.1) and rnd.random() < 0.85:
                    k = rnd.choice(("anemone", "anemone_b", "anemone_c"))
                    instance(tpl[k], (px, py, H(px, py) - 0.02), rnd.uniform(0, 6.28), rnd.uniform(3.0, 4.2),
                             name="crest_" + k)
                x += 0.55
            y += 0.55
    if field:
        fx0, fx1, fy0, fy1 = field
        tpl = {k: _template(k, FLOWERS[k]) for k in ("anemone", "anemone_b", "anemone_c", "tuft", "daisy")}
        step = 0.34 / math.sqrt(density)
        y = fy0
        while y < fy1:
            x = fx0
            while x < fx1:
                px, py = x + rnd.uniform(-0.15, 0.15), y + rnd.uniform(-0.15, 0.15)
                # flowers thin out at the edge of the field so it does not look like a carpet
                edge = min(px - fx0, fx1 - px, py - fy0, fy1 - py)
                if edge > rnd.uniform(-0.5, 1.5) and free(px, py, 0.06):
                    k = rnd.choice(("anemone", "anemone", "anemone_b", "anemone_c", "anemone", "tuft", "daisy"))
                    s = rnd.uniform(0.85, 1.3)
                    o = instance(tpl[k], (px, py, H(px, py) - 0.01), rnd.uniform(0, 6.28), s, name="f_" + k)
                    sway.add(o, px * 0.9 + py * 0.4, 1.2)
                x += step
            y += step
    return dict(env=env, sway=sway, colours=g)


def flower_at(kind, loc, scale=1.0, rot=0.0):
    """One chosen flower placed by hand (a hero flower near the lens)."""
    t = _template(kind, FLOWERS[kind])
    return instance(t, loc, rot, scale, name="hero_" + kind)
