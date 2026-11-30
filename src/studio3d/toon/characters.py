"""StoryTime toon kit: people as simple, friendly toys.

The rules that keep them appealing (see docs/film/STYLE-TOON.md):
  big round head, small soft body, hose arms and legs, mitten hands, bean feet;
  eyes are tall dark ovals with two white catchlights (no whites, no iris ring, so they can never stare);
  mouths are a line or a small dark shape with a pink tongue, never teeth;
  faces change by swapping whole parts (like a toy with spare faces), which suits drawing on twos.

A character is built from a spec dict (sizes in metres, colours as hex). It stands at its root (feet on z=0)
facing -Y; its own left is +X.
"""
import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

from . import core, materials, outline, shapes

GOLD = math.pi * (3 - math.sqrt(5))


# ------------------------------------------------------------------ small parts
def plate(name, pts, puff=0.004, parent=None):
    """A thin cushion from a 2D outline in the XZ plane, facing -Y (mouths, tongues, patches)."""
    pts = np.asarray(pts, dtype=float)
    c = pts.mean(axis=0)
    verts = [(p[0], 0.0, p[1]) for p in pts]
    inner = [(c[0] + (p[0] - c[0]) * 0.6, -puff * 0.8, c[1] + (p[1] - c[1]) * 0.6) for p in pts]
    n = len(pts)
    verts += inner + [(c[0], -puff, c[1])]
    faces = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    faces += [(n + i, n + (i + 1) % n, 2 * n) for i in range(n)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.update()
    o = bpy.data.objects.new(name, me)
    return core.link(o, parent)


def _ellipse(rx, rz, n=20, a0=0, a1=360):
    return [(rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), rz * math.sin(math.radians(a0 + (a1 - a0) * i / n)))
            for i in range(n if a1 - a0 >= 360 else n + 1)]


class Character:
    """Build with Character(spec). Then set_pose(...), set_face(...), and render."""

    def __init__(self, spec, loc=(0, 0, 0), facing=0.0):
        self.storybook = materials.STATE["variant"] == "storybook"
        if self.storybook:           # bigger, rounder eyes with an iris; see storybook.py
            from . import storybook
            spec = storybook.adapt_spec(spec)
        self.s = s = spec
        self.name = s["name"]
        self.parts = []
        self.root = core.empty(self.name + "_root", loc)
        self.root.rotation_euler = (0, 0, math.radians(facing))
        self.mats = self._materials()
        self._build_body()
        self._build_head()
        self._build_face()
        if self.storybook:
            storybook.finish_character(self)
        self.pose = {}
        self.set_pose()
        self.set_face()

    # -------------------------------------------------------------- materials
    def _materials(self):
        s, n = self.s, self.name
        mk = materials.make
        m = {
            "skin": mk(n + "_skin", s["skin"]),
            "nose": mk(n + "_nose", s["nose"], rim=0),
            "blush": materials.flat(n + "_blush", s["blush"], follow=0.35),   # painted on: never goes muddy in shadow
            "hair": mk(n + "_hair", s["hair"], gloss=s.get("hair_gloss", 0.0)),
            "brow": materials.flat(n + "_brow", s["brow"]),
            "eye": materials.flat(n + "_eye", s["eye_col"]),
            "white": materials.flat(n + "_catch", "#ffffff"),
            "line": materials.flat(n + "_line", s.get("line", "#4a2130")),
            "mouth": materials.flat(n + "_mouth", s.get("mouth", "#7a2338"), follow=0.3),
            "tongue": materials.flat(n + "_tongue", s.get("tongue", "#ff8f9c"), follow=0.3),
            "top": mk(n + "_top", s["top"], pattern=s.get("top_pattern")),
            "trim": mk(n + "_trim", s["trim"]),
            "bottom": mk(n + "_bottom", s["bottom"]),
            "shoe": mk(n + "_shoe", s["shoe"], pattern=s.get("shoe_pattern"), gloss=0.3),
            "sole": mk(n + "_sole", s.get("sole", s["shoe"])),
        }
        tp = [dict(kind="split", color=s["bottom"], at=s["waist"], below=True)]
        if s.get("top_pattern"):
            tp = [s["top_pattern"]] + tp
        m["torso"] = mk(n + "_torso", s["top"], pattern=tp)
        return m

    def _part(self, obj, mat, role="body", line=True):
        materials.paint(obj, self.mats[mat] if isinstance(mat, str) else mat)
        if line:
            outline.add(obj, role=role)
        self.parts.append(obj)
        return obj

    # -------------------------------------------------------------- body
    def _build_body(self):
        s, n = self.s, self.name
        self.hips = core.empty(n + "_hips", (0, 0, 0), self.root)          # moves and leans the upper body
        self.torso = self._part(shapes.lathe(n + "_torso", s["torso"], s["torso_xy"], parent=self.hips), "torso")
        if s.get("collar"):
            z, r = s["collar"]
            c = shapes.ring(n + "_collar", r, 0.016, loc=(0, -0.004, z), parent=self.hips, plane="XY",
                            scale=(1.0, 0.9))
            self._part(c, "trim", "detail")
        self.limbs = {}
        for side, sx in (("l", 1), ("r", -1)):
            arm = shapes.tube(n + "_arm_" + side, [(0, 0, 0), (0, 0, -0.1), (0, 0, -0.2)], s["arm_r"],
                              parent=self.hips)
            self._part(arm, "skin" if s["sleeve"] < 0.9 else "top")
            slv = None
            if s["sleeve"] < 0.9:
                slv = shapes.tube(n + "_sleeve_" + side, [(0, 0, 0), (0, 0, -0.05), (0, 0, -0.1)], s["sleeve_r"],
                                  parent=self.hips, steps=8)
                self._part(slv, "top")
            cuff = shapes.ring(n + "_cuff_" + side, s["cuff_r"], 0.011, parent=self.hips, plane="XY")
            self._part(cuff, "trim", "detail")
            hand = shapes.cluster(n + "_hand_" + side,
                                  [(0, 0, 0, s["hand_r"], (0.82, 0.95, 1.08)),
                                   (0, -s["hand_r"] * 0.75, s["hand_r"] * 0.25, s["hand_r"] * 0.45)],
                                  parent=self.hips, segs=18, rings=12)
            self._part(hand, "skin")
            hr = s["hand_r"]                      # a pointing finger, hidden unless the pose asks for it
            finger = shapes.tube(n + "_finger_" + side, [(0, 0, -hr * 0.4), (0, 0, -hr * 1.3), (0, 0, -hr * 2.0)],
                                 [hr * 0.36, hr * 0.33, hr * 0.3], parent=hand, segs=10, steps=8)
            self._part(finger, "skin", "detail")
            finger.hide_render = True
            leg = shapes.tube(n + "_leg_" + side, [(0, 0, 0), (0, 0, -0.1), (0, 0, -0.2)], s["leg_r"],
                              parent=self.root)
            self._part(leg, "skin" if s["shorts"] else "bottom")
            cuffl = None
            if s["shorts"]:
                cuffl = shapes.tube(n + "_short_" + side, [(0, 0, 0), (0, 0, -0.05), (0, 0, -0.1)], s["short_r"],
                                    parent=self.root, steps=8)
                self._part(cuffl, "bottom")
            fx, fy, fz = s["foot"]
            foot = shapes.ball(n + "_foot_" + side, 1.0, (fx, fy, fz), parent=self.root)
            self._part(foot, "shoe")
            sole = shapes.ball(n + "_sole_" + side, 1.0, (fx * 1.08, fy * 1.06, fz * 0.38), parent=foot,
                               loc=(0, 0, -fz * 0.78))
            self._part(sole, "sole", "detail")
            self.limbs[side] = dict(arm=arm, sleeve=slv, cuff=cuff, hand=hand, finger=finger, leg=leg, short=cuffl, foot=foot,
                                    sx=sx)
        self.stick = None
        if s.get("stick"):
            self.stick = shapes.tube(n + "_stick", [(0, 0, 0), (0, 0, 0.5), (0, 0, 1.0)], 0.017, parent=self.root,
                                     steps=26, segs=12)
            wood = materials.make(n + "_wood", s["stick"], pattern=dict(kind="grain", color=s["stick_grain"],
                                                                        scale=60, axis="X", wobble=1.2))
            self._part(self.stick, wood, "prop")
            self.stick_tip = shapes.ball(n + "_sticktip", 0.021, (1, 1, 1.3), parent=self.root)
            self._part(self.stick_tip, materials.make(n + "_rubber", "#3a2a2a"), "detail")

    # -------------------------------------------------------------- head
    def _build_head(self):
        s, n = self.s, self.name
        R = self.R = s["head"]
        self.neck = core.empty(n + "_neck", (0, 0, s["neck_z"]), self.hips)     # the head turns here
        self.head = self._part(shapes.ball(n + "_head", 1.0, R, parent=self.neck, loc=(0, 0, s["head_up"]),
                                           segs=40, rings=22), "skin")
        h = self.head
        for sx in (1, -1):
            e = shapes.ball(n + "_ear", s["ear"], (0.9, 0.55, 1.0), parent=h)
            shapes.stick_on(e, R, 90 * sx, -8, lift=-0.004)
            self._part(e, "skin", "detail")
        # hair: one lumpy mass of balls
        balls = []
        N = s["hair_n"]
        for i in range(N):
            z = 1 - (i + 0.5) / N * 1.5
            th = i * GOLD
            r = math.sqrt(max(1 - z * z, 0))
            d = Vector((r * math.cos(th), r * math.sin(th), z))
            yaw = math.degrees(math.atan2(d.x, -d.y))
            pitch = math.degrees(math.asin(max(-1, min(1, d.z))))
            if pitch < s["hairline"](abs(yaw)):
                continue
            k = 1.0 + s["hair_lift"]
            br = s["hair_r"] * (0.85 + 0.3 * ((i * 7919) % 13) / 13)
            if s.get("hair_top_thin") and pitch > 50:
                br *= 0.55
                k = 1.0 + s["hair_lift"] * 0.2
            balls.append((d.x * R[0] * k, d.y * R[1] * k, d.z * R[2] * k, br, s.get("hair_flat", (1, 1, 1))))
        for (yaw, pitch, rr) in s.get("hair_extra", []):
            p, nn = shapes.on_ellipsoid(R, yaw, pitch, lift=rr * 0.5)
            balls.append((p.x, p.y, p.z, rr))
        self.hair_balls = balls
        self.hair = self._part(shapes.cluster(n + "_hair", balls, parent=h), "hair")
        self.hair.visible_shadow = False       # hair never throws a shadow across the eyes
        if s.get("curl"):          # the one curl on the forehead
            yaw, pitch, rad = s["curl"]
            pts = [(rad * (1 - 0.35 * t) * math.cos(math.radians(95 - 250 * t)), 0.0,
                    rad * (1 - 0.35 * t) * math.sin(math.radians(95 - 250 * t)) - rad) for t in
                   [i / 9 for i in range(10)]]
            c = shapes.tube(n + "_curl", pts, [0.012, 0.011, 0.009], parent=h, segs=10, steps=22)
            shapes.stick_on(c, R, yaw, pitch, lift=0.012)
            self._part(c, "hair", "detail")
            c.visible_shadow = False
        if s.get("beard"):
            bx, by, bz, off = s["beard"]
            b = shapes.ball(n + "_beard", 1.0, (bx, by, bz), parent=h, loc=off, segs=32, rings=18)
            self._part(b, "hair")
        if s.get("moustache"):
            mr, mp = s["moustache"]
            ms = []
            for sx in (1, -1):
                pm, _ = shapes.on_ellipsoid(R, 9 * sx, mp, lift=mr * 0.35)
                ms.append((pm.x, pm.y, pm.z, mr, (1.35, 0.8, 0.8)))
            self._part(shapes.cluster(n + "_moustache", ms, parent=h, segs=18, rings=12), "hair", "detail")
        nose = shapes.ball(n + "_nose", s["nose_r"], s.get("nose_scale", (1, 1, 1)), parent=h)
        shapes.stick_on(nose, R, 0, s["nose_pitch"], lift=s["nose_r"] * 0.25)
        self._part(nose, "nose", "detail")
        for sx in (1, -1):
            bl = shapes.ball(n + "_blush", 1.0, (s["blush_r"], 0.0025, s["blush_r"] * 0.72), parent=h)
            shapes.stick_on(bl, R, s["blush_at"][0] * sx, s["blush_at"][1], lift=0.001)
            self._part(bl, "blush", line=False)
            bl.visible_shadow = False

    # -------------------------------------------------------------- face (swappable parts)
    def _build_face(self):
        s, n, R, h = self.s, self.name, self.R, self.head
        ex, ez = s["eye_r"], s["eye_r"] * s.get("eye_tall", 1.32)
        self.eyes = {"open": [], "happy": [], "rest": []}
        self.brows = []
        yaw, pitch = s["eye_at"]
        for sx in (1, -1):
            holder = core.empty(n + "_eyeholder", parent=h)
            shapes.stick_on(holder, R, yaw * sx, pitch, lift=0.003)
            e = shapes.ball(n + "_eye", 1.0, (ex, ex * 0.35, ez), parent=holder)
            materials.paint(e, self.mats["eye"])
            c1 = shapes.ball(n + "_catch1", 1.0, (ex * 0.36, ex * 0.12, ex * 0.36), parent=e,
                             loc=(-ex * 0.30, -ex * 0.30, ez * 0.38))
            c2 = shapes.ball(n + "_catch2", 1.0, (ex * 0.17, ex * 0.08, ex * 0.17), parent=e,
                             loc=(ex * 0.34, -ex * 0.30, -ez * 0.34))
            for c in (c1, c2):
                materials.paint(c, self.mats["white"])
            self.eyes["open"] += [e, c1, c2]
            th = max(0.0045, ex * 0.17)
            hp = shapes.tube(n + "_eyehappy", shapes.arc_points(ex * 1.0, 25, 155), th, parent=holder, segs=8, steps=12)
            hp.location = (0, -0.002, -ez * 0.35)
            rs = shapes.tube(n + "_eyerest", shapes.arc_points(ex * 1.0, 205, 335), th, parent=holder, segs=8, steps=12)
            rs.location = (0, -0.002, ez * 0.25)
            for o in (hp, rs):
                materials.paint(o, self.mats["line"])
            self.eyes["happy"].append(hp)
            self.eyes["rest"].append(rs)
            self.parts += [e, c1, c2, hp, rs]
            bh = core.empty(n + "_browholder", parent=h)
            bw = s["brow_w"]
            b = shapes.tube(n + "_brow", [(-bw, 0, -bw * 0.36), (-bw * 0.2, 0, 0), (bw, 0, -bw * 0.3)], s["brow_t"],
                            parent=bh, segs=8, steps=10)
            materials.paint(b, self.mats["brow"])
            b.visible_shadow = False
            self.parts.append(b)
            self.brows.append((bh, b, sx))
            if s.get("glasses"):
                gr, gt, gcol = s["glasses"]
                g = shapes.ring(n + "_glass", gr, gt, parent=h, plane="XZ", segs=32)
                shapes.stick_on(g, R, yaw * sx, pitch, lift=0.016)
                materials.paint(g, materials.make(n + "_glasses", gcol, gloss=0.6))
                g.visible_shadow = False
                self.parts.append(g)
                p_out, _ = shapes.on_ellipsoid(R, (yaw + 17) * sx, pitch, lift=0.016)
                p_ear, _ = shapes.on_ellipsoid(R, 88 * sx, pitch + 2, lift=0.006)
                p_mid, _ = shapes.on_ellipsoid(R, 55 * sx, pitch + 1, lift=0.012)
                arm = shapes.tube(n + "_glassarm", [p_out, p_mid, p_ear], gt * 0.9, parent=h, segs=8, steps=10)
                materials.paint(arm, materials.make(n + "_glasses", gcol, gloss=0.6))
                self.parts.append(arm)
        if s.get("glasses"):
            gr, gt, gcol = s["glasses"]
            a, _ = shapes.on_ellipsoid(R, -(yaw - 14), pitch + 2, lift=0.018)
            b, _ = shapes.on_ellipsoid(R, 0, pitch + 4, lift=0.022)
            c, _ = shapes.on_ellipsoid(R, (yaw - 14), pitch + 2, lift=0.018)
            br = shapes.tube(n + "_glassbridge", [a, b, c], gt * 0.9, parent=h, segs=8, steps=8)
            materials.paint(br, materials.make(n + "_glasses", gcol, gloss=0.6))
            self.parts.append(br)
        # mouths
        mw = s["mouth_w"]
        self.mouth_holder = core.empty(n + "_mouthholder", parent=h)
        shapes.stick_on(self.mouth_holder, R, 0, s["mouth_pitch"], lift=s.get("mouth_lift", 0.003))
        mh = self.mouth_holder
        self.mouths = {}
        lt = max(0.0042, mw * 0.12)

        def line(name, pts):
            o = shapes.tube(n + "_m_" + name, pts, lt, parent=mh, segs=8, steps=14)
            materials.paint(o, self.mats["line"])
            self.parts.append(o)
            return o

        self.mouths["smile"] = [line("smile", [(mw * math.cos(math.radians(a)), 0, mw * 0.75 * math.sin(math.radians(a)) + mw * 0.5)
                                               for a in range(205, 340, 15)])]
        self.mouths["calm"] = [line("calm", [(-mw * 0.55, 0, 0.004), (0, 0, -0.001), (mw * 0.55, 0, 0.004)])]
        self.mouths["worried"] = [line("worried", [(-mw * 0.5, 0, -0.004), (-mw * 0.15, 0, 0.003), (mw * 0.2, 0, 0.001),
                                                   (mw * 0.5, 0, -0.005)])]
        # open happy mouth: flat on top, round below, tongue inside
        top = [(-mw + 2 * mw * i / 8, mw * 0.5 + 0.004 * math.sin(math.pi * i / 8) * -1) for i in range(9)]
        bot = [(mw * math.cos(math.radians(a)), mw * 0.5 + mw * 1.0 * math.sin(math.radians(a))) for a in range(350, 185, -15)]
        g = plate(n + "_m_grin", top + bot, puff=0.003, parent=mh)
        materials.paint(g, self.mats["mouth"])
        tg = plate(n + "_m_grin_t", [(mw * 0.5 * math.cos(math.radians(a)), mw * 0.28 + mw * 0.26 * math.sin(math.radians(a)))
                                     for a in range(0, 360, 20)], puff=0.003, parent=mh)
        tg.location = (0, -0.0025, -mw * 0.5)
        materials.paint(tg, self.mats["tongue"])
        self.mouths["grin"] = [g, tg]
        o = plate(n + "_m_o", _ellipse(mw * 0.42, mw * 0.52), puff=0.003, parent=mh)
        materials.paint(o, self.mats["mouth"])
        ot = plate(n + "_m_o_t", _ellipse(mw * 0.26, mw * 0.2), puff=0.002, parent=mh)
        ot.location = (0, -0.0025, -mw * 0.26)
        materials.paint(ot, self.mats["tongue"])
        self.mouths["o"] = [o, ot]
        self.parts += [g, tg, o, ot]

    # -------------------------------------------------------------- acting
    def set_face(self, eyes="open", mouth="smile", brows=0.0, brow_tilt=0.0, wide=1.0):
        """eyes: open | happy (closed, smiling arcs) | rest (closed, sleepy arcs)
        mouth: smile | grin | o | calm | worried.  brows: -1 low .. +1 high.  brow_tilt: + = worried, - = cross.
        wide: eye scale (1.1 for wonder)."""
        self.face = dict(eyes=eyes, mouth=mouth, brows=brows, brow_tilt=brow_tilt, wide=wide)
        for k, objs in self.eyes.items():
            for o in objs:
                o.hide_render = k != eyes
                o.hide_viewport = k != eyes
        for o in self.eyes["open"][0::3]:
            o.scale = (wide, 1, wide)
        for k, objs in self.mouths.items():
            for o in objs:
                o.hide_render = k != mouth
                o.hide_viewport = k != mouth
        s = self.s
        yaw, pitch = s["eye_at"]
        for bh, b, sx in self.brows:
            shapes.stick_on(bh, self.R, (yaw + s.get("brow_out", 1.5)) * sx,
                            pitch + s["brow_up"] + 5.0 * brows, lift=0.006,
                            roll=(s.get("brow_roll", 6) + 14 * brow_tilt) * sx)
        return self

    def set_pose(self, **kw):
        """All points are in the character's own space (metres, facing -Y, own left = +X).
        hip=(dx,dy,dz) shift, lean=deg forward, twist=deg, head=(yaw,pitch,tilt) deg,
        l_hand/r_hand=(x,y,z), l_bend/r_bend=(x,y,z) direction the elbow pokes,
        l_foot/r_foot=(x,y,z) ankle positions, l_toe/r_toe=deg turn-out, squash=1.0,
        l_point/r_point=True shows a pointing finger, stick=(x,y,z) where the stick's tip stands."""
        s = self.s
        p = dict(hip=(0, 0, 0), lean=s.get("lean", 0.0), twist=0.0, head=(0, 0, 0),
                 l_hand=None, r_hand=None, l_bend=(0.15, 1.0, 0.0), r_bend=(-0.15, 1.0, 0.0),
                 l_foot=None, r_foot=None, l_toe=8.0, r_toe=8.0, l_knee=(0.1, -1, 0.1), r_knee=(-0.1, -1, 0.1),
                 squash=1.0, stick=None, l_point=False, r_point=False)
        p.update(self.pose)
        p.update(kw)
        self.pose = p
        hx, hy, hz = p["hip"]
        hip_z = s["hip_z"]
        self.hips.location = (hx, hy, hz)
        # lean about the hip line
        T = Matrix.Translation((0, 0, hip_z))
        Rm = Matrix.Rotation(math.radians(p["lean"]), 4, "X") @ Matrix.Rotation(math.radians(p["twist"]), 4, "Z")
        M = Matrix.Translation((hx, hy, hz)) @ T @ Rm @ T.inverted()
        self.hips.matrix_basis = M
        Mi = M.inverted()
        self.neck.rotation_euler = (math.radians(-p["head"][1]), math.radians(p["head"][2]), math.radians(p["head"][0]))
        sq = p["squash"]
        self.root.scale = (1 / math.sqrt(sq), 1 / math.sqrt(sq), sq)
        for side, L in self.limbs.items():
            sx = L["sx"]
            sh = Vector((s["shoulder"][0] * sx, s["shoulder"][1], s["shoulder"][2]))      # in hips space
            tgt = p[side + "_hand"]
            hand = Mi @ Vector(tgt) if tgt is not None else sh + Vector((0.035 * sx, -0.02, -s["arm_len"] * 0.985))
            d = hand - sh
            dist = d.length
            half = s["arm_len"] / 2
            bend = Vector(p[side + "_bend"]).normalized()
            bend = (bend - d.normalized() * bend.dot(d.normalized()))
            bend = bend.normalized() if bend.length > 1e-4 else Vector((0, 1, 0))
            off = math.sqrt(max(half * half - (dist / 2) ** 2, 0.0)) * 0.8 + 0.006
            elbow = sh + d * 0.5 + bend * off
            pts = [sh, elbow, hand]
            shapes.retube(L["arm"], pts, s["arm_r"])
            if L["sleeve"] is not None:
                f = s["sleeve"]
                mid = sh + (elbow - sh) * min(1.0, f * 2)
                shapes.retube(L["sleeve"], [sh, sh + (mid - sh) * 0.5, mid], s["sleeve_r"])
            wr = hand - (hand - elbow).normalized() * (s["hand_r"] * 0.75)
            L["cuff"].location = wr if s["sleeve"] >= 0.9 else (sh + (elbow - sh) * min(1.0, s["sleeve"] * 2))
            L["cuff"].rotation_mode = "QUATERNION"
            axis = (hand - elbow) if s["sleeve"] >= 0.9 else (elbow - sh)
            L["cuff"].rotation_quaternion = axis.to_track_quat("Z", "Y")
            L["hand"].location = hand
            L["hand"].rotation_mode = "QUATERNION"
            L["hand"].rotation_quaternion = (hand - elbow).to_track_quat("-Z", "Y")
            L["finger"].hide_render = not p[side + "_point"]
            L["finger"].hide_viewport = not p[side + "_point"]
            # legs (root space)
            hipj = M @ Vector((s["hip_w"] * sx, 0, hip_z))
            ft = p[side + "_foot"]
            ankle = Vector(ft) if ft is not None else Vector((s["stance"] * sx, 0, s["ankle_z"]))
            d2 = ankle - hipj
            half = s["leg_len"] / 2
            kb = Vector(p[side + "_knee"]).normalized()
            off = math.sqrt(max(half * half - (d2.length / 2) ** 2, 0.0)) * 0.8
            knee = hipj + d2 * 0.5 + kb * off
            shapes.retube(L["leg"], [hipj, knee, ankle], s["leg_r"])
            if L["short"] is not None:
                k2 = hipj + (knee - hipj) * s["short_len"]
                shapes.retube(L["short"], [hipj + Vector((0, 0, 0.02)), (hipj + k2) / 2, k2], s["short_r"])
            L["foot"].location = ankle + Vector((0, -s["foot"][1] * 0.42, -s["ankle_z"] + s["foot"][2] * 1.1))
            L["foot"].rotation_euler = (0, 0, math.radians(p[side + "_toe"] * sx))
        if self.stick is not None:
            hw = M @ Vector(self.limbs["l"]["hand"].location)
            tip = Vector(p["stick"]) if p["stick"] is not None else Vector((hw.x + 0.05, hw.y - 0.12, 0.0))
            top = hw + (hw - tip).normalized() * 0.07
            ax = (top - tip).normalized()
            side_v = Vector((0, -1, 0))
            side_v = (side_v - ax * side_v.dot(ax)).normalized()
            cr = 0.055
            pts = [tip + ax * 0.02, tip + (top - tip) * 0.5, top]
            for a in (40, 90, 140, 185):
                ar = math.radians(a)
                pts.append(top + ax * cr * math.sin(ar) + side_v * cr * (1 - math.cos(ar)))
            shapes.retube(self.stick, pts, 0.017)
            self.stick_tip.location = tip + ax * 0.012
        return self

    def look(self, yaw=0.0, pitch=0.0, target=None):
        """Storybook look only: turn the eyes without turning the head. yaw + = toward the character's own left,
        pitch + = up (degrees from straight ahead), or target=(x, y, z) in the scene. Does nothing in the
        other looks, whose eyes have no iris."""
        if self.storybook:
            from . import storybook
            return storybook.look(self, yaw, pitch, target)
        return (0.0, 0.0)

    def all_objects(self):
        return list(self.parts)


# ------------------------------------------------------------------ the A04 cast
def _hairline_curls(ayaw):
    if ayaw < 55:
        return 40.0
    if ayaw < 100:
        return 40.0 - (ayaw - 55) / 45 * 38.0
    return 2.0 - (ayaw - 100) / 80 * 30.0


def _hairline_elder(ayaw):
    if ayaw < 50:
        return 62.0
    if ayaw < 95:
        return 62.0 - (ayaw - 50) / 45 * 55.0
    return 7.0 - (ayaw - 95) / 85 * 35.0


SAMI = dict(
    name="sami", height=0.90,
    skin="#c98b5f", nose="#bd7d52", blush="#ef9580", hair="#2b1a14", brow="#2b1a14", eye_col="#3b2618",
    top="#5aa7d6", trim="#ffffff", bottom="#e8b84a", shoe="#c98b5f", sole="#8a5a3a",
    shoe_pattern=dict(kind="stripes", color="#8a5a3a", scale=11.0, axis="Y", ratio=0.42),
    head=(0.188, 0.172, 0.172), head_up=0.135, neck_z=0.585, ear=0.036,
    hair_n=150, hair_r=0.05, hair_lift=0.03, hairline=_hairline_curls, curl=(-9, 31, 0.024),
    eye_r=0.034, eye_at=(22, -7), brow_w=0.027, brow_t=0.006, brow_up=25, nose_r=0.015, nose_pitch=-17,
    blush_r=0.03, blush_at=(41, -24), mouth_w=0.035, mouth_pitch=-34,
    torso=[(0, 0.225), (0.085, 0.235), (0.148, 0.30), (0.152, 0.385), (0.122, 0.48), (0.085, 0.56), (0, 0.6)],
    torso_xy=(1.0, 0.86), waist=0.345,
    shoulder=(0.112, 0.0, 0.5), arm_len=0.23, arm_r=[0.04, 0.037, 0.034], hand_r=0.043,
    sleeve=0.42, sleeve_r=[0.056, 0.058, 0.06], cuff_r=0.054,
    hip_z=0.28, hip_w=0.072, leg_len=0.235, leg_r=[0.05, 0.046, 0.041], stance=0.078, ankle_z=0.06,
    shorts=True, short_r=[0.066, 0.068, 0.07], short_len=0.62, foot=(0.05, 0.078, 0.034),
)

GRANDPA = dict(
    name="grandpa", height=1.80,
    skin="#b47a52", nose="#a56c46", blush="#d98a6c", hair="#eeeae4", brow="#e2ddd6", eye_col="#4a3526",
    line="#5a2f2a", top="#b8643c", trim="#f2e6cf", bottom="#d9cdb4", shoe="#5a3a2a", sole="#3f2a20",
    top_pattern=dict(kind="stripes", color="#a85832", scale=42.0, axis="X", ratio=0.42),
    head=(0.172, 0.168, 0.19), head_up=0.17, neck_z=1.44, ear=0.045,
    hair_n=170, hair_r=0.034, hair_lift=0.0, hairline=_hairline_elder, hair_flat=(1, 1, 1), hair_top_thin=True,
    beard=(0.142, 0.118, 0.118, (0, -0.052, -0.118)),
    eye_r=0.021, eye_tall=1.25, eye_at=(21, 3), brow_w=0.04, brow_t=0.011, brow_up=21, brow_out=2.5, brow_roll=4,
    nose_r=0.03, nose_scale=(1.0, 0.9, 1.1), nose_pitch=-11,
    blush_r=0.028, blush_at=(40, -13), mouth_w=0.03, mouth_pitch=-27, mouth_lift=0.024,
    glasses=(0.047, 0.0052, "#3a2a20"), moustache=(0.03, -19),
    torso=[(0, 0.83), (0.11, 0.85), (0.132, 0.95), (0.126, 1.1), (0.15, 1.27), (0.142, 1.37), (0.075, 1.44), (0, 1.47)],
    torso_xy=(1.22, 0.82), waist=0.905, collar=(1.435, 0.082),
    shoulder=(0.185, 0.0, 1.345), arm_len=0.56, arm_r=[0.052, 0.047, 0.043], hand_r=0.056,
    sleeve=1.0, sleeve_r=[0.05], cuff_r=0.048,
    hip_z=0.88, hip_w=0.072, leg_len=0.82, leg_r=[0.078, 0.066, 0.056], stance=0.1, ankle_z=0.075,
    shorts=False, foot=(0.062, 0.125, 0.052),
    stick="#7a5236", stick_grain="#5f3d27", lean=5.0,
)
