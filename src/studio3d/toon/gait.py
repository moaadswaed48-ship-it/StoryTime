"""StoryTime toon kit: walks, runs and small acting helpers that any story film can reuse.

Pure arithmetic (no bpy), so the same numbers can be used by a film's scene code (to pose characters) and by its
planning script (to write footstep and stick-tap sounds into cues.json at the exact frames the feet land).

How a walk works here
  * A character travels along a straight line: distance(frame) comes from `Travel` (start, stop, speed, eased
    start and stop). Everything is sampled on the HELD frame (drawings on twos, see rig.py).
  * The cycle phase is distance / cycle_len, so a foot in stance moves backward in the body's space exactly as fast
    as the body moves forward: planted feet never slide, whatever the speed.
  * `walk_pose(...)` returns keyword arguments for Character.set_pose (feet, hip bob, sway, arms, stick) plus the
    root lift (for a run's flight). Feet are placed on the ground through a height function.

Gaits (all in metres, character space: forward is -Y, own left is +X)
  ELDER_STICK   an unhurried elder: long legs, small bob, the walking stick lands one drawing before the right
                foot (the stick moves with the opposite foot, as a stick is really used); left hand on the stick.
  TODDLER_WALK  a 2-3 year old: short quick steps, wide stance, a waddle (body rolls side to side), arms a little out.
  TODDLER_RUN   running on his toes with both feet off the ground between steps, arms out like a little plane,
                banking gently from side to side.
"""
import math
from dataclasses import dataclass, field, replace

FPS = 24


# ------------------------------------------------------------------ easing
def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def smooth(t):
    t = clamp(t)
    return t * t * (3 - 2 * t)


def smoother(t):
    t = clamp(t)
    return t * t * t * (t * (t * 6 - 15) + 10)


def ease_out_back(t, amount=1.4):
    """Goes a little past 1 and settles: a pose that lands with life."""
    t = clamp(t)
    c = amount
    return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2


def lerp(a, b, t):
    if isinstance(a, (tuple, list)):
        return tuple(x + (y - x) * t for x, y in zip(a, b))
    return a + (b - a) * t


def ramp(f, f0, f1, fn=smooth):
    """0 before f0, 1 after f1, eased in between."""
    if f1 <= f0:
        return 1.0 if f >= f1 else 0.0
    return fn((f - f0) / (f1 - f0))


def held(frame, start=1, step=2):
    """The drawing a frame shows (on twos): start, start, start+2, start+2, ..."""
    return start + ((frame - start) // step) * step


def mix_pose(a, b, t):
    """Blend two set_pose keyword dicts (numbers and tuples blend; anything else switches at t=0.5)."""
    out = dict(a)
    for k, v in b.items():
        if k in a and a[k] is not None and v is not None and isinstance(v, (int, float, tuple, list)) \
                and not isinstance(v, bool):
            out[k] = lerp(a[k], v, t)
        else:
            out[k] = v if t >= 0.5 else a.get(k, v)
    return out


def keyed(frame, keys, fn=smooth):
    """keys: [(frame, value), ...] with numbers, tuples or pose dicts. Eased between neighbours, held outside."""
    if frame <= keys[0][0]:
        return keys[0][1]
    for (fa, va), (fb, vb) in zip(keys, keys[1:]):
        if frame <= fb:
            t = fn((frame - fa) / max(fb - fa, 1))
            if isinstance(va, dict):
                return mix_pose(va, vb, t)
            return lerp(va, vb, t)
    return keys[-1][1]


# ------------------------------------------------------------------ travel along a line
@dataclass
class Travel:
    """Distance along a straight line: starts at frame `start`, stops at `stop`, cruising at `speed` m/s, with an
    eased start (`ease_in` s) and stop (`ease_out` s). Distance is a smooth function of time, so the cycle and the
    planted feet follow it exactly."""
    start: float
    stop: float
    speed: float
    ease_in: float = 0.6
    ease_out: float = 0.7
    d0: float = 0.0

    def dist(self, frame):
        t = (min(max(frame, self.start), self.stop) - self.start) / FPS
        T = (self.stop - self.start) / FPS
        a, b, v = self.ease_in, self.ease_out, self.speed
        a = min(a, T / 2)
        b = min(b, T / 2)
        # speed rises smoothly 0 -> v over a, holds, falls v -> 0 over b (integrated exactly)
        if t <= a:
            u = t / a if a else 1.0
            d = v * a * (u ** 3 - 0.5 * u ** 4) if a else 0.0    # integral of v*(3u^2 - 2u^3) du * a
        else:
            d = v * a * 0.5
            mid = T - b
            if t <= mid:
                d += v * (t - a)
            else:
                d += v * (mid - a)
                u = (t - mid) / b if b else 1.0
                d += v * b * (u - (u ** 3 - 0.5 * u ** 4))
        return self.d0 + d

    def total(self):
        return self.dist(self.stop)

    def moving(self, frame):
        return self.start <= frame < self.stop


# ------------------------------------------------------------------ gaits
@dataclass
class Gait:
    cycle_len: float          # metres per full cycle (two steps)
    stance: float             # fraction of the cycle a foot is on the ground (walk ~0.6, run ~0.35)
    lift: float               # how high a swinging foot rises
    width: float              # half the distance between the feet, sideways
    bob: float                # hip bob (walk: down at each contact)
    roll: float = 0.0         # side-to-side body roll in degrees (waddle, banking)
    lean: float = 0.0         # forward lean when moving
    arm_swing: float = 0.0    # how far the free hands swing forward and back
    arms_out: float = 0.0     # 0 hands at the sides, 1 arms straight out like a little plane
    flight: float = 0.0       # run: how high the whole body rises between steps
    toe: float = 6.0          # toe turn-out, degrees
    stick: bool = False       # an elder's walking stick in the left hand
    stick_lead: float = 2.0   # frames the stick lands before the right foot
    head_bob: float = 0.0     # degrees of nod per step


ELDER_STICK = Gait(cycle_len=0.82, stance=0.64, lift=0.075, width=0.085, bob=0.012, roll=1.2, lean=7.0,
                   arm_swing=0.06, stick=True, head_bob=1.5)
TODDLER_WALK = Gait(cycle_len=0.40, stance=0.6, lift=0.055, width=0.082, bob=0.012, roll=5.0, lean=3.0,
                    arm_swing=0.05, arms_out=0.25, toe=10.0, head_bob=2.5)
TODDLER_RUN = Gait(cycle_len=0.95, stance=0.36, lift=0.09, width=0.07, bob=0.02, roll=7.0, lean=15.0,
                   arm_swing=0.0, arms_out=1.0, flight=0.045, toe=4.0, head_bob=3.0)


def _foot(q, g):
    """Forward offset and lift of one foot at its own phase q (0 = it lands, forward-most)."""
    C, s = g.cycle_len, g.stance
    q %= 1.0
    if q < s:                                   # planted: slides back exactly as fast as the body moves on
        return C * s / 2 - C * q, 0.0, True
    u = (q - s) / (1 - s)
    fwd = -C * s / 2 + C * s * smoother(u)
    up = g.lift * math.sin(math.pi * u) ** 1.3 * (1.0 + 0.25 * math.sin(math.pi * u * 2) * 0.5)
    return fwd, up, False


def phase_at(dist, g, offset=0.0):
    return dist / g.cycle_len + offset


def walk_pose(g, dist, speed_frac=1.0, ground=None, root_xy=(0.0, 0.0), heading=90.0, ankle_z=0.06,
              hand_side=(0.2, 0.36), offset=0.0):
    """Pose for one drawing. dist: metres travelled (from Travel.dist). speed_frac 0..1 scales the bob, roll and
    lean in and out at a start or a stop (pass 0 when standing). ground(x, y) -> height, root_xy and heading place
    the feet on uneven ground. Returns (set_pose kwargs, root lift in metres, info dict)."""
    p = phase_at(dist, g, offset)
    k = clamp(speed_frac)
    h = math.radians(heading)
    fx, fy = math.sin(h), -math.cos(h)              # forward in the world
    lx, ly = math.cos(h), math.sin(h)               # the character's own left in the world
    z0 = ground(*root_xy) if ground else 0.0
    out, info = {}, {"phase": p}
    for side, sx, q in (("l", 1, p), ("r", -1, p + 0.5)):
        fwd, up, planted = _foot(q, g)
        wx = root_xy[0] + fx * fwd + lx * g.width * sx
        wy = root_xy[1] + fy * fwd + ly * g.width * sx
        dz = (ground(wx, wy) - z0) if ground else 0.0
        out[side + "_foot"] = (g.width * sx, -fwd, ankle_z + up * max(k, 0.15) + dz)
        out[side + "_toe"] = g.toe
        info[side + "_planted"] = planted
    # body: bob down at each contact, roll toward the planted foot, lean forward when moving
    half = (2 * p) % 1.0
    if g.flight > 0:
        stance2 = 2 * g.stance
        if half < stance2:
            lift = 0.0
            bob = -g.bob * math.sin(math.pi * half / stance2)
        else:
            lift = g.flight * math.sin(math.pi * (half - stance2) / (1 - stance2))
            bob = 0.0
        lift *= k
    else:
        lift = 0.0
        bob = -g.bob * math.cos(2 * math.pi * half)
    roll = g.roll * math.sin(2 * math.pi * p) * k
    out["hip"] = (0.0, 0.0, bob * k)
    out["lean"] = g.lean * k
    out["roll"] = roll
    nod = g.head_bob * math.cos(2 * math.pi * half) * k
    out["_nod"] = nod
    # arms: swing opposite to the legs; a toddler's are a little out, a running toddler's straight out
    sw = g.arm_swing * k
    hx, hz = hand_side
    for side, sx, q in (("l", 1, p + 0.5), ("r", -1, p)):
        swing = sw * math.cos(2 * math.pi * q)
        out_amt = g.arms_out
        x = hx * (1 + 0.6 * out_amt) * sx
        z = hz + 0.22 * out_amt
        out[side + "_hand"] = (x, -swing - 0.01, z)
    if g.stick:
        # the stick moves with the right foot and lands g.stick_lead frames before it
        C = g.cycle_len
        rq = (p + 0.5) % 1.0                        # right foot's own phase (0 = lands)
        sq = (rq + 0.06) % 1.0                      # stick's own phase: it lands a drawing before the right foot
        fwd, up, planted = _foot(sq, replace(g, lift=0.07))
        fwd += 0.06
        wx = root_xy[0] + fx * fwd + lx * 0.30
        wy = root_xy[1] + fy * fwd + ly * 0.30
        dz = (ground(wx, wy) - z0) if ground else 0.0
        out["stick"] = (0.30, -fwd, dz + up * max(k, 0.15))
        out["l_hand"] = (0.29, -(0.45 * fwd + 0.04), 0.97 + 0.55 * up * max(k, 0.15) + dz * 0.5)
        out["l_bend"] = (0.5, 0.4, -0.6)
        info["stick_planted"] = planted
    return out, lift * 1.0, info


def contacts(g, travel, f0, f1, offset=0.0, step=2):
    """Frames (on drawings) where a foot or the stick lands while travelling, as (frame, 'l' | 'r' | 'stick').
    Used to place footstep and tap sounds exactly."""
    ev = []
    prev = None
    for f in range(int(f0), int(f1) + 1, step):
        if not travel.moving(f) and not (prev and travel.moving(f - step)):
            prev = None
            continue
        p = phase_at(travel.dist(f), g, offset)
        cur = {"l": p % 1.0, "r": (p + 0.5) % 1.0}
        if g.stick:
            cur["stick"] = (p + 0.5 + 0.06) % 1.0
        if prev:
            for k, v in cur.items():
                if v < prev[k] - 0.5:          # wrapped past 0: it landed between the two drawings
                    ev.append((f, k))
        prev = cur
    return ev


# ------------------------------------------------------------------ small life
def blink(drawing, seed=1, start=0, every=(64, 110)):
    """True on the one drawing (two frames) a blink shows closed eyes. Blinks come every 64-110 frames by default,
    at times that depend only on the seed (so a frame can be drawn on its own)."""
    import random
    rnd = random.Random(seed)
    t = start + rnd.randint(18, 50)
    while t <= drawing + 2:
        if t <= drawing < t + 2:
            return True
        t += rnd.randint(*every)
    return False


def breathe(frame, period=3.6, amount=1.0):
    """A slow breath, -1..1, for idle life on holds."""
    return math.sin(2 * math.pi * frame / (period * FPS)) * amount


def to_local(world_xyz, root_xyz, heading):
    """A world point into a character's own space (forward -Y, left +X) for a character standing at root_xyz and
    turned `heading` degrees (the root's Z rotation)."""
    h = math.radians(heading)
    dx, dy, dz = (world_xyz[0] - root_xyz[0], world_xyz[1] - root_xyz[1], world_xyz[2] - root_xyz[2])
    c, s = math.cos(-h), math.sin(-h)
    return (c * dx - s * dy, s * dx + c * dy, dz)


def to_world(local_xyz, root_xyz, heading):
    h = math.radians(heading)
    c, s = math.cos(h), math.sin(h)
    x, y, z = local_xyz
    return (root_xyz[0] + c * x - s * y, root_xyz[1] + s * x + c * y, root_xyz[2] + z)


def heading_to(a, b):
    """The heading (root Z rotation, degrees) that makes a character at a face toward b."""
    return math.degrees(math.atan2(b[0] - a[0], -(b[1] - a[1])))
