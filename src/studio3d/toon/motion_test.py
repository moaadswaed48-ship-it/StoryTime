"""Proves the motion helpers: Sami hops with squash and stretch on twos while the camera pushes in and pulls
focus on every frame. Prints one MOTION line per frame and saves every third picture.

    nice -n 5 blender -b --factory-startup -P src/studio3d/toon/motion_test.py -- --out /folder
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from toon import camera, characters, core, materials, outline, presets, props, rig, shapes  # noqa: E402


def main():
    a = sys.argv[sys.argv.index("--") + 1:]
    out = a[a.index("--out") + 1]
    os.makedirs(out, exist_ok=True)
    sc = core.reset_scene()
    materials.set_variant("cel")
    presets.apply(sc, "morning", "cel")
    g = presets.ground_colours("morning")
    props.land(lambda x, y: 0.0, g, extent=(-30, 30, -10, 60), step=6.0)
    props.anemone((-0.35, -1.9, 0), height=0.42, size=0.08, seed=2)
    sami = characters.Character(characters.SAMI, facing=-20)
    sami.set_face(eyes="open", mouth="grin", brows=0.6)
    core.setup_render(sc, "cel", res=(640, 360))
    sc.frame_start, sc.frame_end = 1, 24
    cam = camera.make(sc, "cam", "medium", pos=(0.1, -3.4, 0.6), look_at=(0, 0, 0.55))
    # the camera: a slow push-in and a focus pull from the near flower to Sami, keyed on every frame
    camera.move(cam, [(1, (0.1, -3.4, 0.6)), (24, (0.1, -2.9, 0.6))])
    camera.focus_pull(cam, [(1, (-0.35, -1.9, 0.4)), (6, (-0.35, -1.9, 0.4)), (20, (0, -0.15, 0.6)), (24, (0, -0.15, 0.6))])
    cam.data.dof.aperture_fstop = 2.0

    def draw(f):                       # called with the HELD frame: 1, 1, 3, 3, 5, 5, ...
        z, st = rig.bounce_curve((f - 3) / 16.0, height=0.22, squash_amount=0.3)
        up = min(1.0, z / 0.15)
        sami.set_pose(squash=st, hip=(0, 0, 0),
                      l_hand=(0.2 + 0.1 * up, -0.02, 0.36 + 0.3 * up), r_hand=(-0.2 - 0.1 * up, -0.02, 0.36 + 0.3 * up),
                      l_bend=(0.5, 0.4, -0.6), r_bend=(-0.5, 0.4, -0.6))
        sami.root.location.z = z
        sami.set_face(eyes="happy" if z > 0.05 else "open", mouth="grin", brows=0.6)

    rig.animate_on_twos(sc, draw)
    for f in range(1, 25):
        sc.frame_set(f)
        outline.fit(sc, cam)
        line = "MOTION frame=%02d drawing=%02d sami_z=%.3f stretch=%.3f cam_y=%.4f focus=%.3f" % (
            f, rig.held_frame(f), sami.root.location.z, sami.root.scale.z, cam.location.y, cam.data.dof.focus_distance)
        if f % 3 == 1:
            t = core.render_still(sc, os.path.join(out, "motion_%02d.png" % f))
            line += " drawn_in=%.2fs" % t
        print(line, flush=True)
    rig.clear_handlers()


if __name__ == "__main__":
    main()
