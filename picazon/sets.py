"""Decorados."""
from kit import *
from kit import _mk
W = lambda: M('#e9e7df', .6)
def ground(m, w=300, d=300, z=0, x=0, y=0): return O(quad(w, d, 'z', False), m, (x, y, z))
GR = lambda: T('grass', tx_grass, 8, .9, bump=.4)
LAWN = lambda: T('lawn', tx_lawn, 16, .9, bump=.4)
ST = lambda: T('stones', tx_stones, 13, .8, bump=.35)
TL = lambda: T('tiles', tx_tiles, 6, .8, bump=.2)
RD = lambda: T('road', tx_road, 9, .9)
BR = lambda: T('brick', tx_brick, 4, .85, bump=.5)
WOOD = lambda a='#a86a3c', b='#6a3c20', s=6: T('pl' + a[1:], tx_planks(a, b), s, .45, bump=.15)
def window(p, x, y, z, w=1.7, h=2.2, sh='#e9cf8f', fr='#f3f1ea', rz=0, box=False):
    e = E((x, y, z), (0, 0, rz), p); O(rbox(w, .1, h, .02), M('#5f8fcf', .08), p=e); f = M(fr, .6)
    for a in (O(rbox(w + .3, .24, .18, .03), f, (0, 0, h / 2), p=e), O(rbox(w + .5, .4, .2, .03), f, (0, -.05, -h / 2), p=e), O(rbox(.16, .22, h, .03), f, (-w / 2, 0, 0), p=e), O(rbox(.16, .22, h, .03), f, (w / 2, 0, 0), p=e), O(rbox(.1, .16, h, .02), f, p=e), O(rbox(w, .16, .1, .02), f, p=e)): pass
    if sh: [O(rbox(.6, .16, h + .1, .03), M(sh, .7), (i * (w / 2 + .42), 0, 0), p=e) for i in (-1, 1)]
    if box:
        O(rbox(w + .5, .5, .4, .05), M('#7a4a2a', .8), (0, -.35, -h / 2 - .2), p=e); r = random.Random(x)
        for i in range(6): O(ball(.2, 10), M(['#3f9a3c', '#e0506a', '#3f9a3c', '#f0c040'][i % 4], .8), (-w / 2 + i * w / 5, -.38, -h / 2 + .1), p=e)
    return e
def door(p, x, y, z=0, c='#6b3f28', w=2, h=4.2, frame='#f3f1ea', rz=0):
    e = E((x, y, z), (0, 0, rz), p); O(rbox(w + .5, .2, h + .25, .04, oz=h / 2 + .12), M(frame), p=e); O(rbox(w, .3, h, .04, oz=h / 2), M(c, .55), p=e); d = M(c, .8)
    for zz in (.3, .72):
        for i in (-1, 1): O(rbox(w * .34, .36, h * .3, .05), d, (i * w * .22, 0, h * zz), p=e)
    O(ball(.12), GOLD(), (w * .38, -.24, h * .48), p=e); return e
def house(x, y, w=11, d=9, h=8, c='#9cc8ea', roof='#4a5a7a', yaw=0, dc='#f3f1ea', sh='#e9cf8f', awn=None):
    e = E((x, y, 0), (0, 0, yaw)); O(rbox(w, d, h, .05, oz=h / 2), siding(c), p=e); O(prism(d, w, d * .42, .8), T('roof' + roof[1:], tx_siding(roof), 2, .8), (0, 0, h - .1), (0, 0, 90), p=e)
    for i in (-1, 1): O(rbox(.35, .35, h, .04, oz=h / 2), W(), (i * w / 2, -d / 2, 0), p=e)
    f = -d / 2 - .05; door(e, w * .27, f, .4, dc); O(rbox(3, 1.4, .4, .05, oz=.2), M('#b9bcc1'), (w * .27, f - .5, 0), p=e); O(rbox(.4, .35, .55, .06), M('#fff3cf', .4, emit=1), (w * .27 + 1.6, f - .2, 4.4), p=e)
    for i in (-.3, 0, .3): window(e, w * i, f, h * .76, sh=sh)
    for i in (-.33, -.06): window(e, w * i, f, 2.9, sh=sh, box=True)
    if awn: awning(e, -w * .2, f, 4.4, w * .5, awn)
    return e
def awning(p, x, y, z, w, c, d=1.7): 
    e = E((x, y, z), p=p); return O(rbox(w, d, .15, .03), T('aw' + c[1:], tx_awn('#f6f3ea', c, 1), 1.4, .8), (0, -d / 2, .3), (28, 0, 0), p=e)
def tree(x, y, s=1, h=3.4, c=0):
    e = E((x, y, 0), (0, 0, x * 17 % 20), None, s); O(rbox(.9, .9, h, .1, oz=h / 2), M('#6a4630', .9), p=e); m = leaf(*[('#2e8a2c', '#6cc95a'), ('#3a9a4a', '#86d873')][c])
    for w, z, q in ((4.4, h, 1.9), (3.7, h + 1.8, 1.8), (2.5, h + 3.4, 1.5)): O(rbox(w, w, q, .3, 3, q / 2), m, (0, 0, z), (0, 0, z * 9), p=e)
    return e
def pine(x, y, s=1):
    e = E((x, y, 0), s=s); O(cyl(.35, 1.5), M('#6a4630'), p=e)
    for i in range(3): O(lathe([(2 - i * .45, 0), (0, 2.6)], 10, 20), M('#2c7a45', .9), (0, 0, 1.2 + i * 1.5), p=e)
def bush(x, y, z=0, s=1, p=None): O(rbox(1.6, 1.2, 1, .3, 3, .5), leaf(), (x, y, z), s=s, p=p)
def lamp(x, y, yaw=0, h=9):
    e = E((x, y, 0), (0, 0, yaw)); m = M('#2a3040', .5); O(cyl(.16, h), m, p=e); O(cyl(.35, .5), m, p=e); O(rbox(.16, 2.2, .16, .04), m, (0, -1, h), p=e); O(rbox(.7, 1.4, .25, .08), m, (0, -2.1, h - .05), p=e); O(rbox(.5, 1.1, .1, .03), M('#fff0c0', .5, emit=.8), (0, -2.1, h - .2), p=e)
def bench(x, y, yaw=0, p=None):
    e = E((x, y, 0), (0, 0, yaw), p); m = M('#9a5f34', .6)
    for i in range(3): O(rbox(4, .35, .14, .04), m, (0, -.4 + i * .4, 1.2), p=e); 
    for i in range(2): O(rbox(4, .12, .35, .04), m, (0, .62, 1.7 + i * .5), p=e)
    for i in (-1, 1): O(rbox(.2, 1.2, 1.2, .04, oz=.6), M('#2a3040'), (i * 1.6, 0, 0), p=e)
def hills(y=110, c='#6fb24e'):
    for x, r in ((-70, 34), (-20, 26), (30, 32), (80, 38)): O(ball(1, 40), M(c, .95), (x, y, -6), s=(r * 1.6, r * .7, r * .62))
def mailbox(x, y, c='#7a5ac0'): O(rbox(.25, .25, 2.4, .04, oz=1.2), M('#8a5a38'), (x, y, 0)); O(rbox(.8, 1.3, .9, .2, oz=.4), M(c, .5), (x, y, 2.4))
def ladder(p0, p1, c='#8fc4d8', w=1.3, n=12):
    a, b = Vector(p0), Vector(p1); d = b - a; s = d.cross(Vector((0, 1, 0))).normalized() if abs(d.y) < abs(d.x) else Vector((1, 0, 0)); m = M(c, .5)
    for i in (-1, 1): O(tube([a + s * i * w / 2, b + s * i * w / 2], .1, 6), m)
    for k in range(1, n): q = a + d * k / n; O(tube([q - s * w / 2, q + s * w / 2], .08, 6), m)

def street(shelter=False):
    """calle a lo largo de X; acera y=-4..2; casas al fondo"""
    ground(GR()); O(quad(260, 13, 'z', False), RD(), (0, -10.6, .02)); 
    for i in range(-14, 15): O(quad(2.4, .22, 'z'), M('#eef0f0'), (i * 6, -10.6, .04))
    for y in (-1, -20.2): O(rbox(260, 6, .3, .05), TL(), (0, y, .05))
    cs = [('#f1dc9f', '#7a4a34', '#6b3f28', '#5f93c8'), ('#8ed06f', '#3a4a6c', '#6b3f28', '#3f8fa8'), ('#9cc8ea', '#4a5a7a', '#f3f1ea', '#e9cf8f'), ('#c9b0ea', '#5a4a7a', '#6b3f28', '#4fae9e'), ('#f3b8a8', '#7a4a34', '#f3f1ea', '#5f93c8')]
    for i in range(-3, 5):
        a = cs[i % 5]; house(i * 15 + 1, 12, 11, 9, 7.5 + i % 3, a[0], a[1], 0, a[2], a[3], ['#4fa8a0', None, '#e07a7a'][i % 3]); tree(i * 15 + 8.6, 6 + i % 2 * 2, .9, 3, i % 2)
        if i > -3: house(i * 15 + 5, -33, 11, 9, 8, cs[(i + 2) % 5][0], cs[(i + 2) % 5][1], 180, '#6b3f28', cs[(i + 1) % 5][3])
        lamp(i * 15 - 6, 1.2); lamp(i * 15, -22.4, 180)
        for k in range(4): O(rbox(.2, .25, 1.5, .04, oz=.75), M('#a8703e'), (i * 15 - 4 + k * 1.4, 3, 0))
        O(rbox(5.4, .15, .3, .04), M('#a8703e'), (i * 15 - 2, 3, 1.1))
    hills(120)
    if shelter:
        m = M('#2f6fc0', .4); g = M('#cfe8f4', .05, alpha=.28)
        for x in (-5, 5):
            for y in (-1, 2): O(cyl(.16, 7.6), m, (x, y, .2))
        O(rbox(11, 4.4, .3, .1), m, (0, .6, 7.9)); O(rbox(10, .08, 6, .02), g, (0, 2, 4)); O(rbox(.08, 3, 6, .02), g, (5, .5, 4)); O(rbox(10.4, .16, .16, .04), m, (0, 2, 6.9)); mailbox(8, 4.5)
def sign(x, y):
    O(cyl(.16, 9), M('#2f6fc0', .4), (x, y, 0)); e = E((x, y - .25, 6.4)); O(rbox(1.7, .12, 1.7, .08), M('#f3f1ea'), p=e); O(rbox(1.5, .14, 1.5, .06), M('#2f7fd0'), p=e); w = M('#ffffff')
    O(ball(.2), w, (0, -.1, .4), s=(1, .3, 1), p=e); O(rbox(.24, .1, .8, .08), w, (0, -.08, -.15), p=e); O(torus(.42, .09, seg=30, m=8), w, (0, -.1, -.1), (70, 0, 0), p=e); O(rbox(1.7, .12, .7, .06), M('#2f7fd0'), (0, 0, 2.1), p=e)

# ---------- plaza + ayuntamiento ----------
BZ = 8.2     # altura del balcón
def tx_clock():
    im = Image.new('RGBA', (512, 512), (244, 240, 226, 0)); d = ImageDraw.Draw(im); d.ellipse([4, 4, 508, 508], fill='#f4f0e2')
    for i in range(12):
        a = i * math.pi / 6; r = 185 if i % 3 == 0 else 200; d.line([256 + r * math.sin(a), 256 - r * math.cos(a), 256 + 230 * math.sin(a), 256 - 230 * math.cos(a)], fill='#2a1f1c', width=20 if i % 3 == 0 else 11)
    return im
def hall(y=26, garland=True):
    e = E((0, y, 0)); s = T('sidhall', tx_siding('#e2ddd0'), 3.4, .7, bump=.2); w = W(); o = {}
    O(rbox(26, 10, 11, .1, oz=5.5), s, (0, 5, 0), p=e); O(rbox(27.4, 11.4, .7, .1), w, (0, 5, 11), p=e); O(rbox(27, 11, .5, .1), w, (0, 5, 7.6), p=e)
    for x in range(-13, 14): O(rbox(.3, .3, 1.0, .1), w, (x, -.4, 11.8), p=e)
    O(rbox(27, .4, .22, .05), w, (0, -.4, 12.4), p=e); O(rbox(26, 10, .3, .1), M('#c9c4ba'), (0, 5, 11.4), p=e)
    for x in (-9.8, 9.8):
        for z in (3.6, 9.6): window(e, x, -.05, z, 1.9, 2.2, '#2f8a88', box=True)
    for x in (-5.8, 5.8): window(e, x, -.05, 3.6, 1.7, 2.2, '#2f8a88')
    door(e, 0, -.1, 0, '#5a3420', 2.6, 5.2)
    # balcón semicircular
    B = 6.4; V = [(0, 0)] + [(B * math.cos(math.pi + math.pi * i / 24), B * .92 * math.sin(math.pi + math.pi * i / 24)) for i in range(25)]
    for z0, z1, k in ((BZ - .8, BZ, 1), (BZ - 1.2, BZ - .8, .93)):
        n = len(V); vs = [(x * k, yy * k, z0) for x, yy in V] + [(x * k, yy * k, z1) for x, yy in V]; O(_mk(vs, [tuple(reversed(range(n))), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)], smooth=False), w, p=e)
    bal = lathe([(.2, 0), (.2, .15), (.1, .25), (.24, .7), (.1, 1.25), (.2, 1.35), (.2, 1.5)], 12, 60)
    for i in range(25): a = math.pi + math.pi * i / 24; O(bal, w, ((B - .3) * math.cos(a), (B - .3) * .92 * math.sin(a), BZ), p=e)
    O(tube([((B - .3) * math.cos(math.pi + math.pi * i / 32), (B - .3) * .92 * math.sin(math.pi + math.pi * i / 32), BZ + 1.6) for i in range(33)], .24, 8), w, p=e)
    col = lathe([(.7, 0), (.7, .3), (.5, .5), (.44, BZ - 1.9), (.7, BZ - 1.6), (.7, BZ - 1.1)], 20, 40)
    for a in (190, 222, 318, 350): O(col, w, (5.3 * math.cos(R(a)), 5 * math.sin(R(a)), 0), p=e)
    # torre
    O(rbox(8.4, 7, 13, .1, oz=6.5), s, (0, 4, BZ), p=e); O(rbox(9.4, 8, .7, .08), w, (0, 4, BZ + 12.6), p=e)
    for i in range(13): O(rbox(.4, .4, .4, .05), w, (-4.2 + i * .7, 0, BZ + 12.1), p=e)
    for x in (-3.4, 3.4):
        for yy in (1, 7): O(rbox(1.4, 1.4, 4.2, .08, oz=2.1), w, (x, yy, BZ + 13), p=e)
    O(rbox(8.4, 8, .8, .1), w, (0, 4, BZ + 17.4), p=e); O(lathe([(5.6, 0), (0, 2.2)], 4, 20), M('#3f5f9a', .7), (0, 4, BZ + 17.8), (0, 0, 45), p=e); O(lathe([(1.2, 0), (1, .4), (.7, 1.3), (0, 1.7)], 20, 60), GOLD(), (0, 4, BZ + 14.2), p=e)
    O(cyl(.1, 5), M('#3a4050'), (0, 4, BZ + 19.6), p=e); O(rbox(2.4, .08, 1.4, .03), M('#a8cfe0', .8), (1.25, 4, BZ + 23.8), p=e)
    c = E((0, .42, BZ + 7.2), p=e); O(torus(3.5, .28, seg=48, m=10), M('#3a2620', .4), rot=(90, 0, 0), p=c); O(quad(7, 7), T('clock', tx_clock, None, .6, alpha=True), (0, -.1, 0), p=c)
    bk = M('#1d1614', .5); O(rbox(.26, .08, 2.4, .04, oz=1.1), bk, (0, -.2, 0), p=c); O(rbox(.34, .08, 1.7, .04, oz=.8), bk, (0, -.24, 0), (0, 3, 0), p=c); O(ball(.24), GOLD(), (0, -.25, 0), p=c)
    for x in (-10, -7, 7, 10): O(rbox(1.6, 1.6, 2.4, .06, oz=1.2), M('#c98a70', .85), (x, 6, 11.4), p=e)
    return e
def fountain(x=0, y=0):
    e = E((x, y, 0)); w = M('#dfe3e6', .5); wt = M('#9fd4f0', .08); O(lathe([(4, 0), (4, 1.2), (3.6, 1.2), (3.6, .4), (0, .4)], 40, 30), w, p=e); O(cyl(3.6, .1, seg=40), wt, (0, 0, .85), p=e); O(lathe([(.6, 0), (.4, 2.4), (1.9, 3), (1.9, 3.2), (0, 2.9)], 30, 40), w, p=e); O(cyl(1.7, .05), wt, (0, 0, 3.05), p=e); O(cyl(.25, 1.4, .1), w, (0, 0, 3), p=e)
    j = M('#e8f6ff', .1, alpha=.6)
    for i in range(8):
        a = i * math.pi / 4; O(tube([(math.cos(a) * q, math.sin(a) * q, 4.3 + q * 1.2 - q * q * .75) for q in [k * .35 for k in range(9)]], .07, 6), j, p=e)
def statue(x, y, rings=True):
    k = '#6f7885'; o = E((x, y, 0)); O(cyl(2.8, .8, seg=32), M('#c9cdd2'), p=o); O(cyl(2.2, 1.5, seg=32), M('#c9cdd2'), (0, 0, .8), p=o); L = []
    for s in (-1, 1):
        c = C(skin=k, shirt=k, pants=k, shoes=k, hair='short', hc=k, hat=None); c.root.parent = o; c.fp.hide_render = True; c.at(s * (1.75 if rings else .75), 0, 2.2, 90 * -s); c.pose(L=(75, 5, 25, 15), Rr=(75, 5, 25, 15), lean=-10 if rings else 6)
        r = None
        if rings: r = ring('melon' if s < 0 else 'donut', (s * 1.75, 0, 4.4), (0, s * -7, 0), .98, o)
        L.append((c, r))
    return L
def plaza(rings=True, st=(0, 13), stat=True):
    ground(GR()); O(quad(64, 50, 'z', False), ST(), (0, 3, .03)); O(lathe([(5.2, .05), (9.4, .05)], 60), M('#d9d3c6', .8)); 
    O(lathe([(9.4, 0), (9.4, .1), (9.9, .1), (9.9, 0)], 60, 20), M('#a8bcd6', .7)); O(quad(300, 12, 'z', False), RD(), (0, -29, .04))
    for i in range(-14, 15): O(quad(2.6, .3, 'z'), M('#eef0f0'), (i * 6, -29, .06))
    fountain(); hall(); s = statue(*st, rings) if stat else None
    for x, y in ((-15, 20), (17, 20), (-24, 14), (25, 13), (-22, -16), (23, -17)): tree(x, y, 1.1)
    for i in range(5): pine(-20 - i * 4, 34 + i % 2 * 5, 1.5); pine(20 + i * 4, 34 + i % 2 * 5, 1.5)
    for x in (-1, 1):
        house(x * 40, 14, 12, 10, 9, '#c9b0ea', '#5a4a7a', x * -90, sh='#4fae9e'); house(x * 40, -4, 12, 10, 8, '#a8d8c0', '#7a4a34', x * -90, sh='#5f93c8'); lamp(x * 14, -8, 0); lamp(x * 14, 16, 0)
        for yy in (-19, 6): bench(x * 15, yy, x * -90 if yy == 6 else 180)
    O(rbox(14, 12, 9, .1, oz=4.5), BR(), (-40, -34, 0)); hills(130)
def alley():
    ground(T('pav', tx_tiles, 3, .8), 20, 120); cs = ['#a9cdea', '#c9b8ec', '#f0e2b0', '#a8dcc4', '#f0bcc4', '#a9cdea', '#c9b8ec', '#f0e2b0']
    for s in (-1, 1):
        for i in range(8):
            c = cs[(i + (s > 0) * 3) % 8]; y = i * 8 - 8; e = E((s * 8.5, y, 0), (0, 0, -s * 90)); O(rbox(8, 8, 14 + i % 3, .06, oz=7), siding(c), p=e); f = -4.05
            for z in (4, 9.6): [window(e, x, f, z, 1.5, 2.2, ['#3f6fc0', '#3fa89a', '#8a6ac8'][(i + int(z)) % 3], box=z == 9.6) for x in (-2, 2)]
            if i % 2: door(e, 0, f, 0, '#5f93d8')
            O(rbox(.4, .6, .7, .06), M('#fff0c0', .5, emit=.8), (0, f - .4, 5), p=e); O(rbox(.9, .5, .3, .05), M('#2a3040'), (0, f - .35, 5.5), p=e)
    tree(0, 52, 1.6); O(rbox(20, 4, 14, .1, oz=7), siding('#f1ece0'), (0, 60, 0))
def meadow(kind='day'):
    ground(LAWN(), 600, 600); r = random.Random(3); mc = [M(c, .7) for c in ('#ffffff', '#ffd0e4', '#ffe58a', '#a9c8ff')]; fl = lathe([(.02, 0), (.16, .05), (.05, .12)], 6)
    for i in range(170): a, q = r.random() * 6.28, 3.6 + 40 * r.random() ** 1.4; x, y = q * math.cos(a), q * math.sin(a); O(fl, mc[i % 4], (x, y, .16), (r.uniform(-20, 20), 0, 0), r.uniform(.7, 1.3))

# ---------- interiores ----------
def picture(p, x, y, z, w=2.6, h=2.1, rz=0):
    def f():
        im = Image.new('RGB', (260, 210), '#e8d8c4'); d = ImageDraw.Draw(im); d.ellipse([170, 30, 205, 65], fill='#fff6d8'); d.polygon([(0, 210), (0, 150), (60, 110), (130, 160), (190, 100), (260, 150), (260, 210)], fill='#8f86b8'); d.polygon([(0, 210), (0, 180), (90, 140), (170, 185), (260, 165), (260, 210)], fill='#5f5a92'); return im
    e = E((x, y, z), (0, 0, rz), p); O(rbox(w, .14, h, .04), M('#6a4028'), p=e); O(quad(w - .3, h - .3), T('pic', f), (0, -.08, 0), p=e)
def room(x0, x1, y0, y1, h, wall, floor, trim='#f1eee6', front=False, ceil=True):
    w, d, cx, cy = x1 - x0, y1 - y0, (x0 + x1) / 2, (y0 + y1) / 2; O(quad(w, d, 'z', False), floor, (cx, cy, 0)); t = M(trim)
    O(rbox(w, .3, h, .01, 1, h / 2), wall, (cx, y1 + .15, 0)); O(rbox(.3, d, h, .01, 1, h / 2), wall, (x0 - .15, cy, 0)); O(rbox(.3, d, h, .01, 1, h / 2), wall, (x1 + .15, cy, 0))
    if ceil: O(rbox(w, d, .3, .01, 1), M('#d8d6d0', .9), (cx, cy, h + .15))
    for a in ((w, .2, .6, cx, y1 - .05), (.2, d, .6, x0 + .05, cy), (.2, d, .6, x1 - .05, cy)): O(rbox(a[0], a[1], a[2], .04, oz=.3), t, (a[3], a[4], 0)); O(rbox(a[0], a[1], .4, .06), t, (a[3], a[4], h - .15))
def shelf(x, y, rz=0):
    e = E((x, y, 0), (0, 0, rz)); m = M('#6a4028', .5); O(rbox(4, .2, 6, .03, oz=3), m, (0, .7, 0), p=e); r = random.Random(4)
    for i in (-1, 1): O(rbox(.2, 1.4, 6, .03, oz=3), m, (i * 2, 0, 0), p=e)
    for z in (.2, 2.1, 4, 5.9):
        O(rbox(4, 1.4, .2, .03), m, (0, 0, z), p=e)
        if z < 5: [O(rbox(.3, .9, r.uniform(1.1, 1.45), .03, oz=.65), M(r.choice(['#3f6fc0', '#e0c060', '#e8e4d8', '#4f9a8a', '#8a6ac0', '#2c4a8a']), .7), (-1.65 + i * .335, 0, z + .1), p=e) for i in range(11)]
    O(ball(.45), M('#4aa3e0', .2), (.3, 0, 6.5), p=e)
def rug(w, d, x=0, y=0, c='#2f63b0'):
    O(rbox(w, d, .1, .04, oz=.05), M(c, .95), (x, y, 0)); O(rbox(w - .7, d - .7, .12, .04, oz=.06), M('#eee6d0', .95), (x, y, 0)); O(rbox(w - 1.2, d - 1.2, .14, .04, oz=.07), T('rug', tx_rug, 2.2, .95, bump=.6), (x, y, 0))
def boxes(x, y, s=1): O(rbox(2, 1.8, 1.7, .05, oz=.85), M('#c79a63', .85), (x, y, 0), (0, 0, x * 9), s); O(rbox(.4, 1.82, 1.72, .02, oz=.85), M('#d9b98a', .7), (x, y, 0), (0, 0, x * 9), s)
def lampt(x, y, on=False):
    O(rbox(1.7, 1.4, 2.2, .06, oz=1.1), M('#6a4028'), (x, y, 0)); O(rbox(1.4, .1, .7, .04), M('#d8d2c4'), (x, y - .7, 1.5)); O(cyl(.22, .8, .1), M('#8fb0c8'), (x, y, 2.2)); O(cyl(.65, .9, .42), M('#e8e0cc', .8, emit=2 if on else 0), (x, y, 2.9))
def living(warm=True, open_door=True):
    room(-8, 8, -9, 8, 10, M('#8fa0c0', .9), WOOD(), front=True); rug(9, 7.5); shelf(4.6, 7.2); picture(None, -.6, 7.9, 5); lampt(-6.5, 6.8); boxes(-6, 1); boxes(6.6, 2, .8)
    light('AREA', (-7, -8, 9), 260, '#7f9cf0', 5, look=(0, 2, 0))
    if warm: light('AREA', (7.6, -7, 6), 620, '#ffc48c', 2.4, look=(-1, 2, .5))
    world('night', '#40558c', .5)
def corridor(night=True, end='open'):
    """pasillo x -3..3, y -6..22"""
    room(-3, 3, -8, 22, 9, T('wallc', lambda: miximg('#dcc298', '#e6cfa8', noise(256)), 4, .9), WOOD()); O(rbox(2.6, 28, .08, .03, oz=.04), M('#3f78b8', .95), (0, 7, 0))
    for x in (-.95, .95): O(rbox(.2, 28, .1, .03, oz=.05), M('#eee6d0', .95), (x, 7, 0))
    for y in (6, 14): picture(None, 2.85, y, 5.2, rz=-90); O(cyl(.3, .7, .45), M('#fff0d0', .7, emit=0 if night else 1), (2.6, y + 3.5, 6))
    if end == 'open':
        O(rbox(3.4, .3, 6.4, .02, oz=3.2), M('#ffffff', emit=3.2), (0, 21.9, 0)); 
    else: door(None, 0, 21.8, 0, '#2f5a48', 2.6, 6)
    for x in (-1.95, 1.95): O(rbox(.6, .5, 6.8, .06, oz=3.4), W(), (x, 21.7, 0))
    O(rbox(4.6, .6, .6, .06), W(), (0, 21.7, 6.8))
def tx_cal(yr, k=0):
    def f():
        im = Image.new('RGB', (256, 340), '#fbf8f0'); d = ImageDraw.Draw(im)
        if k == 0: d.rectangle([14, 14, 242, 170], fill='#a9cdea'); d.polygon([(14, 170), (90, 70), (140, 130), (185, 80), (242, 170)], fill='#5f7a9a')
        elif k == 1: d.rectangle([14, 14, 242, 170], fill='#c9b8ec'); d.ellipse([85, 45, 170, 130], fill='#fff0b0')
        else: [d.rectangle([40 + i * 48, 150 - (60, 100, 80, 40)[i], 74 + i * 48, 160], fill=('#e07a7a', '#5f93c8', '#f0c653', '#4fae9e')[i]) for i in range(4)]
        d.text((128, 215), str(yr), font=ImageFont.truetype(FONT, 72), fill='#2a2430', anchor='mm')
        for i in range(6):
            for j in range(3): d.rectangle([28 + i * 35, 262 + j * 24, 48 + i * 35, 276 + j * 24], fill='#cfc8bc')
        return im
    return f
def calendar(x, y, z, yr, k=0, s=1, p=None): O(rbox(1.9 * s, .1, 2.5 * s, .03), M('#7a4a2a'), (x, y, z), p=p); O(quad(1.7 * s, 2.3 * s), T(f'cal{yr}', tx_cal(yr, k)), (x, y - .07, z), p=p)
def dining(yr=1987, k=0, L=16, dark=False):
    room(-7, 7, -L - 4, 5, 10, M('#cfb8a0', .9), T('ck', checker('#e8ecf2', '#3f6494', 'a')[1], 4, .25)); O(rbox(14, .1, 4, .02, oz=2), M('#1f6a68', .7), (0, 4.95, 0)); O(rbox(14, .2, .2, .04), M('#d9a04a', .4, .5), (0, 4.9, 4.1))
    for x in range(-6, 7, 2): O(rbox(1.5, .12, 2.4, .05), M('#2a807c', .7), (x, 4.88, 2.2))
    O(rbox(5, L, .3, .06), T('gingtab', tx_gingham('#4f9ad8'), 2, .85), (0, -L / 2 + 1.2, 2.9)); O(rbox(5.1, L + .1, .9, .06), T('gingtab', tx_gingham('#4f9ad8'), 2, .85), (0, -L / 2 + 1.2, 2.55))
    ch = E((0, 2.7, 0)); m = M('#6a3a22', .4); O(rbox(2.6, .3, 6.6, .06, oz=3.3), m, (0, .9, 0), p=ch); O(rbox(1.8, .34, 3, .06, oz=4.4), M('#2f9a94', .7), (0, .86, 0), p=ch); [O(ball(.24), GOLD(), (x, .9, 6.8), p=ch) for x in (-1.2, 1.2)]; O(rbox(2.6, 2.2, .3, .06), m, (0, 0, 1.6), p=ch)
    O(lathe([(1.35, 0), (1.4, .06), (0, .04)], 40), M('#2f9a88', .4), (0, .2, 3.06)); O(lathe([(.6, .02), (1.05, .16), (1.08, .2), (0, .12)], 40), M('#ffffff', .2), (0, .2, 3.06)); O(cyl(.85, .03, seg=40), M('#c8cf6a', .2), (0, .2, 3.2))
    O(lathe([(.35, 0), (.05, .06), (.05, .6), (.36, .8), (.42, 1.5)], 24, 60), M('#dfeefa', .05, alpha=.4), (1.7, .5, 3.06)); calendar(-3.6, 4.85, 6.8, yr, k)
def mayor_table(**kw):
    from cast import mayor
    m = mayor(None, **kw); m.at(0, 2.4, .55); O(rbox(1.5, .1, 1.1, .1, 4), M('#ffffff', .9), (0, -.75, 1.45), (-8, 0, 0), p=m.hip); return m
def townwindow(yr, k):
    """ventana de la alcaldía vista desde fuera, de noche"""
    dining(yr, k, 13); b = T('brickb', lambda: miximg('#1d3f8a', '#2a55a8', np.asarray(tx_brick().convert('L'), float) / 255), 4, .8, bump=.4); y = -12.6
    for x in (-8.2, 8.2): O(rbox(9.4, .8, 24, .02, oz=6), b, (x, y, 0))
    for z in (-6.2, 17.6): O(rbox(7.2, .8, 12.2 if z > 0 else 12.9, .02), b, (0, y, z))
    f = M('#5f86d0', .5)
    for x in (-3.5, 3.5): O(rbox(.5, 1.1, 11.4, .06, oz=5.9), f, (x, y, 0)); O(rbox(.14, .4, 11.2, .03, oz=5.9), f, (x * .8, y, 0))
    for z in (.2, 11.6): O(rbox(7.8, 1.5, .5, .06), f, (0, y - .1, z))
    light('AREA', (0, -3, 9.7), 420, '#ffe0bc', 5); light('AREA', (0, 2, 9.7), 130, '#ffdcb0', 2); light('AREA', (-10, -30, 20), 3000, '#7f9cff', 8, look=(0, -12, 4)); world('night', '#5468a0', .5)
def tool(kind, p=None, s=1):
    """utensilio con el mango hacia +Z desde la mano"""
    e = E(p=p, s=s); w = M('#c98a4a', .6)
    if kind == 'pin': O(cyl(.3, 1.9, seg=20), M('#7a4426', .4), (0, 0, .7), p=e); [O(cyl(.13, .75), M('#3fae7a', .4), (0, 0, z), p=e) for z in (0, 2.55)]
    if kind in ('rake', 'broom', 'fork', 'spoon', 'back'): O(cyl(.09, 4.6), w, (0, 0, -.6), p=e)
    if kind == 'rake':
        for i in range(-4, 5): O(tube([(0, 0, 3.9), (i * .19, 0, 4.7), (i * .23, -.05, 5.1), (i * .24, -.35, 5.15)], .05, 6), M('#49b86a', .5), p=e)
    if kind == 'broom':
        for i in range(-4, 5): O(cyl(.05, 1.4, .1, 6), M('#e0b84a', .9), (0, 0, 3.8), (0, i * 7, 0), p=e)
    if kind == 'fork': m = w; O(rbox(1.1, .2, .5, .08), m, (0, 0, 4.1), p=e); [O(rbox(.16, .18, 1.3, .06, oz=.6), m, (i * .3, 0, 4.2), p=e) for i in (-1.5, -.5, .5, 1.5)]
    if kind == 'pfork': m = M('#9a6ad0', .4); O(cyl(.12, 1.6), m, p=e); O(rbox(1, .16, .4, .06), m, (0, 0, 1.6), p=e); [O(rbox(.14, .14, 1.1, .05, oz=.5), m, (i * .28, 0, 1.7), p=e) for i in (-1.5, -.5, .5, 1.5)]
    if kind == 'lfork': m = M('#9a6ad0', .4); O(cyl(.1, 3.6), w, (0, 0, -.6), p=e); O(rbox(1, .16, .4, .06), m, (0, 0, 3), p=e); [O(rbox(.16, .14, 1, .05, oz=.5), m, (i * .28, 0, 3.1), p=e) for i in (-1.5, -.5, .5, 1.5)]
    if kind == 'spoon': O(ball(.42), w, (0, 0, 4.3), s=(1, .4, 1.4), p=e)
    if kind == 'ruler': O(rbox(.42, .08, 2.8, .02, oz=1.2), M('#f0cf5a', .5), p=e)
    if kind == 'duster': O(cyl(.09, 1.6), w, p=e); [O(ball(.34), M('#6fc3e8', .9), (.2 * math.cos(i * 2), .2 * math.sin(i * 2), 1.7 + i * .16), p=e) for i in range(5)]
    if kind == 'mega': O(lathe([(.16, 0), (.2, .7), (.85, 1.7), (.92, 1.72), (.8, 1.6), (.12, .6)], 28, 50), M('#8fc4e8', .4), p=e)
    if kind == 'case': O(rbox(1.7, .5, 1.2, .08), M('#2f5a98', .5), (0, 0, -.8), p=e); O(rbox(1.72, .52, .1, .02), GOLD(), (0, 0, -.6), p=e)
    if kind == 'cup': O(cyl(.3, .5, .36), M('#ffffff', .3), p=e)
    if kind == 'glass': O(cyl(.3, .8, .36), M('#dfeefa', .05, alpha=.5), (0, 0, -.2), p=e)
    return e
def basket(p=None, loc=(0, 0, 0), s=1):
    e = E(loc, p=p, s=s); b = T('basket', tx_basket, None, .8, bump=.6); b = T('basket2', tx_basket, 1.3, .8, bump=.6); O(rbox(3, 1.9, 1.4, .3, 4, .7), b, p=e); O(rbox(3.2, 2.1, .25, .12), b, (0, 0, 1.4), p=e)
    for x, c in ((-.7, ['#c0141b', '#f3f1ea', '#c0141b']), (.7, ['#4fae7a', '#a8d8c0', '#4fae7a'])): [O(rbox(1.25, 1.3, .2, .08), M(k, .9), (x, 0, 1.55 + i * .2), p=e) for i, k in enumerate(c)]
    return e
