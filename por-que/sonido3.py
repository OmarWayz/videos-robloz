"""Voz, música y efectos de la escena 3. Uso: python sonido3.py voz.wav salida.wav"""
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


for i, hz in enumerate([523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 988, 784, 880, 1047, 1319][:12]):
    nota(i * 0.5, hz)
    nota(i * 0.5, 131 if (i // 4) % 2 == 0 else 147, 0.4, 0.07)


def pop(s, g=0.22):
    u = T(0.12)
    pon(s, g * np.sin(6.283 * (300 * u + 2500 * u * u)) * np.exp(-u * 30))


azar = np.random.default_rng(4)
for f in (78, 110):
    u = T(0.3)
    pon(f / 30 - 0.1, 0.12 * np.convolve(azar.standard_normal(len(u)), np.ones(8) / 8, "same") * np.sin(3.1416 * u / 0.3))
pop(40 / 30, 0.25)
for k in range(8):  # engranajes
    u = T(0.03)
    pon(1.25 + k * 0.16, 0.12 * np.sin(6.283 * 700 * u) * np.exp(-u * 120))
u = T(0.9)  # el termómetro sube
pon(82 / 30, 0.09 * np.sin(6.283 * (300 * u + 330 * u * u)) * np.sin(3.1416 * u / 0.9))
for i in range(9):
    pop((128 + i * 8) / 30, 0.12)
for i, hz in enumerate((784, 1047)):
    nota(152 / 30 + i * 0.09, hz, 0.4, 0.13)

mezcla = voz + fondo * 0.85
mezcla *= np.minimum(1, (6.2 - T(6.2)) / 0.1)
sf.write(sys.argv[2], mezcla * min(1, 0.89 / np.abs(mezcla).max()), q)
