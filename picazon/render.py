"""uso: render.py SALIDA [--fps 15] [--spp 8] [--scale 100] [--seg 0-79] [--mid]"""
import sys, os, argparse, time, traceback
p = argparse.ArgumentParser(); p.add_argument('out'); p.add_argument('--fps', type=float, default=15); p.add_argument('--spp', type=int, default=8); p.add_argument('--scale', type=int, default=100); p.add_argument('--seg', default=''); p.add_argument('--mid', default=''); p.add_argument('--threads', type=int, default=0); A = p.parse_args()
from shots import *
os.makedirs(A.out, exist_ok=True)
def setup():
    s = bpy.context.scene; r = s.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = 576, 1024, A.scale; r.use_persistent_data = True
    if A.threads: r.threads_mode = 'FIXED'; r.threads = A.threads
    c = s.cycles; c.device = 'CPU'; c.samples = A.spp; c.use_adaptive_sampling = False; c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 1; c.transparent_max_bounces = 10; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 2; c.sample_clamp_direct = 8; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_prefilter = 'FAST'; c.blur_glossy = 1
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = .15 + s.get('expo', 0); r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 96
sel = range(len(SEG))
if A.seg: sel = [i for q in A.seg.split(',') for i in range(int(q.split('-')[0]), int(q.split('-')[-1]) + 1)]
for i in sel:
    k, v, a, b = SEG[i]; f0 = int(-(-a * A.fps // 1)); fr = [n for n in range(f0, int(b * A.fps) + 2) if a - 1e-6 <= n / A.fps < b - 1e-6]
    if A.mid: jobs = [(a + (b - a) * float(m), f'{A.out}/s{i:02d}_{m}.jpg') for m in A.mid.split(',')]
    else: jobs = [(n / A.fps, f'{A.out}/f{n:05d}.jpg') for n in fr]
    jobs = [j for j in jobs if not os.path.exists(j[1])]
    if not jobs: continue
    T0 = time.time()
    try:
        f = build(SEG[i]); setup(); tb = time.time() - T0
        for t, path in jobs: f(t - a); bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True)
        print(f'SEG {i} plano {k}{v or ""} montaje {tb:.1f}s, {len(jobs)} fot, {(time.time() - T0 - tb) / len(jobs):.2f} s/fot', flush=True)
    except Exception: print('FALLO', i, k, v); traceback.print_exc(limit=-3, file=sys.stdout); sys.stdout.flush()
