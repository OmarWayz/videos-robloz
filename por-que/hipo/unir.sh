#!/usr/bin/env bash
# Une las escenas del hipo con transiciones. Las escenas 1 a 4 van a 1,1x; el cierre, a velocidad normal.
set -euo pipefail
cd "$(dirname "$0")/../../out"
D=0.2
E=(hipo1.mp4 hipo2.mp4 hipo3.mp4 hipo4.mp4 hipo5.mp4)
T=(circleopen slideleft slideup zoomin)
VEL=(1.1 1.1 1.1 1.1 1)
IN=(); for f in "${E[@]}"; do IN+=(-i "$f"); done
V=""; A=""; v="[s0]"; a="[r0]"; total=0; n=${#E[@]}; mezcla=""
for ((i = 0; i < n; i++)); do
  V+="[$i:v]setpts=PTS/${VEL[$i]},fps=30,settb=AVTB[s$i];"
  A+="[$i:a]atempo=${VEL[$i]}[r$i];"
done
for ((i = 1; i < n; i++)); do
  dur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "${E[$((i-1))]}")
  total=$(awk "BEGIN{print $total+$dur/${VEL[$((i-1))]}-$D}")
  V+="${v}[s$i]xfade=transition=${T[$((i-1))]}:duration=$D:offset=$total[v$i];"
  A+="${a}[r$i]acrossfade=d=$D[a$i];"
  ms=$(awk "BEGIN{printf \"%d\", $total*1000}")
  A+="anoisesrc=d=$D:c=pink:a=0.3:r=44100,highpass=f=600,lowpass=f=5000,afade=t=in:d=0.12,afade=t=out:st=0.12:d=0.08,adelay=$ms:all=1[w$i];"
  v="[v$i]"; a="[a$i]"; mezcla+="[w$i]"
done
V+="${v}null[v]"
A+="${a}${mezcla}amix=inputs=$n:duration=first:normalize=0,alimiter=limit=0.89[a]"
ffmpeg -y -v error "${IN[@]}" -filter_complex "${V};${A}" -map "[v]" -map "[a]" \
  -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 256k -movflags +faststart hipo_completo.mp4
