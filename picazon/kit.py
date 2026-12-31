"""Kit de construcción: mallas, materiales, personajes, flotadores y utilería (Blender/bpy)."""
import bpy, math, random, os, tempfile
import numpy as np
from mathutils import Vector, Matrix, Euler
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__))
TMP = os.environ.get('PICAZON_TEX') or tempfile.mkdtemp(prefix='tex_')
os.makedirs(TMP, exist_ok=True)
FONT = os.path.join(HERE, 'fonts', 'Montserrat-Black.ttf')
R = math.radians
_mesh, _mat, _img = {}, {}, {}
ZOOM = [1.0]      # apertura extra de cámara del plano actual

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mesh.clear(); _mat.clear(); _img.clear(); random.seed(7)

# ---------- utilidades ----------
def lerp(a, b, u):
    if isinstance(a, (tuple, list)): return tuple(lerp(x, y, u) for x, y in zip(a, b))
    return a + (b - a) * u
def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def K(t, keys):
    """valor interpolado entre claves [(t, v), ...]"""
    if t <= keys[0][0]: return keys[0][1]
    for (a, va), (b, vb) in zip(keys, keys[1:]):
        if t <= b: return lerp(va, vb, ease((t - a) / (b - a)))
    return keys[-1][1]
def osc(t, hz=3, amp=1, ph=0): return amp * math.sin(2 * math.pi * hz * t + ph)
def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)
def rgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

# ---------- materiales ----------
def M(col, rough=.55, metal=0, emit=0, alpha=1, coat=0, sss=0):
    k = (col, rough, metal, emit, alpha, coat)
    if k in _mat: return _mat[k]
    m = bpy.data.materials.new(str(k)); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']; I = b.inputs
    I['Base Color'].default_value = lin(col); I['Roughness'].default_value = rough
    I['Metallic'].default_value = metal; I['Alpha'].default_value = alpha
    I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .12
    if emit: I['Emission Color'].default_value = lin(col); I['Emission Strength'].default_value = emit
    _mat[k] = m; return m
def image(name, make):
    if name not in _img:
        p = os.path.join(TMP, name + '.png')
        if not os.path.exists(p):
            q = f'{p}.{os.getpid()}'; make().save(q, 'PNG'); os.replace(q, p)
        _img[name] = bpy.data.images.load(p)
    return _img[name]
def T(name, make, scale=None, rough=.6, alpha=False, coat=0, bump=0, emit=0):
    k = ('T', name, scale, rough, coat, bump, emit)
    if k in _mat: return _mat[k]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes['Principled BSDF']; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = image(name, make)
    if scale:
        uv = nt.nodes.new('ShaderNodeUVMap'); mp = nt.nodes.new('ShaderNodeMapping')
        s = scale if isinstance(scale, tuple) else (scale, scale)
        mp.inputs['Scale'].default_value = (1 / s[0], 1 / s[1], 1)
        nt.links.new(uv.outputs[0], mp.inputs[0]); nt.links.new(mp.outputs[0], tx.inputs[0])
    else: tx.extension = 'EXTEND'
    nt.links.new(tx.outputs[0], b.inputs['Base Color'])
    if alpha: nt.links.new(tx.outputs[1], b.inputs['Alpha'])
    if bump:
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .08
        nt.links.new(tx.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], b.inputs['Normal'])
    if emit: nt.links.new(tx.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = emit
    b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .1
    _mat[k] = m; return m

# ---------- texturas ----------
def noise(n=512, octs=(4, 8, 16, 32, 64), seed=1, tile=True, w=None):
    r = np.random.RandomState(seed); w = w or n; out = np.zeros((n, w)); amp = 1; tot = 0
    for o in octs:
        a = r.rand(o, o * w // n); a = np.pad(a, 2, mode='wrap')
        im = Image.fromarray((a * 255).astype(np.uint8)).resize(((w * (o * w // n + 4)) // (o * w // n), n * (o + 4) // o), Image.BICUBIC)
        x = 2 * n // o; out += np.asarray(im, float)[x:x + n, x:x + w] / 255 * amp; tot += amp; amp *= .6
    return out / tot
def miximg(c1, c2, m):
    a, b = np.array(rgb(c1), float), np.array(rgb(c2), float)
    return Image.fromarray((a + (b - a) * np.clip(m, 0, 1)[..., None]).astype(np.uint8))
def tx_grass():
    r = np.random.RandomState(3); im = miximg('#2f7d24', '#5fb83f', noise(1024, (4, 8, 64, 256), 5) * 1.8 - .4); d = ImageDraw.Draw(im)
    for _ in range(16000):
        x, y = r.randint(0, 1024, 2); a = r.rand() * 6.3; l = r.randint(6, 16); g = r.rand()
        d.line([x, y, x + l * math.cos(a), y + l * math.sin(a)], fill=tuple(int(v * (.62 + .6 * g)) for v in (80, 165, 52)), width=2)
    return im
def tx_lawn():
    im = np.asarray(tx_grass(), float); s = np.where((np.arange(1024) // 128) % 2, .86, 1.1)[:, None, None]
    return Image.fromarray(np.clip(im * s, 0, 255).astype(np.uint8))
def tx_stones():
    n = 768; r = np.random.RandomState(4); g = 8; pts = []
    for i in range(g):
        for j in range(g): pts.append(((i + .15 + .7 * r.rand()) * n / g, (j + .15 + .7 * r.rand()) * n / g, r.rand()))
    Y, X = np.mgrid[0:n, 0:n]; d1 = np.full((n, n), 1e9); d2 = d1.copy(); sh = np.zeros((n, n))
    for x, y, s in pts:
        dx = np.abs(X - x); dx = np.minimum(dx, n - dx); dy = np.abs(Y - y); dy = np.minimum(dy, n - dy); d = np.hypot(dx, dy)
        c = d < d1; d2 = np.where(c, d1, np.minimum(d2, d)); d1 = np.where(c, d, d1); sh = np.where(c, s, sh)
    e = np.clip((d2 - d1 - 3) / 7, 0, 1)
    v = (.74 + .13 * sh + .1 * (noise(n, (8, 32, 128), 2) - .5)); v = (v * e + .42 * (1 - e)) * .82
    return Image.fromarray(np.clip(np.stack([v * 250, v * 248, v * 246], -1), 0, 255).astype(np.uint8))
def tx_brick():
    im = Image.new('RGB', (512, 512), '#d9cfc4'); d = ImageDraw.Draw(im); r = random.Random(2)
    for j in range(8):
        for i in range(-1, 5):
            x = i * 128 + (64 if j % 2 else 0); k = r.uniform(.85, 1.1)
            for w in (0, 512, -512): d.rectangle([x + 5 + w, j * 64 + 5, x + 123 + w, j * 64 + 59], fill=tuple(int(c * k) for c in (178, 74, 50)))
    return im
def tx_siding(c):
    def f():
        a = np.ones((256, 256, 3)) * np.array(rgb(c)); y = np.arange(256) % 64
        s = np.where(y < 5, .72, .95 + .07 * y / 64)[:, None, None]
        return Image.fromarray(np.clip(a * s * (.96 + .08 * noise(256, (4, 8, 64), 9)[..., None]), 0, 255).astype(np.uint8))
    return f
def siding(c): return T('sid' + c[1:], tx_siding(c), 2.6, .7, bump=.3)
def tx_planks(c1, c2):
    def f():
        n = 512; a = np.zeros((n, n)); r = np.random.RandomState(6)
        for i in range(4):
            col = noise(n, (2, 4), i, w=n)[:, :1] * .3 + r.rand() * .5
            st = np.asarray(Image.fromarray((r.rand(8, 128) * 255).astype(np.uint8)).resize((128, n), Image.BICUBIC), float) / 255
            a[:, i * 128:(i + 1) * 128] = col + st * .3; a[:, i * 128:i * 128 + 4] = 1.6; k = r.randint(n); a[k:k + 4, i * 128:(i + 1) * 128] = 1.6
        return miximg(c1, c2, a / 1.6)
    return f
def tx_road():
    v = noise(512, (4, 64, 256), 8); return miximg('#33373f', '#5a5f68', v * 1.6 - .4)
def tx_tiles():
    im = Image.new('RGB', (512, 512), '#8c9096'); d = ImageDraw.Draw(im)
    for i in range(2):
        for j in range(2): d.rectangle([i * 256 + 4, j * 256 + 4, i * 256 + 251, j * 256 + 251], fill=('#c3c6ca', '#b9bcc1')[(i + j) % 2])
    return im
def checker(c1, c2, name):
    def f():
        im = Image.new('RGB', (256, 256), c1); d = ImageDraw.Draw(im); d.rectangle([0, 0, 127, 127], fill=c2); d.rectangle([128, 128, 255, 255], fill=c2); return im
    return name, f
def tx_gingham(c, bg='#f5f2ea'):
    def f():
        a, b = np.array(rgb(bg), float), np.array(rgb(c), float); y = (np.arange(256) // 128)[:, None]; m = (y + y.T) / 2
        return Image.fromarray((a + (b - a) * m[..., None]).astype(np.uint8))
    return f
def gingham(c, bg='#f5f2ea', s=.8): return T('ging' + c[1:] + bg[1:], tx_gingham(c, bg), s, .8)
def stripes(c1, c2, s=.5, v=False):
    def f():
        im = Image.new('RGB', (64, 64), c1); ImageDraw.Draw(im).rectangle([0, 0, 31, 63] if v else [0, 0, 63, 31], fill=c2); return im
    return T(f'str{c1[1:]}{c2[1:]}{int(v)}', f, s, .8)
def dots(bg, c, s=.45):
    def f():
        im = Image.new('RGB', (256, 256), bg); d = ImageDraw.Draw(im)
        for x, y in ((64, 64), (192, 192)): d.ellipse([x - 26, y - 26, x + 26, y + 26], fill=c)
        return im
    return T(f'dot{bg[1:]}{c[1:]}', f, s, .8)
def tx_leaf(c1, c2): return lambda: miximg(c1, c2, (noise(256, (4, 8, 16), 3) * 6).round() / 4 - .3)
def leaf(c1='#2e8a2c', c2='#6cc95a'): return T('leaf' + c1[1:], tx_leaf(c1, c2), 3, .8)
def tx_basket():
    im = Image.new('RGB', (256, 256), '#6d4420'); d = ImageDraw.Draw(im)
    for j in range(8):
        for i in range(-1, 5): d.ellipse([i * 64 + (32 if j % 2 else 0) + 2, j * 32 + 2, i * 64 + (32 if j % 2 else 0) + 64, j * 32 + 32], fill='#b07a3e')
    return im
def tx_rug():
    im = Image.new('RGB', (256, 256), '#d8c7a4'); d = ImageDraw.Draw(im)
    for j in range(0, 256, 16): d.line([0, j, 256, j], fill='#ad9871', width=5)
    return im
def text_img(txt, w, h, fg, bg=(0, 0, 0, 0), size=100):
    im = Image.new('RGBA', (w, h), bg); d = ImageDraw.Draw(im); d.text((w / 2, h / 2), txt, font=ImageFont.truetype(FONT, size), fill=fg, anchor='mm'); return im

# ---------- mallas ----------
def _mk(verts, faces, uvs=None, normals=None, smooth=True, angle=None):
    me = bpy.data.meshes.new('m'); me.from_pydata(verts, [], faces); me.materials.append(None)
    if uvs is not None:
        l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', np.array(uvs, dtype=np.float32).ravel())
    me.polygons.foreach_set('use_smooth', [smooth] * len(faces)); me.update()
    if normals is not None: me.normals_split_custom_set_from_vertices(normals)
    elif angle: me.set_sharp_from_angle(angle=R(angle))
    return me
def rbox(sx, sy, sz, b=.08, n=3, oz=0):
    k = ('rb', sx, sy, sz, b, n, oz)
    if k in _mesh: return _mesh[k]
    h = (sx / 2, sy / 2, sz / 2); b = min(b, *(x * .98 for x in h))
    def ax(H):
        a = [H - b + b * math.tan(R(45 * i / n)) for i in range(n + 1)]; return [-x for x in reversed(a)] + a
    V, F, U, N = [], [], [], []
    for a in range(3):
        i, j = [(1, 2), (0, 2), (0, 1)][a]
        for s in (-1, 1):
            A, B = ax(h[i]), ax(h[j]); o = len(V); la = len(A)
            for y in B:
                for x in A:
                    p = [0, 0, 0]; p[a] = s * h[a]; p[i] = x; p[j] = y
                    q = [max(-(h[c] - b), min(h[c] - b, p[c])) for c in range(3)]
                    d = Vector([p[c] - q[c] for c in range(3)]).normalized()
                    V.append((q[0] + b * d[0], q[1] + b * d[1], q[2] + b * d[2] + oz)); N.append(d)
            fl = (s > 0) == (a in (0, 2))
            for y in range(la - 1):
                for x in range(la - 1):
                    f = [o + y * la + x, o + y * la + x + 1, o + (y + 1) * la + x + 1, o + (y + 1) * la + x]
                    if not fl: f.reverse()
                    F.append(f); sgn = s if a == 0 else (-s if a == 1 else 1)
                    U += [(V[v][i] * sgn, V[v][j]) for v in f]
    _mesh[k] = _mk(V, F, U, N); return _mesh[k]
def lathe(prof, seg=32, angle=40, key=None, uvn=False):
    k = ('la', tuple(prof), seg)
    if k in _mesh: return _mesh[k]
    V, F, U = [], [], []; m = len(prof)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for r, z in prof: V.append((r * math.sin(a), -r * math.cos(a), z))
    for i in range(seg):
        for j in range(m - 1):
            i2 = (i + 1) % seg; f = [i * m + j, i2 * m + j, i2 * m + j + 1, i * m + j + 1]; F.append(f)
            for (p, q) in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)): U.append((p / seg, q / (m - 1)))
    _mesh[k] = _mk(V, F, U, angle=angle); return _mesh[k]
def cyl(r, h, r2=None, seg=24, b=.03):
    r2 = r if r2 is None else r2
    return lathe([(0, 0), (r - b, 0), (r, b), (r2, h - b), (r2 - b, h), (0, h)], seg)
def ball(r=1, seg=24): return lathe([(r * math.sin(math.pi * i / 14), -r * math.cos(math.pi * i / 14)) for i in range(15)], seg, 80)
def torus(Rr, r, zs=1, seg=56, m=20):
    return lathe([(Rr - r * math.cos(2 * math.pi * j / m), -r * zs * math.sin(2 * math.pi * j / m) * -1) for j in range(m, -1, -1)], seg, 80)
def quad(w=1, h=1, axis='y', unit=True):
    k = ('q', w, h, axis, unit)
    if k in _mesh: return _mesh[k]
    x, y = w / 2, h / 2
    V = [(-x, 0, -y), (x, 0, -y), (x, 0, y), (-x, 0, y)] if axis == 'y' else [(-x, -y, 0), (x, -y, 0), (x, y, 0), (-x, y, 0)]
    U = [(0, 0), (1, 0), (1, 1), (0, 1)] if unit else [(-x, -y), (x, -y), (x, y), (-x, y)]
    _mesh[k] = _mk(V, [(0, 1, 2, 3)], U, smooth=False); return _mesh[k]
def prism(w, d, h, over=.5):
    k = ('pr', w, d, h, over)
    if k in _mesh: return _mesh[k]
    x, y = w / 2 + over, d / 2 + over; t = .35
    V = [(-x, -y, 0), (0, -y, h), (x, -y, 0), (-x, y, 0), (0, y, h), (x, y, 0)]; V += [(a, b, c + t) for a, b, c in V]
    F = [(6, 7, 10, 9), (7, 8, 11, 10), (0, 1, 7, 6), (1, 2, 8, 7), (4, 3, 9, 10), (5, 4, 10, 11), (0, 3, 4, 1), (1, 4, 5, 2), (3, 0, 6, 9), (2, 5, 11, 8)]
    U = [(V[v][1], math.hypot(V[v][0], V[v][2])) for f in F for v in f]
    _mesh[k] = _mk(V, F, U, smooth=False); return _mesh[k]
def tube(pts, r, seg=10):
    """tubo por puntos; r número o lista"""
    n = len(pts); P = [Vector(p) for p in pts]; V, F, U = [], [], []; up = Vector((1, 0, 0))
    for i, p in enumerate(P):
        d = (P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized(); s = d.cross(up)
        if s.length < .1: s = d.cross(Vector((0, 1, 0)))
        s.normalize(); w = d.cross(s); rr = r[i] if isinstance(r, (list, tuple)) else r
        for j in range(seg): a = 2 * math.pi * j / seg; V.append(tuple(p + (s * math.cos(a) + w * math.sin(a)) * rr))
    for i in range(n - 1):
        for j in range(seg): F.append((i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j))
    F += [tuple(reversed(range(seg))), tuple((n - 1) * seg + j for j in range(seg))]
    return _mk(V, F, [(0, 0)] * sum(map(len, F)))
def catmull(pts, n=6):
    P = [Vector(p) for p in pts]; P = [P[0]] + P + [P[-1]]; o = []
    for i in range(1, len(P) - 2):
        for k in range(n):
            t = k / n; a, b, c, d = P[i - 1:i + 3]
            o.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return o + [P[-2]]

def O(mesh, mat=None, loc=(0, 0, 0), rot=(0, 0, 0), s=1, p=None):
    o = bpy.data.objects.new('o', mesh); bpy.context.scene.collection.objects.link(o)
    o.location = loc; o.rotation_euler = [R(a) for a in rot]; o.scale = (s,) * 3 if isinstance(s, (int, float)) else s
    if p is not None: o.parent = p
    if mat is not None: o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = mat
    return o
def E(loc=(0, 0, 0), rot=(0, 0, 0), p=None, s=1): return O(None, None, loc, rot, s, p)
def rot(o, x=0, y=0, z=0): o.rotation_euler = (R(x), R(y), R(z))
def hide(o, h=True):
    for c in [o] + list(o.children_recursive): c.hide_render = h

# ---------- caras ----------
def tx_face(kind, brow='#2a1a12'):
    def f():
        Q = 3; im = Image.new('RGBA', (256 * Q, 256 * Q), (60, 40, 30, 0)); d = ImageDraw.Draw(im); B = (18, 16, 18, 255); W = 6 * Q
        q = lambda *a: [v * Q for v in a]
        eyes, mouth = FACES[kind]
        for x in (82, 174):
            if eyes == 'dot': d.ellipse(q(x - 14, 82, x + 14, 126), fill=B)
            elif eyes == 'happy': d.arc(q(x - 20, 90, x + 20, 130), 190, 350, fill=B, width=W)
            elif eyes == 'shut': d.arc(q(x - 20, 80, x + 20, 116), 15, 165, fill=B, width=W)
            elif eyes == 'wide': d.ellipse(q(x - 25, 76, x + 25, 126), fill=B); d.ellipse(q(x - 20, 81, x + 20, 121), fill='white'); d.ellipse(q(x - 7, 94, x + 7, 108), fill=B)
            elif eyes == 'squint':
                s = 1 if x < 128 else -1; d.line(q(x - 16 * s, 86, x + 14 * s, 104, x - 16 * s, 122), fill=B, width=W, joint='curve')
            elif eyes == 'wink':
                if x > 128: d.arc(q(x - 20, 90, x + 20, 130), 190, 350, fill=B, width=W)
                else: d.ellipse(q(x - 14, 82, x + 14, 126), fill=B)
            s = 1 if x < 128 else -1; by = {'dot': 62, 'wide': 52, 'happy': 66, 'shut': 62, 'squint': 64, 'wink': 60}[eyes]
            tl = -8 * s if kind in ('worried', 'sad') else (9 * s if kind == 'angry' else 0)
            d.line(q(x - 18, by - tl * -1 * -1, x + 18, by + tl), fill=rgb(brow) + (255,), width=W)
        m = mouth
        if m == 'flat': d.line(q(112, 176, 144, 176), fill=B, width=W)
        elif m == 'smile': d.arc(q(92, 136, 164, 192), 25, 155, fill=B, width=W)
        elif m == 'sad': d.arc(q(100, 172, 156, 214), 205, 335, fill=B, width=W)
        elif m == 'o': d.ellipse(q(114, 160, 142, 198), fill=(70, 18, 22, 255))
        elif m == 'open': d.chord(q(86, 126, 170, 212), 5, 175, fill=(80, 16, 22, 255)); d.chord(q(104, 178, 152, 224), 190, 350, fill=(225, 95, 95, 255)); d.rectangle(q(98, 173, 158, 181), fill='white')
        elif m == 'zig': d.line(q(98, 180, 108, 170, 118, 182, 128, 170, 138, 182, 148, 170, 158, 180), fill=B, width=W, joint='curve')
        return im.resize((256, 256), Image.LANCZOS)
    return f
FACES = dict(neutral=('dot', 'flat'), smile=('dot', 'smile'), happy=('happy', 'smile'), laugh=('happy', 'open'), talk=('dot', 'open'), wow=('wide', 'o'),
             worried=('dot', 'zig'), sad=('dot', 'sad'), shut=('shut', 'flat'), bliss=('shut', 'smile'), pain=('squint', 'zig'), angry=('dot', 'open'), wink=('wink', 'open'), o=('dot', 'o'))
def face_mat(kind, brow): return T(f'face_{kind}_{brow[1:]}', tx_face(kind, brow), None, .6, alpha=True)

# ---------- personajes ----------
SK = dict(a='#f0c8a8', b='#8d5a3b', c='#c68e68', g='#aab0ba')
def tx_suit(shirt='#ffffff', tie='#141418', lap='#7d0b0b', sash=False, btn='#140808', two=False):
    def f():
        Q = 2; im = Image.new('RGBA', (512 * Q, 512 * Q), rgb(lap) + (0,)); d = ImageDraw.Draw(im); q = lambda *a: [v * Q for v in a]
        d.polygon(q(176, 0, 336, 0, 256, 250), fill=shirt); d.polygon(q(236, 10, 276, 10, 266, 60, 286, 170, 256, 225, 226, 170, 246, 60), fill=tie)
        d.polygon(q(176, 0, 120, 0, 104, 110, 150, 120, 140, 150, 256, 300, 256, 245), fill=lap); d.polygon(q(336, 0, 392, 0, 408, 110, 362, 120, 372, 150, 256, 300, 256, 245), fill=lap)
        d.line(q(256, 290, 256, 512), fill=lap, width=5 * Q)
        for y in (340, 430): d.ellipse(q(262, y, 292, y + 30), fill=btn)
        if sash:
            s = Image.new('RGBA', (760 * Q, 128 * Q), '#1e7fd0'); e = ImageDraw.Draw(s); e.rectangle([0, 0, 760 * Q, 13 * Q], fill='#f0bd3a'); e.rectangle([0, 115 * Q, 760 * Q, 128 * Q], fill='#f0bd3a')
            e.text((380 * Q, 64 * Q), 'ALCALDE', font=ImageFont.truetype(FONT, 88 * Q), fill='white', anchor='mm'); s = s.rotate(40, expand=True, resample=Image.BICUBIC)
            im.alpha_composite(s, (max(0, 256 * Q - s.width // 2), 0), (max(0, s.width // 2 - 256 * Q), max(0, s.height // 2 - 256 * Q)))
        return im.resize((512, 512), Image.LANCZOS)
    return f
def tx_front(kind):
    def f():
        im = Image.new('RGBA', (512, 512), (255, 255, 255, 0)); d = ImageDraw.Draw(im)
        if kind == 'seven': d.text((256, 280), '7', font=ImageFont.truetype(FONT, 250), fill='white', stroke_width=12, stroke_fill='#3b62a8', anchor='mm')
        if kind == 'argyle':
            for x, c in ((60, '#1f7a4c'), (190, '#e9f2e4'), (320, '#1f7a4c'), (450, '#e9f2e4')): d.polygon([(x, 200), (x + 62, 300), (x, 400), (x - 62, 300)], fill=c)
            d.polygon([(180, 0), (332, 0), (256, 110)], fill='#f0c8a8')
        if kind == 'apron' or kind == 'overall':
            c, l = ('#f7f7f4', '#7fa6d8') if kind == 'apron' else ('#d9efe6', '#4fae9e')
            d.rectangle([110, 130, 402, 512], fill=c, outline=l, width=10); d.rectangle([110, 0, 150, 130], fill=l); d.rectangle([362, 0, 402, 130], fill=l)
            if kind == 'apron':
                for x in range(140, 400, 36): d.line([x, 140, x, 512], fill='#b9cdea', width=8)
            d.rounded_rectangle([180, 300, 332, 420], 20, outline=l, width=10, fill=c)
        if kind == 'susp':
            for x in (110, 370): d.rectangle([x, 0, x + 34, 512], fill='#2d5fae')
        if kind == 'pj':
            d.line([256, 60, 256, 512], fill='white', width=7); d.polygon([(170, 0), (342, 0), (256, 90)], fill='#aab0ba'); d.line([165, 0, 256, 95, 347, 0], fill='white', width=12, joint='curve')
            for y in (150, 260, 370, 470): d.ellipse([222, y, 246, y + 24], fill='white')
            d.rounded_rectangle([330, 170, 440, 300], 10, outline='white', width=7); d.ellipse([360, 200, 415, 262], fill='#f5c84a'); d.ellipse([376, 192, 428, 250], fill='#a81515')
        if kind == 'cardi':
            d.polygon([(150, 0), (362, 0), (330, 512), (182, 512)], fill='#eef0e4')
            for y in range(40, 512, 60):
                for x in range(190, 330, 45): d.ellipse([x, y, x + 10, y + 10], fill='#7fb08a')
            d.ellipse([240, 70, 276, 106], fill='#e2a93b')
        if kind == 'vest':
            d.polygon([(130, 0), (382, 0), (256, 260)], fill='#f6f4ee'); d.line([256, 260, 256, 512], fill='#0d3a2a', width=8)
            for y in (310, 400): d.ellipse([268, y, 292, y + 24], fill='#e2a93b')
        if kind == 'post':
            d.polygon([(180, 0), (332, 0), (256, 100)], fill='#dfe9f7'); d.line([0, 60, 512, 480], fill='#6b4526', width=44); d.rounded_rectangle([330, 120, 440, 200], 8, fill='#f0bd3a')
        return im
    return f
GOLD = lambda: M('#e9b53c', .25, .8)
class C:
    """Personaje de bloques articulado. Mira hacia -Y; yaw en grados."""
    def __init__(s, skin='a', shirt=None, pants='#3a5fae', shoes='#2a1d18', hair=None, hc='#5b3420', hat=None, front=None, sleeve=None, brow=None, glasses=None,
                 stache=None, beard=None, fat=1, scale=1, ring=None, face='neutral', back=None, long=True, tail=None):
        s.base = scale; s.root = E(); s.root.scale = (scale,) * 3; s.t = 0
        sk = M(SK.get(skin, skin), .5); mt = lambda c, r=.7: c if not isinstance(c, str) else M(c, r)
        shirt = mt(shirt or '#cccccc'); sleeve = mt(sleeve) if sleeve else shirt; pants = mt(pants); shoes = M(shoes, .4)
        s.brow = brow or ('#8d8d8d' if hc in ('#f0f0ee', '#e8e8e6') else '#2a1a12')
        s.hip = E((0, 0, 2), p=s.root); w = 2 * fat; dp = 1.05 * (1 + (fat - 1) * 1.3)
        O(rbox(w, dp, 2.05, .1, oz=1.02), shirt, p=s.hip); O(rbox(w * .985, dp * .985, .3, .06), pants, (0, 0, .02), p=s.hip)
        if front: O(quad(w * .93, 1.93), front, (0, -dp / 2 - .012, 1.04), p=s.hip)
        if back: O(quad(w * .93, 1.93), back, (0, dp / 2 + .012, 1.04), (0, 0, 180), p=s.hip)
        s.neck = E((0, 0, 2.05), p=s.hip); s.head = E((0, 0, 0), p=s.neck)
        O(rbox(1.3, 1.2, 1.28, .3, 5, .66), sk, p=s.head)
        s.fp = O(quad(1.1, 1.1), None, (0, -.612, .62), p=s.head); s.fp.material_slots[0].link = 'OBJECT'; s.face(face)
        s.arm, s.el, s.hand, s.leg, s.kn = {}, {}, {}, {}, {}
        for k, x in (('R', -1), ('L', 1)):
            a = E((x * (w / 2 + .44), 0, 1.72), p=s.hip); s.arm[k] = a; O(rbox(.88, .92, 1.25, .13, oz=-.33), sleeve, p=a)
            e = E((0, 0, -.85), p=a); s.el[k] = e; O(rbox(.86, .9, .8, .13, oz=-.2), sleeve, p=e); O(rbox(.82, .86, .55, .14, oz=-.72), sk, p=e); s.hand[k] = E((0, 0, -.85), p=e)
            l = E((x * w * .25, 0, .05), p=s.hip); s.leg[k] = l; O(rbox(w * .49, 1, 1.25, .08, oz=-.5), pants, p=l)
            q = E((0, 0, -1), p=l); s.kn[k] = q; O(rbox(w * .488, .99, .85, .08, oz=-.3), pants, p=q); O(rbox(w * .5, 1.12, .32, .09, oz=-.9), shoes, (0, -.05, 0), p=q)
        s._hair(hair, M(hc, .6)); s.hat = None
        if hat: s.hat = HATS[hat](s.head)
        if glasses:
            gm = GOLD() if glasses != 'dark' else M('#26222a', .4)
            for x in (-.28, .28):
                O(torus(.21, .028, seg=24, m=8), M('#6a4a12', .4) if glasses == 'gold' else gm, (x, -.66, .72), (90, 0, 0), p=s.head)
                if glasses == 'gold': O(cyl(.2, .04), M('#ffd428', .15, 0, .35), (x, -.63, .72), (90, 0, 0), p=s.head)
            O(rbox(.18, .04, .04, .01), gm, (0, -.67, .74), p=s.head)
        if stache:
            for x in (-1, 1): O(tube(catmull([(0, 0, .02), (x * .2, -.04, .05), (x * .4, 0, -.05), (x * .53, .05, .09)]), [.1] * 3 + [.13] * 6 + [.12] * 4 + [.09] * 3 + [.05, .03, .02]), M(stache, .5), (0, -.68, .42), p=s.head)
        if beard: O(rbox(1.34, .7, .55, .2), M(beard, .8), (0, -.32, .12), p=s.head)
        if ring: s.ring = E((0, 0, 2.3), p=s.root); RINGS[ring](s.ring)
        s.has = bool(ring); s.pose()
    def _hair(s, h, m):
        if not h: return
        A = lambda sx, sy, sz, x, y, z, b=.2: O(rbox(sx, sy, sz, b, 4), m, (x, y, z), p=s.head)
        if h != 'bald': A(1.44, 1.36, .46, 0, .04, 1.2, .22); A(1.44, .5, 1.0, 0, .46, .86)
        if h in ('short', 'bun', 'pig', 'tache'): A(.16, .5, .5, -.66, -.02, .95, .07); A(.16, .5, .5, .66, -.02, .95, .07)
        if h == 'short': A(1.1, .3, .28, -.12, -.56, 1.2, .13)
        if h == 'bob':
            A(1.56, 1.3, .95, 0, .14, .98, .3); A(.3, 1.1, 1.15, -.7, .06, .52, .14); A(.3, 1.1, 1.15, .7, .06, .52, .14); A(1.5, .6, 1.2, 0, .45, .5, .25); A(1.36, .24, .3, 0, -.58, 1.14, .11)
        if h == 'long':
            A(1.5, .5, 1.9, 0, .5, .3); A(.26, .8, 1.3, -.68, .1, .55, .12); A(.26, .8, 1.3, .68, .1, .55, .12); A(1.2, .24, .24, .06, -.58, 1.2, .11)
        if h in ('bun', 'granny'): O(ball(.36), m, (0, .12, 1.68), p=s.head)
        if h == 'granny': A(.2, .9, .7, -.66, .1, .85, .09); A(.2, .9, .7, .66, .1, .85, .09); A(1.2, .24, .24, 0, -.56, 1.2, .11)
        if h == 'pig':
            for x in (-1, 1): O(ball(.3), m, (x * .86, .2, .55), s=(1, 1, 1.7), p=s.head)
            A(1.3, .24, .28, 0, -.56, 1.18, .12)
        if h == 'bald':
            for x in (-1, 1): A(.16, .55, .42, x * .68, .18, .6, .07)
            A(1.2, .16, .4, 0, .6, .55, .07)
    def face(s, k):
        s.fp.material_slots[0].material = face_mat(k, s.brow)
    def at(s, x, y, z=0, yaw=0): s.root.location = (x, y, z); s.root.rotation_euler = (0, 0, R(yaw)); return s
    def pose(s, L=None, Rr=None, legs=(0, 0, 0, 0), lean=0, side=0, twist=0, nod=0, turn=0, roll=0, up=0):
        """brazos (adelante, afuera, codo, giro); piernas (cadL, rodL, cadR, rodR)"""
        d = (38, 26, 45, 0) if s.has else (4, 6, 8, 0)
        for k, v in (('L', L or d), ('R', Rr or d)):
            sg = -1 if k == 'L' else 1; v = tuple(v) + (0,) * (4 - len(v))
            rot(s.arm[k], -v[0], sg * v[1], -sg * v[3] * -1); rot(s.el[k], -v[2])
        for k, a, b in (('L', legs[0], legs[1]), ('R', legs[2], legs[3])): rot(s.leg[k], -a); rot(s.kn[k], b)
        rot(s.hip, lean, side, twist); s.hip.location.z = 2 + up; rot(s.neck, nod, roll, turn); return s
    def walk(s, t, hz=2, a=28, **k):
        w = osc(t, hz); kw = dict(legs=(a * w, max(0, -w) * a, -a * w, max(0, w) * a), up=abs(w) * .1 - .08)
        if not s.has and 'L' not in k: kw.update(L=(-a * w, 8, 20), Rr=(a * w, 8, 20))
        kw.update(k); return s.pose(**kw)
    def idle(s, t, ph=0, **k): return s.pose(**{**dict(up=osc(t, .9, .03, ph), roll=osc(t, .6, 3, ph), turn=osc(t, .4, 6, ph * 2)), **k})
    def scratch(s, t, k='R', hz=4, base=(112, 0, 40, 25), **kw):
        a = tuple(base); o = osc(t, hz, 14); return s.pose(**{('Rr' if k == 'R' else 'L'): (a[0] + o, a[1], a[2] - o, a[3]), 'up': osc(t, hz, .03), **kw})

# ---------- sombreros ----------
def h_fedora(p):
    e = E((0, 0, 1.18), (-4, 0, 0), p); m = M('#b01018', .75)
    O(lathe([(0, 0), (.8, 0), (1.08, .07), (1.1, .12), (.8, .06), (0, .06)], 36, 70), m, s=(1, 1.02, 1), p=e); O(lathe([(.72, 0), (.7, .3), (.6, .72), (.52, .82), (.3, .74), (0, .7)], 36, 60), m, p=e)
    O(cyl(.735, .22, .72, 36), M('#17090b', .6), (0, 0, .08), p=e); return e
def h_top(p, h=2.6):
    e = E((0, 0, 1.12), (0, 0, 0), p); m = M('#6b3a96', .55)
    O(lathe([(0, 0), (.85, 0), (1.2, .1), (1.22, .15), (.8, .1), (.74, .2), (.74, .8), (.8, h * .7), (.95, h), (.9, h + .04), (0, h - .03)], 40, 50), m, p=e)
    O(cyl(.8, .42, .8, 40), M('#ecc75e', .5), (0, 0, .12), p=e); O(rbox(.12, .3, .34, .03), M('#d9a92e', .4), (.74, -.35, .33), p=e); return e
def h_chef(p):
    e = E((0, 0, 1.1), p=p); m = M('#ffffff', .8); O(cyl(.72, .7, .76, 32), m, p=e)
    for i in range(9): a = i * 2 * math.pi / 9; O(ball(.42), m, (.55 * math.cos(a), .55 * math.sin(a), .95), s=(1, 1, 1.05), p=e)
    O(ball(.75), m, (0, 0, 1.05), s=(1, 1, .62), p=e); return e
def h_straw(p):
    e = E((0, 0, 1.12), (-3, 0, 0), p); m = M('#e8d39a', .85); O(lathe([(0, 0), (1.2, 0), (1.22, .05), (1.2, .09), (0, .09)], 40), m, p=e); O(cyl(.76, .55, .74, 36), m, p=e); O(cyl(.775, .2, .77, 36), M('#7f9a4e', .8), (0, 0, .08), p=e); return e
def h_cap(c, w=False):
    def f(p):
        e = E((0, 0, .98), p=p); m = M(c, .7); O(rbox(1.46, 1.42, .6, .28, 5, .25), m, p=e); O(rbox(1.2, .75, .1, .05, oz=.05), m if not w else M('#1c3f8c', .5), (0, -.95, 0), (8, 0, 0), p=e)
        if w: O(rbox(.3, .05, .22, .02), GOLD(), (0, -.72, .3), p=e)
        return e
    return f
def h_flower(p):
    e = E((0, 0, 1.15), p=p); O(ball(.8), M('#7a4a86', .8), (0, .1, .1), s=(1, 1, .4), p=e); return e
def h_veil(p):
    e = E((0, 0, 1.25), p=p); O(rbox(1.5, .1, 2.6, .04, oz=-1.1), M('#ffffff', .9, alpha=.75), (0, .85, 0), p=e); O(torus(.55, .1), M('#ffffff'), (0, 0, .18), p=e); return e
HATS = dict(fedora=h_fedora, top=h_top, chef=h_chef, straw=h_straw, capb=h_cap('#5fb4d8'), post=h_cap('#2456a6', True), flower=h_flower, veil=h_veil)

# ---------- flotadores ----------
RW, RH = 1536, 512
def ring_tex(kind):
    def f():
        # u: vuelta (0 = frente), v: 0..1 alrededor del tubo; 0.5 = borde exterior, .75 arriba
        r = random.Random(5); q = lambda c: Image.new('RGB', (RW, RH), c); Y = lambda v: int((1 - v) * RH)
        def wavy(d, v0, amp, n, c, v1=1.02, sh=0):
            pts = [(x, Y(v0 + amp * math.sin(x / RW * 2 * math.pi * n) + amp * .5 * math.sin(x / RW * 2 * math.pi * (n * 2 + 1)))) for x in range(0, RW + 8, 8)]
            d.polygon(pts + [(RW, Y(v1)), (0, Y(v1))], fill=c)
        if kind == 'donut':
            im = q('#8a5638'); d = ImageDraw.Draw(im); wavy(d, .57, .035, 11, '#5e3622'); wavy(d, .59, .035, 11, '#ee8fc6')
            for _ in range(130):
                x, y, a = r.randint(0, RW), Y(r.uniform(.66, .98)), r.random() * 3.1; d.line([x, y, x + 24 * math.cos(a), y + 24 * math.sin(a)], fill=r.choice(['#ffffff', '#ffe04a', '#58c8ee', '#8c6be8', '#ff6a5a']), width=9)
        elif kind == 'melon':
            im = q('#3f9c43'); d = ImageDraw.Draw(im)
            for i in range(26):
                x = i * RW / 26; d.line([(x + 11 * math.sin(k * 1.7 + i), k * RH / 14) for k in range(15)], fill='#1d6b31', width=26, joint='curve')
            d.rectangle([0, Y(1.02), RW, Y(.7)], fill='#f3f7e2'); d.rectangle([0, Y(1.02), RW, Y(.73)], fill='#f2758f')
            for row, v in enumerate((.79, .87, .95)):
                for i in range(20): x = (i + .5 * (row % 2)) * RW / 20; d.ellipse([x - 6, Y(v) - 13, x + 6, Y(v) + 13], fill='#241418')
        elif kind == 'whale':
            im = q('#74b9ee'); d = ImageDraw.Draw(im); d.rectangle([0, Y(.42), RW, RH], fill='#e8f3fb')
            for w in (0, RW):
                for s in (-1, 1): x = w + s * 95; d.ellipse([x - 17, Y(.6) - 30, x + 17, Y(.6) + 30], fill='#15202c')
                d.arc([w - 85, Y(.66), w + 85, Y(.47)], 20, 160, fill='#15202c', width=10)
        elif kind == 'flam':
            im = q('#f58bb5'); d = ImageDraw.Draw(im)
            for j in range(16):
                for i in range(-1, 49): x = i * 32 + (16 if j % 2 else 0); d.arc([x, j * 32 - 16, x + 32, j * 32 + 18], 10, 170, fill='#e0659a', width=4)
        elif kind == 'star':
            im = q('#a07be0'); d = ImageDraw.Draw(im)
            for _ in range(46):
                x, y, z = r.randint(20, RW - 20), r.randint(20, RH - 20), r.choice([16, 24, 30]); d.polygon([(x + (z if k % 2 == 0 else z * .45) * math.sin(k * math.pi / 5), y - (z if k % 2 == 0 else z * .45) * math.cos(k * math.pi / 5)) for k in range(10)], fill=r.choice(['#ffffff', '#fff0b0', '#d9c6ff']))
        elif kind == 'wed':
            im = q('#fdfdfb'); d = ImageDraw.Draw(im); wavy(d, .5, .02, 24, '#e6eefa', .54)
        else: im = q({'duck': '#f7d648', 'plain': '#4aa3e0'}[kind])
        d = ImageDraw.Draw(im); c = im.getpixel((3, Y(.5))); d.line([0, Y(.5), RW, Y(.5)], fill=tuple(int(v * .8) for v in c), width=5); return im
    return f
def ringm(kind): return T('ring_' + kind, ring_tex(kind), None, .3, coat=.7)
def ring_base(p, kind, Rr=1.8, r=.62): return O(torus(Rr, r, .85), ringm(kind), p=p)
def duck_head(p, x, y, z, yaw=0, m=None, s=1):
    e = E((x, y, z), (0, 0, yaw), p, s); m = m or M('#f7d648', .3, coat=.7); O(cyl(.42, .7, .36), m, (0, 0, -.4), p=e); O(ball(.62), m, (0, 0, .6), p=e); O(ball(.24), M('#f08a24', .3, coat=.5), (0, -.62, .5), s=(1.15, 1.3, .5), p=e)
    for i in (-1, 1): O(ball(.1), M('#17171a', .2), (i * .32, -.5, .74), s=(1, .6, 1.4), p=e); O(ball(.16), m, (i * .13, 0, 1.24), (0, i * 28, 0), (.6, .6, 1.5), e)
def r_duck(p): ring_base(p, 'duck'); duck_head(p, .85, -1.75, .7, 10); O(ball(.4), M('#f7d648', .3, coat=.7), (-.6, 2.2, .45), (50, 0, 0), (1, .6, 1.3), p)
def r_whale(p): ring_base(p, 'whale'); [O(ball(.45), M('#74b9ee', .3, coat=.7), (2.55 + .1, x * .4, .55), (x * -40, 20, 0), (.45, 1.2, .5), p) for x in (-1, 1)]
def r_flam(p):
    ring_base(p, 'flam'); m = M('#f58bb5', .3, coat=.7)
    O(tube(catmull([(1.3, -1.5, .2), (1.6, -1.9, 1.1), (1.25, -1.6, 1.9), (1.45, -1.95, 2.4), (1.55, -2.35, 2.2)]), [.36] * 6 + [.27] * 12 + [.3] * 7), m, p=p); O(ball(.34), m, (1.5, -2.15, 2.35), p=p); O(ball(.2), M('#2a2226', .3), (1.58, -2.55, 2.1), (40, 0, 0), (.7, 1.5, .7), p)
    for x in (1.2, 1.82): O(ball(.06), M('#17171a'), (x, -2.3, 2.45), p=p)
def r_wed(p):
    ring_base(p, 'wed'); m = M('#a9cdf5', .3, coat=.6)
    for x in (-1, 1): O(ball(.36), m, (x * .36, -2.42, .25), (0, x * 15, 0), (1.1, .5, .7), p)
    O(ball(.16), m, (0, -2.5, .25), p=p)
def horse(p, loc, rotz, mane='#ecc05a', s=1):
    e = E(loc, (0, 0, rotz), p, s); w = M('#ffffff', .3, coat=.6); g = M('#e8b93e', .3, .4); mm = M(mane, .4)
    O(ball(.34), w, (0, 0, 1), s=(.8, 1.6, .9), p=e); O(tube([(0, -.35, 1.05), (0, -.6, 1.4), (0, -.7, 1.75)], [.24, .19, .17]), w, p=e); O(ball(.2), w, (0, -.88, 1.72), (25, 0, 0), (.8, 1.6, .85), e)
    O(tube([(0, -.2, 1.35), (0, -.42, 1.65), (0, -.58, 1.98)], [.1, .13, .1]), mm, p=e); O(tube(catmull([(0, .5, 1.1), (0, .8, 1.1), (0, .85, .7)]), .11), mm, p=e)
    for x in (-.17, .17): O(ball(.045), M('#17171a'), (x, -.95, 1.8), p=e)
    for x in (-.15, .15):
        for y, a in ((-.42, 35), (.42, -30)): O(cyl(.085, .7, .1), w, (x, y, .95), (180 + a, 0, 0), p=e); 
    O(rbox(.6, .5, .12, .05), M('#5aa7e0', .4), (0, .05, 1.28), p=e); O(cyl(.05, 2.7), g, (0, .05, .1), p=e); O(ball(.12), g, (0, .05, 2.85), p=e)
def tx_awn(c1, c2, n):
    def f():
        im = Image.new('RGB', (1024, 64), c1); d = ImageDraw.Draw(im); [d.rectangle([i * 1024 / n, 0, (i + .5) * 1024 / n, 64], fill=c2) for i in range(n)]; return im
    return f
def r_car(p):
    s = E((0, 0, -.25), p=p); w = M('#fdfcf6', .3, coat=.6); g = M('#eec04a', .35, .3)
    O(lathe([(1.15, .55), (2.0, .62), (3.3, .42)], 48, 80), T('carousel', tx_awn('#fdfaf0', '#f2bf3e', 12), None, .35, coat=.5), p=s)
    O(lathe([(1.15, .55), (1.1, 0), (1.3, -.4), (2.6, -.5), (3.3, -.2), (3.42, .1), (3.3, .42)], 48, 80), w, p=s); O(torus(3.32, .1, seg=48, m=8), g, (0, 0, .42), p=s)
    for i in range(20): a = i * math.pi / 10; O(ball(.13), M('#fff2c4', .3, emit=1.2), (3.42 * math.sin(a), -3.42 * math.cos(a), .36), p=s)
    for i in range(16): a = (i + .5) * math.pi / 8; O(rbox(.24, .05, .24, .02), M(['#e06aa8', '#58b8b8', '#a06ad8'][i % 3], .4), (3.36 * math.sin(a), -3.36 * math.cos(a), 0), (0, 45, math.degrees(a)), p=s)
    for i, a in enumerate((-38, 38, 90, 142, 218, 270)): b = R(a); horse(s, (2.4 * math.sin(b), -2.4 * math.cos(b), .35), a + 75, ['#ecc05a', '#6fc3e8', '#e88ac0', '#a88ae8'][i % 4], .85)
RINGS = dict(donut=lambda p: ring_base(p, 'donut'), melon=lambda p: ring_base(p, 'melon'), star=lambda p: ring_base(p, 'star'), plain=lambda p: ring_base(p, 'plain'), duck=r_duck, whale=r_whale, flam=r_flam, wed=r_wed, car=r_car)
def ring(kind, loc=(0, 0, 0), rt=(0, 0, 0), s=1, p=None): e = E(loc, rt, p, s); RINGS[kind](e); return e

# ---------- picazón (pompón) ----------
def fuzz_mesh(n, L, w, seed=1):
    k = ('fz', n, L, w)
    if k in _mesh: return _mesh[k]
    r = np.random.RandomState(seed); V, F = [], []
    b = .9
    sp = [(math.sin(math.pi * i / 12) * b, -math.cos(math.pi * i / 12) * b) for i in range(13)]
    for i in range(20):
        for q, z in sp: V.append((q * math.cos(i * math.pi / 10), q * math.sin(i * math.pi / 10), z))
    for i in range(20):
        for j in range(12): F.append((i * 13 + j, ((i + 1) % 20) * 13 + j, ((i + 1) % 20) * 13 + j + 1, i * 13 + j + 1))
    for i in range(n):
        z = 1 - 2 * (i + .5) / n; a = i * 2.399963; q = math.sqrt(1 - z * z); d = Vector((q * math.cos(a), q * math.sin(a), z))
        dd = (d + Vector(r.normal(0, .42 if n < 2000 else .7, 3))).normalized(); s = dd.cross(Vector((.3, .2, 1))).normalized(); t = dd.cross(s); o = len(V); l = L * r.uniform(.7, 1.25)
        for h, ww in ((-.3, 1), (.75, 1), (1, .5)):
            for c in range(4): an = c * math.pi / 2; V.append(tuple(d * .9 + dd * (l * h) + (s * math.cos(an) + t * math.sin(an)) * w * ww))
        for lv in (0, 4):
            for c in range(4): F.append((o + lv + c, o + lv + (c + 1) % 4, o + lv + 4 + (c + 1) % 4, o + lv + 4 + c))
        F.append((o + 8, o + 9, o + 10, o + 11))
    _mesh[k] = _mk(V, F); return _mesh[k]
def itch(loc=(0, 0, 0), s=.4, big=0, p=None):
    n, L, w = [(1100, .27, .042), (5000, .1, .022), (14000, .046, .0135)][big]
    return O(fuzz_mesh(n, L, w), M(['#ff7a18', '#ff8424', '#ff8a2c'][big], .8), loc, s=s, p=p)
class Puff:
    def __init__(s, o, t0, n=60, v=5, col=('#ff7a1c', '#f0620c', '#ff9a3c'), size=.16, seed=1, g=7):
        r = random.Random(seed); s.o, s.t0, s.g = Vector(o), t0, g; s.p = []
        for i in range(n):
            d = Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(.5, 1))).normalized() * v * r.uniform(.3, 1)
            s.p.append((O(rbox(size * 1.5, size * .9, .03, .01, 1), M(col[i % len(col)], .8), s.o), d, [r.uniform(-6, 6) for _ in range(3)]))
    def __call__(s, t, floor=.08):
        a = t - s.t0
        for o, d, w in s.p:
            o.hide_render = a < 0
            if a < 0: continue
            k = (1 - math.exp(-2.2 * a)) / 2.2; q = s.o + d * k * 1.6; q.z -= s.g * .5 * a * a * .35; q.z = max(q.z, floor); o.location = q; o.rotation_euler = [x * a for x in w]

# ---------- perro ----------
class Dog:
    def __init__(s, ring=None, scale=1):
        s.root = E(s=scale); t, w = M('#e0ab66', .6), M('#fbf3e6', .6); k = M('#1c1614', .3); s.body = E((0, 0, 1.15), p=s.root)
        O(rbox(1, 1.9, .95, .14), t, p=s.body); O(rbox(.7, 1.3, .3, .1), w, (0, -.35, -.36), p=s.body); s.neck = E((0, -.95, .45), p=s.body)
        O(rbox(1.1, .95, .95, .14, oz=.4), t, (0, -.2, 0), p=s.neck); O(rbox(.62, .5, .45, .1), w, (0, -.8, .2), p=s.neck); O(rbox(.24, .12, .17, .05), k, (0, -1.06, .36), p=s.neck)
        O(rbox(.36, .02, .05, .01), k, (0, -1.06, .12), p=s.neck)
        for x in (-1, 1): O(rbox(.13, .04, .2, .05), k, (x * .33, -.69, .55), p=s.neck); O(rbox(.32, .2, .42, .06), t, (x * .36, -.05, 1.03), p=s.neck); 
        s.tail = E((0, .9, .3), p=s.body); O(rbox(.3, .3, .85, .12, oz=.35), t, p=s.tail); s.legs = []
        for x in (-.3, .3):
            for y in (-.68, .68): e = E((x, y, -.35), p=s.body); O(rbox(.36, .4, .85, .08, oz=-.3), t, p=e); O(rbox(.38, .46, .2, .07, oz=-.7), w, (0, -.03, 0), p=e); s.legs.append(e)
        if ring: q = E((0, .35, .05), (90, 0, 0), s.body, .56); RINGS[ring](q)
    def at(s, x, y, z=0, yaw=0): s.root.location = (x, y, z); s.root.rotation_euler = (0, 0, R(yaw)); return s
    def run(s, t, hz=3):
        for i, e in enumerate(s.legs): rot(e, osc(t, hz, 35, (0, 1, 1, 0)[i] * math.pi))
        s.body.location.z = 1.15 + abs(osc(t, hz, .15)); rot(s.body); rot(s.tail, -20, osc(t, 6, 25)); rot(s.neck, osc(t, hz, 5)); return s
    def sit(s, t, kick=False, nod=0, turn=0):
        rot(s.body, -38); s.body.location.z = 1.2
        for i, e in enumerate(s.legs): rot(e, 38 if i in (0, 2) else -50)
        if kick: rot(s.legs[3], -75 + osc(t, 7, 28))
        rot(s.neck, 38 + nod, osc(t, 3, 4) if kick else 0, turn); rot(s.tail, -60, osc(t, 4, 30)); return s

# ---------- cámara, luz, cielo ----------
def tx_sky(kind):
    def f():
        h, w = 1024, 2048; zen, hor, cl, dens = dict(day=('#4f8fdc', '#c3dcf2', '#ffffff', .5), dawn=('#8fa0d8', '#f2cfc8', '#ffe9e2', .5), gold=('#4b8fd6', '#f0ddc0', '#fff0dc', .5), night=('#0b1c4e', '#1f3c86', '#3a5596', .55))[kind]
        v = np.linspace(1, -1, h)[:, None]; a = np.array(rgb(zen), float); b = np.array(rgb(hor), float); m = np.clip(v, 0, 1) ** .55; im = b + (a - b) * m[..., None]; im = np.repeat(im, w, 1)
        el = np.linspace(90, -90, h); src = noise(1024, (8, 16, 32, 64, 128), 11, w=2048); idx = np.clip(((1 / (np.sin(np.radians(np.clip(el, 4, 90))) + .12)) * 150), 0, 1023).astype(int)
        c = np.clip((src[idx] - dens) * 7, 0, 1) * np.clip(el / 6, 0, 1)[:, None]; c = np.asarray(Image.fromarray((c * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)), float) / 255
        im = im + (np.array(rgb(cl), float) - im) * c[..., None] * .9
        if kind == 'night':
            r = np.random.RandomState(1)
            for _ in range(1500): y, x = r.randint(0, h // 2), r.randint(w); im[y, x] += 130
        return Image.fromarray(np.clip(im, 0, 255).astype(np.uint8))
    return f
def world(kind='day', amb=None, k=1, seen=1, rotz=0):
    s = bpy.context.scene; s['expo'] = .45 if kind == 'night' else 0.0; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; out = nt.nodes['World Output']
    amb = amb or dict(day='#b9d2f2', dawn='#d9bfd2', gold='#aebfe0', night='#2b4690')[kind]; bg.inputs[0].default_value = lin(amb); bg.inputs[1].default_value = k
    b2 = nt.nodes.new('ShaderNodeBackground'); tx = nt.nodes.new('ShaderNodeTexEnvironment'); tx.image = image('sky_' + kind, tx_sky(kind)); b2.inputs[1].default_value = seen
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, R(rotz)); nt.links.new(tc.outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], tx.inputs[0])
    nt.links.new(tx.outputs[0], b2.inputs[0]); mx = nt.nodes.new('ShaderNodeMixShader'); lp = nt.nodes.new('ShaderNodeLightPath')
    nt.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); nt.links.new(bg.outputs[0], mx.inputs[1]); nt.links.new(b2.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], out.inputs[0])
def light(kind, loc, energy, col='#ffffff', size=1, rt=(0, 0, 0), look=None):
    l = bpy.data.lights.new('l', kind); l.energy = energy; l.color = lin(col)[:3]
    if kind == 'SUN': l.angle = R(size)
    elif kind == 'AREA': l.size = size
    else: l.shadow_soft_size = size
    o = bpy.data.objects.new('l', l); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = [R(a) for a in rt]
    if look: o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
def sun(e=4, az=-35, el=48, col='#fff3dc', size=2): return light('SUN', (0, 0, 50), e, col, size, look=(math.sin(R(az)) * -50 * math.cos(R(el)), 50 * math.cos(R(az)) * math.cos(R(el)), 50 - 50 * math.sin(R(el))))
def sky(kind='day', **k):
    if kind == 'day': world('day', k=.9, **k); sun(3.5)
    if kind == 'dawn': world('dawn', k=.85, **k); sun(3, -60, 24, '#ffc79a')
    if kind == 'gold': world('gold', k=.6, **k); sun(4.6, -50, 30, '#ffc583')
    if kind == 'night': world('night', k=.5, **k); sun(.8, -35, 45, '#9db8ff')
class Cam:
    def __init__(s, *keys, shake=.02):
        """claves (u, pos, mira, fov vertical)"""
        d = bpy.data.cameras.new('c'); d.sensor_fit = 'VERTICAL'; d.clip_end = 600; d.clip_start = .05; s.d = d; s.o = bpy.data.objects.new('c', d); bpy.context.scene.collection.objects.link(s.o); bpy.context.scene.camera = s.o; s.k = keys; s.sh = shake
    def __call__(s, u, t=0, jolt=0):
        g = lambda i: K(u, [(k[0], k[i]) for k in s.k]); p, l, f = Vector(g(1)), Vector(g(2)), g(3); a = s.sh
        p += Vector((osc(t, .7, a), osc(t, .5, a, 1), osc(t, .9, a, 2))) + Vector((osc(t, 11, jolt), 0, osc(t, 13, jolt, 1)))
        s.o.location = p; s.o.rotation_euler = (l - p).to_track_quat('-Z', 'Y').to_euler(); s.d.angle = 2 * math.atan(math.tan(R(f) / 2) * ZOOM[0])
