"""Música y efectos de la muestra, sintetizados. Uso: python sonido.py salida.wav"""
import sys
import numpy as np
import soundfile as sf

q = 44100
mezcla = np.zeros(7 * q)
azar = np.random.default_rng(3)


def T(d):
    return np.arange(int(d * q)) / q


def pon(s, x):
    i = int(s * q)
    x = x[: len(mezcla) - i]
    mezcla[i : i + len(x)] += x


def nota(s, hz, d=0.25, g=0.08):
    u = T(d)
    pon(s, g * (np.sin(6.283 * hz * u) + 0.3 * np.sin(6.283 * 2 * hz * u)) * np.exp(-u * 12) * np.minimum(1, u * 200))


def pop(s, g=0.2):
    u = T(0.12)
    pon(s, g * np.sin(6.283 * (300 * u + 2500 * u * u)) * np.exp(-u * 30))


# melodía alegre a 120 pulsos por minuto
melodia = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 988, 784]
for i, hz in enumerate(melodia * 2):
    if i * 0.25 < 6.8:
        nota(i * 0.25, hz)
for i in range(14):
    nota(i * 0.5, [131, 147][(i // 4) % 2], 0.4, 0.16)
for f in (8, 18, 36, 45, 72, 84, 112, 124, 136, 148):
    pop(f / 30)
u = T(0.25)
pon(70 / 30, 0.5 * np.sin(6.283 * 90 * u) * np.exp(-u * 18))
# llenado del vaso
u = T(1.15)
ruido = np.convolve(azar.standard_normal(len(u)), np.ones(12) / 12, "same")
pon(74 / 30, 0.22 * ruido * (0.6 + 0.4 * np.sin(6.283 * (9 * u + 3 * u * u))) * np.minimum(1, u * 8) * np.minimum(1, (1.15 - u) * 5))
for hz in (2093, 3136):
    nota(150 / 30, hz, 0.6, 0.12)
for i, hz in enumerate((784, 988, 1319)):
    nota(170 / 30 + i * 0.08, hz, 0.4, 0.12)
fin = np.minimum(1, (7 - T(7)) / 0.25)
mezcla *= fin
sf.write(sys.argv[1], mezcla / np.abs(mezcla).max() * 0.8, q)
