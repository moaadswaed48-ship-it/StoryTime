"""StoryTime toon kit: rounded toy-like shapes built from rings of points.

Every shape has its size baked into the mesh (object scale stays 1), so outlines keep an even
weight and squash-and-stretch can use the object scale freely.
"""
import math

import bpy
import numpy as np
from mathutils import Vector

from . import core


def _catmull(points, n):
    """Smooth curve through points; returns n samples (numpy, shape (n, d))."""
    p = np.asarray(points, dtype=float)
    if len(p) == 2:
        t = np.linspace(0, 1, n)[:, None]
        return p[0] * (1 - t) + p[1] * t
    ext = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    segs = len(p) - 1
    out = []
    for i in range(n):
        u = i / (n - 1) * segs
        k = min(int(u), segs - 1)
        t = u - k
        p0, p1, p2, p3 = ext[k], ext[k + 1], ext[k + 2], ext[k + 3]
        out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t
                          + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    return np.array(out)


def rings_to_mesh(name, rings, start_pole=None, end_pole=None, mesh=None):
    """rings: array (K, M, 3). Poles close the ends with a fan. Reuses `mesh` if given (same counts)."""
    rings = np.asarray(rings, dtype=float)
    K, M, _ = rings.shape
    verts = rings.reshape(-1, 3)
    extra = []
    if start_pole is not None:
        extra.append(start_pole)
    if end_pole is not None:
        extra.append(end_pole)
    allv = np.vstack([verts] + [np.asarray(e, dtype=float)[None, :] for e in extra]) if extra else verts
    if mesh is not None:
        mesh.vertices.foreach_set("co", allv.ravel())
        mesh.update()
        return mesh
    faces = []
    for k in range(K - 1):
        for m in range(M):
            a = k * M + m
            b = k * M + (m + 1) % M
            faces.append((a, b, b + M, a + M))
    idx = K * M
    if start_pole is not None:
        for m in range(M):
            faces.append((idx, (m + 1) % M, m))
        idx += 1
    if end_pole is not None:
        base = (K - 1) * M
        for m in range(M):
            faces.append((idx, base + m, base + (m + 1) % M))
    me = bpy.data.meshes.new(name)
    me.from_pydata(allv.tolist(), [], faces)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.update()
    return me


def _obj(name, me, loc=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, me)
    o.location = loc
    return core.link(o, parent)


def ball(name, radius=1.0, scale=(1, 1, 1), loc=(0, 0, 0), parent=None, segs=28, rings=14):
    """An ellipsoid with its size baked in."""
    sx, sy, sz = scale
    rr = []
    for k in range(1, rings):
        phi = -math.pi / 2 + math.pi * k / rings
        ring = [(radius * sx * math.cos(phi) * math.cos(2 * math.pi * m / segs),
                 radius * sy * math.cos(phi) * math.sin(2 * math.pi * m / segs),
                 radius * sz * math.sin(phi)) for m in range(segs)]
        rr.append(ring)
    me = rings_to_mesh(name, rr, (0, 0, -radius * sz), (0, 0, radius * sz))
    return _obj(name, me, loc, parent)


def lathe(name, profile, scale_xy=(1, 1), loc=(0, 0, 0), parent=None, segs=28, steps=22):
    """Turn a profile [(radius, z), ...] around the Z axis. The profile is smoothed.
    Ends with radius 0 are closed to a point."""
    pr = _catmull(profile, steps)
    pr[:, 0] = np.maximum(pr[:, 0], 0.0)
    closed0 = profile[0][0] <= 1e-6
    closed1 = profile[-1][0] <= 1e-6
    body = pr[(1 if closed0 else 0):(len(pr) - 1 if closed1 else len(pr))]
    rr = [[(r * scale_xy[0] * math.cos(2 * math.pi * m / segs),
            r * scale_xy[1] * math.sin(2 * math.pi * m / segs), z) for m in range(segs)]
          for r, z in body]
    sp = (0, 0, pr[0][1]) if closed0 else (0, 0, pr[0][1])
    ep = (0, 0, pr[-1][1]) if closed1 else (0, 0, pr[-1][1])
    me = rings_to_mesh(name, rr, sp, ep)
    return _obj(name, me, loc, parent)


def _tube_rings(points, radii, segs, steps, flat=1.0):
    path = _catmull(points, steps)
    rad = _catmull(np.asarray(radii, dtype=float)[:, None], steps)[:, 0] if len(radii) > 1 \
        else np.full(steps, radii[0])
    tang = np.gradient(path, axis=0)
    tang /= np.linalg.norm(tang, axis=1)[:, None] + 1e-9
    # parallel transport frame
    up = np.array([0.0, 0.0, 1.0])
    if abs(tang[0] @ up) > 0.9:
        up = np.array([0.0, 1.0, 0.0])
    n = np.cross(tang[0], up)
    n /= np.linalg.norm(n)
    rings = []
    cap = 5
    r0, r1 = rad[0], rad[-1]

    def ring(center, t, nn, r):
        b = np.cross(t, nn)
        return [center + r * (math.cos(2 * math.pi * m / segs) * nn + flat * math.sin(2 * math.pi * m / segs) * b)
                for m in range(segs)]

    for j in range(cap, 0, -1):   # rounded start cap
        a = j / (cap + 1) * math.pi / 2
        rings.append(ring(path[0] - tang[0] * r0 * math.sin(a), tang[0], n, r0 * math.cos(a)))
    frames = []
    for i in range(steps):
        if i > 0:
            n = n - tang[i] * (n @ tang[i])
            n /= np.linalg.norm(n) + 1e-9
        frames.append(n.copy())
        rings.append(ring(path[i], tang[i], n, rad[i]))
    for j in range(1, cap + 1):   # rounded end cap
        a = j / (cap + 1) * math.pi / 2
        rings.append(ring(path[-1] + tang[-1] * r1 * math.sin(a), tang[-1], n, r1 * math.cos(a)))
    return np.array(rings), path[0] - tang[0] * r0, path[-1] + tang[-1] * r1


def tube(name, points, radii, loc=(0, 0, 0), parent=None, segs=16, steps=14, flat=1.0):
    """A soft hose through the points with rounded ends. radii: one value per point (or one for all)."""
    if not isinstance(radii, (list, tuple)):
        radii = [radii]
    rings, sp, ep = _tube_rings(points, radii, segs, steps, flat)
    me = rings_to_mesh(name, rings, sp, ep)
    o = _obj(name, me, loc, parent)
    o["toon_tube"] = [segs, steps, flat]
    return o


def retube(obj, points, radii):
    """Move an existing tube to new points (same mesh, so it can change on every drawing)."""
    segs, steps, flat = obj["toon_tube"]
    if not isinstance(radii, (list, tuple)):
        radii = [radii]
    rings, sp, ep = _tube_rings(points, radii, int(segs), int(steps), flat)
    rings_to_mesh(obj.name, rings, sp, ep, mesh=obj.data)
    return obj


def arc_points(radius, a0, a1, n=7, plane="XZ"):
    """Points on an arc (degrees), for smiles, brows, handles."""
    pts = []
    for i in range(n):
        a = math.radians(a0 + (a1 - a0) * i / (n - 1))
        if plane == "XZ":
            pts.append((radius * math.cos(a), 0.0, radius * math.sin(a)))
        elif plane == "XY":
            pts.append((radius * math.cos(a), radius * math.sin(a), 0.0))
        else:
            pts.append((0.0, radius * math.cos(a), radius * math.sin(a)))
    return pts


def ring(name, radius, thickness, loc=(0, 0, 0), parent=None, plane="XZ", segs=28, scale=(1, 1)):
    """A torus (glasses, collars, cuffs, straps)."""
    rr = []
    tsegs = 10
    for m in range(segs):
        a = 2 * math.pi * m / segs
        row = []
        for t in range(tsegs):
            b = 2 * math.pi * t / tsegs
            r = radius + thickness * math.cos(b)
            u, v, w = r * math.cos(a) * scale[0], r * math.sin(a) * scale[1], thickness * math.sin(b)
            row.append((u, w, v) if plane == "XZ" else ((u, v, w) if plane == "XY" else (w, u, v)))
        rr.append(row)
    rr.append(rr[0])
    me = rings_to_mesh(name, rr)
    return _obj(name, me, loc, parent)


def soft_box(name, size, bevel=0.03, loc=(0, 0, 0), parent=None):
    """A box with rounded edges (planks, steps, walls)."""
    import bmesh
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= size[0]
        v.co.y *= size[1]
        v.co.z *= size[2]
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=3, profile=0.5, affect="EDGES")
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    return _obj(name, me, loc, parent)


def cluster(name, balls, loc=(0, 0, 0), parent=None, segs=16, rings=10):
    """Many balls in one mesh (curls, tree crowns, clouds, bushes). balls: [(x, y, z, r) or (x,y,z,r,(sx,sy,sz))]."""
    verts, faces = [], []
    for b in balls:
        x, y, z, r = b[:4]
        sc = b[4] if len(b) > 4 else (1, 1, 1)
        base = len(verts)
        for k in range(1, rings):
            phi = -math.pi / 2 + math.pi * k / rings
            for m in range(segs):
                th = 2 * math.pi * m / segs
                verts.append((x + r * sc[0] * math.cos(phi) * math.cos(th),
                              y + r * sc[1] * math.cos(phi) * math.sin(th),
                              z + r * sc[2] * math.sin(phi)))
        K = rings - 1
        for k in range(K - 1):
            for m in range(segs):
                a = base + k * segs + m
                b2 = base + k * segs + (m + 1) % segs
                faces.append((a, b2, b2 + segs, a + segs))
        verts.append((x, y, z - r * sc[2]))
        verts.append((x, y, z + r * sc[2]))
        sp, ep = len(verts) - 2, len(verts) - 1
        for m in range(segs):
            faces.append((sp, base + (m + 1) % segs, base + m))
            faces.append((ep, base + (K - 1) * segs + m, base + (K - 1) * segs + (m + 1) % segs))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.update()
    return _obj(name, me, loc, parent)


def sheet(name, pts_rows, loc=(0, 0, 0), parent=None):
    """A surface from a grid of points (ground, hills, paths, leaves). pts_rows: (R, C, 3)."""
    p = np.asarray(pts_rows, dtype=float)
    R, C, _ = p.shape
    faces = [(r * C + c, r * C + c + 1, (r + 1) * C + c + 1, (r + 1) * C + c)
             for r in range(R - 1) for c in range(C - 1)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(p.reshape(-1, 3).tolist(), [], faces)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.update()
    return _obj(name, me, loc, parent)


def on_ellipsoid(radii, yaw, pitch, lift=0.0):
    """A point on an ellipsoid's surface and its outward normal. yaw 0 = front (-Y), + = screen right (+X);
    pitch + = up. Angles in degrees. Used to stick face parts onto heads."""
    a, b, c = radii
    y, p = math.radians(yaw), math.radians(pitch)
    pos = Vector((a * math.sin(y) * math.cos(p), -b * math.cos(y) * math.cos(p), c * math.sin(p)))
    nrm = Vector((pos.x / (a * a), pos.y / (b * b), pos.z / (c * c))).normalized()
    return pos + nrm * lift, nrm


def stick_on(obj, radii, yaw, pitch, lift=0.0, roll=0.0):
    """Place obj on an ellipsoid so its local -Y points outward."""
    pos, nrm = on_ellipsoid(radii, yaw, pitch, lift)
    obj.location = pos
    q = nrm.to_track_quat("-Y", "Z")
    obj.rotation_mode = "QUATERNION"
    if roll:
        from mathutils import Quaternion
        q = q @ Quaternion((0, 1, 0), math.radians(roll))
    obj.rotation_quaternion = q
    return obj
