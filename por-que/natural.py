"""Sonido de una escena a la velocidad original de la voz: python natural.py ESCENA voz.wav salida.wav

Usa sonidoN.py, moviendo cada efecto al mismo ritmo que la imagen (ver Natural.tsx)."""
import re
import sys
from pathlib import Path

K, VOZ = 1.1, 0.2
n, entrada, salida = sys.argv[1:]
codigo = Path(__file__).with_name(f"sonido{n}.py").read_text()
dur = float(re.search(r"N = int\(([\d.]+) \* q\)", codigo)[1])
nueva = round((round(dur * 30) - 6) * K + 6) / 30


def cambiar(patron, por):
    global codigo
    codigo, veces = re.subn(patron, por, codigo)
    assert veces, patron


cambiar(r"N = int\([\d.]+ \* q\)", f"N = int({nueva} * q)")
cambiar(r"i = int\(s \* q\)", f"i = int(max(0, (s - {VOZ}) * {K} + {VOZ}) * q)")
cambiar(rf"\({dur} - T\({dur}\)\)", f"({nueva} - T({nueva}))")
sys.argv = ["", entrada, salida]
exec(compile(codigo, f"sonido{n}", "exec"))
