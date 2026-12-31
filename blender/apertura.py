"""Primeros 10 s: mapa, fachada, habitación, nombre y reflejo.
Uso: python apertura.py -- PLANO SALIDA ANCHO ALTO MUESTRAS f1,f2,...|inicio:fin[:paso]
Los fotogramas son los del vídeo completo (0-299, 30 fps)."""
import os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comun import *
PL, OUT, RW, RH, SPP, FR = sys.argv[sys.argv.index('--') + 1:]
FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/fuentes/Cabin_700Bold.ttf')
TR = dict(mapa=(0, 78), fachada=(78, 129), frente=(129, 177), hombro=(177, 228), reflejo=(228, 300)); F0, F1 = TR[PL]
cfg = lambda **k: setup(int(RW), int(RH), int(SPP), **k)

def mapa():
    cam = cfg(expo=.9, world=(.010, .022, .075)); G = lambda lo, la: V(((lo + 3.7) * .766, la - 40.4))
    def alt(p):  # relieve
        z = .10 + .10 * noise.noise(V((p.x * 1.3, p.y * 1.3, 3)))
        for a, b, h, w in ((G(-1.6, 43.0), G(3, 42.4), .55, .28), (G(-6.5, 43.0), G(-3, 43.0), .30, .25), (G(-6.8, 40.2), G(-3.2, 41.1), .30, .20), (G(-4.2, 37.0), G(-2.2, 37.2), .42, .2), (G(-2.6, 41.9), G(-1.0, 40.3), .24, .3)):
            d = b - a; t = max(0, min(1, (p - a).dot(d) / d.length_squared)); z += h * math.exp(-((p - a - d * t).length / w) ** 2)
        return z
    def land(pts, step, pal, base, relief=1, rim=None):
        Q = [G(*p) for p in pts]; n = len(Q); P = Q[:]; xs = [p.x for p in Q]; ys = [p.y for p in Q]; y = min(ys)
        while y < max(ys):
            x = min(xs)
            while x < max(xs):
                p = V((x + R.uniform(-.35, .35) * step, y + R.uniform(-.35, .35) * step))
                if inside(p, Q) and min((p - q).length for q in Q) > step * .45: P.append(p)
                x += step
            y += step
        vv, _, ff, *_ = delaunay_2d_cdt(P, [(i, (i + 1) % n) for i in range(n)], [], 0, 1e-6); ff = [f for f in ff if inside(sum((vv[i] for i in f), V((0, 0))) / 3, Q)]
        vs = [(p.x, p.y, base + (alt(p) * relief + R.uniform(0, .03) if i >= n else .03)) for i, p in enumerate(vv)] + [(p.x, p.y, -.05) for p in vv[:n]]; m = len(vv)
        cs = []
        for f in ff:
            h = sum(vs[i][2] for i in f) / 3 - base; cs.append('8d95b8' if h > .50 * relief and relief == 1 else R.choice(pal))
        obj('tierra', vs, ff + [[i, (i + 1) % n, m + (i + 1) % n, m + i] for i in range(n)], pal[0], cols=cs + [rim or pal[0]] * n, var=.14)
    land(ES, .24, ['4d6b8a', '456288', '5a7890', '3e5a80', '667f86'], .22, rim='c9702c')
    for i_ in IS: land(i_, .12, ['39506e', '425a70'], .15, .4, 'c9702c')
    k = ES.index((-7.4, 37.18)); po = [(-8.65, 41.1), (-8.9, 40.1), (-9.4, 39.35), (-9.5, 38.75), (-8.8, 38.4), (-8.85, 37.9), (-9.0, 37.02), (-8.0, 37.0)]
    dk = ['1b2c55', '20335f', '182748']; land(po + ES[k:] + [ES[0]], .4, dk, .10, .5)
    i0, i1 = ES.index((-1.79, 43.37)), ES.index((3.17, 42.43))
    land([(-1.4, 44.2), (-1.2, 45.5), (-2.5, 47.3), (7, 47.3), (7.5, 43.8), (6.2, 43.1), (4.8, 43.4), (3.9, 43.5), (3.05, 43.1)] + ES[i0:i1 + 1][::-1], .5, dk, .10, .5)
    land([(-9, 32), (-6.9, 34), (-5.9, 35.75), (-5.3, 35.85), (-4.3, 35.2), (-3, 35.35), (-2, 35.1), (0, 35.8), (3, 36.9), (7, 36.9), (7, 32)], .55, dk, .10, .5)
    N_ = 46; st = .62; g = [(x * st - 14 + R.uniform(-.2, .2), y * st - 14 + R.uniform(-.2, .2), R.uniform(-.05, .05)) for y in range(N_) for x in range(N_)]
    obj('mar', g, tri([[y * N_ + x, y * N_ + x + 1, (y + 1) * N_ + x + 1, (y + 1) * N_ + x] for y in range(N_ - 1) for x in range(N_ - 1)]), '14366f', mat=mk_mat('agua', 0, .32), cols=None, var=.22)
    Q = [G(*p) for p in ES]
    for i in range(len(Q)):
        a, b = Q[i], Q[(i + 1) % len(Q)]; d = b - a; m = (a + b) / 2; box('costa', (m.x, m.y, .262), (d.length + .02, .028, .02), 'ff8c32', (0, 0, math.atan2(d.y, d.x)), mat=LUZ2, var=0)
    C = [(-3.7, 40.42, 230), (2.0, 41.45, 60), (-.5, 39.47, 34), (-5.98, 37.39, 34), (-.88, 41.65, 24), (-4.42, 36.82, 24), (-1.13, 37.98, 24), (-2.93, 43.2, 26), (-8.4, 43.2, 24), (-4.72, 41.65, 18), (2.75, 39.6, 14), (-6.0, 43.4, 16), (-3.6, 37.18, 14), (-4.78, 37.88, 13), (-8.6, 42.3, 14), (-.5, 38.4, 20), (-6.85, 38.88, 10), (-5.66, 40.96, 10), (-1.86, 39.0, 10), (-3.7, 42.34, 9), (-1.64, 42.8, 10), (-2.0, 43.25, 10), (-4.0, 39.86, 12), (-2.46, 36.9, 9), (0.6, 41.6, 9), (-2.45, 42.46, 8)]
    pts = []
    for lo, la, n in C:
        c = G(lo, la)
        for i in range(n): pts.append((c + V((R.gauss(0, .10 + min(n, 110) * .0016), R.gauss(0, .10 + min(n, 110) * .0016))), R.uniform(.012, .036) if i else .06))
    for a, b in ((0, 1), (0, 2), (0, 3), (0, 7), (0, 8), (0, 9), (0, 16), (4, 1), (3, 5), (2, 15), (15, 6), (0, 13), (0, 22), (2, 1)):
        p, q = G(*C[a][:2]), G(*C[b][:2])
        for i in range(int((q - p).length / .13)): pts.append((p.lerp(q, R.random()) + V((R.gauss(0, .035), R.gauss(0, .035))), R.uniform(.012, .024)))
    from mathutils.bvhtree import BVHTree
    bpy.context.view_layer.update(); T = [BVHTree.FromObject(o, bpy.context.evaluated_depsgraph_get()) for o in S.objects if o.name.startswith('tierra')][:1]
    mad = G(-3.7, 40.42); grp = [[] for _ in range(8)]
    for p, s_ in pts:
        if not inside(p, Q) and p.x < 4.4: continue
        h = T[0].ray_cast(V((p.x, p.y, 5)), V((0, 0, -1)))[0]; z = h.z if h else .3
        grp[min(7, int((p - mad).length / .75))].append(((p.x, p.y, z + s_ * .3), (s_,) * 3, 'ffa63f', (0, 0, R.uniform(0, 1.5))))
    E_ = []
    for i, L in enumerate(grp):
        if L: m, e = glow(f'c{i}', 'ff7a18', 0); boxes('luces', L, m); E_.append((i, e))
    tm, te = glow('neon', 'ff8a22', 3); tx = text('ESPAÑA', 1.0, tm, FONT, (0, 1.45, .95), (0, 0, 0), .03); tx.visible_shadow = False
    cl = []
    for x, y, z, s_ in ((-5.2, 4.8, 3.2, 1.0), (5.2, 3.6, 3.6, 1.1), (4.8, -4.6, 3.0, 1.1), (-5.4, -3.6, 3.4, .95), (2.4, -2.9, 6.4, .55), (-2.5, 3.2, 6.8, .55)):
        e = empty((x, y, z))
        for _ in range(6):
            bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1); r = R.uniform(.5, 1) * s_; o_ = V((R.gauss(0, .9), R.gauss(0, .45), 0)) * s_
            vs = [V((v.co.x * r, v.co.y * r * .8, max(v.co.z, -.25) * r * .5)) + o_ for v in bm.verts]; bm.verts.index_update(); fs = [[v.index for v in f.verts] for f in bm.faces]; bm.free(); obj('nube', vs, fs, '8fa6da', jit=.04 * s_, parent=e)
        cl.append((e, e.location.copy(), x))
    light('SUN', (0, 0, 10), '8fabff', 1.9, .1, (3, -2.5, 5)); light('AREA', (0, 0, 6), 'ff9a50', 260, 6, (0, 0, 0))
    ml = light('POINT', (mad.x, mad.y, .9), 'ff9a3c', 10, .2)
    def pose(f):
        u = f / 78; e = .25 * u + .75 * u ** 2.6; z = 24 * (1.25 / 24) ** e
        look(cam, (lerp(.15, mad.x, e), lerp(-1.6, mad.y - .55 * (1 - e) - .08, e), z), (lerp(.1, mad.x, e), lerp(-.35, mad.y, e), .2), 26, lerp(0, -.30, ease(u)))
        for i, x in E_: x.default_value = .35 + 3.2 * ease((f + 3 - i * 4.2) / 7) * (1 + .12 * math.sin(f * .6 + i * 2))
        te.default_value = 2.0 * (.4 if f in (3, 4, 8) else 1); ml.data.energy = 14 * ease((f + 6) / 12)
        for c, p, x in cl: c.location = p + V((math.copysign(.5 * u + 1.4 * u * u, x), 0, 0))
    return pose

def fachada():
    cam = cfg(expo=.75, world=(.03, .045, .13)); ROW, COL = [2.2 + i * 2.7 for i in range(6)], [-6.0, -3.0, 0, 3.0, 6.0]; WW, WH = 1.25, 1.75; X0, X1, Z1 = -9, 9, 18.2
    win = [(x, z) for z in ROW for x in COL]; TG = (0, ROW[2])
    B = []; bh, bw = .17, .46; nz = int((Z1 - .9) / bh)
    for r in range(nz):
        z = 1.0 + r * bh
        for i in range(int((X1 - X0) / bw) + 1):
            x = X0 + i * bw + (r % 2) * bw / 2
            if any(abs(x - a) < WW / 2 + .19 and abs(z - b) < WH / 2 + .09 for a, b in win): continue
            B.append(((x, R.uniform(-.02, .012), z), (bw - .035, .16, bh - .028), R.choice(['9a3a22', '8a311c', 'a64428', '7b2a19', '933722'])))
    boxes('ladrillos', B, var=.12)
    M = []; zs = [.9] + [v for z in ROW for v in (z - WH / 2, z + WH / 2)] + [Z1]
    for a, b in zip(zs[::2], zs[1::2]): M.append(((0, .1, (a + b) / 2), (X1 - X0, .14, b - a), '4a1a12'))
    xs = [X0] + [v for x in COL for v in (x - WW / 2, x + WW / 2)] + [X1]
    for z in ROW: M += [(((a + b) / 2, .1, z), (b - a, .14, WH), '4a1a12') for a, b in zip(xs[::2], xs[1::2])]
    for x in COL:  # relleno hasta el ladrillo
        for z in ROW: M += [((x + s * (WW / 2 + .1), -.0, z), (.2, .12, WH + .2), '6d2415') for s in (-1, 1)] + [((x, 0, z + WH / 2 + .07), (WW + .4, .14, .16), 'c98a63')]
    boxes('muro', M)
    calid = {(0, 3), (4, 3), (1, 0), (3, 4), (0, 0), (2, 5), (4, 1)}; FRM = []; warm, we = glow('calida', 'ff8f2a', 1.7); blue = mk_mat('cristal', 0, .15); GL, GW, CU = [], [], []
    for j, z in enumerate(ROW):
        for i, x in enumerate(COL):
            f = '2c2f45' if (x, z) != TG else 'f0b070'
            FRM += [((x + s * (WW / 2 - .035), -.02, z), (.07, .16, WH), f) for s in (-1, 1)] + [((x, -.02, z + s * (WH / 2 - .035)), (WW, .16, .07), f) for s in (-1, 1)] + [((x, -.13, z - WH / 2 - .06), (WW + .34, .34, .10), 'b98a72')]
            if (x, z) == TG: continue
            FRM.append(((x, .02, z + .05), (WW, .06, .05), f))
            (GW if (i, j) in calid else GL).append(((x, .12, z), (WW, .02, WH), 'ffa643' if (i, j) in calid else R.choice(['1f3f86', '274a96', '1a3270'])))
            if (i, j) in calid: CU += [((x + s * (.40 + R.uniform(-.06, .08)), .08, z), (.34, .03, WH), 'c8622a') for s in (-1, 1)]
    boxes('marcos', FRM); boxes('azules', GL, blue); boxes('calidas', GW, warm); boxes('cortinas', CU)
    for j in (3, 5):  # escalera de incendios
        z = ROW[j] - WH / 2 - .22; L = [((3.0, -.62, z), (3.1, .05, .06), '15151f'), ((3.0, -1.15, z), (3.1, .05, .06), '15151f'), ((3.0, -1.15, z + .9), (3.1, .05, .05), '15151f')]
        L += [((1.5 + k * .3, -.62, z), (.05, 1.1, .04), '1d1d2a') for k in range(11)] + [((1.45 + k * .155, -1.15, z + .45), (.028, .028, .9), '15151f') for k in range(21)] + [((x, -.62, z + .9), (.04, 1.1, .05), '15151f') for x in (1.45, 4.55)] + [((x, -.1 - k * .21, z + .45), (.028, .028, .9), '15151f') for x in (1.45, 4.55) for k in range(5)]
        boxes('escalera', L)
    A, Bp = V((1.8, -.75, ROW[3] - 1.05)), V((4.3, -.75, ROW[5] - 1.05)); d = Bp - A
    boxes('subida', [((A + Bp) / 2 + V((0, s * .22, 0)), (d.length, .05, .07), '15151f', (0, -math.atan2(d.z, d.x), 0)) for s in (-1, 1)] + [(A + d * ((k + .5) / 22), (.10, .44, .03), '1d1d2a') for k in range(22)])
    # calle
    box('acera', (0, -2, -.1), (26, 4.2, .2), '3c4c86'); box('calle', (0, -9, -.2), (26, 10, .2), '1c2750'); boxes('rayas', [((x, -6.5, -.09), (1.6, .18, .02), 'aeb9e6') for x in range(-12, 13, 3)])
    box('tienda', (-4.5, -.05, .5), (6, .3, 1.0), '2d6f73'); boxes('escap', [((-6 + i * 1.5, -.22, .5), (1.3, .05, .72), 'ffd36a') for i in range(3)], glow('tienda', 'ffb03a', 1.6)[0]); box('toldo', (-4.5, -.65, 1.12), (6.2, 1.3, .07), '3fa58d', (.35, 0, 0)); box('toldo2', (4.5, -.65, 1.12), (6.2, 1.3, .07), '3b4f9e', (.35, 0, 0))
    # habitacion que se ve por la ventana: el chico de perfil frente a sus pantallas
    x, z = TG; zf = z - WH / 2 - .10; box('r_fondo', (x, 2.5, zf + 1.2), (4, .08, 3), 'd9782f'); box('r_suelo', (x, 1.35, zf - .04), (4, 2.4, .08), '6b3418'); box('r_techo', (x, 1.35, zf + 2.4), (4, 2.4, .08), '8c4a22')
    for s in (-1, 1): box('r_lado', (x + s * 1.95, 1.35, zf + 1.2), (.08, 2.4, 3), 'b85f26')
    boxes('listones', [((x - 1.9 + k * .2, 2.44, zf + 1.2), (.09, .03, 3), 'c4672a') for k in range(20)]); box('poster', (x - .42, 2.42, zf + 1.62), (.42, .03, .5), '31557e', bev=.01); obj('monte', [(x - .6, 2.39, zf + 1.42), (x - .24, 2.39, zf + 1.42), (x - .46, 2.39, zf + 1.72)], [[0, 1, 2]], 'ffb35c')
    tz = zf + .86; box('r_mesa', (x + .52, 1.15, tz - .03), (.9, 1.5, .06), 'a4592a'); boxes('patas', [((x + a, 1.15 + b, (zf + tz) / 2), (.07, .07, .8), '6b3418') for a in (.14, .9) for b in (-.68, .68)])
    kb = teclado((x + .27, 1.05, tz + .012), -math.pi / 2, glow('tk', '7dffa8', 1.2)[0]); ch = Chico((x - .22, 1.03, zf + .56), -math.pi / 2, kb.matrix_world.copy())
    gm, ge = glow('verde', '3dff84', 1.9); dk = '0c2a1c'
    for y, r in ((.82, -1.75), (1.45, -1.40)):
        e = empty((x + .72, y, tz + .36), (0, 0, r)); box('m', (0, .02, 0), (.6, .035, .40), '20222c', parent=e, bev=.006); box('g', (0, -.004, 0), (.565, .01, .365), dk, parent=e, mat=mk_mat('mv', .8)); boxes('l', [((-.24 + w / 2 + q, -.012, .15 - k * .027), (w, .004, .010), '3dff84') for k in range(11) for w, q in ((R.uniform(.08, .30), R.choice([0, .03])),)], gm, 0, e); box('p', (0, .03, -.29), (.05, .05, .2), '1a1b22', parent=e)
    lamp = light('POINT', (x + .1, 1.7, zf + 2.05), 'ff9a45', 95, .1); light('POINT', (x + .35, 1.1, tz + .45), '4dff9a', 7, .15); box('bomb', (x + .1, 1.7, zf + 2.12), (.14, .14, .16), 'ffc46a', bev=.04, mat=LUZ)
    planta((x + .78, .52, tz)); cyl('taza', (x + .3, .55, tz), .04, .045, .1, 'e9d6b8', 9)
    light('AREA', (-9, -14, 22), '7d95ff', 5200, 6, (0, 0, 8)); light('AREA', (12, -9, 5), 'ff7a3a', 1300, 4, (0, 0, 8)); light('POINT', (x, -1.1, z - .1), 'ff9a45', 60, .3); light('POINT', (-4.5, -1.6, .5), 'ffc45a', 14, .4)
    def pose(f):
        u = (f - F0) / (F1 - F0); e = ease(u * .5 + .5) * 2 - 1; e = .35 * u + .65 * e if u < 1 else 1; e = min(1, u ** .75 * .25 + .75 * ease(u))
        a, b = V((-3.0, -17.5, 17.5)), V((x - .15, -1.35, z + .42)); ta, tb = V((.5, 0, 8.0)), V((x + .10, 1.1, tz + .18)); p = a.lerp(b, e); p.x += math.sin(e * math.pi) * -.7
        look(cam, p, ta.lerp(tb, ease(e * 1.25)), 26, lerp(-.30, 0, ease(u * 1.1))); ch.pose(f / 30)
    return pose

def cuarto(cam_de):
    """Habitación completa. Devuelve lo que se anima."""
    WY = 1.62; TZ = .76
    box('suelo', (0, 0, -.03), (7, 6, .06), '2c1a16'); boxes('tablas', [((-3.3 + i * .22, 0, .002), (.21, 6, .01), R.choice(['3a2219', '43281c', '331d16'])) for i in range(31)])
    for y, s in ((WY + .05, -1), (-1.75, 1)):
        boxes('pared', [((-3.4 + i * .17, y, 1.5), (.17, .08 if i % 2 else .11, 3.2), '4d6a68' if i % 2 else '5d7f7b') for i in range(41)], var=.06); box('zocalo', (0, y + s * .07, .07), (7, .03, .14), '2a2f3a')
    box('p_iz', (-2.1, 0, 1.5), (.08, 4, 3.2), '4a6563')
    for i in range(8): box('tabla', (.25, -.10 + i * .13, TZ - .025), (2.3, .126, .05), R.choice(['8a4a26', '7c4020', '95522b']), bev=.005)
    box('canto', (.25, -.18, TZ - .045), (2.3, .03, .1), '5e2f17', bev=.006); boxes('patas', [((x, y, .36), (.07, .07, .72), '4a2513') for x in (-.82, 1.32) for y in (-.12, .75)])
    box('alfombrilla', (.02, .08, TZ + .004), (.86, .36, .008), '182236', bev=.002)
    tk, tke = glow('tk', 'b8ffd0', .7); kb = teclado((-.02, .08, TZ + .012), 0, tk); ch = Chico((-.02, -.38, .5), 0, kb.matrix_world.copy())
    gm, ge = glow('codigo', '3dff84', 2.2); am, _ = glow('ambar', 'ffb84a', 1.8); SCR = []
    for cx, cy, yaw, w, h in ((-.02, .74, 0, .74, .44), (.72, .60, -.55, .56, .37)):
        e = empty((cx, cy, TZ + .38), (-.05, 0, yaw)); box('marco', (0, .022, 0), (w + .035, .035, h + .035), '20242e', bev=.007, parent=e, mat=BRI); box('lomo', (0, .05, 0), (w * .6, .04, h * .6), '191c25', bev=.012, parent=e); box('cristal', (0, 0, 0), (w, .008, h), '0a2016', parent=e, mat=LUZ2)
        box('cuello', (0, .06, -.26), (.05, .03, .24), '1a1b22', parent=e); box('pie', (0, .04, -.37), (.28, .18, .014), '1a1b22', bev=.004, parent=e)
        for pw, px in ((w * .5, -w * .24), (w * .42, w * .25)):
            for i in range(16):
                L = R.uniform(.25, .9) * (pw - .05); o = box('linea', (L / 2, 0, 0), (L, .003, .0085), '3dff84', parent=e, mat=am if R.random() < .1 else gm, var=0); o.location = (px - pw / 2 + R.choice([.012, .03, .05]), -.008, h * .44 - i * h * .88 / 16); SCR.append((o, R.uniform(0, 6), R.uniform(1, 2.4)))
    cyl('taza', (.40, .02, TZ), .036, .04, .095, 'e9d6b8', 9); tube('asa', [(.436, .02, TZ + .075), (.468, .02, TZ + .065), (.468, .02, TZ + .035), (.436, .02, TZ + .025)], [.007] * 4, 'e9d6b8', 5, jit=0); cyl('lata', (-.52, .20, TZ), .033, .033, .12, 'c23a2a', 10, mat=BRI)
    cyl('raton', (.29, .03, TZ + .008), .034, .022, .028, '2b303c', 8, mat=BRI); planta((-.68, .62, TZ))
    for i, c in enumerate(['b8452a', '2f5d78', 'd49a45']): box('libro', (.98, .10, TZ + .014 + i * .026), (.2, .15, .024), c, (0, 0, .2 + i * .14))
    # detras: estanteria, cama y poster
    for z in (1.15, 1.55, 1.95): box('balda', (-1.25, -1.53, z), (.95, .26, .035), '6b3a1e', bev=.005); boxes('libros', [((-1.63 + i * .062, -1.53, z + .13 + R.uniform(-.02, .02)), (.046, .17, .23), R.choice(['a33b22', '2d6b6b', 'c08a3e', '34506b', '7d8f5a'])) for i in range(R.choice([7, 9, 11]))])
    box('poster', (.85, -1.67, 1.75), (.55, .02, .75), '22405e'); obj('pico', [(.62, -1.655, 1.48), (1.08, -1.655, 1.48), (.82, -1.655, 1.92)], [[0, 1, 2]], 'd9763a'); cyl('sol', (.98, -1.655, 1.98), .001, .001, .001, 'ffc46a')
    box('cama', (1.25, -1.1, .24), (1.5, 1.0, .3), '3b2a3a', bev=.03); box('manta', (1.25, -1.08, .43), (1.52, 1.02, .14), '2f5f86', bev=.04); box('cojin', (.72, -1.3, .55), (.36, .46, .14), 'd8c9b2', bev=.045)
    # flexo
    tube('flexo', [(-.86, .30, TZ), (-.88, .32, 1.15), (-.80, .28, 1.42), (-.70, .24, 1.42)], [.012] * 4, '2b2d38', 6, jit=0); loft('pant', [((-.70, .24, 1.44), .03, .03, (.35, -.2, -1)), ((-.665, .22, 1.34), .10, .10, (.35, -.2, -1))], 'c94f28', 10, jit=0, cap=False); bm_, be = glow('bulbo', 'ffbe5c', 3); box('bulbo', (-.67, .223, 1.355), (.07, .07, .05), '', bev=.02, mat=bm_) if False else boxes('bulbo', [((-.67, .223, 1.355), (.07, .07, .05), 'ffbe5c')], bm_)
    warm = light('POINT', (-.62, .16, 1.24), 'ff9440', 20, .05); warm2 = light('AREA', (-.3, -.6, 2.7), 'ff8a3c', 40, 1.6, (0, -.6, 0))
    scr = light('AREA', (-.02, .68, 1.14), '45ff95', 14, .6, (-.02, -.6, 1.05)); back = light('AREA', (.1, .95, 1.2), '45ff95', 14, .7, (.1, 2, 1.7)); 
    luna = light('AREA', (1.9, .3, 2.6), '5b7dff', 26, 1.0, (0, -.5, 1)); return ch, SCR, ge, tke, be, warm, warm2, scr, back, luna

def frente():
    cam = cfg(expo=.85); ch, SCR, ge, tke, be, warm, warm2, scr, back, luna = cuarto('frente')
    light('AREA', (-.5, -1.2, 2.5), '3dffa0', 0, 1, (0, -1.7, 1.3)); wall = light('AREA', (.9, -.55, 2.2), '45ff95', 1, 1.2, (.2, -1.7, 1.5))
    def pose(f):
        u = (f - F0) / (F1 - F0); g = ease((u - .22) / .42); a, b = V((.98, .98, 1.92)), V((.60, .72, 1.58))
        fl = .45 if f in (F0 + 13, F0 + 14, F0 + 17) else 1; look(cam, a.lerp(b, .5 * u + .5 * ease(u)), V((-.02, -.32, 1.03)).lerp(V((-.02, -.30, 1.08)), u), 20)
        warm.data.energy = lerp(22, .5, g) * fl; warm2.data.energy = lerp(46, 2, g) * fl; be.default_value = lerp(4, .15, g) * fl; scr.data.energy = lerp(3, 15, g); wall.data.energy = lerp(3, 34, g); back.data.energy = 8; ge.default_value = 2.2; ch.pose(f / 30)
        for o, ph, sp in SCR: o.scale.x = .5 + .5 * abs(math.sin(f / 30 * sp + ph))
    return pose

def hombro():
    cam = cfg(expo=.85); ch, SCR, ge, tke, be, warm, warm2, scr, back, luna = cuarto('hombro')
    nm, ne = glow('neon', 'ff5a08', 0); hm, he = glow('nucleo', 'ff9a35', 0); text('Alcasec', .50, nm, FONT, (.0, 1.50, 1.80), (math.pi / 2, 0, 0), 0, .0125); text('Alcasec', .50, hm, FONT, (.0, 1.485, 1.80), (math.pi / 2, 0, 0), 0, .0055)
    nl = [light('AREA', (x, 1.36, 1.80), 'ff7a24', 0, .4, (x, 2, 1.8)) for x in (-.45, 0, .45)]; nf = light('AREA', (0, 1.2, 1.9), 'ff7a24', 0, .9, (0, -.4, 1.0)); warm.data.energy = .4; warm2.data.energy = 2; be.default_value = .1
    light('AREA', (1.3, -.9, 1.9), '45ff95', 16, .6, (0, -.4, 1.1)); light('AREA', (-1.2, -1.3, 2.3), '6f8dff', 14, .7, (0, -.4, 1.1))
    ON = F0 + 14  # "Alcasec"
    def pose(f):
        u = (f - F0) / (F1 - F0); a, b = V((.50, -1.42, 1.80)), V((.36, -1.18, 1.72)); look(cam, a.lerp(b, .4 * u + .6 * ease(u)), V((.02, .7, 1.22)).lerp(V((.01, .7, 1.33)), ease(u)), 21)
        d = f - ON; n = 0 if d < 0 else (1, .15, .1, .9, .2, .1, .6, 1, 1.25, 1.15)[min(9, d)] * (1 + .03 * math.sin(f * 2.1))
        ne.default_value = .05 + 1.5 * n; he.default_value = .05 + 2.6 * n; nf.data.energy = 16 * n; back.data.energy = 14 - 6 * min(1, n); scr.data.energy = 15
        for l in nl: l.data.energy = 5 * n
        ch.pose(f / 30)
        for o, ph, sp in SCR: o.scale.x = .5 + .5 * abs(math.sin(f / 30 * sp + ph))
    return pose

def reflejo():
    cam = cfg(expo=.8, world=(.004, .006, .012)); W, H = .74, 1.16
    # detras del cristal: el reflejo oscuro del chico
    kb = teclado((0, .50, -.62), math.pi); ch = Chico((0, .98, -.92), math.pi, kb.matrix_world.copy(), '1f8f72', '19755f', silla=False); box('fondo', (0, 2.6, 0), (6, .1, 5), '0a1424')
    boxes('ventana', [((.62 + a * .30, 2.5, .28 + b * .24), (.27, .02, .21), '3a63c8') for a in (0, 1) for b in range(4)], glow('v', '3a5fc0', .45)[0]); boxes('cortina', [((x, 2.44, .62), (.09, .05, 1.25), '7a3524') for x in (.36, .45, 1.09, 1.18)]); boxes('estante', [((-.75, 2.4, z), (.8, .2, .03), '8a4a26') for z in (.35, .75)] + [((-1.08 + i * .075, 2.4, z + .13), (.055, .15, .22), R.choice(['a33b22', '2d6b6b', 'c08a3e'])) for i in range(8) for z in (.35, .75)]); light('AREA', (0, 1.7, 1.2), 'ff8a45', 9, .8, (0, 2.6, .4))
    key = light('AREA', (0, .16, .0), '55ffa4', 5.5, .5, (0, 1, -.1)); light('AREA', (-1.1, .9, .7), 'ff7a30', 7, .5, (0, .95, 0)); light('AREA', (1.2, 1.5, .8), '4a7dff', 9, .6, (0, .95, 0))
    # monitor vertical y reproductor
    for a, s in (((0, 0, H / 2 + .02), (W + .09, .06, .045)), ((0, 0, -H / 2 - .035), (W + .09, .06, .08)), ((W / 2 + .02, 0, 0), (.045, .06, H + .05)), ((-W / 2 - .02, 0, 0), (.045, .06, H + .05))): box('marco', a, s, '2a2e3b', bev=.008)
    m = lambda c, e: glow('ui' + c, c, e); GR, gr = m('3dff84', 1.9); GD, _ = m('1f7a48', .7); WH, _ = m('e9fff2', 1.7); AM, am = m('ffae3d', 2.2); y = -.012
    boxes('barra0', [((0, y, .535), (W, .004, .06), '000000')], m('0f3a26', .55)[0]); TT = [text(f'TUTORIAL {n}', .052, WH, FONT, (-.17, y - .004, .535), (math.pi / 2, 0, 0)) for n in ('01', '14', '87')]; boxes('pts', [((.27 + i * .03, y - .003, .535), (.014, .003, .014), 'ffffff') for i in range(3)], AM)
    boxes('marcov', [((0, y, .495), (W - .05, .003, .004), '000000'), ((0, y, -.215), (W - .05, .003, .004), '000000'), ((-.345, y, .14), (.004, .003, .71), '000000'), ((.345, y, .14), (.004, .003, .71), '000000')], GD)
    boxes('riel', [((0, y, -.262), (.66, .003, .010), '000000')], GD); pr = box('prog', (.5, 0, 0), (1, .004, .012), 'ffae3d', mat=AM); pr.location = (-.33, y - .003, -.262); kn = box('bola', (0, 0, 0), (.026, .006, .026), 'ffffff', (0, .785, 0), mat=WH)
    pl = obj('play', [(-.33, y - .004, -.292), (-.33, y - .004, -.332), (-.297, y - .004, -.312)], [[0, 1, 2]], 'ffffff', mat=WH); 
    LN = []
    for i in range(8):
        L = (.40, .52, .30, .46, .22, .50, .36, .28)[i]; o = box('ln', (L / 2, 0, 0), (L, .003, .013), 'ffffff', mat=GR if i % 3 else AM, var=0); o.location = (-.33 + (.05 if i in (2, 3, 5) else 0), y, -.372 - i * .026); LN.append((o, i))
    light('AREA', (0, -1.2, .9), '5b7dff', 5, 1, (0, 0, 0)); light('AREA', (-.9, -.8, -.6), 'ff8a3c', 5, .6, (0, 0, -.4))
    def pose(f):
        u = (f - F0) / (F1 - F0); look(cam, V((.10, -1.32, .05)).lerp(V((-.03, -1.02, .02)), .6 * u + .4 * ease(u)), (.0, .2, .0 + .02 * u), 20.5, .03 * (1 - u)); ch.pose(f / 30); ch.head.rotation_euler = (.02 - .05 * u, 0, .10 * math.sin(f * .045))
        k = min(2, int(u * 3)); q = u * 3 - k; p = .06 + .94 * q ** .8; fk = math.exp(-q * 9) if k else 0
        for i, o in enumerate(TT): o.hide_render = i != k
        pr.scale.x = .66 * p; kn.location = (-.33 + .66 * p, y - .006, -.262); key.data.energy = 5.5 * (1 + 1.6 * fk) * (1 + .18 * math.sin(f * .9) * math.sin(f * .37))
        for o, i in LN: o.scale.x = max(.001, ease((q * 24 - i * 2.2) / 4))
    return pose

pose = globals()[PL](); fr = [int(x) for x in FR.split(',')] if ':' not in FR else list(range(*[int(x) for x in FR.split(':')])); os.makedirs(OUT, exist_ok=True)
for f in fr:
    if not F0 <= f < F1: continue
    q = f'{OUT}/{f:04d}.png'
    if os.path.exists(q) and ':' in FR: continue
    t0 = time.time(); pose(f); S.render.filepath = q; bpy.ops.render.render(write_still=True); print('FOTOGRAMA', PL, f, round(time.time() - t0, 1), flush=True)
