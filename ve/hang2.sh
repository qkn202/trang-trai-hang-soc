#!/bin/bash
# Vẽ đợt 2, bỏ qua hình đã có. Chạy từng hình một: chạy song song thì hai lượt lấy nhầm hình của nhau.
cd "$(dirname "$0")"; export TRAN=420; M=out/m1-chao/generated.png; R=out/r1-dung/generated.png; L=out/l1-chay/generated.png; S=../public/sprites
v(){ local n=$1; shift; for i in 1 2 3; do ./ve.sh $n "$@" && return; sleep 20; done; }
A(){ v n-fred $R; v b-arthur $M; v n-ginny $M $S/villager_ginny_idle.webp; v b-ginny $M; v n-george $R; v b-ron $M; v n-percy $R; v b-percy $M; v n-charlie $R; v b-charlie $M; v n-bill $R; v b-bill $M; v b-george $M; v b-fred $M; v n-harry $M $S/villager_harry_idle.webp; v n-hermione $M $S/villager_hermione_idle.webp; v n-luna $M $S/villager_luna_idle.webp; v n-hagrid $M $S/villager_hagrid_idle.webp; }
B(){ for t in thuong noi nhanh to dao vua; do v t-$t $L; done; for y in buom xuctu bay soi lua sam bi duoc gai vac; do v y-$y $M; done; }
A; B; echo HẾT
