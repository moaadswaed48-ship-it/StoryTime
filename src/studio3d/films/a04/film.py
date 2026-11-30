"""A04 "Slow, Slow, Together": the scene code of the film. One function per shot builds everything that shot needs
in an empty Blender file and poses it on drawings (twos); the camera moves on every frame.

Timing comes only from docs/film/a04/cues.json (key actions and the walks, "moves"). Shot frames from shots.json.

    B=/home/user/tools/blender-5.2.5-linux-x64/blender
    nice -n 5 $B -b --factory-startup --python-exit-code 1 --python src/studio3d/films/a04/film.py -- \
        --out OUT --frames gate --shots S1 [--quality preview --res 640x360]

Environment: A04_LOOK (default "cel") picks the toon kit's look; A04_SAMPLES overrides the sample count.
"""
import json
import math
import os
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", ".."))

import harness  # noqa: E402
import land  # noqa: E402
import world  # noqa: E402
from toon import acting, camera, characters, core, gait, materials, outline, props, rig, shapes  # noqa: E402

REPO = harness.REPO
with open(os.path.join(REPO, "docs", "film", "a04", "cues.json")) as _f:
    CUES = json.load(_f)
ACT = {a["id"]: a["frame"] for a in CUES["actions"]}
LOOK = os.environ.get("A04_LOOK", "storybook")
TIME = os.environ.get("A04_TIME", "afternoon" if LOOK == "storybook" else "morning")
# The film's one light key: the storybook "afternoon" sun (colour, height, softness, fill), turned ONCE for the whole
# film so it comes from up the hill (+X) and a little toward the camera side (-Y). Walkers climb toward it, so their
# faces are lit in every side view; it never moves between cuts.
SUN_TURN = 60.0
if LOOK == "storybook":
    from toon import storybook as _sb
    _sb.TIMES[TIME] = dict(_sb.TIMES[TIME], sun_turn=SUN_TURN)
G = world.G
H = land.H
K = gait.keyed
R = gait.ramp


def move(shot, who):
    for m in CUES["moves"]:
        if m["shot"] == shot and m["who"] == who:
            return m
    raise KeyError((shot, who))


def travel(m):
    return gait.Travel(m["start"], m["stop"], m["speed"], m["ease_in"], m["ease_out"])


def along(m, tr, f):
    d = tr.dist(f)
    h = math.radians(m["heading"])
    return (m["at"][0] + math.sin(h) * d, m["at"][1] - math.cos(h) * d)


# ------------------------------------------------------------------ shot scaffolding
class Shot:
    def __init__(self, ctx, focus, keepout=(), field=None, who=("sami", "grandpa"), density=1.0, rocks=True,
                 crest=False):
        self.ctx = ctx
        sc = self.sc = bpy.context.scene
        materials.set_variant(LOOK)
        self.w = world.build(sc, focus, TIME, LOOK, keepout=keepout, field=field, density=density, rocks=rocks,
                             crest=crest)
        self.sway_amount = lambda f: 0.8
        self.a = {}
        if "sami" in who:
            self.a["sami"] = acting.Actor(characters.Character(characters.SAMI), ground=G, seed=3)
        if "grandpa" in who:
            self.a["grandpa"] = acting.Actor(characters.Character(characters.GRANDPA), ground=G, seed=7)
        self.cam = None
        self.moving_cam = False
        self.line_scale = 1.0

    @property
    def sami(self):
        return self.a["sami"]

    @property
    def gp(self):
        return self.a["grandpa"]

    def camera(self, kind, lens, pos, look, focus=None, depth=0.5, fstop=None):
        cam = camera.make(self.sc, "cam", kind, pos=pos, look_at=look)
        cam.data.lens = lens
        if fstop:
            camera.set_focus(cam, focus or look)
            cam.data.dof.aperture_fstop = fstop
        else:
            camera.focus_on(cam, focus or look, depth=depth)
        self.cam = cam
        return cam

    def key_camera(self, frames, fn, every=1):
        """fn(f) -> (pos, look, focus_point or None). Keyed on every frame (or every `every`)."""
        cam = self.cam
        self.moving_cam = True
        for f in frames:
            if every > 1 and (f - frames[0]) % every:
                continue
            pos, look, foc = fn(f)
            cam.location = pos
            camera.aim(cam, look)
            cam.keyframe_insert("location", frame=f)
            cam.keyframe_insert("rotation_quaternion", frame=f)
            if foc is not None:
                bpy.context.view_layer.update()
                camera.set_focus(cam, foc, frame=f)
        if every > 1:
            from toon.camera import _fcurves
            for fc in _fcurves(cam) + _fcurves(cam.data):
                for k in fc.keyframe_points:
                    k.interpolation = "CONSTANT"

    def soft_front(self, spots):
        """Big soft flowers by the lens (storybook look only): [(x, y, metres, '#hex', size)], x and y from -1 to 1."""
        if LOOK != "storybook":
            return
        from toon import storybook_world as W
        bpy.context.view_layer.update()
        cam = self.cam
        fwd = cam.matrix_world.to_quaternion() @ Vector((0, 0, -1))
        p = cam.matrix_world.translation + fwd * 0.8
        W.foreground(self.sc, cam, spots, seed=3, ground_z=G(p.x, p.y) - 0.02)

    def finish(self, draw, line_scale=1.0, copy_twos=True):
        ctx, sc = self.ctx, self.sc
        self.line_scale = line_scale
        samples = os.environ.get("A04_SAMPLES")
        core.setup_render(sc, LOOK, res=ctx.res, samples=int(samples) if samples else (2 if ctx.quality == "preview"
                                                                                        else None))
        start = ctx.render_first

        def on_draw(f):
            draw(f)
            self.w["sway"].pose(f, self.sway_amount(f))

        rig.animate_on_twos(sc, on_draw, start=start)

        def per_frame(scene, *args):
            outline.fit(scene, self.cam, scale=self.line_scale)
        bpy.app.handlers.frame_change_post.append(per_frame)
        # outlines of instanced flowers: one width for the distance the shot looks at
        bpy.context.view_layer.update()
        d = max(1.0, self.cam.data.dof.focus_distance)
        px_m = self.cam.data.sensor_width / (self.cam.data.lens * 1280.0)
        for coll in world._TEMPLATES.values():
            for o in coll.objects:
                if o.type == "MESH" and outline.MOD in o.modifiers:
                    o.modifiers[outline.MOD].thickness = outline.WEIGHT["detail"] * px_m * d * line_scale
        sc.frame_set(start)
        ctx.copy_twos = copy_twos


# ------------------------------------------------------------------ acting helpers
def head_toward(actor, target, extra=(0, 0, 0)):
    """(yaw, pitch, tilt) that turns an actor's head toward a world point."""
    c = actor.c
    hz = c.s["neck_z"] + c.s["head_up"]
    lx, ly, lz = actor.local(target)
    lz -= hz
    yaw = math.degrees(math.atan2(lx, -ly))
    pitch = math.degrees(math.atan2(lz, math.hypot(lx, ly)))
    return (max(-75, min(75, yaw)) + extra[0], max(-35, min(40, pitch)) + extra[1], extra[2])


def head_pos(actor):
    c = actor.c
    return actor.world((0, -0.02, c.s["neck_z"] + c.s["head_up"]))


def stand(actor, **kw):
    """A standing pose; for Grandpa the stick stands planted beside his left foot."""
    p = dict(hip=(0, 0, 0), l_foot=None, r_foot=None, l_hand=None, r_hand=None, l_point=False,
             r_point=False, lean=actor.c.s.get("lean", 0.0), head=(0, 0, 0), squash=1.0)
    if actor.c.stick is not None:
        p.update(stick=(0.30, -0.24, 0.0), l_hand=(0.29, -0.15, 0.97), l_bend=(0.5, 0.4, -0.6))
    ft = actor.c.s
    p["l_foot"] = (ft["stance"], 0.0, ft["ankle_z"])
    p["r_foot"] = (-ft["stance"], 0.0, ft["ankle_z"])
    p.update(kw)
    return p


def held_pair(gp, sami, swing=0.0):
    """The world point where Grandpa's right hand and Sami's left hand meet, between them at Sami's reach."""
    g = gp.world((-0.185, 0.0, 0.0))
    s = sami.world((0.112, 0.0, 0.0))
    x = (g[0] + s[0]) / 2
    y = (g[1] + s[1]) / 2
    z = G(x, y) + 0.705
    h = math.radians(gp.heading)
    return (x + math.sin(h) * swing, y - math.cos(h) * swing, z)


def walk_pair(S, f, mg, ms, tg, ts, gp_over=None, s_over=None):
    """Both walk hand in hand: Grandpa's long slow steps, Sami's little quick ones."""
    gp, sami = S.gp, S.sami
    # place both first (their roots), then the joined hands between them
    ig = gp.walk(gait.ELDER_STICK, tg, f, mg["at"], mg["heading"], overrides=dict(lean=9.0, **(gp_over or {})))
    is_ = sami.walk(gait.TODDLER_WALK, ts, f, ms["at"], ms["heading"], overrides=dict(roll=0.0, **(s_over or {})))
    k = ig["speed_frac"]
    J = held_pair(gp, sami, swing=0.025 * math.sin(2 * math.pi * ig["phase"]) * k)
    gp.walk(gait.ELDER_STICK, tg, f, mg["at"], mg["heading"],
            overrides=dict(lean=9.0, hip=(0, 0, -0.03), r_hand_w=J, r_bend=(-1, 0.3, 0.2), **(gp_over or {})))
    sami.walk(gait.TODDLER_WALK, ts, f, ms["at"], ms["heading"],
              overrides=dict(roll=0.0, l_hand_w=J, l_bend=(1, 0.2, -0.3), **(s_over or {})))
    return J


# ------------------------------------------------------------------ the shots
def S1(ctx):
    mg, ms = move("S1", "grandpa"), move("S1", "sami")
    tg, ts = travel(mg), travel(ms)
    S = Shot(ctx, (-9, 4), keepout=[(-8.3, -6.0, 2.6)], crest=True)
    arrive = ACT["arrive"]

    def draw(f):
        gp, sami = S.gp, S.sami
        gp.walk(gait.ELDER_STICK, tg, f, mg["at"], mg["heading"])
        sami.walk(gait.TODDLER_WALK, ts, f, ms["at"], ms["heading"])
        if f > arrive:
            t = R(f, arrive + 2, arrive + 20, gait.smoother)
            for a, m, tr, h1 in ((gp, mg, tg, 74), (sami, ms, ts, 52)):
                x, y = along(m, tr, f)
                a.place(x, y, gait.lerp(90, h1, t))
            gp.pose(**stand(gp, lean=7, head=(gait.lerp(0, -18, t), gait.lerp(-4, -10, t), 0)))
            sami.pose(**stand(sami, head=head_toward(sami, head_pos(gp)) if t > 0.4 else (0, 0, 0)))
        gp.face(f, mouth="smile")
        sami.face(f, mouth="smile", brows=0.2, look=head_pos(gp) if f > arrive + 8 else None)

    S.camera("wide", 30, (-8.3, -6.0, 0.72), (-0.42, 0.16, 1.45), fstop=2.8, focus=(-3.5, -0.3, 0.9))
    S.soft_front([(-0.9, -0.8, 0.6, "#f0609c", 0.05), (-0.66, -0.96, 0.48, "#f8c62e", 0.045), (-1.03, -0.5, 0.8, "#8e6fe0", 0.055), (0.93, -0.86, 0.55, "#f6862c", 0.05), (1.04, -0.58, 0.8, "#fbf4ea", 0.055)])
    S.finish(draw, 0.9)


def S2(ctx):
    S = Shot(ctx, (-8, 3), keepout=[(-0.75, -3.35, 1.0)], crest=True)
    gp, sami = S.gp, S.sami
    gx, gy = move("S1", "grandpa")["_ends_at"]
    sx, sy = move("S1", "sami")["_ends_at"]
    f0 = ctx.first
    pt, look = ACT["point"], ACT["sami_looks"]
    top = (62.0, 2.0, 11.5)

    def draw(f):
        gp.place(gx, gy, 74)
        sami.place(sx, sy, 52)
        # Grandpa: the arm rises (anticipation: a small dip first) and points up the hill; he looks along it
        t = R(f, f0 + 10, pt, gait.ease_out_back)
        sh = gp.world((-0.185, 0.0, 1.345))
        dv = Vector(top) - Vector(sh)
        dv.normalize()
        tip = Vector(sh) + dv * (gp.c.s["arm_len"] * 1.02)
        rest = gp.world((-0.245, -0.02, 0.82))
        hand = Vector(rest).lerp(tip, t)
        breath = 0.006 * gait.breathe(f)
        hd = head_toward(gp, top) if t > 0.3 else (-18, -10, 0)
        hd = gait.lerp((-18, -10, 0), hd, R(f, f0 + 16, pt + 6))
        gp.pose(**stand(gp, lean=6, hip=(0, 0, breath), head=hd, r_hand_w=tuple(hand), r_bend=(-0.4, 0.2, -1.0),
                        r_point=t > 0.6))
        gp.face(f, mouth="smile", brows=0.3 if t > 0.5 else 0.1, look=top if t > 0.3 else None)
        # Sami: looks up at Grandpa, then (after the line) slowly turns to look where he points
        u = R(f, look - 34, look, gait.smoother)
        hd_s = gait.lerp(head_toward(sami, head_pos(gp)), head_toward(sami, top), u)
        sami.pose(**stand(sami, lean=gait.lerp(0, -5, u), head=hd_s, hip=(0, 0, 0.004 * gait.breathe(f, 2.6))))
        if f >= look - 10:
            sami.face(f, mouth="o", brows=0.9, wide=1.07, look=top)
        else:
            sami.face(f, mouth="smile", brows=0.3, look=head_pos(gp) if u < 0.4 else top)

    S.camera("medium", 50, (-0.75, -3.35, 0.8), (-3.5, -0.3, 1.05), focus=(-3.5, -0.3, 1.1), depth=0.9)
    S.soft_front([(-0.93, -0.86, 1.0, "#f0609c", 0.065), (-0.74, -0.99, 0.8, "#f6862c", 0.055), (0.95, -0.88, 0.9, "#8e6fe0", 0.065)])
    S.finish(draw, 1.0)


def S3(ctx):
    ms = move("S3", "sami")
    ts = travel(ms)
    S = Shot(ctx, (-8, 14), keepout=[(-6.5, -5.4, 0.8)], crest=True)
    gp, sami = S.gp, S.sami
    gx, gy = move("S1", "grandpa")["_ends_at"]
    sx, sy = ms["at"]
    f0, burst = ctx.first, ACT["burst"]

    def draw(f):
        gp.place(gx, gy, 74)
        x, y = along(ms, ts, f)
        hd_g = head_toward(gp, (x, y, G(x, y) + 0.7))
        gp.pose(**stand(gp, lean=6, head=gait.lerp((-18, -10, 0), hd_g, R(f, burst - 4, burst + 10)),
                        hip=(0, 0, 0.005 * gait.breathe(f))))
        gp.face(f, mouth="smile", brows=0.2, look=(x, y, G(x, y) + 0.7))
        if f < burst:
            # excited bounces on his toes, then the crouch before the burst, turning to face up the hill
            hop = abs(math.sin(math.pi * (f - f0) / 10.0)) * 0.012 * (1 - R(f, burst - 18, burst - 10))
            c = R(f, burst - 16, burst - 2, gait.smooth)
            sami.place(sx, sy, gait.lerp(52, 90, R(f, burst - 20, burst - 6)), lift=hop)
            sami.pose(**stand(sami, hip=(0, 0, -0.04 * c), lean=18 * c, squash=1.0 - 0.06 * c,
                              head=(0, 8 * c, 0), l_hand=(0.2, 0.06 * c, 0.3), r_hand=(-0.2, 0.06 * c, 0.3)))
            sami.face(f, mouth="grin", brows=0.6)
        else:
            sami.walk(gait.TODDLER_RUN, ts, f, ms["at"], ms["heading"], overrides=dict(head=(0, 10, 0)))
            sami.face(f, eyes="happy" if (f // 8) % 3 == 0 else "open", mouth="grin", brows=0.6, blinks=False)

    S.camera("wide", 32, (-6.6, -5.6, 0.72), (-3.4, -0.3, 0.75), fstop=4.0, focus=(-3.4, -0.3, 0.7))

    def cam_at(f):
        both = Vector((-3.5, -0.25, 0.78))
        x, y = along(ms, ts, max(f - 3, f0))
        ahead = (ts.dist(f + 6) - ts.dist(f)) * 0.9
        s = Vector((x + ahead, y, G(x, y) + 0.55))
        t = R(f, burst - 2, burst + 20, gait.smoother)
        look = both.lerp(s, t)
        foc = Vector((x, y, G(x, y) + 0.5)).lerp(Vector((-3.5, -0.3, 0.7)), 1 - t)
        return (-6.6, -5.6, 0.72), tuple(look), tuple(foc)

    S.key_camera(range(ctx.render_first, ctx.render_last + 1), cam_at)
    S.finish(draw, 0.9, copy_twos=[(ctx.first, burst - 3)])


def S4(ctx):
    ms = move("S4", "sami")
    ts = travel(ms)
    # nothing may stand between the lens and Sami's face while he runs in: keep the strip in front of his line clear
    clear = [(27.6, -3.3, 0.8), (27.1, -2.4, 0.6), (26.6, -1.5, 0.5)] + [(x * 0.5, -1.35, 0.7) for x in range(42, 55)]
    S = Shot(ctx, (16, 34), keepout=clear, who=("sami",))
    sami = S.sami
    stop, turn = ACT["stop_dead"], ACT["turn_round"]
    ex, ey = ms["_ends_at"]
    t0 = stop + 22                                   # the turn starts after a still moment

    def draw(f):
        if f <= stop:
            sami.walk(gait.TODDLER_RUN, ts, f, ms["at"], ms["heading"], overrides=dict(head=(0, 10, 0)))
            sami.face(f, mouth="grin", brows=0.6, blinks=False)
            return
        # stops dead: squash, arms swing forward and drop, a small lean back, then still
        sq = K(f, [(stop, 0.84), (stop + 4, 1.07), (stop + 8, 0.97), (stop + 12, 1.0)])
        ln = K(f, [(stop, 12), (stop + 4, -6), (stop + 10, 2), (stop + 16, 0)])
        arm = K(f, [(stop, 1.0), (stop + 6, 0.55), (stop + 14, 0.0)])
        h = K(f, [(t0, 90.0), (t0 + 12, 20.0), (turn, -38.0)], gait.smooth)
        step = 0.03 * max(0.0, math.sin(math.pi * (f - t0) / 8.0)) if t0 <= f <= turn else 0.0
        side = 1 if ((f - t0) // 8) % 2 == 0 else -1
        sami.place(ex, ey, h, squash=sq)
        pk = stand(sami, lean=ln, squash=sq,
                   l_hand=(0.2 + 0.14 * arm, -0.05 * arm, 0.3 + 0.24 * arm), r_hand=(-0.2 - 0.14 * arm, -0.05 * arm,
                                                                                    0.3 + 0.24 * arm))
        if step:
            k = "l_foot" if side > 0 else "r_foot"
            x0, y0, z0 = pk[k]
            pk[k] = (x0, y0, z0 + step)
        if f >= t0 + 12:
            pk["head"] = gait.lerp((0, 0, 0), (38, -9, -5), R(f, t0 + 12, turn + 4))
        sami.pose(**pk)
        if f < t0:
            sami.face(f, mouth="o", brows=0.8, wide=1.06, blinks=False)
        elif f < turn + 6:
            sami.face(f, mouth="calm", brows=0.5)
        else:
            sami.face(f, mouth="worried", brows=0.25, brow_tilt=0.5, look=(18, -10))

    gz = G(26.0, -0.55)
    S.camera("medium", 40, (27.6, -3.3, gz + 0.45), (25.75, -0.5, gz + 0.48), focus=(26.0, -0.55, gz + 0.5), depth=0.7)
    S.finish(draw, 1.0)


def S5(ctx):
    mg = move("S5", "grandpa")
    tg = travel(mg)
    sx, sy = move("S4", "sami")["_ends_at"]
    cpos = (27.9, -1.55, G(27.9, -1.55) + 1.05)
    S = Shot(ctx, (6, 30), keepout=[(cpos[0], cpos[1], 0.6)])
    gp, sami = S.gp, S.sami

    def draw(f):
        gp.walk(gait.ELDER_STICK, tg, f, mg["at"], mg["heading"], overrides=dict(head=(0, -10, 0)))
        gp.face(f, mouth="smile")
        sami.place(sx, sy, -90)
        sami.pose(**stand(sami, lean=4, head=(-6, -10, 0), hip=(0, 0, 0.004 * gait.breathe(f, 2.4)),
                          r_hand=(-0.13, -0.1, 0.71), r_bend=(-1, 0.2, 0.3), l_hand=(0.19, 0.0, 0.29)))
        sami.face(f, mouth="calm", brows=0.3, brow_tilt=0.4)

    gz = G(10.4, 0)
    S.camera("wide", 35, cpos, (10.4, -0.9, gz + 0.75), fstop=11, focus=(23.0, -0.4, 3.0))
    S.finish(draw, 0.9)


def S6(ctx):
    sx, sy = move("S4", "sami")["_ends_at"]
    gz = G(sx, sy)
    cpos = (23.95, -2.45, gz + 0.5)
    S = Shot(ctx, (18, 32), keepout=[(cpos[0], cpos[1], 0.6)], who=("sami",))
    sami = S.sami
    f0, call = ctx.first, ACT["call"]

    def draw(f):
        up = R(f, f0 + 8, call, gait.ease_out_back)
        down = R(f, f0 + 104, f0 + 124)
        u = up * (1 - down)
        bob = 0.016 * max(0.0, math.sin(math.pi * (f - call) / 12.0)) if call <= f <= call + 48 else 0.0
        sami.place(sx, sy, -90, lift=bob * 0.6)
        mouth_l, mouth_r = (0.058, -0.2, 0.635), (-0.058, -0.2, 0.635)
        rest_l, rest_r = (0.19, 0.0, 0.29), (-0.19, 0.0, 0.29)
        sami.pose(**stand(sami, lean=3, head=(-4, gait.lerp(-6, 2, u), 0), hip=(0, 0, bob),
                          squash=1.0 + 0.4 * bob,
                          l_hand=gait.lerp(rest_l, mouth_l, u), r_hand=gait.lerp(rest_r, mouth_r, u),
                          l_bend=(1, 0.1, -0.4), r_bend=(-1, 0.1, -0.4)))
        if call <= f < call + 56:
            sami.face(f, mouth="grin", brows=0.8, blinks=False, look=(0, -12))
        else:
            sami.face(f, mouth="smile", brows=0.6, look=(0, -12))

    S.camera("medium", 50, cpos, (sx, sy, gz + 0.56), focus=(sx - 0.1, sy - 0.05, gz + 0.62), depth=0.45)
    S.finish(draw, 1.15)


def S7(ctx):
    gx, gy = move("S8", "grandpa")["at"]
    gz = G(gx, gy)
    cpos = (13.6, -2.0, G(13.6, -2.0) + 0.55)
    S = Shot(ctx, (5, 22), keepout=[(cpos[0], cpos[1], 0.6)], who=("grandpa",))
    gp = S.gp
    f0, wave = ctx.first, ACT["wave"]
    sami_at = (26.07, -0.55, G(26.07, -0.55) + 0.7)

    def draw(f):
        gp.place(gx, gy, 90)
        look = R(f, f0 + 14, f0 + 40, gait.smoother)
        hd = gait.lerp((4, -16, 0), head_toward(gp, sami_at), look)
        up = R(f, f0 + 40, wave, gait.ease_out_back)
        low = R(f, f0 + 126, f0 + 142)
        u = up * (1 - low)
        w = math.sin(2 * math.pi * (f - wave) / 16.0) if wave <= f <= wave + 56 else 0.0
        rest = (-0.245, -0.02, 0.82)
        high = (-0.5 + 0.08 * w, -0.26, 1.52)          # out to his side and forward: a wave, not a salute
        gp.pose(**stand(gp, lean=gait.lerp(7, 3, look), head=hd, hip=(0, 0, 0.005 * gait.breathe(f)),
                        r_hand=gait.lerp(rest, high, u), r_bend=(-1, 0.3, -0.2)))
        if f0 + 36 <= f < f0 + 110:
            gp.face(f, eyes="happy", mouth="grin" if f > wave - 6 else "smile", brows=0.3, blinks=False)
        else:
            gp.face(f, mouth="smile", brows=0.2, look=sami_at if look > 0.5 else (0, -14))

    S.camera("medium", 50, cpos, (gx, gy, gz + 1.28), focus=(gx + 0.1, gy - 0.1, gz + 1.5), depth=0.6)
    S.soft_front([(0.93, -0.88, 0.9, "#8e6fe0", 0.065), (0.74, -0.99, 0.8, "#f8c62e", 0.055)])
    S.finish(draw, 1.1)


def S8(ctx):
    mg = move("S8", "grandpa")
    tg = travel(mg)
    S = Shot(ctx, (8, 20), who=("grandpa",), density=1.4)
    gp = S.gp

    def draw(f):
        gp.walk(gait.ELDER_STICK, tg, f, mg["at"], mg["heading"])
        gp.face(f, mouth="smile")

    S.camera("close", 50, (11.6, -1.3, 0.8), (11.7, 0.05, 0.6), fstop=5.6, focus=(11.7, 0.05, 0.3))

    def cam_at(f):
        x, y = along(mg, tg, rig.held_frame(f, ctx.render_first))   # on twos, with him: no judder
        gz = G(x, 0.0)
        return (x + 0.12, -1.3, G(x + 0.12, -1.3) + 0.27), (x + 0.2, 0.05, gz + 0.2), (x + 0.15, 0.1, gz + 0.15)

    S.key_camera(range(ctx.render_first, ctx.render_last + 1), cam_at, every=2)
    S.finish(draw, 1.3)


def S9(ctx):
    ms = move("S9", "sami")
    ts = travel(ms)
    gx, gy = 14.25, 0.0
    S = Shot(ctx, (8, 24), keepout=[(17.9, -1.9, 0.7), (15.2, -0.9, 0.4)])
    gp, sami = S.gp, S.sami
    take = ACT["take_hand"]
    stop = ms["stop"]
    ex, ey = ms["_ends_at"]
    t0 = stop + 8

    def draw(f):
        gp.place(gx, gy, 90)
        if f <= stop:
            sami.walk(gait.TODDLER_RUN, ts, f, ms["at"], ms["heading"], overrides=dict(head=(0, 8, 0)))
            sami.face(f, mouth="grin", brows=0.5, blinks=False)
            sx, sy = along(ms, ts, f)
        else:
            sx, sy = ex, ey
            h = K(f, [(t0, -90.0), (t0 + 8, 0.0), (t0 + 16, 90.0)], gait.smooth)
            sq = K(f, [(stop, 0.9), (stop + 4, 1.04), (stop + 8, 1.0)])
            sami.place(ex, ey, h, squash=sq)
        # Grandpa watches him come, then bends a little and lowers his hand
        J = held_pair(gp, sami) if f > stop else None
        reach = R(f, t0 + 4, take, gait.smoother)
        hd_g = head_toward(gp, (sx, sy, G(sx, sy) + 0.65))
        if reach > 0:
            rest = gp.world((-0.245, -0.02, 0.82))
            hand = Vector(rest).lerp(Vector(J), reach)
            gp.pose(**stand(gp, lean=gait.lerp(6, 9, reach), hip=(0, 0, -0.03 * reach), head=hd_g,
                            r_hand_w=tuple(hand), r_bend=(-1, 0.3, 0.2)))
        else:
            gp.pose(**stand(gp, lean=6, head=hd_g, hip=(0, 0, 0.005 * gait.breathe(f))))
        gp.face(f, eyes="happy" if take - 20 <= f < take + 40 else "open", mouth="smile", brows=0.3,
                look=(sx, sy, G(sx, sy) + 0.62))
        if f > stop:
            sreach = R(f, t0 + 10, take, gait.smoother)
            rest_l = sami.world((0.19, 0.0, 0.29))
            hand = Vector(rest_l).lerp(Vector(J), sreach)
            hd = head_toward(sami, head_pos(gp)) if f > t0 + 12 else (0, 6, 0)
            sami.pose(**stand(sami, l_hand_w=tuple(hand), l_bend=(1, 0.2, -0.3), head=hd,
                              hip=(0, 0, 0.004 * gait.breathe(f, 2.2)), squash=sami.squash))
            sami.face(f, mouth="grin" if f >= take else "smile", brows=0.5,
                      look=head_pos(gp) if f > t0 + 12 else None)

    gz = G(14.35, -0.3)
    c0 = Vector((17.9, -1.9, gz + 1.2))
    l0 = Vector((14.35, -0.3, gz + 0.95))
    S.camera("medium", 45, tuple(c0), tuple(l0), focus=(14.4, -0.3, gz + 0.8), depth=0.9)
    J0 = Vector((14.36, -0.30, gz + 0.71))

    def cam_at(f):
        t = R(f, take, take + 48, gait.smoother)
        p1 = Vector((J0.x + 1.95, -0.62, J0.z + 0.3))
        return tuple(c0.lerp(p1, t)), tuple(l0.lerp(J0 + Vector((0, 0, 0.12)), t)), \
            tuple(Vector((14.4, -0.3, gz + 0.8)).lerp(J0, t))

    S.key_camera(range(take - 1, take + 50), cam_at)
    S.finish(draw, 1.0, copy_twos=[(ctx.render_first, take - 2), (take + 52, ctx.render_last)])


def S10(ctx):
    mg, ms = move("S10", "grandpa"), move("S10", "sami")
    tg, ts = travel(mg), travel(ms)
    S = Shot(ctx, (27, 42), keepout=[(x, -4.6, 1.4) for x in range(31, 40)])     # the camera's track
    f0 = ctx.first

    def draw(f):
        glance = R(f, f0 + 100, f0 + 112) * (1 - R(f, f0 + 136, f0 + 148))
        J = walk_pair(S, f, mg, ms, tg, ts, gp_over=dict(head=(0, -6, 0)),
                      s_over=dict(head=gait.lerp((0, 4, 0), (24, 26, 0), glance)))
        S.gp.face(f, mouth="smile", look=(-14, -6))
        S.sami.face(f, mouth="smile" if glance < 0.5 else "grin", brows=0.3,
                    look=head_pos(S.gp) if glance > 0.5 else (-16, 0))

    S.camera("wide", 35, (31, -5.2, 6), (31, 0, 5.5), focus=(31, -0.3, 5.5), depth=1.2)

    def cam_at(f):
        x = along(mg, tg, f)[0]
        cx = x + 2.6
        return (cx, -4.6, H(cx, -4.6) + 0.85), (x + 0.2, -0.3, H(x, 0) + 0.85), (x, -0.35, H(x, 0) + 0.7)

    S.key_camera(range(ctx.render_first, ctx.render_last + 1), cam_at)
    S.finish(draw, 0.95, copy_twos=False)


def S11(ctx):
    mg, ms = move("S11", "grandpa"), move("S11", "sami")
    tg, ts = travel(mg), travel(ms)
    ex = ms["_ends_at"]
    S = Shot(ctx, (32, 44), keepout=[(41.9, -0.05, 0.8), (40.4, -0.2, 1.1)])
    stop, up, nose = ACT["stop_look"], ACT["butterfly_up"], ACT["butterfly_nose"]
    gz = G(ex[0], ex[1])
    bf = props.butterfly((38.8, -1.1, G(38.8, -1.1) + 0.03), size=0.05, turn=-20, flap=10, tilt=0)
    hinges = []
    for o in bf.children:
        if o.name.startswith("bf_hinge"):
            dots = [c for c in o.children if c.name.startswith("bf_dot")]
            hinges.append((o, 1 if dots and dots[0].location.x > 0 else -1))
    nose_pt = (ex[0] + 0.22, ex[1] - 0.24, gz + 0.7)

    def bf_pos(f):
        if f < up:
            return Vector((38.8, -1.1, G(38.8, -1.1) + 0.03)), 0.0
        t = (f - up) / (nose - up)
        a = Vector((38.8, -1.1, G(38.8, -1.1) + 0.03))
        b = Vector(nose_pt)
        if t <= 1:
            p = a.lerp(b, gait.smooth(t))
            p.z += 0.18 * math.sin(math.pi * t) + 0.03 * math.sin(t * 9)
            p.y += 0.12 * math.sin(math.pi * t)
            return p, 1.0
        u = (f - nose) / 24.0                        # hovering in front of his nose: a small figure eight
        return b + Vector((0.035 * math.sin(u * 2.2), 0.02 * math.sin(u * 4.4), 0.03 * math.sin(u * 4.4 + 1))), 1.0

    def draw(f):
        walk_pair(S, f, mg, ms, tg, ts, gp_over=dict(head=(0, -6, 0)) if f < up else
                  dict(head=head_toward(S.gp, tuple(bf_pos(f)[0]))),
                  s_over=dict(head=(0, 4, 0)) if f < up + 4 else dict(head=head_toward(S.sami, tuple(bf_pos(f)[0]))))
        p, flying = bf_pos(f)
        bf.location = p
        bf.rotation_euler = (math.radians(70 * flying), 0, math.radians(-20 + 25 * math.sin(f / 9.0) * flying))
        flap = 10 if not flying else (75 if (f // 2) % 2 else 12)
        for hg, sgn in hinges:
            hg.rotation_euler = (0, math.radians(-flap * sgn), 0)
        if f >= up + 4:
            S.sami.face(f, mouth="o", brows=0.9, wide=1.08, blinks=f > nose + 30, look=tuple(p))
            S.gp.face(f, mouth="smile", brows=0.3, eyes="happy" if f > nose + 20 else "open", look=tuple(p))
        else:
            S.sami.face(f, mouth="smile", brows=0.3)
            S.gp.face(f, mouth="smile")

    S.camera("medium", 40, (41.9, -0.05, G(41.9, -0.05) + 0.16), (38.0, -0.28, gz + 0.93),
             focus=(38.2, -0.4, gz + 0.8), depth=0.9)
    S.finish(draw, 1.0)


def S12(ctx):
    S = Shot(ctx, (34, 46), keepout=[(40.12, -2.25, 0.5), (40.12, -1.75, 0.3), (40.12, -1.25, 0.25)], density=1.3)
    gp, sami = S.gp, S.sami
    f0, walk0, lean = ctx.first, ACT["ladybird_walk"], ACT["lean_in"]
    lx, ly = 40.12, -1.25
    gz = G(lx, ly)
    stem = shapes.tube("leaf_stem", [(0.06, 0.02, 0.0), (0.04, 0.01, 0.18), (-0.06, 0.0, 0.31)],
                       [0.008, 0.007, 0.006], loc=(lx, ly, gz), segs=8, steps=10)   # origin at its foot
    materials.paint(stem, materials.make("stem", "#2fa34f"))
    outline.add(stem, role="detail")
    LA, LB, LC = 0.135, 0.075, 0.013                 # the big leaf: a flattened ball, long along +X
    lz = gz + 0.32
    leaf = shapes.ball("bigleaf", 1.0, (LA, LB, LC), loc=(lx, ly, lz), segs=40, rings=16)
    materials.paint(leaf, materials.make("bigleaf", "#39c24f", rim=0))
    TILT = math.radians(24)                          # its top tipped toward the lens
    leaf.rotation_euler = (TILT, 0, 0)
    lb = props.ladybird((0, 0, 0), size=0.034)
    for i, (x, y, s) in enumerate([(39.8, -1.4, 0.9), (40.5, -1.45, 1.1), (39.6, -1.15, 1.0)]):
        world.flower_at("tuft", (x, y, G(x, y)), s, i)

    def draw(f):
        t = R(f, walk0, ctx.last, lambda u: u)
        x = -0.095 + 0.18 * t                        # left to right across the leaf, slowly
        y = 0.008 * math.sin(f / 7.0)
        top = LC * math.sqrt(max(0.0, 1 - (x / LA) ** 2 - (y / LB) ** 2))
        bob = 0.0012 if (f // 2) % 2 else 0.0
        zt = top + bob + 0.001
        lb.location = (lx + x, ly + y * math.cos(TILT) - zt * math.sin(TILT), lz + y * math.sin(TILT) + zt * math.cos(TILT))
        lb.rotation_euler = (TILT, 0, math.radians(90 + 6 * math.sin(f / 5.0)))
        li = R(f, f0 + 10, lean, gait.smoother)
        sami.place(40.08, -0.25, 4)
        sami.pose(**stand(sami, hip=(0, 0.03, -0.1 - 0.02 * li), lean=gait.lerp(14, 26, li),
                          l_foot=(0.09, -0.05, 0.06), r_foot=(-0.09, -0.05, 0.06), l_knee=(0.3, -1, 0.3),
                          r_knee=(-0.3, -1, 0.3), l_hand=(0.12, -0.17, 0.23), r_hand=(-0.12, -0.17, 0.23),
                          head=(0, gait.lerp(-8, -22, li), 0)))
        sami.face(f, mouth="o", brows=0.8, wide=1.06, look=tuple(lb.matrix_world.translation))
        gp.place(40.5, 0.75, -12)
        gp.pose(**stand(gp, hip=(0, 0.1, -0.12 * li), lean=gait.lerp(16, 34, li), stick=(0.3, -0.42, 0.0),
                        l_hand=(0.29, -0.3, gait.lerp(0.9, 0.82, li)), r_hand=(-0.16, -0.3, 0.6),
                        r_bend=(-1, 0.4, 0.2), head=(0, gait.lerp(-10, -26, li), 0)))
        gp.face(f, eyes="happy" if f > lean + 30 else "open", mouth="smile", brows=0.3,
                look=tuple(lb.matrix_world.translation))

    S.camera("close", 35, (lx, -2.25, gz + 0.5), (lx, -0.25, gz + 0.6), fstop=2.8, focus=(lx, ly, gz + 0.34))
    S.finish(draw, 1.3)


def S13(ctx):
    fx, fy = 44.95, -1.35
    gz = G(fx, fy)
    S = Shot(ctx, (38, 50), keepout=[(44.45, -3.9, 0.6), (fx, fy, 0.3), (44.33, -0.98, 0.3)])
    gp, sami = S.gp, S.sami
    f0, lands, giggle = ctx.first, ACT["bee_lands"], ACT["giggle"]
    an = props.anemone((fx, fy, gz), height=0.45, size=0.11, seed=3, lean=(0.0, 0.0))
    head_c = (fx, fy, gz + 0.47)
    bee = props.bee((0, 0, 0), size=0.05)
    wings = [o for o in bee.children if o.name.startswith("bee_wing")]

    def bee_at(f):
        if f <= lands:
            t = (f - f0 + 30) / (lands - f0 + 30)
            a = Vector((fx + 1.0, fy - 0.2, gz + 0.85))
            p = a.lerp(Vector(head_c) + Vector((0, 0, 0.05)), gait.smooth(t))
            p.z += 0.05 * math.sin(t * 14)
            p.y += 0.04 * math.sin(t * 9)
            return p, 0.0
        u = f - lands
        wig = math.sin(u / 2.5) * math.exp(-max(0, u - 70) / 30.0) if u < 120 else 0.25 * math.sin(u / 4.0)
        return Vector(head_c) + Vector((0.01 * wig, 0.0, 0.045 + 0.006 * abs(wig))), wig

    def draw(f):
        p, wig = bee_at(f)
        bee.location = p
        bee.rotation_euler = (math.radians(20 * wig), math.radians(14 * wig), math.radians(110 + 10 * wig))
        for w in wings:
            sgn = 1 if w.location.x > 0 else -1
            w.rotation_euler = (0, math.radians((-30 if (f // 2) % 2 else 10) * sgn), math.radians(20 * sgn))
        an.rotation_euler = (math.radians(3 * wig), math.radians(2 * wig), 0)
        g = R(f, giggle, giggle + 4) * (1 - R(f, giggle + 34, giggle + 44))
        shake = 0.01 * math.sin(math.pi * (f - giggle) / 5.0) * g
        sami.place(44.33, -0.98, 62)
        sami.pose(**stand(sami, hip=(0, 0.03, -0.1 + shake), lean=20, l_foot=(0.09, -0.04, 0.06),
                          r_foot=(-0.09, -0.04, 0.06), l_knee=(0.3, -1, 0.3), r_knee=(-0.3, -1, 0.3),
                          l_hand=(0.12, -0.16, 0.24 + shake), r_hand=(-0.12, -0.16, 0.24 + shake),
                          head=gait.lerp(head_toward(sami, head_c), (0, 14, 6), g * 0.6)))
        if g > 0.3:
            sami.face(f, eyes="happy", mouth="grin", brows=0.6, blinks=False)
        else:
            sami.face(f, mouth="o" if f > lands - 20 else "smile", brows=0.7, wide=1.05, look=tuple(p))
        gp.place(43.72, -0.15, 70)
        gp.pose(**stand(gp, lean=13, head=head_toward(gp, head_pos(sami)), stick=(0.3, -0.3, 0.0),
                        hip=(0, 0, 0.005 * gait.breathe(f))))
        gp.face(f, eyes="happy" if g > 0.3 else "open", mouth="smile", brows=0.3, look=head_pos(sami))

    S.camera("medium", 40, (44.45, -3.9, gz + 0.55), (44.45, -0.7, gz + 0.8), focus=(44.6, -1.1, gz + 0.5),
             depth=1.0)
    S.soft_front([(-0.93, -0.86, 1.0, "#f0609c", 0.065), (-0.74, -0.99, 0.8, "#fbf4ea", 0.055)])
    S.finish(draw, 1.0)


def S14(ctx):
    mg, ms = move("S14", "grandpa"), move("S14", "sami")
    tg, ts = travel(mg), travel(ms)
    f0, top, arm = ctx.first, ACT["reach_top"], ACT["arm_wide"]
    field = (land.FIELD[0], land.FIELD[1], -13.0, 16.0)
    S = Shot(ctx, (46, 62), keepout=[(53.4, -0.95, 0.8)], field=field, density=0.85)

    def draw(f):
        a = R(f, arm - 12, arm, gait.ease_out_back)
        J = walk_pair(S, f, mg, ms, tg, ts, gp_over=dict(head=(0, gait.lerp(-6, 6, R(f, top - 10, top + 20)), 0)),
                      s_over=dict(head=(gait.lerp(0, -14, a), gait.lerp(4, 14, R(f, top - 10, top + 20)), 0),
                                  r_hand=gait.lerp((-0.2, 0.0, 0.32), (-0.37, -0.02, 0.6), a),
                                  r_bend=(-0.2, 0.2, 1)))
        S.gp.face(f, mouth="smile", brows=0.3)
        S.sami.face(f, mouth="grin" if f > top else "smile", brows=0.7 if f > top else 0.3, wide=1.05)

    gz0 = G(53.4, -0.95)
    S.camera("wide", 28, (53.4, -0.95, gz0 + 0.55), (58.0, -0.3, G(58, -0.3) + 1.1), fstop=8,
             focus=(56.6, -0.3, 10.5))

    def cam_at(f):
        t = R(f, f0 + 30, f0 + 156, gait.smoother)
        drift = (f - f0) / 216.0
        p = Vector((53.4, -0.95, gz0 + 0.55)).lerp(Vector((53.5, -1.25, gz0 + 3.1)), t) + Vector((0.3 * drift, 0, 0))
        look = Vector((58.0, -0.3, G(58, -0.3) + 1.1)).lerp(Vector((63.0, 0.3, 9.4)), t)
        x = along(mg, tg, f)[0]
        return tuple(p), tuple(look), (x, -0.3, G(x, -0.3) + 0.8)

    S.key_camera(range(ctx.render_first, ctx.render_last + 1), cam_at)
    S.finish(draw, 0.9, copy_twos=False)


# the seated pair on the rock (S15-S17)
RX, RY = land.ROCK


def rock_seat(S):
    """A broad flat warm rock with a clear front face, so legs can hang over it."""
    gz = H(RX, RY)
    mat = materials.make("bigrock", "#c9b79a", pattern=dict(kind="patches", color="#e9b65c", scale=2.4, size=0.56))
    slab = shapes.soft_box("bigrock", (2.3, 1.25, 0.62), bevel=0.16, loc=(RX, RY, gz + 0.48 - 0.31))
    materials.paint(slab, mat)
    outline.add(slab, role="set")
    for (dx, dy, r, sc) in [(1.05, 0.25, 0.5, (1.0, 0.9, 0.7)), (-1.1, 0.35, 0.45, (1, 0.85, 0.75)),
                            (0.3, 0.55, 0.55, (1.2, 0.7, 0.6))]:
        b = shapes.ball("rockball", r, sc, loc=(RX + dx, RY + dy, gz + 0.1))
        materials.paint(b, mat)
        outline.add(b, role="set")
    return gz + 0.48


GPX, SMX, SEATY = RX + 0.28, RX - 0.28, RY - 0.47


def seated(S, f, seat, sigh=0.0, rest=0.0, lean=0.0, still=False, sami_breath=0.0):
    """Grandpa and Sami side by side on the rock, facing the camera (-Y). Grandpa's right hand and Sami's left
    hand lie on the rock between them, touching."""
    gp, sami = S.gp, S.sami
    br = 0.0 if still else gait.breathe(f, 3.8)
    gp.place(GPX, SEATY, 0, lift=seat + 0.02 - gp.c.s["hip_z"] - H(GPX, SEATY))
    gp.pose(**stand(gp, lean=gait.lerp(2, -3, sigh), hip=(0, 0, 0.012 * sigh + 0.003 * br),
                    l_foot=(0.11, -0.47, 0.075), r_foot=(-0.11, -0.45, 0.075), l_knee=(0.1, -1, 0.6),
                    r_knee=(-0.1, -1, 0.6), stick=(0.52, -0.62, 0.0), l_hand=(0.36, -0.16, 0.95), l_bend=(1, 0, -0.3),
                    r_hand_w=(RX + 0.07, SEATY - 0.07, seat + 0.045), r_bend=(-1, 0.3, 0.0),
                    head=(-6, gait.lerp(-2, 10, max(sigh, rest)), gait.lerp(0, -4, rest))))
    sl = lean
    sami.place(SMX + 0.05 * sl, SEATY, 0, lift=seat + 0.02 - sami.c.s["hip_z"] - H(SMX, SEATY))
    sami.pose(raw_feet=True, roll=12 * sl, **stand(
        sami, lean=gait.lerp(0, -3, sl), hip=(0, 0, 0.004 * br + 0.01 * sami_breath),
        l_foot=(0.075, -0.2, -0.02 + 0.03 * math.sin(f / 9.0) * (1 - sl) * (0 if still else 1)),
        r_foot=(-0.075, -0.2, -0.02 + 0.03 * math.sin(f / 9.0 + 2) * (1 - sl) * (0 if still else 1)),
        l_knee=(0.1, -1, 0.4), r_knee=(-0.1, -1, 0.4),
        l_hand_w=(RX - 0.045, SEATY - 0.07, seat + 0.035), l_bend=(1, 0.3, 0.0),
        r_hand=(-0.19, -0.08, 0.26), head=(gait.lerp(18, 8, sl), gait.lerp(18, 4, sl), gait.lerp(0, 14, sl))))


def S15(ctx):
    field = (land.FIELD[0], land.FIELD[1], -13.0, 16.0)
    S = Shot(ctx, (56, 72), keepout=[(RX, RY, 1.35), (RX, RY - 3.75, 0.8), (RX, RY - 1.1, 0.5)], field=field,
             density=0.9, rocks=False)
    seat = rock_seat(S)
    sigh, copy = ACT["sigh"], ACT["sami_copies"]

    def draw(f):
        inhale = R(f, sigh - 26, sigh - 4) * (1 - R(f, sigh, sigh + 34))
        rest = R(f, sigh, sigh + 20)
        lean = R(f, copy - 30, copy - 8, gait.smoother)
        s_in = R(f, copy - 8, copy - 2) * (1 - R(f, copy, copy + 24))
        seated(S, f, seat, sigh=inhale, rest=rest, lean=lean, sami_breath=s_in)
        S.gp.face(f, eyes="rest" if f >= sigh else "open", mouth="smile" if f < sigh or f > sigh + 34 else "calm",
                  brows=0.2)
        S.sami.face(f, eyes="rest" if f >= copy + 4 else "open", mouth="smile", brows=0.4, look=head_pos(S.gp))

    gz = H(RX, RY)
    S.camera("medium", 45, (RX, RY - 3.75, gz + 0.9), (RX, RY, gz + 0.78), focus=(RX, SEATY, seat + 0.45), depth=0.8)
    S.finish(draw, 1.0)


def S16(ctx):
    field = (land.FIELD[0], land.FIELD[1], -13.0, 16.0)
    S = Shot(ctx, (56, 72), keepout=[(RX, RY, 1.35), (RX + 0.5, RY - 1.9, 0.6)], field=field, density=0.8,
             rocks=False)
    seat = rock_seat(S)
    cross = ACT["ladybird_cross"]
    lb = props.ladybird((0, 0, 0), size=0.03)
    gh, shd = S.gp.c.limbs["r"]["hand"], S.sami.c.limbs["l"]["hand"]
    rg, rs = S.gp.c.s["hand_r"], S.sami.c.s["hand_r"]

    def surface(x, y, balls):
        z = seat
        for (c, r) in balls:
            d2 = (x - c.x) ** 2 + (y - c.y) ** 2
            if d2 < r * r:
                z = max(z, c.z + math.sqrt(r * r - d2))
        return z

    def draw(f):
        seated(S, f, seat, rest=1.0, lean=1.0)
        S.gp.face(f, eyes="rest", mouth="smile")
        S.sami.face(f, eyes="rest", mouth="smile")
        bpy.context.view_layer.update()
        cg, cs = gh.matrix_world.translation.copy(), shd.matrix_world.translation.copy()
        balls = [(cg, rg * 0.92), (cs, rs * 0.92)]
        # from the middle of Grandpa's hand, over the touching point (at `cross`), to the middle of Sami's
        t = K(f, [(ctx.render_first, 0.0), (ctx.first + 12, 0.0), (cross, 0.5), (ctx.first + 180, 1.0)],
              lambda u: u)
        p = cg.lerp(cs, t)
        p.y -= 0.01
        lb.location = (p.x, p.y, surface(p.x, p.y, balls) + 0.002 + (0.0012 if (f // 2) % 2 else 0))
        lb.rotation_euler = (0, 0, math.radians(-90 + 7 * math.sin(f / 6.0)))

    gz = H(RX, RY)
    S.camera("medium", 40, (RX + 0.68, SEATY - 2.1, seat + 1.0), (RX - 0.04, SEATY + 0.05, seat + 0.36),
             focus=(RX, SEATY - 0.3, seat + 0.25), depth=0.8)
    S.finish(draw, 1.3)


def S17(ctx):
    field = (land.FIELD[0], land.FIELD[1], -13.0, 16.0)
    cpos = (RX - 0.2, RY - 5.6, H(RX - 0.2, RY - 5.6) + 1.05)
    S = Shot(ctx, (56, 72), keepout=[(RX, RY, 1.35), (cpos[0], cpos[1], 2.0), (RX - 0.55, RY - 4.35, 0.3)],
             field=field, density=0.9, rocks=False)
    seat = rock_seat(S)
    fly, still = ACT["fly_off"], ACT["still_from"]
    fx, fy = RX - 0.55, RY - 4.35
    an = props.anemone((fx, fy, H(fx, fy)), height=0.62, size=0.08, seed=6)
    perch = Vector((fx + 0.0, fy - 0.03, H(fx, fy) + 0.66))
    lb = props.ladybird((0, 0, 0), size=0.02)
    S.sway_amount = lambda f: 0.8 * (1 - R(f, still - 20, still))

    def draw(f):
        seated(S, f, seat, rest=0.0, lean=0.6, still=f >= still)
        S.gp.face(f, mouth="smile", blinks=f < still - 10, look=tuple(S.cam.location))
        S.sami.face(f, mouth="smile", blinks=f < still - 10, look=tuple(S.cam.location))
        t = R(f, fly, still - 2, lambda u: u)
        p = perch + Vector((-0.6 * t * t, 0.25 * t, 1.4 * t * t + 0.06 * math.sin(t * 9)))
        lb.location = p
        lb.rotation_euler = (math.radians(-35 * min(1, t * 4)), 0, math.radians(30))
        lb.hide_render = t >= 0.999
        for o in lb.children_recursive:
            o.hide_render = t >= 0.999

    S.camera("wide", 30, cpos, (RX, RY, seat + 0.62), fstop=4.0, focus=(RX, SEATY, seat + 0.4))
    S.soft_front([(0.93, -0.86, 0.6, "#f6862c", 0.05), (1.04, -0.58, 0.8, "#fbf4ea", 0.055)])
    S.finish(draw, 0.9)


SHOTS = {k: v for k, v in globals().items() if k[:1] == "S" and k[1:].isdigit()}


def build_shot(ctx):
    rig.clear_handlers()
    bpy.app.handlers.frame_change_post.clear()
    world._TEMPLATES.clear()
    materials._CACHE.clear()
    SHOTS[ctx.id](ctx)


if __name__ == "__main__":
    harness.main(build_shot)
