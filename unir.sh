#!/usr/bin/env bash
# Une las escenas de una parte con transiciones y un "whoosh" en cada corte.
# Uso: ./unir.sh [1|2]
set -euo pipefail
cd "$(dirname "$0")/out"
D=0.35
case "${1:-1}" in
  1) E=(escena1_subtitulos.mp4 escena2_final.mp4 escena3.mp4 escena4.mp4); T=(zoomin smoothleft fadeblack) ;;
  # resumen -> detención (destello), -> segunda detención (barrido circular), -> final (fundido a negro)
  2) E=(escena5.mp4 escena6.mp4 escena7.mp4 escena8.mp4); T=(fadewhite circleopen fadeblack) ;;
  *) echo "Uso: $0 [1|2]" >&2; exit 1 ;;
esac
IN=(); for f in "${E[@]}"; do IN+=(-i "$f"); done
V=""; A=""; v="[0:v]"; a="[0:a]"; total=0; n=${#E[@]}; mezcla=""
for ((i = 1; i < n; i++)); do
  dur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "${E[$((i-1))]}")
  total=$(awk "BEGIN{print $total+$dur-$D}")
  V+="${v}[$i:v]xfade=transition=${T[$((i-1))]}:duration=$D:offset=$total[v$i];"
  A+="${a}[$i:a]acrossfade=d=$D[a$i];"
  ms=$(awk "BEGIN{printf \"%d\", $total*1000}")
  A+="anoisesrc=d=$D:c=pink:a=0.35:r=44100,highpass=f=500,lowpass=f=4500,afade=t=in:d=0.2,afade=t=out:st=0.2:d=0.15,adelay=$ms:all=1[w$i];"
  v="[v$i]"; a="[a$i]"; mezcla+="[w$i]"
done
A+="${a}${mezcla}amix=inputs=$n:duration=first:normalize=0,alimiter=limit=0.89[a]"
ffmpeg -y -v error "${IN[@]}" -filter_complex "${V}${A}" -map "$v" -map "[a]" \
  -c:v libx264 -crf 22 -preset medium -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 256k -movflags +faststart "parte${1:-1}_completa.mp4"
