"""StoryTime toon kit: acting helpers that work with any Character (characters.py) on any ground.

    from toon import acting, gait
    sami = acting.Actor(characters.Character(characters.SAMI), ground=lambda x, y: height(x, y))
    sami.place(x, y, heading)                       # feet on the ground, heading 90 = facing +X
    sami.pose(head=(0, 10, 0), roll=4, l_hand=..)   # Character.set_pose plus: roll (side tilt), nod
    sami.walk(gait.TODDLER_WALK, travel, frame, start=(x, y), heading=90, overrides={...})
    sami.face(frame, eyes="open", mouth="smile")    # blinks on their own (seeded), unless eyes is closed already

Conventions
  * Feet ("l_foot", "r_foot") and the stick tip ("stick") are given in the character's own space (forward -Y,
    own left +X) with z measured ABOVE THE GROUND under that point. pose() adds the height of the ground there,
    so feet stand on a slope and a stick lands on a bump.
  * Hands can be given in the character's own space (l_hand / r_hand) or as WORLD points (l_hand_w / r_hand_w),
    which is how two characters hold hands: both are given the same world point.
  * Everything is posed on drawings (held frames); call it from rig.animate_on_twos.
"""
import math

from mathutils import Matrix, Vector

from . import gait


class Actor:
    def __init__(self, char, ground=None, seed=1):
        self.c = char
        self.ground = ground or (lambda x, y: 0.0)
        self.seed = seed
        self.root_xy = (0.0, 0.0)
        self.root_z = 0.0
        self.heading = 0.0
        self.lift = 0.0
        self.squash = 1.0

    # -------------------------------------------------------------- place
    def place(self, x, y, heading, lift=0.0, squash=1.0):
        self.root_xy = (x, y)
        self.root_z = self.ground(x, y)
        self.heading = heading
        self.lift = lift
        r = self.c.root
        r.location = (x, y, self.root_z + lift)
        r.rotation_euler = (0.0, 0.0, math.radians(heading))
        self.squash = squash
        return self

    def world(self, local):
        return gait.to_world(local, (self.root_xy[0], self.root_xy[1], self.root_z + self.lift), self.heading)

    def local(self, world):
        return gait.to_local(world, (self.root_xy[0], self.root_xy[1], self.root_z + self.lift), self.heading)

    def _ground_dz(self, lx, ly):
        wx, wy, _ = self.world((lx, ly, 0.0))
        return self.ground(wx, wy) - self.root_z - self.lift

    # -------------------------------------------------------------- pose
    def pose(self, roll=0.0, nod=0.0, raw_feet=False, **kw):
        """Character.set_pose with feet on the ground, world-space hands, a side roll and a nod.
        raw_feet=True: feet are plain character-space points (dangling legs, a sitting child)."""
        kw.pop("_nod", None)
        kw.setdefault("squash", self.squash)
        for k in ("l_foot", "r_foot", "stick"):
            v = kw.get(k)
            if v is not None and not (raw_feet and k != "stick"):
                kw[k] = (v[0], v[1], v[2] + self._ground_dz(v[0], v[1]))
        world_hands = {}
        for side in ("l", "r"):
            w = kw.pop(side + "_hand_w", None)
            if w is not None:
                world_hands[side] = w
                kw[side + "_hand"] = self.local(w)
        if nod:
            hy, hp, ht = kw.get("head", self.c.pose.get("head", (0, 0, 0)))
            kw["head"] = (hy, hp - nod, ht)
        c = self.c
        if not roll:
            c.set_pose(**kw)
            return self
        # roll the upper body about the hip line; hands pinned in the world are corrected so they stay put
        hip_z = c.s["hip_z"]
        X = (Matrix.Translation((0, 0, hip_z)) @ Matrix.Rotation(math.radians(roll), 4, "Y")
             @ Matrix.Translation((0, 0, -hip_z)))
        c.set_pose(**kw)
        M = c.hips.matrix_basis.copy()
        if world_hands or kw.get("l_hand") is not None or kw.get("r_hand") is not None:
            fix = {}
            for side in ("l", "r"):
                t = kw.get(side + "_hand")
                if t is not None:
                    fix[side + "_hand"] = tuple(M @ X.inverted() @ M.inverted() @ Vector(t))
            if fix:
                c.set_pose(**fix)
                c.pose.update({k: kw[k] for k in fix})        # remember the intended targets, not the corrected ones
        c.hips.matrix_basis = M @ X
        return self

    def walk(self, g, travel, frame, start, heading, hand_side=None, overrides=None, speed_scale=1.0):
        """Pose one drawing of a walk or run along a straight line. Returns the walk info (phase, planted feet)."""
        d = travel.dist(frame)
        h = math.radians(heading)
        x, y = start[0] + math.sin(h) * d, start[1] - math.cos(h) * d
        v = (travel.dist(frame + 1) - travel.dist(frame - 1)) * gait.FPS / 2.0
        k = gait.clamp(v / max(travel.speed, 1e-6)) * speed_scale
        hs = hand_side or self.c.s.get("hand_side") or (self.c.s["shoulder"][0] + 0.06,
                                                         self.c.s["shoulder"][2] - self.c.s["arm_len"] * 0.93)
        kw, lift, info = gait.walk_pose(g, d, k, None, (x, y), heading, self.c.s["ankle_z"], hs)
        self.place(x, y, heading, lift)
        nod = kw.pop("_nod", 0.0)
        roll = kw.pop("roll", 0.0)
        if overrides:
            ov = dict(overrides)
            roll = ov.pop("roll", roll)
            nod += ov.pop("nod", 0.0)
            kw.update(ov)
        self.pose(roll=roll, nod=nod, **kw)
        info["pos"] = (x, y)
        info["speed_frac"] = k
        return info

    # -------------------------------------------------------------- face
    def face(self, frame, eyes="open", mouth="smile", brows=0.0, brow_tilt=0.0, wide=1.0, blinks=True, look=None):
        """look: a world point (x, y, z) the eyes turn to, or (yaw, pitch) in degrees; only looks whose eyes have an
        iris move them (Character.look), the others ignore it."""
        if blinks and eyes == "open" and gait.blink(frame, seed=self.seed):
            eyes = "rest"
        self.c.set_face(eyes=eyes, mouth=mouth, brows=brows, brow_tilt=brow_tilt, wide=wide)
        if hasattr(self.c, "look"):
            if look is None:
                self.c.look(0.0, 0.0)
            elif len(look) == 3:
                self.c.look(target=tuple(look))
            else:
                self.c.look(look[0], look[1])
        return self
