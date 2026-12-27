#!/bin/bash
# Vẽ lần lượt các hình còn thiếu, hình cần nhất trước.
cd "$(dirname "$0")"; M=out/m1-chao/generated.png; R=out/r1-dung/generated.png
for n in r3-buoc1 r4-buoc2 r5-chay r6-an; do ./ve.sh $n $R; done
./ve.sh a2-mung out/a1-dung/generated.png; ./ve.sh l1-chay $M ref/ron-lun.png; ./ve.sh l2-nem out/l1-chay/generated.png; ./ve.sh c1-dau $M ref/cu.png; ./ve.sh c2-bay out/c1-dau/generated.png
./ve.sh g1-dung $M ref/ga.png; ./ve.sh p1-may $M; echo HẾT
