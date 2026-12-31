"""Prueba low-poly 2.5D: el chico y los datos de España.
Uso: blender -b -P mapa_datos.py -- SALIDA ANCHO ALTO MUESTRAS f1,f2,...|inicio:fin[:paso]"""
import bpy, bmesh, math, random, sys
from mathutils import Vector as V, Matrix, Euler, noise
from mathutils.geometry import delaunay_2d_cdt
from mathutils.bvhtree import BVHTree
OUT, RW, RH, SPP, FR = sys.argv[sys.argv.index('--') + 1:]
FPS, N = 30, 150
R = random.Random(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def srgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c]
def mk_mat(name, emit=0, rough=.85):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']
    a = n.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'
    n.links.new(a.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    if emit:
        n.links.new(a.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = emit
    return m
MAT = mk_mat('mate'); LUZ = mk_mat('luz', 2.4); LUZ2 = mk_mat('luz2', 1.0); BRI = mk_mat('brillo', 0, .35)

def obj(name, vs, fs, col, mat=MAT, var=.10, jit=0, cols=None, parent=None):
    vs = [V(v) + V([R.uniform(-jit, jit) for _ in range(3)]) for v in vs]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.validate(); me.update()
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    for i, p in enumerate(me.polygons):
        c = srgb(cols[i] if cols and i < len(cols) else col); k = 1 + R.uniform(-var, var)
        for l in p.loop_indices: a.data[l].color = (c[0] * k, c[1] * k, c[2] * k, 1)
    me.materials.append(mat); o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    if parent: o.parent = parent
    return o
def box(name, c, s, col, rot=(0, 0, 0), bev=0, **k):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=s, verts=bm.verts)
    if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bev, segments=1, affect='EDGES')
    M = Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4()
    vs = [M @ v.co for v in bm.verts]; bm.verts.index_update(); fs = [[v.index for v in f.verts] for f in bm.faces]; bm.free()
    return obj(name, vs, fs, col, **k)
def tri(fs):
    o = []
    for f in fs:
        if len(f) == 4: o += ([[f[0], f[1], f[2]], [f[0], f[2], f[3]]] if R.random() < .5 else [[f[0], f[1], f[3]], [f[1], f[2], f[3]]])
        else: o.append(f)
    return o
def loft(name, rings, col, n=9, jit=.004, cap=True, tr=True, **k):
    """rings: (centro, rx, ry, eje) ; eje = direccion del tubo"""
    vs, fs = [], []
    for j, (c, rx, ry, ax) in enumerate(rings):
        q = V(ax).to_track_quat('Z', 'Y')
        for i in range(n):
            t = 2 * math.pi * (i + .5 * (j % 2) * tr) / n; vs.append(V(c) + q @ V((rx * math.cos(t), ry * math.sin(t), 0)))
    for j in range(len(rings) - 1):
        for i in range(n):
            a, b = j * n + i, j * n + (i + 1) % n; fs.append([a, b, b + n, a + n])
    if tr: fs = tri(fs)
    if cap: fs += [list(range(n))[::-1], [(len(rings) - 1) * n + i for i in range(n)]]
    return obj(name, vs, fs, col, jit=jit, **k)
def tube(name, pts, rad, col, n=8, **k):
    P = [V(p) for p in pts]; r = []
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); r.append((p, rad[i], rad[i], d))
    return loft(name, r, col, n, **k)
def cyl(name, c, r0, r1, h, col, n=9, **k):
    c = V(c); return loft(name, [(c, r0, r0, (0, 0, 1)), (c + V((0, 0, h)), r1, r1, (0, 0, 1))], col, n, jit=0, tr=False, **k)

# ---------- habitacion ----------
WY = 1.55
box('pared', (0, WY + .08, 1.5), (7, .1, 4.4), '4a1d12')
for r_ in range(26):
    z = .55 + r_ * .115
    for i in range(-9, 11):
        x = i * .27 + (r_ % 2) * .135
        box('ladrillo', (x, WY + .02 + R.uniform(-.006, .008), z), (.255, .05, .1), R.choice(['8a3418', '7a2c15', '96401d', '6d2612']), bev=.008, var=.12)
box('suelo', (0, 0, -.02), (8, 6, .04), '2a1512')
box('columna', (-.98, WY - .06, 1.6), (.16, .16, 4), '3a1a10', bev=.02)
for z in (1.62, 2.12): box('balda', (-1.5, WY - .14, z), (.9, .28, .035), '7a4020', bev=.006)
for i in range(6): box('libro', (-1.35 + i * .045, WY - .13, 2.25), (.036, .17, .2 + R.uniform(-.03, .03)), R.choice(['a33b22', '2d5a6b', 'c08a3e', '34506b']))
b_ = box('bombilla', (-1.2, WY - .15, 1.73), (.1, .1, .12), 'ffb24a', bev=.03, mat=LUZ)

# ---------- mesa ----------
TZ = .76
cols = ['9a4f24', '8c4620', 'a5572a', '91491f']
for i in range(9): box('tabla', (.32, -.28 + i * .15, TZ - .025), (2.5, .146, .05), cols[i % 4], bev=.005, var=.1)
box('canto', (.32, -.365, TZ - .04), (2.5, .03, .09), '6e3417', bev=.006)
for x in (-.85, 1.45): box('pata', (x, -.25, .36), (.08, .08, .7), '5c2b14')
box('alfombrilla', (.12, .06, TZ + .004), (1.02, .46, .008), '1c2340', bev=.002)
box('ribete', (.12, .06, TZ + .002), (1.045, .485, .006), 'c2391d', bev=.002)

# ---------- monitores ----------
SCR = []
def monitor(cx, cy, yaw, w, h, kind):
    e = bpy.data.objects.new('mon', None); S.collection.objects.link(e); e.location = (cx, cy, TZ + .36); e.rotation_euler = (-.06, 0, yaw)
    box('marco', (0, .02, 0), (w + .035, .035, h + .035), '20222c', bev=.007, parent=e, mat=BRI)
    box('cristal', (0, -.001, 0), (w, .006, h), {'codigo': '1a2430', 'red': '0b1c3a'}[kind], parent=e, mat=LUZ2)
    box('cuello', (0, .05, -.24), (.05, .03, .22), '1a1b22', parent=e); box('pie', (0, .03, -.352), (.26, .17, .014), '1a1b22', bev=.004, parent=e)
    if kind == 'codigo':
        for pw, px, nl in ((w * .55, -w * .2, 13), (w * .3, w * .3, 10)):
            for i in range(nl):
                ind = R.choice([0, .02, .04]); L = R.uniform(.25, .9) * (pw - .06)
                o = box('linea', (L / 2, 0, 0), (L, .003, .0095), R.choice(['3dff7a', '3dff7a', '35d96a', 'ffb03a', '7be9ff']), parent=e, mat=LUZ, var=0)
                o.location = (px - pw / 2 + ind + .015, -.007, h * .42 - i * h * .84 / nl); SCR.append((o, R.uniform(0, 6), R.uniform(.7, 1.6)))
    else:
        P = [V((R.uniform(-w * .44, w * .44), -.007, R.uniform(-h * .4, h * .4))) for _ in range(22)]
        for p in P: box('nodo', p, (.012, .003, .012), R.choice(['5fe6ff', 'ffa040']), (0, .78, 0), parent=e, mat=LUZ, var=0)
        for i, p in enumerate(P):
            for q in sorted(P, key=lambda q: (q - p).length)[1:3]:
                d = q - p; box('enlace', (p + q) / 2, (d.length, .002, .0022), '3fb4e8', (0, -math.atan2(d.z, d.x), 0), parent=e, mat=LUZ2, var=0)
monitor(-.36, .80, .30, .56, .36, 'codigo'); monitor(.24, .87, 0, .62, .39, 'codigo'); monitor(.86, .72, -.42, .58, .39, 'red')

# ---------- objetos ----------
KX, KY, KR = -.02, .13, -.10
kb = bpy.data.objects.new('teclado', None); S.collection.objects.link(kb); kb.location = (KX, KY, TZ + .012); kb.rotation_euler = (.05, 0, KR)
box('base', (0, 0, .008), (.44, .15, .018), '2b2f3d', bev=.005, parent=kb)
KEYS = {}
for r_ in range(5):
    for c in range(14):
        KEYS[r_, c] = box('tecla', (-.195 + c * .03, -.056 + r_ * .028, .023), (.025, .023, .014), R.choice(['e8c79a', 'd9b487', 'f0d2a8']) if (r_ + c) % 7 else 'ff8a3c', bev=.003, parent=kb)
cyl('raton0', (.36, .06, TZ + .008), .036, .024, .03, '20232e', 8, mat=BRI)
cyl('vaso', (.62, .28, TZ), .036, .048, .13, 'efe0cc', 10); cyl('tapa', (.62, .28, TZ + .13), .051, .045, .016, 'fff3e0', 10)
cyl('taza', (.78, .10, TZ), .045, .045, .1, '1e2029', 10, mat=BRI); cyl('cafe', (.78, .10, TZ + .101), .038, .038, .001, '3b1d0e', 10)
tube('asa', [(.823, .1, TZ + .08), (.86, .1, TZ + .07), (.86, .1, TZ + .035), (.823, .1, TZ + .025)], [.008] * 4, '1e2029', 5, jit=0)
cyl('lata', (.70, -.16, TZ), .033, .033, .125, '3a6fb0', 10, mat=BRI); cyl('lata2', (.70, -.16, TZ + .125), .033, .026, .01, 'c9ced8', 10, mat=BRI)
a_ = [(.40 + .085 * math.cos(t), -.12 + .10 * math.sin(t), TZ + .035 + .012 * math.sin(t)) for t in [math.pi * i / 8 for i in range(9)]]
tube('cascos', a_, [.011] * 9, '1b1d27', 6, jit=0, mat=BRI)
for p in (a_[0], a_[-1]): cyl('almohadilla', (p[0], p[1] - .015, TZ + .002), .045, .036, .042, '262936', 9, mat=BRI)
for i, c in enumerate(['b8452a', '2f5d78', 'd49a45']): box('cuaderno', (.50 + i * .006, .50, TZ + .012 + i * .022), (.2, .14, .02), c, (0, 0, .2 + i * .12))
cyl('maceta', (.52, WY - .22, TZ), .055, .075, .13, 'd8c7b4', 8)
for i in range(26):
    t, u = R.uniform(0, 6.28), R.uniform(.25, 1.25); d = V((math.cos(t) * math.cos(u), math.sin(t) * math.cos(u), math.sin(u))); b0 = V((.52, WY - .22, TZ + .12)); s = d.cross(V((0, 0, 1))).normalized() * .024; L = R.uniform(.12, .21)
    obj('hoja', [b0, b0 + d * L * .55 + s, b0 + d * L + V((0, 0, -.02)), b0 + d * L * .55 - s, b0 + d * L * .5 + V((0, 0, .012))], [[0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], R.choice(['4f7d2c', '6b9a35', '3d6a28']))
tube('flexo', [(1.02, .50, TZ), (1.05, .53, 1.12), (.95, .47, 1.42), (.84, .40, 1.41)], [.012] * 4, '2b2d38', 6, jit=0)
loft('pantalla', [((.84, .40, 1.43), .03, .03, (-.35, -.2, -1)), ((.805, .38, 1.33), .105, .105, (-.35, -.2, -1))], 'd9622b', 10, jit=0, cap=False)
box('bulbo', (.812, .384, 1.345), (.08, .08, .05), 'ffc46a', bev=.02, mat=LUZ)

# ---------- mapa de España ----------
ES = [(-8.9,41.87),(-8.87,42.25),(-9.0,42.6),(-9.27,42.9),(-9.2,43.15),(-8.6,43.35),(-8.3,43.45),(-7.9,43.77),(-7.0,43.55),(-5.85,43.65),(-4.5,43.4),(-3.8,43.48),(-3.0,43.38),(-2.2,43.32),(-1.79,43.37),(-1.4,43.05),(-.7,42.9),(0,42.7),(.7,42.85),(1.45,42.5),(2.3,42.42),(3.17,42.43),(3.3,42.3),(3.2,41.9),(2.2,41.35),(1.2,41.08),(.85,40.72),(0,40),(-.32,39.5),(-.2,39),(.23,38.74),(-.5,38.3),(-.7,37.65),(-1.6,37.35),(-2.1,36.75),(-2.8,36.7),(-4.4,36.7),(-5.3,36.15),(-5.6,36),(-6.3,36.6),(-6.4,36.85),(-7,37.2),(-7.4,37.18),(-7.5,37.6),(-7,38),(-7.3,38.4),(-7,38.9),(-7.5,39.6),(-6.9,39.7),(-6.85,40.3),(-6.9,41),(-6.2,41.6),(-6.6,41.95),(-8.1,41.8)]
IS = [[(2.35,39.6),(3,39.95),(3.45,39.7),(3.1,39.28),(2.6,39.4)],[(3.8,40.0),(4.3,39.98),(4.28,39.8),(3.85,39.9)],[(1.2,38.95),(1.6,39.12),(1.5,38.85)]]
SC, MC = .120, V((.23, 0, 1.98))
def geo(lon, lat): return V(((lon + 2.6) * .766 * SC + MC.x, (lat - 39.9) * SC + MC.z))
def inside(p, q):
    r = False
    for i in range(len(q)):
        a, b = q[i], q[i - 1]
        if (a.y > p.y) != (b.y > p.y) and p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x: r = not r
    return r
MY = WY - .10
def land(pts, step):
    Q = [geo(*p) for p in pts]; n = len(Q); P = Q[:]
    x0, x1, y0, y1 = min(p.x for p in Q), max(p.x for p in Q), min(p.y for p in Q), max(p.y for p in Q); y = y0
    while step and y < y1:
        x = x0
        while x < x1:
            p = V((x + R.uniform(-.35, .35) * step, y + R.uniform(-.35, .35) * step))
            if inside(p, Q) and min((p - q).length for q in Q) > step * .45: P.append(p)
            x += step
        y += step
    vv, _, ff, *_ = delaunay_2d_cdt(P, [(i, (i + 1) % n) for i in range(n)], [], 0, 1e-6)
    ff = [f for f in ff if inside(sum((vv[i] for i in f), V((0, 0))) / 3, Q)]
    hz = [(0 if i < n else R.uniform(.004, .038)) for i in range(len(vv))]
    vs = [(p.x, MY - .05 - h, p.y) for p, h in zip(vv, hz)] + [(p.x * 1, MY + .05, p.y) for p in vv[:n]]
    m = len(vv); side = [[i, (i + 1) % n, m + (i + 1) % n, m + i] for i in range(n)]
    pal = ['2c4a86', '27407a', '34569a', '223768', '3c4f7d']
    obj('tierra', vs, ff + side, '2c4a86', cols=[R.choice(pal) for _ in ff] + ['d8772e'] * n, var=.16)
land(ES, .085)
for i_ in IS: land(i_, 0)
Q = [geo(*p) for p in ES]
for i in range(len(Q)):  # contorno encendido
    a, b = Q[i], Q[(i + 1) % len(Q)]; d = b - a
    box('costa', ((a.x + b.x) / 2, MY - .052, (a.y + b.y) / 2), (d.length + .004, .006, .006), 'ff9a3c', (0, -math.atan2(d.y, d.x), 0), mat=LUZ2, var=0)
box('halo', (MC.x + .03, WY - .025, MC.z), (1.42, .01, 1.06), '12306e', mat=LUZ2, bev=.004, var=0)
CI = dict(mad=(-3.7,40.42,1.7),bcn=(2.0,41.45,1.4),val=(-.5,39.47,1.2),sev=(-5.98,37.39,1.2),zar=(-.88,41.65,1),mal=(-4.42,36.82,.9),mur=(-1.13,37.98,.9),bil=(-2.93,43.2,1),cor=(-8.4,43.2,.9),vll=(-4.72,41.65,.8),pal=(2.75,39.6,.8),bad=(-6.85,38.88,.7),gra=(-3.6,37.18,.7))
CP, NODES = {}, []
for k, (lo, la, s) in CI.items():
    g = geo(lo, la); c = V((g.x, MY - .10, g.y)); CP[k] = c
    o = box('ciudad', (0, 0, 0), (.026 * s, .026 * s, .026 * s), 'ffa53d', (.6, .78, .3), mat=LUZ, var=0); o.location = c; NODES.append((o, R.uniform(0, 6.28)))
for a, b in [('mad','bcn'),('mad','val'),('mad','sev'),('mad','bil'),('mad','cor'),('mad','zar'),('zar','bcn'),('mad','mur'),('sev','mal'),('val','pal'),('mad','bad'),('vll','cor'),('mal','gra'),('gra','mur')]:
    p, q = CP[a], CP[b]; d = q - p; box('red', (p + q) / 2, (d.length, .003, .0035), '58dcff', (0, -math.atan2(d.z, d.x), 0), mat=LUZ2, var=0)

# ---------- el chico ----------
BX, BY = -.40, -.30; G1, G2 = '1d7a68', '17645a'
body = bpy.data.objects.new('cuerpo', None); S.collection.objects.link(body); body.location = (BX, BY, .5); body.rotation_euler = (0, 0, -.32)
loft('torso', [((0, 0, 0), .19, .15, (0, 0, 1)), ((0, -.01, .10), .205, .165, (0, 0, 1)), ((0, 0, .22), .21, .165, (0, .1, 1)), ((0, .02, .36), .225, .16, (0, .15, 1)), ((0, .04, .47), .235, .15, (0, .15, 1)), ((0, .055, .555), .20, .13, (0, .2, 1)), ((0, .075, .62), .125, .11, (0, .2, 1)), ((0, .085, .66), .09, .09, (0, .2, 1))], G1, 12, jit=.007, parent=body)
head = bpy.data.objects.new('cabeza', None); S.collection.objects.link(head); head.parent = body; head.location = (0, .09, .64)
prof_ = [(-.150, .02, .055, .06), (-.128, .035, .105, .125), (-.075, .055, .140, .170), (-.005, .07, .152, .187), (.065, .075, .146, .183), (.125, .068, .132, .165), (.158, .058, .118, .148)]
loft('capucha', [((0, y, z + .08), rx, rz, (0, 1, -.16)) for y, z, rx, rz in prof_], G1, 11, jit=.006, cap=False, parent=head)
loft('nuca', [((0, -.149, .10), .056, .06, (0, 1, -.1)), ((0, -.16, .10), .01, .01, (0, 1, -.1))], G1, 11, jit=0, parent=head)
loft('sombra', [((0, .10, .14), .112, .14, (0, 1, -.16)), ((0, .11, .14), .01, .01, (0, 1, -.16))], '050608', 11, jit=0, parent=head)
loft('ribete_c', [((0, .152, .14), .124, .155, (0, 1, -.16)), ((0, .172, .137), .122, .152, (0, 1, -.16))], G2, 11, jit=0, cap=False, parent=head)
loft('cuello', [((0, .06, .60), .150, .125, (0, .25, 1)), ((0, .055, .655), .148, .13, (0, .3, 1)), ((0, .06, .70), .112, .11, (0, .3, 1))], G2, 11, jit=.008, parent=body)
bpy.context.view_layer.update()
kbM = kb.matrix_world.copy(); FIN = []
SK = 'e39a63'
def arm(side):
    sh = body.matrix_world @ V((side * .205, .05, .50)); w = kbM @ V((side * .095 + .0, -.085, .055)); el = (sh + w) / 2 + V((side * .13, -.05, -.155))
    m1 = sh.lerp(el, .5) + V((side * .02, -.02, .02)); m2 = el.lerp(w, .5) + V((side * .01, 0, 0))
    tube('brazo', [sh + V((-side * .05, 0, .03)), sh, m1, el, m2, w.lerp(m2, .15)], [.07, .088, .078, .07, .056, .046], G1, 9, jit=.005)
    d = (w - m2).normalized(); tube('puno', [w - d * .045, w - d * .005], [.047, .042], G2, 9, jit=0)
    h = bpy.data.objects.new('mano', None); S.collection.objects.link(h); h.location = w; h.rotation_euler = (0, 0, KR + side * .12)
    loft('palma', [((0, .0, 0), .026, .018, (0, 1, 0)), ((0, .035, .006), .040, .018, (0, 1, 0)), ((0, .075, .004), .042, .014, (0, 1, -.1))], SK, 8, jit=.001, parent=h)
    for i in range(4):
        f = bpy.data.objects.new('dedo', None); S.collection.objects.link(f); f.parent = h; f.location = (-.031 + i * .0205, .074, .004)
        L = (.045, .052, .050, .040)[i if side > 0 else 3 - i] if False else (.044, .052, .05, .041)[i]
        tube('falange', [(0, 0, 0), (0, L * .55, .008), (0, L, -.014), (0, L + .006, -.026)], [.0105, .0098, .0088, .006], SK, 6, jit=0, parent=f, var=.06)
        FIN.append((f, R.uniform(0, 6.28), 2.1 + .37 * i + (.21 if side > 0 else 0)))
    t = bpy.data.objects.new('pulgar', None); S.collection.objects.link(t); t.parent = h; t.location = (-side * .034, .03, 0)
    tube('p', [(0, 0, 0), (-side * .018, .022, -.004), (-side * .02, .046, -.016)], [.012, .0105, .008], SK, 6, jit=0, parent=t)
    return h, w.copy()
HANDS = [arm(-1), arm(1)]
for s in (-1, 1):
    p = body.matrix_world @ V((s * .1, .05, .0)); tube('pierna', [p, p + V((.12, .42, .02)), p + V((.13, .47, -.12)), p + V((.12, .44, -.45))], [.09, .08, .07, .06], '232a44', 8)
# silla
ch = bpy.data.objects.new('silla', None); S.collection.objects.link(ch); ch.location = (BX - .03, BY, 0); ch.rotation_euler = (0, 0, -.32)
loft('respaldo', [((0, -.24, .42), .17, .035, (0, -.05, 1)), ((0, -.27, .55), .215, .04, (0, -.1, 1)), ((0, -.285, .74), .225, .04, (0, -.05, 1)), ((0, -.29, .86), .19, .035, (0, 0, 1)), ((0, -.29, .90), .14, .02, (0, 0, 1))], '2a2430', 10, jit=.003, parent=ch)
box('asiento', (0, 0, .42), (.46, .46, .08), '2a2430', bev=.025, parent=ch)
for s in (-1, 1): box('reposabrazos', (s * .27, -.02, .60), (.06, .27, .035), '3a3340', bev=.01, parent=ch); box('soporte', (s * .27, -.05, .5), (.03, .04, .17), '1c1a22', parent=ch)

# ---------- datos ----------
def bez(p, t):
    p = p[:]
    while len(p) > 1: p = [a.lerp(b, t) for a, b in zip(p, p[1:])]
    return p[0]
END = kbM @ V((.02, .02, .05)); FL = []
for i, (k, side) in enumerate([('mad', 1), ('bcn', 1), ('val', 1), ('mur', 1), ('bil', 1), ('zar', 1), ('sev', -1), ('mal', -1), ('bad', -1), ('cor', -1), ('mad', -1), ('gra', 1)]):
    c = CP[k]; j = lambda a: V((R.uniform(-a, a), R.uniform(-a, a), R.uniform(-a, a)))
    if side > 0: ct = [c, c + V((.05, -.35, .06)), V((.72, .80, 1.72)) + j(.07), V((.66, .30, 1.36)) + j(.06), V((.22, .22, 1.22)) + j(.04), END + j(.03)]
    else: ct = [c, c + V((0, -.35, .05)), V((-.02, .85, 1.75)) + j(.06), V((-.12, .45, 1.45)) + j(.05), V((.08, .22, 1.15)) + j(.04), END + j(.03)]
    FL.append(ct); col = '46d9ff' if i % 3 else 'ff9a3c'
    tube('hilo', [bez(ct, u / 26) for u in range(27)], [.0016] * 27, col, 3, jit=0, mat=LUZ2, var=0, cap=False)
PK = []
for i in range(230):
    big = i % 9 == 0
    o = box('dato', (0, 0, 0), (.034, .004, .024) if big else (.011, .011, .011), R.choice(['5fe6ff', '5fe6ff', '9df2ff', 'ff9a3c']) if not big else R.choice(['8ff0ff', 'ffc07a']), mat=LUZ if not big else LUZ2, var=0)
    PK.append((o, FL[i % len(FL)], R.random(), R.uniform(.85, 1.15), V([R.gauss(0, .014) for _ in range(3)]), R.uniform(-3, 3), big))

# ---------- luces y camara ----------
def light(kind, loc, col, e, size=.1, to=None):
    l = bpy.data.lights.new('l', kind); l.color = srgb(col); l.energy = e
    if kind == 'AREA': l.size = size
    else: l.shadow_soft_size = size
    o = bpy.data.objects.new('l', l); S.collection.objects.link(o); o.location = loc
    if to: o.rotation_euler = (V(to) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
flexo = light('POINT', (.77, .36, 1.25), 'ff9a45', 15, .05)
light('POINT', (-1.15, WY - .4, 1.8), 'ff7a2a', 16, .07)
light('AREA', (.1, .62, 1.18), '58e0b0', 5, .7, (-.35, -.2, 1.0))
light('AREA', (.45, 1.0, 2.1), '4a8cff', 7, 1.2, (-.2, -.3, 1.0))
light('AREA', (-2.0, -1.7, 2.7), '5b78ff', 48, 1.4, (-.3, 0, 1.0))
light('AREA', (1.5, -1.4, 2.6), 'ff9a5a', 34, 1.0, (0, .1, .9))
llega = light('POINT', tuple(END + V((0, 0, .06))), '55e4ff', 1, .05)
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.012, .016, .04, 1)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24; cam.data.lens = 23

ease = lambda x: x * x * (3 - 2 * x)
M0 = [(o, o.scale.copy()) for o, _, _ in SCR]
def pose(f):
    t = f / FPS; u = f / (N - 1); e = .35 * u + .65 * ease(u)
    a, b = V((.34, -2.18, 2.02)), V((.20, -1.60, 1.78)); ta, tb = V((-.03, .7, 1.33)), V((.04, .7, 1.33))
    cam.location = a.lerp(b, e); cam.rotation_euler = (ta.lerp(tb, e) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    for o, ct, ph, sp, off, spin, big in PK:
        s = (ph + t * .30 * sp) % 1; p = bez(ct, s); g = math.sin(math.pi * s) ** .5
        o.location = p + off * g * (1.5 if big else 1); k = min(1, s * 12) * min(1, (1 - s) * 10)
        o.scale = (max(k, .001),) * 3; o.rotation_euler = (spin * .15 if big else spin * t, spin * .1, spin * (.3 if big else 1) * (t * .6 + 1))
    for o, ph in NODES: o.scale = (1 + .35 * max(0, math.sin(t * 4.2 + ph)),) * 3
    for o, ph, sp in SCR: o.scale.x = .55 + .45 * abs(math.sin(t * sp + ph))
    for i, (o, ph, fr) in enumerate(FIN): o.rotation_euler.x = .10 + .42 * max(0, math.sin(2 * math.pi * fr * t + ph)) ** 2 * (1 if math.sin(t * 1.7 + i // 4 * 2) > -.75 else .1)
    for i, (h, p) in enumerate(HANDS): h.location = p + V((.010 * math.sin(t * 2.3 + i * 2), .004 * math.sin(t * 3.1 + i), .003 * math.sin(t * 6 + i)))
    for (r_, c), o in KEYS.items():
        x = math.sin(r_ * 12.9898 + c * 78.233) * 43758.5; x -= math.floor(x); o.location.z = -.006 if math.sin(t * (3 + 5 * x) + x * 40) > .93 and 2 < c < 11 else 0
    body.scale = (1, 1, 1 + .006 * math.sin(t * 1.9)); head.rotation_euler = (-.05 + .03 * math.sin(t * 1.1), 0, .10 * math.sin(t * .75 + .4))
    llega.data.energy = 1.0 + .5 * math.sin(t * 7) + .3 * math.sin(t * 13); flexo.data.energy = 15 * (1 + .02 * math.sin(t * 19))
S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = int(SPP); c.use_adaptive_sampling = True; c.adaptive_threshold = .04
c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 1; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 3; c.use_light_tree = True
import _cycles; print('OIDN', getattr(_cycles, 'with_openimagedenoise', None))
c.use_denoising = bool(getattr(_cycles, 'with_openimagedenoise', False)); S.render.use_persistent_data = True
S.render.resolution_x, S.render.resolution_y = int(RW), int(RH); S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'; S.view_settings.exposure = .8
S.render.image_settings.file_format = 'PNG'
fr = [int(x) for x in FR.split(',')] if ':' not in FR else list(range(*[int(x) for x in FR.split(':')]))
import os, time
for f in fr:
    q = f'{OUT}/{f:04d}.png'
    if os.path.exists(q) and ':' in FR: continue
    t0 = time.time(); pose(f); S.render.filepath = q; bpy.ops.render.render(write_still=True); print('FOTOGRAMA', f, round(time.time() - t0, 1), flush=True)
