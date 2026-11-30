"""StoryTime toon kit: bold clean outlines by the "inverted shell" method.

Each object gets a slightly larger copy of itself (a Solidify modifier) painted with ink that is see-through
from the front. Only the far side of the shell shows, as a line round the form. It is drawn in the same
pass as the picture, so it costs almost nothing, blurs correctly with the lens and never flickers.
(Freestyle was tried on this machine: it needs a second line pass and a view map per picture; the shell is
both faster and steadier here.)
"""
import bpy

from . import materials

MOD = "toon_outline"

# line weights in pixels at 1280 wide, by role
WEIGHT = {"body": 4.2, "prop": 3.6, "detail": 2.6, "set": 3.2, "far": 2.2}


def add(obj, width=0.008, role="body"):
    """Outline one mesh object. width is in metres until fit() is called."""
    if obj.type != "MESH":
        return obj
    if MOD in obj.modifiers:
        obj.modifiers.remove(obj.modifiers[MOD])
    if len(obj.data.materials) < 2:
        obj.data.materials.append(materials.ink())
    md = obj.modifiers.new(MOD, "SOLIDIFY")
    md.thickness = width
    md.offset = 1.0
    md.use_flip_normals = True
    md.use_rim = False
    md.material_offset = 1
    md.use_quality_normals = True
    obj["toon_role"] = role
    return obj


def remove(obj):
    if MOD in obj.modifiers:
        obj.modifiers.remove(obj.modifiers[MOD])


def fit(scene, camera=None, scale=1.0, objects=None):
    """Set every outline so it is the same number of pixels wide whatever the distance to the camera.
    Call once per shot (or per drawing in a shot where the camera travels a long way)."""
    cam = camera or scene.camera
    bpy.context.view_layer.update()
    cpos = cam.matrix_world.translation
    px_m = cam.data.sensor_width / (cam.data.lens * scene.render.resolution_x)   # metres per pixel at 1 m
    px_m *= scene.render.resolution_x / 1280.0                                    # weights are given at 1280 wide
    for o in (objects or scene.objects):
        if o.type != "MESH" or MOD not in o.modifiers:
            continue
        d = max((o.matrix_world.translation - cpos).length, 0.05)
        w = WEIGHT.get(o.get("toon_role", "body"), 2.5) * scale
        s = o.matrix_world.to_scale()
        avg = (abs(s.x) + abs(s.y) + abs(s.z)) / 3.0 or 1.0
        o.modifiers[MOD].thickness = w * px_m * d / avg
