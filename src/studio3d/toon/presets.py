"""StoryTime toon kit: sky, light and ground presets for morning, golden evening and night.

apply(scene, "morning", variant) builds the sky, the sun (or moon) and fills the shared ToonEnv colours.
Colours are written as they should appear on screen.
"""
import math

import bpy
from mathutils import Vector

from . import core, materials
from .core import lin

TIMES = {
    "morning": dict(
        sky=("#1f8fee", "#63c2f7", "#d3f3ff"),      # top, middle, horizon
        sun_elev=30, sun_turn=-30,                   # degrees up; turn: 0 = from behind the camera, - = from the left
        light="#ffffff", shade="#a79fe6",            # sunlight colour; what shadow does to a white surface
        rim="#fff3c4", rim_dir=(0.55, 0.6, 0.55), rim_amount=0.35,
        haze="#bfe9ff", haze_range=(9.0, 90.0, 0.55),
        ink="#2a1838", stars=0.0, glow="#fff6cf",
        ground=dict(grass="#4fcf52", grass_mark="#2fae4b", path="#ffc56b", path_mark="#f2a44c",
                    hill=("#34b862", "#5fd35a", "#a5e85a"), far="#7fd9a8"),
        sky_light=0.32, sun_power=3.7,
    ),
    "golden": dict(
        sky=("#3f7fe0", "#ffb46a", "#ffe08a"),
        sun_elev=14, sun_turn=-62,
        light="#ffd08a", shade="#8a4f9a",
        rim="#ffb04a", rim_dir=(-0.75, 0.55, 0.3), rim_amount=0.6,
        haze="#ffc98a", haze_range=(7.0, 70.0, 0.65),
        ink="#3a1430", stars=0.0, glow="#fff0b0",
        ground=dict(grass="#4fcf52", grass_mark="#2fae4b", path="#ffc56b", path_mark="#f2a44c",
                    hill=("#34b862", "#5fd35a", "#a5e85a"), far="#7fd9a8"),
        sky_light=0.45, sun_power=2.6,
    ),
    "night": dict(
        sky=("#0b1550", "#1f3a9a", "#4a6fd0"),
        sun_elev=48, sun_turn=35,
        light="#9fc2ff", shade="#2a3aa0",
        rim="#bfe0ff", rim_dir=(0.5, 0.6, 0.6), rim_amount=0.45,
        haze="#2b4bb0", haze_range=(7.0, 60.0, 0.6),
        ink="#0c0a2e", stars=1.0, glow="#dfeaff",
        ground=dict(grass="#4fcf52", grass_mark="#2fae4b", path="#ffc56b", path_mark="#f2a44c",
                    hill=("#34b862", "#5fd35a", "#a5e85a"), far="#7fd9a8"),
        sky_light=0.5, sun_power=1.1,
    ),
}


def _srgb(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]


def sun_direction(elev, turn):
    """Unit vector pointing from the scene toward the sun."""
    e, t = math.radians(elev), math.radians(turn)
    return Vector((math.sin(t) * math.cos(e), -math.cos(t) * math.cos(e), math.sin(e)))


def _world(scene, p, variant, sun_dir):
    w = bpy.data.worlds.new("toon_sky")
    w.use_nodes = True
    scene.world = w
    nt = w.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nrm = nt.nodes.new("ShaderNodeVectorMath")
    nrm.operation = "NORMALIZE"
    nt.links.new(tc.outputs["Generated"], nrm.inputs[0])
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(nrm.outputs[0], sep.inputs[0])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    cr = ramp.color_ramp
    cr.interpolation = "EASE"
    cr.elements[0].position = 0.0
    cr.elements[0].color = lin(p["sky"][2])
    cr.elements[1].position = 0.55
    cr.elements[1].color = lin(p["sky"][0])
    mid = cr.elements.new(0.16)
    mid.color = lin(p["sky"][1])
    nt.links.new(sep.outputs["Z"], ramp.inputs[0])
    col = ramp.outputs[0]
    # a soft glow round the sun or moon
    dot = nt.nodes.new("ShaderNodeVectorMath")
    dot.operation = "DOT_PRODUCT"
    nt.links.new(nrm.outputs[0], dot.inputs[0])
    dot.inputs[1].default_value = sun_dir
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.clamp = True
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value = 0.86
    mr.inputs["From Max"].default_value = 1.0
    mr.inputs["To Max"].default_value = 0.55
    nt.links.new(dot.outputs["Value"], mr.inputs["Value"])
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    nt.links.new(mr.outputs[0], [s for s in mx.inputs if s.name == "Factor" and s.type == "VALUE"][0])
    nt.links.new(col, [s for s in mx.inputs if s.name == "A" and s.type == "RGBA"][0])
    [s for s in mx.inputs if s.name == "B" and s.type == "RGBA"][0].default_value = lin(p["glow"])
    col = [o for o in mx.outputs if o.type == "RGBA"][0]
    if p["stars"] > 0:
        vor = nt.nodes.new("ShaderNodeTexVoronoi")
        vor.inputs["Scale"].default_value = 70.0
        nt.links.new(nrm.outputs[0], vor.inputs["Vector"])
        st = nt.nodes.new("ShaderNodeMapRange")
        st.clamp = True
        st.inputs["From Min"].default_value = 0.035
        st.inputs["From Max"].default_value = 0.06
        st.inputs["To Min"].default_value = 1.0
        st.inputs["To Max"].default_value = 0.0
        nt.links.new(vor.outputs["Distance"], st.inputs["Value"])
        up = nt.nodes.new("ShaderNodeMapRange")
        up.clamp = True
        up.inputs["From Min"].default_value = 0.05
        up.inputs["From Max"].default_value = 0.2
        nt.links.new(sep.outputs["Z"], up.inputs["Value"])
        ml = nt.nodes.new("ShaderNodeMath")
        ml.operation = "MULTIPLY"
        nt.links.new(st.outputs[0], ml.inputs[0])
        nt.links.new(up.outputs[0], ml.inputs[1])
        m2 = nt.nodes.new("ShaderNodeMix")
        m2.data_type = "RGBA"
        nt.links.new(ml.outputs[0], [s for s in m2.inputs if s.name == "Factor" and s.type == "VALUE"][0])
        nt.links.new(col, [s for s in m2.inputs if s.name == "A" and s.type == "RGBA"][0])
        [s for s in m2.inputs if s.name == "B" and s.type == "RGBA"][0].default_value = lin("#fff7d6")
        col = [o for o in m2.outputs if o.type == "RGBA"][0]
    nt.links.new(col, bg.inputs["Color"])
    # the camera sees the sky at full strength; as a light it is dimmer (clay and plastic) or off (cel)
    lp = nt.nodes.new("ShaderNodeLightPath")
    mrs = nt.nodes.new("ShaderNodeMapRange")
    mrs.inputs["To Min"].default_value = p["sky_light"]
    mrs.inputs["To Max"].default_value = 1.0
    nt.links.new(lp.outputs["Is Camera Ray"], mrs.inputs["Value"])
    nt.links.new(mrs.outputs[0], bg.inputs["Strength"])
    nt.links.new(bg.outputs[0], out.inputs["Surface"])
    lit = variant != "cel"
    w.cycles_visibility.diffuse = lit
    w.cycles_visibility.glossy = lit
    return w


def apply(scene, time="morning", variant=None):
    """Sky + sun + shared colours for one time of day. Returns {'sun': object, 'preset': dict, ...}."""
    variant = variant or materials.STATE["variant"]
    if variant == "storybook":      # its own rigs: "afternoon" (default), "morning", "golden", "night"
        from . import storybook
        return storybook.light(scene, time)
    p = TIMES[time]
    for o in [o for o in scene.objects if o.get("toon_light")]:
        bpy.data.objects.remove(o)
    sdir = sun_direction(p["sun_elev"], p["sun_turn"])
    _world(scene, p, variant, sdir)

    light, shade = _srgb(p["light"]), _srgb(p["shade"])
    L = [core.srgb_to_linear(c) for c in light]
    S = [core.srgb_to_linear(c) for c in shade]
    S = [min(s, l * 0.95) for s, l in zip(S, L)]
    # cel: shadow = colour x Shade; lit = colour x Light. The toon band adds colour x Lift under a sun whose
    # colour is (Light - Shade) / Lift, so any extra lamp (a window, a lantern) also lights in true colour.
    lift = [1 - s for s in S]
    sun_col = [max((l - s) / g, 0.0) for l, s, g in zip(L, S, lift)]
    ng = materials.env_group()
    ng.nodes["Shade"].outputs[0].default_value = (*S, 1)
    ng.nodes["Lift"].outputs[0].default_value = (*lift, 1)
    rim = [core.srgb_to_linear(c) * p["rim_amount"] for c in _srgb(p["rim"])]
    ng.nodes["Rim"].outputs[0].default_value = (*rim, 1)
    materials.set_env(rim_dir=p["rim_dir"], haze=p["haze"], haze_range=p["haze_range"], ink=p["ink"])

    sd = bpy.data.lights.new("toon_sun", "SUN")
    so = bpy.data.objects.new("toon_sun", sd)
    so["toon_light"] = True
    scene.collection.objects.link(so)
    so.rotation_mode = "QUATERNION"
    so.rotation_quaternion = sdir.to_track_quat("Z", "Y")     # a sun shines along its own -Z
    result = {"sun": so, "preset": p, "sun_dir": sdir, "time": time}
    if variant == "cel":
        sd.color = sun_col
        sd.energy = materials.sun_strength_for_toon()
        sd.angle = math.radians(1.5)          # crisp shadow edges
    else:
        sd.color = L
        sd.energy = p["sun_power"]
        sd.angle = math.radians(6.0 if variant == "clay" else 2.5)
        # a weak back light so forms separate from the background
        rd = bpy.data.lights.new("toon_rim", "SUN")
        ro = bpy.data.objects.new("toon_rim", rd)
        ro["toon_light"] = True
        scene.collection.objects.link(ro)
        rv = Vector(p["rim_dir"]).normalized()
        ro.rotation_mode = "QUATERNION"
        ro.rotation_quaternion = rv.to_track_quat("Z", "Y")
        rd.color = [core.srgb_to_linear(c) for c in _srgb(p["rim"])]
        rd.energy = 1.4 * p["rim_amount"] / 0.35 * (0.6 if variant == "clay" else 1.0)
        rd.angle = math.radians(8)
        rd.use_shadow = False
        result["rim"] = ro
    return result


def ground_colours(time="morning"):
    if materials.STATE["variant"] == "storybook":
        from . import storybook
        return storybook.ground_colours(time)
    return TIMES[time]["ground"]


def studio(scene, backdrop="#f7ecd9", variant=None, sun_elev=38, sun_turn=-28, shade="#b4abea"):
    """A plain paper-coloured stage for model sheets: flat backdrop, one soft key from front left.
    Add a big floor painted with the same colour and it disappears except for the contact shadows."""
    variant = variant or materials.STATE["variant"]
    if variant == "storybook":
        from . import storybook
        return storybook.studio(scene, backdrop)
    res = apply(scene, "morning", variant)
    w = scene.world
    nt = w.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = lin(backdrop)
    nt.links.new(bg.outputs[0], out.inputs["Surface"])
    sdir = sun_direction(sun_elev, sun_turn)
    res["sun"].rotation_quaternion = sdir.to_track_quat("Z", "Y")
    S = [core.srgb_to_linear(c) for c in _srgb(shade)]
    ng = materials.env_group()
    ng.nodes["Shade"].outputs[0].default_value = (*S, 1)
    ng.nodes["Lift"].outputs[0].default_value = (*[1 - s for s in S], 1)
    if variant == "cel":
        res["sun"].data.color = (1, 1, 1)
    materials.set_env(haze_range=(500.0, 1000.0, 0.0))
    return res
