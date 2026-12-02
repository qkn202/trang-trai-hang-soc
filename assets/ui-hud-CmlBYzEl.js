import{o as as,p as Ea,q as Z,h as wt,t as Ba,u as Re,_ as qa,v as Pa,e as Ia,w as ta,x as Da,g as Ra,y as hs,z as Na,A as _a,B as As,d as Oa,H as Fa,i as Va,C as Ge,D as Hs,f as Ga,E as za,F as sa,G as aa}from"./hpvn-platform-D9ldkQzT.js";import{M as Es,c as Ee,g as J,G as Mt,p as ie,F as ue,P as Ne,A as Nt,aG as fs,w as Ce,d as tt,Z as Qe,s as Ss,o as ot,az as Ua,f as pe,x as ja,ai as Et,a as ce,q as Bs,e as Wa,aH as xt,a0 as Ka,b as Ve,am as Qa,N as ns,a5 as Xa,ag as Ya,as as Za,$ as na,an as Ja,ao as en,_ as Bt,aA as tn,H as st,S as sn,aI as an,ae as qs}from"./game-data-DKmu_M4k.js";import{b$ as $e,c0 as Lt,c1 as vt,c2 as nn,an as ia,c3 as on,c4 as ln,c5 as oa,c6 as la,k as $s,c7 as rn,c8 as cn,c9 as Ps,ca as dn,b4 as pn,b5 as gn,cb as mn,cc as is,cd as ra,bb as bn,bc as un,ba as yn,b9 as vn,b6 as hn,b7 as fn,b8 as Sn,ce as $n,cf as je,l as Is,cg as wn,aX as Ut,ch as jt,ci as at,aW as xn,cj as Tn,ak as Ds,a6 as os,ck as kn,cl as lt,a1 as Be,bH as Cn,cm as Mn,cn as qt,co as Ln,a4 as rt,a3 as ht,cp as Tt,d as An,cq as Wt,cr as Rs,cs as Hn,G as En,a9 as Bn,ct as qn,cu as Pn}from"./sim-foundation-CYZUdIvj.js";import{F as In,G as Dn,H as Rn,I as Nn,C as ca,b as ls,J as _n,K as ws,L as On,M as Fn,N as Ns,P as Kt,Q as Vn,D as Gn,R as zn,S as Un,T as jn,y as da,U as Wn,V as pa,W as Kn,X as _s,Y as Qt,Z as Os,_ as Fs,$ as Qn,a0 as Xn,a1 as Yn,a2 as Zn,a3 as Jn,v as ei,a4 as ti,a5 as Vs,a6 as si,a7 as ai,a8 as ni,a9 as ii,aa as oi,ab as li,ac as Gs,ad as Xt,ae as ri,af as ci,ag as di,ah as pi,ai as gi,aj as mi,ak as bi,al as ui,am as yi,an as vi,E as hi}from"./sim-core-cCavn5I5.js";import{F as mt,j as At,o as fi,n as Si,p as $i,V as ga,M as Xe,a as _t,f as wi,g as xi}from"./sim-data-CWiyrgvR.js";import{bl as nt,bm as Ti,bn as bt,bo as ki,bp as Ci,bq as Mi,br as Li,S as Ai,bs as zs,bt as Us,bu as Hi,bv as js}from"./sim-world-CBu-sj2B.js";import{r as Ei,a as Bi,b as qi,t as Pi}from"./engine-DnAWCSxW.js";function p(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Pt=["path","shop","creature","decor"];function Ii(e){return e.isZooFence||e.id==="burrow_stone_rune_fence"||e.id==="halloween_arch"||e.id==="hogsmeade_stone_bridge"||e.id==="floo_fireplace_gate"?"fences":e.isBench||e.id==="floating_candles_post"||e.id==="patronus_ward_lantern"?"lights":e.isFarmlandPlot||e.connectableGroup||e.id==="burrow_apple_orchard"||e.id==="whomping_willow"||e.id==="burrow_oak_tree"||e.id==="burrow_pine_tree"||e.id==="burrow_magic_tree"?"nature":"landmarks"}const Di=new Set(["path_cobble","path_snow_brick","path_wood_pier","marble_bench","floating_candles_post","patronus_ward_lantern","burrow_stone_rune_fence"]);function De(e){return!!e.yuleCollection||e.id.startsWith("yule_")||e.id==="snowy_pines"}function ma(e,t,i){return e.isFarmlandPlot&&i&&i>=2?`/trang-trai-hang-soc/sprites/${Ei(i,!1)}.webp`:e.spriteKey?`/trang-trai-hang-soc/sprites/${Bi(e.spriteKey,t)??e.spriteKey}.webp`:Di.has(e.id)?`/trang-trai-hang-soc/paintings/catalog/${e.id}.webp`:null}function re(e){e.selectedCatalogItem=null,e.moveModeActive=!1,e.moveKeepActiveAfterDrop=!1,e.quickStashBrushActive=!1,e.movingBuildingUid=null,e.bulldozerActive=!1,e.pincerActive=!1,e.pincerPicked=null,e.pendingTouchTile=null,e.onBuildStateReset?.()}const Ri=12;function Wo(){return[]}function Ko(e,t){return[t,...e.filter(s=>s!==t)].slice(0,Ri)}const ft=[{mode:"none",label:"Nhiệt"},{mode:"cleanliness",label:"Vệ Sinh"},{mode:"wonder",label:"Kỳ Diệu"},{mode:"biome",label:"Sinh Thái"}],Ni=[".aaa-codex-scroll",".feast-tier-list",".nb-log-list"];function gt(e){if(!e)return{boxTop:0,parentTop:0,dialogTop:0,innerScrollTops:[]};const t=e.parentElement,i=e.closest("dialog"),s=[];for(const n of Ni){const a=e.querySelector(n);a&&a.scrollTop>0&&s.push({selector:n,top:a.scrollTop})}return{boxTop:e.scrollTop,parentTop:t?t.scrollTop:0,dialogTop:i?i.scrollTop:0,innerScrollTops:s}}function Ye(e,t,i=!1){if(!e)return;const s=e.parentElement,n=e.closest("dialog");if(i){e.scrollTop=0,s&&(s.scrollTop=0),n&&(n.scrollTop=0);return}t.boxTop>0&&(e.scrollTop=t.boxTop),s&&t.parentTop>0&&(s.scrollTop=t.parentTop),n&&t.dialogTop>0&&(n.scrollTop=t.dialogTop);for(const a of t.innerScrollTops){const c=e.querySelector(a.selector);c&&(c.scrollTop=a.top)}}function Qo(e){const t=document.createElement("div");t.className="hud-shell-root",t.innerHTML=`
      <div id="hudFrameTop" class="hud-frame-top">
        <!-- KHU VƯỜN HAGRID × HANG SÓC COMPACT SINGLE-ROW TOP HUD -->
        <header class="ts-top-hud hg-top-hud">
          <!-- 1. TOP-LEFT: Level Ring + Unified Supplies Pill -->
          <div class="ts-hud-topleft hg-top-left">
            <button
              id="btnOpenRoadmap"
              type="button"
              class="hg-level-btn"
              aria-label="Hồ sơ cấp độ và lộ trình 7.777 cấp"
              title="Cấp Độ Điền Trang &amp; Lộ Trình 7.777 Cấp"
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

          <!-- 3. TOP-RIGHT: Hagrid's Farm Round Brass Buttons (Cúp Nhà · Kho · Floo/Bạn Bè · Menu Vườn) -->
          <div class="ts-hud-topright hg-top-actions">
            <button
              id="btnHudHouseCup"
              type="button"
              class="hg-round-btn hg-cup-btn"
              aria-label="Mở Cúp 4 Nhà và Bảng Xếp Hạng từng môn"
              title="Cúp 4 Nhà &amp; Bảng Xếp Hạng Từng Môn (Phím L)"
            >
              <span class="hg-round-frame" aria-hidden="true">
                <img src="/trang-trai-hang-soc/sprites/ui_trophy_cup.webp" alt="" class="hg-round-img" aria-hidden="true" />
              </span>
            </button>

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
            <button id="btnOpenWorldMap" type="button" class="hg-menu-node" title="Đại Bản Đồ 12 Vùng Đất (Gồm Hồ Sen &amp; Vịnh Biển) &amp; Lộ Trình 7.777 Cấp">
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
            <button id="btnOpenMatch3" type="button" data-switch-minigame="match3" class="hg-game-pill" title="Bùa Gặt Honeydukes — ${Es.toLocaleString("vi-VN")} Màn (Phím J)">
              Bùa Gặt <small id="lblMatch3Lv" class="sr-only-hud">1/${Es}</small>
            </button>
            <button id="btnOpenPuzzleArcade" type="button" data-switch-minigame="caro" class="hg-game-pill" title="Dò Mìn Phép Thuật — ${Ee.toLocaleString("vi-VN")} Màn (Phím K)">
              Dò Mìn <small id="lblArcadeTowerLv" class="sr-only-hud">0/${Ee*5}</small>
            </button>
            <button type="button" data-switch-minigame="sudoku" class="hg-game-pill" aria-label="Số Học Huyền Bí" title="Số Học Huyền Bí — ${Ee.toLocaleString("vi-VN")} Màn">Số Học</button>
            <button type="button" data-switch-minigame="blocks" class="hg-game-pill" aria-label="Sinh Vật Huyền Bí" title="Sinh Vật Huyền Bí — ${Ee.toLocaleString("vi-VN")} Màn">Sinh Vật</button>
            <button type="button" data-switch-minigame="jigsaw" class="hg-game-pill" aria-label="Tranh Ghép Phép Thuật" title="Tranh Ghép Phép Thuật — ${Ee.toLocaleString("vi-VN")} Màn">Tranh Ghép</button>
            <button type="button" data-switch-minigame="chess" class="hg-game-pill" aria-label="Bắn Cá Hồ Đen" title="Bắn Cá Hồ Đen — ${Ee.toLocaleString("vi-VN")} Màn">Bắn Cá</button>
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

      <!-- DIALOG 2: 7,777 LEVELS & 10 ZONES ROADMAP -->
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
            <h2 id="albumDialogTitle" class="modal-title">Cúp Nhà, BXH &amp; Hồ Sơ</h2>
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

    `,e.root.appendChild(t),e.minimapCanvas=e.root.querySelector("#minimapCanvas")}function Xo(e){const t=()=>{e.openLastPlayedMinigame()};e.root.querySelectorAll("[data-switch-minigame]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.switchMinigame;e.closeHudPopovers(),!v||v==="match3"?e.openMatch3Dialog():v==="farm"?(e.root.querySelector("#match3Dialog")?.close(),e.root.querySelector("#puzzleArcadeDialog")?.close(),e.root.querySelector("#seedQuizDialog")?.close(),e.openLeaderboardDialog("farm","valley")):v==="seedquiz"?e.openSeedQuizDialog():e.openPuzzleArcadeDialog(v)})});const i=()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog")?.showModal()};e.root.querySelector("#btnCornerPlayPuzzle")?.addEventListener("click",t),e.root.querySelector("#chipHudSickle")?.addEventListener("click",i),e.root.querySelector("#xpBarShell")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog")?.showModal()}),e.root.querySelector("#btnOpenMenuSeedQuiz")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSeedQuizDialog(void 0,null,void 0,void 0,void 0,"codex")});const s=r=>{r?.stopPropagation(),e.closeHudPopovers(),e.openWorkshopDialog("barn")};e.root.querySelector("#btnOpenSeedSilo")?.addEventListener("click",r=>{r.stopPropagation(),e.closeHudPopovers(),e.toggleSeedTray()}),e.root.querySelector("#btnOpenPastureTray")?.addEventListener("click",r=>{r.stopPropagation(),e.closeHudPopovers(),e.togglePastureTray()}),e.root.querySelector("#btnOpenStorageBarn")?.addEventListener("click",s),e.root.querySelector("#chipHudBarn")?.addEventListener("click",s),e.root.querySelector("#btnHappySmiley")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnToggleBuildDock")?.addEventListener("click",()=>{if(e.closeHudPopovers(),e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive)e.collapseBuildDock(),re(e);else{const v=e.selectedCatalogItem,b=!!(v&&De(v)),L=v?.category;e.closeSeedTray(),e.closePastureTray(),re(e),e.inspectSelection=null,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=b,e.activeCategory=b?"decor":L&&Pt.includes(L)?L:"shop"}e.refreshAll()}),e.root.querySelector("#btnToggleMinimapHud")?.addEventListener("click",()=>{e.closeHudPopovers(),e.minimapHudVisible=!e.minimapHudVisible,e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.minimapHudVisible&&(e.minimapCollapsed=!1,e.minimapCanvas.classList.remove("hidden")),e.refreshDock()}),e.root.querySelector("#btnToggleQuestTrackerHud")?.addEventListener("click",()=>{e.closeHudPopovers();const r=e.root.querySelector("#questTrackerPanel");r?.classList.toggle("hidden"),e.root.querySelector("#btnToggleQuestTrackerHud")?.setAttribute("aria-pressed",String(!!r&&!r.classList.contains("hidden")))}),e.root.querySelector("#btnHudActiveBuilds")?.addEventListener("click",()=>{e.closeHudPopovers();const r=e.sim.getActiveConstructions(Date.now());if(r.length===0)return;e.activeBuildCycleIdx=(e.activeBuildCycleIdx+1)%r.length;const v=r[e.activeBuildCycleIdx],b=J(v.itemId),L=v.gx+(b?.width??1)*.5,I=v.gy+(b?.height??1)*.5;re(e),e.onFocusGridSmooth?e.onFocusGridSmooth(L,I,Math.max(e.cam.zoom,.95)):$e(e.cam,L,I),e.inspectSelection={kind:"building",uid:v.uid},e.renderInspector()}),e.root.querySelector("#btnToggleManageMenu")?.addEventListener("click",r=>{r.stopPropagation(),e.toggleManagePopover()}),e.root.querySelector("#btnToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnManageToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnHudRoundOrb")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#lblClock")?.addEventListener("click",r=>{r.stopPropagation(),e.toggleWeatherPopover()});const n=()=>{if(e.closeHudPopovers(),e.sim.isLayoutEditModeActive()){const r=e.sim.commitLayoutEditMode();re(e),e.showToast(r.msg,"🔨")}else{const r=e.sim.enterLayoutEditMode();r.ok&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0),e.showToast(r.msg,r.ok?"🔨":"⚠️")}e.refreshAll()};e.root.querySelector("#btnToggleLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuStrollMode")?.addEventListener("click",()=>{e.closeHudPopovers(),re(e);const r=e.sim.toggleStrollMode();e.showToast(r.msg,"🧙"),e.refreshAll()}),e.root.querySelector("#btnOpenDailyProphet")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDailyProphetDialog()}),e.root.querySelector("#btnOpenHogwartsExpress")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openHogwartsExpressDialog()}),e.root.querySelector("#btnOpenDobbyHelper")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDobbyHelperDialog()}),e.root.querySelector("#btnOpenRiverFishing")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openRiverFishingDialog()}),e.root.querySelector("#btnEditQuickStash")?.addEventListener("click",()=>{if(!e.sim.isLayoutEditModeActive())return;const r=!e.quickStashBrushActive;e.quickStashBrushActive=r,r?(e.moveModeActive=!1,e.movingBuildingUid=null,e.selectedCatalogItem=null,e.showToast("📦 Cọ Cất 1 chạm: chạm vào công trình/trang trí để cất nhanh vào Kho!","📦")):(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.showToast("✋ Đã chuyển lại chế độ Dời công trình 1 chạm.","✋")),e.refreshAll()}),e.root.querySelector("#btnEditOpenStash")?.addEventListener("click",()=>{e.quickStashBrushActive=!1,e.moveModeActive=!1,e.movingBuildingUid=null,e.buildSheetOpen=!0,e.christmasTabActive=!1,e.activeCategory="decor",e.activeDecorFilter="stashed",e.refreshAll()}),e.root.querySelector("#btnEditUndo")?.addEventListener("click",()=>{e.sim.undoBuild()?(e.showToast("↩ Đã hoàn tác thao tác quy hoạch.","↩"),e.refreshAll()):e.showToast("Chưa có thao tác nào để hoàn tác.","⚠️")}),e.root.querySelector("#btnEditRedo")?.addEventListener("click",()=>{e.sim.redoBuild()?(e.showToast("↪ Đã làm lại thao tác quy hoạch.","↪"),e.refreshAll()):e.showToast("Chưa có thao tác nào để làm lại.","⚠️")}),e.root.querySelector("#btnEditCommit")?.addEventListener("click",()=>{const r=e.sim.commitLayoutEditMode();re(e),e.showToast(r.msg,"🔨"),e.refreshAll()}),e.root.querySelector("#btnEditCancel")?.addEventListener("click",()=>{const r=e.sim.cancelLayoutEditMode();re(e),e.showToast(r.msg,"↩"),e.refreshAll()}),e.root.querySelector("#btnEditStashAll")?.addEventListener("click",()=>{const r=e.sim.stashAllDecorItems();e.showToast(r.msg,r.ok?"📦":"⚠️"),e.refreshAll()}),e.root.querySelector("#btnEditRestoreAll")?.addEventListener("click",()=>{const r=e.sim.restoreAllStashedDecor();e.showToast(r.msg,r.ok?"🌸":"⚠️"),e.refreshAll()}),e.root.querySelectorAll("[data-edit-preset]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.editPreset;if(e.sim.activePresetSlot=v,e.sim.state.layoutPresets?.[v]){const b=e.sim.applyLayoutPreset(v);e.showToast(b.msg,b.ok?"🔨":"⚠️")}else{const b=e.sim.saveLayoutPreset(v);e.showToast(`Đã lưu "${b.label}" (${b.placements.length} công trình)!`,"🔨")}e.refreshAll()})}),e.root.querySelector("#btnEditSavePreset")?.addEventListener("click",()=>{const r=e.sim.activePresetSlot||"layout_1",v=e.sim.saveLayoutPreset(r);e.showToast(`Đã cập nhật "${v.label}" (${v.placements.length} công trình)!`,"🔨"),e.refreshAll()});const a=e.root.querySelector("#secondaryMapToolsBar");if(a&&typeof HTMLElement<"u"&&!("focusGroup"in HTMLElement.prototype)){const r=Array.from(a.querySelectorAll("button"));r.forEach((v,b)=>{v.tabIndex=b===0?0:-1}),a.addEventListener("focusin",({target:v})=>{v instanceof HTMLButtonElement&&r.includes(v)&&r.forEach(b=>{b.tabIndex=b===v?0:-1})}),a.addEventListener("keydown",v=>{if(r.length===0)return;const b=Math.max(0,r.findIndex($=>$===document.activeElement)),L=typeof getComputedStyle=="function"&&getComputedStyle(a).direction==="rtl";let I=-1;v.key==="ArrowRight"?I=(b+(L?-1:1)+r.length)%r.length:v.key==="ArrowLeft"?I=(b+(L?1:-1)+r.length)%r.length:v.key==="Home"?I=0:v.key==="End"&&(I=r.length-1),I>=0&&(v.preventDefault(),r[I]?.focus())})}const c=r=>{const v=e.root.querySelector("#buildDrawer");if(!v)return;const b=Math.max(180,Math.round(v.clientWidth*.68))*r,L=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;v.scrollBy({left:b,behavior:L?"auto":"smooth"})};e.root.querySelector("#btnDrawerScrollPrev")?.addEventListener("click",()=>{c(-1)}),e.root.querySelector("#btnDrawerScrollNext")?.addEventListener("click",()=>{c(1)});const o=(r,v)=>{r?.addEventListener("wheel",b=>{const L=v?r.querySelector(v):r;L&&L.scrollWidth>L.clientWidth+4&&Math.abs(b.deltaY)>Math.abs(b.deltaX)&&b.deltaY!==0&&(L.scrollLeft+=b.deltaY,b.preventDefault())},{passive:!1})};o(e.root.querySelector("#buildDrawer")),o(e.root.querySelector("#decorCollectionFilterBar")),o(e.root.querySelector("#seedBrushTray"),".seed-tray-scroll"),o(e.root.querySelector("#pastureBrushTray"),".seed-tray-scroll"),window.addEventListener("pointerdown",r=>{if(!e.manageMenuOpen&&!e.weatherPopoverOpen)return;const v=r.target;if(!v)return;const b=e.root.querySelector("#managePopoverMenu"),L=e.root.querySelector("#weatherPopoverMenu"),I=e.root.querySelector("#btnToggleManageMenu"),$=e.root.querySelector("#lblClock");b?.contains(v)||L?.contains(v)||I?.contains(v)||$?.contains(v)||e.closeHudPopovers()}),window.addEventListener("resize",()=>{e.manageMenuOpen?e.positionFloatingPopover(e.root.querySelector("#btnToggleManageMenu"),e.root.querySelector("#managePopoverMenu")):e.weatherPopoverOpen&&e.positionFloatingPopover(e.root.querySelector("#lblClock"),e.root.querySelector("#weatherPopoverMenu"))}),e.root.querySelector("#btnCloseManageMenu")?.addEventListener("click",()=>e.closeHudPopovers()),e.root.querySelector("#btnAccioAll")?.addEventListener("click",()=>{e.closeHudPopovers(),e.sim.castAccioHarvestAll()}),e.root.querySelector("#btnOpenWorkshop")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openWorkshopDialog()}),e.root.querySelector("#btnOpenSuitcase")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSuitcaseDialog()}),e.root.querySelector("#btnOpenQuests")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()}),e.root.querySelector("#yuleEventBanner")?.addEventListener("click",()=>{e.activeQuestTab="quests",e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()});const l=()=>{e.openNeighborDialog()};e.root.querySelector("#btnOpenNeighbors")?.addEventListener("click",l),e.root.querySelector("#btnManageOpenNeighbors")?.addEventListener("click",l);const g=()=>{e.openHarvestFeastDialog()};e.root.querySelector("#btnOpenHarvestFeast")?.addEventListener("click",g),e.root.querySelector("#btnManageOpenFeast")?.addEventListener("click",g),e.root.querySelector("#ribbonUnveilToastCard")?.addEventListener("click",()=>{const r=e.root.querySelector("#ribbonUnveilToastCard");r&&r.classList.add("hidden"),e.ribbonBannerTimer&&(window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=0)});const f=()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog").showModal()};e.root.querySelector("#btnOpenRoadmap")?.addEventListener("click",f),e.root.querySelector("#btnOpenZones")?.addEventListener("click",f),e.root.querySelector("#btnOpenWorldMap")?.addEventListener("click",f),e.root.querySelector("#btnOpenFinance")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnHudHouseCup")?.addEventListener("click",()=>{e.openHouseCupAndLeaderboardDialog("cup")}),e.root.querySelector("#btnOpenAlbum")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderAlbumDialog(),e.root.querySelector("#albumDialog").showModal()}),e.root.querySelector("#btnCycleHeatmap")?.addEventListener("click",()=>{const r=ft.findIndex(I=>I.mode===e.sim.heatmapMode),v=ft[(r+1)%ft.length];e.sim.heatmapMode=v.mode;const b=e.root.querySelector("#btnCycleHeatmap"),L=v.mode!=="none";b.textContent=v.label,b.setAttribute("data-active",String(L)),b.setAttribute("aria-pressed",String(L)),L&&e.showToast(`Đã bật ${v.label}!`,"🌡️")}),e.root.querySelector("#btnPhotoMode")?.addEventListener("click",()=>{e.closeHudPopovers(),e.togglePhotoMode(!0)}),e.root.querySelector("#btnExitPhoto")?.addEventListener("click",()=>{e.togglePhotoMode(!1)}),e.root.querySelector("#btnSavePhotoPng")?.addEventListener("click",r=>{const v=r.currentTarget;v.disabled||(v.disabled=!0,as(e.gameCanvas,`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`).then(()=>e.showToast("Ảnh đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🔥")).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{v.disabled=!1}))}),e.root.querySelector("#btnSaveYulePostcard")?.addEventListener("click",r=>{const v=r.currentTarget;if(v.disabled)return;const b=e.gameCanvas,L=document.getElementById("gpuWorldCanvas"),I=document.createElement("canvas");I.width=Math.max(640,b.width),I.height=Math.max(360,b.height);const $=I.getContext("2d");if(!$)return;L&&L.style.display!=="none"&&L.width>0&&L.height>0&&$.drawImage(L,0,0,I.width,I.height),$.drawImage(b,0,0,I.width,I.height);const T=Math.max(640,I.width),E=Math.max(360,I.height),u=document.createElement("canvas");u.width=T,u.height=E;const k=u.getContext("2d");if(!k)return;k.drawImage(I,0,0,T,E);const N=Math.max(18,Math.round(Math.min(T,E)*.032));k.save(),k.strokeStyle="#14532d",k.lineWidth=N*1.15,k.strokeRect(N*.5,N*.5,T-N,E-N),k.strokeStyle="#f59e0b",k.lineWidth=Math.max(3,N*.18),k.strokeRect(N*.92,N*.92,T-N*1.84,E-N*1.84);const A=["#ef4444","#fbbf24","#34d399","#38bdf8"],d=Math.max(44,Math.round(T/18));for(let U=N*2,V=0;U<=T-N*2;U+=d,V++){const y=A[V%A.length];k.fillStyle=y,k.beginPath(),k.arc(U,N*.92,Math.max(4,N*.24),0,Math.PI*2),k.fill()}const S=Math.min(T-N*4,Math.max(360,Math.round(T*.62))),m=Math.max(44,Math.round(E*.078)),C=Math.round((T-S)*.5),B=E-N*1.4-m;k.fillStyle="rgba(20, 42, 32, 0.9)",k.strokeStyle="#fbbf24",k.lineWidth=2.5,k.beginPath(),k.roundRect(C,B,S,m,14),k.fill(),k.stroke();const P=Math.max(15,Math.round(m*.42));k.font=`700 ${P}px "Be Vietnam Pro", system-ui, sans-serif`,k.fillStyle="#fef3c7",k.textAlign="center",k.textBaseline="middle",k.fillText(`🎄 Giáng Sinh An Lành • ${e.sim.state.parkName} (Cấp ${e.sim.state.level}) ✨`,T*.5,B+m*.52),k.restore(),v.disabled=!0,as(u,`Thiệp Giáng Sinh từ ${e.sim.state.parkName}, cấp ${e.sim.state.level}!`).then(()=>{e.sim.recordFlooShareOrPostcard?.("postcard"),e.showToast("Thiệp đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🎄")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{v.disabled=!1})}),e.root.querySelector("#btnOpenSettings")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderSettingsDialog(),e.root.querySelector("#settingsDialog").showModal()}),e.root.querySelector("#btnToggleQuestCollapse")?.addEventListener("click",r=>{e.questCollapsed=!e.questCollapsed,e.root.querySelector("#questTrackerBody").classList.toggle("hidden",e.questCollapsed);const b=r.currentTarget;b.textContent=e.questCollapsed?"+":"–",b.setAttribute("aria-expanded",String(!e.questCollapsed))}),e.root.querySelector("#btnToggleMinimap")?.addEventListener("click",r=>{e.minimapCollapsed=!e.minimapCollapsed,e.minimapCanvas.classList.toggle("hidden",e.minimapCollapsed);const v=r.currentTarget;v.textContent=e.minimapCollapsed?"+":"–",v.setAttribute("aria-expanded",String(!e.minimapCollapsed))}),e.root.querySelector("#btnFloatingAutoPlace")?.addEventListener("click",()=>{e.onAutoPlaceSelected?.()}),e.root.querySelector("#btnFloatingSecondary")?.addEventListener("click",()=>{if(e.rideCamUid)Lt(e.cam,1),e.refreshDock(),e.showToast(`Đã xoay góc nhìn bản đồ sang ${vt[e.cam.viewRot??0]}!`,"🧭");else if(e.sim.strollModeActive){const r=e.sim.castStrollCareWave();r.msg&&e.showToast(r.msg,"🪄"),e.refreshAll()}else e.moveModeActive&&e.movingBuildingUid||e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory?e.triggerRotateAction():e.activeSeedCropId&&!e.seedTrayOpen?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&!e.pastureTrayOpen&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingSwap")?.addEventListener("click",()=>{if(e.sim.strollModeActive&&!e.selectedCatalogItem){const r=e.sim.cycleStrollRobe();e.showToast(r.msg,"✨"),e.refreshAll();return}if(e.selectedCatalogItem){const r=e.selectedCatalogItem,v=De(r),b=r.category;re(e),e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=v,e.activeCategory=v?"decor":Pt.includes(b)?b:"shop",e.refreshAll()}else e.activeSeedCropId?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingExit")?.addEventListener("click",()=>{e.rideCamUid?(e.rideCamUid=null,e.refreshFloatingBanner()):e.pincerActive||e.moveModeActive||e.bulldozerActive||e.selectedCatalogItem?(re(e),e.refreshAll()):e.activeSeedCropId||e.seedTrayOpen?(e.closeSeedTray(),e.refreshAll()):e.activePastureAnimalId||e.pastureTrayOpen?(e.closePastureTray(),e.refreshAll()):e.sim.strollModeActive?(e.sim.toggleStrollMode(!1),e.refreshAll()):e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1,e.sim.saveToStorage(),e.refreshAll())}),e.root.querySelector("#btnTouchConfirmOk")?.addEventListener("click",()=>{e.onTouchConfirmPlace?.()}),e.root.querySelector("#btnTouchRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnTouchStash")?.addEventListener("click",()=>{e.onTouchStashActiveBuilding?.()}),e.root.querySelector("#btnTouchCancel")?.addEventListener("click",()=>{if(e.moveModeActive&&e.moveKeepActiveAfterDrop&&e.movingBuildingUid){e.movingBuildingUid=null,e.pendingTouchTile=null,e.onTouchCancelPlace?.(),e.refreshAll();return}re(e),e.onTouchCancelPlace?.(),e.refreshAll()});const h=r=>{const v=e.minimapCanvas.getBoundingClientRect(),b=(r.clientX-v.left)/v.width*e.minimapCanvas.width,L=(r.clientY-v.top)/v.height*e.minimapCanvas.height,I=e.minimapCanvas.width*.46/Mt,$=e.minimapCanvas.height*.44/Mt,T=(b-e.minimapCanvas.width*.5)/I,E=(L-8)/$,u=(T+E)*.5,k=(E-T)*.5,{fgx:N,fgy:A}=nn(u,k,e.cam.viewRot??0),d=Math.max(0,Math.min(Mt-1,N)),S=Math.max(0,Math.min(Mt-1,A));e.rideCamUid=null,$e(e.cam,d,S)};let R=!1;e.minimapCanvas.addEventListener("pointerdown",r=>{R=!0,h(r)}),window.addEventListener("pointermove",r=>{R&&h(r)}),window.addEventListener("pointerup",()=>{R=!1}),e.root.querySelectorAll("[data-cat]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.cat;if(!Pt.includes(v))return;const b=e.activeCategory===v&&!(v==="decor"&&e.christmasTabActive);re(e),e.inspectSelection=null,e.christmasTabActive=!1,b?e.activeCategory=null:(e.activeCategory=v,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,v==="decor"&&!["all","recent","stashed","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)&&(e.activeDecorFilter="all")),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelectorAll("[data-decor-event]").forEach(r=>{r.addEventListener("click",()=>{const v=e.activeCategory==="decor"&&e.christmasTabActive;re(e),e.inspectSelection=null,v?(e.activeCategory=null,e.christmasTabActive=!1):(e.activeCategory="decor",e.christmasTabActive=!0,e.buildSheetOpen=!0,e.mapToolsExpanded=!0),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelector("#btnMoveTool")?.addEventListener("click",()=>{const r=!e.moveModeActive;re(e),r&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("Chế độ Di Dời liên hoàn: Chạm từng công trình để dời chỗ (0 Sickle)!","✋")),e.refreshAll()}),e.root.querySelector("#btnRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnBulldoze")?.addEventListener("click",()=>{const r=!e.bulldozerActive;re(e),r&&(e.bulldozerActive=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("🧹 Chế độ Xóa: Kéo lướt để xóa đường/rào hoặc chạm công trình cần dọn!","🧹")),e.refreshAll()}),e.root.querySelector("#btnBuildUndo")?.addEventListener("click",r=>{if(r.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể hoàn tác thao tác của bạn bè!","🏡");return}const b=e.sim.undoBuild();e.showToast(b?"↶ Đã hoàn tác thao tác xây dựng gần nhất.":"Không có thao tác nào để hoàn tác.","↶"),e.refreshAll()}),e.root.querySelector("#btnBuildRedo")?.addEventListener("click",r=>{if(r.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể làm lại thao tác của bạn bè!","🏡");return}const b=e.sim.redoBuild();e.showToast(b?"↷ Đã làm lại thao tác xây dựng.":"Không có thao tác nào để làm lại.","↷"),e.refreshAll()}),e.root.querySelector("#btnBuildDone")?.addEventListener("click",()=>{e.collapseBuildDock(),re(e),e.refreshAll()}),e.root.querySelector("#btnMenuRotateCam")?.addEventListener("click",()=>{Lt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn bản đồ: ${vt[e.cam.viewRot??0]} (Phím Q/E)`,"🧭")}),e.root.querySelector("#btnMenuCutaway")?.addEventListener("click",()=>{e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.closeHudPopovers(),e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Đã bật Nhìn Xuyên Nhà Cao — dễ dàng lát đường khuất phía sau!":"Đã tắt chế độ Nhìn Xuyên Nhà Cao","👁️")}),e.root.querySelector("#btnMenuGrid")?.addEventListener("click",()=>{e.sim.state.settings.showGrid=!e.sim.state.settings.showGrid,e.sim.saveToStorage(),e.closeHudPopovers(),e.refreshAll()}),window.addEventListener("keydown",r=>{if(!(e.root.querySelector("dialog[open]")||document.querySelector("dialog[open]"))&&!(r.target instanceof HTMLInputElement||r.target instanceof HTMLTextAreaElement||r.target instanceof HTMLSelectElement||r.target instanceof HTMLElement&&(r.target.isContentEditable||r.target.classList.contains("drag-handle")||r.target.closest('button, a, summary, [role="button"], [popover]')))){if(r.ctrlKey||r.metaKey||r.altKey){(r.ctrlKey||r.metaKey)&&(r.key==="z"||r.key==="Z")?(r.preventDefault(),r.shiftKey?e.sim.redoBuild():e.sim.undoBuild(),e.refreshAll()):(r.ctrlKey||r.metaKey)&&(r.key==="y"||r.key==="Y")&&(r.preventDefault(),e.sim.redoBuild(),e.refreshAll());return}if(r.key==="n"||r.key==="N")e.openNeighborDialog();else if(r.key==="r"||r.key==="R"){if(e.sim.isVisitingNeighbor)return;e.triggerRotateAction()}else if(r.key==="q"||r.key==="Q")Lt(e.cam,-1),e.refreshDock(),e.showToast(`Góc nhìn: ${vt[e.cam.viewRot??0]}`,"🧭");else if(r.key==="e"||r.key==="E")Lt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn: ${vt[e.cam.viewRot??0]}`,"🧭");else if(r.key==="v"||r.key==="V")e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Bật Nhìn Xuyên Nhà Cao (V)":"Tắt Nhìn Xuyên Nhà Cao","👁️");else if(r.key==="m"||r.key==="M"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể di dời công trình của bạn bè!","🏡");return}const v=!e.moveModeActive;re(e),v&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock(),e.showToast("✋ Chạm chọn từng công trình để di dời liên hoàn (0 Sickle)!","✋")),e.refreshAll()}else if(r.key==="b"||r.key==="B"){if(e.sim.isVisitingNeighbor||e.sim.isHeadmasterPreview){e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Vali Thú nhé!","🧳");return}e.openSuitcaseDialog()}else if(r.key==="j"||r.key==="J")e.openMatch3Dialog();else if(r.key==="k"||r.key==="K")e.openPuzzleArcadeDialog();else if(r.key==="l"||r.key==="L")e.openLeaderboardDialog();else if(r.key==="h"||r.key==="H")e.toggleHudRollup();else if(r.key==="p"||r.key==="P")e.togglePhotoMode();else if(r.key==="x"||r.key==="X"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể phá dỡ tại vườn bạn bè!","🏡");return}const v=!e.bulldozerActive;re(e),v&&(e.bulldozerActive=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock()),e.refreshAll()}else if(r.key==="Escape"){if(e.sim.pendingBuildStroke&&e.sim.cancelBuildStroke(),e.manageMenuOpen||e.weatherPopoverOpen){e.closeHudPopovers();return}if(e.photoModeActive){e.togglePhotoMode(!1);return}if(e.sim.isVisitingNeighbor){e.exitVisitFromHud();return}e.rideCamUid=null,re(e),e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.inspectSelection=null,e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1),e.refreshAll()}else r.key===" "&&(e.rideCamUid=null,$e(e.cam,18,24.5),e.refreshFloatingBanner())}})}function Yo(e,t){e.photoModeActive=typeof t=="boolean"?t:!e.photoModeActive,typeof document<"u"&&(document.body.dataset.photoMode=e.photoModeActive?"true":"false");const i=e.sim.isVisitingNeighbor;e.root.querySelector("#hudFrameTop").classList.toggle("hidden",e.photoModeActive),e.root.querySelector("#bottomDockWrap").classList.toggle("hidden",e.photoModeActive||i),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||i);const s=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,n=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||i||s||n),e.root.querySelector("#visitorDockBar")?.classList.toggle("hidden",e.photoModeActive||!i),e.root.querySelector("#inspectorPanel")?.classList.toggle("hidden",e.photoModeActive||!e.inspectSelection),e.root.querySelector("#minimapWrap").classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible),e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.root.querySelector("#photoModeBar").classList.toggle("hidden",!e.photoModeActive),va(e),ha(e),Vt(e),e.renderTutorialCoach()}function _i(e){return e.photoModeActive?!1:!!e.inspectSelection||e.seedTrayOpen&&!!e.pendingSowPlotUid||e.pastureTrayOpen&&!!e.pendingStockPastureUid}function Zo(e,t){e.hudRolledUp=t!==void 0?t:!e.hudRolledUp,e.hudRolledUp&&(kt(e),Ze(e),e.closeSeedTray(),e.closePastureTray()),Vt(e)}function Vt(e){const t=e.root.querySelector(".hud-shell-root");if(!t)return;const i=_i(e),s=e.hudRolledUp&&!e.photoModeActive&&!i,n=e.sim.isVisitingNeighbor,a=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,c=!e.photoModeActive&&!n&&(e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen);t.classList.toggle("hud-building-focus",i),t.classList.toggle("hud-compact-rolled",s),t.classList.toggle("hud-sheet-or-tray-open",c),e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||n||a||c);const o=e.root.querySelector("#btnToggleHudRollup");o&&(o.setAttribute("aria-pressed",String(e.hudRolledUp)),o.dataset.active=String(e.hudRolledUp),o.title=e.hudRolledUp?"Mở rộng lại các thanh HUD quanh màn hình (Phím H)":"Cuộn gọn các thanh HUD quanh màn hình để nhìn thoáng nông trại (Phím H)");const l=e.root.querySelector("#svgHudRollupChevron");l&&l.setAttribute("d",e.hudRolledUp?"M13.5 19.5 L18 24 L22.5 19.5":"M13.5 23 L18 18.5 L22.5 23");const g=e.root.querySelector("#btnManageToggleHudRollup");g&&(g.textContent=e.hudRolledUp?"Mở HUD":"Ẩn HUD",g.setAttribute("aria-pressed",String(e.hudRolledUp)));const f=e.root.querySelector("#btnHudRoundOrb");f&&(f.classList.toggle("hidden",!e.hudRolledUp||e.photoModeActive||i),f.setAttribute("aria-pressed",String(e.hudRolledUp)),f.dataset.rolled=String(e.hudRolledUp));const h=e.root.querySelector("#lblHudRoundOrbTag");h&&(h.textContent="Hiện HUD");const R=e.root.querySelector("#svgRoundOrbChevron");R&&R.setAttribute("d",e.hudRolledUp?"M16 19.8 L20 23.8 L24 19.8":"M16 23.2 L20 19.2 L24 23.2"),i&&(kt(e),Ze(e),e.root.querySelector("#bottomDockWrap")?.classList.remove("ts-dock-open"),e.root.querySelector("#buildDrawer")?.classList.add("hidden"),e.root.querySelector("#buildDrawerSwipeBar")?.classList.add("hidden"),e.root.querySelector("#decorCollectionFilterBar")?.classList.add("hidden"),e.root.querySelector("#secondaryMapToolsBar")?.classList.add("hidden"))}function kt(e){const t=e.manageMenuOpen||e.weatherPopoverOpen;e.manageMenuOpen=!1,e.weatherPopoverOpen=!1;const i=e.root.querySelector("#managePopoverMenu"),s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu"),a=e.root.querySelector("#lblClock");i?.classList.add("hidden"),s?.classList.add("hidden"),n&&(n.setAttribute("aria-expanded","false"),n.setAttribute("data-active","false")),a&&a.setAttribute("aria-expanded","false"),t&&e.renderTutorialCoach()}function Ze(e){e.buildSheetOpen=!1,e.activeCategory=null,e.christmasTabActive=!1,e.mapToolsExpanded=!1}function Oi(e){return e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen}function Fi(e){Ze(e),e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.activeSeedCropId=null,e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.activePastureAnimalId=null}let We=null;function Vi(){const e=typeof getComputedStyle=="function"&&typeof document<"u"?getComputedStyle(document.documentElement):null,t=c=>{if(!e)return 0;const o=e.getPropertyValue(c).trim();if(!o||o.includes("env(")||o.includes("var(")||o.includes("calc(")||o.includes("max("))return 0;const l=Number.parseFloat(o);return Number.isFinite(l)?l:0};let i=t("--host-inset-top"),s=t("--host-inset-right"),n=Math.max(t("--host-inset-bottom"),t("--hpvn-safe-bottom"),t("--hpvn-dock")),a=t("--host-inset-left");if(typeof document<"u"&&document.body&&typeof getComputedStyle=="function"){(!We||!We.isConnected)&&(We=document.createElement("div"),We.setAttribute("aria-hidden","true"),We.style.cssText=["position:fixed","inset:0","width:0","height:0","visibility:hidden","pointer-events:none","box-sizing:content-box","padding-top:max(0px, var(--host-inset-top, 0px))","padding-right:max(0px, var(--host-inset-right, 0px))","padding-bottom:max(0px, var(--host-inset-bottom, 0px), var(--hpvn-safe-bottom, 0px), var(--hpvn-dock, 0px))","padding-left:max(0px, var(--host-inset-left, 0px))"].join(";"),document.body.appendChild(We));const c=getComputedStyle(We),o=Number.parseFloat(c.paddingTop),l=Number.parseFloat(c.paddingRight),g=Number.parseFloat(c.paddingBottom),f=Number.parseFloat(c.paddingLeft);Number.isFinite(o)&&(i=Math.max(i,o)),Number.isFinite(l)&&(s=Math.max(s,l)),Number.isFinite(g)&&(n=Math.max(n,g)),Number.isFinite(f)&&(a=Math.max(a,f))}return{top:Math.max(8,i),right:Math.max(8,s),bottom:Math.max(8,n),left:Math.max(8,a)}}function ba(e,t,i,s){if(!t&&!s||!i)return;const n=s??t?.getBoundingClientRect(),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!(n&&(n.width>0||n.height>0||n.right>0||n.bottom>0))?n:a?.getBoundingClientRect()??n,l=Vi(),g=l.top,f=l.right,h=l.left,R=l.bottom,r=Math.min(window.innerWidth-h-f,Math.max(248,i.offsetWidth||336)),v=Math.min(i.offsetHeight||420,window.innerHeight-g-R),b=o.left<window.innerWidth*.5?o.left:o.right-r,L=Math.max(h,Math.min(b,window.innerWidth-r-f)),I=Math.max(g,Math.min(o.bottom+8,window.innerHeight-R-v));i.style.left=`${Math.round(L)}px`,i.style.top=`${Math.round(I)}px`}function Jo(e,t){if(e.sim.isVisitingNeighbor){kt(e),e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Menu Khu Vườn nhé!","🦉");return}const i=typeof t=="boolean"?t:!e.manageMenuOpen;if(kt(e),!i)return;(Oi(e)||e.inspectSelection)&&(Fi(e),e.inspectSelection=null,e.refreshAll()),e.manageMenuOpen=!0;const s=e.root.querySelector("#managePopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu");s&&n&&(xs(e),s.classList.remove("hidden"),n.setAttribute("aria-expanded","true"),n.setAttribute("data-active","true"),ba(e,n,s)),e.renderTutorialCoach()}function el(e,t){const i=typeof t=="boolean"?t:!e.weatherPopoverOpen,s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#lblClock"),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!n?.closest("#managePopoverMenu")&&a?a:n??a,l=o?o.getBoundingClientRect():null;kt(e),i&&(e.weatherPopoverOpen=!0,s&&o&&(ua(e),s.classList.remove("hidden"),n?.setAttribute("aria-expanded","true"),ba(e,o,s,l)),e.renderTutorialCoach())}function ua(e){const t=e.root.querySelector("#weatherPopoverMenu");if(!t)return;const i=Date.now(),s=e.sim.getCurrentWeather(i),n=e.sim.getWeatherForecast(4,i),a=e.sim.state.settings.weatherOverride==="auto";t.innerHTML=`
      <div class="hud-popover-title">
        <span>🌦️ Thời Tiết</span>
        <span class="weather-slot-meta">${a?"Tự động":"Khóa"}</span>
      </div>
      <div class="weather-current-banner">
        <div class="weather-current-head">${s.icon} ${p(s.labelVi)}</div>
        <div class="weather-current-buff">✨ ${p(s.buffVi)}</div>
      </div>
      
      <div class="weather-forecast-list">
        ${n.map((c,o)=>{const l=o===0?"Nay":`+${ie(Math.max(1,c.startsInSec))}`;return`
              <div class="weather-slot-row ${o===0?"is-now":""}">
                <span>${c.icon} ${p(c.labelVi)}</span>
                <span class="weather-slot-meta">${p(l)}</span>
              </div>
            `}).join("")}
      </div>
    `}function Ws(e,t,i=!0){const s=t.toLocaleString("vi-VN");e.textContent=window.matchMedia("(max-width: 599px)").matches?Ea(t):s,i&&(e.title=`${s} Sickle`,e.closest("button")?.setAttribute("aria-label",`${s} Sickle — Chạm để chơi kiếm thêm Sickle`))}function Gi(e,t){const i=e.root.querySelector("#lblSickle");if(!i)return;if(e.sim.state.sandboxMode){e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0),i.textContent="∞",e.displayedSickle=t;return}const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(e.displayedSickle<0||s||Math.abs(t-e.displayedSickle)<=1){e.displayedSickle=t,Ws(i,Math.round(t));return}e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0);const n=e.displayedSickle,a=performance.now(),c=420,o=l=>{const g=Math.min(1,(l-a)/c),f=1-Math.pow(1-g,3),h=Math.round(n+(t-n)*f);e.displayedSickle=h,Ws(i,h,g>=1),g<1?e.galleonRollRaf=requestAnimationFrame(o):(e.displayedSickle=t,e.galleonRollRaf=0)};e.galleonRollRaf=requestAnimationFrame(o)}function tl(e,t,i,s,n){const a=e.root.querySelector(`[data-fly-target="${t}"]`),c=e.root.querySelector("#flyRewardLayer");if(!a||!c)return;const o=()=>{a.classList.remove("hud-chip-pulse"),a.offsetWidth,a.classList.add("hud-chip-pulse")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||e.photoModeActive){o(),e.sim.audio.playFlyTick(0);return}const l=a.getBoundingClientRect();if(l.width<=0&&l.height<=0)return;const g=l.left+l.width*.5,f=l.top+l.height*.5,h=typeof s=="number"&&Number.isFinite(s)?Math.max(24,Math.min(window.innerWidth-24,s)):window.innerWidth*.5,R=typeof n=="number"&&Number.isFinite(n)?Math.max(24,Math.min(window.innerHeight-24,n)):window.innerHeight*.54,r={galleons:"🪙",stars:"🌟",sand:"⏳",xp:"✨"},v=t==="stars"||t==="sand"?Math.min(5,Math.max(1,Math.round(i))):Math.min(7,Math.max(2,Math.ceil(Math.log2(Math.max(2,i)))));for(let b=0;b<v;b++){const L=document.createElement("div");L.className="fly-reward-token",L.dataset.kind=t,L.textContent=r[t],c.appendChild(L);const I=b/Math.max(1,v)*Math.PI*2+(Math.random()-.5)*.5,$=14+b%3*9,T=h+Math.cos(I)*$,E=R+Math.sin(I)*$*.7,u=(T+g)*.5+(b%2===0?-42:42),k=Math.min(E,f)-(48+b%3*18),N=560+b*48,A=b*52,d=L.animate([{transform:`translate3d(${T}px, ${E}px, 0) scale(0.55)`,opacity:.25,offset:0},{transform:`translate3d(${T}px, ${E-12}px, 0) scale(1.14)`,opacity:1,offset:.18},{transform:`translate3d(${u}px, ${k}px, 0) scale(1.04)`,opacity:1,offset:.58},{transform:`translate3d(${g}px, ${f}px, 0) scale(0.68)`,opacity:.92,offset:1}],{duration:N,delay:A,easing:"cubic-bezier(0.22, 0.88, 0.36, 1)",fill:"forwards"});d.onfinish=()=>{L.remove(),o(),e.sim.audio.playFlyTick(b)}}}function rs(e,t=""){const i=e.trim();return i.replace(/^(?:[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]|\s)+/u,"")||i}const zi=1200,Fe=[];let Ks=0,Yt=0,It=null;function qe(e,t,i="🦉"){const s=rs(t,i);if(s){if(It?.isConnected&&It.dataset.msg===s)return ya(It);s!==Fe[Fe.length-1]&&(Fe.length>=3&&Fe.shift(),Fe.push(s),cs(e))}}let Qs=0;function ya(e,t){window.clearTimeout(Qs),Qs=window.setTimeout(()=>{const i=t??e.parentElement;e.remove();const s=i;if(s&&!s.childElementCount&&typeof s.hidePopover=="function")try{s.matches(":popover-open")&&s.hidePopover()}catch{}},3500)}function Ui(e){const t=e.root.querySelector("#toastStack")??(typeof document<"u"?document.getElementById("toastStack"):null);if(!t)return null;const i=Array.from(e.root.querySelectorAll("dialog[open]")),s=i.length>0?i[i.length-1]:null;return s?t.parentElement!==s&&(s.appendChild(t),s.addEventListener("close",()=>{const n=Array.from(e.root.querySelectorAll("dialog[open]")),a=n.length>0?n[n.length-1]:e.root;t.parentElement!==a&&a.appendChild(t)},{once:!0})):t.parentElement!==e.root&&e.root.appendChild(t),t}function cs(e){if(Yt)return;const t=Ui(e);if(!t){Fe.length=0;return}const i=t.childElementCount?Ks+zi-Date.now():0;if(i>0){Yt=window.setTimeout(()=>{Yt=0,cs(e)},i);return}const s=Fe.shift();if(!s)return;const n=document.createElement("div");n.className="parchment-dark owl-toast",n.dataset.msg=s,n.appendChild(document.createElement("span")).textContent=s,t.replaceChildren(n);const a=t;if(typeof a.showPopover=="function")try{t.hasAttribute("popover")||t.setAttribute("popover","manual"),t.matches(":popover-open")&&a.hidePopover?.(),a.showPopover()}catch{}It=n,Ks=Date.now(),ya(n,t),Fe.length&&cs(e)}function sl(e,t){const i=Math.max(1,Math.round(t.awaySeconds/60)),s=e.root.querySelector("#offlineDialogContent");s.innerHTML=`
      <dl class="hs-rows">
        <div><dt>Vắng mặt</dt><dd>${i.toLocaleString("vi-VN")} phút</dd></div>
        <div><dt>Sickle</dt><dd>+${t.galleonsEarned.toLocaleString("vi-VN")} Sickle</dd></div>
        <div><dt>XP</dt><dd>+${t.xpEarned.toLocaleString("vi-VN")}</dd></div>
        <div><dt>Công trình xong</dt><dd>${t.buildingsFinished}</dd></div>
      </dl>
      <form method="dialog" class="hs-dlg-actions"><button type="submit" class="brass-btn gold-cta">Nhận</button></form>
    `,e.root.querySelector("#offlineDialog").showModal()}function va(e){const t=e.root.querySelector("#floatingModeBanner"),i=e.root.querySelector("#floatingBannerText"),s=e.root.querySelector("#btnFloatingAutoPlace"),n=e.root.querySelector("#btnFloatingSecondary"),a=e.root.querySelector("#btnFloatingSwap"),c=e.root.querySelector("#btnFloatingExit");if(e.root.classList.toggle("is-pincer-mode",e.pincerActive&&!e.photoModeActive),!(!t||!i||!n||!a||!c)){if(s?.classList.add("hidden"),a.classList.add("hidden"),c.classList.add("gold-cta"),e.photoModeActive){t.classList.add("hidden");return}if(e.rideCamUid){const o=e.sim.state.buildings.find(g=>g.uid===e.rideCamUid),l=o?J(o.itemId):void 0;if(!o||!l)e.rideCamUid=null;else{t.classList.remove("hidden"),i.textContent=`🎥 ${l.name}${e.rideCamSpeedText?` • ${e.rideCamSpeedText}`:""}`,n.textContent="🧭 90°",n.classList.remove("hidden"),c.textContent="✕";return}}if(e.pincerActive){t.classList.remove("hidden"),i.textContent=e.pincerPicked?`🤏 Đang gắp ${e.pincerPicked.label} — Chạm ô để thả`:"🤏 Điều phối nhân sự — Chạm ô để thả • Esc hủy",n.classList.add("hidden"),c.textContent="✕";return}if(e.quickStashBrushActive){t.classList.remove("hidden"),i.textContent="📦 Cất 1 chạm — Chạm công trình/trang trí để cất vào Kho (0 Sickle)",n.classList.add("hidden"),c.textContent="✕";return}if(e.moveModeActive){if(t.classList.remove("hidden"),e.movingBuildingUid){const o=e.sim.state.buildings.find(g=>g.uid===e.movingBuildingUid),l=o?J(o.itemId):void 0;i.textContent=`✋ ${l?.name??"Dời chỗ"}`,n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden"),c.textContent="✕"}else i.textContent="✋ Chọn công trình để dời",n.classList.add("hidden"),c.textContent="✕";return}if(e.bulldozerActive){t.classList.remove("hidden"),i.textContent="🧹 Phá dỡ",n.classList.add("hidden"),c.textContent="✕";return}if(e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory){const o=e.selectedCatalogItem,l=o.category!=="path"&&o.category!=="terrain"&&!o.isFarmlandPlot&&!o.connectableGroup&&!o.isZooFence,g=o.category!=="path"&&o.category!=="terrain"&&!o.isCoasterTrackPiece&&!o.isZooFence&&!o.elevationDelta,f=e.sim.getEffectiveItemStarCost(o),h=f>0?`🌟 ${f}`:o.cost===0?"0 Sickle":`${o.cost.toLocaleString("vi-VN")} Sickle`;t.classList.remove("hidden"),i.textContent=`🏗️ ${o.name} • ${h}`,g&&s&&(s.textContent="⚡ Đặt Ngay",s.classList.remove("hidden"),c.classList.remove("gold-cta")),l?(n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden")):n.classList.add("hidden"),a.textContent="📦 Đổi",a.classList.remove("hidden"),c.textContent="✕";return}if(e.activeSeedCropId&&!e.seedTrayOpen){const o=ue[e.activeSeedCropId],l=e.sim.getSeedCount(e.activeSeedCropId);t.classList.remove("hidden"),i.textContent=`🌱 ${o.emoji} ${o.name} (${l})`,n.textContent="🌱 Đổi",n.classList.remove("hidden"),c.textContent="✕";return}if(e.activePastureAnimalId&&!e.pastureTrayOpen){const o=Ne[e.activePastureAnimalId];t.classList.remove("hidden"),i.textContent=`🐾 ${o.emoji} ${o.name} (${o.cost.toLocaleString("vi-VN")} Sickle)`,n.textContent="🐾 Đổi",n.classList.remove("hidden"),c.textContent="✕";return}if(e.sim.strollModeActive&&!e.sim.isVisitingNeighbor){t.classList.remove("hidden"),i.textContent="🧙 Đi dạo · Chạm đường hoặc WASD",n.textContent="🪄 Chăm quanh",n.classList.remove("hidden"),a.textContent="✨ Đổi áo",a.classList.remove("hidden"),c.textContent="✕";return}if(e.sim.state.settings.cutawayMode){t.classList.remove("hidden"),i.textContent="👁️ Nhìn xuyên",n.classList.add("hidden"),c.textContent="✕";return}t.classList.add("hidden")}}function ha(e){const t=e.root.querySelector("#touchConfirmBar"),i=e.root.querySelector("#lblTouchConfirm"),s=e.root.querySelector("#btnTouchRotate"),n=e.root.querySelector("#btnTouchStash");if(!t||!i)return;if(e.photoModeActive||!e.pendingTouchTile){t.classList.add("hidden");return}const a=e.selectedCatalogItem??(e.moveModeActive&&e.movingBuildingUid?J(e.sim.state.buildings.find(l=>l.uid===e.movingBuildingUid)?.itemId??"")??null:null),c=!!(a&&a.category!=="path"&&a.category!=="terrain"&&!a.isFarmlandPlot&&!a.connectableGroup&&!a.isZooFence),o=!!(e.moveModeActive&&e.movingBuildingUid&&e.sim.canStashBuilding(e.movingBuildingUid));s?.classList.toggle("hidden",!c),n?.classList.toggle("hidden",!o),t.classList.remove("hidden"),i.textContent=`📍 ${e.pendingTouchTile.label}`}function ji(e){const t=e.root.querySelector("#yuleEventBanner"),i=e.root.querySelector("#yuleEventBannerTitle"),s=e.root.querySelector("#yuleEventBannerTask"),n=e.root.querySelector("#yuleEventBannerProgress");if(!t||!i||!s||!n)return;const a=e.sim.getYuleEventStatus();if(e.photoModeActive||e.sim.isVisitingNeighbor||!a.active||!a.dayDef){t.classList.add("hidden");return}const c=a.dayDef.main,o=e.sim.getYuleTaskProgress(c.id),l=e.sim.getYuleTaskTarget(c.id),g=a.claimedMainDays.includes(a.day);i.textContent=`🎄 Yule • Ngày ${a.day}/36`,s.textContent=g?"Đã nhận phần thưởng":c.titleVi,n.textContent=g?"✓":`${Math.min(o,l)}/${l}`,t.classList.remove("hidden")}function Wi(e){const t=e.sim.getYuleEventStatus();if(!t.active||!t.dayDef||e.photoModeActive||e.sim.isVisitingNeighbor){e.yuleReadySig="";return}const s=[t.dayDef.main,...t.dayDef.side].filter(a=>!(a===t.dayDef.main?t.claimedMainDays.includes(t.day):t.claimedSideTaskIds.includes(a.id))&&e.sim.getYuleTaskProgress(a.id)>=a.amount);if(s.length===0){e.yuleReadySig="";return}const n=s.map(a=>a.id).join("|");e.yuleReadySig!==n&&(e.yuleReadySig=n,e.showToast(`🎄 Yule: ${s.length} nhiệm vụ sẵn sàng — mở bảng Nhiệm Vụ để nhận!`,"🎄"))}function St(e){const t=e.sim.isVisitingNeighbor;t&&(re(e),e.inspectSelection=null,e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null),Qi(e),ji(e),Wi(e),Xi(e),ds(e),e.renderSeedTray(),e.renderPastureTray(),e.renderVisitorDockBar(),e.root.querySelector("#bottomDockWrap")?.classList.toggle("hidden",e.photoModeActive||t),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||t);const i=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,s=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||t||i||s),e.root.querySelector("#btnOpenSeedSilo")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenPastureTray")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenHarvestFeast")?.classList.toggle("hidden",t),e.refreshHarvestFeastBadges(),xs(e),e.root.querySelector("#harvestFeastDialog")?.open&&e.renderHarvestFeastDialog(),document.activeElement?.id!=="inpBuildingPrice"&&e.renderInspector(),va(e),ha(e),Vt(e),e.renderTutorialCoach()}function Ki(e){const t=new Date,i=String(t.getHours()).padStart(2,"0"),s=String(t.getMinutes()).padStart(2,"0");e.sim.getRealTimePeriod(t);const n=e.sim.getCurrentWeather(t.getTime()),a=e.root.querySelector("#lblClock");if(a){const r=`${i}:${s}|${e.sim.simSpeed}|${n.labelVi}`;if(a.dataset.clockSig!==r){a.dataset.clockSig=r;const v=e.sim.simSpeed===2?' <span class="speed-mini-tag">2×</span>':"";a.innerHTML=`<span>${i}:${s}</span>${v}`,a.setAttribute("aria-label",`${i}:${s} · ${n.labelVi}`),a.title=n.labelVi}}e.weatherPopoverOpen&&ua(e);const c=e.sim.getActiveFestival(t),o=typeof e.sim.isWinterMainMapActive=="function"&&e.sim.isWinterMainMapActive();if(typeof document<"u"){const r=e.sim.isYuleVisualThemeActive(t)||o?"true":"false";document.documentElement.dataset.yuleTheme!==r&&(document.documentElement.dataset.yuleTheme=r)}const l=e.root.querySelector("#lblFestival");l&&(c==="lunar_tet"?(l.classList.remove("hidden"),l.textContent="🏮 Tết Việt +15% 🪙"):c==="mid_autumn"?(l.classList.remove("hidden"),l.textContent="🥮 Trung Thu +Hoa"):c==="halloween"?(l.classList.remove("hidden"),l.textContent="🎃 +35% XP"):c==="christmas"?(l.classList.remove("hidden"),l.textContent="🎄 Giáng Sinh +25% 🪙"):c==="quidditch_cup"&&!o?(l.classList.remove("hidden"),l.textContent="🏆 Quidditch +Cúp"):o?(l.classList.remove("hidden"),l.textContent="🎄 Đồi Tuyết Giáng Sinh"):l.classList.add("hidden")),e.sim.tickMatch3Hearts(Date.now());const g=e.sim.state,f=e.root.querySelector("#lblPuzzleHearts");if(f&&g.match3)if(g.sandboxMode)f.textContent="∞";else if(g.match3.hearts>=Nt)f.textContent=`${g.match3.hearts}/${Nt}`;else{const r=Math.max(0,Math.ceil((g.match3.nextHeartAt-Date.now())/1e3)),v=Math.floor(r/60),b=String(r%60).padStart(2,"0");f.textContent=`${g.match3.hearts} (${v}:${b})`}const h=e.root.querySelector("#btnHudActiveBuilds"),R=e.root.querySelector("#lblActiveBuilds");if(h&&R){const r=e.sim.getActiveConstructions(Date.now());if(r.length===0)h.classList.add("hidden");else{h.classList.remove("hidden");const v=Math.max(1,Math.ceil((r[0].constructEndsAt-Date.now())/1e3));R.textContent=String(r.length),h.title=`Đang xây (${ie(v)})`}}}function Qi(e){const t=e.sim.state,i=e.sim.getRequiredLevelTrial(),s=Math.max(0,t.xp)%mt,n=Math.max(6,Math.min(100,s/mt*100));e.root.querySelector("#lblLevelNum").textContent=String(t.level),e.root.querySelector("#lblTitle").textContent=(e.sim.isHeadmasterPreview?"🔮 [Xem Thử] ":"")+fs(t.level),e.root.querySelector("#barXpFill").style.width=`${n}%`,e.root.querySelector("#xpBarShell")?.classList.remove("trial-waiting");const c=e.root.querySelector("#lblParkRibbonName");if(c){const Q=e.sim.getActiveVisitingNeighbor();c.textContent=Q?`🚂 Thăm: ${Q.avatarEmoji} ${Q.parkName}`:t.parkName||"Trang Trại Hang Sóc"}e.refreshNeighborBadges();const o=e.sim.getWinsProgressForCurrentLevel(),l=e.sim.getTotalTowerClearedStages(),g=t.level>=Ce?100:Math.min(100,Math.max(8,Math.round(o.current/Math.max(1,o.required)*100))),f=e.root.querySelector("#btnOpenRoadmap");f&&(f.style.setProperty("--hg-lvl-pct",String(g)),f.title=t.level>=Ce?`👑 Cấp Tối Đa ${Ce} • Rương XP: ${s}/${mt} • Tháp 6 Môn: ${l.cleared.toLocaleString("vi-VN")}/${l.total.toLocaleString("vi-VN")} Màn`:`Cấp ${t.level} → ${t.level+1}: Đã thắng ${o.current}/${o.required} màn • Rương XP: ${s}/${mt}`);const h=e.root.querySelector("#barLevelTopFill");h&&(h.style.width=`${g}%`,h.parentElement&&(h.parentElement.title=t.level>=Ce?`👑 Đã đạt Cấp Tối Đa ${Ce} • Tháp 6 Môn: ${l.cleared.toLocaleString("vi-VN")}/${l.total.toLocaleString("vi-VN")} Màn`:`Cấp Giải Đố ${t.level} → ${t.level+1}: Đã thắng ${o.current}/${o.required} màn mới • Tháp 6 Môn: ${l.cleared.toLocaleString("vi-VN")}/${l.total.toLocaleString("vi-VN")} Màn`));const R=e.root.querySelector("#lblXpFraction");R&&(R.textContent=`🎁 ${s}/${mt}`);const r=e.sim.ensureFarmBarn(),v=e.sim.getBarnTotalUsed(),b=e.root.querySelector("#lblStorageBarn");b&&(b.textContent=`${v}/${r.capacity}`),Gi(e,t.galleons);const L=t.sandboxMode?"∞":String(t.match3?.stars??0),I=e.root.querySelector("#lblPuzzleStars");I&&t.match3&&(I.textContent=L);const $=e.root.querySelector("#lblHudHubStars");$&&($.textContent=L);const T=e.root.querySelector("#lblHudHubTrial");T&&(t.level>=Ce||t.sandboxMode||e.sim.isHeadmasterPreview||!i?T.textContent=`🌟 ${l.cleared}/${l.total}`:T.textContent=`🔥 ${i.icon} ${o.current}/${o.required}`),e.root.querySelector("#btnHudMinigameHub")?.classList.remove("trial-urgent");const E=e.sim.getDisciplineStageInfo("match3"),u=e.sim.getLastPlayedMinigame(),k=u==="farm"?i?.kind??"match3":u;let N="🍬 Bùa Gặt",A="/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp",d=E.isMaxed?`👑 ${E.maxStage}`:`Màn ${E.currentStage}`;if(k==="caro"){const Q=e.sim.getDisciplineStageInfo("caro");N="🧨 Dò Mìn",A="/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1",d=Q.isMaxed?`👑 ${Ee}`:`Màn ${Q.currentStage}`}else if(k==="sudoku"){const Q=e.sim.getDisciplineStageInfo("sudoku");N="🔢 Số Học",A="/trang-trai-hang-soc/sprites/m3_piece_scroll.webp",d=Q.isMaxed?`👑 ${Ee}`:`Màn ${Q.currentStage}`}else if(k==="blocks"){const Q=e.sim.getDisciplineStageInfo("blocks");N="🦄 Sinh Vật",A="/trang-trai-hang-soc/sprites/beast_niffler.webp",d=Q.isMaxed?`👑 ${Ee}`:`Màn ${Q.currentStage}`}else if(k==="chess"){const Q=e.sim.getDisciplineStageInfo("chess");N="🎯 Bắn Cá",A="/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2",d=Q.isMaxed?`👑 ${Ee}`:`Màn ${Q.currentStage}`}else if(k==="jigsaw"){const Q=e.sim.getDisciplineStageInfo("jigsaw");N="🧩 Tranh Ghép",A="/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp",d=Q.isMaxed?`👑 ${Ee}`:`Màn ${Q.currentStage}`}else if(k==="block_blast"){const Q=e.sim.getBonusArcadeRecord("block_blast"),le=Math.max(1,Math.min(tt,Q.unlockedStage));N="🧱 Khảm Ngọc",A="/trang-trai-hang-soc/sprites/res_brick.webp",d=le>=tt?`👑 ${tt}`:`Màn ${le}`}else if(k==="pvz"){const Q=e.sim.getBonusArcadeRecord("pvz"),le=Math.max(1,Math.min(tt,Q.unlockedStage));N="🌱 Vườn Thủ",A="/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",d=le>=tt?`👑 ${tt}`:`Màn ${le}`}else k==="seedquiz"&&(N="🪄 Thần Chú",A="/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",d="Ôn Tập");const S=e.root.querySelector("#imgCornerPlayIcon");S&&S.getAttribute("src")!==A&&S.setAttribute("src",A);const m=rs(N),C=rs(d.replace("👑","Màn"));let B=0;if(!t.sandboxMode&&k==="match3"&&t.level<Ce){const Q=t.match3?.stars??0,le=new Set(t.buildings.map(te=>te.itemId)),Se=new Set(t.unlockedZones);for(const te of Qe){if(Se.has(te.id)||t.level<te.unlockLevel)continue;const de=Ss(te)-Q;de>=1&&de<=25&&(B===0||de<B)&&(B=de)}for(const te of ot){if(te.isThemeParkLegacy||le.has(te.id)||!e.sim.isCatalogItemUnlocked(te))continue;const de=e.sim.getEffectiveItemStarCost(te),xe=de-Q;de>0&&xe>=1&&xe<=25&&(B===0||xe<B)&&(B=xe)}}const P=t.level>=Ce?`Cấp ${Ce}`:B>0?`Cần +${B} Sao`:`${o.current}/${o.required} màn`,U=t.level>=Ce?`Cấp ${Ce}`:B>0?`Cần thêm ${B} Sao · Lên cấp ${t.level+1}: ${o.current}/${o.required} màn`:`Lên cấp ${t.level+1}: ${o.current}/${o.required} màn`,V=e.root.querySelector("#badgeCornerPlayBonus");V&&(V.textContent=m,V.classList.remove("hidden"));const y=e.root.querySelector("#lblCornerPlayStage");y&&(y.textContent=C);const D=e.root.querySelector("#lblCornerPlaySub");D&&(D.textContent=P);const M=e.root.querySelector("#btnCornerPlayPuzzle");if(M){const Q=`Chơi tiếp ${m} — ${C} · ${U}`;M.title=Q,M.setAttribute("aria-label",Q)}e.root.querySelectorAll("[data-switch-minigame]").forEach(Q=>{const le=Q.dataset.switchMinigame===k;Q.dataset.active=String(le),le?Q.setAttribute("aria-current","true"):Q.removeAttribute("aria-current")});const q=e.root.querySelector("#badgeBuildReadyCount");if(q){const Q=new Set(t.buildings.map(te=>te.itemId)),le=t.sandboxMode?999:t.match3?.stars??0,Se=ot.filter(te=>{if(te.isThemeParkLegacy)return!1;const de=e.sim.getEffectiveItemStarCost(te);return de<=0||!e.sim.isCatalogItemUnlocked(te)?!1:!Q.has(te.id)&&le>=de}).length;Se>0&&!e.sim.isHeadmasterPreview?(q.textContent=String(Se),q.classList.remove("hidden")):q.classList.add("hidden"),q.closest("button")?.setAttribute("aria-label",Se>0&&!e.sim.isHeadmasterPreview?`Xây Dựng · ${Se} bản vẽ đủ sao`:"Xây Dựng")}const w=e.root.querySelector("#lblMatch3Lv");w&&t.match3&&(w.textContent=E.isMaxed?`👑${E.maxStage}`:`${E.currentStage}/${E.maxStage}`);const F=e.root.querySelector("#lblArcadeTowerLv");if(F){const Q=Math.max(0,l.cleared-E.clearedStages),le=Ee*5;F.textContent=Q>=le?`👑${le}`:`${Q}/${le}`}e.root.querySelector("#lblSand").textContent=t.sandboxMode?"∞":String(t.timeSand),e.root.querySelector("#lblWonder").textContent=e.sim.getParkWonderScore().toFixed(1);const _=e.sim.getActiveStoryQuest(),G=e.sim.getReadyOwlOrdersCount(),z=e.sim.getGardenQuestSummary(),K=(_?.completed?1:0)+z.readyCount+t.dailyQuests.filter(Q=>Q.completed&&!Q.claimed).length,x=G+K,H=x>0?x:r.owlOrders.length,O=e.root.querySelector("#badgeQuestCount");H>0?(O.textContent=String(H),O.classList.toggle("is-ready-green",G>0),O.classList.remove("hidden")):O.classList.add("hidden"),O.closest("button")?.setAttribute("aria-label",x>0?`Đơn Hàng Cú & Nhiệm Vụ · ${x} xong`:H>0?`Đơn Hàng Cú & Nhiệm Vụ · ${H} đơn`:"Đơn Hàng Cú & Nhiệm Vụ");const W=e.sim.ensureMarketFairState().deals.filter(Q=>!Q.claimed&&(t.sandboxMode||e.sim.getFarmItemCount(Q.inputItemId)>=Q.inputQty)).length,X=t.supply.cargoCrates.filter(Q=>e.sim.getCargoCrateStockInfo(Q).canFulfill).length+W,Y=e.root.querySelector("#badgeWorkshopCount");Y&&(X>0?(Y.textContent=String(X),Y.classList.remove("hidden")):Y.classList.add("hidden"));const oe=e.sim.getClaimableRetentionCount().total,ee=e.root.querySelector("#badgeCardCount");ee&&(oe>0?(ee.textContent=String(oe),ee.classList.remove("hidden")):ee.classList.add("hidden")),e.refreshSuitcaseBadge();const ye=ia(t,e.sim.isHeadmasterPreview).eventsAndSocial,he=e.root.querySelector("#badgeSuitcaseCount"),Me=ye&&he&&!he.classList.contains("hidden")?Math.max(0,Number.parseInt(he.textContent||"0",10)||0):0,Pe=ye?e.sim.getClaimableHarvestFeastCount():0,we=In(e.sim),Le=Dn(e.sim),Je=Rn(Nn(e.sim)),ze=(Q,le)=>{const Se=e.root.querySelector(Q);Se&&(le>0?(Se.textContent=String(le),Se.classList.remove("hidden")):Se.classList.add("hidden"))};ze("#badgeProphetCount",we),ze("#badgeExpressCount",Le),ze("#badgeDobbyCount",Je);const ge=e.root.querySelector("#badgeManageMenuDot");if(ge){const le=(ye?X:0)+oe+Pe+Me+we+Le+(Je>0?1:0);le>0?(ge.textContent=String(le),ge.classList.remove("hidden")):ge.classList.add("hidden")}xs(e);const _e=e.root.querySelector("#btnCycleHeatmap");if(_e){const Q=ft.find(Se=>Se.mode===e.sim.heatmapMode)??ft[0],le=e.sim.heatmapMode!=="none";_e.textContent=Q.label,_e.dataset.active=String(le),_e.setAttribute("aria-pressed",String(le))}Ki(e)}function xs(e){const t=e.sim.state,i=ia(t,e.sim.isHeadmasterPreview),s=(t.match3?.hearts??Nt)>=Nt&&!t.sandboxMode;e.sim.getActiveConstructions(Date.now()).length>0,e.root.querySelector("#btnHudHeartChip")?.classList.toggle("hidden",s),e.root.querySelector("#btnOpenPuzzleArcade")?.classList.remove("hidden"),e.root.querySelector("#btnOpenSuitcase")?.classList.remove("hidden");const n=e.root.querySelector("#hgMenuNextUnlock"),a=e.root.querySelector("#hgMenuNextUnlockText");if(n)if(i.nextUnlock){const o=`✨ Cấp ${i.nextUnlock.unlockLevel} mở khóa: ${i.nextUnlock.titleVi}`;a?a.textContent=o:n.textContent=o,n.classList.remove("hidden")}else n.classList.add("hidden");if(e.root.querySelectorAll("[data-unlock-feature]")?.forEach(o=>{const l=o.dataset.unlockFeature;if(!l)return;const f=!on(t,l,e.sim.isHeadmasterPreview),R=`Cấp ${o.dataset.unlockLevel||String(ln(l).unlockLevel)}`;o.classList.toggle("is-tier-preview",f),f?(o.dataset.unlockBadge=R,o.style&&(o.style.opacity="0.82")):(delete o.dataset.unlockBadge,o.style&&(o.style.opacity=""));const r=o.querySelector(".hg-tier-lock-pill");r&&(r.textContent=R,r.classList.toggle("hidden",!f))}),i.eventsAndSocial||(e.root.querySelector("#badgeFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeSuitcaseCount")?.classList.add("hidden")),e.sim.isHeadmasterPreview&&e.minimapCollapsed){e.minimapCollapsed=!1,e.minimapHudVisible=!0,e.minimapCanvas?.classList.remove("hidden");const o=e.root.querySelector("#btnToggleMinimap");o&&(o.textContent="–",o.setAttribute("aria-expanded","true"))}}function Xi(e){const t=e.root.querySelector("#questTrackerBody");if(!t)return;const i=e.sim.state,s=e.sim.getRequiredLevelTrial();e.sim.isCurrentLevelTrialPassed(),e.sim.isWaitingOnLevelTrial();const n=e.sim.getActiveStoryQuest(),a=[...e.sim.ensureGardenQuests()].sort((o,l)=>Number(l.completed&&!l.claimed)-Number(o.completed&&!o.claimed)).slice(0,2);let c="";if(s&&!i.sandboxMode&&!e.sim.isHeadmasterPreview){const o=e.sim.getWinsProgressForCurrentLevel(),l=e.sim.getDisciplineStageInfo(s.kind);c+=`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;font-weight:700;">
            <span>🔥 ${s.icon} ${p(s.shortVi)} (${l.currentStage}/${l.maxStage}) • ${o.current}/${o.required}</span>
            <button type="button" data-open-trial="${s.kind}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">
              ▶️ Chơi
            </button>
          </div>
        </div>
      `}if(n){const o=Math.min(100,Math.round(n.progress/Math.max(1,n.targetAmount)*100)),l=e.sim.getStoryAutoActionPreview();c+=`
        <div class="quest-card-mini" style="border-color:var(--brand-color);background:var(--quest-accent-bg);">
          <div style="font-size:12px;font-weight:700;color:var(--ink);">${p(n.giverEmoji)} ${p(n.title)}</div>
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${o}%"></div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:12px;font-weight:700;">
            <span>${Math.min(n.progress,n.targetAmount)}/${n.targetAmount}</span>
            ${n.completed?`<button type="button" data-claim="${p(n.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 +${n.rewardSickle} Sickle</button>`:`<button type="button" data-star-story="1" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;" title="${p(l.longLabel)}">${p(l.shortLabel)}</button>`}
          </div>
        </div>
      `}for(const o of a){const l=Math.min(100,Math.round(o.progress/Math.max(1,o.targetAmount)*100));c+=`
        <div class="quest-card-mini">
          <div style="font-size:12px;font-weight:700;">${p(o.giverEmoji)} ${p(o.title)}</div>
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${l}%"></div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
            <span>${Math.min(o.progress,o.targetAmount)}/${o.targetAmount}</span>
            ${o.completed?`<button type="button" data-claim="${p(o.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 Nhận</button>`:`<span>+${o.rewardSickle}🪙 +${o.rewardXp}⭐</span>`}
          </div>
        </div>
      `}t.innerHTML=c,t.querySelectorAll("[data-claim]").forEach(o=>{o.addEventListener("click",()=>{e.sim.claimQuest(o.dataset.claim)})}),t.querySelectorAll("[data-open-trial]").forEach(o=>{o.addEventListener("click",()=>{e.openTrialMinigame(o.dataset.openTrial)})}),t.querySelectorAll("[data-star-story]").forEach(o=>{o.addEventListener("click",()=>{const l=e.sim.completeStoryStepWithStar();if(l.ok){typeof l.placedGx=="number"&&typeof l.placedGy=="number"&&$e(e.cam,l.placedGx,l.placedGy);return}qe(e,l.msg,l.reason==="missing_gold"?"🪙":l.reason==="locked_level"?"🔒":"🌟"),l.reason==="open_match3"&&e.openTrialMinigame()})})}function ds(e){const t=(y,D)=>{y&&(y.setAttribute("data-active",String(D)),y.setAttribute("aria-pressed",String(D)))},i=e.activeCategory==="decor"&&!!e.christmasTabActive;e.root.querySelectorAll("[data-cat]").forEach(y=>{const D=y.dataset.cat,M=D===e.activeCategory&&!(D==="decor"&&i);t(y,M)}),e.root.querySelectorAll("[data-decor-event]").forEach(y=>{t(y,i)}),t(e.root.querySelector("#btnMoveTool"),e.moveModeActive),t(e.root.querySelector("#btnBulldoze"),e.bulldozerActive);const s=e.root.querySelector("#btnRotate");if(s){const y=(e.rotation??0)*90;s.textContent=y>0?`🔄 Xoay ${y}°`:"🔄 Xoay"}const n=e.root.querySelector("#btnMenuRotateCam");if(n){const y=e.cam.viewRot??0;n.textContent=vt[y]}t(e.root.querySelector("#btnMenuCutaway"),!!e.sim.state.settings.cutawayMode),t(e.root.querySelector("#btnMenuGrid"),e.sim.state.settings.showGrid);const a=e.sim.isLayoutEditModeActive();t(e.root.querySelector("#btnToggleLayoutEdit"),a),t(e.root.querySelector("#btnMenuLayoutEdit"),a),t(e.root.querySelector("#btnMenuStrollMode"),e.sim.strollModeActive);const c=e.root.querySelector("#layoutEditBar");if(c){c.classList.toggle("hidden",!a||e.photoModeActive||e.sim.isVisitingNeighbor);const y=c.querySelector("#btnEditQuickStash");if(y){const _=!!e.quickStashBrushActive;y.classList.toggle("gold-cta",_),y.setAttribute("aria-pressed",String(_))}const D=c.querySelector("#btnEditOpenStash");if(D){const _=Object.values(e.sim.state.stashedDecorInventory??{}).reduce((G,z)=>G+(Number(z)||0),0);D.textContent=`🎒 Kho (${_})`}const M=c.querySelector("#btnEditUndo"),q=c.querySelector("#btnEditRedo"),w=!e.sim.isVisitingNeighbor&&(typeof e.sim.canUndoBuild=="function"?e.sim.canUndoBuild():!1),F=!e.sim.isVisitingNeighbor&&(typeof e.sim.canRedoBuild=="function"?e.sim.canRedoBuild():!1);M&&(M.disabled=!w),q&&(q.disabled=!F),c.querySelectorAll("[data-edit-preset]").forEach(_=>{const G=_.dataset.editPreset,z=e.sim.activePresetSlot===G,K=e.sim.state.layoutPresets?.[G],x=!!K;_.classList.toggle("gold-cta",z),_.setAttribute("aria-pressed",String(z));const H=G==="layout_1"?1:G==="layout_2"?2:3;_.textContent=x?`Bản ${H} ✓`:`Bản ${H}`,_.title=K?`${K.label} (${K.placements.length} công trình) — nhấn để áp dụng`:`Bản ${H} (chưa lưu) — nhấn để lưu bố cục hiện tại`})}const o=e.root.querySelector("#btnBuildUndo"),l=e.root.querySelector("#btnBuildRedo"),g=e.sim.isVisitingNeighbor||(typeof e.sim.canUndoBuild=="function"?!e.sim.canUndoBuild():!0),f=e.sim.isVisitingNeighbor||(typeof e.sim.canRedoBuild=="function"?!e.sim.canRedoBuild():!0);o&&o.setAttribute("aria-disabled",String(g)),l&&l.setAttribute("aria-disabled",String(f));const h=e.root.querySelector("#btnAccioAll");h&&(h.disabled=e.sim.isVisitingNeighbor);const R=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,r=e.root.querySelector("#secondaryMapToolsBar");r&&r.classList.toggle("hidden",!R);const v=R||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive;e.root.querySelector("#bottomDockWrap")?.classList.toggle("ts-dock-open",R),Vt(e),t(e.root.querySelector("#btnToggleBuildDock"),v);const L=e.root.querySelector("#buildDrawer"),I=e.root.querySelector("#buildDrawerSwipeBar"),$=e.root.querySelector("#decorCollectionFilterBar"),T=e.root.querySelector("#minimapWrap");if(!e.activeCategory||!Pt.includes(e.activeCategory)){e.activeCategory=null,e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null,L.classList.add("hidden"),I?.classList.add("hidden"),$?.classList.add("hidden"),T.classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible);return}L.classList.remove("hidden"),L.dataset&&(L.dataset.christmasDrawer=String(i)),T.classList.add("hidden");const E=e.recentDecorIds??[],u=new Map(E.map((y,D)=>[y,D])),k=new Map;for(const y of e.sim.state.buildings)k.set(y.itemId,(k.get(y.itemId)??0)+1);let N=0;for(const y of Object.values(e.sim.state.tileOverrides))y?.zooFence&&N++;N>0&&k.set("burrow_stone_rune_fence",N);const A=ot.reduce((y,D)=>D.category==="decor"&&!D.isThemeParkLegacy&&De(D)?y+nt(e.sim,D):y,0),d=ot.reduce((y,D)=>D.category==="decor"&&!D.isThemeParkLegacy&&!De(D)?y+nt(e.sim,D):y,0);if($)if(e.activeCategory==="decor"&&i){$.classList.remove("hidden");const y=E.filter(w=>{const F=J(w);return!!(F&&De(F))}).length,D=ot.filter(w=>w.category==="decor"&&!w.isThemeParkLegacy&&De(w)).length,M=e.activeChristmasFilter??"all",q=[{id:"all",label:`✨ Tất cả (${D})`},{id:"recent",label:y>0?`Gần đây (${y})`:"Gần đây"},{id:"stashed",label:A>0?`📦 Trong kho (${A})`:"📦 Trong kho"},{id:"vietnam_noel",label:"🏮 Noel Việt Nam"},{id:"yule_trees",label:"🌲 Cây tuyết"},{id:"yule_flowers",label:"🌺 Hoa đông"},{id:"modular",label:"❄️ Hàng rào"},{id:"landmarks",label:"🏰 Địa danh"},{id:"hogwarts_crests",label:"🦁 4 Nhà"},{id:"burrow",label:"Hang Sóc"},{id:"hogwarts",label:"🕯️ Dạ vũ"},{id:"hogsmeade",label:"🍺 Hogsmeade"},{id:"express",label:"🚂 Cú & Tàu"},{id:"creatures",label:"🦌 Sinh vật"},{id:"book_lore",label:"📖 Điển tích"}];$.innerHTML=q.map(w=>{const F=M===w.id;return`<button type="button" role="tab" aria-selected="${F}" data-decor-filter="${w.id}" class="decor-filter-chip ${F?"active is-active":""}">${w.label}</button>`}).join(""),$.querySelectorAll("[data-decor-filter]").forEach(w=>{w.addEventListener("click",()=>{e.activeChristmasFilter=w.dataset.decorFilter??"all",L.scrollLeft=0,ds(e)})})}else if(e.activeCategory==="decor"){$.classList.remove("hidden");const y=E.filter(w=>{const F=J(w);return!!(F&&F.category==="decor"&&F.id!=="farmland_plot"&&!De(F))}).length,M=["all","recent","stashed","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)?e.activeDecorFilter:"all",q=[{id:"all",label:"✨ Tất cả"},{id:"recent",label:y>0?`Gần đây (${y})`:"Gần đây"},{id:"stashed",label:d>0?`📦 Trong kho (${d})`:"📦 Trong kho"},{id:"nature",label:"🌿 Cây & Hoa"},{id:"fences",label:"🚧 Rào & Cổng"},{id:"lights",label:"🕯️ Đèn & Ghế"},{id:"landmarks",label:"⛲ Tiểu cảnh"}];$.innerHTML=q.map(w=>{const F=M===w.id;return`<button type="button" role="tab" aria-selected="${F}" data-decor-filter="${w.id}" class="decor-filter-chip ${F?"active is-active":""}">${w.label}</button>`}).join(""),$.querySelectorAll("[data-decor-filter]").forEach(w=>{w.addEventListener("click",()=>{e.activeDecorFilter=w.dataset.decorFilter??"all",L.scrollLeft=0,ds(e)})})}else $.classList.add("hidden");const S=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="recent":e.activeDecorFilter==="recent"),m=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="stashed":e.activeDecorFilter==="stashed"),C=["farmland_plot","burrow_animal_pasture","burrow_flower_garden","burrow_chicken_coop","burrow_pumpkin_gnomes","burrow_apple_orchard"],B=ot.filter(y=>{if(y.category==="terrain"||y.isThemeParkLegacy)return!1;if(e.activeCategory==="creature")return y.category==="creature"||C.includes(y.id);if(y.category!==e.activeCategory)return!1;if(e.activeCategory==="decor"){const D=De(y);if(i){if(!D)return!1;const q=e.activeChristmasFilter??"all";return q==="recent"?u.has(y.id):q==="stashed"?nt(e.sim,y)>0:q==="all"?!0:y.id==="snowy_pines"?q==="yule_trees"||q==="hogsmeade":y.yuleCollection===q}if(D||y.id==="farmland_plot")return!1;const M=e.activeDecorFilter;return M==="recent"?u.has(y.id):M==="stashed"?nt(e.sim,y)>0:M==="nature"||M==="fences"||M==="lights"||M==="landmarks"?Ii(y)===M:!0}return!0});S?B.sort((y,D)=>(u.get(y.id)??999)-(u.get(D.id)??999)):e.activeCategory==="creature"&&B.sort((y,D)=>{const M=C.indexOf(y.id),q=C.indexOf(D.id);return M!==-1||q!==-1?(M===-1?999:M)-(q===-1?999:q):y.unlockLevel-D.unlockLevel});const P=e.sim.state.sandboxMode,U=e.sim.state.match3?.stars??0,V=e.sim.state.galleons;if(B.length===0&&(S||m)){L.innerHTML=`
        <div class="catalog-empty-hint">
          ${m?"Kho Trang Trí hiện đang trống — bấm vào món trang trí ngoài sân rồi chọn <strong>Cất</strong> để lưu giữ nhé!":"Chưa có vật phẩm vừa đặt gần đây — hãy chọn một món trong <strong>✨ Tất cả</strong> nhé!"}
        </div>
      `,Xs(e,L);return}L.innerHTML=B.map(y=>{const D=nt(e.sim,y),M=D===0&&!e.sim.isCatalogItemUnlocked(y),q=e.selectedCatalogItem?.id===y.id,w=y.elevationDelta?y.elevationDelta>0?"⛰️":"⛏️":y.isCoasterTrackPiece?"🛤️":y.isZooFence?"🚧":y.isBench?"🪑":y.category==="path"?"🛣️":y.category==="terrain"?"🌿":"🕯️",F=ma(y),_=F?`<img src="${F}" alt="${p(y.name)}" class="catalog-card-img" />`:`<div style="height:64px;display:flex;align-items:center;justify-content:center;font-size:28px;">${w}</div>`,G=e.sim.getEffectiveItemStarCost(y),K=G>0&&!y.connectableGroup&&y.category!=="decor"&&e.sim.state.buildings.some(ye=>ye.itemId===y.id),x=D===0&&!P&&!M&&G>0&&U<G,H=D===0&&!P&&!M&&G===0&&V<y.cost,O=D===0&&(x&&!K||H),j=Ua(y),W=j>0?` • ⏱️ ${pe(j)}`:"",X=G>0?`🌟 ${G}`:`🪙 ${y.cost.toLocaleString("vi-VN")} Sickle`,Y=D>0?`📦 Kho: ${D} • 0 Sickle`:M?`🔒 Cấp ${y.unlockLevel} • ${X}${W}`:K?x?`✅ Đã xây • 🌟 ${U}/${G}`:`✅ Đã xây • 🌟 ${G}`:x?`🌟 ${U}/${G}${W}`:G>0?`🌟 ${G}${W}`:H?`🪙 ${V.toLocaleString("vi-VN")}/${y.cost.toLocaleString("vi-VN")} Sickle${W}`:`🪙 ${y.cost.toLocaleString("vi-VN")} Sickle${W}`,oe=i&&De(y),ee=k.get(y.id)??0,ve=ee>0&&(!K||ee>1)?`<span class="catalog-card-placed-badge">Đã đặt ${ee}</span>`:"";return`
          <button
            type="button"
            class="catalog-card ${oe?"yule-festive-card":""} ${M?"locked":""} ${O?"short-resource":""}"
            data-item-id="${y.id}"
            data-selected="${q}"
            aria-pressed="${q}"
            ${M||O?'aria-disabled="true"':""}
          >
            ${ve}
            ${oe?'<span class="yule-card-twinkle" aria-hidden="true">❄</span>':""}
            ${_}
            <div class="catalog-card-title">${p(y.name)}</div>
            <div class="catalog-card-sub ${O?"is-short":""}">${Y}</div>
          </button>
        `}).join(""),L.querySelectorAll("[data-item-id]").forEach(y=>{y.addEventListener("click",()=>{const D=J(y.dataset.itemId);if(!D)return;const M=e.sim.getEffectiveItemStarCost(D),q=e.sim.state.match3?.stars??0,w=nt(e.sim,D)>0;if(!w&&!e.sim.isCatalogItemUnlocked(D)){const G=e.sim.getWinsProgressForCurrentLevel();let z=Math.max(1,G.required-G.current);for(let x=e.sim.state.level+1;x<D.unlockLevel;x++)z+=ja(x);const K=M>0?` hoặc ${M} Sao (${q}/${M})`:"";qe(e,`Mở ở Cấp ${D.unlockLevel}${K} · cần thêm ${z.toLocaleString("vi-VN")} màn.`,"🔒");return}if(!w&&!e.sim.state.sandboxMode&&M>0&&q<M){const G=!D.connectableGroup&&D.category!=="decor"?e.sim.state.buildings.find(K=>K.itemId===D.id):void 0;if(G){re(e),e.inspectSelection={kind:"building",uid:G.uid},$e(e.cam,G.gx+D.width*.5,G.gy+D.height*.5),e.onCameraJump?.(),Ze(e),St(e),qe(e,`Đã chọn "${D.name}" · bấm "✋ Dời" để đổi vị trí.`,"✋");return}const z=M-q;qe(e,`Thiếu ${z} Sao (${q}/${M}).`,"🌟");return}if(!w&&!e.sim.state.sandboxMode&&M===0&&e.sim.state.galleons<D.cost){const G=D.cost-e.sim.state.galleons;qe(e,`🪙 Thiếu ${G.toLocaleString("vi-VN")} Sickle (hiện có ${e.sim.state.galleons.toLocaleString("vi-VN")}/${D.cost.toLocaleString("vi-VN")} Sickle) để dựng "${D.name}"!`,"🪙");return}re(e),e.selectedCatalogItem=D,e.inspectSelection=null,Ze(e),St(e),e.onSelectCatalogItem?.(D);const F=Ti(D),_=typeof window<"u"&&!!window.matchMedia?.("(pointer: coarse)")?.matches;qe(e,F?`🏗️ Đã chọn "${D.name}" — Chạm hoặc kéo liên tục trên bản đồ để đặt!`:_?`🏗️ Đã chọn "${D.name}" — Kéo/chạm ô chỉnh vị trí rồi bấm ✓ Đặt (hoặc bấm ⚡ Đặt Ngay)!`:`🏗️ Đã chọn "${D.name}" — Chạm một lần vào ô xanh để đặt ngay (hoặc bấm ⚡ Đặt Ngay)!`,"🔨")})}),Xs(e,L)}function Yi(e,t){const i=[{key:"caretaker",icon:"🧹",name:"Lao Công Phép Thuật",desc:"Tự động dọn vũng bùa chú lỗi và giữ đường đi sạch đẹp.",baseCost:bt.caretaker},{key:"artificer",icon:"🔧",name:"Phù Thủy Bảo Trì",desc:"Tự động niệm Reparo sửa trò chơi hỏng và bảo trì đường ray.",baseCost:bt.artificer},{key:"magizoologist",icon:"🥩",name:"Nhà Sinh Vật Học",desc:"Tự động cho Niffler, Bằng Mã & Rồng ăn khi chúng đói.",baseCost:bt.magizoologist},{key:"auror",icon:"⚡",name:"Thần Sáng Bảo An",desc:"Đuổi bắt thú sổng chuồng và thu hồi vàng Sickle về két.",baseCost:bt.auror},{key:"house_elf",icon:"🧦",name:"Gia Tinh Tình Nguyện",desc:"Tự gom bong bóng vàng trên mái nhà cả khi Online lẫn Offline!",baseCost:bt.house_elf}],s=new Set(e.sim.state.unlockedZones),n=o=>`<option value="all" ${o==="all"?"selected":""}>🗺️ Toàn công viên</option>`+Qe.filter(l=>e.sim.state.sandboxMode||s.has(l.id)).map(l=>`<option value="${l.id}" ${o===l.id?"selected":""}>📍 ${l.name}</option>`).join(""),a=i.map(o=>{const l=e.sim.state.staffHired[o.key],g=l>=At,f=o.baseCost*(1+l);return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 156px;">
            <div style="font-size:18px;">${o.icon} <span style="font-size:12px;font-weight:700;">${l}/${At}</span></div>
            <div style="font-size:13px;font-weight:700;">${o.name}</div>
            <button
              type="button"
              data-hire="${o.key}"
              class="brass-btn ${g?"":"gold-cta"}"
              ${g?"disabled":""}
              style="width:100%;padding:5px 8px;font-size:12px;"
            >
              ${g?`✓ ${At}/${At}`:`+ 🪙 ${f}`}
            </button>
            ${l>0?`<button type="button" data-dismiss="${o.key}" class="brass-btn" style="width:100%;margin-top:4px;padding:4px 8px;font-size:12px;">Cho nghỉ</button>`:""}
          </div>
        `}).join(""),c=e.sim.staff.map(o=>{const l=e.sim.state.staffPatrolZones?.[o.id]??o.patrolZoneId??"all";return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 170px;background:rgba(254,243,199,0.92);">
            <div style="font-size:12px;font-weight:700;color:#7c2d12;">🧙 <span class="hs-raw">${p(o.name)}</span></div>
            <select data-patrol-staff="${p(o.id)}" aria-label="Khu tuần tra" style="width:100%;margin-top:2px;padding:3px 5px;border-radius:6px;border:1px solid #9a5b1e;font-size:12px;background:#fffdf7;color:#3a2615;">
              ${n(l)}
            </select>
            <button type="button" data-pick-staff="${p(o.id)}" class="brass-btn" style="width:100%;padding:4px 8px;font-size:12px;">
              🤏 Gắp
            </button>
          </div>
        `}).join("");t.innerHTML=a+c,t.querySelectorAll("[data-hire]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.hire;e.sim.hireStaff(l)&&(Ze(e),St(e),qe(e,"Đã đón nhân sự mới gia nhập công viên!","🧙"))})}),t.querySelectorAll("[data-dismiss]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.dismiss;e.sim.dismissStaff(l)&&(St(e),Yi(e,t),qe(e,"Đã cho phụ tá tạm nghỉ ngơi!","🧙"))})}),t.querySelectorAll("[data-patrol-staff]").forEach(o=>{o.addEventListener("change",()=>{const l=o.dataset.patrolStaff;e.sim.setStaffPatrolZone(l,o.value),qe(e,"Đã cập nhật khu vực tuần tra cho nhân sự!","📍")})}),t.querySelectorAll("[data-pick-staff]").forEach(o=>{o.addEventListener("click",()=>{const l=e.sim.staff.find(g=>g.id===o.dataset.pickStaff);l&&(re(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:l.id,label:l.name},Ze(e),St(e),qe(e,`Đang gắp ${l.name} — Chạm vào ô bất kỳ trên bản đồ để thả xuống!`,"🤏"))})})}const Zi={path:"🛣️ Đường Đá & Lối Dạo",shop:"🏠 Nhà & Xưởng Chế Biến",creature:"🌾 Sản Xuất, Đồng Cỏ & Thú",decor:"🌳 Vườn Hoa & Trang Trí",staff:"🧙 Phụ Tá Điền Trang"};function Xs(e,t){const i=e.root.querySelector("#buildDrawerSwipeBar"),s=e.root.querySelector("#buildDrawerCatLabel"),n=e.root.querySelector("#btnDrawerScrollPrev"),a=e.root.querySelector("#btnDrawerScrollNext"),c=e.root.querySelector("#buildDrawerSwipeHint");e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null;const o=Array.from(t.querySelectorAll(".catalog-card"));if(!i||o.length===0||!e.activeCategory){i?.classList.add("hidden");return}if(s){const v=e.activeCategory==="decor"&&e.christmasTabActive?"🎄 Giáng Sinh & Mùa Đông":Zi[e.activeCategory]??"🏗️ Danh Mục Xây Dựng",b=e.sim.state.sandboxMode?"∞":String(e.sim.state.match3?.stars??0),L=e.sim.state.sandboxMode?"∞":`${e.sim.state.galleons.toLocaleString("vi-VN")} Sickle`;s.textContent=`${v} (${o.length}) • 🌟 ${b} • 🪙 ${L}`}i.classList.remove("hidden");const l=t.querySelector('.catalog-card[data-selected="true"]');l&&typeof l.scrollIntoView=="function"&&l.scrollIntoView({block:"nearest",inline:"nearest",container:"nearest"});const g=o[0],f=o[o.length-1];let h=!0,R=o.length<=2;const r=()=>{const v=!h||!R||t.scrollWidth>t.clientWidth+6;n&&(n.disabled=h,n.classList.toggle("hidden",!v)),a&&(a.disabled=R,a.classList.toggle("hidden",!v)),c&&c.classList.toggle("hidden",!v),t.dataset.scrollStart=String(!h),t.dataset.scrollEnd=String(!R)};if(typeof IntersectionObserver<"u"){const v=new IntersectionObserver(b=>{for(const L of b)L.target===g&&(h=L.intersectionRatio>=1),L.target===f&&(R=L.intersectionRatio>=1);r()},{root:t,threshold:1,rootMargin:"2px"});v.observe(g),f!==g&&v.observe(f),e.drawerEdgeObserver=v}r()}function al(e){const t=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,i=e.root.querySelector("#secondaryMapToolsBar");i&&i.classList.toggle("hidden",!t)}function se(e){e.syncContextualMapToolsBar();const t=e.root.querySelector("#inspectorPanel");if(!e.inspectSelection){e.lastInspectedKey="",e.inspectorCollapsed=!1,delete t.dataset.inspSig,t.classList.add("hidden"),t.classList.remove("inspector-collapsed"),e.syncHudFocusVisibility();return}const i=e.inspectSelection.kind==="building"?`b:${e.inspectSelection.uid}`:e.inspectSelection.kind==="staff"?`s:${e.inspectSelection.id}`:`z:${e.inspectSelection.zoneId}`,s=i===e.lastInspectedKey;if(s||(e.lastInspectedKey=i),e.inspectorCollapsed=!1,t.classList.remove("inspector-collapsed"),e.inspectSelection.kind==="building"){const n=e.inspectSelection.uid,a=e.sim.state.buildings.find(x=>x.uid===n);if(!a){e.inspectSelection=null,delete t.dataset.inspSig,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const c=J(a.itemId),o=Date.now(),l=o<a.constructEndsAt,g=Math.max(0,Math.ceil((a.constructEndsAt-o)/1e3)),f=e.sim.getBuildingProductionPerCycle(a,c),h=fi(c,a.stars),R=(e.sim.rideQueues.get(a.uid)??[]).length,r=e.sim.isBuildingConnected(a.uid),v=e.sim.activeSynergies.buildingGoldMult.get(a.uid)??1,b=c.category==="ride"&&!c.isCoasterTrackPiece,L=!!c.isCustomCoasterStation&&!l;let I="none",$="",T=0;if(c.isFarmlandPlot&&!l){const x=e.sim.getPlotEffectiveSoilTier(a),H=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),j=e.sim.getPlotSoilUpgradeCostInfo(a.uid)?.canAfford?1:0;if(a.cropId){const W=ue[a.cropId],X=a.cropReadyAt??o,Y=e.sim.state.cropMastery?.[W.id]??0,oe=Et(0,!1,Y,W.growSec).growSec,ee=a.cropPlantedAt??X-oe*1e3,ve=Math.max(0,Math.ceil((X-o)/1e3)),ye=ve<=0;T=ye?100:Math.max(6,Math.min(98,Math.round((o-ee)/Math.max(1e3,X-ee)*100))),$=`${ye?"Chín":ie(ve)}${a.cropRotatedBonus?" · ×2":""}`,I=`${W.id}:${ye?1:0}:${a.cropWateredBoost?1:0}:${a.cropRotatedBonus?1:0}:${x}:${a.cropCompostBoost?1:0}:${H}:${j}:${e.sim.state.morningDewPhials??0}:${a.cropFavoriteLock?1:0}:${a.cropVariant??"normal"}:${(a.cropMutations??[]).join(".")}:${a.cropBatchIndex??0}`}else{const W=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],X=Object.keys(ue).map(Y=>e.sim.getSeedCount(Y)).join(".");I=`empty:${e.seedFilterMode}:${e.activeSeedCropId??""}:${W?.lastFamily??""}:${a.harvestCycleCount??0}:${x}:${a.cropCompostBoost?1:0}:${H}:${j}:${X}`}}let E="none",u="",k=0;if(c.isAnimalPasturePlot&&!l)if(!a.pastureAnimalId)E="empty";else{const x=Ne[a.pastureAnimalId],H=a.pastureReadyAt??o,O=a.pastureStockedAt??H-x.cycleSec*1e3,j=Math.max(0,Math.ceil((H-o)/1e3)),W=j<=0;k=W?100:Math.max(6,Math.min(98,Math.round((o-O)/Math.max(1e3,H-O)*100)));const X=x.goodId?ce(x.goodId):null,Y=a.pastureGourmetBoost?2:1,oe=a.pastureGourmetBoost?1.5:1,ee=Math.round(x.sellValue*oe),ve=x.yieldQty*Y,ye=a.pastureGourmetBoost?2:1;u=W?`🧺 +${ee} Sickle${X?` +${ve} ${X.name}`:""} +${ye} 🌿`:`⏱️ ${ie(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`;const he=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),Me=e.sim.getAvailableGourmetFeedCrop()??"none";E=`${a.pastureAnimalId}:${W?1:0}:${a.pastureFedBoost?1:0}:${a.pastureGourmetBoost?1:0}:${he}:${Me}:${e.sim.state.morningDewPhials??0}`}let N="none",A="";if(c.workshopGroupId&&!l){const x=e.sim.getWorkshopRecipesForBuilding(c),H=a.workshopQueue??[],O=a.readyFarmGoods??[],j=x.map(ee=>{const ve=!e.sim.state.sandboxMode&&e.sim.state.level<ee.unlockLevel,ye=!ve&&(e.sim.state.sandboxMode||ee.inputs.every(he=>e.sim.getFarmItemCount(he.itemId)>=he.qty));return`${ee.id}:${ve?"L":ye?"Y":"N"}:${ee.inputs.map(he=>e.sim.state.sandboxMode?"X":e.sim.getFarmItemCount(he.itemId)).join(".")}`}).join(","),W=H[0],X=W?Math.max(0,Math.ceil((W.endsAt-o)/1e3)):0,Y=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid).reductionPct:0,oe=e.sim.getActiveSeasonFarmSynergy().seasonId;A=W?ie(X):"Trống",N=`${O.join(",")}|${H.map(ee=>`${ee.goodId}:${ee.recipeId??""}`).join(",")}|${e.sim.state.morningDewPhials??0}|${Y}|${oe}|${j}`}let d="done",S=100,m="",C="";if(l){const x=Math.max(0,a.buildReducedSec??0),H=Math.max(1e3,c.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+x*1e3);S=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/H)*100)));const O=e.sim.getBuildingMinFloorSec(a),j=Math.max(0,g-O),W=j<=0&&e.sim.getActiveConstructions(o).some(Y=>Y.uid!==a.uid&&Math.ceil((Y.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(Y)),X=j>0||W;m=`${ie(g)}${x>0?` (−${pe(x)})`:""}`,C=`${S}%`,d=`1:${x}:${j>0?1:0}:${X?1:0}:${e.sim.state.morningDewPhials??0}`}let B="";if(!l&&!a.awaitingUnveil&&c.baseIncome>0&&c.cycleSec>0&&!c.isFarmlandPlot&&!c.isAnimalPasturePlot){const x=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,H=Bs(a,c),O=Math.max(1,H*x),j=Math.max(0,(o-(a.lastTickAt||o))/1e3),W=Math.max(1,Math.ceil(O-j%O));B=ie(W)}const P=c.isCreatureHabitat?e.sim.biomeCache.get(a.uid):void 0,U=c.isBackstage?e.sim.backstageCache.get(a.uid):void 0,V=[a.uid,a.itemId,a.stars,a.rotation,a.awaitingUnveil?1:0,r?1:0,v.toFixed(2),a.visitorsServed,R,a.storedSickle,f.galleons,f.xp,Math.round(a.durability),a.isBrokenDown?1:0,a.needsTreeRevival?1:0,a.lastPlantedCropId??"",(a.readyFruitCrops??[]).length,a.creatureBondLevel??1,a.creatureStage??"",Math.round(a.creatureHunger??90),P?.score??50,U?`${U.shieldCount}/${U.needed}`:"",e.sim.state.level,e.sim.state.sandboxMode?1:0,e.sim.isVisitingNeighbor?1:0,!l&&e.sim.canStashBuilding(a.uid)?1:0,e.sim.getActiveFestival(),d,I,E,N].join("#");if(!t.classList.contains("hidden")&&t.dataset.inspSig===V){const x=(H,O)=>{const j=t.querySelector(`[data-insp-live="${H}"]`);j&&j.textContent!==O&&(j.textContent=O)};if($){x("crop-timer",$);const H=t.querySelector('[data-insp-live="crop-bar"]');H&&(H.style.width=`${T}%`)}if(u){x("pasture-timer",u);const H=t.querySelector('[data-insp-live="pasture-bar"]');H&&(H.style.width=`${k}%`)}if(N!=="none"&&x("ws-timer",A),l){x("build-timer",m),x("build-pct",C);const H=t.querySelector('[data-insp-live="build-bar"]');H&&(H.value=S)}B&&x("prod-cycle",B);return}t.dataset.inspSig=V;const y={egg:"🥚 Trứng",baby:"🐣 Non",adult:"🦄 Trưởng thành",legendary:"🌟 Huyền thoại"};Si(c),e.sim.getEffectivePrice(a,c),e.sim.getPriceValueVerdict(a,c);const D=c.isFarmlandPlot&&!l?(()=>{const x=e.sim.getPlotEffectiveSoilTier(a),H=Ja(x),O=e.sim.getPlotSoilUpgradeCostInfo(a.uid),j=e.sim.getActiveSeasonFarmSynergy(),W=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),X=!a.cropCompostBoost&&(!!e.sim.state.sandboxMode||W>=1),Y=`
                <div class="soil-tier-banner">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>🌱 Bậc ${H.labelRom} · ${p(H.nameVi)}</strong>
                    <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 ×${e.sim.state.sandboxMode?"∞":W}</span>
                  </div>
                  <div class="hs-stat-pills">
                    <span class="hs-stat-pill" title="Sản lượng cộng thêm mỗi vụ">🌱 +${H.yieldBonus}</span>
                    <span class="hs-stat-pill" title="Hệ số thưởng Sickle và XP khi thu hoạch">🪙 ×${H.harvestGoldXpMult.toFixed(2)}</span>
                    <span class="hs-stat-pill hs-season-synergy-pill" title="Lợi Thế Mùa (${p(j.nameVi)}): ${p(j.cropBonusSummaryVi)}">${p(j.shortBadgeVi)}</span>
                    ${H.rejuvenateOnRotate?'<span class="hs-stat-pill" title="Luân canh khác họ giúp hồi sức đất">🍀 Hồi đất</span>':""}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Đã bón Phân Ủ Thảo Dược: cộng 2 nông sản vụ này">🌿 +2</span>':""}
                  </div>
                  <div class="soil-tier-actions">
                    ${O?.nextTier&&O.nextMeta?`<button type="button" class="brass-btn ${O.canAfford?"gold-cta":""}" data-insp-upgrade-soil="1" title="${O.unlockedByLevel?`Nâng cấp lên Đất Bậc ${O.nextMeta.labelRom}`:`Mở khoá Đất Bậc ${O.nextMeta.labelRom} tại Cấp ${O.nextMeta.unlockLevel}`}" ${O.unlockedByLevel?"":"disabled"}>${O.unlockedByLevel?e.sim.state.sandboxMode?`Bậc ${O.nextMeta.labelRom} · 0 Sickle`:`Nâng Bậc ${O.nextMeta.labelRom} · ${O.compostCost}🌿 · 🪙${O.effectiveSickleCost.toLocaleString("vi-VN")}`:`🔒 Bậc ${O.nextMeta.labelRom} (Cấp ${O.nextMeta.unlockLevel})`}</button>`:'<span class="hs-stat-pill is-active" title="Đất canh tác đã đạt cấp tối đa Bậc V">⭐ Bậc V</span>'}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Thửa đất đã bón Phân Ủ vụ này">🌿 Đã bón</span>':`<button type="button" class="brass-btn" data-insp-compost-plot="1" title="Bón 1 Phân Ủ Thảo Dược: cộng 2 nông sản và xoá mỏi đất" ${X?"":"disabled"}>🌿 Bón đất (+2)</button>`}
                  </div>
                </div>
              `;if(!a.cropId){const ge=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],_e=Math.max(a.harvestCycleCount??0,ge?.fatigueStep??0),le=Object.values(ue).sort((ne,ke)=>ne.unlockLevel-ke.unlockLevel||ne.growSec-ke.growSec).filter(ne=>e.seedFilterMode==="flowers"?!!ne.isFlowerCrop:e.seedFilterMode==="crops"?!ne.isFlowerCrop:!0),Se=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(ne=>`
                      <button
                        type="button"
                        class="seed-filter-pill ${e.seedFilterMode===ne.id?"active":""}"
                        data-insp-seed-filter="${ne.id}"
                        aria-pressed="${e.seedFilterMode===ne.id}"
                      >${ne.label}</button>
                    `).join(""),te=le.map(ne=>{const ke=!e.sim.state.sandboxMode&&e.sim.state.level<ne.unlockLevel,et=e.sim.getPlantableSeedCount(ne.id),Ie=Wa(ne.id),Gt=!!(ge&&ge.lastFamily!==Ie),Ct=e.sim.state.cropMastery?.[ne.id]??0,zt=Et(_e,Gt,Ct,ne.growSec),Ha=`${pe(zt.growSec)}${zt.isRotatedBonus?" · 🍀 ×2":""}`,Ls=e.activeSeedCropId===ne.id;return`
                      <div class="seed-card-slot ${ke?"locked":""} ${Ls?"selected":""} ${!ke&&et<=0?"out-of-seeds":""}">
                        <button
                          type="button"
                          class="seed-card seed-tray-card ${ke?"locked":""} ${Ls?"selected":""} ${!ke&&et<=0?"out-of-seeds":""}"
                          data-plant-crop="${ne.id}"
                          ${ke?"disabled":""}
                        >
                          <span class="seed-card-seed-badge ${ke?"is-locked":et>0?"has-seed":"no-seed"}">
                            ${ke?`Cấp ${ne.unlockLevel}`:`×${et}`}
                          </span>
                          <img src="${xt(ne.id)}" alt="${p(ne.name)}" class="seed-card-img" />
                          <span class="seed-card-name">${p(ne.name)}</span>
                          <span class="seed-card-meta">${Ha}</span>
                        </button>
                        ${ke?"":`<button type="button" class="seed-card-add-btn" data-insp-buy-seed="${ne.id}" aria-label="Mua 1 hạt ${p(ne.name)} (${ne.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${p(ne.name)} (${ne.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":ne.seedCost.toLocaleString("vi-VN")}</button>`}
                      </div>
                    `}).join(""),de={grain:"Lúa mạch/Ngũ cốc",produce:"Rau củ quả",flower:"Hoa cảnh",magical:"Thảo dược phép"},xe=ge?.lastFamily?`<div class="hs-insp-note">Luân canh ×2 · Khác họ <strong>${de[ge.lastFamily]??ge.lastFamily}</strong></div>`:"",Ue=a.lastPlantedCropId??e.sim.ensureFarmBarn().lastPlantedCropId,Ae=Ue?ue[Ue]:null;return`
                  <div class="ws-inspector-board">
                    ${Y}
                    <div class="ws-board-title" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <span>Chọn hạt</span>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        ${Ae?`<button id="btnInspReplantLast" type="button" class="brass-btn gold-cta" title="Gieo lại ${p(Ae.name)}">🌱 Gieo lại ${p(Ae.name)}</button>`:""}
                        <button id="btnInspOpenSeedQuiz" type="button" class="brass-btn sq-tray-quiz-cta">
                          Đố nhận hạt
                        </button>
                      </div>
                    </div>
                    ${xe}
                    <div class="seed-filter-bar" role="group" aria-label="Bộ lọc hạt giống" style="margin-bottom:6px;">${Se}</div>
                    <div class="seed-picker-grid">${te}</div>
                  </div>
                `}const oe=ue[a.cropId],ee=a.cropReadyAt??o,ve=e.sim.state.cropMastery?.[oe.id]??0,ye=Et(0,!1,ve,oe.growSec).growSec,he=a.cropPlantedAt??ee-ye*1e3,Me=Math.max(0,Math.ceil((ee-o)/1e3)),Pe=Me<=0,we=en(ve),Le=Math.max(0,e.sim.state.morningDewPhials??0),Je=oe.yieldQty*(a.cropRotatedBonus?2:1)+H.yieldBonus+(a.cropRotatedBonus?H.extraRotateYield:0)+(a.cropCompostBoost?2:0),ze=Pe?100:Math.max(6,Math.min(98,Math.round((o-he)/Math.max(1e3,ee-he)*100)));return`
                <div class="ws-inspector-board">
                  ${Y}
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${xt(oe.id)}" alt="${p(oe.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div class="hs-insp-name">${p(oe.name)} <span class="hs-insp-meta">· Bậc ${we.labelRom}</span></div>
                      <div class="hs-insp-stat" data-insp-live="crop-timer">
                        ${Pe?"Chín":ie(Me)}${a.cropRotatedBonus?" · ×2":""}
                      </div>
                      <div class="hs-insp-meta">${ve} vụ${typeof a.cropWeightKg=="number"&&a.cropWeightKg>0?` · ⚖️ ${a.cropWeightKg.toFixed(2)} kg`:""}${a.cropVariant&&a.cropVariant!=="normal"?` · ✨ ${ca[a.cropVariant].labelVi}`:""}${a.cropMutations&&a.cropMutations.length>0?` · ${a.cropMutations.map(ge=>ls[ge].labelVi).join(", ")}`:""}${oe.multiHarvest?` · ♻️ Nhiều vụ (${a.cropBatchIndex??0})`:""}</div>
                    </div>
                    <button
                      id="btnInspTogglePlotLock"
                      type="button"
                      class="brass-btn"
                      style="padding:4px 7px;font-size:11px;"
                      title="Khóa Yêu Thích chống gặt nhầm trong khi chờ chồng Đột Biến thời tiết"
                    >${a.cropFavoriteLock?"🔒":"🔓"}</button>
                  </div>
                  <div class="quest-bar" style="height:8px;margin-bottom:8px;">
                    <div class="quest-bar-fill" data-insp-live="crop-bar" style="width:${ze}%"></div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    ${Pe?`
                          <button id="btnInspHarvestCrop" type="button" class="owl-green-send-btn" style="width:100%;">
                            <img src="/trang-trai-hang-soc/sprites/ui_icon_golden_sickle.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                            Gặt +${Je}
                          </button>
                        `:a.cropWateredBoost?'<div class="hs-insp-meta" style="flex:1;text-align:center;padding:8px 4px;">Đã tưới</div>':`
                            <button id="btnInspWaterCrop" type="button" class="brass-btn gold-cta" style="flex:1;">
                              <img src="/trang-trai-hang-soc/sprites/ui_icon_watering_can.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                              Tưới −30%
                            </button>
                          `}
                    ${!Pe&&(Le>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            Sương Mai ×${Le}
                          </button>`:""}
                  </div>
                </div>
              `})():"",M=c.workshopGroupId&&!l?(()=>{const x=e.sim.getWorkshopRecipesForBuilding(c),H=a.workshopQueue??[],O=a.readyFarmGoods??[],j=e.sim.getEffectiveWorkshopQueueCapacity(a),W=e.sim.getNextWorkshopExtraSlotCost(a),X=e.sim.getWorkshopMastery(c.workshopGroupId),Y=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid):null,oe=e.sim.getActiveSeasonFarmSynergy(),ee=e.sim.getSeasonWorkshopSpeedMult(c.workshopGroupId),ve=e.sim.getHarvestFeastActivePerks(),ye=Ka(a.stars)*X.speedMult*(Y?.speedMult??1)*ee*ve.workshopSpeedMult,he=X.nextTarget?Math.min(100,Math.round(X.completedCount/X.nextTarget*100)):100,Me=Math.max(0,Math.floor(e.sim.state.morningDewPhials??0)),Pe=!e.sim.isVisitingNeighbor&&(Me>0||!!e.sim.state.sandboxMode),we=`
                <div class="hs-stat-pills" style="margin-top:5px;">
                  ${Y?`<span class="hs-stat-pill hs-apiary-pill ${Y.reductionPct>0?"is-active":""}" title="${p(Y.summaryVi)}">🍯 Thụ Phấn −${Y.reductionPct}% (${Y.countedSources}/${Y.maxCountedSources})</span>`:""}
                  <span class="hs-stat-pill hs-season-synergy-pill ${ee<1?"is-active":""}" title="Lợi Thế Mùa (${p(oe.nameVi)}): ${p(oe.workshopBonusSummaryVi??oe.cropBonusSummaryVi)}">${p(oe.shortBadgeVi)}</span>
                </div>
              `,Le=`
                <div class="quest-card-mini" style="margin-bottom:8px;padding:7px 9px;font-size:12px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>Thông Thạo Xưởng: <span class="hs-insp-stars-inline">${X.starsLabel}</span></strong>
                    <span style="font-weight:700;opacity:0.86;">${X.nextTarget?`${X.completedCount}/${X.nextTarget} mẻ`:`${X.completedCount} mẻ · Tối đa`}</span>
                  </div>
                  <div class="quest-bar" style="height:6px;margin:5px 0 4px;">
                    <div class="quest-bar-fill" style="width:${he}%"></div>
                  </div>
                  <div style="font-size:11px;opacity:0.84;">${p(X.perkSummaryVi)}</div>
                  ${we}
                </div>
              `,Je=O.length>0?`
                    <div class="ws-ready-shelf">
                      <div class="ws-ready-icons">
                        ${O.slice(0,5).map(te=>{const de=Ve[te];return`<img src="/trang-trai-hang-soc/sprites/${de.iconKey}.webp" alt="${p(de.name)}" title="${p(de.name)}" class="ws-ready-good-img" />`}).join("")}
                      </div>
                      <button id="btnInspCollectGoods" type="button" class="owl-green-send-btn ws-collect-btn">
                        🧺 Thu (${O.length})
                      </button>
                    </div>
                  `:"",ze=x.map(te=>{const de=Ve[te.goodId],xe=te.name??de.name,Ue=te.name&&te.name!==de.name?`title="Ra lò thành phẩm: ${p(de.name)}"`:"",Ae=!e.sim.state.sandboxMode&&e.sim.state.level<te.unlockLevel,ne=!Ae&&(e.sim.state.sandboxMode||te.inputs.every(Ie=>e.sim.getFarmItemCount(Ie.itemId)>=Ie.qty)),ke=te.inputs.map(Ie=>{const Gt=ce(Ie.itemId),Ct=e.sim.getFarmItemCount(Ie.itemId);return`<span class="ws-ing-chip ${e.sim.state.sandboxMode||Ct>=Ie.qty?"ok":"lack"}">${p(Gt.name)} ${e.sim.state.sandboxMode?"∞":Ct}/${Ie.qty}</span>`}).join(" "),et=te.chainTier===3?'<span class="ws-chain-badge is-tier3" title="Công thức Chuỗi Nghệ Nhân Bậc 3: +40% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 3 (+40%)</span>':te.chainTier===2?'<span class="ws-chain-badge is-tier2" title="Công thức Chuỗi Nghệ Nhân Bậc 2: +25% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 2 (+25%)</span>':"";return`
                    <button
                      type="button"
                      class="ws-recipe-card ${ne?"craftable":""} ${Ae?"locked":""} ${te.chainTier?"is-chain-recipe":""}"
                      data-ws-enqueue="${te.id}"
                      ${Ue}
                      ${Ae?"disabled":""}
                    >
                      ${et}
                      <div class="ws-recipe-name">${p(xe)}</div>
                      <div class="ws-recipe-art-wrap">
                        <img src="/trang-trai-hang-soc/sprites/${de.iconKey}.webp" alt="${p(xe)}" class="ws-recipe-img" />
                        ${ne?'<span class="ws-check-dot">✓</span>':""}
                      </div>
                      <div class="ws-recipe-ings">
                        ${Ae?`🔒 Lv.${te.unlockLevel}`:ke}
                      </div>
                      <div class="ws-recipe-time">⏱️ ${pe(Math.max(5,Math.round(te.craftSec*ye)))}</div>
                    </button>
                  `}).join(""),ge=H[0],_e=ge?Math.max(0,Math.ceil((ge.endsAt-o)/1e3)):0,Q=ge?Ve[ge.goodId]:null,le=Array.from({length:Math.max(1,j-1)},(te,de)=>{const xe=de+1,Ue=H[xe];if(Ue){const Ae=Ve[Ue.goodId];return`
                    <div class="ws-slot-card filled has-cancel" title="Đang chờ khay #${xe+1}: ${p(Ae.name)}">
                      <img src="/trang-trai-hang-soc/sprites/${Ae.iconKey}.webp" alt="${p(Ae.name)}" class="ws-slot-img" />
                      ${e.sim.isVisitingNeighbor?'<span class="ws-check-dot">✓</span>':`<button type="button" class="ws-slot-cancel-btn" data-ws-cancel-slot="${xe}" title="Huỷ khay chờ #${xe+1} — hoàn 100% nguyên liệu vào Kho Đỏ" aria-label="Huỷ khay chờ ${xe+1} (hoàn 100%)">✕ Huỷ</button>`}
                      <div class="ws-slot-bar"></div>
                    </div>
                  `}return de===H.length-(ge?1:0)?`
                    <div class="ws-slot-plus" title="Thêm vào khay">
                      <span>+</span>
                    </div>
                  `:`
                  <div class="ws-slot-card empty" title="Trống">
                    <span style="font-size:11px;font-weight:700;opacity:0.65;">Trống</span>
                  </div>
                `}).join(""),Se=W!==null&&!e.sim.isVisitingNeighbor?`
                    <button
                      id="btnInspExpandWsSlot"
                      type="button"
                      class="ws-slot-card empty"
                      title="Mở thêm +1 khay hàng đợi vĩnh viễn (${W.toLocaleString("vi-VN")} Sickle)"
                      style="cursor:pointer;border-style:dashed;padding:4px 6px;"
                    >
                      <span style="font-size:11px;font-weight:800;line-height:1.2;">+1 Khay<br/>🪙${e.sim.state.sandboxMode?0:W.toLocaleString("vi-VN")}</span>
                    </button>
                  `:"";return`
                <div class="ws-inspector-board">
                  ${Le}
                  ${Je}
                  <div class="ws-recipe-grid">${ze}</div>
                  <div class="ws-oven-strip">
                    <div class="ws-oven-hearth ${ge?"baking":""}">
                      <div class="ws-oven-arch">
                        ${Q?`<img src="/trang-trai-hang-soc/sprites/${Q.iconKey}.webp" alt="${p(Q.name)}" class="ws-oven-good-img" />`:'<span style="font-size:18px;">🪵</span>'}
                      </div>
                      <div class="ws-oven-caption">
                        ${ge?`<strong data-insp-live="ws-timer">${ie(_e)}</strong>`:'<strong data-insp-live="ws-timer">Trống</strong>'}
                      </div>
                      ${ge?`<div class="ws-hearth-actions">
                              <button id="btnInspSpeedSlot" type="button" class="ws-speed-pill" title="Dùng 1 Cát">⚡ 1⏳</button>
                              ${Pe?'<button type="button" class="ws-dew-pill" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút mẻ đang chế biến">🧪 Sương Mai (−15p)</button>':""}
                            </div>`:""}
                    </div>
                    <div class="ws-queue-slots">${le}${Se}</div>
                  </div>
                </div>
              `})():"",q=c.isAnimalPasturePlot&&!l?(()=>{if(!a.pastureAnimalId)return`
                  <div class="ws-inspector-board">
                    <div class="ws-board-title">
                      <span>Chọn thú</span>
                    </div>
                    <div class="seed-picker-grid">${Object.values(Ne).map(we=>{const Le=!e.sim.state.sandboxMode&&e.sim.state.level<we.unlockLevel;return`
                      <button
                        type="button"
                        class="seed-card ${Le?"locked":""}"
                        data-stock-animal="${we.id}"
                        ${Le?"disabled":""}
                      >
                        <span class="seed-card-seed-badge ${Le?"is-locked":"has-seed"}">
                          ${Le?`Cấp ${we.unlockLevel}`:`🪙${we.cost.toLocaleString("vi-VN")}`}
                        </span>
                        <img src="/trang-trai-hang-soc/sprites/${we.spritePair[0]}.webp" alt="${p(we.name)}" class="seed-card-img pasture-card-img" />
                        <span class="seed-card-name">${p(we.name)}</span>
                        <span class="seed-card-meta">${pe(we.cycleSec)} · +🪙${we.sellValue}</span>
                      </button>
                    `}).join("")}</div>
                  </div>
                `;const x=Ne[a.pastureAnimalId],H=a.pastureReadyAt??o,O=a.pastureStockedAt??H-x.cycleSec*1e3,j=Math.max(0,Math.ceil((H-o)/1e3)),W=j<=0,X=W?100:Math.max(6,Math.min(98,Math.round((o-O)/Math.max(1e3,H-O)*100))),Y=x.goodId?ce(x.goodId):null,oe=e.sim.getAvailableGourmetFeedCrop(),ee=oe?ue[oe]:null,ve=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),ye=a.pastureGourmetBoost?2:1,he=Math.round(x.sellValue*(a.pastureGourmetBoost?1.5:1)),Me=a.pastureGourmetBoost?2:1;return`
                <div class="ws-inspector-board">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                    <img src="/trang-trai-hang-soc/sprites/${x.spritePair[0]}.webp" alt="${p(x.name)}" style="width:46px;height:46px;object-fit:contain;" />
                    <div style="flex:1;">
                      <div class="hs-insp-title">${p(x.name)}</div>
                      <div style="font-size:12px;font-weight:700;opacity:0.86;" data-insp-live="pasture-timer">
                        ${W?`🧺 +${he} Sickle${Y?` +${x.yieldQty*ye} ${p(Y.name)}`:""} +${Me} 🌿`:`⏱️ ${ie(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`}
                      </div>
                      <div class="hs-stat-pills">
                        <span class="hs-stat-pill" title="Thu hoạch nhận thêm Phân Ủ Thảo Dược">🌿 +${Me} (Kho: ×${e.sim.state.sandboxMode?"∞":ve})</span>
                      </div>
                    </div>
                  </div>
                  <div class="quest-bar" style="height:8px;margin-bottom:8px;">
                    <div class="quest-bar-fill" data-insp-live="pasture-bar" style="width:${X}%"></div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${W?`
                          <button id="btnInspHarvestPasture" type="button" class="owl-green-send-btn" style="flex:1;padding:8px 12px;font-size:13px;">
                            🧺 Thu (+${he} Sickle · +${Me}🌿)
                          </button>
                        `:`
                          ${a.pastureFedBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho thú ăn cỏ thường">🌾 Đã cho ăn</span>':`
                                <button id="btnInspFeedPasture" type="button" class="brass-btn gold-cta" style="flex:1;" title="Cho thú ăn cỏ giúp rút ngắn 35% thời gian chờ">
                                  🌾 Cho ăn (-35%)
                                </button>
                              `}
                          ${a.pastureGourmetBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho ăn khẩu phần thượng hạng: nhân đôi sản vật và nhận 2 Phân Ủ">🌿 Đã ăn (×2 · +2🌿)</span>':`<button id="btnInspFeedPastureGourmet" type="button" class="brass-btn ${ee||e.sim.state.sandboxMode?"gold-cta":""}" style="flex:1;" title="Cho ăn ${e.sim.state.sandboxMode?0:Qa} nông sản để nhân đôi sản vật và nhận 2 Phân Ủ">${ee?ee.emoji:"🌽"} Thượng hạng (×2 · +2🌿)</button>`}
                        `}
                    <button id="btnInspClearPasture" type="button" class="brass-btn" title="Đổi thú">
                      🔄 Đổi
                    </button>
                    ${!W&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            🧪 -15p (×${e.sim.state.morningDewPhials??0})
                          </button>`:""}
                  </div>
                </div>
              `})():"",w=`${c.isFarmlandPlot?"Ruộng":c.isAnimalPasturePlot?"Đồng cỏ":c.connectableGroup==="flower_garden"?"Vườn hoa":c.workshopGroupId?"Xưởng":`${a.visitorsServed} lượt`}${b?` · ${R}/${$i}`:""}`;t.classList.remove("hidden"),t.classList.toggle("inspector-wide-ws",!!((c.workshopGroupId||c.isFarmlandPlot||c.isAnimalPasturePlot)&&!l)),e.syncHudFocusVisibility();const F=c.isFarmlandPlot?e.sim.getPlotEffectiveSoilTier(a):void 0,_=ma(c,a.stars,F),G=s?t.scrollTop:0;t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-head-main">
            ${_?`<img src="${_}" alt="${p(c.name)}" class="inspector-thumb" />`:""}
            <div class="hs-insp-head-copy">
              <div class="hs-insp-title">${p(c.name)}</div>
              <div class="hs-insp-meta"><span class="hs-insp-stars-inline">${"★".repeat(a.stars)}${"☆".repeat(5-a.stars)}</span> · ${w}${r?"":' · <span class="hs-insp-warn">Chưa nối đường</span>'}${v>1?` · +${Math.round((v-1)*100)}%`:""}</div>
            </div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        ${D}
        ${q}
        ${M}
        ${c.id==="burrow_apple_orchard"&&!l?a.needsTreeRevival?`<div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                  <div style="font-weight:700;margin-bottom:6px;">🍎 Cây táo cần hồi sinh sau 3 vụ (bón 1 🌿 Phân Ủ hoặc nhờ bạn bè chăm giúp)</div>
                  <button id="btnInspReviveTree" type="button" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">🌿 Hồi sinh Vườn Táo (+2 🍎)</button>
                </div>`:`<div class="hs-insp-drop-meta">🍎 Mùa trái cây lâu năm: còn <strong>${Math.max(0,3-(a.orchardHarvestsUsed??0))}/3</strong> vụ trước khi cần hồi sinh</div>`:""}

        ${c.producesIngredient&&!l?`<div class="hs-insp-drop-meta">Rơi: <strong>${ns[c.producesIngredient].name}</strong></div>`:""}

        ${l?(()=>{const x=Math.max(0,a.buildReducedSec??0),H=Math.max(1e3,c.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+x*1e3),O=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/H)*100))),j=e.sim.getBuildingMinFloorSec(a),W=Math.max(0,g-j),X=W<=0&&e.sim.getActiveConstructions(o).some(ee=>ee.uid!==a.uid&&Math.ceil((ee.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(ee)),Y=W>0||X,oe=c.isCreatureHabitat?"Tiến độ ấp trứng":"Tiến độ xây dựng";return`
                  <div class="hs-insp-build-wrap">
                    <div class="hs-insp-build-head">
                      <span>${c.isCreatureHabitat?"Đang ấp":"Đang xây"} · <strong data-insp-live="build-timer">${ie(g)}${x>0?` (−${pe(x)})`:""}</strong></span>
                      <span data-insp-live="build-pct">${O}%</span>
                    </div>
                    <progress class="ts-build-progress" data-insp-live="build-bar" max="100" value="${O}" aria-label="${oe}"></progress>
                    <div class="hs-insp-actions-row">
                      <button id="btnInspPlayMinigameSpeed" type="button" class="brass-btn gold-cta hs-insp-speed-btn" ${Y?"":"disabled"} title="Thắng 1 màn trừ 30–75p giờ xây">Khảo thí −30p</button>
                      <button id="btnInspQuizSpeed" type="button" class="brass-btn hs-insp-speed-btn" ${Y?"":"disabled"} title="Đố ngoại ngữ trừ 10–25p giờ xây">Thần chú −10p</button>
                      ${W>0&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">−15p ×${e.sim.state.morningDewPhials??0}</button>`:""}
                      ${e.sim.state.sandboxMode?'<button id="btnFinishNowSand" type="button" class="brass-btn" title="Hoàn tất ngay">Xong</button>':W>0&&(e.sim.state.timeSand??0)>0?`<button id="btnUseOneSand" type="button" class="brass-btn" title="Dùng 1 Cát Xoay Thời Gian rút ngắn 15 phút">⏳ −15p (×${e.sim.state.timeSand})</button>`:""}
                    </div>
                  </div>
                `})():a.awaitingUnveil?`
                <div class="hs-insp-actions-row">
                  <button id="btnInspUnveilBuilding" type="button" class="brass-btn gold-cta" style="flex:1;">Cắt băng khánh thành</button>
                </div>
              `:c.baseIncome>0?(()=>{const x=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,H=Bs(a,c),O=c.isAnimalPasturePlot&&a.pastureAnimalId?Ne[a.pastureAnimalId]:null,j=Math.max(1,H*x),W=Math.max(0,(o-(a.lastTickAt||o))/1e3),X=Math.max(1,Math.ceil(j-W%j));return`
                    <div class="hs-insp-prod-row">
                      <div class="hs-insp-prod-copy">
                        <strong id="lblBuildingProdVal">+${O?.sellValue??f.galleons}🪙 +${O?.xp??f.xp}⭐</strong> / ${pe(O?.cycleSec??H)}${c.cycleSec>0&&!c.isFarmlandPlot&&!c.isAnimalPasturePlot?` · <span data-insp-live="prod-cycle">${ie(X)}</span>`:""} · Kho: <strong>${a.storedSickle}🪙</strong>
                      </div>
                      ${a.storedSickle>0?`<button id="btnCollectSingle" type="button" class="brass-btn gold-cta">Thu +${a.storedSickle} Sickle</button>`:""}
                    </div>
                  `})():""}

        ${b&&!l&&!c.isFlooPortal&&a.isBrokenDown?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:4px;">
                  <span>Độ bền</span>
                  <span style="color:${a.isBrokenDown?"#dc2626":a.durability<50?"#b45309":"#15803d"};">${Math.round(a.durability)}%</span>
                </div>
                <progress max="100" value="${Math.round(a.durability)}" aria-label="Độ bền"></progress>
                ${a.isBrokenDown||a.durability<98?`<button id="btnRepairRide" type="button" class="brass-btn ${a.isBrokenDown?"gold-cta":""}" style="width:100%;margin-top:6px;">Sửa (0 Sickle)</button>`:""}
              </div>
            `:""}

        

        ${c.isCustomCoasterStation&&a.coasterStats&&!l?`
              <div class="hs-insp-prod-row">
                <span class="hs-insp-prod-copy">Ray ${a.coasterStats.lengthMeters}m · Hứng khởi ${a.coasterStats.excitement}/10</span>
                <button id="btnAutoLoopCoaster" type="button" class="brass-btn gold-cta">Tự lắp ray</button>
              </div>
            `:""}

        ${L?`
              <button id="btnEnterRideCam" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Ride Cam</button>
            `:""}

        ${(c.isWorkshopBrewery||c.producesIngredient||c.isFireworksLauncher)&&!l?`
              <div class="hs-insp-actions-row" style="margin-bottom:6px;">
                <button id="btnInspOpenWorkshop" type="button" class="brass-btn gold-cta" style="flex:1;">Xưởng</button>
                ${c.isFireworksLauncher?'<button id="btnInspFireworks" type="button" class="brass-btn" style="flex:1;">Pháo hoa</button>':""}
              </div>
            `:""}

        ${c.isCreatureHabitat&&!l?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong>${p(a.creatureNickname||c.creatureName||c.name)}</strong>
                  <span class="morph-pill ${a.creatureMorph==="radiant"?"radiant":a.creatureMorph==="mystic"?"mystic":""}">
                    ${Xa[a.creatureMorph??"normal"].badge}
                  </span>
                </div>
                <div>Lv.${a.creatureBondLevel??1}/${Ya} · ${y[a.creatureStage??"baby"]} · Môi trường ${P?.score??50}% · No ${Math.round(a.creatureHunger??90)}%</div>
                <div class="hs-insp-actions-row" style="margin-top:6px;">
                  <button id="btnFeedBeast" type="button" class="brass-btn" style="flex:1;">Cho ăn</button>
                  <button id="btnInspOpenSuitcase" type="button" class="brass-btn gold-cta" style="flex:1;">Vali</button>
                </div>
              </div>
            `:""}

        ${c.isBackstage&&U&&!l?`
              <div class="hs-insp-drop-meta" style="color:${U.isShielded?"#15803d":"#dc2626"};">
                Che chắn: ${U.shieldCount}/${U.needed} ${U.isShielded?"✓ (+25% Sickle)":""}
              </div>
            `:""}

        ${c.id==="burrow_honeydukes_canon"&&!l?`
              <button id="btnInspOpenHoneydukesMatch3" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Vào Bùa Gặt Honeydukes</button>
            `:""}

        ${(c.id==="burrow_owl_post"||c.id==="eeylops_owl_emporium")&&!l?'<button id="btnInspOpenOwlOrders" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Bảng Đơn Hàng Cú</button>':""}
        ${c.id==="burrow_feast_marquee"&&!l?'<button id="btnInspOpenFeastMarquee" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Đại Tiệc Mùa Gặt</button>':""}
        ${c.id==="floo_fireplace_gate"&&!l?'<button id="btnInspOpenNeighbors" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Sổ Hàng Xóm &amp; Cổng Floo</button>':""}
        ${c.id==="hp_shipping_bin_stall"&&!l?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenGardenScale" type="button" class="brass-btn gold-cta" style="flex:1;">✨ Quầy Cân &amp; Sạp 5p</button>
                <button id="btnInspOpenMineForge" type="button" class="brass-btn" style="flex:1;">📦 Thùng Xuất Hàng</button>
              </div>`:""}
        ${c.id==="hp_mineral_mine_entrance"&&!l?'<button id="btnInspOpenMineForge" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">⛏ Vào Hầm Mỏ 2 Tầng &amp; Lò Rèn 6 Bậc</button>':""}
        ${c.id==="hp_lotus_koi_pavilion"&&!l?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenLotusFishing" type="button" class="brass-btn gold-cta" style="flex:1;">🐟 Câu Cá Hồ Sen Ngọc</button>
                <button id="btnInspOpenMineForge" type="button" class="brass-btn" style="flex:1;">🪷 Hồ Tiên Sen Ngọc</button>
              </div>`:""}
        ${c.id==="hp_seaside_harbor_pier"&&!l?'<button id="btnInspOpenSeaFishing" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">⚓ Câu Cá Biển Cornish &amp; Lồng Tôm Hùm</button>':""}
        ${c.id==="hp_cornish_lighthouse"&&!l?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenSeaFishing" type="button" class="brass-btn gold-cta" style="flex:1;">🌊 Câu Biển Cornish</button>
                <button id="btnInspOpenGardenScale" type="button" class="brass-btn" style="flex:1;">☄️ Quầy Đột Biến</button>
              </div>`:""}
        ${l?"":`<div class="hs-insp-actions-row">
                ${a.stars<5?`<button id="btnUpgStar" type="button" class="brass-btn hs-insp-upg-btn">${c.workshopGroupId?`Nâng ${a.stars+1}★ (+1 khay, −8% giờ lò)`:`Nâng ${a.stars+1}★`} · 🌟${Za(a.stars)} + 🪙${h.toLocaleString("vi-VN")}</button>`:'<span class="hs-insp-max-stars">5★ Tối đa</span>'}
              </div>`}
        ${!a.isIndestructible&&!e.sim.isVisitingNeighbor?`<div class="inspector-build-actions ${!l&&e.sim.canStashBuilding(a.uid)?"has-stash":""}" role="group" aria-label="Thao tác công trình">
                <button id="btnMoveThis" type="button" class="brass-btn hs-insp-move-btn" title="Dời công trình miễn phí (0 Sickle)">Dời</button>
                <button id="btnRotateThis" type="button" class="brass-btn" title="Xoay hướng công trình 90°">Xoay</button>
                ${!l&&e.sim.canStashBuilding(a.uid)?'<button id="btnStashThis" type="button" class="brass-btn hs-insp-stash-btn" title="Cất vào Kho Trang Trí (đặt lại miễn phí 0 Sickle)">Cất</button>':""}
                <button id="btnDeleteThis" type="button" class="brass-btn inspector-delete-btn" title="Xóa công trình">Xóa</button>
              </div>`:""}
      `,G>0&&(t.scrollTop=G);const z=t.querySelector("#inpBuildingPrice");z&&(e.wireRangeProgressFallback(z),z.addEventListener("input",()=>{const x=Number(z.value);e.sim.setBuildingCustomPrice(a.uid,x);const H=e.sim.getEffectivePrice(a,c),O=t.querySelector("#lblBuildingPriceVal");O&&(O.textContent=`${H} Sickle`);const j=e.sim.getPriceValueVerdict(a,c),W=t.querySelector("#lblPriceVerdict");W&&(W.textContent=j.label,W.style.color=j.color);const X=e.sim.getBuildingProductionPerCycle(a,c),Y=t.querySelector("#lblBuildingProdVal");Y&&(Y.textContent=`+${X.galleons} 🪙 & +${X.xp} ⭐`)})),t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,se(e)}),t.querySelector("#btnInspUnveilBuilding")?.addEventListener("click",()=>{e.sim.unveilBuilding(a.uid),e.inspectSelection=null,e.refreshAll()}),t.querySelector("#btnInspPlayMinigameSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openTrialMinigame()}),t.querySelector("#btnInspQuizSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat")}),t.querySelector("#btnFinishNowSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!0),se(e)}),t.querySelector("#btnUseOneSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!1),se(e),e.refreshHeader()}),t.querySelectorAll("[data-use-morning-dew]").forEach(x=>{x.addEventListener("click",()=>{const H=e.sim.useMorningDewPhial(a.uid);e.showToast(H.msg,H.ok?"🧪":"⏳"),se(e),e.refreshHeader()})}),t.querySelector("#btnCollectSingle")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),se(e)}),t.querySelector("#btnInspOpenSeedQuiz")?.addEventListener("click",()=>{const x=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat",x)}),t.querySelector("#btnInspReplantLast")?.addEventListener("click",()=>{const x=e.sim.replantPlotLastCrop(a.uid);if(x.needSeedAcquire&&x.cropId){const H=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(x.cropId,H);return}e.showToast(x.msg,x.ok?"🌱":"🪙"),x.ok?(e.inspectSelection=null,e.refreshAll()):se(e)}),t.querySelector("#btnInspReviveTree")?.addEventListener("click",()=>{const x=e.sim.reviveFruitTree(a.uid);e.showToast(x.msg,x.ok?"🍎":"🌿"),se(e),e.refreshHeader()}),t.querySelectorAll("[data-plant-crop]").forEach(x=>{x.addEventListener("click",()=>{const H=x.dataset.plantCrop,O=e.sim.plantCropOnPlot(a.uid,H);if(O.needSeedAcquire){const j=a.uid;e.activeSeedCropId=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(H,j);return}if(e.showToast(O.msg,O.ok?"🌱":"🪙"),O.ok){const j=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(H)>0;e.activeSeedCropId=j?H:null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}se(e),e.renderSeedTray(),e.refreshFloatingBanner()})}),t.querySelectorAll("[data-insp-buy-seed]").forEach(x=>{x.addEventListener("click",H=>{H.stopPropagation();const O=x.dataset.inspBuySeed,j=e.sim.buyCropSeedWithGold(O,1);e.showToast(j.msg,j.ok?"🌱":"🪙"),j.ok&&(e.activeSeedCropId=O,se(e),e.renderSeedTray(),e.refreshHeader(),e.refreshFloatingBanner())})}),t.querySelectorAll("[data-insp-seed-filter]").forEach(x=>{x.addEventListener("click",()=>{const H=x.dataset.inspSeedFilter;(H==="all"||H==="flowers"||H==="crops")&&(e.seedFilterMode=H,se(e))})}),t.querySelectorAll("[data-stock-animal]").forEach(x=>{x.addEventListener("click",()=>{const H=x.dataset.stockAnimal,O=e.sim.stockAnimalOnPasture(a.uid,H);if(e.showToast(O.msg,O.ok?Ne[H]?.emoji??"🐾":"🪙"),O.ok){e.activePastureAnimalId=null,e.pastureTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}se(e)})}),t.querySelector("#btnInspFeedPasture")?.addEventListener("click",()=>{const x=e.sim.feedAnimalPasture(a.uid);e.showToast(x.msg,x.ok?"🌾":"⏳"),se(e)}),t.querySelector("#btnInspFeedPastureGourmet")?.addEventListener("click",()=>{const x=e.sim.feedAnimalPastureGourmet(a.uid);e.showToast(x.msg,x.ok?"🌽":"🧺"),se(e),e.refreshHeader()}),t.querySelectorAll("[data-insp-upgrade-soil]").forEach(x=>{x.addEventListener("click",()=>{const H=e.sim.upgradePlotSoilTier(a.uid);e.showToast(H.msg,H.ok?"🌱":"🪙"),se(e),e.refreshHeader()})}),t.querySelectorAll("[data-insp-compost-plot]").forEach(x=>{x.addEventListener("click",()=>{const H=e.sim.fertilizeCropPlotWithCompost(a.uid);e.showToast(H.msg,H.ok?"🌿":"🧺"),se(e),e.refreshHeader()})}),t.querySelector("#btnInspHarvestPasture")?.addEventListener("click",()=>{const x=e.sim.harvestAnimalPasture(a.uid);e.showToast(x.msg,x.ok?"🧺":"⏳"),se(e)}),t.querySelector("#btnInspClearPasture")?.addEventListener("click",()=>{const x=e.sim.clearAnimalFromPasture(a.uid);e.showToast(x.msg,x.ok?"🐾":"⚠️"),se(e)}),t.querySelector("#btnInspWaterCrop")?.addEventListener("click",()=>{const x=e.sim.waterCropPlot(a.uid);e.showToast(x.msg,x.ok?"💧":"⏳"),se(e)}),t.querySelector("#btnInspHarvestCrop")?.addEventListener("click",()=>{const x=e.sim.harvestCropPlot(a.uid);e.showToast(x.msg,x.ok?"🌾":"🏡"),se(e)}),t.querySelector("#btnInspCollectGoods")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),se(e)}),t.querySelectorAll("[data-ws-enqueue]").forEach(x=>{x.addEventListener("click",()=>{const H=x.dataset.wsEnqueue,O=e.sim.enqueueWorkshopRecipe(a.uid,H);e.showToast(O.msg,O.ok?"🔥":"🧺"),se(e)})}),t.querySelector("#btnInspSpeedSlot")?.addEventListener("click",()=>{e.sim.speedUpWorkshopSlot(a.uid),se(e)}),t.querySelectorAll("[data-ws-cancel-slot]").forEach(x=>{x.addEventListener("click",H=>{H.stopPropagation();const O=Number(x.dataset.wsCancelSlot);if(!Number.isInteger(O)||O<1)return;const j=e.sim.cancelWorkshopQueueSlot(a.uid,O);j.ok||e.showToast(j.msg,"⚠️"),se(e),e.refreshHeader()})}),t.querySelector("#btnInspExpandWsSlot")?.addEventListener("click",()=>{const x=e.sim.expandWorkshopQueueSlot(a.uid);x.ok||e.showToast(x.msg,"🪙"),se(e),e.refreshHeader()}),t.querySelector("#btnRepairRide")?.addEventListener("click",()=>{e.sim.repairBuilding(a.uid),se(e)}),t.querySelector("#btnAutoLoopCoaster")?.addEventListener("click",()=>{e.sim.autoBuildCoasterForStation(a.uid),se(e)}),t.querySelector("#btnEnterRideCam")?.addEventListener("click",()=>{e.rideCamUid=a.uid,e.inspectSelection=null,se(e),e.refreshFloatingBanner(),e.showToast(`🎥 Đang ngồi thử trên "${c.name}"! Nhấn Esc hoặc nút Rời Tàu để thoát.`,"🎢")}),t.querySelector("#btnInspOpenWorkshop")?.addEventListener("click",()=>{e.openWorkshopDialog("brew")}),t.querySelector("#btnInspFireworks")?.addEventListener("click",()=>{e.sim.launchFireworksShow(10),e.showToast("🎆 Rồng Lửa bay vút lên bầu trời đêm!","🎆")}),t.querySelector("#btnFeedBeast")?.addEventListener("click",()=>{e.sim.feedCreature(a.uid),se(e)}),t.querySelector("#btnInspOpenSuitcase")?.addEventListener("click",()=>{e.openSuitcaseDialog("care",a.uid)}),t.querySelector("#btnInspOpenHoneydukesMatch3")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openMatch3Dialog()}),t.querySelector("#btnInspOpenOwlOrders")?.addEventListener("click",()=>{e.inspectSelection=null,e.activeQuestTab="orders",e.refreshAll(),e.renderQuestDialog(),e.root.querySelector("#questDialog")?.showModal()}),t.querySelector("#btnInspOpenFeastMarquee")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openHarvestFeastDialog()}),t.querySelector("#btnInspOpenNeighbors")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openNeighborDialog("friends")}),t.querySelector("#btnInspTogglePlotLock")?.addEventListener("click",()=>{const x=_n(e.sim,a.uid);e.showToast(x.msg,x.locked?"🔒":"🔓"),se(e)}),t.querySelector("#btnInspOpenGardenScale")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("garden")}),t.querySelector("#btnInspOpenMineForge")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("mine")}),t.querySelector("#btnInspOpenLotusFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("lotus_lake")}),t.querySelector("#btnInspOpenSeaFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("cornish_sea")}),t.querySelector("#btnUpgStar")?.addEventListener("click",()=>{const x=e.sim.upgradeBuildingStar(a.uid);e.showToast(x.msg,x.ok?"🌟":"🪙"),se(e)}),t.querySelector("#btnMoveThis")?.addEventListener("click",()=>{re(e),e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!1,e.movingBuildingUid=a.uid,e.rotation=a.rotation,e.inspectSelection=null,e.collapseBuildDock(),e.onStartMoveBuilding?.(a.uid),e.refreshAll(),e.showToast(`✋ Đang nhấc "${c.name}" — chạm ô đất mới trên bản đồ để đặt xuống!`,"✋")}),t.querySelector("#btnStashThis")?.addEventListener("click",()=>{const x=e.sim.stashBuilding(a.uid);x.ok&&(e.inspectSelection=null,e.refreshAll()),e.showToast(x.msg,x.ok?"📦":"⚠️")}),t.querySelector("#btnRotateThis")?.addEventListener("click",()=>{const x=e.sim.rotatePlacedBuilding(a.uid);if(!x.ok){e.showToast(x.reason??"Không thể xoay công trình tại vị trí này!","⚠️");return}e.rotation=x.newRotation??a.rotation,se(e),e.refreshHeader(),e.refreshDock(),e.showToast(`🔄 Đã xoay "${c.name}" (${(x.newRotation??0)*90}°)`,"🔄")}),t.querySelector("#btnDeleteThis")?.addEventListener("click",()=>{const x=e.sim.getRemovalLossText(a.gx,a.gy);x?e.askConfirm(x).then(H=>{H&&K()}):K()});const K=()=>{e.sim.beginBuildStroke();let x=!1;try{x=e.sim.removeAtTile(a.gx,a.gy)}finally{e.sim.commitBuildStroke()}x&&(e.inspectSelection=null,e.refreshAll(),e.showToast(`🧹 Đã xóa "${c.name}" (có thể bấm ↶ Hoàn tác trong Xây Dựng nếu nhầm).`,"🧹"))};return}if(e.inspectSelection.kind==="staff"){delete t.dataset.inspSig;const n=e.inspectSelection.id,a=e.sim.staff.find(l=>l.id===n);if(!a){e.inspectSelection=null,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const c=e.sim.state.staffPatrolZones?.[a.id]??a.patrolZoneId??"all",o=new Set(e.sim.state.unlockedZones);t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-title">${p(a.name)}</div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        <div class="hs-insp-drop-meta">"${p(a.actionText)}"</div>

        <div class="hs-insp-actions-row">
          <select id="selInspPatrolZone" aria-label="Khu vực tuần tra" style="flex:1;min-height:40px;padding:6px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:#3a2615;font-weight:700;">
            <option value="all" ${c==="all"?"selected":""}>Toàn bộ</option>
            ${Qe.filter(l=>e.sim.state.sandboxMode||o.has(l.id)).map(l=>`<option value="${l.id}" ${c===l.id?"selected":""}>${l.name}</option>`).join("")}
          </select>
          <button id="btnPickInspStaff" type="button" class="brass-btn gold-cta">Gắp</button>
        </div>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,se(e)}),t.querySelector("#selInspPatrolZone")?.addEventListener("change",l=>{const g=l.currentTarget.value;e.sim.setStaffPatrolZone(a.id,g),e.showToast(`Đã phân công ${a.name}.`,"📍")}),t.querySelector("#btnPickInspStaff")?.addEventListener("click",()=>{re(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:a.id,label:a.name},e.inspectSelection=null,e.refreshAll()});return}if(e.inspectSelection.kind==="zone"){delete t.dataset.inspSig;const n=na(e.inspectSelection.zoneId),a=Ss(n),c=n.unlockCost>0?` · ${n.unlockCost.toLocaleString("vi-VN")} Sickle`:"",o=e.sim.state.level>=n.unlockLevel||e.sim.state.sandboxMode;t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div>
            <div class="hs-insp-title">${p(n.name)}</div>
            <div class="hs-insp-meta">Cấp ${n.unlockLevel} · 🌟 ${a}${c}</div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>
        <button id="btnConfirmUnlockZone" type="button" class="brass-btn ${o?"gold-cta":""}" style="width:100%;">Mở khu vực · 🌟 ${a}${c}</button>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,se(e)}),t.querySelector("#btnConfirmUnlockZone")?.addEventListener("click",()=>{const l=e.sim.unlockZone(n.id);e.showToast(l.msg,l.ok?"✨":"🔒"),l.ok&&(e.inspectSelection=null,e.refreshAll())})}}const ut=300,Ji=[1,2,3,4,5,6,7];function Ts(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode;let a=0;for(const c of i.baskets)!c.fulfilled&&(n||e.sim.getFarmItemCount(c.itemId)>=c.qty)&&(a+=1);for(const c of oa)!i.claimedRibbonTiers.includes(c.tier)&&(n||i.dailyRibbons>=c.ribbonsRequired)&&(a+=1);for(const c of la)!i.claimedStampMilestones.includes(c.dayTarget)&&(n||i.calendarStamps>=c.dayTarget)&&(a+=1);for(const c of s.slots)!!!(c.trashedUntilAt&&c.trashedUntilAt>t)&&(n||c.progress>=c.target)&&(a+=1);return a}function eo(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode,a=Math.max(0,Math.floor(i.dailyRibbons??0)),c=Math.min(100,Math.round(a/ut*100)),o=i.dailyStampedDayKey===i.dayKey,l=oa.map(b=>{const L=i.claimedRibbonTiers.includes(b.tier),I=n||a>=b.ribbonsRequired,$=!L&&I,T=L?"is-claimed":$?"is-ready":"is-locked",E=L?"✓ Đã nhận":$?"🎁 Nhận":`🔒 ${b.ribbonsRequired} 🎀`;return`
      <button
        type="button"
        class="hs-cf-ms-pill ${T}"
        data-cf-claim-ribbon="${b.tier}"
        ${$?"":"disabled"}
        title="${p(b.labelVi)}: ${p(b.rewardLabelVi)}"
      >
        <span class="hs-cf-ms-tier">${b.ribbonsRequired} 🎀 Ruy-băng</span>
        <span class="hs-cf-ms-rew">${p(b.rewardLabelVi)}</span>
        <span class="hs-cf-ms-cta">${E}</span>
      </button>
    `}).join(""),g=i.baskets.map(b=>{const L=ce(b.itemId),I=e.sim.getFarmItemCount(b.itemId),$=!b.fulfilled&&(n||I>=b.qty),T=n?`∞/${b.qty}`:`${I}/${b.qty}`,E=b.fulfilled?'<span class="hs-cf-done-pill">✓ Đã giao xong</span>':$?`<button type="button" class="hs-cf-btn is-green" data-cf-fulfill-basket="${p(b.id)}">🎁 Giao Giỏ</button>`:`<button type="button" class="hs-cf-btn is-paper" data-cf-find-item="${p(b.itemId)}" title="Đi tới ruộng hoặc xưởng sản xuất ${p(L.name)}">→ Tìm nguồn</button>`;return`
        <article class="hs-cf-basket-card ${b.fulfilled?"is-done":$?"is-ready":""}">
          <div class="hs-cf-basket-head">
            <span class="hs-cf-basket-title">${p(b.titleVi)}</span>
            <span class="hs-cf-ribbon-tag">+${b.rewardRibbons} 🎀</span>
          </div>
          <div class="hs-cf-basket-item">
            <img src="${L.iconSrc}" alt="${p(L.name)}" class="hs-cf-basket-img" draggable="false" />
            <div class="hs-cf-basket-meta">
              <div class="hs-cf-basket-name">${p(L.name)}</div>
              <div class="hs-cf-basket-stock ${$||b.fulfilled?"is-ok":"is-lack"}">Kho: ${T}</div>
            </div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip">+🪙${b.rewardSickle} Sickle</span>
            <span class="hs-cf-rew-chip">+⭐${b.rewardXp}</span>
          </div>
          <div class="hs-cf-basket-cta">${E}</div>
        </article>
      `}).join(""),f=Ji.map(b=>{const L=b<=i.calendarStamps,I=!L&&b===i.calendarStamps+1,$=b===3||b===5||b===7;return`
      <div class="hs-cf-stamp-cell ${L?"is-stamped":""} ${I?"is-next":""} ${$?"is-milestone":""}" role="listitem">
        <span class="hs-cf-stamp-day">Ngày ${b}</span>
        <span class="hs-cf-stamp-mark" aria-hidden="true">${L?"✓":$?"🎁":"·"}</span>
      </div>
    `}).join(""),h=la.map(b=>{const L=i.claimedStampMilestones.includes(b.dayTarget),I=!L&&(n||i.calendarStamps>=b.dayTarget);return`
      <div class="hs-cf-stamp-chest ${L?"is-claimed":I?"is-ready":"is-locked"}">
        <div class="hs-cf-stamp-chest-info">
          <div class="hs-cf-stamp-chest-title">🏆 Mốc Ngày ${b.dayTarget}</div>
          <div class="hs-cf-stamp-chest-rew">${p(b.rewardLabelVi)}</div>
        </div>
        ${L?'<span class="hs-cf-done-pill">✓ Đã mở</span>':`<button type="button" class="hs-cf-btn ${I?"is-gold":"is-muted"}" data-cf-claim-stamp="${b.dayTarget}" ${I?"":"disabled"}>${I?"🎁 Mở rương":`🔒 ${i.calendarStamps}/${b.dayTarget}`}</button>`}
      </div>
    `}).join(""),R=s.slots.filter(b=>!(b.trashedUntilAt&&b.trashedUntilAt>t)).length,r=s.slots.filter(b=>!!!(b.trashedUntilAt&&b.trashedUntilAt>t)&&(n||b.progress>=b.target)).length,v=s.slots.map(b=>{if(!!(b.trashedUntilAt&&b.trashedUntilAt>t)){const T=Math.max(1,Math.ceil((b.trashedUntilAt-t)/1e3));return`
          <article class="hs-mt-card is-trashed" data-mt-slot="${b.slotIndex}">
            <div class="hs-mt-head">
              <span class="hs-mt-slot-tag">Ô #${b.slotIndex+1}</span>
              <span class="hs-mt-cd-pill">⏳ <span data-mt-trash-end="${b.trashedUntilAt}">${ie(T)}</span></span>
            </div>
            <div class="hs-mt-trashed-copy">
              <strong>Đang đổi việc…</strong>
              <span>🧹 Miễn phí · 5p</span>
            </div>
          </article>
        `}const I=n||b.progress>=b.target,$=Math.min(100,Math.round(b.progress/Math.max(1,b.target)*100));return`
        <article class="hs-mt-card ${I?"is-ready":""}" data-mt-slot="${b.slotIndex}">
          <div class="hs-mt-head">
            <span class="hs-mt-slot-tag">Ô #${b.slotIndex+1}</span>
            <span class="hs-mt-prog-num ${I?"is-done":""}">${Math.min(b.progress,b.target)}/${b.target}</span>
          </div>
          <div class="hs-mt-title">${b.emoji} ${p(b.titleVi)}</div>
          <div class="hs-mt-bar" role="progressbar" aria-label="${p(b.titleVi)}" aria-valuemin="0" aria-valuemax="${b.target}" aria-valuenow="${Math.min(b.progress,b.target)}">
            <div class="hs-mt-bar-fill ${I?"is-done":""}" style="width:${$}%"></div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip is-ribbon">+${b.rewardRibbons} 🎀 Ruy-băng</span>
            <span class="hs-cf-rew-chip">+🪙${b.rewardSickle}</span>
            <span class="hs-cf-rew-chip">+⭐${b.rewardXp}</span>
          </div>
          <div class="hs-mt-actions">
            ${I?`<button type="button" class="hs-cf-btn is-green" data-mt-claim-slot="${b.slotIndex}">🎁 Nhận</button>`:'<span class="hs-mt-running-pill">Đang chạy song song</span>'}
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
              <span class="hs-glance-chip is-gold">🎀 Ruy-băng hôm nay ${a}/${ut}</span>
              <span class="hs-glance-chip ${o?"is-ok":""}">📅 Tem 7 ngày ${i.calendarStamps}/7</span>
            </div>
          </div>
          <div class="hs-cf-ribbon-counter">
            <strong class="hs-cf-ribbon-val">${a}/${ut}</strong>
            <span class="hs-cf-ribbon-unit">Ruy-băng</span>
          </div>
        </div>

        <div class="hs-cf-progress-wrap">
          <div class="hs-cf-progress-bar" role="progressbar" aria-label="Tiến độ Ruy-băng Hội Chợ" aria-valuemin="0" aria-valuemax="${ut}" aria-valuenow="${Math.min(a,ut)}">
            <div class="hs-cf-progress-fill" style="width:${c}%"></div>
          </div>
          <div class="hs-cf-scale-ticks">
            <span>0</span>
            <span>100</span>
            <span>200</span>
            <span>300</span>
          </div>
        </div>

        <div class="hs-cf-milestones">${l}</div>

        <div class="hs-cf-subhead">
          <span>📦 3 Giỏ Hôm Nay</span>
          <span class="hs-cf-stamp-status ${o?"is-ok":""}" title="Giao ít nhất 1 giỏ mỗi ngày để đóng dấu lịch 7 ngày">${o?`✓ Tem ${i.calendarStamps}/7`:"📌 +1 giỏ → 1 tem"}</span>
        </div>
        <div class="hs-cf-basket-grid">${g}</div>

        <div class="hs-cf-subhead">
          <span>📅 Tem 7 Ngày (${i.calendarStamps}/7)</span>
          <span class="hs-cf-stamp-hint">🎁 Ngày 3 · 5 · 7</span>
        </div>
        <div class="hs-cf-stamp-strip" role="list" aria-label="Lịch đóng dấu 7 ngày Hội Chợ">${f}</div>
        <div class="hs-cf-stamp-chests">${h}</div>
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
          <span class="hs-cf-badge-pill ${r>0?"is-ready":""}">
            ${r>0?`🎁 ${r} sẵn sàng`:`Đã xong: ${s.completedCount}`}
          </span>
        </div>
        <div class="hs-mt-grid">${v}</div>
      </div>
    </section>
  `}function to(e,t=Date.now()){const i=e.sim.getRiverBoatForecastInfo(t),s=!!e.sim.state.sandboxMode,n=i.boatArrivedAt+i.earlyBirdWindowSec*1e3,a=i.earlyBirdActive?`
      <div class="hs-boat-early-pill is-active">
        <span>⚡ Xuất Bến Sớm (${p(i.earlyBirdBonusLabelVi)})</span>
        <strong class="hs-boat-early-cd">⏳ <span data-boat-early-end="${n}">${ie(i.earlyBirdLeftSec)}</span></strong>
      </div>
    `:`
      <div class="hs-boat-early-pill is-expired" title="Đã qua khung Xuất Bến Sớm 2 giờ — chuyến kế tiếp sẽ mở lại thưởng +30% Sickle và +1 Phân Ủ">
        <span>⏳ Hết khung 2h · Chuyến sau: +30% 🪙 +1 🌿</span>
      </div>
    `,c=i.nextCargoPreview.map(l=>{const g=s||l.haveInBarn>=l.qtyRequired;return`
        <div class="hs-boat-forecast-item ${g?"is-ok":""}">
          <img src="${l.iconSrc}" alt="${p(l.nameVi)}" class="hs-boat-forecast-img" draggable="false" />
          <div class="hs-boat-forecast-copy">
            <div class="hs-boat-forecast-name">${p(l.nameVi)} ×${l.qtyRequired}</div>
            <div class="hs-boat-forecast-stock ${g?"is-ok":"is-short"}">
              Kho: ${s?"∞":l.haveInBarn}/${l.qtyRequired}
            </div>
          </div>
          ${g?'<span class="hs-boat-forecast-ok">✓ Đủ</span>':`<button type="button" class="brass-btn hs-boat-prep-btn" data-jump-cargo-item="${p(l.farmItemId)}" title="Chuẩn bị trước ${p(l.nameVi)} cho chuyến tàu sau">→ Chuẩn bị</button>`}
        </div>
      `}).join(""),o=`
    <section class="hs-boat-forecast-card" aria-label="Dự báo hàng chuyến tàu kế tiếp">
      <div class="hs-boat-forecast-head">
        <strong class="hs-boat-forecast-title">🗺️ Dự Báo Tàu #${i.nextTrainIndex}</strong>
        <span class="hs-boat-forecast-sub" title="Chuẩn bị sẵn hàng trong Kho Đỏ để ăn trọn thưởng Xuất Bến Sớm (+30% Sickle và +1 Phân Ủ)">⚡ Gom sớm → +30% 🪙 +1 🌿</span>
      </div>
      <div class="hs-boat-forecast-grid">${c}</div>
    </section>
  `;return{earlyBirdBannerHtml:a,forecastSectionHtml:o}}function fa(e,t,i){if(e.dataset.cfFulfillBasket){const s=t.sim.fulfillCountyFairBasket(e.dataset.cfFulfillBasket);return s.ok||t.showToast(s.msg,"📦"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges(),!0}if(e.dataset.cfFindItem){const s=e.dataset.cfFindItem;return t.root.querySelector("#harvestFeastDialog")?.close(),t.root.querySelector("#workshopDialog")?.close(),t.jumpToMissingFarmItem(s),!0}if(e.dataset.cfClaimRibbon){const s=Number(e.dataset.cfClaimRibbon);if(s===100||s===200||s===300){const n=t.sim.claimCountyFairRibbonMilestone(s);n.ok||t.showToast(n.msg,"🎁"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.cfClaimStamp){const s=Number(e.dataset.cfClaimStamp);if(s===3||s===5||s===7){const n=t.sim.claimCountyFairStampMilestone(s);n.ok||t.showToast(n.msg,"🏆"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtClaimSlot!==void 0){const s=Number(e.dataset.mtClaimSlot);if(Number.isInteger(s)){const n=t.sim.claimMultitaskSlot(s);n.ok||t.showToast(n.msg,"⭐"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtTrashSlot!==void 0){const s=Number(e.dataset.mtTrashSlot);if(Number.isInteger(s)){const n=t.sim.trashMultitaskSlot(s);n.ok||t.showToast(n.msg,"🧹"),i(),t.refreshHarvestFeastBadges()}return!0}return!1}function so(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cf-fulfill-basket], [data-cf-find-item], [data-cf-claim-ribbon], [data-cf-claim-stamp], [data-mt-claim-slot], [data-mt-trash-slot]").forEach(s=>{s.addEventListener("click",()=>{s.disabled||fa(s,t,i)})})}function ao(e,t,i=Date.now()){if(t.sim.tickMultitaskBoard(i))return!0;let s=!1;return e.querySelectorAll("[data-mt-trash-end]").forEach(n=>{const a=Number(n.dataset.mtTrashEnd);if(!Number.isFinite(a))return;const c=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=ie(c),c<=0&&(s=!0)}),s}function Ys(e,t,i=Date.now()){let s=!1;return t.activeWorkshopTab==="market"?ao(e,t,i):(t.activeWorkshopTab==="cargo"&&e.querySelectorAll("[data-boat-early-end]").forEach(n=>{const a=Number(n.dataset.boatEarlyEnd);if(!Number.isFinite(a))return;const c=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=ie(c),c<=0&&(s=!0)}),s)}const Dt="/trang-trai-hang-soc/sprites/";function no(e,t=Date.now()){const i=e.sim,s=i.state,n=ws(i),a=On(i,t),c=Fn(i,t),o=yi(t),l=i.getCurrentWeather(t),g=n.trophyHarvests.filter($=>!$.locked),f=g.reduce(($,T)=>$+Ns(T.cropId,T.weightKg,T.variant,T.mutations,s.level),0),h=a.offers.map($=>{const T=ue[$.cropId],E=!s.sandboxMode&&s.level<T.unlockLevel,u=!s.sandboxMode&&(!$.inStock||$.qtyLeft<=0),k=!E&&!u&&(s.sandboxMode||s.galleons>=$.unitCost);return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${xt($.cropId)}" alt="${p(T.name)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${p(T.name)}</div>
              <div style="font-size:11px;opacity:0.82;">
                ${$.isRareMultiHarvest?"♻️ Thu nhiều vụ":"🌱 Một vụ"} · Còn <strong>${s.sandboxMode?"∞":$.qtyLeft}/${$.qtyTotal}</strong>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="brass-btn ${k?"gold-cta":""}"
            data-gg-buy-seed="${$.cropId}"
            ${E||u?"disabled":""}
            style="width:100%;padding:5px 8px;font-size:12px;"
          >
            ${E?`🔒 Mở ở Cấp ${T.unlockLevel}`:u?"Hết lô phiên này":`🪙 Mua 1 hạt (${s.sandboxMode?"0":$.unitCost.toLocaleString("vi-VN")} Sickle)`}
          </button>
        </div>
      `}).join(""),R=c.offers.map($=>{const T=Kt[$.kind],E=n.gearInventory[$.kind]??0,u=!s.sandboxMode&&s.level<T.unlockLevel,k=!s.sandboxMode&&(!$.inStock||$.qtyLeft<=0),N=!u&&!k&&(s.sandboxMode||s.galleons>=$.unitCost),A=$.kind==="sprinkler_basic"||$.kind==="sprinkler_silver"||$.kind==="sprinkler_master"||$.kind==="lightning_rod"||$.kind==="star_caller";return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${Dt}${T.iconKey}.webp" alt="${p(T.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${p(T.nameVi)}</div>
              <div style="font-size:11px;opacity:0.82;">${p(T.descVi)}</div>
              <div style="font-size:11px;font-weight:700;color:#92400e;">Túi: ×${E} · Kho phiên: ${s.sandboxMode?"∞":$.qtyLeft}/${$.qtyTotal}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button
              type="button"
              class="brass-btn ${N?"gold-cta":""}"
              data-gg-buy-gear="${$.kind}"
              ${u||k?"disabled":""}
              style="flex:1;padding:5px 8px;font-size:12px;"
            >
              ${u?`🔒 Cấp ${T.unlockLevel}`:k?"Hết":`🪙 ${s.sandboxMode?"0":$.unitCost.toLocaleString("vi-VN")}`}
            </button>
            ${A&&(E>0||s.sandboxMode)?`<button type="button" class="brass-btn" data-gg-deploy-gear="${$.kind}" style="padding:5px 8px;font-size:12px;" title="Đặt nhanh cạnh luống đất">📍 Đặt ruộng</button>`:""}
          </div>
        </div>
      `}).join(""),r=n.placedGear.length===0?'<div style="font-size:12px;opacity:0.78;">Chưa đặt Vòi Phun / Cột Thu Sét / Đèn Sao Băng nào trên vườn. Mua ở Sạp Dụng Cụ rồi bấm "Đặt ruộng"!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${n.placedGear.map($=>{const T=Kt[$.kind],E=$.expiresAt>0?pe(Math.max(0,Math.ceil(($.expiresAt-t)/1e3))):`${$.chargesLeft} lần`;return`<span class="hs-glance-chip is-ok">${p(T.nameVi)} (${$.gx},${$.gy}) · ${E}</span>`}).join("")}
        </div>`,v=n.trophyHarvests.length===0?`<div class="quest-card-mini" style="font-size:12px;opacity:0.84;">
          Tủ Quý đang trống. Khi thu hoạch cây có <strong>Đột Biến thời tiết</strong>, <strong>Biến Thể (Bạc/Hoàng Kim/Cầu Vồng)</strong> hoặc <strong>Quả Ngoại Cỡ</strong>, nông sản sẽ tự cân ký (kg) và trưng bày tại đây!
        </div>`:`<div class="grid-2col">
          ${n.trophyHarvests.map($=>{const T=ue[$.cropId],E=Vn($.variant,$.mutations),u=Ns($.cropId,$.weightKg,$.variant,$.mutations,s.level),k=ca[$.variant],N=$.mutations.map(A=>`<span class="hs-glance-chip" style="border-color:${ls[A].color};">${p(ls[A].labelVi)}</span>`).join("");return`
                <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                  <div style="display:flex;align-items:flex-start;gap:8px;">
                    <img src="${xt($.cropId)}" alt="${p(T.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                        <span class="hs-card-title" style="font-size:13px;">${p(T.name)}</span>
                        <span style="font-size:11px;font-weight:700;color:#b45309;">${$.weightKg.toFixed(2)} kg</span>
                      </div>
                      <div class="hs-glance-strip" style="margin-top:4px;">
                        <span class="hs-glance-chip is-gold">${p(Gn($.sizeRank))}</span>
                        ${$.variant!=="normal"?`<span class="hs-glance-chip is-gold">${p(k.labelVi)} ×${k.mult}</span>`:""}
                        <span class="hs-glance-chip">Hệ số ×${E}</span>
                        ${N}
                      </div>
                    </div>
                  </div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    <button type="button" class="brass-btn" data-gg-lock-trophy="${p($.id)}" style="padding:4px 8px;font-size:11px;" title="Khóa chống bán nhầm">
                      ${$.locked?"🔒 Đã khóa":"🔓 Khóa"}
                    </button>
                    <button type="button" class="brass-btn" data-gg-seedmaker-trophy="${p($.id)}" data-gg-seedmaker-crop="${$.cropId}" ${$.locked?"disabled":""} style="padding:4px 8px;font-size:11px;" title="Ép thành 3 hạt mang Gen Tinh Tuyển">
                      🌱 Ép 3 hạt
                    </button>
                    <button type="button" class="brass-btn" data-gg-contest-trophy="${p($.id)}" style="padding:4px 8px;font-size:11px;" title="Đem trái này dự Hội Thi Mùa Vụ">
                      🏆 Dự thi
                    </button>
                    <button type="button" class="brass-btn gold-cta" data-gg-sell-trophy="${p($.id)}" ${$.locked?"disabled":""} style="flex:1;padding:4px 8px;font-size:12px;">
                      🪙 Bán +${u.toLocaleString("vi-VN")}
                    </button>
                  </div>
                </div>
              `}).join("")}
        </div>`,b=zn.filter($=>(n.gearInventory[$]??0)>0),L=b.length>0?b.map($=>`${Kt[$].nameVi} ×${n.gearInventory[$]}`).join(" · "):"Chưa có dụng cụ dự trữ",I=Object.values(n.cropMaxWeightKg).reduce(($,T)=>Math.max($,Number(T)||0),0);return`
    <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="hs-card-title">✨ Quầy Cân Đột Biến &amp; Sạp Hạt 5 Phút (Grow a Garden)</div>
        <div style="font-size:12px;opacity:0.84;">
          Thời tiết: <strong>${p(l.labelVi)}</strong> ·
          ${o.active?`<strong style="color:#7c3aed;">☄️ Mưa Sao Băng đang rơi (${ie(o.remainingSec)})!</strong>`:`Đổi kho Sạp Hạt &amp; Dụng Cụ sau <strong>${ie(a.remainingSec)}</strong>`}
        </div>
      </div>
      <div class="hs-glance-strip">
        <span class="hs-glance-chip is-gold">⚖️ Kỷ lục: ${I.toFixed(2)} kg</span>
        <span class="hs-glance-chip">✨ Đột biến: ${n.totalMutationsHarvested}</span>
        <span class="hs-glance-chip">🏆 Ngoại cỡ: ${n.totalGiantHarvests}</span>
      </div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🏆 Tủ Nông Sản Quý &amp; Quầy Cân (${n.trophyHarvests.length}/${Un})</div>
        <button
          type="button"
          class="brass-btn ${g.length>0?"gold-cta":""}"
          data-gg-sell-all="1"
          ${g.length===0?"disabled":""}
          style="padding:5px 10px;font-size:12px;"
        >
          🪙 Bán tất cả chưa khóa (${g.length} món · +${f.toLocaleString("vi-VN")} Sickle)
        </button>
      </div>
      ${v}
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🌱 Sạp Hạt Xoay Vòng 5 Phút (gồm Cây Thu Nhiều Vụ)</div>
        <span class="hs-glance-chip">⏱️ Làm mới sau ${ie(a.remainingSec)}</span>
      </div>
      <div class="grid-2col">${h}</div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">⚡ Tiệm Dụng Cụ &amp; Vòi Phun (${n.placedGear.length}/${jn} đang đặt)</div>
        <span style="font-size:11px;opacity:0.82;">${p(L)}</span>
      </div>
      <div class="grid-2col" style="margin-bottom:8px;">${R}</div>
      ${r}
    </div>
  `}function io(e,t=Date.now()){const i=e.sim,s=i.state,n=da(i),a=ws(i),c=Wn(i,t),o=pa(n),l=Math.max(0,Math.min(100,Math.round(c.current/Math.max(1,o)*100))),g=Math.max(0,Math.ceil((Kn-(t-n.lastHotSpringAt))/1e3)),f=s.sandboxMode||g<=0,h=s.sandboxMode||s.unlockedZones.includes("ho_sen_ngoc")||s.level>=12,R=_s.map(d=>{const S=Qt[d],m=n.ores[d]??0;return`
      <span class="hs-glance-chip ${m>0?"is-gold":""}">
        <img src="${Dt}ui_icon_mineral_ore.webp" alt="${p(S.nameVi)}" style="width:16px;height:16px;vertical-align:middle;" />
        ${p(S.nameVi)}: <strong>×${m}</strong>
      </span>
    `}).join(""),r=Object.keys(Os).filter(d=>s.sandboxMode||i.getFarmItemCount(d)>0).slice(0,4),v=r.length>0?r.map(d=>{const S=Ve[d],m=Os[d]??20,C=i.getFarmItemCount(d);return`
              <button type="button" class="brass-btn" data-hm-eat-dish="${d}" style="padding:4px 8px;font-size:12px;">
                🥧 ${p(S.name)} (+${m}⚡ · ×${s.sandboxMode?"∞":C})
              </button>
            `}).join(""):'<span style="font-size:11px;opacity:0.78;">Nấu đặc sản ở Lò Bánh / Quán Biển để ăn hồi Thể Lực Hầm Mỏ!</span>',b=Object.keys(Fs).map(d=>{const S=n.powerBerries.includes(d),m=Fs[d];return`
        <span class="hs-glance-chip ${S?"is-ok":""}" title="${p(m.hintVi)}">
          <img src="${Dt}ui_icon_power_berry.webp" alt="${p(m.nameVi)}" style="width:15px;height:15px;vertical-align:middle;opacity:${S?"1":"0.35"};" />
          ${S?"✓ ":""}${p(m.nameVi)}
        </span>
      `}).join(""),L=Qn.map(d=>{const S=Xn[d],m=n.toolTiers[d],C=vi(m),B=hi(m),P=!!C&&(s.sandboxMode||s.galleons>=(C?.sickleCost??0)&&(!C?.oreId||(n.ores[C.oreId]??0)>=C.oreQty));return`
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <img src="${Dt}${qi(d,m)}.webp" alt="${p(S.nameVi)}" style="width:40px;height:40px;object-fit:contain;" />
          <div style="flex:1;min-width:0;">
            <div class="hs-card-title" style="font-size:13px;">${p(S.nameVi)}</div>
            <div style="font-size:12px;font-weight:700;color:#b45309;">${p(Yn[m])} ${d!=="fishing_rod"?`· Vùng ${B.labelVi}`:""}</div>
            <div style="font-size:11px;opacity:0.82;">${p(S.benefitSummaryVi)}</div>
          </div>
        </div>
        ${C?`<button type="button" class="brass-btn ${P?"gold-cta":""}" data-hm-upgrade-tool="${d}" style="width:100%;padding:5px 8px;font-size:12px;">
                🔨 ${p(C.labelVi)} (${s.sandboxMode?"0":C.sickleCost.toLocaleString("vi-VN")} Sickle${C.oreId?` + ${C.oreQty} ${p(Qt[C.oreId].nameVi)}`:""})
              </button>`:'<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;">✓ Đạt cấp Thần Khí Tối Thượng!</div>'}
      </div>
    `}).join(""),I=Object.keys(ue).filter(d=>s.sandboxMode||i.getFarmItemCount(d)>0).slice(0,4),$=I[0]??"ottery_wheat",T=ue[$],E=n.shippingBin.length===0?'<div style="font-size:12px;opacity:0.78;">Thùng Xuất Hàng đang trống. Bỏ nông sản hoặc quặng vào để chốt sổ cuối ngày (+15% giá bán Sickle)!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          ${n.shippingBin.map(d=>`<span class="hs-glance-chip is-gold">${p(d.labelVi)} ×${d.qty} (${(d.qty*d.unitSickle).toLocaleString("vi-VN")} Sickle)</span>`).join("")}
        </div>`,u=[];for(const d of I.slice(0,3))u.push({id:d,label:ue[d].name,qty:i.getFarmItemCount(d)});for(const d of _s){const S=n.ores[d]??0;if((S>0||s.sandboxMode)&&(u.push({id:d,label:Qt[d].nameVi,qty:S}),u.length>=5))break}const k=Zn(i),N=a.trophyHarvests[0]??null,A=ga.slice(0,6).map(d=>{const S=d.id,m=Jn(i,S),C=ei(i,S),B=ti[S],P=[3,6,10].find(V=>!n.claimedHeartEvents.includes(`${S}:${V}`)),U=!!(P&&(s.sandboxMode||m>=P));return`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <div>
            <div class="hs-card-title" style="font-size:13px;">
              ${p(d.nameVi)} ${C?'<span class="hs-glance-chip is-gold">🎁 Sinh nhật ×3!</span>':""}
            </div>
            <div style="font-size:11px;opacity:0.84;">
              ❤ ${m}/10 Tim ${B?`· ${p(B.heartPerkVi)}`:""}
            </div>
          </div>
          ${P?`<button type="button" class="brass-btn ${U?"gold-cta":""}" data-hm-heart-event="${S}:${P}" ${U?"":"disabled"} style="padding:4px 8px;font-size:11px;">
                  ❤ Mở Sự Kiện ${P} Tim
                </button>`:'<span class="hs-glance-chip is-ok">✓ Đủ 10 Tim</span>'}
        </div>
      `}).join("");return`
    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
        <div class="hs-card-title">⛏ Hầm Mỏ 2 Tầng &amp; Thể Lực Hầm Mỏ (Harvest Moon)</div>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip is-gold">⚡ Thể lực: ${c.current}/${o}</span>
          <span class="hs-glance-chip">⛏ Đã đào: ${n.totalOresMined} quặng</span>
        </div>
      </div>
      <div class="quest-bar" style="height:9px;margin-bottom:8px;">
        <div class="quest-bar-fill" style="width:${l}%;"></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" class="brass-btn gold-cta" data-hm-mine="spring_mine" style="flex:1;padding:6px 10px;font-size:12px;">
          ⛏ Đào Mỏ Mùa Xuân · Tầng ${n.springMineFloor} (−${Vs}⚡)
        </button>
        <button type="button" class="brass-btn ${h?"gold-cta":""}" data-hm-mine="lake_abyss_mine" ${h?"":"disabled"} style="flex:1;padding:6px 10px;font-size:12px;">
          ${h?`❄️ Đào Mỏ Hồ Băng · Tầng ${n.lakeMineFloor} (−${Vs}⚡)`:"🔒 Mỏ Hồ Băng (Mở Hồ Sen Cấp 12)"}
        </button>
        <button type="button" class="brass-btn ${f?"gold-cta":""}" data-hm-hotspring="1" ${f?"":"disabled"} style="padding:6px 10px;font-size:12px;">
          💧 ${f?"Ngâm Suối Nước Nóng (+50%⚡)":`Suối chờ ${pe(g)}`}
        </button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${R}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${v}</div>
      <div style="font-size:11px;font-weight:700;margin-bottom:4px;">🍓 Quả Sức Mạnh (${n.powerBerries.length}/5 · mỗi quả +20 Thể Lực tối đa):</div>
      <div class="hs-glance-strip">${b}</div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:8px;">🔨 Lò Rèn Nông Cụ 6 Bậc (Gỗ → Đồng → Bạc → Hoàng Kim → Mithril → Cổ Vật → Thần Khí)</div>
      <div class="grid-2col">${L}</div>
    </div>

    <div class="grid-2col">
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">📦 Thùng Xuất Hàng Harvest Moon (+15% Sickle)</div>
          <div style="font-size:11px;opacity:0.82;margin-bottom:6px;">
            Tổng đã xuất: <strong>${n.totalShippedItems} món</strong> · <strong>${n.totalShippedSickle.toLocaleString("vi-VN")} Sickle</strong>
            ${n.lastShippingSummary?` · Lần gần nhất: +${n.lastShippingSummary.totalSickle.toLocaleString("vi-VN")} Sickle`:""}
          </div>
          ${E}
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
            ${u.map(d=>`<button type="button" class="brass-btn" data-hm-ship-add="${d.id}" style="padding:4px 8px;font-size:11px;">+1 ${p(d.label)} (×${s.sandboxMode?"∞":d.qty})</button>`).join("")}
          </div>
        </div>
        <button type="button" class="owl-green-send-btn" data-hm-ship-settle="1" ${n.shippingBin.length===0?"disabled":""} style="width:100%;padding:7px 10px;font-size:12px;">
          🪙 Chốt Sổ Xuất Hàng (${n.shippingBin.reduce((d,S)=>d+S.qty*S.unitSickle,0).toLocaleString("vi-VN")} Sickle)
        </button>
      </div>

      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">🪷 Hồ Tiên Sen Ngọc &amp; 🌱 Máy Ép Hạt</div>
          <div style="font-size:12px;opacity:0.84;margin:4px 0;">
            Lễ vật dâng Hồ Tiên: <strong>${n.goddessOfferingsCount}/10</strong> (đủ 10 nhận Quả Sức Mạnh Hồ Tiên!)
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="brass-btn gold-cta" data-hm-goddess-offer="${$}" style="flex:1;padding:5px 8px;font-size:12px;">
              🪷 Dâng 1 ${p(T.name)}
            </button>
            <button type="button" class="brass-btn" data-hm-seedmaker-crop="${$}" style="flex:1;padding:5px 8px;font-size:12px;">
              🌱 Ép 1 ${p(T.name)} → +2 hạt
            </button>
          </div>
          <div class="hs-card-title" style="font-size:13px;">🏆 ${p(k.festival.titleVi)}</div>
          <div style="font-size:11px;opacity:0.84;margin:3px 0;">
            ${p(k.seasonNameVi)} · Ngày ${k.dayInSeason}/15 · Đã đoạt giải: <strong>${n.contestWinsCount}</strong> lần
          </div>
          ${n.lastContestResult?`<div style="font-size:11px;font-weight:700;color:#15803d;">Kết quả gần nhất: ${p(n.lastContestResult.entryLabelVi)} (${n.lastContestResult.score}/100)</div>`:""}
        </div>
        <button
          type="button"
          class="brass-btn gold-cta"
          data-hm-enter-contest="${N?`trophy:${N.id}`:`crop:${$}`}"
          style="width:100%;padding:6px 10px;font-size:12px;"
        >
          🏆 Dự Thi Bằng ${N?p(ue[N.cropId].name)+` (${N.weightKg.toFixed(1)}kg)`:p(T.name)}
        </button>
      </div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:6px;">❤ Dân Làng 10 Tim &amp; Sinh Nhật Bốn Mùa (Tặng quà ngày sinh nhật ×3 Tim!)</div>
      <div class="grid-2col">${A}</div>
    </div>
  `}function oo(e,t,i){const s=t.sim;if(e.dataset.ggBuySeed){const n=si(s,e.dataset.ggBuySeed);return t.showToast(n.msg,n.ok?"🌱":"🪙"),i(),t.refreshHeader(),!0}if(e.dataset.ggBuyGear){const n=ai(s,e.dataset.ggBuyGear);return t.showToast(n.msg,n.ok?"⚡":"🪙"),i(),t.refreshHeader(),!0}if(e.dataset.ggDeployGear){const n=e.dataset.ggDeployGear;if(n==="sprinkler_basic"||n==="sprinkler_silver"||n==="sprinkler_master"||n==="lightning_rod"||n==="star_caller"){const a=ni(s,n);t.showToast(a.msg,a.ok?"📍":"⚠️"),i()}return!0}if(e.dataset.ggLockTrophy){const n=ii(s,e.dataset.ggLockTrophy);return t.showToast(n.msg,n.locked?"🔒":"🔓"),i(),!0}if(e.dataset.ggSellTrophy){const n=oi(s,e.dataset.ggSellTrophy);return t.showToast(n.msg,n.ok?"🪙":"🔒"),i(),t.refreshHeader(),!0}if(e.dataset.ggSellAll){const n=li(s);return t.showToast(n.msg,n.ok?"🪙":"🔒"),i(),t.refreshHeader(),!0}if(e.dataset.ggSeedmakerTrophy&&e.dataset.ggSeedmakerCrop){const n=Gs(s,e.dataset.ggSeedmakerCrop,e.dataset.ggSeedmakerTrophy);return t.showToast(n.msg,n.ok?"🌱":"⚠️"),i(),!0}if(e.dataset.ggContestTrophy){const n=Xt(s,{trophyId:e.dataset.ggContestTrophy});return t.showToast(n.msg,n.ok?"🏆":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmMine){const n=ri(s,e.dataset.hmMine);return t.showToast(n.msg,n.ok?"⛏":"⚡"),i(),t.refreshHeader(),!0}if(e.dataset.hmHotspring){const n=ci(s);return t.showToast(n.msg,n.ok?"💧":"⏱️"),i(),!0}if(e.dataset.hmEatDish){const n=di(s,e.dataset.hmEatDish);return t.showToast(n.msg,n.ok?"🥧":"⚠️"),i(),!0}if(e.dataset.hmUpgradeTool){const n=pi(s,e.dataset.hmUpgradeTool);return t.showToast(n.msg,n.ok?"🔨":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmShipAdd){const n=gi(s,e.dataset.hmShipAdd,1);return t.showToast(n.msg,n.ok?"📦":"⚠️"),i(),!0}if(e.dataset.hmShipSettle){const n=mi(s);return t.showToast(n.msg,n.ok?"🪙":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmGoddessOffer){const n=bi(s,e.dataset.hmGoddessOffer);return t.showToast(n.msg,n.ok?"🪷":"⚠️"),i(),!0}if(e.dataset.hmSeedmakerCrop){const n=Gs(s,e.dataset.hmSeedmakerCrop);return t.showToast(n.msg,n.ok?"🌱":"⚠️"),i(),!0}if(e.dataset.hmEnterContest){const n=e.dataset.hmEnterContest,a=n.startsWith("trophy:")?Xt(s,{trophyId:n.slice(7)}):Xt(s,{cropId:n.slice(5)});return t.showToast(a.msg,a.ok?"🏆":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmHeartEvent){const[n,a]=e.dataset.hmHeartEvent.split(":"),c=Number(a),o=ui(s,n,c);return t.showToast(o.msg,o.ok?"❤":"⚠️"),i(),t.refreshHeader(),!0}return!1}function ps(e,t){t&&(e.activeWorkshopTab=t),ae(e);const i=e.root.querySelector("#workshopDialog");i.open||i.showModal()}function lo(e,t,i){e.collapseBuildDock(),$t(e),re(e),e.inspectSelection=null,e.pendingSowPlotUid=i??null,e.seedTrayOpen=!0,t&&(e.activeSeedCropId=t),e.refreshAll()}function ct(e){e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null}function nl(e){e.seedTrayOpen?(ct(e),e.refreshAll()):lo(e,e.activeSeedCropId??void 0)}function ro(e,t,i){e.collapseBuildDock(),ct(e),re(e),e.inspectSelection=null,e.pendingStockPastureUid=i??null,e.pastureTrayOpen=!0,t&&(e.activePastureAnimalId=t),e.refreshAll()}function $t(e){e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null}function il(e){e.pastureTrayOpen?($t(e),e.refreshAll()):ro(e,e.activePastureAnimalId??void 0)}function co(e){const t=e.root.querySelector("#seedBrushTray"),i=e.root.querySelector("#btnOpenSeedSilo");if(i){const u=e.seedTrayOpen||!!e.activeSeedCropId;i.dataset.active=String(u),i.setAttribute("aria-pressed",String(u))}if(!t)return;if(e.photoModeActive||!e.seedTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(u=>J(u.itemId)?.isFarmlandPlot&&!u.cropId&&Date.now()>=u.constructEndsAt).length,n=e.sim.state.buildings.filter(u=>J(u.itemId)?.isFarmlandPlot).length,a=e.activeSeedCropId?ue[e.activeSeedCropId]:null,o=Object.values(ue).sort((u,k)=>u.unlockLevel-k.unlockLevel||u.growSec-k.growSec).filter(u=>e.seedFilterMode==="flowers"?!!u.isFlowerCrop:e.seedFilterMode==="crops"?!u.isFlowerCrop:!0),l=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(u=>`
          <button
            type="button"
            class="seed-filter-pill ${e.seedFilterMode===u.id?"active":""}"
            data-seed-filter="${u.id}"
            aria-pressed="${e.seedFilterMode===u.id}"
          >${u.label}</button>
        `).join(""),g=o.map(u=>{const k=!e.sim.state.sandboxMode&&e.sim.state.level<u.unlockLevel,N=e.activeSeedCropId===u.id,A=e.sim.getPlantableSeedCount(u.id),d=e.sim.state.cropMastery?.[u.id]??0,S=Et(0,!1,d,u.growSec).growSec,m=pe(S);return`
          <div class="seed-card-slot ${k?"locked":""} ${N?"selected":""} ${!k&&A<=0?"out-of-seeds":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${k?"locked":""} ${N?"selected":""} ${!k&&A<=0?"out-of-seeds":""}"
              data-seed-brush="${u.id}"
              aria-pressed="${N}"
              ${k?"disabled":""}
            >
              <span class="seed-card-seed-badge ${k?"is-locked":A>0?"has-seed":"no-seed"}">
                ${k?`Cấp ${u.unlockLevel}`:`×${A}`}
              </span>
              <img src="${xt(u.id)}" alt="${p(u.name)}" class="seed-card-img" />
              <span class="seed-card-name">${p(u.name)}</span>
              <span class="seed-card-meta">${m}${u.multiHarvest?" · ♻️":""}</span>
            </button>
            ${k?"":`<button type="button" class="seed-card-add-btn" data-acquire-seed="${u.id}" aria-label="Mua 1 hạt ${p(u.name)} (${u.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${p(u.name)} (${u.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":u.seedCost.toLocaleString("vi-VN")}</button>`}
          </div>
        `}).join(""),f=t.querySelector(".seed-tray-scroll")?.scrollLeft??0;t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?`${p(a.name)} · ×${e.sim.getPlantableSeedCount(a.id)}`:"Hạt Giống & Hoa"}</span>
            <span class="seed-tray-sub">Trống ${s}/${n}</span>
          </div>
          <button id="btnSeedTrayOpenGardenShop" type="button" class="brass-btn" title="Sạp Hạt 5 Phút, Vòi Phun & Quầy Cân Đột Biến">
            ✨ Sạp 5p
          </button>
          <button id="btnSeedTrayOpenQuiz" type="button" class="brass-btn sq-tray-quiz-cta" title="Đố nhận hạt 0 Sickle">
            Đố nhận hạt
          </button>
          <button id="btnCloseSeedTray" type="button" class="brass-btn hs-tray-close" aria-label="Đóng túi hạt giống">✕</button>
        </div>
        <div class="hs-tray-toolbar">
          <div class="seed-filter-bar" role="group" aria-label="Bộ lọc nhóm hạt giống">${l}</div>
          <div class="seed-tray-actions">
            ${e.pendingSowPlotUid&&e.sim.state.buildings.some(u=>u.uid===e.pendingSowPlotUid&&!u.isIndestructible)?'<button id="btnSeedTrayMovePlot" type="button" class="brass-btn" title="Nhấc dời thửa đất này">Dời ô</button>':""}
            <button id="btnSeedTrayPlantAll" type="button" class="brass-btn" title="Gieo hạt giống đã chọn vào tất cả ô đất trống">Gieo tất cả</button>
            ${e.sim.ensureFarmBarn().lastPlantedCropId?'<button id="btnSeedTrayReplantLast" type="button" class="brass-btn" title="Gieo lại hạt giống vụ trước trên các ô đất trống">🌱 Gieo lại</button>':""}
            <button id="btnSeedTrayWaterAll" type="button" class="brass-btn" title="Tưới tất cả luống đang lớn chưa được tưới">Tưới tất cả</button>
            <button id="btnSeedTrayHarvestAll" type="button" class="brass-btn gold-cta" title="Gặt tất cả luống đã chín vàng">Gặt tất cả</button>
            <button id="btnSeedTrayBuyPlot" type="button" class="brass-btn" title="Đặt Thửa Đất (${(J("farmland_plot")?.cost??3e3).toLocaleString("vi-VN")} Sickle)">
              + Đất 🪙${(J("farmland_plot")?.cost??3e3).toLocaleString("vi-VN")}
            </button>
            <button id="btnSeedTrayBuyFlowerGarden" type="button" class="brass-btn" title="Đặt Vườn Hoa (${(J("burrow_flower_garden")?.cost??5500).toLocaleString("vi-VN")} Sickle)">
              + Vườn 🪙${(J("burrow_flower_garden")?.cost??5500).toLocaleString("vi-VN")}
            </button>
          </div>
        </div>
      </div>
      <div class="seed-tray-scroll">${g}</div>
    `;const h=t.querySelector(".seed-tray-scroll");h&&f>0&&(h.scrollLeft=f);const R=Date.now(),r=e.sim.state.buildings.filter(u=>J(u.itemId)?.isFarmlandPlot),v=r.map(u=>u.uid),b=r.filter(u=>u.cropId&&u.cropReadyAt&&R>=u.cropReadyAt),L=r.filter(u=>u.cropId&&u.cropReadyAt&&R<u.cropReadyAt&&!u.cropWateredBoost),I=r.filter(u=>!u.cropId&&Date.now()>=u.constructEndsAt),$=t.querySelector("#btnSeedTrayPlantAll"),T=t.querySelector("#btnSeedTrayWaterAll"),E=t.querySelector("#btnSeedTrayHarvestAll");if($){const u=I.length;$.disabled=u===0,$.textContent=`Gieo tất cả${u?` (${u})`:""}`,$.addEventListener("click",()=>{const k=e.activeSeedCropId;if(!k){e.showToast("🌱 Chọn một hạt giống trước để Gieo Tất Cả!","🪄");return}const N=e.sim.batchPlantCropPlots(I.map(A=>A.uid),k);e.showToast(N.msg,N.ok?"🌱":"🪄"),e.activeSeedCropId=null,e.refreshAll()})}if(T){const u=L.length;T.disabled=u===0,T.textContent=`Tưới tất cả${u?` (${u})`:""}`,T.addEventListener("click",()=>{const k=e.sim.batchWaterCropPlots(v);e.showToast(k.msg,k.ok?"💧":"🌱"),e.refreshAll()})}if(E){const u=b.length;E.disabled=u===0,E.textContent=`Gặt tất cả${u?` (${u})`:""}`,E.addEventListener("click",()=>{const k=e.sim.batchHarvestCropPlots(v);e.showToast(k.msg,k.ok?"🌾":"🌱"),e.refreshAll()})}t.querySelector("#btnSeedTrayReplantLast")?.addEventListener("click",()=>{const u=e.sim.batchReplantLastCrops();e.showToast(u.msg,u.ok?"🌱":"🪙"),e.refreshAll()}),t.querySelectorAll("[data-seed-filter]").forEach(u=>{u.addEventListener("click",k=>{k.stopPropagation();const N=u.dataset.seedFilter;(N==="all"||N==="flowers"||N==="crops")&&(e.seedFilterMode=N,co(e))})}),t.querySelectorAll("[data-acquire-seed]").forEach(u=>{u.addEventListener("click",k=>{k.stopPropagation();const N=u.dataset.acquireSeed,A=e.sim.buyCropSeedWithGold(N,1);e.showToast(A.msg,A.ok?"🌱":"🪙"),A.ok&&(e.activeSeedCropId=N,e.refreshAll())})}),t.querySelector("#btnSeedTrayOpenQuiz")?.addEventListener("click",()=>{const u=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null),k=e.activeSeedCropId??"ottery_wheat";e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(k,u)}),t.querySelectorAll("[data-seed-brush]").forEach(u=>{u.addEventListener("click",()=>{const k=u.dataset.seedBrush,N=ue[k],A=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(!e.sim.state.sandboxMode&&e.sim.getPlantableSeedCount(k)<=0){e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(k,A);return}if(e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,A){const d=e.sim.state.buildings.find(S=>S.uid===A);if(d&&J(d.itemId)?.isFarmlandPlot&&!d.cropId){const S=e.sim.plantCropOnPlot(d.uid,k);if(S.needSeedAcquire){e.activeSeedCropId=null,e.refreshAll(),e.openSeedQuizDialog(k,d.uid);return}const m=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(k)>0;e.activeSeedCropId=S.ok&&m?k:null,e.showToast(S.msg,S.ok?"🌱":"🪙"),e.refreshAll();return}}e.activeSeedCropId=k,e.refreshAll(),e.showToast(`${N.name} · ${e.sim.getPlantableSeedCount(k)} giống (gieo 1 thu 2)`,N.emoji)})}),t.querySelector("#btnSeedTrayMovePlot")?.addEventListener("click",()=>{const u=e.pendingSowPlotUid,k=u?e.sim.state.buildings.find(A=>A.uid===u):void 0;if(!k||k.isIndestructible)return;const N=J(k.itemId);ct(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=k.uid,e.rotation=k.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${N?.name??"Thửa đất"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnSeedTrayBuyPlot")?.addEventListener("click",()=>{const u=J("farmland_plot");u&&(ct(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=u,e.refreshAll(),e.showToast(`Thửa đất · ${u.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌱"))}),t.querySelector("#btnSeedTrayBuyFlowerGarden")?.addEventListener("click",()=>{const u=J("burrow_flower_garden");u&&(ct(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=u,e.refreshAll(),e.showToast(`Vườn hoa · ${u.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌸"))}),t.querySelector("#btnSeedTrayOpenGardenShop")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),ps(e,"garden")}),t.querySelector("#btnSeedTrayOpenBarn")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),ps(e,"barn")}),t.querySelector("#btnCloseSeedTray")?.addEventListener("click",()=>{const u=e.activeSeedCropId;if(u&&(e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(u)>0)){const k=e.pendingSowPlotUid;if(e.seedTrayOpen=!1,e.pendingSowPlotUid=null,k){const N=e.sim.state.buildings.find(A=>A.uid===k);if(N&&J(N.itemId)?.isFarmlandPlot&&!N.cropId){const A=e.sim.plantCropOnPlot(N.uid,u),d=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(u)>0;e.activeSeedCropId=A.ok&&d?u:null,e.showToast(A.msg,A.ok?"🌱":"🪙")}}e.refreshAll();return}ct(e),e.refreshAll()})}function ol(e){const t=e.root.querySelector("#pastureBrushTray"),i=e.root.querySelector("#btnOpenPastureTray");if(i){const r=e.pastureTrayOpen||!!e.activePastureAnimalId;i.dataset.active=String(r),i.setAttribute("aria-pressed",String(r))}if(!t)return;if(e.photoModeActive||!e.pastureTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot&&!r.pastureAnimalId&&Date.now()>=r.constructEndsAt).length,n=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot).length,a=e.activePastureAnimalId?Ne[e.activePastureAnimalId]:null,c=Object.values(Ne).map(r=>{const v=!e.sim.state.sandboxMode&&e.sim.state.level<r.unlockLevel,b=e.activePastureAnimalId===r.id;return`
          <div class="seed-card-slot pasture-card-slot ${v?"locked":""} ${b?"selected":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${v?"locked":""} ${b?"selected":""}"
              data-pasture-brush="${r.id}"
              aria-pressed="${b}"
              ${v?"disabled":""}
            >
              <span class="seed-card-seed-badge ${v?"is-locked":"has-seed"}">
                ${v?`Cấp ${r.unlockLevel}`:`🪙${r.cost.toLocaleString("vi-VN")}`}
              </span>
              <img src="/trang-trai-hang-soc/sprites/${r.spritePair[0]}.webp" alt="${p(r.name)}" class="seed-card-img pasture-card-img" />
              <span class="seed-card-name">${p(r.name)}</span>
              <span class="seed-card-meta">${pe(r.cycleSec)} · +🪙${r.sellValue}</span>
            </button>
          </div>
        `}).join("");t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?p(a.name):"Chăn Thả"}</span>
            <span class="seed-tray-sub">Trống ${s}/${n}</span>
          </div>
          <button id="btnPastureTrayBuyPlot" type="button" class="brass-btn" title="Đặt Đồng Cỏ (${(J("burrow_animal_pasture")?.cost??4500).toLocaleString("vi-VN")} Sickle)">
            + Đồng cỏ 🪙${(J("burrow_animal_pasture")?.cost??4500).toLocaleString("vi-VN")}
          </button>
          <button id="btnClosePastureTray" type="button" class="brass-btn hs-tray-close" aria-label="Đóng khay chọn thú chăn thả">✕</button>
        </div>
        <div class="hs-tray-toolbar">
          <div class="seed-tray-actions">
            ${e.pendingStockPastureUid&&e.sim.state.buildings.some(r=>r.uid===e.pendingStockPastureUid&&!r.isIndestructible)?'<button id="btnPastureTrayMovePlot" type="button" class="brass-btn" title="Nhấc dời ô đồng cỏ này">Dời ô</button>':""}
            <button id="btnPastureFeedAll" type="button" class="brass-btn" title="Cho tất cả đàn thú đang lớn ăn">Cho ăn tất cả</button>
            <button id="btnPastureCollectAll" type="button" class="brass-btn gold-cta" title="Thu hoạch tất cả sản vật đã sẵn sàng">Thu hoạch tất cả</button>
          </div>
        </div>
      </div>
      <div class="seed-tray-scroll pasture-tray-scroll">${c}</div>
    `;const o=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot).map(r=>r.uid),l=t.querySelector("#btnPastureFeedAll"),g=t.querySelector("#btnPastureCollectAll"),f=Date.now(),h=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot&&r.pastureAnimalId&&r.pastureReadyAt&&f<r.pastureReadyAt&&!r.pastureFedBoost).length,R=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot&&r.pastureAnimalId&&r.pastureReadyAt&&f>=r.pastureReadyAt).length;l&&(l.disabled=h===0,l.textContent=`Cho ăn tất cả${h?` (${h})`:""}`,l.addEventListener("click",()=>{const r=e.sim.batchFeedAnimalPastures(o);e.showToast(r.msg,r.ok?"🌾":"✨"),e.refreshAll()})),g&&(g.disabled=R===0,g.textContent=`Thu hoạch tất cả${R?` (${R})`:""}`,g.addEventListener("click",()=>{const r=e.sim.batchHarvestAnimalPastures(o);e.showToast(r.msg,r.ok?"🐾":"✨"),e.refreshAll()})),t.querySelectorAll("[data-pasture-brush]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.pastureBrush,b=Ne[v];if(!b)return;const L=e.pendingStockPastureUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(e.pendingStockPastureUid=null,e.pastureTrayOpen=!1,e.inspectSelection=null,L){const I=e.sim.state.buildings.find($=>$.uid===L);if(I&&J(I.itemId)?.isAnimalPasturePlot&&!I.pastureAnimalId){const $=e.sim.stockAnimalOnPasture(I.uid,v);e.activePastureAnimalId=null,e.showToast($.msg,$.ok?b.emoji:"🪙"),e.refreshAll();return}}e.activePastureAnimalId=v,e.refreshAll(),e.showToast(`${b.name} · ${b.cost.toLocaleString("vi-VN")} Sickle/ô`,b.emoji)})}),t.querySelector("#btnPastureTrayMovePlot")?.addEventListener("click",()=>{const r=e.pendingStockPastureUid,v=r?e.sim.state.buildings.find(L=>L.uid===r):void 0;if(!v||v.isIndestructible)return;const b=J(v.itemId);$t(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=v.uid,e.rotation=v.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${b?.name??"Đồng cỏ"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnPastureTrayBuyPlot")?.addEventListener("click",()=>{const r=J("burrow_animal_pasture");r&&($t(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=r,e.refreshAll(),e.showToast(`Đồng cỏ · ${r.cost.toLocaleString("vi-VN")} Sickle/ô`,"🐾"))}),t.querySelector("#btnPastureTrayOpenBarn")?.addEventListener("click",()=>{e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.refreshAll(),ps(e,"barn")}),t.querySelector("#btnClosePastureTray")?.addEventListener("click",()=>{$t(e),e.refreshAll()})}function ll(e){const t=e.root.querySelector("#workshopDialogContent");if(!t)return;const i=e.sim.state,s=Date.now();if((i.supply.activeBrew?.goodId??null)!==e.lastWsBrewId){ae(e);return}if(e.activeWorkshopTab==="cargo"){const a=i.supply.cargoCrates.map(c=>`${c.id}:${c.fulfilled?1:0}:${c.helpRequestedAt?1:0}:${c.helpedByNeighborName??""}`).join("|");if(t.dataset.cargoSig&&t.dataset.cargoSig!==a){ae(e);return}if(Ys(t,e,s)){ae(e);return}}if(e.activeWorkshopTab==="market"&&Ys(t,e,s)){ae(e);return}if(e.activeWorkshopTab==="brew"){const a=t.querySelector("#btnWsQuickHerb");if(a){const l=Math.max(0,Math.ceil((2e4-(s-(i.supply.lastHerbPlotHarvestAt||0)))/1e3)),g=l===0||i.sandboxMode;a.classList.toggle("gold-cta",g),a.textContent=g?"🌿 Hái Thảo Dược":`🌱 (${pe(l)})`}const c=t.querySelector("[data-ws-brew-left]");if(c&&i.supply.activeBrew){const l=Bt.find(f=>f.id===i.supply.activeBrew?.goodId),g=Math.max(0,Math.ceil((i.supply.activeBrew.endsAt-s)/1e3));l&&(c.textContent=`🔥 ${l.emoji} ${l.name} (còn ${ie(g)})`)}const o=t.querySelector("[data-ws-buff-banner]");if(o){const l=Math.max(0,Math.ceil(((i.supply.butterbeerBoostEndsAt||0)-s)/1e3)),g=Math.max(0,Math.ceil(((i.supply.felixBoostEndsAt||0)-s)/1e3));if(l<=0&&g<=0)o.classList.add("hidden");else{o.classList.remove("hidden");const f=[];l>0&&f.push(`🍻 +85% Sickle (${ie(l)})`),g>0&&f.push(`🧪 +35%XP (${ie(g)})`),o.textContent=`✨ ${f.join(" • ")}`}}}}const Zt=new WeakMap;let Ke=5;function po(e,t){Zt.set(e,t),e.dataset.wsDelegated!=="1"&&(e.dataset.wsDelegated="1",e.addEventListener("change",i=>{const s=Zt.get(e);if(!s)return;const n=i.target;n&&n.id==="selStandItem"&&(s.selectedStandItemId=n.value,ae(s))}),e.addEventListener("click",i=>{const s=Zt.get(e);if(!s)return;const a=i.target?.closest("button");if(!a||a.disabled)return;const c=s.sim.state;if(a.dataset.pouchHint){s.showToast(a.dataset.pouchHint,a.dataset.pouchIcon||"✨");return}if(!oo(a,s,()=>ae(s))){if(a.dataset.wsTab){s.activeWorkshopTab=a.dataset.wsTab,ae(s),e.querySelector(`[data-ws-tab="${s.activeWorkshopTab}"]`)?.scrollIntoView?.({block:"nearest",inline:"nearest",container:"nearest"});return}if(a.dataset.openFeastTab){const o=a.dataset.openFeastTab==="fair"?"fair":"feast";s.root.querySelector("#workshopDialog")?.close(),s.openHarvestFeastDialog(o);return}if(a.dataset.starAlchemy){const o=a.dataset.starAlchemy,l=s.sim.transmuteMagicStars(o);s.showToast(l.msg,l.ok?"🌟":"🔒"),ae(s),s.refreshHeader();return}if(a.dataset.sellSpotlight){const o=a.dataset.sellSpotlight==="good"?"good":"crop",l=s.sim.sellMarketSpotlightLot(o);l.ok||s.showToast(l.msg,"🎪"),ae(s),s.refreshHeader();return}if(a.dataset.claimMarketDeal){const o=s.sim.fulfillMarketFairDeal(a.dataset.claimMarketDeal);o.ok||s.showToast(o.msg,"🎪"),ae(s),s.refreshHeader();return}if(a.id==="btnRerollMarketFair"){const o=s.sim.rerollMarketFairDeals();o.ok||s.showToast(o.msg,"🎪"),ae(s);return}if(!fa(a,s,()=>ae(s))){if(a.id==="btnUpgradeFarmBarn"){const o=s.sim.upgradeFarmBarn();s.showToast(o.msg,o.ok?"🏡":"🔌"),ae(s),s.refreshHeader();return}if(a.id==="btnCraftPhoenixTalisman"){const o=s.sim.craftPhoenixTalismanFromBarn();s.showToast(o.msg,o.ok?"🔥":"🧺"),ae(s),s.refreshHeader();return}if(a.dataset.sellFarmItem){const o=s.sim.sellFarmItemFromBarn(a.dataset.sellFarmItem,1);o.ok||s.showToast(o.msg,"🧺"),ae(s),s.refreshHeader();return}if(a.id==="btnWsQuickHerb"){const o=s.sim.quickHarvestHerbs();s.showToast(o.msg,o.ok?"🌿":"⏳"),ae(s);return}if(a.id==="btnWsSpeedBrew"){s.sim.speedUpBrewing()&&ae(s);return}if(a.dataset.brewGood){const o=s.sim.startBrewing(a.dataset.brewGood);s.showToast(o.msg,o.ok?"🧪":"⚠️"),ae(s);return}if(a.dataset.useGood){const o=a.dataset.useGood,l=s.sim.useCraftedGood(o);l.ok?o==="dragon_firework"?s.root.querySelector("#workshopDialog")?.close():ae(s):s.showToast(l.msg,"⚠️");return}if(a.dataset.fulfillCrate){const o=s.sim.fulfillCargoCrate(a.dataset.fulfillCrate);s.showToast(o.msg,o.ok?"📦":"⚠️"),ae(s),s.refreshHeader();return}if(a.dataset.helpCargoCrate){const o=s.sim.requestCargoCrateHelp(a.dataset.helpCargoCrate);s.showToast(o.msg,o.ok?"🤝":"🚂"),ae(s),s.refreshHeader();return}if(a.dataset.gotoBrew!==void 0){s.activeWorkshopTab="brew",ae(s);return}if(a.dataset.jumpCargoItem){const o=a.dataset.jumpCargoItem;s.root.querySelector("#workshopDialog")?.close(),s.jumpToMissingFarmItem(o);return}if(a.dataset.activateHelper){const o=a.dataset.activateHelper,l=s.sim.activateFarmHelper(o);s.showToast(l.msg,l.ok?"🧙":"🪙"),ae(s),s.refreshHeader();return}if(a.dataset.standTier){s.selectedStandPriceTier=a.dataset.standTier,ae(s);return}if(a.dataset.standQtyCap){const o=Number(a.dataset.standQtyCap);(o===1||o===3||o===5||o===10)&&(Ke=o,ae(s));return}if(a.dataset.standList){const o=Number(a.dataset.standList),l=s.sim.getFarmItemCount(s.selectedStandItemId),g=Math.max(1,Math.min(Ke,c.sandboxMode?Ke:l)),f=s.sim.listOnRoadsideStand(o,s.selectedStandItemId,g,s.selectedStandPriceTier);s.showToast(f.msg,f.ok?"🧺":"⚠️"),ae(s),s.refreshHeader();return}if(a.dataset.standAdvertise){const o=Number(a.dataset.standAdvertise),l=s.sim.advertiseRoadsideStandSlot(o);s.showToast(l.msg,l.ok?"📰":"⏳"),ae(s);return}if(a.dataset.standClaim){const o=Number(a.dataset.standClaim),l=s.sim.claimRoadsideStandSlot(o);s.showToast(l.msg,l.ok?"🪙":"🧺"),ae(s),s.refreshHeader();return}if(a.dataset.visitorAccept){const o=s.sim.acceptFarmVisitorOffer(a.dataset.visitorAccept);o.ok||s.showToast(o.msg,"🧺"),ae(s),s.refreshHeader();return}if(a.dataset.visitorDismiss){const o=s.sim.dismissFarmVisitorOffer(a.dataset.visitorDismiss);o.ok||s.showToast(o.msg,"🦉"),ae(s);return}if(a.dataset.newspaperBuy){const o=s.sim.buyNewspaperClassifiedAd(a.dataset.newspaperBuy);o.ok||s.showToast(o.msg,"🪙"),ae(s),s.refreshHeader();return}if(a.id==="btnNewspaperRefreshEarly"){const o=s.sim.refreshDailyProphetNewspaperEarly();o.ok||s.showToast(o.msg,"⏳"),ae(s),s.refreshHeader()}}}}))}function go(e,t){if(t.activeWorkshopTab!=="barn"||e.dataset.activeWsTab!=="barn"||!e.querySelector('[data-barn-root="1"]'))return!1;const i=t.sim.state,s=Date.now(),n=t.sim.ensureFarmBarn(),a=t.sim.getEffectiveBarnCapacity(),c=t.sim.getBarnTotalUsed(),o=t.sim.ensureMarketFairState(),l=Math.max(0,Math.floor(i.herbalCompost??0)),g=Math.max(0,3-o.spotlightLotsSold),f=o.deals.filter(_=>!_.claimed&&(i.sandboxMode||t.sim.getFarmItemCount(_.inputItemId)>=_.inputQty)).length,h=g>0&&(i.sandboxMode||t.sim.getFarmItemCount(o.spotlightCropId)>=2||t.sim.getFarmItemCount(o.spotlightGoodId)>=1),R=f+(h?1:0),r=t.sim.ensureRoadsideStand(),v=r.slots.filter(_=>!!(_.itemId&&_.soldAt)).length,b=r.slots.filter(_=>!!_.itemId).length,L=i.supply.cargoCrates.filter(_=>_.fulfilled).length,I=t.sim.activeSynergies.activeIds.size,$=(_,G)=>{const z=e.querySelector(_);z&&z.textContent!==G&&(z.textContent=G)};$("#wsTabBarn .nb-tab-badge",`${c}/${a}`),$("#wsTabStand .nb-tab-badge",v>0?`${v} xong`:`${b}/${r.slots.length}`),$("#wsTabMarket .nb-tab-badge",R>0?`${R} sẵn`:`${g}/3`),$("#wsTabCargo .nb-tab-badge",`${L}/3`),$("#wsTabSynergy .nb-tab-badge",`${I}/12`);const T=t.sim.getHayDayWheatingProgress(),E=e.querySelector("[data-wheating-meter]");E&&(E.innerHTML=`<span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${T.current}/${T.threshold}</span><span class="hs-glance-chip">🎁 ${Z("ui_icon_muggle_plug")}${Z("res_herb")}${Z("ui_icon_herb_elixir")}${Z("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${T.totalDrops}</span>`);const u=Math.min(100,Math.round(c/Math.max(1,a)*100)),k=t.sim.getBarnUpgradeCostInfo(),N=i.sandboxMode?"+20 Ô (Miễn phí)":k.hasPlug?`+20 Ô (1 🔌 + ${k.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`+20 Ô (${k.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,A=k.hasPlug?`🔌 ×${k.plugsInBarn}`:`🔌 ×0 (bù +${k.plugShortageBuyout.toLocaleString("vi-VN")} Sickle)`;$("[data-barn-cap-label]",`🏡 Kho Đỏ (${c}/${a})`),$("[data-barn-sub-meta]",`🦉 ${n.ordersDelivered} · ${A}`);const d=e.querySelector("[data-barn-cap-bar]");d&&(d.style.width=`${u}%`);const S=e.querySelector("#btnUpgradeFarmBarn");S&&(S.disabled=!k.canAfford,S.textContent=N,S.style.opacity=k.canAfford?"":"0.55",S.style.cursor=k.canAfford?"":"not-allowed");const m=t.sim.getPhoenixTalismanCount(),C=t.sim.getPhoenixTalismanDailyStatus(),B=t.sim.getCraftablePhoenixBarnGood(),P=B?ce(B):null,U=i.sandboxMode||m<Xe&&!!B&&i.galleons>=_t,V={dew:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.morningDewPhials??0))}`,compost:i.sandboxMode?"∞":`×${l}`,sand:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.timeSand??0))}`,plug:i.sandboxMode?"∞":`×${k.plugsInBarn}`,talisman:i.sandboxMode?"∞":`${m}/${Xe}`,tokens:`×${Math.max(0,Math.floor(t.sim.ensureNeighborSocial().friendshipTokens??0))}`};for(const[_,G]of Object.entries(V))$(`[data-pouch-id="${_}"] [data-pouch-qty]`,G);const y=t.sim.getStarAlchemySummary(s),D=e.querySelector("[data-star-alchemy-root]");if(D){if(D.dataset.alchemyUnlocked==="1"!==y.unlocked)return!1;if($("[data-star-alchemy-stars]",i.sandboxMode?"∞":y.starsAvailable.toLocaleString("vi-VN")),y.unlocked)for(const G of y.recipes){const z=D.querySelector(`[data-star-alchemy="${G.def.id}"]`);if(!z)continue;z.disabled=!G.canTransmute,z.classList.toggle("is-ready",G.canTransmute);const K=z.querySelector("[data-alchemy-quota]");K&&(K.textContent=G.atResourceCap?`Đầy ${G.currentResourceQty}/${G.resourceCap}`:`${G.remainingToday}/${G.def.dailyLimit} lượt`)}}const M=e.querySelector("[data-helper-status]");M&&(n.farmHelperEndsAt&&n.farmHelperEndsAt>s?M.innerHTML=`<span class="hs-glance-chip is-ok">✓ Trực ${pe(Math.ceil((n.farmHelperEndsAt-s)/1e3))}</span>`:M.innerHTML='<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>');const q=e.querySelector('[data-activate-helper="free_daily"]');q&&n.farmHelperFreeDayKey===$s()&&q.remove();const w=e.querySelector("[data-talisman-title]");w&&(w.innerHTML=`${Z("beast_phoenix")} Bùa Phượng Hoàng (${i.sandboxMode?"∞":`${m}/${Xe}`})`),$("[data-talisman-sub]",`Hôm nay: ${C.usedCount}/${C.maxDaily} môn`);const F=e.querySelector("#btnCraftPhoenixTalisman");return F&&(F.disabled=!U,F.innerHTML=`${Z("beast_phoenix")} Rèn +1 (${P?`1 ${p(P.name)}`:"1 Đặc sản"} + ${_t.toLocaleString("vi-VN")} Sickle)`),e.querySelectorAll("[data-barn-card]").forEach(_=>{const G=_.dataset.barnCard,z=t.sim.getFarmItemCount(G),K=z>0||i.sandboxMode;_.classList.toggle("in-stock",z>0),_.classList.toggle("empty",z<=0);const x=_.querySelector("[data-barn-qty]"),H=`×${i.sandboxMode?"∞":z}`;x&&x.textContent!==H&&(x.textContent=H,_.classList.remove("is-patched-pop"),_.offsetWidth,_.classList.add("is-patched-pop"));const O=_.querySelector("[data-sell-farm-item]");O&&(O.disabled=!K,O.classList.toggle("gold-cta",K))}),!0}function ae(e){const t=e.root.querySelector("#workshopDialogContent");if(!t||(po(t,e),go(t,e)))return;const i=t.dataset.activeWsTab??"",s=gt(t),n=e.sim.state,a=Date.now();e.lastWsBrewId=n.supply.activeBrew?.goodId??null;const c=e.sim.activeSynergies.activeIds.size,o=n.supply.cargoCrates.filter(d=>d.fulfilled).length,l=e.sim.ensureFarmBarn(),g=e.sim.getEffectiveBarnCapacity(),f=e.sim.getBarnTotalUsed(),h=e.sim.ensureMarketFairState(),R=Math.max(0,Math.floor(n.herbalCompost??0)),r=Math.max(0,3-h.spotlightLotsSold),v=h.deals.filter(d=>!d.claimed&&(n.sandboxMode||e.sim.getFarmItemCount(d.inputItemId)>=d.inputQty)).length,b=r>0&&(n.sandboxMode||e.sim.getFarmItemCount(h.spotlightCropId)>=2||e.sim.getFarmItemCount(h.spotlightGoodId)>=1),L=v+(b?1:0),I=e.sim.ensureRoadsideStand(),$=I.slots.filter(d=>!!(d.itemId&&d.soldAt)).length,T=I.slots.filter(d=>!!d.itemId).length,E=ws(e.sim),u=da(e.sim),k=pa(u),N=`
      <div class="workshop-tabs" role="tablist" aria-label="Kho, Sạp Ngõ, Chợ Phiên, Quầy Cân, Hầm Mỏ &amp; Xưởng">
        <button type="button" role="tab" id="wsTabBarn" data-ws-tab="barn" data-active="${e.activeWorkshopTab==="barn"}" aria-selected="${e.activeWorkshopTab==="barn"}" class="brass-btn">
          <span class="nb-tab-ico">🏡</span> Kho <span class="nb-tab-badge">${f}/${g}</span>
        </button>
        <button type="button" role="tab" id="wsTabGarden" data-ws-tab="garden" data-active="${e.activeWorkshopTab==="garden"}" aria-selected="${e.activeWorkshopTab==="garden"}" class="brass-btn">
          <span class="nb-tab-ico">✨</span> <span class="hs-long">Quầy Cân</span><span class="hs-short">Đột biến</span> <span class="nb-tab-badge">${E.trophyHarvests.length}</span>
        </button>
        <button type="button" role="tab" id="wsTabMine" data-ws-tab="mine" data-active="${e.activeWorkshopTab==="mine"}" aria-selected="${e.activeWorkshopTab==="mine"}" class="brass-btn">
          <span class="nb-tab-ico">⛏</span> <span class="hs-long">Mỏ &amp; Rèn</span><span class="hs-short">Mỏ</span> <span class="nb-tab-badge">${u.mineStamina}/${k}</span>
        </button>
        <button type="button" role="tab" id="wsTabStand" data-ws-tab="stand" data-active="${e.activeWorkshopTab==="stand"}" aria-selected="${e.activeWorkshopTab==="stand"}" class="brass-btn">
          <span class="nb-tab-ico">🧺</span> <span class="hs-long">Sạp Ngõ</span><span class="hs-short">Sạp</span> <span class="nb-tab-badge">${$>0?`${$} xong`:`${T}/${I.slots.length}`}</span>
        </button>
        <button type="button" role="tab" id="wsTabMarket" data-ws-tab="market" data-active="${e.activeWorkshopTab==="market"}" aria-selected="${e.activeWorkshopTab==="market"}" class="brass-btn">
          <span class="nb-tab-ico">🎪</span> <span class="hs-long">Chợ Phiên</span><span class="hs-short">Chợ</span> <span class="nb-tab-badge">${L>0?`${L} sẵn`:`${r}/3`}</span>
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
    `;let A="";if(e.activeWorkshopTab==="barn"){const d=Math.min(100,Math.round(f/Math.max(1,g)*100)),S=e.sim.getBarnUpgradeCostInfo(),m=n.sandboxMode?"+20 Ô (Miễn phí)":S.hasPlug?`+20 Ô (1 🔌 + ${S.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`+20 Ô (${S.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,C=S.hasPlug?`🔌 ×${S.plugsInBarn}`:`🔌 ×0 (bù +${S.plugShortageBuyout.toLocaleString("vi-VN")} Sickle)`,B=ce(h.spotlightCropId),P=ce(h.spotlightGoodId),U=z=>z.map(K=>{const x=ce(K),H=e.sim.getFarmItemCount(K),O=e.sim.isItemMarketSpotlight(K);return`
              <div class="barn-stock-card ${H>0?"in-stock":"empty"}" data-barn-card="${K}">
                <img src="${x.iconSrc}" alt="${p(x.name)}" class="barn-stock-img" />
                <div class="barn-stock-name">${p(x.name)} ${O?'<span class="owl-spotlight-tag">🎪 Tiêu điểm</span>':""}</div>
                <div class="barn-stock-qty"><strong data-barn-qty>×${n.sandboxMode?"∞":H}</strong></div>
                <button
                  type="button"
                  class="brass-btn ${H>0||n.sandboxMode?"gold-cta":""}"
                  data-sell-farm-item="${K}"
                  ${H<=0&&!n.sandboxMode?"disabled":""}
                  style="width:100%;padding:4px 8px;font-size:12px;"
                >
                  🪙 +${x.sellValue} Sickle
                </button>
              </div>
            `}).join(""),V=e.sim.getPhoenixTalismanCount(),y=e.sim.getPhoenixTalismanDailyStatus(),D=e.sim.getCraftablePhoenixBarnGood(),M=D?ce(D):null,q=n.sandboxMode||V<Xe&&!!D&&n.galleons>=_t,w=Math.max(0,Math.floor(n.morningDewPhials??0)),F=Math.max(0,Math.floor(n.timeSand??0)),_=Math.max(0,Math.floor(e.sim.ensureNeighborSocial().friendshipTokens??0)),G=[{id:"dew",icon:"💧",iconMarkup:Z("ui_icon_herb_elixir"),label:"Sương Mai",qty:n.sandboxMode?"∞":`×${w}`,hint:"Bình Sương Mai rút ngắn 15 phút giờ chờ xây dựng, ruộng & đồng cỏ — kiếm từ Hộp Mười Vụ, Hộp Quà Đồi Sương, Quà Dân Làng, Mốc Lễ Hội & Bách Khoa!"},{id:"compost",icon:"🌿",iconMarkup:Z("res_herb"),label:"Phân Ủ",qty:n.sandboxMode?"∞":`×${R}`,hint:"Phân Ủ Thảo Dược tăng +2 sản lượng thu hoạch & phục hồi đất/cây táo — kiếm từ Sạp Tiêu Điểm, Đơn Cú Tiêu Điểm, Hộp Mười Vụ & Kiện Hàng Chung!"},{id:"sand",icon:"⏳",iconMarkup:Z("res_time_sand"),label:"Cát",qty:n.sandboxMode?"∞":`×${F}`,hint:"Cát Xoay Thời Gian rút ngắn giờ chờ chế biến tại xưởng — kiếm từ Đại Tiệc, Chợ Phiên, Thành Tựu & Kiện Hàng Chung!"},{id:"plug",icon:"🔌",iconMarkup:Z("ui_icon_muggle_plug"),label:"Phích Cắm",qty:n.sandboxMode?"∞":`×${S.plugsInBarn}`,hint:"Phích Cắm Muggle mở rộng sức chứa Kho Đỏ — kiếm từ Đơn Cú, Kỷ Vật Ông Arthur & Thương Vụ Chợ Phiên!"},{id:"talisman",icon:"🌟",iconMarkup:Z("beast_phoenix"),label:"Bùa",qty:n.sandboxMode?"∞":`${V}/${Xe}`,hint:"Bùa Phượng Hoàng vượt nhanh 1 màn khảo thí — rèn ngay tại Kho Đỏ, nhận từ Đơn Cú, Rương Tình Bạn & Điểm Danh 7 Ngày!"},{id:"tokens",icon:"🍀",iconMarkup:Z("res_clover_luck"),label:"Tình Bạn",qty:`×${_}`,hint:"Huy Hiệu Tình Bạn (gom 10 cái mở Rương Tình Bạn) — kiếm từ Thăm Bạn Cổng Floo, Thả Tim, Kiện Hàng Chung & Bưu Thiếp!"}];A=`
        <div class="barn-header-card" data-barn-root="1">
          <div class="barn-head-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="barn-head-text">
              <div class="hs-card-title" data-barn-cap-label>🏡 Kho Đỏ (${f}/${g})</div>
              <div data-barn-sub-meta style="font-size:12px;font-weight:700;opacity:0.86;">
                🦉 ${l.ordersDelivered} · ${C}
              </div>
            </div>
            <button
              id="btnUpgradeFarmBarn"
              type="button"
              class="owl-green-send-btn"
              ${S.canAfford?"":"disabled"}
              style="padding:7px 14px;font-size:13px;${S.canAfford?"":"opacity:0.55;cursor:not-allowed;"}"
            >
              ${m}
            </button>
          </div>
          <div class="quest-bar" style="height:8px;margin-top:8px;">
            <div class="quest-bar-fill" data-barn-cap-bar style="width:${d}%"></div>
          </div>
          ${(()=>{const z=e.sim.getHayDayWheatingProgress();return`<div class="hs-glance-strip" data-wheating-meter style="margin-top:6px;" title="Mỗi ${z.threshold} lần thu hoạch ruộng rơi ngẫu nhiên Phích Cắm, Phân Ủ, Sương Mai hoặc Cát Thời Gian"><span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${z.current}/${z.threshold}</span><span class="hs-glance-chip">🎁 ${Z("ui_icon_muggle_plug")}${Z("res_herb")}${Z("ui_icon_herb_elixir")}${Z("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${z.totalDrops}</span></div>`})()}
        </div>

        <div class="hs-utility-pouch" role="group" aria-label="Túi Vật Tư Phép Thuật — bấm từng món xem cách kiếm">
          <div class="hs-utility-pouch-head">
            <span>${Z("ui_icon_suitcase")} Túi Vật Tư Phép Thuật</span>
            <span class="hs-glance-chip" title="Chạm từng vật tư để xem nguồn kiếm nhanh">💡 Chạm xem nguồn</span>
          </div>
          <div class="hs-utility-pouch-grid">
            ${G.map(z=>`
                <button
                  type="button"
                  class="hs-pouch-chip"
                  data-pouch-id="${z.id}"
                  data-pouch-hint="${p(z.hint)}"
                  data-pouch-icon="${z.icon}"
                  title="${p(z.hint)}"
                >
                  <span class="hs-pouch-ico" aria-hidden="true">${z.iconMarkup}</span>
                  <span class="hs-pouch-name">${z.label}</span>
                  <strong class="hs-pouch-qty" data-pouch-qty>${z.qty}</strong>
                </button>`).join("")}
          </div>
        </div>

        ${(()=>{const z=e.sim.getStarAlchemySummary(a),K=n.sandboxMode?"∞":z.starsAvailable.toLocaleString("vi-VN");if(!z.unlocked)return`
              <section class="hs-star-alchemy-card is-locked" data-star-alchemy-root="1" data-alchemy-unlocked="0" aria-label="Đài Tinh Luyện Sao">
                <div class="hs-star-alchemy-head">
                  <span class="hs-star-alchemy-title">${Z("m3_icon_star")} Đài Tinh Luyện Sao</span>
                  <span class="hs-star-alchemy-stars">${Z("ui_lock")} Chưa mở</span>
                </div>
                <div class="hs-star-alchemy-lock-note hs-glance-strip" title="Mở khoá khi đạt 1 trong 3 điều kiện: Cấp 50, mở đủ 10 vùng đất, hoặc vượt Màn 777 ở bất kỳ môn nào">
                  <span class="hs-glance-chip">⭐ Lv.${z.progress.level}/50</span>
                  <span class="hs-glance-chip">🗺️ ${z.progress.zonesUnlocked}/${Qe.length} vùng</span>
                  <span class="hs-glance-chip">👑 ${z.progress.maxClearedStage}/777 màn</span>
                </div>
              </section>
            `;const x=z.recipes.map(H=>{const O=H.atResourceCap?`Đầy ${H.currentResourceQty}/${H.resourceCap}`:`${H.remainingToday}/${H.def.dailyLimit} lượt`,j=H.atResourceCap?`${H.def.nameVi} đã đạt giới hạn tối đa (${H.resourceCap})`:H.atDailyCap?`Đã hết lượt tinh luyện ${H.def.nameVi} hôm nay`:`Đổi ${H.def.starCost} Sao Phép Thuật lấy ${H.def.rewardLabelVi}`;return`
                <button
                  type="button"
                  class="hs-star-alchemy-btn ${H.canTransmute?"is-ready":""}"
                  data-star-alchemy="${H.def.id}"
                  ${H.canTransmute?"":"disabled"}
                  title="${p(j)}"
                >
                  <span class="hs-star-alchemy-btn-top">
                    <span class="hs-star-alchemy-ico" aria-hidden="true">${Z(H.def.spriteKey)}</span>
                    <span class="hs-star-alchemy-rew">${p(H.def.rewardLabelVi)}</span>
                  </span>
                  <span class="hs-star-alchemy-btn-meta">
                    <span class="hs-star-alchemy-cost">${Z("m3_icon_star")} ${H.def.starCost}</span>
                    <span class="hs-star-alchemy-quota" data-alchemy-quota>${O}</span>
                  </span>
                </button>
              `}).join("");return`
            <section class="hs-star-alchemy-card" data-star-alchemy-root="1" data-alchemy-unlocked="1" aria-label="Đài Tinh Luyện Sao">
              <div class="hs-star-alchemy-head">
                <span class="hs-star-alchemy-title">${Z("m3_icon_star")} Đài Tinh Luyện Sao</span>
                <span class="hs-star-alchemy-stars hs-glance-strip">
                  <span class="hs-glance-chip is-gold">${Z("m3_icon_star")} <strong data-star-alchemy-stars>${K}</strong></span>
                  <span class="hs-glance-chip" title="Giới hạn lượt tinh luyện làm mới mỗi ngày theo giờ Việt Nam">📅 Theo ngày</span>
                </span>
              </div>
              <div class="hs-star-alchemy-grid">${x}</div>
            </section>
          `})()}

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;white-space:normal;overflow-wrap:break-word;">
            🎪 <strong>Tiêu Điểm Hôm Nay:</strong> ${B.emoji} ${p(B.name)} &amp; ${P.emoji} ${p(P.name)}
          </div>
          <button type="button" class="brass-btn gold-cta" data-ws-tab="market" style="padding:5px 10px;font-size:12px;">
            🎪 Vào Chợ Phiên (+60%)
          </button>
        </div>

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;" title="Tự động tưới luống mới và gom thành phẩm xưởng vào Kho Đỏ">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;">
            <div>🧙 <strong>Phụ Tá Gia Tinh</strong></div>
            <div class="hs-glance-strip" data-helper-status style="margin-top:4px;">${l.farmHelperEndsAt&&l.farmHelperEndsAt>a?`<span class="hs-glance-chip is-ok">✓ Trực ${pe(Math.ceil((l.farmHelperEndsAt-a)/1e3))}</span>`:'<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>'}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${l.farmHelperFreeDayKey!==$s()?'<button type="button" class="brass-btn gold-cta" data-activate-helper="free_daily" style="padding:5px 10px;font-size:12px;">🎁 30p Miễn phí</button>':""}
            <button type="button" class="brass-btn" data-activate-helper="feast_points" style="padding:5px 10px;font-size:12px;">🍁 2h (20 điểm)</button>
            <button type="button" class="brass-btn" data-activate-helper="sickle" style="padding:5px 10px;font-size:12px;">🪙 2h (${rn.toLocaleString("vi-VN")} Sickle)</button>
          </div>
        </div>

        <div class="barn-talisman-forge">
          <div class="barn-talisman-forge-meta">
            <h3 class="barn-talisman-forge-title" data-talisman-title>
              ${Z("beast_phoenix")} Bùa Phượng Hoàng (${n.sandboxMode?"∞":`${V}/${Xe}`})
            </h3>
            <div class="barn-talisman-forge-sub" data-talisman-sub style="margin-top:2px;">
              Hôm nay: ${y.usedCount}/${y.maxDaily} môn
            </div>
          </div>
          <button
            id="btnCraftPhoenixTalisman"
            type="button"
            class="brass-btn pa-tool-btn talisman"
            ${q?"":"disabled"}
            style="padding:8px 12px;font-size:12px;"
          >
            ${Z("beast_phoenix")} Rèn +1 (${M?`1 ${p(M.name)}`:"1 Đặc sản"} + ${_t.toLocaleString("vi-VN")} Sickle)
          </button>
        </div>

        <h3 class="hs-section-title" style="margin:12px 0 6px;">Nông sản (${Object.keys(ue).length})</h3>
        <div class="barn-stock-grid">
          ${U(Object.keys(ue))}
        </div>

        <h3 class="hs-section-title" style="margin:14px 0 6px;">Đặc sản (${Object.keys(Ve).length})</h3>
        <div class="barn-stock-grid">
          ${U(Object.keys(Ve))}
        </div>
      `}else if(e.activeWorkshopTab==="stand"){const S=[...Object.keys(ue),...Object.keys(Ve)].filter(M=>n.sandboxMode||e.sim.getFarmItemCount(M)>0);S.length>0&&!S.includes(e.selectedStandItemId)&&(e.selectedStandItemId=S[0]);const m=ce(e.selectedStandItemId),C=e.sim.getFarmItemCount(e.selectedStandItemId),B=cn(e.selectedStandItemId,e.selectedStandPriceTier),P=Math.max(1,Math.min(Ke,n.sandboxMode?Ke:C)),U=I.lastAdPublishedAt&&a-I.lastAdPublishedAt<Ps?Math.ceil((Ps-(a-I.lastAdPublishedAt))/1e3):0,V=e.sim.getFarmVisitors(a),y=e.sim.getDailyProphetNewspaper(a),D=Math.max(0,Math.ceil((y.nextRefreshAt-a)/1e3));A=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <div class="hs-card-title">🧺 Sạp Đầu Ngõ</div>
            <div class="hs-glance-strip" title="Bày nông sản dư lấy Sickle — bấm Đăng báo miễn phí mỗi 3 phút để khách mua nhanh gấp 3 lần">
              <span class="hs-glance-chip">📦 ${I.slots.length} ô · ≤×10</span>
              <span class="hs-glance-chip ${U>0?"":"is-ok"}">📰 ${U>0?pe(U):"×3 miễn phí"}</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selStandItem" aria-label="Chọn nông sản bày sạp" style="flex:1;min-width:160px;min-height:38px;padding:4px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:var(--ink);font-weight:700;">
              ${(S.length>0?S:["ottery_wheat"]).map(M=>{const q=ce(M),w=e.sim.getFarmItemCount(M);return`<option value="${M}" ${M===e.selectedStandItemId?"selected":""}>${p(q.name)} (×${n.sandboxMode?"∞":w})</option>`}).join("")}
            </select>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[1,3,5,10].map(M=>`<button type="button" data-stand-qty-cap="${M}" aria-pressed="${Ke===M}" class="brass-btn ${Ke===M?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">×${M}</button>`).join("")}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[["bargain","Giá hời (nhanh)"],["fair","Chuẩn (+15%)"],["premium","Cao (+35%)"]].map(([M,q])=>`<button type="button" data-stand-tier="${M}" data-active="${e.selectedStandPriceTier===M}" aria-pressed="${e.selectedStandPriceTier===M}" class="brass-btn ${e.selectedStandPriceTier===M?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">${q}</button>`).join("")}
            </div>
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:6px;">
            Lô bày: <strong>${P} × ${p(m.name)}</strong> → <strong>+${B*P} Sickle</strong>${U>0?` · 📰 Đăng báo tiếp sau ${pe(U)}`:" · 📰 Sẵn sàng Đăng báo ×3 miễn phí"}
          </div>
        </div>

        <div class="market-deal-grid" style="margin-top:8px;">
          ${I.slots.map(M=>{if(!M.itemId){const z=n.sandboxMode||C>=1;return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">Ô Sạp #${M.slotIndex+1} · Trống</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin:4px 0;">Sẵn sàng bày ${P} ${p(m.name)}</div>
                    <button type="button" data-stand-list="${M.slotIndex}" ${z?"":"disabled"} class="brass-btn ${z?"gold-cta":""}" style="width:100%;">
                      🧺 Bày bán (+${B*P} Sickle)
                    </button>
                  </div>
                `}const q=ce(M.itemId),w=M.qty*M.unitPrice;if(M.soldAt)return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">${M.buyerEmoji??"🍺"} ${p(M.buyerName??"Khách lữ hành")} đã mua!</div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${q.iconSrc}" alt="${p(q.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">${M.qty} × ${p(q.name)}</div>
                    </div>
                    <button type="button" data-stand-claim="${M.slotIndex}" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">
                      🪙 Thu +${w} Sickle
                    </button>
                  </div>
                `;const F=dn(M.unitPrice,q.sellValue,!!M.advertised),_=Math.max(1,Math.ceil((M.listedAt+F-a)/1e3)),G=!M.advertised&&(n.sandboxMode||U<=0);return`
                <div class="market-deal-card">
                  <div class="hs-card-title">Ô Sạp #${M.slotIndex+1} · ${M.advertised?"📰 Đang lên báo ×3":"Đang rao"}</div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    <img src="${q.iconSrc}" alt="${p(q.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div>
                      <div style="font-size:13px;font-weight:700;">${M.qty} × ${p(q.name)}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">Giá ${w} Sickle · khách ghé ~${pe(_)}</div>
                    </div>
                  </div>
                  ${M.advertised?'<div style="font-size:12px;font-weight:700;color:#15803d;">✓ Đã đăng lên Nhật Báo (tốc độ ×3)</div>':`<button type="button" data-stand-advertise="${M.slotIndex}" ${G?"":"disabled"} class="brass-btn ${G?"gold-cta":""}" style="width:100%;font-size:12px;padding:5px 8px;">
                          ${U>0&&!n.sandboxMode?`📰 Chờ ${pe(U)}`:"📰 Đăng báo (×3 tốc độ)"}
                        </button>`}
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">🦉 Khách Dạo Cổng</h3>
          <span class="hs-glance-chip is-gold" title="Khách ghé cổng trả giá cao hơn giá gốc từ 18% đến 32%">🪙 +18%~+32%</span>
        </div>
        <div class="market-deal-grid">
          ${V.map(M=>{if(M.arrivesAt&&M.arrivesAt>a){const _=Math.max(1,Math.ceil((M.arrivesAt-a)/1e3));return`
                  <div class="market-deal-card" style="opacity:0.78;">
                    <div class="hs-card-title">🦉 Đang đón vị khách mới...</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;">Sẽ ghé cổng Hang Sóc sau ${ie(_)}</div>
                  </div>
                `}const q=ce(M.itemId),w=e.sim.getFarmItemCount(M.itemId),F=n.sandboxMode||w>=M.qty;return`
                <div class="market-deal-card">
                  <div class="hs-card-title">${M.visitorEmoji} ${p(M.visitorName)}</div>
                  <div style="font-size:12px;color:var(--ink-soft);margin:2px 0 6px;">"${p(M.quoteVi)}"</div>
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${q.iconSrc}" alt="${p(q.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div style="font-size:13px;font-weight:700;">
                      Mua ${M.qty} ${p(q.name)} <span style="opacity:0.8;">(Kho: ${n.sandboxMode?"∞":w})</span>
                    </div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" data-visitor-accept="${p(M.id)}" ${F?"":"disabled"} class="owl-green-send-btn" style="flex:1;padding:6px 8px;font-size:12px;${F?"":"opacity:0.55;"}">
                      ✓ Bán +🪙${M.offerSickle} · +⭐${M.offerXp}
                    </button>
                    <button type="button" data-visitor-dismiss="${p(M.id)}" class="brass-btn" style="padding:6px 10px;font-size:12px;" title="Hẹn dịp khác (đổi khách mới sau 90 giây)">
                      ✕
                    </button>
                  </div>
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">📰 Nhật Báo Tiên Tri — Số #${y.editionId} (đổi sau ${pe(D)})</h3>
          <button id="btnNewspaperRefreshEarly" type="button" class="brass-btn" style="padding:4px 10px;font-size:12px;" title="Gọi Cú giao số báo mới sớm (1 Cát)">
            ⏳ Số mới (1 Cát)
          </button>
        </div>
        <div class="market-deal-grid">
          ${y.ads.map(M=>{const q=M.kind==="farm_item"&&M.itemId?`${M.qty} × ${ce(M.itemId).name}`:M.kind==="muggle_plug"?`${M.qty} × 🔌 Bộ Phích Cắm Muggle`:M.kind==="compost"?`${M.qty} × 🌿 Phân Ủ Thảo Dược`:`${M.qty} × 🧪 Bình Sương Mai`,w=M.kind==="farm_item"&&M.itemId?`<img src="${ce(M.itemId).iconSrc}" alt="${p(q)}" style="width:32px;height:32px;object-fit:contain;" />`:`<span style="font-size:24px;line-height:1;">${M.kind==="muggle_plug"?"🔌":M.kind==="compost"?"🌿":"🧪"}</span>`,F=!M.sold&&(n.sandboxMode||n.galleons>=M.priceSickle);return`
                <div class="market-deal-card ${M.sold?"claimed":""}" style="${M.isRareDeal?"border-color:#d97706;":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <div class="hs-card-title">${M.sellerEmoji} ${p(M.sellerName)}</div>
                    ${M.isRareDeal?'<span class="owl-spotlight-tag">✨ Hàng hiếm</span>':""}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    ${w}
                    <div style="font-size:13px;font-weight:700;">${p(q)}</div>
                  </div>
                  <button type="button" data-newspaper-buy="${p(M.id)}" ${F?"":"disabled"} class="brass-btn ${F?"gold-cta":""}" style="width:100%;padding:5px 8px;font-size:12px;">
                    ${M.sold?"✓ Đã mua":`🪙 Mua (${M.priceSickle.toLocaleString("vi-VN")} Sickle)`}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="market"){const d=ce(h.spotlightCropId),S=ce(h.spotlightGoodId),m=e.sim.getFarmItemCount(h.spotlightCropId),C=e.sim.getFarmItemCount(h.spotlightGoodId),B=Math.max(16,Math.round(d.sellValue*2*1.6)+12),P=Math.max(16,Math.round(S.sellValue*1*1.6)+12),U=r>0&&(n.sandboxMode||m>=2),V=r>0&&(n.sandboxMode||C>=1),y=Math.max(0,1-h.rerollsUsed),D=e.sim.ensureCountyFair(a),M=Ts(e,a);A=`
        ${`
        <div class="hs-market-fair-hub-banner" data-market-fair-hub-banner="1">
          <div class="hs-market-fair-hub-copy">
            <div class="hs-market-fair-hub-title" title="Hội Chợ Mùa Gặt &amp; Bảng Đa Nhiệm đã quy tụ về Lễ Hội">
              ${Z("prop_ribbon_unveil")} Hội Chợ &amp; Đa Nhiệm
            </div>
            <div class="hs-market-fair-hub-meta">
              <span class="hs-stat-pill">🎀 ${D.dailyRibbons}/300</span>
              <span class="hs-stat-pill">📅 ${D.calendarStamps}/7 ngày</span>
              ${M>0?`<span class="hs-stat-pill is-active">🎁 ${M} sẵn</span>`:""}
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
              <div class="hs-card-title">Sạp Tiêu Điểm (${r}/3 lô hôm nay)</div>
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
                <img src="${d.iconSrc}" alt="${p(d.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">2 × ${p(d.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":m}/2</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${U?"gold-cta":""}" data-sell-spotlight="crop" title="Bán 2 nông sản Tiêu Điểm lấy ${B} Sickle và 1 Phân Ủ" ${U?"":"disabled"} style="width:100%;">
                🪙 +${B} · +1 🌿
              </button>
            </div>

            <div class="market-deal-card">
              <div style="display:flex;align-items:center;gap:8px;">
                <img src="${S.iconSrc}" alt="${p(S.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">1 × ${p(S.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":C}/1</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${V?"gold-cta":""}" data-sell-spotlight="good" title="Bán 1 đặc sản Tiêu Điểm lấy ${P} Sickle và 1 Phân Ủ" ${V?"":"disabled"} style="width:100%;">
                🪙 +${P} · +1 🌿
              </button>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:10px 0 8px;">
          <h3 class="hs-section-title" style="margin:0;">3 Thương Vụ Thương Lái Hogsmeade</h3>
          <button id="btnRerollMarketFair" type="button" class="brass-btn" ${y<=0&&!n.sandboxMode?"disabled":""}>
            🔄 Đổi Sạp (${n.sandboxMode?"∞":`${y}/1`})
          </button>
        </div>

        <div class="market-deal-grid">
          ${h.deals.map(w=>{const F=ce(w.inputItemId),_=e.sim.getFarmItemCount(w.inputItemId),G=!w.claimed&&(n.sandboxMode||_>=w.inputQty),z=[{label:`🪙 +${w.rewardSickle}`,tip:`Thưởng ${w.rewardSickle} Sickle`},{label:`⭐ +${w.rewardXp}`,tip:`Thưởng ${w.rewardXp} XP`}];if(w.rewardCompost&&z.push({label:`🌿 +${w.rewardCompost}`,tip:`Thưởng ${w.rewardCompost} Phân Ủ Thảo Dược`}),w.rewardSeedCropId&&w.rewardSeedQty){const K=ue[w.rewardSeedCropId];z.push({label:`🌱 +${w.rewardSeedQty} ${p(K.name)}`,tip:`Tặng ${w.rewardSeedQty} hạt ${p(K.name)}`})}return w.rewardMorningDew&&z.push({label:`💧 +${w.rewardMorningDew}`,tip:`Thưởng ${w.rewardMorningDew} Bình Sương Mai`}),w.rewardMugglePlug&&z.push({label:`🔌 +${w.rewardMugglePlug}`,tip:`Thưởng ${w.rewardMugglePlug} Phích Cắm`}),w.rewardTimeSand&&z.push({label:`⏳ +${w.rewardTimeSand}`,tip:`Thưởng ${w.rewardTimeSand} Cát Xoay Thời Gian`}),`
                <div class="market-deal-card ${w.claimed?"claimed":""}">
                  <div>
                    <div class="hs-card-title" style="margin-bottom:6px;">${w.merchantEmoji} ${p(w.merchantName)}</div>
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                      <img src="${F.iconSrc}" alt="${p(F.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">
                        ${p(F.name)} (${n.sandboxMode?"∞":_}/${w.inputQty})
                      </div>
                    </div>
                    <div class="hs-stat-pills">
                      ${z.map(K=>`<span class="hs-stat-pill" title="${K.tip}">${K.label}</span>`).join("")}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="brass-btn ${G?"gold-cta":""}"
                    data-claim-market-deal="${p(w.id)}"
                    title="${w.claimed?"Đã giao dịch thương vụ này hôm nay":`Đổi ${w.inputQty} ${p(F.name)} lấy thương vụ`}"
                    ${w.claimed||!G?"disabled":""}
                    style="width:100%;"
                  >
                    ${w.claimed?"✓ Đã chốt":"🪙 Chốt đơn"}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="brew"){const d=Math.max(0,Math.ceil((2e4-(a-(n.supply.lastHerbPlotHarvestAt||0)))/1e3)),S=Math.max(0,Math.ceil(((n.supply.butterbeerBoostEndsAt||0)-a)/1e3)),m=Math.max(0,Math.ceil(((n.supply.felixBoostEndsAt||0)-a)/1e3)),C=n.supply.activeBrew,B=C?Bt.find(w=>w.id===C.goodId):void 0,P=C?Math.max(0,Math.ceil((C.endsAt-a)/1e3)):0,U=Math.max(0,n.supply.brewCompletedCount??0),V=U+1,y=n.buildings.some(w=>J(w.itemId)?.isWorkshopBrewery&&a>=w.constructEndsAt),D=e.sim.activeSynergies.activeIds.has("combo_herb_brewery"),M=U===0?"Mẻ #1 (1h)":U===1?"Mẻ #2 (2h)":U===2?"Mẻ #3 (4h)":`Mẻ #${V} (6h)`,q=["mandrake_leaf","sweet_pumpkin","starlight_dust","magic_cacao"];A=`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div class="hs-card-title">🌿 Luống Thảo Dược</div>
          <button id="btnWsQuickHerb" type="button" class="brass-btn ${d===0||n.sandboxMode?"gold-cta":""}">
            ${d>0&&!n.sandboxMode?`🌱 (${pe(d)})`:"🌿 Hái Thảo Dược"}
          </button>
        </div>

        <div class="quest-card-mini" title="Thời gian nấu tăng theo chu kỳ 1h → 2h → 4h → 6h; dựng Xưởng giảm 45%, kích Combo giảm thêm 22%">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-size:13px;font-weight:700;color:var(--brand-strong);">🔥 Nhiệt Vạc · ${M}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip">⏱️ 1→2→4→6h</span>
              <span class="hs-glance-chip ${y?"is-ok":""}">${y?"✓":"🏗️"} −45% Xưởng</span>
              ${D?'<span class="hs-glance-chip is-ok">✓ −22% Combo</span>':""}
            </div>
          </div>
        </div>

        <div class="ingredient-bar">
          ${q.map(w=>{const F=ns[w],_=n.supply.ingredients[w]??0;return`
                <div class="ingredient-pill">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
                    <span>${F.emoji} ${F.name}</span>
                    <span style="color:#b45309;">×${n.sandboxMode?"∞":_}</span>
                  </div>
                </div>
              `}).join("")}
        </div>

        ${S>0||m>0?`
              <div data-ws-buff-banner="1" class="quest-card-mini" style="font-size:12px;font-weight:700;color:#15803d;">
                ✨ ${S>0?`🍻 +85% Sickle (${ie(S)}) `:""}${m>0?`• 🧪 +35% XP (${ie(m)})`:""}
              </div>
            `:""}

        ${C&&B?`
              <div class="quest-card-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div data-ws-brew-left="1" style="font-size:13px;font-weight:700;color:#6b21a8;">
                    🔥 ${B.emoji} ${p(B.name)} (${ie(P)})
                  </div>
                  <button id="btnWsSpeedBrew" type="button" class="brass-btn gold-cta" style="padding:4px 10px;">
                    ⏳ 1 Cát
                  </button>
                </div>
              </div>
            `:""}

        <div class="grid-2col">
          ${Bt.map(w=>{const F=n.supply.goods[w.id]??0,_=e.sim.getBrewDurationSec(w),G=pe(_),z=Object.entries(w.inputs).map(([K,x])=>{const H=ns[K],O=n.supply.ingredients[K]??0;return`<span style="color:${n.sandboxMode||O>=(x??0)?"#15803d":"#dc2626"};font-weight:700;">${H.emoji} ${O}/${x}</span>`}).join(" • ");return`
              <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:7px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="hs-card-title">${w.emoji} ${w.name}</span>
                    <span style="font-size:12px;font-weight:700;color:#7c2d12;">×${n.sandboxMode?"∞":F}</span>
                  </div>
                  <div style="font-size:12px;margin:4px 0;">${z}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" data-brew-good="${w.id}" class="brass-btn gold-cta" style="flex:1;">
                    🔥 Nấu (${G})
                  </button>
                  <button type="button" data-use-good="${w.id}" class="brass-btn" style="flex:1;">
                    ${w.directUseLabel}
                  </button>
                </div>
              </div>
            `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="cargo"){const d=Math.max(1,Math.round((240+n.level*40)/5)),S=Math.round(160+n.level*25),m=n.supply.cargoCrates.some(P=>!!(P.helpRequestedAt||P.helpedByNeighborName)),{earlyBirdBannerHtml:C,forecastSectionHtml:B}=to(e,a);A=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="hs-card-title">
              🚂 Tàu #${n.supply.cargoTrainIndex}
            </div>
            <div class="hs-glance-strip" title="Thưởng hoàn tất cả 3 kiện hàng chuyến tàu hiện tại">
              <span class="hs-glance-chip is-gold">🪙 +${d.toLocaleString("vi-VN")}</span>
              <span class="hs-glance-chip">⭐ +${S}</span>
              <span class="hs-glance-chip is-gold">⏳ +2</span>
            </div>
          </div>
          ${C}
        </div>

        <div class="crate-grid">
          ${n.supply.cargoCrates.map((P,U)=>{const V=e.sim.getCargoCrateStockInfo(P),y=ce(V.barnItemId),D=Bt.find(M=>M.id===P.goodId);return`
                <div class="crate-card ${P.fulfilled?"done":""}">
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#92400e;">
                      <span>#${U+1}</span>
                      <span>${P.fulfilled?"✓":`${n.sandboxMode?"∞":V.haveBarn}/${P.qtyRequired}`}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${y.iconSrc}" alt="${p(y.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div>
                        <div class="hs-card-title">${p(y.name)} ×${P.qtyRequired}</div>
                        ${V.allowBrewEquiv&&D&&V.haveBrew>0?`<div style="font-size:11px;opacity:0.8;">+ ${V.haveBrew} mẻ ${p(D.name)} (Vạc Phép)</div>`:""}
                      </div>
                    </div>
                    <div style="font-size:12px;font-weight:700;color:#15803d;">
                      +${P.rewardSickle} Sickle · +${P.rewardXp} ⭐ · +${P.rewardTimeSand} ⏳
                    </div>
                  </div>
                  ${P.fulfilled?`<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;padding:6px 0;">${P.helpedByNeighborName?`✓ ${p(P.helpedByNeighborEmoji??"🤝")} ${p(P.helpedByNeighborName)} đóng hộ`:"✓ Đã chất"}</div>`:V.canFulfill?`<button type="button" data-fulfill-crate="${p(P.id)}" class="brass-btn gold-cta" style="width:100%;">📦 Chất hàng</button>`:`<div style="display:flex;flex-direction:column;gap:6px;">
                            <button type="button" data-jump-cargo-item="${p(V.barnItemId)}" class="brass-btn gold-cta" style="width:100%;">→ Tìm / Sản xuất</button>
                            ${P.helpRequestedAt?'<div style="font-size:12px;font-weight:700;color:var(--brand-strong);text-align:center;padding:4px 0;">🦉 Đang gọi...</div>':`<button type="button" data-help-cargo-crate="${p(P.id)}" class="brass-btn" style="width:100%;" title="Nhờ hàng xóm đóng hộ kiện hàng này (tối đa 1 kiện mỗi chuyến tàu)" ${m?"disabled":""}>🦉 Nhờ đóng hộ (1/tàu)</button>`}
                            ${V.allowBrewEquiv?'<button type="button" data-goto-brew="1" class="brass-btn" style="width:100%;">🧪 Nấu ở Vạc Phép</button>':""}
                          </div>`}
                </div>
              `}).join("")}
        </div>

        ${B}
      `}else e.activeWorkshopTab==="garden"?A=no(e,a):e.activeWorkshopTab==="mine"?A=io(e,a):A=`
        <div class="grid-2col">
          ${tn.map(d=>{const S=e.sim.activeSynergies.activeIds.has(d.id),m=d.requiredItems.map(C=>J(C)?.name??C).join(" + ");return`
              <div class="quest-card-mini" style="border-color:${S?"#d97706":"rgba(176, 125, 67, 0.45)"};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="hs-card-title">${d.emoji} ${p(d.name)}</span>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;color:${S?"#15803d":"#78350f"};">
                    ${S?"✓":`≤${d.maxRadius} ô`}
                  </span>
                </div>
                <div style="font-size:12px;font-weight:700;color:#92400e;margin:4px 0;">${m}</div>
                <div style="font-size:12px;font-weight:700;color:#15803d;">
                  +${d.goldBonusPct}% Sickle · +${d.xpBonusPct}% XP
                </div>
              </div>
            `}).join("")}
        </div>
      `;t.innerHTML=N+A,t.dataset.activeWsTab=e.activeWorkshopTab,Ye(t,s,!!(i&&i!==e.activeWorkshopTab)),t.dataset.cargoSig=n.supply.cargoCrates.map(d=>`${d.id}:${d.fulfilled?1:0}:${d.helpRequestedAt?1:0}:${d.helpedByNeighborName??""}`).join("|")}const Zs="/trang-trai-hang-soc/sprites/",yt=new WeakMap;function be(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Sa(e){switch(e){case"harvest_crop":return"🌾";case"owl_order":return"🦉";case"workshop_batch":return"🥧";case"visitor_sale":return"🪙";case"cargo_crate":return"📦";case"pasture_harvest":return"🐾";case"minigame_win":return"🏆";case"molly_supply":return"🧺"}}function mo(e){switch(e){case"harvest_crop":return{ctaLabel:"→ Ra ruộng",hintVi:"Gợi ý: Thu hoạch các thửa ruộng chín ngoài thung lũng để cộng tiến độ ngay."};case"owl_order":return{ctaLabel:"→ Mở Đơn Cú",hintVi:"Gợi ý: Chuyển sang tab Đơn Cú ngay bên trên để gửi đơn giao hàng."};case"workshop_batch":return{ctaLabel:"→ Ra xưởng",hintVi:"Gợi ý: Thu hoạch mẻ bánh hoặc đặc sản đã chín tại các xưởng chế biến."};case"visitor_sale":return{ctaLabel:"→ Đón khách",hintVi:"Gợi ý: Chạm Khách Ghé Cổng đứng gần Quầy Ven Đường để bán nhanh."};case"cargo_crate":return{ctaLabel:"→ Mở Tàu Hàng",hintVi:"Gợi ý: Mở kho Tàu Tốc Hành để đóng kiện tiếp tế nhận điểm."};case"pasture_harvest":return{ctaLabel:"→ Ra đồng cỏ",hintVi:"Gợi ý: Thu hoạch trứng, sữa, lông tại Đồng Cỏ Thú ngoài trang trại."};case"minigame_win":return{ctaLabel:"→ Chơi Mini Game",hintVi:"Gợi ý: Thắng bất kỳ màn Bùa Gặt hoặc Đại Sảnh Khảo Thí để ghi tiến độ."};case"molly_supply":return{ctaLabel:"→ Vào ván dùng Gói",hintVi:"Gợi ý: Dùng Gói Tiếp Tế Bà Molly trong lúc chơi Mini Game."}}}function bo(e){return!!(e.completedAt||e.objectives.length>0&&e.objectives.every(t=>t.progress>=t.target))}function uo(e){const t=[];return e.rewardSickle>0&&t.push(`<span class="hs-derby-rew-chip is-sickle">🪙 +${e.rewardSickle.toLocaleString("vi-VN")}</span>`),e.rewardPlug&&e.rewardPlug>0&&t.push(`<span class="hs-derby-rew-chip">🔌 +${e.rewardPlug}</span>`),e.rewardCompost&&e.rewardCompost>0&&t.push(`<span class="hs-derby-rew-chip">🌿 +${e.rewardCompost}</span>`),e.rewardDew&&e.rewardDew>0&&t.push(`<span class="hs-derby-rew-chip">🧪 +${e.rewardDew} Sương</span>`),e.rewardSand&&e.rewardSand>0&&t.push(`<span class="hs-derby-rew-chip">⏳ +${e.rewardSand}</span>`),e.rewardTalisman&&e.rewardTalisman>0&&t.push(`<span class="hs-derby-rew-chip is-fire">🔥 +${e.rewardTalisman} Bùa</span>`),e.rewardStars&&e.rewardStars>0&&t.push(`<span class="hs-derby-rew-chip is-star">🌟 +${e.rewardStars}</span>`),t.join("")}function yo(e,t,i){const s=new Set(t),n=je[je.length-1]?.pointsRequired??2e3,a=Math.min(100,Math.round(e/Math.max(1,n)*100)),c=je.filter(h=>s.has(h.tier)).length,o=je.filter(h=>!s.has(h.tier)&&(i||e>=h.pointsRequired)).length,l=je.map(h=>{const R=s.has(h.tier),r=i||e>=h.pointsRequired,v=R?"is-claimed":r?"is-ready":"is-locked",b=h.pointsRequired>=1e3?`${(h.pointsRequired/1e3).toFixed(1).replace(/\.0$/,"")}k`:String(h.pointsRequired);return`
      <div class="hs-derby-track-node ${v}">
        <span class="hs-derby-track-dot" aria-hidden="true">${R?"✓":h.tier}</span>
        <span class="hs-derby-track-pts">${b}</span>
      </div>
    `}).join(""),g=je.map(h=>{const R=s.has(h.tier),r=i||e>=h.pointsRequired,v=!R&&r,b=R?"is-claimed":v?"is-ready":"is-locked",L=h.tier===5?" is-grand":"",I=Math.max(0,h.pointsRequired-e),$=R?'<span class="hs-derby-ms-status is-claimed">✓ Đã nhận</span>':v?`<button type="button" class="hs-derby-btn hs-derby-btn-green hs-derby-ms-claim" data-derby-claim-milestone="${h.tier}">🎁 Nhận</button>`:`<span class="hs-derby-ms-status is-locked">🔒 Còn ${I.toLocaleString("vi-VN")} đ</span>`;return`
      <article class="hs-derby-ms-card ${b}${L}">
        <div class="hs-derby-ms-top">
          <div class="hs-derby-ms-head">
            <span class="hs-derby-ms-tier">Mốc ${h.tier}</span>
            <strong class="hs-derby-ms-title">${be(h.labelVi)}</strong>
          </div>
          <span class="hs-derby-ms-pts">🏆 ${h.pointsRequired.toLocaleString("vi-VN")} đ</span>
        </div>
        <div class="hs-derby-ms-body">
          <div class="hs-derby-ms-rewards">${uo(h)}</div>
          <div class="hs-derby-ms-cta">${$}</div>
        </div>
      </article>
    `}).join("");return`
    <section class="hs-derby-section hs-derby-milestones" aria-label="5 Rương Mốc Derby">
      <div class="hs-derby-sec-head">
        <h3 class="hs-derby-sec-title">🎁 5 Rương Mốc Derby</h3>
        ${o>0?`<span class="hs-derby-sec-pill is-ready">🎁 ${o} rương chờ mở</span>`:`<span class="hs-derby-sec-pill">${c}/${je.length} đã nhận</span>`}
      </div>
      <div class="hs-derby-track-wrap">
        <div class="hs-derby-track-bar" role="progressbar" aria-label="Tiến độ Rương Mốc Derby" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Math.min(e,n)}">
          <div class="hs-derby-track-fill" style="width:${a}%"></div>
        </div>
        <div class="hs-derby-track-nodes">${l}</div>
      </div>
      <div class="hs-derby-ms-grid">${g}</div>
    </section>
  `}function vo(e,t,i,s,n){if(!e){const h=i>=s,R=h?n?`Bạn đã hoàn thành toàn bộ ${s}/${s} nhiệm vụ Derby tuần này — thành tích tuyệt vời cho Nhà!`:`Bạn đã hoàn thành đủ ${is}/${is} nhiệm vụ tuần này! Có thể mở thêm nhiệm vụ #8 bằng ${ra} ⏳ Cát ở đầu trang.`:"Chọn 1 nhiệm vụ từ bảng 8 việc bên dưới để bắt đầu ghi điểm Derby cho Nhà!";return`
      <section class="hs-derby-section hs-derby-active-sec" aria-label="Nhiệm Vụ Đang Làm">
        <div class="hs-derby-sec-head">
          <h3 class="hs-derby-sec-title">⭐ Nhiệm Vụ Đang Làm</h3>
          <span class="hs-derby-sec-pill">${h?"✓ Đủ định mức":"Trống"}</span>
        </div>
        <div class="hs-derby-active-empty${h?" is-capped":""}">
          <span class="hs-derby-empty-ico" aria-hidden="true">${h?"🏆":"🌾"}</span>
          <p class="hs-derby-empty-text">${be(R)}</p>
        </div>
      </section>
    `}const a=bo(e),c=Math.max(0,Math.ceil((e.expiresAt-t)/1e3)),o=e.objectives.find(h=>h.progress<h.target)??e.objectives[0],l=o?mo(o.eventKind):null,g=e.objectives.map(h=>{const R=h.progress>=h.target,r=Math.min(100,Math.round(h.progress/Math.max(1,h.target)*100)),v=Sa(h.eventKind);return`
        <div class="hs-derby-obj-row${R?" is-done":""}">
          <div class="hs-derby-obj-top">
            <span class="hs-derby-obj-label">${v} ${be(h.labelVi)}</span>
            <span class="hs-derby-obj-count">${R?"✓ ":""}${Math.min(h.progress,h.target)}/${h.target}</span>
          </div>
          <div class="hs-derby-obj-bar" aria-hidden="true">
            <div class="hs-derby-obj-fill${R?" is-done":""}" style="width:${r}%"></div>
          </div>
        </div>
      `}).join(""),f=a?`
      <div class="hs-derby-active-actions is-ready">
        <button type="button" id="btnDerbyCompleteActive" class="hs-derby-btn hs-derby-btn-green hs-derby-submit-cta">
          🏆 Nộp +${e.points.toLocaleString("vi-VN")} đ Derby
        </button>
      </div>
    `:`
      ${l?`<div class="hs-derby-jump-hint">${be(l.hintVi)}</div>`:""}
      <div class="hs-derby-active-actions">
        ${o&&l?`<button type="button" class="hs-derby-btn hs-derby-btn-gold" data-derby-jump="${be(o.eventKind)}">${be(l.ctaLabel)}</button>`:""}
        <button type="button" id="btnDerbyAbandonActive" class="hs-derby-btn hs-derby-btn-danger">
          ✕ Hủy nhiệm vụ
        </button>
      </div>
    `;return`
    <section class="hs-derby-section hs-derby-active-sec" aria-label="Nhiệm Vụ Đang Làm">
      <div class="hs-derby-sec-head">
        <h3 class="hs-derby-sec-title">⭐ Nhiệm Vụ Đang Làm</h3>
        <span class="hs-derby-sec-pill${a?" is-ready":""}">
          ${a?"✓ Sẵn sàng nộp":`⏳ <span data-derby-countdown-end="${e.expiresAt}">${ie(c)}</span>`}
        </span>
      </div>
      <div class="hs-derby-active-card${a?" is-ready":""}${e.isHybridCombo?" is-hybrid":""}">
        <div class="hs-derby-active-head">
          <div class="hs-derby-active-title-wrap">
            <strong class="hs-derby-active-title">${be(e.emoji)} ${be(e.titleVi)}</strong>
            ${e.isHybridCombo?'<span class="hs-derby-hybrid-pill">🔥 Giao Thoa (Nông Trại + Mini Game)</span>':""}
          </div>
          <span class="hs-derby-pts-pill">🏆 +${e.points} đ</span>
        </div>
        <div class="hs-derby-obj-list">${g}</div>
        ${f}
      </div>
    </section>
  `}function ho(e,t,i,s){if(!!(e.trashedUntilAt&&e.trashedUntilAt>t)){const l=Math.max(1,Math.ceil((e.trashedUntilAt-t)/1e3));return`
      <article class="hs-derby-task-card is-trashed" data-derby-slot="${e.slotIndex}">
        <div class="hs-derby-card-top">
          <span class="hs-derby-slot-tag">Ô #${e.slotIndex+1}</span>
          <span class="hs-derby-dur-pill">⏳ <span data-derby-countdown-end="${e.trashedUntilAt}" data-derby-countdown-trash="1">${ie(l)}</span></span>
        </div>
        <div class="hs-derby-trashed-body">
          <strong class="hs-derby-trashed-title">Đang gọi nhiệm vụ mới…</strong>
          <p class="hs-derby-trashed-sub">Tự động hồi miễn phí sau thời gian chờ 15 phút.</p>
        </div>
        <div class="hs-derby-card-actions is-single">
          <button type="button" class="hs-derby-btn hs-derby-btn-gold" data-derby-restore="${be(e.id)}">
            ⏳ Gọi việc mới (${$n} Cát)
          </button>
        </div>
      </article>
    `}const a=i||s,c=i?"Hãy hoàn thành hoặc hủy nhiệm vụ đang làm trước":s?"Bạn đã hoàn thành hết định mức nhiệm vụ tuần này":`Nhận nhiệm vụ ${e.titleVi}`,o=e.objectives.map(l=>`
        <li class="hs-derby-card-obj">
          <span class="hs-derby-card-obj-name">${Sa(l.eventKind)} ${be(l.labelVi)}</span>
          <strong class="hs-derby-card-obj-qty">×${l.target}</strong>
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
      <div class="hs-derby-card-title">${be(e.emoji)} ${be(e.titleVi)}</div>
      <ul class="hs-derby-card-objs">${o}</ul>
      <div class="hs-derby-card-actions">
        <button
          type="button"
          class="hs-derby-btn ${a?"hs-derby-btn-muted":"hs-derby-btn-gold"}"
          data-derby-accept="${be(e.id)}"
          ${a?"disabled":""}
          title="${be(c)}"
        >
          ✓ Nhận việc
        </button>
        <button
          type="button"
          class="hs-derby-btn hs-derby-btn-trash"
          data-derby-trash="${be(e.id)}"
          title="Xé nhiệm vụ miễn phí — việc mới hồi sau 15 phút"
        >
          🧹 Xé (15p)
        </button>
      </div>
    </article>
  `}function fo(e,t=Date.now()){const i=pn(e.sim,t),s=gn(e.sim,t),n=e.sim.getFarmScoreSummary(t),a=e.sim.getPlayerHouse(),o=wt()?.house===null,l=o?`${Zs}ui_trophy_cup.webp`:`${Zs}crest-${a.toLowerCase()}.webp`,g=Math.min(100,Math.round(s.points/Math.max(1,mn)*100)),f=s.tasksCompleted>=is&&!s.bonusSlotUnlocked,h=!!i.activeTask,R=s.tasksCompleted>=s.maxTasks,r=!!e.sim.state.sandboxMode,v=i.boardTasks.map(b=>ho(b,t,h,R)).join("");return`
    <div class="hs-derby-panel" data-derby-week="${be(s.weekKey)}">
      <header class="hs-derby-hero" data-house="${o?"":be(a)}">
        <div class="hs-derby-hero-top">
          <img
            class="hs-derby-crest"
            src="${l}"
            alt="${o?"Cúp Derby":`Huy hiệu Nhà ${be(a)}`}"
            width="44"
            height="44"
          />
          <div class="hs-derby-hero-copy">
            <h2 class="hs-derby-hero-title">🏆 Derby Nông Trại 4 Nhà · Tuần ${be(s.weekKey)}</h2>
            <div class="hs-derby-hero-note">
              Nộp việc mở 5 Rương Móng Ngựa &amp; thưởng lớn XP cho Môn #7 Nông Trại (Mốc #${n.currentMilestone} · ${n.weeklyMilestonesCleared}/${n.minMilestonesForHouseCup} mốc tuần)
            </div>
          </div>
        </div>

        <div class="hs-derby-hero-stats">
          <div class="hs-derby-stat-box">
            <div class="hs-derby-stat-row">
              <span class="hs-derby-stat-label">Điểm Derby tuần${o?"":` · Nhà ${be(a)}`}</span>
              <strong class="hs-derby-stat-val">${s.points.toLocaleString("vi-VN")} / ${s.maxPoints.toLocaleString("vi-VN")} đ</strong>
            </div>
            <div class="hs-derby-score-bar" role="progressbar" aria-label="Điểm Derby tuần" aria-valuemin="0" aria-valuemax="${s.maxPoints}" aria-valuenow="${s.points}">
              <div class="hs-derby-score-fill" style="width:${g}%"></div>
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
          ${f?`<button type="button" id="btnDerbyUnlockBonus" class="hs-derby-btn hs-derby-btn-gold">⏳ Mở thêm nhiệm vụ #8 (${ra} Cát)</button>`:""}
        </div>
      </header>

      ${yo(s.points,i.claimedMilestones,r)}

      ${vo(i.activeTask,t,s.tasksCompleted,s.maxTasks,s.bonusSlotUnlocked)}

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
  `}function So(e,t,i){const s=e.root.querySelector("#questDialog");switch(t){case"owl_order":e.activeQuestTab="orders",i();return;case"cargo_crate":s?.close(),e.openWorkshopDialog("cargo");return;case"minigame_win":case"molly_supply":s?.close(),e.openLastPlayedMinigame();return;case"harvest_crop":s?.close(),e.showToast("🌾 Chạm các thửa ruộng chín ngoài thung lũng để thu hoạch!","🌾");return;case"pasture_harvest":s?.close(),e.showToast("🐾 Chạm Đồng Cỏ Thú đã sẵn sàng trên bản đồ để thu hoạch!","🐾");return;case"workshop_batch":s?.close(),e.showToast("🥧 Chạm các Xưởng Chế Biến trên bản đồ để thu hoạch mẻ bánh!","🥧");return;case"visitor_sale":s?.close(),e.showToast("🪙 Chạm Khách Ghé Cổng gần Quầy Ven Đường để bán hàng!","🪙");return}}function $o(e,t){if(typeof window>"u"||typeof window.setInterval!="function")return;const i=yt.get(e);if(i&&(window.clearInterval(i),yt.delete(e)),!(e.querySelector("[data-derby-countdown-end]")!==null))return;const n=window.setInterval(()=>{const a=e.closest("dialog");if(!e.isConnected||!e.querySelector(".hs-derby-panel")||a&&!a.open){window.clearInterval(n),yt.delete(e);return}const c=Date.now();let o=!1;e.querySelectorAll("[data-derby-countdown-end]").forEach(l=>{const g=Number(l.dataset.derbyCountdownEnd);if(!Number.isFinite(g))return;const f=Math.max(0,Math.ceil((g-c)/1e3));l.textContent=ie(f),f<=0&&(o=!0)}),o&&(window.clearInterval(n),yt.delete(e),t())},1e3);yt.set(e,n)}function wo(e,t,i){e.querySelector("#btnDerbyOpenFarmLb")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openLeaderboardDialog("farm","valley")}),e.querySelector("#btnDerbyOpenHouseCup")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openHouseCupIntroDialog()}),e.querySelector("#btnDerbyUnlockBonus")?.addEventListener("click",()=>{const s=bn(t.sim);s.ok||t.showToast(s.msg,"⏳"),t.refreshHeader(),i()}),e.querySelectorAll("[data-derby-claim-milestone]").forEach(s=>{s.addEventListener("click",()=>{const n=Number(s.dataset.derbyClaimMilestone);if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)return;const a=un(t.sim,n);a.ok||t.showToast(a.msg,"🎁"),t.refreshHeader(),i()})}),e.querySelector("#btnDerbyCompleteActive")?.addEventListener("click",()=>{const s=yn(t.sim);s.ok||t.showToast(s.msg,"🏆"),t.refreshHeader(),i()}),e.querySelector("#btnDerbyAbandonActive")?.addEventListener("click",()=>{const s=vn(t.sim);s.ok||t.showToast(s.msg,"✕"),i()}),e.querySelectorAll("[data-derby-jump]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyJump;n&&So(t,n,i)})}),e.querySelectorAll("[data-derby-accept]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyAccept??"";if(!n)return;const a=hn(t.sim,n);a.ok||t.showToast(a.msg,"🏆"),i()})}),e.querySelectorAll("[data-derby-trash]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyTrash??"";if(!n)return;const a=fn(t.sim,n);a.ok||t.showToast(a.msg,"🧹"),i()})}),e.querySelectorAll("[data-derby-restore]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyRestore??"";if(!n)return;const a=Sn(t.sim,n);a.ok||t.showToast(a.msg,"⏳"),t.refreshHeader(),i()})}),$o(e,i)}function rl(e,t){t&&(e.activeFeastTab=t),e.closeHudPopovers(),gs(e);const i=e.root.querySelector("#harvestFeastDialog");i&&!i.open&&i.showModal()}function cl(e){const t=e.sim.getHarvestFeastActivePerks().endlessChestsAvailable,i=Ts(e),s=e.sim.getClaimableHarvestFeastCount()+t+i,n=e.root.querySelector("#badgeFeastCount");n&&(s>0?(n.textContent=String(s),n.classList.remove("hidden")):n.classList.add("hidden"));const a=e.root.querySelector("#badgeManageFeastCount");a&&(s>0?(a.textContent=String(s),a.classList.remove("hidden")):a.classList.add("hidden"))}function dl(e,t){const i=e.root.querySelector("#ribbonUnveilToastCard");i&&(i.innerHTML=`
      <div class="ribbon-unveil-banner-inner">
        <img src="/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="ribbon-unveil-banner-art" />
        <div class="ribbon-unveil-banner-body">
          <div class="ribbon-unveil-banner-kicker">🎀 ${p(t.speakerEmoji)} ${p(t.speakerName)}</div>
          <div class="ribbon-unveil-banner-title">${p(t.buildingName)}</div>
          <div class="ribbon-unveil-banner-rewards">${t.bonusSickle>0?`+${t.bonusSickle.toLocaleString("vi-VN")} 🪙 • +${t.bonusXp.toLocaleString("vi-VN")} ⭐ • +${t.feastPoints} 🍁`:"Thưởng khánh thành chỉ nhận một lần cho mỗi loại công trình"}</div>
        </div>
      </div>
    `,i.classList.remove("hidden"),e.ribbonBannerTimer&&window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=window.setTimeout(()=>{i.classList.add("hidden"),e.ribbonBannerTimer=0},5200))}const xo={"🔥":"beast_phoenix","🎀":"prop_ribbon_unveil","🎄":"yule_blue_spruce_starlight","💰":"ui_icon_golden_sickle","🐸":"ui_icon_frog_choc","👑":"ui_trophy_cup","🧪":"ui_icon_herb_elixir"};function Jt(e){const t=xo[e];return t?Z(t):p(e)}const To={luna:"crest-ravenclaw",dumbledore:"staff_wizard"};function gs(e){const t=e.root.querySelector("#harvestFeastDialogContent");if(!t)return;const i=t.dataset.activeFeastTab??"",s=gt(t),n=Date.now(),a=e.activeFeastTab==="fair"?"fair":"feast",c=e.sim.ensureHarvestFeast(),o=e.sim.getHarvestFeastActivePerks(),l=new Set(c.claimedTiers),g=st[st.length-1]?.pointsRequired??3e3,f=Math.min(100,Math.round(c.points/Math.max(1,g)*100)),h=e.sim.getClaimableHarvestFeastCount(),R=h+o.endlessChestsAvailable,r=e.sim.ensureCountyFair(n),v=Ts(e,n),b=`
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
          <span class="nb-tab-ico">${Z("res_festival_leaf")}</span>
          <span>Đại Tiệc Mùa Gặt</span>
          <span class="nb-tab-badge">${R>0?`${R} sẵn`:`${c.points}/${g}`}</span>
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
          <span class="nb-tab-ico">${Z("prop_ribbon_unveil")}</span>
          <span>Hội Chợ &amp; Đa Nhiệm</span>
          <span class="nb-tab-badge">${v>0?`${v} sẵn`:`${r.dailyRibbons}/300`}</span>
        </button>
      </div>
    `,L=()=>{t.querySelectorAll("[data-feast-tab]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.feastTab==="fair"?"fair":"feast";e.activeFeastTab!==S&&(e.activeFeastTab=S,gs(e))})})};if(a==="fair"){t.innerHTML=`${b}${eo(e,n)}`,t.dataset.activeFeastTab="fair",Ye(t,s,!!(i&&i!=="fair")),L(),so(t,e,()=>gs(e));return}const I=st.every(d=>l.has(d.tier)),$=st.find(d=>c.points<d.pointsRequired),T=$??st.find(d=>!l.has(d.tier)),E=`
      <section class="hs-feast-perks-card" aria-label="Đặc quyền Đại Tiệc Mùa Gặt">
        <div class="hs-feast-perks-head">
          <strong>⭐ 3 Đặc Quyền Mùa Tiệc</strong>
          <span class="hs-glance-chip" title="Mở tự động khi nhận thưởng các bậc 10, 20 và 30">🔓 Bậc 10 · 20 · 30</span>
        </div>
        <div class="hs-feast-perks-grid">
          ${o.perks.map(d=>`
              <div class="hs-feast-perk-pill ${d.active?"is-active":"is-locked"}" title="${p(d.descVi)}">
                <div class="hs-feast-perk-top">
                  <span class="hs-feast-perk-tier">${d.tierRequired===20?Z("molly_apple_bakery"):Jt(d.icon)} Bậc ${d.tierRequired}</span>
                  <span class="hs-feast-perk-state">${d.active?"✓ Đang bật":"🔒 Chưa mở"}</span>
                </div>
                <div class="hs-feast-perk-desc">${p(d.descVi)}</div>
              </div>
            `).join("")}
        </div>
      </section>
    `,u=Math.min(100,Math.round(o.endlessPoints/Math.max(1,o.endlessChestCost)*100)),k=o.endlessUnlocked&&(o.endlessChestsAvailable>0||!!e.sim.state.sandboxMode),N=o.endlessUnlocked?`
        <section class="hs-feast-endless-card" aria-label="Rương Mùa Gặt Vô Tận">
          <div class="hs-feast-endless-top">
            <div>
              <div class="hs-feast-endless-title">🎁 Rương Mùa Gặt Vô Tận</div>
              <div class="hs-feast-endless-sub hs-glance-strip" title="Mỗi ${o.endlessChestCost} điểm Đại Tiệc dư mở 1 rương: +65 Sickle, +1 Phân Ủ, +1 Bình Sương Mai, +1 Cát Thời Gian">
                <span class="hs-glance-chip">🍁 ${o.endlessChestCost}/rương</span>
                <span class="hs-glance-chip is-gold">🪙 +65</span>
                <span class="hs-glance-chip">🌿 +1</span>
                <span class="hs-glance-chip">${Z("ui_icon_herb_elixir")} +1</span>
                <span class="hs-glance-chip">⏳ +1</span>
                <span class="hs-glance-chip is-ok">✓ ×${o.endlessChestsClaimed}</span>
              </div>
            </div>
            <button
              id="btnClaimEndlessFeastChest"
              type="button"
              class="brass-btn ${k?"gold-cta":""}"
              ${k?"":"disabled"}
            >
              🎁 Mở Rương${o.endlessChestsAvailable>1?` (×${o.endlessChestsAvailable})`:""}
            </button>
          </div>
          <div class="hs-feast-endless-meter-row">
            <div class="quest-bar" style="flex:1;margin:0;">
              <div class="quest-bar-fill" style="width:${u}%"></div>
            </div>
            <strong class="hs-feast-endless-pts">${o.endlessPoints.toLocaleString("vi-VN")} / ${o.endlessChestCost} 🍁</strong>
          </div>
        </section>
      `:"",A=st.map(d=>{const S=l.has(d.tier),C=c.points>=d.pointsRequired&&!S,B=wi(d),P=d.tier%5===0;return`
        <article class="feast-tier-card ${S?"is-claimed":C?"is-claimable":"is-locked"} ${P?"is-grand":""}">
          <div class="feast-tier-badge">
            <span class="feast-tier-num">#${d.tier}</span>
            <span class="feast-tier-pts">🍁 ${d.pointsRequired.toLocaleString("vi-VN")}</span>
          </div>
          <div class="feast-tier-main">
            <div class="feast-tier-title">
              <span>${Jt(d.icon)} ${p(d.titleVi)}</span>
              ${P?'<span class="feast-grand-pill">Mốc lớn</span>':""}
            </div>
            <div class="feast-tier-reward">${p(B)}</div>
          </div>
          <div class="feast-tier-cta">
            ${S?'<span class="feast-claimed-pill">✓</span>':C?`<button type="button" data-claim-feast-tier="${d.tier}" class="brass-btn gold-cta">🎁 Nhận</button>`:`<span class="feast-need-pill">Còn ${(d.pointsRequired-c.points).toLocaleString("vi-VN")} 🍁</span>`}
          </div>
        </article>
      `}).join("");t.innerHTML=`
      ${b}
      <div class="feast-hero-banner">
        <div class="feast-hero-top">
          <div>
            <div class="feast-hero-kicker">🍲 MÙA ${c.seasonCycle}</div>
            <div class="feast-hero-points">🍁 ${c.points.toLocaleString("vi-VN")} / ${g.toLocaleString("vi-VN")}</div>
            <div class="feast-hero-sub hs-glance-strip">
              ${I?'<span class="hs-glance-chip is-ok">🎉 30/30 Bậc</span>':$?`<span class="hs-glance-chip is-gold">🎯 #${$.tier} · 🍁 ${$.pointsRequired.toLocaleString("vi-VN")}</span>`:T?`<span class="hs-glance-chip is-ok">🎁 Sẵn nhận #${T.tier}</span>`:""}
            </div>
          </div>
          <div class="feast-hero-actions">
            ${h>0?`<button id="btnFeastClaimAll" type="button" class="brass-btn gold-cta">🎁 Nhận (${h})</button>`:""}
            ${I?`<button id="btnFeastNextSeason" type="button" class="brass-btn gold-cta">✨ Mùa ${c.seasonCycle+1}</button>`:""}
          </div>
        </div>
        <progress class="ts-build-progress feast-progress-bar" max="100" value="${f}" aria-label="Tiến độ Đại Tiệc Mùa Gặt"></progress>
        <div class="feast-earn-guide hs-glance-strip" aria-label="Điểm Đại Tiệc theo hoạt động">
          <span class="hs-glance-chip" title="Thu hoạch ruộng &amp; đồng cỏ: +5 đến +7 điểm">🌾 +5~7🍁</span>
          <span class="hs-glance-chip" title="Thu hoạch mẻ bánh &amp; đặc sản xưởng: +10 điểm">🥧 +10🍁</span>
          <span class="hs-glance-chip" title="Trả lời đúng tại Học Viện Thần Chú: +12 điểm">🪄 +12🍁</span>
          <span class="hs-glance-chip" title="Giao Đơn Hàng Cú: +22 điểm">🦉 +22🍁</span>
          <span class="hs-glance-chip" title="Lễ Cắt Băng Khánh Thành công trình mới: +25 điểm">${Z("prop_ribbon_unveil")} +25🍁</span>
          <span class="hs-glance-chip" title="Thắng ván Bùa Gặt hoặc Khảo Thí: +28 đến +40 điểm">🧩 +28~40🍁</span>
        </div>
      </div>

      ${E}
      ${N}

      ${(()=>{const d=e.sim.getActiveSeasonalFestivalDef()??ki.lunar_tet,S=Ci(e.sim.state),m=xi(),C=S.lastLiXiClaimDayKey===m,B=e.sim.getActiveFestival()===d.festival,P=[["lunar_tet","🏮 Tết Việt"],["mid_autumn","🥮 Trung Thu"],["halloween","🎃 Halloween"],["christmas",`${Z("yule_blue_spruce_starlight")} Giáng Sinh`]].map(([V,y])=>{const D=d.festival===V;return`<button type="button" data-feast-switch-fest="${V}" class="brass-btn ${D?"gold-cta":""}" style="font-size:12px;padding:3px 8px;">${y}</button>`}).join(""),U=d.tasks.map(V=>{const y=S.claimedTaskIds.includes(V.id),D=e.sim.getSeasonalFestivalTaskProgress(V.id),M=!y&&(e.sim.state.sandboxMode||D>=V.target);return`
              <div class="quest-card-mini" style="margin-top:6px;" title="${p(V.descVi)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${Jt(d.icon)} ${p(V.titleVi)}</div>
                    <div class="hs-glance-strip" style="margin-top:3px;">
                      <span class="hs-glance-chip ${D>=V.target?"is-ok":""}">${Math.min(D,V.target)}/${V.target}</span>
                      <span class="hs-glance-chip is-gold">🪙 +${V.rewardSickle}</span>
                      ${V.rewardStars?`<span class="hs-glance-chip is-gold">🌟 +${V.rewardStars}</span>`:""}
                    </div>
                  </div>
                  ${y?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-seasonal-task="${V.id}" ${M?"":"disabled"} class="brass-btn ${M?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận</button>`}
                </div>
              </div>
            `}).join("");return`
          <section class="quest-card-mini" style="margin-bottom:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div>
                <div style="font-size:13px;font-weight:700;">${p(d.kickerVi)}</div>
                <div style="font-size:12px;color:var(--ink-soft);">${p(d.buffSummaryVi)}</div>
              </div>
              ${d.hasDailyLiXi&&B?`<button id="btnClaimTetLiXi" type="button" ${C?"disabled":""} class="brass-btn ${C?"":"gold-cta"}" style="font-size:12px;padding:4px 10px;">${C?"✓ Đã nhận Lộc Xuân":"🏮 Nhận Lộc Xuân (+68 Sickle)"}</button>`:""}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;">${P}</div>
            ${U}
          </section>
        `})()}

      <div class="feast-tier-list" role="list">
        ${A}
      </div>
    `,t.dataset.activeFeastTab="feast",Ye(t,s,!!(i&&i!=="feast")),L(),t.querySelector("#btnFeastClaimAll")?.addEventListener("click",()=>{const d=e.sim.claimAllHarvestFeastTiers();e.showToast(d.msg,d.ok?"🍁":"⏳"),e.refreshAll()}),t.querySelector("#btnFeastNextSeason")?.addEventListener("click",()=>{const d=e.sim.startNextHarvestFeastCycle();e.showToast(d.msg,d.ok?"✨":"🍁"),e.refreshAll()}),t.querySelector("#btnClaimEndlessFeastChest")?.addEventListener("click",()=>{const d=e.sim.claimEndlessHarvestFeastChest();d.ok||e.showToast(d.msg,"🍁"),e.refreshAll()}),t.querySelectorAll("[data-claim-feast-tier]").forEach(d=>{d.addEventListener("click",()=>{const S=Number(d.dataset.claimFeastTier);if(!Number.isFinite(S))return;const m=e.sim.claimHarvestFeastTier(S);e.showToast(m.msg,m.ok?"🎁":"🍁"),e.refreshAll()})}),t.querySelectorAll("[data-feast-switch-fest]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.feastSwitchFest;e.sim.state.settings.activeFestival=S,e.sim.saveToStorage(),e.refreshAll()})}),t.querySelectorAll("[data-claim-seasonal-task]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.claimSeasonalTask??"";if(!S)return;const m=e.sim.claimSeasonalFestivalTask(S);e.showToast(m.msg,m.ok?"🏮":"⏳"),e.refreshAll()})}),t.querySelector("#btnClaimTetLiXi")?.addEventListener("click",()=>{const d=e.sim.claimDailyTetLiXi();e.showToast(d.msg,d.ok?"🏮":"⏳"),e.refreshAll()})}function pl(e){const t=e.root.querySelector("#financeDialogContent"),i=e.sim.state.finance,s=i.gateRevenue+i.ticketRevenue+i.shopRevenue+i.harvestRevenue,n=i.staffWagesPaid+i.constructionSpent,a=s-n,c=e.sim.getHourlyStaffWage();t.innerHTML=`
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
    `,Ba(t.querySelector("#hpvnExchange"),e)}function $a(e){const t=wt();return Pa().then(i=>{const s=e.root.querySelector("#albumDialog");i!==t&&s?.open&&e.activeAlbumTab==="cup"&&He(e);const n=e.root.querySelector("#houseCupIntroDialog");return i!==t&&n?.open&&Ca(e),i})}const wa={match3:{nameVi:"Bùa Gặt",spriteIcon:"/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp"},caro:{nameVi:"Dò Mìn",spriteIcon:"/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1"},sudoku:{nameVi:"Số Học",spriteIcon:"/trang-trai-hang-soc/sprites/m3_piece_scroll.webp"},chess:{nameVi:"Bắn Cá",spriteIcon:"/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2"},blocks:{nameVi:"Sinh Vật",spriteIcon:"/trang-trai-hang-soc/sprites/beast_niffler.webp"},jigsaw:{nameVi:"Tranh Ghép",spriteIcon:"/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp"},farm:{nameVi:"Nông Trại",spriteIcon:"/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"},derby:{nameVi:"Nông Trại",spriteIcon:"/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"}};function ms(e,t){if(t==="match3")e.openMatch3Dialog();else if(t==="farm"){const i=e.sim.getFarmScoreSummary();e.showToast(`🌾 Nông Trại · Mốc #${i.currentMilestone} (${i.milestoneXp}/${i.milestoneXpRequired} XP) · Mốc tuần ${i.weeklyMilestonesCleared}/${i.minMilestonesForHouseCup}!`,"🌾")}else if(t==="derby"){e.activeQuestTab="derby",fe(e);const i=e.root.querySelector("#questDialog");i&&!i.open&&i.showModal()}else e.openPuzzleArcadeDialog(t)}function ko(e,t,i,s=!1){const n=hs();if(n.length===0)return"";const a=Oa(),c=n.map(o=>{const l=wa[o.id],g=o.id==="derby",f=o.id==="farm",h=g?Fa:a,R=g?"việc tuần":f?"mốc tuần":"màn tuần",r=g?"việc":f?"mốc":"màn",v=o.byHouse[e],b=Math.max(0,Math.floor(i?.[o.id]??0)),L=!t&&o.leaderHouse!==null&&v?.rank===1&&v.rawPoints>0,I=o.leaderHouse?`<span class="hs-cup-disc-lead" data-house="${o.leaderHouse}">
            <img class="hs-cup-disc-crest" src="/trang-trai-hang-soc/sprites/crest-${o.leaderHouse.toLowerCase()}.webp" alt="" width="16" height="16">
            <span>${o.leaderHouse}</span>
            <strong>${o.leaderRawPoints.toLocaleString("vi-VN")}</strong>
          </span>`:'<span class="hs-cup-disc-lead is-empty">Chưa có đội dẫn đầu</span>';let $="Chưa phân Nhà";return!t&&v&&(v.rawPoints<=0?b>0&&b<h?$=s?`Bạn: ${b}/${h} ${R} · +0 đ`:`Bạn: ${b}/${h} ${R} · +0 Cúp`:b>=h?$=`Nhà bạn: 0 đ · Bạn ${b} ${R}`:$=s?"Nhà bạn: 0 đ":"Nhà bạn: 0 đ (+0 Cúp)":v.rank===1?s?$=b>0&&b<h?`Hạng 1 · ${v.rawPoints.toLocaleString("vi-VN")} đ · Bạn ${b}/${h} ${r}`:`Hạng 1 · ${v.rawPoints.toLocaleString("vi-VN")} đ`:$=b>0&&b<h?`Hạng 1 · +${v.cupPoints} đ · Bạn ${b}/${h} ${r}`:`Hạng 1 · +${v.cupPoints} đ Cúp`:$=s?`Hạng ${v.rank} (${v.rawPoints.toLocaleString("vi-VN")} đ) · Kém ${v.gapToFirst.toLocaleString("vi-VN")}`:`Hạng ${v.rank} (+${v.cupPoints} đ) · Kém ${v.gapToFirst.toLocaleString("vi-VN")}`),`
        <button type="button" class="hs-cup-disc-card${L?" is-leading":""}" data-cup-play="${o.id}">
          <span class="hs-cup-disc-head">
            <img class="hs-cup-disc-ico" src="${l.spriteIcon}" alt="" width="22" height="22">
            <strong class="hs-cup-disc-name">${l.nameVi}</strong>
            <span class="hs-cup-disc-cta">Đua</span>
          </span>
          ${I}
          <span class="hs-cup-disc-me">${$}</span>
        </button>`}).join("");return`
    <div class="hs-cup-disciplines">
      <div class="hs-cup-disc-title-row hs-glance-strip">
        <span class="hs-cup-kicker">⚔️ ${n.length} môn Cúp Nhà</span>
        <span class="hs-glance-chip" title="Chạm vào từng môn để vào thi đấu ghi điểm cho Nhà">👆 Chạm để đua</span>
      </div>
      <div class="hs-cup-disc-grid">${c}</div>
    </div>`}function xa(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cup-play]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.cupPlay;!n||!(n in wa)||(i.root.querySelector(t)?.close(),ms(i,n))})})}function Co(e,t,i){const[s,n]=ta(t?null:e),a=s.isPlayerAlliance?s:n.isPlayerAlliance?n:null,c=_a(),o=c?.windowWeeks??3,l=As(c?.multiplierCap??2.5),g=(R,r)=>{const[v,b]=R.houses,L=R.balanceMultiplier>1.005,I=L?As(R.balanceMultiplier):"",$=L?`<span class="hs-cup-ally-mult" title="Hệ số cân bằng quân số khóa đầu tuần (TB ${o} tuần, tối đa ${l}×)">×${I} cân quân số</span>`:"",T=i&&L&&R.rawPoints>0?` · Gốc ${R.rawPoints.toLocaleString("vi-VN")} đ`:"";return`
      <div class="hs-cup-ally-side${R.isPlayerAlliance?" is-mine":""}" data-slot="${r}">
        <div class="hs-cup-ally-head">
          <span class="hs-cup-ally-crests">
            <img src="/trang-trai-hang-soc/sprites/crest-${v.toLowerCase()}.webp" alt="${v}" width="22" height="22">
            <img src="/trang-trai-hang-soc/sprites/crest-${b.toLowerCase()}.webp" alt="${b}" width="22" height="22">
          </span>
          <strong class="hs-cup-ally-pts">${i?`${R.points.toLocaleString("vi-VN")} đ`:"…"}</strong>
        </div>
        <div class="hs-cup-ally-name">${p(R.nameVi)}${R.isPlayerAlliance?'<span class="hs-cup-ally-badge">Liên minh bạn</span>':""}${$}</div>
        <div class="hs-cup-ally-houses">${v} + ${b}${T}</div>
      </div>`},f=Math.max(12,Math.min(88,s.sharePercent)),h=a?.allyHouse?`<div class="hs-cup-ally-foot hs-glance-strip"><span class="hs-glance-chip is-ok">🤝 Đồng minh tuần này: Nhà ${a.allyHouse}</span></div>`:"";return`
    <div class="hs-cup-alliances">
      <div class="hs-cup-ally-title-row">
        <span class="hs-cup-kicker">Liên Minh Tuần Này (2 vs 2)</span>
      </div>
      <div class="hs-cup-ally-vs">
        ${g(s,"a")}
        <span class="hs-cup-ally-divider" aria-hidden="true">VS</span>
        ${g(n,"b")}
      </div>
      <div class="hs-cup-tugbar" aria-hidden="true">
        <i class="is-a" style="width:${f}%"></i>
        <i class="is-b" style="width:${100-f}%"></i>
      </div>
      ${h}
    </div>`}function Ta(e,t,i){const s={},n=Ra();if(e){const a=["match3","caro","sudoku","chess","blocks","jigsaw","farm"];for(const c of a){const o=e[c]?.weekly;o&&o.weekKey===n&&o.stagesCleared>0&&(s[c]=Math.floor(o.stagesCleared))}}return i&&i.weeklyWeekKey===n&&i.weeklyMilestonesCleared>0&&(s.farm=Math.max(s.farm??0,Math.floor(i.weeklyMilestonesCleared))),t&&t.weekKey===n&&t.tasksCompleted>0&&(s.derby=Math.floor(t.tasksCompleted)),s}function ka(e,t,i,s){const n=hs(),a=t?.mode==="f2",c=a||t?.mode==="medals"||n.length>0,o=c?Na():null,l=["Gryffindor","Slytherin","Ravenclaw","Hufflepuff"].map(u=>({house:u,pts:Ia(u),firsts:o?.[u]??0})).sort((u,k)=>k.pts-u.pts||k.firsts-u.firsts),g=Math.max(1,l[0].pts),f=t?.house===null,h=u=>`${u.toLocaleString("vi-VN")} đ`,R=l.map(u=>{const k=!f&&u.house===e,N=c&&u.firsts>0?`<span class="hs-cup-medals">${u.firsts} nhất môn</span>`:"",A=`${u.house}${k?'<span class="hs-cup-you">Nhà bạn</span>':""}${N}`,d=`<img class="hs-cup-crest" src="/trang-trai-hang-soc/sprites/crest-${u.house.toLowerCase()}.webp" alt="" width="32" height="32">`,S=Math.round(u.pts/g*100);return`
        <li class="hs-cup-row" data-house="${u.house}" data-mine="${k}">
          ${d}
          <span class="hs-cup-name">${A}</span>
          <span class="hs-cup-pts">${t?h(u.pts):"…"}</span>
          <span class="hs-cup-bar"><i style="width:${S}%"></i></span>
        </li>`}).join(""),r=t?.perTier??300,v=Math.min(r,t?.memberBank??0),b=Co(e,f,t),[L,I]=ta(f?null:e),$=L.isPlayerAlliance?L:I.isPlayerAlliance?I:null,T=Da({cup:t,leadingAlliance:L,playerAlliance:$,noHouse:f,localPlays:i}),E=c?ko(e,f,s,a):"";return{alliancesHtml:b,prizeBannerHtml:T,listHtml:R,disciplinesHtml:E,isMedalMode:c,noHouse:f,perTier:r,bank:v}}function Mo(e){e.hasShownHouseCupIntro=!0,e.closeHudPopovers(),Ca(e);const t=e.root.querySelector("#houseCupIntroDialog");t&&!t.open&&t.showModal()}function Ca(e){const t=e.root.querySelector("#houseCupIntroDialogContent");if(!t)return;const i=e.sim.getPlayerHouse(),s=wt();$a(e).catch(()=>{});const{alliancesHtml:n,prizeBannerHtml:a,listHtml:c,disciplinesHtml:o,isMedalMode:l,noHouse:g,perTier:f,bank:h}=ka(i,s,e.sim.state.minigamePlays,Ta(e.sim.state.minigameLeaderboard?.records,e.sim.state.weeklyDerby,e.sim.state.farmScore)),R=s?.memberTier??1,r=s?.memberDailyCap??0,v=s?.memberTodayPoints??0,b=hs(),L=b.some(E=>E.id==="farm"||E.id==="derby"),I=g?"/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/trang-trai-hang-soc/sprites/crest-${i.toLowerCase()}.webp`,$=l&&(s?.unlimited||r===0)?`Hôm nay: ${v.toLocaleString("vi-VN")} đ`:`Hôm nay: ${v.toLocaleString("vi-VN")}${r>0?`/${r.toLocaleString("vi-VN")}`:""} đ`,T=g?"Chưa phân Nhà":s?`${$} · Cúp Đợt ${R}: ${h.toLocaleString("vi-VN")}/${f.toLocaleString("vi-VN")} đ`:"Đang tải…";t.innerHTML=`
    <div class="hs-cup hs-cup-intro">
      <div class="hs-cup-intro-hero" data-house="${g?"":p(i)}">
        <img class="hs-cup-intro-crest" src="${I}" alt="" width="40" height="40" />
        <div class="hs-cup-intro-copy">
          <span class="hs-cup-kicker">${s?.weekKey?`Mùa giải Tuần ${p(s.weekKey)}`:"Cúp 4 Nhà"}</span>
          <strong class="hs-cup-intro-title">${g?"Chưa phân Nhà trên HPVN":`Nhà ${p(i)}`}</strong>
          <span class="hs-cup-intro-sub">${T}</span>
        </div>
      </div>

      ${n}
      ${a}
      <ol class="hs-cup-list hs-cup-intro-standings">${c}</ol>
      ${o}

      <div class="hs-dlg-actions">
        <button id="btnCupIntroPlay" type="button" class="brass-btn">Thi đấu ngay</button>
        ${L?"":'<button type="button" data-cup-play="derby" class="brass-btn">🏆 Derby</button>'}
        <button id="btnCupIntroClose" type="button" class="brass-btn gold-cta">Vào trang trại</button>
      </div>
    </div>
  `,t.querySelector("#btnCupIntroClose")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close()}),t.querySelector("#btnCupIntroPlay")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close();const E=e.sim.getLastPlayedMinigame();if(l){const u=new Set(b.map(k=>k.id));if(E!=="seedquiz"&&u.has(E)){ms(e,E);return}if(!g&&b.length>0){const k=b.filter(N=>(N.byHouse[i]?.rank??4)>1).sort((N,A)=>(N.byHouse[i]?.gapToFirst??0)-(A.byHouse[i]?.gapToFirst??0));if(k.length>0){ms(e,k[0].id);return}}}E==="caro"||E==="sudoku"||E==="chess"||E==="blocks"||E==="jigsaw"?e.openPuzzleArcadeDialog(E):e.openMatch3Dialog()}),xa(t,"#houseCupIntroDialog",e)}function He(e){const t=e.root.querySelector("#albumDialogContent"),i=t.dataset.activeAlbumTabSig??"",s=`${e.activeAlbumTab}:${e.activeProfileSubTab}`,n=gt(t),a=e.sim.homeStateWhileVisiting??e.sim.state;e.sim.checkAndToastAchievements();const c=Is(a),o=wn(a),l=Ut.filter(T=>{const E=c.achievements[T.id];return!!(E?.unlockedAt&&!E?.claimedAt)}).length,g=e.sim.getUnlockedLoginDayMax(a),f=jt.filter(T=>T.day<=g&&!c.claimedLoginDays.includes(T.day)).length,h=e.sim.evaluateCollectionAlmanac(),R=e.sim.getDecoCollectionBookSets(),r=R.filter(T=>T.canClaim).length,v=h.claimableCount+r,b=l+f+v,L=(T,E,u=0)=>`<button type="button" role="tab" data-atab="${T}" aria-selected="${e.activeAlbumTab===T}" class="hs-tab">${E}${u>0?`<span class="hs-tab-badge">${u}</span>`:""}</button>`,I=`
      <div class="hs-tabs" role="tablist" aria-label="Hồ Sơ, Cúp &amp; Xếp Hạng">
        ${L("profile","Hồ sơ",b)}${L("cup","Cúp Nhà")}${L("leaderboard","Xếp hạng")}
      </div>
    `;let $="";if(e.activeAlbumTab==="cup"){const T=e.sim.getPlayerHouse(),E=wt();$a(e).catch(()=>{});const{alliancesHtml:u,prizeBannerHtml:k,listHtml:N,disciplinesHtml:A,noHouse:d,perTier:S,bank:m}=ka(T,E,a.minigamePlays,Ta(a.minigameLeaderboard?.records,a.weeklyDerby,a.farmScore)),C=U=>`${U.toLocaleString("vi-VN")} đ`,B=(U,V,y,D,M="",q=!1)=>`
        <li class="hs-cup-row"${M?` data-house="${M}" data-mine="${q}"`:""}>
          <span></span>
          <span class="hs-cup-name">${V}</span>
          <span class="hs-cup-pts">${y}</span>
          ${D===null?"":`<span class="hs-cup-bar"><i style="width:${D}%"></i></span>`}
        </li>`,P=E?d?B("","Chưa phân Nhà trên HPVN","0 đ",null):B("","Hôm nay",C(E.memberTodayPoints),null)+B("",`Đợt ${E.memberTier}`,`${m} / ${C(S)}`,Math.round(m/S*100)):"";$=`
        <div class="hs-cup">
          <div class="hs-cup-kicker hs-cup-kicker-row hs-glance-strip">
            <span class="hs-glance-chip">📅 ${E?.weekKey?`Tuần ${p(E.weekKey)}`:"Đang tải…"}</span>
            ${!d&&E?`<span class="hs-glance-chip is-gold">🔥 ${C(E.memberTodayPoints)} hôm nay</span>`:""}
            ${!d&&E?`<span class="hs-glance-chip">🏆 Đợt ${E.memberTier}: ${m}/${S}</span>`:""}
            <button type="button" id="btnOpenLeaderboardFromCup" class="brass-btn hs-cup-info-btn" title="Mở Bảng Xếp Hạng chi tiết từng môn">🏆 BXH từng môn</button>
          </div>
          ${u}
          ${k}
          <ol class="hs-cup-list">${N}</ol>
          ${A}
          ${P?`<ul class="hs-cup-me">${P}</ul>`:""}
        </div>
      `}else if(e.activeAlbumTab==="leaderboard")$='<div id="leaderboardTabMount"></div>';else{const T=e.sim.getPlayerHouse(),u=wt()?.house===null,k=u?"/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/trang-trai-hang-soc/sprites/crest-${T.toLowerCase()}.webp`,N=u?"Chưa phân Nhà":T,A=(C,B,P=0)=>`<button type="button" role="tab" data-psub="${C}" aria-selected="${e.activeProfileSubTab===C}" class="lb-scope-pill ${e.activeProfileSubTab===C?"active":""}">${B}${P>0?`<span class="hs-tab-badge">${P}</span>`:""}</button>`;let d="";if(e.activeProfileSubTab==="achievements"){const C=Date.now(),B={farm:at(a,"farm",C),building:at(a,"building",C),puzzle:at(a,"puzzle",C),language:at(a,"language",C),social:at(a,"social",C),collection:at(a,"collection",C)},P=[["all","Tất cả"],["farm","Mùa vụ"],["building","Kiến trúc"],["puzzle","Khảo thí"],["language","Đa ngữ"],["social","Xã hội"],["collection","Sưu tầm"]],U=e.activeAchievementFilterCat??"all",V=Ut.filter(y=>U==="all"||y.category===U).slice().sort((y,D)=>{const M=q=>c.achievements[q]?.unlockedAt&&!c.achievements[q]?.claimedAt?1:0;return M(D.id)-M(y.id)});d=`
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <h3 class="hs-section-title" style="margin:0;">52 Thành tựu</h3>
              <span style="font-size:12px;font-weight:700;color:var(--ink-gold);">${o.unlocked}/${o.total} (${o.completionPct}%)</span>
              ${l>0?`<button id="btnClaimAllAchievements" type="button" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận tất cả (${l})</button>`:""}
            </div>
            <progress max="${o.total}" value="${o.unlocked}" style="width:100%;margin-bottom:8px;"></progress>
            <div class="lb-scope-pills" role="group" aria-label="Lọc thành tựu theo nhóm">
              ${P.map(([y,D])=>`<button type="button" data-ach-cat="${y}" aria-pressed="${U===y}" class="lb-scope-pill ${U===y?"active":""}">${D}</button>`).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${V.map(y=>{const D=c.achievements[y.id],M=!!D?.unlockedAt,q=!!D?.claimedAt,w=Math.min(y.target,Math.max(0,B[y.category]??0)),F=w.toLocaleString("vi-VN"),_=y.target.toLocaleString("vi-VN");return`
                <div class="aaa-ach-card" data-ach-card="${y.id}" data-unlocked="${M}">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                    <div style="min-width:0;flex:1;">
                      <div class="hs-card-title">${y.titleVi}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">${y.descVi} · <strong>+${y.rewardSickle} Sickle, +${y.rewardStars} 🌟</strong></div>
                      ${M?"":`<progress max="${y.target}" value="${w}" style="width:100%;max-width:220px;height:6px;margin-top:4px;"></progress>`}
                    </div>
                  </div>
                  <div data-ach-cta style="flex-shrink:0;text-align:right;">
                    ${q?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':M?`<button type="button" data-claim-ach="${y.id}" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận</button>`:`<span style="font-size:11px;font-weight:700;color:var(--ink-soft);">${F}/${_}</span>`}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="friendship"){const C=e.sim.getRealTimePeriod(),B=$s();d=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Phim cốt truyện</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
              ${xn.map(P=>{const U=a.level>=P.unlockLevel||e.sim.isHeadmasterPreview;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${P.titleVi}</div>
                    <div style="font-size:11px;color:var(--ink-soft);">Cấp ${P.unlockLevel}</div>
                    <button type="button" data-play-cutscene="${P.id}" ${U?"":"disabled"} class="brass-btn ${U?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${U?"Xem":`Cấp ${P.unlockLevel}`}
                    </button>
                  </div>
                `}).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${ga.map(P=>{const U=Tn(P.id,C),V=c.npcFriendship[P.id]??{villagerId:P.id,level:1,xp:0},y=V.level*60,D=V.lastTalkedDayKey===B,M=V.lastGiftedDayKey===B,q=Mi[P.id],w=!!V.claimedMilestones?.includes(5),F=!w&&(V.level>=5||a.sandboxMode);return`
                <div class="aaa-slot-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <strong class="hs-card-title">${P.nameVi}</strong>
                      <span style="font-size:12px;color:var(--ink-soft);"> · ${P.titleVi}</span>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:var(--berry);">Cấp ${V.level}/10 (${V.xp}/${y})</span>
                  </div>
                  <div style="font-size:12px;color:var(--ink-soft);">${U.activityVi}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" data-npc-talk="${P.id}" data-choice="0" ${D?"disabled":""} class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${D?"✓ Đã trò chuyện":"Trò chuyện (+35 XP)"}
                    </button>
                    ${D?"":`<button type="button" data-npc-talk="${P.id}" data-choice="1" class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">Gợi chuyện (+25 XP)</button>`}
                    ${w?`<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);align-self:center;">✓ ${p(q.keepsakeNameVi)}</span>`:`<button type="button" data-npc-keepsake="${P.id}" ${F?"":"disabled"} class="brass-btn ${F?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;" title="${p(q.keepsakeBonusVi)}">🎁 Kỷ vật Lv.5</button>`}
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                    ${M&&!a.sandboxMode?'<span style="font-size:11px;font-weight:700;color:var(--farm-green-text);">✓ Hôm nay đã tặng quà thân thiết</span>':q.favoriteGifts.map(_=>{const G=ce(_),z=e.sim.getFarmItemCount(_),K=a.sandboxMode||z>=1;return`<button type="button" data-npc-gift="${P.id}" data-gift-item="${_}" ${K?"":"disabled"} class="brass-btn ${K?"gold-cta":""}" style="min-height:34px;font-size:11px;padding:2px 8px;">💝 Tặng ${p(G.name)} (${a.sandboxMode?"∞":z})</button>`}).join("")}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="almanac"){const C=h,B=C.chapters.map(y=>{const D=Math.min(100,Math.round(y.discoveredCount/Math.max(1,y.totalCount)*100)),M=y.sampleEntries.map(q=>`<span class="owl-rew-pill ${q.unlocked?"xp":""}" style="opacity:${q.unlocked?"1":"0.45"};font-size:11px;">${q.icon} ${p(q.nameVi)}</span>`).join("");return`
              <div class="quest-card-mini" style="margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${y.icon} ${p(y.titleVi)}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">${p(y.subtitleVi)} · ${p(y.rewardLabelVi)}</div>
                  </div>
                  ${y.claimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-almanac="${y.id}" ${y.canClaim?"":"disabled"} class="brass-btn ${y.canClaim?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận chương</button>`}
                </div>
                <div class="quest-bar" style="margin:6px 0;"><div class="quest-bar-fill" style="width:${D}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;">${M}</div>
              </div>
            `}).join(""),P=`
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
              ${C.grandTrophyClaimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Danh hiệu vĩnh viễn</span>':`<button type="button" data-claim-almanac="grand_trophy" ${C.allChaptersClaimed||a.sandboxMode?"":"disabled"} class="brass-btn ${C.allChaptersClaimed||a.sandboxMode?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🏆 Nhận Đại Cúp</button>`}
            </div>
          </div>
        `,V=`
          <section class="hs-deco-book-section" aria-label="Sổ Bộ Sưu Tập Trang Trí">
            <div class="hs-deco-book-head">
              <h3 class="hs-section-title" style="margin:0;">🏆 Bộ Sưu Tập Trang Trí (${R.filter(y=>y.claimed).length}/${R.length})</h3>
              <span class="hs-glance-chip" title="Sở hữu đủ mốc trang trí của từng bộ để mở thưởng">🎁 Đủ mốc → Nhận thưởng</span>
            </div>
            <div class="hs-deco-book-grid">
              ${R.map(y=>{const D=Math.min(100,Math.round(y.owned/Math.max(1,y.milestoneTarget)*100));return`
                    <article class="hs-deco-book-card ${y.claimed?"is-claimed":y.canClaim?"is-ready":""}">
                      <div class="hs-deco-book-top">
                        <strong class="hs-deco-book-name">${y.emoji} ${p(y.titleVi)}</strong>
                        <span class="hs-deco-book-count">${y.owned}/${y.total}</span>
                      </div>
                      <div class="quest-bar" style="height:6px;margin:4px 0;">
                        <div class="quest-bar-fill" style="width:${D}%"></div>
                      </div>
                      <div class="hs-deco-book-foot">
                        <span class="hs-deco-book-rew">${p(y.rewardLabelVi)}</span>
                        ${y.claimed?'<span class="hs-deco-status is-claimed">✓ Đã nhận</span>':y.canClaim?`<button type="button" class="brass-btn gold-cta hs-deco-claim-btn" data-claim-deco-set="${p(y.id)}">🎁 Nhận Thưởng Bộ</button>`:`<span class="hs-deco-status is-locked">${y.owned}/${y.milestoneTarget} món</span>`}
                      </div>
                    </article>
                  `}).join("")}
            </div>
          </section>
        `;d=P+B+V}else d=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Điểm danh 7 ngày</h3>
            <div class="aaa-slot-grid">
              ${jt.map(C=>{const B=c.claimedLoginDays.includes(C.day),P=!B&&C.day<=g;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${C.titleVi}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">
                      +${C.galleons} Sickle · +${C.magicStars} 🌟${C.phoenixTalismans>0?` · +${C.phoenixTalismans} Bùa`:""}
                    </div>
                    ${B?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-login="${C.day}" ${P?"":"disabled"} class="brass-btn ${P?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                            ${P?"Nhận":"Chờ mở"}
                          </button>`}
                  </div>
                `}).join("")}
            </div>
          </div>
        `;const S=a.settings.strollRobeId??"burrow_classic",m=Li.map(C=>{const B=Ai[C],P=C===S;return`
          <button
            type="button"
            class="hs-robe-pill ${P?"is-active":""}"
            data-stroll-robe="${C}"
            aria-pressed="${P}"
          >
            <span class="hs-robe-swatch" style="background:${B.scarfPrimary};border-color:${B.scarfAccent};" aria-hidden="true"></span>
            <span>${p(B.labelVi)}</span>
          </button>
        `}).join("");$=`
        <div class="hs-profile-card" data-house="${p(T)}">
          <img class="hs-profile-crest" src="${k}" alt="" width="36" height="36" />
          <div class="hs-profile-info">
            <div class="hs-profile-head">
              <strong class="hs-profile-name">${p(a.parkName)}</strong>
              <span class="hs-profile-house">${p(N)}</span>
            </div>
            <div class="hs-profile-meta hs-glance-strip">
              <span class="hs-glance-chip">⭐ Lv.${a.level}</span>
              <span class="hs-glance-chip">${p(fs(a.level))}</span>
              <span class="hs-glance-chip is-gold">🌟 ${(a.match3?.stars??0).toLocaleString("vi-VN")}</span>
              <span class="hs-glance-chip">🏆 ${o.unlocked}/${o.total}</span>
            </div>
          </div>
        </div>
        <div class="hs-robe-bar" role="group" aria-label="Trang phục đi dạo Hang Sóc">
          <span class="hs-robe-bar-label">✨ Áo đi dạo:</span>
          <div class="hs-robe-pills">${m}</div>
        </div>
        <div class="lb-scope-pills hs-profile-subtabs" role="tablist" aria-label="Chi tiết hồ sơ">
          ${A("login7","Điểm danh",f)}${A("achievements","Thành tựu",l)}${A("friendship","Dân làng")}${A("almanac","Bách khoa",v)}
        </div>
        ${d}
      `}if(t.innerHTML=I+$,t.dataset.activeAlbumTabSig=s,Ye(t,n,!!(i&&i!==s)),e.activeAlbumTab==="leaderboard"){const T=t.querySelector("#leaderboardTabMount");e.leaderboardModal?e.leaderboardModal.render(T):(T&&(T.innerHTML='<p class="hs-lb-note">Đang tải…</p>'),e.getLeaderboardModal().then(E=>{E.configure(e.sim.getLastPlayedMinigame()),e.activeAlbumTab==="leaderboard"&&(E.render(),E.syncCloud())},()=>{}))}t.querySelector("#btnOpenLeaderboardFromCup")?.addEventListener("click",()=>{e.openLeaderboardDialog()}),t.querySelector("#btnOpenCupIntroFromTab")?.addEventListener("click",()=>{e.root.querySelector("#albumDialog")?.close(),Mo(e)}),xa(t,"#albumDialog",e),t.querySelectorAll("[data-atab]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.atab;e.activeAlbumTab=E,He(e),E==="leaderboard"&&e.leaderboardModal&&e.leaderboardModal.syncCloud()})}),t.querySelectorAll("[data-psub]").forEach(T=>{T.addEventListener("click",()=>{e.activeProfileSubTab=T.dataset.psub,He(e)})}),t.querySelectorAll("[data-stroll-robe]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.strollRobe,u=e.sim.setStrollRobe(E);e.showToast(u.msg,"✨"),t.querySelectorAll("[data-stroll-robe]").forEach(k=>{const N=k.dataset.strollRobe===u.robe.id;k.classList.toggle("is-active",N),k.setAttribute("aria-pressed",String(N))})})}),t.querySelector("#btnClaimAllAchievements")?.addEventListener("click",()=>{const T=e.sim.claimAllAchievements();e.showToast(T.msg,T.ok?"🎖️":"⚠️"),He(e)}),t.querySelectorAll("[data-ach-cat]").forEach(T=>{T.addEventListener("click",()=>{e.activeAchievementFilterCat=T.dataset.achCat||"all",He(e)})}),t.querySelectorAll("[data-claim-ach]").forEach(T=>{T.addEventListener("click",()=>{const E=String(T.dataset.claimAch),u=e.sim.claimAchievement(E);if(e.showToast(u.msg,u.ok?"🎖️":"⚠️"),!u.ok)return;const k=t.querySelector(`[data-ach-card="${E}"]`),N=k?.querySelector("[data-ach-cta]");if(k&&N){N.innerHTML='<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>',k.classList.remove("is-patched-pop"),k.offsetWidth,k.classList.add("is-patched-pop");const A=e.sim.homeStateWhileVisiting??e.sim.state,d=Is(A),S=Ut.filter(V=>{const y=d.achievements[V.id];return!!(y?.unlockedAt&&!y?.claimedAt)}).length,m=t.querySelector("#btnClaimAllAchievements");m&&(S>0?m.textContent=`Nhận tất cả (${S})`:m.remove());const C=t.querySelector('[data-psub="achievements"] .hs-tab-badge');C&&(S>0?C.textContent=String(S):C.remove());const B=e.sim.getUnlockedLoginDayMax(A),P=jt.filter(V=>V.day<=B&&!d.claimedLoginDays.includes(V.day)).length,U=t.querySelector('[data-atab="profile"] .hs-tab-badge');U&&(S+P>0?U.textContent=String(S+P):U.remove()),e.refreshHeader();return}He(e)})}),t.querySelectorAll("[data-play-cutscene]").forEach(T=>{T.addEventListener("click",()=>{e.playStoryCutscene(String(T.dataset.playCutscene))})}),t.querySelectorAll("[data-npc-talk]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcTalk,u=Number(T.dataset.choice)===1?1:0,k=e.sim.talkWithVillagerChoice(E,u);e.showToast(k.msg,k.ok?"💝":"☕"),He(e)})}),t.querySelectorAll("[data-npc-gift]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcGift,u=T.dataset.giftItem,k=e.sim.giftItemToVillager(E,u);e.showToast(k.msg,k.ok?"💝":"🧺"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-npc-keepsake]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcKeepsake,u=e.sim.claimVillagerKeepsake(E);e.showToast(u.msg,u.ok?"🎁":"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-almanac]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.claimAlmanac,u=e.sim.claimAlmanacChapterReward(E);e.showToast(u.msg,u.ok?"📚":"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-deco-set]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.claimDecoSet;if(!E)return;const u=e.sim.claimDecoCollectionSetReward(E);u.ok||e.showToast(u.msg,"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-login]").forEach(T=>{T.addEventListener("click",()=>{const E=e.sim.claimLoginDayReward(Number(T.dataset.claimLogin));e.showToast(E.msg,E.ok?"📅":"🔒"),He(e)})})}function fe(e){const t=e.root.querySelector("#questDialogContent");if(!t)return;const i=e.sim.ensureFarmBarn(),s=e.sim.getActiveStoryQuest(),n=e.sim.getStoryAutoActionPreview(),a=e.sim.getGardenQuestSummary(),c=e.sim.getReadyOwlOrdersCount(),o=(s?.completed?1:0)+a.readyCount+e.sim.state.dailyQuests.filter(m=>m.completed&&!m.claimed).length,l=e.sim.getWeeklyDerbySummary(),g=l.claimableMilestonesCount+(l.activeTaskReady?1:0);if(!e.selectedOwlOrderId||!i.owlOrders.some(m=>m.id===e.selectedOwlOrderId)){const m=i.owlOrders.find(C=>e.sim.canFulfillFarmOwlOrder(C));e.selectedOwlOrderId=(m??i.owlOrders[0])?.id??null}const f=`
      <div class="workshop-tabs" role="group" aria-label="Đơn Hàng Cú, Nhiệm Vụ &amp; Derby" style="margin-bottom:12px;">
        <button type="button" data-qtab="orders" data-active="${e.activeQuestTab==="orders"}" aria-pressed="${e.activeQuestTab==="orders"}" class="brass-btn">
          Đơn Cú <span class="nb-tab-badge">${c}/${i.owlOrders.length}</span>
        </button>
        <button type="button" data-qtab="quests" data-active="${e.activeQuestTab==="quests"}" aria-pressed="${e.activeQuestTab==="quests"}" class="brass-btn">
          Nhiệm Vụ ${o>0?`<span class="nb-tab-badge">${o}</span>`:""}
        </button>
        <button type="button" data-qtab="derby" data-active="${e.activeQuestTab==="derby"}" aria-pressed="${e.activeQuestTab==="derby"}" class="brass-btn">
          🏆 Derby ${g>0?`<span class="nb-tab-badge">${g}</span>`:""}
        </button>
      </div>
    `;if(e.activeQuestTab==="derby"){const m=t.dataset?.activeQuestTab,C=typeof t.scrollTop=="number"?t.scrollTop:0;t.innerHTML=f+fo(e),t.dataset&&(t.dataset.activeQuestTab="derby"),typeof t.scrollTop=="number"&&(t.scrollTop=m==="derby"?C:0),t.querySelectorAll("[data-qtab]").forEach(B=>{B.addEventListener("click",()=>{e.activeQuestTab=B.dataset.qtab,fe(e)})}),wo(t,e,()=>fe(e));return}if(t.dataset&&(t.dataset.activeQuestTab=e.activeQuestTab),e.activeQuestTab==="orders"){const m=Date.now();e.sim.tickTrashedOwlOrders(m);const C=i.owlOrders.find(q=>q.id===e.selectedOwlOrderId)??i.owlOrders[0],B=!!(C?.trashedUntilAt&&C.trashedUntilAt>m),P=C?e.sim.canFulfillFarmOwlOrder(C):!1,U=(i.deliveryStreak??0)%3,V=i.owlOrders.map(q=>{const w=C?.id===q.id,F=!!(q.trashedUntilAt&&q.trashedUntilAt>m),_=!F&&e.sim.canFulfillFarmOwlOrder(q),G=F?Math.max(1,Math.ceil((q.trashedUntilAt-m)/1e3)):0,z=q.portraitSprite||To[q.senderId]||(q.senderName.includes("Luna")?"crest-ravenclaw":void 0),K=z&&/^[a-z0-9_-]+$/i.test(z)?z:null,x=K?`<img src="/trang-trai-hang-soc/sprites/${K}.webp" alt="${p(q.senderName)}" class="owl-note-portrait" />`:`<span class="owl-note-emoji">${p(Re(q.portraitEmoji,q.senderName))}</span>`,H=F?`<span style="font-size:11px;font-weight:700;opacity:0.78;">⏳ ${pe(G)}</span>`:q.requirements.slice(0,3).map(j=>{const W=ce(j.itemId);return`<img src="${W.iconSrc}" alt="${p(W.name)}" title="${j.qty} ${p(W.name)}" class="owl-note-mini-item" />`}).join(""),O=e.sim.getOwlOrderSpotlightBonus(q);return`
            <button
              type="button"
              class="owl-pin-note ${w?"selected":""} ${_?"ready":""}"
              style="${F?"opacity:0.68;":""}"
              data-select-owl="${p(q.id)}"
            >
              <div class="owl-note-avatar-box">${x}</div>
              <div class="owl-note-info">
                <div class="owl-note-sender">${F?"Đang gọi đơn mới":p(q.senderName)}</div>
                <div class="owl-note-mini-row">${H}</div>
                ${!F&&q.isFeastMarquee?'<span class="owl-feast-tag">🎪 Tiệc</span>':""}
                ${!F&&O.hasSpotlight?'<span class="owl-spotlight-tag">🎪 +1🌿</span>':""}
              </div>
              ${_?'<span class="owl-ready-tick" aria-label="Đủ hàng">✓</span>':""}
            </button>
          `}).join(""),y=q=>{if(!q)return"";const w=Date.now();if(!!(q.trashedUntilAt&&q.trashedUntilAt>w)){const G=Math.max(1,Math.ceil((q.trashedUntilAt-w)/1e3));return`
            <div class="owl-detail-sheet">
              <div class="owl-detail-head">
                <div>
                  <div class="owl-detail-title">🦉 Đơn Đang Làm Mới</div>
                  <div class="owl-detail-sub hs-glance-strip" title="Xé đơn khó miễn phí không giới hạn lượt — đơn mới tự về sau 5 phút hoặc gọi ngay bằng 1 Cát Thời Gian">
                    <span class="hs-glance-chip">⏳ ${ie(G)}</span>
                    <span class="hs-glance-chip is-ok">🧹 Miễn phí</span>
                    <span class="hs-glance-chip is-gold">⚡ 1 ⏳ gọi gấp</span>
                  </div>
                </div>
              </div>
              <button type="button" id="btnRestoreTrashedOwlOrder" class="brass-btn gold-cta" style="width:100%;margin-top:10px;padding:8px 12px;">
                ⏳ Gọi đơn mới ngay (1 Cát)
              </button>
            </div>
          `}const _=e.sim.getOwlOrderSpotlightBonus(q);return`
          <div class="owl-detail-sheet">
            <div class="owl-detail-head">
              <div class="owl-detail-head-copy">
                <div class="owl-detail-title">${p(q.senderName)}</div>
                <div class="owl-detail-sub hs-glance-strip">
                  <span class="hs-glance-chip">🦉 ${p(q.owlName)}</span>
                  <span class="hs-glance-chip is-gold" title="Giao liên tiếp 3 đơn nhận thưởng chuỗi +20% Sickle và +1 Phân Ủ Thảo Dược">🔥 ${U}/3 · +20%🪙 +1🌿</span>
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
              ${q.requirements.map((G,z)=>{const K=ce(G.itemId),x=e.sim.getFarmItemCount(G.itemId),H=e.sim.ensureNeighborSocial(),O=Math.max(0,os-H.dailyOwlHelpRequestedCount),j=e.sim.getOwlRequirementHelpState(q.id,z),W=!!j?.fulfilledAt,X=e.sim.state.sandboxMode||W||x>=G.qty,Y=W?`<span class="owl-help-tag done">✓ ${p(j?.helperEmoji??"🦉")}</span>`:j?'<span class="owl-help-tag waiting">🦉 Đang gọi...</span>':X?'<span class="owl-req-status">✓</span>':`<div class="owl-req-actions">
                            <button type="button" class="brass-btn owl-ask-help-btn" data-jump-owl-item="${p(G.itemId)}" title="Dẫn tới ruộng hoặc xưởng sản xuất món này">→ Tìm</button>
                            <button type="button" class="brass-btn owl-ask-help-btn" data-ask-owl-help="${z}" ${O<=0?"disabled":""} title="Nhờ bạn">🤝 Nhờ (${O})</button>
                          </div>`;return`
                    <div class="owl-req-row ${X?"ok":"lack"}">
                      <img src="${K.iconSrc}" alt="${p(K.name)}" class="owl-req-img" />
                      <div class="owl-req-meta">
                        <div class="owl-req-name">${p(K.name)}</div>
                        <div class="owl-req-count">${W?"✓":`${e.sim.state.sandboxMode?"∞":x}/${G.qty}`}</div>
                      </div>
                      ${Y}
                    </div>
                  `}).join("")}
            </div>

            <div class="owl-reward-box">
              <div class="owl-reward-pills">
                <span class="owl-rew-pill gold">🪙 +${q.rewardSickle}</span>
                <span class="owl-rew-pill xp">⭐ +${q.rewardXp+(_?.bonusXp??0)}</span>
                ${_?.hasSpotlight?`<span class="owl-rew-pill plug">${Z("prop_ribbon_unveil")} +${_.bonusCompost}🌿</span>`:""}
                ${q.rewardMugglePlug?`<span class="owl-rew-pill plug">🔌 +${q.rewardMugglePlug}</span>`:""}
                ${(q.isFeastMarquee||(i.ordersDelivered+1)%3===0)&&e.sim.getPhoenixTalismanCount()<Xe?`<span class="owl-rew-pill plug">${Z("beast_phoenix")} +1</span>`:""}
              </div>
            </div>
          </div>
        `},D=(q,w)=>{q.querySelector("#btnTrashOwlOrder")?.addEventListener("click",()=>{if(w){const F=e.sim.trashFarmOwlOrder(w.id);e.showToast(F.msg,F.ok?"🧹":"⚠️"),fe(e)}}),q.querySelector("#btnRestoreTrashedOwlOrder")?.addEventListener("click",()=>{if(w){const F=e.sim.instantRestoreTrashedOwlOrder(w.id);e.showToast(F.msg,F.ok?"🦉":"⏳"),fe(e),e.refreshHeader()}}),q.querySelector("#btnRefreshOwlOrder")?.addEventListener("click",()=>{w&&(e.sim.refreshFarmOwlOrder(w.id),e.selectedOwlOrderId=null,fe(e))}),q.querySelectorAll("[data-ask-owl-help]").forEach(F=>{F.addEventListener("click",()=>{if(!w)return;const _=Number(F.dataset.askOwlHelp);if(!Number.isFinite(_))return;const G=e.sim.requestPlayerOwlCrateHelp(w.id,_);G.ok||e.showToast(G.msg,"⚠️"),fe(e)})}),q.querySelectorAll("[data-jump-owl-item]").forEach(F=>{F.addEventListener("click",()=>{const _=F.dataset.jumpOwlItem;e.root.querySelector("#questDialog")?.close(),e.jumpToMissingFarmItem(_)})})},M=y(C);t.innerHTML=`
        ${f}
        <div class="owl-pinboard-shell">
          <div class="owl-pinboard-grid">
            <div class="owl-pin-notes-col">${V}</div>
            ${M}
          </div>
          <div class="owl-cta-bar">
            <button
              type="button"
              id="btnSendOwlOrder"
              class="owl-green-send-btn ${P?"ready":"not-ready"}"
            >
              ${B?"⏳ Gọi đơn (1 Cát)":P?"Giao hàng":"Mở Kho"}
            </button>
          </div>
        </div>
      `,t.querySelectorAll("[data-qtab]").forEach(q=>{q.addEventListener("click",()=>{e.activeQuestTab=q.dataset.qtab,fe(e)})}),t.querySelectorAll("[data-select-owl]").forEach(q=>{q.addEventListener("click",()=>{const w=q.dataset.selectOwl??null;if(!w||w===e.selectedOwlOrderId)return;e.selectedOwlOrderId=w;const _=e.sim.ensureFarmBarn().owlOrders.find(K=>K.id===w),G=t.querySelector(".owl-detail-sheet"),z=t.querySelector("#btnSendOwlOrder");if(_&&G&&z){t.querySelectorAll("[data-select-owl]").forEach(O=>{O.classList.toggle("selected",O.dataset.selectOwl===w)}),G.outerHTML=y(_);const K=t.querySelector(".owl-detail-sheet");K&&D(K,_);const x=!!(_.trashedUntilAt&&_.trashedUntilAt>Date.now()),H=!x&&e.sim.canFulfillFarmOwlOrder(_);z.classList.toggle("ready",H),z.classList.toggle("not-ready",!H),z.textContent=x?"⏳ Gọi đơn (1 Cát)":H?"Giao hàng":"Mở Kho";return}fe(e)})}),D(t,C),t.querySelector("#btnSendOwlOrder")?.addEventListener("click",()=>{const q=e.sim.ensureFarmBarn(),w=q.owlOrders.find(_=>_.id===e.selectedOwlOrderId)??q.owlOrders[0];if(!w)return;if(w.trashedUntilAt&&w.trashedUntilAt>Date.now()){const _=e.sim.instantRestoreTrashedOwlOrder(w.id);e.showToast(_.msg,_.ok?"🦉":"⏳"),fe(e),e.refreshHeader();return}if(!e.sim.canFulfillFarmOwlOrder(w)){const _=e.sim.fulfillFarmOwlOrder(w.id);e.showToast(_.msg,"🧺"),e.root.querySelector("#questDialog").close(),e.openWorkshopDialog("barn");return}const F=e.sim.fulfillFarmOwlOrder(w.id);F.ok&&(Pi(),e.showToast(F.msg,"🦉")),e.selectedOwlOrderId=null,fe(e)});return}const h=Date.now(),R=(m,C,B=!1,P=!1)=>{const U=Math.min(100,Math.round(m.progress/Math.max(1,m.targetAmount)*100)),V=B&&m.dialogue?m.dialogue.length>72?`<details class="hs-glance-details"><summary>${Z("m3_piece_scroll")} Lời nhắn cốt truyện</summary><p>${p(m.dialogue)}</p></details>`:`<div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.35;">${p(m.dialogue)}</div>`:"",y=P&&!m.completed&&!m.claimed&&m.rerollCooldownUntil&&m.rerollCooldownUntil>h?Math.ceil((m.rerollCooldownUntil-h)/1e3):0,D=P&&!m.completed&&!m.claimed?`<button type="button" data-garden-reroll="${p(m.id)}" class="brass-btn" ${y>0?"disabled":""} style="padding:4px 9px;font-size:11px;min-height:30px;margin-top:6px;" title="Đổi sang một nhiệm vụ làm vườn khác (hồi chiêu 2 phút)">${y>0?`⏳ ${pe(y)}`:"↻ Đổi việc"}</button>`:"";return`
        <div class="quest-card-mini" style="color:var(--ink);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <span class="hs-card-title" style="color:var(--ink);">${p(m.giverEmoji)} ${p(m.title)}</span>
            <span class="hs-glance-chip">${p(C)}</span>
          </div>
          ${V}
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${U}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
            <span class="hs-glance-chip ${m.completed?"is-ok":""}">${Math.min(m.progress,m.targetAmount)}/${m.targetAmount}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip is-gold">🪙 +${m.rewardSickle}</span>
              <span class="hs-glance-chip">⭐ +${m.rewardXp}</span>
              ${m.rewardFarmXp&&m.rewardFarmXp>0?`<span class="hs-glance-chip is-ok">🌾 +${m.rewardFarmXp}</span>`:""}
              ${m.rewardTimeSand>0?`<span class="hs-glance-chip is-gold">⏳ +${m.rewardTimeSand}</span>`:""}
            </div>
          </div>
          ${m.claimed?'<div style="margin-top:6px;font-size:12px;color:#15803d;font-weight:700;">✓ Đã nhận</div>':m.completed?`<button type="button" data-modal-claim="${p(m.id)}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">🎁 Nhận</button>`:B?`<button id="btnModalStarStory" type="button" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">${p(n.shortLabel)}</button>`:D}
        </div>
      `},r=e.sim.getRequiredLevelTrial(),v=e.sim.getWinsProgressForCurrentLevel(),b=m=>{const C=e.sim.getDisciplineStageInfo(m);return C.isMaxed?`👑${C.maxStage}`:`${C.currentStage}/${C.maxStage}`},L=r&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="hs-card-title">
              🔥 Đề Cử (${v.current}/${v.required}): ${r.icon} ${p(r.shortVi)} (${b(r.kind)})
            </div>
            <button type="button" data-modal-open-trial="${r.kind}" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">▶️ Chơi</button>
          </div>
        </div>
      `:"",I=s?`Ch.${s.chapter??1} · ${e.sim.state.storyQuestIndex+1}/${sn.length}`:"",$=e.sim.getYuleEventStatus(),T=$.dayDef?.main,E=$.day>0&&$.claimedMainDays.includes($.day),u=T?Ds(e.sim.state,T):0,k=!!(T&&u>=T.amount),N=T?Math.min(100,Math.round(u/Math.max(1,T.amount)*100)):0,A=$.dayDef?.side.map(m=>{const C=$.claimedSideTaskIds.includes(m.id),B=Ds(e.sim.state,m),P=B>=m.amount;return`<div class="quest-card-mini" style="padding:9px;margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:12px;font-weight:700;">${p(m.titleVi)} <span style="color:var(--ink-soft);">(${Math.min(B,m.amount)}/${m.amount} • +${m.rewardSickles.toLocaleString("vi-VN")} 🪙)</span></span>${C?'<span style="color:#15803d;font-weight:800;">✓</span>':`<button type="button" class="brass-btn ${P?"gold-cta":""}" data-yule-side="${p(m.id)}" style="padding:4px 8px;font-size:11px;${P?"":"opacity:0.62;"}">Nhận</button>`}</div>`}).join("")??"",d=$.active&&T?`<div class="quest-card-mini" style="padding:12px;border:1px solid #d97706;background:linear-gradient(135deg,rgba(254,243,199,.9),rgba(219,234,254,.8));"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;"><strong>${Z("yule_blue_spruce_starlight")} Yule • Ngày ${$.day}/36</strong><span class="hs-glance-chip">${p($.dayDef?.titleVi??"")}</span></div><div style="font-size:13px;font-weight:800;margin-top:7px;">${p(T.titleVi)}</div><div class="quest-bar"><div class="quest-bar-fill" style="width:${N}%"></div></div><div style="font-size:11px;color:var(--ink-soft);margin-top:3px;">${Math.min(u,T.amount)}/${T.amount}</div>${E?'<div style="margin-top:7px;color:#15803d;font-weight:800;">✓ Đã nhận phần thưởng ngày</div>':`<button type="button" data-yule-main="${$.day}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;${k?"":"opacity:0.65;"}">🎁 Nhận phần thưởng ngày</button>`}<div class="hs-glance-strip" style="margin-top:9px;"><span class="hs-glance-chip">🎄 NV phụ</span><span class="hs-glance-chip is-gold" title="Mỗi nhiệm vụ phụ thưởng tối đa 5.000 Sickle">🪙 ≤5.000/việc</span></div>${A}</div>`:"",S=o>0?`<button type="button" id="btnClaimAllReadyQuests" class="brass-btn gold-cta" style="width:100%;margin-bottom:10px;padding:10px 14px;font-size:14px;">🎁 Nhận Tất Cả (${o})</button>`:"";t.innerHTML=`
      ${f}
      ${S}
      ${d}
      ${L}
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px;margin-bottom:6px;">
        <h3 class="hs-section-title" style="margin:0;">🌾 Làm Vườn Liên Hoàn</h3>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip is-ok">🌱 4 ô tự đổi mới</span>
          <span class="hs-glance-chip is-gold" title="Cứ hoàn thành 5 Nhiệm Vụ Làm Vườn nhận ngay +2 Sao Phép Thuật, Sương Mai, Phân Ủ &amp; Cát Thời Gian">🎁 Rương ${a.streakToChest}/${a.milestoneEvery} · +2🌟</span>
          ${a.completedTotal>0?`<span class="hs-glance-chip">✓ ${a.completedTotal}</span>`:""}
        </div>
      </div>
      <div class="grid-2col" data-garden-quests-grid="1">
        ${a.quests.map(m=>R(m,"Làm vườn",!1,!0)).join("")}
      </div>

      <h3 class="hs-section-title" style="margin-top:14px;">📖 Cốt Truyện</h3>
      ${s?R(s,I,!0):'<div class="quest-card-mini">🎉 Đã hoàn thành!</div>'}

      <h3 class="hs-section-title" style="margin-top:14px;">📰 Hàng Ngày (${e.sim.state.dailyQuests.length} việc)</h3>
      <div class="grid-2col">
        ${e.sim.state.dailyQuests.map(m=>R(m,`⏳ ${ie(kn())}`)).join("")}
      </div>
    `,t.querySelector("#btnClaimAllReadyQuests")?.addEventListener("click",()=>{e.sim.claimAllReadyQuests().claimedCount>0&&(fe(e),e.refreshHeader())}),t.querySelectorAll("[data-qtab]").forEach(m=>{m.addEventListener("click",()=>{e.activeQuestTab=m.dataset.qtab,fe(e)})}),t.querySelectorAll("[data-modal-open-trial]").forEach(m=>{m.addEventListener("click",()=>{const C=m.dataset.modalOpenTrial;e.root.querySelector("#questDialog")?.close(),e.openTrialMinigame(C)})}),t.querySelector("[data-yule-main]")?.addEventListener("click",()=>{const m=Number(t.querySelector("[data-yule-main]")?.dataset.yuleMain),C=e.sim.claimYuleMainDay(m);e.showToast(C.msg,C.ok?"🎄":"⚠️"),fe(e)}),t.querySelectorAll("[data-yule-side]").forEach(m=>{m.addEventListener("click",()=>{const C=e.sim.claimYuleSideTask(m.dataset.yuleSide);e.showToast(C.msg,C.ok?"🪙":"⚠️"),fe(e)})}),t.querySelectorAll("[data-modal-claim]").forEach(m=>{m.addEventListener("click",()=>{e.sim.claimQuest(m.dataset.modalClaim),fe(e),e.refreshHeader()})}),t.querySelectorAll("[data-garden-reroll]").forEach(m=>{m.addEventListener("click",()=>{const C=e.sim.rerollGardenQuest(m.dataset.gardenReroll);e.showToast(C.msg,C.ok?"🌱":"⏳"),fe(e)})}),t.querySelector("#btnModalStarStory")?.addEventListener("click",()=>{const m=e.sim.completeStoryStepWithStar();m.ok?(typeof m.placedGx=="number"&&typeof m.placedGy=="number"&&$e(e.cam,m.placedGx,m.placedGy),fe(e)):(e.showToast(m.msg,m.reason==="missing_gold"?"🪙":m.reason==="locked_level"?"🔒":"🌟"),m.reason==="open_match3"&&(e.root.querySelector("#questDialog").close(),e.openTrialMinigame()))})}let it="zones",es="all";function ts(e){const t=e.root.querySelector("#roadmapDialogContent"),i=t.dataset.activeRmTab??"",s=gt(t),n=new Set(e.sim.state.unlockedZones),a=e.sim.getRequiredLevelTrial(),c=Qe.filter(f=>n.has(f.id)||e.sim.state.sandboxMode).length,o=`
      <div class="hs-tabs" role="tablist" aria-label="Bản Đồ &amp; Lộ Trình">
        <button type="button" role="tab" data-rmtab="zones" aria-selected="${it==="zones"}" class="hs-tab">Vùng đất <span class="hs-tab-badge">${c}/${Qe.length}</span></button>
        <button type="button" role="tab" data-rmtab="milestones" aria-selected="${it==="milestones"}" class="hs-tab">Cột mốc <span class="hs-tab-badge">Lv.${e.sim.state.level.toLocaleString("vi-VN")}/${Ce.toLocaleString("vi-VN")}</span></button>
      </div>
    `,l=a&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?(()=>{const f=e.sim.getWinsProgressForCurrentLevel();return`<div class="quest-card-mini trial-quest-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="hs-card-title">
                🔥 Đề Cử Lv.${e.sim.state.level} (${f.current}/${f.required}): ${a.icon} ${p(a.shortVi)}
              </div>
              <button type="button" id="btnRoadmapPlayTrial" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">
                ▶️ Chơi
              </button>
            </div>`})():"";let g="";if(it==="zones"){const f=Qe.map(h=>{const R=n.has(h.id)||e.sim.state.sandboxMode,r=!R&&e.sim.state.level>=h.unlockLevel,v=Ss(h);return`
          <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div class="hs-card-title">${R?"✅":"🌫️"} ${h.name}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
              <span>Lv.${h.unlockLevel} · ${v>0?`🌟 ${v}`:"✓"}</span>
              <div style="display:flex;gap:5px;">
                <button type="button" data-cam-zone="${h.id}" class="brass-btn" style="padding:4px 8px;font-size:12px;">👁️ Xem</button>
                ${r?`<button type="button" data-unlock-zone="${h.id}" class="brass-btn gold-cta" style="padding:4px 8px;font-size:12px;">🔓 Mở</button>`:""}
              </div>
            </div>
          </div>
        `}).join("");g=`${l}<div class="grid-2col">${f}</div>`}else{const f=an(e.sim.state.level,es);g=`
        ${`
        <div class="hs-tabs" role="tablist" aria-label="Lọc chặng cấp độ" style="margin-block-end:8px;">
          ${[{id:"all",label:"Tất cả mốc lớn"},{id:"classic",label:"Lv.1–100"},{id:"prestige",label:"Lv.101–1.000"},{id:"legend",label:"Lv.1.001–7.777"}].map(r=>`<button type="button" role="tab" data-rmera="${r.id}" aria-selected="${es===r.id}" class="hs-tab">${r.label}</button>`).join("")}
        </div>
      `}
        <div class="hs-card-list">
          ${f.map(r=>{const v=e.sim.state.level>=r.level,b=r.unlockedItemIds.map(I=>J(I)?.name).filter(Boolean).join(", "),L=r.titleUnlock?`${r.titleUnlock}${b?` · ${b}`:""}`:b||r.milestoneNote||"";return`
                <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:10px;opacity:${v?"1":"0.78"};">
                  <div style="min-inline-size:0;">
                    <span style="font-weight:700;font-size:13px;">${v?"🌟":"🔒"} Lv.${r.level.toLocaleString("vi-VN")}</span>
                    ${L?`<span style="font-size:12px;margin-left:6px;">${p(L)}</span>`:""}
                  </div>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;">+🪙${r.rewardSickle.toLocaleString("vi-VN")}${r.rewardTimeSand>0?` · +⏳${r.rewardTimeSand}`:""}</span>
                </div>
              `}).join("")}
        </div>
      `}t.innerHTML=o+g,t.dataset.activeRmTab=it,Ye(t,s,!!(i&&i!==it)),t.querySelectorAll("[data-rmtab]").forEach(f=>{f.addEventListener("click",()=>{it=f.dataset.rmtab==="milestones"?"milestones":"zones",ts(e)})}),t.querySelectorAll("[data-rmera]").forEach(f=>{f.addEventListener("click",()=>{const h=f.dataset.rmera;es=h==="classic"||h==="prestige"||h==="legend"?h:"all",ts(e)})}),t.querySelector("#btnRoadmapPlayTrial")?.addEventListener("click",()=>{e.root.querySelector("#roadmapDialog")?.close(),e.openTrialMinigame()}),t.querySelectorAll("[data-cam-zone]").forEach(f=>{f.addEventListener("click",()=>{const h=na(f.dataset.camZone);$e(e.cam,(h.x1+h.x2)*.5,(h.y1+h.y2)*.5),e.root.querySelector("#roadmapDialog").close()})}),t.querySelectorAll("[data-unlock-zone]").forEach(f=>{f.addEventListener("click",()=>{const h=e.sim.unlockZone(f.dataset.unlockZone);e.showToast(h.msg,h.ok?"✨":"🔒"),ts(e)})})}function Oe(e,t,i,s,n=i.length,a=i.length){const c=i.map(([o,l])=>`<button type="button" data-${t}="${o}" data-active="${o===s}" aria-pressed="${o===s}">${l}</button>`).join("");return`<div class="hs-set-row"><span class="hs-set-k">${e}</span><div class="hs-seg" role="group" aria-label="${e}" style="--hs-seg-cols:${n};--hs-seg-wide:${a}">${c}</div></div>`}function Te(e){const t=e.root.querySelector("#settingsDialogContent"),i=gt(t),s=e.sim.state,n=e.sprites?e.sprites.isToonEnabled():!0,a=e.getEffectiveA11ySettings(),c=typeof window<"u"&&!1,o=[{key:"master",label:"Tổng"},{key:"music",label:"Nhạc nền"},{key:"sfx",label:"Hiệu ứng"},{key:"voice",label:"Giọng đọc"}],l=Object.values(s.stashedDecorInventory??{}).reduce((g,f)=>g+f,0);t.innerHTML=`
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
          ${o.map(g=>{const f=Math.round((a.volumes[g.key]??.85)*100);return`
                <label class="aaa-slider-row" style="font-size:12px;font-weight:700;">
                  <span>${g.label}</span>
                  <input type="range" min="0" max="100" value="${f}" data-vol-bus="${g.key}" />
                  <span data-vol-val="${g.key}">${f}%</span>
                </label>
              `}).join("")}
        </div>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Hiển thị &amp; Trợ năng</h3>
        ${Oe("Kiểu vẽ","toon",[["on","Viền nâu"],["off","2.5D"]],n?"on":"off")}
        ${Oe("Đồ hoạ","renderer-mode",[["webgl2","WebGL2"],["canvas","Cổ điển"]],s.settings.rendererMode??"webgl2")}
        ${Oe("Giáng Sinh","yule-theme-mode",[["auto","Tự động"],["on","Luôn bật"],["off","Tắt"]],s.settings.yuleThemeMode??"auto")}
        ${Oe("Chế độ màu","cb-mode",[["none","Mặc định"],["protanopia","Đỏ-Lục"],["deuteranopia","Lục-Đỏ"],["tritanopia","Xanh-Vàng"]],a.colorblindMode,2,4)}
        ${Oe("Cỡ chữ","font-scale",[["100","100%"],["125","125%"],["150","150%"]],String(a.fontScale))}
        <label class="switch-row">
          <span>Tương phản cao</span>
          <input id="swHighContrast" type="checkbox" switch ${a.highContrast?"checked":""} />
        </label>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Bầu trời &amp; Nhịp độ</h3>
        ${Oe("Giờ","time",[["realtime","Tự động"],["dawn","Bình minh"],["day","Ngày"],["dusk","Chiều"],["night","Đêm"]],s.settings.timeOverride,3)}
        ${Oe("Lễ hội","fest",[["auto","Tự động"],["lunar_tet","Tết Việt"],["mid_autumn","Trung Thu"],["halloween","Halloween"],["christmas","Giáng Sinh"],["quidditch_cup","Quidditch"]],s.settings.activeFestival,3,6)}
        ${Oe("Thời tiết","weather",[["auto","Tự động"],["clear","Nắng"],["cloudy","Mây"],["rain","Mưa"],["storm","Giông"],["snow","Tuyết"],["fog","Sương"]],s.settings.weatherOverride,4,7)}
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Điền trang &amp; Cẩm nang</h3>
        <div class="aaa-slot-grid" style="margin-bottom:8px;">
          ${["layout_1","layout_2","layout_3"].map((g,f)=>{const h=s.layoutPresets?.[g];return`
                <div class="aaa-slot-card">
                  <div style="font-size:12px;font-weight:700;">${h?p(h.label):`Bản vẽ #${f+1}`}</div>
                  <div style="font-size:11px;color:var(--ink-soft);">${h?`${h.placements.length} công trình`:"Trống"}</div>
                  <div style="display:flex;gap:5px;">
                    <button type="button" data-save-layout="${g}" class="brass-btn" style="flex:1;padding:4px 6px;font-size:12px;">Lưu</button>
                    <button type="button" data-load-layout="${g}" ${h?"":"disabled"} class="brass-btn ${h?"gold-cta":""}" style="flex:1;padding:4px 6px;font-size:12px;">Dùng</button>
                  </div>
                </div>
              `}).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <button id="btnStashDecor" type="button" class="brass-btn" style="font-size:12px;">Cất trang trí</button>
          <button id="btnRestoreDecor" type="button" class="brass-btn ${l>0?"gold-cta":""}" ${l>0?"":"disabled"} style="font-size:12px;">
            Bày lại (${l})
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
                <button id="btnPreview100" type="button" class="brass-btn" style="font-size:12px;">${e.sim.isHeadmasterPreview?"Về Save":"Xem Lv.7.777"}</button>
                <button id="btnTestFireworks" type="button" class="brass-btn" style="font-size:12px;">Pháo hoa</button>
                <button id="btnTestEscape" type="button" class="brass-btn" style="font-size:12px;">Thả Niffler</button>
              </div>`:""}
      </div>
    `,Ye(t,i),"switch"in HTMLInputElement.prototype||qa(()=>import("./vendor-B68GU3Ns.js"),[]).catch(()=>{}),t.querySelector("#swBgm")?.addEventListener("change",g=>{s.settings.bgmEnabled=g.currentTarget.checked,e.sim.audio.bgmEnabled=s.settings.bgmEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSfx")?.addEventListener("change",g=>{s.settings.soundEnabled=g.currentTarget.checked,e.sim.audio.enabled=s.settings.soundEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSandbox")?.addEventListener("change",g=>{typeof window<"u"}),t.querySelectorAll("[data-time]").forEach(g=>{g.addEventListener("click",()=>{s.settings.timeOverride=g.dataset.time,e.sim.saveToStorage(),e.refreshHeader(),Te(e)})}),t.querySelectorAll("[data-fest]").forEach(g=>{g.addEventListener("click",()=>{s.settings.activeFestival=g.dataset.fest,e.sim.saveToStorage(),e.refreshHeader(),Te(e)})}),t.querySelectorAll("[data-weather]").forEach(g=>{g.addEventListener("click",()=>{s.settings.weatherOverride=g.dataset.weather,e.sim.saveToStorage(),e.refreshHeader(),Te(e)})}),t.querySelectorAll("[data-toon]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.toon==="on";e.sim.state.settings.toonEnabled=f,e.sim.saveToStorage(),Te(e),(e.sprites?e.sprites.setToonEnabledAsync(f):Promise.resolve()).then(()=>{e.sim.state.settings.toonEnabled===f&&(typeof window<"u"&&window.dispatchEvent(new CustomEvent("hangsoc:toon-changed")),e.refreshAll())})})}),t.querySelectorAll("[data-renderer-mode]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.rendererMode;(f==="webgl2"||f==="canvas")&&(s.settings.rendererMode=f,e.sim.saveToStorage(),e.refreshAll(),Te(e))})}),t.querySelectorAll("[data-yule-theme-mode]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.yuleThemeMode;(f==="auto"||f==="on"||f==="off")&&(s.settings.yuleThemeMode=f,typeof document<"u"&&(document.documentElement.dataset.yuleTheme=e.sim.isYuleVisualThemeActive()||e.sim.isWinterMainMapActive()?"true":"false"),e.sim.saveToStorage(),e.refreshAll(),Te(e))})}),t.querySelector("#btnReplayTutorial")?.addEventListener("click",()=>{e.root.querySelector("#settingsDialog").close(),e.tutorialMinimized=!1,e.lastFocusedTutorialStepKey="",e.sim.restartTutorial(),e.panCameraToTutorialTarget(),e.refreshAll()}),t.querySelector("#btnPreview100")?.addEventListener("click",()=>{e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.toggleHeadmasterPreview(Ce),e.refreshAll(),Te(e)}),t.querySelector("#btnResetPark")?.addEventListener("click",()=>{window.confirm("Bạn có chắc muốn khởi tạo lại Trang Trại Hang Sóc từ đầu không?")&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.resetNewGame(),$e(e.cam,18,24.5),e.root.querySelector("#settingsDialog").close(),e.showToast("Chào mừng trở lại Trang Trại Hang Sóc bình yên!","🏡"))}),t.querySelectorAll("[data-vol-bus]").forEach(g=>{g.addEventListener("input",()=>{const f=g.dataset.volBus,h=Math.max(0,Math.min(1,Number(g.value)/100)),R=e.getEffectiveA11ySettings();R.volumes[f]=h,s.a11ySettings=R;const r=t.querySelector(`[data-vol-val="${f}"]`);r&&(r.textContent=`${Math.round(h*100)}%`),e.applyStoredA11ySettings(),e.sim.saveToStorage()})}),t.querySelectorAll("[data-cb-mode]").forEach(g=>{g.addEventListener("click",()=>{const f=e.getEffectiveA11ySettings();f.colorblindMode=g.dataset.cbMode,s.a11ySettings=f,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Te(e)})}),t.querySelectorAll("[data-font-scale]").forEach(g=>{g.addEventListener("click",()=>{const f=e.getEffectiveA11ySettings();f.fontScale=Number(g.dataset.fontScale),s.a11ySettings=f,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Te(e)})}),t.querySelector("#swHighContrast")?.addEventListener("change",g=>{const f=e.getEffectiveA11ySettings();f.highContrast=g.currentTarget.checked,s.a11ySettings=f,e.applyStoredA11ySettings(),e.sim.saveToStorage()}),t.querySelectorAll("[data-save-layout]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.saveLayout,h=e.sim.saveLayoutPreset(f);e.showToast(`📐 Đã lưu "${h.label}" (${h.placements.length} công trình)!`,"📐"),Te(e)})}),t.querySelectorAll("[data-load-layout]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.loadLayout,h=e.sim.applyLayoutPreset(f);e.showToast(h.msg,h.ok?"📐":"⚠️"),e.refreshAll(),Te(e)})}),t.querySelector("#btnStashDecor")?.addEventListener("click",()=>{const g=e.sim.stashAllDecorItems();e.showToast(g.msg,g.ok?"📦":"⚠️"),e.refreshAll(),Te(e)}),t.querySelector("#btnRestoreDecor")?.addEventListener("click",()=>{const g=e.sim.restoreAllStashedDecor();e.showToast(g.msg,g.ok?"🌸":"⚠️"),e.refreshAll(),Te(e)}),t.querySelectorAll("[data-save-slot]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.saveSlot,h=e.sim.saveNamedProfileSlot(f);e.showToast(`💾 Đã ghi ${h.label} (Cấp ${h.level})!`,"💾"),Te(e)})}),t.querySelectorAll("[data-load-slot]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.loadSlot,h=e.sim.loadNamedProfileSlot(f);h.ok&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.applyStoredA11ySettings(),e.refreshAll(),e.root.querySelector("#settingsDialog").close()),e.showToast(h.msg,h.ok?"📂":"⚠️")})})}async function Lo(e){return!1}const Ma=()=>Va?.uid??"hpvn-local",Ao=e=>{},Ho=e=>!1,Rt={Gryffindor:"🦁 Gryffindor",Ravenclaw:"🦅 Ravenclaw",Hufflepuff:"🦡 Hufflepuff",Slytherin:"🐍 Slytherin"},Js={clear:"Nắng ấm",cloudy:"Mây nhẹ",rain:"Mưa phùn",storm:"Giông phép",snow:"Tuyết rơi",fog:"Sương mù",fireflies:"Đom đóm",dawn:"Bình minh",day:"Ngày",dusk:"Chiều",night:"Đêm"},bs={Gryffindor:"🦁",Ravenclaw:"🦅",Hufflepuff:"🦡",Slytherin:"🐍"};function ks(e){return e.sim.getPlayerHouse()}function dt(e,t,i=""){const s=Pn(e),n=(t||"🧙").trim().slice(0,2);return s?`<span class="floo-avatar-shell ${i}"><img src="${p(s)}" alt="" class="floo-avatar-img" loading="lazy" /><span class="floo-avatar-fallback hidden">${p(n)}</span></span>`:`<span class="floo-avatar-shell ${i}"><span class="floo-avatar-fallback">${p(n)}</span></span>`}function La(e){e.querySelectorAll("img.floo-avatar-img").forEach(t=>{t.addEventListener("error",()=>{t.classList.add("hidden"),t.nextElementSibling?.classList.remove("hidden")},{once:!0})})}function us(e){const t=e.sim.ensureNeighborSocial(),i=ks(e),s=t.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";return{parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",playerName:s,level:e.sim.state.level,house:i,keeperTitle:fs(e.sim.state.level),magicStars:e.sim.state.match3?.stars??0,buildingsCount:e.sim.state.buildings.length,unlockedZonesCount:e.sim.state.unlockedZones.length,weatherMode:e.sim.state.settings.weatherOverride||"clear",atmosphereMode:e.sim.state.settings.timeOverride||"day",theme:t.postcardTheme||"classic_burrow"}}function Cs(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0),re(e),e.inspectSelection=null,e.rideCamUid=null,e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.closeHudPopovers()}function Eo(e,t){if(!t||typeof t!="object")return;const i=t,s=e.sim.ensureNeighborSocial();let n=!1;typeof i.uid=="string"&&i.uid.trim()&&Ao(i.uid);const a=typeof i.garden?.progression?.friendCode=="string"&&i.garden.progression.friendCode.trim()||(i.profile&&typeof i.profile=="object"&&typeof i.profile.friendCode=="string"?String(i.profile.friendCode).trim():"");if(a&&s.playerFriendCode!==a&&(s.playerFriendCode=a,n=!0),i.wallet&&typeof i.wallet.spendable=="number"&&Number.isFinite(i.wallet.spendable)){const l=e.sim.homeStateWhileVisiting??e.sim.state,g=Math.max(0,Math.floor(i.wallet.spendable));if(!l.sandboxMode&&!l.sandboxTainted&&!e.sim.isHeadmasterPreview){const f=!!i.receipt,h=Ho();(f||h||g>=l.galleons)&&l.galleons!==g&&(g>l.galleons&&(e.sim.pendingInboxSickles+=g-l.galleons),l.galleons=g,e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=g),n=!0)}}const c=i.profile&&typeof i.profile=="object"?i.profile:null;if(c){const l=typeof c.username=="string"?c.username.trim():"";l&&l!=="Phù Thủy Hang Sóc"&&l!=="Trang Trại Hang Sóc"&&!s.playerDisplayName&&(s.playerDisplayName=l,n=!0);const g=typeof c.avatarUrl=="string"?c.avatarUrl.trim():"";g&&s.playerAvatarUrl!==g&&(s.playerAvatarUrl=g,n=!0)}const o=i.daily&&typeof i.daily=="object"?i.daily:null;if(o&&typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(Be,Math.floor(o.helpsLeft)));const l=Math.max(0,Be-e.flooHelpsLeft);l>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=l,n=!0)}if(Array.isArray(i.helpers)&&i.helpers.length>0){e.flooHelpersToday=i.helpers.map(g=>({uid:String(g.uid||""),name:String(g.name||"Bạn HPVN"),avatarEmoji:g.avatarEmoji,avatarUrl:g.avatarUrl,at:Number(g.at||0)}));const l=Ln(e.flooHelpersToday,s.lastSeenHelperAt??0);l&&l.textVi&&l.seenAt>(s.lastSeenHelperAt??0)&&(s.lastSeenHelperAt=l.seenAt,n=!0,e.showToast(l.textVi,"🤝"))}n&&(e.sim.saveToStorage(),e.refreshAll())}async function Ot(e,t=!1){if(e.flooLoading)return;const i=Date.now();if(!t&&e.flooLastLoadedAt>0&&i-e.flooLastLoadedAt<8e3)return;e.flooLoading=!0;const s=e.sim.ensureNeighborSocial(),n=ks(e),a=s.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";try{const c=!!e.sim.state.sandboxMode||!!e.sim.state.sandboxTainted||!!e.sim.isHeadmasterPreview;c||Lo(e.sim.state).catch(()=>{}),!e.sim.isVisitingNeighbor&&!c&&await Ge.authoritativeClient.syncProfile({playerName:a,parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",avatarUrl:s.playerAvatarUrl||"",avatarEmoji:bs[n],house:n,level:e.sim.state.level,scene:{weather:e.sim.state.settings.weatherOverride==="auto"?"clear":e.sim.state.settings.weatherOverride,atmosphere:e.sim.state.settings.timeOverride==="realtime"?"day":e.sim.state.settings.timeOverride,event:"harvest_feast"}}).then(f=>Eo(e,f)).catch(()=>{});const o=await Ge.authoritativeClient.visit({});if(typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(Be,Math.floor(o.helpsLeft)));const f=Math.max(0,Be-e.flooHelpsLeft);f>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=f)}const l=Array.isArray(o.visits)?o.visits:[],g=qt(l,Date.now());e.flooDirectoryRows=g,e.flooQueueRows.length===0&&(e.flooQueueRows=g),e.flooLastLoadedAt=Date.now(),e.sim.syncFlooDirectoryMembers(g,Ma())}catch{}finally{e.flooLoading=!1;const c=e.root.querySelector("#neighborDialog"),o=document.activeElement?.id??"";c?.open&&o!=="inpFlooDisplayName"&&me(e),e.renderVisitorDockBar()}}let ss=!1;function ys(e){if(ss)return;ss=!0;const t=e.root.querySelectorAll("#btnPostcardShareFloo, #btnFlooQuickInvite, #btnHonorShareFloo");t.forEach(s=>s.disabled=!0);const i=us(e);sa().then(()=>as(aa(e.gameCanvas,i),`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`)).then(()=>{const s=e.sim.recordFlooShareOrPostcard("shareFloo");e.showToast(s.msg,"🔥")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{ss=!1,t.forEach(s=>s.disabled=!1),e.refreshAll(),e.root.querySelector("#neighborDialog")?.open&&me(e)})}function Bo(e,t,i){e.closeHudPopovers(),t&&(e.activeNeighborTab=t),i&&(e.focusedNeighborId=i),(e.sim.state.level>=lt||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview)&&Ot(e),me(e);const n=e.root.querySelector("#neighborDialog");n&&!n.open&&n.showModal(),i&&requestAnimationFrame(()=>{e.root.querySelector(`[data-neighbor-card="${i}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}function qo(e,t){e.closeHudPopovers();const i=e.root.querySelector("#neighborDialog");i?.open&&i.close(),t.kind==="match3"?e.getMatch3Modal().then(s=>s.openRescue(t)):e.getPuzzleArcadeModal().then(s=>s.openRescue(t))}function Ms(e,t){Cs(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterHonorGardenTour(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),$e(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function pt(e,t,i){const s=String(t||"").trim();if(!s)return;if(s.startsWith("tour_")){Ms(e,s);return}i&&i.length>0?e.flooQueueRows=[...i]:e.flooQueueRows.length===0&&e.flooDirectoryRows.length>0&&(e.flooQueueRows=[...e.flooDirectoryRows]),Cs(e);const n=e.root.querySelector("#neighborDialog");n?.open&&n.close();const a=s.startsWith("player_")?s:`player_${s}`,c=s.startsWith("player_")?s.slice(7):s;(async()=>{try{const l=await Ge.authoritativeClient.visit({hostUid:c});typeof l.helpsLeft=="number"&&(e.flooHelpsLeft=Math.max(0,Math.min(Be,Math.floor(l.helpsLeft))));const g=l.visit&&typeof l.visit=="object"?l.visit:null;if(g){const f=g.progression&&typeof g.progression=="object"?g.progression:void 0,h=Date.now(),R=Array.isArray(f?.timers)?f.timers.filter(I=>Number(I.readyAt||0)>h).length:0,r=g.decorations&&typeof g.decorations=="object"?g.decorations:void 0,v={uid:String(g.uid||c),friendCode:typeof g.friendCode=="string"?g.friendCode:void 0,username:String(g.username||"Thành Viên HPVN"),parkName:String(g.parkName||"Thung Lũng Phép Thuật"),house:g.house||"Gryffindor",avatarEmoji:typeof g.avatarEmoji=="string"?g.avatarEmoji:void 0,avatarUrl:typeof g.avatarUrl=="string"?g.avatarUrl:void 0,level:Math.max(1,Number(g.level||1)),growing:R,helped:!!g.helped,hostHelpsLeft:typeof g.hostHelpsLeft=="number"?g.hostHelpsLeft:10,fire:g.fire&&typeof g.fire=="object"?g.fire:null,scene:r?.scene},b=e.sim.syncFlooDirectoryMembers([v],Ma()),L=g.rawClientSave&&typeof g.rawClientSave=="object"?g.rawClientSave:null;if(b[0]&&L){if(Array.isArray(L.buildings)&&L.buildings.length>0){const E=L.buildings.filter(u=>u&&typeof u.itemId=="string"&&!!J(u.itemId));E.length>0&&(b[0].valleyBuildings=E)}L.tileOverrides&&typeof L.tileOverrides=="object"&&(b[0].valleyTileOverrides=L.tileOverrides),Array.isArray(L.unlockedZones)&&L.unlockedZones.length>0&&(b[0].valleyUnlockedZones=L.unlockedZones);const I=L.roadsideStand&&typeof L.roadsideStand=="object"?Cn(L.roadsideStand):void 0,$=L.neighborSocial&&typeof L.neighborSocial=="object"?L.neighborSocial:null,T=$?.coopSupplyCrate&&typeof $.coopSupplyCrate=="object"?$.coopSupplyCrate:null;Mn(b[0],{roadsideStand:I,coopWeekKey:typeof T?.weekKey=="string"?T.weekKey:void 0,coopPoints:typeof T?.contributedPoints=="number"?T.contributedPoints:void 0})}}}catch{}const o=e.sim.enterNeighborVisit(a);o.ok&&typeof o.focusGx=="number"&&typeof o.focusGy=="number"?(e.onCameraJump?.(),$e(e.cam,o.focusGx,o.focusGy)):o.ok||e.showToast(o.msg,"⚠️"),e.refreshAll()})()}function Po(e,t){if(t.startsWith("tour_")){Ms(e,t);return}Cs(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterNeighborVisit(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),$e(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function vs(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0);const t=e.sim.exitNeighborVisit(!1);if(t.ok&&(e.inspectSelection=null,e.rideCamUid=null,e.onCameraJump?.(),$e(e.cam,t.focusGx,t.focusGy),typeof window<"u"&&window.location?.search)){const i=new URLSearchParams(window.location.search);if(i.has("visit")||i.has("tour")){i.delete("visit"),i.delete("tour");const s=i.toString();window.history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}e.refreshAll()}function gl(e){const t=e.sim.ensureNeighborSocial(),i=t.playerOwlHelpRequests.filter(g=>!!g.fulfilledAt).length,s=t.playerMinigameSos?.rescuedAt??0,n=!!t.playerMinigameSos?.claimed,a=`${t.lastSocialResetKey}|${t.friendshipTokens}|${i}|${s}|${n}|${t.homeLanternMarks.length}|${t.dailyRescuesGivenIds.length}|${t.dailyGardenHelpsCount??0}`;if(a===e.lastSocialLiveSig)return;e.lastSocialLiveSig=a,Io(e),e.root.querySelector("#questDialog")?.open&&e.activeQuestTab==="orders"&&e.renderQuestDialog();const o=e.root.querySelector("#neighborDialog"),l=document.activeElement?.id??"";o?.open&&l!=="inpFlooDisplayName"&&me(e)}function Io(e){const t=e.sim.ensureNeighborSocial(),i=Math.floor(t.friendshipTokens/rt),s=t.playerMinigameSos&&!t.playerMinigameSos.claimed&&t.playerMinigameSos.rescuedAt?1:0,n=t.homeLanternMarks.length,a=i+s+n,o=Math.max(0,ht-t.dailyRescuesGivenIds.length)>0?t.neighbors.filter(h=>h.minigameSos&&!h.minigameSos.rescuedToday&&!t.dailyRescuesGivenIds.includes(h.id)).length:0,l=e.sim.state.level>=lt&&(t.dailyGardenHelpsCount??0)<Be?e.flooDirectoryRows.filter(h=>Tt(h)).length:0,g=e.root.querySelector("#badgeNeighborCount");if(g){const h=a>0?a:o>0?o:l;h>0?(g.textContent=String(h),g.classList.toggle("is-ready-green",a>0),g.classList.remove("hidden")):g.classList.add("hidden")}const f=e.root.querySelector("#badgeManageNeighborCount");f&&(a>0?(f.textContent=String(a),f.classList.remove("hidden")):f.classList.add("hidden"))}function ml(e){const t=e.root.querySelector("#visitorDockBar");if(!t)return;if(e.photoModeActive){t.classList.add("hidden"),t.innerHTML="";return}const i=e.sim.getActiveHonorGardenTour();if(i){t.classList.remove("hidden"),t.innerHTML=`
      <div class="visitor-dock-head">
        <span class="visitor-avatar-pill" aria-hidden="true">${p(Re(i.avatarEmoji,i.titleVi))}</span>
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong>${p(i.titleVi)}</strong>
            <span class="visitor-lv-tag">🏛️ Vườn Mẫu · Lv.${i.level}</span>
          </div>
          <div class="visitor-sub-row">
            <span><span class="hs-raw">${p(i.ownerName)}</span> · ${p(Rt[i.house])}</span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        <button id="btnHonorPrev" type="button" class="brass-btn" title="Vườn mẫu trước">‹</button>
        <button id="btnHonorNext" type="button" class="brass-btn gold-cta" title="Sang Vườn Mẫu kế tiếp">🏛️ Vườn mẫu tiếp ›</button>
        <button id="btnHonorShareFloo" type="button" class="brass-btn" title="Khoe vườn trên Mạng Floo">🔥 Khoe Floo</button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Về vườn nhà">🏡 Về vườn</button>
      </div>
    `,t.querySelector("#btnHonorPrev")?.addEventListener("click",()=>{const A=e.sim.cycleHonorGardenTour(-1);A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.onCameraJump?.(),$e(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorNext")?.addEventListener("click",()=>{const A=e.sim.cycleHonorGardenTour(1);A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.onCameraJump?.(),$e(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorShareFloo")?.addEventListener("click",()=>{ys(e)}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{vs(e)});return}const s=e.sim.getActiveVisitingNeighbor();if(!s){t.classList.add("hidden"),t.innerHTML="";return}const n=e.sim.ensureNeighborSocial(),a=Date.now(),c=Math.min(Be,Math.max(n.dailyGardenHelpsCount??0,s.helpedViaFlooToday?1:s.helpedMarksToday.length)),o=Math.max(0,Be-c),l=!!(s.helpedViaFlooToday||s.helpedMarksToday.length>0),g=(s.hostHelpsLeft??10)<=0,f=!!(s.fireUntilMs&&s.fireUntilMs>a),h=!l&&o>0&&!g,R=n.dailyLikedNeighborIds.includes(s.id),r=n.dailyMysteryClaimedIds.includes(s.id),v=s.owlHelpCrates.filter(A=>!A.fulfilledByPlayerToday).length,b=e.sim.canRescueNeighborMinigame(s.id).ok,L=v+(b?1:0),I=e.flooQueueRows.length>0?e.flooQueueRows:e.flooDirectoryRows,$=s.remoteUserId||s.id.replace(/^player_/,""),T=I.length>1?`
        <div class="floo-visit-strip" role="list" aria-label="Hàng đợi Cổng Bay Floo">
          ${I.slice(0,12).map(A=>{const d=A.uid===$,S=Tt(A,a),m=!!(A.fire&&A.fire.until>a);return`
                <button
                  type="button"
                  class="floo-strip-dot ${d?"is-current":""} ${S?"is-helpable":""} ${m?"is-fire":""}"
                  data-floo-jump="${p(A.uid)}"
                  title="${p(A.username)} (Lv.${A.level})"
                >
                  ${dt(A.avatarUrl,Re(A.avatarEmoji,A.username),"floo-strip-avatar")}
                  ${m?'<span class="floo-mini-fire" aria-hidden="true">🔥</span>':""}
                </button>
              `}).join("")}
        </div>
      `:"",E=l?"✓ Đã giúp (-15p)":o<=0?"Hết lượt (5/5)":g?"Đủ lượt nhận":"🔥 Chăm giúp (-15p)";t.classList.remove("hidden"),t.innerHTML=`
    ${T}
    <div class="visitor-dock-main-row">
      <div class="visitor-dock-head">
        ${dt(s.avatarUrl,Re(s.avatarEmoji,s.name),"visitor-avatar-pill")}
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong class="hs-raw">${p(s.name)}</strong>
            <span class="visitor-lv-tag">Lv.${s.level}</span>
            ${f?'<span class="floo-fire-tag">🔥 Đang cháy</span>':""}
          </div>
          <div class="visitor-sub-row">
            <span>🔥 Còn <strong>${o}/${Be}</strong> lượt</span>
            <span>•</span>
            <span>Rương Tình Bạn <strong>${n.friendshipTokens}/${rt}</strong></span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        ${I.length>1?'<button id="btnVisitorPrevFriend" type="button" class="brass-btn" title="Vườn trước">‹</button>':""}
        <button id="btnVisitorFlooHelp" type="button" class="brass-btn ${h?"gold-cta":""}" ${h?"":"disabled"} title="Chăm giúp toàn thung lũng (-15 phút chờ)">
          ${E}
        </button>
        ${f?'<button id="btnVisitorExtinguish" type="button" class="brass-btn gold-cta" title="Dập lửa giúp hàng xóm">🧯 Dập lửa</button>':""}
        <button id="btnVisitorLike" type="button" class="brass-btn" ${R?"disabled":""} title="Thả tim khen vườn">
          ${R?"✓ Tim":"❤️ +1🍀"}
        </button>
        <button id="btnVisitorLocateGift" type="button" class="brass-btn" ${r?"disabled":""} title="Tìm Giỏ Quà Bí Ẩn">
          ${r?"✓ Quà":"🎁 Quà"}
        </button>
        <button id="btnVisitorLeaveGift" type="button" class="brass-btn" ${(n.dailyMysterySentIds??[]).includes(s.id)?"disabled":""} title="Giấu Rương Quà Bất Ngờ tặng chủ vườn (+2 🍀)">
          ${(n.dailyMysterySentIds??[]).includes(s.id)?"✓ Đã tặng":"🎁 Giấu quà"}
        </button>
        ${(()=>{const A=!!(e.sim.homeStateWhileVisiting??e.sim.state).roadsideStand?.dailyFriendBoughtIds?.includes(s.id),d=e.sim.getNeighborRoadsideOffer(s),S=ce(d.itemId),m=d.isRealFriendListing?`Sạp thật của ${s.name}: ${d.qty} ${S.name} (${d.totalSickle} Sickle)`:`Mua ${d.qty} ${S.name} ưu đãi từ Sạp Đầu Ngõ (${d.totalSickle} Sickle)`;return`<button id="btnVisitorBuyStand" type="button" class="brass-btn ${!A&&d.isRealFriendListing?"gold-cta":""}" ${A?"disabled":""} title="${p(m)}">
          ${A?"✓ Sạp":d.isRealFriendListing?`🧺 Sạp (${d.qty})`:"🧺 Sạp"}
        </button>`})()}
        ${L>0?`<button id="btnVisitorCoopBook" type="button" class="brass-btn gold-cta" title="Đóng Đơn Cú & Giải Cứu Màn Khó">📦 (${L})</button>`:""}
        <button id="btnVisitorNextFriend" type="button" class="brass-btn" title="Sang thung lũng tiếp theo">
          Vườn tiếp ›
        </button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Trở về vườn nhà">
          🏡 Về vườn
        </button>
      </div>
    </div>
  `,La(t),t.querySelectorAll("[data-floo-jump]").forEach(A=>{A.addEventListener("click",()=>{const d=A.dataset.flooJump;d&&d!==$&&pt(e,d,I)})});const u=`${s.id}:help`;t.querySelector("#btnVisitorFlooHelp")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===u)return;t.dataset.flooBusy=u;const A=t.querySelector("#btnVisitorFlooHelp");A&&(A.disabled=!0);try{let d;if(s.remoteUserId)try{const C=An(n.selectedPresetNoteId),B=await Ge.authoritativeClient.visit({hostUid:s.remoteUserId,help:!0,kind:"water_crop",noteText:C.textVi});typeof B.helpsLeft=="number"&&(d=B.helpsLeft,e.flooHelpsLeft=B.helpsLeft)}catch(C){const B=Hs(C);e.showToast(`${B.icon} ${B.text}`,B.icon),Ot(e,!0),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){const C=B=>B.map(P=>P.uid===$?{...P,helped:!0}:P);e.flooDirectoryRows=C(e.flooDirectoryRows),e.flooQueueRows=C(e.flooQueueRows),e.refreshAll();return}const S=e.sim.helpVisitedFlooMemberWholeGarden({serverHelpsLeft:d});if(!S.ok){e.showToast(S.msg,"🤝"),e.refreshAll();return}const m=C=>C.map(B=>B.uid===$?{...B,helped:!0}:B);if(e.flooDirectoryRows=m(e.flooDirectoryRows),e.flooQueueRows=m(e.flooQueueRows),e.refreshAll(),S.helpsLeft>0&&e.flooQueueRows.length>1){const C=Wt(e.flooQueueRows,$,1);C&&C.uid!==$&&Tt(C)&&(e.flooAutoAdvanceTimer&&window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=window.setTimeout(()=>{e.flooAutoAdvanceTimer=0,e.sim.getActiveVisitingNeighbor()?.id===s.id&&pt(e,C.uid,e.flooQueueRows)},1600))}}finally{t.dataset.flooBusy===u&&delete t.dataset.flooBusy}});const k=`${s.id}:fire`;t.querySelector("#btnVisitorExtinguish")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===k)return;t.dataset.flooBusy=k;const A=t.querySelector("#btnVisitorExtinguish");A&&(A.disabled=!0);try{let d=0;if(s.remoteUserId){const m=await Ge.authoritativeClient.fireOut({hostUid:s.remoteUserId});d=Math.max(0,Math.floor(Number(m?.price||0)))}if(d>0){const m=e.sim.homeStateWhileVisiting??e.sim.state;m.galleons=Math.max(0,m.galleons-d),e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=m.galleons)}s.fireUntilMs=0;const S=m=>m.map(C=>C.uid===$?{...C,fire:null}:C);e.flooDirectoryRows=S(e.flooDirectoryRows),e.flooQueueRows=S(e.flooQueueRows),e.showToast(d>0?`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name} (-${d} Sickle)!`:`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name}!`,"🧯"),e.sim.saveToStorage(),e.refreshAll()}catch(d){const S=Hs(d);e.showToast(`${S.icon} ${S.text}`,S.icon),A&&(A.disabled=!1)}finally{t.dataset.flooBusy===k&&delete t.dataset.flooBusy}}),t.querySelector("#btnVisitorLike")?.addEventListener("click",()=>{const A=e.sim.likeVisitedNeighborFarm();A.ok||e.showToast(A.msg,"❤️"),e.refreshAll()}),t.querySelector("#btnVisitorLocateGift")?.addEventListener("click",()=>{r||(e.rideCamUid=null,e.onCameraJump?.(),$e(e.cam,s.mysteryGiftGx+.5,s.mysteryGiftGy+.5),e.showToast("🎁 Giỏ Quà Bí Ẩn đang lấp lánh tại đây — nhấp trực tiếp vào hộp quà để nhận +1 🍀!","🎁"))}),t.querySelector("#btnVisitorCoopBook")?.addEventListener("click",()=>{Bo(e,"friends",s.id)}),t.querySelector("#btnVisitorPrevFriend")?.addEventListener("click",()=>{const A=Wt(I,$,-1);A&&A.uid!==$&&pt(e,A.uid,I)}),t.querySelector("#btnVisitorNextFriend")?.addEventListener("click",()=>{if(I.length>1){const d=Wt(I,$,1);if(d&&d.uid!==$){pt(e,d.uid,I);return}}const A=e.sim.cycleNextNeighborVisit();A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.rideCamUid=null,e.onCameraJump?.(),$e(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{vs(e)});const N=`${s.id}:stand`;t.querySelector("#btnVisitorBuyStand")?.addEventListener("click",()=>{if(t.dataset.flooBusy===N)return;const A=t.querySelector("#btnVisitorBuyStand"),d=e.sim.getNeighborRoadsideOffer(s);if(s.remoteUserId&&d.isRealFriendListing&&typeof d.slotIndex=="number"){const m=e.sim.homeStateWhileVisiting??e.sim.state;if(!m.sandboxMode&&m.galleons<d.totalSickle){e.showToast(`Cần ${d.totalSickle.toLocaleString("vi-VN")} Sickle để mua Quầy Ven Đường này!`,"🧺");return}const C=e.sim.getBarnTotalUsed(),B=m.farmBarn?.capacity??60;if(C+d.qty>B){e.showToast(`Kho Đỏ cần còn trống ít nhất ${d.qty} ô trước khi mua!`,"🧺");return}const P=d.slotIndex;t.dataset.flooBusy=N,A&&(A.disabled=!0);const U=`stand_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ge.authoritativeClient.buyRoadsideStand({hostUid:s.remoteUserId,slotIndex:P,itemId:d.itemId,qty:d.qty,totalSickle:d.totalSickle,requestId:U}).then(V=>{if(V.status==="refused"){Rs(s,P,"Bạn HPVN"),e.showToast(`🧺 ${V.msg}`,"🧺"),e.refreshAll();return}if(V.status!=="ok"){e.showToast("🧺 Không thể kết nối máy chủ HPVN để xác thực giao dịch Quầy Ven Đường!","🧺"),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){Rs(s,P,"Bạn HPVN"),e.refreshAll();return}const y=e.sim.buyVisitedNeighborRoadsideOffer({atomicServerVerified:!0,expectedSlotIndex:P});y.ok?Ga():e.showToast(y.msg,"🧺"),e.refreshAll()}).finally(()=>{t.dataset.flooBusy===N&&delete t.dataset.flooBusy});return}const S=e.sim.buyVisitedNeighborRoadsideOffer();S.ok||e.showToast(S.msg,"🧺"),e.refreshAll()}),t.querySelector("#btnVisitorLeaveGift")?.addEventListener("click",()=>{const A=e.sim.leaveMysteryGiftForNeighbor();A.ok||e.showToast(A.msg,"🎁"),e.refreshAll()})}function me(e){const t=e.root.querySelector("#neighborDialogContent");if(!t)return;const i=t.dataset.activeNbTab??"",s=gt(t),n=e.sim.ensureNeighborSocial(),a=e.sim.getActiveVisitingNeighbor(),c=e.sim.getActiveHonorGardenTour(),o=Date.now(),l=ks(e),g=n.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc",f=Math.min(Be,Math.max(0,n.dailyGardenHelpsCount??0)),h=Math.max(0,Be-f),R=Math.max(0,ht-n.dailyRescuesGivenIds.length),r=Math.max(0,ht-n.dailyRescuesReceivedCount),v=Math.max(0,os-n.dailyOwlHelpRequestedCount),b=n.friendshipTokens>=rt,L=Math.min(100,Math.round(n.friendshipTokens/rt*100)),I=n.playerMinigameSos&&!n.playerMinigameSos.claimed?n.playerMinigameSos:null,$=e.sim.state.level>=lt||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview,T=`
    <div class="workshop-tabs nb-tabs" role="group" aria-label="Cổng Floo">
      <button type="button" data-nbtab="friends" data-active="${e.activeNeighborTab==="friends"}" aria-pressed="${e.activeNeighborTab==="friends"}" class="brass-btn">
        <span class="hs-long">Cổng Floo</span><span class="hs-short">Floo</span>
      </button>
      <button type="button" data-nbtab="postcard" data-active="${e.activeNeighborTab==="postcard"}" aria-pressed="${e.activeNeighborTab==="postcard"}" class="brass-btn">
        Bưu Thiếp ${n.dailyFlooShareClaimed?"":'<span class="nb-tab-badge" aria-label="có quà">!</span>'}
      </button>
      <button type="button" data-nbtab="chest" data-active="${e.activeNeighborTab==="chest"}" aria-pressed="${e.activeNeighborTab==="chest"}" class="brass-btn">
        <span class="hs-long">Rương &amp; SOS</span><span class="hs-short">Rương</span> ${b||I?.rescuedAt?'<span class="nb-tab-badge" aria-label="có quà">!</span>':""}
      </button>
      <button type="button" data-nbtab="log" data-active="${e.activeNeighborTab==="log"}" aria-pressed="${e.activeNeighborTab==="log"}" class="brass-btn">
        Lưu Bút ${n.activityLog.length?`<span class="nb-tab-badge">${n.activityLog.length}</span>`:""}
      </button>
    </div>
  `;let E="";if(e.activeNeighborTab==="friends"){const d=[];(n.homeVisitorGifts?.length??0)>0&&d.push(`
        <div class="nb-alert-banner ready">
          <span>🎁 <strong>${n.homeVisitorGifts.length} Rương Quà Bạn Bè</strong> tại sân</span>
          <button id="btnNbClaimVisitorGift" type="button" class="brass-btn gold-cta nb-mini-cta">Mở quà</button>
        </div>
      `),n.homeLanternMarks.length>0&&d.push(`
        <div class="nb-alert-banner ready">
          <span>🏮 <strong>${n.homeLanternMarks.length} Đèn Lồng</strong> tại vườn</span>
          <button id="btnNbClaimAllLanterns" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận +${n.homeLanternMarks.length} 🍀</button>
        </div>
      `);const S=`
      <section class="floo-identity-card">
        <div class="floo-identity-main">
          ${dt(n.playerAvatarUrl,bs[l],"floo-identity-avatar")}
          <div class="floo-identity-fields">
            <strong class="hs-card-title hs-raw">${p(g)}</strong>
            <div class="floo-identity-badges">
              <span class="nb-badge-pill">Lv.${e.sim.state.level}</span>
              <span class="nb-badge-pill house">${Rt[l]}</span>
              <span class="floo-verified-tag">HPVN</span>
            </div>
          </div>
        </div>
      </section>
    `;let m="";if($){const B=qt(e.flooDirectoryRows,o),P=B.filter(w=>Tt(w,o)).length,U=[...e.flooHelpersToday,...n.homeLanternMarks.map(w=>({uid:w.helperId,name:w.helperName,avatarEmoji:w.helperEmoji,avatarUrl:w.helperAvatarUrl,at:w.createdAt}))],V=Array.from(new Map(U.map(w=>[w.uid||w.name,w])).values()),y=V.length>0?`
            <div class="floo-helpers-strip">
              <div class="floo-helpers-avatars">
                ${V.slice(0,6).map(w=>dt(w.avatarUrl,Re(w.avatarEmoji,w.name),"floo-helper-chip")).join("")}
              </div>
              <div class="floo-helpers-text">
                <strong>${p(Hn(V))}</strong> đã giúp · −${V.length*15} phút
              </div>
            </div>
          `:"",D=B.length>0?`
            <div class="floo-portal-grid" role="list">
              ${B.map(w=>{const F=!!(w.fire&&w.fire.until>o),_=Tt(w,o),G=a?.remoteUserId===w.uid||a?.id===`player_${w.uid}`,z=F?"🔥 Đang cháy":w.helped?"✓ Đã giúp":w.growing>0?`🌱 ${w.growing} mẻ`:"🌿 Yên bình";return`
                    <button
                      type="button"
                      role="listitem"
                      class="floo-portal-tile ${F?"is-fire":""} ${_?"is-helpable":""} ${w.helped?"is-helped":""} ${G?"is-visiting":""}"
                      data-floo-portal="${p(w.uid)}"
                    >
                      <div class="floo-portal-ring">
                        ${dt(w.avatarUrl,Re(w.avatarEmoji,w.username),"floo-portal-avatar")}
                        ${F?'<span class="floo-portal-fire-badge" aria-hidden="true">🔥</span>':""}
                        <span class="floo-portal-lv">Lv.${w.level}</span>
                      </div>
                      <strong class="floo-portal-name hs-raw">${p(w.username)}</strong>
                      <span class="floo-portal-park">${p((w.house?bs[w.house]:"")||"🪄")} ${p(w.parkName||"")}</span>
                      <span class="floo-portal-status">${z}</span>
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="nb-panel-card">
              ${e.flooLoading?"Đang kết nối Cổng Floo…":"Chưa có vườn trực tuyến."}
            </div>
          `,M=n.neighbors.filter(w=>w.owlHelpCrates.some(F=>!F.fulfilledByPlayerToday)||!!(w.minigameSos&&!w.minigameSos.rescuedToday)),q=M.length>0?`
            <section class="floo-coop-board">
              <h3 class="nb-section-title">Tương trợ</h3>
              <div class="nb-friends-list">
                ${M.slice(0,6).map(w=>{const F=e.sim.canRescueNeighborMinigame(w.id),_=w.minigameSos,G=_?En(_.kind):null,z=!!(_&&(_.rescuedToday||n.dailyRescuesGivenIds.includes(w.id))),K=w.owlHelpCrates.filter(H=>!H.fulfilledByPlayerToday).map(H=>{const O=ce(H.itemId),j=e.sim.getFarmItemCount(H.itemId),W=e.sim.state.sandboxMode||j>=H.qty;return`
                          <div class="nb-crate-item">
                            <img src="${O.iconSrc}" alt="${p(O.name)}" class="nb-crate-icon" />
                            <div class="nb-crate-info">
                              <div class="nb-crate-title">${H.qty} ${p(O.name)} <span class="nb-crate-stock">(${e.sim.state.sandboxMode?"∞":j}/${H.qty})</span></div>
                              <div class="nb-crate-rew">+${H.rewardTokens} 🍀 · +${H.rewardSickle} Sickle</div>
                            </div>
                            <button type="button" class="brass-btn ${W?"gold-cta":""} nb-mini-cta" data-nb-crate="${p(w.id)}|${p(H.id)}" ${W?"":"disabled"}>Đóng giúp</button>
                          </div>
                        `}).join(""),x=_&&G&&!z?`
                          <div class="nb-coop-section sos">
                            <div class="nb-sos-row">
                              <div class="nb-sos-info">
                                <div class="nb-sos-title">${G.icon} ${p(G.nameVi)} · <strong>Màn ${_.stage}</strong></div>
                              </div>
                              <button type="button" class="brass-btn gold-cta nb-mini-cta" data-nb-rescue="${p(w.id)}" ${F.ok?"":"disabled"}>Cứu hộ</button>
                            </div>
                          </div>
                        `:"";return`
                      <article class="nb-friend-card ${e.focusedNeighborId===w.id?"focused":""}" data-neighbor-card="${p(w.id)}">
                        <div class="nb-card-head">
                          ${dt(w.avatarUrl,Re(w.avatarEmoji,w.name),"nb-avatar-circle")}
                          <div class="nb-head-info">
                            <div class="nb-name-row">
                              <strong class="nb-friend-name hs-raw">${p(w.name)}</strong>
                              <span class="nb-badge-pill">Lv.${w.level}</span>
                              <span class="nb-badge-pill house">${Rt[w.house]}</span>
                            </div>
                          </div>
                          <button type="button" class="brass-btn nb-mini-cta" data-nb-visit="${p(w.id)}">Bay tới</button>
                        </div>
                        ${K?`<div class="nb-coop-section"><div class="nb-crate-list">${K}</div></div>`:""}
                        ${x}
                      </article>
                    `}).join("")}
              </div>
            </section>
          `:"";m=`
        <section class="floo-hearth-hero">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng</h3>
              <div class="floo-hearth-sub">
                Giúp vườn: ${h}/${Be} · ${P} vườn chờ (−15p)
              </div>
            </div>
            <div class="floo-hearth-actions">
              <button id="btnFlooRefreshDir" type="button" class="brass-btn nb-mini-cta" aria-label="Làm mới" ${e.flooLoading?"disabled":""}>
                ${e.flooLoading?"…":"Làm mới"}
              </button>
              <button id="btnFlooQuickJump" type="button" class="brass-btn gold-cta" ${B.length===0?"disabled":""}>
                Bay Floo
              </button>
            </div>
          </div>
          ${y}
        </section>
        ${D}
        ${q}
      `}else{const B=Math.min(100,Math.round(e.sim.state.level/lt*100));m=`
        <section class="floo-hearth-hero is-locked">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng · Mở Cấp ${lt}</h3>
              <div class="floo-hearth-sub">
                Cấp ${e.sim.state.level}/${lt} · Tự kết nối vườn thành viên HPVN
              </div>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${B}%"></div>
              </div>
            </div>
          </div>
        </section>
      `}const C=`
      <section class="honor-gardens-section">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Vườn mẫu</h3>
          <span class="honor-daily-pill">
            ${n.dailyHonorTourClaimed?"✓ Đã nhận hôm nay":"+8 Sickle · +15 XP/ngày"}
          </span>
        </div>
        <div class="honor-gardens-grid">
          ${Bn.map(B=>{const P=c?.id===B.id;return`
              <article class="honor-garden-card ${P?"visiting":""}">
                <div class="honor-garden-top">
                  <span class="honor-garden-emoji" aria-hidden="true">${p(Re(B.avatarEmoji,B.ownerName))}</span>
                  <div class="honor-garden-meta">
                    <strong class="honor-garden-title">${p(B.titleVi)}</strong>
                    <span class="honor-garden-owner"><span class="hs-raw">${p(B.ownerName)}</span> · Lv.${B.level} · ${Rt[B.house]}</span>
                  </div>
                </div>
                <div class="honor-garden-foot">
                  <span class="nb-badge-pill">${p(Js[B.weather]??B.weather)} · ${p(Js[B.atmosphere]??B.atmosphere)}</span>
                  ${P?'<button type="button" id="btnNbExitCurrentVisit" class="brass-btn visitor-home-cta nb-mini-cta">Về vườn</button>':`<button type="button" class="brass-btn gold-cta nb-mini-cta" data-honor-tour="${p(B.id)}">Tham quan</button>`}
                </div>
              </article>
            `}).join("")}
        </div>
      </section>
    `;E=`
      ${d.join("")}
      ${S}
      ${$?`${m}${C}`:`${C}${m}`}
    `}else if(e.activeNeighborTab==="postcard"){const d=us(e),S=za(d),m=n.postcardTheme||"classic_burrow",C=Object.keys(zs).map(B=>{const P=zs[B],U=B===m;return`<button type="button" data-postcard-theme="${B}" data-active="${U}" aria-pressed="${U}" class="brass-btn ${U?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">${P.badgeVi} · ${p(P.labelVi)}</button>`}).join("");E=`
      <section class="nb-panel-card highlight floo-postcard-wrap">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Bưu thiếp</h3>
          <span class="honor-daily-pill">
            ${n.dailyFlooShareClaimed?"✓ Đã nhận hôm nay":"+10 Sickle · +1 🍀"}
          </span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;" role="group" aria-label="Chủ đề khung bưu thiếp">
          ${C}
        </div>
        <div class="floo-postcard-stage">
          <canvas id="flooPostcardCanvas" width="640" height="380" class="floo-postcard-canvas"></canvas>
        </div>
        <div class="floo-postcard-caption">${p(S)}</div>
        <div class="floo-postcard-actions">
          <button id="btnPostcardShareFloo" type="button" class="brass-btn gold-cta">
            Chia sẻ lên Floo
          </button>
        </div>
      </section>
    `}else if(e.activeNeighborTab==="chest"){const d=n.playerOwlHelpRequests.length>0?n.playerOwlHelpRequests.map(S=>{const m=ce(S.itemId);return`
                <div class="nb-crate-item ${S.fulfilledAt?"done":""}">
                  <img src="${m.iconSrc}" alt="${p(m.name)}" class="nb-crate-icon" />
                  <div class="nb-crate-info">
                    <div class="nb-crate-title">${S.qty} ${p(m.name)}</div>
                    <div class="nb-crate-rew">${S.fulfilledAt?`✓ ${p(S.helperEmoji??"🦉")} <span class="hs-raw">${p(S.helperName??"Bạn HPVN")}</span>`:"Đang chờ bạn giúp"}</div>
                  </div>
                </div>
              `}).join(""):'<div class="floo-muted-note">Chưa có đơn nhờ giúp.</div>';E=`
      <div class="nb-chest-grid">
        <section class="nb-panel-card highlight">
          <h3 class="nb-section-title">Rương Tình Bạn (${n.friendshipTokens}/${rt})</h3>
          <div class="quest-bar floo-lv-bar">
            <div class="quest-bar-fill" style="width:${L}%"></div>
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
              Mở rương (🍀 ${rt})
            </button>
          </div>
        </section>

        <section class="nb-panel-card">
          ${(()=>{const S=e.sim.ensureCoopSupplyCrate(),m=e.sim.getNeighborhoodCoopSummary(),C=Math.min(100,Math.round(m.totalPoints/500*100)),P=["ottery_wheat","honey_carrot","garden_pumpkin","burrow_apple","cinnamon_apple_pie","farm_egg_wool"].map(y=>{const D=e.sim.getFarmItemCount(y),M=(e.sim.state.sandboxMode||D>=2)&&(e.sim.state.sandboxMode||S.playerContributedToday<Us),q=ce(y);return`<button type="button" data-coop-contrib="${y}" ${M?"":"disabled"} class="brass-btn ${M?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">Góp 2 ${p(q.name)} (${e.sim.state.sandboxMode?"∞":D})</button>`}).join(""),U=Hi.map(y=>{const D=S.claimedMilestones.includes(y.step),M=!D&&(e.sim.state.sandboxMode||m.totalPoints>=y.target);return`<button type="button" data-coop-milestone="${y.step}" ${M?"":"disabled"} class="brass-btn ${M?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">${D?`✓ Mốc ${y.step}`:`🎁 Mốc ${y.step} (${y.target}đ)`}</button>`}).join(""),V=m.syncedContributors.length>0?`<div class="hs-coop-roster">
                    <span class="hs-coop-roster-label">${m.isServerAuthoritative?`✨ Quỹ Liên Minh HPVN (+${m.syncedFriendPoints}đ):`:`🔥 Bạn Floo tuần này (+${m.syncedFriendPoints}đ):`}</span>
                    ${m.syncedContributors.slice(0,6).map(y=>`<span class="hs-coop-chip">${p(Re(y.avatarEmoji||"🦉",y.displayName))} <span class="hs-raw">${p(y.displayName)}</span> +${y.points}đ</span>`).join("")}
                  </div>`:'<div class="hs-coop-roster is-empty">Ghé thăm vườn bạn qua Cổng Floo để cộng dồn điểm Kiện Hàng tuần này cùng xóm!</div>';return`
              <h3 class="nb-section-title">Kiện Hàng Tương Trợ Chung (${m.totalPoints}/500)</h3>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${C}%"></div>
              </div>
              <div style="font-size:12px;color:var(--ink-soft);margin:4px 0 6px;">
                Đã góp hôm nay: ${S.playerContributedToday}/${Us} lượt · Vườn nhà ${m.localPoints}đ${m.syncedFriendPoints>0?` + Bạn Floo ${m.syncedFriendPoints}đ`:""}
              </div>
              ${V}
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${U}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">${P}</div>
            `})()}
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">SOS &amp; Đơn Cú</h3>
          <div class="floo-sos-wrap">
            ${I?`
                  <div class="nb-alert-banner ${I.rescuedAt?"ready":""}">
                    <span>${I.rescuedAt?`<strong>${p(I.rescuerEmoji??"🦉")} ${p(I.rescuerName??"Bạn HPVN")}</strong> đã cứu <strong>Màn ${I.stage}</strong>`:`Đang gọi cứu <strong>Màn ${I.stage}</strong>`}</span>
                    ${I.rescuedAt?'<button id="btnNbClaimMySos" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận</button>':""}
                  </div>
                `:`<div class="floo-muted-note">Cứu hộ: ${R}/${ht} · Nhận cứu: ${r}/${ht}</div>`}
          </div>
          <div>
            <div class="floo-sub-heading">Đơn Cú nhờ bạn (${v}/${os})</div>
            <div class="nb-crate-list">${d}</div>
          </div>
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">Lời nhắn thăm vườn</h3>
          <div class="nb-preset-notes">
            ${qn.map(S=>{const m=S.id===n.selectedPresetNoteId;return`
                <button type="button" data-nb-note="${S.id}" data-active="${m}" aria-pressed="${m}" class="brass-btn nb-note-btn">
                  ${S.emoji} ${p(S.shortVi)}
                </button>
              `}).join("")}
          </div>
        </section>
      </div>
    `}else E=`<div class="nb-log-list">${n.activityLog.length>0?n.activityLog.map(S=>{const m=new Date(S.timestamp),C=String(m.getHours()).padStart(2,"0"),B=String(m.getMinutes()).padStart(2,"0");return`
                <div class="nb-log-row">
                  <span class="nb-log-icon" aria-hidden="true">${p(S.icon)}</span>
                  <span class="nb-log-msg">${p(S.textVi)}</span>
                  <span class="nb-log-time">${C}:${B}</span>
                </div>
              `}).join(""):'<div class="nb-panel-card">Chưa có lưu bút.</div>'}</div>`;t.innerHTML=`
    ${T}
    ${E}
  `,t.dataset.activeNbTab=e.activeNeighborTab,Ye(t,s,!!(i&&i!==e.activeNeighborTab)),La(t);const u=t.querySelector("#flooPostcardCanvas");if(u){const d=us(e);sa().then(()=>aa(e.gameCanvas,d,u))}if(t.querySelectorAll("[data-nbtab]").forEach(d=>{d.addEventListener("click",()=>{e.activeNeighborTab=d.dataset.nbtab,me(e)})}),t.querySelector("#btnFlooOpenPostcardTab")?.addEventListener("click",()=>{e.activeNeighborTab="postcard",me(e)}),t.querySelector("#btnFlooQuickInvite")?.addEventListener("click",()=>{ys(e),me(e)}),t.querySelector("#btnPostcardShareFloo")?.addEventListener("click",()=>{ys(e),me(e)}),t.querySelectorAll("[data-postcard-theme]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.postcardTheme;e.sim.setPostcardFrameTheme(S),me(e)})}),t.querySelector("#btnNbClaimVisitorGift")?.addEventListener("click",()=>{const d=e.sim.claimHomeVisitorMysteryGift();d.ok||e.showToast(d.msg,"🎁"),e.refreshAll(),me(e)}),e.activeNeighborTab==="chest"){const d=e.sim.ensureCoopSupplyCrate().weekKey,S=Number(t.dataset.coopSyncedAt??0);Date.now()-S>3e4&&(t.dataset.coopSyncedAt=String(Date.now()),Ge.authoritativeClient.fetchCoopCrate({weekKey:d}).then(m=>{if(m.status!=="ok")return;js({weekKey:m.weekKey,totalPoints:m.totalPoints,contributors:m.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&me(e)}))}t.querySelectorAll("[data-coop-contrib]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.coopContrib,m=e.sim.contributeToCoopSupplyCrate(S,2);if(e.showToast(m.msg,m.ok?"📦":"🧺"),m.ok&&m.addedPoints>0){const C=e.sim.ensureCoopSupplyCrate().weekKey,B=`coop_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ge.authoritativeClient.contributeCoopCrate({weekKey:C,itemId:S,qty:2,points:m.addedPoints,requestId:B}).then(P=>{if(P.status!=="ok")return;js({weekKey:P.weekKey,totalPoints:P.totalPoints,contributors:P.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&me(e)})}e.refreshAll(),me(e)})}),t.querySelectorAll("[data-coop-milestone]").forEach(d=>{d.addEventListener("click",()=>{const S=Number(d.dataset.coopMilestone),m=e.sim.claimCoopCrateMilestone(S);e.showToast(m.msg,m.ok?"🎁":"📦"),e.refreshAll(),me(e)})}),t.querySelector("#frmFlooIdentityName")?.addEventListener("submit",d=>{d.preventDefault();const m=(t.querySelector("#inpFlooDisplayName")?.value??"").trim().slice(0,32);m&&(n.playerDisplayName=m,e.sim.saveToStorage(),Ot(e,!0),e.showToast(`🔥 Đã cập nhật biệt danh Cổng Floo: "${m}"!`,"🔥"),me(e))}),t.querySelector("#btnFlooRefreshDir")?.addEventListener("click",()=>{Ot(e,!0)}),t.querySelector("#btnFlooQuickJump")?.addEventListener("click",()=>{const d=qt(e.flooDirectoryRows,Date.now());d.length>0&&pt(e,d[0].uid,d)}),t.querySelectorAll("[data-floo-portal]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.flooPortal;if(!S)return;const m=qt(e.flooDirectoryRows,Date.now());pt(e,S,m)})}),t.querySelectorAll("[data-honor-tour]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.honorTour;S&&Ms(e,S)})});const N=()=>{const d=e.sim.openFriendshipChest();d.ok||e.showToast(d.msg,"🍀"),e.refreshAll(),me(e)};t.querySelector("#btnNbQuickOpenChest")?.addEventListener("click",N),t.querySelector("#btnNbOpenFriendshipChest")?.addEventListener("click",N);const A=e.root.querySelector("#btnNbOpenFriendsLeaderboard");A&&(A.onclick=()=>{e.sim.audio.playClick(),e.openLeaderboardDialog(void 0,"overall")}),t.querySelectorAll("#btnNbClaimMySos").forEach(d=>{d.addEventListener("click",()=>{const S=e.sim.claimPlayerMinigameSosRescue();S.ok||e.showToast(S.msg,"⚠️"),e.refreshAll(),me(e)})}),t.querySelector("#btnNbClaimAllLanterns")?.addEventListener("click",()=>{const d=[...e.sim.ensureNeighborSocial().homeLanternMarks];for(const S of d)e.sim.claimHomeLanternMark(S.id);e.refreshAll(),me(e)}),t.querySelectorAll("[data-nb-visit]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.nbVisit;S&&Po(e,S)})}),t.querySelector("#btnNbExitCurrentVisit")?.addEventListener("click",()=>{e.root.querySelector("#neighborDialog")?.close(),vs(e)}),t.querySelectorAll("[data-nb-crate]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.nbCrate??"",[m,C]=S.split("|");if(!m||!C)return;const B=e.sim.fulfillNeighborOwlCrate(m,C);B.ok||e.showToast(B.msg,"🧺"),e.refreshAll(),me(e)})}),t.querySelectorAll("[data-nb-rescue]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.nbRescue;if(!S)return;const m=e.sim.canRescueNeighborMinigame(S);if(!m.ok||!m.neighbor||!m.sos){e.showToast(m.reason??"Không thể giải cứu màn này lúc này!","🦉");return}qo(e,{neighborId:m.neighbor.id,neighborName:m.neighbor.name,neighborEmoji:m.neighbor.avatarEmoji,kind:m.sos.kind,stage:m.sos.stage})})}),t.querySelectorAll("[data-nb-note]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.nbNote;S&&(e.sim.setNeighborPresetNote(S),e.showToast("Đã cập nhật lời chúc treo Đèn Lồng Cú Đưa Thư!","🏮"),me(e))})})}function Ht(e){const t=e.sim.getTutorialWorldTarget();if(!t)return;e.cam.zoom<.85&&(e.cam.zoom=.98);const s=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory?-.35:e.tutorialMinimized?0:.95;$e(e.cam,t.gx+t.bw*.5+s,t.gy+t.bh*.5+s),e.onCameraJump?.()}function Do(e){const t=e.sim.getCurrentTutorialStep();if(!t)return{el:null,label:""};if(t.id==="harvest_wheat")return!e.sim.getTutorialWorldTarget()?{el:e.root.querySelector("#btnOpenSeedSilo"),label:"👇 Đặt ruộng"}:{el:null,label:""};if(t.id==="sow_and_merge_plot")return e.activeSeedCropId?{el:null,label:""}:e.seedTrayOpen?{el:e.root.querySelector('[data-seed-brush="english_rose"]:not([disabled])')??e.root.querySelector("[data-seed-brush]:not([disabled])"),label:"🌸 Chọn Hoa"}:{el:e.root.querySelector("#btnOpenSeedSilo"),label:"🌱 Kho Hạt"};if(t.id==="pasture_harvest_and_stock"){const i=Date.now();return e.sim.state.buildings.some(n=>J(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3?{el:null,label:""}:e.activePastureAnimalId?{el:null,label:""}:e.pastureTrayOpen?{el:e.root.querySelector('[data-pasture-brush="ottery_sheep"]:not([disabled])')??e.root.querySelector('[data-pasture-brush="burrow_hen"]:not([disabled])'),label:"🐾 Chọn thú"}:{el:e.root.querySelector("#btnOpenPastureTray"),label:"🐾 Chăn Thả"}}if(t.id==="seed_quiz_or_buy")return e.seedTrayOpen?{el:e.root.querySelector("#btnSeedTrayOpenQuiz"),label:"🪄 Nhận 0 Sickle"}:{el:e.root.querySelector("#btnTutorialPrimaryCta"),label:"🪄 Thần Chú"};if(t.id==="earn_magic_star")return{el:e.root.querySelector("#btnCornerPlayPuzzle"),label:"🍓 Chơi!"};if(t.id==="build_and_owl_order"){if(e.selectedCatalogItem)return{el:null,label:""};if(e.buildSheetOpen||e.activeCategory){const i=e.root.querySelector('[data-item-id="burrow_house_canon"]')??e.root.querySelector('[data-item-id="molly_apple_bakery"]');if(i)return{el:i,label:"✨ Chọn dựng!"}}return e.sim.getReadyOwlOrdersCount()>0?{el:e.root.querySelector("#btnOpenQuests"),label:"🦉 Giao Đơn!"}:{el:e.root.querySelector("#btnToggleBuildDock"),label:"🔨 Xây Dựng"}}return{el:null,label:""}}function ea(e){const t=e.root.querySelector("#tutorialHudSpotlight"),i=e.root.querySelector("#tutorialHudSpotlightLabel");if(e.root.querySelectorAll('[data-tutorial-anchor="true"]').forEach(g=>g.removeAttribute("data-tutorial-anchor")),!t)return;const s=!!document.querySelector("dialog[open]");if(e.photoModeActive||s||!e.sim.isTutorialActive()){t.classList.add("hidden");return}const{el:n,label:a}=Do(e);if(!n||n.id==="btnTutorialPrimaryCta"){t.classList.add("hidden");return}const c=n.getBoundingClientRect();if(c.width<8||c.height<8){t.classList.add("hidden");return}const o=!!n.closest("#seedBrushTray, #pastureBrushTray, #visitorDockBar");o||n.setAttribute("data-tutorial-anchor","true"),t.classList.toggle("use-css-anchor",!o);const l=6;t.style.setProperty("--spot-left",`${Math.round(c.left-l)}px`),t.style.setProperty("--spot-top",`${Math.round(c.top-l)}px`),t.style.setProperty("--spot-w",`${Math.round(c.width+l*2)}px`),t.style.setProperty("--spot-h",`${Math.round(c.height+l*2)}px`),t.classList.toggle("pill-below",c.top<110),i&&(i.textContent=a||"👇 Bấm"),t.classList.remove("hidden")}function Aa(){return typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover")&&typeof HTMLElement.prototype.showPopover=="function"}function Ro(e,t){if(Aa())try{t.matches(":popover-open")&&t.hidePopover()}catch{}t.classList.remove("is-legacy-open")}function No(e,t){if(Aa())try{t.matches(":popover-open")||t.showPopover();return}catch{}t.classList.add("is-legacy-open")}function Ft(e){const t=e.root.querySelector("#tutorialCoachCard");if(!t)return;const i=!!document.querySelector("dialog[open]"),s=e.manageMenuOpen||e.weatherPopoverOpen,n=e.sim.getCurrentTutorialStep();if(e.photoModeActive||i||s||!n){Ro(e,t),ea(e);return}e.sim.state.tutorial&&typeof e.sim.state.tutorial.minimized=="boolean"&&(e.tutorialMinimized=e.sim.state.tutorial.minimized);const a=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory||!!e.selectedCatalogItem;t.classList.toggle("docked-top",a),t.classList.toggle("is-minimized",e.tutorialMinimized);const c=e.sim.getReadyOwlOrdersCount(),o=`${n.index}:${n.id}:${e.tutorialMinimized?1:0}:${a?1:0}:${c}`;if(e.lastRenderedTutorialSig!==o){e.lastRenderedTutorialSig=o;const g=qs.map(f=>`<span class="tutorial-step-dot ${f.index<n.index?"done":f.index===n.index?"current":"upcoming"}" aria-hidden="true"></span>`).join("");if(e.tutorialMinimized)t.innerHTML=`
          <div class="tutorial-mini-bar">
            <img src="/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-mini-avatar" />
            <div class="tutorial-mini-info">
              <h2 id="tutorialCoachTitle" class="tutorial-mini-title">${p(n.title)}</h2>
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
        `;else{const f=n.id==="earn_magic_star"?'<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">5 Môn</button>':n.id==="build_and_owl_order"?`<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">${c>0?"Xây":"Đơn Cú"}</button>`:"",h=n.id==="build_and_owl_order"?c>0?"Giao đơn":"Xây dựng":n.ctaLabel;t.innerHTML=`
          <div class="tutorial-portrait-col">
            <img src="/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-molly-img" />
            <div
              class="tutorial-step-dots"
              role="progressbar"
              aria-valuemin="1"
              aria-valuemax="${qs.length}"
              aria-valuenow="${n.index+1}"
              aria-label="Tiến độ hướng dẫn Hang Sóc"
            >
              ${g}
            </div>
          </div>
          <div class="tutorial-body-col">
            <div class="tutorial-top-row">
              <div class="tutorial-speaker-pill">${p(n.speakerName)}</div>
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
            <h2 id="tutorialCoachTitle" class="tutorial-coach-title">${p(n.title)}</h2>
            <div class="tutorial-hint-strip">${p(n.hintVi)}</div>
            <div class="tutorial-footer-row">
              <span class="tutorial-reward-pill">Thưởng: ${p(n.rewardLabel)}</span>
              <div class="tutorial-cta-group">
                ${f}
                <button
                  id="btnTutorialPrimaryCta"
                  type="button"
                  data-tutorial-focus
                  class="brass-btn gold-cta tutorial-primary-cta"
                >${p(h)}</button>
              </div>
            </div>
          </div>
        `}t.querySelector("#btnTutorialExpand")?.addEventListener("click",()=>{e.tutorialMinimized=!1,e.sim.ensureTutorialState().minimized=!1,e.sim.saveToStorage(),Ft(e)}),t.querySelector("#btnTutorialMinimize")?.addEventListener("click",()=>{e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),Ft(e)}),t.querySelector("#btnTutorialSkip")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialSkipMini")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialPrimaryCta")?.addEventListener("click",()=>{_o(e,n.id)}),t.querySelector("#btnTutorialSecondaryCta")?.addEventListener("click",()=>{n.id==="earn_magic_star"?e.openPuzzleArcadeDialog():n.id==="build_and_owl_order"&&(c>0?(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()):(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()))})}No(e,t);const l=`${n.index}:${n.id}`;e.lastFocusedTutorialStepKey!==l&&(e.lastFocusedTutorialStepKey=l,requestAnimationFrame(()=>{t.querySelector("[data-tutorial-focus]")?.focus({preventScroll:!0})})),ea(e)}function _o(e,t){if(t==="harvest_wheat"){const i=e.sim.getTutorialWorldTarget();if(i)e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Ht(e),e.sim.onBuildingTactile?.(i.uid),Ft(e),e.showToast("Chạm vào ô Lúa Mì chín vàng để gặt!","🌾");else{const s=J("farmland_plot");s&&(e.selectedCatalogItem=s,e.refreshAll())}return}if(t==="sow_and_merge_plot"){Ht(e),e.seedFilterMode="flowers",e.openSeedTray("english_rose");return}if(t==="pasture_harvest_and_stock"){const i=Date.now();if(e.sim.state.buildings.some(n=>J(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3){const n=e.sim.getTutorialWorldTarget();e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Ht(e),n&&e.sim.onBuildingTactile?.(n.uid),Ft(e),e.showToast("Chạm vào ô Đồng Cỏ có trứng để thu hoạch!","🥚")}else Ht(e),e.openPastureTray("ottery_sheep");return}if(t==="seed_quiz_or_buy"){e.openSeedQuizDialog("meadow_daisy",null);return}if(t==="earn_magic_star"){e.openMatch3Dialog();return}t==="build_and_owl_order"&&(e.sim.getReadyOwlOrdersCount()>0?(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()):(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()))}export{Xi as $,kt as A,Ze as B,Oi as C,Fi as D,ba as E,Jo as F,el as G,ua as H,Gi as I,tl as J,Xo as K,qe as L,sl as M,va as N,lo as O,ct as P,nl as Q,ro as R,$t as S,il as T,co as U,ol as V,ha as W,St as X,Ki as Y,Qi as Z,xs as _,Wi as a,ds as a0,Yi as a1,al as a2,se as a3,pl as a4,Mo as a5,Ca as a6,He as a7,fe as a8,ts as a9,ll as aa,ae as ab,Te as ac,gl as ad,Io as ae,ml as af,me as ag,Ht as ah,Do as ai,ea as aj,Ro as ak,No as al,Ft as am,_o as an,La as ao,dt as ap,Yo as b,re as c,Bo as d,p as e,cl as f,dl as g,ji as h,gs as i,qo as j,Po as k,Wo as l,Ms as m,pt as n,Ot as o,Ko as p,rl as q,Eo as r,Qo as s,vs as t,ao as u,_i as v,Zo as w,Vt as x,ps as y,Ui as z};
