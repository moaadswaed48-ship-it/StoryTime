"""Test scene for the toon kit: the foot of the green hill from story A04 "Slow, Slow, Together".

Grandpa points up the hill; Sami looks. Three cameras: wide, medium, close (Sami's face and the butterfly).

    nice -n 5 blender -b --factory-startup -P src/studio3d/toon/scene_a04.py -- \
        --variant cel --shots wide,medium,close --out /some/folder --repeat 2 [--time morning] [--res 1280x720]

--variant storybook draws the same scene in the storybook look (the default look since 30 Nov 2026): the garden
is dressed with flower beds, leafy trees, grass and two tiled-roof houses, the time of day defaults to
"afternoon", and one more shot exists: "hero" (hand in hand down the path; draw it upright with --res 720x1280).

Prints one "TOON_TIME" line per picture with the seconds taken and the machine load.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from toon import camera, characters, core, materials, outline, presets, props, shapes  # noqa: E402

HILL = (-13.0, 36.0)       # centre of the hill on the ground
PATH = [(2.9, -12), (2.0, -5), (0.9, 0.2), (-0.6, 6), (-4.5, 13), (-9.5, 19), (-7.5, 25), (-12.5, 29), (-12.5, 35)]


def path_width(t):
    return 1.5 - 0.9 * t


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
    props.path(PATH, path_width, height, g)
    props.fence((-7.2, 4.4, 0), (-2.2, 5.6, 0), posts=8, height=0.85)
    if variant == "storybook":
        dress_storybook()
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


def dress_storybook():
    """The storybook garden round the A04 set: flower beds along the path, grass, flowering bushes, a line of
    trees and two tiled-roof houses. Every count here is a dial: fewer flowers and leaves draw a little faster."""
    from toon import storybook_world as W

    def clear(x, y):        # keep the fence line and the big rock free
        return not (abs(y - (4.4 + (x + 7.2) * 0.24)) < 0.35 and -7.5 < x < -1.9) and (x - 3.3) ** 2 + (y - 1.6) ** 2 > 0.9

    near = W.along_path(PATH, path_width, 520, spread=(0.12, 2.4), seed=3, t_range=(0.02, 0.5), keep=clear)
    W.flower_bed(near, height, seed=3, name="bed_near")
    far = W.along_path(PATH, path_width, 260, spread=(2.2, 6.5), seed=4, t_range=(0.1, 0.62), keep=clear, power=1.0)
    W.flower_bed(far, height, seed=4, name="bed_far", size=(0.07, 0.11), height=(0.28, 0.55), leaves=2)
    red = W.along_path(PATH, path_width, 60, spread=(0.15, 3.0), seed=6, t_range=(0.3, 0.6), keep=clear)
    W.flower_bed(red, height, kinds=("poppy",), palette=["#e63a34", "#ee4a3c"], seed=6, name="bed_anemones", height=(0.22, 0.4))
    import random
    rnd = random.Random(8)
    spots = W.along_path(PATH, path_width, 1500, spread=(0.0, 7.0), seed=7, t_range=(0.0, 0.6), keep=clear, power=1.3)
    W.grass(spots, height, seed=7, name="meadow_grass")
    for (x, y, s, cols, sd) in [(-4.7, 2.1, 0.75, ["#f7a6c4", "#f0609c"], 21), (5.6, 1.2, 0.8, ["#fbf4ea", "#b9a0f2"], 22),
                                (-6.6, 6.6, 0.9, ["#f8c62e", "#f6862c"], 23), (1.6, 9.5, 0.9, ["#f0609c"], 24),
                                (6.6, 5.2, 0.85, ["#8e6fe0", "#b9a0f2"], 25)]:
        W.bush((x, y, height(x, y)), s, seed=sd, flowers=cols)
    # two houses behind the garden and a line of trees that closes the horizon on both sides of the hill
    W.house((4.2, 17.5, height(4.2, 17.5) - 0.05), turn=-24, seed=1)
    W.house((-13.5, 14.5, height(-13.5, 14.5) - 0.05), turn=22, size=(4.4, 3.8, 2.5), wall="#f3dca0", roof="#bd5a36", seed=2)
    for (x, y, hgt, cr, sd, lf) in [(10.5, 20.5, 5.2, 2.5, 31, "#4f9a2f"), (16.5, 14.0, 4.6, 2.2, 32, "#3f8f3a"),
                                    (8.0, 30.0, 5.6, 2.8, 33, "#5aa233"), (20.0, 26.0, 6.0, 3.0, 34, "#4a9432"),
                                    (-19.5, 17.0, 5.4, 2.6, 35, "#4f9a2f"), (-25.0, 26.0, 6.0, 3.0, 36, "#3f8f3a"),
                                    (-17.0, 8.5, 4.4, 2.1, 37, "#5aa233"), (12.0, 6.5, 4.2, 2.0, 38, "#4a9432")]:
        W.tree((x, y, height(x, y)), height=hgt, crown=cr, seed=sd, leaf=lf, leaves=1500, leaf_size=cr * 0.2)
    # one tree just outside the picture on the sunny side: its soft shadow lies across the near path
    W.tree((-3.9, -4.9, 0), height=4.3, crown=1.9, seed=39, leaves=2200)
    for (x, y, s, sd) in [(7.2, 14.5, 1.1, 41), (1.2, 15.2, 0.9, 42), (-10.4, 12.2, 1.0, 43), (-16.0, 11.5, 1.2, 44)]:
        W.bush((x, y, height(x, y)), s, seed=sd, flowers=rnd.choice([["#f0609c"], ["#fbf4ea"], None]), leaves=700)


# big soft flowers close to the lens, per shot: (screen x, screen y, metres from the lens, colour, size)
FOREGROUND = {
    "wide": [(-0.9, -0.8, 0.6, "#f0609c", 0.05), (-0.66, -0.96, 0.48, "#f8c62e", 0.045), (-1.03, -0.5, 0.8, "#8e6fe0", 0.055),
             (0.93, -0.86, 0.55, "#f6862c", 0.05), (1.04, -0.58, 0.8, "#fbf4ea", 0.055)],
    "medium": [(-0.93, -0.86, 1.0, "#f0609c", 0.065), (-0.74, -0.99, 0.8, "#f6862c", 0.055), (0.95, -0.88, 0.9, "#8e6fe0", 0.065)],
    "close": [(-0.95, -0.9, 0.5, "#f0609c", 0.04), (0.98, -0.93, 0.55, "#8e6fe0", 0.04)],
    "hero": [(-0.86, -0.9, 0.7, "#8e6fe0", 0.06), (-1.0, -0.78, 0.95, "#f0609c", 0.065), (-0.55, -0.97, 0.55, "#f8c62e", 0.05),
             (0.88, -0.9, 0.65, "#f0609c", 0.06), (1.02, -0.76, 0.9, "#f6862c", 0.06), (0.5, -0.98, 0.5, "#f04a34", 0.045)],
}


def set_shot(sc, cast, shot):
    """Returns the camera for one of the test shots: wide, medium, close (and hero in the storybook look)."""
    import bpy
    for o in [o for o in sc.objects if o.type == "CAMERA"]:
        bpy.data.objects.remove(o)
    sami, gp = cast["sami"], cast["grandpa"]
    story = materials.STATE["variant"] == "storybook"
    if shot == "hero":         # hand in hand down the path, toward the lens: the framing of the owner's reference
        f = math.radians(10)
        gp.root.location = (1.25, 0.2, 0)
        gp.root.rotation_euler = (0, 0, f)
        sami.root.location = (1.25 - 0.56 * math.cos(f) + 0.04 * math.sin(f), 0.2 - 0.56 * math.sin(f) - 0.04 * math.cos(f), 0)
        sami.root.rotation_euler = (0, 0, f)
        sami.set_pose(hip=(0, 0, 0.012), lean=4, head=(6, 8, -5), l_hand=(0.2, -0.02, 0.66), l_bend=(0.3, 0.3, -1),
                      r_hand=(-0.25, -0.1, 0.42), r_bend=(-0.6, 0.5, -0.3), l_foot=(0.07, -0.11, 0.06), r_foot=(-0.07, 0.1, 0.1))
        sami.set_face(eyes="open", mouth="grin", brows=0.7, wide=1.04)
        gp.set_pose(hip=(0, 0, -0.03), lean=9, head=(-22, -15, 5), r_hand=(-0.4, -0.06, 0.69), r_bend=(-1, 0.2, 0.2),
                    r_point=False, l_hand=(0.3, -0.16, 0.95), l_bend=(0.5, 0.4, -0.6), stick=(0.36, -0.24, 0.0),
                    l_foot=(0.09, 0.1, 0.075), r_foot=(-0.09, -0.12, 0.075))
        gp.set_face(eyes="happy", mouth="grin", brows=0.4)
        cast["butterfly"].location = (0.35, -0.9, 1.25)
        cam = camera.make(sc, "hero", "wide", pos=(1.5, -2.75, 0.42), look_at=(0.95, 0.1, 0.9))
        cam.data.lens = 34.0
        camera.focus_on(cam, (1.0, 0.1, 0.9), depth=0.9, blur_px=1.5)
        sami.look(target=(1.5, -2.75, 0.8))
    elif shot == "wide":
        cam = camera.make(sc, "wide", "wide", pos=(1.6, -6.6, 0.6), look_at=(-0.2, 0, 1.5))
        camera.set_focus(cam, (0.8, 0.0, 1.0))
        # at 32 mm f/2.8 keeps 5 m to the horizon crisp and blurs the near flowers; the storybook look opens
        # the lens further so the flowers by the lens melt into soft colour
        cam.data.dof.aperture_fstop = 1.7 if story else 2.8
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
        sami.look(target=(0.02, -0.42, 0.88))          # the butterfly (storybook eyes can turn; the others ignore this)
    if story:
        from toon import storybook_world as W
        W.foreground(sc, cam, FOREGROUND.get(shot), seed=len(shot))
        if shot == "hero":      # a tree that frames this one shot (cleared with the foreground flowers on the next)
            tr = W.tree((-2.7, 3.4, 0), height=4.6, crown=2.1, seed=51, leaves=2400)
            for o in [tr] + list(tr.children_recursive):
                o["sb_foreground"] = True
    return cam


def main():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []

    def opt(name, default):
        return a[a.index(name) + 1] if name in a else default

    variant = opt("--variant", "cel")
    if opt("--ao", None) is not None:          # storybook dial: crease-test samples (0 = off)
        from toon import storybook
        storybook.AO_SAMPLES = int(opt("--ao", "1"))
    shots = opt("--shots", "wide,medium,close").split(",")
    out = opt("--out", "/tmp")
    repeat = int(opt("--repeat", "2"))
    time_of_day = opt("--time", "afternoon" if variant == "storybook" else "morning")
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
