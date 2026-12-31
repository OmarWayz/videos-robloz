"""Los 76 planos. Cada función monta la escena y devuelve f(t, u): t = segundos en el plano, u = 0..1."""
from cast import *
from sets import *
import kit
from kit import _mk
Z = {3: 1.05, 6: 1.35, 7: 1.3, 9: 1.35, 10: 1.25, 11: 1.15, 15: 1.0, 16: 1, 18: 1.2, 20: 1.15, 28: 1.05, 29: 1.45, 31: 1.0, 32: 1.4, 33: 1.2, 34: 1.25, 35: 1.45, 36: 1.5, 38: 1.5, 39: 1.45, 40: 1.45, 41: 1.4, 42: 1.35, 43: 1.15, 44: 1.12, 45: 1.35, 46: 1.1, 47: 1.2, 48: 1.05, 49: 1.12, 50: 1.2, 51: 1.0, 53: 1.12, 54: 1.2, 55: 1.05, 56: 1.2, 57: 1, 58: 1.05, 59: 1.12, 60: 1.3, 61: 1.35, 62: 1.12, 63: 1.4, 64: 1.3, 65: 1.35, 66: 1.35, 67: 1.25, 68: 1.3, 69: 1.3, 70: 1.05, 71: 1.3, 72: 1.12, 73: 1.3, 74: 1.2, 75: 1.08}
def nofount():
    for o in list(bpy.data.objects):
        if o.parent is None and o.type == 'EMPTY' and abs(o.location.x) < .01 and abs(o.location.y) < .01: hide(o)
CUTS = [0,1.4333,2.8667,3.8667,4.6667,5.8667,7.4333,8.4667,9.3667,10.6667,12.7,15.1,16.8,17.7667,18.6333,19.9333,20.6,21.3,22.2667,24.2,25.2667,26,27.3,28.7667,30.2,31.8,35.3,36.8667,37.8333,38.5667,39.6333,40.8667,42.1333,42.8667,43.6333,44.5667,46.8333,48.6,50.6333,51.5333,52.4333,53.4333,54.5667,55.3333,56.6,58.0333,59.5333,60.2667,61.1333,63.6,64.7,66.2,68.3333,69.4333,70.8333,71.8667,73.2,74.6667,75.7333,77.1,78,78.9667,79.9,80.7667,81.7,82.7333,83.8,84.9667,86.9333,88.1,89.0667,89.6667,90.9667,92.0667,93.2667,94.2,95]
SHOTS = {}
def shot(k):
    def d(f): SHOTS[k] = f; return f
    return d
def sw(t, *ks):
    """valor escalonado: (t0, v0), (t1, v1)..."""
    v = ks[0][1]
    for a, b in ks:
        if t >= a: v = b
    return v
def swing(o, t, a=10, hz=1.2, ph=0): rot(o, osc(t, hz, a * .4, ph), osc(t, hz, a, ph + 1))
def hop(t, a, b, t0, t1, h=1.5):
    u = min(1, max(0, (t - t0) / (t1 - t0))); p = lerp(a, b, u); return (p[0], p[1], p[2] + h * 4 * u * (1 - u))
def facepos(c, dz=.55, dy=-.85): return c.head.matrix_world @ Vector((0, dy, dz))
def upd(): bpy.context.view_layer.update()
YELL = dict(L=(0, 150, 10), Rr=(0, 150, 10))
SCRB = (95, 10, 35, 10)     # brazo rascando a quien está delante

@shot(0)
def _(D):
    street(True); sky('day'); a = argyle().at(0, -2, .2); b = pigtails(scale=.86).at(4.4, -3.2, .2, -12); c = baldy().at(8.8, -2, .2); q = itch(s=.42)
    cam = Cam((0, (.3, -10.5, 5), (0, -2, 3.9), 40), (.25, (.6, -10.2, 5), (.6, -2, 3.9), 40), (.5, (4.4, -10.6, 4.4), (4.4, -3, 3.2), 40), (.7, (5.4, -10.4, 4.6), (5.4, -2.6, 3.6), 40), (1, (8.8, -10, 5), (8.8, -2, 3.9), 40))
    def f(t, u):
        on = sw(t, (0, 0), (.42, 1), (.95, 2))
        for i, p in enumerate((a, b, c)):
            p.face(['worried', 'o'][int(t * 5) % 2] if i == on else ('happy' if i < on else 'neutral')); (p.scratch(t, 'R', 4, base=(125, -8, 62, 38)) if i == on else p.idle(t, i))
        upd(); P = [tuple(facepos(p)) for p in (a, b, c)]; q.location = P[0] if t < .36 else hop(t, P[0], P[1], .36, .52, .8) if t < .8 else hop(t, P[1], P[2], .82, 1.0, .8); rot(q, 0, t * 400, 0); cam(u, t)
    return f
@shot(1)
def _(D):
    street(True); sky('day'); g = [baldy().at(-1.9, 1.6, .2, 8), granny().at(-3.6, -1.2, .2, 12), seven().at(.7, -1.8, .2, -4), pink().at(3.5, -4.2, .2, -14), kid().at(-2.5, -5, .1, 8), red('duck').at(.5, -7.8, 0, 2)]
    q = itch(s=.45); cam = Cam((0, (.4, -17.5, 11.6), (.2, -3.2, 2.6), 46), (1, (.4, -17.5, 9), (.2, -3.8, 2.6), 44)); T0 = [0, .22, .44, .68, .92, 1.16]
    def f(t, u):
        on = max(i for i in range(6) if t >= T0[i])
        for i, p in enumerate(g): p.face('pain' if i == on else ('happy' if i < on else ('wow' if i == on + 1 else 'neutral'))); (p.scratch(t, 'RL'[i % 2], 5, base=(125, -8, 62, 38)) if i == on else p.idle(t, i))
        upd(); P = [tuple(facepos(p)) for p in g]; q.location = hop(t, P[max(0, on - 1)], P[on], T0[on], T0[on] + .13, 1.6); rot(q, 0, t * 300, 0); cam(u, t)
    return f
@shot(2)
def _(D):
    street(); sky('day'); sign(3.4, -3.2); r = red('duck').at(0, -3.6, .2, 6); p2 = pink().at(-4.6, -3.2, .2, 10); q = itch(s=.5)
    cam = Cam((0, (.9, -13, 5), (.9, -3, 3.7), 42), (1, (.7, -12.2, 4.9), (.7, -3, 3.6), 42))
    def f(t, u):
        r.face('worried' if t < .55 else 'laugh'); p2.idle(t)
        if t < .55: r.scratch(t, 'R', 5, base=(125, -8, 62, 38))
        else: r.pose(Rr=(K(t, [(.55, 120), (.72, 70)]), 5, 10), nod=-6)
        upd(); P = tuple(facepos(r)); q.location = P if t < .62 else hop(t, P, (1.3, -10.6, 3.7), .62, 1.0, .4); rot(q, t * 300, 0, 0); cam(u, t)
    return f
@shot(3)
def _(D):
    street(); sky('day'); m = mayor().at(-20, -10.6, 0, -90); wh = O(rbox(.3, .5, .3, .1), GOLD(), (0, -.95, .3), p=m.head)
    cam = Cam((0, (-29, -10.6, 5.4), (-20, -10.6, 5.2), 40), (.35, (-29.6, -10.6, 5.3), (-20, -10.6, 5.6), 46), (1, (-31, -10.6, 5), (-20, -10.6, 6.2), 50))
    def f(t, u):
        m.face('pain' if t < .33 else 'angry'); wh.hide_render = t > .33; j = t < .33
        m.pose(L=(50, 30, 40), Rr=(125, -5, 60, 30) if j else (K(t, [(.33, 60), (.5, 95)]), 25, 15), nod=-3); rot(m.hat, 0, osc(t, 6 if j else 1.5, 5 if j else 2)); cam(u, t, .06 if j else 0)
    return f
@shot(4)
def _(D):
    street(); sky('day'); O(rbox(4, 2.4, 1.5, .05, oz=.75), M('#a8703e'), (0, 1.6, .2)); m = mayor().at(0, 1.6, 1.7); p = pink().at(-3.4, -3.4, .2, 8); r = red('duck').at(2.6, -3.6, .2, -6)
    cam = Cam((0, (0, -19, 5.2), (0, -2, 4.4), 42), (1, (0, -17.4, 5), (0, -2, 4.3), 42))
    def f(t, u):
        b = math.exp(-3 * max(0, t - .35)) * (t > .35); m.face('angry' if t < .7 else 'pain'); m.pose(L=(60, 60, 20), Rr=(100, 10, 20 + osc(t, 3, 15))); rot(m.hat, 0, osc(t, 2, 3))
        p.at(-3.4 + K(t, [(0, 0), (.35, 1.0), (.7, -.6)]), -3.4, .2, 8); r.at(2.6 - K(t, [(0, 0), (.35, .9), (.7, -.8)]), -3.6, .2, -6); p.face('neutral' if t < .3 else 'wow'); r.face('smile' if t < .3 else 'o')
        p.pose(side=osc(t, 3, 12 * b), L=(50, 40 + 40 * b, 30), Rr=(50, 40 + 40 * b, 30)); r.pose(side=osc(t, 3, -12 * b), L=(50, 40 + 40 * b, 30), Rr=(50, 40 + 40 * b, 30)); swing(p.ring, t, 14 * b, 3); swing(r.ring, t, 14 * b, 3); cam(u, t)
    return f
@shot(5)
def _(D):
    street(); sky('day'); r = red('duck').at(-8, -3, .2, -40); g = [pink().at(-2.4, -2, .2, -40), blonde().at(4, -2.6, .2, -50), kid().at(10, -2, .2, -50), seven().at(16, -2.6, .2, -50), granny().at(22, -2, .2, -50), baldy().at(28, -2.6, .2, -50)]
    cam = Cam((0, (-21, -13, 6), (8, -2.5, 3.4), 46), (.45, (-18, -13, 5.2), (-4, -1.5, 4), 46), (1, (-15.5, -13, 4.8), (-5, -1.6, 4), 44))
    def f(t, u):
        r.walk(t, 1.6, 20, turn=K(t, [(.5, 0), (.75, 35), (1.1, 35), (1.3, -10)])); r.face('smile' if t < .9 else 'sad')
        for i, c in enumerate(g): c.idle(t, i); c.face(['smile', 'happy'][i % 2])
        cam(u, t)
    return f
@shot(6)
def _(D):
    street(); sky('day'); w = M('#dfe6ec', .5); y = M('#f2c23e', .4); fl = M('#5c6472', .7); B = E((0, -11, 0)); O(rbox(7, 16, .3, .04), fl, (0, 0, .9), p=B)
    for i in range(6): O(rbox(.12, 16, .05, .01), M('#3f4550'), (-1 + i * .4, 0, 1.08), p=B)
    O(rbox(7.4, 16, .4, .1), M('#f3f1ea', emit=.25), (0, 0, 9.4), p=B); light('AREA', (0, -20, 8.6), 420, '#ffffff', 4, look=(0, -10, 3)); light('AREA', (0, -11, 9), 260, '#ffffff', 5); O(rbox(7.2, .3, 3, .05, oz=1.5), M('#3f7fc8'), (0, 8, 1), p=B)
    for x in (-3.6, 3.6):
        O(rbox(.25, 16, 2.6, .04, oz=1.3), M('#3f7fc8'), (x, 0, 1), p=B); O(rbox(.06, 16, 5, .01, 1), M('#d8ecf6', .05, alpha=.18), (x, 0, 6), p=B)
        for yy in (-8, -4, 0, 4, 8): O(rbox(.3, .3, 8.4, .05), w if yy % 8 else y, (x, yy, 5.2), p=B)
        O(tube([(x * .6, -8, 8.4), (x * .6, 8, 8.4)], .11, 8), y, p=B); [O(tube([(x * .6, yy, 1), (x * .6, yy, 9.2)], .1, 8), y, p=B) for yy in (-2, 5.6)]
    g = [lady().at(-1.3, -14, 1.05, 14), kid('melon', scale=1).at(1.7, -11.6, 1.05, -16), teal().at(-1.2, -8.6, 1.05, 10), madam().at(1.2, -5.6, 1.05, -4)]
    cam = Cam((0, (.4, -21.5, 6.8), (.2, -10, 4.4), 52), (.7, (1.2, -20.8, 6.6), (.3, -10, 4.2), 50), (1, (.8, -23, 6.6), (.3, -10, 4.4), 52))
    def f(t, u):
        s = osc(t, 1.6, 1)
        for i, c in enumerate(g):
            c.pose(L=(60, 40, 50), Rr=(60, 40, 50), side=s * 5, roll=s * 4, up=abs(osc(t, 3, .06, i))); c.face(['shut', 'worried', 'neutral', 'flat' if 0 else 'neutral'][i]); swing(c.ring, t, 8, 3, i)
        g[1].root.location.x = 1.7 - K(t, [(.3, 0), (.6, .5)]); cam(u, t, .03)
    return f
@shot(7)
def _(D):
    ground(T('ck2', checker('#eef0ea', '#5f9a86', 'b')[1], 4.4, .25), 40, 40); g = M('#e2b060', .3, .5); wd = M('#c87a44', .4); O(rbox(30, .5, 20, .02, oz=10), M('#ecd9b4', .8), (0, 6, 0)); 
    O(rbox(7, .3, 9, .02, oz=4.5), M('#1f3f7a'), (0, 5.7, 0)); O(rbox(5.4, .2, 8, .02, oz=4), wd, (0, 5.55, .2)); O(rbox(3.4, .1, 5, .04), M('#c9d6e6', .08, .9), (0, 5.4, 5.2))
    for x in (-3.4, 3.4): O(rbox(1.1, 7, 9.6, .08, oz=4.8), g, (x * 1.12, 3, 0)); O(rbox(.25, 6, 9, .02, oz=4.5), wd, (x * .92, 3, 0))
    O(rbox(9, 7, 2.6, .1), g, (0, 3, 10.4)); O(quad(6, 6, 'z'), M('#8a4a34'), (0, 3, .03)); O(rbox(5, .5, 2.7, .1), M('#f0cf8a', .4, .3), (0, -.7, 10.1)); O(_mk([(2.1 * math.cos(i * math.pi / 30), -1.02, 9.1 + 2.1 * math.sin(i * math.pi / 30)) for i in range(31)], [tuple(range(31))], smooth=False), M('#f7f3e4', .5))
    for i in range(6): a = R(20 + i * 28); O(ball(.12), M('#4a5a78'), (1.7 * math.cos(a), -1.2, 9.2 + 1.7 * math.sin(a)))
    nd = E((0, -1.25, 9.25)); O(rbox(.12, .06, 1.5, .02, oz=.7), M('#4a5a78'), p=nd); dr = [O(rbox(3.1, .2, 9, .04, oz=4.5), M('#e8bc72', .25, .6), (s * 4.7, -.1, 0)) for s in (-1, 1)]
    c = gent().at(0, 1.6, .05); tool('case', c.hand['R'], .9); O(cyl(.36, .14), M('#ffffff', .3), (0, -.45, -.1), (90, 0, 0), p=c.hand['L']); O(torus(.36, .07, seg=24, m=8), GOLD(), (0, -.6, -.1), (90, 0, 0), p=c.hand['L'])
    world('day', '#ffe6c4', .55); light('AREA', (3, -9, 12), 900, '#fff0d8', 5, look=(0, 2, 3)); light('POINT', (0, 2.5, 8.6), 160, '#ffd9a0', .5); cam = Cam((0, (0, -13.4, 5.2), (0, 2, 5), 44), (1, (0, -12.4, 5.2), (0, 2, 5.1), 44))
    def f(t, u):
        c.pose(L=(75, 10, 70, 20), Rr=(35, 25, 40), nod=K(t, [(.1, 0), (.3, 10), (.55, 0)])); c.face('neutral' if t < .6 else 'shut'); rot(nd, 0, K(t, [(0, -30), (D, 25)]) + osc(t, 4, 3)); 
        for s, o in zip((-1, 1), dr): o.location.x = s * K(t, [(0, 4.7), (.5, 4.7), (.95, 3.5)])
        cam(u, t)
    return f
@shot(8)
def _(D):
    ground(GR()); sky('day'); O(quad(5.4, 60, 'z', False), M('#a9dc8f', .9), (0, 5, .03)); r = random.Random(2)
    for i in range(150): O(rbox(.22, .16, .02, .005, 1), M('#ffffff'), (r.gauss(0, 2.4), r.uniform(-14, 18), .06), (0, 0, r.random() * 90))
    fl = [M(c, .7) for c in ('#ffffff', '#f7a9c8', '#ffe58a', '#c9b0ea')]; q = E((0, 12, 0))
    for i in range(46): a = math.pi * i / 45; O(ball(.32, 10), fl[i % 4] if i % 3 else leaf(), (3.4 * math.cos(a) + r.gauss(0, .1), r.gauss(0, .15), 5 + 3.4 * math.sin(a)), p=q)
    for x in (-3.4, 3.4): O(cyl(.15, 5), W(), (x, 0, 0), p=q)
    b, g, p = bride().at(-2, 9.4, 0, 70), groom().at(1.9, -1.6, 0, -112), priest().at(1.2, 12.5, 0, 0); gu = [teal('plain').at(5, 7.5, 0, -70), pink('melon').at(6.8, 4.4, 0, -80), granny().at(-5.6, 4, 0, 80), lumber('donut').at(6.6, 10.5, 0, -60)]
    mg = tool('mega', g.hand['R']); rot(mg, 90, 0, 0); mb = tool('mega', b.hand['R']); rot(mb, 90, 0, 0)
    for x in (-5, 5):
        for y in (-3, 1): e = E((x * 1.15, y, 0), (0, 0, 180)); O(rbox(1.7, 1.6, .15, .04), W(), (0, 0, 1.5), p=e); [O(rbox(.16, .16, 1.5, .03, oz=.75), W(), (a * .7, c * .7, 0), p=e) for a in (-1, 1) for c in (-1, 1)]; [O(rbox(1.7, .12, .25, .03), W(), (0, -.7, 2 + k * .45), p=e) for k in range(3)]
    for y in (-6, -1, 4):
        for x in (-3.2, 3.2): O(cyl(.5, 1.1, .65), W(), (x, y, 0)); [O(ball(.3, 10), fl[k % 4], (x + r.gauss(0, .25), y + r.gauss(0, .25), 1.4 + r.random() * .4)) for k in range(6)]
    tree(-9, 20, 1.4); tree(5, 22, 1.5); tree(14, 16, 1.3); hills(100); cam = Cam((0, (4.6, -15.5, 8.4), (-.2, 3, 3.6), 44), (1, (3.8, -13.6, 7.6), (-.2, 3, 3.4), 44))
    def f(t, u):
        y = t > .55; g.pose(Rr=(100, 0, 25, 10), L=(60, 40, 20), up=osc(t, 5, .06 if y else 0), lean=-6 if y else 0); g.face('talk' if int(t * 8) % 2 and y else 'o'); b.pose(Rr=(100, 0, 25, 10)); b.face('happy'); p.pose(**(dict(L=(150, 0, 95, 30), Rr=(150, 0, 95, 30)) if y else {})); p.face('pain' if y else 'smile')
        for i, c in enumerate(gu): c.idle(t, i); c.face('wow' if y else 'smile')
        cam(u, t)
    return f
@shot(9)
def _(D):
    if D == 'a':
        alley(); sky('day'); a = grandpa().at(-1.2, 2, 0, 180); b = granny().at(1, 14, 0, 0); cam = Cam((0, (-2, -9, 11), (0, 8, 1.5), 46), (1, (-2, -6, 10), (0, 9, 1.8), 44))
        def f(t, u): a.at(-1.2, 2 + t * 5, 0, 180); b.at(1, 14 - t * 5, 0, 0); a.walk(t, 3, L=(80, 40, 10), Rr=(80, 40, 10)); b.walk(t, 3, L=(80, 40, 10), Rr=(80, 40, 10)); b.face('happy'); cam(u, t)
        return f
    plaza(); sky('day'); a = granny().at(-3, 5, 0, 82); b = grandpa().at(3, 5, 0, -82); cam = Cam((0, (0, -7.5, 4.4), (0, 8, 4.6), 44), (1, (0, -5.8, 4.2), (0, 8, 4.8), 42))
    for o in list(bpy.data.objects):
        if o.parent is None and abs(o.location.x) < 1 and abs(o.location.y) < 1 and o.type == 'EMPTY': hide(o)
    def f(t, u):
        d = K(t, [(0, 3.4), (.35, 2.35), (.55, 2.9), (.85, 2.35), (1.1, 2.7)]); a.at(-d, 5, 0, 82); b.at(d, 5, 0, -82); A = dict(L=(88 + osc(t, 3, 8), 10, 0, 0), Rr=(88 - osc(t, 3, 8), 10, 0, 0))
        k = K(t, [(.9, 0), (1.3, 1)]); A = dict(L=(88 - 50 * k, 15, 20 * k), Rr=(88 - 50 * k, 15, 20 * k)); a.pose(lean=8 - 8 * k, nod=12 * k, **A); b.pose(lean=8 - 8 * k, nod=12 * k, **A); a.face('happy' if k < .5 else 'sad'); b.face('happy' if k < .5 else 'sad'); swing(a.ring, t, 7, 2); swing(b.ring, t, 7, 2, 2); cam(u, t)
    return f
@shot(10)
def _(D):
    meadow(); sky('day', rotz=40); c = straw(hat=None).at(0, 0, 0, 0); h = E(); H = HATS['straw'](h); q = itch(s=.42)
    cam = Cam((0, (0, -6, 42), (0, 0, 0), 40), (1, (0, -5, 30), (0, 0, 0), 40)) if D == 'a' else Cam((0, (1.5, -13, 4.6), (0, 0, 4), 44), (1, (1, -12, 4.4), (0, 0, 4.2), 44))
    def f(t, u):
        on = D != 'a' and t > .85; c.face('happy' if on else 'worried'); 
        if on: c.pose(L=(40, 30, 40), Rr=(K(t, [(.85, 140), (1.1, 40)]), 25, 40), nod=-6)
        else: c.scratch(t, 'L', 5, base=(160, 5, 60, 25), Rr=(60, 15, 40))
        upd(); hp = c.head.matrix_world @ Vector((0, 0, 0 if (on and t > 1.05) else 0)); 
        if on: h.location = lerp(tuple(c.hand['R'].matrix_world.translation + Vector((0, 0, -1))), tuple(hp), ease((t - .85) / .2)); rot(h)
        else: h.location = c.hand['R'].matrix_world @ Vector((0, 0, -.3)); h.location.z -= .8; rot(h, 60)
        top = c.head.matrix_world @ Vector((0, 0, 1.6)); q.location = top if t < .85 or D == 'a' else hop(t, tuple(top), (-14, 26, 26), .85, 1.6, 3); q.hide_render = t > 1.6 and D != 'a'; cam(u, t)
    return f
@shot(11)
def _(D):
    meadow(); sky('day', rotz=80); c = straw(); q = itch(s=.5); cam = Cam((0, (0, -9, 2.9), (0, 0, 5.4), 46), (.55, (0, -9.4, 2.7), (0, 0, 6), 48), (1, (0, -10, 2.7), (0, 0, 6), 48))
    def f(t, u):
        L = 1.12; k = min(1, t / L); hit = math.exp(-6 * max(0, t - L)) * (t > L); c.face('happy' if t < .55 else ('wow' if t < L else 'pain')); c.pose(nod=0 if t < .5 else -8 if t < L else 0, up=-.35 * hit, L=(40, 35, 40), Rr=(40, 35, 40)); q.location = (lerp(-3, 0, k), lerp(18, 0, k), lerp(17, 7.65, k) + 5 * k * (1 - k)); s = lerp(.3, 1.75, k ** 2); q.scale = (s * (1 + .25 * hit), s * (1 + .25 * hit), s * (1 - .3 * hit)); q.location.z -= hit * .4; rot(q, -t * 250 if t < L else 0); cam(u, t, .08 * hit)
    return f
@shot(12)
def _(D):
    street(); sky('day'); r = red().at(2.0, -3.4, .2, -8); d = Dog().at(-1.4, -5, 1.95, 18); O(rbox(4, 3, 1.75, .06, oz=.87), M('#cba067', .85), (-1.4, -5, .2), (0, 0, 8)); boxes(4.4, -1.6); g = [pink().at(-5, 2, .2, 14), teal().at(-2, 3, .2, 10), lumber('melon').at(1, 3.4, .2, 0)]
    e = E((8, 2, 0)); O(rbox(7, 5, 6, .15, oz=4), W(), p=e); cam = Cam((0, (.2, -13.5, 5), (.2, -3, 4.4), 42), (1, (.2, -12.8, 4.6), (.2, -3, 4.3), 42))
    def f(t, u):
        r.pose(L=(20, 35, 60), Rr=(75, 10, 30 + osc(t, 3, 10), 0), up=abs(osc(t, 2, .05))); r.face('smile' if t < .3 else 'laugh'); d.sit(t, nod=osc(t, 3, 5), turn=10)
        for i, c in enumerate(g): c.pose(**(dict(Rr=(120, 0, 60, 30)) if t > .35 else {})); c.face('wow' if t > .35 else 'neutral')
        cam(u, t)
    return f
@shot(13)
def _(D):
    street(); sky('day'); m = mom().at(-2.3, -4, .2, 6); r = red().at(2.3, -4.6, .2, -6); g = seven('star', hat=None).at(.2, 1.5, .2) if 0 else C(skin='c', shirt=stripes('#f4f6fa', '#8fb8e2', .5, True), pants='#2d5fae', hair='short', hc='#231a1a', ring='star').at(.2, .8, .2); a = ring('donut', (-2.3, -4, 9)); b = ring('duck', (2.3, -4.6, 9)); w = ring('melon', (.2, .5, 7.8), (90, 0, 0), .95)
    cam = Cam((0, (0, -17.5, 5), (0, -3, 4.8), 44), (1, (0, -17, 4.8), (0, -3, 4.4), 44))
    def f(t, u):
        for o, z0, T0 in ((a, 8.6, .32), (b, 10, .5)):
            k = min(1, t / T0); hit = math.exp(-7 * max(0, t - T0)) * (t > T0); o.location.z = lerp(z0, 2.6, k ** 1.6) - .3 * osc(t - T0, 4, hit); rot(o, 0, osc(t, 3, 14 * hit))
        m.face('laugh' if t < .2 else 'wow' if t < .55 else 'angry' if 0 else 'sad'); r.face('laugh' if t < .25 else 'o')
        up = dict(L=(170, 10, 5), Rr=(170, 10, 5)); dn = dict(L=(45, 32, 45), Rr=(45, 32, 45)); m.pose(**(up if t < .32 else dn), nod=10 if t > .5 else 0); r.pose(**(up if t < .5 else dn)); g.pose(L=(165, 14, 5), Rr=(165, 14, 5)); g.face('neutral'); cam(u, t)
    return f
@shot(14)
def _(D):
    ground(GR()); sky('day'); e = E((3.6, 2, 0)); O(rbox(9, 9, 12, .05, oz=6), siding('#7cc85f'), (6.2, 4.4, 0)); O(rbox(3.4, .5, 6.4, .02, oz=3.2), M('#5a4438'), (3.4, -.1, .5)); [O(rbox(.5, .6, 6.8, .05, oz=3.4), W(), (x, -.2, .4)) for x in (1.6, 5.2)]; O(rbox(4.2, .6, .6, .05), W(), (3.4, -.2, 7.2)); O(rbox(4.4, 3, .5, .06, oz=.25), M('#b9bcc1'), (3.4, -1.4, 0)); O(rbox(.5, .5, .8, .1), M('#fff3cf', emit=1), (4.9, -.8, 8))
    dr = E((1.7, -.4, .5), (0, 0, -8)); O(rbox(3.2, .22, 6, .04, oz=3), W(), (-1.6, 0, 0), p=dr); [O(rbox(2.3, .3, 2.2, .05), M('#e2e0da'), (-1.6, 0, z), p=dr) for z in (1.6, 4.4)]; O(ball(.17), GOLD(), (-2.9, -.25, 2.9), p=dr); house(-16, 34); tree(-9, 20); hills(100); O(quad(3.4, 40, 'z', False), TL(), (3.4, -20, .04))
    m = mom('donut').at(3.4, .4, .5, -20); r = red('duck').at(-4.4, -1, 0, 20); cam = Cam((0, (0, -13.5, 4.4), (1.6, 0, 4), 42), (.6, (0, -13.2, 4.4), (1.6, 0, 4), 42), (1, (-2, -14.5, 4.4), (0, -1, 3.8), 44))
    def f(t, u):
        j = K(t, [(0, 0), (.15, -.3), (.3, 0), (.45, -.35), (.6, 0), (.75, -.4), (.86, .2)]); k = max(0, t - .86) / .44; m.at(3.4 + j * .7 - 5.2 * min(1, k), .3 + j - 2.6 * min(1, k), .5 + (3.4 * k * (1 - k) * 2 - .5 * k if k > 0 else 0), -30); m.pose(L=(130, 40, 10), Rr=(130, 40, 10), lean=12 if k <= 0 else -10, legs=(20, 30, -20, 20)); m.face('pain' if k <= 0 else 'wow'); swing(m.ring, t, 9, 4); r.idle(t, Rr=(150, 0, 20)); r.face('laugh'); cam(u, t, .03)
    return f
@shot(15)
def _(D):
    corridor(False); world('day', '#ffe2bc', .5); light('AREA', (0, 20.5, 5), 900, '#fff6e6', 4, look=(0, 0, 1)); light('AREA', (0, 0, 8.8), 160, '#ffdca8', 4); m = mom('donut').at(0, 15, 0); d = Dog('duck'); cam = Cam((0, (.3, -4.5, 3.4), (0, 12, 3.2), 48), (1, (.3, -6, 3.4), (0, 10, 2.8), 48))
    def f(t, u): d.at(.4 - t * .5, 9 - t * 8.5, .1, -4); d.run(t, 4); m.pose(L=(110 + osc(t, 3, 20), 30, 40), Rr=(110 - osc(t, 3, 20), 30, 40), up=abs(osc(t, 3, .15))); m.face('laugh'); cam(u, t)
    return f
def _win(D, seq, cams):
    pass
@shot(16)
def _(D):
    townwindow(2027, 2); m = mayor_table(); s = tool('spoon', m.hand['R'], .3); cam = Cam((0, (0, -31, 11), (0, -6, 5), 38), (1, (0, -28.5, 10.8), (0, -6, 5), 38))
    def f(t, u): m.pose(L=(60, 0, 60, 30), Rr=(70 + osc(t, 1.4, 18), 0, 80, 25), legs=(90, 90, 90, 90), nod=10 + osc(t, 1.4, 6)); m.face('sad'); rot(m.hat, 0, K(t, [(.2, 0), (.35, 9), (.5, -6), (.65, 0)])); cam(u, t)
    return f
def bedroom():
    room(-9, 9, -10, 8, 10.5, M('#7f92bc', .9), WOOD('#8a5a3a', '#5a3622')); world('night', '#2a469a', .55); g = M('#12317c', .6, emit=.35); O(rbox(5, .1, 6.4, .02), g, (1.6, 7.75, 6.2)); O(ball(1.05), M('#fbf6e0', emit=2.4), (2.4, 7.62, 7.4), s=(1, .06, 1)); f = M('#dfe6f4', .6)
    for x in (-.9, 1.6, 4.1): O(rbox(.28, .4, 6.6, .04), f, (x, 7.55, 6.2))
    for z in (3, 6.4, 9.4): O(rbox(5.3, .4, .28, .04), f, (1.6, 7.55, z))
    for x in (-2.2, 5.4): [O(rbox(.42, .5, 8, .18), M('#2a5fc0', .9), (x + (i - 1.5) * .36, 7.3 + (i % 2) * .12, 5.6)) for i in range(4)]
    light('AREA', (3, 6.6, 9.4), 900, '#a9c0ff', 3, look=(-1, -3, 1)); light('AREA', (-5, -9, 8), 700, '#8fa4f0', 6, look=(0, 2, 2)); lampt(-6.6, 6.6); boxes(7, -2)
@shot(17)
def _(D):
    bedroom(); w = M('#7a4a2c', .5); O(rbox(9, 5, 1.2, .1, oz=.6), w, (3, 3, .5)); O(rbox(8.8, 4.8, .9, .3, 4), T('blueck', checker('#2f62c8', '#7f9fe8', 'c')[1], 2.6, .9), (3, 3, 1.9)); O(rbox(.5, 5.2, 4.2, .1, oz=2.1), w, (-1.6, 3, 0)); r = red(pj=True).at(.6, 2.4, 1.3, 40); q = itch((.2, .72, 1.25), .1, p=r.hip); cam = Cam((0, (-3, -8.6, 5.4), (.8, 3, 5), 44), (1, (-2.4, -7.6, 5.2), (.8, 3, 4.8), 44))
    def f(t, u):
        a = K(t, [(0, -30), (.2, 6), (.35, 0)]); r.at(.6, 2.4, .75, K(t, [(.2, 150), (.7, 190)])); r.pose(lean=a, legs=(85, 60, 85, 60), Rr=(-30, 35, 40), L=(-30, 35, 40 + osc(t, 4, 10)), turn=K(t, [(.4, 0), (.6, 30)])); s = K(t, [(.25, .05), (.45, .42), (.55, .34)]); q.scale = (s,) * 3; r.face('o'); cam(u, t)
    return f
@shot(18)
def _(D):
    bedroom(); r = red(pj=True).at(0, 0, 0, 180); q = itch((.05, .75, 1.2), .36, p=r.hip); cam = Cam((0, (0, -11.5, 4.4), (0, 0, 3.8), 40), (1, (0, -10.4, 4.3), (0, 0, 3.8), 40))
    def f(t, u):
        r.at(0, 0, 0, K(t, [(0, 180), (1.25, 180), (1.6, 380), (1.93, 420)])); s = .36 + osc(t, 3, .03); q.scale = (s,) * 3
        if t < .9: r.pose(L=(-60, 25, 90 + 0 * t), Rr=(150, -10, 120 + osc(t, 4, 12), 0), side=osc(t, 2, 7), turn=osc(t, 1, 20))
        else: r.pose(L=(-50 + osc(t, 4, 10), 30, 60), Rr=(-50, 30, 60 + osc(t, 4, 15)), side=osc(t, 2.4, 9), turn=osc(t, 2, 30))
        r.face('pain'); cam(u, t)
    return f
@shot(19)
def _(D):
    room(-9, 9, -10, 10, 10, M('#7f92bc', .9), WOOD('#8a5a3a', '#5a3622')); O(rbox(1.2, 3, 10, .1, oz=5), M('#c6d0e6', .6), (-2.6, 0, 0)); O(rbox(1.7, 3.4, .8, .1, oz=.4), M('#c6d0e6'), (-2.6, 0, 0)); shelf(3, 9, 0); boxes(5, 4); world('night', '#33467c', .5); light('AREA', (6, -8, 9), 800, '#a9b8f0', 5, look=(-1, 0, 3)); light('AREA', (-8, -9, 6), 300, '#ffc080', 3, look=(-1, 0, 3))
    r = red(pj=True).at(-.55, -.4, 0, 62); q = itch((-.45, .75, 1.35), .42, p=r.hip); cam = Cam((0, (1.4, -11.5, 4.4), (-.4, 0, 3.8), 40), (1, (1.2, -10.6, 4.4), (-.4, 0, 3.8), 40))
    def f(t, u): r.pose(up=osc(t, 3, .28) - .25, legs=(25 + osc(t, 3, 12), 35, 25 + osc(t, 3, 12), 35), L=(60, 10, 40), Rr=(95, -15, 50, 30), lean=-6); r.face('pain' if t < .7 else 'bliss'); cam(u, t)
    return f
@shot(20)
def _(D):
    corridor(True, 'shut'); world('night', '#5a6496', .5); light('AREA', (0, -6, 8.5), 420, '#cdd2ff', 4, look=(0, 8, 2)); light('AREA', (0, 12, 8.8), 160, '#ffd0a0', 3); ring('donut', (2.4, -1.5, 6.6), (0, 78, 20), .9); r = red(pj=True); q = itch(s=1, big=0); bl = ring('plain', (-1.7, 9, .7), s=.8); cam = Cam((0, (-.2, -8, 4.6), (.2, 6, 3.4), 50), (1, (-.4, -8, 4.8), (0, 0, 3.4), 48))
    def f(t, u):
        r.at(-.6, 6.5 - t * 9, .1, K(t, [(0, 0), (.3, 0), (.62, 170)]) if t < .62 else 200); r.walk(t, 4, 35, L=(100, 20, 70), Rr=(100, 20, 70), lean=0); r.face('o'); k = t / D; q.location = (K(t, [(0, 2), (.35, 1.5), (.7, .5)]), 4.6 - t * 7.5, 2.8 + abs(osc(t, 1.4, 1.1))); s = lerp(.7, 1.0, k); q.scale = (s,) * 3; rot(q, t * 300); cam(u, t, .02)
    return f
@shot(21)
def _(D):
    room(-9, 9, -10, 7, 10, M('#7f92bc', .9), WOOD('#8a5a3a', '#5a3622')); rug(12, 7, 0, 1); door(None, 1.8, 6.9, 0, '#a9b8d8', 3, 7, '#c6d0e6'); lampt(-5.6, 5.6); boxes(6.4, 4); world('night', '#33467c', .55); light('AREA', (-6, -8, 9), 900, '#a9b8f0', 5, look=(0, 1, 1)); r = red(pj=True); q = itch(s=.8); cam = Cam((0, (0, -12, 3.4), (.2, 1, 2.8), 42), (1, (0, -11, 3.2), (.2, 1, 2.8), 42)); rt = E((0, .5, 1.1)); r.root.parent = rt
    def f(t, u):
        j = K(t, [(.62, 0), (.75, 1), (1.3, 1)]); a = t * 420 if t < .65 else 273; rot(rt, 0, 0, 0); r.root.location = (0, 0, -2.6); r.root.rotation_euler = (0, 0, 0); rt.rotation_euler = Euler((R(a if t < .65 else 90 + osc(t, 3, 10)), 0, 0)).to_matrix().to_euler(); rt.rotation_euler = (Matrix.Rotation(R(a if t < .65 else 15 + osc(t, 3, 12)), 4, 'X') @ Matrix.Rotation(R(90), 4, 'Y')).to_euler(); rt.location = (0, .5, 1.0 + 1.5 * j + abs(osc(t, 3, .2)) * j)
        r.pose(legs=(20 + osc(t, 3, 25), 30, -10 - osc(t, 3, 25), 30) if t > .65 else (0, 0, 0, 0), L=(60, 10, 60), Rr=(60, 10, 60)); r.face('pain' if t < .65 else 'wow'); s = K(t, [(0, .45), (.6, .5), (.75, 1.45), (.9, 1.3)]); q.scale = (s,) * 3; q.location = (.5, .9, .5 + .75 * j); q.rotation_euler = (R(a), 0, 0); cam(u, t, .05 * (.62 < t < .85))
    return f
@shot(22)
def _(D):
    room(-6, 6, -10, 4, 10, T('wallc', lambda: miximg('#dcc298', '#e6cfa8', noise(256)), 4, .9), WOOD('#8a5a3a', '#5a3622')); picture(None, 1, 3.85, 7, 3.6, 3); O(rbox(1, 1.6, 10, .1, oz=5), M('#c6d0e6'), (-4, -1, 0)); world('night', '#4a5890', .5); light('AREA', (-4, -9, 9), 700, '#b9c4f6', 5, look=(0, 1, 2)); light('AREA', (5, -6, 9), 260, '#ffcf98', 3, look=(1, 2, 3)); r = red(pj=True).at(-1.4, 0, -1.2, 35); q = itch(s=1.15); d = Dog('duck'); ring('plain', (3.6, 2.6, .7), s=.85); cam = Cam((0, (0, -12.4, 3.6), (.2, 0, 3.6), 42), (1, (0, -11.8, 3.4), (.2, 0, 3.6), 42))
    def f(t, u):
        g = t > .75; k = max(0, t - .75); fall = K(t, [(.85, 0), (1.1, 1)]); r.at(-1.4 + .6 * fall, 0, -1.15, 35); r.pose(legs=(88, 0, 88, 0), lean=-6 - 34 * fall + osc(t, 3, 4), L=(50 + 40 * fall, 25, 30), Rr=(50 + 60 * fall, 25, 30)); r.face('bliss' if not g else 'o'); q.location = (.35 + .5 * fall, 1.0, 2 - .75 * fall); q.scale = (1.15, 1.15, 1.15 - .15 * fall); d.at(2.7 + k * 9, .7, .1, 90 if g else -60)
        d.run(t, 4) if g else d.sit(t, turn=osc(t, 3, 8), nod=osc(t, 4, 6)); cam(u, t)
    return f
@shot(23)
def _(D):
    corridor(True, 'shut'); world('night', '#5a5474', .4); light('AREA', (2.4, -7.5, 6), 650, '#ffb46a', 2, look=(-.6, 1, 2.6)); light('AREA', (0, 14, 8.6), 200, '#8f9cf0', 3); O(rbox(.7, .8, 9, .06, oz=4.5), W(), (2.7, -2.2, 0)); ring('donut', (-2.7, 7, 6.6), (0, 80, 0), .8); ring('duck', (-2.5, 9, 4), (0, 80, 0), .7); m = mom(); b = basket(s=.82); d = Dog(scale=.8).at(-2, 9, .1, 20); cam = Cam((0, (-.4, -9.6, 4.2), (0, 0, 3.7), 42), (1, (-.4, -8.8, 4.2), (0, 0, 3.8), 42))
    def f(t, u):
        y = K(t, [(0, 4), (.8, 0)]); w = t < .8; kw = dict(L=(48, 18, 48, -5), Rr=(48, 18, 48, -5)); m.at(0, y, .1, 0); m.walk(t, 2.4, 22, **kw) if w else m.pose(**kw, turn=K(t, [(.85, 0), (1.05, -28)]), roll=K(t, [(.9, 0), (1.1, 8)])); m.face('smile' if t < .95 else 'neutral'); b.location = (0, y - 1.7, 1.55 + (abs(osc(t, 2.4, .08)) if w else 0)); d.sit(t); cam(u, t)
    return f
def tangled(r, t):
    r.pose(legs=(125, 40, 75, 130), L=(95, -10, 60, 60), Rr=(80, 40, 20, 50), side=osc(t, 2, 4), lean=osc(t, 3, 4), roll=osc(t, 3, 5))
def night_floor(w=700): living(); 
@shot(24)
def _(D):
    living(); r = red(pj=True).at(0, 0, -1.05, 12); q = itch((1.05, 1.0, 2.0), 1.45); shoe = M('#8fc4e8'); O(rbox(.7, 1.3, .4, .15), shoe, (-3.3, -1, .4), (0, 0, 40)); cam = Cam((0, (0, -10, 5.6), (.2, 0, 2.4), 42), (1, (0, -9.4, 5.3), (.2, 0, 2.5), 42)); sh = mom().at(3.2, -9.3, 0, 180)
    def f(t, u): tangled(r, t); r.face('pain' if t < 1.1 else ('o' if t < 1.3 else 'smile')); rot(q, osc(t, 3, 5)); sh.pose(L=(60, 20, 40), Rr=(60, 20, 40)); cam(u, t)
    return f
@shot(25)
def _(D):
    living(); O(rbox(4, .3, 8.4, .05, oz=4.2), T('wallc', lambda: miximg('#dcc298', '#e6cfa8', noise(256)), 4, .9, emit=.5), (2.6, 7.75, 0)); O(rbox(.7, .5, 8.8, .06, oz=4.4), M('#a9b0c8'), (.3, 7.6, 0)); picture(None, 2.6, 7.5, 5.4, 2.2, 1.8); r = red(pj=True).at(-1.7, -.2, -1.05, 20); q = itch((-.1, .9, 1.7), 1.3); m = mom(); b = basket(loc=(1.5, -2.2, .1)); O(rbox(1.2, 2, .6, .2), M('#3f93b8', .4), (2.6, -4.2, .5), (0, 0, 60)); car = E((.6, -5.4, .1), (0, 0, 20)); O(rbox(1, 1.7, .5, .15), M('#3f7fc8', .3), (0, 0, .5), p=car); O(rbox(.8, .9, .5, .18), M('#dfe9f2', .2), (0, 0, .95), p=car); [O(cyl(.28, .2), M('#17171a'), (x, y, .3), (0, 90, 0), p=car) for x in (-.6, .42) for y in (-.5, .5)]
    pf = Puff((0, .6, 2.2), 2.25, 90, 6, size=.2); cam = Cam((0, (.4, -12.4, 5.4), (.6, 0, 3), 42), (.62, (.3, -11.4, 5.1), (.5, 0, 3), 42), (1, (.4, -12, 5.2), (.6, 0, 3.2), 42))
    def f(t, u):
        dn = K(t, [(.1, 0), (.5, 1)]); m.at(2.4, .6, -1.0 * dn, 25 + 15 * dn); sc = .85 < t < 2.25; m.pose(legs=(100 * dn, 120 * dn, 100 * dn, 120 * dn), lean=12 * dn, Rr=(80 + (osc(t, 4, 20) if sc else 0), 32, 35 - (osc(t, 4, 20) if sc else 0), -20) if t > .6 else (45, 18, 45), L=(45, 18, 45) if t < .6 else (30, 20, 60), turn=-18 if t > .6 else 0, nod=14 if t < 2.2 else 0)
        m.face('smile' if t < 2.25 else 'wow'); b.location.z = lerp(1.6, .1, dn); r.pose(legs=(100, 60, 70, 100), L=(60, 10, 40), Rr=(60, 10, 40), lean=8 if t < 2.25 else -4); r.face('pain' if t < 1.1 else 'bliss' if t < 2.25 else 'wow'); q.hide_render = t >= 2.25; s = 1.3 + (osc(t, 8, .06) if sc else 0); q.scale = (s,) * 3; pf(t, .15); cam(u, t, .06 * (2.25 < t < 2.4))
    return f
@shot(26)
def _(D):
    living(); r = red(pj=True).at(2.4, 2, 0, -20); m = mom().at(-.9, 1.4, -1, 60); basket(loc=(.4, -.4, .1)); d = Dog('duck').at(-3.8, .8, .1, 60); pf = Puff((0, 1, 5), -1, 14, 5, seed=4); cam = Cam((0, (0, -14.5, 3.6), (0, 2, 4), 48), (1, (0, -13, 3.6), (0, 2, 4), 47))
    def f(t, u):
        r.at(2.4, 2, 0, K(t, [(0, 150), (.35, 150), (.7, -10)])); r.pose(L=(-40 if t < .6 else 15, 25, 50), Rr=(-40 if t < .6 else 15, 25, 50), turn=osc(t, 1.3, 30) if t < .7 else 0); r.face('o' if t < .95 else 'laugh'); m.pose(legs=(100, 120, 100, 120), L=(60, 5, 60), Rr=(60, 5, 60), turn=10); m.face('wow' if t < .9 else 'smile'); d.sit(t); pf(t); cam(u, t)
    return f
@shot(27)
def _(D):
    living(); r = red(pj=True).at(-.2, -1, 0, 6); m = mom().at(2.2, 1, 0, 10); light('AREA', (3, -7, 6), 160, '#ffd9a8', 2, look=(0, 0, 4)); cam = Cam((0, (0, -8.4, 4.6), (.2, 0, 4.4), 42), (1, (0, -7.2, 3.9), (.1, 0, 4.7), 42)); fl = [O(rbox(.24, .16, .03, .01, 1), M('#ff7a1c'), (random.uniform(-2, 2), -2.5, 6)) for _ in range(9)]
    def f(t, u):
        r.pose(L=(75, 15, 40, 0), Rr=(75, 15, 40, 0), nod=K(t, [(.25, 10), (.45, -12)]), up=abs(osc(t, 2, .05))); r.face('neutral' if t < .3 else ('o' if t < .45 else 'laugh')); m.idle(t); m.face('smile')
        for i, o in enumerate(fl): o.location.z = 7.5 - t * (1.6 + i * .2) - i * .2; rot(o, t * 90 + i * 40, i * 30 + t * 60)
        cam(u, t)
    return f
@shot(28)
def _(D):
    meadow(); world('night', '#3a55a8', .7, seen=.8, rotz=60); sun(1.8, -30, 40, '#c9d6ff'); c = straw(); q = itch(s=2.6, big=1); cam = Cam((0, (0, -17, 4.2), (0, 0, 6), 46), (1, (0, -17, 4), (0, 0, 6), 46))
    def f(t, u):
        L = .5; fly = .2 < t < L; k = (t - .2) / (L - .2); hit = math.exp(-7 * max(0, t - L)) * (t > L); gd = t > L; z = K(t, [(L, 0), (L + .08, -1.4)]); c.at(0, 0, z if gd else 0); c.scratch(t, 'L', 6, base=(165, 5, 30, 10)) if t < .25 else c.pose(L=(80, 50, 20), Rr=(80, 50, 20), legs=(85, 0, 85, 0) if gd else (0, 0, 0, 0)); c.face('pain' if t > L or t < .2 else 'wow'); s = 2.6 if t < .2 else 3.3; q.hide_render = fly and .25 < k < .7; q.location = (0, 0, (8.3 if t < .2 else 8.3 + 12 * k if k < .5 else 9 + 14 * (1 - k)) if t < L else 8.1 - hit * .5); q.scale = (s * (1 + .12 * hit), s * (1 + .12 * hit), s * (1 - .15 * hit)); cam(u, t, .12 * hit)
    return f
@shot(29)
def _(D):
    corridor(True, 'shut'); world('night', '#5a5474', .45); light('AREA', (-2, -6.5, 7), 420, '#ffbe78', 2.4, look=(.2, 0, 2.6)); r = red(pj=True).at(.7, 0, -.95, -8); d = Dog().at(-1.4, -.9, .1, -24); ring('duck', (2.4, -2.6, .75), (0, 0, 30), .8); pf = Puff((-1.6, -.5, 3.6), .5, 26, 3.4); q = itch((-1.5, -.2, 3.3), .3); cam = Cam((0, (0, -10, 3.8), (.1, 0, 3), 40), (1, (0, -9.3, 3.6), (.1, 0, 3), 40))
    def f(t, u): d.sit(t, kick=t > .45, turn=-10); r.pose(legs=(80, 70, 80, 70), Rr=(70 + osc(t, 5, 14), 25, 40, 0), L=(25, 15, 30), lean=4); r.face('smile' if t < .4 else 'laugh'); q.hide_render = t > .5; pf(t); cam(u, t)
    return f
def ringman(c, a, rad, z=0): return c.at(rad * math.cos(R(a)), rad * math.sin(R(a)), z, a + 90)
@shot(30)
def _(D):
    plaza(); sky('dawn'); a = granny().at(1.6, -13, 0, -30); b = grandpa().at(-5.2, -8.5, 0, 20); bench(-2.6, -10.8, 12); cu = tool('cup', a.hand['R']); st = tool('spoon', b.hand['L'], 1.35); rot(st, 180, 0, 0); cam = Cam((0, (.2, -25.5, 4.6), (0, -8, 4.4), 40), (1, (-.4, -24.4, 4.4), (.2, -8, 4.4), 40))
    def f(t, u): a.at(1.6 - .3 * t, -13, 0, -50 + 40 * t); a.pose(Rr=(75, -5, 70 + osc(t, 1.5, 8), 25), L=(70, -5, 60, 25), side=osc(t, 1.5, 3)); a.face('bliss' if t < .6 else 'sad'); b.pose(L=(60 + osc(t, 2.5, 14), 15, 40), Rr=(60, 5, 70, 20)); b.face('pain'); cam(u, t)
    return f
def crowd(pos, fl=True, fn=None):
    r = random.Random(9); o = []
    kinds = ['donut', 'melon', 'whale', 'flam', 'star', 'duck']
    for i, (x, y, yaw) in enumerate(pos): c = CROWD[i % len(CROWD)](kinds[(i * 5 + i // 6) % 6] if fl else None); c.at(x, y, 0, yaw); o.append(c)
    return o
def grid(x0, x1, y0, y1, d, seed=3, avoid=()):
    r = random.Random(seed); P = []
    y = y0
    while y < y1:
        x = x0
        while x < x1:
            p = (x + r.uniform(-1, 1), y + r.uniform(-1, 1), r.uniform(-180, 180))
            if all(math.hypot(p[0] - a, p[1] - b) > q for a, b, q in avoid): P.append(p)
            x += d
        y += d
    return P
@shot(31)
def _(D):
    plaza(); sky('dawn'); g = crowd(grid(-19, 20, -33, 19, 6.4, avoid=((0, 0, 6), (0, 13, 5)))); r = random.Random(1); v = [(r.uniform(-1, 1), r.uniform(-1, 1)) for _ in g]; m = mayor().at(0, 22, BZ); cam = Cam((0, (0, -.6, 44), (0, 4, 0), 44), (1, (0, -7, 86), (0, 2, 0), 44), shake=0); B = [tuple(c.root.location) for c in g]
    def f(t, u):
        for i, c in enumerate(g): c.walk(t, 2, 20); c.root.location = (B[i][0] + v[i][0] * t * 1.4, B[i][1] + v[i][1] * t * 1.4, 0)
        m.pose(); cam(u, t)
    return f
@shot(32)
def _(D):
    ground(GR()); sky('dawn'); O(rbox(18, 9, 14, .05, oz=7), siding('#8ed06f'), (4, 5, 0)); O(rbox(3.6, .4, 6.8, .02, oz=3.4), M('#5a4438'), (1.6, .4, .5)); [O(rbox(.5, .6, 7.2, .05, oz=3.6), W(), (x, .3, .4)) for x in (-.4, 3.6)]; O(rbox(4.6, .6, .6, .05), W(), (1.6, .3, 7.6)); O(rbox(5, 3.6, .5, .06, oz=.25), M('#b9bcc1'), (1.6, -1.6, 0)); O(rbox(.6, .5, .9, .1), M('#fff3cf', emit=1.4), (1.6, -.2, 9)); O(quad(5, 30, 'z', False), TL(), (1.6, -18, .04)); house(-18, 26, c='#9cc8ea'); tree(-10, 14)
    dr = E((-.3, .1, .5), (0, 0, 14)); O(rbox(3.4, .22, 6.6, .04, oz=3.3), W(), (-1.7, 0, 0), p=dr); [O(rbox(2.4, .3, 2.4, .05), M('#e6e2da'), (-1.7, 0, z), p=dr) for z in (1.8, 4.8)]; O(ball(.17), GOLD(), (-3.1, -.25, 3.2), p=dr); ring('duck', (3, -.2, 5.6), (90, 30, 0), .75)
    r = red(); m = mom().at(2.6, -.2, .5, -20); basket(m.hip, (0, -1.7, .4), .8); d = Dog(scale=.85).at(3.6, -2.4, .5, -24); cam = Cam((0, (-1.6, -13, 5), (.8, -1, 4.2), 42), (1, (-2.6, -14, 4.8), (0, -2, 4), 44))
    def f(t, u):
        k = t / D; r.at(1.2 - 3.4 * k, -1 - 3.4 * k, .5 + 1.6 * 4 * k * (1 - k) * .6 - .5 * k, -38); r.pose(L=(80, 40, 40), Rr=(-50, 35, 40), legs=(60, 60, -30, 40), lean=-6); r.face('laugh'); m.pose(L=(48, 15, 48), Rr=(48, 15, 48)); m.face('wow'); d.sit(t); cam(u, t)
    return f
@shot(33)
def _(D):
    plaza(); sky('dawn'); r = red().at(0, -11, 0, 0); r2 = random.Random(5); g = crowd([(-7, -7, 40), (-4.4, -4.6, 25), (-8, -2, 30), (-10, -9, 60), (7, -7, -40), (4.6, -4.6, -25), (8.6, -2.5, -30), (10.5, -9, -60), (-12, -4, 40), (12, -4, -40)]); m = mayor().at(0, 22, BZ); cam = Cam((0, (0, -27, 4), (0, -2, 7.4), 48), (1, (0, -25, 3.8), (0, -2, 7.4), 48))
    def f(t, u):
        r.pose(L=(0, K(t, [(0, 20), (.2, 125)]), 20), Rr=(0, K(t, [(0, 20), (.2, 125)]), 20), up=abs(osc(t, 2, .15))); r.face('laugh'); m.pose(**YELL)
        for i, c in enumerate(g): c.pose(L=(150, 0, 90, 30) if i % 2 else (90, 60, 20), Rr=(150, 0, 90, 30) if i % 2 else (90, 60, 20), up=abs(osc(t, 5, .1, i))); c.face('wow')
        cam(u, t)
    return f
@shot(34)
def _(D):
    alley(); sky('day'); mk = [grandpa, lady, lumber, pink, teal, blonde, seven, madam]; g = [f('melon' if i == 0 else ['donut', 'star', 'flam', 'whale'][i % 4]).at(0, 0) for i, f in enumerate(mk)]; r = red().at(0, 40, 0, 0); cam = Cam((0, (0, -9, 10.5), (0, 9, 3.4), 48), (1, (0, -12, 10.5), (0, 6, 3.4), 48))
    def f(t, u):
        for i, c in enumerate(g): c.at((-1) ** i * .7, 2.4 + i * 4.3 - t * 4, 0, 0); c.walk(t + i * .1, 4, 40, L=(160 + osc(t, 5, 14, i), 14, 15), Rr=(160 - osc(t, 5, 14, i), 14, 15)); c.face('wow')
        r.pose(L=(100, 50, 10), Rr=(100, 50, 10)); cam(u, t, .05)
    return f
def bread(p, loc, s=1):
    e = E(loc, p=p, s=s); O(ball(.8), M('#b8702c', .6), s=(1.5, .75, .7), p=e); [O(rbox(.12, .8, .06, .02), M('#f0cf98', .8), (x, -.05, .52 - abs(x) * .14), (0, x * 18, 20), p=e) for x in (-.6, 0, .6)]
@shot(35)
def _(D):
    plaza(stat=False); sky('day'); w = M('#d9a868', .6)
    O(rbox(12, 4, 9, .05, oz=4.5), siding('#c9b0ea'), (2, -2, 0)); awn = E((1, -6.4, 0))
    for x in (-4, 4.4): O(rbox(.25, .25, 7.4, .03, oz=3.7), w, (x, -1.6, 0), p=awn)
    for i in range(9): O(rbox(1.04, 4, .14, .03), M(['#f6f3ea', '#e9cf8f', '#a8dcc4'][i % 3], .8), (-4 + i * 1.05, 0, 7.8), (16, 0, 0), p=awn); O(rbox(1.04, .1, .9, .05), M(['#f6f3ea', '#e9cf8f', '#a8dcc4'][i % 3], .8), (-4 + i * 1.05, -1.95, 6.9), p=awn)
    O(rbox(5, .8, 5, .05, oz=2.5), M('#8a6a48'), (-1.4, -4.4, 0)); [bread(None, (-3 + i * 1.6, -5, z), .7) for i in range(3) for z in (2.2, 4)]; [O(rbox(5, 1.4, .15, .03), w, (-1.4, -4.8, z)) for z in (1.7, 3.5)]; door(None, 4.6, -4.1, 0, '#5a3a4a')
    O(rbox(4.6, 1.6, .2, .04), w, (3.7, -10.8, 2.7)); [O(rbox(.25, .25, 2.7, .03, oz=1.35), w, (x, -10.8, 0)) for x in (1.8, 5.6)]; [bread(None, (x, -10.8, 3.25), .95) for x in (2.8, 5)]
    b = baker().at(-.7, -11.6, 0, 175); q = itch((-.1, .85, 1.5), .78, p=b.hip); c = blonde().at(3.4, -7.8, 0, -18); tg = tool('fork', c.hand['R'], .4); r = red().at(1.3, -5.7, 0, -10); cam = Cam((0, (.4, -21.5, 5.4), (.5, -9, 4.2), 40), (.7, (.4, -19.9, 5.2), (.4, -9, 4.2), 40), (1, (.4, -19.6, 5.2), (.4, -9, 4.2), 40))
    def f(t, u):
        b.at(-.7, -11.6, 0, K(t, [(0, 185), (1.2, 172), (1.5, 140)])); b.pose(L=(-20, 40, 60 + osc(t, 4, 14)), Rr=(-20, 40, 60 - osc(t, 4, 14)), side=osc(t, 2, 5), turn=K(t, [(1.2, 0), (1.5, -30)])); b.face('laugh'); s = .82 + osc(t, 2, .04); q.scale = (s,) * 3; c.pose(Rr=(80, 5, 30), L=(60, 20, 40), lean=K(t, [(.7, 0), (1, -8)])); c.face('neutral' if t < .7 else 'wow'); r.at(1.3, -5.7, 0, -20); hide(r.root, t < 1.5); r.fp.hide_render = t < 1.5; r.pose(); r.face('smile'); swing(b.ring, t, 4); cam(u, t)
    return f
def baker_set(D, yb=172):
    plaza(stat=False); sky('day'); O(rbox(2.6, 2.4, 1.5, .05, oz=.75), M('#cba067'), (2.7, -8.8, 0)); r = red().at(2.7, -8.8, 1.5, -30); b = baker().at(-.7, -11, 0, yb); p = tool('pin', r.hand['R']); g = [pink().at(-8, 2, 0, 20), madam().at(-5.4, 5, 0, 10), seven().at(-10, 7, 0, 20), lumber('whale').at(-1, 8, 0, 0)]; return r, b, p, g
@shot(36)
def _(D):
    r, b, p, g = baker_set(D, 150); [setattr(o, 'location', (2.5, -10.6, 0)) for o in bpy.data.objects if o.type == 'MESH' and abs(o.location.x - 2.7) < .01 and abs(o.location.y + 8.8) < .01]; r.at(2.5, -10.6, 1.5, -48); p.parent = None; tree(8, 6, 1.2); q = itch((-.1, .85, 1.5), .78, p=b.hip); cam = Cam((0, (-.4, -23, 5.6), (.8, -9, 4.6), 38), (1, (-.2, -21.4, 5.4), (.8, -9, 4.6), 38))
    def f(t, u):
        o = osc(t, 2.8, 1); r.pose(Rr=(62 + 14 * o, -4, 30, 32), L=(62 + 14 * o, -4, 30, 32), lean=10); r.face('smile'); p.location = (1.5 + .25 * o, -12.7, 4.6 + .2 * o); rot(p, 0, -107 + 5 * o, 6); b.pose(L=(10, 45, 40), Rr=(10, 45, 40), side=osc(t, 1.4, 4), turn=-25); b.face('neutral' if t < .5 else ('happy' if t < 1.1 else 'laugh')); q.scale = (.8, .8, .8 + .06 * o)
        for i, c in enumerate(g): c.idle(t, i); c.face('wow')
        cam(u, t)
    return f
@shot(37)
def _(D):
    r, b, p, g = baker_set(D, 0); r.at(-3.6, -8, 1.5, 12); [setattr(o, 'location', (-3.6, -8, 0)) for o in bpy.data.objects if o.type == 'MESH' and abs(o.location.x - 2.7) < .01 and abs(o.location.y + 8.8) < .01]; b.at(1, -11, 0, -4); rot(p, 0, 90, 0); O(rbox(12, 6, 9, .05, oz=4.5), siding('#c9b0ea'), (-13, 2, 0)); [window(None, -13 + x, -1.1, 6.6, sh='#4fae9e') for x in (-3, 1, 4)]
    pf = Puff((1, -10, 4), .02, 90, 7, size=.2); cam = Cam((0, (1, -19.5, 4.4), (1, -11, 4), 42), (.19, (1, -19.5, 4.4), (1, -11, 4), 42), (.21, (-.4, -23.4, 4.2), (-.4, -10, 3.9), 42), (1, (-.4, -22, 4), (-.4, -10, 3.8), 42), shake=.02)
    def f(t, u):
        k = t > .55; b.pose(L=(35, 40 + (osc(t, 4, 10) if k else 0), 40), Rr=(35, 40, 40), legs=(0, 0, 55 + osc(t, 5.5, 35), 50 + osc(t, 5.5, 30)) if k else (0, 0, 0, 0), side=5 if k else 0, up=osc(t, 5.5, .05) if k else 0); b.face('o' if t < .45 else 'wow' if t < 1.05 else 'laugh'); swing(b.ring, t, 6 if k else 1, 5.5); r.pose(L=(60, 0, 45, 0), Rr=(60, 0, 45, 0)); r.face('smile' if t < .8 else 'laugh'); pf(t)
        for i, c in enumerate(g): c.idle(t, i); c.face('wow')
        cam(u, t, .1 * (t < .12))
    return f
@shot(38)
def _(D):
    plaza(stat=False); sky('day'); b = baker().at(1.9, -10, 0, -8); d = Dog('duck').at(-1.7, -11, 0, 30); g = [lumber('whale').at(-4.6, -3, 0, 10), teal('donut').at(-8, 0, 0, 10)]; pf = Puff((1, -10, 4), -.6, 40, 6); cam = Cam((0, (.2, -22, 2.6), (.4, -8, 5.2), 44), (1, (0, -21.4, 2.6), (.2, -8, 5), 44))
    def f(t, u):
        b.pose(L=(35, 45, 40), Rr=(75, 45, 40 + osc(t, 3, 15)), legs=(0, 0, 55 + osc(t, 6, 35), 50 + osc(t, 6, 30)), side=6, nod=8, turn=15); b.face('laugh'); d.sit(t, kick=True, turn=-15); pf(t); [c.idle(t, i) for i, c in enumerate(g)]; [c.face('wow') for c in g]; cam(u, t)
    return f
def tx_board():
    im = Image.new('RGB', (900, 420), '#2f7a5a'); d = ImageDraw.Draw(im); d.rectangle([0, 0, 899, 419], outline='#b8803f', width=24); w = '#eef6ee'
    for x in (190, 710):
        for i in range(12): a = i * math.pi / 6; d.line([x + 92 * math.cos(a), 200 + 92 * math.sin(a), x + 112 * math.cos(a), 200 + 112 * math.sin(a)], fill=w, width=7)
        d.ellipse([x - 78, 122, x + 78, 278], outline=w, width=8); d.ellipse([x - 34, 170, x - 18, 192], fill=w); d.ellipse([x + 18, 170, x + 34, 192], fill=w); d.arc([x - 42, 180, x + 42, 246], 20, 160, fill=w, width=8)
    d.line([330, 200, 570, 200], fill=w, width=9); d.line([360, 172, 330, 200, 360, 228], fill=w, width=9); d.line([540, 172, 570, 200, 540, 228], fill=w, width=9); return im
def school():
    ground(GR()); sky('day'); O(quad(260, 13, 'z', False), RD(), (0, -10.6, .02)); O(rbox(260, 7, .3, .05), TL(), (0, -.6, .05)); O(rbox(16, 8, 18, .05, oz=9), BR(), (3, 8, 0)); O(rbox(12, 2.4, 2, .1), M('#2f6fd0', .7), (3, 3, 10.6), (12, 0, 0)); O(rbox(9, .3, 4.4, .05), M('#b8803f'), (2, 3.6, 5.6)); O(quad(8.6, 4), T('board', tx_board), (2, 3.42, 5.6)); [O(cyl(.12, 10.4), M('#2a3040'), (x, 2, 0)) for x in (-2.8, 8.6)]; [pine(-9 - i * 3, 14 + i % 3 * 3, 1.5) for i in range(5)]; hills(100); house(-26, 16)
def box1(x, y): O(rbox(2.6, 2.2, 1, .05, oz=.5), M('#cba067'), (x, y, .2))
@shot(39)
def _(D):
    school(); box1(1, -1.4); t_ = teacher().at(1, -1.4, 1.2, 60); q = itch((0, .85, 1.1), .62, p=t_.hip); b = baker().at(-3, -1.8, .2, 70); p = tool('pin', b.hand['L']); rot(p, 70, 0, 0); k1, k2 = kid().at(5.4, -.6, .2, -20), pigtails('star').at(7.6, .4, .2, -20); cam = Cam((0, (0, -13.5, 4.6), (.2, 0, 4.4), 44), (1, (.2, -12.6, 4.6), (.4, 0, 4.4), 43))
    def f(t, u):
        o = osc(t, 3, 12); b.pose(L=(80 + o, -2, 25, 5), Rr=(80 + o, -2, 25, 5), lean=8); b.face('laugh'); t_.pose(L=(60, 40, 30), Rr=(60, 40, 30), side=osc(t, 1.5, 4), turn=-30); t_.face('worried' if t < .45 else 'happy'); k1.idle(t); k2.idle(t, 2); k1.face('o'); k2.face('o'); cam(u, t)
    return f
@shot(40)
def _(D):
    school(); box1(1, -1.4); t_ = teacher().at(1, -1.4, 1.2, 0); b = baker().at(-3.4, -1.8, .2, 60); p = tool('pin', b.hand['L']); k1, k2 = kid().at(5.4, -.6, .2, -20), pigtails('star').at(7.6, .4, .2, -20); pf = Puff((1, -1, 4.6), .03, 80, 7, size=.2); cam = Cam((0, (0, -13.6, 4.6), (.2, 0, 4.4), 44), (1, (0, -13, 4.6), (.2, 0, 4.4), 44))
    def f(t, u): k = t > .35; t_.pose(L=(110, 50, 30 + osc(t, 4, 14)), Rr=(110, 50, 30), legs=(0, 0, 55 + osc(t, 5.5, 35), 50 + osc(t, 5.5, 30)) if k else (0, 0, 0, 0), side=5 * k); t_.face('wow' if t < .5 else 'laugh'); b.pose(L=(110, 20, 60), Rr=(60, 20, 40)); b.face('happy'); pf(t, .3); k1.idle(t); k1.face('laugh'); k2.idle(t, 2); k2.face('laugh'); cam(u, t, .06 * (t < .12))
    return f
def mailb(x, y):
    m = M('#3f7fd8', .4); O(rbox(2.4, 2, 3.4, .1, oz=1.7), m, (x, y, .6)); O(rbox(2.4, 2, 1.4, .68, 5), m, (x, y, 4)); O(rbox(1.4, .1, .9, .04), M('#ffffff'), (x, y - 1.03, 2.2)); O(tube([(x - .65, y - 1.1, 2.6), (x, y - 1.1, 2.15), (x + .65, y - 1.1, 2.6)], .04, 6), m); O(rbox(1.5, .1, .25, .04), M('#1f3c78'), (x, y - 1.03, 3.7)); [O(rbox(.25, .25, .6, .03, oz=.3), m, (x + a, y + b, .1)) for a in (-.9, .9) for b in (-.7, .7)]
def paper(p, loc, rt=(0, 0, 0)): return O(rbox(1.0, .7, .04, .01, 1), M('#ffffff', .8), loc, rt, p=p)
def corner():
    ground(GR()); sky('day'); O(quad(260, 13, 'z', False), RD(), (0, -10.6, .02)); O(rbox(260, 7, .3, .05), TL(), (0, -.6, .05)); O(rbox(16, 8, 20, .05, oz=10), BR(), (11.4, 7, 0)); O(cyl(.16, 14), M('#2a3040'), (3.8, 2, 0)); mailb(-4.4, -.4); [pine(-9 + i * 2.6, 16 + i % 3 * 3, 1.5) for i in range(5)]; hills(100); house(-20, 22, c='#f1dc9f', roof='#7a4a34')
@shot(41)
def _(D):
    corner(); p = postman().at(-.6, -2, .2, -40); q = itch((.6, .8, 1.55), .48, p=p.hip); w = teacher().at(2.7, -.6, .2, -62); ru = tool('ruler', w.hand['R']); rot(ru, 100, 0, 0); L = [paper(p.hand['R'], (0, -.4, -.3 + i * .06), (90, 0, 0)) for i in range(6)]; cam = Cam((0, (-.8, -13.6, 4.8), (0, 0, 4.3), 42), (1, (-.8, -13, 4.8), (0, 0, 4.3), 42))
    def f(t, u): p.pose(Rr=(80, 30, 20 + osc(t, 3, 10), -20), L=(60, 30, 40), turn=K(t, [(0, 25), (.5, -10)])); p.face('worried' if t < .5 else 'happy'); w.pose(Rr=(88 + osc(t, 4, 12), 0, 15, 0), L=(60, 30, 40), lean=6); w.face('smile'); cam(u, t)
    return f
@shot(42)
def _(D):
    corner(); p = postman().at(0, -2, .2, 0); w = teacher().at(4, .4, .2, -30); L = [paper(None, (0, 0, 0)) for i in range(26)]; r = random.Random(3); V = [(r.gauss(0, 2.6), r.gauss(-.5, 1), r.uniform(8, 13), r.uniform(-400, 400)) for _ in L]; pf = Puff((0, -1, 4), .06, 60, 6.5, size=.2); cam = Cam((0, (-.4, -14, 4.4), (0, 0, 4.7), 42), (1, (-.4, -14.4, 4.2), (0, 0, 5), 43))
    def f(t, u):
        k = t > .3; p.pose(L=(75, -2, 40, 20) if not k else (150, 30, 10), Rr=(75, -2, 40, 20) if not k else (150, 30, 10), legs=(0, 0, 55 + osc(t, 6, 35), 50 + osc(t, 6, 30)) if k else (0, 0, 0, 0), side=5 * k); p.face('o' if t < .3 else 'laugh'); w.pose(); w.face('laugh'); pf(t, .3); a = max(0, t - .3)
        for i, o in enumerate(L): o.location = (V[i][0] * a, -4.1 + V[i][1] * a, 2.5 + i * .05 + V[i][2] * a - 9 * a * a); rot(o, V[i][3] * a, V[i][3] * a * .7, i * 3)
        cam(u, t, .05 * (.06 < t < .16))
    return f
@shot(43)
def _(D):
    plaza(rings=(D == 'a')) if D == 'a' else plaza(False); sky('day'); nofount(); r = random.Random(4); g = [granny(None).at(-2.6, 3.2, 0, 180), grandpa(None).at(2.6, 3.2, 0, 180)] + crowd([(-8, 15, 30), (8, 15, -30), (-11, 10, 50), (11, 10, -50), (-10, 18, 20), (10, 18, -20)], False); F = [ring(['donut', 'melon', 'whale', 'flam', 'star', 'duck', 'plain'][i % 7]) for i in range(26)]; V = [((-1) ** i * r.uniform(2.6, 11), r.uniform(7, 20), r.uniform(-1.5, 1.5) , r.uniform(11, 26), r.uniform(-200, 200)) for i in range(len(F))]
    cam = Cam((0, (0, -9.5, 9.4), (0, 14, 4), 44), (1, (0, -9.5, 8.6), (0, 14, 5), 46)) if D == 'a' else Cam((0, (0, -11, 6), (0, 14, 6), 46), (1, (0, -12, 5), (0, 14, 16), 50))
    def f(t, u):
        tt = t if D == 'a' else t + .3
        for i, c in enumerate(g): c.pose(**YELL) if tt > .3 else c.pose(L=(80, 20, 20), Rr=(80, 20, 20)); c.face('wow' if i % 2 else 'laugh'); c.root.location.z = abs(osc(tt, 2, .5, i))
        if D != 'a': g[0].at(-1.35, 3.6, 0, 70); g[1].at(1.35, 3.6, 0, -70); [c.pose(L=(85, 5, 20, 10), Rr=(85, 5, 20, 10)) for c in g[:2]]; [c.face('bliss') for c in g[:2]]
        for i, o in enumerate(F): v = V[i]; o.location = (v[0], v[1], 2.4 + v[2] + v[3] * tt - 5 * tt * tt); rot(o, v[4] * tt, v[4] * .6 * tt, i * 40)
        cam(u, t)
    return f
def ronda(n=24, rad=7.4, gap=26, a0=-62, funcs=None):
    """el pueblo en ronda, cada uno mirando la espalda del siguiente"""
    fs = funcs or ([straw, mom, granny, grandpa, red, seven, pink, lumber, lady, teal, blonde, gent, madam, argyle, baldy, kid, pigtails, lumber, lady, teal, blonde, baker, teacher, postman]); L = []
    for i in range(n): a = a0 + gap / 2 + (360 - gap) * i / (n - 1); c = fs[i % len(fs)](ring=None); c.at(rad * math.cos(R(a)), rad * math.sin(R(a)), .1, a); c.ang = a; L.append(c)
    return L
def ronda_pose(L, t, walk=True, da=0, rad=7.4):
    for i, c in enumerate(L):
        a = c.ang + da; c.at(rad * math.cos(R(a)), rad * math.sin(R(a)), .1, a + 180); o = osc(t, 3, 13, i); w = osc(t, 2, 20, i) if walk else 0; c.pose(L=(82 + o, -4, 18, 0), Rr=(82 - o, -4, 18, 0), legs=(w, max(0, -w), -w, max(0, w)), lean=5); c.face(['happy', 'laugh', 'smile'][i % 3])
@shot(44)
def _(D):
    plaza(False, st=(0, 17)); sky('day'); L = ronda(26, gap=14); q = itch(s=1.6, big=0); pf = Puff((5.5, 5, 4), .85, 80, 8, size=.34); m = ring('melon', (0, 0, 30), (90, 0, 0)); cam = Cam((0, (0, -4, 40), (0, 1.5, 0), 44), (1, (0, -4, 43), (0, 1.5, 0), 44), shake=0)
    def f(t, u): ronda_pose(L, t, True, t * 9); q.location = (5.4, 5, 5); q.hide_render = t > .85 or t < .25; pf(t); k = t / .3; m.location = (lerp(0, -9, k), 0, lerp(35, 24, k)); rot(m, 20, 30 * k, 0); hide(m, t > .3); cam(u, t)
    return f
@shot(45)
def _(D):
    plaza(False, st=(0, 13)); sky('day'); g = [mom(None), red(), grandpa(None), granny(None), straw(None), lumber(None)]; du = tool('duster', g[3].hand['L']); rot(du, 100, 0, 0); bf = tool('pfork', g[2].hand['L'], .7); rot(bf, 100, 0, 0); q = itch(s=.5); pf = Puff((0, -11.4, 3.6), .95, 60, 6, size=.2); cam = Cam((0, (-1.2, -21.6, 3.2), (-1.2, -9, 3.6), 42), (.5, (1.6, -21, 3.2), (1.6, -9, 3.7), 42), (1, (3.6, -21, 3.2), (3.6, -9, 3.9), 42))
    def f(t, u):
        for i, c in enumerate(g): c.at(-3.6 + i * 2.9 + 0 * t, -11.4 + abs(i - 2) * .15, .1, -90); o = osc(t, 3, 14, i); w = osc(t, 2, 24, i); c.pose(L=(82 + o, 0, 18), Rr=(82 - o, 0, 18), legs=(w, max(0, -w), -w, max(0, w)), lean=5, turn=20 if i == 1 else 0); c.face(['happy', 'smile', 'laugh', 'bliss', 'happy', 'laugh'][i])
        q.location = (3.3, -11.4, 3.6); q.hide_render = t > .95; pf.s if 0 else None; pf(t); cam(u, t)
    pf.o = Vector((3.3, -11.4, 3.8)); return f
@shot(46)
def _(D):
    plaza(False, st=(0, 13)); sky('day'); street_bits(); L = ronda(24, gap=60, a0=66); br = tool('broom', L[0].hand['L'], .7); cam = Cam((0, (8, 16.5, 9.4), (-.6, -5, 1.6), 46), (1, (7.6, 15.6, 9), (-.4, -5, 1.6), 45)); pf = Puff((0, -6, 3), -.8, 50, 6)
    def f(t, u): ronda_pose(L, t, t < .5); L[-1].pose(L=(82, 0, 18), Rr=(82, 0, 18)); L[-1].face('worried'); L[0].pose(L=(60, 20, 30), Rr=(-30, 20, 60), turn=osc(t, 1, 40)); L[0].face('wow'); pf(t); cam(u, t)
    return f
def street_bits():
    cs = ['#f1dc9f', '#8ed06f', '#9cc8ea', '#c9b0ea', '#f3b8a8']; O(quad(10, 90, 'z', False), RD(), (0, -78, .05)); [O(quad(.3, 2.6, 'z'), M('#eef0f0'), (0, -38 - i * 6, .07)) for i in range(12)]
    for s in (-1, 1): [house(s * 15, -42 - i * 14, 11, 9, 8, cs[(i + (s > 0) * 2) % 5], '#4a5a7a', s * -90) for i in range(4)]; [lamp(s * 6.4, -38 - i * 9, s * -90) for i in range(6)]
@shot(47)
def _(D):
    plaza(False, st=(0, 13)); sky('day'); L = ronda(24, gap=56, a0=-62); br = tool('broom', L[-1].hand['L'], .7); rot(br, 120, 0, 0); pf = Puff((3, -6, 3), -.9, 40, 6); cam = Cam((0, (3.2, -6.4, 25), (3.4, -5, 0), 40), (1, (3.6, -7, 22), (3.8, -5.4, 0), 40), shake=0)
    def f(t, u): ronda_pose(L, t, False); L[-1].pose(L=(82 + osc(t, 3, 20), 0, 10), Rr=(60, 20, 20)); L[0].pose(turn=osc(t, 1.2, 45), Rr=(-40, 20, 70)); pf(t); cam(u, t)
    return f
# ---------- balcón ----------
MY = 21.4
def bal(kind='day', horses=True, m_ring='car', **k):
    ground(GR()) if 0 else plaza(False, st=(0, 10), stat=False); sky(kind); m = mayor(m_ring, **k).at(0, MY + .3, BZ + .02) if m_ring else mayor(None, **k).at(0, MY + 1.2, BZ + .02); return m
@shot(48)
def _(D):
    m = bal(); dn = ring('donut', (-2, 19.0, 12)); cam = Cam((0, (0, 6.2, BZ + 4.2), (0, 23, BZ + 4.8), 46), (.62, (0, 9, BZ + 4.2), (0, 23, BZ + 4.6), 45), (1, (0, 7.4, BZ + 2.6), (0, 23, BZ + 4), 48))
    def f(t, u):
        s = int(t * 7) % 2; m.pose(L=(60, 55, 30 + osc(t, 3, 14)), Rr=(110 + osc(t, 3, 25), 20, 30), lean=6 + osc(t, 3, 4)); m.face('angry' if s else 'worried' if 0 else 'angry'); rot(m.hat, osc(t, 3, 3), osc(t, 2, 4)); k = K(t, [(1.55, 0), (1.85, 1)]); dn.location = (-1.7, 14.6 if 0 else 15.2, lerp(BZ + 12, BZ + .6, k) + (abs(osc(t - 1.85, 2, .5)) * math.exp(-4 * (t - 1.85)) if t > 1.85 else 0)); rot(dn, 78, 0, 20 + 30 * k); hide(dn, t < 1.5); cam(u, t, .02)
    return f
@shot(49)
def _(D):
    m = bal(); g = [teacher(None).at(-3.6, 5, 0, 180), straw(None, hat=None).at(-1, 4.4, 0, 180), postman(None).at(2, 4.8, 0, 180), pink(None).at(4.8, 5.2, 0, 180), baker(None).at(-6.2, 6, 0, 180)]; tl = [tool('pin', g[0].hand['R']), tool('spoon', g[1].hand['L'], .8), tool('ruler', g[1].hand['R'], .8), tool('broom', g[2].hand['R'], .8), tool('rake', g[3].hand['L'], .8)]
    for x in (1.7, 3.1, 4.4): O(cyl(.4, .7, .5), M('#5fa8d8'), (x, 19.6 + abs(x) * .5, BZ + 1.8)); O(ball(.55), leaf(), (x, 19.6 + abs(x) * .5, BZ + 2.8))
    cam = Cam((0, (0, -7.6, 7.6), (0, 22, BZ + 2.4), 44), (1, (0, -5.8, 7.6), (0, 22, BZ + 2.8), 43))
    def f(t, u):
        for i, c in enumerate(g): c.pose(L=(150, 5, 10), Rr=(150 + osc(t, 1.5, 6, i), 5, 10), nod=-10)
        [rot(o, 170, 0, 0) for o in tl]; m.pose(L=(60, 40, 40), Rr=(60, 40, 40)); m.face('angry'); rot(m.hat, 0, osc(t, 1.5, 3)); cam(u, t)
    return f
@shot(50)
def _(D):
    m = bal()
    for a in (250, 268, 286, 304): O(cyl(.4, .7, .5), M('#5fa8d8'), (6.1 * math.cos(R(a)), 26 + 5.6 * math.sin(R(a)), BZ + 1.8)); O(ball(.6), leaf(), (6.1 * math.cos(R(a)), 26 + 5.6 * math.sin(R(a)), BZ + 2.9))
    cam = Cam((0, (-7, 10, BZ + 9.5), (0, 22, BZ + 4), 46), (1, (-3, 8.6, BZ + 9), (0, 22, BZ + 3.8), 46))
    def f(t, u): m.pose(L=(K(t, [(0, 80), (.5, 45)]), 40, 60), Rr=(K(t, [(0, 80), (.5, 45)]), 40, 60), turn=K(t, [(.4, -20), (1, 25)])); m.face('worried' if t < .5 else 'sad' if t > 1 else 'neutral'); rot(m.ring, 0, 0, t * 26); rot(m.hat, 0, 4 + osc(t, 1.4, 3)); cam(u, t)
    return f
@shot(51)
def _(D):
    m = bal(); cam = Cam((0, (0, 9.6, BZ + 5.2), (0, 22, BZ + 5.6), 44), (1, (0, 10.4, BZ + 5.2), (0, 22, BZ + 5.6), 44))
    def f(t, u):
        a = K(t, [(.35, 0), (.55, 18), (.75, -14), (.95, 16), (1.15, -8), (1.35, 6), (1.6, -4), (1.9, 0)]); rot(m.hat, 0, a); m.hat.location.z = 1.12 + abs(a) * .012; hb = t > .7; h = 158 if hb else 40; m.pose(L=(h, 14 if hb else 30, 40 if hb else 45, 5), Rr=(h if t > 1.1 else 40, 14 if t > 1.1 else 30, 40, 5)); m.face('neutral' if t < .5 else 'worried' if t < 1.3 else 'pain' if t < 1.7 else 'worried'); cam(u, t)
    return f
@shot(52)
def _(D):
    plaza(False, st=(0, 13), stat=False); sky('day'); street_bits(); r = red().at(1.4, 9, .1, 180); fk = tool('pfork', r.hand['R'], 1.1); rot(fk, 180, 0, 0); p = postman(None).at(5, 5.6, .1, 170); b = baker(None).at(7.6, 1.2, .1, 160); g = [c(None).at(x, y, .1, 180) for c, x, y in ((granny, 4, -7), (straw, 1, -9.4), (lumber, -2, -9.8), (teal, -5, -9), (mom, 7.5, -4.5), (lady, -8, -7))]; pf = Puff((0, 0, 3), -.9, 50, 7); cam = Cam((0, (1.4, 19.4, 6.4), (2, 2, 3.0), 46), (1, (1.4, 18.4, 6.2), (2, 2, 3.2), 46))
    def f(t, u):
        r.pose(Rr=(K(t, [(0, 20), (.25, 70)]), 42, 40), L=(20, 45, 20 + osc(t, 1.5, 10)), nod=-12); r.face('talk' if t < .85 and int(t * 7) % 2 == 0 else 'neutral'); p.idle(t); p.face('neutral'); b.idle(t, 1); [c.idle(t, i) for i, c in enumerate(g)]; pf(t); cam(u, t)
    return f
@shot(53)
def _(D):
    m = bal(); cam = Cam((0, (0, 12, BZ + 4.8), (0, 22, BZ + 4.9), 42), (1, (0, 13, BZ + 4.7), (0, 22, BZ + 4.6), 42))
    def f(t, u): m.pose(L=(40, 30, 45), Rr=(K(t, [(0, 80), (.6, 40)]), 35, 50), nod=K(t, [(.7, 0), (1.05, 10)]), turn=K(t, [(.8, 0), (1.1, 18)]), roll=K(t, [(.5, 0), (.8, 5)])); m.face('talk' if t < .45 else 'worried' if t < .65 else ('talk' if t < .9 else 'sad')); cam(u, t)
    return f
@shot(54)
def _(D):
    dining(1987, 0); m = mayor_table(hat=False); h = E((1.1, 3.6, 7.5), (0, 14, 0)); HATS['top'](h, 1.5); s = tool('spoon', m.hand['R'], .32); rot(s, 60, 0, 0); q = itch(s=.3); glow(); cam = Cam((0, (0, -8.4, 5.8), (.2, 2, 5.2), 44), (1, (0, -7.8, 5.7), (.2, 2, 5.1), 44))
    def f(t, u):
        sc = .2 < t < .62; m.pose(L=(150, 0, 75 + (osc(t, 5, 14) if sc else 0), 22) if t > .15 else (55, 5, 60, 20), Rr=(55, 10, 55, 25), legs=(90, 90, 90, 90), roll=6 if sc else 0); m.face('worried' if t < .25 else 'happy' if t > .6 else 'pain'); upd(); p = tuple(m.head.matrix_world @ Vector((0, 0, 1.7))); q.location = p if t < .55 else hop(t, p, (-2.4, -2, 3.4), .55, .85, 1.2); cam(u, t)
    return f
def glow(): world('night', '#ffeedd', .4); bpy.context.scene['expo'] = .1; light('AREA', (3, -6, 9.5), 420, '#ffeed8', 3, look=(0, 2, 3)); light('AREA', (-5, 1, 9.6), 200, '#fff2e2', 3, look=(0, 0, 3))
@shot(55)
def _(D):
    dining(1987, 0, 22); m = mayor_table(hat=False); h = E((1.1, 3.6, 7.5), (0, 14, 0)); HATS['top'](h, 1.5); q = itch(s=.4); glow(); light('AREA', (0, -14, 9.6), 500, '#ffd9a8', 4); O(cyl(.05, 1.6), M('#17171a'), (0, 1, 8.8)); O(rbox(.9, .9, 1.2, .1), M('#fff0c8', emit=2), (0, 1, 8.4)); cam = Cam((0, (0, -19.5, 4.6), (0, 2, 5), 44), (1, (0, -18.5, 4.6), (0, 2, 5), 43))
    def f(t, u): k = K(t, [(0, 0), (.7, 1)]) if t < .7 else 1 - K(t, [(.75, 0), (1.33, 1)]); y = lerp(1, -14, k); q.location = (lerp(-1.2, 0, k), y, 3.5 + abs(math.sin(k * 7)) * (1.3 if t < .7 else 2)); s = lerp(.35, .75, min(1, t / D)); q.scale = (s * 1.4,) * 3; rot(q, t * 420 * (1 if t < .7 else -1)); m.pose(L=(50, 5, 60, 20), Rr=(50, 5, 60, 20), legs=(90, 90, 90, 90)); m.face('smile' if t < .4 else 'worried' if t < .9 else 'wow'); cam(u, t)
    return f
@shot(56)
def _(D):
    dining(1987, 0); m = mayor_table(hat=False); h = E(); HATS['top'](h, 1.5); s = tool('spoon', m.hand['R'], .32); q = itch(s=.6); glow(); cam = Cam((0, (.2, -7, 5.6), (0, 2, 5.3), 44), (1, (.2, -6.4, 5.5), (0, 2, 5.4), 44))
    def f(t, u):
        L = .4; on = t > .62; m.pose(L=(155 if .5 < t < 1.3 else 60, 5, 45, 8), Rr=(55, 15, 60, 15), legs=(90, 90, 90, 90), turn=K(t, [(0, -25), (.3, 0)]), up=-.12 * math.exp(-6 * abs(t - .7))); m.face('worried' if t < .5 else 'pain' if t < .8 else 'neutral' if t < 1.1 else 'smile'); upd(); top = m.head.matrix_world @ Vector((0, 0, 1.75)); q.location = hop(t, (-2.6, -1.5, 5.6), tuple(top), 0, L, 1.2); q.scale = (.62, .62, .62 if not on else .42); a = (1.1, 3.6, 7.5); b = tuple(m.head.matrix_world @ Vector((0, 0, 1.0))); h.location = a if t < .5 else hop(t, a, b, .5, .68, .5); rot(h, 0, 14 if t < .55 else osc(t, 3, 4 * math.exp(-3 * (t - .6)))); cam(u, t)
    return f
@shot(57)
def _(D):
    yr, k = {'a': (1987, 0), 'b': (2014, 1), 'c': (2027, 2)}[D]; townwindow(yr, k); m = mayor(None, hat=False).at(0, 2.4, .55); HATS['top'](m.head, {'a': 1.6, 'b': 2.1, 'c': 2.8}[D]); m.pose(L=(60, 0, 60, 30), Rr=(70, 0, 80, 25), legs=(90, 90, 90, 90), nod=8); cam = Cam((0, (0, -30.5, 11), (0, -6, 5), 38), (1, (0, -29, 10.9), (0, -6, 5), 38)); r = random.Random(2)
    if D == 'a': [O(ball(.42), M('#eef4ff', .9), (-3.4 + i * .52, -13.5, .55), s=(1, 1, .7)) for i in range(14)]
    if D == 'b': [O(rbox(.5, .35, .05, .02), M(r.choice(['#e08a3a', '#c9602a', '#e0b84a'])), (r.uniform(-3.4, 3.4), -13.4 + r.uniform(-.4, .4), .52), (0, 0, r.random() * 180)) for i in range(26)]
    fall = [O(ball(.1, 8) if D == 'a' else rbox(.3, .22, .03, .01, 1), M('#ffffff' if D == 'a' else '#e08a3a', emit=.4), (r.uniform(-7, 7), r.uniform(-20, -15), r.uniform(0, 14))) for i in range(40 if D != 'c' else 0)]; Z = [o.location.z for o in fall]
    def f(t, u):
        for i, o in enumerate(fall): o.location.z = (Z[i] - t * 5) % 14
        m.pose(L=(60, 0, 60, 30), Rr=(70 + osc(t, 1.4, 14), 0, 80, 25), legs=(90, 90, 90, 90), nod=8 + osc(t, 1.4, 5)); m.face('sad'); cam(u, t)
    return f
def winframe(y, z0, w=9):
    f = M('#f6f5f0', .5)
    for x in (-w / 2, -w / 6, w / 6, w / 2): O(rbox(.24, .3, 14, .04), f, (x, y, z0 + 6))
    for z in (0, 5, 10): O(rbox(w, .34, .26, .04), f, (0, y, z0 + z))
@shot(58)
def _(D):
    plaza(False, st=(0, 2), stat=True); sky('day', rotz=0); bpy.data.objects
    Z = 15; O(quad(12, 9, 'z', False), T('ck', checker('#e8ecf2', '#3f6494', 'a')[1], 4, .15), (0, 24, Z)); O(rbox(12, .5, 1.4, .06), W(), (0, 19.4, Z + .7)); f = M('#f6f5f0', .5)
    for x in (-3.2, -.3, 2.6): O(rbox(.2, .3, 12, .04, oz=6), f, (x, 19.4, Z + 1))
    for z in (4.4, 8.4): O(rbox(12, .3, .2, .04), f, (0, 19.4, Z + z))
    for o in list(bpy.data.objects):     # el ayuntamiento taparía la vista
        if o.parent is None and o.type == 'EMPTY' and abs(o.location.y - 26) < .01 and abs(o.location.x) < .01: hide(o)
    g = crowd([(-4, 6, 0), (-1.6, 7.6, 0), (-6.4, 3, 20), (3.6, 7, 0), (6, 4, -20), (-3.4, 10, 0), (1.4, 10.6, 0), (-7.6, 7.4, 0), (5, 10, 0), (8, 8, 0)]); [setattr(c.root.location, 'y', c.root.location.y - 4) for c in g]; m = mayor(None).at(2.3, 21.8, Z, 0); cam = Cam((0, (0, 27.6, Z + 15), (0, 17, Z + .6), 50), (1, (0, 27, Z + 14.6), (0, 16.6, Z + .6), 50)); T0 = [.25 + i * .1 for i in range(10)]
    def f(t, u):
        m.pose(Rr=(K(t, [(0, 60), (.3, 95), (.6, 60)]), 15, 25), L=(20, 15, 40), nod=8)
        for i, c in enumerate(g): k = min(1, max(0, (t - T0[i]) / .3)); c.ring.location.z = 2.3 + 14 * (1 - k); hide(c.ring, k <= 0); c.pose(L=(160 - 120 * k, 22, 30), Rr=(160 - 120 * k, 22, 30)); c.face('smile'); c.root.rotation_euler.z = R(180 + i * 13)
        cam(u, t)
    return f
@shot(59)
def _(D):
    dining(2027, 2); glow(); light('AREA', (0, -13, 7), 220, '#eaf2ff', 6, look=(0, 0, 4)); m = mayor(None).at(0, -9.5, 0, 0); gl = tool('glass', m.hand['R']); f = M('#f6f5f0', .5); O(rbox(9, .3, .5, .04), f, (0, -12.4, 2.4)); [O(rbox(.24, .3, 12, .04), f, (x, -12.4, 5)) for x in (-3, 3)]; [O(rbox(.1, 3, 5, .02), M('#a9cdea', emit=.7), (s * 6.8, -4, 6)) for s in (-1, 1)]; world('day', '#dfe9f6', .5)
    cam = Cam((0, (0, -18.6, 5.2), (0, -9, 5.4), 42), (1, (0, -17.6, 5.2), (0, -9, 5.4), 42))
    def f(t, u): m.pose(Rr=(K(t, [(.2, 45), (.4, 105), (.7, 105), (.9, 60)]), 20, 60, 5), L=(20, 20, 40), nod=K(t, [(.6, 0), (.85, 8)])); m.face('neutral' if t < .3 else 'sad' if t < .7 else 'smile'); cam(u, t)
    return f
# ---------- final: hora dorada ----------
BALL = 5.4
def mball(m, big=2): return itch(s=BALL, big=big)
def ballz(m): return Vector((0, MY + 1.2, BZ + 5.42 + BALL * .945))
def fin(hat=False): light('AREA', (0, 5, BZ + 3), 1500, '#ffe2b8', 7, look=(0, 23, BZ + 3)); m = bal('gold', m_ring=None, hat=hat); q = itch(tuple(ballz(m)), BALL, 2); return m, q
def bdonut(): return ring('donut', (-1.4, 19.2, BZ + .9), (80, 0, 12), .95)
@shot(60)
def _(D):
    m = bal('gold'); bdonut().location = (-.6, 18.9, BZ + .6); r = red().at(-5, 23.6, BZ, 25); q = itch(s=.7); cam = Cam((0, (-1, 9.4, BZ + 5), (-.8, 23, BZ + 4.6), 48), (.6, (-1, 10, BZ + 5), (-.8, 23, BZ + 4.8), 47), (1, (0, 11, BZ + 5), (0, 23, BZ + 5.2), 45))
    def f(t, u): k = K(t, [(.4, 0), (.95, 1)]); up = 60 + 100 * min(1, t / .4); m.pose(L=(up, 14, 25, 5), Rr=(up, 14, 25, 5), nod=0); m.hat.location.z = 1.12 + k * .75; rot(m.hat, 0, osc(t, 3, 3)); m.face('pain' if t < .55 else 'worried' if t < .8 else 'wow'); upd(); q.location = m.head.matrix_world @ Vector((0, 0, 1.2)); q.hide_render = k < .1; q.scale = (.85, .85, .5 + .4 * k); r.at(-5 + K(t, [(0, -1), (.35, 0)]), 23.6, BZ, 35); r.idle(t); r.face('smile'); cam(u, t)
    return f
@shot(61)
def _(D):
    m = bal('gold'); q = itch(s=1, big=2); bdonut(); r = red().at(-4.4, 21.6, BZ, 25); cam = Cam((0, (0, 11, BZ + 5.2), (0, 23, BZ + 5.4), 46), (.25, (0, 9.6, BZ + 5.2), (0, 23, BZ + 6), 48), (.6, (0, 2.6, BZ + 5), (0, 23, BZ + 7.4), 48), (1, (0, .6, BZ + 4.8), (0, 23, BZ + 7.6), 48)); H = E(); 
    def f(t, u):
        k = K(t, [(.12, 0), (.42, 1.08), (.52, .94), (.65, 1)]); s = max(.8, BALL * k); m.pose(L=(165 if t < .3 else 70, 20 if t < .3 else 60, 15), Rr=(165 if t < .3 else 70, 20 if t < .3 else 60, 15), up=-.15 * (t > .2)); m.face('wow' if t < .6 else 'worried'); q.scale = (s,) * 3; q.location = (0, MY + .3, BZ + 5.35 + s * .945); m.hat.location.z = 1.9 + max(0, t - .1) * 60; hide(m.hat, t > .35); r.pose(L=(150, 0, 90, 30), Rr=(150, 0, 90, 30), lean=-8) if t > .15 else r.pose(); r.face('wow'); m.ring.location.z = 2.3; cam(u, t, .12 * (.12 < t < .5))
    return f
@shot(62)
def _(D):
    m, q = fin(); q.data = kit.fuzz_mesh(5000, .1, .022); nofount(); bdonut(); red().at(-4.4, 22.6, BZ, 25).pose(L=(150, 0, 90, 30), Rr=(150, 0, 90, 30)); g = [baldy(None), kid(None), grandpa(None), pink(None), seven(None), lumber(None), blonde(None)]; [c.at(x, y, 0, 180) for c, (x, y) in zip(g, ((-7, 4), (-3.4, 3), (3.8, 3.4), (7.4, 4.4), (-9.6, 7), (9.8, 7), (.6, 7.5)))]; m.at(0, MY + 1.2, BZ); m.pose(L=(70, 60, 10), Rr=(70, 60, 10)); ca = ring('car'); cam = Cam((0, (0, -13, 5), (0, 22, BZ + 4.6), 46), (1, (0, -14, 4.4), (0, 22, BZ + 4.8), 46))
    def f(t, u):
        ca.location = (2 + 11 * t, 21 - 14 * t, BZ + 12 + 6 * t - 24 * t * t); rot(ca, t * 90, 25, t * 120); hide(ca, ca.location.z < 0)
        for i, c in enumerate(g): c.pose(lean=-6 - 6 * min(1, t * 3), nod=-14, L=(150, 0, 90, 30) if i % 3 == 0 and t > .2 else (10, 10, 10)); 
        q.scale = (BALL * (1 + osc(t, 3, .02)),) * 3; cam(u, t)
    return f
@shot(63)
def _(D):
    m, q = fin(); r = red().at(-3.6, 22, BZ, 35); fk = tool('lfork', r.hand['L'], 1.15); cam = Cam((0, (-1.6, 10.6, BZ + 3.6), (-1.4, 23, BZ + 5), 46), (.55, (-1.4, 10, BZ + 3.6), (-1.2, 23, BZ + 5), 47), (1, (-.6, 3.6, BZ + 2.6), (-.6, 23, BZ + 4.6), 48))
    def f(t, u): o = osc(t, 3, 10); r.pose(L=(158 + o, 0, 10, 0), Rr=(30, 30, 40), up=abs(osc(t, 3, .5)), nod=-14); rot(fk, 180, 0, 0); r.face('worried' if t < .6 else 'pain'); m.pose(L=(15, 30, 20), Rr=(15, 30, 20), turn=-40); m.face('smile' if t < .4 else 'sad'); cam(u, t)
    return f
def scrub(c, t, i, tl=None):
    o = osc(t, 2.6, 12, i); c.pose(L=(140 + o, 0, 15, 8), Rr=(140 + o, 0, 15, 8), nod=-12, up=abs(o) * .006); c.face(['laugh', 'happy', 'smile'][i % 3])
def tower():
    """todo el pueblo rascando la bola gigante"""
    m, q = fin(); G = []
    def add(c, x, y, z, yaw, tl, s=1): c.at(x, y, z, yaw); T_ = tool(tl, c.hand['L'], s); rot(T_, 180, 0, 0); G.append(c); return c
    add(red(), -3.4, 22.0, BZ, 60, 'lfork'); add(mom(), 3.2, 22.4, BZ + 1.2, -60, 'fork', .9); add(baker(None), -5, 24, BZ, 90, 'pin'); add(grandpa(None), 5.2, 24.2, BZ, -90, 'rake'); add(granny(None), -2.2, 24.6, BZ, 60, 'duster'); add(teacher(None), 2.4, 24.8, BZ, -60, 'ruler')
    O(rbox(2, 2, 1.2, .05, oz=.6), M('#c98a4a'), (3.2, 22.4, BZ)); m.at(0, MY + 1.2, BZ)
    for i, x in enumerate((-12, -10, -8, 8, 10, 12)): add([madam, lumber, postman, gent, pink, lady][i](None), x, 26.6 + i % 2, 11.6, 90 if x < 0 else -90, ['rake', 'broom'][i % 2], 1.5)
    ladder((-9.4, 9, 0), (-6, 20.4, 17), '#b8764a'); ladder((9.4, 9, 0), (6, 20.4, 17), '#8fc4d8')
    add(seven(None), -5.6, 18.4, 15.4, 140, 'broom', .7); add(teal(None), -7.7, 13.8, 8, 160, 'rake', .9); add(blonde(None), 6.4, 17.6, 13.2, -140, 'rake', .8); add(straw(None), 8.2, 12.4, 5.6, -160, 'broom', .9)
    add(teal(None), -1.6, 30, BZ + 18.8, 20, 'rake', 1.2); add(lumber(None), 1.8, 30, BZ + 18.8, -20, 'broom', 1.2)
    B = [tuple(c.root.location) for c in G]; return m, q, G, B
def low():
    ring('car', (-4.4, 1, .6), (0, 0, 20)); g = [kid(None), pigtails(None), pink(None), argyle(None), lady(None), baldy(None), gent(None), kid(None)]; r = random.Random(1); [c.at(x, y, 0, 180 + r.uniform(-20, 20)) for c, (x, y) in zip(g, ((1.6, 4), (4, 2.6), (6.6, 4), (10, 1), (-9.6, 2), (-11.6, 6), (12, 5), (-1, 6.6)))]
    for o in list(bpy.data.objects):
        if o.parent is None and o.type == 'EMPTY' and abs(o.location.x) < .01 and abs(o.location.y) < .01: hide(o)
    return g
def wide(cam_):
    m, q, G, B = tower(); q.data = kit.fuzz_mesh(5000, .1, .022); g = low(); cam = cam_()
    def f(t, u):
        for i, c in enumerate(G): scrub(c, t, i)
        for i, c in enumerate(g): c.pose(L=(150 + osc(t, 3, 15, i), 15, 10), Rr=(150 - osc(t, 3, 15, i), 15, 10), up=abs(osc(t, 2.5, .25, i)))
        m.pose(turn=osc(t, .8, 15)); m.face('smile'); s = BALL * (1 + osc(t, 3, .012)); q.scale = (s, s, BALL * (1 - osc(t, 3, .012))); cam(u, t)
    return f
@shot(64)
def _(D): return wide(lambda: Cam((0, (0, -23, 13), (0, 24, 12.4), 48), (1, (0, -20.4, 13), (0, 24, 12.6), 48)))
@shot(65)
def _(D):
    m, q, G, B = tower(); cam = Cam((0, (-8.4, 7.8, BZ + 6), (-5.4, 24, BZ + 7.6), 46), (.4, (-3, 8.4, BZ + 5), (-1, 24, BZ + 7), 46), (1, (9, 8.2, BZ + 6), (5.4, 24, BZ + 7.6), 46))
    def f(t, u): [scrub(c, t, i) for i, c in enumerate(G)]; m.pose(); m.face('worried'); cam(u, t)
    return f
@shot(66)
def _(D):
    m, q, G, B = tower(); cam = Cam((0, (2.4, 13.8, BZ + 4.6), (2.9, 23, BZ + 5.2), 46), (.5, (2.2, 13.4, BZ + 4.4), (2.7, 23, BZ + 5), 46), (1, (1, 11, BZ + 3.8), (1.6, 23, BZ + 4.4), 46))
    def f(t, u): [scrub(c, t, i) for i, c in enumerate(G)]; G[1].face('neutral' if t < .6 else 'happy'); m.pose(turn=30 * min(1, t)); m.face('neutral' if t < .6 else 'wow'); cam(u, t)
    return f
@shot(67)
def _(D):
    m, q, G, B = tower(); cam = Cam((0, (0, 14.4, BZ + 4.3), (0, 23, BZ + 4.4), 42), (.28, (0, 14.2, BZ + 4.3), (0, 23, BZ + 4.4), 42), (.38, (1.2, 11.6, BZ + 4), (1.6, 23, BZ + 4.4), 44), (.56, (1.2, 11.4, BZ + 4), (1.6, 23, BZ + 4.4), 44), (.66, (-1.4, 12, BZ + 4), (-1.6, 23, BZ + 4.4), 44), (1, (-1.4, 11.8, BZ + 4), (-1.6, 23, BZ + 4.4), 44))
    def f(t, u): [scrub(c, t, i) for i, c in enumerate(G)]; G[0].face('smile'); a = K(t, [(.2, 0), (.6, 48), (1.05, 48), (1.35, -48)]); m.pose(turn=a, twist=a * .25); m.face('worried' if t < .6 else 'neutral' if t < 1.2 else 'wow'); cam(u, t)
    return f
@shot(68)
def _(D): return wide(lambda: Cam((0, (0, -20, 13), (0, 24, 12.4), 48), (.45, (0, -18.6, 13), (0, 24, 12.4), 48), (1, (0, 3.4, BZ + 3), (0, 24, BZ + 4.6), 48)))
@shot(69)
def _(D):
    m, q, G, B = tower(); cam = Cam((0, (0, 8, BZ + 3.6), (0, 23, BZ + 4.2), 45), (1, (0, 9.4, BZ + 3.6), (0, 23, BZ + 4.2), 45))
    def f(t, u): [scrub(c, t, i) for i, c in enumerate(G)]; m.pose(L=(30, 25, 40), Rr=(K(t, [(.2, 20), (.5, 62)]), -5, 95, 35), turn=K(t, [(0, 25), (.4, -20), (.8, 0)])); m.face('worried' if t < .35 else 'smile'); cam(u, t)
    return f
@shot(70)
def _(D):
    m, q = fin(); cam = Cam((0, (0, 15.4, BZ + 4.3), (0, 23, BZ + 4.35), 40), (1, (0, 16.2, BZ + 4.3), (0, 23, BZ + 4.4), 40), shake=.01)
    def f(t, u): m.pose(nod=K(t, [(0, 2), (.4, -5)])); m.face('smile' if t < .17 else 'bliss' if t < .35 else 'happy'); q.location.y = MY + 1.2; cam(u, t)
    return f
@shot(71)
def _(D):
    m, q, G, B = tower(); r = random.Random(6); [O(rbox(.24, .16, .03, .01, 1), M(r.choice(['#ff7a1c', '#e0b84a', '#c9b0ea'])), (r.uniform(-4, 4), r.uniform(17.6, 23), BZ + .05), (0, 0, r.random() * 180)) for _ in range(40)]
    cam = Cam((0, (0, 16.4, BZ + 1.8), (0, 23, BZ + 1.2), 42), (.36, (0, 16, BZ + 1.8), (0, 23, BZ + 1.2), 42), (.5, (.2, 11.6, BZ + 4), (0, 23, BZ + 3.6), 45), (.72, (.2, 11.2, BZ + 4), (0, 23, BZ + 3.8), 45), (1, (0, 1, BZ + 4), (0, 23, BZ + 6), 48))
    def f(t, u): [scrub(c, t, i) for i, c in enumerate(G)]; a = min(1, t / .5); m.pose(L=(40, 45, 40), Rr=(70, 30, 60), legs=(0, 0, a * (45 + osc(t, 5.5, 32)), a * (45 + osc(t, 5.5, 30))), side=6 * a, up=osc(t, 5.5, .05 * a)); m.face('laugh'); cam(u, t, .02)
    return f
@shot(72)
def _(D):
    dining(2027, 2, 18); 
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and o.parent is None and abs(o.location.y - 5.15) < .01: o.hide_render = True
    f_ = M('#f6f5f0', .5); O(rbox(4.4, .3, 10, .02, oz=5), T('wallc', lambda: miximg('#dcc298', '#e6cfa8', noise(256)), 4, .9), (-5, 5.2, 0)); O(rbox(4.4, .3, 10, .02, oz=5), T('wallc', lambda: miximg('#dcc298', '#e6cfa8', noise(256)), 4, .9), (5, 5.2, 0)); [O(rbox(.16, .3, 10, .03, oz=5), f_, (x, 5.2, 0)) for x in (-2.6, -.9, .9, 2.6)]; [O(rbox(5.4, .3, .16, .03), f_, (0, 5.2, z)) for z in (3.6, 6.6, 9.6)]; [O(rbox(.5, .5, 9.6, .2, oz=4.8), M('#1f8a86', .9), (s * (3.0 + i * .4), 4.9, 0)) for s in (-1, 1) for i in range(3)]
    world('day', '#e4ecf8', .8); light('AREA', (0, -10, 9.6), 900, '#ffffff', 6); itch((3.6, 11, 9), 4.4, 1); ladder((-1.6, 9, 0), (.6, 10, 12), '#b8764a'); s = straw(None).at(-.7, 8.6, 4.4, 160); O(rbox(8, 8, .1, .01), M('#6fb24e'), (0, 12, -3)); L = E((0, -4, 9.6)); O(cyl(.06, 2), M('#d9a04a', .3, .6), (0, 0, -1), p=L); O(torus(1.7, .08, seg=30, m=8), GOLD(), (0, 0, -1.6), p=L); [O(cyl(.08, .5), M('#fff6dc', emit=2.5), (1.7 * math.cos(i * math.pi / 5), 1.7 * math.sin(i * math.pi / 5), -1.5), p=L) for i in range(10)]
    P = E((0, -14, 3.05)); O(lathe([(1.3, 0), (1.35, .06), (0, .04)], 40), M('#4fae9e', .3), p=P); O(lathe([(.7, .05), (1, .16), (0, .1)], 40), M('#ffffff', .2), p=P); sp = tool('spoon', None, .35); g = tool('glass'); r = random.Random(3); du = [O(ball(.05, 8), M('#ffffff'), (r.uniform(-4, 4), r.uniform(-14, 3), r.uniform(5, 10))) for _ in range(24)]; cam = Cam((0, (1.5, -21.5, 6.4), (-.2, -3, 4.2), 50), (1, (1.2, -21, 6.2), (-.2, -3, 4.2), 50))
    def f(t, u):
        a = min(1, t / .2); P.location = (osc(t, 9, .06), -14, 3.07 + abs(osc(t, 8, .22 * a))); rot(P, osc(t, 9, 4 * a), osc(t, 8, 4 * a)); sp.location = (1.7, -13.6, 3.3 + abs(osc(t, 7, .6 * a))); rot(sp, 90, t * 500, 20); g.location = (-1.6, -12.4, 3.35 + abs(osc(t, 10, .16 * a))); rot(L, osc(t, 2.6, 9 * a), osc(t, 2.2, 8 * a)); s.pose(L=(150 + osc(t, 3, 15), 0, 15), Rr=(150, 0, 15)); [setattr(o.location, 'z', o.location.z - .06) for o in du]; cam(u, t, .1 * a)
    return f
@shot(73)
def _(D):
    m, q, G, B = tower(); b = G[2]; k_ = kid(None, scale=.85).at(-3, 21.2, BZ, 20); cam = Cam((0, (-5.4, 12.6, BZ + 4.6), (-4.4, 24, BZ + 4.6), 42), (.26, (-5.4, 12.6, BZ + 4.6), (-4.4, 24, BZ + 4.6), 42), (.3, (0, 12.2, BZ + 4), (0, 23, BZ + 4.2), 44), (1, (0, 12.8, BZ + 4), (0, 23, BZ + 4.3), 43))
    def f(t, u):
        for i, c in enumerate(G): c.pose(L=(125, 5, 25), Rr=(60, 10, 50)); c.face('wow' if i % 2 else 'o')
        hide(k_.root, t > .33); G[0].root.location.x = -4.2; b.at(-6, 24, BZ, 20); b.face('wow'); k_.pose(L=(60, 10, 60), Rr=(60, 10, 60)); k_.face('smile'); w = max(0, 1 - max(0, t - .5) * 1.6); m.pose(L=(30, 40, 40), Rr=(30, 40, 40), legs=(0, 0, w * (40 + osc(t, 5, 28)), w * 45), side=4 * w); m.face('bliss'); cam(u, t)
    return f
@shot(74)
def _(D):
    m, q, G, B = tower(); cam = Cam((0, (0, 13, BZ + 4), (0, 23, BZ + 4.3), 42), (1, (0, 14.2, BZ + 4), (0, 23, BZ + 4.4), 42))
    def f(t, u):
        for i, c in enumerate(G): c.pose(L=(125, 5, 25), Rr=(60, 10, 50)); c.face('o')
        m.pose(Rr=(K(t, [(.1, 30), (.35, 85)]), 25, 45 + osc(t, 4, 6), -10), L=(20, 25, 35), turn=K(t, [(.1, 0), (.4, -8)])); m.face('happy' if t < .25 else 'wink' if t < .72 else 'smile'); cam(u, t)
    return f
@shot(75)
def _(D):
    m, q = fin(); s = straw(None).at(.8, 14.6, BZ + 2.4, -50); rk = tool('rake', s.hand['R'], .85); ladder((3.3, 9, 0), (3.3, 17.4, 24), '#c98a4a', 1.5, 18); b = baker(None).at(-3.4, 18.6, BZ + .4, -20); q.location = (0, 21.5, BZ + 8); cam = Cam((0, (.2, 4.6, BZ + 5), (.2, 16, BZ + 6.6), 42), (1, (.2, 5.2, BZ + 5), (.2, 16, BZ + 6.7), 42))
    def f(t, u): s.at(.8, 14.6, BZ + 2.4, K(t, [(0, -70), (.2, -50), (.42, -15)])); s.pose(Rr=(95, 5, 75, 20), L=(60, -5, 60, 20), nod=K(t, [(.15, -10), (.4, 6)]), turn=K(t, [(.2, -10), (.45, 12)])); rot(rk, 200, 30, 0); s.face('neutral' if t < .4 else 'angry' if 0 else 'sad'); b.pose(L=(60, 20, 50), Rr=(60, 20, 50), nod=-16); b.face('o'); cam(u, t)
    return f
# planos con corte interno: (plano, letra, inicio, fin)
SPLIT = {9: [('a', 10.6667, 11.3), ('b', 11.3, 12.7)], 10: [('a', 12.7, 13.3), ('b', 13.3, 15.1)], 43: [('a', 55.3333, 55.7), ('b', 55.7, 56.6)], 57: [('a', 74.6667, 75.03), ('b', 75.03, 75.38), ('c', 75.38, 75.7333)]}
SEG = []
for k in range(len(CUTS) - 1):
    for v, a, b in SPLIT.get(k, [(None, CUTS[k], CUTS[k + 1])]): SEG.append((k, v, a, b))
def build(seg):
    k, v, a, b = seg; reset(); kit.ZOOM[0] = Z.get(k, 1.32); f = SHOTS[k](v if v else b - a); return (lambda t: f(t, t / (b - a)))
