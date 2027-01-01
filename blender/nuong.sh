#!/bin/bash
# Nướng và nén lại các bộ mô hình, ba lượt Blender chạy cùng lúc: bash blender/nuong.sh [nha vuon kyniem ...]; bỏ trống là làm cả 29 bộ.
cd "$(dirname "$0")/.."; N=${TMPDIR:-/tmp}/nuong-nhat-ky; mkdir -p "$N"
mot() { t=$1; case $t in nha) f=hangsoc;; khudat|trangtri) f=dodung; export BO=$t;; lon1|lon2) f=monlon; export BO=$t;; xom1|xom2) f=xom; export BO=$t;; mairom|maivay|maico) f=mainha; export BO=$t;; tet|tetqua) f=tet; export BO=$t;; hog1|hogqua) f=hog; export BO=$t;; *) f=$t;; esac
  s=$SECONDS; blender -b --factory-startup -P "blender/$f.py" -- xuat 2048 > "$2/$t.log" 2>&1; if grep -qE "Traceback|Error" "$2/$t.log"; then echo "$t HONG"; grep -E "Error|line [0-9]+, in" "$2/$t.log" | head -5; else python3 blender/nen.py "$t" > "$2/$t-nen.log" 2>&1 && echo "$t xong $((SECONDS - s)) giay: $(grep -E 'KB' "$2/$t-nen.log" | tr '\n' ' ')" || { echo "$t nen HONG"; tail -3 "$2/$t-nen.log"; }; fi; }
export -f mot; printf '%s\n' "${@:-nha vuon kyniem suasang hoimua khudat trangtri lon1 lon2 chuongba hoican bepmolly cuoi anh floo giong moccap luatrai mairom maivay maico xom1 xom2 minphale bansuoi tet tetqua hog1 hogqua}" | tr ' ' '\n' | xargs -P 3 -I{} bash -c 'mot {} '"$N"
