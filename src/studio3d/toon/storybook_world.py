"""StoryTime toon kit: the storybook garden. Lush, rounded and built only from code.

Leafy trees and bushes (thousands of real little leaves), dense flower beds in many colours, chunky grass,
a beaten-earth path with pebbles, tiled-roof houses. Everything that repeats (leaves, petals, blades,
pebbles) is packed into ONE mesh per kind, each piece carrying its own colour, so a whole flower bed costs
the renderer no more than one object.

props.tree / bush / anemone / tuft / land / path call the versions here when the storybook look is on, so a
scene written for the other looks is dressed the storybook way without changes. New pieces to call yourself:

    flower_bed(points, height_fn, ...)      many flowers at the given (x, y) spots
    along_path(points, width, n, ...)       (x, y) spots in bands beside a path, for beds and grass
    grass(points, height_fn, ...)           chunky tufts
    house(loc, turn, ...)                   a small plastered house with a clay-tile roof
    foreground(scene, cam, spots, ...)      big soft flowers close to the lens, placed by screen position
"""
import math
import random

import bpy
import numpy as np
from mathutils import Vector

from . import core, materials, shapes
from .core import lin

PETALS = ["#f0609c", "#e8408a", "#f6862c", "#f04a34", "#f8c62e", "#8e6fe0", "#b9a0f2", "#fbf4ea", "#f7a6c4"]
LEAVES = ["#4f9a2f", "#3f8a2e", "#6aa833", "#86b83a", "#35782c"]
GRASS = ["#5fa033", "#4f9230", "#76b03a", "#8fbe44"]
FLOWERS = {
    "daisy": dict(petals=11, wid=0.36, cup=10, centre=0.30, centre_col="#f2b632"),
    "cosmos": dict(petals=8, wid=0.58, cup=16, centre=0.22, centre_col="#f5c23a"),
    "poppy": dict(petals=6, wid=0.95, cup=20, centre=0.24, centre_col="#2a1a2a"),      # the red anemone
    "zinnia": dict(petals=13, wid=0.42, cup=22, centre=0.26, centre_col="#e8a02e", layers=2),
}


# ------------------------------------------------------------------ packing many pieces into one mesh
def _grid(rows, wrap=False):
    P = np.asarray(rows, dtype=float)
    R, C, _ = P.shape
    cols = range(C) if wrap else range(C - 1)
    F = [(r * C + c, r * C + (c + 1) % C, (r + 1) * C + (c + 1) % C, (r + 1) * C + c) for r in range(R - 1) for c in cols]
    return P.reshape(-1, 3), np.asarray(F, dtype=np.int64)


def leaf_tmpl():
    """Length 1 along +Y from the stalk at the origin, face up (+Z), folded along its middle, tip drooping."""
    rows = []
    for t in np.linspace(0, 1, 5):
        w = 0.34 * math.sin(math.pi * t ** 0.75) ** 0.8 + 0.012
        rows.append([(k * w, t, 0.22 * abs(k) * w - 0.2 * t * t) for k in (-1, 0, 1)])
    return _grid(rows)


def petal_tmpl():
    """Length 1 along +Y, rounded end, gently cupped."""
    rows = []
    for t in np.linspace(0, 1, 6):
        w = 0.5 * math.sin(math.pi * (0.06 + 0.94 * t) ** 0.62) ** 0.7 + 0.01
        rows.append([(k * w, t, 0.16 * t * t + 0.10 * abs(k) * w) for k in (-1, -0.5, 0, 0.5, 1)])
    return _grid(rows)


def blade_tmpl():
    """Height 1 along +Z, bending toward +Y, a fat rounded blade."""
    rows = []
    for t in np.linspace(0, 1, 5):
        w = 0.5 * (1 - t ** 1.7) + 0.03
        rows.append([(k * w, 0.38 * t * t + 0.1 * (1 - abs(k)) * w, t) for k in (-1, 0, 1)])
    return _grid(rows)


def ball_tmpl(segs=8, rings=5, half=False):
    rows = []
    for phi in np.linspace(0.0 if half else -math.pi / 2, math.pi / 2, rings + 1):
        rows.append([(math.cos(phi) * math.cos(2 * math.pi * m / segs), math.cos(phi) * math.sin(2 * math.pi * m / segs),
                      math.sin(phi)) for m in range(segs)])
    return _grid(rows, wrap=True)


def tube_tmpl(sides=5):
    rows = [[(math.cos(2 * math.pi * m / sides), math.sin(2 * math.pi * m / sides), z) for m in range(sides)]
            for z in (0.0, 0.5, 1.0)]
    return _grid(rows, wrap=True)


def M(pos, R=None, scale=(1.0, 1.0, 1.0)):
    m = np.eye(4)
    if R is not None:
        m[:3, :3] = R
    m[:3, :3] = m[:3, :3] * np.asarray(scale, dtype=float)[None, :]
    m[:3, 3] = pos
    return m


def frame(z_axis, y_hint=(0.0, 0.0, 1.0)):
    """3x3 rotation whose Z column is z_axis and whose Y column leans toward y_hint."""
    z = np.asarray(z_axis, dtype=float)
    z = z / (np.linalg.norm(z) + 1e-9)
    y = np.asarray(y_hint, dtype=float)
    y = y - z * (y @ z)
    if np.linalg.norm(y) < 1e-4:
        y = np.array([1.0, 0.0, 0.0]) - z * z[0]
    y = y / np.linalg.norm(y)
    return np.stack([np.cross(y, z), y, z], axis=1)


def rot(axis, deg):
    a = math.radians(deg)
    c, s = math.cos(a), math.sin(a)
    if axis == "Z":
        return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.0]])
    if axis == "X":
        return np.array([[1.0, 0, 0], [0, c, -s], [0, s, c]])
    return np.array([[c, 0, s], [0, 1.0, 0], [-s, 0, c]])


def shade(col, v):
    """A colour (hex) as linear RGB, made lighter or darker by v."""
    return [c * v for c in lin(col)[:3]]


def scatter(name, tmpl, mats, cols=None, parent=None, loc=(0, 0, 0)):
    """One mesh holding a copy of the template for every 4x4 matrix. cols: one linear RGB per copy."""
    V, F = tmpl
    Ms = np.asarray(mats, dtype=float).reshape(-1, 4, 4)
    N = len(Ms)
    Vh = np.concatenate([V, np.ones((len(V), 1))], axis=1)
    W = np.einsum("nij,vj->nvi", Ms, Vh)[:, :, :3].reshape(-1, 3)
    Fa = (F[None, :, :] + (np.arange(N) * len(V))[:, None, None]).reshape(-1, F.shape[1])
    me = bpy.data.meshes.new(name)
    me.from_pydata(W.tolist(), [], Fa.tolist())
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if cols is not None:
        ca = me.color_attributes.new("sb_col", "FLOAT_COLOR", "POINT")
        c4 = np.concatenate([np.asarray(cols, dtype=float).reshape(N, 3), np.ones((N, 1))], axis=1)
        ca.data.foreach_set("color", np.repeat(c4, len(V), axis=0).ravel())
    me.update()
    o = bpy.data.objects.new(name, me)
    o.location = loc
    return core.link(o, parent)


def _vmat(name, kind, **over):
    return materials.make(name, "#ffffff", kind=kind, vcol=True, **over)


# ------------------------------------------------------------------ flowers
class Bed:
    """Collects flowers, then build() packs them into four meshes: petals, centres, stems, leaves."""

    def __init__(self, seed=0):
        self.rnd = random.Random(seed)
        self.petals, self.pc = [], []
        self.centres, self.cc = [], []
        self.stems, self.sc = [], []
        self.leaves, self.lc = [], []

    def flower(self, base, height=0.3, size=0.08, kind="cosmos", colour=None, lean=(0.0, 0.0), face=(0.0, -0.5, 1.0),
               leaves=3):
        """base: (x, y, z) on the ground. size: radius of the flower head. lean: how far the head sits off the
        stem's foot. face: the direction the open flower looks."""
        rnd = self.rnd
        f = FLOWERS[kind]
        colour = colour or rnd.choice(PETALS)
        base = np.asarray(base, dtype=float)
        head = base + np.array([lean[0], lean[1], height])
        H = frame(face, (rnd.uniform(-1, 1), rnd.uniform(-1, 1), 0.2)) @ rot("Z", rnd.uniform(0, 360))
        rc = size * f["centre"]
        for layer in range(f.get("layers", 1)):
            n = f["petals"] - 3 * layer
            L = size * (1.0 - 0.28 * layer)
            for i in range(n):
                a = 360.0 * (i + 0.5 * layer) / n + rnd.uniform(-5, 5)
                R = H @ rot("Z", a) @ rot("X", f["cup"] + 22 * layer + rnd.uniform(-5, 5))
                p = head + R @ np.array([0.0, rc * 0.45, 0.002 * layer])
                w = L * f["wid"] * rnd.uniform(0.9, 1.1)
                self.petals.append(M(p, R, (w, L * rnd.uniform(0.92, 1.05), L)))
                self.pc.append(shade(colour, rnd.uniform(0.82, 1.08) * (1.0 - 0.12 * layer)))
        self.centres.append(M(head, H, (rc, rc, rc * 0.7)))
        self.cc.append(shade(f["centre_col"], rnd.uniform(0.85, 1.1)))
        d = head - H[:, 2] * rc * 0.3 - base
        r = max(0.0035, size * 0.07)
        self.stems.append(M(base, frame(d), (r, r, float(np.linalg.norm(d)))))
        g = rnd.choice(LEAVES)
        self.sc.append(shade(g, 0.9))
        for i in range(leaves):
            a = rnd.uniform(0, 360)
            up = rnd.uniform(0.0, 0.55) * height
            R = rot("Z", a) @ rot("X", rnd.uniform(25, 60))
            L = size * rnd.uniform(1.3, 2.1)
            self.leaves.append(M(base + d * (up / max(height, 1e-3)), R, (L, L, L)))
            self.lc.append(shade(rnd.choice(LEAVES), rnd.uniform(0.8, 1.1)))

    def build(self, name="bed", parent=None, shadow=True):
        root = core.empty(name, parent=parent)
        made = []
        for nm, tmpl, mats, cols, kind in (("petals", petal_tmpl(), self.petals, self.pc, "petal"),
                                           ("centres", ball_tmpl(10, 4, half=True), self.centres, self.cc, "plain"),
                                           ("stems", tube_tmpl(5), self.stems, self.sc, "leaf"),
                                           ("leaves", leaf_tmpl(), self.leaves, self.lc, "leaf")):
            if not mats:
                continue
            o = scatter(name + "_" + nm, tmpl, mats, cols, parent=root)
            materials.paint(o, _vmat("sb_" + nm, kind))
            o.visible_shadow = shadow
            made.append(o)
        root["sb_parts"] = len(made)
        return root


def flower_bed(points, height_fn, kinds=("cosmos", "daisy", "zinnia", "cosmos"), palette=None, size=(0.045, 0.075),
               height=(0.18, 0.42), seed=0, name="bed", face=(0.0, -0.55, 1.0), leaves=3):
    """Many flowers at once. points: [(x, y), ...]. Colours come in small patches, as planted beds do."""
    rnd = random.Random(seed)
    bed = Bed(seed)
    palette = palette or PETALS
    for (x, y) in points:
        patch = int((x * 0.9 + 100) // 1) * 7 + int((y * 0.9 + 100) // 1) * 13 + seed
        prnd = random.Random(patch)
        col = prnd.choice(palette) if rnd.random() < 0.7 else rnd.choice(palette)
        kind = prnd.choice(kinds) if rnd.random() < 0.75 else rnd.choice(kinds)
        fz = (face[0] + rnd.uniform(-0.45, 0.45), face[1] + rnd.uniform(-0.45, 0.45), face[2])
        bed.flower((x, y, height_fn(x, y)), height=rnd.uniform(*height), size=rnd.uniform(*size), kind=kind, colour=col,
                   lean=(rnd.uniform(-0.05, 0.05), rnd.uniform(-0.05, 0.05)), face=fz, leaves=leaves)
    return bed.build(name)


def anemone(loc, height=0.3, size=0.07, petal="#f23a3a", centre="#2a1a2a", stem="#2fa34f", lean=(0.02, 0.0), seed=0):
    """One flower you can place by hand (the story's red anemone)."""
    bed = Bed(seed + 17)
    bed.flower((0, 0, 0), height=height, size=size * 1.25, kind="poppy", colour="#e63a34" if petal == "#f23a3a" else petal,
               lean=lean, face=(0.25 * math.cos(seed * 2.4), -0.6, 1.0), leaves=3)
    root = bed.build("anemone")
    root.location = loc
    return root


def along_path(points, width, n, spread=(0.15, 2.0), seed=0, t_range=(0.0, 1.0), sides=(-1, 1), power=1.6, keep=None):
    """n random (x, y) spots in a band on each side of a path. spread = (nearest, farthest) from the path's
    edge in metres; power > 1 crowds them toward the path. keep(x, y) -> False drops a spot."""
    rnd = random.Random(seed)
    pts = shapes._catmull(points, 200)
    out = []
    tries = 0
    while len(out) < n and tries < n * 20:
        tries += 1
        t = rnd.uniform(*t_range)
        i = min(int(t * 199), 198)
        p, d = pts[i], pts[i + 1] - pts[i]
        nrm = np.array([-d[1], d[0]]) / (np.linalg.norm(d) + 1e-9)
        w = width if not callable(width) else width(t)
        off = w * 0.5 + spread[0] + (spread[1] - spread[0]) * rnd.random() ** power
        q = p + nrm * off * rnd.choice(sides)
        if keep is None or keep(q[0], q[1]):
            out.append((float(q[0]), float(q[1])))
    return out


def grass(points, height_fn, size=(0.07, 0.15), blades=5, seed=0, name="grass", colours=None):
    """Chunky tufts of rounded blades at the given spots, all in one mesh."""
    rnd = random.Random(seed)
    colours = colours or GRASS
    mats, cols = [], []
    for (x, y) in points:
        h0 = rnd.uniform(*size)
        col = rnd.choice(colours)
        for _ in range(blades):
            a = rnd.uniform(0, 360)
            h = h0 * rnd.uniform(0.6, 1.2)
            R = rot("Z", a) @ rot("X", rnd.uniform(-8, 28))
            off = R @ np.array([rnd.uniform(-0.3, 0.3) * h0, 0.0, 0.0])
            mats.append(M((x + off[0], y + off[1], height_fn(x, y) - 0.005), R, (h * 0.2, h, h)))
            cols.append(shade(col, rnd.uniform(0.8, 1.12)))
    o = scatter(name, blade_tmpl(), mats, cols)
    materials.paint(o, _vmat("sb_grass", "leaf", translucent=0.2))
    return o


def tuft(loc, size=0.22, seed=0, colour="#2fb552"):
    o = grass([(0.0, 0.0)], lambda x, y: 0.0, size=(size * 0.8, size * 1.0), blades=8, seed=seed, name="tuft")
    o.location = loc
    return o


# ------------------------------------------------------------------ trees and bushes
def _leaves_on(balls, n, leaf_size, rnd, colours, low=-0.3):
    mats, cols = [], []
    weights = [b[3] ** 2 for b in balls]
    for _ in range(n):
        b = rnd.choices(balls, weights)[0]
        sc = b[4] if len(b) > 4 else (1, 1, 1)
        z = rnd.uniform(low, 1.0)
        a = rnd.uniform(0, 2 * math.pi)
        r = math.sqrt(max(1 - z * z, 0.0))
        d = np.array([r * math.cos(a), r * math.sin(a), z])
        p = np.array(b[:3]) + d * np.array(sc) * b[3] * rnd.uniform(0.9, 1.06)
        nz = d + np.array([rnd.uniform(-0.6, 0.6), rnd.uniform(-0.6, 0.6), rnd.uniform(-0.2, 0.7)])
        R = frame(nz, (rnd.uniform(-0.7, 0.7), rnd.uniform(-0.7, 0.7), -0.8))
        L = leaf_size * rnd.uniform(0.7, 1.25)
        mats.append(M(p, R, (L, L, L)))
        lit = 0.78 + 0.3 * max(d[2], 0.0)          # leaves on top are a touch lighter, as in a painted tree
        cols.append(shade(rnd.choice(colours), lit * rnd.uniform(0.85, 1.12)))
    return mats, cols


def tree(loc, height=3.2, crown=1.5, seed=1, trunk="#8b6244", grain="#5f4230", leaf="#4f9a2f", leaf_mark="#86bf3c",
         leaves=2600, leaf_size=None):
    """A leafy tree: a bark trunk, a dark heart, and a few thousand real leaves in one mesh."""
    from . import storybook
    rnd = random.Random(seed)
    leaf, leaf_mark, trunk = storybook.natural(leaf), storybook.natural(leaf_mark), storybook.natural(trunk)
    root = core.empty("tree", loc)
    th = height * 0.55
    t = shapes.lathe("trunk", [(0.3, 0.0), (0.18, th * 0.22), (0.13, th * 0.7), (0.17, th), (0.1, th + crown * 0.5)],
                     parent=root, segs=18)
    materials.paint(t, materials.make("trunk%d" % seed, trunk))
    for i in range(3):          # a few boughs reaching into the crown
        a = i / 3 * 2 * math.pi + rnd.random() * 2
        tip = (math.cos(a) * crown * 0.55, math.sin(a) * crown * 0.45, th + crown * rnd.uniform(0.35, 0.6))
        b = shapes.tube("bough", [(0, 0, th * 0.82), (tip[0] * 0.45, tip[1] * 0.45, th + crown * 0.12), tip],
                        [0.085, 0.06, 0.035], parent=root, segs=8, steps=8)
        materials.paint(b, materials.make("trunk%d" % seed, trunk))
    balls = [(0, 0, th + crown * 0.6, crown * 0.8)]
    for i in range(9):
        a = i / 9 * 2 * math.pi + rnd.random()
        r = crown * rnd.uniform(0.42, 0.6)
        balls.append((math.cos(a) * crown * 0.66, math.sin(a) * crown * 0.56, th + crown * rnd.uniform(0.25, 0.8), r))
    heart = shapes.cluster("crown_heart", [(b[0], b[1], b[2], b[3] * 0.84) for b in balls], parent=root, segs=14, rings=8)
    materials.paint(heart, materials.make("leafheart", "#35702a", kind="core"))
    mats, cols = _leaves_on(balls, leaves, leaf_size or crown * 0.17, rnd, [leaf, leaf, leaf_mark, "#3a7f2a", "#9cc63e"],
                            low=-0.8)
    lv = scatter("crown_leaves", leaf_tmpl(), mats, cols, parent=root)
    materials.paint(lv, _vmat("sb_treeleaves", "leaf"))
    return root


def bush(loc, size=0.6, seed=2, leaf="#4a9a34", mark="#84c044", flowers=None, leaves=520):
    """A leafy bush. flowers: a colour (or list of colours) for blossoms dotted over it."""
    from . import storybook
    rnd = random.Random(seed)
    leaf, mark = storybook.natural(leaf), storybook.natural(mark)
    root = core.empty("bush", loc)
    balls = [(rnd.uniform(-1, 1) * size * 0.7, rnd.uniform(-0.4, 0.4) * size, size * rnd.uniform(0.3, 0.6),
              size * rnd.uniform(0.45, 0.7)) for _ in range(5)]
    heart = shapes.cluster("bush_heart", [(b[0], b[1], b[2], b[3] * 0.86) for b in balls], parent=root, segs=14, rings=8)
    materials.paint(heart, materials.make("leafheart", "#35702a", kind="core"))
    mats, cols = _leaves_on(balls, leaves, size * 0.2, rnd, [leaf, leaf, mark, "#3a7f2a"], low=-0.5)
    lv = scatter("bush_leaves", leaf_tmpl(), mats, cols, parent=root)
    materials.paint(lv, _vmat("sb_treeleaves", "leaf"))
    if flowers:
        cols_f = [flowers] if isinstance(flowers, str) else list(flowers)
        bed = Bed(seed)
        for _ in range(int(26 * size / 0.6)):
            b = rnd.choice(balls)
            z = rnd.uniform(-0.1, 1.0)
            a = rnd.uniform(0, 2 * math.pi)
            r = math.sqrt(max(1 - z * z, 0.0))
            d = np.array([r * math.cos(a), r * math.sin(a), z])
            p = np.array(b[:3]) + d * b[3] * 1.04
            bed.flower(p - d * 0.03, height=0.0, size=size * rnd.uniform(0.09, 0.13), kind="cosmos",
                       colour=rnd.choice(cols_f), lean=(d[0] * 0.03, d[1] * 0.03), face=d + np.array([0, -0.2, 0.3]), leaves=0)
        bed.build("bush_flowers", parent=root)
    return root


# ------------------------------------------------------------------ ground, path, pebbles
def land(height_fn, colours, bands=None, extent=(-70, 70, -14, 130), step=1.4, name="land"):
    x0, x1, y0, y1 = extent
    xs = np.arange(x0, x1 + step, step)
    ys = np.arange(y0, y1 + step, step)
    o = shapes.sheet(name, [[(x, y, height_fn(x, y)) for x in xs] for y in ys])
    pat = [dict(kind="split", color=col, at=h, wobble=2.2, wobble_scale=0.12) for h, col in (bands or [])]
    materials.paint(o, materials.make(name + "_mat", colours["grass"], pattern=pat, kind="ground"))
    return o


def path(points, width, height_fn, colours, name="path", pebbles=5.0, edge_grass=7.0, seed=5):
    """Beaten earth with a soft crown, pebbles on it and grass creeping over its edges.
    pebbles / edge_grass: how many per metre of path (0 = none)."""
    rnd = random.Random(seed)
    pts = shapes._catmull(points, max(40, len(points) * 14))
    rows, mid, wid = [], [], []
    for i, p in enumerate(pts):
        d = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]
        n = np.array([-d[1], d[0]])
        n /= np.linalg.norm(n) + 1e-9
        t = i / (len(pts) - 1)
        w = (width if not callable(width) else width(t)) * (1.0 + 0.07 * math.sin(i * 0.9) + 0.05 * math.sin(i * 2.3 + 1))
        row = []
        for k in (-1.0, -0.8, -0.45, 0.0, 0.45, 0.8, 1.0):
            q = p + n * w * 0.5 * k
            row.append((q[0], q[1], height_fn(q[0], q[1]) + 0.004 + 0.03 * (1 - k * k)))
        rows.append(row)
        mid.append((p, n))
        wid.append(w)
    o = shapes.sheet(name, rows)
    materials.paint(o, materials.make(name + "_mat", colours["path"], kind="dirt"))
    length = float(np.sum(np.linalg.norm(np.diff(pts, axis=0), axis=1)))
    if pebbles:
        mats, cols = [], []
        for _ in range(int(length * pebbles)):
            i = rnd.randrange(len(mid))
            p, n = mid[i]
            q = p + n * wid[i] * 0.5 * rnd.uniform(-0.92, 0.92)
            s = rnd.choice([0.012, 0.016, 0.02, 0.028, 0.04, 0.055]) * rnd.uniform(0.8, 1.2)
            z = height_fn(q[0], q[1]) + 0.02
            mats.append(M((q[0], q[1], z), rot("Z", rnd.uniform(0, 360)), (s * rnd.uniform(1.0, 1.6), s, s * 0.55)))
            cols.append(shade(rnd.choice(["#b9a78c", "#a8926e", "#cdbb9c", "#8f7a5c", "#d8c8ac"]), rnd.uniform(0.85, 1.1)))
        pb = scatter(name + "_pebbles", ball_tmpl(8, 5), mats, cols, parent=o)
        materials.paint(pb, _vmat("sb_pebbles", "rock", vary=None, bump=0))
    if edge_grass:
        spots = []
        for _ in range(int(length * edge_grass)):
            i = rnd.randrange(len(mid))
            p, n = mid[i]
            q = p + n * (wid[i] * 0.5 + rnd.uniform(-0.1, 0.16)) * rnd.choice((-1, 1))
            spots.append((q[0], q[1]))
        g = grass(spots, height_fn, size=(0.05, 0.12), blades=5, seed=seed, name=name + "_edge")
        g.parent = o
    return o


# ------------------------------------------------------------------ houses
def _box(name, size, loc, parent, mat, bevel=0.03):
    o = shapes.soft_box(name, size, bevel=min(bevel, min(size) * 0.3), loc=loc, parent=parent)
    materials.paint(o, mat)
    return o


def house(loc, turn=0.0, size=(5.2, 4.2, 2.7), wall="#f0d28a", roof="#c9623a", wood="#7a5236", seed=0, chimney=True):
    """A small plastered house with a clay-tile roof. size = (width along the ridge, depth, wall height).
    Its front (door and two windows) faces -Y before `turn` (degrees)."""
    w, d, h = size
    hd = d / 2
    pitch = math.radians(38)
    rise = hd * math.tan(pitch)
    root = core.empty("house", loc)
    root.rotation_euler = (0, 0, math.radians(turn))
    wall_m = materials.make("house_wall%d" % seed, wall, kind="wall",
                            pattern=dict(kind="split", color="#c9a868", at=0.45, below=True, wobble=0.5, wobble_scale=1.5, soft=0.25))
    wood_m = materials.make("house_wood", wood, kind="wood")
    glass_m = materials.make("house_glass", "#3f6272", kind="glossy")
    roof_m = materials.make("house_roof%d" % seed, roof, kind="roof")
    # walls: one block with the two gables
    prof = [(-hd, 0), (hd, 0), (hd, h), (0, h + rise), (-hd, h)]
    verts = [(-w / 2, y, z) for y, z in prof] + [(w / 2, y, z) for y, z in prof]
    faces = [(0, 4, 3, 2, 1), (5, 6, 7, 8, 9)] + [(i, (i + 1) % 5, 5 + (i + 1) % 5, 5 + i) for i in range(5)]
    me = bpy.data.meshes.new("house_walls")
    me.from_pydata(verts, [], faces)
    me.update()
    body = core.link(bpy.data.objects.new("house_walls", me), root)
    materials.paint(body, wall_m)
    # roof: two tiled slabs with an overhang, a ridge, bargeboards
    ov = 0.42
    run = hd + ov
    slope = run / math.cos(pitch)
    for side in (0, 1):
        holder = core.empty("roof_side", parent=root)
        holder.rotation_euler = (0, 0, math.pi * side)
        slab = shapes.soft_box("roof", (w + 2 * ov, slope, 0.14), bevel=0.04, parent=holder,
                               loc=(0, -run / 2, h + rise - (slope / 2) * math.sin(pitch) + 0.1))
        slab.rotation_euler = (pitch, 0, 0)
        materials.paint(slab, roof_m)
    ridge = shapes.tube("ridge", [(-w / 2 - ov, 0, h + rise + 0.16), (0, 0, h + rise + 0.17), (w / 2 + ov, 0, h + rise + 0.16)],
                        0.11, parent=root, segs=10, steps=6)
    materials.paint(ridge, materials.make("house_ridge", "#a94f2e", kind="plain", rough=0.8))
    # front: door and two windows; one small window in each gable
    y = -hd
    _box("door_frame", (1.12, 0.1, 2.12), (0, y - 0.02, 1.06), root, wood_m)
    _box("door", (0.92, 0.08, 1.96), (0, y - 0.06, 1.0), root, materials.make("house_door", "#4f7f86", kind="wood"))
    k = shapes.ball("knob", 0.045, parent=root, loc=(0.32, y - 0.12, 1.0), segs=10, rings=6)
    materials.paint(k, materials.make("house_knob", "#d9b25a", kind="glossy"))
    _box("step", (1.5, 0.5, 0.16), (0, y - 0.27, 0.08), root, materials.make("house_stone", "#b9aa94", kind="rock"))

    def window(x, yy, z, ww=0.95, hh=1.1, ry=0.0):
        hold = core.empty("window", (x, yy, z), root)
        hold.rotation_euler = (0, 0, ry)
        _box("win_frame", (ww + 0.2, 0.1, hh + 0.2), (0, 0, 0), hold, wood_m)
        _box("win_glass", (ww, 0.06, hh), (0, -0.04, 0), hold, glass_m, bevel=0.01)
        _box("win_bar", (0.06, 0.05, hh), (0, -0.07, 0), hold, wood_m, bevel=0.01)
        _box("win_bar", (ww, 0.05, 0.06), (0, -0.07, 0), hold, wood_m, bevel=0.01)
        _box("win_sill", (ww + 0.36, 0.2, 0.09), (0, -0.07, -hh / 2 - 0.12), hold, wood_m)

    for sx in (-1, 1):
        window(sx * w * 0.3, y - 0.02, 1.55)
        window(sx * (w / 2 + 0.02), 0.0, h + rise * 0.32, ww=0.6, hh=0.7, ry=math.pi / 2 * sx)
    if chimney:
        _box("chimney", (0.55, 0.55, 1.5), (w * 0.26, 0.5, h + rise - 0.1), root,
             materials.make("house_brick", "#b9603c", kind="wall"), bevel=0.04)
        _box("chimney_cap", (0.7, 0.7, 0.12), (w * 0.26, 0.5, h + rise + 0.68), root,
             materials.make("house_stone", "#b9aa94", kind="rock"))
    return root


# ------------------------------------------------------------------ dressing a shot
def foreground(scene, cam, spots, seed=0, ground_z=0.0, name="sb_foreground"):
    """Big soft flowers close to the lens: the storybook depth cue. Removes the ones from the last shot first.
    spots: [(u, v, metres from the lens, colour, size), ...] with u, v from -1 (left, bottom) to +1 (right, top)."""
    for o in [o for o in scene.objects if o.get("sb_foreground")]:
        bpy.data.objects.remove(o)
    if not spots:
        return None
    bpy.context.view_layer.update()
    rnd = random.Random(seed)
    bed = Bed(seed)
    mw = cam.matrix_world
    aspect = scene.render.resolution_y / scene.render.resolution_x
    if aspect <= 1.0:
        hx, hy = cam.data.sensor_width / 2 / cam.data.lens, cam.data.sensor_width / 2 / cam.data.lens * aspect
    else:       # an upright picture: the long side is the height
        hy, hx = cam.data.sensor_width / 2 / cam.data.lens, cam.data.sensor_width / 2 / cam.data.lens / aspect
    cpos = mw.translation
    for (u, v, dist, colour, size) in spots:
        head = mw @ Vector((u * hx * dist, v * hy * dist, -dist))
        to_cam = (cpos - head).normalized()
        base = (head.x + rnd.uniform(-0.03, 0.03), head.y + 0.04, ground_z)
        kind = rnd.choice(("cosmos", "cosmos", "daisy"))
        bed.flower(base, height=head.z - ground_z, size=size, kind=kind, colour=colour,
                   lean=(head.x - base[0], head.y - base[1]), face=(to_cam.x * 0.8, to_cam.y * 0.8, to_cam.z + 0.55), leaves=4)
    root = bed.build(name, shadow=False)
    for o in [root] + list(root.children):
        o["sb_foreground"] = True
    return root
