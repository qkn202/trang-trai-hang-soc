#!/bin/bash
# Vẽ 30 bức kính cho trò Kính Màu, từng hình một, bỏ qua hình đã có.
cd "$(dirname "$0")"; export TRAN=420
for n in huongduong bingo cutuyet amtra gatrong snitch nhansam meo buom nam hangsoc xebay phuonghoang huoutrang tauhoa laudai vac choi ong lomi sutu lung daibang ran rong kylan dongho muc noel matran; do for i in 1 2 3; do ./ve.sh k-$n && break; sleep 15; done; done; echo HẾT
