"""Voz, música y efectos de la escena 1. Uso: python sonido1.py voz.wav salida.wav"""
import sys
import numpy as np
import soundfile as sf

q = 44100
N = int(6.2 * q)
voz = np.zeros(N)
x, _ = sf.read(sys.argv[1])
x = x[: N - int(0.2 * q)]
voz[int(0.2 * q) : int(0.2 * q) + len(x)] = x
fondo = np.zeros(N)


def T(d):
    return np.arange(int(d * q)) / q


def pon(s, x):
    i = int(s * q)
    x = x[: N - i]
    fondo[i : i + len(x)] += x


def nota(s, hz, d=0.3, g=0.05):
    u = T(d)
    pon(s, g * (np.sin(6.283 * hz * u) + 0.3 * np.sin(6.283 * 2 * hz * u)) * np.exp(-u * 10) * np.minimum(1, u * 200))


for i, hz in enumerate([523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047]):
    nota(i * 0.5, hz)
    nota(i * 0.5, 131 if (i // 4) % 2 == 0 else 147, 0.4, 0.07)
u = T(0.12)
pon(34 / 30, 0.25 * np.sin(6.283 * (300 * u + 2500 * u * u)) * np.exp(-u * 30))  # despierta
for k in range(6):  # tictac desde que mira el reloj
    u = T(0.04)
    pon(2.0 + k * 0.5, 0.18 * np.sin(6.283 * (2200 if k % 2 == 0 else 1600) * u) * np.exp(-u * 150))
for i, hz in enumerate((784, 1047)):
    nota(118 / 30 + i * 0.08, hz, 0.4, 0.14)
u = T(1.2)  # timbre
pon(148 / 30, 0.07 * (np.sin(6.283 * 1250 * u) + 0.7 * np.sin(6.283 * 1560 * u)) * (np.sin(6.283 * 12 * u) > 0) * np.minimum(1, (1.2 - u) * 5))

mezcla = voz + fondo * 0.85
mezcla *= np.minimum(1, (6.2 - T(6.2)) / 0.1)
sf.write(sys.argv[2], mezcla * min(1, 0.89 / np.abs(mezcla).max()), q)
