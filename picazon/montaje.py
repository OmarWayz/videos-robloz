"""Voz + música + efectos + subtítulos. uso: montaje.py FOTOGRAMAS VOZ_DIR SALIDA.mp4 --fps 12 --dur 7.4333"""
import argparse, glob, os, subprocess, wave
import numpy as np
from scipy.signal import butter, sosfilt
from PIL import Image, ImageDraw, ImageFont
p = argparse.ArgumentParser(); p.add_argument('frames'); p.add_argument('voz'); p.add_argument('out'); p.add_argument('--fps', type=int, default=12); p.add_argument('--dur', type=float, default=7.4333); A = p.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 44100
Y, G, O_, B, P_, R_ = '#ffc933', '#4caf50', '#ff9130', '#5ab4ff', '#c58cff', '#ff4a3d'
SUBS = [(0, 'En este', 'pueblo', Y), (.57, 'nadie puede rascarse', '', Y), (1.43, 'Si te', 'rascas', O_), (2.0, 'la picazón no se va', '', Y), (2.87, 'Le', 'pasa', G), (3.3, 'al de al lado', '', Y),
        (3.87, 'Por eso, el', 'alcalde', B), (4.67, 'nos hizo poner', '', Y), (5.4, '', 'flotador', P_), (5.87, 'A todos', '', Y), (6.33, 'Así no', 'tienes', R_), (6.83, 'a nadie al lado', '', Y)]
VOZ = [(0, 1.43, 'En este pueblo nadie puede rascarse.'), (1.43, 2.87, 'Si te rascas, la picazón no se va.'), (2.87, 3.87, 'Le pasa al de al lado.'), (3.87, 6.33, 'Por eso, el alcalde nos hizo poner flotador, a todos.'), (6.33, 7.43, 'Así no tienes a nadie al lado.')]
POPS = [.36, .82, 1.65, 1.87, 2.11, 2.35, 2.59, 3.5]; CORTES = [1.43, 2.87, 3.87, 4.67, 5.87]
N = int(A.dur * SR); voz, mus, fx = np.zeros(N + SR), np.zeros(N + SR), np.zeros(N + SR)
def put(b, t, x): i = int(t * SR); x = x[:max(0, len(b) - i)]; b[i:i + len(x)] += x
from piper_tts import PiperVoice, SynthesisConfig
v = PiperVoice.load(glob.glob(A.voz + '/*.onnx')[0]); sr = v.config.sample_rate
def say(t, ls):
    x = np.concatenate([c.audio_float_array for c in v.synthesize(t, SynthesisConfig(length_scale=ls))]); k = np.where(np.abs(x) > .02)[0]; return x[max(0, k[0] - 200):k[-1] + 900]
for a, b, t in VOZ:
    x = say(t, 1); want = (b - a - .04) * sr; ls = min(1, want / len(x)); x = say(t, max(.6, ls)); r = max(1, len(x) / want)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', f'atempo={r:.4f}', '-ar', str(SR), '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    print(f'{t} x{1 / ls:.2f}'); put(voz, a + .02, np.frombuffer(raw, np.float32))
def pluck(f, d=.35): t = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-9 * t) + .15 * np.sin(8 * np.pi * f * t) * np.exp(-25 * t)) * np.exp(-11 * t) * np.minimum(1, t * 400)
m = lambda n: 440 * 2 ** ((n - 69) / 12); beat = 60 / 143.55; CH = [(48, 64, 67, 72), (45, 60, 64, 69), (53, 60, 65, 69), (43, 59, 62, 67)]; t, k = 0, 0
while t < A.dur:
    c = CH[(k // 8) % 4]
    if k % 4 == 0: put(mus, t, pluck(m(c[0]), .5) * 1.2)
    if k % 2: [put(mus, t, pluck(m(n)) * .35) for n in c[1:]]
    if k % 8 in (0, 3, 6): put(mus, t, pluck(m(c[1 + k % 3] + 12), .3) * .4)
    k += 1; t = k * beat / 2
for t in POPS: q = np.arange(int(.12 * SR)) / SR; put(fx, t, np.sin(2 * np.pi * (350 * q + 3200 * q * q)) * np.exp(-28 * q) * .5)
rs = np.random.RandomState(1)
for t in CORTES: n = int(.22 * SR); put(fx, t - .1, sosfilt(butter(2, [500, 3500], 'band', fs=SR, output='sos'), rs.randn(n)) * np.hanning(n) * .25)
mix = voz / np.abs(voz).max() * .85 + mus * .13 + fx * .35; mix = np.tanh(mix[:N] * 1.1) * .9; f = min(N, int(.15 * SR)); mix[-f:] *= np.linspace(1, 0, f)
wav = A.out + '.wav'; w = wave.open(wav, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
W, H = 1080, 1920
def sub(im, t):
    s = [x for x in SUBS if x[0] <= t + 1e-3][-1]; a, b, col = s[1:]; full = (a + ' ' + b).strip(); z = 84; F = lambda q: ImageFont.truetype(os.path.join(HERE, 'fonts', 'Montserrat-Black.ttf'), int(q))
    while F(z).getlength(full) > 690: z -= 1
    z *= 1 - .12 * max(0, 1 - (t - s[0]) / .1); f = F(z); x = (W - f.getlength(full)) / 2; d = ImageDraw.Draw(im); y = H * .75
    d.text((x, y), full, font=f, fill='black', stroke_width=11, stroke_fill='black', anchor='lm')
    if a: d.text((x, y), a, font=f, fill='white', anchor='lm'); x += f.getlength(a + ' ')
    if b: d.text((x, y), b, font=f, fill=col, anchor='lm')
nf = int(A.dur * A.fps); miss = [i for i in range(nf) if not os.path.exists(f'{A.frames}/f{i:05d}.jpg')]; assert not miss, f'faltan fotogramas {miss[:5]}'
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-i', wav, '-c:v', 'libx264', '-crf', '19', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', A.out], stdin=subprocess.PIPE)
last = None
for i in range(int(A.dur * 30)):
    n = min(nf - 1, int(i / 30 * A.fps + 1e-6))
    if n != last: base = Image.open(f'{A.frames}/f{n:05d}.jpg').convert('RGB').resize((W, H), Image.LANCZOS); last = n
    im = base.copy(); sub(im, i / 30); ff.stdin.write(im.tobytes())
ff.stdin.close(); assert ff.wait() == 0; os.remove(wav)
