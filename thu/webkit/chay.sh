#!/bin/bash
# Mở game bằng WebKit (nhân của Safari, iPhone): mở thẳng và trong khung cách ly khác nguồn. Kết quả in ra, ảnh ở ../out/.
cd "$(dirname "$0")"; mkdir -p ../out; mkdir -p "${TMPDIR:-/tmp}/wk-hang-soc-bin"; T=${TMPDIR:-/tmp}/wk-hang-soc-bin/wk-hang-soc; [ "$T" -nt wk.swift ] || swiftc -O wk.swift -o "$T" 2>&1 | grep error:
python3 srv.py & SP=$!; sleep 1; g() { echo "== $1"; perl -e 'alarm 45; exec @ARGV' "$T" "$2" ../out/$3.jpg $4 $5 6; }
(g "mở thẳng" "http://localhost:8791/index.html" wk-thang 390 760 > ../out/wk1.txt 2>&1) & A=$!
(g "khung cách ly khác nguồn" "http://127.0.0.1:8791/me?sb=allow-scripts" wk-khung 390 760 > ../out/wk2.txt 2>&1) & B=$!
(g "khung cách ly, khung 0x0 lúc đầu" "http://127.0.0.1:8791/me?sb=allow-scripts&st=width:0;height:0&ms=2500&js=f.style.cssText%3D'width:100%25;height:100%25'" wk-khong 390 760 > ../out/wk3.txt 2>&1) & C=$!
(g "online, trang HPVN giả (cần npm run dev), vắng 1 giờ" "http://localhost:5173/game/trang-trai-hang-soc/thu/hpvn.html?bao=1" wk-online 390 844 > ../out/wk4.txt 2>&1) & D=$!
(g "trại đã đổi mái và màu (cần npm run dev)" "http://localhost:5173/game/trang-trai-hang-soc/thu/webkit/ao.html" wk-ao 390 844 > ../out/wk5.txt 2>&1) & E=$!
wait $A $B $C $D $E; kill $SP; cat ../out/wk?.txt
