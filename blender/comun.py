"""Piezas low-poly compartidas por las escenas."""
import bpy, bmesh, math, random
from mathutils import Vector as V, Matrix, Euler, noise
from mathutils.geometry import delaunay_2d_cdt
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


def boxes(name, L, mat=MAT, var=.1, parent=None):
    """Muchas cajas en una sola malla. L: (centro, medidas, color[, giro])"""
    vs, fs, cs = [], [], []
    for c, s, col, *r in L:
        M = Matrix.Translation(c) @ Euler(r[0] if r else (0, 0, 0)).to_matrix().to_4x4(); n = len(vs); k = 1 + R.uniform(-var, var)
        vs += [M @ V((x * s[0] / 2, y * s[1] / 2, z * s[2] / 2)) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
        fs += [[n + i for i in f] for f in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3))]
        cs += [[x * k for x in srgb(col)]] * 6
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    a.data.foreach_set('color', [v for c in cs for _ in range(4) for v in (*c, 1)]); me.materials.append(mat)
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o); o.parent = parent; return o
def empty(loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    e = bpy.data.objects.new('e', None); S.collection.objects.link(e); e.location = loc; e.rotation_euler = rot; e.parent = parent; return e
def light(kind, loc, col, e, size=.1, to=None):
    l = bpy.data.lights.new('l', kind); l.color = srgb(col); l.energy = e
    if kind == 'AREA': l.size = size
    elif kind == 'SUN': l.angle = size
    else: l.shadow_soft_size = size
    o = bpy.data.objects.new('l', l); S.collection.objects.link(o); o.location = loc
    if to: o.rotation_euler = (V(to) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
def glow(name, col, e):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); x = n.nodes.new('ShaderNodeEmission'); o = n.nodes.new('ShaderNodeOutputMaterial')
    x.inputs[0].default_value = (*srgb(col), 1); x.inputs[1].default_value = e; n.links.new(x.outputs[0], o.inputs[0]); return m, x.inputs[1]
def text(s, size, mat, font, loc, rot, depth=.0, outline=0, parent=None):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.size = size; c.font = bpy.data.fonts.load(font, check_existing=True); c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = depth
    if outline: c.fill_mode = 'NONE'; c.bevel_depth = outline; c.bevel_resolution = 1; c.resolution_u = 4
    c.materials.append(mat); o = bpy.data.objects.new('t', c); S.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; o.parent = parent; return o
def setup(rw, rh, spp, expo=.8, world=(.012, .016, .04)):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (*world, 1)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24; cam.data.clip_start = .02
    S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .04
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 1; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 3; c.use_light_tree = True; c.use_denoising = True
    S.render.use_persistent_data = True; S.render.resolution_x, S.render.resolution_y = rw, rh; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'; S.view_settings.exposure = expo; S.render.image_settings.file_format = 'PNG'
    return cam
def look(cam, loc, to, lens, roll=0):
    cam.location = loc; q = (V(to) - V(loc)).to_track_quat('-Z', 'Y'); cam.rotation_mode = 'QUATERNION'; cam.rotation_quaternion = q @ Euler((0, 0, roll)).to_quaternion(); cam.data.lens = lens
ease = lambda x: (lambda x: x * x * (3 - 2 * x))(min(1, max(0, x)))
lerp = lambda a, b, t: a + (b - a) * t

ES = [(-8.9,41.87),(-8.87,42.25),(-9.0,42.6),(-9.27,42.9),(-9.2,43.15),(-8.6,43.35),(-8.3,43.45),(-7.9,43.77),(-7.0,43.55),(-5.85,43.65),(-4.5,43.4),(-3.8,43.48),(-3.0,43.38),(-2.2,43.32),(-1.79,43.37),(-1.4,43.05),(-.7,42.9),(0,42.7),(.7,42.85),(1.45,42.5),(2.3,42.42),(3.17,42.43),(3.3,42.3),(3.2,41.9),(2.2,41.35),(1.2,41.08),(.85,40.72),(0,40),(-.32,39.5),(-.2,39),(.23,38.74),(-.5,38.3),(-.7,37.65),(-1.6,37.35),(-2.1,36.75),(-2.8,36.7),(-4.4,36.7),(-5.3,36.15),(-5.6,36),(-6.3,36.6),(-6.4,36.85),(-7,37.2),(-7.4,37.18),(-7.5,37.6),(-7,38),(-7.3,38.4),(-7,38.9),(-7.5,39.6),(-6.9,39.7),(-6.85,40.3),(-6.9,41),(-6.2,41.6),(-6.6,41.95),(-8.1,41.8)]
IS = [[(2.35,39.6),(3,39.95),(3.45,39.7),(3.1,39.28),(2.6,39.4)],[(3.8,40.0),(4.3,39.98),(4.28,39.8),(3.85,39.9)],[(1.2,38.95),(1.6,39.12),(1.5,38.85)]]
def inside(p, q):
    r = False
    for i in range(len(q)):
        a, b = q[i], q[i - 1]
        if (a.y > p.y) != (b.y > p.y) and p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x: r = not r
    return r

class Chico:
    """Encapuchado sin rostro. Mira hacia +Y y teclea sobre kbM (matriz del teclado)."""
    def __init__(s, loc, rz, kbM, c1='1d7a68', c2='17645a', silla=True):
        s.body = body = empty(loc, (0, 0, rz)); s.fin = []; g = loft
        g('torso', [((0, 0, 0), .19, .15, (0, 0, 1)), ((0, -.01, .10), .205, .165, (0, 0, 1)), ((0, 0, .22), .21, .165, (0, .1, 1)), ((0, .02, .36), .225, .16, (0, .15, 1)), ((0, .04, .47), .235, .15, (0, .15, 1)), ((0, .055, .555), .20, .13, (0, .2, 1)), ((0, .075, .62), .125, .11, (0, .2, 1)), ((0, .085, .66), .09, .09, (0, .2, 1))], c1, 14, jit=.009, parent=body)
        s.head = h = empty((0, .09, .64), parent=body)
        P = [(-.150, .02, .055, .06), (-.128, .035, .105, .125), (-.075, .055, .140, .170), (-.035, .064, .150, .182), (.02, .074, .152, .187), (.065, .075, .146, .183), (.125, .068, .132, .165), (.158, .058, .118, .148)]
        g('capucha', [((0, y, z + .08), rx, rz_, (0, 1, -.16)) for y, z, rx, rz_ in P], c1, 14, jit=.007, cap=False, parent=h)
        g('nuca', [((0, -.136, .10), .092, .108, (0, 1, -.1)), ((0, -.158, .10), .052, .058, (0, 1, -.1)), ((0, -.168, .10), .01, .01, (0, 1, -.1))], c1, 14, jit=0, parent=h)
        g('sombra', [((0, .09, .14), .118, .148, (0, 1, -.16)), ((0, .10, .14), .01, .01, (0, 1, -.16))], '020203', 14, jit=0, parent=h, var=0, mat=glow('vacio', '010102', 1)[0])
        g('ribete', [((0, .150, .14), .126, .158, (0, 1, -.16)), ((0, .176, .137), .121, .151, (0, 1, -.16)), ((0, .160, .139), .108, .138, (0, 1, -.16))], c2, 14, jit=.002, cap=False, parent=h)
        g('cuello', [((0, .06, .60), .150, .125, (0, .25, 1)), ((0, .055, .655), .148, .13, (0, .3, 1)), ((0, .06, .70), .112, .11, (0, .3, 1))], c2, 12, jit=.010, parent=body)
        for k in (-1, 1): tube('cordon', [(k * .05, .185, .62), (k * .06, .215, .54), (k * .055, .205, .44)], [.006, .006, .007], 'cfe6da', 5, jit=0, parent=body)
        bpy.context.view_layer.update(); s.hands = []; s.krz = kbM.to_euler().z; G1, G2, SK = c1, c2, 'e39a63'
        for side in (-1, 1):
            sh = body.matrix_world @ V((side * .205, .05, .50)); w = kbM @ V((side * .095, -.085, .055)); right = body.matrix_world.to_3x3() @ V((1, 0, 0))
            el = (sh + w) / 2 + right * side * .13 + body.matrix_world.to_3x3() @ V((0, -.05, -.155)); m1 = sh.lerp(el, .5) + right * side * .02; m2 = el.lerp(w, .5) + right * side * .01
            tube('brazo', [sh - right * side * .05 + V((0, 0, .03)), sh, m1, m1.lerp(el, .6), el, m2, w.lerp(m2, .15)], [.07, .088, .078, .079, .070, .056, .046], G1, 10, jit=.007)
            d = (w - m2).normalized(); tube('puno', [w - d * .045, w - d * .005], [.047, .042], G2, 9, jit=0)
            hd = empty(w, (0, 0, s.krz + side * .12))
            loft('palma', [((0, .0, 0), .026, .018, (0, 1, 0)), ((0, .035, .006), .040, .018, (0, 1, 0)), ((0, .075, .004), .042, .014, (0, 1, -.1))], SK, 8, jit=.001, parent=hd)
            for i in range(4):
                f = empty((-.031 + i * .0205, .074, .004), parent=hd); L = (.044, .052, .05, .041)[i]
                tube('falange', [(0, 0, 0), (0, L * .55, .008), (0, L, -.014), (0, L + .006, -.026)], [.0105, .0098, .0088, .006], SK, 6, jit=0, parent=f, var=.06); s.fin.append((f, R.uniform(0, 6.28), 2.1 + .37 * i + (.21 if side > 0 else 0)))
            t = empty((-side * .034, .03, 0), parent=hd); tube('p', [(0, 0, 0), (-side * .018, .022, -.004), (-side * .02, .046, -.016)], [.012, .0105, .008], SK, 6, jit=0, parent=t); s.hands.append((hd, w.copy()))
        for k in (-1, 1):
            q = body.matrix_world.to_3x3(); p = body.matrix_world @ V((k * .1, .05, 0)); tube('pierna', [p, p + q @ V((0, .42, .02)), p + q @ V((0, .47, -.12)), p + q @ V((0, .44, -.45))], [.09, .08, .07, .06], '232a44', 9)
        if silla:
            ch = empty((loc[0], loc[1], loc[2] - .5), (0, 0, rz))
            loft('respaldo', [((0, -.24, .42), .17, .035, (0, -.05, 1)), ((0, -.27, .55), .235, .04, (0, -.1, 1)), ((0, -.285, .74), .265, .04, (0, -.05, 1)), ((0, -.29, .92), .25, .035, (0, 0, 1)), ((0, -.29, 1.0), .19, .02, (0, 0, 1))], '2a2430', 10, jit=.003, parent=ch)
            box('asiento', (0, 0, .42), (.46, .46, .08), '2a2430', bev=.025, parent=ch); cyl('pie', (0, 0, 0), .04, .04, .4, '1c1a22', 7, parent=ch)
            for k in (-1, 1): box('brazo_s', (k * .28, -.02, .60), (.06, .27, .035), '3a3340', bev=.01, parent=ch); box('sop', (k * .28, -.05, .5), (.03, .04, .17), '1c1a22', parent=ch)
    def pose(s, t):
        for i, (o, ph, fr) in enumerate(s.fin): o.rotation_euler.x = .10 + .42 * max(0, math.sin(2 * math.pi * fr * t + ph)) ** 2
        for i, (h, p) in enumerate(s.hands): h.location = p + V((.010 * math.sin(t * 2.3 + i * 2), .004 * math.sin(t * 3.1 + i), .003 * math.sin(t * 6 + i)))
        s.body.scale = (1, 1, 1 + .006 * math.sin(t * 1.9)); s.head.rotation_euler = (-.05 + .03 * math.sin(t * 1.1), 0, .08 * math.sin(t * .75 + .4))
def teclado(loc, rz, emit=None):
    kb = empty(loc, (.05, 0, rz)); box('base', (0, 0, .008), (.44, .15, .018), '2b2f3d', bev=.005, parent=kb)
    m = emit or MAT
    boxes('teclas', [((-.195 + c * .03, -.056 + r * .028, .023), (.025, .023, .014), 'e9f7ea') for r in range(5) for c in range(14)], m, .08, kb)
    bpy.context.view_layer.update(); return kb
def planta(p, h=.13, n=26, col='d8c7b4'):
    cyl('maceta', p, .055, .075, h, col, 8)
    for _ in range(n):
        t, u = R.uniform(0, 6.28), R.uniform(.25, 1.25); d = V((math.cos(t) * math.cos(u), math.sin(t) * math.cos(u), math.sin(u))); b0 = V(p) + V((0, 0, h - .01)); q = d.cross(V((0, 0, 1))).normalized() * .024; L = R.uniform(.12, .21)
        obj('hoja', [b0, b0 + d * L * .55 + q, b0 + d * L + V((0, 0, -.02)), b0 + d * L * .55 - q, b0 + d * L * .5 + V((0, 0, .012))], [[0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], R.choice(['4f7d2c', '6b9a35', '3d6a28']))
