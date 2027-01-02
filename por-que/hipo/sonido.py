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
FANTASMA = {'1en': 172}  # fotograma
if clave in FANTASMA:
    u = T(1.4)
    tono = np.interp(u, [0, 0.35, 0.8, 1.4], [300, 620, 560, 260]) * (1 + 0.06 * np.sin(6.283 * 6.5 * u))
    fase = 6.283 * np.cumsum(tono) / q
    pon(FANTASMA[clave] / 30, 0.17 * (np.sin(fase) + 0.3 * np.sin(2 * fase) + 0.12 * np.sin(3 * fase)) * np.minimum(1, u * 10) * np.minimum(1, (1.4 - u) * 3))
    u = T(0.25)
    pon(FANTASMA[clave] / 30, 0.35 * np.sin(6.283 * 80 * u) * np.exp(-u * 16))

# tragos de agua: "glu, glu, glu"
TRAGOS = {'1en': (121, 130, 139, 147)}  # fotogramas
for f in TRAGOS.get(clave, ()):
    u = T(0.17)
    tono = 220 + 520 * (u / 0.17) ** 1.5  # burbuja que sube
    fase = 6.283 * np.cumsum(tono) / q
    pon(f / 30, 0.36 * np.sin(fase) * np.sin(3.1416 * u / 0.17) ** 0.6)
    u = T(0.05)
    pon(f / 30, 0.08 * np.convolve(azar.standard_normal(len(u)), np.ones(30) / 30, "same") * 3 * np.exp(-u * 60))

# aguantar la respiración: toma aire, el corazón late y la presión sube
AGUANTA = {'1en': (58, 110)}  # fotogramas: toma aire, hipo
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
RESPIRA = {'2en': ((101, True), (121, False), (141, True), (161, False))}
for f, toma in RESPIRA.get(clave, ()):
    u = T(0.6)
    ruido = azar.standard_normal(len(u))
    ancho = 5 if toma else 14
    ruido = np.convolve(ruido, np.ones(ancho) / ancho, "same") - np.convolve(ruido, np.ones(60) / 60, "same")
    pon(f / 30, (0.16 if toma else 0.2) * ruido * np.sin(3.1416 * u / 0.6) ** 1.5)
# campanitas al presentar al protagonista
CAMPANA = {'2en': 183}
if clave in CAMPANA:
    for i, hz in enumerate((784, 988, 1175, 1568)):
        nota(CAMPANA[clave] / 30 + i * 0.07, hz, 0.7, 0.13)

mezcla = voz + fondo * 0.85
mezcla *= np.minimum(1, (dur - T(dur)) / 0.1)
sf.write(sys.argv[3], mezcla * min(1, 0.89 / np.abs(mezcla).max()), q)
