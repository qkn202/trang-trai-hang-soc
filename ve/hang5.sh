#!/bin/bash
# Vẽ nốt các hình còn thiếu, từng hình một. Hết lượt vẽ thì chờ 25 phút rồi thử lại, không gọi dồn. Hỏng vì lý do khác quá 2 lần thì bỏ qua hình đó.
cd "$(dirname "$0")"; export TRAN=420
for n in t-bunhin t-carot t-nang t-hang k-laudai k-vac k-choi k-ong k-lomi k-sutu k-lung k-daibang k-ran k-rong k-kylan k-dongho k-muc k-noel k-matran; do
  i=0; while [ $i -lt 2 ]; do r=$(./ve.sh $n); s=$?; echo "$(date +%H:%M) $r"; [ $s = 0 ] && break
    case "$r" in *TOOL_UNAVAILABLE*|*QUOTA*|*quota*|*RATE*) sleep 1500;; *) i=$((i+1)); sleep 20;; esac; done; done; echo HẾT
