#!/bin/bash
# Chụp rồi đặt cạnh tranh bản cũ: bash blender/chup.sh <tệp dựng> <ảnh ra.jpg> ten=tranh [a+b=tranh ...]. Chia ba lượt Blender chạy cùng lúc.
cd "$(dirname "$0")/.."; F=$1; RA=$2; shift 2; D=${TMPDIR:-/tmp}/chup-$$; mkdir -p "$D"; N=3; i=0; for c in "$@"; do k=$((i % N)); L[$k]="${L[$k]:+${L[$k]},}${c%%=*}"; i=$((i + 1)); done
for l in "${L[@]}"; do (blender -b --factory-startup -P "blender/$F.py" -- mau "$D" "$l" 2>&1 | grep -E "Error|error:|line [0-9]+, in|not enough|invalid" | head -6) & done; wait
P=(); for c in "$@"; do t=${c%%=*}; P+=("${t%%+*}=${c#*=}"); done; python3 blender/doichieu.py "$D" "$RA" "${P[@]}"; rm -rf "$D"
