import{o as Kt,p as ga,q as Y,h as St,t as ma,u as Re,_ as ba,v as ua,e as ya,w as Os,x as va,g as ha,y as ls,z as fa,A as Sa,B as hs,d as $a,H as wa,i as Ta,C as Ve,D as fs,f as Ca,E as ka,F as Fs,G as _s}from"./hpvn-platform-Cu5gHr9c.js";import{M as Ss,c as Ae,g as ie,G as Ct,p as re,F as Te,P as Ne,z as Ht,aC as cs,v as Pe,d as Je,Z as dt,r as ds,o as nt,av as xa,f as pe,w as Ma,ah as Lt,a as ce,q as $s,k as La,aD as Qt,$ as Aa,b as ze,al as qa,L as Xt,a4 as Pa,af as Ea,ar as Ba,_ as Vs,am as Ha,an as Ia,Y as At,aw as Da,H as et,S as Ra,aE as Na,ad as ws}from"./game-data-DBs4dBYb.js";import{bV as he,bW as kt,bX as ut,bY as Oa,ai as Gs,bZ as Fa,b_ as _a,b$ as Us,c0 as zs,k as ps,c1 as Va,c2 as Ts,c3 as Ga,b0 as Ua,b1 as za,c4 as ja,c5 as Yt,c6 as js,b7 as Wa,b8 as Ka,b6 as Qa,b5 as Xa,b2 as Ya,b3 as Za,b4 as Ja,c7 as en,c8 as Ge,aR as Cs,c9 as tn,aT as _t,ca as Vt,cb as tt,aS as sn,cc as an,af as ks,a1 as Zt,cd as nn,ce as it,Y as qe,bD as on,cf as rn,cg as qt,ch as ln,$ as ot,_ as yt,ci as $t,d as cn,cj as Gt,ck as xs,cl as dn,A as pn,a4 as gn,cm as mn,cn as bn}from"./sim-foundation-Cf8hzanx.js";import{k as un,l as yn,m as vn,n as hn}from"./sim-core-Ci5gSriX.js";import{F as gt,j as xt,o as fn,n as Sn,p as $n,M as We,a as It,f as wn,g as Tn,V as Cn}from"./sim-data-CXNldIRy.js";import{bl as st,bm as kn,bn as xn,bo as Mn,bp as Ln,bq as An,S as qn,br as Ms,bs as Ls,bt as Pn,bu as As}from"./sim-world-D-jJXWWz.js";import{t as En}from"./engine-B9_iIrsZ.js";function g(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Pt=["path","shop","creature","decor"];function Bn(e){return e.isZooFence||e.id==="burrow_stone_rune_fence"||e.id==="halloween_arch"||e.id==="hogsmeade_stone_bridge"||e.id==="floo_fireplace_gate"?"fences":e.isBench||e.id==="floating_candles_post"||e.id==="patronus_ward_lantern"?"lights":e.isFarmlandPlot||e.connectableGroup||e.id==="burrow_apple_orchard"||e.id==="whomping_willow"||e.id==="burrow_oak_tree"||e.id==="burrow_pine_tree"||e.id==="burrow_magic_tree"?"nature":"landmarks"}const Hn=new Set(["path_cobble","path_snow_brick","path_wood_pier","marble_bench","floating_candles_post","patronus_ward_lantern","burrow_stone_rune_fence"]);function De(e){return!!e.yuleCollection||e.id.startsWith("yule_")||e.id==="snowy_pines"}function Ws(e){return e.spriteKey?`/trang-trai-hang-soc/sprites/${e.spriteKey}.webp`:Hn.has(e.id)?`/trang-trai-hang-soc/paintings/catalog/${e.id}.webp`:null}function le(e){e.selectedCatalogItem=null,e.moveModeActive=!1,e.moveKeepActiveAfterDrop=!1,e.quickStashBrushActive=!1,e.movingBuildingUid=null,e.bulldozerActive=!1,e.pincerActive=!1,e.pincerPicked=null,e.pendingTouchTile=null,e.onBuildStateReset?.()}const In=12;function _i(){return[]}function Vi(e,t){return[t,...e.filter(s=>s!==t)].slice(0,In)}const vt=[{mode:"none",label:"Nhiệt"},{mode:"cleanliness",label:"Vệ Sinh"},{mode:"wonder",label:"Kỳ Diệu"},{mode:"biome",label:"Sinh Thái"}],Dn=[".aaa-codex-scroll",".feast-tier-list",".nb-log-list"];function pt(e){if(!e)return{boxTop:0,parentTop:0,dialogTop:0,innerScrollTops:[]};const t=e.parentElement,i=e.closest("dialog"),s=[];for(const n of Dn){const a=e.querySelector(n);a&&a.scrollTop>0&&s.push({selector:n,top:a.scrollTop})}return{boxTop:e.scrollTop,parentTop:t?t.scrollTop:0,dialogTop:i?i.scrollTop:0,innerScrollTops:s}}function Ke(e,t,i=!1){if(!e)return;const s=e.parentElement,n=e.closest("dialog");if(i){e.scrollTop=0,s&&(s.scrollTop=0),n&&(n.scrollTop=0);return}t.boxTop>0&&(e.scrollTop=t.boxTop),s&&t.parentTop>0&&(s.scrollTop=t.parentTop),n&&t.dialogTop>0&&(n.scrollTop=t.dialogTop);for(const a of t.innerScrollTops){const c=e.querySelector(a.selector);c&&(c.scrollTop=a.top)}}function Gi(e){const t=document.createElement("div");t.className="hud-shell-root",t.innerHTML=`
      <div id="hudFrameTop" class="hud-frame-top">
        <!-- KHU VƯỜN HAGRID × HANG SÓC COMPACT SINGLE-ROW TOP HUD -->
        <header class="ts-top-hud hg-top-hud">
          <!-- 1. TOP-LEFT: Level Ring + Unified Supplies Pill -->
          <div class="ts-hud-topleft hg-top-left">
            <button
              id="btnOpenRoadmap"
              type="button"
              class="hg-level-btn"
              aria-label="Hồ sơ cấp độ và lộ trình 100 cấp"
              title="Cấp Độ Điền Trang &amp; Lộ Trình 100 Cấp"
            >
              <span class="hg-level-ring" aria-hidden="true">
                <span id="lblLevelNum" data-fly-target="xp" class="hg-level-num">1</span>
              </span>
              <span class="sr-only-hud">
                <span id="lblTitle">Người Khai Hoang</span>
                <span id="barLevelTopFill"></span>
                <span id="xpBarShell"><span id="barXpFill"></span><span id="lblXpFraction">0/200</span></span>
              </span>
            </button>

            <div class="hg-supplies-pill" role="group" aria-label="Tài nguyên điền trang">
              <button
                id="chipHudSickle"
                data-fly-target="galleons"
                type="button"
                class="hg-res-item"
                aria-label="Sickle — Sổ Cái và Quầy Gringotts"
                title="Sổ Cái &amp; Quầy Gringotts"
              >
                <span class="hg-res-glyph hg-glyph-coin" aria-hidden="true">S</span>
                <span id="lblSickle" class="hg-res-val">1.450</span>
                <span id="btnPlusSickle" class="sr-only-hud">+</span>
              </button>

              <span
                id="btnHudSandChip"
                data-fly-target="sand"
                class="hg-res-item is-readonly"
                aria-label="Cát Thời Gian"
                title="Cát Thời Gian"
              >
                <span class="hg-res-glyph hg-glyph-gem" aria-hidden="true">◆</span>
                <span id="lblSand" class="hg-res-val">28</span>
                <span id="btnPlusSand" class="sr-only-hud">+</span>
              </span>

              <span
                id="btnHudMinigameHub"
                data-fly-target="stars"
                class="hg-res-item is-readonly"
                aria-label="Sao Phép Thuật"
                title="Sao Phép Thuật"
              >
                <img src="/trang-trai-hang-soc/sprites/m3_icon_star.webp" alt="" class="hg-res-star-img" aria-hidden="true" />
                <strong id="lblHudHubStars" class="hg-res-val">3</strong>
                <span id="lblHudHubTrial" class="sr-only-hud"></span>
              </span>

              <button
                id="btnHudActiveBuilds"
                type="button"
                class="hg-res-item hg-res-build hidden"
                aria-label="Công trình đang xây dựng"
                title="Đang xây"
              >
                <span aria-hidden="true">🔨</span>
                <span id="lblActiveBuilds" class="hg-res-val">0</span>
              </button>
            </div>
          </div>

          <div id="tsParchmentBanner" class="sr-only-hud" aria-hidden="true">
            <span id="lblParkRibbonName">Hang Sóc</span>
          </div>

          <!-- 3. TOP-RIGHT: Hagrid's Farm Round Brass Buttons (Kho · Floo/Bạn Bè · Menu Vườn) -->
          <div class="ts-hud-topright hg-top-actions">
            <button
              id="chipHudBarn"
              type="button"
              class="hg-round-btn"
              aria-label="Mở Kho Nông Sản và Xưởng Chế Biến"
              title="Kho Nông Sản &amp; Xưởng Chế Biến Hang Sóc"
            >
              <span class="hg-round-frame" aria-hidden="true">
                <svg viewBox="0 0 42 42" class="hg-round-svg" aria-hidden="true">
                  <path d="M5 18 L21 6 L37 18 L34 18 L34 36 L8 36 L8 18 Z" fill="#d94632" stroke="#231f2e" stroke-width="2.6" stroke-linejoin="round"/>
                  <path d="M4 19 L21 6 L38 19" fill="none" stroke="#f7e6c4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                  <rect x="14" y="21" width="14" height="15" fill="#992315" stroke="#f7e6c4" stroke-width="1.8"/>
                  <path d="M14 21 L28 36 M28 21 L14 36" stroke="#f7e6c4" stroke-width="1.8"/>
                </svg>
              </span>
              <small id="lblStorageBarn" class="hg-round-count">42/60</small>
              <span id="btnOpenStorageBarn" class="sr-only-hud">Kho</span>
            </button>

            <button
              id="btnOpenNeighbors"
              data-fly-target="friendship"
              data-unlock-feature="events_and_social"
              data-unlock-level="3"
              type="button"
              class="hg-round-btn"
              aria-label="Mạng Floo và Thăm Vườn Bạn Bè"
              title="Mạng Floo &amp; Thăm Vườn Bạn Bè (Phím N)"
            >
              <span class="hg-round-frame" aria-hidden="true">
                <img src="/trang-trai-hang-soc/sprites/ui_icon_staff.webp" alt="" class="hg-round-img" aria-hidden="true" />
              </span>
              <span id="badgeNeighborCount" class="hg-round-badge hidden">1</span>
              <span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;bottom:-4px;right:-4px;padding:1px 5px;border-radius:999px;background:rgba(20,38,29,0.94);border:1px solid rgba(244,198,104,0.65);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.2;pointer-events:none;white-space:nowrap;">Cấp 3</span>
            </button>

            <button
              id="btnToggleManageMenu"
              type="button"
              class="hg-round-btn hg-menu-btn"
              aria-label="Menu khu vườn"
              aria-expanded="false"
              aria-controls="managePopoverMenu"
              title="Menu Khu Vườn (Bản Đồ, Lễ Hội, Cúp Nhà, Sổ Tay, Đổi Game &amp; Cài Đặt)"
            >
              <span class="hg-round-frame" aria-hidden="true">
                <svg viewBox="0 0 36 36" class="hg-round-svg" aria-hidden="true">
                  <rect x="8.5" y="8.5" width="7.8" height="7.8" rx="2.2" fill="#f5d69a"/>
                  <rect x="19.7" y="8.5" width="7.8" height="7.8" rx="2.2" fill="#f5d69a"/>
                  <rect x="8.5" y="19.7" width="7.8" height="7.8" rx="2.2" fill="#f5d69a"/>
                  <rect x="19.7" y="19.7" width="7.8" height="7.8" rx="2.2" fill="#f5d69a"/>
                </svg>
              </span>
              <span id="badgeManageMenuDot" class="hg-round-badge hidden">!</span>
            </button>
          </div>
        </header>

        <!-- MENU KHU VƯỜN (PHONG CÁCH VƯỜN HAGRID — GỌN GÀNG, RÕ RÀNG, ĐẦY ĐỦ BẢN ĐỒ & ĐỔI GAME) -->
        <nav id="managePopoverMenu" class="hud-floating-popover hg-garden-menu hidden" aria-label="Menu khu vườn">
          <div class="hg-menu-head">
            <div class="hg-menu-brand">
              <span class="hg-menu-seal" aria-hidden="true">🌿</span>
              <div>
                <strong class="hg-menu-title">Menu Khu Vườn</strong>
                <small class="hg-menu-sub">Hang Sóc &amp; Hogsmeade</small>
              </div>
            </div>
            <button id="btnCloseManageMenu" type="button" class="hpvn-menu-close" aria-label="Đóng">✕</button>
          </div>

          <div
            id="hgMenuNextUnlock"
            class="hg-menu-next-unlock hidden"
            role="status"
            aria-live="polite"
            style="padding:6px 10px;margin-bottom:8px;border-radius:10px;background:rgba(244,198,104,0.14);border:1px solid rgba(244,198,104,0.42);color:var(--hs-brass-bright, #fde68a);font-size:12px;font-weight:700;line-height:1.3;"
          >
            <span id="hgMenuNextUnlockText">✨ Cấp 3 mở khóa: Lễ Hội, Hàng Xóm &amp; Vali</span>
          </div>

          <div class="manage-status-strip hg-menu-status">
            <span id="btnHudStarChip" class="stat-chip" title="Sao Phép Thuật"><img src="/trang-trai-hang-soc/sprites/m3_icon_star.webp" alt="" class="m3-inline-icon" /> <span id="lblPuzzleStars">3</span></span>
            <span id="btnHudHeartChip" class="stat-chip" title="Tim Bùa Gặt"><img src="/trang-trai-hang-soc/sprites/m3_icon_heart.webp" alt="" class="m3-inline-icon" /> <span id="lblPuzzleHearts">5/5</span></span>
            <button id="btnHappySmiley" type="button" class="stat-chip stat-chip-btn" title="Sổ Cái">Vui <span id="lblWonder">4.5</span></button>
            <span id="lblFestival" class="stat-chip chip-fest hidden">🎃</span>
            <button id="lblClock" type="button" class="stat-chip stat-chip-btn chip-clock chip-clock-btn" aria-expanded="false" aria-controls="weatherPopoverMenu">--:--</button>
          </div>

          <!-- Sự kiện, Bản đồ & Cài đặt (gọn 2 hàng × 3 ô, bỏ trùng lối tắt đã có trên thanh HUD trên cùng) -->
          <p class="hg-menu-group" id="hgMenuGroupPlaces">Sự kiện &amp; Bản đồ</p>
          <div class="hg-menu-grid" role="group" aria-labelledby="hgMenuGroupPlaces">
            <button id="btnOpenHarvestFeast" type="button" data-unlock-feature="events_and_social" data-unlock-level="3" class="hg-menu-node hg-menu-node-featured" title="Đại Tiệc Mùa Gặt, Hội Chợ Ruy-Băng &amp; Bảng Đa Nhiệm">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Lễ Hội &amp; Hội Chợ</span>
              <span id="badgeFeastCount" class="badge-dot hidden">1</span>
              <span id="badgeManageFeastCount" class="sr-only-hud hidden">0</span>
              <span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 5px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.2;pointer-events:none;">Cấp 3</span>
            </button>
            <button id="btnOpenAlbum" type="button" class="hg-menu-node" title="Hồ Sơ, Cúp 4 Nhà &amp; Bảng Xếp Hạng">
              <span class="hg-menu-medal" aria-hidden="true">🏆</span>
              <span class="hg-menu-label">Hồ Sơ &amp; BXH</span>
              <span id="badgeCardCount" class="badge-dot hidden">!</span>
            </button>
            <button id="btnOpenWorldMap" type="button" class="hg-menu-node" title="Đại Bản Đồ 10 Vùng Đất &amp; Lộ Trình 100 Cấp">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/trang-trai-hang-soc/sprites/ui_icon_world_map.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Bản Đồ</span>
            </button>
            <button id="btnOpenSuitcase" type="button" data-unlock-feature="events_and_social" data-unlock-level="3" class="hg-menu-node" title="Vali Bảo Tồn Sinh Vật Huyền Bí (Phím B)">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/trang-trai-hang-soc/sprites/ui_icon_suitcase.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Vali Thú</span>
              <span id="badgeSuitcaseCount" class="badge-dot hidden">0</span>
              <span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 5px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.2;pointer-events:none;">Cấp 3</span>
            </button>
            <button id="btnOpenMenuSeedQuiz" type="button" class="hg-menu-node" title="Sổ Tay Cổ Ngữ &amp; Học Viện Thần Chú Đa Ngữ">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/trang-trai-hang-soc/sprites/ui_notebook.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Sổ Tay</span>
            </button>
            <button id="btnOpenSettings" type="button" class="hg-menu-node" title="Cài Đặt Âm Nhạc, Thời Tiết &amp; Lưu Game">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/trang-trai-hang-soc/sprites/ui_settings_gear.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Cài Đặt</span>
            </button>
          </div>

          <p class="hg-menu-group" id="hgMenuGroupHogwartsLife">Nhật Báo · Tàu Express · Dobby · Câu Cá</p>
          <div class="hg-menu-games-pills" role="group" aria-labelledby="hgMenuGroupHogwartsLife">
            <button id="btnOpenDailyProphet" type="button" class="hg-game-pill" title="Nhật Báo Tiên Tri hằng ngày — Buff mùa vụ, Món Hót &amp; Nhiệm vụ liên thông">
              Nhật Báo <span id="badgeProphetCount" class="badge-dot hidden">1</span>
            </button>
            <button id="btnOpenHogwartsExpress" type="button" class="hg-game-pill" title="Chuyến Tàu Hogwarts Express — Chất 3 toa hàng &amp; nhờ Nhà chất hộ">
              Express <span id="badgeExpressCount" class="badge-dot hidden">1</span>
            </button>
            <button id="btnOpenDobbyHelper" type="button" class="hg-game-pill" title="Trợ Lý Gia Tinh Dobby — Tự tưới ruộng, chăm chuồng &amp; gom giỏ nông sản">
              Dobby <span id="badgeDobbyCount" class="badge-dot hidden">1</span>
            </button>
            <button id="btnOpenRiverFishing" type="button" class="hg-game-pill" title="Bến Câu Cá Sông Ottery — Chế mồi phép &amp; câu 8 loài thủy quái sông">
              Câu Cá
            </button>
          </div>

          <!-- Khảo Thí & Giải Trí: 6 môn Cúp Nhà (2 hàng × 3 ô) + 2 Bonus Arcade (1 hàng × 2 ô cân đối) -->
          <p class="hg-menu-group" id="hgMenuGroupGames">Khảo Thí &amp; Giải Trí</p>
          <div class="hg-menu-games-pills hg-menu-games-pills-mixed" role="group" aria-labelledby="hgMenuGroupGames">
            <button id="btnOpenMatch3" type="button" data-switch-minigame="match3" class="hg-game-pill" title="Bùa Gặt Honeydukes — ${Ss.toLocaleString("vi-VN")} Màn (Phím J)">
              Bùa Gặt <small id="lblMatch3Lv" class="sr-only-hud">1/${Ss}</small>
            </button>
            <button id="btnOpenPuzzleArcade" type="button" data-switch-minigame="caro" class="hg-game-pill" title="Dò Mìn Phép Thuật — ${Ae.toLocaleString("vi-VN")} Màn (Phím K)">
              Dò Mìn <small id="lblArcadeTowerLv" class="sr-only-hud">0/${Ae*5}</small>
            </button>
            <button type="button" data-switch-minigame="sudoku" class="hg-game-pill" aria-label="Số Học Huyền Bí" title="Số Học Huyền Bí — ${Ae.toLocaleString("vi-VN")} Màn">Số Học</button>
            <button type="button" data-switch-minigame="blocks" class="hg-game-pill" aria-label="Sinh Vật Huyền Bí" title="Sinh Vật Huyền Bí — ${Ae.toLocaleString("vi-VN")} Màn">Sinh Vật</button>
            <button type="button" data-switch-minigame="jigsaw" class="hg-game-pill" aria-label="Tranh Ghép Phép Thuật" title="Tranh Ghép Phép Thuật — ${Ae.toLocaleString("vi-VN")} Màn">Tranh Ghép</button>
            <button type="button" data-switch-minigame="chess" class="hg-game-pill" aria-label="Bắn Cá Hồ Đen" title="Bắn Cá Hồ Đen — ${Ae.toLocaleString("vi-VN")} Màn">Bắn Cá</button>
            <button type="button" data-switch-minigame="block_blast" data-unlock-feature="derby_and_bonus" data-unlock-level="4" class="hg-game-pill hg-game-pill-bonus" aria-label="Khảm Ngọc Phép" title="Khảm Ngọc Phép — Rút ngắn ủ xưởng &amp; rơi Phích Cắm">Khảm Ngọc<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 4</span></button>
            <button type="button" data-switch-minigame="pvz" data-unlock-feature="derby_and_bonus" data-unlock-level="4" class="hg-game-pill hg-game-pill-bonus" aria-label="Vườn Thủ Hang Sóc" title="Vườn Thủ Hang Sóc — Tưới ruộng tự động &amp; Bình Sương Mai">Vườn Thủ<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 4</span></button>
          </div>

          <p class="hg-menu-group" id="hgMenuGroupTools">Tiện ích</p>
          <div class="hg-menu-tools-row" role="group" aria-labelledby="hgMenuGroupTools">
            <button id="btnAccioAll" type="button" class="brass-btn gold-cta" title="Phép Accio gom toàn bộ nông sản, bánh &amp; Sickle">Accio</button>
            <button id="btnMenuLayoutEdit" type="button" data-unlock-feature="layout_and_photo" data-unlock-level="5" aria-pressed="false" class="brass-btn" title="Chế độ quy hoạch toàn cảnh (Lưu/Hủy nháp &amp; 3 bản vẽ)">Quy hoạch<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 5</span></button>
            <button id="btnPhotoMode" type="button" data-unlock-feature="layout_and_photo" data-unlock-level="5" class="brass-btn" aria-label="Chế độ chụp ảnh (Phím P)" title="Ẩn giao diện để chụp ảnh (Phím P)">Ảnh<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 5</span></button>
          </div>

          <details class="hg-menu-more">
            <summary class="hg-menu-more-summary">Thêm công cụ &amp; lối tắt</summary>
            <div class="hg-menu-tools-row hg-menu-more-grid" role="group" aria-label="Công cụ hiển thị và lối tắt phụ">
              <button id="btnToggleQuestTrackerHud" type="button" class="brass-btn" aria-pressed="false" title="Ghim bảng nhiệm vụ">Ghim NV</button>
              <button id="btnToggleMinimapHud" type="button" class="brass-btn" aria-pressed="false" title="Hiện/ẩn Radar thu nhỏ">Radar</button>
              <button id="btnCycleHeatmap" type="button" class="brass-btn" aria-pressed="false" title="Bật lớp màu Bản Đồ Nhiệt">Nhiệt</button>
              <button id="btnMenuRotateCam" type="button" class="brass-btn" title="Xoay góc nhìn bản đồ 90° (Phím Q / E)">Bắc</button>
              <button id="btnMenuCutaway" type="button" aria-pressed="false" class="brass-btn" title="Nhìn xuyên nhà cao (Phím V)">Xuyên</button>
              <button id="btnMenuGrid" type="button" aria-pressed="false" class="brass-btn" title="Bật/Tắt lưới ô">Lưới</button>
              <button id="btnMenuStrollMode" type="button" aria-pressed="false" class="brass-btn" title="Chế độ đi dạo nhập vai trong thung lũng">Đi dạo</button>
              <button id="btnManageToggleHudRollup" type="button" class="brass-btn" aria-pressed="false" title="Cuộn gọn thanh HUD quanh màn hình (Phím H)">Ẩn HUD</button>
              <button type="button" data-switch-minigame="seedquiz" class="hg-game-pill" aria-label="Học Viện Thần Chú">Thần Chú</button>
              <button id="btnOpenWorkshop" type="button" class="brass-btn" title="Kho Nông Sản, Xưởng Chế Biến &amp; Tàu Hàng">Kho Xưởng <span id="badgeWorkshopCount" class="badge-dot hidden">!</span></button>
              <button id="btnManageOpenNeighbors" type="button" data-unlock-feature="events_and_social" data-unlock-level="3" class="brass-btn" title="Cổng Floo &amp; Thăm Vườn Bạn Bè (Phím N)">Thăm Vườn <span id="badgeManageNeighborCount" class="badge-dot hidden">!</span><span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 3</span></button>
              <button id="btnOpenFinance" type="button" class="brass-btn" title="Sổ Cái Tài Chính &amp; Quầy Gringotts">Sổ Cái</button>
            </div>
          </details>

          <!-- HPVN: preserved screen-reader / script shims -->
          <button id="btnOpenZones" type="button" class="sr-only-hud" tabindex="-1" aria-hidden="true">Bản Đồ</button>
          <button id="btnToggleHudRollup" type="button" class="sr-only-hud" tabindex="-1" aria-hidden="true"><svg><path id="svgHudRollupChevron" d="M13.5 23 L18 18.5 L22.5 23"/></svg></button>
          <button id="btnManageOpenFeast" type="button" class="sr-only-hud" tabindex="-1" aria-hidden="true">Lễ Hội</button>
        </nav>

        <!-- COZY PROGRESSIVE-DISCLOSURE POPOVER 2: LIVE WEATHER FORECAST & PARK SPEED -->
        <div id="weatherPopoverMenu" class="hud-floating-popover hidden" role="region" aria-label="Dự báo thời tiết và tốc độ công viên"></div>

        <!-- YULE EVENT BANNER -->
        <button id="yuleEventBanner" type="button" class="yule-event-banner hidden" aria-label="Mở nhiệm vụ Yule">
          <img class="yule-event-banner-img" src="/trang-trai-hang-soc/sprites/yule_blue_spruce_starlight.webp" alt="" aria-hidden="true" draggable="false" />
          <span><strong id="yuleEventBannerTitle">Yule</strong><small id="yuleEventBannerTask"></small></span>
          <span id="yuleEventBannerProgress" class="yule-event-banner-progress"></span>
        </button>

        <!-- DRAGGABLE FLOATING BANNER -->
        <div id="floatingModeBanner" class="parchment-dark floating-action-banner hidden">
          <span
            id="floatingBannerGrip"
            class="drag-handle drag-grip hidden"
            tabindex="0"
            role="button"
            aria-label="Kéo hoặc nhấn phím mũi tên để di chuyển thanh điều khiển nổi"
            title="Kéo hoặc dùng phím mũi tên để di chuyển"
          >⠿</span>
          <span id="floatingBannerText" class="floating-banner-text"></span>
          <div class="floating-banner-btns">
            <button id="btnFloatingAutoPlace" type="button" class="brass-btn gold-cta hidden" style="padding:4px 10px;font-size:12px;">⚡ Đặt Ngay</button>
            <button id="btnFloatingSecondary" type="button" class="brass-btn hidden" style="padding:4px 8px;font-size:12px;"></button>
            <button id="btnFloatingSwap" type="button" class="brass-btn hidden" style="padding:4px 8px;font-size:12px;"></button>
            <button id="btnFloatingExit" type="button" class="brass-btn gold-cta" aria-label="Thoát" style="padding:4px 8px;font-size:12px;">✕</button>
          </div>
        </div>

        <div class="hud-side-row">
          <!-- LEFT QUEST TRACKER (Hidden by default in clean Township view; toggleable) -->
          <aside id="questTrackerPanel" class="parchment-panel quest-tracker hidden" aria-label="Nhiệm vụ đang làm">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div class="hs-section-title">🦉 Nhiệm Vụ</div>
              <button id="btnToggleQuestCollapse" type="button" class="brass-btn" aria-label="Thu gọn hoặc mở rộng nhiệm vụ" aria-expanded="${!e.questCollapsed}" style="padding:3px 9px;font-size:12px;">${e.questCollapsed?"+":"–"}</button>
            </div>
            <div id="questTrackerBody" class="${e.questCollapsed?"hidden":""}"></div>
          </aside>
        </div>
      </div>

      <!-- TOUCH PLACEMENT CONFIRM BAR (App Store Mobile/Tablet UX) -->
      <div id="touchConfirmBar" class="parchment-dark touch-confirm-bar hidden">
        <span id="lblTouchConfirm" style="font-size:13px;font-weight:700;color:#fde68a;"></span>
        <button id="btnTouchConfirmOk" type="button" class="brass-btn gold-cta" aria-label="Đặt">✓</button>
        <button id="btnTouchRotate" type="button" class="brass-btn" aria-label="Xoay">↻</button>
        <button id="btnTouchStash" type="button" class="brass-btn hidden" aria-label="Cất vào kho" title="Cất vào Kho Trang Trí (0 Sickle)">Cất</button>
        <button id="btnTouchCancel" type="button" class="brass-btn" aria-label="Hủy">✕</button>
      </div>

      <!-- INTERACTIVE ISOMETRIC MINIMAP (Tucked cleanly until requested) -->
      <div id="minimapWrap" class="parchment-dark minimap-wrap ts-minimap-docked hidden">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span class="minimap-title">🧭 Radar</span>
          <button id="btnToggleMinimap" type="button" class="brass-btn" aria-label="Thu gọn hoặc mở rộng bản đồ thu nhỏ" aria-expanded="${!e.minimapCollapsed}" style="padding:2px 7px;font-size:12px;">${e.minimapCollapsed?"+":"–"}</button>
        </div>
        <canvas id="minimapCanvas" class="${e.minimapCollapsed?"hidden":""}" width="168" height="102" aria-label="Bản đồ thu nhỏ công viên"></canvas>
      </div>

      <!-- PHOTO MODE FLOATING BAR -->
      <div id="photoModeBar" class="parchment-dark photo-mode-bar hidden">
        <span style="font-size:13px;font-weight:700;color:#fde68a;">Chụp ảnh</span>
        <button id="btnSavePhotoPng" type="button" class="brass-btn gold-cta">🔥 Floo</button>
        <button id="btnSaveYulePostcard" type="button" class="brass-btn yule-postcard-btn" title="Gửi ảnh thiệp Giáng Sinh khung thông tuyết qua Mạng Floo">Khung Thiệp</button>
        <button id="btnExitPhoto" type="button" class="brass-btn" aria-label="Thoát chế độ chụp ảnh">✕</button>
      </div>

      <!-- BUILDER LAYOUT EDIT MODE FLOATING BAR -->
      <div id="layoutEditBar" class="parchment-dark photo-mode-bar hidden" role="toolbar" aria-label="Chế độ quy hoạch toàn cảnh">
        <span class="layout-edit-title">🔨 Quy hoạch</span>
        <button id="btnEditQuickStash" type="button" class="brass-btn" aria-pressed="false" title="Bật cọ Cất 1 chạm: chạm bất kỳ công trình/trang trí nào để cất nhanh vào Kho">📦 Cất 1 chạm</button>
        <button id="btnEditOpenStash" type="button" class="brass-btn" title="Mở khay Kho Trang Trí để đặt lại công trình đã cất (0 Sickle)">🎒 Kho (0)</button>
        <button id="btnEditUndo" type="button" class="brass-btn layout-edit-icon-btn" title="Hoàn tác thao tác quy hoạch">↩</button>
        <button id="btnEditRedo" type="button" class="brass-btn layout-edit-icon-btn" title="Làm lại thao tác quy hoạch">↪</button>
        <button type="button" data-edit-preset="layout_1" class="brass-btn">Bản 1</button>
        <button type="button" data-edit-preset="layout_2" class="brass-btn">Bản 2</button>
        <button type="button" data-edit-preset="layout_3" class="brass-btn">Bản 3</button>
        <button id="btnEditSavePreset" type="button" class="brass-btn" title="Lưu bố cục hiện tại vào ô bản vẽ đang chọn">Lưu bản</button>
        <button id="btnEditStashAll" type="button" class="brass-btn">📦 Cất TT</button>
        <button id="btnEditRestoreAll" type="button" class="brass-btn">🌸 Bày lại</button>
        <button id="btnEditCommit" type="button" class="brass-btn gold-cta">✓ Lưu</button>
        <button id="btnEditCancel" type="button" class="brass-btn" title="Hoàn nguyên về trước khi quy hoạch">✕ Hủy</button>
      </div>

      <!-- COMPACT RESTORE PILL WHEN HUD IS ROLLED UP -->
      <button
        id="btnHudRoundOrb"
        type="button"
        class="hud-round-orb-btn hidden"
        aria-pressed="false"
        aria-label="Hiện giao diện HUD"
      >
        <span id="lblHudRoundOrbTag" class="hud-round-orb-tag">Hiện HUD</span>
      </button>

      <!-- TOAST STACK -->
      <div id="toastStack" class="owl-toast-stack" role="status" aria-live="polite" aria-atomic="false"></div>

      <!-- RIBBON UNVEIL WEASLEY CELEBRATION BANNER -->
      <div id="ribbonUnveilToastCard" class="ribbon-unveil-banner hidden" role="status" aria-live="polite"></div>

      <!-- FLY-TO-HUD WEB ANIMATIONS LAYER -->
      <div id="flyRewardLayer" class="fly-reward-layer" aria-hidden="true"></div>

      <!-- 4. BOTTOM-LEFT UNIFIED 4-CARD FARM & BUILD DOCK: Đơn Hàng Cú, Kho Hạt, Chăn Thả, Xây Dựng -->
      <div id="tsCornerLeft" class="ts-corner-left hg-farm-dock" role="toolbar" aria-label="Nông trại và xây dựng">
        <button id="btnOpenQuests" type="button" class="ts-card-btn hg-dock-card" title="Đơn Hàng Cú &amp; Nhiệm Vụ Cốt Truyện" aria-label="Đơn Hàng Cú &amp; Nhiệm Vụ">
          <img src="/trang-trai-hang-soc/sprites/ui_icon_owl_orders.webp" alt="" class="ts-card-art" aria-hidden="true" />
          <span class="ts-card-label">Đơn Cú</span>
          <span id="badgeQuestCount" class="ts-red-badge">3</span>
        </button>
        <button id="btnOpenSeedSilo" type="button" aria-pressed="false" class="ts-card-btn hg-dock-card" title="Kho Hạt Giống &amp; Hoa Hang Sóc" aria-label="Kho Hạt Giống">
          <img src="/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp" alt="" class="ts-card-art" aria-hidden="true" />
          <span class="ts-card-label">Kho Hạt</span>
        </button>
        <button id="btnOpenPastureTray" type="button" aria-pressed="false" class="ts-card-btn hg-dock-card" title="Đồng Cỏ Chăn Thả" aria-label="Đồng Cỏ Chăn Thả">
          <img src="/trang-trai-hang-soc/sprites/ui_icon_pasture_bell.webp" alt="" class="ts-card-art" aria-hidden="true" />
          <span class="ts-card-label">Chăn Thả</span>
        </button>
        <button id="btnToggleBuildDock" type="button" aria-pressed="false" class="ts-card-btn hg-dock-card" title="Kho Xây Dựng Bản Vẽ Công Trình" aria-label="Xây Dựng">
          <img src="/trang-trai-hang-soc/sprites/ui_icon_hammer_wand.webp" alt="" class="ts-card-art" aria-hidden="true" />
          <span class="ts-card-label">Xây Dựng</span>
          <span id="badgeBuildReadyCount" class="ts-red-badge is-ready-green hidden">1</span>
        </button>
      </div>

      <!-- 5. BOTTOM-RIGHT HERO PLAY BUTTON: Mở lại ngay trò chơi cuối cùng vừa được chơi -->
      <div id="tsCornerRight" class="ts-corner-right hg-play-corner">
        <button
          id="btnCornerPlayPuzzle"
          type="button"
          class="ts-card-btn ts-card-lg ts-card-play-stage hg-hero-play-btn"
          aria-label="Chơi tiếp trò chơi vừa chơi"
          title="Chạm để quay lại ngay trò chơi cuối cùng vừa được chơi"
        >
          <span id="badgeCornerPlayBonus" class="hg-play-game-tag">Bùa Gặt</span>
          <span class="hg-play-emblem" aria-hidden="true">
            <img id="imgCornerPlayIcon" src="/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp" alt="" class="ts-card-art hg-play-art" />
            <span class="hg-play-triangle">▶</span>
          </span>
          <span id="lblCornerPlayStage" class="ts-card-label hg-play-stage">Màn 1</span>
          <small id="lblCornerPlaySub" class="hg-play-sub">0/1 màn</small>
        </button>
      </div>

      <!-- FLOATING SEED BRUSH TRAY (Swipe-to-Plant across unified Thửa Đất Canh Tác) -->
      <section id="seedBrushTray" class="parchment-panel seed-brush-tray hidden" aria-label="Túi hạt giống gieo nhanh"></section>

      <!-- FLOATING PASTURE ANIMAL BRUSH TRAY (Swipe-to-Stock across unified Đồng Cỏ Chăn Thả) -->
      <section id="pastureBrushTray" class="parchment-panel seed-brush-tray pasture-brush-tray hidden" aria-label="Khay chọn thú chăn thả"></section>

      <!-- BOTTOM OBJECT INSPECTOR SHEET -->
      <aside id="inspectorPanel" class="parchment-panel inspector-panel hidden" aria-label="Chi tiết đối tượng"></aside>

      <!-- VISITOR READ-ONLY & CO-OP DOCK BAR -->
      <section id="visitorDockBar" class="parchment-panel visitor-dock-bar hidden" aria-label="Thanh tham quan và trợ giúp vườn bạn bè"></section>

      <!-- BOTTOM BUILD DOCK SHEET (Pops open cleanly above corner cards when "Xây Dựng" is active) -->
      <section id="bottomDockWrap" class="bottom-dock-wrap ts-build-sheet" aria-label="Thanh công cụ xây dựng">
        <div id="buildDrawerSwipeBar" class="build-drawer-swipe-bar hidden">
          <span id="buildDrawerCatLabel" class="build-drawer-cat-label">🏗️ Danh Mục Xây Dựng</span>
          <div class="build-drawer-scroll-ctrls">
            <span id="buildDrawerSwipeHint" class="build-drawer-swipe-hint" aria-hidden="true">↔ Vuốt ngang</span>
            <button id="btnDrawerScrollPrev" type="button" class="drawer-nav-pill" aria-label="Cuộn sang trái">‹</button>
            <button id="btnDrawerScrollNext" type="button" class="drawer-nav-pill" aria-label="Cuộn sang phải">›</button>
          </div>
        </div>
        <div id="decorCollectionFilterBar" class="decor-collection-filter-bar hidden" role="tablist" aria-label="Bộ sưu tập trang trí"></div>
        <div id="buildDrawer" class="parchment-panel build-drawer hidden"></div>

        <div id="secondaryMapToolsBar" class="parchment-dark secondary-map-tools-bar hidden" role="toolbar" focusgroup="toolbar wrap" aria-label="Công cụ xây dựng chính" aria-controls="gameCanvas">
          <div role="group" aria-label="Thao tác công trình" class="build-toolbar-group">
            <button id="btnMoveTool" type="button" aria-pressed="false" class="brass-btn" title="Di dời công trình (Phím M)">✋ Dời</button>
            <button id="btnBulldoze" type="button" aria-pressed="false" class="brass-btn" title="Xóa công trình hoặc đường (Phím X)">🧹 Xóa</button>
            <button id="btnRotate" type="button" class="brass-btn" title="Xoay công trình 90° (Phím R)">🔄 Xoay</button>
            <button id="btnToggleLayoutEdit" type="button" data-unlock-feature="layout_and_photo" data-unlock-level="5" aria-pressed="false" class="brass-btn" title="Bật/tắt Chế Độ Quy Hoạch Nháp (có Lưu / Hoàn nguyên &amp; 3 Bản vẽ)">🔨 Quy hoạch<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="margin-left:4px;padding:1px 5px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 5</span></button>
          </div>
          <span role="separator" aria-orientation="vertical" class="build-toolbar-sep"></span>
          <div role="group" aria-label="Hoàn tác và đóng" class="build-toolbar-group">
            <button id="btnBuildUndo" type="button" aria-disabled="true" class="brass-btn" title="Hoàn tác xây dựng (Ctrl/Cmd+Z)">↶ Hoàn tác</button>
            <button id="btnBuildRedo" type="button" aria-disabled="true" class="brass-btn" title="Làm lại xây dựng (Ctrl/Cmd+Y)">↷ Làm lại</button>
            <button id="btnBuildDone" type="button" class="brass-btn gold-cta" title="Đóng chế độ xây dựng (Esc)">✓ Xong</button>
          </div>
        </div>

        <div class="parchment-dark bottom-bar" role="group" aria-label="Nhóm công trình xây dựng">
          <button type="button" data-cat="shop" aria-pressed="false" class="brass-btn"><img src="/trang-trai-hang-soc/sprites/ui_icon_shop.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Công Trình</button>
          <button type="button" data-cat="creature" aria-pressed="false" class="brass-btn"><img src="/trang-trai-hang-soc/sprites/ui_icon_creature.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Sản Xuất</button>
          <button type="button" data-cat="path" aria-pressed="false" class="brass-btn"><img src="/trang-trai-hang-soc/sprites/ui_icon_path.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Đường</button>
          <button type="button" data-cat="decor" aria-pressed="false" class="brass-btn"><img src="/trang-trai-hang-soc/sprites/ui_icon_decor.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Trang Trí</button>
          <button type="button" data-decor-event="christmas" aria-pressed="false" class="brass-btn"><img src="/trang-trai-hang-soc/sprites/ui_gift_box.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Giáng Sinh</button>
        </div>
      </section>

      <!-- TOWNSHIP SOFT SPOTLIGHT RING FOR ACTIVE TUTORIAL HUD TARGET (Must follow HUD targets in tree order for CSS Anchor Positioning) -->
      <div id="tutorialHudSpotlight" class="tutorial-hud-spotlight hidden" aria-hidden="true">
        <span id="tutorialHudSpotlightLabel" class="tutorial-hud-spotlight-pill">👇</span>
      </div>

      <!-- BÀ MOLLY WEASLEY 2.5D PERSISTENT TUTORIAL COACH POPOVER -->
      <div
        id="tutorialCoachCard"
        class="tutorial-coach-card"
        popover="manual"
        role="dialog"
        aria-labelledby="tutorialCoachTitle"
      ></div>

      <!-- DIALOG 1: OWL ORDER BOARD & STORY JOURNAL -->
      <dialog id="questDialog" closedby="any" aria-labelledby="questDialogTitle">
        <div class="parchment-panel modal-inner owl-orders-modal-inner">
          <div class="modal-header">
            <h2 id="questDialogTitle" class="modal-title">Đơn Cú &amp; Nhiệm Vụ</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="questDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 2: 100 LEVELS & 10 ZONES ROADMAP -->
      <dialog id="roadmapDialog" closedby="any" aria-labelledby="roadmapDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="roadmapDialogTitle" class="modal-title">Bản Đồ &amp; Lộ Trình</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="roadmapDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 3: FINANCE & MICRO-PRICING -->
      <dialog id="financeDialog" closedby="any" aria-labelledby="financeDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="financeDialogTitle" class="modal-title">Sổ Cái</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="financeDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 4: UNIFIED PROFILE, HOUSE CUP & MINIGAME LEADERBOARDS -->
      <dialog id="albumDialog" closedby="any" aria-labelledby="albumDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="albumDialogTitle" class="modal-title">Hồ Sơ &amp; Xếp Hạng</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="albumDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 5: SETTINGS, BGM, SAVE & HEADMASTER PREVIEW -->
      <dialog id="settingsDialog" closedby="any" aria-labelledby="settingsDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="settingsDialogTitle" class="modal-title">Cài Đặt</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="settingsDialogContent"></div>
        </div>
      </dialog>

      <!-- HPVN: confirm before a demolition destroys a ready crop / animals / workshop job -->
      <dialog id="confirmDialog" closedby="any" aria-labelledby="confirmDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="confirmDialogTitle" class="modal-title">Xóa công trình?</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="confirmDialogText"></div>
          <div>
            <button id="btnConfirmKeep" type="button" class="brass-btn">Giữ lại</button>
            <button id="btnConfirmDelete" type="button" class="brass-btn gold-cta">Vẫn xóa</button>
          </div>
        </div>
      </dialog>

      <!-- DIALOG 6: OFFLINE WELCOME BACK -->
      <dialog id="offlineDialog" closedby="any" aria-labelledby="offlineDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="offlineDialogTitle" class="modal-title">Thu Hoạch Offline</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="offlineDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 7: FARMSTEAD STORAGE BARN, WORKSHOP, CARGO TRAIN & SYNERGIES -->
      <dialog id="workshopDialog" closedby="any" aria-labelledby="workshopDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="workshopDialogTitle" class="modal-title">Kho &amp; Xưởng</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="workshopDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 8: MAGICAL CREATURE SANCTUARY SUITCASE -->
      <dialog id="suitcaseDialog" closedby="any" aria-labelledby="suitcaseDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="suitcaseDialogTitle" class="modal-title">Vali Thú</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="suitcaseDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 9: ATTIC HARVEST MATCH-3 -->
      <dialog id="match3Dialog" closedby="any" aria-labelledby="match3DialogTitle">
        <div class="parchment-panel modal-inner m3-modal-inner">
          <div class="modal-header">
            <h2 id="match3DialogTitle" class="modal-title">Bùa Gặt Honeydukes</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="match3DialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 10: PUZZLE ARCADE PARLOR (CARO + SUDOKU + WIZARD CHESS + JIGSAW + BLOCKS) -->
      <dialog id="puzzleArcadeDialog" closedby="any" aria-labelledby="puzzleArcadeDialogTitle">
        <div class="parchment-panel modal-inner pa-modal-inner">
          <div class="modal-header">
            <h2 id="puzzleArcadeDialogTitle" class="modal-title">Dò Mìn Phép Thuật</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="puzzleArcadeDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 11: 2-OPTION SEED SHOP & 5-LANGUAGE ADAPTIVE QUIZ ACADEMY -->
      <dialog id="seedQuizDialog" closedby="any" aria-labelledby="seedQuizDialogTitle">
        <div class="parchment-panel modal-inner sq-modal-inner">
          <div class="modal-header">
            <h2 id="seedQuizDialogTitle" class="modal-title">Học Viện Thần Chú</h2>
            <button id="btnSqHeaderSubView" type="button" class="brass-btn sq-header-subview-btn">Từ điển</button>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="seedQuizDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 12: NEIGHBOR SOCIAL BOOK, GARDEN VISIT & DAILY MINIGAME RESCUE -->
      <dialog id="neighborDialog" closedby="any" aria-labelledby="neighborDialogTitle">
        <div class="parchment-panel modal-inner neighbor-modal-inner">
          <div class="modal-header">
            <h2 id="neighborDialogTitle" class="modal-title">Cổng Floo</h2>
            <button id="btnNbOpenFriendsLeaderboard" type="button" class="brass-btn gold-cta nb-bxh-chip">BXH</button>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng" autofocus>✕</button></form>
          </div>
          <div id="neighborDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 13: HARVEST FEAST 30-TIER ACTION SEASON PASS -->
      <dialog id="harvestFeastDialog" closedby="any" aria-labelledby="harvestFeastDialogTitle">
        <div class="parchment-panel modal-inner feast-modal-inner">
          <div class="modal-header">
            <h2 id="harvestFeastDialogTitle" class="modal-title">Lễ Hội Mùa Gặt</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="harvestFeastDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 14: HOUSE CUP STARTUP INFO POPUP -->
      <dialog id="houseCupIntroDialog" closedby="any" aria-labelledby="houseCupIntroDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="houseCupIntroDialogTitle" class="modal-title">Cúp 4 Nhà Hogwarts</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="houseCupIntroDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 15: DAILY PROPHET NEWSPAPER -->
      <dialog id="dailyProphetDialog" closedby="any" aria-labelledby="dailyProphetDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="dailyProphetDialogTitle" class="modal-title">Nhật Báo Tiên Tri</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="dailyProphetDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 16: HOGWARTS EXPRESS 3-CRATE TRAIN -->
      <dialog id="hogwartsExpressDialog" closedby="any" aria-labelledby="hogwartsExpressDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="hogwartsExpressDialogTitle" class="modal-title">Tàu Hogwarts Express</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="hogwartsExpressDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 17: HOUSE-ELF DOBBY AUTO-HELPER -->
      <dialog id="dobbyHelperDialog" closedby="any" aria-labelledby="dobbyHelperDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="dobbyHelperDialogTitle" class="modal-title">Trợ Lý Gia Tinh Dobby</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="dobbyHelperDialogContent"></div>
        </div>
      </dialog>

      <!-- DIALOG 18: OTTERY RIVER FISHING DOCK -->
      <dialog id="riverFishingDialog" closedby="any" aria-labelledby="riverFishingDialogTitle">
        <div class="parchment-panel modal-inner">
          <div class="modal-header">
            <h2 id="riverFishingDialogTitle" class="modal-title">Bến Câu Cá Sông Ottery</h2>
            <form method="dialog"><button type="submit" class="brass-btn" aria-label="Đóng">✕</button></form>
          </div>
          <div id="riverFishingDialogContent"></div>
        </div>
      </dialog>

    `,e.root.appendChild(t),e.minimapCanvas=e.root.querySelector("#minimapCanvas")}function Ui(e){const t=()=>{e.openLastPlayedMinigame()};e.root.querySelectorAll("[data-switch-minigame]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.switchMinigame;e.closeHudPopovers(),!v||v==="match3"?e.openMatch3Dialog():v==="farm"?(e.root.querySelector("#match3Dialog")?.close(),e.root.querySelector("#puzzleArcadeDialog")?.close(),e.root.querySelector("#seedQuizDialog")?.close(),e.openLeaderboardDialog("farm","valley")):v==="seedquiz"?e.openSeedQuizDialog():e.openPuzzleArcadeDialog(v)})});const i=()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog")?.showModal()};e.root.querySelector("#btnCornerPlayPuzzle")?.addEventListener("click",t),e.root.querySelector("#chipHudSickle")?.addEventListener("click",i),e.root.querySelector("#xpBarShell")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog")?.showModal()}),e.root.querySelector("#btnOpenMenuSeedQuiz")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSeedQuizDialog(void 0,null,void 0,void 0,void 0,"codex")});const s=l=>{l?.stopPropagation(),e.closeHudPopovers(),e.openWorkshopDialog("barn")};e.root.querySelector("#btnOpenSeedSilo")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.toggleSeedTray()}),e.root.querySelector("#btnOpenPastureTray")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.togglePastureTray()}),e.root.querySelector("#btnOpenStorageBarn")?.addEventListener("click",s),e.root.querySelector("#chipHudBarn")?.addEventListener("click",s),e.root.querySelector("#btnHappySmiley")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnToggleBuildDock")?.addEventListener("click",()=>{if(e.closeHudPopovers(),e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive)e.collapseBuildDock(),le(e);else{const v=e.selectedCatalogItem,b=!!(v&&De(v)),M=v?.category;e.closeSeedTray(),e.closePastureTray(),le(e),e.inspectSelection=null,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=b,e.activeCategory=b?"decor":M&&Pt.includes(M)?M:"shop"}e.refreshAll()}),e.root.querySelector("#btnToggleMinimapHud")?.addEventListener("click",()=>{e.closeHudPopovers(),e.minimapHudVisible=!e.minimapHudVisible,e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.minimapHudVisible&&(e.minimapCollapsed=!1,e.minimapCanvas.classList.remove("hidden")),e.refreshDock()}),e.root.querySelector("#btnToggleQuestTrackerHud")?.addEventListener("click",()=>{e.closeHudPopovers();const l=e.root.querySelector("#questTrackerPanel");l?.classList.toggle("hidden"),e.root.querySelector("#btnToggleQuestTrackerHud")?.setAttribute("aria-pressed",String(!!l&&!l.classList.contains("hidden")))}),e.root.querySelector("#btnHudActiveBuilds")?.addEventListener("click",()=>{e.closeHudPopovers();const l=e.sim.getActiveConstructions(Date.now());if(l.length===0)return;e.activeBuildCycleIdx=(e.activeBuildCycleIdx+1)%l.length;const v=l[e.activeBuildCycleIdx],b=ie(v.itemId),M=v.gx+(b?.width??1)*.5,B=v.gy+(b?.height??1)*.5;le(e),e.onFocusGridSmooth?e.onFocusGridSmooth(M,B,Math.max(e.cam.zoom,.95)):he(e.cam,M,B),e.inspectSelection={kind:"building",uid:v.uid},e.renderInspector()}),e.root.querySelector("#btnToggleManageMenu")?.addEventListener("click",l=>{l.stopPropagation(),e.toggleManagePopover()}),e.root.querySelector("#btnToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnManageToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnHudRoundOrb")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#lblClock")?.addEventListener("click",l=>{l.stopPropagation(),e.toggleWeatherPopover()});const n=()=>{if(e.closeHudPopovers(),e.sim.isLayoutEditModeActive()){const l=e.sim.commitLayoutEditMode();le(e),e.showToast(l.msg,"🔨")}else{const l=e.sim.enterLayoutEditMode();l.ok&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0),e.showToast(l.msg,l.ok?"🔨":"⚠️")}e.refreshAll()};e.root.querySelector("#btnToggleLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuStrollMode")?.addEventListener("click",()=>{e.closeHudPopovers(),le(e);const l=e.sim.toggleStrollMode();e.showToast(l.msg,"🧙"),e.refreshAll()}),e.root.querySelector("#btnOpenDailyProphet")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDailyProphetDialog()}),e.root.querySelector("#btnOpenHogwartsExpress")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openHogwartsExpressDialog()}),e.root.querySelector("#btnOpenDobbyHelper")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDobbyHelperDialog()}),e.root.querySelector("#btnOpenRiverFishing")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openRiverFishingDialog()}),e.root.querySelector("#btnEditQuickStash")?.addEventListener("click",()=>{if(!e.sim.isLayoutEditModeActive())return;const l=!e.quickStashBrushActive;e.quickStashBrushActive=l,l?(e.moveModeActive=!1,e.movingBuildingUid=null,e.selectedCatalogItem=null,e.showToast("📦 Cọ Cất 1 chạm: chạm vào công trình/trang trí để cất nhanh vào Kho!","📦")):(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.showToast("✋ Đã chuyển lại chế độ Dời công trình 1 chạm.","✋")),e.refreshAll()}),e.root.querySelector("#btnEditOpenStash")?.addEventListener("click",()=>{e.quickStashBrushActive=!1,e.moveModeActive=!1,e.movingBuildingUid=null,e.buildSheetOpen=!0,e.christmasTabActive=!1,e.activeCategory="decor",e.activeDecorFilter="stashed",e.refreshAll()}),e.root.querySelector("#btnEditUndo")?.addEventListener("click",()=>{e.sim.undoBuild()?(e.showToast("↩ Đã hoàn tác thao tác quy hoạch.","↩"),e.refreshAll()):e.showToast("Chưa có thao tác nào để hoàn tác.","⚠️")}),e.root.querySelector("#btnEditRedo")?.addEventListener("click",()=>{e.sim.redoBuild()?(e.showToast("↪ Đã làm lại thao tác quy hoạch.","↪"),e.refreshAll()):e.showToast("Chưa có thao tác nào để làm lại.","⚠️")}),e.root.querySelector("#btnEditCommit")?.addEventListener("click",()=>{const l=e.sim.commitLayoutEditMode();le(e),e.showToast(l.msg,"🔨"),e.refreshAll()}),e.root.querySelector("#btnEditCancel")?.addEventListener("click",()=>{const l=e.sim.cancelLayoutEditMode();le(e),e.showToast(l.msg,"↩"),e.refreshAll()}),e.root.querySelector("#btnEditStashAll")?.addEventListener("click",()=>{const l=e.sim.stashAllDecorItems();e.showToast(l.msg,l.ok?"📦":"⚠️"),e.refreshAll()}),e.root.querySelector("#btnEditRestoreAll")?.addEventListener("click",()=>{const l=e.sim.restoreAllStashedDecor();e.showToast(l.msg,l.ok?"🌸":"⚠️"),e.refreshAll()}),e.root.querySelectorAll("[data-edit-preset]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.editPreset;if(e.sim.activePresetSlot=v,e.sim.state.layoutPresets?.[v]){const b=e.sim.applyLayoutPreset(v);e.showToast(b.msg,b.ok?"🔨":"⚠️")}else{const b=e.sim.saveLayoutPreset(v);e.showToast(`Đã lưu "${b.label}" (${b.placements.length} công trình)!`,"🔨")}e.refreshAll()})}),e.root.querySelector("#btnEditSavePreset")?.addEventListener("click",()=>{const l=e.sim.activePresetSlot||"layout_1",v=e.sim.saveLayoutPreset(l);e.showToast(`Đã cập nhật "${v.label}" (${v.placements.length} công trình)!`,"🔨"),e.refreshAll()});const a=e.root.querySelector("#secondaryMapToolsBar");if(a&&typeof HTMLElement<"u"&&!("focusGroup"in HTMLElement.prototype)){const l=Array.from(a.querySelectorAll("button"));l.forEach((v,b)=>{v.tabIndex=b===0?0:-1}),a.addEventListener("focusin",({target:v})=>{v instanceof HTMLButtonElement&&l.includes(v)&&l.forEach(b=>{b.tabIndex=b===v?0:-1})}),a.addEventListener("keydown",v=>{if(l.length===0)return;const b=Math.max(0,l.findIndex(P=>P===document.activeElement)),M=typeof getComputedStyle=="function"&&getComputedStyle(a).direction==="rtl";let B=-1;v.key==="ArrowRight"?B=(b+(M?-1:1)+l.length)%l.length:v.key==="ArrowLeft"?B=(b+(M?1:-1)+l.length)%l.length:v.key==="Home"?B=0:v.key==="End"&&(B=l.length-1),B>=0&&(v.preventDefault(),l[B]?.focus())})}const c=l=>{const v=e.root.querySelector("#buildDrawer");if(!v)return;const b=Math.max(180,Math.round(v.clientWidth*.68))*l,M=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;v.scrollBy({left:b,behavior:M?"auto":"smooth"})};e.root.querySelector("#btnDrawerScrollPrev")?.addEventListener("click",()=>{c(-1)}),e.root.querySelector("#btnDrawerScrollNext")?.addEventListener("click",()=>{c(1)});const o=(l,v)=>{l?.addEventListener("wheel",b=>{const M=v?l.querySelector(v):l;M&&M.scrollWidth>M.clientWidth+4&&Math.abs(b.deltaY)>Math.abs(b.deltaX)&&b.deltaY!==0&&(M.scrollLeft+=b.deltaY,b.preventDefault())},{passive:!1})};o(e.root.querySelector("#buildDrawer")),o(e.root.querySelector("#decorCollectionFilterBar")),o(e.root.querySelector("#seedBrushTray"),".seed-tray-scroll"),o(e.root.querySelector("#pastureBrushTray"),".seed-tray-scroll"),window.addEventListener("pointerdown",l=>{if(!e.manageMenuOpen&&!e.weatherPopoverOpen)return;const v=l.target;if(!v)return;const b=e.root.querySelector("#managePopoverMenu"),M=e.root.querySelector("#weatherPopoverMenu"),B=e.root.querySelector("#btnToggleManageMenu"),P=e.root.querySelector("#lblClock");b?.contains(v)||M?.contains(v)||B?.contains(v)||P?.contains(v)||e.closeHudPopovers()}),window.addEventListener("resize",()=>{e.manageMenuOpen?e.positionFloatingPopover(e.root.querySelector("#btnToggleManageMenu"),e.root.querySelector("#managePopoverMenu")):e.weatherPopoverOpen&&e.positionFloatingPopover(e.root.querySelector("#lblClock"),e.root.querySelector("#weatherPopoverMenu"))}),e.root.querySelector("#btnCloseManageMenu")?.addEventListener("click",()=>e.closeHudPopovers()),e.root.querySelector("#btnAccioAll")?.addEventListener("click",()=>{e.closeHudPopovers(),e.sim.castAccioHarvestAll()}),e.root.querySelector("#btnOpenWorkshop")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openWorkshopDialog()}),e.root.querySelector("#btnOpenSuitcase")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSuitcaseDialog()}),e.root.querySelector("#btnOpenQuests")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()}),e.root.querySelector("#yuleEventBanner")?.addEventListener("click",()=>{e.activeQuestTab="quests",e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()});const r=()=>{e.openNeighborDialog()};e.root.querySelector("#btnOpenNeighbors")?.addEventListener("click",r),e.root.querySelector("#btnManageOpenNeighbors")?.addEventListener("click",r);const d=()=>{e.openHarvestFeastDialog()};e.root.querySelector("#btnOpenHarvestFeast")?.addEventListener("click",d),e.root.querySelector("#btnManageOpenFeast")?.addEventListener("click",d),e.root.querySelector("#ribbonUnveilToastCard")?.addEventListener("click",()=>{const l=e.root.querySelector("#ribbonUnveilToastCard");l&&l.classList.add("hidden"),e.ribbonBannerTimer&&(window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=0)});const f=()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog").showModal()};e.root.querySelector("#btnOpenRoadmap")?.addEventListener("click",f),e.root.querySelector("#btnOpenZones")?.addEventListener("click",f),e.root.querySelector("#btnOpenWorldMap")?.addEventListener("click",f),e.root.querySelector("#btnOpenFinance")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnOpenAlbum")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderAlbumDialog(),e.root.querySelector("#albumDialog").showModal()}),e.root.querySelector("#btnCycleHeatmap")?.addEventListener("click",()=>{const l=vt.findIndex(B=>B.mode===e.sim.heatmapMode),v=vt[(l+1)%vt.length];e.sim.heatmapMode=v.mode;const b=e.root.querySelector("#btnCycleHeatmap"),M=v.mode!=="none";b.textContent=v.label,b.setAttribute("data-active",String(M)),b.setAttribute("aria-pressed",String(M)),M&&e.showToast(`Đã bật ${v.label}!`,"🌡️")}),e.root.querySelector("#btnPhotoMode")?.addEventListener("click",()=>{e.closeHudPopovers(),e.togglePhotoMode(!0)}),e.root.querySelector("#btnExitPhoto")?.addEventListener("click",()=>{e.togglePhotoMode(!1)}),e.root.querySelector("#btnSavePhotoPng")?.addEventListener("click",l=>{const v=l.currentTarget;v.disabled||(v.disabled=!0,Kt(e.gameCanvas,`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`).then(()=>e.showToast("Ảnh đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🔥")).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{v.disabled=!1}))}),e.root.querySelector("#btnSaveYulePostcard")?.addEventListener("click",l=>{const v=l.currentTarget;if(v.disabled)return;const b=e.gameCanvas,M=document.getElementById("gpuWorldCanvas"),B=document.createElement("canvas");B.width=Math.max(640,b.width),B.height=Math.max(360,b.height);const P=B.getContext("2d");if(!P)return;M&&M.style.display!=="none"&&M.width>0&&M.height>0&&P.drawImage(M,0,0,B.width,B.height),P.drawImage(b,0,0,B.width,B.height);const A=Math.max(640,B.width),H=Math.max(360,B.height),h=document.createElement("canvas");h.width=A,h.height=H;const S=h.getContext("2d");if(!S)return;S.drawImage(B,0,0,A,H);const E=Math.max(18,Math.round(Math.min(A,H)*.032));S.save(),S.strokeStyle="#14532d",S.lineWidth=E*1.15,S.strokeRect(E*.5,E*.5,A-E,H-E),S.strokeStyle="#f59e0b",S.lineWidth=Math.max(3,E*.18),S.strokeRect(E*.92,E*.92,A-E*1.84,H-E*1.84);const x=["#ef4444","#fbbf24","#34d399","#38bdf8"],m=Math.max(44,Math.round(A/18));for(let z=E*2,C=0;z<=A-E*2;z+=m,C++){const u=x[C%x.length];S.fillStyle=u,S.beginPath(),S.arc(z,E*.92,Math.max(4,E*.24),0,Math.PI*2),S.fill()}const T=Math.min(A-E*4,Math.max(360,Math.round(A*.62))),p=Math.max(44,Math.round(H*.078)),k=Math.round((A-T)*.5),q=H-E*1.4-p;S.fillStyle="rgba(20, 42, 32, 0.9)",S.strokeStyle="#fbbf24",S.lineWidth=2.5,S.beginPath(),S.roundRect(k,q,T,p,14),S.fill(),S.stroke();const N=Math.max(15,Math.round(p*.42));S.font=`700 ${N}px "Be Vietnam Pro", system-ui, sans-serif`,S.fillStyle="#fef3c7",S.textAlign="center",S.textBaseline="middle",S.fillText(`🎄 Giáng Sinh An Lành • ${e.sim.state.parkName} (Cấp ${e.sim.state.level}) ✨`,A*.5,q+p*.52),S.restore(),v.disabled=!0,Kt(h,`Thiệp Giáng Sinh từ ${e.sim.state.parkName}, cấp ${e.sim.state.level}!`).then(()=>{e.sim.recordFlooShareOrPostcard?.("postcard"),e.showToast("Thiệp đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🎄")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{v.disabled=!1})}),e.root.querySelector("#btnOpenSettings")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderSettingsDialog(),e.root.querySelector("#settingsDialog").showModal()}),e.root.querySelector("#btnToggleQuestCollapse")?.addEventListener("click",l=>{e.questCollapsed=!e.questCollapsed,e.root.querySelector("#questTrackerBody").classList.toggle("hidden",e.questCollapsed);const b=l.currentTarget;b.textContent=e.questCollapsed?"+":"–",b.setAttribute("aria-expanded",String(!e.questCollapsed))}),e.root.querySelector("#btnToggleMinimap")?.addEventListener("click",l=>{e.minimapCollapsed=!e.minimapCollapsed,e.minimapCanvas.classList.toggle("hidden",e.minimapCollapsed);const v=l.currentTarget;v.textContent=e.minimapCollapsed?"+":"–",v.setAttribute("aria-expanded",String(!e.minimapCollapsed))}),e.root.querySelector("#btnFloatingAutoPlace")?.addEventListener("click",()=>{e.onAutoPlaceSelected?.()}),e.root.querySelector("#btnFloatingSecondary")?.addEventListener("click",()=>{if(e.rideCamUid)kt(e.cam,1),e.refreshDock(),e.showToast(`Đã xoay góc nhìn bản đồ sang ${ut[e.cam.viewRot??0]}!`,"🧭");else if(e.sim.strollModeActive){const l=e.sim.castStrollCareWave();l.msg&&e.showToast(l.msg,"🪄"),e.refreshAll()}else e.moveModeActive&&e.movingBuildingUid||e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory?e.triggerRotateAction():e.activeSeedCropId&&!e.seedTrayOpen?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&!e.pastureTrayOpen&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingSwap")?.addEventListener("click",()=>{if(e.sim.strollModeActive&&!e.selectedCatalogItem){const l=e.sim.cycleStrollRobe();e.showToast(l.msg,"✨"),e.refreshAll();return}if(e.selectedCatalogItem){const l=e.selectedCatalogItem,v=De(l),b=l.category;le(e),e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=v,e.activeCategory=v?"decor":Pt.includes(b)?b:"shop",e.refreshAll()}else e.activeSeedCropId?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingExit")?.addEventListener("click",()=>{e.rideCamUid?(e.rideCamUid=null,e.refreshFloatingBanner()):e.pincerActive||e.moveModeActive||e.bulldozerActive||e.selectedCatalogItem?(le(e),e.refreshAll()):e.activeSeedCropId||e.seedTrayOpen?(e.closeSeedTray(),e.refreshAll()):e.activePastureAnimalId||e.pastureTrayOpen?(e.closePastureTray(),e.refreshAll()):e.sim.strollModeActive?(e.sim.toggleStrollMode(!1),e.refreshAll()):e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1,e.sim.saveToStorage(),e.refreshAll())}),e.root.querySelector("#btnTouchConfirmOk")?.addEventListener("click",()=>{e.onTouchConfirmPlace?.()}),e.root.querySelector("#btnTouchRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnTouchStash")?.addEventListener("click",()=>{e.onTouchStashActiveBuilding?.()}),e.root.querySelector("#btnTouchCancel")?.addEventListener("click",()=>{if(e.moveModeActive&&e.moveKeepActiveAfterDrop&&e.movingBuildingUid){e.movingBuildingUid=null,e.pendingTouchTile=null,e.onTouchCancelPlace?.(),e.refreshAll();return}le(e),e.onTouchCancelPlace?.(),e.refreshAll()});const y=l=>{const v=e.minimapCanvas.getBoundingClientRect(),b=(l.clientX-v.left)/v.width*e.minimapCanvas.width,M=(l.clientY-v.top)/v.height*e.minimapCanvas.height,B=e.minimapCanvas.width*.46/Ct,P=e.minimapCanvas.height*.44/Ct,A=(b-e.minimapCanvas.width*.5)/B,H=(M-8)/P,h=(A+H)*.5,S=(H-A)*.5,{fgx:E,fgy:x}=Oa(h,S,e.cam.viewRot??0),m=Math.max(0,Math.min(Ct-1,E)),T=Math.max(0,Math.min(Ct-1,x));e.rideCamUid=null,he(e.cam,m,T)};let R=!1;e.minimapCanvas.addEventListener("pointerdown",l=>{R=!0,y(l)}),window.addEventListener("pointermove",l=>{R&&y(l)}),window.addEventListener("pointerup",()=>{R=!1}),e.root.querySelectorAll("[data-cat]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.cat;if(!Pt.includes(v))return;const b=e.activeCategory===v&&!(v==="decor"&&e.christmasTabActive);le(e),e.inspectSelection=null,e.christmasTabActive=!1,b?e.activeCategory=null:(e.activeCategory=v,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,v==="decor"&&!["all","recent","stashed","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)&&(e.activeDecorFilter="all")),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelectorAll("[data-decor-event]").forEach(l=>{l.addEventListener("click",()=>{const v=e.activeCategory==="decor"&&e.christmasTabActive;le(e),e.inspectSelection=null,v?(e.activeCategory=null,e.christmasTabActive=!1):(e.activeCategory="decor",e.christmasTabActive=!0,e.buildSheetOpen=!0,e.mapToolsExpanded=!0),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelector("#btnMoveTool")?.addEventListener("click",()=>{const l=!e.moveModeActive;le(e),l&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("Chế độ Di Dời liên hoàn: Chạm từng công trình để dời chỗ (0 Sickle)!","✋")),e.refreshAll()}),e.root.querySelector("#btnRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnBulldoze")?.addEventListener("click",()=>{const l=!e.bulldozerActive;le(e),l&&(e.bulldozerActive=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("🧹 Chế độ Xóa: Kéo lướt để xóa đường/rào hoặc chạm công trình cần dọn!","🧹")),e.refreshAll()}),e.root.querySelector("#btnBuildUndo")?.addEventListener("click",l=>{if(l.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể hoàn tác thao tác của bạn bè!","🏡");return}const b=e.sim.undoBuild();e.showToast(b?"↶ Đã hoàn tác thao tác xây dựng gần nhất.":"Không có thao tác nào để hoàn tác.","↶"),e.refreshAll()}),e.root.querySelector("#btnBuildRedo")?.addEventListener("click",l=>{if(l.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể làm lại thao tác của bạn bè!","🏡");return}const b=e.sim.redoBuild();e.showToast(b?"↷ Đã làm lại thao tác xây dựng.":"Không có thao tác nào để làm lại.","↷"),e.refreshAll()}),e.root.querySelector("#btnBuildDone")?.addEventListener("click",()=>{e.collapseBuildDock(),le(e),e.refreshAll()}),e.root.querySelector("#btnMenuRotateCam")?.addEventListener("click",()=>{kt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn bản đồ: ${ut[e.cam.viewRot??0]} (Phím Q/E)`,"🧭")}),e.root.querySelector("#btnMenuCutaway")?.addEventListener("click",()=>{e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.closeHudPopovers(),e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Đã bật Nhìn Xuyên Nhà Cao — dễ dàng lát đường khuất phía sau!":"Đã tắt chế độ Nhìn Xuyên Nhà Cao","👁️")}),e.root.querySelector("#btnMenuGrid")?.addEventListener("click",()=>{e.sim.state.settings.showGrid=!e.sim.state.settings.showGrid,e.sim.saveToStorage(),e.closeHudPopovers(),e.refreshAll()}),window.addEventListener("keydown",l=>{if(!(e.root.querySelector("dialog[open]")||document.querySelector("dialog[open]"))&&!(l.target instanceof HTMLInputElement||l.target instanceof HTMLTextAreaElement||l.target instanceof HTMLSelectElement||l.target instanceof HTMLElement&&(l.target.isContentEditable||l.target.classList.contains("drag-handle")||l.target.closest('button, a, summary, [role="button"], [popover]')))){if(l.ctrlKey||l.metaKey||l.altKey){(l.ctrlKey||l.metaKey)&&(l.key==="z"||l.key==="Z")?(l.preventDefault(),l.shiftKey?e.sim.redoBuild():e.sim.undoBuild(),e.refreshAll()):(l.ctrlKey||l.metaKey)&&(l.key==="y"||l.key==="Y")&&(l.preventDefault(),e.sim.redoBuild(),e.refreshAll());return}if(l.key==="n"||l.key==="N")e.openNeighborDialog();else if(l.key==="r"||l.key==="R"){if(e.sim.isVisitingNeighbor)return;e.triggerRotateAction()}else if(l.key==="q"||l.key==="Q")kt(e.cam,-1),e.refreshDock(),e.showToast(`Góc nhìn: ${ut[e.cam.viewRot??0]}`,"🧭");else if(l.key==="e"||l.key==="E")kt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn: ${ut[e.cam.viewRot??0]}`,"🧭");else if(l.key==="v"||l.key==="V")e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Bật Nhìn Xuyên Nhà Cao (V)":"Tắt Nhìn Xuyên Nhà Cao","👁️");else if(l.key==="m"||l.key==="M"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể di dời công trình của bạn bè!","🏡");return}const v=!e.moveModeActive;le(e),v&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock(),e.showToast("✋ Chạm chọn từng công trình để di dời liên hoàn (0 Sickle)!","✋")),e.refreshAll()}else if(l.key==="b"||l.key==="B"){if(e.sim.isVisitingNeighbor||e.sim.isHeadmasterPreview){e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Vali Thú nhé!","🧳");return}e.openSuitcaseDialog()}else if(l.key==="j"||l.key==="J")e.openMatch3Dialog();else if(l.key==="k"||l.key==="K")e.openPuzzleArcadeDialog();else if(l.key==="l"||l.key==="L")e.openLeaderboardDialog();else if(l.key==="h"||l.key==="H")e.toggleHudRollup();else if(l.key==="p"||l.key==="P")e.togglePhotoMode();else if(l.key==="x"||l.key==="X"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể phá dỡ tại vườn bạn bè!","🏡");return}const v=!e.bulldozerActive;le(e),v&&(e.bulldozerActive=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock()),e.refreshAll()}else if(l.key==="Escape"){if(e.sim.pendingBuildStroke&&e.sim.cancelBuildStroke(),e.manageMenuOpen||e.weatherPopoverOpen){e.closeHudPopovers();return}if(e.photoModeActive){e.togglePhotoMode(!1);return}if(e.sim.isVisitingNeighbor){e.exitVisitFromHud();return}e.rideCamUid=null,le(e),e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.inspectSelection=null,e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1),e.refreshAll()}else l.key===" "&&(e.rideCamUid=null,he(e.cam,18,24.5),e.refreshFloatingBanner())}})}function zi(e,t){e.photoModeActive=typeof t=="boolean"?t:!e.photoModeActive,typeof document<"u"&&(document.body.dataset.photoMode=e.photoModeActive?"true":"false");const i=e.sim.isVisitingNeighbor;e.root.querySelector("#hudFrameTop").classList.toggle("hidden",e.photoModeActive),e.root.querySelector("#bottomDockWrap").classList.toggle("hidden",e.photoModeActive||i),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||i);const s=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,n=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||i||s||n),e.root.querySelector("#visitorDockBar")?.classList.toggle("hidden",e.photoModeActive||!i),e.root.querySelector("#inspectorPanel")?.classList.toggle("hidden",e.photoModeActive||!e.inspectSelection),e.root.querySelector("#minimapWrap").classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible),e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.root.querySelector("#photoModeBar").classList.toggle("hidden",!e.photoModeActive),Ys(e),Zs(e),Nt(e),e.renderTutorialCoach()}function Rn(e){return e.photoModeActive?!1:!!e.inspectSelection||e.seedTrayOpen&&!!e.pendingSowPlotUid||e.pastureTrayOpen&&!!e.pendingStockPastureUid}function ji(e,t){e.hudRolledUp=t!==void 0?t:!e.hudRolledUp,e.hudRolledUp&&(wt(e),Qe(e),e.closeSeedTray(),e.closePastureTray()),Nt(e)}function Nt(e){const t=e.root.querySelector(".hud-shell-root");if(!t)return;const i=Rn(e),s=e.hudRolledUp&&!e.photoModeActive&&!i,n=e.sim.isVisitingNeighbor,a=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,c=!e.photoModeActive&&!n&&(e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen);t.classList.toggle("hud-building-focus",i),t.classList.toggle("hud-compact-rolled",s),t.classList.toggle("hud-sheet-or-tray-open",c),e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||n||a||c);const o=e.root.querySelector("#btnToggleHudRollup");o&&(o.setAttribute("aria-pressed",String(e.hudRolledUp)),o.dataset.active=String(e.hudRolledUp),o.title=e.hudRolledUp?"Mở rộng lại các thanh HUD quanh màn hình (Phím H)":"Cuộn gọn các thanh HUD quanh màn hình để nhìn thoáng nông trại (Phím H)");const r=e.root.querySelector("#svgHudRollupChevron");r&&r.setAttribute("d",e.hudRolledUp?"M13.5 19.5 L18 24 L22.5 19.5":"M13.5 23 L18 18.5 L22.5 23");const d=e.root.querySelector("#btnManageToggleHudRollup");d&&(d.textContent=e.hudRolledUp?"Mở HUD":"Ẩn HUD",d.setAttribute("aria-pressed",String(e.hudRolledUp)));const f=e.root.querySelector("#btnHudRoundOrb");f&&(f.classList.toggle("hidden",!e.hudRolledUp||e.photoModeActive||i),f.setAttribute("aria-pressed",String(e.hudRolledUp)),f.dataset.rolled=String(e.hudRolledUp));const y=e.root.querySelector("#lblHudRoundOrbTag");y&&(y.textContent="Hiện HUD");const R=e.root.querySelector("#svgRoundOrbChevron");R&&R.setAttribute("d",e.hudRolledUp?"M16 19.8 L20 23.8 L24 19.8":"M16 23.2 L20 19.2 L24 23.2"),i&&(wt(e),Qe(e),e.root.querySelector("#bottomDockWrap")?.classList.remove("ts-dock-open"),e.root.querySelector("#buildDrawer")?.classList.add("hidden"),e.root.querySelector("#buildDrawerSwipeBar")?.classList.add("hidden"),e.root.querySelector("#decorCollectionFilterBar")?.classList.add("hidden"),e.root.querySelector("#secondaryMapToolsBar")?.classList.add("hidden"))}function wt(e){const t=e.manageMenuOpen||e.weatherPopoverOpen;e.manageMenuOpen=!1,e.weatherPopoverOpen=!1;const i=e.root.querySelector("#managePopoverMenu"),s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu"),a=e.root.querySelector("#lblClock");i?.classList.add("hidden"),s?.classList.add("hidden"),n&&(n.setAttribute("aria-expanded","false"),n.setAttribute("data-active","false")),a&&a.setAttribute("aria-expanded","false"),t&&e.renderTutorialCoach()}function Qe(e){e.buildSheetOpen=!1,e.activeCategory=null,e.christmasTabActive=!1,e.mapToolsExpanded=!1}function Nn(e){return e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen}function On(e){Qe(e),e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.activeSeedCropId=null,e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.activePastureAnimalId=null}let Ue=null;function Fn(){const e=typeof getComputedStyle=="function"&&typeof document<"u"?getComputedStyle(document.documentElement):null,t=c=>{if(!e)return 0;const o=e.getPropertyValue(c).trim();if(!o||o.includes("env(")||o.includes("var(")||o.includes("calc(")||o.includes("max("))return 0;const r=Number.parseFloat(o);return Number.isFinite(r)?r:0};let i=t("--host-inset-top"),s=t("--host-inset-right"),n=Math.max(t("--host-inset-bottom"),t("--hpvn-safe-bottom"),t("--hpvn-dock")),a=t("--host-inset-left");if(typeof document<"u"&&document.body&&typeof getComputedStyle=="function"){(!Ue||!Ue.isConnected)&&(Ue=document.createElement("div"),Ue.setAttribute("aria-hidden","true"),Ue.style.cssText=["position:fixed","inset:0","width:0","height:0","visibility:hidden","pointer-events:none","box-sizing:content-box","padding-top:max(0px, var(--host-inset-top, 0px))","padding-right:max(0px, var(--host-inset-right, 0px))","padding-bottom:max(0px, var(--host-inset-bottom, 0px), var(--hpvn-safe-bottom, 0px), var(--hpvn-dock, 0px))","padding-left:max(0px, var(--host-inset-left, 0px))"].join(";"),document.body.appendChild(Ue));const c=getComputedStyle(Ue),o=Number.parseFloat(c.paddingTop),r=Number.parseFloat(c.paddingRight),d=Number.parseFloat(c.paddingBottom),f=Number.parseFloat(c.paddingLeft);Number.isFinite(o)&&(i=Math.max(i,o)),Number.isFinite(r)&&(s=Math.max(s,r)),Number.isFinite(d)&&(n=Math.max(n,d)),Number.isFinite(f)&&(a=Math.max(a,f))}return{top:Math.max(8,i),right:Math.max(8,s),bottom:Math.max(8,n),left:Math.max(8,a)}}function Ks(e,t,i,s){if(!t&&!s||!i)return;const n=s??t?.getBoundingClientRect(),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!(n&&(n.width>0||n.height>0||n.right>0||n.bottom>0))?n:a?.getBoundingClientRect()??n,r=Fn(),d=r.top,f=r.right,y=r.left,R=r.bottom,l=Math.min(window.innerWidth-y-f,Math.max(248,i.offsetWidth||336)),v=Math.min(i.offsetHeight||420,window.innerHeight-d-R),b=o.left<window.innerWidth*.5?o.left:o.right-l,M=Math.max(y,Math.min(b,window.innerWidth-l-f)),B=Math.max(d,Math.min(o.bottom+8,window.innerHeight-R-v));i.style.left=`${Math.round(M)}px`,i.style.top=`${Math.round(B)}px`}function Wi(e,t){if(e.sim.isVisitingNeighbor){wt(e),e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Menu Khu Vườn nhé!","🦉");return}const i=typeof t=="boolean"?t:!e.manageMenuOpen;if(wt(e),!i)return;(Nn(e)||e.inspectSelection)&&(On(e),e.inspectSelection=null,e.refreshAll()),e.manageMenuOpen=!0;const s=e.root.querySelector("#managePopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu");s&&n&&(gs(e),s.classList.remove("hidden"),n.setAttribute("aria-expanded","true"),n.setAttribute("data-active","true"),Ks(e,n,s)),e.renderTutorialCoach()}function Ki(e,t){const i=typeof t=="boolean"?t:!e.weatherPopoverOpen,s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#lblClock"),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!n?.closest("#managePopoverMenu")&&a?a:n??a,r=o?o.getBoundingClientRect():null;wt(e),i&&(e.weatherPopoverOpen=!0,s&&o&&(Qs(e),s.classList.remove("hidden"),n?.setAttribute("aria-expanded","true"),Ks(e,o,s,r)),e.renderTutorialCoach())}function Qs(e){const t=e.root.querySelector("#weatherPopoverMenu");if(!t)return;const i=Date.now(),s=e.sim.getCurrentWeather(i),n=e.sim.getWeatherForecast(4,i),a=e.sim.state.settings.weatherOverride==="auto";t.innerHTML=`
      <div class="hud-popover-title">
        <span>🌦️ Thời Tiết</span>
        <span class="weather-slot-meta">${a?"Tự động":"Khóa"}</span>
      </div>
      <div class="weather-current-banner">
        <div class="weather-current-head">${s.icon} ${g(s.labelVi)}</div>
        <div class="weather-current-buff">✨ ${g(s.buffVi)}</div>
      </div>
      
      <div class="weather-forecast-list">
        ${n.map((c,o)=>{const r=o===0?"Nay":`+${re(Math.max(1,c.startsInSec))}`;return`
              <div class="weather-slot-row ${o===0?"is-now":""}">
                <span>${c.icon} ${g(c.labelVi)}</span>
                <span class="weather-slot-meta">${g(r)}</span>
              </div>
            `}).join("")}
      </div>
    `}function qs(e,t,i=!0){const s=t.toLocaleString("vi-VN");e.textContent=window.matchMedia("(max-width: 599px)").matches?ga(t):s,i&&(e.title=`${s} Sickle`,e.closest("button")?.setAttribute("aria-label",`${s} Sickle — Chạm để chơi kiếm thêm Sickle`))}function _n(e,t){const i=e.root.querySelector("#lblSickle");if(!i)return;if(e.sim.state.sandboxMode){e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0),i.textContent="∞",e.displayedSickle=t;return}const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(e.displayedSickle<0||s||Math.abs(t-e.displayedSickle)<=1){e.displayedSickle=t,qs(i,Math.round(t));return}e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0);const n=e.displayedSickle,a=performance.now(),c=420,o=r=>{const d=Math.min(1,(r-a)/c),f=1-Math.pow(1-d,3),y=Math.round(n+(t-n)*f);e.displayedSickle=y,qs(i,y,d>=1),d<1?e.galleonRollRaf=requestAnimationFrame(o):(e.displayedSickle=t,e.galleonRollRaf=0)};e.galleonRollRaf=requestAnimationFrame(o)}function Qi(e,t,i,s,n){const a=e.root.querySelector(`[data-fly-target="${t}"]`),c=e.root.querySelector("#flyRewardLayer");if(!a||!c)return;const o=()=>{a.classList.remove("hud-chip-pulse"),a.offsetWidth,a.classList.add("hud-chip-pulse")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||e.photoModeActive){o(),e.sim.audio.playFlyTick(0);return}const r=a.getBoundingClientRect();if(r.width<=0&&r.height<=0)return;const d=r.left+r.width*.5,f=r.top+r.height*.5,y=typeof s=="number"&&Number.isFinite(s)?Math.max(24,Math.min(window.innerWidth-24,s)):window.innerWidth*.5,R=typeof n=="number"&&Number.isFinite(n)?Math.max(24,Math.min(window.innerHeight-24,n)):window.innerHeight*.54,l={galleons:"🪙",stars:"🌟",sand:"⏳",xp:"✨"},v=t==="stars"||t==="sand"?Math.min(5,Math.max(1,Math.round(i))):Math.min(7,Math.max(2,Math.ceil(Math.log2(Math.max(2,i)))));for(let b=0;b<v;b++){const M=document.createElement("div");M.className="fly-reward-token",M.dataset.kind=t,M.textContent=l[t],c.appendChild(M);const B=b/Math.max(1,v)*Math.PI*2+(Math.random()-.5)*.5,P=14+b%3*9,A=y+Math.cos(B)*P,H=R+Math.sin(B)*P*.7,h=(A+d)*.5+(b%2===0?-42:42),S=Math.min(H,f)-(48+b%3*18),E=560+b*48,x=b*52,m=M.animate([{transform:`translate3d(${A}px, ${H}px, 0) scale(0.55)`,opacity:.25,offset:0},{transform:`translate3d(${A}px, ${H-12}px, 0) scale(1.14)`,opacity:1,offset:.18},{transform:`translate3d(${h}px, ${S}px, 0) scale(1.04)`,opacity:1,offset:.58},{transform:`translate3d(${d}px, ${f}px, 0) scale(0.68)`,opacity:.92,offset:1}],{duration:E,delay:x,easing:"cubic-bezier(0.22, 0.88, 0.36, 1)",fill:"forwards"});m.onfinish=()=>{M.remove(),o(),e.sim.audio.playFlyTick(b)}}}function Jt(e,t=""){const i=e.trim();return i.replace(/^(?:[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]|\s)+/u,"")||i}const Vn=1200,_e=[];let Ps=0,Ut=0,Et=null;function Ee(e,t,i="🦉"){const s=Jt(t,i);if(s){if(Et?.isConnected&&Et.dataset.msg===s)return Xs(Et);s!==_e[_e.length-1]&&(_e.length>=3&&_e.shift(),_e.push(s),es(e))}}let Es=0;function Xs(e,t){window.clearTimeout(Es),Es=window.setTimeout(()=>{const i=t??e.parentElement;e.remove();const s=i;if(s&&!s.childElementCount&&typeof s.hidePopover=="function")try{s.matches(":popover-open")&&s.hidePopover()}catch{}},3500)}function Gn(e){const t=e.root.querySelector("#toastStack")??(typeof document<"u"?document.getElementById("toastStack"):null);if(!t)return null;const i=Array.from(e.root.querySelectorAll("dialog[open]")),s=i.length>0?i[i.length-1]:null;return s?t.parentElement!==s&&(s.appendChild(t),s.addEventListener("close",()=>{const n=Array.from(e.root.querySelectorAll("dialog[open]")),a=n.length>0?n[n.length-1]:e.root;t.parentElement!==a&&a.appendChild(t)},{once:!0})):t.parentElement!==e.root&&e.root.appendChild(t),t}function es(e){if(Ut)return;const t=Gn(e);if(!t){_e.length=0;return}const i=t.childElementCount?Ps+Vn-Date.now():0;if(i>0){Ut=window.setTimeout(()=>{Ut=0,es(e)},i);return}const s=_e.shift();if(!s)return;const n=document.createElement("div");n.className="parchment-dark owl-toast",n.dataset.msg=s,n.appendChild(document.createElement("span")).textContent=s,t.replaceChildren(n);const a=t;if(typeof a.showPopover=="function")try{t.hasAttribute("popover")||t.setAttribute("popover","manual"),t.matches(":popover-open")&&a.hidePopover?.(),a.showPopover()}catch{}Et=n,Ps=Date.now(),Xs(n,t),_e.length&&es(e)}function Xi(e,t){const i=Math.max(1,Math.round(t.awaySeconds/60)),s=e.root.querySelector("#offlineDialogContent");s.innerHTML=`
      <dl class="hs-rows">
        <div><dt>Vắng mặt</dt><dd>${i.toLocaleString("vi-VN")} phút</dd></div>
        <div><dt>Sickle</dt><dd>+${t.galleonsEarned.toLocaleString("vi-VN")} Sickle</dd></div>
        <div><dt>XP</dt><dd>+${t.xpEarned.toLocaleString("vi-VN")}</dd></div>
        <div><dt>Công trình xong</dt><dd>${t.buildingsFinished}</dd></div>
      </dl>
      <form method="dialog" class="hs-dlg-actions"><button type="submit" class="brass-btn gold-cta">Nhận</button></form>
    `,e.root.querySelector("#offlineDialog").showModal()}function Ys(e){const t=e.root.querySelector("#floatingModeBanner"),i=e.root.querySelector("#floatingBannerText"),s=e.root.querySelector("#btnFloatingAutoPlace"),n=e.root.querySelector("#btnFloatingSecondary"),a=e.root.querySelector("#btnFloatingSwap"),c=e.root.querySelector("#btnFloatingExit");if(e.root.classList.toggle("is-pincer-mode",e.pincerActive&&!e.photoModeActive),!(!t||!i||!n||!a||!c)){if(s?.classList.add("hidden"),a.classList.add("hidden"),c.classList.add("gold-cta"),e.photoModeActive){t.classList.add("hidden");return}if(e.rideCamUid){const o=e.sim.state.buildings.find(d=>d.uid===e.rideCamUid),r=o?ie(o.itemId):void 0;if(!o||!r)e.rideCamUid=null;else{t.classList.remove("hidden"),i.textContent=`🎥 ${r.name}${e.rideCamSpeedText?` • ${e.rideCamSpeedText}`:""}`,n.textContent="🧭 90°",n.classList.remove("hidden"),c.textContent="✕";return}}if(e.pincerActive){t.classList.remove("hidden"),i.textContent=e.pincerPicked?`🤏 Đang gắp ${e.pincerPicked.label} — Chạm ô để thả`:"🤏 Điều phối nhân sự — Chạm ô để thả • Esc hủy",n.classList.add("hidden"),c.textContent="✕";return}if(e.quickStashBrushActive){t.classList.remove("hidden"),i.textContent="📦 Cất 1 chạm — Chạm công trình/trang trí để cất vào Kho (0 Sickle)",n.classList.add("hidden"),c.textContent="✕";return}if(e.moveModeActive){if(t.classList.remove("hidden"),e.movingBuildingUid){const o=e.sim.state.buildings.find(d=>d.uid===e.movingBuildingUid),r=o?ie(o.itemId):void 0;i.textContent=`✋ ${r?.name??"Dời chỗ"}`,n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden"),c.textContent="✕"}else i.textContent="✋ Chọn công trình để dời",n.classList.add("hidden"),c.textContent="✕";return}if(e.bulldozerActive){t.classList.remove("hidden"),i.textContent="🧹 Phá dỡ",n.classList.add("hidden"),c.textContent="✕";return}if(e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory){const o=e.selectedCatalogItem,r=o.category!=="path"&&o.category!=="terrain"&&!o.isFarmlandPlot&&!o.connectableGroup&&!o.isZooFence,d=o.category!=="path"&&o.category!=="terrain"&&!o.isCoasterTrackPiece&&!o.isZooFence&&!o.elevationDelta,f=e.sim.getEffectiveItemStarCost(o),y=f>0?`🌟 ${f}`:o.cost===0?"0 Sickle":`${o.cost.toLocaleString("vi-VN")} Sickle`;t.classList.remove("hidden"),i.textContent=`🏗️ ${o.name} • ${y}`,d&&s&&(s.textContent="⚡ Đặt Ngay",s.classList.remove("hidden"),c.classList.remove("gold-cta")),r?(n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden")):n.classList.add("hidden"),a.textContent="📦 Đổi",a.classList.remove("hidden"),c.textContent="✕";return}if(e.activeSeedCropId&&!e.seedTrayOpen){const o=Te[e.activeSeedCropId],r=e.sim.getSeedCount(e.activeSeedCropId);t.classList.remove("hidden"),i.textContent=`🌱 ${o.emoji} ${o.name} (${r})`,n.textContent="🌱 Đổi",n.classList.remove("hidden"),c.textContent="✕";return}if(e.activePastureAnimalId&&!e.pastureTrayOpen){const o=Ne[e.activePastureAnimalId];t.classList.remove("hidden"),i.textContent=`🐾 ${o.emoji} ${o.name} (${o.cost.toLocaleString("vi-VN")} Sickle)`,n.textContent="🐾 Đổi",n.classList.remove("hidden"),c.textContent="✕";return}if(e.sim.strollModeActive&&!e.sim.isVisitingNeighbor){t.classList.remove("hidden"),i.textContent="🧙 Đi dạo · Chạm đường hoặc WASD",n.textContent="🪄 Chăm quanh",n.classList.remove("hidden"),a.textContent="✨ Đổi áo",a.classList.remove("hidden"),c.textContent="✕";return}if(e.sim.state.settings.cutawayMode){t.classList.remove("hidden"),i.textContent="👁️ Nhìn xuyên",n.classList.add("hidden"),c.textContent="✕";return}t.classList.add("hidden")}}function Zs(e){const t=e.root.querySelector("#touchConfirmBar"),i=e.root.querySelector("#lblTouchConfirm"),s=e.root.querySelector("#btnTouchRotate"),n=e.root.querySelector("#btnTouchStash");if(!t||!i)return;if(e.photoModeActive||!e.pendingTouchTile){t.classList.add("hidden");return}const a=e.selectedCatalogItem??(e.moveModeActive&&e.movingBuildingUid?ie(e.sim.state.buildings.find(r=>r.uid===e.movingBuildingUid)?.itemId??"")??null:null),c=!!(a&&a.category!=="path"&&a.category!=="terrain"&&!a.isFarmlandPlot&&!a.connectableGroup&&!a.isZooFence),o=!!(e.moveModeActive&&e.movingBuildingUid&&e.sim.canStashBuilding(e.movingBuildingUid));s?.classList.toggle("hidden",!c),n?.classList.toggle("hidden",!o),t.classList.remove("hidden"),i.textContent=`📍 ${e.pendingTouchTile.label}`}function Un(e){const t=e.root.querySelector("#yuleEventBanner"),i=e.root.querySelector("#yuleEventBannerTitle"),s=e.root.querySelector("#yuleEventBannerTask"),n=e.root.querySelector("#yuleEventBannerProgress");if(!t||!i||!s||!n)return;const a=e.sim.getYuleEventStatus();if(e.photoModeActive||e.sim.isVisitingNeighbor||!a.active||!a.dayDef){t.classList.add("hidden");return}const c=a.dayDef.main,o=e.sim.getYuleTaskProgress(c.id),r=e.sim.getYuleTaskTarget(c.id),d=a.claimedMainDays.includes(a.day);i.textContent=`🎄 Yule • Ngày ${a.day}/36`,s.textContent=d?"Đã nhận phần thưởng":c.titleVi,n.textContent=d?"✓":`${Math.min(o,r)}/${r}`,t.classList.remove("hidden")}function zn(e){const t=e.sim.getYuleEventStatus();if(!t.active||!t.dayDef||e.photoModeActive||e.sim.isVisitingNeighbor){e.yuleReadySig="";return}const s=[t.dayDef.main,...t.dayDef.side].filter(a=>!(a===t.dayDef.main?t.claimedMainDays.includes(t.day):t.claimedSideTaskIds.includes(a.id))&&e.sim.getYuleTaskProgress(a.id)>=a.amount);if(s.length===0){e.yuleReadySig="";return}const n=s.map(a=>a.id).join("|");e.yuleReadySig!==n&&(e.yuleReadySig=n,e.showToast(`🎄 Yule: ${s.length} nhiệm vụ sẵn sàng — mở bảng Nhiệm Vụ để nhận!`,"🎄"))}function ht(e){const t=e.sim.isVisitingNeighbor;t&&(le(e),e.inspectSelection=null,e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null),Wn(e),Un(e),zn(e),Kn(e),ts(e),e.renderSeedTray(),e.renderPastureTray(),e.renderVisitorDockBar(),e.root.querySelector("#bottomDockWrap")?.classList.toggle("hidden",e.photoModeActive||t),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||t);const i=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,s=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||t||i||s),e.root.querySelector("#btnOpenSeedSilo")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenPastureTray")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenHarvestFeast")?.classList.toggle("hidden",t),e.refreshHarvestFeastBadges(),gs(e),e.root.querySelector("#harvestFeastDialog")?.open&&e.renderHarvestFeastDialog(),document.activeElement?.id!=="inpBuildingPrice"&&e.renderInspector(),Ys(e),Zs(e),Nt(e),e.renderTutorialCoach()}function jn(e){const t=new Date,i=String(t.getHours()).padStart(2,"0"),s=String(t.getMinutes()).padStart(2,"0");e.sim.getRealTimePeriod(t);const n=e.sim.getCurrentWeather(t.getTime()),a=e.root.querySelector("#lblClock");if(a){const l=`${i}:${s}|${e.sim.simSpeed}|${n.labelVi}`;if(a.dataset.clockSig!==l){a.dataset.clockSig=l;const v=e.sim.simSpeed===2?' <span class="speed-mini-tag">2×</span>':"";a.innerHTML=`<span>${i}:${s}</span>${v}`,a.setAttribute("aria-label",`${i}:${s} · ${n.labelVi}`),a.title=n.labelVi}}e.weatherPopoverOpen&&Qs(e);const c=e.sim.getActiveFestival(t),o=typeof e.sim.isWinterMainMapActive=="function"&&e.sim.isWinterMainMapActive();if(typeof document<"u"){const l=e.sim.isYuleVisualThemeActive(t)||o?"true":"false";document.documentElement.dataset.yuleTheme!==l&&(document.documentElement.dataset.yuleTheme=l)}const r=e.root.querySelector("#lblFestival");r&&(c==="lunar_tet"?(r.classList.remove("hidden"),r.textContent="🏮 Tết Việt +15% 🪙"):c==="mid_autumn"?(r.classList.remove("hidden"),r.textContent="🥮 Trung Thu +Hoa"):c==="halloween"?(r.classList.remove("hidden"),r.textContent="🎃 +35% XP"):c==="christmas"?(r.classList.remove("hidden"),r.textContent="🎄 Giáng Sinh +25% 🪙"):c==="quidditch_cup"&&!o?(r.classList.remove("hidden"),r.textContent="🏆 Quidditch +Cúp"):o?(r.classList.remove("hidden"),r.textContent="🎄 Đồi Tuyết Giáng Sinh"):r.classList.add("hidden")),e.sim.tickMatch3Hearts(Date.now());const d=e.sim.state,f=e.root.querySelector("#lblPuzzleHearts");if(f&&d.match3)if(d.sandboxMode)f.textContent="∞";else if(d.match3.hearts>=Ht)f.textContent=`${d.match3.hearts}/${Ht}`;else{const l=Math.max(0,Math.ceil((d.match3.nextHeartAt-Date.now())/1e3)),v=Math.floor(l/60),b=String(l%60).padStart(2,"0");f.textContent=`${d.match3.hearts} (${v}:${b})`}const y=e.root.querySelector("#btnHudActiveBuilds"),R=e.root.querySelector("#lblActiveBuilds");if(y&&R){const l=e.sim.getActiveConstructions(Date.now());if(l.length===0)y.classList.add("hidden");else{y.classList.remove("hidden");const v=Math.max(1,Math.ceil((l[0].constructEndsAt-Date.now())/1e3));R.textContent=String(l.length),y.title=`Đang xây (${re(v)})`}}}function Wn(e){const t=e.sim.state,i=e.sim.getRequiredLevelTrial(),s=Math.max(0,t.xp)%gt,n=Math.max(6,Math.min(100,s/gt*100));e.root.querySelector("#lblLevelNum").textContent=String(t.level),e.root.querySelector("#lblTitle").textContent=(e.sim.isHeadmasterPreview?"🔮 [Xem Thử] ":"")+cs(t.level),e.root.querySelector("#barXpFill").style.width=`${n}%`,e.root.querySelector("#xpBarShell")?.classList.remove("trial-waiting");const c=e.root.querySelector("#lblParkRibbonName");if(c){const W=e.sim.getActiveVisitingNeighbor();c.textContent=W?`🚂 Thăm: ${W.avatarEmoji} ${W.parkName}`:t.parkName||"Trang Trại Hang Sóc"}e.refreshNeighborBadges();const o=e.sim.getWinsProgressForCurrentLevel(),r=e.sim.getTotalTowerClearedStages(),d=t.level>=Pe?100:Math.min(100,Math.max(8,Math.round(o.current/Math.max(1,o.required)*100))),f=e.root.querySelector("#btnOpenRoadmap");f&&(f.style.setProperty("--hg-lvl-pct",String(d)),f.title=t.level>=Pe?`👑 Cấp Tối Đa ${Pe} • Rương XP: ${s}/${gt} • Tháp 6 Môn: ${r.cleared.toLocaleString("vi-VN")}/${r.total.toLocaleString("vi-VN")} Màn`:`Cấp ${t.level} → ${t.level+1}: Đã thắng ${o.current}/${o.required} màn • Rương XP: ${s}/${gt}`);const y=e.root.querySelector("#barLevelTopFill");y&&(y.style.width=`${d}%`,y.parentElement&&(y.parentElement.title=t.level>=Pe?`👑 Đã đạt Cấp Tối Đa ${Pe} • Tháp 6 Môn: ${r.cleared.toLocaleString("vi-VN")}/${r.total.toLocaleString("vi-VN")} Màn`:`Cấp Giải Đố ${t.level} → ${t.level+1}: Đã thắng ${o.current}/${o.required} màn mới • Tháp 6 Môn: ${r.cleared.toLocaleString("vi-VN")}/${r.total.toLocaleString("vi-VN")} Màn`));const R=e.root.querySelector("#lblXpFraction");R&&(R.textContent=`🎁 ${s}/${gt}`);const l=e.sim.ensureFarmBarn(),v=e.sim.getBarnTotalUsed(),b=e.root.querySelector("#lblStorageBarn");b&&(b.textContent=`${v}/${l.capacity}`),_n(e,t.galleons);const M=t.sandboxMode?"∞":String(t.match3?.stars??0),B=e.root.querySelector("#lblPuzzleStars");B&&t.match3&&(B.textContent=M);const P=e.root.querySelector("#lblHudHubStars");P&&(P.textContent=M);const A=e.root.querySelector("#lblHudHubTrial");A&&(t.level>=Pe||t.sandboxMode||e.sim.isHeadmasterPreview||!i?A.textContent=`🌟 ${r.cleared}/${r.total}`:A.textContent=`🔥 ${i.icon} ${o.current}/${o.required}`),e.root.querySelector("#btnHudMinigameHub")?.classList.remove("trial-urgent");const H=e.sim.getDisciplineStageInfo("match3"),h=e.sim.getLastPlayedMinigame(),S=h==="farm"?i?.kind??"match3":h;let E="🍬 Bùa Gặt",x="/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp",m=H.isMaxed?`👑 ${H.maxStage}`:`Màn ${H.currentStage}`;if(S==="caro"){const W=e.sim.getDisciplineStageInfo("caro");E="🧨 Dò Mìn",x="/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1",m=W.isMaxed?`👑 ${Ae}`:`Màn ${W.currentStage}`}else if(S==="sudoku"){const W=e.sim.getDisciplineStageInfo("sudoku");E="🔢 Số Học",x="/trang-trai-hang-soc/sprites/m3_piece_scroll.webp",m=W.isMaxed?`👑 ${Ae}`:`Màn ${W.currentStage}`}else if(S==="blocks"){const W=e.sim.getDisciplineStageInfo("blocks");E="🦄 Sinh Vật",x="/trang-trai-hang-soc/sprites/beast_niffler.webp",m=W.isMaxed?`👑 ${Ae}`:`Màn ${W.currentStage}`}else if(S==="chess"){const W=e.sim.getDisciplineStageInfo("chess");E="🎯 Bắn Cá",x="/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2",m=W.isMaxed?`👑 ${Ae}`:`Màn ${W.currentStage}`}else if(S==="jigsaw"){const W=e.sim.getDisciplineStageInfo("jigsaw");E="🧩 Tranh Ghép",x="/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp",m=W.isMaxed?`👑 ${Ae}`:`Màn ${W.currentStage}`}else if(S==="block_blast"){const W=e.sim.getBonusArcadeRecord("block_blast"),oe=Math.max(1,Math.min(Je,W.unlockedStage));E="🧱 Khảm Ngọc",x="/trang-trai-hang-soc/sprites/res_brick.webp",m=oe>=Je?`👑 ${Je}`:`Màn ${oe}`}else if(S==="pvz"){const W=e.sim.getBonusArcadeRecord("pvz"),oe=Math.max(1,Math.min(Je,W.unlockedStage));E="🌱 Vườn Thủ",x="/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",m=oe>=Je?`👑 ${Je}`:`Màn ${oe}`}else S==="seedquiz"&&(E="🪄 Thần Chú",x="/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",m="Ôn Tập");const T=e.root.querySelector("#imgCornerPlayIcon");T&&T.getAttribute("src")!==x&&T.setAttribute("src",x);const p=Jt(E),k=Jt(m.replace("👑","Màn"));let q=0;if(!t.sandboxMode&&S==="match3"&&t.level<Pe){const W=t.match3?.stars??0,oe=new Set(t.buildings.map(ae=>ae.itemId)),J=new Set(t.unlockedZones);for(const ae of dt){if(J.has(ae.id)||t.level<ae.unlockLevel)continue;const ge=ds(ae)-W;ge>=1&&ge<=25&&(q===0||ge<q)&&(q=ge)}for(const ae of nt){if(ae.isThemeParkLegacy||oe.has(ae.id)||!e.sim.isCatalogItemUnlocked(ae))continue;const ge=e.sim.getEffectiveItemStarCost(ae),xe=ge-W;ge>0&&xe>=1&&xe<=25&&(q===0||xe<q)&&(q=xe)}}const N=t.level>=Pe?`Cấp ${Pe}`:q>0?`Cần +${q} Sao`:`${o.current}/${o.required} màn`,z=t.level>=Pe?`Cấp ${Pe}`:q>0?`Cần thêm ${q} Sao · Lên cấp ${t.level+1}: ${o.current}/${o.required} màn`:`Lên cấp ${t.level+1}: ${o.current}/${o.required} màn`,C=e.root.querySelector("#badgeCornerPlayBonus");C&&(C.textContent=p,C.classList.remove("hidden"));const u=e.root.querySelector("#lblCornerPlayStage");u&&(u.textContent=k);const $=e.root.querySelector("#lblCornerPlaySub");$&&($.textContent=N);const V=e.root.querySelector("#btnCornerPlayPuzzle");if(V){const W=`Chơi tiếp ${p} — ${k} · ${z}`;V.title=W,V.setAttribute("aria-label",W)}e.root.querySelectorAll("[data-switch-minigame]").forEach(W=>{const oe=W.dataset.switchMinigame===S;W.dataset.active=String(oe),oe?W.setAttribute("aria-current","true"):W.removeAttribute("aria-current")});const I=e.root.querySelector("#badgeBuildReadyCount");if(I){const W=new Set(t.buildings.map(ae=>ae.itemId)),oe=t.sandboxMode?999:t.match3?.stars??0,J=nt.filter(ae=>{if(ae.isThemeParkLegacy)return!1;const ge=e.sim.getEffectiveItemStarCost(ae);return ge<=0||!e.sim.isCatalogItemUnlocked(ae)?!1:!W.has(ae.id)&&oe>=ge}).length;J>0&&!e.sim.isHeadmasterPreview?(I.textContent=String(J),I.classList.remove("hidden")):I.classList.add("hidden"),I.closest("button")?.setAttribute("aria-label",J>0&&!e.sim.isHeadmasterPreview?`Xây Dựng · ${J} bản vẽ đủ sao`:"Xây Dựng")}const L=e.root.querySelector("#lblMatch3Lv");L&&t.match3&&(L.textContent=H.isMaxed?`👑${H.maxStage}`:`${H.currentStage}/${H.maxStage}`);const O=e.root.querySelector("#lblArcadeTowerLv");if(O){const W=Math.max(0,r.cleared-H.clearedStages),oe=Ae*5;O.textContent=W>=oe?`👑${oe}`:`${W}/${oe}`}e.root.querySelector("#lblSand").textContent=t.sandboxMode?"∞":String(t.timeSand),e.root.querySelector("#lblWonder").textContent=e.sim.getParkWonderScore().toFixed(1);const F=e.sim.getActiveStoryQuest(),G=e.sim.getReadyOwlOrdersCount(),U=e.sim.getGardenQuestSummary(),w=(F?.completed?1:0)+U.readyCount+t.dailyQuests.filter(W=>W.completed&&!W.claimed).length,D=G+w,_=D>0?D:l.owlOrders.length,j=e.root.querySelector("#badgeQuestCount");_>0?(j.textContent=String(_),j.classList.toggle("is-ready-green",G>0),j.classList.remove("hidden")):j.classList.add("hidden"),j.closest("button")?.setAttribute("aria-label",D>0?`Đơn Hàng Cú & Nhiệm Vụ · ${D} xong`:_>0?`Đơn Hàng Cú & Nhiệm Vụ · ${_} đơn`:"Đơn Hàng Cú & Nhiệm Vụ");const Q=e.sim.ensureMarketFairState().deals.filter(W=>!W.claimed&&(t.sandboxMode||e.sim.getFarmItemCount(W.inputItemId)>=W.inputQty)).length,X=t.supply.cargoCrates.filter(W=>e.sim.getCargoCrateStockInfo(W).canFulfill).length+Q,se=e.root.querySelector("#badgeWorkshopCount");se&&(X>0?(se.textContent=String(X),se.classList.remove("hidden")):se.classList.add("hidden"));const Z=e.sim.getClaimableRetentionCount().total,de=e.root.querySelector("#badgeCardCount");de&&(Z>0?(de.textContent=String(Z),de.classList.remove("hidden")):de.classList.add("hidden")),e.refreshSuitcaseBadge();const me=Gs(t,e.sim.isHeadmasterPreview).eventsAndSocial,$e=e.root.querySelector("#badgeSuitcaseCount"),Be=me&&$e&&!$e.classList.contains("hidden")?Math.max(0,Number.parseInt($e.textContent||"0",10)||0):0,Se=me?e.sim.getClaimableHarvestFeastCount():0,ke=un(e.sim),Xe=yn(e.sim),Ye=vn(hn(e.sim)),ye=(W,oe)=>{const J=e.root.querySelector(W);J&&(oe>0?(J.textContent=String(oe),J.classList.remove("hidden")):J.classList.add("hidden"))};ye("#badgeProphetCount",ke),ye("#badgeExpressCount",Xe),ye("#badgeDobbyCount",Ye);const Oe=e.root.querySelector("#badgeManageMenuDot");if(Oe){const oe=(me?X:0)+Z+Se+Be+ke+Xe+(Ye>0?1:0);oe>0?(Oe.textContent=String(oe),Oe.classList.remove("hidden")):Oe.classList.add("hidden")}gs(e);const He=e.root.querySelector("#btnCycleHeatmap");if(He){const W=vt.find(J=>J.mode===e.sim.heatmapMode)??vt[0],oe=e.sim.heatmapMode!=="none";He.textContent=W.label,He.dataset.active=String(oe),He.setAttribute("aria-pressed",String(oe))}jn(e)}function gs(e){const t=e.sim.state,i=Gs(t,e.sim.isHeadmasterPreview),s=(t.match3?.hearts??Ht)>=Ht&&!t.sandboxMode;e.sim.getActiveConstructions(Date.now()).length>0,e.root.querySelector("#btnHudHeartChip")?.classList.toggle("hidden",s),e.root.querySelector("#btnOpenPuzzleArcade")?.classList.remove("hidden"),e.root.querySelector("#btnOpenSuitcase")?.classList.remove("hidden");const n=e.root.querySelector("#hgMenuNextUnlock"),a=e.root.querySelector("#hgMenuNextUnlockText");if(n)if(i.nextUnlock){const o=`✨ Cấp ${i.nextUnlock.unlockLevel} mở khóa: ${i.nextUnlock.titleVi}`;a?a.textContent=o:n.textContent=o,n.classList.remove("hidden")}else n.classList.add("hidden");if(e.root.querySelectorAll("[data-unlock-feature]")?.forEach(o=>{const r=o.dataset.unlockFeature;if(!r)return;const f=!Fa(t,r,e.sim.isHeadmasterPreview),R=`Cấp ${o.dataset.unlockLevel||String(_a(r).unlockLevel)}`;o.classList.toggle("is-tier-preview",f),f?(o.dataset.unlockBadge=R,o.style&&(o.style.opacity="0.82")):(delete o.dataset.unlockBadge,o.style&&(o.style.opacity=""));const l=o.querySelector(".hg-tier-lock-pill");l&&(l.textContent=R,l.classList.toggle("hidden",!f))}),i.eventsAndSocial||(e.root.querySelector("#badgeFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeSuitcaseCount")?.classList.add("hidden")),e.sim.isHeadmasterPreview&&e.minimapCollapsed){e.minimapCollapsed=!1,e.minimapHudVisible=!0,e.minimapCanvas?.classList.remove("hidden");const o=e.root.querySelector("#btnToggleMinimap");o&&(o.textContent="–",o.setAttribute("aria-expanded","true"))}}function Kn(e){const t=e.root.querySelector("#questTrackerBody");if(!t)return;const i=e.sim.state,s=e.sim.getRequiredLevelTrial();e.sim.isCurrentLevelTrialPassed(),e.sim.isWaitingOnLevelTrial();const n=e.sim.getActiveStoryQuest(),a=[...e.sim.ensureGardenQuests()].sort((o,r)=>Number(r.completed&&!r.claimed)-Number(o.completed&&!o.claimed)).slice(0,2);let c="";if(s&&!i.sandboxMode&&!e.sim.isHeadmasterPreview){const o=e.sim.getWinsProgressForCurrentLevel(),r=e.sim.getDisciplineStageInfo(s.kind);c+=`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;font-weight:700;">
            <span>🔥 ${s.icon} ${g(s.shortVi)} (${r.currentStage}/${r.maxStage}) • ${o.current}/${o.required}</span>
            <button type="button" data-open-trial="${s.kind}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">
              ▶️ Chơi
            </button>
          </div>
        </div>
      `}if(n){const o=Math.min(100,Math.round(n.progress/Math.max(1,n.targetAmount)*100)),r=e.sim.getStoryAutoActionPreview();c+=`
        <div class="quest-card-mini" style="border-color:var(--brand-color);background:var(--quest-accent-bg);">
          <div style="font-size:12px;font-weight:700;color:var(--ink);">${g(n.giverEmoji)} ${g(n.title)}</div>
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${o}%"></div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:12px;font-weight:700;">
            <span>${Math.min(n.progress,n.targetAmount)}/${n.targetAmount}</span>
            ${n.completed?`<button type="button" data-claim="${g(n.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 +${n.rewardSickle} Sickle</button>`:`<button type="button" data-star-story="1" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;" title="${g(r.longLabel)}">${g(r.shortLabel)}</button>`}
          </div>
        </div>
      `}for(const o of a){const r=Math.min(100,Math.round(o.progress/Math.max(1,o.targetAmount)*100));c+=`
        <div class="quest-card-mini">
          <div style="font-size:12px;font-weight:700;">${g(o.giverEmoji)} ${g(o.title)}</div>
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${r}%"></div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
            <span>${Math.min(o.progress,o.targetAmount)}/${o.targetAmount}</span>
            ${o.completed?`<button type="button" data-claim="${g(o.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 Nhận</button>`:`<span>+${o.rewardSickle}🪙 +${o.rewardXp}⭐</span>`}
          </div>
        </div>
      `}t.innerHTML=c,t.querySelectorAll("[data-claim]").forEach(o=>{o.addEventListener("click",()=>{e.sim.claimQuest(o.dataset.claim)})}),t.querySelectorAll("[data-open-trial]").forEach(o=>{o.addEventListener("click",()=>{e.openTrialMinigame(o.dataset.openTrial)})}),t.querySelectorAll("[data-star-story]").forEach(o=>{o.addEventListener("click",()=>{const r=e.sim.completeStoryStepWithStar();if(r.ok){typeof r.placedGx=="number"&&typeof r.placedGy=="number"&&he(e.cam,r.placedGx,r.placedGy);return}Ee(e,r.msg,r.reason==="missing_gold"?"🪙":r.reason==="locked_level"?"🔒":"🌟"),r.reason==="open_match3"&&e.openTrialMinigame()})})}function ts(e){const t=(u,$)=>{u&&(u.setAttribute("data-active",String($)),u.setAttribute("aria-pressed",String($)))},i=e.activeCategory==="decor"&&!!e.christmasTabActive;e.root.querySelectorAll("[data-cat]").forEach(u=>{const $=u.dataset.cat,V=$===e.activeCategory&&!($==="decor"&&i);t(u,V)}),e.root.querySelectorAll("[data-decor-event]").forEach(u=>{t(u,i)}),t(e.root.querySelector("#btnMoveTool"),e.moveModeActive),t(e.root.querySelector("#btnBulldoze"),e.bulldozerActive);const s=e.root.querySelector("#btnRotate");if(s){const u=(e.rotation??0)*90;s.textContent=u>0?`🔄 Xoay ${u}°`:"🔄 Xoay"}const n=e.root.querySelector("#btnMenuRotateCam");if(n){const u=e.cam.viewRot??0;n.textContent=ut[u]}t(e.root.querySelector("#btnMenuCutaway"),!!e.sim.state.settings.cutawayMode),t(e.root.querySelector("#btnMenuGrid"),e.sim.state.settings.showGrid);const a=e.sim.isLayoutEditModeActive();t(e.root.querySelector("#btnToggleLayoutEdit"),a),t(e.root.querySelector("#btnMenuLayoutEdit"),a),t(e.root.querySelector("#btnMenuStrollMode"),e.sim.strollModeActive);const c=e.root.querySelector("#layoutEditBar");if(c){c.classList.toggle("hidden",!a||e.photoModeActive||e.sim.isVisitingNeighbor);const u=c.querySelector("#btnEditQuickStash");if(u){const F=!!e.quickStashBrushActive;u.classList.toggle("gold-cta",F),u.setAttribute("aria-pressed",String(F))}const $=c.querySelector("#btnEditOpenStash");if($){const F=Object.values(e.sim.state.stashedDecorInventory??{}).reduce((G,U)=>G+(Number(U)||0),0);$.textContent=`🎒 Kho (${F})`}const V=c.querySelector("#btnEditUndo"),I=c.querySelector("#btnEditRedo"),L=!e.sim.isVisitingNeighbor&&(typeof e.sim.canUndoBuild=="function"?e.sim.canUndoBuild():!1),O=!e.sim.isVisitingNeighbor&&(typeof e.sim.canRedoBuild=="function"?e.sim.canRedoBuild():!1);V&&(V.disabled=!L),I&&(I.disabled=!O),c.querySelectorAll("[data-edit-preset]").forEach(F=>{const G=F.dataset.editPreset,U=e.sim.activePresetSlot===G,w=e.sim.state.layoutPresets?.[G],D=!!w;F.classList.toggle("gold-cta",U),F.setAttribute("aria-pressed",String(U));const _=G==="layout_1"?1:G==="layout_2"?2:3;F.textContent=D?`Bản ${_} ✓`:`Bản ${_}`,F.title=w?`${w.label} (${w.placements.length} công trình) — nhấn để áp dụng`:`Bản ${_} (chưa lưu) — nhấn để lưu bố cục hiện tại`})}const o=e.root.querySelector("#btnBuildUndo"),r=e.root.querySelector("#btnBuildRedo"),d=e.sim.isVisitingNeighbor||(typeof e.sim.canUndoBuild=="function"?!e.sim.canUndoBuild():!0),f=e.sim.isVisitingNeighbor||(typeof e.sim.canRedoBuild=="function"?!e.sim.canRedoBuild():!0);o&&o.setAttribute("aria-disabled",String(d)),r&&r.setAttribute("aria-disabled",String(f));const y=e.root.querySelector("#btnAccioAll");y&&(y.disabled=e.sim.isVisitingNeighbor);const R=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,l=e.root.querySelector("#secondaryMapToolsBar");l&&l.classList.toggle("hidden",!R);const v=R||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive;e.root.querySelector("#bottomDockWrap")?.classList.toggle("ts-dock-open",R),Nt(e),t(e.root.querySelector("#btnToggleBuildDock"),v);const M=e.root.querySelector("#buildDrawer"),B=e.root.querySelector("#buildDrawerSwipeBar"),P=e.root.querySelector("#decorCollectionFilterBar"),A=e.root.querySelector("#minimapWrap");if(!e.activeCategory||!Pt.includes(e.activeCategory)){e.activeCategory=null,e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null,M.classList.add("hidden"),B?.classList.add("hidden"),P?.classList.add("hidden"),A.classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible);return}M.classList.remove("hidden"),M.dataset&&(M.dataset.christmasDrawer=String(i)),A.classList.add("hidden");const H=e.recentDecorIds??[],h=new Map(H.map((u,$)=>[u,$])),S=new Map;for(const u of e.sim.state.buildings)S.set(u.itemId,(S.get(u.itemId)??0)+1);let E=0;for(const u of Object.values(e.sim.state.tileOverrides))u?.zooFence&&E++;E>0&&S.set("burrow_stone_rune_fence",E);const x=nt.reduce((u,$)=>$.category==="decor"&&!$.isThemeParkLegacy&&De($)?u+st(e.sim,$):u,0),m=nt.reduce((u,$)=>$.category==="decor"&&!$.isThemeParkLegacy&&!De($)?u+st(e.sim,$):u,0);if(P)if(e.activeCategory==="decor"&&i){P.classList.remove("hidden");const u=H.filter(L=>{const O=ie(L);return!!(O&&De(O))}).length,$=nt.filter(L=>L.category==="decor"&&!L.isThemeParkLegacy&&De(L)).length,V=e.activeChristmasFilter??"all",I=[{id:"all",label:`✨ Tất cả (${$})`},{id:"recent",label:u>0?`Gần đây (${u})`:"Gần đây"},{id:"stashed",label:x>0?`📦 Trong kho (${x})`:"📦 Trong kho"},{id:"vietnam_noel",label:"🏮 Noel Việt Nam"},{id:"yule_trees",label:"🌲 Cây tuyết"},{id:"yule_flowers",label:"🌺 Hoa đông"},{id:"modular",label:"❄️ Hàng rào"},{id:"landmarks",label:"🏰 Địa danh"},{id:"hogwarts_crests",label:"🦁 4 Nhà"},{id:"burrow",label:"Hang Sóc"},{id:"hogwarts",label:"🕯️ Dạ vũ"},{id:"hogsmeade",label:"🍺 Hogsmeade"},{id:"express",label:"🚂 Cú & Tàu"},{id:"creatures",label:"🦌 Sinh vật"},{id:"book_lore",label:"📖 Điển tích"}];P.innerHTML=I.map(L=>{const O=V===L.id;return`<button type="button" role="tab" aria-selected="${O}" data-decor-filter="${L.id}" class="decor-filter-chip ${O?"active is-active":""}">${L.label}</button>`}).join(""),P.querySelectorAll("[data-decor-filter]").forEach(L=>{L.addEventListener("click",()=>{e.activeChristmasFilter=L.dataset.decorFilter??"all",M.scrollLeft=0,ts(e)})})}else if(e.activeCategory==="decor"){P.classList.remove("hidden");const u=H.filter(L=>{const O=ie(L);return!!(O&&O.category==="decor"&&O.id!=="farmland_plot"&&!De(O))}).length,V=["all","recent","stashed","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)?e.activeDecorFilter:"all",I=[{id:"all",label:"✨ Tất cả"},{id:"recent",label:u>0?`Gần đây (${u})`:"Gần đây"},{id:"stashed",label:m>0?`📦 Trong kho (${m})`:"📦 Trong kho"},{id:"nature",label:"🌿 Cây & Hoa"},{id:"fences",label:"🚧 Rào & Cổng"},{id:"lights",label:"🕯️ Đèn & Ghế"},{id:"landmarks",label:"⛲ Tiểu cảnh"}];P.innerHTML=I.map(L=>{const O=V===L.id;return`<button type="button" role="tab" aria-selected="${O}" data-decor-filter="${L.id}" class="decor-filter-chip ${O?"active is-active":""}">${L.label}</button>`}).join(""),P.querySelectorAll("[data-decor-filter]").forEach(L=>{L.addEventListener("click",()=>{e.activeDecorFilter=L.dataset.decorFilter??"all",M.scrollLeft=0,ts(e)})})}else P.classList.add("hidden");const T=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="recent":e.activeDecorFilter==="recent"),p=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="stashed":e.activeDecorFilter==="stashed"),k=["farmland_plot","burrow_animal_pasture","burrow_flower_garden","burrow_chicken_coop","burrow_pumpkin_gnomes","burrow_apple_orchard"],q=nt.filter(u=>{if(u.category==="terrain"||u.isThemeParkLegacy)return!1;if(e.activeCategory==="creature")return u.category==="creature"||k.includes(u.id);if(u.category!==e.activeCategory)return!1;if(e.activeCategory==="decor"){const $=De(u);if(i){if(!$)return!1;const I=e.activeChristmasFilter??"all";return I==="recent"?h.has(u.id):I==="stashed"?st(e.sim,u)>0:I==="all"?!0:u.id==="snowy_pines"?I==="yule_trees"||I==="hogsmeade":u.yuleCollection===I}if($||u.id==="farmland_plot")return!1;const V=e.activeDecorFilter;return V==="recent"?h.has(u.id):V==="stashed"?st(e.sim,u)>0:V==="nature"||V==="fences"||V==="lights"||V==="landmarks"?Bn(u)===V:!0}return!0});T?q.sort((u,$)=>(h.get(u.id)??999)-(h.get($.id)??999)):e.activeCategory==="creature"&&q.sort((u,$)=>{const V=k.indexOf(u.id),I=k.indexOf($.id);return V!==-1||I!==-1?(V===-1?999:V)-(I===-1?999:I):u.unlockLevel-$.unlockLevel});const N=e.sim.state.sandboxMode,z=e.sim.state.match3?.stars??0,C=e.sim.state.galleons;if(q.length===0&&(T||p)){M.innerHTML=`
        <div class="catalog-empty-hint">
          ${p?"Kho Trang Trí hiện đang trống — bấm vào món trang trí ngoài sân rồi chọn <strong>Cất</strong> để lưu giữ nhé!":"Chưa có vật phẩm vừa đặt gần đây — hãy chọn một món trong <strong>✨ Tất cả</strong> nhé!"}
        </div>
      `,Bs(e,M);return}M.innerHTML=q.map(u=>{const $=st(e.sim,u),V=$===0&&!e.sim.isCatalogItemUnlocked(u),I=e.selectedCatalogItem?.id===u.id,L=u.elevationDelta?u.elevationDelta>0?"⛰️":"⛏️":u.isCoasterTrackPiece?"🛤️":u.isZooFence?"🚧":u.isBench?"🪑":u.category==="path"?"🛣️":u.category==="terrain"?"🌿":"🕯️",O=Ws(u),F=O?`<img src="${O}" alt="${g(u.name)}" class="catalog-card-img" />`:`<div style="height:64px;display:flex;align-items:center;justify-content:center;font-size:28px;">${L}</div>`,G=e.sim.getEffectiveItemStarCost(u),w=G>0&&!u.connectableGroup&&u.category!=="decor"&&e.sim.state.buildings.some(me=>me.itemId===u.id),D=$===0&&!N&&!V&&G>0&&z<G,_=$===0&&!N&&!V&&G===0&&C<u.cost,j=$===0&&(D&&!w||_),K=xa(u),Q=K>0?` • ⏱️ ${pe(K)}`:"",X=G>0?`🌟 ${G}`:`🪙 ${u.cost.toLocaleString("vi-VN")} Sickle`,se=$>0?`📦 Kho: ${$} • 0 Sickle`:V?`🔒 Cấp ${u.unlockLevel} • ${X}${Q}`:w?D?`✅ Đã xây • 🌟 ${z}/${G}`:`✅ Đã xây • 🌟 ${G}`:D?`🌟 ${z}/${G}${Q}`:G>0?`🌟 ${G}${Q}`:_?`🪙 ${C.toLocaleString("vi-VN")}/${u.cost.toLocaleString("vi-VN")} Sickle${Q}`:`🪙 ${u.cost.toLocaleString("vi-VN")} Sickle${Q}`,Z=i&&De(u),de=S.get(u.id)??0,fe=de>0&&(!w||de>1)?`<span class="catalog-card-placed-badge">Đã đặt ${de}</span>`:"";return`
          <button
            type="button"
            class="catalog-card ${Z?"yule-festive-card":""} ${V?"locked":""} ${j?"short-resource":""}"
            data-item-id="${u.id}"
            data-selected="${I}"
            aria-pressed="${I}"
            ${V||j?'aria-disabled="true"':""}
          >
            ${fe}
            ${Z?'<span class="yule-card-twinkle" aria-hidden="true">❄</span>':""}
            ${F}
            <div class="catalog-card-title">${g(u.name)}</div>
            <div class="catalog-card-sub ${j?"is-short":""}">${se}</div>
          </button>
        `}).join(""),M.querySelectorAll("[data-item-id]").forEach(u=>{u.addEventListener("click",()=>{const $=ie(u.dataset.itemId);if(!$)return;const V=e.sim.getEffectiveItemStarCost($),I=e.sim.state.match3?.stars??0,L=st(e.sim,$)>0;if(!L&&!e.sim.isCatalogItemUnlocked($)){const G=e.sim.getWinsProgressForCurrentLevel();let U=Math.max(1,G.required-G.current);for(let D=e.sim.state.level+1;D<$.unlockLevel;D++)U+=Ma(D);const w=V>0?` hoặc ${V} Sao (${I}/${V})`:"";Ee(e,`Mở ở Cấp ${$.unlockLevel}${w} · cần thêm ${U.toLocaleString("vi-VN")} màn.`,"🔒");return}if(!L&&!e.sim.state.sandboxMode&&V>0&&I<V){const G=!$.connectableGroup&&$.category!=="decor"?e.sim.state.buildings.find(w=>w.itemId===$.id):void 0;if(G){le(e),e.inspectSelection={kind:"building",uid:G.uid},he(e.cam,G.gx+$.width*.5,G.gy+$.height*.5),e.onCameraJump?.(),Qe(e),ht(e),Ee(e,`Đã chọn "${$.name}" · bấm "✋ Dời" để đổi vị trí.`,"✋");return}const U=V-I;Ee(e,`Thiếu ${U} Sao (${I}/${V}).`,"🌟");return}if(!L&&!e.sim.state.sandboxMode&&V===0&&e.sim.state.galleons<$.cost){const G=$.cost-e.sim.state.galleons;Ee(e,`🪙 Thiếu ${G.toLocaleString("vi-VN")} Sickle (hiện có ${e.sim.state.galleons.toLocaleString("vi-VN")}/${$.cost.toLocaleString("vi-VN")} Sickle) để dựng "${$.name}"!`,"🪙");return}le(e),e.selectedCatalogItem=$,e.inspectSelection=null,Qe(e),ht(e),e.onSelectCatalogItem?.($);const O=kn($),F=typeof window<"u"&&!!window.matchMedia?.("(pointer: coarse)")?.matches;Ee(e,O?`🏗️ Đã chọn "${$.name}" — Chạm hoặc kéo liên tục trên bản đồ để đặt!`:F?`🏗️ Đã chọn "${$.name}" — Kéo/chạm ô chỉnh vị trí rồi bấm ✓ Đặt (hoặc bấm ⚡ Đặt Ngay)!`:`🏗️ Đã chọn "${$.name}" — Chạm một lần vào ô xanh để đặt ngay (hoặc bấm ⚡ Đặt Ngay)!`,"🔨")})}),Bs(e,M)}function Qn(e,t){const i=[{key:"caretaker",icon:"🧹",name:"Lao Công Phép Thuật",desc:"Tự động dọn vũng bùa chú lỗi và giữ đường đi sạch đẹp.",baseCost:90},{key:"artificer",icon:"🔧",name:"Phù Thủy Bảo Trì",desc:"Tự động niệm Reparo sửa trò chơi hỏng và bảo trì đường ray.",baseCost:140},{key:"magizoologist",icon:"🥩",name:"Nhà Sinh Vật Học",desc:"Tự động cho Niffler, Bằng Mã & Rồng ăn khi chúng đói.",baseCost:220},{key:"auror",icon:"⚡",name:"Thần Sáng Bảo An",desc:"Đuổi bắt thú sổng chuồng và thu hồi vàng Sickle về két.",baseCost:320},{key:"house_elf",icon:"🧦",name:"Gia Tinh Tình Nguyện",desc:"Tự gom bong bóng vàng trên mái nhà cả khi Online lẫn Offline!",baseCost:480}],s=new Set(e.sim.state.unlockedZones),n=o=>`<option value="all" ${o==="all"?"selected":""}>🗺️ Toàn công viên</option>`+dt.filter(r=>e.sim.state.sandboxMode||s.has(r.id)).map(r=>`<option value="${r.id}" ${o===r.id?"selected":""}>📍 ${r.name}</option>`).join(""),a=i.map(o=>{const r=e.sim.state.staffHired[o.key],d=r>=xt,f=o.baseCost*(1+r);return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 156px;">
            <div style="font-size:18px;">${o.icon} <span style="font-size:12px;font-weight:700;">${r}/${xt}</span></div>
            <div style="font-size:13px;font-weight:700;">${o.name}</div>
            <button
              type="button"
              data-hire="${o.key}"
              class="brass-btn ${d?"":"gold-cta"}"
              ${d?"disabled":""}
              style="width:100%;padding:5px 8px;font-size:12px;"
            >
              ${d?`✓ ${xt}/${xt}`:`+ 🪙 ${f}`}
            </button>
            ${r>0?`<button type="button" data-dismiss="${o.key}" class="brass-btn" style="width:100%;margin-top:4px;padding:4px 8px;font-size:12px;">Cho nghỉ</button>`:""}
          </div>
        `}).join(""),c=e.sim.staff.map(o=>{const r=e.sim.state.staffPatrolZones?.[o.id]??o.patrolZoneId??"all";return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 170px;background:rgba(254,243,199,0.92);">
            <div style="font-size:12px;font-weight:700;color:#7c2d12;">🧙 <span class="hs-raw">${g(o.name)}</span></div>
            <select data-patrol-staff="${g(o.id)}" aria-label="Khu tuần tra" style="width:100%;margin-top:2px;padding:3px 5px;border-radius:6px;border:1px solid #9a5b1e;font-size:12px;background:#fffdf7;color:#3a2615;">
              ${n(r)}
            </select>
            <button type="button" data-pick-staff="${g(o.id)}" class="brass-btn" style="width:100%;padding:4px 8px;font-size:12px;">
              🤏 Gắp
            </button>
          </div>
        `}).join("");t.innerHTML=a+c,t.querySelectorAll("[data-hire]").forEach(o=>{o.addEventListener("click",()=>{const r=o.dataset.hire;e.sim.hireStaff(r)&&(Qe(e),ht(e),Ee(e,"Đã đón nhân sự mới gia nhập công viên!","🧙"))})}),t.querySelectorAll("[data-dismiss]").forEach(o=>{o.addEventListener("click",()=>{const r=o.dataset.dismiss;e.sim.dismissStaff(r)&&(ht(e),Qn(e,t),Ee(e,"Đã cho phụ tá tạm nghỉ ngơi!","🧙"))})}),t.querySelectorAll("[data-patrol-staff]").forEach(o=>{o.addEventListener("change",()=>{const r=o.dataset.patrolStaff;e.sim.setStaffPatrolZone(r,o.value),Ee(e,"Đã cập nhật khu vực tuần tra cho nhân sự!","📍")})}),t.querySelectorAll("[data-pick-staff]").forEach(o=>{o.addEventListener("click",()=>{const r=e.sim.staff.find(d=>d.id===o.dataset.pickStaff);r&&(le(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:r.id,label:r.name},Qe(e),ht(e),Ee(e,`Đang gắp ${r.name} — Chạm vào ô bất kỳ trên bản đồ để thả xuống!`,"🤏"))})})}const Xn={path:"🛣️ Đường Đá & Lối Dạo",shop:"🏠 Nhà & Xưởng Chế Biến",creature:"🌾 Sản Xuất, Đồng Cỏ & Thú",decor:"🌳 Vườn Hoa & Trang Trí",staff:"🧙 Phụ Tá Điền Trang"};function Bs(e,t){const i=e.root.querySelector("#buildDrawerSwipeBar"),s=e.root.querySelector("#buildDrawerCatLabel"),n=e.root.querySelector("#btnDrawerScrollPrev"),a=e.root.querySelector("#btnDrawerScrollNext"),c=e.root.querySelector("#buildDrawerSwipeHint");e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null;const o=Array.from(t.querySelectorAll(".catalog-card"));if(!i||o.length===0||!e.activeCategory){i?.classList.add("hidden");return}if(s){const v=e.activeCategory==="decor"&&e.christmasTabActive?"🎄 Giáng Sinh & Mùa Đông":Xn[e.activeCategory]??"🏗️ Danh Mục Xây Dựng",b=e.sim.state.sandboxMode?"∞":String(e.sim.state.match3?.stars??0),M=e.sim.state.sandboxMode?"∞":`${e.sim.state.galleons.toLocaleString("vi-VN")} Sickle`;s.textContent=`${v} (${o.length}) • 🌟 ${b} • 🪙 ${M}`}i.classList.remove("hidden");const r=t.querySelector('.catalog-card[data-selected="true"]');r&&typeof r.scrollIntoView=="function"&&r.scrollIntoView({block:"nearest",inline:"nearest",container:"nearest"});const d=o[0],f=o[o.length-1];let y=!0,R=o.length<=2;const l=()=>{const v=!y||!R||t.scrollWidth>t.clientWidth+6;n&&(n.disabled=y,n.classList.toggle("hidden",!v)),a&&(a.disabled=R,a.classList.toggle("hidden",!v)),c&&c.classList.toggle("hidden",!v),t.dataset.scrollStart=String(!y),t.dataset.scrollEnd=String(!R)};if(typeof IntersectionObserver<"u"){const v=new IntersectionObserver(b=>{for(const M of b)M.target===d&&(y=M.intersectionRatio>=1),M.target===f&&(R=M.intersectionRatio>=1);l()},{root:t,threshold:1,rootMargin:"2px"});v.observe(d),f!==d&&v.observe(f),e.drawerEdgeObserver=v}l()}function Yi(e){const t=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,i=e.root.querySelector("#secondaryMapToolsBar");i&&i.classList.toggle("hidden",!t)}function ee(e){e.syncContextualMapToolsBar();const t=e.root.querySelector("#inspectorPanel");if(!e.inspectSelection){e.lastInspectedKey="",e.inspectorCollapsed=!1,delete t.dataset.inspSig,t.classList.add("hidden"),t.classList.remove("inspector-collapsed"),e.syncHudFocusVisibility();return}const i=e.inspectSelection.kind==="building"?`b:${e.inspectSelection.uid}`:e.inspectSelection.kind==="staff"?`s:${e.inspectSelection.id}`:`z:${e.inspectSelection.zoneId}`,s=i===e.lastInspectedKey;if(s||(e.lastInspectedKey=i),e.inspectorCollapsed=!1,t.classList.remove("inspector-collapsed"),e.inspectSelection.kind==="building"){const n=e.inspectSelection.uid,a=e.sim.state.buildings.find(w=>w.uid===n);if(!a){e.inspectSelection=null,delete t.dataset.inspSig,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const c=ie(a.itemId),o=Date.now(),r=o<a.constructEndsAt,d=Math.max(0,Math.ceil((a.constructEndsAt-o)/1e3)),f=e.sim.getBuildingProductionPerCycle(a,c),y=fn(c,a.stars),R=(e.sim.rideQueues.get(a.uid)??[]).length,l=e.sim.isBuildingConnected(a.uid),v=e.sim.activeSynergies.buildingGoldMult.get(a.uid)??1,b=c.category==="ride"&&!c.isCoasterTrackPiece,M=!!c.isCustomCoasterStation&&!r;let B="none",P="",A=0;if(c.isFarmlandPlot&&!r){const w=e.sim.getPlotEffectiveSoilTier(a),D=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),j=e.sim.getPlotSoilUpgradeCostInfo(a.uid)?.canAfford?1:0;if(a.cropId){const K=Te[a.cropId],Q=a.cropReadyAt??o,X=e.sim.state.cropMastery?.[K.id]??0,se=Lt(0,!1,X,K.growSec).growSec,Z=a.cropPlantedAt??Q-se*1e3,de=Math.max(0,Math.ceil((Q-o)/1e3)),fe=de<=0;A=fe?100:Math.max(6,Math.min(98,Math.round((o-Z)/Math.max(1e3,Q-Z)*100))),P=`${fe?"Chín":re(de)}${a.cropRotatedBonus?" · ×2":""}`,B=`${K.id}:${fe?1:0}:${a.cropWateredBoost?1:0}:${a.cropRotatedBonus?1:0}:${w}:${a.cropCompostBoost?1:0}:${D}:${j}:${e.sim.state.morningDewPhials??0}`}else{const K=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],Q=Object.keys(Te).map(X=>e.sim.getSeedCount(X)).join(".");B=`empty:${e.seedFilterMode}:${e.activeSeedCropId??""}:${K?.lastFamily??""}:${a.harvestCycleCount??0}:${w}:${a.cropCompostBoost?1:0}:${D}:${j}:${Q}`}}let H="none",h="",S=0;if(c.isAnimalPasturePlot&&!r)if(!a.pastureAnimalId)H="empty";else{const w=Ne[a.pastureAnimalId],D=a.pastureReadyAt??o,_=a.pastureStockedAt??D-w.cycleSec*1e3,j=Math.max(0,Math.ceil((D-o)/1e3)),K=j<=0;S=K?100:Math.max(6,Math.min(98,Math.round((o-_)/Math.max(1e3,D-_)*100)));const Q=w.goodId?ce(w.goodId):null,X=a.pastureGourmetBoost?2:1,se=a.pastureGourmetBoost?1.5:1,Z=Math.round(w.sellValue*se),de=w.yieldQty*X,fe=a.pastureGourmetBoost?2:1;h=K?`🧺 +${Z} Sickle${Q?` +${de} ${Q.name}`:""} +${fe} 🌿`:`⏱️ ${re(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`;const me=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),$e=e.sim.getAvailableGourmetFeedCrop()??"none";H=`${a.pastureAnimalId}:${K?1:0}:${a.pastureFedBoost?1:0}:${a.pastureGourmetBoost?1:0}:${me}:${$e}:${e.sim.state.morningDewPhials??0}`}let E="none",x="";if(c.workshopGroupId&&!r){const w=e.sim.getWorkshopRecipesForBuilding(c),D=a.workshopQueue??[],_=a.readyFarmGoods??[],j=w.map(Z=>{const de=!e.sim.state.sandboxMode&&e.sim.state.level<Z.unlockLevel,fe=!de&&(e.sim.state.sandboxMode||Z.inputs.every(me=>e.sim.getFarmItemCount(me.itemId)>=me.qty));return`${Z.id}:${de?"L":fe?"Y":"N"}:${Z.inputs.map(me=>e.sim.state.sandboxMode?"X":e.sim.getFarmItemCount(me.itemId)).join(".")}`}).join(","),K=D[0],Q=K?Math.max(0,Math.ceil((K.endsAt-o)/1e3)):0,X=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid).reductionPct:0,se=e.sim.getActiveSeasonFarmSynergy().seasonId;x=K?re(Q):"Trống",E=`${_.join(",")}|${D.map(Z=>`${Z.goodId}:${Z.recipeId??""}`).join(",")}|${e.sim.state.morningDewPhials??0}|${X}|${se}|${j}`}let m="done",T=100,p="",k="";if(r){const w=Math.max(0,a.buildReducedSec??0),D=Math.max(1e3,c.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+w*1e3);T=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/D)*100)));const _=e.sim.getBuildingMinFloorSec(a),j=Math.max(0,d-_),K=j<=0&&e.sim.getActiveConstructions(o).some(X=>X.uid!==a.uid&&Math.ceil((X.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(X)),Q=j>0||K;p=`${re(d)}${w>0?` (−${pe(w)})`:""}`,k=`${T}%`,m=`1:${w}:${j>0?1:0}:${Q?1:0}:${e.sim.state.morningDewPhials??0}`}let q="";if(!r&&!a.awaitingUnveil&&c.baseIncome>0&&c.cycleSec>0&&!c.isFarmlandPlot&&!c.isAnimalPasturePlot){const w=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,D=$s(a,c),_=Math.max(1,D*w),j=Math.max(0,(o-(a.lastTickAt||o))/1e3),K=Math.max(1,Math.ceil(_-j%_));q=re(K)}const N=c.isCreatureHabitat?e.sim.biomeCache.get(a.uid):void 0,z=c.isBackstage?e.sim.backstageCache.get(a.uid):void 0,C=[a.uid,a.itemId,a.stars,a.rotation,a.awaitingUnveil?1:0,l?1:0,v.toFixed(2),a.visitorsServed,R,a.storedSickle,f.galleons,f.xp,Math.round(a.durability),a.isBrokenDown?1:0,a.needsTreeRevival?1:0,a.lastPlantedCropId??"",(a.readyFruitCrops??[]).length,a.creatureBondLevel??1,a.creatureStage??"",Math.round(a.creatureHunger??90),N?.score??50,z?`${z.shieldCount}/${z.needed}`:"",e.sim.state.level,e.sim.state.sandboxMode?1:0,e.sim.isVisitingNeighbor?1:0,!r&&e.sim.canStashBuilding(a.uid)?1:0,e.sim.getActiveFestival(),m,B,H,E].join("#");if(!t.classList.contains("hidden")&&t.dataset.inspSig===C){const w=(D,_)=>{const j=t.querySelector(`[data-insp-live="${D}"]`);j&&j.textContent!==_&&(j.textContent=_)};if(P){w("crop-timer",P);const D=t.querySelector('[data-insp-live="crop-bar"]');D&&(D.style.width=`${A}%`)}if(h){w("pasture-timer",h);const D=t.querySelector('[data-insp-live="pasture-bar"]');D&&(D.style.width=`${S}%`)}if(E!=="none"&&w("ws-timer",x),r){w("build-timer",p),w("build-pct",k);const D=t.querySelector('[data-insp-live="build-bar"]');D&&(D.value=T)}q&&w("prod-cycle",q);return}t.dataset.inspSig=C;const u={egg:"🥚 Trứng",baby:"🐣 Non",adult:"🦄 Trưởng thành",legendary:"🌟 Huyền thoại"};Sn(c),e.sim.getEffectivePrice(a,c),e.sim.getPriceValueVerdict(a,c);const $=c.isFarmlandPlot&&!r?(()=>{const w=e.sim.getPlotEffectiveSoilTier(a),D=Ha(w),_=e.sim.getPlotSoilUpgradeCostInfo(a.uid),j=e.sim.getActiveSeasonFarmSynergy(),K=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),Q=!a.cropCompostBoost&&(!!e.sim.state.sandboxMode||K>=1),X=`
                <div class="soil-tier-banner">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>🌱 Bậc ${D.labelRom} · ${g(D.nameVi)}</strong>
                    <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 ×${e.sim.state.sandboxMode?"∞":K}</span>
                  </div>
                  <div class="hs-stat-pills">
                    <span class="hs-stat-pill" title="Sản lượng cộng thêm mỗi vụ">🌱 +${D.yieldBonus}</span>
                    <span class="hs-stat-pill" title="Hệ số thưởng Sickle và XP khi thu hoạch">🪙 ×${D.harvestGoldXpMult.toFixed(2)}</span>
                    <span class="hs-stat-pill hs-season-synergy-pill" title="Lợi Thế Mùa (${g(j.nameVi)}): ${g(j.cropBonusSummaryVi)}">${g(j.shortBadgeVi)}</span>
                    ${D.rejuvenateOnRotate?'<span class="hs-stat-pill" title="Luân canh khác họ giúp hồi sức đất">🍀 Hồi đất</span>':""}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Đã bón Phân Ủ Thảo Dược: cộng 2 nông sản vụ này">🌿 +2</span>':""}
                  </div>
                  <div class="soil-tier-actions">
                    ${_?.nextTier&&_.nextMeta?`<button type="button" class="brass-btn ${_.canAfford?"gold-cta":""}" data-insp-upgrade-soil="1" title="${_.unlockedByLevel?`Nâng cấp lên Đất Bậc ${_.nextMeta.labelRom}`:`Mở khoá Đất Bậc ${_.nextMeta.labelRom} tại Cấp ${_.nextMeta.unlockLevel}`}" ${_.unlockedByLevel?"":"disabled"}>${_.unlockedByLevel?e.sim.state.sandboxMode?`Bậc ${_.nextMeta.labelRom} · 0 Sickle`:`Nâng Bậc ${_.nextMeta.labelRom} · ${_.compostCost}🌿 · 🪙${_.effectiveSickleCost.toLocaleString("vi-VN")}`:`🔒 Bậc ${_.nextMeta.labelRom} (Cấp ${_.nextMeta.unlockLevel})`}</button>`:'<span class="hs-stat-pill is-active" title="Đất canh tác đã đạt cấp tối đa Bậc V">⭐ Bậc V</span>'}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Thửa đất đã bón Phân Ủ vụ này">🌿 Đã bón</span>':`<button type="button" class="brass-btn" data-insp-compost-plot="1" title="Bón 1 Phân Ủ Thảo Dược: cộng 2 nông sản và xoá mỏi đất" ${Q?"":"disabled"}>🌿 Bón đất (+2)</button>`}
                  </div>
                </div>
              `;if(!a.cropId){const ye=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],Oe=Math.max(a.harvestCycleCount??0,ye?.fatigueStep??0),W=Object.values(Te).sort((ne,Ce)=>ne.unlockLevel-Ce.unlockLevel||ne.growSec-Ce.growSec).filter(ne=>e.seedFilterMode==="flowers"?!!ne.isFlowerCrop:e.seedFilterMode==="crops"?!ne.isFlowerCrop:!0),oe=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(ne=>`
                      <button
                        type="button"
                        class="seed-filter-pill ${e.seedFilterMode===ne.id?"active":""}"
                        data-insp-seed-filter="${ne.id}"
                        aria-pressed="${e.seedFilterMode===ne.id}"
                      >${ne.label}</button>
                    `).join(""),J=W.map(ne=>{const Ce=!e.sim.state.sandboxMode&&e.sim.state.level<ne.unlockLevel,Ze=e.sim.getPlantableSeedCount(ne.id),Ie=La(ne.id),Ot=!!(ye&&ye.lastFamily!==Ie),Tt=e.sim.state.cropMastery?.[ne.id]??0,Ft=Lt(Oe,Ot,Tt,ne.growSec),pa=`${pe(Ft.growSec)}${Ft.isRotatedBonus?" · 🍀 ×2":""}`,vs=e.activeSeedCropId===ne.id;return`
                      <div class="seed-card-slot ${Ce?"locked":""} ${vs?"selected":""} ${!Ce&&Ze<=0?"out-of-seeds":""}">
                        <button
                          type="button"
                          class="seed-card seed-tray-card ${Ce?"locked":""} ${vs?"selected":""} ${!Ce&&Ze<=0?"out-of-seeds":""}"
                          data-plant-crop="${ne.id}"
                          ${Ce?"disabled":""}
                        >
                          <span class="seed-card-seed-badge ${Ce?"is-locked":Ze>0?"has-seed":"no-seed"}">
                            ${Ce?`Cấp ${ne.unlockLevel}`:`×${Ze}`}
                          </span>
                          <img src="${Qt(ne.id)}" alt="${g(ne.name)}" class="seed-card-img" />
                          <span class="seed-card-name">${g(ne.name)}</span>
                          <span class="seed-card-meta">${pa}</span>
                        </button>
                        ${Ce?"":`<button type="button" class="seed-card-add-btn" data-insp-buy-seed="${ne.id}" aria-label="Mua 1 hạt ${g(ne.name)} (${ne.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${g(ne.name)} (${ne.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":ne.seedCost.toLocaleString("vi-VN")}</button>`}
                      </div>
                    `}).join(""),ae={grain:"Lúa mạch/Ngũ cốc",produce:"Rau củ quả",flower:"Hoa cảnh",magical:"Thảo dược phép"},ge=ye?.lastFamily?`<div class="hs-insp-note">Luân canh ×2 · Khác họ <strong>${ae[ye.lastFamily]??ye.lastFamily}</strong></div>`:"",xe=a.lastPlantedCropId??e.sim.ensureFarmBarn().lastPlantedCropId,Me=xe?Te[xe]:null;return`
                  <div class="ws-inspector-board">
                    ${X}
                    <div class="ws-board-title" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <span>Chọn hạt</span>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        ${Me?`<button id="btnInspReplantLast" type="button" class="brass-btn gold-cta" title="Gieo lại ${g(Me.name)}">🌱 Gieo lại ${g(Me.name)}</button>`:""}
                        <button id="btnInspOpenSeedQuiz" type="button" class="brass-btn sq-tray-quiz-cta">
                          Đố nhận hạt
                        </button>
                      </div>
                    </div>
                    ${ge}
                    <div class="seed-filter-bar" role="group" aria-label="Bộ lọc hạt giống" style="margin-bottom:6px;">${oe}</div>
                    <div class="seed-picker-grid">${J}</div>
                  </div>
                `}const se=Te[a.cropId],Z=a.cropReadyAt??o,de=e.sim.state.cropMastery?.[se.id]??0,fe=Lt(0,!1,de,se.growSec).growSec,me=a.cropPlantedAt??Z-fe*1e3,$e=Math.max(0,Math.ceil((Z-o)/1e3)),Be=$e<=0,Se=Ia(de),ke=Math.max(0,e.sim.state.morningDewPhials??0),Xe=se.yieldQty*(a.cropRotatedBonus?2:1)+D.yieldBonus+(a.cropRotatedBonus?D.extraRotateYield:0)+(a.cropCompostBoost?2:0),Ye=Be?100:Math.max(6,Math.min(98,Math.round((o-me)/Math.max(1e3,Z-me)*100)));return`
                <div class="ws-inspector-board">
                  ${X}
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${Qt(se.id)}" alt="${g(se.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div class="hs-insp-name">${g(se.name)} <span class="hs-insp-meta">· Bậc ${Se.labelRom}</span></div>
                      <div class="hs-insp-stat" data-insp-live="crop-timer">
                        ${Be?"Chín":re($e)}${a.cropRotatedBonus?" · ×2":""}
                      </div>
                      <div class="hs-insp-meta">${de} vụ</div>
                    </div>
                  </div>
                  <div class="quest-bar" style="height:8px;margin-bottom:8px;">
                    <div class="quest-bar-fill" data-insp-live="crop-bar" style="width:${Ye}%"></div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    ${Be?`
                          <button id="btnInspHarvestCrop" type="button" class="owl-green-send-btn" style="width:100%;">
                            <img src="/trang-trai-hang-soc/sprites/ui_icon_golden_sickle.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                            Gặt +${Xe}
                          </button>
                        `:a.cropWateredBoost?'<div class="hs-insp-meta" style="flex:1;text-align:center;padding:8px 4px;">Đã tưới</div>':`
                            <button id="btnInspWaterCrop" type="button" class="brass-btn gold-cta" style="flex:1;">
                              <img src="/trang-trai-hang-soc/sprites/ui_icon_watering_can.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                              Tưới −30%
                            </button>
                          `}
                    ${!Be&&(ke>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            Sương Mai ×${ke}
                          </button>`:""}
                  </div>
                </div>
              `})():"",V=c.workshopGroupId&&!r?(()=>{const w=e.sim.getWorkshopRecipesForBuilding(c),D=a.workshopQueue??[],_=a.readyFarmGoods??[],j=e.sim.getEffectiveWorkshopQueueCapacity(a),K=e.sim.getNextWorkshopExtraSlotCost(a),Q=e.sim.getWorkshopMastery(c.workshopGroupId),X=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid):null,se=e.sim.getActiveSeasonFarmSynergy(),Z=e.sim.getSeasonWorkshopSpeedMult(c.workshopGroupId),de=e.sim.getHarvestFeastActivePerks(),fe=Aa(a.stars)*Q.speedMult*(X?.speedMult??1)*Z*de.workshopSpeedMult,me=Q.nextTarget?Math.min(100,Math.round(Q.completedCount/Q.nextTarget*100)):100,$e=Math.max(0,Math.floor(e.sim.state.morningDewPhials??0)),Be=!e.sim.isVisitingNeighbor&&($e>0||!!e.sim.state.sandboxMode),Se=`
                <div class="hs-stat-pills" style="margin-top:5px;">
                  ${X?`<span class="hs-stat-pill hs-apiary-pill ${X.reductionPct>0?"is-active":""}" title="${g(X.summaryVi)}">🍯 Thụ Phấn −${X.reductionPct}% (${X.countedSources}/${X.maxCountedSources})</span>`:""}
                  <span class="hs-stat-pill hs-season-synergy-pill ${Z<1?"is-active":""}" title="Lợi Thế Mùa (${g(se.nameVi)}): ${g(se.workshopBonusSummaryVi??se.cropBonusSummaryVi)}">${g(se.shortBadgeVi)}</span>
                </div>
              `,ke=`
                <div class="quest-card-mini" style="margin-bottom:8px;padding:7px 9px;font-size:12px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>Thông Thạo Xưởng: <span class="hs-insp-stars-inline">${Q.starsLabel}</span></strong>
                    <span style="font-weight:700;opacity:0.86;">${Q.nextTarget?`${Q.completedCount}/${Q.nextTarget} mẻ`:`${Q.completedCount} mẻ · Tối đa`}</span>
                  </div>
                  <div class="quest-bar" style="height:6px;margin:5px 0 4px;">
                    <div class="quest-bar-fill" style="width:${me}%"></div>
                  </div>
                  <div style="font-size:11px;opacity:0.84;">${g(Q.perkSummaryVi)}</div>
                  ${Se}
                </div>
              `,Xe=_.length>0?`
                    <div class="ws-ready-shelf">
                      <div class="ws-ready-icons">
                        ${_.slice(0,5).map(J=>{const ae=ze[J];return`<img src="/trang-trai-hang-soc/sprites/${ae.iconKey}.webp" alt="${g(ae.name)}" title="${g(ae.name)}" class="ws-ready-good-img" />`}).join("")}
                      </div>
                      <button id="btnInspCollectGoods" type="button" class="owl-green-send-btn ws-collect-btn">
                        🧺 Thu (${_.length})
                      </button>
                    </div>
                  `:"",Ye=w.map(J=>{const ae=ze[J.goodId],ge=J.name??ae.name,xe=J.name&&J.name!==ae.name?`title="Ra lò thành phẩm: ${g(ae.name)}"`:"",Me=!e.sim.state.sandboxMode&&e.sim.state.level<J.unlockLevel,ne=!Me&&(e.sim.state.sandboxMode||J.inputs.every(Ie=>e.sim.getFarmItemCount(Ie.itemId)>=Ie.qty)),Ce=J.inputs.map(Ie=>{const Ot=ce(Ie.itemId),Tt=e.sim.getFarmItemCount(Ie.itemId);return`<span class="ws-ing-chip ${e.sim.state.sandboxMode||Tt>=Ie.qty?"ok":"lack"}">${g(Ot.name)} ${e.sim.state.sandboxMode?"∞":Tt}/${Ie.qty}</span>`}).join(" "),Ze=J.chainTier===3?'<span class="ws-chain-badge is-tier3" title="Công thức Chuỗi Nghệ Nhân Bậc 3: +40% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 3 (+40%)</span>':J.chainTier===2?'<span class="ws-chain-badge is-tier2" title="Công thức Chuỗi Nghệ Nhân Bậc 2: +25% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 2 (+25%)</span>':"";return`
                    <button
                      type="button"
                      class="ws-recipe-card ${ne?"craftable":""} ${Me?"locked":""} ${J.chainTier?"is-chain-recipe":""}"
                      data-ws-enqueue="${J.id}"
                      ${xe}
                      ${Me?"disabled":""}
                    >
                      ${Ze}
                      <div class="ws-recipe-name">${g(ge)}</div>
                      <div class="ws-recipe-art-wrap">
                        <img src="/trang-trai-hang-soc/sprites/${ae.iconKey}.webp" alt="${g(ge)}" class="ws-recipe-img" />
                        ${ne?'<span class="ws-check-dot">✓</span>':""}
                      </div>
                      <div class="ws-recipe-ings">
                        ${Me?`🔒 Lv.${J.unlockLevel}`:Ce}
                      </div>
                      <div class="ws-recipe-time">⏱️ ${pe(Math.max(5,Math.round(J.craftSec*fe)))}</div>
                    </button>
                  `}).join(""),ye=D[0],Oe=ye?Math.max(0,Math.ceil((ye.endsAt-o)/1e3)):0,He=ye?ze[ye.goodId]:null,W=Array.from({length:Math.max(1,j-1)},(J,ae)=>{const ge=ae+1,xe=D[ge];if(xe){const Me=ze[xe.goodId];return`
                    <div class="ws-slot-card filled has-cancel" title="Đang chờ khay #${ge+1}: ${g(Me.name)}">
                      <img src="/trang-trai-hang-soc/sprites/${Me.iconKey}.webp" alt="${g(Me.name)}" class="ws-slot-img" />
                      ${e.sim.isVisitingNeighbor?'<span class="ws-check-dot">✓</span>':`<button type="button" class="ws-slot-cancel-btn" data-ws-cancel-slot="${ge}" title="Huỷ khay chờ #${ge+1} — hoàn 100% nguyên liệu vào Kho Đỏ" aria-label="Huỷ khay chờ ${ge+1} (hoàn 100%)">✕ Huỷ</button>`}
                      <div class="ws-slot-bar"></div>
                    </div>
                  `}return ae===D.length-(ye?1:0)?`
                    <div class="ws-slot-plus" title="Thêm vào khay">
                      <span>+</span>
                    </div>
                  `:`
                  <div class="ws-slot-card empty" title="Trống">
                    <span style="font-size:11px;font-weight:700;opacity:0.65;">Trống</span>
                  </div>
                `}).join(""),oe=K!==null&&!e.sim.isVisitingNeighbor?`
                    <button
                      id="btnInspExpandWsSlot"
                      type="button"
                      class="ws-slot-card empty"
                      title="Mở thêm +1 khay hàng đợi vĩnh viễn (${K} Sickle)"
                      style="cursor:pointer;border-style:dashed;padding:4px 6px;"
                    >
                      <span style="font-size:11px;font-weight:800;line-height:1.2;">+1 Khay<br/>🪙${e.sim.state.sandboxMode?0:K}</span>
                    </button>
                  `:"";return`
                <div class="ws-inspector-board">
                  ${ke}
                  ${Xe}
                  <div class="ws-recipe-grid">${Ye}</div>
                  <div class="ws-oven-strip">
                    <div class="ws-oven-hearth ${ye?"baking":""}">
                      <div class="ws-oven-arch">
                        ${He?`<img src="/trang-trai-hang-soc/sprites/${He.iconKey}.webp" alt="${g(He.name)}" class="ws-oven-good-img" />`:'<span style="font-size:18px;">🪵</span>'}
                      </div>
                      <div class="ws-oven-caption">
                        ${ye?`<strong data-insp-live="ws-timer">${re(Oe)}</strong>`:'<strong data-insp-live="ws-timer">Trống</strong>'}
                      </div>
                      ${ye?`<div class="ws-hearth-actions">
                              <button id="btnInspSpeedSlot" type="button" class="ws-speed-pill" title="Dùng 1 Cát">⚡ 1⏳</button>
                              ${Be?'<button type="button" class="ws-dew-pill" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút mẻ đang chế biến">🧪 Sương Mai (−15p)</button>':""}
                            </div>`:""}
                    </div>
                    <div class="ws-queue-slots">${W}${oe}</div>
                  </div>
                </div>
              `})():"",I=c.isAnimalPasturePlot&&!r?(()=>{if(!a.pastureAnimalId)return`
                  <div class="ws-inspector-board">
                    <div class="ws-board-title">
                      <span>Chọn thú</span>
                    </div>
                    <div class="seed-picker-grid">${Object.values(Ne).map(Se=>{const ke=!e.sim.state.sandboxMode&&e.sim.state.level<Se.unlockLevel;return`
                      <button
                        type="button"
                        class="seed-card ${ke?"locked":""}"
                        data-stock-animal="${Se.id}"
                        ${ke?"disabled":""}
                      >
                        <span class="seed-card-seed-badge ${ke?"is-locked":"has-seed"}">
                          ${ke?`Cấp ${Se.unlockLevel}`:`🪙${Se.cost.toLocaleString("vi-VN")}`}
                        </span>
                        <img src="/trang-trai-hang-soc/sprites/${Se.spritePair[0]}.webp" alt="${g(Se.name)}" class="seed-card-img pasture-card-img" />
                        <span class="seed-card-name">${g(Se.name)}</span>
                        <span class="seed-card-meta">${pe(Se.cycleSec)} · +🪙${Se.sellValue}</span>
                      </button>
                    `}).join("")}</div>
                  </div>
                `;const w=Ne[a.pastureAnimalId],D=a.pastureReadyAt??o,_=a.pastureStockedAt??D-w.cycleSec*1e3,j=Math.max(0,Math.ceil((D-o)/1e3)),K=j<=0,Q=K?100:Math.max(6,Math.min(98,Math.round((o-_)/Math.max(1e3,D-_)*100))),X=w.goodId?ce(w.goodId):null,se=e.sim.getAvailableGourmetFeedCrop(),Z=se?Te[se]:null,de=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),fe=a.pastureGourmetBoost?2:1,me=Math.round(w.sellValue*(a.pastureGourmetBoost?1.5:1)),$e=a.pastureGourmetBoost?2:1;return`
                <div class="ws-inspector-board">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                    <img src="/trang-trai-hang-soc/sprites/${w.spritePair[0]}.webp" alt="${g(w.name)}" style="width:46px;height:46px;object-fit:contain;" />
                    <div style="flex:1;">
                      <div class="hs-insp-title">${g(w.name)}</div>
                      <div style="font-size:12px;font-weight:700;opacity:0.86;" data-insp-live="pasture-timer">
                        ${K?`🧺 +${me} Sickle${X?` +${w.yieldQty*fe} ${g(X.name)}`:""} +${$e} 🌿`:`⏱️ ${re(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`}
                      </div>
                      <div class="hs-stat-pills">
                        <span class="hs-stat-pill" title="Thu hoạch nhận thêm Phân Ủ Thảo Dược">🌿 +${$e} (Kho: ×${e.sim.state.sandboxMode?"∞":de})</span>
                      </div>
                    </div>
                  </div>
                  <div class="quest-bar" style="height:8px;margin-bottom:8px;">
                    <div class="quest-bar-fill" data-insp-live="pasture-bar" style="width:${Q}%"></div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${K?`
                          <button id="btnInspHarvestPasture" type="button" class="owl-green-send-btn" style="flex:1;padding:8px 12px;font-size:13px;">
                            🧺 Thu (+${me} Sickle · +${$e}🌿)
                          </button>
                        `:`
                          ${a.pastureFedBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho thú ăn cỏ thường">🌾 Đã cho ăn</span>':`
                                <button id="btnInspFeedPasture" type="button" class="brass-btn gold-cta" style="flex:1;" title="Cho thú ăn cỏ giúp rút ngắn 35% thời gian chờ">
                                  🌾 Cho ăn (-35%)
                                </button>
                              `}
                          ${a.pastureGourmetBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho ăn khẩu phần thượng hạng: nhân đôi sản vật và nhận 2 Phân Ủ">🌿 Đã ăn (×2 · +2🌿)</span>':`<button id="btnInspFeedPastureGourmet" type="button" class="brass-btn ${Z||e.sim.state.sandboxMode?"gold-cta":""}" style="flex:1;" title="Cho ăn ${e.sim.state.sandboxMode?0:qa} nông sản để nhân đôi sản vật và nhận 2 Phân Ủ">${Z?Z.emoji:"🌽"} Thượng hạng (×2 · +2🌿)</button>`}
                        `}
                    <button id="btnInspClearPasture" type="button" class="brass-btn" title="Đổi thú">
                      🔄 Đổi
                    </button>
                    ${!K&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            🧪 -15p (×${e.sim.state.morningDewPhials??0})
                          </button>`:""}
                  </div>
                </div>
              `})():"",L=`${c.isFarmlandPlot?"Ruộng":c.isAnimalPasturePlot?"Đồng cỏ":c.connectableGroup==="flower_garden"?"Vườn hoa":c.workshopGroupId?"Xưởng":`${a.visitorsServed} lượt`}${b?` · ${R}/${$n}`:""}`;t.classList.remove("hidden"),t.classList.toggle("inspector-wide-ws",!!((c.workshopGroupId||c.isFarmlandPlot||c.isAnimalPasturePlot)&&!r)),e.syncHudFocusVisibility();const O=Ws(c),F=s?t.scrollTop:0;t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-head-main">
            ${O?`<img src="${O}" alt="${g(c.name)}" class="inspector-thumb" />`:""}
            <div class="hs-insp-head-copy">
              <div class="hs-insp-title">${g(c.name)}</div>
              <div class="hs-insp-meta"><span class="hs-insp-stars-inline">${"★".repeat(a.stars)}${"☆".repeat(5-a.stars)}</span> · ${L}${l?"":' · <span class="hs-insp-warn">Chưa nối đường</span>'}${v>1?` · +${Math.round((v-1)*100)}%`:""}</div>
            </div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        ${$}
        ${I}
        ${V}
        ${c.id==="burrow_apple_orchard"&&!r?a.needsTreeRevival?`<div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                  <div style="font-weight:700;margin-bottom:6px;">🍎 Cây táo cần hồi sinh sau 3 vụ (bón 1 🌿 Phân Ủ hoặc nhờ bạn bè chăm giúp)</div>
                  <button id="btnInspReviveTree" type="button" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">🌿 Hồi sinh Vườn Táo (+2 🍎)</button>
                </div>`:`<div class="hs-insp-drop-meta">🍎 Mùa trái cây lâu năm: còn <strong>${Math.max(0,3-(a.orchardHarvestsUsed??0))}/3</strong> vụ trước khi cần hồi sinh</div>`:""}

        ${c.producesIngredient&&!r?`<div class="hs-insp-drop-meta">Rơi: <strong>${Xt[c.producesIngredient].name}</strong></div>`:""}

        ${r?(()=>{const w=Math.max(0,a.buildReducedSec??0),D=Math.max(1e3,c.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+w*1e3),_=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/D)*100))),j=e.sim.getBuildingMinFloorSec(a),K=Math.max(0,d-j),Q=K<=0&&e.sim.getActiveConstructions(o).some(Z=>Z.uid!==a.uid&&Math.ceil((Z.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(Z)),X=K>0||Q,se=c.isCreatureHabitat?"Tiến độ ấp trứng":"Tiến độ xây dựng";return`
                  <div class="hs-insp-build-wrap">
                    <div class="hs-insp-build-head">
                      <span>${c.isCreatureHabitat?"Đang ấp":"Đang xây"} · <strong data-insp-live="build-timer">${re(d)}${w>0?` (−${pe(w)})`:""}</strong></span>
                      <span data-insp-live="build-pct">${_}%</span>
                    </div>
                    <progress class="ts-build-progress" data-insp-live="build-bar" max="100" value="${_}" aria-label="${se}"></progress>
                    <div class="hs-insp-actions-row">
                      <button id="btnInspPlayMinigameSpeed" type="button" class="brass-btn gold-cta hs-insp-speed-btn" ${X?"":"disabled"} title="Thắng 1 màn trừ 30–75p giờ xây">Khảo thí −30p</button>
                      <button id="btnInspQuizSpeed" type="button" class="brass-btn hs-insp-speed-btn" ${X?"":"disabled"} title="Đố ngoại ngữ trừ 10–25p giờ xây">Thần chú −10p</button>
                      ${K>0&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">−15p ×${e.sim.state.morningDewPhials??0}</button>`:""}
                      ${e.sim.state.sandboxMode?'<button id="btnFinishNowSand" type="button" class="brass-btn" title="Hoàn tất ngay">Xong</button>':K>0&&(e.sim.state.timeSand??0)>0?`<button id="btnUseOneSand" type="button" class="brass-btn" title="Dùng 1 Cát Xoay Thời Gian rút ngắn 15 phút">⏳ −15p (×${e.sim.state.timeSand})</button>`:""}
                    </div>
                  </div>
                `})():a.awaitingUnveil?`
                <div class="hs-insp-actions-row">
                  <button id="btnInspUnveilBuilding" type="button" class="brass-btn gold-cta" style="flex:1;">Cắt băng khánh thành</button>
                </div>
              `:c.baseIncome>0?(()=>{const w=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,D=$s(a,c),_=c.isAnimalPasturePlot&&a.pastureAnimalId?Ne[a.pastureAnimalId]:null,j=Math.max(1,D*w),K=Math.max(0,(o-(a.lastTickAt||o))/1e3),Q=Math.max(1,Math.ceil(j-K%j));return`
                    <div class="hs-insp-prod-row">
                      <div class="hs-insp-prod-copy">
                        <strong id="lblBuildingProdVal">+${_?.sellValue??f.galleons}🪙 +${_?.xp??f.xp}⭐</strong> / ${pe(_?.cycleSec??D)}${c.cycleSec>0&&!c.isFarmlandPlot&&!c.isAnimalPasturePlot?` · <span data-insp-live="prod-cycle">${re(Q)}</span>`:""} · Kho: <strong>${a.storedSickle}🪙</strong>
                      </div>
                      ${a.storedSickle>0?`<button id="btnCollectSingle" type="button" class="brass-btn gold-cta">Thu +${a.storedSickle} Sickle</button>`:""}
                    </div>
                  `})():""}

        ${b&&!r&&!c.isFlooPortal&&a.isBrokenDown?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:4px;">
                  <span>Độ bền</span>
                  <span style="color:${a.isBrokenDown?"#dc2626":a.durability<50?"#b45309":"#15803d"};">${Math.round(a.durability)}%</span>
                </div>
                <progress max="100" value="${Math.round(a.durability)}" aria-label="Độ bền"></progress>
                ${a.isBrokenDown||a.durability<98?`<button id="btnRepairRide" type="button" class="brass-btn ${a.isBrokenDown?"gold-cta":""}" style="width:100%;margin-top:6px;">Sửa (0 Sickle)</button>`:""}
              </div>
            `:""}

        

        ${c.isCustomCoasterStation&&a.coasterStats&&!r?`
              <div class="hs-insp-prod-row">
                <span class="hs-insp-prod-copy">Ray ${a.coasterStats.lengthMeters}m · Hứng khởi ${a.coasterStats.excitement}/10</span>
                <button id="btnAutoLoopCoaster" type="button" class="brass-btn gold-cta">Tự lắp ray</button>
              </div>
            `:""}

        ${M?`
              <button id="btnEnterRideCam" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Ride Cam</button>
            `:""}

        ${(c.isWorkshopBrewery||c.producesIngredient||c.isFireworksLauncher)&&!r?`
              <div class="hs-insp-actions-row" style="margin-bottom:6px;">
                <button id="btnInspOpenWorkshop" type="button" class="brass-btn gold-cta" style="flex:1;">Xưởng</button>
                ${c.isFireworksLauncher?'<button id="btnInspFireworks" type="button" class="brass-btn" style="flex:1;">Pháo hoa</button>':""}
              </div>
            `:""}

        ${c.isCreatureHabitat&&!r?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong>${g(a.creatureNickname||c.creatureName||c.name)}</strong>
                  <span class="morph-pill ${a.creatureMorph==="radiant"?"radiant":a.creatureMorph==="mystic"?"mystic":""}">
                    ${Pa[a.creatureMorph??"normal"].badge}
                  </span>
                </div>
                <div>Lv.${a.creatureBondLevel??1}/${Ea} · ${u[a.creatureStage??"baby"]} · Môi trường ${N?.score??50}% · No ${Math.round(a.creatureHunger??90)}%</div>
                <div class="hs-insp-actions-row" style="margin-top:6px;">
                  <button id="btnFeedBeast" type="button" class="brass-btn" style="flex:1;">Cho ăn</button>
                  <button id="btnInspOpenSuitcase" type="button" class="brass-btn gold-cta" style="flex:1;">Vali</button>
                </div>
              </div>
            `:""}

        ${c.isBackstage&&z&&!r?`
              <div class="hs-insp-drop-meta" style="color:${z.isShielded?"#15803d":"#dc2626"};">
                Che chắn: ${z.shieldCount}/${z.needed} ${z.isShielded?"✓ (+25% Sickle)":""}
              </div>
            `:""}

        ${c.id==="burrow_honeydukes_canon"&&!r?`
              <button id="btnInspOpenHoneydukesMatch3" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Vào Bùa Gặt Honeydukes</button>
            `:""}

        ${(c.id==="burrow_owl_post"||c.id==="eeylops_owl_emporium")&&!r?'<button id="btnInspOpenOwlOrders" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Bảng Đơn Hàng Cú</button>':""}
        ${c.id==="burrow_feast_marquee"&&!r?'<button id="btnInspOpenFeastMarquee" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Đại Tiệc Mùa Gặt</button>':""}
        ${c.id==="floo_fireplace_gate"&&!r?'<button id="btnInspOpenNeighbors" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Sổ Hàng Xóm &amp; Cổng Floo</button>':""}
        ${r?"":`<div class="hs-insp-actions-row">
                ${a.stars<5?`<button id="btnUpgStar" type="button" class="brass-btn hs-insp-upg-btn">${c.workshopGroupId?`Nâng ${a.stars+1}★ (+1 khay, −8% giờ lò)`:`Nâng ${a.stars+1}★`} · 🌟${Ba(a.stars)} + 🪙${y.toLocaleString("vi-VN")}</button>`:'<span class="hs-insp-max-stars">5★ Tối đa</span>'}
              </div>`}
        ${!a.isIndestructible&&!e.sim.isVisitingNeighbor?`<div class="inspector-build-actions ${!r&&e.sim.canStashBuilding(a.uid)?"has-stash":""}" role="group" aria-label="Thao tác công trình">
                <button id="btnMoveThis" type="button" class="brass-btn hs-insp-move-btn" title="Dời công trình miễn phí (0 Sickle)">Dời</button>
                <button id="btnRotateThis" type="button" class="brass-btn" title="Xoay hướng công trình 90°">Xoay</button>
                ${!r&&e.sim.canStashBuilding(a.uid)?'<button id="btnStashThis" type="button" class="brass-btn hs-insp-stash-btn" title="Cất vào Kho Trang Trí (đặt lại miễn phí 0 Sickle)">Cất</button>':""}
                <button id="btnDeleteThis" type="button" class="brass-btn inspector-delete-btn" title="Xóa công trình">Xóa</button>
              </div>`:""}
      `,F>0&&(t.scrollTop=F);const G=t.querySelector("#inpBuildingPrice");G&&(e.wireRangeProgressFallback(G),G.addEventListener("input",()=>{const w=Number(G.value);e.sim.setBuildingCustomPrice(a.uid,w);const D=e.sim.getEffectivePrice(a,c),_=t.querySelector("#lblBuildingPriceVal");_&&(_.textContent=`${D} Sickle`);const j=e.sim.getPriceValueVerdict(a,c),K=t.querySelector("#lblPriceVerdict");K&&(K.textContent=j.label,K.style.color=j.color);const Q=e.sim.getBuildingProductionPerCycle(a,c),X=t.querySelector("#lblBuildingProdVal");X&&(X.textContent=`+${Q.galleons} 🪙 & +${Q.xp} ⭐`)})),t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ee(e)}),t.querySelector("#btnInspUnveilBuilding")?.addEventListener("click",()=>{e.sim.unveilBuilding(a.uid),e.inspectSelection=null,e.refreshAll()}),t.querySelector("#btnInspPlayMinigameSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openTrialMinigame()}),t.querySelector("#btnInspQuizSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat")}),t.querySelector("#btnFinishNowSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!0),ee(e)}),t.querySelector("#btnUseOneSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!1),ee(e),e.refreshHeader()}),t.querySelectorAll("[data-use-morning-dew]").forEach(w=>{w.addEventListener("click",()=>{const D=e.sim.useMorningDewPhial(a.uid);e.showToast(D.msg,D.ok?"🧪":"⏳"),ee(e),e.refreshHeader()})}),t.querySelector("#btnCollectSingle")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),ee(e)}),t.querySelector("#btnInspOpenSeedQuiz")?.addEventListener("click",()=>{const w=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat",w)}),t.querySelector("#btnInspReplantLast")?.addEventListener("click",()=>{const w=e.sim.replantPlotLastCrop(a.uid);if(w.needSeedAcquire&&w.cropId){const D=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(w.cropId,D);return}e.showToast(w.msg,w.ok?"🌱":"🪙"),w.ok?(e.inspectSelection=null,e.refreshAll()):ee(e)}),t.querySelector("#btnInspReviveTree")?.addEventListener("click",()=>{const w=e.sim.reviveFruitTree(a.uid);e.showToast(w.msg,w.ok?"🍎":"🌿"),ee(e),e.refreshHeader()}),t.querySelectorAll("[data-plant-crop]").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.plantCrop,_=e.sim.plantCropOnPlot(a.uid,D);if(_.needSeedAcquire){const j=a.uid;e.activeSeedCropId=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(D,j);return}if(e.showToast(_.msg,_.ok?"🌱":"🪙"),_.ok){const j=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(D)>0;e.activeSeedCropId=j?D:null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}ee(e),e.renderSeedTray(),e.refreshFloatingBanner()})}),t.querySelectorAll("[data-insp-buy-seed]").forEach(w=>{w.addEventListener("click",D=>{D.stopPropagation();const _=w.dataset.inspBuySeed,j=e.sim.buyCropSeedWithGold(_,1);e.showToast(j.msg,j.ok?"🌱":"🪙"),j.ok&&(e.activeSeedCropId=_,ee(e),e.renderSeedTray(),e.refreshHeader(),e.refreshFloatingBanner())})}),t.querySelectorAll("[data-insp-seed-filter]").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.inspSeedFilter;(D==="all"||D==="flowers"||D==="crops")&&(e.seedFilterMode=D,ee(e))})}),t.querySelectorAll("[data-stock-animal]").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.stockAnimal,_=e.sim.stockAnimalOnPasture(a.uid,D);if(e.showToast(_.msg,_.ok?Ne[D]?.emoji??"🐾":"🪙"),_.ok){e.activePastureAnimalId=null,e.pastureTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}ee(e)})}),t.querySelector("#btnInspFeedPasture")?.addEventListener("click",()=>{const w=e.sim.feedAnimalPasture(a.uid);e.showToast(w.msg,w.ok?"🌾":"⏳"),ee(e)}),t.querySelector("#btnInspFeedPastureGourmet")?.addEventListener("click",()=>{const w=e.sim.feedAnimalPastureGourmet(a.uid);e.showToast(w.msg,w.ok?"🌽":"🧺"),ee(e),e.refreshHeader()}),t.querySelectorAll("[data-insp-upgrade-soil]").forEach(w=>{w.addEventListener("click",()=>{const D=e.sim.upgradePlotSoilTier(a.uid);e.showToast(D.msg,D.ok?"🌱":"🪙"),ee(e),e.refreshHeader()})}),t.querySelectorAll("[data-insp-compost-plot]").forEach(w=>{w.addEventListener("click",()=>{const D=e.sim.fertilizeCropPlotWithCompost(a.uid);e.showToast(D.msg,D.ok?"🌿":"🧺"),ee(e),e.refreshHeader()})}),t.querySelector("#btnInspHarvestPasture")?.addEventListener("click",()=>{const w=e.sim.harvestAnimalPasture(a.uid);e.showToast(w.msg,w.ok?"🧺":"⏳"),ee(e)}),t.querySelector("#btnInspClearPasture")?.addEventListener("click",()=>{const w=e.sim.clearAnimalFromPasture(a.uid);e.showToast(w.msg,w.ok?"🐾":"⚠️"),ee(e)}),t.querySelector("#btnInspWaterCrop")?.addEventListener("click",()=>{const w=e.sim.waterCropPlot(a.uid);e.showToast(w.msg,w.ok?"💧":"⏳"),ee(e)}),t.querySelector("#btnInspHarvestCrop")?.addEventListener("click",()=>{const w=e.sim.harvestCropPlot(a.uid);e.showToast(w.msg,w.ok?"🌾":"🏡"),ee(e)}),t.querySelector("#btnInspCollectGoods")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),ee(e)}),t.querySelectorAll("[data-ws-enqueue]").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.wsEnqueue,_=e.sim.enqueueWorkshopRecipe(a.uid,D);e.showToast(_.msg,_.ok?"🔥":"🧺"),ee(e)})}),t.querySelector("#btnInspSpeedSlot")?.addEventListener("click",()=>{e.sim.speedUpWorkshopSlot(a.uid),ee(e)}),t.querySelectorAll("[data-ws-cancel-slot]").forEach(w=>{w.addEventListener("click",D=>{D.stopPropagation();const _=Number(w.dataset.wsCancelSlot);if(!Number.isInteger(_)||_<1)return;const j=e.sim.cancelWorkshopQueueSlot(a.uid,_);j.ok||e.showToast(j.msg,"⚠️"),ee(e),e.refreshHeader()})}),t.querySelector("#btnInspExpandWsSlot")?.addEventListener("click",()=>{const w=e.sim.expandWorkshopQueueSlot(a.uid);w.ok||e.showToast(w.msg,"🪙"),ee(e),e.refreshHeader()}),t.querySelector("#btnRepairRide")?.addEventListener("click",()=>{e.sim.repairBuilding(a.uid),ee(e)}),t.querySelector("#btnAutoLoopCoaster")?.addEventListener("click",()=>{e.sim.autoBuildCoasterForStation(a.uid),ee(e)}),t.querySelector("#btnEnterRideCam")?.addEventListener("click",()=>{e.rideCamUid=a.uid,e.inspectSelection=null,ee(e),e.refreshFloatingBanner(),e.showToast(`🎥 Đang ngồi thử trên "${c.name}"! Nhấn Esc hoặc nút Rời Tàu để thoát.`,"🎢")}),t.querySelector("#btnInspOpenWorkshop")?.addEventListener("click",()=>{e.openWorkshopDialog("brew")}),t.querySelector("#btnInspFireworks")?.addEventListener("click",()=>{e.sim.launchFireworksShow(10),e.showToast("🎆 Rồng Lửa bay vút lên bầu trời đêm!","🎆")}),t.querySelector("#btnFeedBeast")?.addEventListener("click",()=>{e.sim.feedCreature(a.uid),ee(e)}),t.querySelector("#btnInspOpenSuitcase")?.addEventListener("click",()=>{e.openSuitcaseDialog("care",a.uid)}),t.querySelector("#btnInspOpenHoneydukesMatch3")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openMatch3Dialog()}),t.querySelector("#btnInspOpenOwlOrders")?.addEventListener("click",()=>{e.inspectSelection=null,e.activeQuestTab="orders",e.refreshAll(),e.renderQuestDialog(),e.root.querySelector("#questDialog")?.showModal()}),t.querySelector("#btnInspOpenFeastMarquee")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openHarvestFeastDialog()}),t.querySelector("#btnInspOpenNeighbors")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openNeighborDialog("friends")}),t.querySelector("#btnUpgStar")?.addEventListener("click",()=>{const w=e.sim.upgradeBuildingStar(a.uid);e.showToast(w.msg,w.ok?"🌟":"🪙"),ee(e)}),t.querySelector("#btnMoveThis")?.addEventListener("click",()=>{le(e),e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!1,e.movingBuildingUid=a.uid,e.rotation=a.rotation,e.inspectSelection=null,e.collapseBuildDock(),e.onStartMoveBuilding?.(a.uid),e.refreshAll(),e.showToast(`✋ Đang nhấc "${c.name}" — chạm ô đất mới trên bản đồ để đặt xuống!`,"✋")}),t.querySelector("#btnStashThis")?.addEventListener("click",()=>{const w=e.sim.stashBuilding(a.uid);w.ok&&(e.inspectSelection=null,e.refreshAll()),e.showToast(w.msg,w.ok?"📦":"⚠️")}),t.querySelector("#btnRotateThis")?.addEventListener("click",()=>{const w=e.sim.rotatePlacedBuilding(a.uid);if(!w.ok){e.showToast(w.reason??"Không thể xoay công trình tại vị trí này!","⚠️");return}e.rotation=w.newRotation??a.rotation,ee(e),e.refreshHeader(),e.refreshDock(),e.showToast(`🔄 Đã xoay "${c.name}" (${(w.newRotation??0)*90}°)`,"🔄")}),t.querySelector("#btnDeleteThis")?.addEventListener("click",()=>{const w=e.sim.getRemovalLossText(a.gx,a.gy);w?e.askConfirm(w).then(D=>{D&&U()}):U()});const U=()=>{e.sim.beginBuildStroke();let w=!1;try{w=e.sim.removeAtTile(a.gx,a.gy)}finally{e.sim.commitBuildStroke()}w&&(e.inspectSelection=null,e.refreshAll(),e.showToast(`🧹 Đã xóa "${c.name}" (có thể bấm ↶ Hoàn tác trong Xây Dựng nếu nhầm).`,"🧹"))};return}if(e.inspectSelection.kind==="staff"){delete t.dataset.inspSig;const n=e.inspectSelection.id,a=e.sim.staff.find(r=>r.id===n);if(!a){e.inspectSelection=null,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const c=e.sim.state.staffPatrolZones?.[a.id]??a.patrolZoneId??"all",o=new Set(e.sim.state.unlockedZones);t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-title">${g(a.name)}</div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        <div class="hs-insp-drop-meta">"${g(a.actionText)}"</div>

        <div class="hs-insp-actions-row">
          <select id="selInspPatrolZone" aria-label="Khu vực tuần tra" style="flex:1;min-height:40px;padding:6px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:#3a2615;font-weight:700;">
            <option value="all" ${c==="all"?"selected":""}>Toàn bộ</option>
            ${dt.filter(r=>e.sim.state.sandboxMode||o.has(r.id)).map(r=>`<option value="${r.id}" ${c===r.id?"selected":""}>${r.name}</option>`).join("")}
          </select>
          <button id="btnPickInspStaff" type="button" class="brass-btn gold-cta">Gắp</button>
        </div>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ee(e)}),t.querySelector("#selInspPatrolZone")?.addEventListener("change",r=>{const d=r.currentTarget.value;e.sim.setStaffPatrolZone(a.id,d),e.showToast(`Đã phân công ${a.name}.`,"📍")}),t.querySelector("#btnPickInspStaff")?.addEventListener("click",()=>{le(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:a.id,label:a.name},e.inspectSelection=null,e.refreshAll()});return}if(e.inspectSelection.kind==="zone"){delete t.dataset.inspSig;const n=Vs(e.inspectSelection.zoneId),a=ds(n),c=n.unlockCost>0?` · ${n.unlockCost.toLocaleString("vi-VN")} Sickle`:"",o=e.sim.state.level>=n.unlockLevel||e.sim.state.sandboxMode;t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div>
            <div class="hs-insp-title">${g(n.name)}</div>
            <div class="hs-insp-meta">Cấp ${n.unlockLevel} · 🌟 ${a}${c}</div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>
        <button id="btnConfirmUnlockZone" type="button" class="brass-btn ${o?"gold-cta":""}" style="width:100%;">Mở khu vực · 🌟 ${a}${c}</button>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ee(e)}),t.querySelector("#btnConfirmUnlockZone")?.addEventListener("click",()=>{const r=e.sim.unlockZone(n.id);e.showToast(r.msg,r.ok?"✨":"🔒"),r.ok&&(e.inspectSelection=null,e.refreshAll())})}}const mt=300,Yn=[1,2,3,4,5,6,7];function ms(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode;let a=0;for(const c of i.baskets)!c.fulfilled&&(n||e.sim.getFarmItemCount(c.itemId)>=c.qty)&&(a+=1);for(const c of Us)!i.claimedRibbonTiers.includes(c.tier)&&(n||i.dailyRibbons>=c.ribbonsRequired)&&(a+=1);for(const c of zs)!i.claimedStampMilestones.includes(c.dayTarget)&&(n||i.calendarStamps>=c.dayTarget)&&(a+=1);for(const c of s.slots)!!!(c.trashedUntilAt&&c.trashedUntilAt>t)&&(n||c.progress>=c.target)&&(a+=1);return a}function Zn(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode,a=Math.max(0,Math.floor(i.dailyRibbons??0)),c=Math.min(100,Math.round(a/mt*100)),o=i.dailyStampedDayKey===i.dayKey,r=Us.map(b=>{const M=i.claimedRibbonTiers.includes(b.tier),B=n||a>=b.ribbonsRequired,P=!M&&B,A=M?"is-claimed":P?"is-ready":"is-locked",H=M?"✓ Đã nhận":P?"🎁 Nhận":`🔒 ${b.ribbonsRequired} 🎀`;return`
      <button
        type="button"
        class="hs-cf-ms-pill ${A}"
        data-cf-claim-ribbon="${b.tier}"
        ${P?"":"disabled"}
        title="${g(b.labelVi)}: ${g(b.rewardLabelVi)}"
      >
        <span class="hs-cf-ms-tier">${b.ribbonsRequired} 🎀 Ruy-băng</span>
        <span class="hs-cf-ms-rew">${g(b.rewardLabelVi)}</span>
        <span class="hs-cf-ms-cta">${H}</span>
      </button>
    `}).join(""),d=i.baskets.map(b=>{const M=ce(b.itemId),B=e.sim.getFarmItemCount(b.itemId),P=!b.fulfilled&&(n||B>=b.qty),A=n?`∞/${b.qty}`:`${B}/${b.qty}`,H=b.fulfilled?'<span class="hs-cf-done-pill">✓ Đã giao xong</span>':P?`<button type="button" class="hs-cf-btn is-green" data-cf-fulfill-basket="${g(b.id)}">🎁 Giao Giỏ</button>`:`<button type="button" class="hs-cf-btn is-paper" data-cf-find-item="${g(b.itemId)}" title="Đi tới ruộng hoặc xưởng sản xuất ${g(M.name)}">→ Tìm nguồn</button>`;return`
        <article class="hs-cf-basket-card ${b.fulfilled?"is-done":P?"is-ready":""}">
          <div class="hs-cf-basket-head">
            <span class="hs-cf-basket-title">${g(b.titleVi)}</span>
            <span class="hs-cf-ribbon-tag">+${b.rewardRibbons} 🎀</span>
          </div>
          <div class="hs-cf-basket-item">
            <img src="${M.iconSrc}" alt="${g(M.name)}" class="hs-cf-basket-img" draggable="false" />
            <div class="hs-cf-basket-meta">
              <div class="hs-cf-basket-name">${g(M.name)}</div>
              <div class="hs-cf-basket-stock ${P||b.fulfilled?"is-ok":"is-lack"}">Kho: ${A}</div>
            </div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip">+🪙${b.rewardSickle} Sickle</span>
            <span class="hs-cf-rew-chip">+⭐${b.rewardXp}</span>
          </div>
          <div class="hs-cf-basket-cta">${H}</div>
        </article>
      `}).join(""),f=Yn.map(b=>{const M=b<=i.calendarStamps,B=!M&&b===i.calendarStamps+1,P=b===3||b===5||b===7;return`
      <div class="hs-cf-stamp-cell ${M?"is-stamped":""} ${B?"is-next":""} ${P?"is-milestone":""}" role="listitem">
        <span class="hs-cf-stamp-day">Ngày ${b}</span>
        <span class="hs-cf-stamp-mark" aria-hidden="true">${M?"✓":P?"🎁":"·"}</span>
      </div>
    `}).join(""),y=zs.map(b=>{const M=i.claimedStampMilestones.includes(b.dayTarget),B=!M&&(n||i.calendarStamps>=b.dayTarget);return`
      <div class="hs-cf-stamp-chest ${M?"is-claimed":B?"is-ready":"is-locked"}">
        <div class="hs-cf-stamp-chest-info">
          <div class="hs-cf-stamp-chest-title">🏆 Mốc Ngày ${b.dayTarget}</div>
          <div class="hs-cf-stamp-chest-rew">${g(b.rewardLabelVi)}</div>
        </div>
        ${M?'<span class="hs-cf-done-pill">✓ Đã mở</span>':`<button type="button" class="hs-cf-btn ${B?"is-gold":"is-muted"}" data-cf-claim-stamp="${b.dayTarget}" ${B?"":"disabled"}>${B?"🎁 Mở rương":`🔒 ${i.calendarStamps}/${b.dayTarget}`}</button>`}
      </div>
    `}).join(""),R=s.slots.filter(b=>!(b.trashedUntilAt&&b.trashedUntilAt>t)).length,l=s.slots.filter(b=>!!!(b.trashedUntilAt&&b.trashedUntilAt>t)&&(n||b.progress>=b.target)).length,v=s.slots.map(b=>{if(!!(b.trashedUntilAt&&b.trashedUntilAt>t)){const A=Math.max(1,Math.ceil((b.trashedUntilAt-t)/1e3));return`
          <article class="hs-mt-card is-trashed" data-mt-slot="${b.slotIndex}">
            <div class="hs-mt-head">
              <span class="hs-mt-slot-tag">Ô #${b.slotIndex+1}</span>
              <span class="hs-mt-cd-pill">⏳ <span data-mt-trash-end="${b.trashedUntilAt}">${re(A)}</span></span>
            </div>
            <div class="hs-mt-trashed-copy">
              <strong>Đang đổi việc…</strong>
              <span>🧹 Miễn phí · 5p</span>
            </div>
          </article>
        `}const B=n||b.progress>=b.target,P=Math.min(100,Math.round(b.progress/Math.max(1,b.target)*100));return`
        <article class="hs-mt-card ${B?"is-ready":""}" data-mt-slot="${b.slotIndex}">
          <div class="hs-mt-head">
            <span class="hs-mt-slot-tag">Ô #${b.slotIndex+1}</span>
            <span class="hs-mt-prog-num ${B?"is-done":""}">${Math.min(b.progress,b.target)}/${b.target}</span>
          </div>
          <div class="hs-mt-title">${b.emoji} ${g(b.titleVi)}</div>
          <div class="hs-mt-bar" role="progressbar" aria-label="${g(b.titleVi)}" aria-valuemin="0" aria-valuemax="${b.target}" aria-valuenow="${Math.min(b.progress,b.target)}">
            <div class="hs-mt-bar-fill ${B?"is-done":""}" style="width:${P}%"></div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip is-ribbon">+${b.rewardRibbons} 🎀 Ruy-băng</span>
            <span class="hs-cf-rew-chip">+🪙${b.rewardSickle}</span>
            <span class="hs-cf-rew-chip">+⭐${b.rewardXp}</span>
          </div>
          <div class="hs-mt-actions">
            ${B?`<button type="button" class="hs-cf-btn is-green" data-mt-claim-slot="${b.slotIndex}">🎁 Nhận</button>`:'<span class="hs-mt-running-pill">Đang chạy song song</span>'}
            <button
              type="button"
              class="hs-cf-btn is-trash"
              data-mt-trash-slot="${b.slotIndex}"
              title="Đổi miễn phí nhiệm vụ này — việc mới về sau 5 phút"
            >🧹 Đổi (5p)</button>
          </div>
        </article>
      `}).join("");return`
    <section class="hs-cf-panel" data-cf-panel="1" aria-label="Hội Chợ Ruy-Băng &amp; Sự Kiện Đa Nhiệm">
      <div class="hs-cf-card">
        <div class="hs-cf-header">
          <div class="hs-cf-header-copy">
            <h3 class="hs-cf-title">🏆 Hội Chợ Ruy-Băng Hàng Ngày</h3>
            <div class="hs-cf-sub hs-glance-strip" title="Giao giỏ hàng và làm việc Đa Nhiệm để tích Ruy-băng mở 3 rương mỗi ngày">
              <span class="hs-glance-chip is-gold">🎀 Ruy-băng hôm nay ${a}/${mt}</span>
              <span class="hs-glance-chip ${o?"is-ok":""}">📅 Tem 7 ngày ${i.calendarStamps}/7</span>
            </div>
          </div>
          <div class="hs-cf-ribbon-counter">
            <strong class="hs-cf-ribbon-val">${a}/${mt}</strong>
            <span class="hs-cf-ribbon-unit">Ruy-băng</span>
          </div>
        </div>

        <div class="hs-cf-progress-wrap">
          <div class="hs-cf-progress-bar" role="progressbar" aria-label="Tiến độ Ruy-băng Hội Chợ" aria-valuemin="0" aria-valuemax="${mt}" aria-valuenow="${Math.min(a,mt)}">
            <div class="hs-cf-progress-fill" style="width:${c}%"></div>
          </div>
          <div class="hs-cf-scale-ticks">
            <span>0</span>
            <span>100</span>
            <span>200</span>
            <span>300</span>
          </div>
        </div>

        <div class="hs-cf-milestones">${r}</div>

        <div class="hs-cf-subhead">
          <span>📦 3 Giỏ Hôm Nay</span>
          <span class="hs-cf-stamp-status ${o?"is-ok":""}" title="Giao ít nhất 1 giỏ mỗi ngày để đóng dấu lịch 7 ngày">${o?`✓ Tem ${i.calendarStamps}/7`:"📌 +1 giỏ → 1 tem"}</span>
        </div>
        <div class="hs-cf-basket-grid">${d}</div>

        <div class="hs-cf-subhead">
          <span>📅 Tem 7 Ngày (${i.calendarStamps}/7)</span>
          <span class="hs-cf-stamp-hint">🎁 Ngày 3 · 5 · 7</span>
        </div>
        <div class="hs-cf-stamp-strip" role="list" aria-label="Lịch đóng dấu 7 ngày Hội Chợ">${f}</div>
        <div class="hs-cf-stamp-chests">${y}</div>
      </div>

      <div class="hs-cf-card hs-mt-section">
        <div class="hs-cf-header">
          <div class="hs-cf-header-copy">
            <h3 class="hs-cf-title">⭐ Bảng Sự Kiện Đa Nhiệm (4 Ô)</h3>
            <div class="hs-cf-sub hs-glance-strip" title="Cả 4 việc tự động chạy song song ngoài trang trại · Đổi việc miễn phí mỗi 5 phút">
              <span class="hs-glance-chip">⚡ ${R}/4 ô</span>
              <span class="hs-glance-chip is-ok">🧹 Đổi miễn phí · 5p</span>
            </div>
          </div>
          <span class="hs-cf-badge-pill ${l>0?"is-ready":""}">
            ${l>0?`🎁 ${l} sẵn sàng`:`Đã xong: ${s.completedCount}`}
          </span>
        </div>
        <div class="hs-mt-grid">${v}</div>
      </div>
    </section>
  `}function Jn(e,t=Date.now()){const i=e.sim.getRiverBoatForecastInfo(t),s=!!e.sim.state.sandboxMode,n=i.boatArrivedAt+i.earlyBirdWindowSec*1e3,a=i.earlyBirdActive?`
      <div class="hs-boat-early-pill is-active">
        <span>⚡ Xuất Bến Sớm (${g(i.earlyBirdBonusLabelVi)})</span>
        <strong class="hs-boat-early-cd">⏳ <span data-boat-early-end="${n}">${re(i.earlyBirdLeftSec)}</span></strong>
      </div>
    `:`
      <div class="hs-boat-early-pill is-expired" title="Đã qua khung Xuất Bến Sớm 2 giờ — chuyến kế tiếp sẽ mở lại thưởng +30% Sickle và +1 Phân Ủ">
        <span>⏳ Hết khung 2h · Chuyến sau: +30% 🪙 +1 🌿</span>
      </div>
    `,c=i.nextCargoPreview.map(r=>{const d=s||r.haveInBarn>=r.qtyRequired;return`
        <div class="hs-boat-forecast-item ${d?"is-ok":""}">
          <img src="${r.iconSrc}" alt="${g(r.nameVi)}" class="hs-boat-forecast-img" draggable="false" />
          <div class="hs-boat-forecast-copy">
            <div class="hs-boat-forecast-name">${g(r.nameVi)} ×${r.qtyRequired}</div>
            <div class="hs-boat-forecast-stock ${d?"is-ok":"is-short"}">
              Kho: ${s?"∞":r.haveInBarn}/${r.qtyRequired}
            </div>
          </div>
          ${d?'<span class="hs-boat-forecast-ok">✓ Đủ</span>':`<button type="button" class="brass-btn hs-boat-prep-btn" data-jump-cargo-item="${g(r.farmItemId)}" title="Chuẩn bị trước ${g(r.nameVi)} cho chuyến tàu sau">→ Chuẩn bị</button>`}
        </div>
      `}).join(""),o=`
    <section class="hs-boat-forecast-card" aria-label="Dự báo hàng chuyến tàu kế tiếp">
      <div class="hs-boat-forecast-head">
        <strong class="hs-boat-forecast-title">🗺️ Dự Báo Tàu #${i.nextTrainIndex}</strong>
        <span class="hs-boat-forecast-sub" title="Chuẩn bị sẵn hàng trong Kho Đỏ để ăn trọn thưởng Xuất Bến Sớm (+30% Sickle và +1 Phân Ủ)">⚡ Gom sớm → +30% 🪙 +1 🌿</span>
      </div>
      <div class="hs-boat-forecast-grid">${c}</div>
    </section>
  `;return{earlyBirdBannerHtml:a,forecastSectionHtml:o}}function Js(e,t,i){if(e.dataset.cfFulfillBasket){const s=t.sim.fulfillCountyFairBasket(e.dataset.cfFulfillBasket);return s.ok||t.showToast(s.msg,"📦"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges(),!0}if(e.dataset.cfFindItem){const s=e.dataset.cfFindItem;return t.root.querySelector("#harvestFeastDialog")?.close(),t.root.querySelector("#workshopDialog")?.close(),t.jumpToMissingFarmItem(s),!0}if(e.dataset.cfClaimRibbon){const s=Number(e.dataset.cfClaimRibbon);if(s===100||s===200||s===300){const n=t.sim.claimCountyFairRibbonMilestone(s);n.ok||t.showToast(n.msg,"🎁"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.cfClaimStamp){const s=Number(e.dataset.cfClaimStamp);if(s===3||s===5||s===7){const n=t.sim.claimCountyFairStampMilestone(s);n.ok||t.showToast(n.msg,"🏆"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtClaimSlot!==void 0){const s=Number(e.dataset.mtClaimSlot);if(Number.isInteger(s)){const n=t.sim.claimMultitaskSlot(s);n.ok||t.showToast(n.msg,"⭐"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtTrashSlot!==void 0){const s=Number(e.dataset.mtTrashSlot);if(Number.isInteger(s)){const n=t.sim.trashMultitaskSlot(s);n.ok||t.showToast(n.msg,"🧹"),i(),t.refreshHarvestFeastBadges()}return!0}return!1}function ei(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cf-fulfill-basket], [data-cf-find-item], [data-cf-claim-ribbon], [data-cf-claim-stamp], [data-mt-claim-slot], [data-mt-trash-slot]").forEach(s=>{s.addEventListener("click",()=>{s.disabled||Js(s,t,i)})})}function ti(e,t,i=Date.now()){if(t.sim.tickMultitaskBoard(i))return!0;let s=!1;return e.querySelectorAll("[data-mt-trash-end]").forEach(n=>{const a=Number(n.dataset.mtTrashEnd);if(!Number.isFinite(a))return;const c=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=re(c),c<=0&&(s=!0)}),s}function Hs(e,t,i=Date.now()){let s=!1;return t.activeWorkshopTab==="market"?ti(e,t,i):(t.activeWorkshopTab==="cargo"&&e.querySelectorAll("[data-boat-early-end]").forEach(n=>{const a=Number(n.dataset.boatEarlyEnd);if(!Number.isFinite(a))return;const c=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=re(c),c<=0&&(s=!0)}),s)}function ea(e,t){t&&(e.activeWorkshopTab=t),te(e);const i=e.root.querySelector("#workshopDialog");i.open||i.showModal()}function si(e,t,i){e.collapseBuildDock(),ft(e),le(e),e.inspectSelection=null,e.pendingSowPlotUid=i??null,e.seedTrayOpen=!0,t&&(e.activeSeedCropId=t),e.refreshAll()}function rt(e){e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null}function Zi(e){e.seedTrayOpen?(rt(e),e.refreshAll()):si(e,e.activeSeedCropId??void 0)}function ai(e,t,i){e.collapseBuildDock(),rt(e),le(e),e.inspectSelection=null,e.pendingStockPastureUid=i??null,e.pastureTrayOpen=!0,t&&(e.activePastureAnimalId=t),e.refreshAll()}function ft(e){e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null}function Ji(e){e.pastureTrayOpen?(ft(e),e.refreshAll()):ai(e,e.activePastureAnimalId??void 0)}function ni(e){const t=e.root.querySelector("#seedBrushTray"),i=e.root.querySelector("#btnOpenSeedSilo");if(i){const h=e.seedTrayOpen||!!e.activeSeedCropId;i.dataset.active=String(h),i.setAttribute("aria-pressed",String(h))}if(!t)return;if(e.photoModeActive||!e.seedTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(h=>ie(h.itemId)?.isFarmlandPlot&&!h.cropId&&Date.now()>=h.constructEndsAt).length,n=e.sim.state.buildings.filter(h=>ie(h.itemId)?.isFarmlandPlot).length,a=e.activeSeedCropId?Te[e.activeSeedCropId]:null,o=Object.values(Te).sort((h,S)=>h.unlockLevel-S.unlockLevel||h.growSec-S.growSec).filter(h=>e.seedFilterMode==="flowers"?!!h.isFlowerCrop:e.seedFilterMode==="crops"?!h.isFlowerCrop:!0),r=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(h=>`
          <button
            type="button"
            class="seed-filter-pill ${e.seedFilterMode===h.id?"active":""}"
            data-seed-filter="${h.id}"
            aria-pressed="${e.seedFilterMode===h.id}"
          >${h.label}</button>
        `).join(""),d=o.map(h=>{const S=!e.sim.state.sandboxMode&&e.sim.state.level<h.unlockLevel,E=e.activeSeedCropId===h.id,x=e.sim.getPlantableSeedCount(h.id),m=e.sim.state.cropMastery?.[h.id]??0,T=Lt(0,!1,m,h.growSec).growSec,p=pe(T);return`
          <div class="seed-card-slot ${S?"locked":""} ${E?"selected":""} ${!S&&x<=0?"out-of-seeds":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${S?"locked":""} ${E?"selected":""} ${!S&&x<=0?"out-of-seeds":""}"
              data-seed-brush="${h.id}"
              aria-pressed="${E}"
              ${S?"disabled":""}
            >
              <span class="seed-card-seed-badge ${S?"is-locked":x>0?"has-seed":"no-seed"}">
                ${S?`Cấp ${h.unlockLevel}`:`×${x}`}
              </span>
              <img src="${Qt(h.id)}" alt="${g(h.name)}" class="seed-card-img" />
              <span class="seed-card-name">${g(h.name)}</span>
              <span class="seed-card-meta">${p}</span>
            </button>
            ${S?"":`<button type="button" class="seed-card-add-btn" data-acquire-seed="${h.id}" aria-label="Mua 1 hạt ${g(h.name)} (${h.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${g(h.name)} (${h.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":h.seedCost.toLocaleString("vi-VN")}</button>`}
          </div>
        `}).join(""),f=t.querySelector(".seed-tray-scroll")?.scrollLeft??0;t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?`${g(a.name)} · ×${e.sim.getPlantableSeedCount(a.id)}`:"Hạt Giống & Hoa"}</span>
            <span class="seed-tray-sub">Trống ${s}/${n}</span>
          </div>
          <button id="btnSeedTrayOpenQuiz" type="button" class="brass-btn sq-tray-quiz-cta" title="Đố nhận hạt 0 Sickle">
            Đố nhận hạt
          </button>
          <button id="btnCloseSeedTray" type="button" class="brass-btn hs-tray-close" aria-label="Đóng túi hạt giống">✕</button>
        </div>
        <div class="hs-tray-toolbar">
          <div class="seed-filter-bar" role="group" aria-label="Bộ lọc nhóm hạt giống">${r}</div>
          <div class="seed-tray-actions">
            ${e.pendingSowPlotUid&&e.sim.state.buildings.some(h=>h.uid===e.pendingSowPlotUid&&!h.isIndestructible)?'<button id="btnSeedTrayMovePlot" type="button" class="brass-btn" title="Nhấc dời thửa đất này">Dời ô</button>':""}
            <button id="btnSeedTrayPlantAll" type="button" class="brass-btn" title="Gieo hạt giống đã chọn vào tất cả ô đất trống">Gieo tất cả</button>
            ${e.sim.ensureFarmBarn().lastPlantedCropId?'<button id="btnSeedTrayReplantLast" type="button" class="brass-btn" title="Gieo lại hạt giống vụ trước trên các ô đất trống">🌱 Gieo lại</button>':""}
            <button id="btnSeedTrayWaterAll" type="button" class="brass-btn" title="Tưới tất cả luống đang lớn chưa được tưới">Tưới tất cả</button>
            <button id="btnSeedTrayHarvestAll" type="button" class="brass-btn gold-cta" title="Gặt tất cả luống đã chín vàng">Gặt tất cả</button>
            <button id="btnSeedTrayBuyPlot" type="button" class="brass-btn" title="Đặt Thửa Đất (30 Sickle)">
              + Đất 🪙30
            </button>
            <button id="btnSeedTrayBuyFlowerGarden" type="button" class="brass-btn" title="Đặt Vườn Hoa (55 Sickle)">
              + Vườn 🪙55
            </button>
          </div>
        </div>
      </div>
      <div class="seed-tray-scroll">${d}</div>
    `;const y=t.querySelector(".seed-tray-scroll");y&&f>0&&(y.scrollLeft=f);const R=Date.now(),l=e.sim.state.buildings.filter(h=>ie(h.itemId)?.isFarmlandPlot),v=l.map(h=>h.uid),b=l.filter(h=>h.cropId&&h.cropReadyAt&&R>=h.cropReadyAt),M=l.filter(h=>h.cropId&&h.cropReadyAt&&R<h.cropReadyAt&&!h.cropWateredBoost),B=l.filter(h=>!h.cropId&&Date.now()>=h.constructEndsAt),P=t.querySelector("#btnSeedTrayPlantAll"),A=t.querySelector("#btnSeedTrayWaterAll"),H=t.querySelector("#btnSeedTrayHarvestAll");if(P){const h=B.length;P.disabled=h===0,P.textContent=`Gieo tất cả${h?` (${h})`:""}`,P.addEventListener("click",()=>{const S=e.activeSeedCropId;if(!S){e.showToast("🌱 Chọn một hạt giống trước để Gieo Tất Cả!","🪄");return}const E=e.sim.batchPlantCropPlots(B.map(x=>x.uid),S);e.showToast(E.msg,E.ok?"🌱":"🪄"),e.activeSeedCropId=null,e.refreshAll()})}if(A){const h=M.length;A.disabled=h===0,A.textContent=`Tưới tất cả${h?` (${h})`:""}`,A.addEventListener("click",()=>{const S=e.sim.batchWaterCropPlots(v);e.showToast(S.msg,S.ok?"💧":"🌱"),e.refreshAll()})}if(H){const h=b.length;H.disabled=h===0,H.textContent=`Gặt tất cả${h?` (${h})`:""}`,H.addEventListener("click",()=>{const S=e.sim.batchHarvestCropPlots(v);e.showToast(S.msg,S.ok?"🌾":"🌱"),e.refreshAll()})}t.querySelector("#btnSeedTrayReplantLast")?.addEventListener("click",()=>{const h=e.sim.batchReplantLastCrops();e.showToast(h.msg,h.ok?"🌱":"🪙"),e.refreshAll()}),t.querySelectorAll("[data-seed-filter]").forEach(h=>{h.addEventListener("click",S=>{S.stopPropagation();const E=h.dataset.seedFilter;(E==="all"||E==="flowers"||E==="crops")&&(e.seedFilterMode=E,ni(e))})}),t.querySelectorAll("[data-acquire-seed]").forEach(h=>{h.addEventListener("click",S=>{S.stopPropagation();const E=h.dataset.acquireSeed,x=e.sim.buyCropSeedWithGold(E,1);e.showToast(x.msg,x.ok?"🌱":"🪙"),x.ok&&(e.activeSeedCropId=E,e.refreshAll())})}),t.querySelector("#btnSeedTrayOpenQuiz")?.addEventListener("click",()=>{const h=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null),S=e.activeSeedCropId??"ottery_wheat";e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(S,h)}),t.querySelectorAll("[data-seed-brush]").forEach(h=>{h.addEventListener("click",()=>{const S=h.dataset.seedBrush,E=Te[S],x=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(!e.sim.state.sandboxMode&&e.sim.getPlantableSeedCount(S)<=0){e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(S,x);return}if(e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,x){const m=e.sim.state.buildings.find(T=>T.uid===x);if(m&&ie(m.itemId)?.isFarmlandPlot&&!m.cropId){const T=e.sim.plantCropOnPlot(m.uid,S);if(T.needSeedAcquire){e.activeSeedCropId=null,e.refreshAll(),e.openSeedQuizDialog(S,m.uid);return}const p=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(S)>0;e.activeSeedCropId=T.ok&&p?S:null,e.showToast(T.msg,T.ok?"🌱":"🪙"),e.refreshAll();return}}e.activeSeedCropId=S,e.refreshAll(),e.showToast(`${E.name} · ${e.sim.getPlantableSeedCount(S)} giống (gieo 1 thu 2)`,E.emoji)})}),t.querySelector("#btnSeedTrayMovePlot")?.addEventListener("click",()=>{const h=e.pendingSowPlotUid,S=h?e.sim.state.buildings.find(x=>x.uid===h):void 0;if(!S||S.isIndestructible)return;const E=ie(S.itemId);rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=S.uid,e.rotation=S.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${E?.name??"Thửa đất"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnSeedTrayBuyPlot")?.addEventListener("click",()=>{const h=ie("farmland_plot");h&&(rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=h,e.refreshAll(),e.showToast("Thửa đất · 30 Sickle/ô","🌱"))}),t.querySelector("#btnSeedTrayBuyFlowerGarden")?.addEventListener("click",()=>{const h=ie("burrow_flower_garden");h&&(rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=h,e.refreshAll(),e.showToast("Vườn hoa · 55 Sickle/ô","🌸"))}),t.querySelector("#btnSeedTrayOpenBarn")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),ea(e,"barn")}),t.querySelector("#btnCloseSeedTray")?.addEventListener("click",()=>{const h=e.activeSeedCropId;if(h&&(e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(h)>0)){const S=e.pendingSowPlotUid;if(e.seedTrayOpen=!1,e.pendingSowPlotUid=null,S){const E=e.sim.state.buildings.find(x=>x.uid===S);if(E&&ie(E.itemId)?.isFarmlandPlot&&!E.cropId){const x=e.sim.plantCropOnPlot(E.uid,h),m=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(h)>0;e.activeSeedCropId=x.ok&&m?h:null,e.showToast(x.msg,x.ok?"🌱":"🪙")}}e.refreshAll();return}rt(e),e.refreshAll()})}function eo(e){const t=e.root.querySelector("#pastureBrushTray"),i=e.root.querySelector("#btnOpenPastureTray");if(i){const l=e.pastureTrayOpen||!!e.activePastureAnimalId;i.dataset.active=String(l),i.setAttribute("aria-pressed",String(l))}if(!t)return;if(e.photoModeActive||!e.pastureTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(l=>ie(l.itemId)?.isAnimalPasturePlot&&!l.pastureAnimalId&&Date.now()>=l.constructEndsAt).length,n=e.sim.state.buildings.filter(l=>ie(l.itemId)?.isAnimalPasturePlot).length,a=e.activePastureAnimalId?Ne[e.activePastureAnimalId]:null,c=Object.values(Ne).map(l=>{const v=!e.sim.state.sandboxMode&&e.sim.state.level<l.unlockLevel,b=e.activePastureAnimalId===l.id;return`
          <div class="seed-card-slot pasture-card-slot ${v?"locked":""} ${b?"selected":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${v?"locked":""} ${b?"selected":""}"
              data-pasture-brush="${l.id}"
              aria-pressed="${b}"
              ${v?"disabled":""}
            >
              <span class="seed-card-seed-badge ${v?"is-locked":"has-seed"}">
                ${v?`Cấp ${l.unlockLevel}`:`🪙${l.cost.toLocaleString("vi-VN")}`}
              </span>
              <img src="/trang-trai-hang-soc/sprites/${l.spritePair[0]}.webp" alt="${g(l.name)}" class="seed-card-img pasture-card-img" />
              <span class="seed-card-name">${g(l.name)}</span>
              <span class="seed-card-meta">${pe(l.cycleSec)} · +🪙${l.sellValue}</span>
            </button>
          </div>
        `}).join("");t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?g(a.name):"Chăn Thả"}</span>
            <span class="seed-tray-sub">Trống ${s}/${n}</span>
          </div>
          <button id="btnPastureTrayBuyPlot" type="button" class="brass-btn" title="Đặt Đồng Cỏ (45 Sickle)">
            + Đồng cỏ 🪙45
          </button>
          <button id="btnClosePastureTray" type="button" class="brass-btn hs-tray-close" aria-label="Đóng khay chọn thú chăn thả">✕</button>
        </div>
        <div class="hs-tray-toolbar">
          <div class="seed-tray-actions">
            ${e.pendingStockPastureUid&&e.sim.state.buildings.some(l=>l.uid===e.pendingStockPastureUid&&!l.isIndestructible)?'<button id="btnPastureTrayMovePlot" type="button" class="brass-btn" title="Nhấc dời ô đồng cỏ này">Dời ô</button>':""}
            <button id="btnPastureFeedAll" type="button" class="brass-btn" title="Cho tất cả đàn thú đang lớn ăn">Cho ăn tất cả</button>
            <button id="btnPastureCollectAll" type="button" class="brass-btn gold-cta" title="Thu hoạch tất cả sản vật đã sẵn sàng">Thu hoạch tất cả</button>
          </div>
        </div>
      </div>
      <div class="seed-tray-scroll pasture-tray-scroll">${c}</div>
    `;const o=e.sim.state.buildings.filter(l=>ie(l.itemId)?.isAnimalPasturePlot).map(l=>l.uid),r=t.querySelector("#btnPastureFeedAll"),d=t.querySelector("#btnPastureCollectAll"),f=Date.now(),y=e.sim.state.buildings.filter(l=>ie(l.itemId)?.isAnimalPasturePlot&&l.pastureAnimalId&&l.pastureReadyAt&&f<l.pastureReadyAt&&!l.pastureFedBoost).length,R=e.sim.state.buildings.filter(l=>ie(l.itemId)?.isAnimalPasturePlot&&l.pastureAnimalId&&l.pastureReadyAt&&f>=l.pastureReadyAt).length;r&&(r.disabled=y===0,r.textContent=`Cho ăn tất cả${y?` (${y})`:""}`,r.addEventListener("click",()=>{const l=e.sim.batchFeedAnimalPastures(o);e.showToast(l.msg,l.ok?"🌾":"✨"),e.refreshAll()})),d&&(d.disabled=R===0,d.textContent=`Thu hoạch tất cả${R?` (${R})`:""}`,d.addEventListener("click",()=>{const l=e.sim.batchHarvestAnimalPastures(o);e.showToast(l.msg,l.ok?"🐾":"✨"),e.refreshAll()})),t.querySelectorAll("[data-pasture-brush]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.pastureBrush,b=Ne[v];if(!b)return;const M=e.pendingStockPastureUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(e.pendingStockPastureUid=null,e.pastureTrayOpen=!1,e.inspectSelection=null,M){const B=e.sim.state.buildings.find(P=>P.uid===M);if(B&&ie(B.itemId)?.isAnimalPasturePlot&&!B.pastureAnimalId){const P=e.sim.stockAnimalOnPasture(B.uid,v);e.activePastureAnimalId=null,e.showToast(P.msg,P.ok?b.emoji:"🪙"),e.refreshAll();return}}e.activePastureAnimalId=v,e.refreshAll(),e.showToast(`${b.name} · ${b.cost.toLocaleString("vi-VN")} Sickle/ô`,b.emoji)})}),t.querySelector("#btnPastureTrayMovePlot")?.addEventListener("click",()=>{const l=e.pendingStockPastureUid,v=l?e.sim.state.buildings.find(M=>M.uid===l):void 0;if(!v||v.isIndestructible)return;const b=ie(v.itemId);ft(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=v.uid,e.rotation=v.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${b?.name??"Đồng cỏ"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnPastureTrayBuyPlot")?.addEventListener("click",()=>{const l=ie("burrow_animal_pasture");l&&(ft(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=l,e.refreshAll(),e.showToast("Đồng cỏ · 45 Sickle/ô","🐾"))}),t.querySelector("#btnPastureTrayOpenBarn")?.addEventListener("click",()=>{e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.refreshAll(),ea(e,"barn")}),t.querySelector("#btnClosePastureTray")?.addEventListener("click",()=>{ft(e),e.refreshAll()})}function to(e){const t=e.root.querySelector("#workshopDialogContent");if(!t)return;const i=e.sim.state,s=Date.now();if((i.supply.activeBrew?.goodId??null)!==e.lastWsBrewId){te(e);return}if(e.activeWorkshopTab==="cargo"){const a=i.supply.cargoCrates.map(c=>`${c.id}:${c.fulfilled?1:0}:${c.helpRequestedAt?1:0}:${c.helpedByNeighborName??""}`).join("|");if(t.dataset.cargoSig&&t.dataset.cargoSig!==a){te(e);return}if(Hs(t,e,s)){te(e);return}}if(e.activeWorkshopTab==="market"&&Hs(t,e,s)){te(e);return}if(e.activeWorkshopTab==="brew"){const a=t.querySelector("#btnWsQuickHerb");if(a){const r=Math.max(0,Math.ceil((2e4-(s-(i.supply.lastHerbPlotHarvestAt||0)))/1e3)),d=r===0||i.sandboxMode;a.classList.toggle("gold-cta",d),a.textContent=d?"🌿 Hái Thảo Dược":`🌱 (${pe(r)})`}const c=t.querySelector("[data-ws-brew-left]");if(c&&i.supply.activeBrew){const r=At.find(f=>f.id===i.supply.activeBrew?.goodId),d=Math.max(0,Math.ceil((i.supply.activeBrew.endsAt-s)/1e3));r&&(c.textContent=`🔥 ${r.emoji} ${r.name} (còn ${re(d)})`)}const o=t.querySelector("[data-ws-buff-banner]");if(o){const r=Math.max(0,Math.ceil(((i.supply.butterbeerBoostEndsAt||0)-s)/1e3)),d=Math.max(0,Math.ceil(((i.supply.felixBoostEndsAt||0)-s)/1e3));if(r<=0&&d<=0)o.classList.add("hidden");else{o.classList.remove("hidden");const f=[];r>0&&f.push(`🍻 +85% Sickle (${re(r)})`),d>0&&f.push(`🧪 +35%XP (${re(d)})`),o.textContent=`✨ ${f.join(" • ")}`}}}}const zt=new WeakMap;let je=5;function ii(e,t){zt.set(e,t),e.dataset.wsDelegated!=="1"&&(e.dataset.wsDelegated="1",e.addEventListener("change",i=>{const s=zt.get(e);if(!s)return;const n=i.target;n&&n.id==="selStandItem"&&(s.selectedStandItemId=n.value,te(s))}),e.addEventListener("click",i=>{const s=zt.get(e);if(!s)return;const a=i.target?.closest("button");if(!a||a.disabled)return;const c=s.sim.state;if(a.dataset.pouchHint){s.showToast(a.dataset.pouchHint,a.dataset.pouchIcon||"✨");return}if(a.dataset.wsTab){s.activeWorkshopTab=a.dataset.wsTab,te(s),e.querySelector(`[data-ws-tab="${s.activeWorkshopTab}"]`)?.scrollIntoView?.({block:"nearest",inline:"nearest",container:"nearest"});return}if(a.dataset.openFeastTab){const o=a.dataset.openFeastTab==="fair"?"fair":"feast";s.root.querySelector("#workshopDialog")?.close(),s.openHarvestFeastDialog(o);return}if(a.dataset.starAlchemy){const o=a.dataset.starAlchemy,r=s.sim.transmuteMagicStars(o);s.showToast(r.msg,r.ok?"🌟":"🔒"),te(s),s.refreshHeader();return}if(a.dataset.sellSpotlight){const o=a.dataset.sellSpotlight==="good"?"good":"crop",r=s.sim.sellMarketSpotlightLot(o);r.ok||s.showToast(r.msg,"🎪"),te(s),s.refreshHeader();return}if(a.dataset.claimMarketDeal){const o=s.sim.fulfillMarketFairDeal(a.dataset.claimMarketDeal);o.ok||s.showToast(o.msg,"🎪"),te(s),s.refreshHeader();return}if(a.id==="btnRerollMarketFair"){const o=s.sim.rerollMarketFairDeals();o.ok||s.showToast(o.msg,"🎪"),te(s);return}if(!Js(a,s,()=>te(s))){if(a.id==="btnUpgradeFarmBarn"){const o=s.sim.upgradeFarmBarn();s.showToast(o.msg,o.ok?"🏡":"🔌"),te(s),s.refreshHeader();return}if(a.id==="btnCraftPhoenixTalisman"){const o=s.sim.craftPhoenixTalismanFromBarn();s.showToast(o.msg,o.ok?"🔥":"🧺"),te(s),s.refreshHeader();return}if(a.dataset.sellFarmItem){const o=s.sim.sellFarmItemFromBarn(a.dataset.sellFarmItem,1);o.ok||s.showToast(o.msg,"🧺"),te(s),s.refreshHeader();return}if(a.id==="btnWsQuickHerb"){const o=s.sim.quickHarvestHerbs();s.showToast(o.msg,o.ok?"🌿":"⏳"),te(s);return}if(a.id==="btnWsSpeedBrew"){s.sim.speedUpBrewing()&&te(s);return}if(a.dataset.brewGood){const o=s.sim.startBrewing(a.dataset.brewGood);s.showToast(o.msg,o.ok?"🧪":"⚠️"),te(s);return}if(a.dataset.useGood){const o=a.dataset.useGood,r=s.sim.useCraftedGood(o);r.ok?o==="dragon_firework"?s.root.querySelector("#workshopDialog")?.close():te(s):s.showToast(r.msg,"⚠️");return}if(a.dataset.fulfillCrate){const o=s.sim.fulfillCargoCrate(a.dataset.fulfillCrate);s.showToast(o.msg,o.ok?"📦":"⚠️"),te(s),s.refreshHeader();return}if(a.dataset.helpCargoCrate){const o=s.sim.requestCargoCrateHelp(a.dataset.helpCargoCrate);s.showToast(o.msg,o.ok?"🤝":"🚂"),te(s),s.refreshHeader();return}if(a.dataset.gotoBrew!==void 0){s.activeWorkshopTab="brew",te(s);return}if(a.dataset.jumpCargoItem){const o=a.dataset.jumpCargoItem;s.root.querySelector("#workshopDialog")?.close(),s.jumpToMissingFarmItem(o);return}if(a.dataset.activateHelper){const o=a.dataset.activateHelper,r=s.sim.activateFarmHelper(o);s.showToast(r.msg,r.ok?"🧙":"🪙"),te(s),s.refreshHeader();return}if(a.dataset.standTier){s.selectedStandPriceTier=a.dataset.standTier,te(s);return}if(a.dataset.standQtyCap){const o=Number(a.dataset.standQtyCap);(o===1||o===3||o===5||o===10)&&(je=o,te(s));return}if(a.dataset.standList){const o=Number(a.dataset.standList),r=s.sim.getFarmItemCount(s.selectedStandItemId),d=Math.max(1,Math.min(je,c.sandboxMode?je:r)),f=s.sim.listOnRoadsideStand(o,s.selectedStandItemId,d,s.selectedStandPriceTier);s.showToast(f.msg,f.ok?"🧺":"⚠️"),te(s),s.refreshHeader();return}if(a.dataset.standAdvertise){const o=Number(a.dataset.standAdvertise),r=s.sim.advertiseRoadsideStandSlot(o);s.showToast(r.msg,r.ok?"📰":"⏳"),te(s);return}if(a.dataset.standClaim){const o=Number(a.dataset.standClaim),r=s.sim.claimRoadsideStandSlot(o);s.showToast(r.msg,r.ok?"🪙":"🧺"),te(s),s.refreshHeader();return}if(a.dataset.visitorAccept){const o=s.sim.acceptFarmVisitorOffer(a.dataset.visitorAccept);o.ok||s.showToast(o.msg,"🧺"),te(s),s.refreshHeader();return}if(a.dataset.visitorDismiss){const o=s.sim.dismissFarmVisitorOffer(a.dataset.visitorDismiss);o.ok||s.showToast(o.msg,"🦉"),te(s);return}if(a.dataset.newspaperBuy){const o=s.sim.buyNewspaperClassifiedAd(a.dataset.newspaperBuy);o.ok||s.showToast(o.msg,"🪙"),te(s),s.refreshHeader();return}if(a.id==="btnNewspaperRefreshEarly"){const o=s.sim.refreshDailyProphetNewspaperEarly();o.ok||s.showToast(o.msg,"⏳"),te(s),s.refreshHeader()}}}))}function oi(e,t){if(t.activeWorkshopTab!=="barn"||e.dataset.activeWsTab!=="barn"||!e.querySelector('[data-barn-root="1"]'))return!1;const i=t.sim.state,s=Date.now(),n=t.sim.ensureFarmBarn(),a=t.sim.getEffectiveBarnCapacity(),c=t.sim.getBarnTotalUsed(),o=t.sim.ensureMarketFairState(),r=Math.max(0,Math.floor(i.herbalCompost??0)),d=Math.max(0,3-o.spotlightLotsSold),f=o.deals.filter(F=>!F.claimed&&(i.sandboxMode||t.sim.getFarmItemCount(F.inputItemId)>=F.inputQty)).length,y=d>0&&(i.sandboxMode||t.sim.getFarmItemCount(o.spotlightCropId)>=2||t.sim.getFarmItemCount(o.spotlightGoodId)>=1),R=f+(y?1:0),l=t.sim.ensureRoadsideStand(),v=l.slots.filter(F=>!!(F.itemId&&F.soldAt)).length,b=l.slots.filter(F=>!!F.itemId).length,M=i.supply.cargoCrates.filter(F=>F.fulfilled).length,B=t.sim.activeSynergies.activeIds.size,P=(F,G)=>{const U=e.querySelector(F);U&&U.textContent!==G&&(U.textContent=G)};P("#wsTabBarn .nb-tab-badge",`${c}/${a}`),P("#wsTabStand .nb-tab-badge",v>0?`${v} xong`:`${b}/${l.slots.length}`),P("#wsTabMarket .nb-tab-badge",R>0?`${R} sẵn`:`${d}/3`),P("#wsTabCargo .nb-tab-badge",`${M}/3`),P("#wsTabSynergy .nb-tab-badge",`${B}/12`);const A=t.sim.getHayDayWheatingProgress(),H=e.querySelector("[data-wheating-meter]");H&&(H.innerHTML=`<span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${A.current}/${A.threshold}</span><span class="hs-glance-chip">🎁 ${Y("ui_icon_muggle_plug")}${Y("res_herb")}${Y("ui_icon_herb_elixir")}${Y("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${A.totalDrops}</span>`);const h=Math.min(100,Math.round(c/Math.max(1,a)*100)),S=t.sim.getBarnUpgradeCostInfo(),E=i.sandboxMode?"+20 Ô (Miễn phí)":S.hasPlug?`+20 Ô (1 🔌 + ${S.baseGoldCost} Sickle)`:`+20 Ô (${S.effectiveGoldCost} Sickle)`,x=S.hasPlug?`🔌 ×${S.plugsInBarn}`:`🔌 ×0 (bù +${S.plugShortageBuyout} Sickle)`;P("[data-barn-cap-label]",`🏡 Kho Đỏ (${c}/${a})`),P("[data-barn-sub-meta]",`🦉 ${n.ordersDelivered} · ${x}`);const m=e.querySelector("[data-barn-cap-bar]");m&&(m.style.width=`${h}%`);const T=e.querySelector("#btnUpgradeFarmBarn");T&&(T.disabled=!S.canAfford,T.textContent=E,T.style.opacity=S.canAfford?"":"0.55",T.style.cursor=S.canAfford?"":"not-allowed");const p=t.sim.getPhoenixTalismanCount(),k=t.sim.getPhoenixTalismanDailyStatus(),q=t.sim.getCraftablePhoenixBarnGood(),N=q?ce(q):null,z=i.sandboxMode||p<We&&!!q&&i.galleons>=It,C={dew:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.morningDewPhials??0))}`,compost:i.sandboxMode?"∞":`×${r}`,sand:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.timeSand??0))}`,plug:i.sandboxMode?"∞":`×${S.plugsInBarn}`,talisman:i.sandboxMode?"∞":`${p}/${We}`,tokens:`×${Math.max(0,Math.floor(t.sim.ensureNeighborSocial().friendshipTokens??0))}`};for(const[F,G]of Object.entries(C))P(`[data-pouch-id="${F}"] [data-pouch-qty]`,G);const u=t.sim.getStarAlchemySummary(s),$=e.querySelector("[data-star-alchemy-root]");if($){if($.dataset.alchemyUnlocked==="1"!==u.unlocked)return!1;if(P("[data-star-alchemy-stars]",i.sandboxMode?"∞":u.starsAvailable.toLocaleString("vi-VN")),u.unlocked)for(const G of u.recipes){const U=$.querySelector(`[data-star-alchemy="${G.def.id}"]`);if(!U)continue;U.disabled=!G.canTransmute,U.classList.toggle("is-ready",G.canTransmute);const w=U.querySelector("[data-alchemy-quota]");w&&(w.textContent=G.atResourceCap?`Đầy ${G.currentResourceQty}/${G.resourceCap}`:`${G.remainingToday}/${G.def.dailyLimit} lượt`)}}const V=e.querySelector("[data-helper-status]");V&&(n.farmHelperEndsAt&&n.farmHelperEndsAt>s?V.innerHTML=`<span class="hs-glance-chip is-ok">✓ Trực ${pe(Math.ceil((n.farmHelperEndsAt-s)/1e3))}</span>`:V.innerHTML='<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>');const I=e.querySelector('[data-activate-helper="free_daily"]');I&&n.farmHelperFreeDayKey===ps()&&I.remove();const L=e.querySelector("[data-talisman-title]");L&&(L.innerHTML=`${Y("beast_phoenix")} Bùa Phượng Hoàng (${i.sandboxMode?"∞":`${p}/${We}`})`),P("[data-talisman-sub]",`Hôm nay: ${k.usedCount}/${k.maxDaily} môn`);const O=e.querySelector("#btnCraftPhoenixTalisman");return O&&(O.disabled=!z,O.innerHTML=`${Y("beast_phoenix")} Rèn +1 (${N?`1 ${g(N.name)}`:"1 Đặc sản"} + ${It} Sickle)`),e.querySelectorAll("[data-barn-card]").forEach(F=>{const G=F.dataset.barnCard,U=t.sim.getFarmItemCount(G),w=U>0||i.sandboxMode;F.classList.toggle("in-stock",U>0),F.classList.toggle("empty",U<=0);const D=F.querySelector("[data-barn-qty]"),_=`×${i.sandboxMode?"∞":U}`;D&&D.textContent!==_&&(D.textContent=_,F.classList.remove("is-patched-pop"),F.offsetWidth,F.classList.add("is-patched-pop"));const j=F.querySelector("[data-sell-farm-item]");j&&(j.disabled=!w,j.classList.toggle("gold-cta",w))}),!0}function te(e){const t=e.root.querySelector("#workshopDialogContent");if(!t||(ii(t,e),oi(t,e)))return;const i=t.dataset.activeWsTab??"",s=pt(t),n=e.sim.state,a=Date.now();e.lastWsBrewId=n.supply.activeBrew?.goodId??null;const c=e.sim.activeSynergies.activeIds.size,o=n.supply.cargoCrates.filter(S=>S.fulfilled).length,r=e.sim.ensureFarmBarn(),d=e.sim.getEffectiveBarnCapacity(),f=e.sim.getBarnTotalUsed(),y=e.sim.ensureMarketFairState(),R=Math.max(0,Math.floor(n.herbalCompost??0)),l=Math.max(0,3-y.spotlightLotsSold),v=y.deals.filter(S=>!S.claimed&&(n.sandboxMode||e.sim.getFarmItemCount(S.inputItemId)>=S.inputQty)).length,b=l>0&&(n.sandboxMode||e.sim.getFarmItemCount(y.spotlightCropId)>=2||e.sim.getFarmItemCount(y.spotlightGoodId)>=1),M=v+(b?1:0),B=e.sim.ensureRoadsideStand(),P=B.slots.filter(S=>!!(S.itemId&&S.soldAt)).length,A=B.slots.filter(S=>!!S.itemId).length,H=`
      <div class="workshop-tabs" role="tablist" aria-label="Kho, Sạp Ngõ, Chợ Phiên &amp; Xưởng">
        <button type="button" role="tab" id="wsTabBarn" data-ws-tab="barn" data-active="${e.activeWorkshopTab==="barn"}" aria-selected="${e.activeWorkshopTab==="barn"}" class="brass-btn">
          <span class="nb-tab-ico">🏡</span> Kho <span class="nb-tab-badge">${f}/${d}</span>
        </button>
        <button type="button" role="tab" id="wsTabStand" data-ws-tab="stand" data-active="${e.activeWorkshopTab==="stand"}" aria-selected="${e.activeWorkshopTab==="stand"}" class="brass-btn">
          <span class="nb-tab-ico">🧺</span> <span class="hs-long">Sạp Ngõ</span><span class="hs-short">Sạp</span> <span class="nb-tab-badge">${P>0?`${P} xong`:`${A}/${B.slots.length}`}</span>
        </button>
        <button type="button" role="tab" id="wsTabMarket" data-ws-tab="market" data-active="${e.activeWorkshopTab==="market"}" aria-selected="${e.activeWorkshopTab==="market"}" class="brass-btn">
          <span class="nb-tab-ico">🎪</span> <span class="hs-long">Chợ Phiên</span><span class="hs-short">Chợ</span> <span class="nb-tab-badge">${M>0?`${M} sẵn`:`${l}/3`}</span>
        </button>
        <button type="button" role="tab" id="wsTabCargo" data-ws-tab="cargo" data-active="${e.activeWorkshopTab==="cargo"}" aria-selected="${e.activeWorkshopTab==="cargo"}" class="brass-btn">
          <span class="nb-tab-ico">🚂</span> Tàu <span class="nb-tab-badge">${o}/3</span>
        </button>
        <button type="button" role="tab" id="wsTabBrew" data-ws-tab="brew" data-active="${e.activeWorkshopTab==="brew"}" aria-selected="${e.activeWorkshopTab==="brew"}" class="brass-btn">
          <span class="nb-tab-ico">🧪</span> <span class="hs-long">Vạc Phép</span><span class="hs-short">Vạc</span>
        </button>
        <button type="button" role="tab" id="wsTabSynergy" data-ws-tab="synergy" data-active="${e.activeWorkshopTab==="synergy"}" aria-selected="${e.activeWorkshopTab==="synergy"}" class="brass-btn">
          <span class="nb-tab-ico">🌟</span> Combo <span class="nb-tab-badge">${c}/12</span>
        </button>
      </div>
    `;let h="";if(e.activeWorkshopTab==="barn"){const S=Math.min(100,Math.round(f/Math.max(1,d)*100)),E=e.sim.getBarnUpgradeCostInfo(),x=n.sandboxMode?"+20 Ô (Miễn phí)":E.hasPlug?`+20 Ô (1 🔌 + ${E.baseGoldCost} Sickle)`:`+20 Ô (${E.effectiveGoldCost} Sickle)`,m=E.hasPlug?`🔌 ×${E.plugsInBarn}`:`🔌 ×0 (bù +${E.plugShortageBuyout} Sickle)`,T=ce(y.spotlightCropId),p=ce(y.spotlightGoodId),k=O=>O.map(F=>{const G=ce(F),U=e.sim.getFarmItemCount(F),w=e.sim.isItemMarketSpotlight(F);return`
              <div class="barn-stock-card ${U>0?"in-stock":"empty"}" data-barn-card="${F}">
                <img src="${G.iconSrc}" alt="${g(G.name)}" class="barn-stock-img" />
                <div class="barn-stock-name">${g(G.name)} ${w?'<span class="owl-spotlight-tag">🎪 Tiêu điểm</span>':""}</div>
                <div class="barn-stock-qty"><strong data-barn-qty>×${n.sandboxMode?"∞":U}</strong></div>
                <button
                  type="button"
                  class="brass-btn ${U>0||n.sandboxMode?"gold-cta":""}"
                  data-sell-farm-item="${F}"
                  ${U<=0&&!n.sandboxMode?"disabled":""}
                  style="width:100%;padding:4px 8px;font-size:12px;"
                >
                  🪙 +${G.sellValue} Sickle
                </button>
              </div>
            `}).join(""),q=e.sim.getPhoenixTalismanCount(),N=e.sim.getPhoenixTalismanDailyStatus(),z=e.sim.getCraftablePhoenixBarnGood(),C=z?ce(z):null,u=n.sandboxMode||q<We&&!!z&&n.galleons>=It,$=Math.max(0,Math.floor(n.morningDewPhials??0)),V=Math.max(0,Math.floor(n.timeSand??0)),I=Math.max(0,Math.floor(e.sim.ensureNeighborSocial().friendshipTokens??0)),L=[{id:"dew",icon:"💧",iconMarkup:Y("ui_icon_herb_elixir"),label:"Sương Mai",qty:n.sandboxMode?"∞":`×${$}`,hint:"Bình Sương Mai rút ngắn 15 phút giờ chờ xây dựng, ruộng & đồng cỏ — kiếm từ Hộp Mười Vụ, Hộp Quà Đồi Sương, Quà Dân Làng, Mốc Lễ Hội & Bách Khoa!"},{id:"compost",icon:"🌿",iconMarkup:Y("res_herb"),label:"Phân Ủ",qty:n.sandboxMode?"∞":`×${R}`,hint:"Phân Ủ Thảo Dược tăng +2 sản lượng thu hoạch & phục hồi đất/cây táo — kiếm từ Sạp Tiêu Điểm, Đơn Cú Tiêu Điểm, Hộp Mười Vụ & Kiện Hàng Chung!"},{id:"sand",icon:"⏳",iconMarkup:Y("res_time_sand"),label:"Cát",qty:n.sandboxMode?"∞":`×${V}`,hint:"Cát Xoay Thời Gian rút ngắn giờ chờ chế biến tại xưởng — kiếm từ Đại Tiệc, Chợ Phiên, Thành Tựu & Kiện Hàng Chung!"},{id:"plug",icon:"🔌",iconMarkup:Y("ui_icon_muggle_plug"),label:"Phích Cắm",qty:n.sandboxMode?"∞":`×${E.plugsInBarn}`,hint:"Phích Cắm Muggle mở rộng sức chứa Kho Đỏ — kiếm từ Đơn Cú, Kỷ Vật Ông Arthur & Thương Vụ Chợ Phiên!"},{id:"talisman",icon:"🌟",iconMarkup:Y("beast_phoenix"),label:"Bùa",qty:n.sandboxMode?"∞":`${q}/${We}`,hint:"Bùa Phượng Hoàng vượt nhanh 1 màn khảo thí — rèn ngay tại Kho Đỏ, nhận từ Đơn Cú, Rương Tình Bạn & Điểm Danh 7 Ngày!"},{id:"tokens",icon:"🍀",iconMarkup:Y("res_clover_luck"),label:"Tình Bạn",qty:`×${I}`,hint:"Huy Hiệu Tình Bạn (gom 10 cái mở Rương Tình Bạn) — kiếm từ Thăm Bạn Cổng Floo, Thả Tim, Kiện Hàng Chung & Bưu Thiếp!"}];h=`
        <div class="barn-header-card" data-barn-root="1">
          <div class="barn-head-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="barn-head-text">
              <div class="hs-card-title" data-barn-cap-label>🏡 Kho Đỏ (${f}/${d})</div>
              <div data-barn-sub-meta style="font-size:12px;font-weight:700;opacity:0.86;">
                🦉 ${r.ordersDelivered} · ${m}
              </div>
            </div>
            <button
              id="btnUpgradeFarmBarn"
              type="button"
              class="owl-green-send-btn"
              ${E.canAfford?"":"disabled"}
              style="padding:7px 14px;font-size:13px;${E.canAfford?"":"opacity:0.55;cursor:not-allowed;"}"
            >
              ${x}
            </button>
          </div>
          <div class="quest-bar" style="height:8px;margin-top:8px;">
            <div class="quest-bar-fill" data-barn-cap-bar style="width:${S}%"></div>
          </div>
          ${(()=>{const O=e.sim.getHayDayWheatingProgress();return`<div class="hs-glance-strip" data-wheating-meter style="margin-top:6px;" title="Mỗi ${O.threshold} lần thu hoạch ruộng rơi ngẫu nhiên Phích Cắm, Phân Ủ, Sương Mai hoặc Cát Thời Gian"><span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${O.current}/${O.threshold}</span><span class="hs-glance-chip">🎁 ${Y("ui_icon_muggle_plug")}${Y("res_herb")}${Y("ui_icon_herb_elixir")}${Y("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${O.totalDrops}</span></div>`})()}
        </div>

        <div class="hs-utility-pouch" role="group" aria-label="Túi Vật Tư Phép Thuật — bấm từng món xem cách kiếm">
          <div class="hs-utility-pouch-head">
            <span>${Y("ui_icon_suitcase")} Túi Vật Tư Phép Thuật</span>
            <span class="hs-glance-chip" title="Chạm từng vật tư để xem nguồn kiếm nhanh">💡 Chạm xem nguồn</span>
          </div>
          <div class="hs-utility-pouch-grid">
            ${L.map(O=>`
                <button
                  type="button"
                  class="hs-pouch-chip"
                  data-pouch-id="${O.id}"
                  data-pouch-hint="${g(O.hint)}"
                  data-pouch-icon="${O.icon}"
                  title="${g(O.hint)}"
                >
                  <span class="hs-pouch-ico" aria-hidden="true">${O.iconMarkup}</span>
                  <span class="hs-pouch-name">${O.label}</span>
                  <strong class="hs-pouch-qty" data-pouch-qty>${O.qty}</strong>
                </button>`).join("")}
          </div>
        </div>

        ${(()=>{const O=e.sim.getStarAlchemySummary(a),F=n.sandboxMode?"∞":O.starsAvailable.toLocaleString("vi-VN");if(!O.unlocked)return`
              <section class="hs-star-alchemy-card is-locked" data-star-alchemy-root="1" data-alchemy-unlocked="0" aria-label="Đài Tinh Luyện Sao">
                <div class="hs-star-alchemy-head">
                  <span class="hs-star-alchemy-title">${Y("m3_icon_star")} Đài Tinh Luyện Sao</span>
                  <span class="hs-star-alchemy-stars">${Y("ui_lock")} Chưa mở</span>
                </div>
                <div class="hs-star-alchemy-lock-note hs-glance-strip" title="Mở khoá khi đạt 1 trong 3 điều kiện: Cấp 50, mở đủ 10 vùng đất, hoặc vượt Màn 777 ở bất kỳ môn nào">
                  <span class="hs-glance-chip">⭐ Lv.${O.progress.level}/50</span>
                  <span class="hs-glance-chip">🗺️ ${O.progress.zonesUnlocked}/10 vùng</span>
                  <span class="hs-glance-chip">👑 ${O.progress.maxClearedStage}/777 màn</span>
                </div>
              </section>
            `;const G=O.recipes.map(U=>{const w=U.atResourceCap?`Đầy ${U.currentResourceQty}/${U.resourceCap}`:`${U.remainingToday}/${U.def.dailyLimit} lượt`,D=U.atResourceCap?`${U.def.nameVi} đã đạt giới hạn tối đa (${U.resourceCap})`:U.atDailyCap?`Đã hết lượt tinh luyện ${U.def.nameVi} hôm nay`:`Đổi ${U.def.starCost} Sao Phép Thuật lấy ${U.def.rewardLabelVi}`;return`
                <button
                  type="button"
                  class="hs-star-alchemy-btn ${U.canTransmute?"is-ready":""}"
                  data-star-alchemy="${U.def.id}"
                  ${U.canTransmute?"":"disabled"}
                  title="${g(D)}"
                >
                  <span class="hs-star-alchemy-btn-top">
                    <span class="hs-star-alchemy-ico" aria-hidden="true">${Y(U.def.spriteKey)}</span>
                    <span class="hs-star-alchemy-rew">${g(U.def.rewardLabelVi)}</span>
                  </span>
                  <span class="hs-star-alchemy-btn-meta">
                    <span class="hs-star-alchemy-cost">${Y("m3_icon_star")} ${U.def.starCost}</span>
                    <span class="hs-star-alchemy-quota" data-alchemy-quota>${w}</span>
                  </span>
                </button>
              `}).join("");return`
            <section class="hs-star-alchemy-card" data-star-alchemy-root="1" data-alchemy-unlocked="1" aria-label="Đài Tinh Luyện Sao">
              <div class="hs-star-alchemy-head">
                <span class="hs-star-alchemy-title">${Y("m3_icon_star")} Đài Tinh Luyện Sao</span>
                <span class="hs-star-alchemy-stars hs-glance-strip">
                  <span class="hs-glance-chip is-gold">${Y("m3_icon_star")} <strong data-star-alchemy-stars>${F}</strong></span>
                  <span class="hs-glance-chip" title="Giới hạn lượt tinh luyện làm mới mỗi ngày theo giờ Việt Nam">📅 Theo ngày</span>
                </span>
              </div>
              <div class="hs-star-alchemy-grid">${G}</div>
            </section>
          `})()}

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;white-space:normal;overflow-wrap:break-word;">
            🎪 <strong>Tiêu Điểm Hôm Nay:</strong> ${T.emoji} ${g(T.name)} &amp; ${p.emoji} ${g(p.name)}
          </div>
          <button type="button" class="brass-btn gold-cta" data-ws-tab="market" style="padding:5px 10px;font-size:12px;">
            🎪 Vào Chợ Phiên (+60%)
          </button>
        </div>

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;" title="Tự động tưới luống mới và gom thành phẩm xưởng vào Kho Đỏ">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;">
            <div>🧙 <strong>Phụ Tá Gia Tinh</strong></div>
            <div class="hs-glance-strip" data-helper-status style="margin-top:4px;">${r.farmHelperEndsAt&&r.farmHelperEndsAt>a?`<span class="hs-glance-chip is-ok">✓ Trực ${pe(Math.ceil((r.farmHelperEndsAt-a)/1e3))}</span>`:'<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>'}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${r.farmHelperFreeDayKey!==ps()?'<button type="button" class="brass-btn gold-cta" data-activate-helper="free_daily" style="padding:5px 10px;font-size:12px;">🎁 30p Miễn phí</button>':""}
            <button type="button" class="brass-btn" data-activate-helper="feast_points" style="padding:5px 10px;font-size:12px;">🍁 2h (20 điểm)</button>
            <button type="button" class="brass-btn" data-activate-helper="sickle" style="padding:5px 10px;font-size:12px;">🪙 2h (120 Sickle)</button>
          </div>
        </div>

        <div class="barn-talisman-forge">
          <div class="barn-talisman-forge-meta">
            <h3 class="barn-talisman-forge-title" data-talisman-title>
              ${Y("beast_phoenix")} Bùa Phượng Hoàng (${n.sandboxMode?"∞":`${q}/${We}`})
            </h3>
            <div class="barn-talisman-forge-sub" data-talisman-sub style="margin-top:2px;">
              Hôm nay: ${N.usedCount}/${N.maxDaily} môn
            </div>
          </div>
          <button
            id="btnCraftPhoenixTalisman"
            type="button"
            class="brass-btn pa-tool-btn talisman"
            ${u?"":"disabled"}
            style="padding:8px 12px;font-size:12px;"
          >
            ${Y("beast_phoenix")} Rèn +1 (${C?`1 ${g(C.name)}`:"1 Đặc sản"} + ${It} Sickle)
          </button>
        </div>

        <h3 class="hs-section-title" style="margin:12px 0 6px;">Nông sản (${Object.keys(Te).length})</h3>
        <div class="barn-stock-grid">
          ${k(Object.keys(Te))}
        </div>

        <h3 class="hs-section-title" style="margin:14px 0 6px;">Đặc sản (${Object.keys(ze).length})</h3>
        <div class="barn-stock-grid">
          ${k(Object.keys(ze))}
        </div>
      `}else if(e.activeWorkshopTab==="stand"){const E=[...Object.keys(Te),...Object.keys(ze)].filter(C=>n.sandboxMode||e.sim.getFarmItemCount(C)>0);E.length>0&&!E.includes(e.selectedStandItemId)&&(e.selectedStandItemId=E[0]);const x=ce(e.selectedStandItemId),m=e.sim.getFarmItemCount(e.selectedStandItemId),T=Va(e.selectedStandItemId,e.selectedStandPriceTier),p=Math.max(1,Math.min(je,n.sandboxMode?je:m)),k=B.lastAdPublishedAt&&a-B.lastAdPublishedAt<Ts?Math.ceil((Ts-(a-B.lastAdPublishedAt))/1e3):0,q=e.sim.getFarmVisitors(a),N=e.sim.getDailyProphetNewspaper(a),z=Math.max(0,Math.ceil((N.nextRefreshAt-a)/1e3));h=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <div class="hs-card-title">🧺 Sạp Đầu Ngõ</div>
            <div class="hs-glance-strip" title="Bày nông sản dư lấy Sickle — bấm Đăng báo miễn phí mỗi 3 phút để khách mua nhanh gấp 3 lần">
              <span class="hs-glance-chip">📦 ${B.slots.length} ô · ≤×10</span>
              <span class="hs-glance-chip ${k>0?"":"is-ok"}">📰 ${k>0?pe(k):"×3 miễn phí"}</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selStandItem" aria-label="Chọn nông sản bày sạp" style="flex:1;min-width:160px;min-height:38px;padding:4px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:var(--ink);font-weight:700;">
              ${(E.length>0?E:["ottery_wheat"]).map(C=>{const u=ce(C),$=e.sim.getFarmItemCount(C);return`<option value="${C}" ${C===e.selectedStandItemId?"selected":""}>${g(u.name)} (×${n.sandboxMode?"∞":$})</option>`}).join("")}
            </select>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[1,3,5,10].map(C=>`<button type="button" data-stand-qty-cap="${C}" aria-pressed="${je===C}" class="brass-btn ${je===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">×${C}</button>`).join("")}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[["bargain","Giá hời (nhanh)"],["fair","Chuẩn (+15%)"],["premium","Cao (+35%)"]].map(([C,u])=>`<button type="button" data-stand-tier="${C}" data-active="${e.selectedStandPriceTier===C}" aria-pressed="${e.selectedStandPriceTier===C}" class="brass-btn ${e.selectedStandPriceTier===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">${u}</button>`).join("")}
            </div>
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:6px;">
            Lô bày: <strong>${p} × ${g(x.name)}</strong> → <strong>+${T*p} Sickle</strong>${k>0?` · 📰 Đăng báo tiếp sau ${pe(k)}`:" · 📰 Sẵn sàng Đăng báo ×3 miễn phí"}
          </div>
        </div>

        <div class="market-deal-grid" style="margin-top:8px;">
          ${B.slots.map(C=>{if(!C.itemId){const O=n.sandboxMode||m>=1;return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · Trống</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin:4px 0;">Sẵn sàng bày ${p} ${g(x.name)}</div>
                    <button type="button" data-stand-list="${C.slotIndex}" ${O?"":"disabled"} class="brass-btn ${O?"gold-cta":""}" style="width:100%;">
                      🧺 Bày bán (+${T*p} Sickle)
                    </button>
                  </div>
                `}const u=ce(C.itemId),$=C.qty*C.unitPrice;if(C.soldAt)return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">${C.buyerEmoji??"🍺"} ${g(C.buyerName??"Khách lữ hành")} đã mua!</div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${u.iconSrc}" alt="${g(u.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">${C.qty} × ${g(u.name)}</div>
                    </div>
                    <button type="button" data-stand-claim="${C.slotIndex}" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">
                      🪙 Thu +${$} Sickle
                    </button>
                  </div>
                `;const V=Ga(C.unitPrice,u.sellValue,!!C.advertised),I=Math.max(1,Math.ceil((C.listedAt+V-a)/1e3)),L=!C.advertised&&(n.sandboxMode||k<=0);return`
                <div class="market-deal-card">
                  <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · ${C.advertised?"📰 Đang lên báo ×3":"Đang rao"}</div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    <img src="${u.iconSrc}" alt="${g(u.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div>
                      <div style="font-size:13px;font-weight:700;">${C.qty} × ${g(u.name)}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">Giá ${$} Sickle · khách ghé ~${pe(I)}</div>
                    </div>
                  </div>
                  ${C.advertised?'<div style="font-size:12px;font-weight:700;color:#15803d;">✓ Đã đăng lên Nhật Báo (tốc độ ×3)</div>':`<button type="button" data-stand-advertise="${C.slotIndex}" ${L?"":"disabled"} class="brass-btn ${L?"gold-cta":""}" style="width:100%;font-size:12px;padding:5px 8px;">
                          ${k>0&&!n.sandboxMode?`📰 Chờ ${pe(k)}`:"📰 Đăng báo (×3 tốc độ)"}
                        </button>`}
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">🦉 Khách Dạo Cổng</h3>
          <span class="hs-glance-chip is-gold" title="Khách ghé cổng trả giá cao hơn giá gốc từ 18% đến 32%">🪙 +18%~+32%</span>
        </div>
        <div class="market-deal-grid">
          ${q.map(C=>{if(C.arrivesAt&&C.arrivesAt>a){const I=Math.max(1,Math.ceil((C.arrivesAt-a)/1e3));return`
                  <div class="market-deal-card" style="opacity:0.78;">
                    <div class="hs-card-title">🦉 Đang đón vị khách mới...</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;">Sẽ ghé cổng Hang Sóc sau ${re(I)}</div>
                  </div>
                `}const u=ce(C.itemId),$=e.sim.getFarmItemCount(C.itemId),V=n.sandboxMode||$>=C.qty;return`
                <div class="market-deal-card">
                  <div class="hs-card-title">${C.visitorEmoji} ${g(C.visitorName)}</div>
                  <div style="font-size:12px;color:var(--ink-soft);margin:2px 0 6px;">"${g(C.quoteVi)}"</div>
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${u.iconSrc}" alt="${g(u.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div style="font-size:13px;font-weight:700;">
                      Mua ${C.qty} ${g(u.name)} <span style="opacity:0.8;">(Kho: ${n.sandboxMode?"∞":$})</span>
                    </div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" data-visitor-accept="${g(C.id)}" ${V?"":"disabled"} class="owl-green-send-btn" style="flex:1;padding:6px 8px;font-size:12px;${V?"":"opacity:0.55;"}">
                      ✓ Bán +🪙${C.offerSickle} · +⭐${C.offerXp}
                    </button>
                    <button type="button" data-visitor-dismiss="${g(C.id)}" class="brass-btn" style="padding:6px 10px;font-size:12px;" title="Hẹn dịp khác (đổi khách mới sau 90 giây)">
                      ✕
                    </button>
                  </div>
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">📰 Nhật Báo Tiên Tri — Số #${N.editionId} (đổi sau ${pe(z)})</h3>
          <button id="btnNewspaperRefreshEarly" type="button" class="brass-btn" style="padding:4px 10px;font-size:12px;" title="Gọi Cú giao số báo mới sớm (1 Cát)">
            ⏳ Số mới (1 Cát)
          </button>
        </div>
        <div class="market-deal-grid">
          ${N.ads.map(C=>{const u=C.kind==="farm_item"&&C.itemId?`${C.qty} × ${ce(C.itemId).name}`:C.kind==="muggle_plug"?`${C.qty} × 🔌 Bộ Phích Cắm Muggle`:C.kind==="compost"?`${C.qty} × 🌿 Phân Ủ Thảo Dược`:`${C.qty} × 🧪 Bình Sương Mai`,$=C.kind==="farm_item"&&C.itemId?`<img src="${ce(C.itemId).iconSrc}" alt="${g(u)}" style="width:32px;height:32px;object-fit:contain;" />`:`<span style="font-size:24px;line-height:1;">${C.kind==="muggle_plug"?"🔌":C.kind==="compost"?"🌿":"🧪"}</span>`,V=!C.sold&&(n.sandboxMode||n.galleons>=C.priceSickle);return`
                <div class="market-deal-card ${C.sold?"claimed":""}" style="${C.isRareDeal?"border-color:#d97706;":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <div class="hs-card-title">${C.sellerEmoji} ${g(C.sellerName)}</div>
                    ${C.isRareDeal?'<span class="owl-spotlight-tag">✨ Hàng hiếm</span>':""}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    ${$}
                    <div style="font-size:13px;font-weight:700;">${g(u)}</div>
                  </div>
                  <button type="button" data-newspaper-buy="${g(C.id)}" ${V?"":"disabled"} class="brass-btn ${V?"gold-cta":""}" style="width:100%;padding:5px 8px;font-size:12px;">
                    ${C.sold?"✓ Đã mua":`🪙 Mua (${C.priceSickle} Sickle)`}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="market"){const S=ce(y.spotlightCropId),E=ce(y.spotlightGoodId),x=e.sim.getFarmItemCount(y.spotlightCropId),m=e.sim.getFarmItemCount(y.spotlightGoodId),T=Math.max(16,Math.round(S.sellValue*2*1.6)+12),p=Math.max(16,Math.round(E.sellValue*1*1.6)+12),k=l>0&&(n.sandboxMode||x>=2),q=l>0&&(n.sandboxMode||m>=1),N=Math.max(0,1-y.rerollsUsed),z=e.sim.ensureCountyFair(a),C=ms(e,a);h=`
        ${`
        <div class="hs-market-fair-hub-banner" data-market-fair-hub-banner="1">
          <div class="hs-market-fair-hub-copy">
            <div class="hs-market-fair-hub-title" title="Hội Chợ Mùa Gặt &amp; Bảng Đa Nhiệm đã quy tụ về Lễ Hội">
              ${Y("prop_ribbon_unveil")} Hội Chợ &amp; Đa Nhiệm
            </div>
            <div class="hs-market-fair-hub-meta">
              <span class="hs-stat-pill">🎀 ${z.dailyRibbons}/300</span>
              <span class="hs-stat-pill">📅 ${z.calendarStamps}/7 ngày</span>
              ${C>0?`<span class="hs-stat-pill is-active">🎁 ${C} sẵn</span>`:""}
            </div>
          </div>
          <button
            id="btnOpenCountyFairFromMarket"
            type="button"
            class="brass-btn gold-cta hs-market-fair-hub-btn"
            data-open-feast-tab="fair"
          >
            Mở Hội Chợ →
          </button>
        </div>
      `}

        <div class="market-spotlight-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <div>
              <div class="hs-card-title">Sạp Tiêu Điểm (${l}/3 lô hôm nay)</div>
              <div class="hs-stat-pills">
                <span class="hs-stat-pill" title="Thu mua giá cao cộng thêm 60% Sickle mỗi lô sỉ">🪙 +60% Sickle</span>
                <span class="hs-stat-pill" title="Tặng thêm 1 Phân Ủ Thảo Dược mỗi lô">🌿 +1</span>
                <span class="hs-stat-pill" title="Tặng 12 điểm Đại Tiệc Mùa Gặt mỗi lô">🍁 +12</span>
                <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 Kho: ×${n.sandboxMode?"∞":R}</span>
                <span class="hs-stat-pill is-active" title="Đơn Hàng Cú có món Tiêu Điểm hôm nay thưởng thêm 1 Phân Ủ, 8 XP và 6 điểm Đại Tiệc">🦉 +1🌿 · +8⭐</span>
              </div>
            </div>
          </div>

          <div class="market-deal-grid">
            <div class="market-deal-card">
              <div style="display:flex;align-items:center;gap:8px;">
                <img src="${S.iconSrc}" alt="${g(S.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">2 × ${g(S.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":x}/2</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${k?"gold-cta":""}" data-sell-spotlight="crop" title="Bán 2 nông sản Tiêu Điểm lấy ${T} Sickle và 1 Phân Ủ" ${k?"":"disabled"} style="width:100%;">
                🪙 +${T} · +1 🌿
              </button>
            </div>

            <div class="market-deal-card">
              <div style="display:flex;align-items:center;gap:8px;">
                <img src="${E.iconSrc}" alt="${g(E.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">1 × ${g(E.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":m}/1</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${q?"gold-cta":""}" data-sell-spotlight="good" title="Bán 1 đặc sản Tiêu Điểm lấy ${p} Sickle và 1 Phân Ủ" ${q?"":"disabled"} style="width:100%;">
                🪙 +${p} · +1 🌿
              </button>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:10px 0 8px;">
          <h3 class="hs-section-title" style="margin:0;">3 Thương Vụ Thương Lái Hogsmeade</h3>
          <button id="btnRerollMarketFair" type="button" class="brass-btn" ${N<=0&&!n.sandboxMode?"disabled":""}>
            🔄 Đổi Sạp (${n.sandboxMode?"∞":`${N}/1`})
          </button>
        </div>

        <div class="market-deal-grid">
          ${y.deals.map($=>{const V=ce($.inputItemId),I=e.sim.getFarmItemCount($.inputItemId),L=!$.claimed&&(n.sandboxMode||I>=$.inputQty),O=[{label:`🪙 +${$.rewardSickle}`,tip:`Thưởng ${$.rewardSickle} Sickle`},{label:`⭐ +${$.rewardXp}`,tip:`Thưởng ${$.rewardXp} XP`}];if($.rewardCompost&&O.push({label:`🌿 +${$.rewardCompost}`,tip:`Thưởng ${$.rewardCompost} Phân Ủ Thảo Dược`}),$.rewardSeedCropId&&$.rewardSeedQty){const F=Te[$.rewardSeedCropId];O.push({label:`🌱 +${$.rewardSeedQty} ${g(F.name)}`,tip:`Tặng ${$.rewardSeedQty} hạt ${g(F.name)}`})}return $.rewardMorningDew&&O.push({label:`💧 +${$.rewardMorningDew}`,tip:`Thưởng ${$.rewardMorningDew} Bình Sương Mai`}),$.rewardMugglePlug&&O.push({label:`🔌 +${$.rewardMugglePlug}`,tip:`Thưởng ${$.rewardMugglePlug} Phích Cắm`}),$.rewardTimeSand&&O.push({label:`⏳ +${$.rewardTimeSand}`,tip:`Thưởng ${$.rewardTimeSand} Cát Xoay Thời Gian`}),`
                <div class="market-deal-card ${$.claimed?"claimed":""}">
                  <div>
                    <div class="hs-card-title" style="margin-bottom:6px;">${$.merchantEmoji} ${g($.merchantName)}</div>
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                      <img src="${V.iconSrc}" alt="${g(V.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">
                        ${g(V.name)} (${n.sandboxMode?"∞":I}/${$.inputQty})
                      </div>
                    </div>
                    <div class="hs-stat-pills">
                      ${O.map(F=>`<span class="hs-stat-pill" title="${F.tip}">${F.label}</span>`).join("")}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="brass-btn ${L?"gold-cta":""}"
                    data-claim-market-deal="${g($.id)}"
                    title="${$.claimed?"Đã giao dịch thương vụ này hôm nay":`Đổi ${$.inputQty} ${g(V.name)} lấy thương vụ`}"
                    ${$.claimed||!L?"disabled":""}
                    style="width:100%;"
                  >
                    ${$.claimed?"✓ Đã chốt":"🪙 Chốt đơn"}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="brew"){const S=Math.max(0,Math.ceil((2e4-(a-(n.supply.lastHerbPlotHarvestAt||0)))/1e3)),E=Math.max(0,Math.ceil(((n.supply.butterbeerBoostEndsAt||0)-a)/1e3)),x=Math.max(0,Math.ceil(((n.supply.felixBoostEndsAt||0)-a)/1e3)),m=n.supply.activeBrew,T=m?At.find($=>$.id===m.goodId):void 0,p=m?Math.max(0,Math.ceil((m.endsAt-a)/1e3)):0,k=Math.max(0,n.supply.brewCompletedCount??0),q=k+1,N=n.buildings.some($=>ie($.itemId)?.isWorkshopBrewery&&a>=$.constructEndsAt),z=e.sim.activeSynergies.activeIds.has("combo_herb_brewery"),C=k===0?"Mẻ #1 (1h)":k===1?"Mẻ #2 (2h)":k===2?"Mẻ #3 (4h)":`Mẻ #${q} (6h)`,u=["mandrake_leaf","sweet_pumpkin","starlight_dust","magic_cacao"];h=`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div class="hs-card-title">🌿 Luống Thảo Dược</div>
          <button id="btnWsQuickHerb" type="button" class="brass-btn ${S===0||n.sandboxMode?"gold-cta":""}">
            ${S>0&&!n.sandboxMode?`🌱 (${pe(S)})`:"🌿 Hái Thảo Dược"}
          </button>
        </div>

        <div class="quest-card-mini" title="Thời gian nấu tăng theo chu kỳ 1h → 2h → 4h → 6h; dựng Xưởng giảm 45%, kích Combo giảm thêm 22%">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-size:13px;font-weight:700;color:var(--brand-strong);">🔥 Nhiệt Vạc · ${C}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip">⏱️ 1→2→4→6h</span>
              <span class="hs-glance-chip ${N?"is-ok":""}">${N?"✓":"🏗️"} −45% Xưởng</span>
              ${z?'<span class="hs-glance-chip is-ok">✓ −22% Combo</span>':""}
            </div>
          </div>
        </div>

        <div class="ingredient-bar">
          ${u.map($=>{const V=Xt[$],I=n.supply.ingredients[$]??0;return`
                <div class="ingredient-pill">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
                    <span>${V.emoji} ${V.name}</span>
                    <span style="color:#b45309;">×${n.sandboxMode?"∞":I}</span>
                  </div>
                </div>
              `}).join("")}
        </div>

        ${E>0||x>0?`
              <div data-ws-buff-banner="1" class="quest-card-mini" style="font-size:12px;font-weight:700;color:#15803d;">
                ✨ ${E>0?`🍻 +85% Sickle (${re(E)}) `:""}${x>0?`• 🧪 +35% XP (${re(x)})`:""}
              </div>
            `:""}

        ${m&&T?`
              <div class="quest-card-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div data-ws-brew-left="1" style="font-size:13px;font-weight:700;color:#6b21a8;">
                    🔥 ${T.emoji} ${g(T.name)} (${re(p)})
                  </div>
                  <button id="btnWsSpeedBrew" type="button" class="brass-btn gold-cta" style="padding:4px 10px;">
                    ⏳ 1 Cát
                  </button>
                </div>
              </div>
            `:""}

        <div class="grid-2col">
          ${At.map($=>{const V=n.supply.goods[$.id]??0,I=e.sim.getBrewDurationSec($),L=pe(I),O=Object.entries($.inputs).map(([F,G])=>{const U=Xt[F],w=n.supply.ingredients[F]??0;return`<span style="color:${n.sandboxMode||w>=(G??0)?"#15803d":"#dc2626"};font-weight:700;">${U.emoji} ${w}/${G}</span>`}).join(" • ");return`
              <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:7px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="hs-card-title">${$.emoji} ${$.name}</span>
                    <span style="font-size:12px;font-weight:700;color:#7c2d12;">×${n.sandboxMode?"∞":V}</span>
                  </div>
                  <div style="font-size:12px;margin:4px 0;">${O}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" data-brew-good="${$.id}" class="brass-btn gold-cta" style="flex:1;">
                    🔥 Nấu (${L})
                  </button>
                  <button type="button" data-use-good="${$.id}" class="brass-btn" style="flex:1;">
                    ${$.directUseLabel}
                  </button>
                </div>
              </div>
            `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="cargo"){const S=Math.max(1,Math.round((240+n.level*40)/5)),E=Math.round(160+n.level*25),x=n.supply.cargoCrates.some(p=>!!(p.helpRequestedAt||p.helpedByNeighborName)),{earlyBirdBannerHtml:m,forecastSectionHtml:T}=Jn(e,a);h=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="hs-card-title">
              🚂 Tàu #${n.supply.cargoTrainIndex}
            </div>
            <div class="hs-glance-strip" title="Thưởng hoàn tất cả 3 kiện hàng chuyến tàu hiện tại">
              <span class="hs-glance-chip is-gold">🪙 +${S.toLocaleString("vi-VN")}</span>
              <span class="hs-glance-chip">⭐ +${E}</span>
              <span class="hs-glance-chip is-gold">⏳ +2</span>
            </div>
          </div>
          ${m}
        </div>

        <div class="crate-grid">
          ${n.supply.cargoCrates.map((p,k)=>{const q=e.sim.getCargoCrateStockInfo(p),N=ce(q.barnItemId),z=At.find(C=>C.id===p.goodId);return`
                <div class="crate-card ${p.fulfilled?"done":""}">
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#92400e;">
                      <span>#${k+1}</span>
                      <span>${p.fulfilled?"✓":`${n.sandboxMode?"∞":q.haveBarn}/${p.qtyRequired}`}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${N.iconSrc}" alt="${g(N.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div>
                        <div class="hs-card-title">${g(N.name)} ×${p.qtyRequired}</div>
                        ${q.allowBrewEquiv&&z&&q.haveBrew>0?`<div style="font-size:11px;opacity:0.8;">+ ${q.haveBrew} mẻ ${g(z.name)} (Vạc Phép)</div>`:""}
                      </div>
                    </div>
                    <div style="font-size:12px;font-weight:700;color:#15803d;">
                      +${p.rewardSickle} Sickle · +${p.rewardXp} ⭐ · +${p.rewardTimeSand} ⏳
                    </div>
                  </div>
                  ${p.fulfilled?`<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;padding:6px 0;">${p.helpedByNeighborName?`✓ ${g(p.helpedByNeighborEmoji??"🤝")} ${g(p.helpedByNeighborName)} đóng hộ`:"✓ Đã chất"}</div>`:q.canFulfill?`<button type="button" data-fulfill-crate="${g(p.id)}" class="brass-btn gold-cta" style="width:100%;">📦 Chất hàng</button>`:`<div style="display:flex;flex-direction:column;gap:6px;">
                            <button type="button" data-jump-cargo-item="${g(q.barnItemId)}" class="brass-btn gold-cta" style="width:100%;">→ Tìm / Sản xuất</button>
                            ${p.helpRequestedAt?'<div style="font-size:12px;font-weight:700;color:var(--brand-strong);text-align:center;padding:4px 0;">🦉 Đang gọi...</div>':`<button type="button" data-help-cargo-crate="${g(p.id)}" class="brass-btn" style="width:100%;" title="Nhờ hàng xóm đóng hộ kiện hàng này (tối đa 1 kiện mỗi chuyến tàu)" ${x?"disabled":""}>🦉 Nhờ đóng hộ (1/tàu)</button>`}
                            ${q.allowBrewEquiv?'<button type="button" data-goto-brew="1" class="brass-btn" style="width:100%;">🧪 Nấu ở Vạc Phép</button>':""}
                          </div>`}
                </div>
              `}).join("")}
        </div>

        ${T}
      `}else h=`
        <div class="grid-2col">
          ${Da.map(S=>{const E=e.sim.activeSynergies.activeIds.has(S.id),x=S.requiredItems.map(m=>ie(m)?.name??m).join(" + ");return`
              <div class="quest-card-mini" style="border-color:${E?"#d97706":"rgba(176, 125, 67, 0.45)"};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="hs-card-title">${S.emoji} ${g(S.name)}</span>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;color:${E?"#15803d":"#78350f"};">
                    ${E?"✓":`≤${S.maxRadius} ô`}
                  </span>
                </div>
                <div style="font-size:12px;font-weight:700;color:#92400e;margin:4px 0;">${x}</div>
                <div style="font-size:12px;font-weight:700;color:#15803d;">
                  +${S.goldBonusPct}% Sickle · +${S.xpBonusPct}% XP
                </div>
              </div>
            `}).join("")}
        </div>
      `;t.innerHTML=H+h,t.dataset.activeWsTab=e.activeWorkshopTab,Ke(t,s,!!(i&&i!==e.activeWorkshopTab)),t.dataset.cargoSig=n.supply.cargoCrates.map(S=>`${S.id}:${S.fulfilled?1:0}:${S.helpRequestedAt?1:0}:${S.helpedByNeighborName??""}`).join("|")}const Is="/trang-trai-hang-soc/sprites/",bt=new WeakMap;function ue(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ta(e){switch(e){case"harvest_crop":return"🌾";case"owl_order":return"🦉";case"workshop_batch":return"🥧";case"visitor_sale":return"🪙";case"cargo_crate":return"📦";case"pasture_harvest":return"🐾";case"minigame_win":return"🏆";case"molly_supply":return"🧺"}}function ri(e){switch(e){case"harvest_crop":return{ctaLabel:"→ Ra ruộng",hintVi:"Gợi ý: Thu hoạch các thửa ruộng chín ngoài thung lũng để cộng tiến độ ngay."};case"owl_order":return{ctaLabel:"→ Mở Đơn Cú",hintVi:"Gợi ý: Chuyển sang tab Đơn Cú ngay bên trên để gửi đơn giao hàng."};case"workshop_batch":return{ctaLabel:"→ Ra xưởng",hintVi:"Gợi ý: Thu hoạch mẻ bánh hoặc đặc sản đã chín tại các xưởng chế biến."};case"visitor_sale":return{ctaLabel:"→ Đón khách",hintVi:"Gợi ý: Chạm Khách Ghé Cổng đứng gần Quầy Ven Đường để bán nhanh."};case"cargo_crate":return{ctaLabel:"→ Mở Tàu Hàng",hintVi:"Gợi ý: Mở kho Tàu Tốc Hành để đóng kiện tiếp tế nhận điểm."};case"pasture_harvest":return{ctaLabel:"→ Ra đồng cỏ",hintVi:"Gợi ý: Thu hoạch trứng, sữa, lông tại Đồng Cỏ Thú ngoài trang trại."};case"minigame_win":return{ctaLabel:"→ Chơi Mini Game",hintVi:"Gợi ý: Thắng bất kỳ màn Bùa Gặt hoặc Đại Sảnh Khảo Thí để ghi tiến độ."};case"molly_supply":return{ctaLabel:"→ Vào ván dùng Gói",hintVi:"Gợi ý: Dùng Gói Tiếp Tế Bà Molly trong lúc chơi Mini Game."}}}function li(e){return!!(e.completedAt||e.objectives.length>0&&e.objectives.every(t=>t.progress>=t.target))}function ci(e){const t=[];return e.rewardSickle>0&&t.push(`<span class="hs-derby-rew-chip is-sickle">🪙 +${e.rewardSickle.toLocaleString("vi-VN")}</span>`),e.rewardPlug&&e.rewardPlug>0&&t.push(`<span class="hs-derby-rew-chip">🔌 +${e.rewardPlug}</span>`),e.rewardCompost&&e.rewardCompost>0&&t.push(`<span class="hs-derby-rew-chip">🌿 +${e.rewardCompost}</span>`),e.rewardDew&&e.rewardDew>0&&t.push(`<span class="hs-derby-rew-chip">🧪 +${e.rewardDew} Sương</span>`),e.rewardSand&&e.rewardSand>0&&t.push(`<span class="hs-derby-rew-chip">⏳ +${e.rewardSand}</span>`),e.rewardTalisman&&e.rewardTalisman>0&&t.push(`<span class="hs-derby-rew-chip is-fire">🔥 +${e.rewardTalisman} Bùa</span>`),e.rewardStars&&e.rewardStars>0&&t.push(`<span class="hs-derby-rew-chip is-star">🌟 +${e.rewardStars}</span>`),t.join("")}function di(e,t,i){const s=new Set(t),n=Ge[Ge.length-1]?.pointsRequired??2e3,a=Math.min(100,Math.round(e/Math.max(1,n)*100)),c=Ge.filter(y=>s.has(y.tier)).length,o=Ge.filter(y=>!s.has(y.tier)&&(i||e>=y.pointsRequired)).length,r=Ge.map(y=>{const R=s.has(y.tier),l=i||e>=y.pointsRequired,v=R?"is-claimed":l?"is-ready":"is-locked",b=y.pointsRequired>=1e3?`${(y.pointsRequired/1e3).toFixed(1).replace(/\.0$/,"")}k`:String(y.pointsRequired);return`
      <div class="hs-derby-track-node ${v}">
        <span class="hs-derby-track-dot" aria-hidden="true">${R?"✓":y.tier}</span>
        <span class="hs-derby-track-pts">${b}</span>
      </div>
    `}).join(""),d=Ge.map(y=>{const R=s.has(y.tier),l=i||e>=y.pointsRequired,v=!R&&l,b=R?"is-claimed":v?"is-ready":"is-locked",M=y.tier===5?" is-grand":"",B=Math.max(0,y.pointsRequired-e),P=R?'<span class="hs-derby-ms-status is-claimed">✓ Đã nhận</span>':v?`<button type="button" class="hs-derby-btn hs-derby-btn-green hs-derby-ms-claim" data-derby-claim-milestone="${y.tier}">🎁 Nhận</button>`:`<span class="hs-derby-ms-status is-locked">🔒 Còn ${B.toLocaleString("vi-VN")} đ</span>`;return`
      <article class="hs-derby-ms-card ${b}${M}">
        <div class="hs-derby-ms-top">
          <div class="hs-derby-ms-head">
            <span class="hs-derby-ms-tier">Mốc ${y.tier}</span>
            <strong class="hs-derby-ms-title">${ue(y.labelVi)}</strong>
          </div>
          <span class="hs-derby-ms-pts">🏆 ${y.pointsRequired.toLocaleString("vi-VN")} đ</span>
        </div>
        <div class="hs-derby-ms-body">
          <div class="hs-derby-ms-rewards">${ci(y)}</div>
          <div class="hs-derby-ms-cta">${P}</div>
        </div>
      </article>
    `}).join("");return`
    <section class="hs-derby-section hs-derby-milestones" aria-label="5 Rương Mốc Derby">
      <div class="hs-derby-sec-head">
        <h3 class="hs-derby-sec-title">🎁 5 Rương Mốc Derby</h3>
        ${o>0?`<span class="hs-derby-sec-pill is-ready">🎁 ${o} rương chờ mở</span>`:`<span class="hs-derby-sec-pill">${c}/${Ge.length} đã nhận</span>`}
      </div>
      <div class="hs-derby-track-wrap">
        <div class="hs-derby-track-bar" role="progressbar" aria-label="Tiến độ Rương Mốc Derby" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Math.min(e,n)}">
          <div class="hs-derby-track-fill" style="width:${a}%"></div>
        </div>
        <div class="hs-derby-track-nodes">${r}</div>
      </div>
      <div class="hs-derby-ms-grid">${d}</div>
    </section>
  `}function pi(e,t,i,s,n){if(!e){const y=i>=s,R=y?n?`Bạn đã hoàn thành toàn bộ ${s}/${s} nhiệm vụ Derby tuần này — thành tích tuyệt vời cho Nhà!`:`Bạn đã hoàn thành đủ ${Yt}/${Yt} nhiệm vụ tuần này! Có thể mở thêm nhiệm vụ #8 bằng ${js} ⏳ Cát ở đầu trang.`:"Chọn 1 nhiệm vụ từ bảng 8 việc bên dưới để bắt đầu ghi điểm Derby cho Nhà!";return`
      <section class="hs-derby-section hs-derby-active-sec" aria-label="Nhiệm Vụ Đang Làm">
        <div class="hs-derby-sec-head">
          <h3 class="hs-derby-sec-title">⭐ Nhiệm Vụ Đang Làm</h3>
          <span class="hs-derby-sec-pill">${y?"✓ Đủ định mức":"Trống"}</span>
        </div>
        <div class="hs-derby-active-empty${y?" is-capped":""}">
          <span class="hs-derby-empty-ico" aria-hidden="true">${y?"🏆":"🌾"}</span>
          <p class="hs-derby-empty-text">${ue(R)}</p>
        </div>
      </section>
    `}const a=li(e),c=Math.max(0,Math.ceil((e.expiresAt-t)/1e3)),o=e.objectives.find(y=>y.progress<y.target)??e.objectives[0],r=o?ri(o.eventKind):null,d=e.objectives.map(y=>{const R=y.progress>=y.target,l=Math.min(100,Math.round(y.progress/Math.max(1,y.target)*100)),v=ta(y.eventKind);return`
        <div class="hs-derby-obj-row${R?" is-done":""}">
          <div class="hs-derby-obj-top">
            <span class="hs-derby-obj-label">${v} ${ue(y.labelVi)}</span>
            <span class="hs-derby-obj-count">${R?"✓ ":""}${Math.min(y.progress,y.target)}/${y.target}</span>
          </div>
          <div class="hs-derby-obj-bar" aria-hidden="true">
            <div class="hs-derby-obj-fill${R?" is-done":""}" style="width:${l}%"></div>
          </div>
        </div>
      `}).join(""),f=a?`
      <div class="hs-derby-active-actions is-ready">
        <button type="button" id="btnDerbyCompleteActive" class="hs-derby-btn hs-derby-btn-green hs-derby-submit-cta">
          🏆 Nộp +${e.points.toLocaleString("vi-VN")} đ Derby
        </button>
      </div>
    `:`
      ${r?`<div class="hs-derby-jump-hint">${ue(r.hintVi)}</div>`:""}
      <div class="hs-derby-active-actions">
        ${o&&r?`<button type="button" class="hs-derby-btn hs-derby-btn-gold" data-derby-jump="${ue(o.eventKind)}">${ue(r.ctaLabel)}</button>`:""}
        <button type="button" id="btnDerbyAbandonActive" class="hs-derby-btn hs-derby-btn-danger">
          ✕ Hủy nhiệm vụ
        </button>
      </div>
    `;return`
    <section class="hs-derby-section hs-derby-active-sec" aria-label="Nhiệm Vụ Đang Làm">
      <div class="hs-derby-sec-head">
        <h3 class="hs-derby-sec-title">⭐ Nhiệm Vụ Đang Làm</h3>
        <span class="hs-derby-sec-pill${a?" is-ready":""}">
          ${a?"✓ Sẵn sàng nộp":`⏳ <span data-derby-countdown-end="${e.expiresAt}">${re(c)}</span>`}
        </span>
      </div>
      <div class="hs-derby-active-card${a?" is-ready":""}${e.isHybridCombo?" is-hybrid":""}">
        <div class="hs-derby-active-head">
          <div class="hs-derby-active-title-wrap">
            <strong class="hs-derby-active-title">${ue(e.emoji)} ${ue(e.titleVi)}</strong>
            ${e.isHybridCombo?'<span class="hs-derby-hybrid-pill">🔥 Giao Thoa (Nông Trại + Mini Game)</span>':""}
          </div>
          <span class="hs-derby-pts-pill">🏆 +${e.points} đ</span>
        </div>
        <div class="hs-derby-obj-list">${d}</div>
        ${f}
      </div>
    </section>
  `}function gi(e,t,i,s){if(!!(e.trashedUntilAt&&e.trashedUntilAt>t)){const r=Math.max(1,Math.ceil((e.trashedUntilAt-t)/1e3));return`
      <article class="hs-derby-task-card is-trashed" data-derby-slot="${e.slotIndex}">
        <div class="hs-derby-card-top">
          <span class="hs-derby-slot-tag">Ô #${e.slotIndex+1}</span>
          <span class="hs-derby-dur-pill">⏳ <span data-derby-countdown-end="${e.trashedUntilAt}" data-derby-countdown-trash="1">${re(r)}</span></span>
        </div>
        <div class="hs-derby-trashed-body">
          <strong class="hs-derby-trashed-title">Đang gọi nhiệm vụ mới…</strong>
          <p class="hs-derby-trashed-sub">Tự động hồi miễn phí sau thời gian chờ 15 phút.</p>
        </div>
        <div class="hs-derby-card-actions is-single">
          <button type="button" class="hs-derby-btn hs-derby-btn-gold" data-derby-restore="${ue(e.id)}">
            ⏳ Gọi việc mới (${en} Cát)
          </button>
        </div>
      </article>
    `}const a=i||s,c=i?"Hãy hoàn thành hoặc hủy nhiệm vụ đang làm trước":s?"Bạn đã hoàn thành hết định mức nhiệm vụ tuần này":`Nhận nhiệm vụ ${e.titleVi}`,o=e.objectives.map(r=>`
        <li class="hs-derby-card-obj">
          <span class="hs-derby-card-obj-name">${ta(r.eventKind)} ${ue(r.labelVi)}</span>
          <strong class="hs-derby-card-obj-qty">×${r.target}</strong>
        </li>
      `).join("");return`
    <article class="hs-derby-task-card${e.isHybridCombo?" is-hybrid":""}" data-derby-slot="${e.slotIndex}">
      <div class="hs-derby-card-top">
        <div class="hs-derby-card-badges">
          ${e.isHybridCombo?'<span class="hs-derby-hybrid-pill">🔥 Liên Môn · Điểm cao</span>':`<span class="hs-derby-slot-tag">Ô #${e.slotIndex+1}</span>`}
        </div>
        <div class="hs-derby-card-metrics">
          <span class="hs-derby-pts-pill">🏆 +${e.points} đ</span>
          <span class="hs-derby-dur-pill">⏳ ${pe(e.durationSec)}</span>
        </div>
      </div>
      <div class="hs-derby-card-title">${ue(e.emoji)} ${ue(e.titleVi)}</div>
      <ul class="hs-derby-card-objs">${o}</ul>
      <div class="hs-derby-card-actions">
        <button
          type="button"
          class="hs-derby-btn ${a?"hs-derby-btn-muted":"hs-derby-btn-gold"}"
          data-derby-accept="${ue(e.id)}"
          ${a?"disabled":""}
          title="${ue(c)}"
        >
          ✓ Nhận việc
        </button>
        <button
          type="button"
          class="hs-derby-btn hs-derby-btn-trash"
          data-derby-trash="${ue(e.id)}"
          title="Xé nhiệm vụ miễn phí — việc mới hồi sau 15 phút"
        >
          🧹 Xé (15p)
        </button>
      </div>
    </article>
  `}function mi(e,t=Date.now()){const i=Ua(e.sim,t),s=za(e.sim,t),n=e.sim.getFarmScoreSummary(t),a=e.sim.getPlayerHouse(),o=St()?.house===null,r=o?`${Is}ui_trophy_cup.webp`:`${Is}crest-${a.toLowerCase()}.webp`,d=Math.min(100,Math.round(s.points/Math.max(1,ja)*100)),f=s.tasksCompleted>=Yt&&!s.bonusSlotUnlocked,y=!!i.activeTask,R=s.tasksCompleted>=s.maxTasks,l=!!e.sim.state.sandboxMode,v=i.boardTasks.map(b=>gi(b,t,y,R)).join("");return`
    <div class="hs-derby-panel" data-derby-week="${ue(s.weekKey)}">
      <header class="hs-derby-hero" data-house="${o?"":ue(a)}">
        <div class="hs-derby-hero-top">
          <img
            class="hs-derby-crest"
            src="${r}"
            alt="${o?"Cúp Derby":`Huy hiệu Nhà ${ue(a)}`}"
            width="44"
            height="44"
          />
          <div class="hs-derby-hero-copy">
            <h2 class="hs-derby-hero-title">🏆 Derby Nông Trại 4 Nhà · Tuần ${ue(s.weekKey)}</h2>
            <div class="hs-derby-hero-note">
              Nộp việc mở 5 Rương Móng Ngựa &amp; thưởng lớn XP cho Môn #7 Nông Trại (Mốc #${n.currentMilestone} · ${n.weeklyMilestonesCleared}/${n.minMilestonesForHouseCup} mốc tuần)
            </div>
          </div>
        </div>

        <div class="hs-derby-hero-stats">
          <div class="hs-derby-stat-box">
            <div class="hs-derby-stat-row">
              <span class="hs-derby-stat-label">Điểm Derby tuần${o?"":` · Nhà ${ue(a)}`}</span>
              <strong class="hs-derby-stat-val">${s.points.toLocaleString("vi-VN")} / ${s.maxPoints.toLocaleString("vi-VN")} đ</strong>
            </div>
            <div class="hs-derby-score-bar" role="progressbar" aria-label="Điểm Derby tuần" aria-valuemin="0" aria-valuemax="${s.maxPoints}" aria-valuenow="${s.points}">
              <div class="hs-derby-score-fill" style="width:${d}%"></div>
            </div>
          </div>
          <div class="hs-derby-quota-pill">
            <span class="hs-derby-quota-k">Nhiệm vụ</span>
            <strong class="hs-derby-quota-v">${s.tasksCompleted}/${s.maxTasks}</strong>
          </div>
        </div>

        ${n.qualifiedForHouseCup?`<div class="hs-derby-qualify-note is-ok">✓ Đã đạt ${n.weeklyMilestonesCleared} mốc Nông Trại tuần (${n.weeklyWeightedScore.toLocaleString("vi-VN")} đ) — đủ điều kiện ghi điểm Nhà &amp; quỹ Liên Minh!</div>`:`<div class="hs-derby-qualify-note">Chơi nông trại hoặc nộp việc Derby để vượt ${n.minMilestonesForHouseCup} Mốc Vụ Mùa/tuần ghi điểm Cúp Nhà (hiện ${n.weeklyMilestonesCleared}/${n.minMilestonesForHouseCup} mốc).</div>`}

        <div class="hs-derby-hero-actions">
          <button type="button" id="btnDerbyOpenFarmLb" class="hs-derby-btn hs-derby-btn-paper">
            🌾 BXH Nông Trại
          </button>
          <button type="button" id="btnDerbyOpenHouseCup" class="hs-derby-btn hs-derby-btn-paper">
            🏆 Bảng Cúp 4 Nhà
          </button>
          ${f?`<button type="button" id="btnDerbyUnlockBonus" class="hs-derby-btn hs-derby-btn-gold">⏳ Mở thêm nhiệm vụ #8 (${js} Cát)</button>`:""}
        </div>
      </header>

      ${di(s.points,i.claimedMilestones,l)}

      ${pi(i.activeTask,t,s.tasksCompleted,s.maxTasks,s.bonusSlotUnlocked)}

      <section class="hs-derby-section hs-derby-board-sec" aria-label="Bảng 8 Nhiệm Vụ Tuần">
        <div class="hs-derby-sec-head">
          <h3 class="hs-derby-sec-title">📰 Bảng 8 Nhiệm Vụ Tuần</h3>
          <span class="hs-derby-sec-pill">🔥 2 việc Liên Môn</span>
        </div>
        <div class="hs-derby-board-grid">
          ${v}
        </div>
      </section>
    </div>
  `}function bi(e,t,i){const s=e.root.querySelector("#questDialog");switch(t){case"owl_order":e.activeQuestTab="orders",i();return;case"cargo_crate":s?.close(),e.openWorkshopDialog("cargo");return;case"minigame_win":case"molly_supply":s?.close(),e.openLastPlayedMinigame();return;case"harvest_crop":s?.close(),e.showToast("🌾 Chạm các thửa ruộng chín ngoài thung lũng để thu hoạch!","🌾");return;case"pasture_harvest":s?.close(),e.showToast("🐾 Chạm Đồng Cỏ Thú đã sẵn sàng trên bản đồ để thu hoạch!","🐾");return;case"workshop_batch":s?.close(),e.showToast("🥧 Chạm các Xưởng Chế Biến trên bản đồ để thu hoạch mẻ bánh!","🥧");return;case"visitor_sale":s?.close(),e.showToast("🪙 Chạm Khách Ghé Cổng gần Quầy Ven Đường để bán hàng!","🪙");return}}function ui(e,t){if(typeof window>"u"||typeof window.setInterval!="function")return;const i=bt.get(e);if(i&&(window.clearInterval(i),bt.delete(e)),!(e.querySelector("[data-derby-countdown-end]")!==null))return;const n=window.setInterval(()=>{const a=e.closest("dialog");if(!e.isConnected||!e.querySelector(".hs-derby-panel")||a&&!a.open){window.clearInterval(n),bt.delete(e);return}const c=Date.now();let o=!1;e.querySelectorAll("[data-derby-countdown-end]").forEach(r=>{const d=Number(r.dataset.derbyCountdownEnd);if(!Number.isFinite(d))return;const f=Math.max(0,Math.ceil((d-c)/1e3));r.textContent=re(f),f<=0&&(o=!0)}),o&&(window.clearInterval(n),bt.delete(e),t())},1e3);bt.set(e,n)}function yi(e,t,i){e.querySelector("#btnDerbyOpenFarmLb")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openLeaderboardDialog("farm","valley")}),e.querySelector("#btnDerbyOpenHouseCup")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openHouseCupIntroDialog()}),e.querySelector("#btnDerbyUnlockBonus")?.addEventListener("click",()=>{const s=Wa(t.sim);s.ok||t.showToast(s.msg,"⏳"),t.refreshHeader(),i()}),e.querySelectorAll("[data-derby-claim-milestone]").forEach(s=>{s.addEventListener("click",()=>{const n=Number(s.dataset.derbyClaimMilestone);if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)return;const a=Ka(t.sim,n);a.ok||t.showToast(a.msg,"🎁"),t.refreshHeader(),i()})}),e.querySelector("#btnDerbyCompleteActive")?.addEventListener("click",()=>{const s=Qa(t.sim);s.ok||t.showToast(s.msg,"🏆"),t.refreshHeader(),i()}),e.querySelector("#btnDerbyAbandonActive")?.addEventListener("click",()=>{const s=Xa(t.sim);s.ok||t.showToast(s.msg,"✕"),i()}),e.querySelectorAll("[data-derby-jump]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyJump;n&&bi(t,n,i)})}),e.querySelectorAll("[data-derby-accept]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyAccept??"";if(!n)return;const a=Ya(t.sim,n);a.ok||t.showToast(a.msg,"🏆"),i()})}),e.querySelectorAll("[data-derby-trash]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyTrash??"";if(!n)return;const a=Za(t.sim,n);a.ok||t.showToast(a.msg,"🧹"),i()})}),e.querySelectorAll("[data-derby-restore]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyRestore??"";if(!n)return;const a=Ja(t.sim,n);a.ok||t.showToast(a.msg,"⏳"),t.refreshHeader(),i()})}),ui(e,i)}function so(e,t){t&&(e.activeFeastTab=t),e.closeHudPopovers(),ss(e);const i=e.root.querySelector("#harvestFeastDialog");i&&!i.open&&i.showModal()}function ao(e){const t=e.sim.getHarvestFeastActivePerks().endlessChestsAvailable,i=ms(e),s=e.sim.getClaimableHarvestFeastCount()+t+i,n=e.root.querySelector("#badgeFeastCount");n&&(s>0?(n.textContent=String(s),n.classList.remove("hidden")):n.classList.add("hidden"));const a=e.root.querySelector("#badgeManageFeastCount");a&&(s>0?(a.textContent=String(s),a.classList.remove("hidden")):a.classList.add("hidden"))}function no(e,t){const i=e.root.querySelector("#ribbonUnveilToastCard");i&&(i.innerHTML=`
      <div class="ribbon-unveil-banner-inner">
        <img src="/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="ribbon-unveil-banner-art" />
        <div class="ribbon-unveil-banner-body">
          <div class="ribbon-unveil-banner-kicker">🎀 ${g(t.speakerEmoji)} ${g(t.speakerName)}</div>
          <div class="ribbon-unveil-banner-title">${g(t.buildingName)}</div>
          <div class="ribbon-unveil-banner-rewards">${t.bonusSickle>0?`+${t.bonusSickle.toLocaleString("vi-VN")} 🪙 • +${t.bonusXp.toLocaleString("vi-VN")} ⭐ • +${t.feastPoints} 🍁`:"Thưởng khánh thành chỉ nhận một lần cho mỗi loại công trình"}</div>
        </div>
      </div>
    `,i.classList.remove("hidden"),e.ribbonBannerTimer&&window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=window.setTimeout(()=>{i.classList.add("hidden"),e.ribbonBannerTimer=0},5200))}const vi={"🔥":"beast_phoenix","🎀":"prop_ribbon_unveil","🎄":"yule_blue_spruce_starlight","💰":"ui_icon_golden_sickle","🐸":"ui_icon_frog_choc","👑":"ui_trophy_cup","🧪":"ui_icon_herb_elixir"};function jt(e){const t=vi[e];return t?Y(t):g(e)}const hi={luna:"crest-ravenclaw",dumbledore:"staff_wizard"};function ss(e){const t=e.root.querySelector("#harvestFeastDialogContent");if(!t)return;const i=t.dataset.activeFeastTab??"",s=pt(t),n=Date.now(),a=e.activeFeastTab==="fair"?"fair":"feast",c=e.sim.ensureHarvestFeast(),o=e.sim.getHarvestFeastActivePerks(),r=new Set(c.claimedTiers),d=et[et.length-1]?.pointsRequired??3e3,f=Math.min(100,Math.round(c.points/Math.max(1,d)*100)),y=e.sim.getClaimableHarvestFeastCount(),R=y+o.endlessChestsAvailable,l=e.sim.ensureCountyFair(n),v=ms(e,n),b=`
      <div class="workshop-tabs hs-feast-tabs" role="tablist" aria-label="Lễ Hội Mùa Gặt &amp; Hội Chợ Đa Nhiệm">
        <button
          type="button"
          role="tab"
          id="feastTabPass"
          data-feast-tab="feast"
          data-active="${a==="feast"}"
          aria-selected="${a==="feast"}"
          class="brass-btn"
        >
          <span class="nb-tab-ico">${Y("res_festival_leaf")}</span>
          <span>Đại Tiệc Mùa Gặt</span>
          <span class="nb-tab-badge">${R>0?`${R} sẵn`:`${c.points}/${d}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="feastTabFair"
          data-feast-tab="fair"
          data-active="${a==="fair"}"
          aria-selected="${a==="fair"}"
          class="brass-btn"
        >
          <span class="nb-tab-ico">${Y("prop_ribbon_unveil")}</span>
          <span>Hội Chợ &amp; Đa Nhiệm</span>
          <span class="nb-tab-badge">${v>0?`${v} sẵn`:`${l.dailyRibbons}/300`}</span>
        </button>
      </div>
    `,M=()=>{t.querySelectorAll("[data-feast-tab]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.feastTab==="fair"?"fair":"feast";e.activeFeastTab!==T&&(e.activeFeastTab=T,ss(e))})})};if(a==="fair"){t.innerHTML=`${b}${Zn(e,n)}`,t.dataset.activeFeastTab="fair",Ke(t,s,!!(i&&i!=="fair")),M(),ei(t,e,()=>ss(e));return}const B=et.every(m=>r.has(m.tier)),P=et.find(m=>c.points<m.pointsRequired),A=P??et.find(m=>!r.has(m.tier)),H=`
      <section class="hs-feast-perks-card" aria-label="Đặc quyền Đại Tiệc Mùa Gặt">
        <div class="hs-feast-perks-head">
          <strong>⭐ 3 Đặc Quyền Mùa Tiệc</strong>
          <span class="hs-glance-chip" title="Mở tự động khi nhận thưởng các bậc 10, 20 và 30">🔓 Bậc 10 · 20 · 30</span>
        </div>
        <div class="hs-feast-perks-grid">
          ${o.perks.map(m=>`
              <div class="hs-feast-perk-pill ${m.active?"is-active":"is-locked"}" title="${g(m.descVi)}">
                <div class="hs-feast-perk-top">
                  <span class="hs-feast-perk-tier">${m.tierRequired===20?Y("molly_apple_bakery"):jt(m.icon)} Bậc ${m.tierRequired}</span>
                  <span class="hs-feast-perk-state">${m.active?"✓ Đang bật":"🔒 Chưa mở"}</span>
                </div>
                <div class="hs-feast-perk-desc">${g(m.descVi)}</div>
              </div>
            `).join("")}
        </div>
      </section>
    `,h=Math.min(100,Math.round(o.endlessPoints/Math.max(1,o.endlessChestCost)*100)),S=o.endlessUnlocked&&(o.endlessChestsAvailable>0||!!e.sim.state.sandboxMode),E=o.endlessUnlocked?`
        <section class="hs-feast-endless-card" aria-label="Rương Mùa Gặt Vô Tận">
          <div class="hs-feast-endless-top">
            <div>
              <div class="hs-feast-endless-title">🎁 Rương Mùa Gặt Vô Tận</div>
              <div class="hs-feast-endless-sub hs-glance-strip" title="Mỗi ${o.endlessChestCost} điểm Đại Tiệc dư mở 1 rương: +65 Sickle, +1 Phân Ủ, +1 Bình Sương Mai, +1 Cát Thời Gian">
                <span class="hs-glance-chip">🍁 ${o.endlessChestCost}/rương</span>
                <span class="hs-glance-chip is-gold">🪙 +65</span>
                <span class="hs-glance-chip">🌿 +1</span>
                <span class="hs-glance-chip">${Y("ui_icon_herb_elixir")} +1</span>
                <span class="hs-glance-chip">⏳ +1</span>
                <span class="hs-glance-chip is-ok">✓ ×${o.endlessChestsClaimed}</span>
              </div>
            </div>
            <button
              id="btnClaimEndlessFeastChest"
              type="button"
              class="brass-btn ${S?"gold-cta":""}"
              ${S?"":"disabled"}
            >
              🎁 Mở Rương${o.endlessChestsAvailable>1?` (×${o.endlessChestsAvailable})`:""}
            </button>
          </div>
          <div class="hs-feast-endless-meter-row">
            <div class="quest-bar" style="flex:1;margin:0;">
              <div class="quest-bar-fill" style="width:${h}%"></div>
            </div>
            <strong class="hs-feast-endless-pts">${o.endlessPoints.toLocaleString("vi-VN")} / ${o.endlessChestCost} 🍁</strong>
          </div>
        </section>
      `:"",x=et.map(m=>{const T=r.has(m.tier),k=c.points>=m.pointsRequired&&!T,q=wn(m),N=m.tier%5===0;return`
        <article class="feast-tier-card ${T?"is-claimed":k?"is-claimable":"is-locked"} ${N?"is-grand":""}">
          <div class="feast-tier-badge">
            <span class="feast-tier-num">#${m.tier}</span>
            <span class="feast-tier-pts">🍁 ${m.pointsRequired.toLocaleString("vi-VN")}</span>
          </div>
          <div class="feast-tier-main">
            <div class="feast-tier-title">
              <span>${jt(m.icon)} ${g(m.titleVi)}</span>
              ${N?'<span class="feast-grand-pill">Mốc lớn</span>':""}
            </div>
            <div class="feast-tier-reward">${g(q)}</div>
          </div>
          <div class="feast-tier-cta">
            ${T?'<span class="feast-claimed-pill">✓</span>':k?`<button type="button" data-claim-feast-tier="${m.tier}" class="brass-btn gold-cta">🎁 Nhận</button>`:`<span class="feast-need-pill">Còn ${(m.pointsRequired-c.points).toLocaleString("vi-VN")} 🍁</span>`}
          </div>
        </article>
      `}).join("");t.innerHTML=`
      ${b}
      <div class="feast-hero-banner">
        <div class="feast-hero-top">
          <div>
            <div class="feast-hero-kicker">🍲 MÙA ${c.seasonCycle}</div>
            <div class="feast-hero-points">🍁 ${c.points.toLocaleString("vi-VN")} / ${d.toLocaleString("vi-VN")}</div>
            <div class="feast-hero-sub hs-glance-strip">
              ${B?'<span class="hs-glance-chip is-ok">🎉 30/30 Bậc</span>':P?`<span class="hs-glance-chip is-gold">🎯 #${P.tier} · 🍁 ${P.pointsRequired.toLocaleString("vi-VN")}</span>`:A?`<span class="hs-glance-chip is-ok">🎁 Sẵn nhận #${A.tier}</span>`:""}
            </div>
          </div>
          <div class="feast-hero-actions">
            ${y>0?`<button id="btnFeastClaimAll" type="button" class="brass-btn gold-cta">🎁 Nhận (${y})</button>`:""}
            ${B?`<button id="btnFeastNextSeason" type="button" class="brass-btn gold-cta">✨ Mùa ${c.seasonCycle+1}</button>`:""}
          </div>
        </div>
        <progress class="ts-build-progress feast-progress-bar" max="100" value="${f}" aria-label="Tiến độ Đại Tiệc Mùa Gặt"></progress>
        <div class="feast-earn-guide hs-glance-strip" aria-label="Điểm Đại Tiệc theo hoạt động">
          <span class="hs-glance-chip" title="Thu hoạch ruộng &amp; đồng cỏ: +5 đến +7 điểm">🌾 +5~7🍁</span>
          <span class="hs-glance-chip" title="Thu hoạch mẻ bánh &amp; đặc sản xưởng: +10 điểm">🥧 +10🍁</span>
          <span class="hs-glance-chip" title="Trả lời đúng tại Học Viện Thần Chú: +12 điểm">🪄 +12🍁</span>
          <span class="hs-glance-chip" title="Giao Đơn Hàng Cú: +22 điểm">🦉 +22🍁</span>
          <span class="hs-glance-chip" title="Lễ Cắt Băng Khánh Thành công trình mới: +25 điểm">${Y("prop_ribbon_unveil")} +25🍁</span>
          <span class="hs-glance-chip" title="Thắng ván Bùa Gặt hoặc Khảo Thí: +28 đến +40 điểm">🧩 +28~40🍁</span>
        </div>
      </div>

      ${H}
      ${E}

      ${(()=>{const m=e.sim.getActiveSeasonalFestivalDef()??xn.lunar_tet,T=Mn(e.sim.state),p=Tn(),k=T.lastLiXiClaimDayKey===p,q=e.sim.getActiveFestival()===m.festival,N=[["lunar_tet","🏮 Tết Việt"],["mid_autumn","🥮 Trung Thu"],["halloween","🎃 Halloween"],["christmas",`${Y("yule_blue_spruce_starlight")} Giáng Sinh`]].map(([C,u])=>{const $=m.festival===C;return`<button type="button" data-feast-switch-fest="${C}" class="brass-btn ${$?"gold-cta":""}" style="font-size:12px;padding:3px 8px;">${u}</button>`}).join(""),z=m.tasks.map(C=>{const u=T.claimedTaskIds.includes(C.id),$=e.sim.getSeasonalFestivalTaskProgress(C.id),V=!u&&(e.sim.state.sandboxMode||$>=C.target);return`
              <div class="quest-card-mini" style="margin-top:6px;" title="${g(C.descVi)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${jt(m.icon)} ${g(C.titleVi)}</div>
                    <div class="hs-glance-strip" style="margin-top:3px;">
                      <span class="hs-glance-chip ${$>=C.target?"is-ok":""}">${Math.min($,C.target)}/${C.target}</span>
                      <span class="hs-glance-chip is-gold">🪙 +${C.rewardSickle}</span>
                      ${C.rewardStars?`<span class="hs-glance-chip is-gold">🌟 +${C.rewardStars}</span>`:""}
                    </div>
                  </div>
                  ${u?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-seasonal-task="${C.id}" ${V?"":"disabled"} class="brass-btn ${V?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận</button>`}
                </div>
              </div>
            `}).join("");return`
          <section class="quest-card-mini" style="margin-bottom:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div>
                <div style="font-size:13px;font-weight:700;">${g(m.kickerVi)}</div>
                <div style="font-size:12px;color:var(--ink-soft);">${g(m.buffSummaryVi)}</div>
              </div>
              ${m.hasDailyLiXi&&q?`<button id="btnClaimTetLiXi" type="button" ${k?"disabled":""} class="brass-btn ${k?"":"gold-cta"}" style="font-size:12px;padding:4px 10px;">${k?"✓ Đã nhận Lộc Xuân":"🏮 Nhận Lộc Xuân (+68 Sickle)"}</button>`:""}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;">${N}</div>
            ${z}
          </section>
        `})()}

      <div class="feast-tier-list" role="list">
        ${x}
      </div>
    `,t.dataset.activeFeastTab="feast",Ke(t,s,!!(i&&i!=="feast")),M(),t.querySelector("#btnFeastClaimAll")?.addEventListener("click",()=>{const m=e.sim.claimAllHarvestFeastTiers();e.showToast(m.msg,m.ok?"🍁":"⏳"),e.refreshAll()}),t.querySelector("#btnFeastNextSeason")?.addEventListener("click",()=>{const m=e.sim.startNextHarvestFeastCycle();e.showToast(m.msg,m.ok?"✨":"🍁"),e.refreshAll()}),t.querySelector("#btnClaimEndlessFeastChest")?.addEventListener("click",()=>{const m=e.sim.claimEndlessHarvestFeastChest();m.ok||e.showToast(m.msg,"🍁"),e.refreshAll()}),t.querySelectorAll("[data-claim-feast-tier]").forEach(m=>{m.addEventListener("click",()=>{const T=Number(m.dataset.claimFeastTier);if(!Number.isFinite(T))return;const p=e.sim.claimHarvestFeastTier(T);e.showToast(p.msg,p.ok?"🎁":"🍁"),e.refreshAll()})}),t.querySelectorAll("[data-feast-switch-fest]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.feastSwitchFest;e.sim.state.settings.activeFestival=T,e.sim.saveToStorage(),e.refreshAll()})}),t.querySelectorAll("[data-claim-seasonal-task]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.claimSeasonalTask??"";if(!T)return;const p=e.sim.claimSeasonalFestivalTask(T);e.showToast(p.msg,p.ok?"🏮":"⏳"),e.refreshAll()})}),t.querySelector("#btnClaimTetLiXi")?.addEventListener("click",()=>{const m=e.sim.claimDailyTetLiXi();e.showToast(m.msg,m.ok?"🏮":"⏳"),e.refreshAll()})}function io(e){const t=e.root.querySelector("#financeDialogContent"),i=e.sim.state.finance,s=i.gateRevenue+i.ticketRevenue+i.shopRevenue+i.harvestRevenue,n=i.staffWagesPaid+i.constructionSpent,a=s-n,c=e.sim.getHourlyStaffWage();t.innerHTML=`
      <div class="grid-2col" style="margin-bottom:16px;">
        <div class="quest-card-mini">
          <h3 class="hs-section-title" style="color:#15803d;">📈 Thu</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;"><span>🌾 Nông sản &amp; Đơn Cú</span><strong>+${i.harvestRevenue.toLocaleString("vi-VN")} Sickle</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>🍻 Cửa tiệm</span><strong>+${(i.shopRevenue+i.ticketRevenue+i.gateRevenue).toLocaleString("vi-VN")} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:#15803d;"><span>Tổng thu</span><strong>+${s.toLocaleString("vi-VN")} Sickle</strong></div>
          </div>
        </div>

        <div class="quest-card-mini">
          <h3 class="hs-section-title" style="color:#9a3412;">📉 Chi</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;"><span>🏗️ Xây &amp; Nâng sao</span><strong>-${i.constructionSpent.toLocaleString("vi-VN")} Sickle</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>🧦 Phụ tá (${c}/ca)</span><strong>-${i.staffWagesPaid.toLocaleString("vi-VN")} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:${a>=0?"#15803d":"#b45309"};">
              <span>Ròng</span><strong>${a>=0?"+":""}${a.toLocaleString("vi-VN")} Sickle</strong>
            </div>
          </div>
        </div>
      </div>
      <div id="hpvnExchange"></div>
    `,ma(t.querySelector("#hpvnExchange"),e)}function sa(e){const t=St();return ua().then(i=>{const s=e.root.querySelector("#albumDialog");i!==t&&s?.open&&e.activeAlbumTab==="cup"&&Le(e);const n=e.root.querySelector("#houseCupIntroDialog");return i!==t&&n?.open&&ra(e),i})}const aa={match3:{nameVi:"Bùa Gặt",spriteIcon:"/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp"},caro:{nameVi:"Dò Mìn",spriteIcon:"/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1"},sudoku:{nameVi:"Số Học",spriteIcon:"/trang-trai-hang-soc/sprites/m3_piece_scroll.webp"},chess:{nameVi:"Bắn Cá",spriteIcon:"/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2"},blocks:{nameVi:"Sinh Vật",spriteIcon:"/trang-trai-hang-soc/sprites/beast_niffler.webp"},jigsaw:{nameVi:"Tranh Ghép",spriteIcon:"/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp"},farm:{nameVi:"Nông Trại",spriteIcon:"/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"},derby:{nameVi:"Nông Trại",spriteIcon:"/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"}};function as(e,t){if(t==="match3")e.openMatch3Dialog();else if(t==="farm"){const i=e.sim.getFarmScoreSummary();e.showToast(`🌾 Nông Trại · Mốc #${i.currentMilestone} (${i.milestoneXp}/${i.milestoneXpRequired} XP) · Mốc tuần ${i.weeklyMilestonesCleared}/${i.minMilestonesForHouseCup}!`,"🌾")}else if(t==="derby"){e.activeQuestTab="derby",ve(e);const i=e.root.querySelector("#questDialog");i&&!i.open&&i.showModal()}else e.openPuzzleArcadeDialog(t)}function fi(e,t,i,s=!1){const n=ls();if(n.length===0)return"";const a=$a(),c=n.map(o=>{const r=aa[o.id],d=o.id==="derby",f=o.id==="farm",y=d?wa:a,R=d?"việc tuần":f?"mốc tuần":"màn tuần",l=d?"việc":f?"mốc":"màn",v=o.byHouse[e],b=Math.max(0,Math.floor(i?.[o.id]??0)),M=!t&&o.leaderHouse!==null&&v?.rank===1&&v.rawPoints>0,B=o.leaderHouse?`<span class="hs-cup-disc-lead" data-house="${o.leaderHouse}">
            <img class="hs-cup-disc-crest" src="/trang-trai-hang-soc/sprites/crest-${o.leaderHouse.toLowerCase()}.webp" alt="" width="16" height="16">
            <span>${o.leaderHouse}</span>
            <strong>${o.leaderRawPoints.toLocaleString("vi-VN")}</strong>
          </span>`:'<span class="hs-cup-disc-lead is-empty">Chưa có đội dẫn đầu</span>';let P="Chưa phân Nhà";return!t&&v&&(v.rawPoints<=0?b>0&&b<y?P=s?`Bạn: ${b}/${y} ${R} · +0 đ`:`Bạn: ${b}/${y} ${R} · +0 Cúp`:b>=y?P=`Nhà bạn: 0 đ · Bạn ${b} ${R}`:P=s?"Nhà bạn: 0 đ":"Nhà bạn: 0 đ (+0 Cúp)":v.rank===1?s?P=b>0&&b<y?`Hạng 1 · ${v.rawPoints.toLocaleString("vi-VN")} đ · Bạn ${b}/${y} ${l}`:`Hạng 1 · ${v.rawPoints.toLocaleString("vi-VN")} đ`:P=b>0&&b<y?`Hạng 1 · +${v.cupPoints} đ · Bạn ${b}/${y} ${l}`:`Hạng 1 · +${v.cupPoints} đ Cúp`:P=s?`Hạng ${v.rank} (${v.rawPoints.toLocaleString("vi-VN")} đ) · Kém ${v.gapToFirst.toLocaleString("vi-VN")}`:`Hạng ${v.rank} (+${v.cupPoints} đ) · Kém ${v.gapToFirst.toLocaleString("vi-VN")}`),`
        <button type="button" class="hs-cup-disc-card${M?" is-leading":""}" data-cup-play="${o.id}">
          <span class="hs-cup-disc-head">
            <img class="hs-cup-disc-ico" src="${r.spriteIcon}" alt="" width="22" height="22">
            <strong class="hs-cup-disc-name">${r.nameVi}</strong>
            <span class="hs-cup-disc-cta">Đua</span>
          </span>
          ${B}
          <span class="hs-cup-disc-me">${P}</span>
        </button>`}).join("");return`
    <div class="hs-cup-disciplines">
      <div class="hs-cup-disc-title-row hs-glance-strip">
        <span class="hs-cup-kicker">⚔️ ${n.length} môn Cúp Nhà</span>
        <span class="hs-glance-chip" title="Chạm vào từng môn để vào thi đấu ghi điểm cho Nhà">👆 Chạm để đua</span>
      </div>
      <div class="hs-cup-disc-grid">${c}</div>
    </div>`}function na(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cup-play]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.cupPlay;!n||!(n in aa)||(i.root.querySelector(t)?.close(),as(i,n))})})}function Si(e,t,i){const[s,n]=Os(t?null:e),a=s.isPlayerAlliance?s:n.isPlayerAlliance?n:null,c=Sa(),o=c?.windowWeeks??3,r=hs(c?.multiplierCap??2.5),d=(R,l)=>{const[v,b]=R.houses,M=R.balanceMultiplier>1.005,B=M?hs(R.balanceMultiplier):"",P=M?`<span class="hs-cup-ally-mult" title="Hệ số cân bằng quân số khóa đầu tuần (TB ${o} tuần, tối đa ${r}×)">×${B} cân quân số</span>`:"",A=i&&M&&R.rawPoints>0?` · Gốc ${R.rawPoints.toLocaleString("vi-VN")} đ`:"";return`
      <div class="hs-cup-ally-side${R.isPlayerAlliance?" is-mine":""}" data-slot="${l}">
        <div class="hs-cup-ally-head">
          <span class="hs-cup-ally-crests">
            <img src="/trang-trai-hang-soc/sprites/crest-${v.toLowerCase()}.webp" alt="${v}" width="22" height="22">
            <img src="/trang-trai-hang-soc/sprites/crest-${b.toLowerCase()}.webp" alt="${b}" width="22" height="22">
          </span>
          <strong class="hs-cup-ally-pts">${i?`${R.points.toLocaleString("vi-VN")} đ`:"…"}</strong>
        </div>
        <div class="hs-cup-ally-name">${g(R.nameVi)}${R.isPlayerAlliance?'<span class="hs-cup-ally-badge">Liên minh bạn</span>':""}${P}</div>
        <div class="hs-cup-ally-houses">${v} + ${b}${A}</div>
      </div>`},f=Math.max(12,Math.min(88,s.sharePercent)),y=a?.allyHouse?`<div class="hs-cup-ally-foot hs-glance-strip"><span class="hs-glance-chip is-ok">🤝 Đồng minh tuần này: Nhà ${a.allyHouse}</span></div>`:"";return`
    <div class="hs-cup-alliances">
      <div class="hs-cup-ally-title-row">
        <span class="hs-cup-kicker">Liên Minh Tuần Này (2 vs 2)</span>
      </div>
      <div class="hs-cup-ally-vs">
        ${d(s,"a")}
        <span class="hs-cup-ally-divider" aria-hidden="true">VS</span>
        ${d(n,"b")}
      </div>
      <div class="hs-cup-tugbar" aria-hidden="true">
        <i class="is-a" style="width:${f}%"></i>
        <i class="is-b" style="width:${100-f}%"></i>
      </div>
      ${y}
    </div>`}function ia(e,t,i){const s={},n=ha();if(e){const a=["match3","caro","sudoku","chess","blocks","jigsaw","farm"];for(const c of a){const o=e[c]?.weekly;o&&o.weekKey===n&&o.stagesCleared>0&&(s[c]=Math.floor(o.stagesCleared))}}return i&&i.weeklyWeekKey===n&&i.weeklyMilestonesCleared>0&&(s.farm=Math.max(s.farm??0,Math.floor(i.weeklyMilestonesCleared))),t&&t.weekKey===n&&t.tasksCompleted>0&&(s.derby=Math.floor(t.tasksCompleted)),s}function oa(e,t,i,s){const n=ls(),a=t?.mode==="f2",c=a||t?.mode==="medals"||n.length>0,o=c?fa():null,r=["Gryffindor","Slytherin","Ravenclaw","Hufflepuff"].map(h=>({house:h,pts:ya(h),firsts:o?.[h]??0})).sort((h,S)=>S.pts-h.pts||S.firsts-h.firsts),d=Math.max(1,r[0].pts),f=t?.house===null,y=h=>`${h.toLocaleString("vi-VN")} đ`,R=r.map(h=>{const S=!f&&h.house===e,E=c&&h.firsts>0?`<span class="hs-cup-medals">${h.firsts} nhất môn</span>`:"",x=`${h.house}${S?'<span class="hs-cup-you">Nhà bạn</span>':""}${E}`,m=`<img class="hs-cup-crest" src="/trang-trai-hang-soc/sprites/crest-${h.house.toLowerCase()}.webp" alt="" width="32" height="32">`,T=Math.round(h.pts/d*100);return`
        <li class="hs-cup-row" data-house="${h.house}" data-mine="${S}">
          ${m}
          <span class="hs-cup-name">${x}</span>
          <span class="hs-cup-pts">${t?y(h.pts):"…"}</span>
          <span class="hs-cup-bar"><i style="width:${T}%"></i></span>
        </li>`}).join(""),l=t?.perTier??300,v=Math.min(l,t?.memberBank??0),b=Si(e,f,t),[M,B]=Os(f?null:e),P=M.isPlayerAlliance?M:B.isPlayerAlliance?B:null,A=va({cup:t,leadingAlliance:M,playerAlliance:P,noHouse:f,localPlays:i}),H=c?fi(e,f,s,a):"";return{alliancesHtml:b,prizeBannerHtml:A,listHtml:R,disciplinesHtml:H,isMedalMode:c,noHouse:f,perTier:l,bank:v}}function $i(e){e.hasShownHouseCupIntro=!0,e.closeHudPopovers(),ra(e);const t=e.root.querySelector("#houseCupIntroDialog");t&&!t.open&&t.showModal()}function ra(e){const t=e.root.querySelector("#houseCupIntroDialogContent");if(!t)return;const i=e.sim.getPlayerHouse(),s=St();sa(e).catch(()=>{});const{alliancesHtml:n,prizeBannerHtml:a,listHtml:c,disciplinesHtml:o,isMedalMode:r,noHouse:d,perTier:f,bank:y}=oa(i,s,e.sim.state.minigamePlays,ia(e.sim.state.minigameLeaderboard?.records,e.sim.state.weeklyDerby,e.sim.state.farmScore)),R=s?.memberTier??1,l=s?.memberDailyCap??0,v=s?.memberTodayPoints??0,b=ls(),M=b.some(H=>H.id==="farm"||H.id==="derby"),B=d?"/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/trang-trai-hang-soc/sprites/crest-${i.toLowerCase()}.webp`,P=r&&(s?.unlimited||l===0)?`Hôm nay: ${v.toLocaleString("vi-VN")} đ`:`Hôm nay: ${v.toLocaleString("vi-VN")}${l>0?`/${l.toLocaleString("vi-VN")}`:""} đ`,A=d?"Chưa phân Nhà":s?`${P} · Cúp Đợt ${R}: ${y.toLocaleString("vi-VN")}/${f.toLocaleString("vi-VN")} đ`:"Đang tải…";t.innerHTML=`
    <div class="hs-cup hs-cup-intro">
      <div class="hs-cup-intro-hero" data-house="${d?"":g(i)}">
        <img class="hs-cup-intro-crest" src="${B}" alt="" width="40" height="40" />
        <div class="hs-cup-intro-copy">
          <span class="hs-cup-kicker">${s?.weekKey?`Mùa giải Tuần ${g(s.weekKey)}`:"Cúp 4 Nhà"}</span>
          <strong class="hs-cup-intro-title">${d?"Chưa phân Nhà trên HPVN":`Nhà ${g(i)}`}</strong>
          <span class="hs-cup-intro-sub">${A}</span>
        </div>
      </div>

      ${n}
      ${a}
      <ol class="hs-cup-list hs-cup-intro-standings">${c}</ol>
      ${o}

      <div class="hs-dlg-actions">
        <button id="btnCupIntroPlay" type="button" class="brass-btn">Thi đấu ngay</button>
        ${M?"":'<button type="button" data-cup-play="derby" class="brass-btn">🏆 Derby</button>'}
        <button id="btnCupIntroClose" type="button" class="brass-btn gold-cta">Vào trang trại</button>
      </div>
    </div>
  `,t.querySelector("#btnCupIntroClose")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close()}),t.querySelector("#btnCupIntroPlay")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close();const H=e.sim.getLastPlayedMinigame();if(r){const h=new Set(b.map(S=>S.id));if(H!=="seedquiz"&&h.has(H)){as(e,H);return}if(!d&&b.length>0){const S=b.filter(E=>(E.byHouse[i]?.rank??4)>1).sort((E,x)=>(E.byHouse[i]?.gapToFirst??0)-(x.byHouse[i]?.gapToFirst??0));if(S.length>0){as(e,S[0].id);return}}}H==="caro"||H==="sudoku"||H==="chess"||H==="blocks"||H==="jigsaw"?e.openPuzzleArcadeDialog(H):e.openMatch3Dialog()}),na(t,"#houseCupIntroDialog",e)}function Le(e){const t=e.root.querySelector("#albumDialogContent"),i=t.dataset.activeAlbumTabSig??"",s=`${e.activeAlbumTab}:${e.activeProfileSubTab}`,n=pt(t),a=e.sim.homeStateWhileVisiting??e.sim.state;e.sim.checkAndToastAchievements();const c=Cs(a),o=tn(a),r=_t.filter(A=>{const H=c.achievements[A.id];return!!(H?.unlockedAt&&!H?.claimedAt)}).length,d=e.sim.getUnlockedLoginDayMax(a),f=Vt.filter(A=>A.day<=d&&!c.claimedLoginDays.includes(A.day)).length,y=e.sim.evaluateCollectionAlmanac(),R=e.sim.getDecoCollectionBookSets(),l=R.filter(A=>A.canClaim).length,v=y.claimableCount+l,b=r+f+v,M=(A,H,h=0)=>`<button type="button" role="tab" data-atab="${A}" aria-selected="${e.activeAlbumTab===A}" class="hs-tab">${H}${h>0?`<span class="hs-tab-badge">${h}</span>`:""}</button>`,B=`
      <div class="hs-tabs" role="tablist" aria-label="Hồ Sơ, Cúp &amp; Xếp Hạng">
        ${M("profile","Hồ sơ",b)}${M("cup","Cúp Nhà")}${M("leaderboard","Xếp hạng")}
      </div>
    `;let P="";if(e.activeAlbumTab==="cup"){const A=e.sim.getPlayerHouse(),H=St();sa(e).catch(()=>{});const{alliancesHtml:h,prizeBannerHtml:S,listHtml:E,disciplinesHtml:x,noHouse:m,perTier:T,bank:p}=oa(A,H,a.minigamePlays,ia(a.minigameLeaderboard?.records,a.weeklyDerby,a.farmScore)),k=z=>`${z.toLocaleString("vi-VN")} đ`,q=(z,C,u,$,V="",I=!1)=>`
        <li class="hs-cup-row"${V?` data-house="${V}" data-mine="${I}"`:""}>
          <span></span>
          <span class="hs-cup-name">${C}</span>
          <span class="hs-cup-pts">${u}</span>
          ${$===null?"":`<span class="hs-cup-bar"><i style="width:${$}%"></i></span>`}
        </li>`,N=H?m?q("","Chưa phân Nhà trên HPVN","0 đ",null):q("","Hôm nay",k(H.memberTodayPoints),null)+q("",`Đợt ${H.memberTier}`,`${p} / ${k(T)}`,Math.round(p/T*100)):"";P=`
        <div class="hs-cup">
          <div class="hs-cup-kicker hs-cup-kicker-row hs-glance-strip">
            <span class="hs-glance-chip">📅 ${H?.weekKey?`Tuần ${g(H.weekKey)}`:"Đang tải…"}</span>
            ${!m&&H?`<span class="hs-glance-chip is-gold">🔥 ${k(H.memberTodayPoints)} hôm nay</span>`:""}
            ${!m&&H?`<span class="hs-glance-chip">🏆 Đợt ${H.memberTier}: ${p}/${T}</span>`:""}
          </div>
          ${h}
          ${S}
          <ol class="hs-cup-list">${E}</ol>
          ${x}
          ${N?`<ul class="hs-cup-me">${N}</ul>`:""}
        </div>
      `}else if(e.activeAlbumTab==="leaderboard")P='<div id="leaderboardTabMount"></div>';else{const A=e.sim.getPlayerHouse(),h=St()?.house===null,S=h?"/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/trang-trai-hang-soc/sprites/crest-${A.toLowerCase()}.webp`,E=h?"Chưa phân Nhà":A,x=(k,q,N=0)=>`<button type="button" role="tab" data-psub="${k}" aria-selected="${e.activeProfileSubTab===k}" class="lb-scope-pill ${e.activeProfileSubTab===k?"active":""}">${q}${N>0?`<span class="hs-tab-badge">${N}</span>`:""}</button>`;let m="";if(e.activeProfileSubTab==="achievements"){const k=Date.now(),q={farm:tt(a,"farm",k),building:tt(a,"building",k),puzzle:tt(a,"puzzle",k),language:tt(a,"language",k),social:tt(a,"social",k),collection:tt(a,"collection",k)},N=[["all","Tất cả"],["farm","Mùa vụ"],["building","Kiến trúc"],["puzzle","Khảo thí"],["language","Đa ngữ"],["social","Xã hội"],["collection","Sưu tầm"]],z=e.activeAchievementFilterCat??"all",C=_t.filter(u=>z==="all"||u.category===z).slice().sort((u,$)=>{const V=I=>c.achievements[I]?.unlockedAt&&!c.achievements[I]?.claimedAt?1:0;return V($.id)-V(u.id)});m=`
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <h3 class="hs-section-title" style="margin:0;">52 Thành tựu</h3>
              <span style="font-size:12px;font-weight:700;color:var(--ink-gold);">${o.unlocked}/${o.total} (${o.completionPct}%)</span>
              ${r>0?`<button id="btnClaimAllAchievements" type="button" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận tất cả (${r})</button>`:""}
            </div>
            <progress max="${o.total}" value="${o.unlocked}" style="width:100%;margin-bottom:8px;"></progress>
            <div class="lb-scope-pills" role="group" aria-label="Lọc thành tựu theo nhóm">
              ${N.map(([u,$])=>`<button type="button" data-ach-cat="${u}" aria-pressed="${z===u}" class="lb-scope-pill ${z===u?"active":""}">${$}</button>`).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${C.map(u=>{const $=c.achievements[u.id],V=!!$?.unlockedAt,I=!!$?.claimedAt,L=Math.min(u.target,Math.max(0,q[u.category]??0)),O=L.toLocaleString("vi-VN"),F=u.target.toLocaleString("vi-VN");return`
                <div class="aaa-ach-card" data-ach-card="${u.id}" data-unlocked="${V}">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                    <div style="min-width:0;flex:1;">
                      <div class="hs-card-title">${u.titleVi}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">${u.descVi} · <strong>+${u.rewardSickle} Sickle, +${u.rewardStars} 🌟</strong></div>
                      ${V?"":`<progress max="${u.target}" value="${L}" style="width:100%;max-width:220px;height:6px;margin-top:4px;"></progress>`}
                    </div>
                  </div>
                  <div data-ach-cta style="flex-shrink:0;text-align:right;">
                    ${I?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':V?`<button type="button" data-claim-ach="${u.id}" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận</button>`:`<span style="font-size:11px;font-weight:700;color:var(--ink-soft);">${O}/${F}</span>`}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="friendship"){const k=e.sim.getRealTimePeriod(),q=ps();m=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Phim cốt truyện</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
              ${sn.map(N=>{const z=a.level>=N.unlockLevel||e.sim.isHeadmasterPreview;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${N.titleVi}</div>
                    <div style="font-size:11px;color:var(--ink-soft);">Cấp ${N.unlockLevel}</div>
                    <button type="button" data-play-cutscene="${N.id}" ${z?"":"disabled"} class="brass-btn ${z?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${z?"Xem":`Cấp ${N.unlockLevel}`}
                    </button>
                  </div>
                `}).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${Cn.map(N=>{const z=an(N.id,k),C=c.npcFriendship[N.id]??{villagerId:N.id,level:1,xp:0},u=C.level*60,$=C.lastTalkedDayKey===q,V=C.lastGiftedDayKey===q,I=Ln[N.id],L=!!C.claimedMilestones?.includes(5),O=!L&&(C.level>=5||a.sandboxMode);return`
                <div class="aaa-slot-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <strong class="hs-card-title">${N.nameVi}</strong>
                      <span style="font-size:12px;color:var(--ink-soft);"> · ${N.titleVi}</span>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:var(--berry);">Cấp ${C.level}/10 (${C.xp}/${u})</span>
                  </div>
                  <div style="font-size:12px;color:var(--ink-soft);">${z.activityVi}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" data-npc-talk="${N.id}" data-choice="0" ${$?"disabled":""} class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${$?"✓ Đã trò chuyện":"Trò chuyện (+35 XP)"}
                    </button>
                    ${$?"":`<button type="button" data-npc-talk="${N.id}" data-choice="1" class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">Gợi chuyện (+25 XP)</button>`}
                    ${L?`<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);align-self:center;">✓ ${g(I.keepsakeNameVi)}</span>`:`<button type="button" data-npc-keepsake="${N.id}" ${O?"":"disabled"} class="brass-btn ${O?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;" title="${g(I.keepsakeBonusVi)}">🎁 Kỷ vật Lv.5</button>`}
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                    ${V&&!a.sandboxMode?'<span style="font-size:11px;font-weight:700;color:var(--farm-green-text);">✓ Hôm nay đã tặng quà thân thiết</span>':I.favoriteGifts.map(F=>{const G=ce(F),U=e.sim.getFarmItemCount(F),w=a.sandboxMode||U>=1;return`<button type="button" data-npc-gift="${N.id}" data-gift-item="${F}" ${w?"":"disabled"} class="brass-btn ${w?"gold-cta":""}" style="min-height:34px;font-size:11px;padding:2px 8px;">💝 Tặng ${g(G.name)} (${a.sandboxMode?"∞":U})</button>`}).join("")}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="almanac"){const k=y,q=k.chapters.map(u=>{const $=Math.min(100,Math.round(u.discoveredCount/Math.max(1,u.totalCount)*100)),V=u.sampleEntries.map(I=>`<span class="owl-rew-pill ${I.unlocked?"xp":""}" style="opacity:${I.unlocked?"1":"0.45"};font-size:11px;">${I.icon} ${g(I.nameVi)}</span>`).join("");return`
              <div class="quest-card-mini" style="margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${u.icon} ${g(u.titleVi)}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">${g(u.subtitleVi)} · ${g(u.rewardLabelVi)}</div>
                  </div>
                  ${u.claimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-almanac="${u.id}" ${u.canClaim?"":"disabled"} class="brass-btn ${u.canClaim?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận chương</button>`}
                </div>
                <div class="quest-bar" style="margin:6px 0;"><div class="quest-bar-fill" style="width:${$}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;">${V}</div>
              </div>
            `}).join(""),N=`
          <div class="quest-card-mini" style="margin-bottom:8px;" title="Hoàn thành cả 4 Chương Bách Khoa để nhận danh hiệu Đại Học Giả vĩnh viễn">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <div>
                <div style="font-size:13px;font-weight:700;">🏆 Đại Học Giả Bách Khoa</div>
                <div class="hs-glance-strip" style="margin-top:3px;">
                  <span class="hs-glance-chip">📚 4/4 chương</span>
                  <span class="hs-glance-chip is-gold">🪙 +190</span>
                  <span class="hs-glance-chip is-gold">🌟 +2</span>
                </div>
              </div>
              ${k.grandTrophyClaimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Danh hiệu vĩnh viễn</span>':`<button type="button" data-claim-almanac="grand_trophy" ${k.allChaptersClaimed||a.sandboxMode?"":"disabled"} class="brass-btn ${k.allChaptersClaimed||a.sandboxMode?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🏆 Nhận Đại Cúp</button>`}
            </div>
          </div>
        `,C=`
          <section class="hs-deco-book-section" aria-label="Sổ Bộ Sưu Tập Trang Trí">
            <div class="hs-deco-book-head">
              <h3 class="hs-section-title" style="margin:0;">🏆 Bộ Sưu Tập Trang Trí (${R.filter(u=>u.claimed).length}/${R.length})</h3>
              <span class="hs-glance-chip" title="Sở hữu đủ mốc trang trí của từng bộ để mở thưởng">🎁 Đủ mốc → Nhận thưởng</span>
            </div>
            <div class="hs-deco-book-grid">
              ${R.map(u=>{const $=Math.min(100,Math.round(u.owned/Math.max(1,u.milestoneTarget)*100));return`
                    <article class="hs-deco-book-card ${u.claimed?"is-claimed":u.canClaim?"is-ready":""}">
                      <div class="hs-deco-book-top">
                        <strong class="hs-deco-book-name">${u.emoji} ${g(u.titleVi)}</strong>
                        <span class="hs-deco-book-count">${u.owned}/${u.total}</span>
                      </div>
                      <div class="quest-bar" style="height:6px;margin:4px 0;">
                        <div class="quest-bar-fill" style="width:${$}%"></div>
                      </div>
                      <div class="hs-deco-book-foot">
                        <span class="hs-deco-book-rew">${g(u.rewardLabelVi)}</span>
                        ${u.claimed?'<span class="hs-deco-status is-claimed">✓ Đã nhận</span>':u.canClaim?`<button type="button" class="brass-btn gold-cta hs-deco-claim-btn" data-claim-deco-set="${g(u.id)}">🎁 Nhận Thưởng Bộ</button>`:`<span class="hs-deco-status is-locked">${u.owned}/${u.milestoneTarget} món</span>`}
                      </div>
                    </article>
                  `}).join("")}
            </div>
          </section>
        `;m=N+q+C}else m=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Điểm danh 7 ngày</h3>
            <div class="aaa-slot-grid">
              ${Vt.map(k=>{const q=c.claimedLoginDays.includes(k.day),N=!q&&k.day<=d;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${k.titleVi}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">
                      +${k.galleons} Sickle · +${k.magicStars} 🌟${k.phoenixTalismans>0?` · +${k.phoenixTalismans} Bùa`:""}
                    </div>
                    ${q?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-login="${k.day}" ${N?"":"disabled"} class="brass-btn ${N?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                            ${N?"Nhận":"Chờ mở"}
                          </button>`}
                  </div>
                `}).join("")}
            </div>
          </div>
        `;const T=a.settings.strollRobeId??"burrow_classic",p=An.map(k=>{const q=qn[k],N=k===T;return`
          <button
            type="button"
            class="hs-robe-pill ${N?"is-active":""}"
            data-stroll-robe="${k}"
            aria-pressed="${N}"
          >
            <span class="hs-robe-swatch" style="background:${q.scarfPrimary};border-color:${q.scarfAccent};" aria-hidden="true"></span>
            <span>${g(q.labelVi)}</span>
          </button>
        `}).join("");P=`
        <div class="hs-profile-card" data-house="${g(A)}">
          <img class="hs-profile-crest" src="${S}" alt="" width="36" height="36" />
          <div class="hs-profile-info">
            <div class="hs-profile-head">
              <strong class="hs-profile-name">${g(a.parkName)}</strong>
              <span class="hs-profile-house">${g(E)}</span>
            </div>
            <div class="hs-profile-meta hs-glance-strip">
              <span class="hs-glance-chip">⭐ Lv.${a.level}</span>
              <span class="hs-glance-chip">${g(cs(a.level))}</span>
              <span class="hs-glance-chip is-gold">🌟 ${(a.match3?.stars??0).toLocaleString("vi-VN")}</span>
              <span class="hs-glance-chip">🏆 ${o.unlocked}/${o.total}</span>
            </div>
          </div>
        </div>
        <div class="hs-robe-bar" role="group" aria-label="Trang phục đi dạo Hang Sóc">
          <span class="hs-robe-bar-label">✨ Áo đi dạo:</span>
          <div class="hs-robe-pills">${p}</div>
        </div>
        <div class="lb-scope-pills hs-profile-subtabs" role="tablist" aria-label="Chi tiết hồ sơ">
          ${x("login7","Điểm danh",f)}${x("achievements","Thành tựu",r)}${x("friendship","Dân làng")}${x("almanac","Bách khoa",v)}
        </div>
        ${m}
      `}if(t.innerHTML=B+P,t.dataset.activeAlbumTabSig=s,Ke(t,n,!!(i&&i!==s)),e.activeAlbumTab==="leaderboard"){const A=t.querySelector("#leaderboardTabMount");e.leaderboardModal?e.leaderboardModal.render(A):(A&&(A.innerHTML='<p class="hs-lb-note">Đang tải…</p>'),e.getLeaderboardModal().then(H=>{H.configure(e.sim.getLastPlayedMinigame()),e.activeAlbumTab==="leaderboard"&&(H.render(),H.syncCloud())},()=>{}))}t.querySelector("#btnOpenCupIntroFromTab")?.addEventListener("click",()=>{e.root.querySelector("#albumDialog")?.close(),$i(e)}),na(t,"#albumDialog",e),t.querySelectorAll("[data-atab]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.atab;e.activeAlbumTab=H,Le(e),H==="leaderboard"&&e.leaderboardModal&&e.leaderboardModal.syncCloud()})}),t.querySelectorAll("[data-psub]").forEach(A=>{A.addEventListener("click",()=>{e.activeProfileSubTab=A.dataset.psub,Le(e)})}),t.querySelectorAll("[data-stroll-robe]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.strollRobe,h=e.sim.setStrollRobe(H);e.showToast(h.msg,"✨"),t.querySelectorAll("[data-stroll-robe]").forEach(S=>{const E=S.dataset.strollRobe===h.robe.id;S.classList.toggle("is-active",E),S.setAttribute("aria-pressed",String(E))})})}),t.querySelector("#btnClaimAllAchievements")?.addEventListener("click",()=>{const A=e.sim.claimAllAchievements();e.showToast(A.msg,A.ok?"🎖️":"⚠️"),Le(e)}),t.querySelectorAll("[data-ach-cat]").forEach(A=>{A.addEventListener("click",()=>{e.activeAchievementFilterCat=A.dataset.achCat||"all",Le(e)})}),t.querySelectorAll("[data-claim-ach]").forEach(A=>{A.addEventListener("click",()=>{const H=String(A.dataset.claimAch),h=e.sim.claimAchievement(H);if(e.showToast(h.msg,h.ok?"🎖️":"⚠️"),!h.ok)return;const S=t.querySelector(`[data-ach-card="${H}"]`),E=S?.querySelector("[data-ach-cta]");if(S&&E){E.innerHTML='<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>',S.classList.remove("is-patched-pop"),S.offsetWidth,S.classList.add("is-patched-pop");const x=e.sim.homeStateWhileVisiting??e.sim.state,m=Cs(x),T=_t.filter(C=>{const u=m.achievements[C.id];return!!(u?.unlockedAt&&!u?.claimedAt)}).length,p=t.querySelector("#btnClaimAllAchievements");p&&(T>0?p.textContent=`Nhận tất cả (${T})`:p.remove());const k=t.querySelector('[data-psub="achievements"] .hs-tab-badge');k&&(T>0?k.textContent=String(T):k.remove());const q=e.sim.getUnlockedLoginDayMax(x),N=Vt.filter(C=>C.day<=q&&!m.claimedLoginDays.includes(C.day)).length,z=t.querySelector('[data-atab="profile"] .hs-tab-badge');z&&(T+N>0?z.textContent=String(T+N):z.remove()),e.refreshHeader();return}Le(e)})}),t.querySelectorAll("[data-play-cutscene]").forEach(A=>{A.addEventListener("click",()=>{e.playStoryCutscene(String(A.dataset.playCutscene))})}),t.querySelectorAll("[data-npc-talk]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.npcTalk,h=Number(A.dataset.choice)===1?1:0,S=e.sim.talkWithVillagerChoice(H,h);e.showToast(S.msg,S.ok?"💝":"☕"),Le(e)})}),t.querySelectorAll("[data-npc-gift]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.npcGift,h=A.dataset.giftItem,S=e.sim.giftItemToVillager(H,h);e.showToast(S.msg,S.ok?"💝":"🧺"),Le(e),e.refreshHeader()})}),t.querySelectorAll("[data-npc-keepsake]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.npcKeepsake,h=e.sim.claimVillagerKeepsake(H);e.showToast(h.msg,h.ok?"🎁":"🔒"),Le(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-almanac]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.claimAlmanac,h=e.sim.claimAlmanacChapterReward(H);e.showToast(h.msg,h.ok?"📚":"🔒"),Le(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-deco-set]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.claimDecoSet;if(!H)return;const h=e.sim.claimDecoCollectionSetReward(H);h.ok||e.showToast(h.msg,"🔒"),Le(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-login]").forEach(A=>{A.addEventListener("click",()=>{const H=e.sim.claimLoginDayReward(Number(A.dataset.claimLogin));e.showToast(H.msg,H.ok?"📅":"🔒"),Le(e)})})}function ve(e){const t=e.root.querySelector("#questDialogContent");if(!t)return;const i=e.sim.ensureFarmBarn(),s=e.sim.getActiveStoryQuest(),n=e.sim.getStoryAutoActionPreview(),a=e.sim.getGardenQuestSummary(),c=e.sim.getReadyOwlOrdersCount(),o=(s?.completed?1:0)+a.readyCount+e.sim.state.dailyQuests.filter(p=>p.completed&&!p.claimed).length,r=e.sim.getWeeklyDerbySummary(),d=r.claimableMilestonesCount+(r.activeTaskReady?1:0);if(!e.selectedOwlOrderId||!i.owlOrders.some(p=>p.id===e.selectedOwlOrderId)){const p=i.owlOrders.find(k=>e.sim.canFulfillFarmOwlOrder(k));e.selectedOwlOrderId=(p??i.owlOrders[0])?.id??null}const f=`
      <div class="workshop-tabs" role="group" aria-label="Đơn Hàng Cú, Nhiệm Vụ &amp; Derby" style="margin-bottom:12px;">
        <button type="button" data-qtab="orders" data-active="${e.activeQuestTab==="orders"}" aria-pressed="${e.activeQuestTab==="orders"}" class="brass-btn">
          Đơn Cú <span class="nb-tab-badge">${c}/${i.owlOrders.length}</span>
        </button>
        <button type="button" data-qtab="quests" data-active="${e.activeQuestTab==="quests"}" aria-pressed="${e.activeQuestTab==="quests"}" class="brass-btn">
          Nhiệm Vụ ${o>0?`<span class="nb-tab-badge">${o}</span>`:""}
        </button>
        <button type="button" data-qtab="derby" data-active="${e.activeQuestTab==="derby"}" aria-pressed="${e.activeQuestTab==="derby"}" class="brass-btn">
          🏆 Derby ${d>0?`<span class="nb-tab-badge">${d}</span>`:""}
        </button>
      </div>
    `;if(e.activeQuestTab==="derby"){const p=t.dataset?.activeQuestTab,k=typeof t.scrollTop=="number"?t.scrollTop:0;t.innerHTML=f+mi(e),t.dataset&&(t.dataset.activeQuestTab="derby"),typeof t.scrollTop=="number"&&(t.scrollTop=p==="derby"?k:0),t.querySelectorAll("[data-qtab]").forEach(q=>{q.addEventListener("click",()=>{e.activeQuestTab=q.dataset.qtab,ve(e)})}),yi(t,e,()=>ve(e));return}if(t.dataset&&(t.dataset.activeQuestTab=e.activeQuestTab),e.activeQuestTab==="orders"){const p=Date.now();e.sim.tickTrashedOwlOrders(p);const k=i.owlOrders.find(I=>I.id===e.selectedOwlOrderId)??i.owlOrders[0],q=!!(k?.trashedUntilAt&&k.trashedUntilAt>p),N=k?e.sim.canFulfillFarmOwlOrder(k):!1,z=(i.deliveryStreak??0)%3,C=i.owlOrders.map(I=>{const L=k?.id===I.id,O=!!(I.trashedUntilAt&&I.trashedUntilAt>p),F=!O&&e.sim.canFulfillFarmOwlOrder(I),G=O?Math.max(1,Math.ceil((I.trashedUntilAt-p)/1e3)):0,U=I.portraitSprite||hi[I.senderId]||(I.senderName.includes("Luna")?"crest-ravenclaw":void 0),w=U&&/^[a-z0-9_-]+$/i.test(U)?U:null,D=w?`<img src="/trang-trai-hang-soc/sprites/${w}.webp" alt="${g(I.senderName)}" class="owl-note-portrait" />`:`<span class="owl-note-emoji">${g(Re(I.portraitEmoji,I.senderName))}</span>`,_=O?`<span style="font-size:11px;font-weight:700;opacity:0.78;">⏳ ${pe(G)}</span>`:I.requirements.slice(0,3).map(K=>{const Q=ce(K.itemId);return`<img src="${Q.iconSrc}" alt="${g(Q.name)}" title="${K.qty} ${g(Q.name)}" class="owl-note-mini-item" />`}).join(""),j=e.sim.getOwlOrderSpotlightBonus(I);return`
            <button
              type="button"
              class="owl-pin-note ${L?"selected":""} ${F?"ready":""}"
              style="${O?"opacity:0.68;":""}"
              data-select-owl="${g(I.id)}"
            >
              <div class="owl-note-avatar-box">${D}</div>
              <div class="owl-note-info">
                <div class="owl-note-sender">${O?"Đang gọi đơn mới":g(I.senderName)}</div>
                <div class="owl-note-mini-row">${_}</div>
                ${!O&&I.isFeastMarquee?'<span class="owl-feast-tag">🎪 Tiệc</span>':""}
                ${!O&&j.hasSpotlight?'<span class="owl-spotlight-tag">🎪 +1🌿</span>':""}
              </div>
              ${F?'<span class="owl-ready-tick" aria-label="Đủ hàng">✓</span>':""}
            </button>
          `}).join(""),u=I=>{if(!I)return"";const L=Date.now();if(!!(I.trashedUntilAt&&I.trashedUntilAt>L)){const G=Math.max(1,Math.ceil((I.trashedUntilAt-L)/1e3));return`
            <div class="owl-detail-sheet">
              <div class="owl-detail-head">
                <div>
                  <div class="owl-detail-title">🦉 Đơn Đang Làm Mới</div>
                  <div class="owl-detail-sub hs-glance-strip" title="Xé đơn khó miễn phí không giới hạn lượt — đơn mới tự về sau 5 phút hoặc gọi ngay bằng 1 Cát Thời Gian">
                    <span class="hs-glance-chip">⏳ ${re(G)}</span>
                    <span class="hs-glance-chip is-ok">🧹 Miễn phí</span>
                    <span class="hs-glance-chip is-gold">⚡ 1 ⏳ gọi gấp</span>
                  </div>
                </div>
              </div>
              <button type="button" id="btnRestoreTrashedOwlOrder" class="brass-btn gold-cta" style="width:100%;margin-top:10px;padding:8px 12px;">
                ⏳ Gọi đơn mới ngay (1 Cát)
              </button>
            </div>
          `}const F=e.sim.getOwlOrderSpotlightBonus(I);return`
          <div class="owl-detail-sheet">
            <div class="owl-detail-head">
              <div class="owl-detail-head-copy">
                <div class="owl-detail-title">${g(I.senderName)}</div>
                <div class="owl-detail-sub hs-glance-strip">
                  <span class="hs-glance-chip">🦉 ${g(I.owlName)}</span>
                  <span class="hs-glance-chip is-gold" title="Giao liên tiếp 3 đơn nhận thưởng chuỗi +20% Sickle và +1 Phân Ủ Thảo Dược">🔥 ${z}/3 · +20%🪙 +1🌿</span>
                </div>
              </div>
              <div class="owl-detail-actions">
                <button type="button" id="btnTrashOwlOrder" class="brass-btn" title="Xé đơn miễn phí không giới hạn lượt (nhận đơn mới sau 5 phút)">
                  🧹 Xé (5p)
                </button>
                <button type="button" id="btnRefreshOwlOrder" class="brass-btn" ${e.sim.getOwlRerollsLeft()>0?`title="Đổi đơn tức thì (còn ${e.sim.getOwlRerollsLeft()} lượt hôm nay)"`:'disabled title="Hết lượt đổi tức thì hôm nay — vẫn có thể Xé đơn (5p) miễn phí!"'}>
                  ${e.sim.getOwlRerollsLeft()>0?`🔄 Đổi (${e.sim.getOwlRerollsLeft()})`:"Hết đổi ngay"}
                </button>
              </div>
            </div>

            <div class="owl-req-list">
              ${I.requirements.map((G,U)=>{const w=ce(G.itemId),D=e.sim.getFarmItemCount(G.itemId),_=e.sim.ensureNeighborSocial(),j=Math.max(0,Zt-_.dailyOwlHelpRequestedCount),K=e.sim.getOwlRequirementHelpState(I.id,U),Q=!!K?.fulfilledAt,X=e.sim.state.sandboxMode||Q||D>=G.qty,se=Q?`<span class="owl-help-tag done">✓ ${g(K?.helperEmoji??"🦉")}</span>`:K?'<span class="owl-help-tag waiting">🦉 Đang gọi...</span>':X?'<span class="owl-req-status">✓</span>':`<div class="owl-req-actions">
                            <button type="button" class="brass-btn owl-ask-help-btn" data-jump-owl-item="${g(G.itemId)}" title="Dẫn tới ruộng hoặc xưởng sản xuất món này">→ Tìm</button>
                            <button type="button" class="brass-btn owl-ask-help-btn" data-ask-owl-help="${U}" ${j<=0?"disabled":""} title="Nhờ bạn">🤝 Nhờ (${j})</button>
                          </div>`;return`
                    <div class="owl-req-row ${X?"ok":"lack"}">
                      <img src="${w.iconSrc}" alt="${g(w.name)}" class="owl-req-img" />
                      <div class="owl-req-meta">
                        <div class="owl-req-name">${g(w.name)}</div>
                        <div class="owl-req-count">${Q?"✓":`${e.sim.state.sandboxMode?"∞":D}/${G.qty}`}</div>
                      </div>
                      ${se}
                    </div>
                  `}).join("")}
            </div>

            <div class="owl-reward-box">
              <div class="owl-reward-pills">
                <span class="owl-rew-pill gold">🪙 +${I.rewardSickle}</span>
                <span class="owl-rew-pill xp">⭐ +${I.rewardXp+(F?.bonusXp??0)}</span>
                ${F?.hasSpotlight?`<span class="owl-rew-pill plug">${Y("prop_ribbon_unveil")} +${F.bonusCompost}🌿</span>`:""}
                ${I.rewardMugglePlug?`<span class="owl-rew-pill plug">🔌 +${I.rewardMugglePlug}</span>`:""}
                ${(I.isFeastMarquee||(i.ordersDelivered+1)%3===0)&&e.sim.getPhoenixTalismanCount()<We?`<span class="owl-rew-pill plug">${Y("beast_phoenix")} +1</span>`:""}
              </div>
            </div>
          </div>
        `},$=(I,L)=>{I.querySelector("#btnTrashOwlOrder")?.addEventListener("click",()=>{if(L){const O=e.sim.trashFarmOwlOrder(L.id);e.showToast(O.msg,O.ok?"🧹":"⚠️"),ve(e)}}),I.querySelector("#btnRestoreTrashedOwlOrder")?.addEventListener("click",()=>{if(L){const O=e.sim.instantRestoreTrashedOwlOrder(L.id);e.showToast(O.msg,O.ok?"🦉":"⏳"),ve(e),e.refreshHeader()}}),I.querySelector("#btnRefreshOwlOrder")?.addEventListener("click",()=>{L&&(e.sim.refreshFarmOwlOrder(L.id),e.selectedOwlOrderId=null,ve(e))}),I.querySelectorAll("[data-ask-owl-help]").forEach(O=>{O.addEventListener("click",()=>{if(!L)return;const F=Number(O.dataset.askOwlHelp);if(!Number.isFinite(F))return;const G=e.sim.requestPlayerOwlCrateHelp(L.id,F);G.ok||e.showToast(G.msg,"⚠️"),ve(e)})}),I.querySelectorAll("[data-jump-owl-item]").forEach(O=>{O.addEventListener("click",()=>{const F=O.dataset.jumpOwlItem;e.root.querySelector("#questDialog")?.close(),e.jumpToMissingFarmItem(F)})})},V=u(k);t.innerHTML=`
        ${f}
        <div class="owl-pinboard-shell">
          <div class="owl-pinboard-grid">
            <div class="owl-pin-notes-col">${C}</div>
            ${V}
          </div>
          <div class="owl-cta-bar">
            <button
              type="button"
              id="btnSendOwlOrder"
              class="owl-green-send-btn ${N?"ready":"not-ready"}"
            >
              ${q?"⏳ Gọi đơn (1 Cát)":N?"Giao hàng":"Mở Kho"}
            </button>
          </div>
        </div>
      `,t.querySelectorAll("[data-qtab]").forEach(I=>{I.addEventListener("click",()=>{e.activeQuestTab=I.dataset.qtab,ve(e)})}),t.querySelectorAll("[data-select-owl]").forEach(I=>{I.addEventListener("click",()=>{const L=I.dataset.selectOwl??null;if(!L||L===e.selectedOwlOrderId)return;e.selectedOwlOrderId=L;const F=e.sim.ensureFarmBarn().owlOrders.find(w=>w.id===L),G=t.querySelector(".owl-detail-sheet"),U=t.querySelector("#btnSendOwlOrder");if(F&&G&&U){t.querySelectorAll("[data-select-owl]").forEach(j=>{j.classList.toggle("selected",j.dataset.selectOwl===L)}),G.outerHTML=u(F);const w=t.querySelector(".owl-detail-sheet");w&&$(w,F);const D=!!(F.trashedUntilAt&&F.trashedUntilAt>Date.now()),_=!D&&e.sim.canFulfillFarmOwlOrder(F);U.classList.toggle("ready",_),U.classList.toggle("not-ready",!_),U.textContent=D?"⏳ Gọi đơn (1 Cát)":_?"Giao hàng":"Mở Kho";return}ve(e)})}),$(t,k),t.querySelector("#btnSendOwlOrder")?.addEventListener("click",()=>{const I=e.sim.ensureFarmBarn(),L=I.owlOrders.find(F=>F.id===e.selectedOwlOrderId)??I.owlOrders[0];if(!L)return;if(L.trashedUntilAt&&L.trashedUntilAt>Date.now()){const F=e.sim.instantRestoreTrashedOwlOrder(L.id);e.showToast(F.msg,F.ok?"🦉":"⏳"),ve(e),e.refreshHeader();return}if(!e.sim.canFulfillFarmOwlOrder(L)){const F=e.sim.fulfillFarmOwlOrder(L.id);e.showToast(F.msg,"🧺"),e.root.querySelector("#questDialog").close(),e.openWorkshopDialog("barn");return}const O=e.sim.fulfillFarmOwlOrder(L.id);O.ok&&(En(),e.showToast(O.msg,"🦉")),e.selectedOwlOrderId=null,ve(e)});return}const y=Date.now(),R=(p,k,q=!1,N=!1)=>{const z=Math.min(100,Math.round(p.progress/Math.max(1,p.targetAmount)*100)),C=q&&p.dialogue?p.dialogue.length>72?`<details class="hs-glance-details"><summary>${Y("m3_piece_scroll")} Lời nhắn cốt truyện</summary><p>${g(p.dialogue)}</p></details>`:`<div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.35;">${g(p.dialogue)}</div>`:"",u=N&&!p.completed&&!p.claimed&&p.rerollCooldownUntil&&p.rerollCooldownUntil>y?Math.ceil((p.rerollCooldownUntil-y)/1e3):0,$=N&&!p.completed&&!p.claimed?`<button type="button" data-garden-reroll="${g(p.id)}" class="brass-btn" ${u>0?"disabled":""} style="padding:4px 9px;font-size:11px;min-height:30px;margin-top:6px;" title="Đổi sang một nhiệm vụ làm vườn khác (hồi chiêu 2 phút)">${u>0?`⏳ ${pe(u)}`:"↻ Đổi việc"}</button>`:"";return`
        <div class="quest-card-mini" style="color:var(--ink);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <span class="hs-card-title" style="color:var(--ink);">${g(p.giverEmoji)} ${g(p.title)}</span>
            <span class="hs-glance-chip">${g(k)}</span>
          </div>
          ${C}
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${z}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
            <span class="hs-glance-chip ${p.completed?"is-ok":""}">${Math.min(p.progress,p.targetAmount)}/${p.targetAmount}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip is-gold">🪙 +${p.rewardSickle}</span>
              <span class="hs-glance-chip">⭐ +${p.rewardXp}</span>
              ${p.rewardFarmXp&&p.rewardFarmXp>0?`<span class="hs-glance-chip is-ok">🌾 +${p.rewardFarmXp}</span>`:""}
              ${p.rewardTimeSand>0?`<span class="hs-glance-chip is-gold">⏳ +${p.rewardTimeSand}</span>`:""}
            </div>
          </div>
          ${p.claimed?'<div style="margin-top:6px;font-size:12px;color:#15803d;font-weight:700;">✓ Đã nhận</div>':p.completed?`<button type="button" data-modal-claim="${g(p.id)}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">🎁 Nhận</button>`:q?`<button id="btnModalStarStory" type="button" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">${g(n.shortLabel)}</button>`:$}
        </div>
      `},l=e.sim.getRequiredLevelTrial(),v=e.sim.getWinsProgressForCurrentLevel(),b=p=>{const k=e.sim.getDisciplineStageInfo(p);return k.isMaxed?`👑${k.maxStage}`:`${k.currentStage}/${k.maxStage}`},M=l&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="hs-card-title">
              🔥 Đề Cử (${v.current}/${v.required}): ${l.icon} ${g(l.shortVi)} (${b(l.kind)})
            </div>
            <button type="button" data-modal-open-trial="${l.kind}" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">▶️ Chơi</button>
          </div>
        </div>
      `:"",B=s?`Ch.${s.chapter??1} · ${e.sim.state.storyQuestIndex+1}/${Ra.length}`:"",P=e.sim.getYuleEventStatus(),A=P.dayDef?.main,H=P.day>0&&P.claimedMainDays.includes(P.day),h=A?ks(e.sim.state,A):0,S=!!(A&&h>=A.amount),E=A?Math.min(100,Math.round(h/Math.max(1,A.amount)*100)):0,x=P.dayDef?.side.map(p=>{const k=P.claimedSideTaskIds.includes(p.id),q=ks(e.sim.state,p),N=q>=p.amount;return`<div class="quest-card-mini" style="padding:9px;margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:12px;font-weight:700;">${g(p.titleVi)} <span style="color:var(--ink-soft);">(${Math.min(q,p.amount)}/${p.amount} • +${p.rewardSickles.toLocaleString("vi-VN")} 🪙)</span></span>${k?'<span style="color:#15803d;font-weight:800;">✓</span>':`<button type="button" class="brass-btn ${N?"gold-cta":""}" data-yule-side="${g(p.id)}" style="padding:4px 8px;font-size:11px;${N?"":"opacity:0.62;"}">Nhận</button>`}</div>`}).join("")??"",m=P.active&&A?`<div class="quest-card-mini" style="padding:12px;border:1px solid #d97706;background:linear-gradient(135deg,rgba(254,243,199,.9),rgba(219,234,254,.8));"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;"><strong>${Y("yule_blue_spruce_starlight")} Yule • Ngày ${P.day}/36</strong><span class="hs-glance-chip">${g(P.dayDef?.titleVi??"")}</span></div><div style="font-size:13px;font-weight:800;margin-top:7px;">${g(A.titleVi)}</div><div class="quest-bar"><div class="quest-bar-fill" style="width:${E}%"></div></div><div style="font-size:11px;color:var(--ink-soft);margin-top:3px;">${Math.min(h,A.amount)}/${A.amount}</div>${H?'<div style="margin-top:7px;color:#15803d;font-weight:800;">✓ Đã nhận phần thưởng ngày</div>':`<button type="button" data-yule-main="${P.day}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;${S?"":"opacity:0.65;"}">🎁 Nhận phần thưởng ngày</button>`}<div class="hs-glance-strip" style="margin-top:9px;"><span class="hs-glance-chip">🎄 NV phụ</span><span class="hs-glance-chip is-gold" title="Mỗi nhiệm vụ phụ thưởng tối đa 5.000 Sickle">🪙 ≤5.000/việc</span></div>${x}</div>`:"",T=o>0?`<button type="button" id="btnClaimAllReadyQuests" class="brass-btn gold-cta" style="width:100%;margin-bottom:10px;padding:10px 14px;font-size:14px;">🎁 Nhận Tất Cả (${o})</button>`:"";t.innerHTML=`
      ${f}
      ${T}
      ${m}
      ${M}
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px;margin-bottom:6px;">
        <h3 class="hs-section-title" style="margin:0;">🌾 Làm Vườn Liên Hoàn</h3>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip is-ok">🌱 4 ô tự đổi mới</span>
          <span class="hs-glance-chip is-gold" title="Cứ hoàn thành 5 Nhiệm Vụ Làm Vườn nhận ngay +2 Sao Phép Thuật, Sương Mai, Phân Ủ &amp; Cát Thời Gian">🎁 Rương ${a.streakToChest}/${a.milestoneEvery} · +2🌟</span>
          ${a.completedTotal>0?`<span class="hs-glance-chip">✓ ${a.completedTotal}</span>`:""}
        </div>
      </div>
      <div class="grid-2col" data-garden-quests-grid="1">
        ${a.quests.map(p=>R(p,"Làm vườn",!1,!0)).join("")}
      </div>

      <h3 class="hs-section-title" style="margin-top:14px;">📖 Cốt Truyện</h3>
      ${s?R(s,B,!0):'<div class="quest-card-mini">🎉 Đã hoàn thành!</div>'}

      <h3 class="hs-section-title" style="margin-top:14px;">📰 Hàng Ngày (${e.sim.state.dailyQuests.length} việc)</h3>
      <div class="grid-2col">
        ${e.sim.state.dailyQuests.map(p=>R(p,`⏳ ${re(nn())}`)).join("")}
      </div>
    `,t.querySelector("#btnClaimAllReadyQuests")?.addEventListener("click",()=>{e.sim.claimAllReadyQuests().claimedCount>0&&(ve(e),e.refreshHeader())}),t.querySelectorAll("[data-qtab]").forEach(p=>{p.addEventListener("click",()=>{e.activeQuestTab=p.dataset.qtab,ve(e)})}),t.querySelectorAll("[data-modal-open-trial]").forEach(p=>{p.addEventListener("click",()=>{const k=p.dataset.modalOpenTrial;e.root.querySelector("#questDialog")?.close(),e.openTrialMinigame(k)})}),t.querySelector("[data-yule-main]")?.addEventListener("click",()=>{const p=Number(t.querySelector("[data-yule-main]")?.dataset.yuleMain),k=e.sim.claimYuleMainDay(p);e.showToast(k.msg,k.ok?"🎄":"⚠️"),ve(e)}),t.querySelectorAll("[data-yule-side]").forEach(p=>{p.addEventListener("click",()=>{const k=e.sim.claimYuleSideTask(p.dataset.yuleSide);e.showToast(k.msg,k.ok?"🪙":"⚠️"),ve(e)})}),t.querySelectorAll("[data-modal-claim]").forEach(p=>{p.addEventListener("click",()=>{e.sim.claimQuest(p.dataset.modalClaim),ve(e),e.refreshHeader()})}),t.querySelectorAll("[data-garden-reroll]").forEach(p=>{p.addEventListener("click",()=>{const k=e.sim.rerollGardenQuest(p.dataset.gardenReroll);e.showToast(k.msg,k.ok?"🌱":"⏳"),ve(e)})}),t.querySelector("#btnModalStarStory")?.addEventListener("click",()=>{const p=e.sim.completeStoryStepWithStar();p.ok?(typeof p.placedGx=="number"&&typeof p.placedGy=="number"&&he(e.cam,p.placedGx,p.placedGy),ve(e)):(e.showToast(p.msg,p.reason==="missing_gold"?"🪙":p.reason==="locked_level"?"🔒":"🌟"),p.reason==="open_match3"&&(e.root.querySelector("#questDialog").close(),e.openTrialMinigame()))})}let at="zones";function Ds(e){const t=e.root.querySelector("#roadmapDialogContent"),i=t.dataset.activeRmTab??"",s=pt(t),n=new Set(e.sim.state.unlockedZones),a=e.sim.getRequiredLevelTrial(),c=dt.filter(f=>n.has(f.id)||e.sim.state.sandboxMode).length,o=`
      <div class="hs-tabs" role="tablist" aria-label="Bản Đồ &amp; Lộ Trình">
        <button type="button" role="tab" data-rmtab="zones" aria-selected="${at==="zones"}" class="hs-tab">Vùng đất <span class="hs-tab-badge">${c}/${dt.length}</span></button>
        <button type="button" role="tab" data-rmtab="milestones" aria-selected="${at==="milestones"}" class="hs-tab">Cột mốc <span class="hs-tab-badge">Lv.${e.sim.state.level}</span></button>
      </div>
    `,r=a&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?(()=>{const f=e.sim.getWinsProgressForCurrentLevel();return`<div class="quest-card-mini trial-quest-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="hs-card-title">
                🔥 Đề Cử Lv.${e.sim.state.level} (${f.current}/${f.required}): ${a.icon} ${g(a.shortVi)}
              </div>
              <button type="button" id="btnRoadmapPlayTrial" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">
                ▶️ Chơi
              </button>
            </div>`})():"";let d="";if(at==="zones"){const f=dt.map(y=>{const R=n.has(y.id)||e.sim.state.sandboxMode,l=!R&&e.sim.state.level>=y.unlockLevel,v=ds(y);return`
          <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div class="hs-card-title">${R?"✅":"🌫️"} ${y.name}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
              <span>Lv.${y.unlockLevel} · ${v>0?`🌟 ${v}`:"✓"}</span>
              <div style="display:flex;gap:5px;">
                <button type="button" data-cam-zone="${y.id}" class="brass-btn" style="padding:4px 8px;font-size:12px;">👁️ Xem</button>
                ${l?`<button type="button" data-unlock-zone="${y.id}" class="brass-btn gold-cta" style="padding:4px 8px;font-size:12px;">🔓 Mở</button>`:""}
              </div>
            </div>
          </div>
        `}).join("");d=`${r}<div class="grid-2col">${f}</div>`}else d=`
        <div class="hs-card-list">
          ${Na.filter(y=>y.unlockedItemIds.length>0||y.unlockedZoneId||y.milestoneNote||y.level%10===0).map(y=>{const R=e.sim.state.level>=y.level,l=y.unlockedItemIds.map(v=>ie(v)?.name).filter(Boolean).join(", ");return`
                <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:10px;opacity:${R?"1":"0.78"};">
                  <div>
                    <span style="font-weight:700;font-size:13px;">${R?"🌟":"🔒"} Lv.${y.level}</span>
                    ${l?`<span style="font-size:12px;margin-left:6px;">${l}</span>`:""}
                  </div>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;">+🪙${y.rewardSickle}</span>
                </div>
              `}).join("")}
        </div>
      `;t.innerHTML=o+d,t.dataset.activeRmTab=at,Ke(t,s,!!(i&&i!==at)),t.querySelectorAll("[data-rmtab]").forEach(f=>{f.addEventListener("click",()=>{at=f.dataset.rmtab==="milestones"?"milestones":"zones",Ds(e)})}),t.querySelector("#btnRoadmapPlayTrial")?.addEventListener("click",()=>{e.root.querySelector("#roadmapDialog")?.close(),e.openTrialMinigame()}),t.querySelectorAll("[data-cam-zone]").forEach(f=>{f.addEventListener("click",()=>{const y=Vs(f.dataset.camZone);he(e.cam,(y.x1+y.x2)*.5,(y.y1+y.y2)*.5),e.root.querySelector("#roadmapDialog").close()})}),t.querySelectorAll("[data-unlock-zone]").forEach(f=>{f.addEventListener("click",()=>{const y=e.sim.unlockZone(f.dataset.unlockZone);e.showToast(y.msg,y.ok?"✨":"🔒"),Ds(e)})})}function Fe(e,t,i,s,n=i.length,a=i.length){const c=i.map(([o,r])=>`<button type="button" data-${t}="${o}" data-active="${o===s}" aria-pressed="${o===s}">${r}</button>`).join("");return`<div class="hs-set-row"><span class="hs-set-k">${e}</span><div class="hs-seg" role="group" aria-label="${e}" style="--hs-seg-cols:${n};--hs-seg-wide:${a}">${c}</div></div>`}function we(e){const t=e.root.querySelector("#settingsDialogContent"),i=pt(t),s=e.sim.state,n=e.sprites?e.sprites.isToonEnabled():!0,a=e.getEffectiveA11ySettings(),c=typeof window<"u"&&!1,o=[{key:"master",label:"Tổng"},{key:"music",label:"Nhạc nền"},{key:"sfx",label:"Hiệu ứng"},{key:"voice",label:"Giọng đọc"}],r=Object.values(s.stashedDecorInventory??{}).reduce((d,f)=>d+f,0);t.innerHTML=`
      <div class="quest-card-mini">
        <h3 class="hs-section-title">Âm thanh</h3>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label class="switch-row">
            <span>Nhạc nền</span>
            <input id="swBgm" type="checkbox" switch ${s.settings.bgmEnabled?"checked":""} />
          </label>
          <label class="switch-row">
            <span>Hiệu ứng</span>
            <input id="swSfx" type="checkbox" switch ${s.settings.soundEnabled?"checked":""} />
          </label>
          ${o.map(d=>{const f=Math.round((a.volumes[d.key]??.85)*100);return`
                <label class="aaa-slider-row" style="font-size:12px;font-weight:700;">
                  <span>${d.label}</span>
                  <input type="range" min="0" max="100" value="${f}" data-vol-bus="${d.key}" />
                  <span data-vol-val="${d.key}">${f}%</span>
                </label>
              `}).join("")}
        </div>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Hiển thị &amp; Trợ năng</h3>
        ${Fe("Kiểu vẽ","toon",[["on","Viền nâu"],["off","2.5D"]],n?"on":"off")}
        ${Fe("Đồ hoạ","renderer-mode",[["webgl2","WebGL2"],["canvas","Cổ điển"]],s.settings.rendererMode??"webgl2")}
        ${Fe("Giáng Sinh","yule-theme-mode",[["auto","Tự động"],["on","Luôn bật"],["off","Tắt"]],s.settings.yuleThemeMode??"auto")}
        ${Fe("Chế độ màu","cb-mode",[["none","Mặc định"],["protanopia","Đỏ-Lục"],["deuteranopia","Lục-Đỏ"],["tritanopia","Xanh-Vàng"]],a.colorblindMode,2,4)}
        ${Fe("Cỡ chữ","font-scale",[["100","100%"],["125","125%"],["150","150%"]],String(a.fontScale))}
        <label class="switch-row">
          <span>Tương phản cao</span>
          <input id="swHighContrast" type="checkbox" switch ${a.highContrast?"checked":""} />
        </label>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Bầu trời &amp; Nhịp độ</h3>
        ${Fe("Giờ","time",[["realtime","Tự động"],["dawn","Bình minh"],["day","Ngày"],["dusk","Chiều"],["night","Đêm"]],s.settings.timeOverride,3)}
        ${Fe("Lễ hội","fest",[["auto","Tự động"],["lunar_tet","Tết Việt"],["mid_autumn","Trung Thu"],["halloween","Halloween"],["christmas","Giáng Sinh"],["quidditch_cup","Quidditch"]],s.settings.activeFestival,3,6)}
        ${Fe("Thời tiết","weather",[["auto","Tự động"],["clear","Nắng"],["cloudy","Mây"],["rain","Mưa"],["storm","Giông"],["snow","Tuyết"],["fog","Sương"]],s.settings.weatherOverride,4,7)}
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Điền trang &amp; Cẩm nang</h3>
        <div class="aaa-slot-grid" style="margin-bottom:8px;">
          ${["layout_1","layout_2","layout_3"].map((d,f)=>{const y=s.layoutPresets?.[d];return`
                <div class="aaa-slot-card">
                  <div style="font-size:12px;font-weight:700;">${y?g(y.label):`Bản vẽ #${f+1}`}</div>
                  <div style="font-size:11px;color:var(--ink-soft);">${y?`${y.placements.length} công trình`:"Trống"}</div>
                  <div style="display:flex;gap:5px;">
                    <button type="button" data-save-layout="${d}" class="brass-btn" style="flex:1;padding:4px 6px;font-size:12px;">Lưu</button>
                    <button type="button" data-load-layout="${d}" ${y?"":"disabled"} class="brass-btn ${y?"gold-cta":""}" style="flex:1;padding:4px 6px;font-size:12px;">Dùng</button>
                  </div>
                </div>
              `}).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <button id="btnStashDecor" type="button" class="brass-btn" style="font-size:12px;">Cất trang trí</button>
          <button id="btnRestoreDecor" type="button" class="brass-btn ${r>0?"gold-cta":""}" ${r>0?"":"disabled"} style="font-size:12px;">
            Bày lại (${r})
          </button>
          <button id="btnReplayTutorial" type="button" class="brass-btn gold-cta" style="font-size:12px;">
            Hướng dẫn
          </button>
          <button id="btnResetPark" type="button" class="brass-btn" style="font-size:12px;border-color:var(--aaa-danger-border);color:var(--aaa-danger-ink);">
            Chơi lại
          </button>
        </div>
        <div style="font-size:12px;color:var(--ink-soft);">Đã tự lưu trên HPVN.</div>
        ${c?`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                <label class="switch-row" style="width:100%;">
                  <span>Sandbox (Dev)</span>
                  <input id="swSandbox" type="checkbox" switch ${s.sandboxMode?"checked":""} />
                </label>
                <button id="btnPreview100" type="button" class="brass-btn" style="font-size:12px;">${e.sim.isHeadmasterPreview?"Về Save":"Xem Lv.100"}</button>
                <button id="btnTestFireworks" type="button" class="brass-btn" style="font-size:12px;">Pháo hoa</button>
                <button id="btnTestEscape" type="button" class="brass-btn" style="font-size:12px;">Thả Niffler</button>
              </div>`:""}
      </div>
    `,Ke(t,i),"switch"in HTMLInputElement.prototype||ba(()=>import("./vendor-B68GU3Ns.js"),[]).catch(()=>{}),t.querySelector("#swBgm")?.addEventListener("change",d=>{s.settings.bgmEnabled=d.currentTarget.checked,e.sim.audio.bgmEnabled=s.settings.bgmEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSfx")?.addEventListener("change",d=>{s.settings.soundEnabled=d.currentTarget.checked,e.sim.audio.enabled=s.settings.soundEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSandbox")?.addEventListener("change",d=>{typeof window<"u"}),t.querySelectorAll("[data-time]").forEach(d=>{d.addEventListener("click",()=>{s.settings.timeOverride=d.dataset.time,e.sim.saveToStorage(),e.refreshHeader(),we(e)})}),t.querySelectorAll("[data-fest]").forEach(d=>{d.addEventListener("click",()=>{s.settings.activeFestival=d.dataset.fest,e.sim.saveToStorage(),e.refreshHeader(),we(e)})}),t.querySelectorAll("[data-weather]").forEach(d=>{d.addEventListener("click",()=>{s.settings.weatherOverride=d.dataset.weather,e.sim.saveToStorage(),e.refreshHeader(),we(e)})}),t.querySelectorAll("[data-toon]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.toon==="on";e.sim.state.settings.toonEnabled=f,e.sim.saveToStorage(),we(e),(e.sprites?e.sprites.setToonEnabledAsync(f):Promise.resolve()).then(()=>{e.sim.state.settings.toonEnabled===f&&(typeof window<"u"&&window.dispatchEvent(new CustomEvent("hangsoc:toon-changed")),e.refreshAll())})})}),t.querySelectorAll("[data-renderer-mode]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.rendererMode;(f==="webgl2"||f==="canvas")&&(s.settings.rendererMode=f,e.sim.saveToStorage(),e.refreshAll(),we(e))})}),t.querySelectorAll("[data-yule-theme-mode]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.yuleThemeMode;(f==="auto"||f==="on"||f==="off")&&(s.settings.yuleThemeMode=f,typeof document<"u"&&(document.documentElement.dataset.yuleTheme=e.sim.isYuleVisualThemeActive()||e.sim.isWinterMainMapActive()?"true":"false"),e.sim.saveToStorage(),e.refreshAll(),we(e))})}),t.querySelector("#btnReplayTutorial")?.addEventListener("click",()=>{e.root.querySelector("#settingsDialog").close(),e.tutorialMinimized=!1,e.lastFocusedTutorialStepKey="",e.sim.restartTutorial(),e.panCameraToTutorialTarget(),e.refreshAll()}),t.querySelector("#btnPreview100")?.addEventListener("click",()=>{e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.toggleHeadmasterPreview(100),e.refreshAll(),we(e)}),t.querySelector("#btnResetPark")?.addEventListener("click",()=>{window.confirm("Bạn có chắc muốn khởi tạo lại Trang Trại Hang Sóc từ đầu không?")&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.resetNewGame(),he(e.cam,18,24.5),e.root.querySelector("#settingsDialog").close(),e.showToast("Chào mừng trở lại Trang Trại Hang Sóc bình yên!","🏡"))}),t.querySelectorAll("[data-vol-bus]").forEach(d=>{d.addEventListener("input",()=>{const f=d.dataset.volBus,y=Math.max(0,Math.min(1,Number(d.value)/100)),R=e.getEffectiveA11ySettings();R.volumes[f]=y,s.a11ySettings=R;const l=t.querySelector(`[data-vol-val="${f}"]`);l&&(l.textContent=`${Math.round(y*100)}%`),e.applyStoredA11ySettings(),e.sim.saveToStorage()})}),t.querySelectorAll("[data-cb-mode]").forEach(d=>{d.addEventListener("click",()=>{const f=e.getEffectiveA11ySettings();f.colorblindMode=d.dataset.cbMode,s.a11ySettings=f,e.applyStoredA11ySettings(),e.sim.saveToStorage(),we(e)})}),t.querySelectorAll("[data-font-scale]").forEach(d=>{d.addEventListener("click",()=>{const f=e.getEffectiveA11ySettings();f.fontScale=Number(d.dataset.fontScale),s.a11ySettings=f,e.applyStoredA11ySettings(),e.sim.saveToStorage(),we(e)})}),t.querySelector("#swHighContrast")?.addEventListener("change",d=>{const f=e.getEffectiveA11ySettings();f.highContrast=d.currentTarget.checked,s.a11ySettings=f,e.applyStoredA11ySettings(),e.sim.saveToStorage()}),t.querySelectorAll("[data-save-layout]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.saveLayout,y=e.sim.saveLayoutPreset(f);e.showToast(`📐 Đã lưu "${y.label}" (${y.placements.length} công trình)!`,"📐"),we(e)})}),t.querySelectorAll("[data-load-layout]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.loadLayout,y=e.sim.applyLayoutPreset(f);e.showToast(y.msg,y.ok?"📐":"⚠️"),e.refreshAll(),we(e)})}),t.querySelector("#btnStashDecor")?.addEventListener("click",()=>{const d=e.sim.stashAllDecorItems();e.showToast(d.msg,d.ok?"📦":"⚠️"),e.refreshAll(),we(e)}),t.querySelector("#btnRestoreDecor")?.addEventListener("click",()=>{const d=e.sim.restoreAllStashedDecor();e.showToast(d.msg,d.ok?"🌸":"⚠️"),e.refreshAll(),we(e)}),t.querySelectorAll("[data-save-slot]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.saveSlot,y=e.sim.saveNamedProfileSlot(f);e.showToast(`💾 Đã ghi ${y.label} (Cấp ${y.level})!`,"💾"),we(e)})}),t.querySelectorAll("[data-load-slot]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.loadSlot,y=e.sim.loadNamedProfileSlot(f);y.ok&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.applyStoredA11ySettings(),e.refreshAll(),e.root.querySelector("#settingsDialog").close()),e.showToast(y.msg,y.ok?"📂":"⚠️")})})}async function wi(e){return!1}const la=()=>Ta?.uid??"hpvn-local",Ti=e=>{},Ci=e=>!1,Bt={Gryffindor:"🦁 Gryffindor",Ravenclaw:"🦅 Ravenclaw",Hufflepuff:"🦡 Hufflepuff",Slytherin:"🐍 Slytherin"},Rs={clear:"Nắng ấm",cloudy:"Mây nhẹ",rain:"Mưa phùn",storm:"Giông phép",snow:"Tuyết rơi",fog:"Sương mù",fireflies:"Đom đóm",dawn:"Bình minh",day:"Ngày",dusk:"Chiều",night:"Đêm"},ns={Gryffindor:"🦁",Ravenclaw:"🦅",Hufflepuff:"🦡",Slytherin:"🐍"};function bs(e){return e.sim.getPlayerHouse()}function lt(e,t,i=""){const s=bn(e),n=(t||"🧙").trim().slice(0,2);return s?`<span class="floo-avatar-shell ${i}"><img src="${g(s)}" alt="" class="floo-avatar-img" loading="lazy" /><span class="floo-avatar-fallback hidden">${g(n)}</span></span>`:`<span class="floo-avatar-shell ${i}"><span class="floo-avatar-fallback">${g(n)}</span></span>`}function ca(e){e.querySelectorAll("img.floo-avatar-img").forEach(t=>{t.addEventListener("error",()=>{t.classList.add("hidden"),t.nextElementSibling?.classList.remove("hidden")},{once:!0})})}function is(e){const t=e.sim.ensureNeighborSocial(),i=bs(e),s=t.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";return{parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",playerName:s,level:e.sim.state.level,house:i,keeperTitle:cs(e.sim.state.level),magicStars:e.sim.state.match3?.stars??0,buildingsCount:e.sim.state.buildings.length,unlockedZonesCount:e.sim.state.unlockedZones.length,weatherMode:e.sim.state.settings.weatherOverride||"clear",atmosphereMode:e.sim.state.settings.timeOverride||"day",theme:t.postcardTheme||"classic_burrow"}}function us(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0),le(e),e.inspectSelection=null,e.rideCamUid=null,e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.closeHudPopovers()}function ki(e,t){if(!t||typeof t!="object")return;const i=t,s=e.sim.ensureNeighborSocial();let n=!1;typeof i.uid=="string"&&i.uid.trim()&&Ti(i.uid);const a=typeof i.garden?.progression?.friendCode=="string"&&i.garden.progression.friendCode.trim()||(i.profile&&typeof i.profile=="object"&&typeof i.profile.friendCode=="string"?String(i.profile.friendCode).trim():"");if(a&&s.playerFriendCode!==a&&(s.playerFriendCode=a,n=!0),i.wallet&&typeof i.wallet.spendable=="number"&&Number.isFinite(i.wallet.spendable)){const r=e.sim.homeStateWhileVisiting??e.sim.state,d=Math.max(0,Math.floor(i.wallet.spendable));if(!r.sandboxMode&&!r.sandboxTainted&&!e.sim.isHeadmasterPreview){const f=!!i.receipt,y=Ci();(f||y||d>=r.galleons)&&r.galleons!==d&&(d>r.galleons&&(e.sim.pendingInboxSickles+=d-r.galleons),r.galleons=d,e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=d),n=!0)}}const c=i.profile&&typeof i.profile=="object"?i.profile:null;if(c){const r=typeof c.username=="string"?c.username.trim():"";r&&r!=="Phù Thủy Hang Sóc"&&r!=="Trang Trại Hang Sóc"&&!s.playerDisplayName&&(s.playerDisplayName=r,n=!0);const d=typeof c.avatarUrl=="string"?c.avatarUrl.trim():"";d&&s.playerAvatarUrl!==d&&(s.playerAvatarUrl=d,n=!0)}const o=i.daily&&typeof i.daily=="object"?i.daily:null;if(o&&typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(qe,Math.floor(o.helpsLeft)));const r=Math.max(0,qe-e.flooHelpsLeft);r>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=r,n=!0)}if(Array.isArray(i.helpers)&&i.helpers.length>0){e.flooHelpersToday=i.helpers.map(d=>({uid:String(d.uid||""),name:String(d.name||"Bạn HPVN"),avatarEmoji:d.avatarEmoji,avatarUrl:d.avatarUrl,at:Number(d.at||0)}));const r=ln(e.flooHelpersToday,s.lastSeenHelperAt??0);r&&r.textVi&&r.seenAt>(s.lastSeenHelperAt??0)&&(s.lastSeenHelperAt=r.seenAt,n=!0,e.showToast(r.textVi,"🤝"))}n&&(e.sim.saveToStorage(),e.refreshAll())}async function Dt(e,t=!1){if(e.flooLoading)return;const i=Date.now();if(!t&&e.flooLastLoadedAt>0&&i-e.flooLastLoadedAt<8e3)return;e.flooLoading=!0;const s=e.sim.ensureNeighborSocial(),n=bs(e),a=s.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";try{const c=!!e.sim.state.sandboxMode||!!e.sim.state.sandboxTainted||!!e.sim.isHeadmasterPreview;c||wi(e.sim.state).catch(()=>{}),!e.sim.isVisitingNeighbor&&!c&&await Ve.authoritativeClient.syncProfile({playerName:a,parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",avatarUrl:s.playerAvatarUrl||"",avatarEmoji:ns[n],house:n,level:e.sim.state.level,scene:{weather:e.sim.state.settings.weatherOverride==="auto"?"clear":e.sim.state.settings.weatherOverride,atmosphere:e.sim.state.settings.timeOverride==="realtime"?"day":e.sim.state.settings.timeOverride,event:"harvest_feast"}}).then(f=>ki(e,f)).catch(()=>{});const o=await Ve.authoritativeClient.visit({});if(typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(qe,Math.floor(o.helpsLeft)));const f=Math.max(0,qe-e.flooHelpsLeft);f>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=f)}const r=Array.isArray(o.visits)?o.visits:[],d=qt(r,Date.now());e.flooDirectoryRows=d,e.flooQueueRows.length===0&&(e.flooQueueRows=d),e.flooLastLoadedAt=Date.now(),e.sim.syncFlooDirectoryMembers(d,la())}catch{}finally{e.flooLoading=!1;const c=e.root.querySelector("#neighborDialog"),o=document.activeElement?.id??"";c?.open&&o!=="inpFlooDisplayName"&&be(e),e.renderVisitorDockBar()}}let Wt=!1;function os(e){if(Wt)return;Wt=!0;const t=e.root.querySelectorAll("#btnPostcardShareFloo, #btnFlooQuickInvite, #btnHonorShareFloo");t.forEach(s=>s.disabled=!0);const i=is(e);Fs().then(()=>Kt(_s(e.gameCanvas,i),`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`)).then(()=>{const s=e.sim.recordFlooShareOrPostcard("shareFloo");e.showToast(s.msg,"🔥")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{Wt=!1,t.forEach(s=>s.disabled=!1),e.refreshAll(),e.root.querySelector("#neighborDialog")?.open&&be(e)})}function xi(e,t,i){e.closeHudPopovers(),t&&(e.activeNeighborTab=t),i&&(e.focusedNeighborId=i),(e.sim.state.level>=it||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview)&&Dt(e),be(e);const n=e.root.querySelector("#neighborDialog");n&&!n.open&&n.showModal(),i&&requestAnimationFrame(()=>{e.root.querySelector(`[data-neighbor-card="${i}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}function Mi(e,t){e.closeHudPopovers();const i=e.root.querySelector("#neighborDialog");i?.open&&i.close(),t.kind==="match3"?e.getMatch3Modal().then(s=>s.openRescue(t)):e.getPuzzleArcadeModal().then(s=>s.openRescue(t))}function ys(e,t){us(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterHonorGardenTour(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),he(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function ct(e,t,i){const s=String(t||"").trim();if(!s)return;if(s.startsWith("tour_")){ys(e,s);return}i&&i.length>0?e.flooQueueRows=[...i]:e.flooQueueRows.length===0&&e.flooDirectoryRows.length>0&&(e.flooQueueRows=[...e.flooDirectoryRows]),us(e);const n=e.root.querySelector("#neighborDialog");n?.open&&n.close();const a=s.startsWith("player_")?s:`player_${s}`,c=s.startsWith("player_")?s.slice(7):s;(async()=>{try{const r=await Ve.authoritativeClient.visit({hostUid:c});typeof r.helpsLeft=="number"&&(e.flooHelpsLeft=Math.max(0,Math.min(qe,Math.floor(r.helpsLeft))));const d=r.visit&&typeof r.visit=="object"?r.visit:null;if(d){const f=d.progression&&typeof d.progression=="object"?d.progression:void 0,y=Date.now(),R=Array.isArray(f?.timers)?f.timers.filter(B=>Number(B.readyAt||0)>y).length:0,l=d.decorations&&typeof d.decorations=="object"?d.decorations:void 0,v={uid:String(d.uid||c),friendCode:typeof d.friendCode=="string"?d.friendCode:void 0,username:String(d.username||"Thành Viên HPVN"),parkName:String(d.parkName||"Thung Lũng Phép Thuật"),house:d.house||"Gryffindor",avatarEmoji:typeof d.avatarEmoji=="string"?d.avatarEmoji:void 0,avatarUrl:typeof d.avatarUrl=="string"?d.avatarUrl:void 0,level:Math.max(1,Number(d.level||1)),growing:R,helped:!!d.helped,hostHelpsLeft:typeof d.hostHelpsLeft=="number"?d.hostHelpsLeft:10,fire:d.fire&&typeof d.fire=="object"?d.fire:null,scene:l?.scene},b=e.sim.syncFlooDirectoryMembers([v],la()),M=d.rawClientSave&&typeof d.rawClientSave=="object"?d.rawClientSave:null;if(b[0]&&M){if(Array.isArray(M.buildings)&&M.buildings.length>0){const H=M.buildings.filter(h=>h&&typeof h.itemId=="string"&&!!ie(h.itemId));H.length>0&&(b[0].valleyBuildings=H)}M.tileOverrides&&typeof M.tileOverrides=="object"&&(b[0].valleyTileOverrides=M.tileOverrides),Array.isArray(M.unlockedZones)&&M.unlockedZones.length>0&&(b[0].valleyUnlockedZones=M.unlockedZones);const B=M.roadsideStand&&typeof M.roadsideStand=="object"?on(M.roadsideStand):void 0,P=M.neighborSocial&&typeof M.neighborSocial=="object"?M.neighborSocial:null,A=P?.coopSupplyCrate&&typeof P.coopSupplyCrate=="object"?P.coopSupplyCrate:null;rn(b[0],{roadsideStand:B,coopWeekKey:typeof A?.weekKey=="string"?A.weekKey:void 0,coopPoints:typeof A?.contributedPoints=="number"?A.contributedPoints:void 0})}}}catch{}const o=e.sim.enterNeighborVisit(a);o.ok&&typeof o.focusGx=="number"&&typeof o.focusGy=="number"?(e.onCameraJump?.(),he(e.cam,o.focusGx,o.focusGy)):o.ok||e.showToast(o.msg,"⚠️"),e.refreshAll()})()}function Li(e,t){if(t.startsWith("tour_")){ys(e,t);return}us(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterNeighborVisit(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),he(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function rs(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0);const t=e.sim.exitNeighborVisit(!1);if(t.ok&&(e.inspectSelection=null,e.rideCamUid=null,e.onCameraJump?.(),he(e.cam,t.focusGx,t.focusGy),typeof window<"u"&&window.location?.search)){const i=new URLSearchParams(window.location.search);if(i.has("visit")||i.has("tour")){i.delete("visit"),i.delete("tour");const s=i.toString();window.history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}e.refreshAll()}function oo(e){const t=e.sim.ensureNeighborSocial(),i=t.playerOwlHelpRequests.filter(d=>!!d.fulfilledAt).length,s=t.playerMinigameSos?.rescuedAt??0,n=!!t.playerMinigameSos?.claimed,a=`${t.lastSocialResetKey}|${t.friendshipTokens}|${i}|${s}|${n}|${t.homeLanternMarks.length}|${t.dailyRescuesGivenIds.length}|${t.dailyGardenHelpsCount??0}`;if(a===e.lastSocialLiveSig)return;e.lastSocialLiveSig=a,Ai(e),e.root.querySelector("#questDialog")?.open&&e.activeQuestTab==="orders"&&e.renderQuestDialog();const o=e.root.querySelector("#neighborDialog"),r=document.activeElement?.id??"";o?.open&&r!=="inpFlooDisplayName"&&be(e)}function Ai(e){const t=e.sim.ensureNeighborSocial(),i=Math.floor(t.friendshipTokens/ot),s=t.playerMinigameSos&&!t.playerMinigameSos.claimed&&t.playerMinigameSos.rescuedAt?1:0,n=t.homeLanternMarks.length,a=i+s+n,o=Math.max(0,yt-t.dailyRescuesGivenIds.length)>0?t.neighbors.filter(y=>y.minigameSos&&!y.minigameSos.rescuedToday&&!t.dailyRescuesGivenIds.includes(y.id)).length:0,r=e.sim.state.level>=it&&(t.dailyGardenHelpsCount??0)<qe?e.flooDirectoryRows.filter(y=>$t(y)).length:0,d=e.root.querySelector("#badgeNeighborCount");if(d){const y=a>0?a:o>0?o:r;y>0?(d.textContent=String(y),d.classList.toggle("is-ready-green",a>0),d.classList.remove("hidden")):d.classList.add("hidden")}const f=e.root.querySelector("#badgeManageNeighborCount");f&&(a>0?(f.textContent=String(a),f.classList.remove("hidden")):f.classList.add("hidden"))}function ro(e){const t=e.root.querySelector("#visitorDockBar");if(!t)return;if(e.photoModeActive){t.classList.add("hidden"),t.innerHTML="";return}const i=e.sim.getActiveHonorGardenTour();if(i){t.classList.remove("hidden"),t.innerHTML=`
      <div class="visitor-dock-head">
        <span class="visitor-avatar-pill" aria-hidden="true">${g(Re(i.avatarEmoji,i.titleVi))}</span>
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong>${g(i.titleVi)}</strong>
            <span class="visitor-lv-tag">🏛️ Vườn Mẫu · Lv.${i.level}</span>
          </div>
          <div class="visitor-sub-row">
            <span><span class="hs-raw">${g(i.ownerName)}</span> · ${g(Bt[i.house])}</span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        <button id="btnHonorPrev" type="button" class="brass-btn" title="Vườn mẫu trước">‹</button>
        <button id="btnHonorNext" type="button" class="brass-btn gold-cta" title="Sang Vườn Mẫu kế tiếp">🏛️ Vườn mẫu tiếp ›</button>
        <button id="btnHonorShareFloo" type="button" class="brass-btn" title="Khoe vườn trên Mạng Floo">🔥 Khoe Floo</button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Về vườn nhà">🏡 Về vườn</button>
      </div>
    `,t.querySelector("#btnHonorPrev")?.addEventListener("click",()=>{const x=e.sim.cycleHonorGardenTour(-1);x.ok&&typeof x.focusGx=="number"&&typeof x.focusGy=="number"&&(e.onCameraJump?.(),he(e.cam,x.focusGx,x.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorNext")?.addEventListener("click",()=>{const x=e.sim.cycleHonorGardenTour(1);x.ok&&typeof x.focusGx=="number"&&typeof x.focusGy=="number"&&(e.onCameraJump?.(),he(e.cam,x.focusGx,x.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorShareFloo")?.addEventListener("click",()=>{os(e)}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{rs(e)});return}const s=e.sim.getActiveVisitingNeighbor();if(!s){t.classList.add("hidden"),t.innerHTML="";return}const n=e.sim.ensureNeighborSocial(),a=Date.now(),c=Math.min(qe,Math.max(n.dailyGardenHelpsCount??0,s.helpedViaFlooToday?1:s.helpedMarksToday.length)),o=Math.max(0,qe-c),r=!!(s.helpedViaFlooToday||s.helpedMarksToday.length>0),d=(s.hostHelpsLeft??10)<=0,f=!!(s.fireUntilMs&&s.fireUntilMs>a),y=!r&&o>0&&!d,R=n.dailyLikedNeighborIds.includes(s.id),l=n.dailyMysteryClaimedIds.includes(s.id),v=s.owlHelpCrates.filter(x=>!x.fulfilledByPlayerToday).length,b=e.sim.canRescueNeighborMinigame(s.id).ok,M=v+(b?1:0),B=e.flooQueueRows.length>0?e.flooQueueRows:e.flooDirectoryRows,P=s.remoteUserId||s.id.replace(/^player_/,""),A=B.length>1?`
        <div class="floo-visit-strip" role="list" aria-label="Hàng đợi Cổng Bay Floo">
          ${B.slice(0,12).map(x=>{const m=x.uid===P,T=$t(x,a),p=!!(x.fire&&x.fire.until>a);return`
                <button
                  type="button"
                  class="floo-strip-dot ${m?"is-current":""} ${T?"is-helpable":""} ${p?"is-fire":""}"
                  data-floo-jump="${g(x.uid)}"
                  title="${g(x.username)} (Lv.${x.level})"
                >
                  ${lt(x.avatarUrl,Re(x.avatarEmoji,x.username),"floo-strip-avatar")}
                  ${p?'<span class="floo-mini-fire" aria-hidden="true">🔥</span>':""}
                </button>
              `}).join("")}
        </div>
      `:"",H=r?"✓ Đã giúp (-15p)":o<=0?"Hết lượt (5/5)":d?"Đủ lượt nhận":"🔥 Chăm giúp (-15p)";t.classList.remove("hidden"),t.innerHTML=`
    ${A}
    <div class="visitor-dock-main-row">
      <div class="visitor-dock-head">
        ${lt(s.avatarUrl,Re(s.avatarEmoji,s.name),"visitor-avatar-pill")}
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong class="hs-raw">${g(s.name)}</strong>
            <span class="visitor-lv-tag">Lv.${s.level}</span>
            ${f?'<span class="floo-fire-tag">🔥 Đang cháy</span>':""}
          </div>
          <div class="visitor-sub-row">
            <span>🔥 Còn <strong>${o}/${qe}</strong> lượt</span>
            <span>•</span>
            <span>Rương Tình Bạn <strong>${n.friendshipTokens}/${ot}</strong></span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        ${B.length>1?'<button id="btnVisitorPrevFriend" type="button" class="brass-btn" title="Vườn trước">‹</button>':""}
        <button id="btnVisitorFlooHelp" type="button" class="brass-btn ${y?"gold-cta":""}" ${y?"":"disabled"} title="Chăm giúp toàn thung lũng (-15 phút chờ)">
          ${H}
        </button>
        ${f?'<button id="btnVisitorExtinguish" type="button" class="brass-btn gold-cta" title="Dập lửa giúp hàng xóm">🧯 Dập lửa</button>':""}
        <button id="btnVisitorLike" type="button" class="brass-btn" ${R?"disabled":""} title="Thả tim khen vườn">
          ${R?"✓ Tim":"❤️ +1🍀"}
        </button>
        <button id="btnVisitorLocateGift" type="button" class="brass-btn" ${l?"disabled":""} title="Tìm Giỏ Quà Bí Ẩn">
          ${l?"✓ Quà":"🎁 Quà"}
        </button>
        <button id="btnVisitorLeaveGift" type="button" class="brass-btn" ${(n.dailyMysterySentIds??[]).includes(s.id)?"disabled":""} title="Giấu Rương Quà Bất Ngờ tặng chủ vườn (+2 🍀)">
          ${(n.dailyMysterySentIds??[]).includes(s.id)?"✓ Đã tặng":"🎁 Giấu quà"}
        </button>
        ${(()=>{const x=!!(e.sim.homeStateWhileVisiting??e.sim.state).roadsideStand?.dailyFriendBoughtIds?.includes(s.id),m=e.sim.getNeighborRoadsideOffer(s),T=ce(m.itemId),p=m.isRealFriendListing?`Sạp thật của ${s.name}: ${m.qty} ${T.name} (${m.totalSickle} Sickle)`:`Mua ${m.qty} ${T.name} ưu đãi từ Sạp Đầu Ngõ (${m.totalSickle} Sickle)`;return`<button id="btnVisitorBuyStand" type="button" class="brass-btn ${!x&&m.isRealFriendListing?"gold-cta":""}" ${x?"disabled":""} title="${g(p)}">
          ${x?"✓ Sạp":m.isRealFriendListing?`🧺 Sạp (${m.qty})`:"🧺 Sạp"}
        </button>`})()}
        ${M>0?`<button id="btnVisitorCoopBook" type="button" class="brass-btn gold-cta" title="Đóng Đơn Cú & Giải Cứu Màn Khó">📦 (${M})</button>`:""}
        <button id="btnVisitorNextFriend" type="button" class="brass-btn" title="Sang thung lũng tiếp theo">
          Vườn tiếp ›
        </button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Trở về vườn nhà">
          🏡 Về vườn
        </button>
      </div>
    </div>
  `,ca(t),t.querySelectorAll("[data-floo-jump]").forEach(x=>{x.addEventListener("click",()=>{const m=x.dataset.flooJump;m&&m!==P&&ct(e,m,B)})});const h=`${s.id}:help`;t.querySelector("#btnVisitorFlooHelp")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===h)return;t.dataset.flooBusy=h;const x=t.querySelector("#btnVisitorFlooHelp");x&&(x.disabled=!0);try{let m;if(s.remoteUserId)try{const k=cn(n.selectedPresetNoteId),q=await Ve.authoritativeClient.visit({hostUid:s.remoteUserId,help:!0,kind:"water_crop",noteText:k.textVi});typeof q.helpsLeft=="number"&&(m=q.helpsLeft,e.flooHelpsLeft=q.helpsLeft)}catch(k){const q=fs(k);e.showToast(`${q.icon} ${q.text}`,q.icon),Dt(e,!0),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){const k=q=>q.map(N=>N.uid===P?{...N,helped:!0}:N);e.flooDirectoryRows=k(e.flooDirectoryRows),e.flooQueueRows=k(e.flooQueueRows),e.refreshAll();return}const T=e.sim.helpVisitedFlooMemberWholeGarden({serverHelpsLeft:m});if(!T.ok){e.showToast(T.msg,"🤝"),e.refreshAll();return}const p=k=>k.map(q=>q.uid===P?{...q,helped:!0}:q);if(e.flooDirectoryRows=p(e.flooDirectoryRows),e.flooQueueRows=p(e.flooQueueRows),e.refreshAll(),T.helpsLeft>0&&e.flooQueueRows.length>1){const k=Gt(e.flooQueueRows,P,1);k&&k.uid!==P&&$t(k)&&(e.flooAutoAdvanceTimer&&window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=window.setTimeout(()=>{e.flooAutoAdvanceTimer=0,e.sim.getActiveVisitingNeighbor()?.id===s.id&&ct(e,k.uid,e.flooQueueRows)},1600))}}finally{t.dataset.flooBusy===h&&delete t.dataset.flooBusy}});const S=`${s.id}:fire`;t.querySelector("#btnVisitorExtinguish")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===S)return;t.dataset.flooBusy=S;const x=t.querySelector("#btnVisitorExtinguish");x&&(x.disabled=!0);try{let m=0;if(s.remoteUserId){const p=await Ve.authoritativeClient.fireOut({hostUid:s.remoteUserId});m=Math.max(0,Math.floor(Number(p?.price||0)))}if(m>0){const p=e.sim.homeStateWhileVisiting??e.sim.state;p.galleons=Math.max(0,p.galleons-m),e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=p.galleons)}s.fireUntilMs=0;const T=p=>p.map(k=>k.uid===P?{...k,fire:null}:k);e.flooDirectoryRows=T(e.flooDirectoryRows),e.flooQueueRows=T(e.flooQueueRows),e.showToast(m>0?`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name} (-${m} Sickle)!`:`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name}!`,"🧯"),e.sim.saveToStorage(),e.refreshAll()}catch(m){const T=fs(m);e.showToast(`${T.icon} ${T.text}`,T.icon),x&&(x.disabled=!1)}finally{t.dataset.flooBusy===S&&delete t.dataset.flooBusy}}),t.querySelector("#btnVisitorLike")?.addEventListener("click",()=>{const x=e.sim.likeVisitedNeighborFarm();x.ok||e.showToast(x.msg,"❤️"),e.refreshAll()}),t.querySelector("#btnVisitorLocateGift")?.addEventListener("click",()=>{l||(e.rideCamUid=null,e.onCameraJump?.(),he(e.cam,s.mysteryGiftGx+.5,s.mysteryGiftGy+.5),e.showToast("🎁 Giỏ Quà Bí Ẩn đang lấp lánh tại đây — nhấp trực tiếp vào hộp quà để nhận +1 🍀!","🎁"))}),t.querySelector("#btnVisitorCoopBook")?.addEventListener("click",()=>{xi(e,"friends",s.id)}),t.querySelector("#btnVisitorPrevFriend")?.addEventListener("click",()=>{const x=Gt(B,P,-1);x&&x.uid!==P&&ct(e,x.uid,B)}),t.querySelector("#btnVisitorNextFriend")?.addEventListener("click",()=>{if(B.length>1){const m=Gt(B,P,1);if(m&&m.uid!==P){ct(e,m.uid,B);return}}const x=e.sim.cycleNextNeighborVisit();x.ok&&typeof x.focusGx=="number"&&typeof x.focusGy=="number"&&(e.rideCamUid=null,e.onCameraJump?.(),he(e.cam,x.focusGx,x.focusGy)),e.refreshAll()}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{rs(e)});const E=`${s.id}:stand`;t.querySelector("#btnVisitorBuyStand")?.addEventListener("click",()=>{if(t.dataset.flooBusy===E)return;const x=t.querySelector("#btnVisitorBuyStand"),m=e.sim.getNeighborRoadsideOffer(s);if(s.remoteUserId&&m.isRealFriendListing&&typeof m.slotIndex=="number"){const p=e.sim.homeStateWhileVisiting??e.sim.state;if(!p.sandboxMode&&p.galleons<m.totalSickle){e.showToast(`Cần ${m.totalSickle.toLocaleString("vi-VN")} Sickle để mua Quầy Ven Đường này!`,"🧺");return}const k=e.sim.getBarnTotalUsed(),q=p.farmBarn?.capacity??60;if(k+m.qty>q){e.showToast(`Kho Đỏ cần còn trống ít nhất ${m.qty} ô trước khi mua!`,"🧺");return}const N=m.slotIndex;t.dataset.flooBusy=E,x&&(x.disabled=!0);const z=`stand_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ve.authoritativeClient.buyRoadsideStand({hostUid:s.remoteUserId,slotIndex:N,itemId:m.itemId,qty:m.qty,totalSickle:m.totalSickle,requestId:z}).then(C=>{if(C.status==="refused"){xs(s,N,"Bạn HPVN"),e.showToast(`🧺 ${C.msg}`,"🧺"),e.refreshAll();return}if(C.status!=="ok"){e.showToast("🧺 Không thể kết nối máy chủ HPVN để xác thực giao dịch Quầy Ven Đường!","🧺"),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){xs(s,N,"Bạn HPVN"),e.refreshAll();return}const u=e.sim.buyVisitedNeighborRoadsideOffer({atomicServerVerified:!0,expectedSlotIndex:N});u.ok?Ca():e.showToast(u.msg,"🧺"),e.refreshAll()}).finally(()=>{t.dataset.flooBusy===E&&delete t.dataset.flooBusy});return}const T=e.sim.buyVisitedNeighborRoadsideOffer();T.ok||e.showToast(T.msg,"🧺"),e.refreshAll()}),t.querySelector("#btnVisitorLeaveGift")?.addEventListener("click",()=>{const x=e.sim.leaveMysteryGiftForNeighbor();x.ok||e.showToast(x.msg,"🎁"),e.refreshAll()})}function be(e){const t=e.root.querySelector("#neighborDialogContent");if(!t)return;const i=t.dataset.activeNbTab??"",s=pt(t),n=e.sim.ensureNeighborSocial(),a=e.sim.getActiveVisitingNeighbor(),c=e.sim.getActiveHonorGardenTour(),o=Date.now(),r=bs(e),d=n.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc",f=Math.min(qe,Math.max(0,n.dailyGardenHelpsCount??0)),y=Math.max(0,qe-f),R=Math.max(0,yt-n.dailyRescuesGivenIds.length),l=Math.max(0,yt-n.dailyRescuesReceivedCount),v=Math.max(0,Zt-n.dailyOwlHelpRequestedCount),b=n.friendshipTokens>=ot,M=Math.min(100,Math.round(n.friendshipTokens/ot*100)),B=n.playerMinigameSos&&!n.playerMinigameSos.claimed?n.playerMinigameSos:null,P=e.sim.state.level>=it||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview,A=`
    <div class="workshop-tabs nb-tabs" role="group" aria-label="Cổng Floo">
      <button type="button" data-nbtab="friends" data-active="${e.activeNeighborTab==="friends"}" aria-pressed="${e.activeNeighborTab==="friends"}" class="brass-btn">
        <span class="hs-long">Cổng Floo</span><span class="hs-short">Floo</span>
      </button>
      <button type="button" data-nbtab="postcard" data-active="${e.activeNeighborTab==="postcard"}" aria-pressed="${e.activeNeighborTab==="postcard"}" class="brass-btn">
        Bưu Thiếp ${n.dailyFlooShareClaimed?"":'<span class="nb-tab-badge" aria-label="có quà">!</span>'}
      </button>
      <button type="button" data-nbtab="chest" data-active="${e.activeNeighborTab==="chest"}" aria-pressed="${e.activeNeighborTab==="chest"}" class="brass-btn">
        <span class="hs-long">Rương &amp; SOS</span><span class="hs-short">Rương</span> ${b||B?.rescuedAt?'<span class="nb-tab-badge" aria-label="có quà">!</span>':""}
      </button>
      <button type="button" data-nbtab="log" data-active="${e.activeNeighborTab==="log"}" aria-pressed="${e.activeNeighborTab==="log"}" class="brass-btn">
        Lưu Bút ${n.activityLog.length?`<span class="nb-tab-badge">${n.activityLog.length}</span>`:""}
      </button>
    </div>
  `;let H="";if(e.activeNeighborTab==="friends"){const m=[];(n.homeVisitorGifts?.length??0)>0&&m.push(`
        <div class="nb-alert-banner ready">
          <span>🎁 <strong>${n.homeVisitorGifts.length} Rương Quà Bạn Bè</strong> tại sân</span>
          <button id="btnNbClaimVisitorGift" type="button" class="brass-btn gold-cta nb-mini-cta">Mở quà</button>
        </div>
      `),n.homeLanternMarks.length>0&&m.push(`
        <div class="nb-alert-banner ready">
          <span>🏮 <strong>${n.homeLanternMarks.length} Đèn Lồng</strong> tại vườn</span>
          <button id="btnNbClaimAllLanterns" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận +${n.homeLanternMarks.length} 🍀</button>
        </div>
      `);const T=`
      <section class="floo-identity-card">
        <div class="floo-identity-main">
          ${lt(n.playerAvatarUrl,ns[r],"floo-identity-avatar")}
          <div class="floo-identity-fields">
            <strong class="hs-card-title hs-raw">${g(d)}</strong>
            <div class="floo-identity-badges">
              <span class="nb-badge-pill">Lv.${e.sim.state.level}</span>
              <span class="nb-badge-pill house">${Bt[r]}</span>
              <span class="floo-verified-tag">HPVN</span>
            </div>
          </div>
        </div>
      </section>
    `;let p="";if(P){const q=qt(e.flooDirectoryRows,o),N=q.filter(L=>$t(L,o)).length,z=[...e.flooHelpersToday,...n.homeLanternMarks.map(L=>({uid:L.helperId,name:L.helperName,avatarEmoji:L.helperEmoji,avatarUrl:L.helperAvatarUrl,at:L.createdAt}))],C=Array.from(new Map(z.map(L=>[L.uid||L.name,L])).values()),u=C.length>0?`
            <div class="floo-helpers-strip">
              <div class="floo-helpers-avatars">
                ${C.slice(0,6).map(L=>lt(L.avatarUrl,Re(L.avatarEmoji,L.name),"floo-helper-chip")).join("")}
              </div>
              <div class="floo-helpers-text">
                <strong>${g(dn(C))}</strong> đã giúp · −${C.length*15} phút
              </div>
            </div>
          `:"",$=q.length>0?`
            <div class="floo-portal-grid" role="list">
              ${q.map(L=>{const O=!!(L.fire&&L.fire.until>o),F=$t(L,o),G=a?.remoteUserId===L.uid||a?.id===`player_${L.uid}`,U=O?"🔥 Đang cháy":L.helped?"✓ Đã giúp":L.growing>0?`🌱 ${L.growing} mẻ`:"🌿 Yên bình";return`
                    <button
                      type="button"
                      role="listitem"
                      class="floo-portal-tile ${O?"is-fire":""} ${F?"is-helpable":""} ${L.helped?"is-helped":""} ${G?"is-visiting":""}"
                      data-floo-portal="${g(L.uid)}"
                    >
                      <div class="floo-portal-ring">
                        ${lt(L.avatarUrl,Re(L.avatarEmoji,L.username),"floo-portal-avatar")}
                        ${O?'<span class="floo-portal-fire-badge" aria-hidden="true">🔥</span>':""}
                        <span class="floo-portal-lv">Lv.${L.level}</span>
                      </div>
                      <strong class="floo-portal-name hs-raw">${g(L.username)}</strong>
                      <span class="floo-portal-park">${g((L.house?ns[L.house]:"")||"🪄")} ${g(L.parkName||"")}</span>
                      <span class="floo-portal-status">${U}</span>
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="nb-panel-card">
              ${e.flooLoading?"Đang kết nối Cổng Floo…":"Chưa có vườn trực tuyến."}
            </div>
          `,V=n.neighbors.filter(L=>L.owlHelpCrates.some(O=>!O.fulfilledByPlayerToday)||!!(L.minigameSos&&!L.minigameSos.rescuedToday)),I=V.length>0?`
            <section class="floo-coop-board">
              <h3 class="nb-section-title">Tương trợ</h3>
              <div class="nb-friends-list">
                ${V.slice(0,6).map(L=>{const O=e.sim.canRescueNeighborMinigame(L.id),F=L.minigameSos,G=F?pn(F.kind):null,U=!!(F&&(F.rescuedToday||n.dailyRescuesGivenIds.includes(L.id))),w=L.owlHelpCrates.filter(_=>!_.fulfilledByPlayerToday).map(_=>{const j=ce(_.itemId),K=e.sim.getFarmItemCount(_.itemId),Q=e.sim.state.sandboxMode||K>=_.qty;return`
                          <div class="nb-crate-item">
                            <img src="${j.iconSrc}" alt="${g(j.name)}" class="nb-crate-icon" />
                            <div class="nb-crate-info">
                              <div class="nb-crate-title">${_.qty} ${g(j.name)} <span class="nb-crate-stock">(${e.sim.state.sandboxMode?"∞":K}/${_.qty})</span></div>
                              <div class="nb-crate-rew">+${_.rewardTokens} 🍀 · +${_.rewardSickle} Sickle</div>
                            </div>
                            <button type="button" class="brass-btn ${Q?"gold-cta":""} nb-mini-cta" data-nb-crate="${g(L.id)}|${g(_.id)}" ${Q?"":"disabled"}>Đóng giúp</button>
                          </div>
                        `}).join(""),D=F&&G&&!U?`
                          <div class="nb-coop-section sos">
                            <div class="nb-sos-row">
                              <div class="nb-sos-info">
                                <div class="nb-sos-title">${G.icon} ${g(G.nameVi)} · <strong>Màn ${F.stage}</strong></div>
                              </div>
                              <button type="button" class="brass-btn gold-cta nb-mini-cta" data-nb-rescue="${g(L.id)}" ${O.ok?"":"disabled"}>Cứu hộ</button>
                            </div>
                          </div>
                        `:"";return`
                      <article class="nb-friend-card ${e.focusedNeighborId===L.id?"focused":""}" data-neighbor-card="${g(L.id)}">
                        <div class="nb-card-head">
                          ${lt(L.avatarUrl,Re(L.avatarEmoji,L.name),"nb-avatar-circle")}
                          <div class="nb-head-info">
                            <div class="nb-name-row">
                              <strong class="nb-friend-name hs-raw">${g(L.name)}</strong>
                              <span class="nb-badge-pill">Lv.${L.level}</span>
                              <span class="nb-badge-pill house">${Bt[L.house]}</span>
                            </div>
                          </div>
                          <button type="button" class="brass-btn nb-mini-cta" data-nb-visit="${g(L.id)}">Bay tới</button>
                        </div>
                        ${w?`<div class="nb-coop-section"><div class="nb-crate-list">${w}</div></div>`:""}
                        ${D}
                      </article>
                    `}).join("")}
              </div>
            </section>
          `:"";p=`
        <section class="floo-hearth-hero">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng</h3>
              <div class="floo-hearth-sub">
                Giúp vườn: ${y}/${qe} · ${N} vườn chờ (−15p)
              </div>
            </div>
            <div class="floo-hearth-actions">
              <button id="btnFlooRefreshDir" type="button" class="brass-btn nb-mini-cta" aria-label="Làm mới" ${e.flooLoading?"disabled":""}>
                ${e.flooLoading?"…":"Làm mới"}
              </button>
              <button id="btnFlooQuickJump" type="button" class="brass-btn gold-cta" ${q.length===0?"disabled":""}>
                Bay Floo
              </button>
            </div>
          </div>
          ${u}
        </section>
        ${$}
        ${I}
      `}else{const q=Math.min(100,Math.round(e.sim.state.level/it*100));p=`
        <section class="floo-hearth-hero is-locked">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng · Mở Cấp ${it}</h3>
              <div class="floo-hearth-sub">
                Cấp ${e.sim.state.level}/${it} · Tự kết nối vườn thành viên HPVN
              </div>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${q}%"></div>
              </div>
            </div>
          </div>
        </section>
      `}const k=`
      <section class="honor-gardens-section">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Vườn mẫu</h3>
          <span class="honor-daily-pill">
            ${n.dailyHonorTourClaimed?"✓ Đã nhận hôm nay":"+8 Sickle · +15 XP/ngày"}
          </span>
        </div>
        <div class="honor-gardens-grid">
          ${gn.map(q=>{const N=c?.id===q.id;return`
              <article class="honor-garden-card ${N?"visiting":""}">
                <div class="honor-garden-top">
                  <span class="honor-garden-emoji" aria-hidden="true">${g(Re(q.avatarEmoji,q.ownerName))}</span>
                  <div class="honor-garden-meta">
                    <strong class="honor-garden-title">${g(q.titleVi)}</strong>
                    <span class="honor-garden-owner"><span class="hs-raw">${g(q.ownerName)}</span> · Lv.${q.level} · ${Bt[q.house]}</span>
                  </div>
                </div>
                <div class="honor-garden-foot">
                  <span class="nb-badge-pill">${g(Rs[q.weather]??q.weather)} · ${g(Rs[q.atmosphere]??q.atmosphere)}</span>
                  ${N?'<button type="button" id="btnNbExitCurrentVisit" class="brass-btn visitor-home-cta nb-mini-cta">Về vườn</button>':`<button type="button" class="brass-btn gold-cta nb-mini-cta" data-honor-tour="${g(q.id)}">Tham quan</button>`}
                </div>
              </article>
            `}).join("")}
        </div>
      </section>
    `;H=`
      ${m.join("")}
      ${T}
      ${P?`${p}${k}`:`${k}${p}`}
    `}else if(e.activeNeighborTab==="postcard"){const m=is(e),T=ka(m),p=n.postcardTheme||"classic_burrow",k=Object.keys(Ms).map(q=>{const N=Ms[q],z=q===p;return`<button type="button" data-postcard-theme="${q}" data-active="${z}" aria-pressed="${z}" class="brass-btn ${z?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">${N.badgeVi} · ${g(N.labelVi)}</button>`}).join("");H=`
      <section class="nb-panel-card highlight floo-postcard-wrap">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Bưu thiếp</h3>
          <span class="honor-daily-pill">
            ${n.dailyFlooShareClaimed?"✓ Đã nhận hôm nay":"+10 Sickle · +1 🍀"}
          </span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;" role="group" aria-label="Chủ đề khung bưu thiếp">
          ${k}
        </div>
        <div class="floo-postcard-stage">
          <canvas id="flooPostcardCanvas" width="640" height="380" class="floo-postcard-canvas"></canvas>
        </div>
        <div class="floo-postcard-caption">${g(T)}</div>
        <div class="floo-postcard-actions">
          <button id="btnPostcardShareFloo" type="button" class="brass-btn gold-cta">
            Chia sẻ lên Floo
          </button>
        </div>
      </section>
    `}else if(e.activeNeighborTab==="chest"){const m=n.playerOwlHelpRequests.length>0?n.playerOwlHelpRequests.map(T=>{const p=ce(T.itemId);return`
                <div class="nb-crate-item ${T.fulfilledAt?"done":""}">
                  <img src="${p.iconSrc}" alt="${g(p.name)}" class="nb-crate-icon" />
                  <div class="nb-crate-info">
                    <div class="nb-crate-title">${T.qty} ${g(p.name)}</div>
                    <div class="nb-crate-rew">${T.fulfilledAt?`✓ ${g(T.helperEmoji??"🦉")} <span class="hs-raw">${g(T.helperName??"Bạn HPVN")}</span>`:"Đang chờ bạn giúp"}</div>
                  </div>
                </div>
              `}).join(""):'<div class="floo-muted-note">Chưa có đơn nhờ giúp.</div>';H=`
      <div class="nb-chest-grid">
        <section class="nb-panel-card highlight">
          <h3 class="nb-section-title">Rương Tình Bạn (${n.friendshipTokens}/${ot})</h3>
          <div class="quest-bar floo-lv-bar">
            <div class="quest-bar-fill" style="width:${M}%"></div>
          </div>
          <div class="nb-chest-rewards">
            <span class="owl-rew-pill gold">🌟 +2</span>
            <span class="owl-rew-pill plug"><img class="hs-ico" src="/trang-trai-hang-soc/sprites/beast_phoenix.webp" alt="" aria-hidden="true" draggable="false"> +1 Bùa</span>
            <span class="owl-rew-pill xp">🌱 +2</span>
            <span class="owl-rew-pill gold">🪙 +150 Sickle</span>
          </div>
          <div class="floo-chest-foot">
            <span class="floo-chest-count">Đã mở: ${n.chestsOpened}</span>
            <button id="btnNbOpenFriendshipChest" type="button" class="brass-btn gold-cta" ${b?"":"disabled"}>
              Mở rương (🍀 ${ot})
            </button>
          </div>
        </section>

        <section class="nb-panel-card">
          ${(()=>{const T=e.sim.ensureCoopSupplyCrate(),p=e.sim.getNeighborhoodCoopSummary(),k=Math.min(100,Math.round(p.totalPoints/500*100)),N=["ottery_wheat","honey_carrot","garden_pumpkin","burrow_apple","cinnamon_apple_pie","farm_egg_wool"].map(u=>{const $=e.sim.getFarmItemCount(u),V=(e.sim.state.sandboxMode||$>=2)&&(e.sim.state.sandboxMode||T.playerContributedToday<Ls),I=ce(u);return`<button type="button" data-coop-contrib="${u}" ${V?"":"disabled"} class="brass-btn ${V?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">Góp 2 ${g(I.name)} (${e.sim.state.sandboxMode?"∞":$})</button>`}).join(""),z=Pn.map(u=>{const $=T.claimedMilestones.includes(u.step),V=!$&&(e.sim.state.sandboxMode||p.totalPoints>=u.target);return`<button type="button" data-coop-milestone="${u.step}" ${V?"":"disabled"} class="brass-btn ${V?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">${$?`✓ Mốc ${u.step}`:`🎁 Mốc ${u.step} (${u.target}đ)`}</button>`}).join(""),C=p.syncedContributors.length>0?`<div class="hs-coop-roster">
                    <span class="hs-coop-roster-label">${p.isServerAuthoritative?`✨ Quỹ Liên Minh HPVN (+${p.syncedFriendPoints}đ):`:`🔥 Bạn Floo tuần này (+${p.syncedFriendPoints}đ):`}</span>
                    ${p.syncedContributors.slice(0,6).map(u=>`<span class="hs-coop-chip">${g(Re(u.avatarEmoji||"🦉",u.displayName))} <span class="hs-raw">${g(u.displayName)}</span> +${u.points}đ</span>`).join("")}
                  </div>`:'<div class="hs-coop-roster is-empty">Ghé thăm vườn bạn qua Cổng Floo để cộng dồn điểm Kiện Hàng tuần này cùng xóm!</div>';return`
              <h3 class="nb-section-title">Kiện Hàng Tương Trợ Chung (${p.totalPoints}/500)</h3>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${k}%"></div>
              </div>
              <div style="font-size:12px;color:var(--ink-soft);margin:4px 0 6px;">
                Đã góp hôm nay: ${T.playerContributedToday}/${Ls} lượt · Vườn nhà ${p.localPoints}đ${p.syncedFriendPoints>0?` + Bạn Floo ${p.syncedFriendPoints}đ`:""}
              </div>
              ${C}
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${z}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">${N}</div>
            `})()}
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">SOS &amp; Đơn Cú</h3>
          <div class="floo-sos-wrap">
            ${B?`
                  <div class="nb-alert-banner ${B.rescuedAt?"ready":""}">
                    <span>${B.rescuedAt?`<strong>${g(B.rescuerEmoji??"🦉")} ${g(B.rescuerName??"Bạn HPVN")}</strong> đã cứu <strong>Màn ${B.stage}</strong>`:`Đang gọi cứu <strong>Màn ${B.stage}</strong>`}</span>
                    ${B.rescuedAt?'<button id="btnNbClaimMySos" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận</button>':""}
                  </div>
                `:`<div class="floo-muted-note">Cứu hộ: ${R}/${yt} · Nhận cứu: ${l}/${yt}</div>`}
          </div>
          <div>
            <div class="floo-sub-heading">Đơn Cú nhờ bạn (${v}/${Zt})</div>
            <div class="nb-crate-list">${m}</div>
          </div>
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">Lời nhắn thăm vườn</h3>
          <div class="nb-preset-notes">
            ${mn.map(T=>{const p=T.id===n.selectedPresetNoteId;return`
                <button type="button" data-nb-note="${T.id}" data-active="${p}" aria-pressed="${p}" class="brass-btn nb-note-btn">
                  ${T.emoji} ${g(T.shortVi)}
                </button>
              `}).join("")}
          </div>
        </section>
      </div>
    `}else H=`<div class="nb-log-list">${n.activityLog.length>0?n.activityLog.map(T=>{const p=new Date(T.timestamp),k=String(p.getHours()).padStart(2,"0"),q=String(p.getMinutes()).padStart(2,"0");return`
                <div class="nb-log-row">
                  <span class="nb-log-icon" aria-hidden="true">${g(T.icon)}</span>
                  <span class="nb-log-msg">${g(T.textVi)}</span>
                  <span class="nb-log-time">${k}:${q}</span>
                </div>
              `}).join(""):'<div class="nb-panel-card">Chưa có lưu bút.</div>'}</div>`;t.innerHTML=`
    ${A}
    ${H}
  `,t.dataset.activeNbTab=e.activeNeighborTab,Ke(t,s,!!(i&&i!==e.activeNeighborTab)),ca(t);const h=t.querySelector("#flooPostcardCanvas");if(h){const m=is(e);Fs().then(()=>_s(e.gameCanvas,m,h))}if(t.querySelectorAll("[data-nbtab]").forEach(m=>{m.addEventListener("click",()=>{e.activeNeighborTab=m.dataset.nbtab,be(e)})}),t.querySelector("#btnFlooOpenPostcardTab")?.addEventListener("click",()=>{e.activeNeighborTab="postcard",be(e)}),t.querySelector("#btnFlooQuickInvite")?.addEventListener("click",()=>{os(e),be(e)}),t.querySelector("#btnPostcardShareFloo")?.addEventListener("click",()=>{os(e),be(e)}),t.querySelectorAll("[data-postcard-theme]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.postcardTheme;e.sim.setPostcardFrameTheme(T),be(e)})}),t.querySelector("#btnNbClaimVisitorGift")?.addEventListener("click",()=>{const m=e.sim.claimHomeVisitorMysteryGift();m.ok||e.showToast(m.msg,"🎁"),e.refreshAll(),be(e)}),e.activeNeighborTab==="chest"){const m=e.sim.ensureCoopSupplyCrate().weekKey,T=Number(t.dataset.coopSyncedAt??0);Date.now()-T>3e4&&(t.dataset.coopSyncedAt=String(Date.now()),Ve.authoritativeClient.fetchCoopCrate({weekKey:m}).then(p=>{if(p.status!=="ok")return;As({weekKey:p.weekKey,totalPoints:p.totalPoints,contributors:p.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&be(e)}))}t.querySelectorAll("[data-coop-contrib]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.coopContrib,p=e.sim.contributeToCoopSupplyCrate(T,2);if(e.showToast(p.msg,p.ok?"📦":"🧺"),p.ok&&p.addedPoints>0){const k=e.sim.ensureCoopSupplyCrate().weekKey,q=`coop_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ve.authoritativeClient.contributeCoopCrate({weekKey:k,itemId:T,qty:2,points:p.addedPoints,requestId:q}).then(N=>{if(N.status!=="ok")return;As({weekKey:N.weekKey,totalPoints:N.totalPoints,contributors:N.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&be(e)})}e.refreshAll(),be(e)})}),t.querySelectorAll("[data-coop-milestone]").forEach(m=>{m.addEventListener("click",()=>{const T=Number(m.dataset.coopMilestone),p=e.sim.claimCoopCrateMilestone(T);e.showToast(p.msg,p.ok?"🎁":"📦"),e.refreshAll(),be(e)})}),t.querySelector("#frmFlooIdentityName")?.addEventListener("submit",m=>{m.preventDefault();const p=(t.querySelector("#inpFlooDisplayName")?.value??"").trim().slice(0,32);p&&(n.playerDisplayName=p,e.sim.saveToStorage(),Dt(e,!0),e.showToast(`🔥 Đã cập nhật biệt danh Cổng Floo: "${p}"!`,"🔥"),be(e))}),t.querySelector("#btnFlooRefreshDir")?.addEventListener("click",()=>{Dt(e,!0)}),t.querySelector("#btnFlooQuickJump")?.addEventListener("click",()=>{const m=qt(e.flooDirectoryRows,Date.now());m.length>0&&ct(e,m[0].uid,m)}),t.querySelectorAll("[data-floo-portal]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.flooPortal;if(!T)return;const p=qt(e.flooDirectoryRows,Date.now());ct(e,T,p)})}),t.querySelectorAll("[data-honor-tour]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.honorTour;T&&ys(e,T)})});const E=()=>{const m=e.sim.openFriendshipChest();m.ok||e.showToast(m.msg,"🍀"),e.refreshAll(),be(e)};t.querySelector("#btnNbQuickOpenChest")?.addEventListener("click",E),t.querySelector("#btnNbOpenFriendshipChest")?.addEventListener("click",E);const x=e.root.querySelector("#btnNbOpenFriendsLeaderboard");x&&(x.onclick=()=>{e.sim.audio.playClick(),e.openLeaderboardDialog(void 0,"overall")}),t.querySelectorAll("#btnNbClaimMySos").forEach(m=>{m.addEventListener("click",()=>{const T=e.sim.claimPlayerMinigameSosRescue();T.ok||e.showToast(T.msg,"⚠️"),e.refreshAll(),be(e)})}),t.querySelector("#btnNbClaimAllLanterns")?.addEventListener("click",()=>{const m=[...e.sim.ensureNeighborSocial().homeLanternMarks];for(const T of m)e.sim.claimHomeLanternMark(T.id);e.refreshAll(),be(e)}),t.querySelectorAll("[data-nb-visit]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.nbVisit;T&&Li(e,T)})}),t.querySelector("#btnNbExitCurrentVisit")?.addEventListener("click",()=>{e.root.querySelector("#neighborDialog")?.close(),rs(e)}),t.querySelectorAll("[data-nb-crate]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.nbCrate??"",[p,k]=T.split("|");if(!p||!k)return;const q=e.sim.fulfillNeighborOwlCrate(p,k);q.ok||e.showToast(q.msg,"🧺"),e.refreshAll(),be(e)})}),t.querySelectorAll("[data-nb-rescue]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.nbRescue;if(!T)return;const p=e.sim.canRescueNeighborMinigame(T);if(!p.ok||!p.neighbor||!p.sos){e.showToast(p.reason??"Không thể giải cứu màn này lúc này!","🦉");return}Mi(e,{neighborId:p.neighbor.id,neighborName:p.neighbor.name,neighborEmoji:p.neighbor.avatarEmoji,kind:p.sos.kind,stage:p.sos.stage})})}),t.querySelectorAll("[data-nb-note]").forEach(m=>{m.addEventListener("click",()=>{const T=m.dataset.nbNote;T&&(e.sim.setNeighborPresetNote(T),e.showToast("Đã cập nhật lời chúc treo Đèn Lồng Cú Đưa Thư!","🏮"),be(e))})})}function Mt(e){const t=e.sim.getTutorialWorldTarget();if(!t)return;e.cam.zoom<.85&&(e.cam.zoom=.98);const s=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory?-.35:e.tutorialMinimized?0:.95;he(e.cam,t.gx+t.bw*.5+s,t.gy+t.bh*.5+s),e.onCameraJump?.()}function qi(e){const t=e.sim.getCurrentTutorialStep();if(!t)return{el:null,label:""};if(t.id==="harvest_wheat")return!e.sim.getTutorialWorldTarget()?{el:e.root.querySelector("#btnOpenSeedSilo"),label:"👇 Đặt ruộng"}:{el:null,label:""};if(t.id==="sow_and_merge_plot")return e.activeSeedCropId?{el:null,label:""}:e.seedTrayOpen?{el:e.root.querySelector('[data-seed-brush="english_rose"]:not([disabled])')??e.root.querySelector("[data-seed-brush]:not([disabled])"),label:"🌸 Chọn Hoa"}:{el:e.root.querySelector("#btnOpenSeedSilo"),label:"🌱 Kho Hạt"};if(t.id==="pasture_harvest_and_stock"){const i=Date.now();return e.sim.state.buildings.some(n=>ie(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3?{el:null,label:""}:e.activePastureAnimalId?{el:null,label:""}:e.pastureTrayOpen?{el:e.root.querySelector('[data-pasture-brush="ottery_sheep"]:not([disabled])')??e.root.querySelector('[data-pasture-brush="burrow_hen"]:not([disabled])'),label:"🐾 Chọn thú"}:{el:e.root.querySelector("#btnOpenPastureTray"),label:"🐾 Chăn Thả"}}if(t.id==="seed_quiz_or_buy")return e.seedTrayOpen?{el:e.root.querySelector("#btnSeedTrayOpenQuiz"),label:"🪄 Nhận 0 Sickle"}:{el:e.root.querySelector("#btnTutorialPrimaryCta"),label:"🪄 Thần Chú"};if(t.id==="earn_magic_star")return{el:e.root.querySelector("#btnCornerPlayPuzzle"),label:"🍓 Chơi!"};if(t.id==="build_and_owl_order"){if(e.selectedCatalogItem)return{el:null,label:""};if(e.buildSheetOpen||e.activeCategory){const i=e.root.querySelector('[data-item-id="burrow_house_canon"]')??e.root.querySelector('[data-item-id="molly_apple_bakery"]');if(i)return{el:i,label:"✨ Chọn dựng!"}}return e.sim.getReadyOwlOrdersCount()>0?{el:e.root.querySelector("#btnOpenQuests"),label:"🦉 Giao Đơn!"}:{el:e.root.querySelector("#btnToggleBuildDock"),label:"🔨 Xây Dựng"}}return{el:null,label:""}}function Ns(e){const t=e.root.querySelector("#tutorialHudSpotlight"),i=e.root.querySelector("#tutorialHudSpotlightLabel");if(e.root.querySelectorAll('[data-tutorial-anchor="true"]').forEach(d=>d.removeAttribute("data-tutorial-anchor")),!t)return;const s=!!document.querySelector("dialog[open]");if(e.photoModeActive||s||!e.sim.isTutorialActive()){t.classList.add("hidden");return}const{el:n,label:a}=qi(e);if(!n||n.id==="btnTutorialPrimaryCta"){t.classList.add("hidden");return}const c=n.getBoundingClientRect();if(c.width<8||c.height<8){t.classList.add("hidden");return}const o=!!n.closest("#seedBrushTray, #pastureBrushTray, #visitorDockBar");o||n.setAttribute("data-tutorial-anchor","true"),t.classList.toggle("use-css-anchor",!o);const r=6;t.style.setProperty("--spot-left",`${Math.round(c.left-r)}px`),t.style.setProperty("--spot-top",`${Math.round(c.top-r)}px`),t.style.setProperty("--spot-w",`${Math.round(c.width+r*2)}px`),t.style.setProperty("--spot-h",`${Math.round(c.height+r*2)}px`),t.classList.toggle("pill-below",c.top<110),i&&(i.textContent=a||"👇 Bấm"),t.classList.remove("hidden")}function da(){return typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover")&&typeof HTMLElement.prototype.showPopover=="function"}function Pi(e,t){if(da())try{t.matches(":popover-open")&&t.hidePopover()}catch{}t.classList.remove("is-legacy-open")}function Ei(e,t){if(da())try{t.matches(":popover-open")||t.showPopover();return}catch{}t.classList.add("is-legacy-open")}function Rt(e){const t=e.root.querySelector("#tutorialCoachCard");if(!t)return;const i=!!document.querySelector("dialog[open]"),s=e.manageMenuOpen||e.weatherPopoverOpen,n=e.sim.getCurrentTutorialStep();if(e.photoModeActive||i||s||!n){Pi(e,t),Ns(e);return}e.sim.state.tutorial&&typeof e.sim.state.tutorial.minimized=="boolean"&&(e.tutorialMinimized=e.sim.state.tutorial.minimized);const a=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory||!!e.selectedCatalogItem;t.classList.toggle("docked-top",a),t.classList.toggle("is-minimized",e.tutorialMinimized);const c=e.sim.getReadyOwlOrdersCount(),o=`${n.index}:${n.id}:${e.tutorialMinimized?1:0}:${a?1:0}:${c}`;if(e.lastRenderedTutorialSig!==o){e.lastRenderedTutorialSig=o;const d=ws.map(f=>`<span class="tutorial-step-dot ${f.index<n.index?"done":f.index===n.index?"current":"upcoming"}" aria-hidden="true"></span>`).join("");if(e.tutorialMinimized)t.innerHTML=`
          <div class="tutorial-mini-bar">
            <img src="/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-mini-avatar" />
            <div class="tutorial-mini-info">
              <h2 id="tutorialCoachTitle" class="tutorial-mini-title">${g(n.title)}</h2>
            </div>
            <button id="btnTutorialExpand" type="button" data-tutorial-focus class="brass-btn gold-cta">Mở</button>
            <button
              id="btnTutorialSkipMini"
              type="button"
              popovertarget="tutorialCoachCard"
              popovertargetaction="hide"
              class="brass-btn tutorial-skip-btn"
              aria-label="Bỏ qua hướng dẫn"
            >✕</button>
          </div>
        `;else{const f=n.id==="earn_magic_star"?'<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">5 Môn</button>':n.id==="build_and_owl_order"?`<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">${c>0?"Xây":"Đơn Cú"}</button>`:"",y=n.id==="build_and_owl_order"?c>0?"Giao đơn":"Xây dựng":n.ctaLabel;t.innerHTML=`
          <div class="tutorial-portrait-col">
            <img src="/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-molly-img" />
            <div
              class="tutorial-step-dots"
              role="progressbar"
              aria-valuemin="1"
              aria-valuemax="${ws.length}"
              aria-valuenow="${n.index+1}"
              aria-label="Tiến độ hướng dẫn Hang Sóc"
            >
              ${d}
            </div>
          </div>
          <div class="tutorial-body-col">
            <div class="tutorial-top-row">
              <div class="tutorial-speaker-pill">${g(n.speakerName)}</div>
              <div class="tutorial-top-controls">
                <button
                  id="btnTutorialMinimize"
                  type="button"
                  class="tutorial-ghost-btn"
                  aria-label="Thu gọn bảng hướng dẫn"
                >▾</button>
                <button
                  id="btnTutorialSkip"
                  type="button"
                  popovertarget="tutorialCoachCard"
                  popovertargetaction="hide"
                  class="tutorial-ghost-btn tutorial-skip-btn"
                  aria-label="Bỏ qua hướng dẫn"
                >✕</button>
              </div>
            </div>
            <h2 id="tutorialCoachTitle" class="tutorial-coach-title">${g(n.title)}</h2>
            <div class="tutorial-hint-strip">${g(n.hintVi)}</div>
            <div class="tutorial-footer-row">
              <span class="tutorial-reward-pill">Thưởng: ${g(n.rewardLabel)}</span>
              <div class="tutorial-cta-group">
                ${f}
                <button
                  id="btnTutorialPrimaryCta"
                  type="button"
                  data-tutorial-focus
                  class="brass-btn gold-cta tutorial-primary-cta"
                >${g(y)}</button>
              </div>
            </div>
          </div>
        `}t.querySelector("#btnTutorialExpand")?.addEventListener("click",()=>{e.tutorialMinimized=!1,e.sim.ensureTutorialState().minimized=!1,e.sim.saveToStorage(),Rt(e)}),t.querySelector("#btnTutorialMinimize")?.addEventListener("click",()=>{e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),Rt(e)}),t.querySelector("#btnTutorialSkip")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialSkipMini")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialPrimaryCta")?.addEventListener("click",()=>{Bi(e,n.id)}),t.querySelector("#btnTutorialSecondaryCta")?.addEventListener("click",()=>{n.id==="earn_magic_star"?e.openPuzzleArcadeDialog():n.id==="build_and_owl_order"&&(c>0?(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()):(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()))})}Ei(e,t);const r=`${n.index}:${n.id}`;e.lastFocusedTutorialStepKey!==r&&(e.lastFocusedTutorialStepKey=r,requestAnimationFrame(()=>{t.querySelector("[data-tutorial-focus]")?.focus({preventScroll:!0})})),Ns(e)}function Bi(e,t){if(t==="harvest_wheat"){const i=e.sim.getTutorialWorldTarget();if(i)e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Mt(e),e.sim.onBuildingTactile?.(i.uid),Rt(e),e.showToast("Chạm vào ô Lúa Mì chín vàng để gặt!","🌾");else{const s=ie("farmland_plot");s&&(e.selectedCatalogItem=s,e.refreshAll())}return}if(t==="sow_and_merge_plot"){Mt(e),e.seedFilterMode="flowers",e.openSeedTray("english_rose");return}if(t==="pasture_harvest_and_stock"){const i=Date.now();if(e.sim.state.buildings.some(n=>ie(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3){const n=e.sim.getTutorialWorldTarget();e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Mt(e),n&&e.sim.onBuildingTactile?.(n.uid),Rt(e),e.showToast("Chạm vào ô Đồng Cỏ có trứng để thu hoạch!","🥚")}else Mt(e),e.openPastureTray("ottery_sheep");return}if(t==="seed_quiz_or_buy"){e.openSeedQuizDialog("meadow_daisy",null);return}if(t==="earn_magic_star"){e.openMatch3Dialog();return}t==="build_and_owl_order"&&(e.sim.getReadyOwlOrdersCount()>0?(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()):(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()))}export{Kn as $,wt as A,Qe as B,Nn as C,On as D,Ks as E,Wi as F,Ki as G,Qs as H,_n as I,Qi as J,Ui as K,Ee as L,Xi as M,Ys as N,si as O,rt as P,Zi as Q,ai as R,ft as S,Ji as T,ni as U,eo as V,Zs as W,ht as X,jn as Y,Wn as Z,gs as _,zn as a,ts as a0,Qn as a1,Yi as a2,ee as a3,io as a4,$i as a5,ra as a6,Le as a7,ve as a8,Ds as a9,to as aa,te as ab,we as ac,oo as ad,Ai as ae,ro as af,be as ag,Mt as ah,qi as ai,Ns as aj,Pi as ak,Ei as al,Rt as am,Bi as an,ca as ao,lt as ap,zi as b,le as c,xi as d,g as e,ao as f,no as g,Un as h,ss as i,Mi as j,Li as k,_i as l,ys as m,ct as n,Dt as o,Vi as p,so as q,ki as r,Gi as s,rs as t,ti as u,Rn as v,ji as w,Nt as x,ea as y,Gn as z};
