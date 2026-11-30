"""StoryTime toon kit: the camera. It is the one thing that moves on every frame (24 a second), while the
characters hold each drawing for two frames. Shallow focus and slow focus pulls give the depth the owner liked.
"""
import math

import bpy
from mathutils import Vector

from . import core

# lens rules (see STYLE-TOON.md): name -> (focal length mm, f-stop)
SHOTS = {
    "wide": (32.0, 2.8),      # the place and whole figures: sharp from 5 m to the horizon, soft close to the lens
    "medium": (50.0, 3.2),    # two figures or one figure knee-up; background soft
    "close": (85.0, 2.2),     # a face or a small thing; background melts to colour
    "macro": (100.0, 2.8),    # a ladybird on a leaf
}


def make(scene, name="cam", kind="medium", pos=(0, -4, 1), look_at=(0, 0, 1), focus=None, roll=0.0):
    """A camera at eye level of the subject. focus: a point, an object, or None (= look_at)."""
    cd = bpy.data.cameras.new(name)
    co = bpy.data.objects.new(name, cd)
    scene.collection.objects.link(co)
    cd.lens, f = SHOTS[kind]
    cd.sensor_width = 36.0
    cd.clip_start, cd.clip_end = 0.05, 600.0
    cd.dof.use_dof = True
    cd.dof.aperture_fstop = f
    cd.dof.aperture_blades = 0
    co.location = pos
    aim(co, look_at, roll)
    set_focus(co, focus if focus is not None else look_at)
    scene.camera = co
    return co


def make_ortho(scene, name="sheet_cam", pos=(0, -10, 1), look_at=(0, 0, 1), width=2.0):
    """A flat, no-perspective camera for model sheets. width: metres across the picture."""
    cd = bpy.data.cameras.new(name)
    co = bpy.data.objects.new(name, cd)
    scene.collection.objects.link(co)
    cd.type = "ORTHO"
    cd.ortho_scale = width
    cd.clip_start, cd.clip_end = 0.05, 600.0
    cd.dof.use_dof = False
    co.location = pos
    aim(co, look_at)
    scene.camera = co
    return co


def aim(cam, look_at, roll=0.0):
    d = Vector(look_at) - cam.location
    cam.rotation_mode = "QUATERNION"
    q = d.to_track_quat("-Z", "Y")
    if roll:
        from mathutils import Quaternion
        q = q @ Quaternion((0, 0, 1), math.radians(roll))
    cam.rotation_quaternion = q


def _point(target):
    if hasattr(target, "matrix_world"):
        bpy.context.view_layer.update()
        return target.matrix_world.translation.copy()
    return Vector(target)


def focus_distance(cam, target):
    """Distance along the lens axis (what the focus ring needs), not the straight-line distance."""
    bpy.context.view_layer.update()
    axis = cam.matrix_world.to_quaternion() @ Vector((0, 0, -1))
    return max((_point(target) - cam.matrix_world.translation).dot(axis), 0.05)


def set_focus(cam, target, frame=None):
    cam.data.dof.focus_distance = focus_distance(cam, target)
    if frame is not None:
        cam.data.dof.keyframe_insert("focus_distance", frame=frame)


def focus_on(cam, target, depth=0.35, blur_px=1.6, res_x=1280, min_fstop=1.8, frame=None):
    """Focus on a subject and open the lens only as far as keeps the whole subject (depth metres, front to
    back) crisp, so its outline stays clean. Everything further away still melts. Returns the f-stop used."""
    s = focus_distance(cam, target)
    f = cam.data.lens / 1000.0
    c = blur_px * (cam.data.sensor_width / 1000.0) / res_x          # allowed blur on the sensor
    n = f * f * (depth / 2) / (max(s - f, 0.01) * c * (s + depth / 2))
    n = max(min_fstop, min(n, 16.0))
    cam.data.dof.focus_distance = s
    cam.data.dof.aperture_fstop = n
    if frame is not None:
        cam.data.dof.keyframe_insert("focus_distance", frame=frame)
        cam.data.dof.keyframe_insert("aperture_fstop", frame=frame)
    return n


def focus_pull(cam, keys, ease="SINE"):
    """keys: [(frame, point or object), ...]. The focus eases from one to the next, on every frame.
    A pull should take 12 to 36 frames; faster reads as a mistake, slower is not noticed."""
    scene = bpy.context.scene
    for frame, target in keys:
        scene.frame_set(frame)          # measure from where the camera is on that frame
        set_focus(cam, target, frame)
    for fc in _fcurves(cam.data):
        if fc.data_path == "dof.focus_distance":
            for k in fc.keyframe_points:
                k.interpolation = ease
                k.easing = "EASE_IN_OUT"


def move(cam, keys, look_at=None, ease="SINE"):
    """keys: [(frame, (x, y, z)), ...]. Keeps looking at look_at (a point or an object) if given.
    The camera is keyed on every frame it needs: it never moves on twos."""
    scene = bpy.context.scene
    f0, f1 = keys[0][0], keys[-1][0]
    for f in range(f0, f1 + 1):
        # find the segment and ease inside it
        for (fa, pa), (fb, pb) in zip(keys, keys[1:]):
            if fa <= f <= fb:
                t = (f - fa) / max(fb - fa, 1)
                t = 0.5 - 0.5 * math.cos(math.pi * t)
                cam.location = Vector(pa).lerp(Vector(pb), t)
                break
        if look_at is not None:
            scene.frame_set(f)
            aim(cam, _point(look_at))
            cam.keyframe_insert("rotation_quaternion", frame=f)
        cam.keyframe_insert("location", frame=f)


def _fcurves(idblock):
    """Blender 5 keeps curves in layered actions; this finds them for one datablock."""
    ad = idblock.animation_data
    if not ad or not ad.action:
        return []
    from bpy_extras import anim_utils
    cb = anim_utils.action_get_channelbag_for_slot(ad.action, ad.action_slot)
    return list(cb.fcurves) if cb else []
