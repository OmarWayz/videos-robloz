#!/usr/bin/env bash
# Une las cuatro escenas de la parte 1 con transiciones y un "whoosh" en cada corte.
set -euo pipefail
cd "$(dirname "$0")/out"
D=0.35
E=(escena1_subtitulos.mp4 escena2_final.mp4 escena3.mp4 escena4.mp4)
T=(zoomin smoothleft fadeblack)
IN=(); for f in "${E[@]}"; do IN+=(-i "$f"); done
V=""; A=""; v="[0:v]"; a="[0:a]"; total=0
for i in 1 2 3; do
  dur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "${E[$((i-1))]}")
  total=$(awk "BEGIN{print $total+$dur-$D}")
  V+="${v}[$i:v]xfade=transition=${T[$((i-1))]}:duration=$D:offset=$total[v$i];"
  A+="${a}[$i:a]acrossfade=d=$D[a$i];"
  ms=$(awk "BEGIN{printf \"%d\", $total*1000}")
  A+="anoisesrc=d=$D:c=pink:a=0.35:r=44100,highpass=f=500,lowpass=f=4500,afade=t=in:d=0.2,afade=t=out:st=0.2:d=0.15,adelay=$ms:all=1[w$i];"
  v="[v$i]"; a="[a$i]"
done
A+="[a3][w1][w2][w3]amix=inputs=4:duration=first:normalize=0,alimiter=limit=0.89[a]"
ffmpeg -y -v error "${IN[@]}" -filter_complex "${V}${A}" -map "[v3]" -map "[a]" \
  -c:v libx264 -crf 22 -preset medium -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 256k -movflags +faststart parte1_completa.mp4
