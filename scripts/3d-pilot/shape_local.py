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

out = sys.argv[1]
images = {k: Image.open(v).convert('RGBA') for k, v in (a.split('=') for a in sys.argv[2:])}
torch.set_num_threads(4)
t = time.time()
pipe = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(
    'tencent/Hunyuan3D-2mv', subfolder='hunyuan3d-dit-v2-mv-turbo', variant='fp16', device='cpu', dtype=torch.float32)
pipe.enable_flashvdm(mc_algo='mc')
pipe.vae.to(device='cpu', dtype=torch.float32)  # the fast decoder arrives as half floats, which a CPU cannot run
print('loaded', round(time.time() - t), 's', flush=True)
t = time.time()
mesh = pipe(image=images, num_inference_steps=5, octree_resolution=320, num_chunks=20000,
            generator=torch.manual_seed(12345), output_type='trimesh')[0]
print('generated', round(time.time() - t), 's', len(mesh.vertices), 'verts', len(mesh.faces), 'faces', flush=True)
mesh.export(out)
