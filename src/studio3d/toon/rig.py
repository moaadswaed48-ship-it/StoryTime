"""StoryTime toon kit: bouncy motion. Squash and stretch, and drawing "on twos".

On twos: characters change 12 times a second (each drawing is held for two frames) while the camera moves on
all 24. Two ways to get it:
  1. animate_on_twos(scene, fn): fn(drawing_frame) poses the characters in code; it is called with the held
     frame (1, 1, 3, 3, 5, 5, ...) whenever the frame changes. Use this for Character.set_pose / set_face.
  2. hold_on_twos(objects, start, end): turns ordinary keyframes on objects into stepped ones.
Never pass a camera to either.
"""
import math

import bpy

from .camera import _fcurves

_HANDLERS = []


def held_frame(frame, start=1, step=2):
    """The drawing a frame shows: 1,1,3,3,5,5,... for step 2."""
    return start + ((frame - start) // step) * step


def animate_on_twos(scene, fn, start=1, step=2):
    """Call fn(drawing_frame) before each frame is drawn. Returns the handler (for clear_handlers)."""
    def handler(sc, *args):
        fn(held_frame(sc.frame_current, start, step))
    bpy.app.handlers.frame_change_pre.append(handler)
    _HANDLERS.append(handler)
    return handler


def clear_handlers():
    for h in _HANDLERS:
        if h in bpy.app.handlers.frame_change_pre:
            bpy.app.handlers.frame_change_pre.remove(h)
    _HANDLERS.clear()


def hold_on_twos(objects, start, end, step=2):
    """Re-key the objects' existing animation so every value is held for `step` frames."""
    n = 0
    for o in objects:
        if o.type == "CAMERA":
            continue
        for fc in _fcurves(o):
            vals = [(f, fc.evaluate(f)) for f in range(start, end + 1, step)]
            while len(fc.keyframe_points):
                fc.keyframe_points.remove(fc.keyframe_points[0], fast=True)
            fc.keyframe_points.add(len(vals))
            for kp, (f, v) in zip(fc.keyframe_points, vals):
                kp.co = (f, v)
                kp.interpolation = "CONSTANT"
            fc.update()
            n += 1
    return n


# ------------------------------------------------------------------ squash and stretch
def squash_scale(amount):
    """amount > 1 stretches (taller and thinner), < 1 squashes (shorter and fatter); volume stays the same."""
    amount = max(0.4, min(1.8, amount))
    side = 1.0 / math.sqrt(amount)
    return (side, side, amount)


def squash(obj, amount, frame=None):
    """Squash or stretch an object from its origin (put the origin at the feet or the base)."""
    obj.scale = squash_scale(amount)
    if frame is not None:
        obj.keyframe_insert("scale", frame=frame)


def bounce_curve(t, height=1.0, squash_amount=0.28):
    """One hop, t from 0 to 1. Returns (z, stretch): crouch, spring up stretched, land squashed, settle.
    The same curve works for a jump, a head bob, a flower popping up or a ball."""
    if t <= 0 or t >= 1:
        return 0.0, 1.0
    if t < 0.15:                              # anticipation: sink and squash
        u = t / 0.15
        return 0.0, 1.0 - squash_amount * math.sin(u * math.pi / 2)
    if t < 0.70:                              # in the air: stretched on the way up and down, round at the top
        u = (t - 0.15) / 0.55
        z = height * 4 * u * (1 - u)
        return z, 1.0 + squash_amount * 0.9 * abs(math.cos(u * math.pi))
    if t < 0.82:                              # landing: squash
        u = (t - 0.70) / 0.12
        return 0.0, 1.0 - squash_amount * math.sin(u * math.pi)
    u = (t - 0.82) / 0.18                     # settle: one small overshoot
    return 0.0, 1.0 + squash_amount * 0.35 * math.sin(u * math.pi) * (1 - u)


def key_bounce(obj, start, frames=14, height=0.25, squash_amount=0.28, base_z=None):
    """Key one hop on an object, already on twos. Returns the last frame."""
    z0 = obj.location.z if base_z is None else base_z
    for f in range(start, start + frames + 1, 2):
        t = (f - start) / frames
        z, st = bounce_curve(t, height, squash_amount)
        obj.location.z = z0 + z
        obj.scale = squash_scale(st)
        obj.keyframe_insert("location", index=2, frame=f)
        obj.keyframe_insert("scale", frame=f)
    hold_on_twos([obj], start, start + frames)
    return start + frames


def overshoot(t, amount=0.12):
    """Ease for a pose change, t 0-1: goes a little past the target and comes back (snappy, toy-like)."""
    if t <= 0:
        return 0.0
    if t >= 1:
        return 1.0
    return 1 - math.cos(t * math.pi * 0.5) ** 2 + amount * math.sin(t * math.pi) * (1 - t) * 2
