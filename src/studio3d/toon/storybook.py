"""StoryTime toon kit: the "storybook" look. A feature-film style 3D cartoon, drawn in code.

Soft rounded forms and NO outlines; big glossy eyes (white, coloured iris with a gradient, dark pupil, two
catchlights, a soft lash line); rosy cheeks painted into the skin; skin with light passing through it; cloth
with a faint weave; one warm sun with soft shadows; a cool sky fill and a warm ground bounce; a gentle grade.

How it stays fast and steady on a CPU (see docs/film/STYLE-TOON.md, "storybook"):
  * ONE real lamp, the sun. No bounced light is traced.
  * The sky fill and the ground bounce are painted by every material itself (cool from above, warm from
    below), dimmed in creases by a short-range occlusion test. That part has almost no grain.
  * Fine surface detail (weave, hair strands, bark) fades out with distance, so it never shimmers.

Switch it on like any other look:

    materials.set_variant("storybook")
    presets.apply(scene, "afternoon", "storybook")      # also "morning", "golden", "night"
    core.setup_render(scene, "storybook")

Characters, props and scenes are built with the same calls as the other looks; they check the variant.
The garden pieces (flower beds, leafy trees, houses, grass, pebbles) are in storybook_world.py.
"""
import math

import bpy
from mathutils import Vector

from . import core, materials, shapes
from .core import lin

VARIANT = "storybook"

# ------------------------------------------------------------------ light rigs per time of day
# sky = top, middle, horizon (as seen). sun_turn: 0 = from behind the camera, - = from the left.
# amb_sky / amb_ground: the painted fill from above and below (colour, strength).
TIMES = {
    "afternoon": dict(      # THE default: warm golden late-afternoon sun, cool sky fill (the owner's reference)
        sky=("#1663d8", "#3d8eee", "#8fc4f4"), sky_power=0.95,
        sun_elev=36, sun_turn=-72, sun="#ffcf8e", sun_power=4.2, sun_angle=5.0,
        amb_sky=("#a9c6f5", 0.74), amb_ground=("#f3cf8e", 0.62),
        haze="#bcd8f2", haze_range=(16.0, 150.0, 0.6), glow="#fff1c9", exposure=0.78,
    ),
    "morning": dict(        # fresher and a little cooler; longer shadows from the other side
        sky=("#1f78e6", "#55a6f2", "#b5dcf8"), sky_power=0.95,
        sun_elev=26, sun_turn=-34, sun="#fff0d2", sun_power=3.0, sun_angle=4.0,
        amb_sky=("#b4d0fa", 0.95), amb_ground=("#eedfae", 0.70),
        haze="#cfe6f8", haze_range=(14.0, 150.0, 0.6), glow="#fff7dd", exposure=0.55,
    ),
    "golden": dict(         # the last hour: orange low sun, long shadows, lavender fill
        sky=("#2f5fc4", "#e89a62", "#ffcf88"), sky_power=0.9,
        sun_elev=13, sun_turn=-64, sun="#ffb46a", sun_power=3.0, sun_angle=6.0,
        amb_sky=("#a99fe0", 0.85), amb_ground=("#f0b47a", 0.70),
        haze="#f2c08e", haze_range=(10.0, 110.0, 0.65), glow="#ffe6a8", exposure=0.6,
    ),
    "night": dict(          # moonlight: blue, soft, faces still readable
        sky=("#0a1448", "#1b3690", "#3f63c4"), sky_power=0.6,
        sun_elev=48, sun_turn=35, sun="#a9c8ff", sun_power=1.3, sun_angle=6.0,
        amb_sky=("#5f7ce0", 0.85), amb_ground=("#5566b8", 0.6),
        haze="#27409e", haze_range=(10.0, 90.0, 0.6), glow="#e2ecff", exposure=1.25, stars=1.0,
    ),
    "studio": dict(         # plain paper stage for model sheets
        sky=("#f7ecd9", "#f7ecd9", "#f7ecd9"), sky_power=3.0,
        sun_elev=40, sun_turn=-30, sun="#fff1dc", sun_power=2.6, sun_angle=5.0,
        amb_sky=("#e6ebf7", 1.0), amb_ground=("#f6e3c4", 0.85),
        haze="#f7ecd9", haze_range=(500.0, 1000.0, 0.0), glow="#f7ecd9", exposure=0.45,
    ),
}

GROUND = dict(grass="#5c9b34", grass_mark="#3f7d2c", path="#cf9c5c", path_mark="#a97c48",
              hill=("#4f9638", "#6aa83c", "#8fbe4a"), far="#86b58a")

# The other looks use loud paint-box colours for the world. When a scene written for them is drawn in the
# storybook look, these are swapped for natural ones (characters keep the colours of their cast file).
NATURAL = {
    "#4fcf52": "#5c9b34", "#2fae4b": "#3f7d2c", "#34b862": "#4f9638", "#5fd35a": "#6aa83c", "#a5e85a": "#8fbe4a",
    "#ffc56b": "#cf9c5c", "#f2a44c": "#a97c48", "#ffb24d": "#b98a58", "#e88a2e": "#8f6238",
    "#b0683c": "#8b6244", "#8a4a28": "#5f4230", "#22b05c": "#4f9a2f", "#7fe05e": "#86bf3c",
    "#18a86a": "#3f8f3a", "#62dc7a": "#74b848", "#2fbf5f": "#4a9a34", "#8be870": "#84c044",
    "#c9b79a": "#b9aa94", "#e9b65c": "#cdb98f", "#2fa34f": "#3f8a34", "#2fb552": "#4f9a30",
    "#39c24f": "#4c9c34", "#1f9a45": "#35782c", "#f2453d": "#e2473c",
}


def is_on():
    return materials.STATE["variant"] == VARIANT


def natural(col):
    return NATURAL.get(col.lower(), col) if isinstance(col, str) else col


def ground_colours(time="afternoon"):
    return dict(GROUND)


# ------------------------------------------------------------------ node helpers
class _T(materials._NT):
    """The kit's small node builder, on any node tree."""

    def __init__(self, tree, clear=True):
        self.nt = tree
        if clear:
            self.nt.nodes.clear()
        self.x = 0

    def put(self, sock, v):
        if isinstance(v, (int, float)):
            sock.default_value = v
        elif isinstance(v, (tuple, list)):
            sock.default_value = v
        else:
            self.link(v, sock)

    def smooth(self, sock, a, b, lo=0.0, hi=1.0, kind="SMOOTHSTEP"):
        n = self.node("ShaderNodeMapRange", clamp=True, interpolation_type=kind)
        self.link(sock, n.inputs["Value"])
        n.inputs["From Min"].default_value = a
        n.inputs["From Max"].default_value = b
        n.inputs["To Min"].default_value = lo
        n.inputs["To Max"].default_value = hi
        return n.outputs[0]

    def vmath(self, op, a, b=None):
        n = self.node("ShaderNodeVectorMath", operation=op)
        self.put(n.inputs[0], a)
        if b is not None:
            self.put(n.inputs[1], b)
        return n

    def sep(self, vec):
        n = self.node("ShaderNodeSeparateXYZ")
        self.link(vec, n.inputs[0])
        return n.outputs

    def noise(self, vec, scale, detail=2.0, rough=0.5, stretch=None):
        if stretch:
            mp = self.node("ShaderNodeMapping")
            mp.inputs["Scale"].default_value = stretch
            self.link(vec, mp.inputs["Vector"])
            vec = mp.outputs[0]
        n = self.node("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = detail
        n.inputs["Roughness"].default_value = rough
        self.link(vec, n.inputs["Vector"])
        return n.outputs["Fac"]

    def value(self, v, name=None):
        n = self.node("ShaderNodeValue")
        n.outputs[0].default_value = v
        if name:
            n.name = name
        return n.outputs[0]

    def brighten(self, col, val):
        """Colour times a value socket (or number)."""
        n = self.node("ShaderNodeHueSaturation")
        self.put(n.inputs["Color"], col)
        self.put(n.inputs["Value"], val)
        return n.outputs[0]

    def group(self, ng):
        n = self.node("ShaderNodeGroup")
        n.node_tree = ng
        return n

    def objco(self):
        return self.node("ShaderNodeTexCoord").outputs["Object"]

    def near(self, a, b):
        """1 close to the camera, fading to 0 between a and b metres: fine detail must not shimmer far away."""
        cam = self.node("ShaderNodeCameraData")
        return self.smooth(cam.outputs["View Distance"], a, b, 1.0, 0.0, kind="LINEAR")

    def bump(self, height, strength, dist, fade):
        bp = self.node("ShaderNodeBump")
        bp.inputs["Distance"].default_value = dist
        self.link(height, bp.inputs["Height"])
        self.link(self.math("MULTIPLY", self.near(*fade), strength), bp.inputs["Strength"])
        return bp.outputs[0]


# ------------------------------------------------------------------ shared groups
def env_group():
    """Colours that follow the time of day: the painted sky fill, ground bounce and the haze."""
    ng = bpy.data.node_groups.get("StoryEnv")
    if ng:
        return ng
    ng = bpy.data.node_groups.new("StoryEnv", "ShaderNodeTree")
    it = ng.interface
    for nm, st in (("Sky", "NodeSocketColor"), ("Ground", "NodeSocketColor"), ("Haze", "NodeSocketColor"),
                   ("HazeFac", "NodeSocketFloat"), ("SunDir", "NodeSocketVector")):
        it.new_socket(nm, in_out="OUTPUT", socket_type=st)
    out = ng.nodes.new("NodeGroupOutput")
    for nm, col in (("Sky", (0.3, 0.45, 0.8, 1)), ("Ground", (0.5, 0.4, 0.2, 1)), ("Haze", (0.6, 0.8, 1, 1))):
        n = ng.nodes.new("ShaderNodeRGB")
        n.name = nm
        n.outputs[0].default_value = col
        ng.links.new(n.outputs[0], out.inputs[nm])
    sd = ng.nodes.new("ShaderNodeCombineXYZ")
    sd.name = "SunDir"
    ng.links.new(sd.outputs[0], out.inputs["SunDir"])
    cam = ng.nodes.new("ShaderNodeCameraData")
    mr = ng.nodes.new("ShaderNodeMapRange")
    mr.name = "HazeRange"
    mr.clamp = True
    mr.inputs["From Min"].default_value = 16.0
    mr.inputs["From Max"].default_value = 150.0
    mr.inputs["To Max"].default_value = 0.6
    ng.links.new(cam.outputs["View Distance"], mr.inputs["Value"])
    ng.links.new(mr.outputs[0], out.inputs["HazeFac"])
    return ng


AO_SAMPLES = 1


def ambient_group():
    """Colour in -> the light that colour gets from the sky (above) and the ground (below), darker in creases."""
    ng = bpy.data.node_groups.get("StoryAmbient")
    if ng:
        return ng
    ng = bpy.data.node_groups.new("StoryAmbient", "ShaderNodeTree")
    it = ng.interface
    it.new_socket("Color", in_out="INPUT", socket_type="NodeSocketColor")
    s = it.new_socket("Crease", in_out="INPUT", socket_type="NodeSocketFloat")
    s.default_value = 1.0
    s = it.new_socket("Distance", in_out="INPUT", socket_type="NodeSocketFloat")
    s.default_value = 0.3
    it.new_socket("Color", in_out="OUTPUT", socket_type="NodeSocketColor")
    t = _T(ng)
    gi = t.node("NodeGroupInput")
    env = t.group(env_group())
    geo = t.node("ShaderNodeNewGeometry")
    up = t.smooth(t.sep(geo.outputs["Normal"])[2], -1.0, 1.0, 0.0, 1.0, kind="LINEAR")
    amb = t.mixcol(up, env.outputs["Ground"], env.outputs["Sky"])
    col = t.mul(gi.outputs["Color"], amb)
    if AO_SAMPLES > 0:          # 0 switches the crease test off altogether (fastest, flatter)
        ao = t.node("ShaderNodeAmbientOcclusion", samples=AO_SAMPLES)
        t.link(gi.outputs["Distance"], ao.inputs["Distance"])
        dark = t.smooth(ao.outputs["AO"], 0.0, 1.0, 0.22, 1.0, kind="LINEAR")
        f = t.math("SUBTRACT", 1.0, t.math("MULTIPLY", gi.outputs["Crease"], t.math("SUBTRACT", 1.0, dark)))
        col = t.brighten(col, f)
    out = t.node("NodeGroupOutput")
    t.link(col, out.inputs["Color"])
    return ng


def set_env(sky=None, ground=None, haze=None, haze_range=None, sun_dir=None):
    ng = env_group()
    for nm, v in (("Sky", sky), ("Ground", ground), ("Haze", haze)):
        if v is not None:
            ng.nodes[nm].outputs[0].default_value = v if len(v) == 4 else (*v, 1.0)
    if haze_range is not None:
        mr = ng.nodes["HazeRange"]
        mr.inputs["From Min"].default_value = haze_range[0]
        mr.inputs["From Max"].default_value = haze_range[1]
        mr.inputs["To Max"].default_value = haze_range[2]
    if sun_dir is not None:
        for i in range(3):
            ng.nodes["SunDir"].inputs[i].default_value = sun_dir[i]


# ------------------------------------------------------------------ materials
# rough, spec, sheen: the usual. sss: light passing through (skin). translucent: thin things lit from behind.
# vary = (amount, patches per metre): gentle light and dark patches so nothing looks like one flat paint.
# crease = (strength, reach in metres) of the darkening where surfaces meet.
KINDS = {
    "skin": dict(rough=0.48, spec=0.35, sheen=0.3, sheen_tint="#ffcdb0", sss=0.02, crease=(0.75, 0.10)),
    "cloth": dict(rough=0.9, spec=0.12, sheen=0.7, bump="weave", crease=(0.9, 0.14)),
    "hair": dict(rough=0.55, spec=0.22, sheen=0.9, sheen_tint="#ffd9a8", bump="strands", vary=(0.3, 9.0), crease=(0.9, 0.08)),
    "wool": dict(rough=0.85, spec=0.15, sheen=0.8, bump="strands", vary=(0.07, 14.0), crease=(0.6, 0.08)),
    "wood": dict(rough=0.75, spec=0.2, bump="bark", vary=(0.2, 2.5), crease=(0.9, 0.25)),
    "bark": dict(rough=0.85, spec=0.15, bump="bark", vary=(0.3, 2.0), crease=(1.0, 0.4)),
    "leaf": dict(rough=0.45, spec=0.35, translucent=0.3, crease=(0.85, 0.35)),
    "core": dict(rough=0.9, spec=0.0, crease=(0.6, 0.5), amb=0.7),
    "petal": dict(rough=0.6, spec=0.15, sheen=0.3, translucent=0.3, crease=(0.7, 0.06)),
    "ground": dict(rough=1.0, spec=0.0, vary=(0.28, 0.45), crease=(1.0, 0.3)),      # no fine relief on the big
    "dirt": dict(rough=1.0, spec=0.0, vary=(0.22, 0.7), crease=(1.0, 0.3)),         # surfaces: it costs the most
    "rock": dict(rough=0.85, spec=0.15, vary=(0.22, 2.2), bump="soil", crease=(1.0, 0.3)),
    "leather": dict(rough=0.5, spec=0.35, crease=(0.9, 0.08)),
    "glossy": dict(rough=0.14, spec=0.6, coat=0.5, crease=(0.6, 0.05)),
    "wall": dict(rough=0.95, spec=0.05, vary=(0.12, 0.8), crease=(1.0, 0.6)),
    "roof": dict(rough=0.8, spec=0.15, crease=(1.0, 0.5)),
    "plain": dict(rough=0.75, spec=0.2, crease=(0.9, 0.12)),
    "paper": dict(rough=1.0, spec=0.0, crease=(0.5, 0.22), amb=1.9),
    "face": dict(rough=0.8, spec=0.1, crease=(0.0, 0.05), amb=1.15),
}

_NAME_KINDS = (
    ("_skin", "skin"), ("_nose", "skin"), ("_hair", "hair"), ("_torso", "cloth"), ("_top", "cloth"),
    ("_bottom", "cloth"), ("_trim", "cloth"), ("_shoe", "leather"), ("_sole", "leather"), ("_wood", "wood"),
    ("_rubber", "plain"), ("_glasses", "glossy"), ("trunk", "bark"), ("fence", "wood"), ("rock", "rock"),
    ("cloud", "cloud"), ("land", "ground"), ("path", "dirt"), ("petal", "petal"), ("anemone_centre", "plain"), ("stem", "leaf"),
    ("tuft", "leaf"), ("bush", "leaf"), ("leaf", "leaf"), ("lb_", "glossy"), ("bee_body", "wool"),
    ("bee_wing", "petal"), ("floor", "paper"),
)


def kind_of(name):
    for key, kind in _NAME_KINDS:
        if key in name:
            return kind
    return "plain"


def _bump_height(t, vec, which):
    """A height pattern and (strength, depth in metres, fade distances) for one kind of fine detail."""
    if which == "weave":       # crossing threads, 3 mm apart
        hs = []
        for ax in (0, 1, 2):
            w = t.node("ShaderNodeTexWave", wave_type="BANDS", bands_direction="XYZ"[ax])
            w.inputs["Scale"].default_value = 52.0
            w.inputs["Distortion"].default_value = 0.6
            w.inputs["Detail"].default_value = 0.0
            t.link(vec, w.inputs["Vector"])
            hs.append(w.outputs["Fac"])
        h = t.math("ADD", t.math("ADD", hs[0], hs[1]), hs[2])
        return h, 0.55, 0.0012, (1.6, 3.4)
    if which == "strands":     # combed, wavy clumps
        w = t.node("ShaderNodeTexWave", wave_type="BANDS", bands_direction="X")
        w.inputs["Scale"].default_value = 15.0
        w.inputs["Distortion"].default_value = 7.0
        w.inputs["Detail"].default_value = 2.5
        w.inputs["Detail Scale"].default_value = 1.6
        t.link(vec, w.inputs["Vector"])
        return w.outputs["Fac"], 0.38, 0.006, (2.5, 7.0)
    if which == "bark":
        h = t.noise(vec, 9.0, 3.0, 0.6, stretch=(1.0, 1.0, 0.18))
        return h, 0.8, 0.02, (8.0, 28.0)
    h = t.math("ADD", t.noise(vec, 7.0, 3.0, 0.6), t.math("MULTIPLY", t.noise(vec, 60.0, 1.0), 0.25))
    return h, 0.5, 0.02, (5.0, 18.0)    # soil, stone, plaster


def _shade(t, C, k, normal=None, emit=None, alpha=None, haze=True, backface=None):
    """Colour socket + a KINDS entry -> the finished surface, wired to the material output."""
    env = t.group(env_group())
    pb = t.node("ShaderNodeBsdfPrincipled")
    t.link(C, pb.inputs["Base Color"])
    pb.inputs["Roughness"].default_value = k.get("rough", 0.7)
    pb.inputs["Specular IOR Level"].default_value = k.get("spec", 0.2)
    if k.get("sheen"):
        pb.inputs["Sheen Weight"].default_value = k["sheen"]
        pb.inputs["Sheen Roughness"].default_value = 0.45
        if k.get("sheen_tint"):
            pb.inputs["Sheen Tint"].default_value = lin(k["sheen_tint"])
    if k.get("coat"):
        pb.inputs["Coat Weight"].default_value = k["coat"]
        pb.inputs["Coat Roughness"].default_value = 0.08
    if k.get("sss"):
        pb.subsurface_method = "BURLEY"
        pb.inputs["Subsurface Weight"].default_value = 1.0
        pb.inputs["Subsurface Radius"].default_value = (1.0, 0.36, 0.2)
        pb.inputs["Subsurface Scale"].default_value = k["sss"]
    if normal is not None:
        t.link(normal, pb.inputs["Normal"])
    amb = t.group(ambient_group())
    t.link(C, amb.inputs["Color"])
    cr = k.get("crease", (0.9, 0.2))
    amb.inputs["Crease"].default_value = cr[0]
    amb.inputs["Distance"].default_value = cr[1]
    tr = k.get("translucent", 0.0)
    e = t.brighten(amb.outputs["Color"], k.get("amb", 1.0) / (1.0 - tr))
    if emit is not None:
        ad = t.node("ShaderNodeMix", data_type="RGBA", blend_type="ADD")
        [s for s in ad.inputs if s.name == "Factor" and s.type == "VALUE"][0].default_value = 1.0
        t.link(e, [s for s in ad.inputs if s.name == "A" and s.type == "RGBA"][0])
        t.link(emit, [s for s in ad.inputs if s.name == "B" and s.type == "RGBA"][0])
        e = [o for o in ad.outputs if o.type == "RGBA"][0]
    t.link(e, pb.inputs["Emission Color"])
    pb.inputs["Emission Strength"].default_value = 1.0
    sh = pb.outputs[0]
    if tr:
        tb = t.node("ShaderNodeBsdfTranslucent")
        t.link(t.brighten(C, 1.5), tb.inputs["Color"])
        mx = t.node("ShaderNodeMixShader")
        mx.inputs[0].default_value = tr
        t.link(sh, mx.inputs[1])
        t.link(tb.outputs[0], mx.inputs[2])
        sh = mx.outputs[0]
    if haze:
        he = t.node("ShaderNodeEmission")
        t.link(env.outputs["Haze"], he.inputs["Color"])
        mx = t.node("ShaderNodeMixShader")
        t.link(env.outputs["HazeFac"], mx.inputs[0])
        t.link(sh, mx.inputs[1])
        t.link(he.outputs[0], mx.inputs[2])
        sh = mx.outputs[0]
    if alpha is not None:
        tp = t.node("ShaderNodeBsdfTransparent")
        mx = t.node("ShaderNodeMixShader")
        t.link(alpha, mx.inputs[0])
        t.link(tp.outputs[0], mx.inputs[1])
        t.link(sh, mx.inputs[2])
        sh = mx.outputs[0]
    out = t.node("ShaderNodeOutputMaterial")
    t.link(sh, out.inputs["Surface"])
    return pb


def _new(name):
    m = bpy.data.materials.new(name + "_storybook")
    m.use_nodes = True
    m.cycles.emission_sampling = "NONE"
    return m, _T(m.node_tree)


def make(name, color, pattern=None, gloss=0.0, bump=1.0, haze=True, kind=None, vcol=False, blush=None, **over):
    """The storybook version of materials.make (same arguments, plus):
    kind   one of KINDS; guessed from the name when not given ("sami_skin" -> skin, "fence_wood" -> wood ...)
    vcol   True: the colour comes from the mesh's own "sb_col" colours (flower beds, leaves), times `color`
    blush  dict(color, points=[(x, y, z), ...] in the object's own space, radius): rosy cheeks painted in
    over   any KINDS value to override, e.g. rough=0.3."""
    kind = kind or kind_of(name)
    if kind == "hair" and isinstance(color, str) and sum(lin(color)[:3]) / 3 > 0.35:
        kind = "wool"                                  # white and silver hair is soft and matte, not glossy
    if kind == "cloud":
        return _cloud(name, color)
    if kind == "roof":
        return _roof(name, color, **over)
    k = dict(KINDS[kind])
    k.update(over)
    if gloss > 0.5 and kind in ("plain", "leather"):
        k = dict(KINDS["glossy"])
    m, t = _new(name)
    vec = t.objco()
    pats = pattern if isinstance(pattern, (list, tuple)) else ([pattern] if pattern else [])
    if kind in ("ground", "dirt", "leaf", "bark"):     # painted dots and dashes belong to the paint-box looks
        pats = [p for p in pats if p["kind"] not in ("spots", "speckle", "grain")]
    pats = [dict(p, color=natural(p["color"])) for p in pats]
    if kind == "ground":                               # hill bands blend into each other instead of a hard edge
        pats = [dict(p, soft=0.5) if p["kind"] == "split" else p for p in pats]
    if vcol:
        at = t.node("ShaderNodeAttribute", attribute_name="sb_col")
        C = t.mul(at.outputs["Color"], lin(color))
    else:
        C = materials._base_colour(t, natural(color), pats)
    if blush:
        f = None
        for p in blush["points"]:
            d = t.vmath("DISTANCE", vec, tuple(p)).outputs["Value"]
            g = t.smooth(d, 0.0, blush["radius"], 1.0, 0.0)
            f = g if f is None else t.math("MAXIMUM", f, g)
        C = t.mixcol(t.math("MULTIPLY", f, blush.get("amount", 0.62)), C, lin(blush["color"]))
    if k.get("vary"):
        amt, sc = k["vary"]
        n = t.noise(vec, sc, 1.0, 0.55)
        C = t.brighten(C, t.smooth(n, 0.32, 0.68, 1.0 - amt, 1.0 + amt * 0.55, kind="LINEAR"))
    normal = None
    if k.get("bump") and bump > 0:
        h, strength, depth, fade = _bump_height(t, vec, k["bump"])
        normal = t.bump(h, strength * bump, depth, fade)
    _shade(t, C, k, normal=normal, haze=haze)
    return m


def flat(name, color, haze=True, strength=1.0, follow=0.0):
    """The storybook version of materials.flat. Catchlights stay pure light; everything else that the other
    looks paint flat (brows, mouth, tongue, lash lines, wings) is lit softly here, so nothing glows in shade."""
    m, t = _new(name)
    if "_catch" in name or name in ("lb_eye",):
        em = t.node("ShaderNodeEmission")
        em.inputs["Color"].default_value = lin(color)
        em.inputs["Strength"].default_value = 1.6 * strength
        out = t.node("ShaderNodeOutputMaterial")
        t.link(em.outputs[0], out.inputs["Surface"])
        return m
    k = dict(KINDS["petal" if "wing" in name else "face"])
    rgb = t.node("ShaderNodeRGB")
    rgb.outputs[0].default_value = lin(color)
    _shade(t, rgb.outputs[0], k, haze=haze)
    return m


def _cloud(name, color):
    """Soft white puffs: bright toward the sun, cool below, edges that melt into the sky."""
    m, t = _new(name)
    env = t.group(env_group())
    geo = t.node("ShaderNodeNewGeometry")
    d = t.vmath("DOT_PRODUCT", geo.outputs["Normal"], env.outputs["SunDir"]).outputs["Value"]
    lit = t.smooth(d, -0.6, 0.9, 0.0, 1.0)
    col = t.mixcol(lit, lin("#c9d6f0"), lin("#fffaf0"))
    em = t.node("ShaderNodeEmission")
    t.link(col, em.inputs["Color"])
    em.inputs["Strength"].default_value = 1.5
    lw = t.node("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.5
    solid = t.smooth(lw.outputs["Facing"], 0.35, 0.95, 1.0, 0.0)
    tp = t.node("ShaderNodeBsdfTransparent")
    mx = t.node("ShaderNodeMixShader")
    t.link(solid, mx.inputs[0])
    t.link(tp.outputs[0], mx.inputs[1])
    t.link(em.outputs[0], mx.inputs[2])
    out = t.node("ShaderNodeOutputMaterial")
    t.link(mx.outputs[0], out.inputs["Surface"])
    return m


def _roof(name, color, tile=(0.24, 0.30), dark="#8f3f26", **over):
    """Clay roof tiles painted along the object's own X (across) and Y (down the slope): rows that overlap,
    every tile a slightly different red."""
    m, t = _new(name)
    k = dict(KINDS["roof"])
    k.update(over)
    x, y, _z = t.sep(t.objco())
    v = t.math("DIVIDE", y, tile[1])
    row = t.math("FLOOR", v)
    fy = t.math("FRACT", v)
    half = t.math("MULTIPLY", t.math("FLOORED_MODULO", row, 2.0), 0.5)
    u = t.math("ADD", t.math("DIVIDE", x, tile[0]), half)
    col_id = t.math("FLOOR", u)
    fx = t.math("FRACT", u)
    comb = t.node("ShaderNodeCombineXYZ")
    t.link(col_id, comb.inputs[0])
    t.link(row, comb.inputs[1])
    wn = t.node("ShaderNodeTexWhiteNoise", noise_dimensions="2D")
    t.link(comb.outputs[0], wn.inputs["Vector"])
    C = t.mixcol(t.smooth(wn.outputs["Value"], 0.0, 1.0, 0.0, 0.75, kind="LINEAR"), lin(color), lin(dark))
    C = t.brighten(C, t.smooth(wn.outputs["Value"], 0.0, 1.0, 0.85, 1.2, kind="LINEAR"))
    # each row tucks under the one above: dark at its top edge, light at its rounded lower edge
    arch = t.math("SUBTRACT", 1.0, t.math("POWER", t.math("ABSOLUTE", t.math("SUBTRACT", t.math("MULTIPLY", fx, 2.0), 1.0)), 2.0))
    lip = t.math("MULTIPLY", t.smooth(fy, 0.5, 1.0, 1.0, 0.0), t.smooth(arch, 0.0, 0.35, 0.4, 1.0))
    C = t.brighten(C, t.smooth(lip, 0.0, 1.0, 0.42, 1.08, kind="LINEAR"))
    h = t.math("ADD", t.math("MULTIPLY", t.math("SUBTRACT", 1.0, fy), 0.6), t.math("MULTIPLY", arch, 0.4))
    normal = t.bump(h, 0.9, 0.05, (25.0, 60.0))
    _shade(t, C, k, normal=normal)
    return m


def eye_material(name, ex, ez, iris="#7a4a22", glow="#c98a3c", side=1):
    """The whole eye painted on one soft dome (its own space: X across, Z up, -Y toward the viewer):
    a warm white that darkens under the lid, an iris with a gradient (dark above, glowing below) inside a dark
    ring, a big pupil and two catchlights. The Value nodes "gaze_x" and "gaze_z" move the iris (metres)."""
    m, t = _new(name)
    x, _y, z = t.sep(t.objco())
    gx = t.value(0.0, "gaze_x")
    gz = t.value(0.0, "gaze_z")
    ri = ex * IRIS
    dx = t.math("SUBTRACT", x, gx)
    dz = t.math("SUBTRACT", z, gz)

    def disc(cx, cz, r, soft):
        ax = t.math("SUBTRACT", dx, cx * ri)
        az = t.math("SUBTRACT", dz, cz * ri)
        d = t.math("SQRT", t.math("ADD", t.math("MULTIPLY", ax, ax), t.math("MULTIPLY", az, az)))
        return t.smooth(d, r * ri * (1 - soft), r * ri * (1 + soft), 1.0, 0.0), d

    in_iris, rho = disc(0.0, 0.0, 1.0, 0.05)
    in_pupil, _ = disc(0.0, 0.0, PUPIL, 0.07)
    ring = t.smooth(rho, ri * 0.74, ri * 1.0, 0.0, 1.0)
    grad = t.smooth(dz, -ri * 0.85, ri * 0.55, 0.0, 1.0)              # 0 at the bottom of the iris, 1 at the top
    ic = t.mixcol(grad, lin(glow), lin(iris))
    ic = t.mixcol(t.math("MULTIPLY", grad, 0.55), ic, (0.012, 0.007, 0.005, 1))   # the lid's shadow on the iris
    ic = t.mixcol(t.math("MULTIPLY", ring, 0.8), ic, (0.02, 0.011, 0.008, 1))
    white = t.mixcol(t.smooth(z, ez * 0.05, ez * 0.95, 0.0, 0.5), lin("#fff6ec"), lin("#8d8fb4"))
    C = t.mixcol(in_iris, white, ic)
    C = t.mixcol(in_pupil, C, (0.006, 0.004, 0.004, 1))
    c1, _ = disc(-0.34, 0.36, 0.30, 0.10)
    c2, _ = disc(0.40, -0.44, 0.13, 0.15)
    shine = t.math("MINIMUM", t.math("ADD", c1, t.math("MULTIPLY", c2, 0.8)), 1.0)
    C = t.mixcol(shine, C, (1, 1, 1, 1))
    em = t.brighten((1.0, 1.0, 1.0, 1.0), t.math("MULTIPLY", shine, 1.3))
    k = dict(rough=0.2, spec=0.35, coat=0.0, crease=(0.0, 0.05), amb=1.1)
    _shade(t, C, k, emit=em, haze=False)
    return m


IRIS = 0.77        # iris radius as a share of the eye's half-width
PUPIL = 0.52       # pupil radius as a share of the iris
GAZE_K = 0.42      # how far the iris slides for a look, as a share of the eye's half-width per 45 degrees
EYE_SCALE = 1.22   # eyes are this much bigger than in the paint-box looks
EYE_DEPTH = 0.46   # how far the dome stands out, as a share of its half-width (deep enough to read in profile)


# ------------------------------------------------------------------ light, sky, grade
def _sky(scene, p, sun_dir, plain=None):
    w = bpy.data.worlds.new("storybook_sky")
    w.use_nodes = True
    scene.world = w
    t = _T(w.node_tree)
    bg = t.node("ShaderNodeBackground")
    if plain:
        bg.inputs["Color"].default_value = lin(plain)
    else:
        tc = t.node("ShaderNodeTexCoord")
        nrm = t.vmath("NORMALIZE", tc.outputs["Generated"])
        z = t.sep(nrm.outputs[0])[2]
        ramp = t.node("ShaderNodeValToRGB")
        cr = ramp.color_ramp
        cr.interpolation = "EASE"
        cr.elements[0].position = 0.0
        cr.elements[0].color = lin(p["sky"][2])
        cr.elements[1].position = 0.8
        cr.elements[1].color = lin(p["sky"][0])
        mid = cr.elements.new(0.3)
        mid.color = lin(p["sky"][1])
        t.link(z, ramp.inputs[0])
        col = ramp.outputs[0]
        d = t.vmath("DOT_PRODUCT", nrm.outputs[0], tuple(sun_dir)).outputs["Value"]
        col = t.mixcol(t.smooth(d, 0.80, 1.0, 0.0, 0.6), col, lin(p["glow"]))
        if p.get("stars"):
            vor = t.node("ShaderNodeTexVoronoi")
            vor.inputs["Scale"].default_value = 70.0
            t.link(nrm.outputs[0], vor.inputs["Vector"])
            st = t.math("MULTIPLY", t.smooth(vor.outputs["Distance"], 0.035, 0.06, 1.0, 0.0, kind="LINEAR"),
                        t.smooth(z, 0.05, 0.2, 0.0, 1.0, kind="LINEAR"))
            col = t.mixcol(st, col, lin("#fff7d6"))
        t.link(col, bg.inputs["Color"])
    bg.inputs["Strength"].default_value = p["sky_power"]
    out = t.node("ShaderNodeOutputWorld")
    t.link(bg.outputs[0], out.inputs["Surface"])
    v = w.cycles_visibility          # the sky is a backdrop only: its light is painted by the materials
    v.diffuse = v.glossy = v.transmission = v.scatter = False
    return w


def light(scene, time="afternoon", backdrop=None):
    """Sky, the one sun, and the painted fill colours for a time of day. Same return value as presets.apply."""
    from . import presets
    if time not in TIMES:
        time = "afternoon"
    p = TIMES[time]
    for o in [o for o in scene.objects if o.get("toon_light")]:
        bpy.data.objects.remove(o)
    sdir = presets.sun_direction(p["sun_elev"], p["sun_turn"])
    _sky(scene, p, sdir, plain=backdrop)
    sky = [c * p["amb_sky"][1] for c in lin(p["amb_sky"][0])[:3]]
    gnd = [c * p["amb_ground"][1] for c in lin(p["amb_ground"][0])[:3]]
    set_env(sky=sky, ground=gnd, haze=lin(p["haze"]), haze_range=p["haze_range"], sun_dir=sdir)
    sd = bpy.data.lights.new("toon_sun", "SUN")
    so = bpy.data.objects.new("toon_sun", sd)
    so["toon_light"] = True
    scene.collection.objects.link(so)
    so.rotation_mode = "QUATERNION"
    so.rotation_quaternion = sdir.to_track_quat("Z", "Y")
    sd.color = lin(p["sun"])[:3]
    sd.energy = p["sun_power"]
    sd.angle = math.radians(p["sun_angle"])       # a wide sun: soft shadow edges
    scene["sb_time"] = time
    grade(scene)
    return {"sun": so, "preset": p, "sun_dir": sdir, "time": time}


def studio(scene, backdrop="#f7ecd9"):
    """The plain paper stage for model sheets, lit the storybook way."""
    return light(scene, "studio", backdrop=backdrop)


GRADE = dict(look="AgX - Punchy", bloom=True, bloom_threshold=1.6, bloom_strength=0.12, bloom_size=0.35,
             warm=6900)      # warm: white-balance temperature; 6500 = neutral, higher = warmer picture


def grade(scene):
    """AgX, a slightly warm and punchy grade, and a soft glow on highlights. Safe to call more than once."""
    time = scene.get("sb_time", "afternoon")
    vs = scene.view_settings
    scene.display_settings.display_device = "sRGB"
    try:
        vs.view_transform = "AgX"
        vs.look = GRADE["look"]
    except TypeError:
        vs.view_transform = "Filmic"
    vs.exposure = TIMES[time]["exposure"]
    vs.gamma = 1.0
    try:                                 # the gentle warm grade (not on the paper stage or at night)
        vs.use_white_balance = bool(GRADE["warm"]) and time not in ("studio", "night")
        vs.white_balance_temperature = float(GRADE["warm"] or 6500)
    except (AttributeError, TypeError):
        pass
    c = scene.cycles
    c.use_light_tree = False             # one lamp: nothing to choose between
    c.use_animated_seed = False          # the same grain pattern on every picture: it does not boil
    try:                                 # sets are still: build the ray-tracing tree once, well
        c.debug_bvh_type = "STATIC_BVH"
        c.debug_use_spatial_splits = True
    except (AttributeError, TypeError):
        pass
    if time == "studio" or not GRADE["bloom"]:
        scene.render.use_compositing = False
        return
    try:
        ng = bpy.data.node_groups.get("storybook_grade")
        if ng is None:
            ng = bpy.data.node_groups.new("storybook_grade", "CompositorNodeTree")
            ng.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
            rl = ng.nodes.new("CompositorNodeRLayers")
            gl = ng.nodes.new("CompositorNodeGlare")
            gl.inputs["Type"].default_value = "Bloom"
            gl.inputs["Quality"].default_value = "Medium"
            gl.inputs["Threshold"].default_value = GRADE["bloom_threshold"]
            gl.inputs["Strength"].default_value = GRADE["bloom_strength"]
            gl.inputs["Size"].default_value = GRADE["bloom_size"]
            out = ng.nodes.new("NodeGroupOutput")
            ng.links.new(rl.outputs["Image"], gl.inputs["Image"])
            ng.links.new(gl.outputs["Image"], out.inputs["Image"])
        scene.compositing_node_group = ng
        scene.render.use_compositing = True
    except Exception as e:          # the grade must never stop a film: without it the picture is only less soft
        print("storybook: bloom not available (%s)" % e)
        scene.render.use_compositing = False


# ------------------------------------------------------------------ characters
def adapt_spec(spec):
    """A copy of a cast spec with the storybook face proportions (bigger, rounder eyes)."""
    s = dict(spec)
    s["eye_r"] = spec["eye_r"] * spec.get("sb_eye", EYE_SCALE)
    s["eye_tall"] = spec.get("sb_eye_tall", 1.08)
    s["mouth_w"] = spec["mouth_w"] * spec.get("sb_mouth", 1.22)
    s["brow_up"] = spec["brow_up"] + 2.0
    s.setdefault("line", "#3a2118")
    return s


def soft_cluster(name, balls, res=0.011):
    """Balls melted into one soft lumpy form (hair as sculpted clumps). Returns a mesh."""
    mb = bpy.data.metaballs.new(name + "_mb")
    mb.resolution = res
    mb.render_resolution = res
    mb.threshold = 0.35
    for b in balls:
        e = mb.elements.new()
        e.co = b[:3]
        e.radius = b[3] / 0.65 * 0.86
    o = bpy.data.objects.new(name + "_mb", mb)
    bpy.context.scene.collection.objects.link(o)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    me.name = name
    bpy.data.objects.remove(o)
    bpy.data.metaballs.remove(mb)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.update()
    return me


def _build_eye(ch, holder, sx):
    s, n = ch.s, ch.name
    ex, ez = s["eye_r"], s["eye_r"] * s["eye_tall"]
    R = ch.R
    holder.location = holder.location - (holder.rotation_quaternion @ Vector((0, -1, 0))) * (0.003 + ex * ex / (2.2 * R[0]))
    dome = shapes.ball(n + "_eye", 1.0, (ex, ex * EYE_DEPTH, ez), parent=holder, segs=36, rings=18)
    mat = eye_material("%s_eye_%s" % (n, "l" if sx > 0 else "r"), ex, ez, iris=s.get("iris", "#7a4a22"),
                       glow=s.get("iris_glow", "#c98a3c"), side=sx)
    materials.paint(dome, mat)
    dome.visible_shadow = False
    # the lash line: a soft dark arc along the upper edge, thicker toward the outer corner
    th = max(0.0034, ex * 0.085)
    a0, a1 = (2.0, 172.0) if sx > 0 else (178.0, 8.0)
    pts = []
    for i in range(9):
        a = math.radians(a0 + (a1 - a0) * i / 8)
        r = 0.95
        pts.append((ex * r * math.cos(a), -ex * EYE_DEPTH * 0.3 - th * 0.3, ez * r * math.sin(a)))
    lash = shapes.tube(n + "_lash", pts, [th * 1.05, th * 1.2, th * 0.55], parent=dome, segs=8, steps=18, flat=0.75)
    materials.paint(lash, ch.mats["line"])
    lash.visible_shadow = False
    # two or three short lashes at the outer corner, only where the cast file asks ("lashes": 2 or 3)
    extra_pts = []
    for j in range(int(s.get("lashes", 0))):
        a = math.radians((18 + 17 * j) if sx > 0 else (162 - 17 * j))
        base = Vector((ex * math.cos(a), -ex * EYE_DEPTH * 0.16, ez * math.sin(a)))
        d = Vector((math.cos(a) * 0.9 + 0.5 * sx, -0.25, math.sin(a) * 0.9 + 0.35)).normalized()
        extra_pts.append([base, base + d * ex * 0.2, base + d * ex * 0.34 + Vector((0, 0, ex * 0.05))])
    if extra_pts:
        extra = shapes.tube(n + "_lashes", extra_pts[0], [th * 0.6, th * 0.4, th * 0.12], parent=dome, segs=6, steps=8)
        for pp in extra_pts[1:]:
            e2 = shapes.tube(n + "_lashes", pp, [th * 0.6, th * 0.4, th * 0.12], parent=extra, segs=6, steps=8)
            materials.paint(e2, ch.mats["line"])
            e2.visible_shadow = False
            ch.parts.append(e2)
    else:
        extra = bpy.data.objects.new(n + "_lash_none", bpy.data.meshes.new(n + "_lash_none"))
        core.link(extra, dome)
    materials.paint(extra, ch.mats["line"])
    extra.visible_shadow = False
    return [dome, lash, extra]


def finish_character(ch):
    """Called by Character when the storybook look is on: swaps in the storybook eyes, hair, cheeks and mouth."""
    s, n, R = ch.s, ch.name, ch.R
    # eyes: remove the paint-box ovals, build domes on the same holders (order: own left, own right)
    old = ch.eyes["open"]
    holders = [old[0].parent, old[3].parent]
    for o in old:
        ch.parts.remove(o)
        bpy.data.objects.remove(o)
    ch.eyes["open"] = []
    ch.sb_eyes = []
    for holder, sx in zip(holders, (1, -1)):
        trio = _build_eye(ch, holder, sx)
        ch.eyes["open"] += trio
        ch.parts += trio
        ch.sb_eyes.append((trio[0], sx))
    # rosy cheeks are painted into the head's skin; the paint-box blush discs go
    pts = []
    for o in [o for o in ch.parts if o.name.startswith(n + "_blush")]:
        pts.append(tuple(o.location))
        ch.parts.remove(o)
        bpy.data.objects.remove(o)
    nose_p, _ = shapes.on_ellipsoid(R, 0, s["nose_pitch"])
    head_skin = make(n + "_headskin", s["skin"], kind="skin",
                     blush=dict(color=s.get("sb_blush", "#f2606a"), points=pts, radius=s["blush_r"] * 2.4,
                                amount=s.get("sb_blush_amount", 0.55 if s["height"] < 1.4 else 0.3)))
    ch.head.data.materials.clear()
    ch.head.data.materials.append(head_skin)
    # chubby cheeks: the lower half of the head is a little wider (a pear, not a ball)
    ck = s.get("sb_cheeks", 0.04)
    if ck:
        for v in ch.head.data.vertices:
            u = (v.co.z / R[2] + 0.30) / 0.36
            v.co.x *= 1.0 + ck * math.exp(-u * u)
        ch.head.data.update()
    ch.mats["headskin"] = head_skin
    # hair: the same balls, melted into soft clumps
    balls = getattr(ch, "hair_balls", None)
    if balls and not any(len(b) > 4 and tuple(b[4]) != (1, 1, 1) for b in balls):
        me = soft_cluster(n + "_hair", balls)
        me.materials.append(ch.mats["hair"])
        ch.hair.data = me
    # an open smile shows a soft band of upper teeth (one rounded shape, no gaps)
    mw = s["mouth_w"]
    from .characters import plate
    top = [(-mw * 0.86 + 1.72 * mw * i / 8, mw * 0.5 - 0.0005) for i in range(9)]
    bot = [(mw * 0.8 * math.cos(math.radians(a)), mw * 0.5 + mw * 0.3 * math.sin(math.radians(a))) for a in range(352, 187, -15)]
    teeth = plate(n + "_m_grin_teeth", top + bot, puff=0.004, parent=ch.mouth_holder)
    teeth.location = (0, -0.0012, 0)
    materials.paint(teeth, materials.flat(n + "_teeth", "#fff3e6"))
    ch.mouths["grin"].append(teeth)
    ch.parts.append(teeth)
    # the top is a garment, not paint: a soft hem where it ends over the trousers or shorts
    prof = s["torso"]
    wz = s["waist"]
    wr = next((r0 + (r1 - r0) * (wz - z0) / (z1 - z0) for (r0, z0), (r1, z1) in zip(prof, prof[1:]) if z0 <= wz <= z1), None)
    if wr:
        sxy = s.get("torso_xy", (1.0, 1.0))
        hem = shapes.ring(n + "_hem", wr * 1.02, 0.011, loc=(0, 0, wz + 0.004), parent=ch.hips, plane="XY", segs=36,
                          scale=(sxy[0], sxy[1]))
        materials.paint(hem, ch.mats["top"])
        ch.parts.append(hem)
    for o in ch.parts:      # small face parts never throw shadows on the face
        if any(k in o.name for k in ("_m_", "_brow", "_eyehappy", "_eyerest", "_nose")):
            o.visible_shadow = False
    look(ch, 0.0, 0.0)
    return ch


def look(ch, yaw=0.0, pitch=0.0, target=None):
    """Turn the eyes (not the head). yaw + = toward the character's own left, pitch + = up, in degrees from
    straight ahead; or give target=(x, y, z), a point in the scene. Returns (yaw, pitch) used."""
    if not getattr(ch, "sb_eyes", None):
        return (0.0, 0.0)
    s = ch.s
    if target is not None:
        bpy.context.view_layer.update()
        d = ch.head.matrix_world.inverted() @ Vector(target)
        yaw = math.degrees(math.atan2(d.x, -d.y))
        pitch = math.degrees(math.atan2(d.z, math.hypot(d.x, d.y)))
    yaw = max(-38.0, min(38.0, yaw))
    pitch = max(-28.0, min(28.0, pitch))
    ey, ep = s["eye_at"]
    ex = s["eye_r"]
    for dome, sx in ch.sb_eyes:
        gx = GAZE_K * ex * (yaw - ey * sx * 0.3) / 45.0
        gz = GAZE_K * ex * (pitch - ep * 0.5) / 45.0 + ex * 0.13
        lim = ex * (0.97 - IRIS)
        nt = dome.data.materials[0].node_tree
        nt.nodes["gaze_x"].outputs[0].default_value = max(-lim, min(lim, gx))
        nt.nodes["gaze_z"].outputs[0].default_value = max(-lim * 0.8, min(lim * 0.8, gz))
    ch.gaze = (yaw, pitch)
    return ch.gaze
