"""StoryTime toon kit: set pieces and small creatures. All are rounded, chunky and painted with simple
patterns (wood grain, spots, patches). Nothing here uses fur, blades of grass or photo textures.
"""
import math
import random

import numpy as np
from mathutils import Vector

from . import core, materials, outline, shapes
from .characters import plate, _ellipse


def _sb():
    """The storybook look builds its own, leafier versions of the garden pieces (storybook_world.py)."""
    if materials.STATE["variant"] == "storybook":
        from . import storybook_world
        return storybook_world
    return None


def _p(obj, mat, role="set", line=True):
    materials.paint(obj, mat)
    if line:
        outline.add(obj, role=role)
    return obj


def land(height_fn, colours, bands=None, extent=(-70, 70, -14, 130), step=1.4, name="land"):
    """One surface for meadow and hill. height_fn(x, y) -> z. bands: [(height, '#hex'), ...] painted above
    each height with a wobbly edge (the layered greens of a storybook hill)."""
    if _sb():
        return _sb().land(height_fn, colours, bands, extent, step, name)
    x0, x1, y0, y1 = extent
    xs = np.arange(x0, x1 + step, step)
    ys = np.arange(y0, y1 + step, step)
    pts = [[(x, y, height_fn(x, y)) for x in xs] for y in ys]
    o = shapes.sheet(name, pts)
    pat = [dict(kind="spots", color=colours["grass_mark"], scale=1.6, size=0.17, stretch=(1.0, 0.45, 1.0),
                random=1.0)]
    for h, col in (bands or []):
        pat.append(dict(kind="split", color=col, at=h, wobble=1.6, wobble_scale=0.12, soft=0.03))
    materials.paint(o, materials.make(name + "_mat", colours["grass"], pattern=pat, rim=0, gloss=-1))
    return o


def path(points, width, height_fn, colours, name="path"):
    """A ribbon of beaten earth laid on the land. points: [(x, y), ...]; it is smoothed."""
    if _sb():
        return _sb().path(points, width, height_fn, colours, name)
    pts = shapes._catmull(points, max(24, len(points) * 10))
    rows = []
    for i, p in enumerate(pts):
        d = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]
        n = np.array([-d[1], d[0]])
        n /= np.linalg.norm(n) + 1e-9
        w = width if not callable(width) else width(i / (len(pts) - 1))
        row = []
        for k in (-1.0, -0.5, 0.0, 0.5, 1.0):
            q = p + n * w * 0.5 * k
            row.append((q[0], q[1], height_fn(q[0], q[1]) + 0.03))
        rows.append(row)
    o = shapes.sheet(name, rows)
    materials.paint(o, materials.make(name + "_mat", colours["path"], rim=0, gloss=-1, pattern=dict(
        kind="speckle", color=colours["path_mark"], scale=3.2, size=0.42)))
    return o


def tree(loc, height=3.2, crown=1.5, seed=1, trunk="#b0683c", grain="#8a4a28", leaf="#22b05c", leaf_mark="#7fe05e"):
    if _sb():
        return _sb().tree(loc, height, crown, seed, trunk, grain, leaf, leaf_mark)
    rnd = random.Random(seed)
    root = core.empty("tree", loc)
    th = height * 0.55
    t = shapes.lathe("trunk", [(0.26, 0.0), (0.17, th * 0.25), (0.13, th * 0.7), (0.16, th)], parent=root, segs=18)
    _p(t, materials.make("trunk%d" % seed, trunk, pattern=dict(kind="grain", color=grain, scale=11, axis="X",
                                                             wobble=1.5, ratio=0.2)))
    balls = [(0, 0, th + crown * 0.55, crown * 0.8)]
    for i in range(7):
        a = i / 7 * 2 * math.pi + rnd.random()
        r = crown * rnd.uniform(0.45, 0.62)
        balls.append((math.cos(a) * crown * 0.62, math.sin(a) * crown * 0.5, th + crown * rnd.uniform(0.25, 0.75), r))
    c = shapes.cluster("crown", balls, parent=root, segs=20, rings=12)
    _p(c, materials.make("leaf%d" % seed, leaf, pattern=dict(kind="spots", color=leaf_mark, scale=2.6, size=0.2,
                                                           random=1.0)))
    return root


def bush(loc, size=0.6, seed=2, leaf="#2fbf5f", mark="#8be870"):
    if _sb():
        return _sb().bush(loc, size, seed, leaf, mark)
    rnd = random.Random(seed)
    balls = [(rnd.uniform(-1, 1) * size * 0.7, rnd.uniform(-0.4, 0.4) * size, size * rnd.uniform(0.3, 0.6),
              size * rnd.uniform(0.45, 0.7)) for _ in range(5)]
    o = shapes.cluster("bush", balls, loc=loc, segs=18, rings=12)
    return _p(o, materials.make("bush%d" % seed, leaf, pattern=dict(kind="speckle", color=mark, scale=7, size=0.5)))


def fence(start, end, posts=7, height=0.8, wood="#ffb24d", grain="#e88a2e"):
    """A chunky plank fence with painted wood grain."""
    a, b = Vector(start), Vector(end)
    d = b - a
    ang = math.atan2(d.y, d.x)
    root = core.empty("fence", a)
    root.rotation_euler = (0, 0, ang)
    L = d.length
    mat = materials.make("fence_wood", wood, pattern=dict(kind="grain", color=grain, scale=26, axis="X",
                                                          wobble=1.6, ratio=0.2))
    rmat = materials.make("fence_rail", wood, pattern=dict(kind="grain", color=grain, scale=26, axis="Z",
                                                           wobble=1.6, ratio=0.2))
    rnd = random.Random(7)
    for i in range(posts):
        x = L * i / (posts - 1)
        h = height * rnd.uniform(0.92, 1.08)
        pl = shapes.soft_box("plank", (0.2, 0.06, h), bevel=0.025, loc=(x, 0, h / 2), parent=root)
        pl.rotation_euler = (0, math.radians(rnd.uniform(-3, 3)), 0)
        _p(pl, mat)
    for z in (height * 0.3, height * 0.72):
        r = shapes.soft_box("rail", (L + 0.3, 0.05, 0.1), bevel=0.02, loc=(L / 2, 0.055, z), parent=root)
        _p(r, rmat)
    return root


def rock(loc, size=0.9, colour="#c9b79a", patch="#e9b65c"):
    """The big flat sun-warmed rock."""
    balls = [(0, 0, size * 0.22, size, (1.0, 0.72, 0.36)), (size * 0.45, 0.1, size * 0.2, size * 0.6, (1, 0.8, 0.42)),
             (-size * 0.5, -0.05, size * 0.16, size * 0.55, (1, 0.8, 0.4))]
    o = shapes.cluster("rock", balls, loc=loc, segs=24, rings=14)
    return _p(o, materials.make("rock", colour, pattern=dict(kind="patches", color=patch, scale=2.4, size=0.56)))


def cloud(loc, size=4.0, seed=3):
    rnd = random.Random(seed)
    balls = []
    n = 6
    for i in range(n):
        x = (i - (n - 1) / 2) * size * 0.42
        r = size * (0.34 + 0.3 * math.sin(math.pi * (i + 0.5) / n)) * rnd.uniform(0.85, 1.1)
        balls.append((x, rnd.uniform(-0.2, 0.2) * size, r * 0.55, r, (1.0, 0.7, 0.72)))
    balls.append((0, 0, -size * 0.02, size * 0.5, (2.2, 0.8, 0.3)))     # the flat base
    o = shapes.cluster("cloud", balls, loc=loc, segs=20, rings=12)
    materials.paint(o, materials.make("cloud", "#ffffff", rim=0, haze=False, gloss=-1))
    o.visible_shadow = False
    return o


def anemone(loc, height=0.3, size=0.07, petal="#f23a3a", centre="#2a1a2a", stem="#2fa34f", lean=(0.02, 0.0), seed=0):
    """The red anemone: six broad petals round a dark centre on a thin stem."""
    if _sb():
        return _sb().anemone(loc, height, size, petal, centre, stem, lean, seed)
    root = core.empty("anemone", loc)
    top = Vector((lean[0], lean[1], height))
    st = shapes.tube("stem", [(0, 0, 0), (lean[0] * 0.3, lean[1] * 0.3, height * 0.55), top], [0.009, 0.007, 0.006],
                     parent=root, segs=8, steps=8)
    _p(st, materials.make("stem", stem), "detail")
    balls = []
    for i in range(6):
        a = i / 6 * 2 * math.pi + seed
        balls.append((math.cos(a) * size * 0.62, math.sin(a) * size * 0.62, 0.0, size * 0.62, (1, 1, 0.45)))
    head = shapes.cluster("petals", balls, parent=root, loc=top, segs=14, rings=8)
    head.rotation_euler = (math.radians(55), 0, math.radians(seed * 40))
    _p(head, materials.make("petal", petal), "prop")
    c = shapes.ball("centre", size * 0.36, (1, 1, 0.7), parent=head, loc=(0, 0, size * 0.2), segs=14, rings=8)
    materials.paint(c, materials.make("anemone_centre", centre, rim=0))
    lf = shapes.ball("leaf", 1.0, (size * 0.9, size * 0.3, size * 0.08), parent=root, loc=(size * 0.6, 0, height * 0.3),
                     segs=12, rings=8)
    lf.rotation_euler = (0, math.radians(-35), math.radians(seed * 70))
    _p(lf, materials.make("stem", stem), "detail")
    return root


def tuft(loc, size=0.22, seed=0, colour="#2fb552"):
    """A chunky tuft: a few fat curved spikes, not blades."""
    if _sb():
        return _sb().tuft(loc, size, seed, colour)
    rnd = random.Random(seed)
    root = core.empty("tuft", loc)
    mat = materials.make("tuft", colour)
    for i in range(5):
        a = i / 5 * 2 * math.pi + rnd.random()
        out = rnd.uniform(0.25, 0.6) * size
        h = size * rnd.uniform(0.7, 1.15)
        t = shapes.tube("spike", [(math.cos(a) * 0.02, math.sin(a) * 0.02, 0), (math.cos(a) * out * 0.4, math.sin(a) * out * 0.4, h * 0.6),
                                  (math.cos(a) * out, math.sin(a) * out, h)], [size * 0.11, size * 0.085, size * 0.02],
                        parent=root, segs=8, steps=8)
        _p(t, mat, "detail")
    return root


def butterfly(loc, size=0.07, wing="#ffd92e", dot="#ff8a1f", body="#4a2a1e", flap=25.0, turn=0.0, tilt=0.0):
    """Lemon-yellow butterfly with one orange dot on each upper wing. Built lying flat with its head toward +Y;
    tilt 70-90 stands it up facing -Y. flap: how far the wings are folded up, in degrees (0 = flat)."""
    root = core.empty("butterfly", loc)
    root.rotation_euler = (math.radians(tilt), 0, math.radians(turn))
    b = shapes.tube("bf_body", [(0, -size * 0.62, 0), (0, 0, 0), (0, size * 0.55, 0)], [size * 0.07, size * 0.1, size * 0.09],
                    parent=root, segs=8, steps=8)
    _p(b, materials.flat("bf_body", body), "detail", line=False)
    wm = materials.flat("bf_wing", wing, follow=0.1)      # thin wings keep their full colour in any light
    dm = materials.flat("bf_dot", dot, follow=0.1)
    for sx in (1, -1):
        hinge = core.empty("bf_hinge", parent=root)
        hinge.rotation_euler = (0, math.radians(-flap * sx), 0)
        balls = [(sx * size * 0.62, size * 0.36, 0, size * 0.6, (1, 0.86, 0.06)),
                 (sx * size * 0.44, -size * 0.36, 0, size * 0.4, (1, 0.95, 0.06))]
        w = shapes.cluster("bf_wing", balls, parent=hinge, segs=20, rings=10)
        _p(w, wm, "detail")
        d = shapes.ball("bf_dot", 1.0, (size * 0.16, size * 0.16, size * 0.05), parent=hinge,
                        loc=(sx * size * 0.68, size * 0.42, 0), segs=12, rings=8)
        materials.paint(d, dm)
        an = shapes.tube("bf_feeler", [(sx * size * 0.03, size * 0.5, 0), (sx * size * 0.14, size * 0.82, size * 0.02),
                                       (sx * size * 0.3, size * 1.0, size * 0.03)], size * 0.022, parent=root, segs=6, steps=6)
        materials.paint(an, materials.flat("bf_body", body))
    for o in root.children_recursive:        # small flying things never throw a shadow (it would cross a face)
        o.visible_shadow = False
    return root


def ladybird(loc, size=0.03, turn=0.0):
    """Round, glossy, six black spots, a black head with two tiny catchlights."""
    root = core.empty("ladybird", loc)
    root.rotation_euler = (0, 0, math.radians(turn))
    sh = shapes.ball("lb_shell", size, (0.88, 1.0, 0.7), parent=root, loc=(0, 0, size * 0.55), segs=24, rings=14)
    _p(sh, materials.make("lb_shell", "#e8281e", gloss=0.9, pattern=[
        dict(kind="spots", color="#1c1418", scale=0.62 / size, size=0.3, random=0.25),
        dict(kind="band", color="#1c1418", axis="X", at=-size * 0.035, width=size * 0.07)]), "detail")
    hd = shapes.ball("lb_head", size * 0.48, (1.0, 0.8, 0.85), parent=root, loc=(0, -size * 0.85, size * 0.42), segs=16, rings=10)
    _p(hd, materials.make("lb_head", "#1c1418", gloss=0.6), "detail")
    for sx in (1, -1):
        e = shapes.ball("lb_eye", size * 0.11, parent=hd, loc=(sx * size * 0.2, -size * 0.3, size * 0.12), segs=10, rings=6)
        materials.paint(e, materials.flat("lb_eye", "#ffffff"))
    return root


def bee(loc, size=0.035, turn=0.0):
    """A round friendly bumblebee: gold and brown bands, small pale wings, no stinger."""
    root = core.empty("bee", loc)
    root.rotation_euler = (0, 0, math.radians(turn))
    b = shapes.ball("bee_body", size, (0.9, 1.15, 0.9), parent=root, segs=24, rings=14)
    _p(b, materials.make("bee_body", "#f8b62a", pattern=dict(kind="stripes", color="#3a2a1e", axis="Y",
                                                             scale=0.5 / size * 0.85, ratio=0.42)), "detail")
    for sx in (1, -1):
        w = shapes.ball("bee_wing", 1.0, (size * 0.5, size * 0.75, size * 0.06), parent=root,
                        loc=(sx * size * 0.55, size * 0.1, size * 0.95), segs=14, rings=8)
        w.rotation_euler = (0, math.radians(-30 * sx), math.radians(20 * sx))
        _p(w, materials.make("bee_wing", "#eaf8ff", rim=0), "detail")
        e = shapes.ball("bee_eye", 1.0, (size * 0.14, size * 0.07, size * 0.2), parent=root,
                        loc=(sx * size * 0.33, -size * 1.02, size * 0.2), segs=10, rings=8)
        materials.paint(e, materials.flat("bee_eye", "#1c1418"))
        c = shapes.ball("bee_catch", size * 0.055, parent=e, loc=(-size * 0.04, -size * 0.06, size * 0.08), segs=8, rings=6)
        materials.paint(c, materials.flat("lb_eye", "#ffffff"))
    return root


def leaf(loc, length=0.22, colour="#39c24f", vein="#1f9a45", turn=0.0, tilt=12.0):
    """A big simple leaf to stand a ladybird on."""
    pts = []
    for i in range(17):
        t = i / 16
        w = (math.sin(math.pi * t) ** 0.7) * (1.15 - 0.5 * t) * length * 0.36 + 0.002
        pts.append([(k * w, (t - 0.5) * length, 0.02 * math.sin(math.pi * t) - 0.03 * k * k * w / length * 4)
                    for k in (-1, -0.8, -0.5, 0, 0.5, 0.8, 1)])
    o = shapes.sheet("leaf", pts, loc=loc)
    o.rotation_euler = (math.radians(tilt), 0, math.radians(turn))
    materials.paint(o, materials.make("leaf", colour, rim=0, pattern=dict(kind="band", color=vein, axis="X",
                                                                         at=-0.004, width=0.008)))
    sd = o.modifiers.new("thick", "SOLIDIFY")
    sd.thickness = 0.006
    outline.add(o, role="detail")
    return o
