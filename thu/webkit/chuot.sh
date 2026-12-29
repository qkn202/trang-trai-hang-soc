#!/bin/bash
# chuot.sh [thuong|matnha] [trò...]: chơi các trò trong nhân Safari bằng chuột thật. Cần Xcode và máy chủ thử đang chạy (đổi địa chỉ bằng DIA).
cd "$(dirname "$0")" || exit 1
KIEU=${1:-matnha}; shift; TRO=("$@"); [ ${#TRO[@]} -eq 0 ] && TRO=(chiem-thanh go-an kham-ngoc kinh-mau sinh-vat so-hoc soi-tranh vuon-thu xep-ke do-min ban-ca)
DIA=${DIA:-http://localhost:5173/game/trang-trai-hang-soc/index.html}; T=$(mktemp -d "${TMPDIR:-/tmp}/chuot-XXXXXX"); hong=0
swiftc -O chuot.swift -o "$T/chuot" || exit 1
n=0; for t in "${TRO[@]}"; do perl -e 'alarm 45; exec @ARGV' "$T/chuot" "${DIA%index.html}tro/$t.html?stage=5" "$T/$t.jpg" 1000 760 "$PWD/../kichban.js" "$KIEU" > "$T/$t.txt" 2>&1 & n=$((n + 1)); [ $((n % 5)) -eq 0 ] && wait; done; wait
for t in "${TRO[@]}"; do if grep -q "KHÔNG ĂN\|LỖI" "$T/$t.txt" || ! grep -q "ăn [1-9]" "$T/$t.txt"; then hong=1; echo "HỎNG $t"; cat "$T/$t.txt"; else echo "đạt  $t $(tail -1 "$T/$t.txt")"; fi; done
exit $hong
