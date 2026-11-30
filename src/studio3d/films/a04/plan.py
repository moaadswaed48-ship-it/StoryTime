"""A04 "Slow, Slow, Together": the film plan as data. Writes docs/film/a04/shots.json and cues.json.

    python3 src/studio3d/films/a04/plan.py            # writes both files and prints a summary

cues.json is the film's one timing source (director skill). This script is only how it is authored: shot lengths
and key moments are written here in frames relative to each shot, the walks ("moves") are written here once, and the
footstep and stick-tap sounds are computed from those same walks with toon/gait.py, so a foot and its sound land on
the same frame. The scene code (film.py) and the sound code (sound.mjs) read the JSON files, never this script.
Plain Python, no Blender.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, "src", "studio3d"))
sys.path.insert(0, HERE)

from toon import gait  # noqa: E402
import land  # noqa: E402

OUT = os.path.join(REPO, "docs", "film", "a04")
FPS = 24

# ------------------------------------------------------------------ shots: (id, name, seconds, fields)
SHOTS = [
    ("S1", "Morning on the green hill", 8, dict(
        framing="wide", angle="child-eye", lens_mm=30, move="locked", focus="deep; the near flowers soft",
        characters=["grandpa", "sami"],
        action="The layered green hill in morning sun, the red patch on its top. 2.5 s with only the clouds and "
               "the flowers moving, then Grandpa and Sami walk in side by side from the left and stop at the foot "
               "of the path, turning a little toward each other.",
        emotion="Calm; a promise of something up there.",
        eyeline="Both look ahead along the path while walking; at the stop Sami looks up at Grandpa.",
        screen={"grandpa": "L>R", "sami": "L>R"},
        why="A held establishing picture tells a 2-year-old where we are before anything happens: the hill, the "
            "path and the red top that the whole film climbs to. Locked camera: one thing moves at a time.")),
    ("S2", "Look, up there", 8, dict(
        framing="two-shot", angle="child-eye", lens_mm=50, move="locked", focus="both faces; background soft",
        characters=["grandpa", "sami"],
        action="Grandpa lifts his right arm and points up the hill (frame right, up). Then Sami's head turns slowly "
               "to follow; his mouth opens in a small 'o'. Hold on his face.",
        emotion="Wonder, a little secret shared.",
        eyeline="Grandpa looks up frame right along his arm; Sami first looks at Grandpa, then turns to look up "
                "frame right where he points.",
        why="Medium two-shot at Sami's eye height so the child watching stands with Sami; the point goes out of "
            "frame toward the hill already shown in S1, so the eye follows it.")),
    ("S3", "I'm going up!", 7, dict(
        framing="wide", angle="child-eye", lens_mm=32, move="pan", focus="Sami",
        characters=["grandpa", "sami"],
        action="Sami bursts off up the path like a little plane, arms out; the camera pans with him (the one fast "
               "move of the film). Grandpa stays still at the left edge, then leaves the frame as the pan goes.",
        emotion="Pure speed and fun.",
        eyeline="Sami looks ahead up the hill; Grandpa watches him go.",
        screen={"sami": "L>R"},
        why="The only fast camera move, kept for the one fast feeling of the story; Sami grows smaller up the hill so "
            "the distance between the two is felt.")),
    ("S4", "Stop! Where is Grandpa?", 8, dict(
        framing="full", angle="low", lens_mm=40, move="locked", focus="Sami",
        characters=["sami"],
        action="Sami runs in from the left onto a small bump, stops dead (a squash and a wobble), stands still, then "
               "turns round on screen to face down the hill. A small worried brow. Hold.",
        emotion="A first moment of noticing; a small, safe worry.",
        eyeline="Ahead while running; after the turn, down the hill (frame left), his face turned three-quarters toward us, slightly down.",
        screen={"sami": "L>R"}, crossing="Sami turns round on screen (through facing the camera) and then looks "
                                         "frame left; he does not travel that way in this shot.",
        why="Locked low camera: the stillness after the run is the point, so the camera stops with him. The turn "
            "is shown on screen so the change of direction is clear.")),
    ("S5", "Far, far down the hill", 8, dict(
        framing="over-shoulder", angle="high", lens_mm=35, move="locked", focus="deep; Grandpa and Sami both sharp",
        characters=["sami", "grandpa"],
        action="Over Sami's shoulder (his hand shading his eyes) we look down the hill: far below, small, Grandpa "
               "climbs slowly toward us, stick, step, stick, step.",
        emotion="Two speeds: he is fast, Grandpa is slow and far.",
        eyeline="Sami looks down the hill at Grandpa; Grandpa looks down at the path ahead.",
        screen={"grandpa": "L>R"}, crossing="Neutral shot: Grandpa walks toward the camera (head-on), so no screen "
                                             "direction is shown; it replaces the story's split frame.",
        why="One deep picture does the job of the story's split frame (Sami near and still, Grandpa far and slow) "
            "and stays simple for a 2-year-old: his rust jumper is easy to find on the green.")),
    ("S6", "Come on, Grandpa!", 6, dict(
        framing="medium", angle="child-eye", lens_mm=50, move="locked", focus="Sami",
        characters=["sami"],
        action="Sami cups his hands round his mouth and calls down the hill, rising on his toes.",
        emotion="Bright, eager.",
        eyeline="Down the hill, frame left and slightly down.",
        why="Close enough to read the cupped hands; he faces frame left, toward where Grandpa is, so the next shot "
            "can answer him.")),
    ("S7", "Grandpa waves", 6, dict(
        framing="medium", angle="low", lens_mm=50, move="locked", focus="Grandpa",
        characters=["grandpa"],
        action="Grandpa, standing on the slope, lifts his face up the hill, smiles and waves his free right hand.",
        emotion="Warm, patient, unhurried.",
        eyeline="Up the hill, frame right and up (matching Sami's look down in S6).",
        screen={"grandpa": "L>R"},
        why="The reverse of S6 at a low angle from up the slope: his look meets Sami's, and his calm answers "
            "Sami's hurry.")),
    ("S8", "Step... tap", 8, dict(
        framing="close", angle="ground", lens_mm=50, move="truck", focus="the stick tip and the shoes",
        characters=["grandpa"],
        action="Low and close on Grandpa's feet and stick, side-on, moving up the path: the stick lands, then the "
               "foot, slow and even, again and again.",
        emotion="Slow, even, untroubled.",
        eyeline="Feet only; no face in this shot.",
        screen={"grandpa": "L>R"},
        why="The story's rhythm made visible: the camera trucks exactly at his pace, so the frame itself feels "
            "his slowness.")),
    ("S9", "Let's go together", 9, dict(
        framing="medium", angle="child-eye", lens_mm=45, move="locked + push", focus="the joined hands",
        characters=["grandpa", "sami"],
        action="Sami runs back down from the right to Grandpa, stops, turns and puts his small hand into "
               "Grandpa's big hand. The camera pushes in slowly on the joined hands and holds there.",
        emotion="The turn of the story: tenderness.",
        eyeline="Sami looks up at Grandpa's face (frame right, up); Grandpa looks down at Sami (frame left, down).",
        screen={"sami": "R>L", "grandpa": "L>R"},
        crossing="Seen from up the path in front of them: Sami runs back down past the camera into depth (from "
                 "the right), turns round to face us and up the hill; from S10 on, side views are L>R again.",
        why="From up the path, so both faces turn toward us when Sami takes the hand; locked while he arrives, "
            "then the only slow push-in of the film moves to the hands, the heart of the story.")),
    ("S10", "Slow, slow, together", 7, dict(
        framing="wide", angle="child-eye", lens_mm=35, move="truck", focus="both",
        characters=["grandpa", "sami"],
        action="From the side and a little ahead, the two walk up the hill hand in hand: Grandpa's long slow "
               "steps with the stick, Sami's little quick ones. The camera trucks exactly at their pace.",
        emotion="Content, rhythmic.",
        eyeline="Both look ahead up the path; once, Sami glances up at Grandpa.",
        screen={"grandpa": "L>R", "sami": "L>R"},
        why="From now on the camera moves only as fast as they walk: the film itself slows down.")),
    ("S11", "A butterfly", 8, dict(
        framing="two-shot", angle="child-eye", lens_mm=40, move="locked", focus="Sami's face",
        characters=["grandpa", "sami"],
        action="Hand in hand they walk toward us up the path and stop. A yellow butterfly lifts out of the grass "
               "and flutters in front of Sami's nose. Sami stops completely, mouth a small 'o'; Grandpa stops with "
               "him. Only the butterfly moves.",
        emotion="Discovery: going slowly, the world opens up.",
        eyeline="Sami follows the butterfly up to his nose (toward us, a little frame right); Grandpa looks down "
                "at it.",
        screen={"grandpa": "L>R", "sami": "L>R"},
        crossing="Head-on: they walk toward the camera up the path (a neutral shot).",
        why="From up the path, so Sami (left) and Grandpa (right) stand apart in the picture with their joined "
            "hands between them, and the butterfly flutters between them and us. Locked, so the small flutter is "
            "the only motion.")),
    ("S12", "A ladybird on a leaf", 8, dict(
        framing="insert", angle="ground", lens_mm=35, move="locked", focus="the ladybird; the two faces soft "
                                                                           "behind",
        characters=["grandpa", "sami"],
        action="Ground level, a big leaf; a red ladybird walks slowly across it. Behind, soft and large, the two "
               "faces lean in to look. Nobody touches it.",
        emotion="Hush, wonder.",
        eyeline="Both look down at the ladybird (toward the camera, slightly down).",
        screen={"sami": "L>R"},
        why="Low, at the leaf's height and close to it, so the small thing is big; a 35 mm lens keeps the two "
            "faces in the picture, soft behind, showing who is looking without taking the eye away from it.")),
    ("S13", "Buzz! A bee in a flower", 7, dict(
        framing="medium", angle="child-eye", lens_mm=40, move="locked", focus="Sami and the flower",
        characters=["grandpa", "sami"],
        action="A round bee bumbles into a red anemone and wiggles in it. Sami, crouched at a careful distance with "
               "his hands on his knees, giggles; Grandpa stands just behind, leaning on his stick, smiling down.",
        emotion="Playful.",
        eyeline="Sami looks at the bee in the flower (frame right); Grandpa looks down at Sami.",
        screen={"sami": "L>R", "grandpa": "L>R"},
        why="A careful distance kept visible in the picture: we look, we do not touch.")),
    ("S14", "The top", 9, dict(
        framing="wide", angle="low", lens_mm=28, move="crane-up + settle", focus="deep",
        characters=["grandpa", "sami"],
        action="Behind the two as they take the last steps to the top; the camera rises slowly over them and the "
               "whole hilltop of red anemones fills the picture. Sami flings his free arm wide.",
        emotion="Joy: the big reveal.",
        eyeline="Both look out over the red field.",
        screen={"grandpa": "L>R", "sami": "L>R"},
        crossing="Seen from behind (a neutral shot), walking into the picture.",
        why="The film's memorable moment: a slow crane that turns the small red patch of S1 into a whole field.")),
    ("S15", "A warm rock", 8, dict(
        framing="two-shot", angle="child-eye", lens_mm=45, move="locked", focus="both faces",
        characters=["grandpa", "sami"],
        action="They sit side by side on the big warm rock. Grandpa breathes out slowly, eyes closed. Then Sami "
               "leans his whole body against Grandpa's arm and breathes out too, copying him. Hold still.",
        emotion="Rest, contentment.",
        eyeline="Grandpa: eyes closed, face up to the sun; Sami looks up at Grandpa, then closes his eyes too.",
        why="Faces front and the red field behind: the reward of the climb. The camera stays still so the breath "
            "is the only motion.")),
    ("S16", "The ladybird crosses", 9, dict(
        framing="medium-close", angle="high", lens_mm=40, move="locked", focus="the hands and both faces",
        characters=["grandpa", "sami"],
        action="Closer and from a little above: the two rest on the rock, eyes closed, smiling, their hands side "
               "by side on the warm stone. The red ladybird walks off Grandpa's big hand and onto Sami's small "
               "one, where they touch.",
        emotion="Still and warm.",
        eyeline="Both rest with eyes closed, faces turned a little up to the sun.",
        screen={"sami": "R>L"}, crossing="Only the ladybird travels (from Grandpa's hand, frame right, to Sami's, "
                                          "frame left); the people do not move.",
        why="The book's last picture, kept readable: both sleeves, both faces and the two hands in one calm "
            "picture, so a small child sees whose hands they are while the ladybird walks from one to the other.")),
    ("S17", "Closing picture", 8, dict(
        framing="wide", angle="low", lens_mm=30, move="locked", focus="deep; a near flower soft",
        characters=["grandpa", "sami"],
        action="Wide: the two small figures side by side on the rock on the red hilltop. A ladybird on a near "
               "flower opens its wings and flies off. Then nothing moves; the picture holds while the music ends.",
        emotion="Peace; the end.",
        eyeline="Both look out over the hill toward the camera.",
        why="End on an echo of the opening: a wide, still picture of the place, now with the two together at the "
            "top. Held 6 s, then the film stops.")),
]

# key actions: (shot, id, frame relative to the shot's first frame (even = a drawing), what)
ACTIONS = [
    ("S1", "walk_in", 60, "Grandpa and Sami step into the picture from the left."),
    ("S1", "arrive", 168, "Both stop at the foot of the path."),
    ("S2", "point", 36, "Grandpa's arm reaches its full point up the hill."),
    ("S2", "sami_looks", 132, "Sami's head has turned up to the hill; mouth a small 'o'."),
    ("S3", "burst", 48, "Sami pushes off and runs."),
    ("S4", "stop_dead", 36, "Sami's feet plant: he stops dead on the bump."),
    ("S4", "turn_round", 82, "Sami has turned round to face down the hill."),
    ("S6", "call", 24, "Sami's cupped hands reach his mouth: he calls."),
    ("S7", "wave", 60, "Grandpa's hand is up: the wave."),
    ("S9", "run_back", 12, "Sami runs in from the right."),
    ("S9", "take_hand", 120, "Sami's hand is in Grandpa's hand (the turn of the story)."),
    ("S11", "stop_look", 48, "Both stop."),
    ("S11", "butterfly_up", 72, "The butterfly lifts out of the grass."),
    ("S11", "butterfly_nose", 104, "The butterfly is in front of Sami's nose."),
    ("S12", "ladybird_walk", 12, "The ladybird starts across the leaf."),
    ("S12", "lean_in", 36, "The two faces have leaned in behind the leaf."),
    ("S13", "bee_lands", 36, "The bee bumps into the flower and wiggles."),
    ("S13", "giggle", 72, "Sami giggles."),
    ("S14", "reach_top", 60, "They take the last step onto the top."),
    ("S14", "arm_wide", 96, "Sami's free arm is flung wide."),
    ("S15", "sigh", 48, "Grandpa breathes out: shoulders drop, eyes closed."),
    ("S15", "sami_copies", 108, "Sami leans on Grandpa's arm and breathes out too."),
    ("S16", "ladybird_cross", 96, "The ladybird steps from Grandpa's hand onto Sami's."),
    ("S17", "fly_off", 24, "The ladybird opens its wings and flies off."),
    ("S17", "still_from", 48, "Nothing moves from here: the closing picture."),
]

# walks: one straight line each. who, gait, start point (x, y) on the land, heading (90 = up the hill, +X),
# start / stop frames relative to the shot, speed m/s. Contact sounds are computed from these.
MOVES = [
    dict(shot="S1", who="grandpa", gait="ELDER_STICK", at=[-6.9, 0.0], heading=90, start=60, stop=168, speed=0.84,
         ease_in=0.3, ease_out=0.9),
    dict(shot="S1", who="sami", gait="TODDLER_WALK", at=[-6.75, -0.52], heading=90, start=60, stop=168, speed=0.84,
         ease_in=0.3, ease_out=0.9),
    dict(shot="S3", who="sami", gait="TODDLER_RUN", at=None, heading=90, start=48, stop=200, speed=2.2,
         ease_in=0.45, ease_out=0.5),
    dict(shot="S4", who="sami", gait="TODDLER_RUN", at=[22.2, -0.55], heading=90, start=-12, stop=36, speed=2.2,
         ease_in=0.2, ease_out=0.28),
    dict(shot="S5", who="grandpa", gait="ELDER_STICK", at=[8.6, 0.0], heading=90, start=6, stop=230, speed=0.36,
         ease_in=0.6, ease_out=0.6),
    dict(shot="S8", who="grandpa", gait="ELDER_STICK", at=[11.4, 0.0], heading=90, start=10, stop=230, speed=0.36,
         ease_in=0.9, ease_out=0.6),
    dict(shot="S9", who="sami", gait="TODDLER_RUN", at=[19.4, -0.52], heading=-90, start=-6, stop=84, speed=1.5,
         ease_in=0.2, ease_out=0.75),
    dict(shot="S10", who="grandpa", gait="ELDER_STICK", at=[30.0, 0.0], heading=90, start=-60, stop=230, speed=0.4,
         ease_in=0.5, ease_out=0.6),
    dict(shot="S10", who="sami", gait="TODDLER_WALK", at=[30.0, -0.5], heading=90, start=-60, stop=230, speed=0.4,
         ease_in=0.5, ease_out=0.6),
    dict(shot="S11", who="grandpa", gait="ELDER_STICK", at=[37.0, 0.0], heading=90, start=-30, stop=48, speed=0.4,
         ease_in=0.3, ease_out=0.9),
    dict(shot="S11", who="sami", gait="TODDLER_WALK", at=[37.0, -0.5], heading=90, start=-30, stop=48, speed=0.4,
         ease_in=0.3, ease_out=0.9),
    dict(shot="S14", who="grandpa", gait="ELDER_STICK", at=[56.0, 0.0], heading=90, start=-30, stop=60, speed=0.42,
         ease_in=0.3, ease_out=0.9),
    dict(shot="S14", who="sami", gait="TODDLER_WALK", at=[56.0, -0.5], heading=90, start=-30, stop=60, speed=0.42,
         ease_in=0.3, ease_out=0.9),
]

QUIET = [  # (shot, line id, rel first, rel last, what keeps moving)
    ("S1", "f01", 12, 58, "clouds drift, flowers sway; the walk-in can start later"),
    ("S2", "f02", 40, 110, "Grandpa holds the point and breathes; Sami blinks; Sami's turn waits"),
    ("S3", "f03", 4, 44, "Sami bounces on his toes before the burst"),
    ("S3", "f04", 72, 150, "Sami keeps running up the hill"),
    ("S4", "f05", 90, 130, "Sami breathes, blinks"),
    ("S5", "f06", 40, 150, "Grandpa keeps climbing, stick, step"),
    ("S6", "f07", 28, 80, "Sami bobs on his toes, hands cupped"),
    ("S8", "f08", 60, 160, "the step-tap goes on"),
    ("S9", "f09", 168, 214, "the held hands; both breathe"),
    ("S10", "f10", 10, 90, "the slow walk goes on"),
    ("S11", "f11", 106, 144, "the butterfly flutters by his nose"),
    ("S12", "f12", 30, 90, "the ladybird keeps walking"),
    ("S13", "f13", 40, 110, "the bee wiggles in the flower"),
    ("S14", "f14", 150, 204, "flowers sway; Sami's arm stays wide"),
    ("S15", "f15", 50, 96, "Grandpa's slow breath"),
    ("S16", "f16", 30, 66, "the ladybird walks on Grandpa's hand"),
    ("S16", "f17", 72, 108, "the ladybird reaches the fingers"),
]

DISSOLVE = ("S14", "S15", 6)       # 12-frame dissolve: the time skip from arriving to sitting


def build():
    shots, f = [], 1
    for sid, name, secs, fields in SHOTS:
        n = secs * FPS
        sh = dict(id=sid, name=name, first=f, last=f + n - 1, render_first=f, render_last=f + n - 1, sync={})
        sh.update(framing=fields["framing"], angle=fields["angle"], lens_mm=fields["lens_mm"], move=fields["move"],
                  focus=fields["focus"], characters=fields["characters"], light="afternoon",
                  action=fields["action"], emotion=fields["emotion"], eyeline=fields["eyeline"])
        if "screen" in fields:
            sh["screen"] = fields["screen"]
        if "crossing" in fields:
            sh["crossing"] = fields["crossing"]
        sh["why"] = fields["why"]
        shots.append(sh)
        f += n
    total = f - 1
    by = {s["id"]: s for s in shots}
    a, b, half = DISSOLVE
    cutf = by[b]["first"]
    by[a]["render_last"] = cutf + half - 1
    by[b]["render_first"] = cutf - half
    by[a]["_render_last"] = "Keeps drawing %d frames for the dissolve into %s." % (half, b)
    by[b]["_render_first"] = "Starts drawing %d frames early for the dissolve from %s." % (half, a)

    actions = []
    for sid, aid, rel, what in ACTIONS:
        fr = by[sid]["first"] + rel
        actions.append(dict(id=aid, frame=fr, shot=sid, what=what))
        by[sid]["sync"][aid] = fr

    # walks and the sounds of their feet
    moves, foley = [], []
    end_pos = {}
    for m in MOVES:
        sh = by[m["shot"]]
        mv = dict(m)
        mv["start"] = sh["first"] + m["start"]
        mv["stop"] = sh["first"] + m["stop"]
        if mv["at"] is None:                      # carries on from the end of an earlier walk
            mv["at"] = end_pos[m["who"]]
        tr = gait.Travel(mv["start"], mv["stop"], mv["speed"], mv["ease_in"], mv["ease_out"])
        d = tr.total()
        import math
        h = math.radians(mv["heading"])
        endp = [round(mv["at"][0] + math.sin(h) * d, 3), round(mv["at"][1] - math.cos(h) * d, 3)]
        mv["_ends_at"] = endp
        mv["_distance_m"] = round(d, 3)
        end_pos[m["who"]] = endp
        moves.append(mv)
        g = getattr(gait, mv["gait"])
        lo, hi = sh["render_first"], sh["render_last"]
        for fr, foot in gait.contacts(g, tr, max(lo, mv["start"]), hi, step=2):
            if not lo <= fr <= hi:
                continue
            x = mv["at"][0] + math.sin(h) * tr.dist(fr)
            if foot == "stick":
                foley.append(dict(id="%s-%s-tap-%d" % (sh["id"], m["who"], fr), layer="foley", frame=fr,
                                  what="stick tip on the path", sfx=dict(name="cane", gain=0.3, pitch=1.0)))
            else:
                light = m["who"] == "sami"
                run = mv["gait"] == "TODDLER_RUN"
                foley.append(dict(id="%s-%s-step-%s-%d" % (sh["id"], m["who"], foot, fr), layer="foley", frame=fr,
                                  what=("little running footstep" if run else "small footstep" if light
                                        else "slow footstep") + " on grass",
                                  sfx=dict(name="step", ground="grass", weight=0.25 if light else 0.8,
                                           gain=(0.34 if run else 0.26) if light else 0.42)))
    return shots, total, by, actions, moves, foley


def sounds_fixed(by):
    F = lambda sid, rel: by[sid]["first"] + rel  # noqa: E731
    last = by["S17"]["last"]
    s = [
        dict(id="amb-birds", layer="ambience", first=1, last=last, what="morning birdsong, far",
             sfx=dict(name="birds", gain=0.16)),
        dict(id="amb-wind", layer="ambience", first=1, last=last, what="soft wind in the grass",
             sfx=dict(name="wind", gain=0.22)),
        dict(id="amb-wind-flowers", layer="ambience", first=F("S14", 0), last=last,
             what="wind in the flowers on the top, a little fuller", sfx=dict(name="wind", gain=0.14)),
        dict(id="amb-bees-far", layer="ambience", first=F("S15", 0), last=F("S15", 190),
             what="bees far off", sfx=dict(name="bee", gain=0.05, pitch=1.3)),
        dict(id="m-walk", layer="music", first=1, last=by["S2"]["last"],
             what="a slow walking tune on a plucked string, harp under it; enters after the held opening"),
        dict(id="m-run", layer="music", first=F("S3", 40), last=F("S4", 30),
             what="the tune speeds up and skips (eighth notes), then stops when he stops"),
        dict(id="m-held", layer="music", first=F("S4", 40), last=by["S6"]["last"],
             what="one held, soft note: the noticing"),
        dict(id="m-patient", layer="music", first=by["S7"]["first"], last=F("S9", 70),
             what="sparse plucks on the step-tap rhythm, unhurried"),
        dict(id="m-warm", layer="music", frame=F("S9", 120), for_="take_hand",
             what="the tune returns, warm and slow, the moment the hands join (first sound after the near-silence)"),
        dict(id="m-together", layer="music", first=F("S9", 121), last=by["S13"]["last"],
             what="the walking tune, slow, in step with them"),
        dict(id="m-swell", layer="music", first=by["S14"]["first"], last=by["S14"]["last"],
             what="the music opens up softly at the top, never loud"),
        dict(id="m-rest", layer="music", first=by["S15"]["first"], last=F("S17", 47),
             what="the walking tune, very soft, on a single string"),
        dict(id="m-last", layer="music", frame=F("S17", 48), for_="still_from",
             what="the last note of the tune; it rings out over the still picture"),
        # foley tied to key actions
        dict(id="fx-arrive", layer="foley", frame=F("S1", 168), for_="arrive", what="the last two steps settle",
             sfx=dict(name="step", ground="grass", weight=0.5, gain=0.3)),
        dict(id="fx-walk-in", layer="foley", frame=F("S1", 60), for_="walk_in", what="first rustle of the grass",
             sfx=dict(name="rustle", gain=0.18, dur=0.6)),
        dict(id="fx-point", layer="foley", frame=F("S2", 30), for_="point", what="jumper sleeve rustle as the arm lifts",
             sfx=dict(name="rustle", gain=0.12, dur=0.5)),
        dict(id="fx-bird-call", layer="ambience", frame=F("S2", 44), what="a single bird call, near",
             sfx=dict(name="birds", gain=0.3, dur=1.2, seed=41)),
        dict(id="fx-look", layer="foley", frame=F("S2", 130), for_="sami_looks", what="a tiny soft bell: wonder",
             sfx=dict(name="bell", gain=0.1, pitch=1.5)),
        dict(id="fx-burst", layer="foley", frame=F("S3", 46), for_="burst", what="a soft whoosh as he takes off",
             sfx=dict(name="whoosh", gain=0.32, dur=0.6)),
        dict(id="fx-stop", layer="foley", frame=F("S4", 36), for_="stop_dead", what="feet skid to a stop on grass",
             sfx=dict(name="step", ground="sand", weight=0.4, gain=0.45)),
        dict(id="fx-turn", layer="foley", frame=F("S4", 80), for_="turn_round", what="a small shuffle as he turns",
             sfx=dict(name="rustle", gain=0.16, dur=0.4)),
        dict(id="fx-call", layer="foley", frame=F("S6", 24), for_="call",
             what="a small echo on the call (two soft bell notes standing in until the voice)",
             sfx=dict(name="bell", gain=0.09, pitch=1.2)),
        dict(id="fx-wave", layer="foley", frame=F("S7", 58), for_="wave", what="sleeve rustle of the wave",
             sfx=dict(name="rustle", gain=0.12, dur=0.5)),
        dict(id="fx-runback", layer="foley", frame=F("S9", 12), for_="run_back", what="footsteps downhill begin",
             sfx=dict(name="rustle", gain=0.14, dur=0.4)),
        dict(id="fx-hand", layer="foley", frame=F("S9", 120), for_="take_hand", what="a tiny soft touch",
             sfx=dict(name="pop", gain=0.08, pitch=0.8)),
        dict(id="fx-stop-look", layer="foley", frame=F("S11", 48), for_="stop_look", what="the last steps settle",
             sfx=dict(name="step", ground="grass", weight=0.4, gain=0.25)),
        dict(id="fx-flutter", layer="foley", frame=F("S11", 72), for_="butterfly_up", what="a soft flutter",
             sfx=dict(name="rustle", gain=0.1, dur=0.9, seed=77)),
        dict(id="fx-chime", layer="foley", frame=F("S11", 104), for_="butterfly_nose", what="a light chime",
             sfx=dict(name="bell", gain=0.12, pitch=1.8)),
        dict(id="fx-tick", layer="foley", frame=F("S12", 12), for_="ladybird_walk",
             what="a tiny tick of ladybird feet (very soft)", sfx=dict(name="pop", gain=0.035, pitch=2.4)),
        dict(id="fx-lean", layer="foley", frame=F("S12", 34), for_="lean_in", what="clothes rustle as they lean in",
             sfx=dict(name="rustle", gain=0.08, dur=0.7)),
        dict(id="fx-bee", layer="foley", frame=F("S13", 6), what="a bee buzzing in and wiggling",
             for_="bee_lands", sfx=dict(name="bee", gain=0.28, dur=4.5)),
        dict(id="fx-giggle", layer="foley", frame=F("S13", 72), for_="giggle", what="Sami's giggle (wordless chirps)",
             sfx=dict(name="laugh", gain=0.22, count=5, pitch=1.15)),
        dict(id="fx-top", layer="foley", frame=F("S14", 60), for_="reach_top", what="a breath of wind over the top",
             sfx=dict(name="wind", gain=0.2, dur=3.0, seed=91)),
        dict(id="fx-arm", layer="foley", frame=F("S14", 94), for_="arm_wide", what="a soft whoosh of the arm",
             sfx=dict(name="whoosh", gain=0.14, dur=0.5)),
        dict(id="fx-sigh", layer="foley", frame=F("S15", 40), for_="sigh", what="a long, happy breath out",
             sfx=dict(name="breath", gain=0.32, dur=1.6, pitch=0.85)),
        dict(id="fx-sigh2", layer="foley", frame=F("S15", 104), for_="sami_copies", what="Sami's small breath out",
             sfx=dict(name="breath", gain=0.24, dur=1.1, pitch=1.5)),
        dict(id="fx-tick2", layer="foley", frame=F("S16", 96), for_="ladybird_cross", what="a tiny tick as it crosses",
             sfx=dict(name="pop", gain=0.035, pitch=2.6)),
        dict(id="fx-flyoff", layer="foley", frame=F("S17", 24), for_="fly_off", what="a tiny flutter of wings",
             sfx=dict(name="rustle", gain=0.08, dur=0.5, seed=88)),
    ]
    for x in s:                       # "for" is a Python keyword; written as for_ above
        if "for_" in x:
            x["for"] = x.pop("for_")
    return s


def main():
    shots, total, by, actions, moves, foley = build()
    S = {
        "_help": "Shot table of A04. Authored by src/studio3d/films/a04/plan.py (edit there, then run it). Fields: "
                 ".claude/skills/storytime-director/templates/SCHEMA.md. Frame N starts at (N - 1) / 24 s.",
        "title": "Slow, Slow, Together", "story": "a04", "ageGroup": "2-3", "purpose": "film", "fps": FPS,
        "width": 1280, "height": 720, "frames": total,
        "cast": {
            "_help": "Real heights in metres (toon kit, STYLE-TOON.md section 2): Grandpa is exactly twice Sami. "
                     "Palette hex values from content/stories/a04/cast.json.",
            "sami": {"height_m": 0.90, "palette": ["#c98b5f skin", "#2b1a14 curls", "#5aa7d6 T-shirt",
                                                   "#ffffff trim", "#e8b84a shorts", "#8a5a3a sandals"]},
            "grandpa": {"height_m": 1.80, "palette": ["#b47a52 skin", "#eeeae4 hair and beard",
                                                      "#b8643c jumper", "#f2e6cf collar and cuffs",
                                                      "#d9cdb4 trousers", "#5a3a2a shoes", "#3a2a20 glasses",
                                                      "#7a5236 stick"]},
        },
        "light": {
            "afternoon": "The storybook look's warm afternoon light (STYLE-TOON.md section 0.4): one golden sun "
                         "#FFCF8E, 36 degrees up, soft-edged shadows, cool sky fill, warm ground glow, AgX grade. "
                         "For this film the sun is turned once (turn +60) so it comes from up the hill (+X) and a "
                         "little toward the camera side (-Y): the walkers climb toward it and their faces are lit in "
                         "every side view. Fixed in the world, so a cut never moves it.",
        },
        "screenDirection": {
            "rule": "The path runs up the hill to frame right. Going up = L>R in every side view; the camera stays on "
                    "the -Y side of the path (Sami's side, Grandpa's right), so Sami is always nearer the lens "
                    "when they walk hand in hand. Shots from behind or head-on are neutral and say so.",
            "travel": {"grandpa": "L>R", "sami": "L>R"},
        },
        "shots": shots,
    }
    a, b, half = DISSOLVE
    cutf = by[b]["first"]
    sil_first, sil_last = by["S9"]["first"] + 88, by["S9"]["first"] + 118
    C = {
        "_help": "The one timing source of A04 (24 fps; frame N starts at (N - 1) / 24 s). Authored by "
                 "src/studio3d/films/a04/plan.py. Read by film.py (scene), sound.mjs (sound), validate.py, qc.py "
                 "and splice.py. 'moves' are the walks: the scene poses the feet from them and the foley footsteps "
                 "below were computed from the same numbers. 'sfx' on a sound tells sound.mjs which code-made "
                 "effect to use (src/audio/sfx.ts).",
        "story": "a04", "ageGroup": "2-3", "fps": FPS, "frames": total,
        "transitions": [
            {"type": "fade-in", "first": 1, "last": 12},
            {"type": "dissolve", "from": a, "to": b, "first": cutf - half, "last": cutf + half - 1},
            {"type": "fade-out", "first": total - 23, "last": total},
        ],
        "beats": [
            {"id": "setup", "frame": 1, "what": "The hill, the path, the red top; Grandpa points; Sami runs off."},
            {"id": "turn", "frame": by["S9"]["first"] + 120,
             "what": "Sami runs back down and takes Grandpa's hand: slow, slow, together."},
            {"id": "ending", "frame": by["S15"]["first"],
             "what": "On the warm rock at the top; the ladybird walks from Grandpa's hand to Sami's."},
        ],
        "cuts": [{"frame": s["first"], "to": s["id"], **({"type": "dissolve"} if s["id"] == b else {})}
                 for s in shots[1:]],
        "actions": actions,
        "moves": moves,
        "sounds": sounds_fixed(by) + foley,
        "silences": [{"first": sil_first, "last": sil_last,
                      "why": "Near-silence before the turn: music and footsteps stop, only a breath of wind; the "
                             "warm return of the tune as the hands join is the first sound after it."}],
        "quiet": [dict(id="q-" + lid, shot=sid, first=by[sid]["first"] + r0, last=by[sid]["first"] + r1, **{"for": lid},
                       stretch=st) for sid, lid, r0, r1, st in QUIET],
        "holds": [
            {"first": 1, "last": 48, "why": "Held opening picture: only clouds and flowers drift."},
            {"first": by["S17"]["first"] + 48, "last": total,
             "why": "Held closing picture, 6 s, while the music ends; then the film stops. No autoplay."},
        ],
    }
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "shots.json"), "w") as f:
        json.dump(S, f, indent=1, ensure_ascii=False)
        f.write("\n")
    with open(os.path.join(OUT, "cues.json"), "w") as f:
        json.dump(C, f, indent=1, ensure_ascii=False)
        f.write("\n")
    print("frames %d = %.1f s; %d shots; %d foley contacts" % (total, total / FPS, len(shots), len(foley)))
    for m in moves:
        print("move %-4s %-8s %-12s %s -> %s (%.2f m, frames %d-%d)" % (m["shot"], m["who"], m["gait"], m["at"],
                                                                      m["_ends_at"], m["_distance_m"], m["start"],
                                                                      m["stop"]))
    for s in shots:
        print(s["id"], s["first"], s["last"], s["sync"])


if __name__ == "__main__":
    main()
