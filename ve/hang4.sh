#!/bin/bash
# Chờ hàng 3 xong rồi vẽ tiếp đồ của Vườn Thủ, từng hình một.
cd "$(dirname "$0")"; export TRAN=420
while pgrep -f hang3.sh > /dev/null; do sleep 10; done
for n in t-bunhin t-carot t-nang t-hang; do for i in 1 2 3; do ./ve.sh $n && break; sleep 15; done; done; echo HẾT
