"""StoryTime toon kit: one material builder, three looks (cel, clay, plastic), painted patterns.

A surface is one flat local colour plus optional painted patterns (spots, stripes, speckle, wood grain,
patches, bricks, a two-colour split). The look decides how light falls on it:

  cel      three flat steps from the sun (light, half-tone, shadow colour) and a thin light rim. Fastest.
  clay     matte, slightly lumpy, soft sheen.
  plastic  smooth, glossy coat, sharp highlight.

All looks read the same "ToonEnv" node group, which holds the time-of-day colours (shadow tint, rim,
haze, ink). presets.apply() fills it, so one call re-lights every material in the scene.
"""
import math

import bpy

from .core import lin

STATE = {"variant": "cel"}
_CACHE = {}

TOON_SIZE = 0.78      # how far the lit band wraps round a form (0.5 = a quarter turn, 1 = half)
TOON_SMOOTH = 0.035   # softness of the band edge
SPEC_SIZE = 0.22
BAND_MAIN = 0.62      # share of the sunlight in the main band; the rest is a half-tone that wraps to the edge


def set_variant(v):
    STATE["variant"] = v
    _CACHE.clear()


def sun_strength_for_toon():
    """Sun strength at which the lit band shows exactly the written colour (measured: see STYLE-TOON.md)."""
    a = min((TOON_SIZE + TOON_SMOOTH) * math.pi / 2, math.pi / 2)
    return 2 * math.pi * (1 - math.cos(a))


def _spec_scale():
    a = min((TOON_SIZE + TOON_SMOOTH) * math.pi / 2, math.pi / 2)
    b = (SPEC_SIZE + 0.05) * math.pi / 2
    return (1 - math.cos(b)) / (1 - math.cos(a))


# ---------------------------------------------------------------- the shared environment group
def env_group():
    ng = bpy.data.node_groups.get("ToonEnv")
    if ng:
        return ng
    ng = bpy.data.node_groups.new("ToonEnv", "ShaderNodeTree")
    it = ng.interface
    for nm, st in (("Shade", "NodeSocketColor"), ("Lift", "NodeSocketColor"), ("Rim", "NodeSocketColor"),
                   ("RimDir", "NodeSocketVector"), ("Haze", "NodeSocketColor"), ("HazeFac", "NodeSocketFloat"),
                   ("Ink", "NodeSocketColor")):
        it.new_socket(nm, in_out="OUTPUT", socket_type=st)
    out = ng.nodes.new("NodeGroupOutput")
    for nm, col in (("Shade", (0.3, 0.3, 0.6, 1)), ("Lift", (0.7, 0.7, 0.4, 1)), ("Rim", (0.3, 0.3, 0.2, 1)),
                    ("Haze", (0.6, 0.8, 1, 1)), ("Ink", (0.02, 0.01, 0.03, 1))):
        n = ng.nodes.new("ShaderNodeRGB")
        n.name = nm
        n.outputs[0].default_value = col
        ng.links.new(n.outputs[0], out.inputs[nm])
    rd = ng.nodes.new("ShaderNodeCombineXYZ")
    rd.name = "RimDir"
    rd.inputs[0].default_value, rd.inputs[1].default_value, rd.inputs[2].default_value = (-0.6, 0.5, 0.6)
    ng.links.new(rd.outputs[0], out.inputs["RimDir"])
    cam = ng.nodes.new("ShaderNodeCameraData")
    mr = ng.nodes.new("ShaderNodeMapRange")
    mr.name = "HazeRange"
    mr.clamp = True
    mr.inputs["From Min"].default_value = 8.0
    mr.inputs["From Max"].default_value = 80.0
    mr.inputs["To Min"].default_value = 0.0
    mr.inputs["To Max"].default_value = 0.5
    ng.links.new(cam.outputs["View Distance"], mr.inputs["Value"])
    ng.links.new(mr.outputs[0], out.inputs["HazeFac"])
    return ng


def set_env(shade=None, lift=None, rim=None, rim_dir=None, haze=None, haze_range=None, ink=None):
    """Colours are '#hex' or (r, g, b) as seen on screen. haze_range = (start m, end m, strength 0-1)."""
    ng = env_group()

    def put(name, v):
        if v is not None:
            ng.nodes[name].outputs[0].default_value = lin(v)
    put("Shade", shade)
    put("Lift", lift)
    put("Rim", rim)
    put("Haze", haze)
    put("Ink", ink)
    if rim_dir is not None:
        for i in range(3):
            ng.nodes["RimDir"].inputs[i].default_value = rim_dir[i]
    if haze_range is not None:
        mr = ng.nodes["HazeRange"]
        mr.inputs["From Min"].default_value = haze_range[0]
        mr.inputs["From Max"].default_value = haze_range[1]
        mr.inputs["To Max"].default_value = haze_range[2]


# ---------------------------------------------------------------- small node helpers
class _NT:
    def __init__(self, mat):
        self.nt = mat.node_tree
        self.nt.nodes.clear()
        self.x = 0

    def node(self, kind, **props):
        n = self.nt.nodes.new(kind)
        self.x += 180
        n.location = (self.x, 0)
        for k, v in props.items():
            setattr(n, k, v)
        return n

    def link(self, a, b):
        self.nt.links.new(a, b)

    def math(self, op, a, b=None, clamp=False):
        n = self.node("ShaderNodeMath", operation=op, use_clamp=clamp)
        for i, v in enumerate((a, b)):
            if v is None:
                continue
            if isinstance(v, (int, float)):
                n.inputs[i].default_value = v
            else:
                self.link(v, n.inputs[i])
        return n.outputs[0]

    def step(self, sock, edge, soft=0.01, above=False):
        """1 below the edge, 0 above it (or the reverse), with a thin soft edge so lines are not jagged."""
        n = self.node("ShaderNodeMapRange", clamp=True)
        self.link(sock, n.inputs["Value"])
        n.inputs["From Min"].default_value = edge - soft
        n.inputs["From Max"].default_value = edge + soft
        n.inputs["To Min"].default_value = 0.0 if above else 1.0
        n.inputs["To Max"].default_value = 1.0 if above else 0.0
        return n.outputs[0]

    def mixcol(self, fac, a, b):
        n = self.node("ShaderNodeMix", data_type="RGBA")
        for key, v in (("Factor", fac), ("A", a), ("B", b)):
            sock = [s for s in n.inputs if s.name == key and (key == "Factor" and s.type == "VALUE"
                                                              or key != "Factor" and s.type == "RGBA")][0]
            if isinstance(v, (int, float)):
                sock.default_value = v
            elif isinstance(v, tuple):
                sock.default_value = v
            else:
                self.link(v, sock)
        return [o for o in n.outputs if o.type == "RGBA"][0]

    def mul(self, a, b):
        n = self.node("ShaderNodeMix", data_type="RGBA", blend_type="MULTIPLY")
        [s for s in n.inputs if s.name == "Factor" and s.type == "VALUE"][0].default_value = 1.0
        for key, v in (("A", a), ("B", b)):
            sock = [s for s in n.inputs if s.name == key and s.type == "RGBA"][0]
            if isinstance(v, tuple):
                sock.default_value = v
            else:
                self.link(v, sock)
        return [o for o in n.outputs if o.type == "RGBA"][0]


def _coords(t, p):
    tc = t.node("ShaderNodeTexCoord")
    sock = tc.outputs["Object"]
    st = p.get("stretch")
    if st or p.get("rotate"):
        mp = t.node("ShaderNodeMapping")
        if st:
            mp.inputs["Scale"].default_value = st
        if p.get("rotate"):
            mp.inputs["Rotation"].default_value = [math.radians(a) for a in p["rotate"]]
        t.link(sock, mp.inputs["Vector"])
        sock = mp.outputs[0]
    return sock


def _axis(t, vec, axis):
    s = t.node("ShaderNodeSeparateXYZ")
    t.link(vec, s.inputs[0])
    return s.outputs["XYZ".index(axis)]


def _pattern_factor(t, p):
    """Returns a 0-1 socket: 1 where the pattern colour is painted."""
    kind = p["kind"]
    vec = _coords(t, p)
    scale = p.get("scale", 10.0)
    if kind in ("spots", "speckle"):
        v = t.node("ShaderNodeTexVoronoi", feature="F1", distance="EUCLIDEAN")
        v.inputs["Scale"].default_value = scale
        v.inputs["Randomness"].default_value = p.get("random", 0.85)
        t.link(vec, v.inputs["Vector"])
        size = p.get("size", 0.28)
        if kind == "speckle":          # dots of mixed sizes, some missing: pores, freckles, crumbs
            sep = t.node("ShaderNodeSeparateColor")
            t.link(v.outputs["Color"], sep.inputs[0])
            thr = t.math("MULTIPLY", sep.outputs[0], size)
            d = t.math("SUBTRACT", v.outputs["Distance"], thr)
            return t.step(d, 0.0, p.get("soft", 0.02))
        return t.step(v.outputs["Distance"], size, p.get("soft", 0.02))
    if kind == "stripes":
        c = _axis(t, vec, p.get("axis", "Z"))
        if p.get("wobble"):
            n = t.node("ShaderNodeTexNoise")
            n.inputs["Scale"].default_value = p.get("wobble_scale", 3.0)
            n.inputs["Detail"].default_value = 0.0
            t.link(vec, n.inputs["Vector"])
            c = t.math("ADD", c, t.math("MULTIPLY", n.outputs["Fac"], p["wobble"]))
        f = t.math("FRACT", t.math("MULTIPLY", c, scale))
        return t.step(f, p.get("ratio", 0.5), p.get("soft", 0.03))
    if kind == "grain":                # wood: long wavy lines with the odd wider gap
        n = t.node("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = p.get("wobble_scale", 2.5)
        n.inputs["Detail"].default_value = 1.0
        t.link(vec, n.inputs["Vector"])
        c = _axis(t, vec, p.get("axis", "X"))
        c = t.math("ADD", t.math("MULTIPLY", c, scale), t.math("MULTIPLY", n.outputs["Fac"], p.get("wobble", 2.2)))
        f = t.math("FRACT", c)
        return t.step(f, p.get("ratio", 0.22), p.get("soft", 0.05))
    if kind == "patches":              # big soft-cornered blobs
        n = t.node("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = p.get("detail", 0.0)
        t.link(vec, n.inputs["Vector"])
        return t.step(n.outputs["Fac"], p.get("size", 0.56), p.get("soft", 0.012), above=True)
    if kind == "bricks":
        b = t.node("ShaderNodeTexBrick")
        b.inputs["Scale"].default_value = scale
        b.inputs["Mortar Size"].default_value = p.get("size", 0.03)
        b.inputs["Mortar Smooth"].default_value = 0.1
        b.inputs["Color1"].default_value = (0, 0, 0, 1)
        b.inputs["Color2"].default_value = (0, 0, 0, 1)
        b.inputs["Mortar"].default_value = (1, 1, 1, 1)
        t.link(vec, b.inputs["Vector"])
        return b.outputs["Fac"]
    if kind == "split":                # everything above (or below) a height gets the second colour
        c = _axis(t, vec, p.get("axis", "Z"))
        if p.get("wobble"):
            n = t.node("ShaderNodeTexNoise")
            n.inputs["Scale"].default_value = p.get("wobble_scale", 3.0)
            n.inputs["Detail"].default_value = 0.0
            t.link(vec, n.inputs["Vector"])
            c = t.math("ADD", c, t.math("MULTIPLY", t.math("SUBTRACT", n.outputs["Fac"], 0.5), p["wobble"]))
        return t.step(c, p.get("at", 0.0), p.get("soft", 0.004), above=not p.get("below", False))
    if kind == "band":                 # one ring between two heights (hems, collars, belts)
        c = _axis(t, vec, p.get("axis", "Z"))
        lo = t.step(c, p["at"], p.get("soft", 0.003), above=True)
        hi = t.step(c, p["at"] + p["width"], p.get("soft", 0.003))
        return t.math("MULTIPLY", lo, hi)
    raise ValueError("unknown pattern " + kind)


def _base_colour(t, color, pattern):
    col = lin(color)
    if not pattern:
        rgb = t.node("ShaderNodeRGB")
        rgb.outputs[0].default_value = col
        return rgb.outputs[0]
    sock = col
    for p in (pattern if isinstance(pattern, (list, tuple)) else [pattern]):
        fac = _pattern_factor(t, p)
        sock = t.mixcol(fac, sock, lin(p["color"]))
    return sock


# ---------------------------------------------------------------- the three looks
def _finish(t, shader, env, haze=True):
    out = t.node("ShaderNodeOutputMaterial")
    if not haze:
        t.link(shader, out.inputs["Surface"])
        return
    he = t.node("ShaderNodeEmission")
    t.link(env.outputs["Haze"], he.inputs["Color"])
    mx = t.node("ShaderNodeMixShader")
    t.link(env.outputs["HazeFac"], mx.inputs[0])
    t.link(shader, mx.inputs[1])
    t.link(he.outputs[0], mx.inputs[2])
    t.link(mx.outputs[0], out.inputs["Surface"])


def _add(t, a, b):
    n = t.node("ShaderNodeAddShader")
    t.link(a, n.inputs[0])
    t.link(b, n.inputs[1])
    return n.outputs[0]


def _rim_mask(t, env, width=0.62):
    lw = t.node("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.5
    edge = t.step(lw.outputs["Facing"], width, 0.02, above=True)
    geo = t.node("ShaderNodeNewGeometry")
    dot = t.node("ShaderNodeVectorMath", operation="DOT_PRODUCT")
    t.link(geo.outputs["Normal"], dot.inputs[0])
    t.link(env.outputs["RimDir"], dot.inputs[1])
    side = t.step(dot.outputs["Value"], 0.25, 0.05, above=True)
    return t.math("MULTIPLY", edge, side)


def make(name, color, pattern=None, gloss=0.0, rim=1.0, variant=None, bump=1.0, haze=True, kind=None, **extra):
    """A toon material. color and pattern colours are '#hex' as seen on screen in full light.
    gloss: 0 = plain, up to 1 = shiny highlight (shoes, beetles, glasses); -1 = always matte (ground, clouds).

    pattern: one dict or a list of dicts, painted in order. Kinds and their keys:
      spots    color, scale (dots per metre), size 0-0.5, random 0-1
      speckle  color, scale, size                (mixed small dots: pores, freckles, crumbs)
      stripes  color, scale (stripes per metre), axis 'X'|'Y'|'Z', ratio 0-1, wobble
      grain    color, scale, axis (across the plank), ratio, wobble  (wood)
      patches  color, scale, size 0.4-0.7        (big blobs: rock, cow, camouflage)
      bricks   color (the joints), scale, size
      split    color, at (height in metres), axis, below=True|False, wobble
      band     color, at, width, axis            (hems, collars, belts)
    All patterns live in the object's own space, so they stretch and squash with it.

    kind and any further keywords are used only by the storybook look (see storybook.make); the others ignore them.
    """
    variant = variant or STATE["variant"]
    key = (name, variant)
    if key in _CACHE:
        return _CACHE[key]
    if variant == "storybook":
        from . import storybook
        m = storybook.make(name, color, pattern=pattern, gloss=gloss, bump=bump, haze=haze, kind=kind, **extra)
        _CACHE[key] = m
        return m
    m = bpy.data.materials.new(name + "_" + variant)
    m.use_nodes = True
    t = _NT(m)
    env = t.node("ShaderNodeGroup")
    env.node_tree = env_group()
    C = _base_colour(t, color, pattern)

    if variant == "cel":
        em = t.node("ShaderNodeEmission")
        t.link(t.mul(C, env.outputs["Shade"]), em.inputs["Color"])
        lift = t.mul(C, env.outputs["Lift"])
        toon = t.node("ShaderNodeBsdfToon", component="DIFFUSE")
        toon.inputs["Size"].default_value = TOON_SIZE
        toon.inputs["Smooth"].default_value = TOON_SMOOTH
        t.link(t.mul(lift, (BAND_MAIN,) * 3 + (1,)), toon.inputs["Color"])
        # the half-tone: a second, wider band, so forms turn in three steps (light, half-tone, shadow)
        wrap = t.node("ShaderNodeBsdfToon", component="DIFFUSE")
        wrap.inputs["Size"].default_value = 1.0
        wrap.inputs["Smooth"].default_value = 0.0
        a1 = min((TOON_SIZE + TOON_SMOOTH) * math.pi / 2, math.pi / 2)
        k = (1 - BAND_MAIN) / (1 - math.cos(a1))
        t.link(t.mul(lift, (k, k, k, 1)), wrap.inputs["Color"])
        sh = _add(t, _add(t, em.outputs[0], toon.outputs[0]), wrap.outputs[0])
        if gloss > 0:
            sp = t.node("ShaderNodeBsdfToon", component="GLOSSY")
            sp.inputs["Size"].default_value = SPEC_SIZE
            sp.inputs["Smooth"].default_value = 0.05
            g = gloss * _spec_scale()
            sp.inputs["Color"].default_value = (g, g, g, 1)
            sh = _add(t, sh, sp.outputs[0])
        if rim > 0:
            re = t.node("ShaderNodeEmission")
            t.link(t.mul(t.mixcol(0.35, C, (1, 1, 1, 1)), env.outputs["Rim"]), re.inputs["Color"])
            t.link(t.math("MULTIPLY", _rim_mask(t, env), rim), re.inputs["Strength"])
            sh = _add(t, sh, re.outputs[0])
        m.cycles.emission_sampling = "NONE"
        _finish(t, sh, env, haze)
    else:
        pb = t.node("ShaderNodeBsdfPrincipled")
        t.link(C, pb.inputs["Base Color"])
        if variant == "clay":
            pb.inputs["Roughness"].default_value = 0.92 - 0.3 * max(gloss, 0.0)
            pb.inputs["Specular IOR Level"].default_value = 0.25
            pb.inputs["Sheen Weight"].default_value = 0.15
            pb.inputs["Sheen Roughness"].default_value = 0.5
            if bump > 0:
                tc = t.node("ShaderNodeTexCoord")
                n1 = t.node("ShaderNodeTexNoise")
                n1.inputs["Scale"].default_value = 22.0     # thumb-sized lumps
                n1.inputs["Detail"].default_value = 1.0
                n2 = t.node("ShaderNodeTexNoise")
                n2.inputs["Scale"].default_value = 260.0    # fine grain
                n2.inputs["Detail"].default_value = 2.0
                t.link(tc.outputs["Object"], n1.inputs["Vector"])
                t.link(tc.outputs["Object"], n2.inputs["Vector"])
                h = t.math("ADD", n1.outputs["Fac"], t.math("MULTIPLY", n2.outputs["Fac"], 0.04))
                bp = t.node("ShaderNodeBump")
                bp.inputs["Strength"].default_value = 0.4 * bump
                bp.inputs["Distance"].default_value = 0.012
                t.link(h, bp.inputs["Height"])
                t.link(bp.outputs[0], pb.inputs["Normal"])
        elif gloss < 0:  # plastic look, but this surface is asked to stay matte (ground, clouds)
            pb.inputs["Roughness"].default_value = 0.9
            pb.inputs["Specular IOR Level"].default_value = 0.15
        else:  # plastic
            pb.inputs["Roughness"].default_value = max(0.12, 0.32 - 0.2 * gloss)
            pb.inputs["Specular IOR Level"].default_value = 0.6
            pb.inputs["Coat Weight"].default_value = 0.6
            pb.inputs["Coat Roughness"].default_value = 0.06
        m.cycles.emission_sampling = "NONE"
        _finish(t, pb.outputs[0], env, haze)
    _CACHE[key] = m
    return m


def flat(name, color, haze=True, strength=1.0, follow=0.0):
    """An unlit flat colour, the same in every look: eye darks, catchlights, mouth insides, thin wings.
    follow: 0 = always the written colour; 0.4 = dims a little with the time of day (cheek blush)."""
    key = (name, "flat")
    if key in _CACHE:
        return _CACHE[key]
    if STATE["variant"] == "storybook":     # lit softly instead of glowing: see storybook.flat
        from . import storybook
        m = storybook.flat(name, color, haze=haze, strength=strength, follow=follow)
        _CACHE[key] = m
        return m
    m = bpy.data.materials.new(name + "_flat")
    m.use_nodes = True
    t = _NT(m)
    env = t.node("ShaderNodeGroup")
    env.node_tree = env_group()
    em = t.node("ShaderNodeEmission")
    if follow > 0:
        t.link(t.mul(lin(color), t.mixcol(follow, (1, 1, 1, 1), env.outputs["Shade"])), em.inputs["Color"])
    else:
        em.inputs["Color"].default_value = lin(color)
    em.inputs["Strength"].default_value = strength
    m.cycles.emission_sampling = "NONE"
    _finish(t, em.outputs[0], env, haze)
    _CACHE[key] = m
    return m


def ink():
    """The outline colour: unlit, seen only from its inner side and only by the camera."""
    key = ("ink", "ink")
    if key in _CACHE:
        return _CACHE[key]
    m = bpy.data.materials.new("toon_ink")
    m.use_nodes = True
    t = _NT(m)
    env = t.node("ShaderNodeGroup")
    env.node_tree = env_group()
    em = t.node("ShaderNodeEmission")
    t.link(t.mixcol(env.outputs["HazeFac"], env.outputs["Ink"], env.outputs["Haze"]), em.inputs["Color"])
    tr = t.node("ShaderNodeBsdfTransparent")
    geo = t.node("ShaderNodeNewGeometry")
    lp = t.node("ShaderNodeLightPath")
    front = t.math("SUBTRACT", 1.0, geo.outputs["Backfacing"])
    vis = t.math("MULTIPLY", front, lp.outputs["Is Camera Ray"])
    mx = t.node("ShaderNodeMixShader")
    t.link(vis, mx.inputs[0])
    t.link(tr.outputs[0], mx.inputs[1])
    t.link(em.outputs[0], mx.inputs[2])
    out = t.node("ShaderNodeOutputMaterial")
    t.link(mx.outputs[0], out.inputs["Surface"])
    m.cycles.emission_sampling = "NONE"
    _CACHE[key] = m
    return m


def paint(obj, material):
    """Give an object its one material (one per object, so the outline can sit in slot 2)."""
    obj.data.materials.clear()
    obj.data.materials.append(material)
    return obj
