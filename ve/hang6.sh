#!/bin/bash
# Vẽ đợt 6 theo hang6.txt (hoặc tệp ghi ở HANG), từng hình một. Hết lượt vẽ thì chờ 25 phút rồi thử lại. Hỏng vì lý do khác quá THU lần (mặc định 2, nghỉ NGHI giây giữa hai lần) thì bỏ qua hình đó.
cd "$(dirname "$0")"; export TRAN=700
while read -r n r; do i=0; while [ $i -lt ${THU:-2} ]; do o=$(./ve.sh $n $r </dev/null); s=$?; echo "$(date +%H:%M) $o"; [ $s = 0 ] && break
  case "$o" in *TOOL_UNAVAILABLE*|*QUOTA*|*quota*|*RATE*) sleep 1500;; *) i=$((i+1)); sleep ${NGHI:-20};; esac; done; done < "${HANG:-hang6.txt}"; echo HẾT
