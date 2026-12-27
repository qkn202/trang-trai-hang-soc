#!/bin/bash
# ve.sh <tên> <ảnh tham chiếu...>: vẽ đúng một hình bằng Antigravity. TRAN = số lượt tối đa của đợt.
cd "$(dirname "$0")"; R=~/.claude/skills/generate2dmedia/scripts/route_media.py
n=$1; shift; refs=(); for r in "$@"; do [ -f "$r" ] || { echo "$n thiếu ảnh mẫu $r"; exit 1; }; refs+=(--reference "$r"); done; [ -f out/$n/generated.png ] && { echo "$n đã có"; exit 0; }
s=$(date +%s); rm -rf out/$n
o=$(python3 $R image --prompt-file prompts/$n.txt "${refs[@]}" --size 1024x1024 --out-dir out/$n --route antigravity-cli --project-dir "$PWD" --max-calls ${TRAN:-12} --purpose hang-soc-$n 2>&1 | cut -c1-500); echo "$n: $(( $(date +%s) - s ))s $(echo "$o" | cut -c1-260)"; [ -f out/$n/generated.png ]
