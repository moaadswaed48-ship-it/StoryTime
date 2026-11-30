"""Draws the cells of the A04 model sheet (turnarounds, faces, key poses, creatures) in the chosen look.

    nice -n 5 blender -b --factory-startup -P src/studio3d/toon/model_sheet.py -- --out /folder [--variant cel]

Then `python3 src/studio3d/toon/sheets.py model /folder docs/previews/toon/model-sheet.jpg` lays them out.
With --variant storybook it also draws a row of eye close-ups (the storybook eyes can look left, right, up, down):
`python3 src/studio3d/toon/sheets.py model /folder docs/previews/toon/model-sheet-storybook.jpg storybook`.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import bpy  # noqa: E402

from toon import camera, characters, core, materials, outline, presets, props, shapes  # noqa: E402

PXM = 300.0          # pixels per metre: every figure cell uses it, so sizes compare truly
BACK = "#f7ecd9"


def shot(sc, cam, name, out, w, h, centre, width_m, from_dir=(0, -1, 0.0), samples=8, line=0.62):
    sc.render.resolution_x, sc.render.resolution_y = w, h
    cam.data.ortho_scale = width_m * max(w, h) / w       # Blender measures the longer side
    d = 12.0
    cam.location = (centre[0] + from_dir[0] * d, centre[1] + from_dir[1] * d, centre[2] + from_dir[2] * d)
    camera.aim(cam, centre)
    outline.fit(sc, cam, scale=line)
    sc.cycles.samples = samples * (2 if materials.STATE["variant"] == "storybook" else 1)   # stills: cleaner
    t = core.render_still(sc, os.path.join(out, name + ".png"))
    print("SHEET_TIME %s %dx%d %.2f s" % (name, w, h, t), flush=True)


def hide(ch, yes):
    for o in ch.parts:
        o.hide_render = yes


def main():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    out = a[a.index("--out") + 1]
    variant = a[a.index("--variant") + 1] if "--variant" in a else "cel"
    os.makedirs(out, exist_ok=True)
    sc = core.reset_scene()
    materials.set_variant(variant)
    stage = presets.studio(sc, BACK, variant)
    floor = shapes.sheet("floor", [[(x, y, 0) for x in (-40, 110)] for y in (-40, 40)])
    materials.paint(floor, materials.make("floor", BACK, rim=0, gloss=-1))
    core.setup_render(sc, variant, res=(300, 600))
    cam = camera.make_ortho(sc)
    sami = characters.Character(characters.SAMI, loc=(0, 0, 0))
    gp = characters.Character(characters.GRANDPA, loc=(20, 0, 0))
    sami.set_face(eyes="open", mouth="smile")
    gp.set_face(eyes="open", mouth="smile")
    gp.set_pose(l_hand=(0.3, -0.14, 0.97), l_bend=(0.5, 0.4, -0.6), stick=(0.34, -0.2, 0.0))
    views = [("front", 0, -28), ("threeq", -38, -42), ("side", -90, -66), ("back", 180, -28)]
    # 1. turnarounds, same scale for both; the key light swings a little so every view is mostly lit
    for nm, ang, turn in views:
        stage["sun"].rotation_quaternion = presets.sun_direction(38, turn).to_track_quat("Z", "Y")
        gp.root.rotation_euler = (0, 0, math.radians(ang))
        shot(sc, cam, "turn_grandpa_" + nm, out, 330, 600, (20.04, 0, 0.98), 330 / PXM, (0, -1, 0.06))
        sami.root.rotation_euler = (0, 0, math.radians(ang))
        shot(sc, cam, "turn_sami_" + nm, out, 270, 600, (0, 0, 0.98), 270 / PXM, (0, -1, 0.06))
    stage["sun"].rotation_quaternion = presets.sun_direction(38, -28).to_track_quat("Z", "Y")
    # 2. faces
    sami.root.rotation_euler = (0, 0, math.radians(-18))
    gp.root.rotation_euler = (0, 0, math.radians(-18))
    faces_s = [("happy", dict(eyes="open", mouth="grin", brows=0.5)),
               ("wonder", dict(eyes="open", mouth="o", brows=1.0, wide=1.08)),
               ("giggle", dict(eyes="happy", mouth="grin", brows=0.6)),
               ("worried", dict(eyes="open", mouth="worried", brows=0.5, brow_tilt=0.9)),
               ("sleepy", dict(eyes="rest", mouth="smile", brows=-0.3))]
    for nm, f in faces_s:
        sami.set_face(**f)
        shot(sc, cam, "face_sami_" + nm, out, 300, 300, (0.0, 0, 0.735), 0.52, (0, -1, 0.05), line=0.8)
    faces_g = [("warm", dict(eyes="open", mouth="smile", brows=0.2)),
               ("laugh", dict(eyes="happy", mouth="grin", brows=0.5)),
               ("nod", dict(eyes="rest", mouth="smile", brows=-0.2)),
               ("oh", dict(eyes="open", mouth="o", brows=0.9, wide=1.08))]
    for nm, f in faces_g:
        gp.set_face(**f)
        shot(sc, cam, "face_grandpa_" + nm, out, 300, 300, (20.0, 0, 1.6), 0.56, (0, -1, 0.05), line=0.8)
    if variant == "storybook":      # the storybook eyes turn without the head
        sami.set_face(eyes="open", mouth="smile", brows=0.3)
        for nm, (yw, pt) in (("ahead", (0, 0)), ("left", (-30, 0)), ("right", (30, 0)), ("up", (0, 24)), ("down", (0, -22))):
            sami.look(yw, pt)
            shot(sc, cam, "eyes_sami_" + nm, out, 440, 220, (0.0, 0, 0.705), 0.3, (0, -1, 0.05))
        sami.look(0, 0)
    # 3. key poses
    sami.set_face(eyes="open", mouth="grin", brows=0.6)
    sami.root.rotation_euler = (0, 0, math.radians(-32))
    sami.set_pose(hip=(0, -0.02, 0.035), lean=16, head=(10, 8, 0), l_hand=(0.34, 0.03, 0.58), r_hand=(-0.34, 0.03, 0.52),
                  l_bend=(0, 0, 1), r_bend=(0, 0, 1), l_foot=(0.07, -0.15, 0.085), r_foot=(-0.07, 0.17, 0.2),
                  r_knee=(0, -1, 0.3))
    shot(sc, cam, "pose_sami_run", out, 420, 620, (0, 0, 0.98), 420 / PXM, (0, -1, 0.06))
    gp.set_face(eyes="open", mouth="smile", brows=0.1)
    gp.root.rotation_euler = (0, 0, math.radians(-62))
    gp.set_pose(lean=8, head=(14, -4, 0), l_hand=(0.27, -0.3, 0.98), stick=(0.3, -0.5, 0.0),
                r_foot=(-0.09, -0.2, 0.075), l_foot=(0.09, 0.14, 0.075), l_knee=(0.1, -1, 0.1))
    shot(sc, cam, "pose_grandpa_steptap", out, 420, 620, (20.0, 0, 0.98), 420 / PXM, (0, -1, 0.06))
    # hand in hand: the heart of the story
    sami.root.location = (20 - 0.56, -0.04, 0)
    sami.root.rotation_euler = (0, 0, math.radians(-12))
    gp.root.rotation_euler = (0, 0, math.radians(-12))
    sami.set_pose(hip=(0, 0, 0), lean=0, head=(26, 20, -6), l_hand=(0.2, -0.02, 0.66), l_bend=(0.3, 0.3, -1),
                  r_hand=None, r_bend=(-0.5, 0.4, -0.6), l_foot=None, r_foot=None, r_knee=(-0.1, -1, 0.1))
    sami.set_face(eyes="open", mouth="grin", brows=0.5)
    gp.set_pose(hip=(0, 0, -0.03), lean=9, head=(-24, -16, 5), r_hand=(-0.4, -0.06, 0.69), r_bend=(-1, 0.2, 0.2),
                l_hand=(0.3, -0.16, 0.95), stick=(0.36, -0.24, 0.0), r_foot=None, l_foot=None)
    gp.set_face(eyes="happy", mouth="smile", brows=0.2)
    shot(sc, cam, "pose_together", out, 540, 620, (19.78, 0, 0.98), 540 / PXM, (0.2, -1, 0.06))
    hide(sami, True)
    hide(gp, True)
    import json
    S, G, T = characters.SAMI, characters.GRANDPA, presets.TIMES["morning"]
    pal = {
        "Sami": [("skin", S["skin"]), ("cheek", S["blush"]), ("curls", S["hair"]), ("eyes", S["eye_col"]),
                 ("T-shirt", S["top"]), ("trim", S["trim"]), ("shorts", S["bottom"]), ("sandals", S["sole"])],
        "Grandpa": [("skin", G["skin"]), ("hair, beard", G["hair"]), ("brows", G["brow"]), ("eyes", G["eye_col"]),
                    ("glasses", G["glasses"][2]), ("jumper", G["top"]), ("knit line", G["top_pattern"]["color"]),
                    ("collar, cuffs", G["trim"]), ("trousers", G["bottom"]), ("shoes", G["shoe"]),
                    ("stick", G["stick"])],
        "World, morning": [("outline ink", T["ink"]), ("shadow tint", T["shade"]), ("sky top", T["sky"][0]),
                           ("sky low", T["sky"][2]), ("grass", T["ground"]["grass"]),
                           ("grass mark", T["ground"]["grass_mark"]), ("hill low", T["ground"]["hill"][0]),
                           ("hill mid", T["ground"]["hill"][1]), ("hill top", T["ground"]["hill"][2]),
                           ("path", T["ground"]["path"]), ("anemone", "#f23a3a"), ("butterfly", "#ffd92e"),
                           ("fence wood", "#ffb24d"), ("tree leaf", "#22b05c")],
    }
    if variant == "storybook":
        from toon import storybook, storybook_world
        A, GR = storybook.TIMES["afternoon"], storybook.GROUND
        pal["Sami"].insert(3, ("iris", S.get("iris", "#7a4a22")))
        pal["Grandpa"].insert(3, ("iris", G.get("iris", "#7a4a22")))
        del pal["World, morning"]
        pal["Light, afternoon"] = [("sun", A["sun"]), ("sky fill", A["amb_sky"][0]), ("ground bounce", A["amb_ground"][0]),
                                   ("sky top", A["sky"][0]), ("sky low", A["sky"][2]), ("haze", A["haze"])]
        pal["Garden"] = [("grass", GR["grass"]), ("path", GR["path"]), ("leaf", "#4f9a2f"), ("leaf, light", "#86bf3c"),
                         ("bark", "#8b6244"), ("fence", "#b98a58"), ("roof tile", "#c9623a"), ("wall", "#f0d28a"),
                         ("door", "#4f7f86")] + [("flower %d" % (i + 1), c) for i, c in enumerate(storybook_world.PETALS[:6])]
    json.dump(pal, open(os.path.join(out, "palette.json"), "w"), indent=1)
    # 4. small creatures and the flower
    lf = props.leaf((40, 0, 0.5), length=0.16, turn=65, tilt=8)
    props.ladybird((40.0, 0.0, 0.512), size=0.026, turn=60)
    shot(sc, cam, "cr_ladybird", out, 300, 300, (40, 0, 0.52), 0.2, (0.25, -1, 0.5), line=0.8)
    props.butterfly((50, 0, 0.5), size=0.06, tilt=80, flap=18)
    shot(sc, cam, "cr_butterfly", out, 300, 300, (50, 0, 0.5), 0.2, (0.15, -1, 0.1), line=0.8)
    props.bee((60, 0, 0.5), size=0.035, turn=40)
    shot(sc, cam, "cr_bee", out, 300, 300, (60, 0, 0.5), 0.14, (0.1, -1, 0.3), line=0.8)
    props.anemone((70, 0, 0), height=0.3, size=0.07, seed=1)
    shot(sc, cam, "cr_anemone", out, 300, 300, (70, 0, 0.2), 0.42, (0, -1, 0.15), line=0.8)


if __name__ == "__main__":
    main()
