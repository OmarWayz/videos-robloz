"""Voz, música y efectos de una escena. Uso: python sonido.py ESCENA voz.wav salida.wav"""
import sys
import numpy as np
import soundfile as sf

q = 44100
azar = np.random.default_rng(7)
# por escena: duración, cambios de plano (fotograma), hipos (fotograma), pops (fotograma)
ESCENAS = {
    1: (11.5, (96, 152, 194, 249), (12, 42, 72, 146, 236), (297,)),
    2: (12.7, (117, 204, 243), (), (4, 20, 36, 52, 207, 277, 325)),
    3: (15.0, (138, 240, 327), (), (68, 106, 170, 277, 306, 412)),
    4: (13.15, (46, 84, 106, 152, 213, 279), (168, 190), (8, 20, 32, 136, 261, 301, 333, 345, 357, 369)),
    5: (13.95, (30, 61, 174, 268, 353), (), (3, 34, 121, 131, 145, 157, 217, 278, 290, 302, 377)),
}
# versión en inglés
ESCENAS['1en'] = (9.86, (58, 116, 151, 215), (7, 25, 43, 110, 200), (255,))
ESCENAS['2en'] = (10.3, (100, 180, 216), (), (2, 16, 29, 43, 242, 278))
# las cosquillas
ESCENAS['c1'] = (12.1, (80, 157, 296), (), (12, 34, 207, 237, 272, 332))
ESCENAS['c2'] = (28.2, (132, 236, 432, 495, 660, 711, 767), (), (30, 145, 150, 177, 182, 208, 213, 250, 258, 266, 353, 606, 613, 620))
ESCENAS['c3'] = (14.2, (93, 216, 300), (), (12, 70, 150, 236, 250, 254, 280))
ESCENAS['c4'] = (24.95, (90, 177, 327, 504, 658, 699), (), (12, 30, 104, 130, 145, 255, 260, 265, 270, 375, 380, 429, 434, 709))
ESCENAS['c5'] = (15.3, (130, 207, 312), (), (12, 103, 154, 269, 354, 370, 386, 402, 419))
clave = int(sys.argv[1]) if sys.argv[1].isdigit() else sys.argv[1]
dur, cortes, hipos, pops = ESCENAS[clave]
N = int(dur * q)
inicio = {5: 1.2}.get(clave, 0.2)  # cuándo empieza la voz
voz = np.zeros(N)
x, _ = sf.read(sys.argv[2])
x = x[: N - int(inicio * q)]
voz[int(inicio * q) : int(inicio * q) + len(x)] = x
fondo = np.zeros(N)


def T(d):
    return np.arange(int(d * q)) / q


def pon(s, x):
    i = max(0, int(s * q))
    x = x[: max(0, N - i)]
    fondo[i : i + len(x)] += x


def nota(s, hz, d=0.3, g=0.05):
    u = T(d)
    pon(s, g * (np.sin(6.283 * hz * u) + 0.3 * np.sin(6.283 * 2 * hz * u)) * np.exp(-u * 10) * np.minimum(1, u * 200))


melodia = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 988, 784]
for i in range(int(dur * 2)):
    nota(i * 0.5, melodia[i % len(melodia)])
    nota(i * 0.5, 131 if (i // 4) % 2 == 0 else 147, 0.4, 0.07)
for f in cortes:
    u = T(0.3)
    pon(f / 30 - 0.1, 0.12 * np.convolve(azar.standard_normal(len(u)), np.ones(8) / 8, "same") * np.sin(3.1416 * u / 0.3))
for f in hipos:  # ¡hic!: un tono que sube de golpe y se corta
    u = T(0.13)
    fase = 6.283 * np.cumsum(320 + 900 * (u / 0.13) ** 2) / q
    pon(f / 30, 0.28 * (np.sin(fase) + 0.4 * np.sin(2 * fase)) * np.minimum(1, u * 120) * np.minimum(1, (0.13 - u) * 90))
for f in pops:
    u = T(0.12)
    pon(f / 30, 0.22 * np.sin(6.283 * (300 * u + 2500 * u * u)) * np.exp(-u * 30))

# el fantasma: un "uuUUuh" que tiembla, justo cuando aparece
FANTASMA = {'1en': 172, 1: 213}  # fotograma
if clave in FANTASMA:
    u = T(1.4)
    tono = np.interp(u, [0, 0.35, 0.8, 1.4], [300, 620, 560, 260]) * (1 + 0.06 * np.sin(6.283 * 6.5 * u))
    fase = 6.283 * np.cumsum(tono) / q
    pon(FANTASMA[clave] / 30, 0.17 * (np.sin(fase) + 0.3 * np.sin(2 * fase) + 0.12 * np.sin(3 * fase)) * np.minimum(1, u * 10) * np.minimum(1, (1.4 - u) * 3))
    u = T(0.25)
    pon(FANTASMA[clave] / 30, 0.35 * np.sin(6.283 * 80 * u) * np.exp(-u * 16))

# tragos de agua: "glu, glu, glu"
TRAGOS = {'1en': (121, 130, 139, 147), 1: (158, 167, 176, 185), 4: (90, 99)}  # fotogramas
for f in TRAGOS.get(clave, ()):
    u = T(0.17)
    tono = 220 + 520 * (u / 0.17) ** 1.5  # burbuja que sube
    fase = 6.283 * np.cumsum(tono) / q
    pon(f / 30, 0.36 * np.sin(fase) * np.sin(3.1416 * u / 0.17) ** 0.6)
    u = T(0.05)
    pon(f / 30, 0.08 * np.convolve(azar.standard_normal(len(u)), np.ones(30) / 30, "same") * 3 * np.exp(-u * 60))

# aguantar la respiración: toma aire, el corazón late y la presión sube
AGUANTA = {'1en': (58, 110), 1: (96, 146)}  # fotogramas: toma aire, hipo
if clave in AGUANTA:
    ini, fin = AGUANTA[clave]
    u = T(0.5)
    ruido = azar.standard_normal(len(u))
    ruido = np.convolve(ruido, np.ones(3) / 3, "same") - np.convolve(ruido, np.ones(25) / 25, "same")
    pon(ini / 30 - 0.05, 0.28 * ruido * (u / 0.5) ** 1.5 * np.minimum(1, (0.5 - u) * 25))
    for k in range(4):  # latidos
        for d, g in ((0, 0.4), (0.13, 0.28)):
            v = T(0.12)
            pon(ini / 30 + 0.55 + k * 0.3 + d, g * np.sin(6.283 * 75 * v) * np.exp(-v * 28))
    largo = (fin - ini) / 30 - 0.4
    u = T(largo)
    fase = 6.283 * np.cumsum(260 + 520 * (u / largo) ** 2) / q
    pon(ini / 30 + 0.4, 0.07 * np.sin(fase) * (u / largo) * np.minimum(1, (largo - u) * 20))

# respiración: (fotograma, True si toma aire)
RESPIRA = {'2en': ((101, True), (121, False), (141, True), (161, False)),
           2: ((118, True), (138, False), (158, True), (178, False), (325, True), (345, False))}
for f, toma in RESPIRA.get(clave, ()):
    u = T(0.6)
    ruido = azar.standard_normal(len(u))
    ancho = 5 if toma else 14
    ruido = np.convolve(ruido, np.ones(ancho) / ancho, "same") - np.convolve(ruido, np.ones(60) / 60, "same")
    pon(f / 30, (0.16 if toma else 0.2) * ruido * np.sin(3.1416 * u / 0.6) ** 1.5)
# campanitas al presentar al protagonista
CAMPANA = {'2en': 183, 2: 207, 1: 279, 4: 261, 5: 2}
if clave in CAMPANA:
    for i, hz in enumerate((784, 988, 1175, 1568)):
        nota(CAMPANA[clave] / 30 + i * 0.07, hz, 0.7, 0.13)



# --- efectos para llamar la atención (versión en español) ---
def golpe(f, g=0.45):  # impacto grave
    u = T(0.4)
    fase = 6.283 * np.cumsum(45 + 110 * np.exp(-u * 18)) / q
    pon(f / 30, g * np.sin(fase) * np.exp(-u * 9))
    u = T(0.08)
    pon(f / 30, g * 0.25 * azar.standard_normal(len(u)) * np.exp(-u * 60))


def soplo(f, d, g, ancho):  # ráfaga de aire o burbujeo
    u = T(d)
    ruido = azar.standard_normal(len(u))
    ruido = np.convolve(ruido, np.ones(ancho) / ancho, "same") - np.convolve(ruido, np.ones(50) / 50, "same")
    pon(f / 30, g * ruido * np.sin(3.1416 * u / d) ** 1.5)


def tono(f, desde, hasta, d, g):  # silbido que sube o baja
    u = T(d)
    fase = 6.283 * np.cumsum(desde + (hasta - desde) * u / d) / q
    pon(f / 30, g * np.sin(fase) * np.sin(3.1416 * u / d) ** 0.7)


if clave == 2:  # misterio
    for i, hz in enumerate((440, 415, 392, 370)):
        nota(0.15 + i * 0.28, hz, 0.6, 0.1)
if clave == 3:
    golpe(85)  # ¡sin avisar!
    soplo(171, 0.7, 0.35, 4)  # ¡fffh!
    golpe(306, 0.55)  # ¡plaf!
    tono(368, 250, 700, 1.3, 0.08)  # tensión antes del hipo
    golpe(412, 0.5)
if clave == 4:
    for f in (17, 26, 35, 44):  # mordiscos
        soplo(f, 0.09, 0.4, 2)
    soplo(50, 1.1, 0.12, 2)  # gas del refresco
    tono(132, 300, 760, 0.35, 0.16)  # cambio de emoción
    golpe(168, 0.35)
    golpe(190, 0.35)
if clave == 5:
    golpe(2)
    for i in range(14):  # risitas
        tono(99 + i * 5, 620 + 90 * (i % 3), 420 + 60 * (i % 3), 0.11, 0.09)
    for i in range(3):  # grillos: no pasa nada
        for k in range(4):
            tono(217 + i * 14 + k * 1.5, 4200, 4200, 0.03, 0.06)
    golpe(353, 0.4)
    for i, hz in enumerate((523, 659, 784, 1047)):  # fanfarria
        nota((356 + i * 4) / 30, hz, 0.5, 0.12)

def risa(f, tonos, g):  # «ja, ja, ja»: cuerdas vocales filtradas como una «a»
    from scipy.signal import lfilter

    for i, hz in enumerate(tonos):
        u = T(0.14)
        fase = np.cumsum(hz * (1.08 - 0.9 * u)) / q
        fuente = 2 * (fase % 1) - 1 + 0.25 * azar.standard_normal(len(u))
        silaba = sum(
            peso * lfilter([1 - r], [1, -2 * r * np.cos(6.283 * frec / q), r * r], fuente)
            for frec, ancho, peso in ((900, 110, 1.0), (1400, 130, 0.6), (2900, 200, 0.25))
            for r in [np.exp(-3.1416 * ancho / q)]
        )
        aire = np.convolve(azar.standard_normal(len(u)), np.ones(4) / 4, "same") * np.exp(-u * 70)  # la «j»
        x = silaba / np.abs(silaba).max() * np.minimum(1, np.maximum(0, u - 0.025) * 60) * np.minimum(1, (0.14 - u) * 25) + 0.5 * aire
        pon(f / 30 + i * 0.17, g * (1 - 0.08 * i) * x)


if clave == 'c1':
    risa(90, (330, 350, 325, 305, 285), 0.24)
    risa(120, (300, 340, 320, 300), 0.22)
    risa(143, (360, 390, 350, 320), 0.3)
    for i in range(3):  # grillos: no pasa nada
        for k in range(4):
            tono(237 + i * 16 + k * 1.5, 4200, 4200, 0.03, 0.06)
    golpe(296, 0.4)
    for i, hz in enumerate((784, 988, 1175, 1568)):  # se enciende la idea
        nota((332 + i * 2) / 30, hz, 0.7, 0.13)

if clave == 'c2':
    # la risa suena siempre que el personaje se ríe
    risa(80, (320, 345, 310, 290), 0.2)
    risa(108, (340, 320, 300), 0.18)
    risa(664, (350, 385, 360, 330, 305), 0.27)
    risa(693, (330, 350, 320), 0.24)
    risa(715, (360, 390, 365, 340, 320), 0.26)
    risa(745, (340, 360, 330), 0.22)
    risa(772, (350, 370, 340, 320), 0.24)
    risa(800, (330, 350, 325, 300), 0.22)
    risa(826, (360, 340, 320), 0.2)
    golpe(302, 0.25)  # el dedo toca
    tono(353, 250, 900, 2.0, 0.07)  # la señal sube
    golpe(414, 0.35)
    for i, hz in enumerate((440, 415, 392, 370)):  # intriga
        nota((436 + i * 9) / 30, hz, 0.6, 0.11)
    golpe(606, 0.5)  # ¡no lo esperaba!
    for k in range(9):  # pasos
        golpe(793 + k * 6, 0.22)
    tono(795, 300, 1100, 1.4, 0.07)

if clave == 'c3':
    tono(150, 300, 900, 1.2, 0.08)  # «anticipar»
    golpe(153, 0.3)
    for k in range(8):  # tictac
        tono(250 + k * 6, 2000, 2000, 0.03, 0.09)
    tono(318, 900, 220, 1.1, 0.13)  # baja la sorpresa
    tono(382, 760, 180, 1.0, 0.13)  # bajan las cosquillas
    golpe(414, 0.3)

if clave == 'c4':
    for i in range(5):  # roce de la pluma
        soplo(207 + i * 12, 0.2, 0.03, 4)
    for i in range(12):  # rascarse
        soplo(295 + i * 3, 0.07, 0.12, 4)
    risa(451, (330, 365, 345, 320, 300), 0.28)  # la risa, siempre que se ríe
    risa(478, (360, 390, 365, 340), 0.27)
    risa(703, (320, 345, 320, 300), 0.17)
    risa(722, (390, 420, 395, 370), 0.15)
    golpe(108, 0.4)
    golpe(664, 0.45)
    for i, hz in enumerate((784, 988, 1175)):
        nota((668 + i * 3) / 30, hz, 0.6, 0.12)

if clave == 'c5':
    risa(62, (340, 375, 355, 330), 0.24)  # la risa, siempre que se ríe
    risa(88, (370, 400, 380, 345), 0.2)
    risa(443, (360, 390, 365, 340), 0.16)
    golpe(140, 0.5)  # tachado

mezcla = voz + fondo * 0.85
mezcla *= np.minimum(1, (dur - T(dur)) / 0.1)
sf.write(sys.argv[3], mezcla * min(1, 0.89 / np.abs(mezcla).max()), q)
