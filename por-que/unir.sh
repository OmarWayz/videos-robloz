#!/usr/bin/env bash
# Une las escenas de "¿Por qué?" con transiciones. Con «natural» usa las escenas a la
# velocidad original de la voz; sin nada, las otras y acelera el resultado a 1,1x.
set -euo pipefail
cd "$(dirname "$0")/../out"
D=0.2
if [ "${1:-}" = natural ]; then P=natural; VEL=1; SALIDA=porque_natural.mp4
else P=porque; VEL=1.1; SALIDA=porque_completo.mp4; fi
E=(${P}1.mp4 ${P}2.mp4 ${P}3.mp4 ${P}4.mp4 ${P}5.mp4)
T=(circleopen slideleft slideup zoomin)
IN=(); for f in "${E[@]}"; do IN+=(-i "$f"); done
V=""; A=""; v="[0:v]"; a="[0:a]"; total=0; n=${#E[@]}; mezcla=""
for ((i = 1; i < n; i++)); do
  dur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "${E[$((i-1))]}")
  total=$(awk "BEGIN{print $total+$dur-$D}")
  V+="${v}[$i:v]xfade=transition=${T[$((i-1))]}:duration=$D:offset=$total[v$i];"
  A+="${a}[$i:a]acrossfade=d=$D[a$i];"
  ms=$(awk "BEGIN{printf \"%d\", $total*1000}")
  A+="anoisesrc=d=$D:c=pink:a=0.3:r=44100,highpass=f=600,lowpass=f=5000,afade=t=in:d=0.12,afade=t=out:st=0.12:d=0.08,adelay=$ms:all=1[w$i];"
  v="[v$i]"; a="[a$i]"; mezcla+="[w$i]"
done
V+="${v}setpts=PTS/$VEL,fps=30[v]"
A+="${a}${mezcla}amix=inputs=$n:duration=first:normalize=0,atempo=$VEL,alimiter=limit=0.89[a]"
ffmpeg -y -v error "${IN[@]}" -filter_complex "${V};${A}" -map "[v]" -map "[a]" \
  -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 256k -movflags +faststart "$SALIDA"
