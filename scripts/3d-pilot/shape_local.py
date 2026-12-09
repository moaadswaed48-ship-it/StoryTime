"""Picture(s) to an untextured 3D shape, on this machine's CPU, free and with no account.

Uses the open Hunyuan3D-2mv "turbo" shape model (Tencent, weights fetched anonymously from Hugging Face) through the
`hy3dgen.shapegen` code of github.com/Tencent-Hunyuan/Hunyuan3D-2 (put that checkout on PYTHONPATH; nothing is
installed from it). The texture step of that project needs a graphics card, so colour comes from the approved sheet
instead (see texture_from_sheet.py).

Licence warning: the Tencent Hunyuan 3D 2.0 Community License does not cover the EU, the UK or South Korea. Fine
for a pilot; must be settled before any model made this way is published (project rule 1).

Usage: HY3DGEN_MODELS=<models dir> shape_local.py out.glb front=front-rgba.png [left=...] [right=...] [back=...]
"""
import sys, time
import torch
from PIL import Image
from hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline

import gc
import os
import yaml
from safetensors import safe_open
from hy3dgen.shapegen.utils import smart_load_model
from hy3dgen.shapegen.pipelines import instantiate_from_config

out = sys.argv[1]
images = {k: Image.open(v).convert('RGBA') for k, v in (a.split('=') for a in sys.argv[2:])}
torch.set_num_threads(4)
t = time.time()

# The stock loader holds the whole 5 GB file plus every part of the model at once (about 15 GB), which this
# shared 15 GB machine cannot always spare. So the three parts are read and used one after another instead:
# the picture reader (then dropped), the shape maker, the decoder. Peak use is about 7 GB.
config_path, ckpt_path = smart_load_model('tencent/Hunyuan3D-2mv', subfolder='hunyuan3d-dit-v2-mv-turbo', use_safetensors=True, variant='fp16')
config = yaml.safe_load(open(config_path))


def part(name, strict=True):
    module = instantiate_from_config(config[name])
    with safe_open(ckpt_path, framework='pt', device='cpu') as f:
        state = {k[len(name) + 1:]: f.get_tensor(k) for k in f.keys() if k.startswith(name + '.')}
    module.load_state_dict(state, strict=strict)
    del state
    gc.collect()
    return module


class NotYet:  # stands in for the shape maker until the picture has been read
    guidance_embed = config['model']['params'].get('guidance_embed', False)

    def to(self, *a, **k):
        return self


pipe = Hunyuan3DDiTFlowMatchingPipeline(
    vae=part('vae', strict=False), model=NotYet(), scheduler=instantiate_from_config(config['scheduler']),
    conditioner=part('conditioner'), image_processor=instantiate_from_config(config['image_processor']),
    device='cpu', dtype=torch.float32,
    from_pretrained_kwargs=dict(model_path='tencent/Hunyuan3D-2mv', subfolder='hunyuan3d-dit-v2-mv-turbo', use_safetensors=True, variant='fp16', dtype=torch.float32, device='cpu'))
pipe.enable_flashvdm(mc_algo='mc')
pipe.vae.to(device='cpu', dtype=torch.float32)  # the fast decoder arrives as half floats, which a CPU cannot run
read_picture = pipe.encode_cond


def read_once(**kw):
    cond = read_picture(**kw)
    pipe.conditioner = None  # the picture reader has done its work: free its 4 GB before the shape maker loads
    gc.collect()
    pipe.model = part('model').to(dtype=torch.float32)
    print('picture read, shape maker loaded', round(time.time() - t), 's', flush=True)
    return cond


pipe.encode_cond = read_once
print('loaded', round(time.time() - t), 's', flush=True)
t = time.time()
mesh = pipe(image=images, num_inference_steps=5, octree_resolution=320, num_chunks=20000,
            generator=torch.manual_seed(12345), output_type='trimesh')[0]
print('generated', round(time.time() - t), 's', len(mesh.vertices), 'verts', len(mesh.faces), 'faces', flush=True)
mesh.export(out)
