"""StoryTime toon kit: scene and render basics (Blender 5.2, Cycles on CPU, headless).

Everything here is plain code: no image files, no downloaded models, no AI tools.
Units are metres. +X is screen right, -Y is toward the camera, +Z is up.
"""
import math
import time

import bpy

VARIANTS = ("cel", "clay", "plastic", "storybook")
FPS = 24


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def lin(hex_or_rgb, alpha=1.0):
    """'#rrggbb' (as seen on screen) -> linear RGBA tuple for Blender sockets."""
    if isinstance(hex_or_rgb, str):
        h = hex_or_rgb.lstrip("#")
        rgb = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    else:
        rgb = list(hex_or_rgb)[:3]
    return tuple(srgb_to_linear(c) for c in rgb) + (alpha,)


def reset_scene():
    """Empty file, one scene, one collection. Returns the scene."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.fps = FPS
    return sc


def link(obj, parent=None, collection=None):
    (collection or bpy.context.scene.collection).objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


def empty(name, loc=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, None)
    o.empty_display_size = 0.05
    o.location = loc
    return link(o, parent)


# Measured on this machine (4 CPU cores, no graphics card) at 1280x720: the cel look costs about 0.3 s plus
# 0.6 to 0.8 s per sample, so the sample count IS the budget. 3 samples is the film setting; 2 is a draft;
# use 5 or 6 for a hero close-up or a shot with a very soft foreground. See docs/previews/toon/timings.txt.
RENDER_PRESETS = {
    # variant: (samples, max_bounces, diffuse, glossy, denoise)
    "cel": dict(samples=3, bounces=0, diffuse=0, glossy=0, denoise=True),
    "clay": dict(samples=6, bounces=1, diffuse=1, glossy=0, denoise=True),
    "plastic": dict(samples=6, bounces=2, diffuse=1, glossy=1, denoise=True),
    # storybook: one sun, no bounced light traced (fill light is painted by the materials): see storybook.py
    "storybook": dict(samples=5, bounces=0, diffuse=0, glossy=0, denoise=True),
}


def setup_render(scene, variant="cel", res=(1280, 720), samples=None, denoise=None):
    """Cycles settings for one variant. Call after the scene is built."""
    p = dict(RENDER_PRESETS[variant])
    if samples is not None:
        p["samples"] = samples
    if denoise is not None:
        p["denoise"] = denoise
    r = scene.render
    c = scene.cycles
    r.engine = "CYCLES"
    c.device = "CPU"
    r.resolution_x, r.resolution_y = res
    r.resolution_percentage = 100
    r.use_persistent_data = True
    r.use_motion_blur = False
    r.compositor_device = "CPU"
    r.film_transparent = False
    r.image_settings.file_format = "PNG"
    r.image_settings.color_mode = "RGB"
    r.image_settings.color_depth = "8"
    r.image_settings.compression = 15
    c.samples = p["samples"]
    c.use_adaptive_sampling = False
    c.max_bounces = p["bounces"]
    c.diffuse_bounces = p["diffuse"]
    c.glossy_bounces = p["glossy"]
    c.transmission_bounces = 0
    c.volume_bounces = 0
    c.transparent_max_bounces = 8   # outline shells are see-through from the front
    c.caustics_reflective = False
    c.caustics_refractive = False
    c.sample_clamp_indirect = 4.0
    c.use_denoising = p["denoise"]
    if p["denoise"]:
        c.denoiser = "OPENIMAGEDENOISE"
        c.denoising_quality = "FAST"
        c.denoising_prefilter = "FAST"
        c.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    c.pixel_filter_type = "BLACKMAN_HARRIS"
    c.filter_width = 1.5
    # exact, saturated colours: what is written as hex is what shows on screen
    scene.display_settings.display_device = "sRGB"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.0
    scene.view_settings.gamma = 1.0
    r.dither_intensity = 0.5
    if variant == "storybook":      # AgX, a warm grade and a soft glow instead of exact paint-box colours
        from . import storybook
        storybook.grade(scene)
    return p


def render_still(scene, path=None):
    """Draw one picture; returns seconds taken (wall clock)."""
    t = time.time()
    if path:
        scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
    else:
        bpy.ops.render.render(write_still=False)
    return time.time() - t


def deg(a):
    return math.radians(a)
