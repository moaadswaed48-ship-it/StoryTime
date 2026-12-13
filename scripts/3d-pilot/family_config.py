"""Writes the build_character.py config of one family member: body proportions read off the approved sheet (below)
plus the shoulder points already drawn for the arm lift (arms/<name>-arms.json).

    family_config.py <name> <front-apose-rgba.png> <out.json> [key=value ...]
"""
import json
import os
import sys

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
# shares of body height, measured on the front view of each sheet: eyebrows, hip joint, knee, ankle, base of the neck
BODY = {
    'sari': dict(brow_z=0.83, hip_z=0.305, knee_z=0.175, ankle_z=0.055, neck_z=0.635, child=True),
    'amir': dict(brow_z=0.8, hip_z=0.30, knee_z=0.17, ankle_z=0.055, neck_z=0.625, child=True),
    'lulu': dict(brow_z=0.82, hip_z=0.30, knee_z=0.17, ankle_z=0.055, neck_z=0.63, child=True),
    'teta': dict(brow_z=0.81, hip_z=0.25, knee_z=0.14, ankle_z=0.05, neck_z=0.615, child=True),
    'layla': dict(brow_z=0.905, hip_z=0.50, knee_z=0.27, ankle_z=0.06, neck_z=0.775),
    'mama': dict(brow_z=0.905, hip_z=0.49, knee_z=0.27, ankle_z=0.06, neck_z=0.775),
    'baba': dict(brow_z=0.893, hip_z=0.41, knee_z=0.22, ankle_z=0.06, neck_z=0.76),
    'jiddo': dict(brow_z=0.916, hip_z=0.41, knee_z=0.22, ankle_z=0.06, neck_z=0.785),
}

name, front, out = sys.argv[1:4]
b = dict(BODY[name])
child = b.pop('child', False)
arms = json.load(open(f'{HERE}/arms/{name}-arms.json'))
alpha = cv2.imread(front, cv2.IMREAD_UNCHANGED)[..., 3] > 128
ys, xs = np.nonzero(alpha)
top, bottom = ys.min(), ys.max()
tall = bottom - top
sx, sy = arms['shoulder']
rx = arms.get('right', {}).get('shoulder', [2 * arms['centre_x'] - sx, sy])[0]
cfg = dict(b)
cfg['name'] = name
cfg['ponytail'] = False
cfg['shoulder_z'] = round(float(bottom - sy) / tall, 4)
cfg['shoulder_x'] = round(float(rx - sx) / 2 / tall, 4)
cfg['head_z'] = b['neck_z'] + (0.05 if child else 0.03)
cfg['head_top_z'] = 0.94
cfg['spine_z'] = round(b['hip_z'] + (b['neck_z'] - b['hip_z']) * 0.28, 4)
cfg['chest_z'] = round(b['hip_z'] + (b['neck_z'] - b['hip_z']) * 0.62, 4)
cfg['neck_cut_z'] = b['neck_z'] + 0.015
cfg['arm_top_z'] = cfg['shoulder_z'] + 0.04
cfg['leg_x'] = 0.075 if child else 0.05
cfg['torso_from_z'] = b['hip_z']
cfg['torso_half'] = cfg['shoulder_x']
cfg['elbow_z'] = cfg['shoulder_z'] - 0.1
cfg['wrist_z'] = cfg['shoulder_z'] - 0.2
cfg['hand_z'] = cfg['shoulder_z'] - 0.25
cfg['elbow_x'] = cfg['shoulder_x'] + 0.08
cfg['wrist_x'] = cfg['shoulder_x'] + 0.15
cfg['hand_x'] = cfg['shoulder_x'] + 0.18
cfg['side_skin'] = True
cfg['face_slant'] = 0.15  # the front picture paints the head right round to its outline (13 Dec)
if name == 'baba':
    cfg['nape_skin'] = True  # short hair: the nape is skin
# the back of each garment: [from this share of the height up, x, y of a plain patch of that cloth on the front view,
# brightness, half-size of the patch in pixels, how strongly the weave shows, how broad a shade still counts as weave]
cfg['back_zones'] = {
    'sari': [[0.34, 440, 500, 1, 20], [0.0, 450, 720, 1, 26, 0.5]], 'amir': [[0.338, 520, 520], [0.0, 450, 740, 1, 26, 0.3]],
    'lulu': [[0.0, 470, 610, 1, 26, 1, 12]], 'teta': [[0.0, 372, 825, 1.22, 10, 0.3]],
    'layla': [[0.519, 448, 380, 1, 18], [0.0, 470, 600, 1, 26, 0.3]], 'mama': [[0.568, 470, 400, 1, 20, 0.3], [0.0, 470, 560, 1, 26, 0.3]],
    'baba': [[0.48, 470, 420, 1, 26, 1, 8], [0.0, 450, 620, 1, 26, 0.3]], 'jiddo': [[0.442, 450, 400, 1, 24], [0.0, 460, 660, 1, 26, 0.3]],
}[name]
if name == 'teta':
    cfg['nape_point'], cfg['nape_all'] = [512, 150], True  # her white hair, all round the back
if name == 'jiddo':
    cfg['nape_point'] = [444, 128]  # his white hair below the cap
if name == 'jiddo':
    # his walking stick, held in the hand the sheet shows it in (his left); colours measured on the sheet's stick
    cfg['stick'] = {'hand': 'Left', 'wood': [0.48, 0.27, 0.17], 'tip': [0.26, 0.2, 0.15]}
for kv in sys.argv[4:]:
    k, v = kv.split('=')
    cfg[k] = json.loads(v)
json.dump(cfg, open(out, 'w'), indent=1)
print(cfg)
