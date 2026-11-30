"""Test scene for the toon kit: the foot of the green hill from story A04 "Slow, Slow, Together".

Grandpa points up the hill; Sami looks. Three cameras: wide, medium, close (Sami's face and the butterfly).

    nice -n 5 blender -b --factory-startup -P src/studio3d/toon/scene_a04.py -- \
        --variant cel --shots wide,medium,close --out /some/folder --repeat 2 [--time morning] [--res 1280x720]

Prints one "TOON_TIME" line per picture with the seconds taken and the machine load.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from toon import camera, characters, core, materials, outline, presets, props, shapes  # noqa: E402

HILL = (-13.0, 36.0)       # centre of the hill on the ground


def height(x, y):
    """The land: a flat meadow that swells into one round hill."""
    dx, dy = (x - HILL[0]) / 15.0, (y - HILL[1]) / 13.0
    h = 9.5 * math.exp(-(dx * dx + dy * dy) * 1.1)
    far = 5.5 * math.exp(-(((x - 34) / 22.0) ** 2 + ((y - 95) / 16.0) ** 2))
    far2 = 4.0 * math.exp(-(((x + 52) / 20.0) ** 2 + ((y - 100) / 14.0) ** 2))
    return h + far + far2


def build(variant="cel", time="morning"):
    sc = core.reset_scene()
    materials.set_variant(variant)
    env = presets.apply(sc, time, variant)
    g = presets.ground_colours(time)
    props.land(height, g, bands=[(1.3, g["hill"][0]), (4.2, g["hill"][1]), (6.4, g["hill"][2]), (7.9, "#f2453d")])
    props.path([(2.9, -12), (2.0, -5), (0.9, 0.2), (-0.6, 6), (-4.5, 13), (-9.5, 19), (-7.5, 25), (-12.5, 29), (-12.5, 35)],
               lambda t: 1.5 - 0.9 * t, height, g)
    props.fence((-7.2, 4.4, 0), (-2.2, 5.6, 0), posts=8, height=0.85)
    props.tree((4.6, 7.5, 0), height=3.6, crown=1.7, seed=1)
    props.tree((-9.5, 11.0, height(-9.5, 11.0)), height=3.0, crown=1.4, seed=4, leaf="#18a86a", leaf_mark="#62dc7a")
    props.bush((3.0, 4.6, 0), 0.7, seed=2)
    props.bush((-3.4, 7.0, 0), 0.55, seed=5)
    props.rock((3.3, 1.6, 0), 0.75)
    for i, (x, y, s) in enumerate([(-34, 85, 7.5), (8, 110, 9), (34, 92, 6.5), (-62, 120, 8)]):
        props.cloud((x, y, 26 + 4 * (i % 2)), s, seed=i)
    import random
    rnd = random.Random(11)
    for i, (x, y) in enumerate([(-1.5, -1.2), (2.3, -0.6), (-2.6, 1.8), (1.9, 2.6), (-0.9, 3.4), (3.9, 0.3), (-3.3, -0.3),
                                (0.2, -3.6), (2.6, -3.9)]):
        props.anemone((x, y, height(x, y)), height=rnd.uniform(0.24, 0.36), size=0.065, seed=i,
                      lean=(rnd.uniform(-0.04, 0.04), rnd.uniform(-0.03, 0.03)))
    for i, (x, y) in enumerate([(-2.0, -0.7), (2.9, 0.9), (-1.2, 2.4), (3.3, -2.2), (-3.9, 2.9), (0.3, 4.8), (5.2, 3.0),
                                (-0.6, -4.3), (1.9, -4.7), (-5.5, 0.8)]):
        props.tuft((x, y, height(x, y)), size=rnd.uniform(0.2, 0.3), seed=i)

    # two tall flowers close to the wide camera: they blur and give the picture depth
    props.anemone((0.84, -5.55, 0), height=0.5, size=0.085, seed=3, lean=(0.03, 0.0))
    props.anemone((0.62, -5.0, 0), height=0.4, size=0.075, seed=5, lean=(-0.03, 0.0))
    props.tuft((0.45, -5.2, 0), size=0.3, seed=21)

    gp = characters.Character(characters.GRANDPA, loc=(1.15, 0.25, 0), facing=-48)
    sami = characters.Character(characters.SAMI, loc=(0.33, -0.12, 0), facing=-32)
    # Grandpa: stick planted in his left hand, right arm raised, pointing up the hill
    gp.set_pose(lean=5, head=(8, 16, 0), r_hand=(-0.3, -0.52, 1.66), r_bend=(-0.4, 0.2, -1.0), r_point=True,
                l_hand=(0.3, -0.16, 0.98), l_bend=(0.5, 0.4, -0.6), stick=(0.36, -0.3, 0.0), l_foot=(0.09, -0.08, 0.075), r_foot=(-0.09, 0.06, 0.075))
    gp.set_face(eyes="open", mouth="smile", brows=0.3)
    # Sami: looking up where he points, mouth a small "o"
    sami.set_pose(head=(-12, 24, -4), l_hand=(0.2, -0.03, 0.33), r_hand=(-0.2, -0.06, 0.36), l_bend=(0.5, 0.4, -0.6), r_bend=(-0.5, 0.4, -0.6), lean=-5)
    sami.set_face(eyes="open", mouth="o", brows=0.9, wide=1.06)
    bf = props.butterfly((0.02, -0.42, 0.88), size=0.055, turn=-22, flap=28, tilt=72)
    return sc, env, dict(grandpa=gp, sami=sami, butterfly=bf)


def set_shot(sc, cast, shot):
    """Returns the camera for one of the three test shots."""
    import bpy
    for o in [o for o in sc.objects if o.type == "CAMERA"]:
        bpy.data.objects.remove(o)
    sami, gp = cast["sami"], cast["grandpa"]
    if shot == "wide":
        cam = camera.make(sc, "wide", "wide", pos=(1.6, -6.6, 0.6), look_at=(-0.2, 0, 1.5))
        camera.set_focus(cam, (0.8, 0.0, 1.0))
        cam.data.dof.aperture_fstop = 2.8          # at 32 mm this keeps 5 m to the horizon crisp and blurs the near flowers
        outline.fit(sc, cam, scale=0.9)
    elif shot == "medium":
        sami.set_face(eyes="open", mouth="o", brows=0.9, wide=1.06)
        cam = camera.make(sc, "medium", "medium", pos=(1.0, -5.0, 1.0), look_at=(0.72, 0, 1.03))
        camera.focus_on(cam, (0.8, 0.0, 1.0), depth=1.0, blur_px=1.4)
        outline.fit(sc, cam, scale=1.0)
    else:  # close: Sami sees the butterfly
        sami.set_pose(head=(-4, 6, 4))
        sami.set_face(eyes="open", mouth="grin", brows=0.8, wide=1.05)
        cam = camera.make(sc, "close", "close", pos=(-0.25, -2.3, 0.8), look_at=(0.2, -0.25, 0.77))
        camera.focus_on(cam, (0.3, -0.22, 0.73), depth=0.42, blur_px=1.5)
        outline.fit(sc, cam, scale=1.3)
    return cam


def main():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []

    def opt(name, default):
        return a[a.index(name) + 1] if name in a else default

    variant = opt("--variant", "cel")
    shots = opt("--shots", "wide,medium,close").split(",")
    out = opt("--out", "/tmp")
    repeat = int(opt("--repeat", "2"))
    time_of_day = opt("--time", "morning")
    w, h = [int(v) for v in opt("--res", "1280x720").split("x")]
    samples = opt("--samples", None)
    sc, env, cast = build(variant, time_of_day)
    core.setup_render(sc, variant, res=(w, h), samples=int(samples) if samples else None)
    tag = opt("--tag", "")
    if "--no-denoise" in a:
        sc.cycles.use_denoising = False
    import resource
    for shot in shots:
        set_shot(sc, cast, shot)
        if "--no-outline" in a:
            for o in sc.objects:
                if outline.MOD in o.modifiers:
                    o.modifiers[outline.MOD].show_render = False
        for i in range(repeat):
            path = os.path.join(out, "a04_%s_%s%s.png" % (variant, shot, tag)) if i == repeat - 1 else None
            r0 = resource.getrusage(resource.RUSAGE_SELF)
            t = core.render_still(sc, path)
            r1 = resource.getrusage(resource.RUSAGE_SELF)
            cpu = (r1.ru_utime + r1.ru_stime) - (r0.ru_utime + r0.ru_stime)
            # cpu/4 = what the picture would take on this 4-core machine with nothing else running
            print("TOON_TIME variant=%s shot=%s run=%d seconds=%.2f cpu=%.2f cpu_per_core=%.2f samples=%d res=%dx%d "
                  "load=%.2f" % (variant, shot, i + 1, t, cpu, cpu / 4.0, sc.cycles.samples, w, h,
                                 os.getloadavg()[0]), flush=True)


if __name__ == "__main__":
    main()
