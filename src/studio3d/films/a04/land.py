"""A04 "Slow, Slow, Together": the shape of the land, in plain arithmetic (no bpy), shared by the planning script
(plan.py) and the scene code (film.py).

World: metres, +Z up. The path runs along y = 0 from the meadow (x < 4) up the hill toward +X; the top is a broad
plateau (x 58-78) red with anemones. Sami walks beside Grandpa on the -Y side (Grandpa's right, the camera side).
"""
import math


def smooth(t):
    t = 0.0 if t < 0 else 1.0 if t > 1 else t
    return t * t * (3 - 2 * t)


TOP_Z = 10.0
BUMP = (26.0, -0.55)        # the little bump halfway up where Sami stops
ROCK = (64.0, 1.8)          # the big warm rock on the top
FIELD = (58.5, 77.0)        # x range of the red field on the plateau


def H(x, y):
    up = TOP_Z * smooth((x - 4.0) / 54.0)
    up *= 1.0 - 0.85 * smooth((x - 78.0) / 34.0)            # the far side falls away
    side = max(0.0, abs(y - 4.0) - 12.0)
    up *= math.exp(-side * side / (2 * 15.0 ** 2))          # round shoulders, so it reads as a hill
    bump = 0.32 * math.exp(-((x - BUMP[0]) ** 2 + (y - BUMP[1]) ** 2) / (2 * 1.7 ** 2))
    far = 6.0 * math.exp(-(((x - 20) / 26.0) ** 2 + ((y - 92) / 15.0) ** 2))
    far2 = 4.5 * math.exp(-(((x + 40) / 22.0) ** 2 + ((y - 80) / 14.0) ** 2))
    far3 = 5.0 * math.exp(-(((x - 110) / 26.0) ** 2 + ((y - 60) / 18.0) ** 2))
    return up + bump + far + far2 + far3


def slope_deg(x, y=0.0):
    d = (H(x + 0.05, y) - H(x - 0.05, y)) / 0.1
    return math.degrees(math.atan(d))
