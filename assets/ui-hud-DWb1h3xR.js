const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/harvestFeastModal-DRk_JFT7.css","assets/farmModalsExtended-sshP2nrc.css","assets/megaSystems-PScsc0vd.css","assets/neighborModal-D-BxFdFR.css","assets/suitcaseModal-YuLThPBP.css","assets/albumModal-5t1pBufK.css","assets/questModal-BuezjwQh.css","assets/weeklyDerby-Cd49pmAI.css","assets/settingsModal-BEaKZifw.css"])))=>i.map(i=>d[i]);
import{t as ts,u as _a,v as aa,w as Ia,x as Da,y as Ra,z as Na,A as Oa,B as Va,D as et,E as Fa,F as gt,M as Ct,G as Ga,H as za,I as Mt,J as Ua,C as na,a as ss,K as ja,L as Wa,N as ia,P as oa,Q as la,R as as,T as vs,U as Ka,V as Qa,W as Es,X as Ft,Y as Xa,Z as Ya,_ as Za,$ as Ja,a0 as en,a1 as ra,a2 as tn,a3 as ca,a4 as sn,a5 as Bs,a6 as Gt,a7 as Hs,a8 as qs,a9 as an,aa as nn,ab as on,ac as ln,ad as da,ae as rn,af as cn,ag as dn,ah as Ps,ai as pn,aj as gn,ak as mn,al as bn,am as un,an as yn,ao as _s,ap as zt,aq as vn,ar as hn,as as fn,at as Sn,au as $n,av as wn,aw as Tn,ax as xn,ay as kn,az as Cn,aA as Mn,aB as We,aC as Dt,aD as Z,aE as hs,aF as Ln,aG as An,aH as Is,aI as En,aJ as Bn,aK as Hn,aL as qn,aM as ns,aN as pa,aO as Pn,aP as _n,aQ as In,aR as Dn,aS as Rn,aT as Nn,aU as On,aV as $t,aW as Vn,aX as ze,aY as Fn,aZ as Gn,a_ as zn,a$ as Un,b0 as jn,b1 as Ds,b2 as Wn,b3 as Ut,b4 as jt,b5 as tt,b6 as Kn,b7 as Qn,b8 as Xn,b9 as Yn,S as Zn,ba as Ie,bb as Rs,bc as Jn,bd as ei,be as ga,bf as ti,bg as si,bh as fs,bi as is,bj as ai,bk as ni,bl as Ns,bm as ii,bn as oi,bo as li,bp as it,bq as Fe,br as Pe,bs as ri,bt as ci,bu as Bt,bv as di,bw as ot,bx as ut,by as wt,i as pi,bz as Os,bA as Wt,bB as Vs,bC as gi,bD as mi,bE as bi,bF as ui,bG as yi,bH as Fs,bI as Gs,bJ as vi,bK as hi,bL as ma,bM as ba,bN as zs,bO as fi}from"./sim-core-OtSJ5thY.js";import{M as Us,k as qe,g as J,G as Lt,f as ne,F as ye,P as De,a2 as Rt,aR as Ss,a1 as Ee,n as st,m as Kt,Z as Ke,d as $s,a5 as lt,ar as Si,p as de,a0 as $i,a8 as Ht,b as ce,c as js,j as wi,aS as Tt,a as Ve,ac as Ti,ay as os,ai as xi,a3 as ki,ak as Ci,a6 as ua,ad as Mi,ae as Li,af as qt,as as Ai,H as at,Y as Ei,aT as Bi,W as Ws}from"./game-data-CointZXl.js";import{h as ke,i as At,C as yt,u as Hi}from"./engine-core-C_CKTvZu.js";import{_ as Be}from"./vendor-CRKmi7r_.js";import{t as qi}from"./engine-DRdOSxAU.js";const Ks=new Map;function Pi(e){const t=Ks.get(e);if(t)return t;let n;switch(e){case"events":n=Promise.all([Be(()=>Promise.resolve({}),__vite__mapDeps([0])),Be(()=>Promise.resolve({}),__vite__mapDeps([1]))]);break;case"workshop":n=Be(()=>Promise.resolve({}),__vite__mapDeps([1]));break;case"megaSystems":n=Be(()=>Promise.resolve({}),__vite__mapDeps([2]));break;case"neighbor":n=Be(()=>Promise.resolve({}),__vite__mapDeps([3]));break;case"suitcase":n=Be(()=>Promise.resolve({}),__vite__mapDeps([4]));break;case"album":n=Promise.all([Be(()=>Promise.resolve({}),__vite__mapDeps([5])),Be(()=>Promise.resolve({}),__vite__mapDeps([1]))]);break;case"quest":n=Promise.all([Be(()=>Promise.resolve({}),__vite__mapDeps([6])),Be(()=>Promise.resolve({}),__vite__mapDeps([7]))]);break;case"settings":n=Be(()=>Promise.resolve({}),__vite__mapDeps([8]));break}return Ks.set(e,n),n}function p(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Pt=["path","shop","creature","decor"];function _i(e){return e.id.startsWith("house_")?"houses":e.isZooFence||e.id.startsWith("fence_")||e.id==="burrow_stone_rune_fence"||e.id==="burrow_oak_picket_fence"||e.id==="burrow_boxwood_hedge_fence"||e.id==="burrow_cobble_wall_fence"||e.id==="burrow_flower_arch_gate"||e.id==="halloween_arch"||e.id==="hogsmeade_stone_bridge"||e.id==="floo_fireplace_gate"?"fences":e.isBench||e.id==="floating_candles_post"||e.id==="patronus_ward_lantern"||e.id==="burrow_stone_bench_lantern"?"lights":e.isFarmlandPlot||e.connectableGroup||e.id.startsWith("tree_")||e.id==="burrow_apple_orchard"||e.id==="whomping_willow"||e.id==="burrow_oak_tree"||e.id==="burrow_pine_tree"||e.id==="burrow_magic_tree"||e.id==="burrow_sakura_tree"||e.id==="burrow_autumn_maple_tree"||e.id==="burrow_weeping_willow_tree"||e.id==="burrow_golden_birch_tree"||e.id==="burrow_lemon_citrus_tree"||e.id==="burrow_lavender_stone_bush"?"nature":"landmarks"}const Ii=new Set(["path_cobble","path_snow_brick","path_wood_pier","path_terracotta_brick","path_sakura_flagstone","path_moss_stepping","path_golden_yellow_brick","path_blue_slate","path_bamboo_boardwalk","path_marble_checker","path_sandstone_mosaic","path_autumn_leaf_trail","path_river_pebble","path_red_carpet_royal","path_hex_honeycomb","path_amethyst_rune","path_pastel_candy","path_basalt_ember","path_beach_shell_sand","path_lavender_cobble","path_timber_log_slices","path_crystal_ice_tile","path_emerald_garden_tile","marble_bench","floating_candles_post","patronus_ward_lantern","burrow_stone_rune_fence"]);function _e(e){return!!e.yuleCollection||e.id.startsWith("yule_")||e.id==="snowy_pines"}function ya(e){return e.spriteKey?`/game/trang-trai-hang-soc/sprites/${e.spriteKey}.webp`:Ii.has(e.id)?`/game/trang-trai-hang-soc/paintings/catalog/${e.id}.webp`:null}function le(e){e.selectedCatalogItem=null,e.moveModeActive=!1,e.moveKeepActiveAfterDrop=!1,e.quickStashBrushActive=!1,e.movingBuildingUid=null,e.bulldozerActive=!1,e.pincerActive=!1,e.pincerPicked=null,e.pendingTouchTile=null,e.onBuildStateReset?.()}const Di=12;function jo(){return[]}function Wo(e,t){return[t,...e.filter(s=>s!==t)].slice(0,Di)}const vt=[{mode:"none",label:"Nhiệt"},{mode:"cleanliness",label:"Vệ Sinh"},{mode:"wonder",label:"Kỳ Diệu"},{mode:"biome",label:"Sinh Thái"}],Ri=[".aaa-codex-scroll",".feast-tier-list",".nb-log-list"];function pt(e){if(!e)return{boxTop:0,parentTop:0,dialogTop:0,innerScrollTops:[]};const t=e.parentElement,n=e.closest("dialog"),s=[];for(const i of Ri){const a=e.querySelector(i);a&&a.scrollTop>0&&s.push({selector:i,top:a.scrollTop})}return{boxTop:e.scrollTop,parentTop:t?t.scrollTop:0,dialogTop:n?n.scrollTop:0,innerScrollTops:s}}function Qe(e,t,n=!1){if(!e)return;const s=e.parentElement,i=e.closest("dialog");if(n){e.scrollTop=0,s&&(s.scrollTop=0),i&&(i.scrollTop=0);return}t.boxTop>0&&(e.scrollTop=t.boxTop),s&&t.parentTop>0&&(s.scrollTop=t.parentTop),i&&t.dialogTop>0&&(i.scrollTop=t.dialogTop);for(const a of t.innerScrollTops){const g=e.querySelector(a.selector);g&&(g.scrollTop=a.top)}}function Ko(e){const t=document.createElement("div");t.className="hud-shell-root",t.innerHTML=`
      <div id="hudFrameTop" class="hud-frame-top">
        <!-- KHU VƯỜN HAGRID × HANG SÓC COMPACT SINGLE-ROW TOP HUD -->
        <header class="ts-top-hud hg-top-hud">
          <!-- 1. TOP-LEFT: Level Ring + Unified Supplies Pill -->
          <div class="ts-hud-topleft hg-top-left">
            <button
              id="btnOpenRoadmap"
              type="button"
              class="hg-level-btn"
              aria-label="Hồ sơ cấp độ và lộ trình 777.777 cấp"
              title="Cấp Độ Điền Trang &amp; Lộ Trình 777.777 Cấp"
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
                <img src="/game/trang-trai-hang-soc/sprites/m3_icon_star.webp" alt="" class="hg-res-star-img" aria-hidden="true" />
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
                <img src="/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp" alt="" class="hg-round-img" aria-hidden="true" />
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
                <img src="/game/trang-trai-hang-soc/sprites/ui_icon_staff.webp" alt="" class="hg-round-img" aria-hidden="true" />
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
            <span id="btnHudStarChip" class="stat-chip" title="Sao Phép Thuật"><img src="/game/trang-trai-hang-soc/sprites/m3_icon_star.webp" alt="" class="m3-inline-icon" /> <span id="lblPuzzleStars">3</span></span>
            <span id="btnHudHeartChip" class="stat-chip" title="Tim Bùa Gặt"><img src="/game/trang-trai-hang-soc/sprites/m3_icon_heart.webp" alt="" class="m3-inline-icon" /> <span id="lblPuzzleHearts">5/5</span></span>
            <button id="btnHappySmiley" type="button" class="stat-chip stat-chip-btn" title="Sổ Cái">Vui <span id="lblWonder">4.5</span></button>
            <span id="lblFestival" class="stat-chip chip-fest hidden">🎃</span>
            <button id="lblClock" type="button" class="stat-chip stat-chip-btn chip-clock chip-clock-btn" aria-expanded="false" aria-controls="weatherPopoverMenu">--:--</button>
          </div>

          <!-- Sự kiện, Bản đồ & Cài đặt (gọn 2 hàng × 3 ô, bỏ trùng lối tắt đã có trên thanh HUD trên cùng) -->
          <p class="hg-menu-group" id="hgMenuGroupPlaces">Sự kiện &amp; Bản đồ</p>
          <div class="hg-menu-grid" role="group" aria-labelledby="hgMenuGroupPlaces">
            <button id="btnOpenHarvestFeast" type="button" data-unlock-feature="events_and_social" data-unlock-level="3" class="hg-menu-node hg-menu-node-featured" title="Đại Tiệc Mùa Gặt, Hội Chợ Ruy-Băng &amp; Bảng Đa Nhiệm">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/game/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="hg-menu-node-img" /></span>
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
            <button id="btnOpenWorldMap" type="button" class="hg-menu-node" title="Đại Bản Đồ 12 Vùng Đất (Gồm Hồ Sen &amp; Vịnh Biển) &amp; Lộ Trình 777.777 Cấp">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/game/trang-trai-hang-soc/sprites/ui_icon_world_map.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Bản Đồ</span>
            </button>
            <button id="btnOpenSuitcase" type="button" data-unlock-feature="events_and_social" data-unlock-level="3" class="hg-menu-node" title="Vali Bảo Tồn Sinh Vật Huyền Bí (Phím B)">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/game/trang-trai-hang-soc/sprites/ui_icon_suitcase.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Vali Thú</span>
              <span id="badgeSuitcaseCount" class="badge-dot hidden">0</span>
              <span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 5px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.2;pointer-events:none;">Cấp 3</span>
            </button>
            <button id="btnOpenMenuSeedQuiz" type="button" class="hg-menu-node" title="Sổ Tay Cổ Ngữ &amp; Học Viện Thần Chú Đa Ngữ">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/game/trang-trai-hang-soc/sprites/ui_notebook.webp" alt="" class="hg-menu-node-img" /></span>
              <span class="hg-menu-label">Sổ Tay</span>
            </button>
            <button id="btnOpenSettings" type="button" class="hg-menu-node" title="Cài Đặt Âm Nhạc, Thời Tiết &amp; Lưu Game">
              <span class="hg-menu-medal" aria-hidden="true"><img src="/game/trang-trai-hang-soc/sprites/ui_settings_gear.webp" alt="" class="hg-menu-node-img" /></span>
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

          <!-- Khảo Thí & Giải Trí: 9 môn mini-game Cúp 4 Nhà (6 cổ điển + Khảm Ngọc, Vườn Thủ & Bắn Bóng, 3 hàng × 3 ô cân đối) -->
          <p class="hg-menu-group" id="hgMenuGroupGames">Khảo Thí &amp; Giải Trí</p>
          <div class="hg-menu-games-pills hg-menu-games-pills-mixed" role="group" aria-labelledby="hgMenuGroupGames">
            <button id="btnOpenMatch3" type="button" data-switch-minigame="match3" class="hg-game-pill" title="Bùa Gặt Honeydukes — ${Us.toLocaleString("vi-VN")} Màn (Phím J)">
              Bùa Gặt <small id="lblMatch3Lv" class="sr-only-hud">1/${Us}</small>
            </button>
            <button id="btnOpenPuzzleArcade" type="button" data-switch-minigame="caro" class="hg-game-pill" title="Dò Mìn Phép Thuật — ${qe.toLocaleString("vi-VN")} Màn (Phím K)">
              Dò Mìn <small id="lblArcadeTowerLv" class="sr-only-hud">0/${qe*5}</small>
            </button>
            <button type="button" data-switch-minigame="sudoku" class="hg-game-pill" aria-label="Số Học Huyền Bí" title="Số Học Huyền Bí — ${qe.toLocaleString("vi-VN")} Màn">Số Học</button>
            <button type="button" data-switch-minigame="blocks" class="hg-game-pill" aria-label="Sinh Vật Huyền Bí" title="Sinh Vật Huyền Bí — ${qe.toLocaleString("vi-VN")} Màn">Sinh Vật</button>
            <button type="button" data-switch-minigame="jigsaw" class="hg-game-pill" aria-label="Tranh Ghép Phép Thuật" title="Tranh Ghép Phép Thuật — ${qe.toLocaleString("vi-VN")} Màn">Tranh Ghép</button>
            <button type="button" data-switch-minigame="chess" class="hg-game-pill" aria-label="Bắn Cá Hồ Đen" title="Bắn Cá Hồ Đen — ${qe.toLocaleString("vi-VN")} Màn">Bắn Cá</button>
            <button type="button" data-switch-minigame="block_blast" data-unlock-feature="derby_and_bonus" data-unlock-level="4" class="hg-game-pill hg-game-pill-bonus" aria-label="Khảm Ngọc Phép" title="Khảm Ngọc Phép — Tính điểm Cúp 4 Nhà · Rút ngắn ủ xưởng &amp; rơi Phích Cắm">Khảm Ngọc<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 4</span></button>
            <button type="button" data-switch-minigame="pvz" data-unlock-feature="derby_and_bonus" data-unlock-level="4" class="hg-game-pill hg-game-pill-bonus" aria-label="Vườn Thủ Hang Sóc" title="Vườn Thủ Hang Sóc — Tính điểm Cúp 4 Nhà · Tưới ruộng tự động &amp; Bình Sương Mai">Vườn Thủ<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 4</span></button>
            <button type="button" data-switch-minigame="bubble_shooter" data-unlock-feature="derby_and_bonus" data-unlock-level="4" class="hg-game-pill hg-game-pill-bonus" aria-label="Bắn Bóng Độc Dược" title="Bắn Bóng Độc Dược — Tính điểm Cúp 4 Nhà · +1 Phân Ủ Thảo Dược &amp; rút giờ Đồng Cỏ">Bắn Bóng<span class="hg-tier-lock-pill hidden" aria-hidden="true" style="position:absolute;top:2px;right:2px;padding:1px 4px;border-radius:999px;background:rgba(20,38,29,0.92);border:1px solid rgba(244,198,104,0.55);color:var(--hs-brass-bright, #fde68a);font-size:10px;font-weight:700;line-height:1.1;pointer-events:none;">Cấp 4</span></button>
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
          <img class="yule-event-banner-img" src="/game/trang-trai-hang-soc/sprites/yule_blue_spruce_starlight.webp" alt="" aria-hidden="true" draggable="false" />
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
          <img src="/game/trang-trai-hang-soc/sprites/ui_icon_owl_orders.webp" alt="" class="ts-card-art" aria-hidden="true" />
          <span class="ts-card-label">Đơn Cú</span>
          <span id="badgeQuestCount" class="ts-red-badge">3</span>
        </button>
        <button id="btnOpenSeedSilo" type="button" aria-pressed="false" class="ts-card-btn hg-dock-card" title="Kho Hạt Giống &amp; Hoa Hang Sóc" aria-label="Kho Hạt Giống">
          <img src="/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp" alt="" class="ts-card-art" aria-hidden="true" />
          <span class="ts-card-label">Kho Hạt</span>
        </button>
        <button id="btnOpenPastureTray" type="button" aria-pressed="false" class="ts-card-btn hg-dock-card" title="Đồng Cỏ Chăn Thả" aria-label="Đồng Cỏ Chăn Thả">
          <img src="/game/trang-trai-hang-soc/sprites/ui_icon_pasture_bell.webp" alt="" class="ts-card-art" aria-hidden="true" />
          <span class="ts-card-label">Chăn Thả</span>
        </button>
        <button id="btnToggleBuildDock" type="button" aria-pressed="false" class="ts-card-btn hg-dock-card" title="Kho Xây Dựng Bản Vẽ Công Trình" aria-label="Xây Dựng">
          <img src="/game/trang-trai-hang-soc/sprites/ui_icon_hammer_wand.webp" alt="" class="ts-card-art" aria-hidden="true" />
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
            <img id="imgCornerPlayIcon" src="/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp" alt="" class="ts-card-art hg-play-art" />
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
          <button type="button" data-cat="shop" aria-pressed="false" class="brass-btn"><img src="/game/trang-trai-hang-soc/sprites/ui_icon_shop.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Công Trình</button>
          <button type="button" data-cat="creature" aria-pressed="false" class="brass-btn"><img src="/game/trang-trai-hang-soc/sprites/ui_icon_creature.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Sản Xuất</button>
          <button type="button" data-cat="path" aria-pressed="false" class="brass-btn"><img src="/game/trang-trai-hang-soc/sprites/ui_icon_path.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Đường</button>
          <button type="button" data-cat="decor" aria-pressed="false" class="brass-btn"><img src="/game/trang-trai-hang-soc/sprites/ui_icon_decor.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Trang Trí</button>
          <button type="button" data-decor-event="christmas" aria-pressed="false" class="brass-btn"><img src="/game/trang-trai-hang-soc/sprites/ui_gift_box.webp" alt="" class="hud-3d-icon" aria-hidden="true" /> Giáng Sinh</button>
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

      <!-- DIALOG 2: 777,777 LEVELS & 12 ZONES ROADMAP -->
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

    `,e.root.appendChild(t),e.minimapCanvas=e.root.querySelector("#minimapCanvas")}function Qo(e){const t=()=>{e.openLastPlayedMinigame()};e.root.querySelectorAll("[data-switch-minigame]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.switchMinigame;e.closeHudPopovers(),!y||y==="match3"?e.openMatch3Dialog():y==="farm"?(e.root.querySelector("#match3Dialog")?.close(),e.root.querySelector("#puzzleArcadeDialog")?.close(),e.root.querySelector("#seedQuizDialog")?.close(),e.openLeaderboardDialog("farm","valley")):y==="seedquiz"?e.openSeedQuizDialog():e.openPuzzleArcadeDialog(y)})});const n=()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog")?.showModal()};e.root.querySelector("#btnCornerPlayPuzzle")?.addEventListener("click",t),e.root.querySelector("#chipHudSickle")?.addEventListener("click",n),e.root.querySelector("#xpBarShell")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.renderRoadmapDialog();const y=e.root.querySelector("#roadmapDialog");y&&!y.open&&y.showModal()}),e.root.querySelector("#btnOpenMenuSeedQuiz")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSeedQuizDialog(void 0,null,void 0,void 0,void 0,"codex")});const s=l=>{l?.stopPropagation(),e.closeHudPopovers(),e.openWorkshopDialog("barn")};e.root.querySelector("#btnOpenSeedSilo")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.toggleSeedTray()}),e.root.querySelector("#btnOpenPastureTray")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.togglePastureTray()}),e.root.querySelector("#btnOpenStorageBarn")?.addEventListener("click",s),e.root.querySelector("#chipHudBarn")?.addEventListener("click",s),e.root.querySelector("#btnHappySmiley")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnToggleBuildDock")?.addEventListener("click",()=>{if(e.closeHudPopovers(),e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive)e.collapseBuildDock(),le(e);else{const y=e.selectedCatalogItem,L=!!(y&&_e(y)),H=y?.category;e.closeSeedTray(),e.closePastureTray(),le(e),e.inspectSelection=null,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=L,e.activeCategory=L?"decor":H&&Pt.includes(H)?H:"shop"}e.refreshAll()}),e.root.querySelector("#btnToggleMinimapHud")?.addEventListener("click",()=>{e.closeHudPopovers(),e.minimapHudVisible=!e.minimapHudVisible,e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.minimapHudVisible&&(e.minimapCollapsed=!1,e.minimapCanvas.classList.remove("hidden")),e.refreshDock()}),e.root.querySelector("#btnToggleQuestTrackerHud")?.addEventListener("click",()=>{e.closeHudPopovers();const l=e.root.querySelector("#questTrackerPanel"),y=l?!l.classList.toggle("hidden"):!1;e.root.querySelector("#btnToggleQuestTrackerHud")?.setAttribute("aria-pressed",String(y)),y&&e.refreshQuestTracker()}),e.root.querySelector("#btnHudActiveBuilds")?.addEventListener("click",()=>{e.closeHudPopovers();const l=e.sim.getActiveConstructions(Date.now());if(l.length===0)return;e.activeBuildCycleIdx=(e.activeBuildCycleIdx+1)%l.length;const y=l[e.activeBuildCycleIdx],L=J(y.itemId),H=y.gx+(L?.width??1)*.5,w=y.gy+(L?.height??1)*.5;le(e),e.onFocusGridSmooth?e.onFocusGridSmooth(H,w,Math.max(e.cam.zoom,.95)):ke(e.cam,H,w),e.inspectSelection={kind:"building",uid:y.uid},e.renderInspector()}),e.root.querySelector("#btnToggleManageMenu")?.addEventListener("click",l=>{l.stopPropagation(),e.toggleManagePopover()}),e.root.querySelector("#btnToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnManageToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnHudRoundOrb")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#lblClock")?.addEventListener("click",l=>{l.stopPropagation(),e.toggleWeatherPopover()});const i=()=>{if(e.closeHudPopovers(),e.sim.isLayoutEditModeActive()){const l=e.sim.commitLayoutEditMode();le(e),e.showToast(l.msg,"🔨")}else{const l=e.sim.enterLayoutEditMode();l.ok&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0),e.showToast(l.msg,l.ok?"🔨":"⚠️")}e.refreshAll()};e.root.querySelector("#btnToggleLayoutEdit")?.addEventListener("click",i),e.root.querySelector("#btnMenuLayoutEdit")?.addEventListener("click",i),e.root.querySelector("#btnMenuStrollMode")?.addEventListener("click",()=>{e.closeHudPopovers(),le(e);const l=e.sim.toggleStrollMode();e.showToast(l.msg,"🧙"),e.refreshAll()}),e.root.querySelector("#btnOpenDailyProphet")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDailyProphetDialog()}),e.root.querySelector("#btnOpenHogwartsExpress")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openHogwartsExpressDialog()}),e.root.querySelector("#btnOpenDobbyHelper")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDobbyHelperDialog()}),e.root.querySelector("#btnOpenRiverFishing")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openRiverFishingDialog()}),e.root.querySelector("#btnEditQuickStash")?.addEventListener("click",()=>{if(!e.sim.isLayoutEditModeActive())return;const l=!e.quickStashBrushActive;e.quickStashBrushActive=l,l?(e.moveModeActive=!1,e.movingBuildingUid=null,e.selectedCatalogItem=null,e.showToast("📦 Cọ Cất 1 chạm: chạm vào công trình/trang trí để cất nhanh vào Kho!","📦")):(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.showToast("✋ Đã chuyển lại chế độ Dời công trình 1 chạm.","✋")),e.refreshAll()}),e.root.querySelector("#btnEditOpenStash")?.addEventListener("click",()=>{e.quickStashBrushActive=!1,e.moveModeActive=!1,e.movingBuildingUid=null,e.buildSheetOpen=!0,e.christmasTabActive=!1,e.activeCategory="decor",e.activeDecorFilter="stashed",e.refreshAll()}),e.root.querySelector("#btnEditUndo")?.addEventListener("click",()=>{e.sim.undoBuild()?(e.showToast("↩ Đã hoàn tác thao tác quy hoạch.","↩"),e.refreshAll()):e.showToast("Chưa có thao tác nào để hoàn tác.","⚠️")}),e.root.querySelector("#btnEditRedo")?.addEventListener("click",()=>{e.sim.redoBuild()?(e.showToast("↪ Đã làm lại thao tác quy hoạch.","↪"),e.refreshAll()):e.showToast("Chưa có thao tác nào để làm lại.","⚠️")}),e.root.querySelector("#btnEditCommit")?.addEventListener("click",()=>{const l=e.sim.commitLayoutEditMode();le(e),e.showToast(l.msg,"🔨"),e.refreshAll()}),e.root.querySelector("#btnEditCancel")?.addEventListener("click",()=>{const l=e.sim.cancelLayoutEditMode();le(e),e.showToast(l.msg,"↩"),e.refreshAll()}),e.root.querySelector("#btnEditStashAll")?.addEventListener("click",()=>{const l=e.sim.stashAllDecorItems();e.showToast(l.msg,l.ok?"📦":"⚠️"),e.refreshAll()}),e.root.querySelector("#btnEditRestoreAll")?.addEventListener("click",()=>{const l=e.sim.restoreAllStashedDecor();e.showToast(l.msg,l.ok?"🌸":"⚠️"),e.refreshAll()}),e.root.querySelectorAll("[data-edit-preset]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.editPreset;if(e.sim.activePresetSlot=y,e.sim.state.layoutPresets?.[y]){const L=e.sim.applyLayoutPreset(y);e.showToast(L.msg,L.ok?"🔨":"⚠️")}else{const L=e.sim.saveLayoutPreset(y);e.showToast(`Đã lưu "${L.label}" (${L.placements.length} công trình)!`,"🔨")}e.refreshAll()})}),e.root.querySelector("#btnEditSavePreset")?.addEventListener("click",()=>{const l=e.sim.activePresetSlot||"layout_1",y=e.sim.saveLayoutPreset(l);e.showToast(`Đã cập nhật "${y.label}" (${y.placements.length} công trình)!`,"🔨"),e.refreshAll()});const a=e.root.querySelector("#secondaryMapToolsBar");if(a&&typeof HTMLElement<"u"&&!("focusGroup"in HTMLElement.prototype)){const l=Array.from(a.querySelectorAll("button"));l.forEach((y,L)=>{y.tabIndex=L===0?0:-1}),a.addEventListener("focusin",({target:y})=>{y instanceof HTMLButtonElement&&l.includes(y)&&l.forEach(L=>{L.tabIndex=L===y?0:-1})}),a.addEventListener("keydown",y=>{if(l.length===0)return;const L=Math.max(0,l.findIndex(f=>f===document.activeElement)),H=typeof getComputedStyle=="function"&&getComputedStyle(a).direction==="rtl";let w=-1;y.key==="ArrowRight"?w=(L+(H?-1:1)+l.length)%l.length:y.key==="ArrowLeft"?w=(L+(H?1:-1)+l.length)%l.length:y.key==="Home"?w=0:y.key==="End"&&(w=l.length-1),w>=0&&(y.preventDefault(),l[w]?.focus())})}const g=l=>{const y=e.root.querySelector("#buildDrawer");if(!y)return;const L=Math.max(180,Math.round(y.clientWidth*.68))*l,H=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;y.scrollBy({left:L,behavior:H?"auto":"smooth"})};e.root.querySelector("#btnDrawerScrollPrev")?.addEventListener("click",()=>{g(-1)}),e.root.querySelector("#btnDrawerScrollNext")?.addEventListener("click",()=>{g(1)});const o=(l,y)=>{l?.addEventListener("wheel",L=>{const H=y?l.querySelector(y):l;H&&H.scrollWidth>H.clientWidth+4&&Math.abs(L.deltaY)>Math.abs(L.deltaX)&&L.deltaY!==0&&(H.scrollLeft+=L.deltaY,L.preventDefault())},{passive:!1})};o(e.root.querySelector("#buildDrawer")),o(e.root.querySelector("#decorCollectionFilterBar")),o(e.root.querySelector("#seedBrushTray"),".seed-tray-scroll"),o(e.root.querySelector("#pastureBrushTray"),".seed-tray-scroll"),window.addEventListener("pointerdown",l=>{if(!e.manageMenuOpen&&!e.weatherPopoverOpen)return;const y=l.target;if(!y)return;const L=e.root.querySelector("#managePopoverMenu"),H=e.root.querySelector("#weatherPopoverMenu"),w=e.root.querySelector("#btnToggleManageMenu"),f=e.root.querySelector("#lblClock");L?.contains(y)||H?.contains(y)||w?.contains(y)||f?.contains(y)||e.closeHudPopovers()}),window.addEventListener("resize",()=>{e.manageMenuOpen?e.positionFloatingPopover(e.root.querySelector("#btnToggleManageMenu"),e.root.querySelector("#managePopoverMenu")):e.weatherPopoverOpen&&e.positionFloatingPopover(e.root.querySelector("#lblClock"),e.root.querySelector("#weatherPopoverMenu"))}),e.root.querySelector("#btnCloseManageMenu")?.addEventListener("click",()=>e.closeHudPopovers()),e.root.querySelector("#btnAccioAll")?.addEventListener("click",()=>{e.closeHudPopovers(),e.sim.castAccioHarvestAll()}),e.root.querySelector("#btnOpenWorkshop")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openWorkshopDialog()}),e.root.querySelector("#btnOpenSuitcase")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSuitcaseDialog()}),e.root.querySelector("#btnOpenQuests")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()}),e.root.querySelector("#yuleEventBanner")?.addEventListener("click",()=>{e.activeQuestTab="quests",e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()});const r=()=>{e.openNeighborDialog()};e.root.querySelector("#btnOpenNeighbors")?.addEventListener("click",r),e.root.querySelector("#btnManageOpenNeighbors")?.addEventListener("click",r);const c=()=>{e.openHarvestFeastDialog()};e.root.querySelector("#btnOpenHarvestFeast")?.addEventListener("click",c),e.root.querySelector("#btnManageOpenFeast")?.addEventListener("click",c),e.root.querySelector("#ribbonUnveilToastCard")?.addEventListener("click",()=>{const l=e.root.querySelector("#ribbonUnveilToastCard");l&&l.classList.add("hidden"),e.ribbonBannerTimer&&(window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=0)});const b=()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog").showModal()};e.root.querySelector("#btnOpenRoadmap")?.addEventListener("click",b),e.root.querySelector("#btnOpenZones")?.addEventListener("click",b),e.root.querySelector("#btnOpenWorldMap")?.addEventListener("click",b),e.root.querySelector("#btnOpenFinance")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnHudHouseCup")?.addEventListener("click",()=>{e.openHouseCupAndLeaderboardDialog("cup")}),e.root.querySelector("#btnOpenAlbum")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderAlbumDialog(),e.root.querySelector("#albumDialog").showModal()}),e.root.querySelector("#btnCycleHeatmap")?.addEventListener("click",()=>{const l=vt.findIndex(w=>w.mode===e.sim.heatmapMode),y=vt[(l+1)%vt.length];e.sim.heatmapMode=y.mode;const L=e.root.querySelector("#btnCycleHeatmap"),H=y.mode!=="none";L.textContent=y.label,L.setAttribute("data-active",String(H)),L.setAttribute("aria-pressed",String(H)),H&&e.showToast(`Đã bật ${y.label}!`,"🌡️")}),e.root.querySelector("#btnPhotoMode")?.addEventListener("click",()=>{e.closeHudPopovers(),e.togglePhotoMode(!0)}),e.root.querySelector("#btnExitPhoto")?.addEventListener("click",()=>{e.togglePhotoMode(!1)}),e.root.querySelector("#btnSavePhotoPng")?.addEventListener("click",l=>{const y=l.currentTarget;y.disabled||(y.disabled=!0,ts(e.gameCanvas,`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`).then(()=>e.showToast("Ảnh đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🔥")).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{y.disabled=!1}))}),e.root.querySelector("#btnSaveYulePostcard")?.addEventListener("click",l=>{const y=l.currentTarget;if(y.disabled)return;const L=e.gameCanvas,H=document.getElementById("gpuWorldCanvas"),w=document.createElement("canvas");w.width=Math.max(640,L.width),w.height=Math.max(360,L.height);const f=w.getContext("2d");if(!f)return;H&&H.style.display!=="none"&&H.width>0&&H.height>0&&f.drawImage(H,0,0,w.width,w.height),f.drawImage(L,0,0,w.width,w.height);const x=Math.max(640,w.width),B=Math.max(360,w.height),u=document.createElement("canvas");u.width=x,u.height=B;const A=u.getContext("2d");if(!A)return;A.drawImage(w,0,0,x,B);const O=Math.max(18,Math.round(Math.min(x,B)*.032));A.save(),A.strokeStyle="#14532d",A.lineWidth=O*1.15,A.strokeRect(O*.5,O*.5,x-O,B-O),A.strokeStyle="#f59e0b",A.lineWidth=Math.max(3,O*.18),A.strokeRect(O*.92,O*.92,x-O*1.84,B-O*1.84);const M=["#ef4444","#fbbf24","#34d399","#38bdf8"],d=Math.max(44,Math.round(x/18));for(let N=O*2,U=0;N<=x-O*2;N+=d,U++){const v=M[U%M.length];A.fillStyle=v,A.beginPath(),A.arc(N,O*.92,Math.max(4,O*.24),0,Math.PI*2),A.fill()}const h=Math.min(x-O*4,Math.max(360,Math.round(x*.62))),m=Math.max(44,Math.round(B*.078)),k=Math.round((x-h)*.5),D=B-O*1.4-m;A.fillStyle="rgba(20, 42, 32, 0.9)",A.strokeStyle="#fbbf24",A.lineWidth=2.5,A.beginPath(),A.roundRect(k,D,h,m,14),A.fill(),A.stroke();const R=Math.max(15,Math.round(m*.42));A.font=`700 ${R}px "Be Vietnam Pro", system-ui, sans-serif`,A.fillStyle="#fef3c7",A.textAlign="center",A.textBaseline="middle",A.fillText(`🎄 Giáng Sinh An Lành • ${e.sim.state.parkName} (Cấp ${e.sim.state.level}) ✨`,x*.5,D+m*.52),A.restore(),y.disabled=!0,ts(u,`Thiệp Giáng Sinh từ ${e.sim.state.parkName}, cấp ${e.sim.state.level}!`).then(()=>{e.sim.recordFlooShareOrPostcard?.("postcard"),e.showToast("Thiệp đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🎄")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{y.disabled=!1})}),e.root.querySelector("#btnOpenSettings")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderSettingsDialog(),e.root.querySelector("#settingsDialog").showModal()}),e.root.querySelector("#btnToggleQuestCollapse")?.addEventListener("click",l=>{e.questCollapsed=!e.questCollapsed,e.root.querySelector("#questTrackerBody").classList.toggle("hidden",e.questCollapsed);const L=l.currentTarget;L.textContent=e.questCollapsed?"+":"–",L.setAttribute("aria-expanded",String(!e.questCollapsed))}),e.root.querySelector("#btnToggleMinimap")?.addEventListener("click",l=>{e.minimapCollapsed=!e.minimapCollapsed,e.minimapCanvas.classList.toggle("hidden",e.minimapCollapsed);const y=l.currentTarget;y.textContent=e.minimapCollapsed?"+":"–",y.setAttribute("aria-expanded",String(!e.minimapCollapsed))}),e.root.querySelector("#btnFloatingAutoPlace")?.addEventListener("click",()=>{e.onAutoPlaceSelected?.()}),e.root.querySelector("#btnFloatingSecondary")?.addEventListener("click",()=>{if(e.rideCamUid)At(e.cam,1),e.refreshDock(),e.showToast(`Đã xoay góc nhìn bản đồ sang ${yt[e.cam.viewRot??0]}!`,"🧭");else if(e.sim.strollModeActive){const l=e.sim.castStrollCareWave();l.msg&&e.showToast(l.msg,"🪄"),e.refreshAll()}else e.moveModeActive&&e.movingBuildingUid||e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory?e.triggerRotateAction():e.activeSeedCropId&&!e.seedTrayOpen?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&!e.pastureTrayOpen&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingSwap")?.addEventListener("click",()=>{if(e.sim.strollModeActive&&!e.selectedCatalogItem){const l=e.sim.cycleStrollRobe();e.showToast(l.msg,"✨"),e.refreshAll();return}if(e.selectedCatalogItem){const l=e.selectedCatalogItem,y=_e(l),L=l.category;le(e),e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=y,e.activeCategory=y?"decor":Pt.includes(L)?L:"shop",e.refreshAll()}else e.activeSeedCropId?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingExit")?.addEventListener("click",()=>{e.rideCamUid?(e.rideCamUid=null,e.refreshFloatingBanner()):e.pincerActive||e.moveModeActive||e.bulldozerActive||e.selectedCatalogItem?(le(e),e.refreshAll()):e.activeSeedCropId||e.seedTrayOpen?(e.closeSeedTray(),e.refreshAll()):e.activePastureAnimalId||e.pastureTrayOpen?(e.closePastureTray(),e.refreshAll()):e.sim.strollModeActive?(e.sim.toggleStrollMode(!1),e.refreshAll()):e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1,e.sim.saveToStorage(),e.refreshAll())}),e.root.querySelector("#btnTouchConfirmOk")?.addEventListener("click",()=>{e.onTouchConfirmPlace?.()}),e.root.querySelector("#btnTouchRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnTouchStash")?.addEventListener("click",()=>{e.onTouchStashActiveBuilding?.()}),e.root.querySelector("#btnTouchCancel")?.addEventListener("click",()=>{if(e.moveModeActive&&e.moveKeepActiveAfterDrop&&e.movingBuildingUid){e.movingBuildingUid=null,e.pendingTouchTile=null,e.onTouchCancelPlace?.(),e.refreshAll();return}le(e),e.onTouchCancelPlace?.(),e.refreshAll()});const S=l=>{const y=e.minimapCanvas.getBoundingClientRect(),L=(l.clientX-y.left)/y.width*e.minimapCanvas.width,H=(l.clientY-y.top)/y.height*e.minimapCanvas.height,w=e.minimapCanvas.width*.46/Lt,f=e.minimapCanvas.height*.44/Lt,x=(L-e.minimapCanvas.width*.5)/w,B=(H-8)/f,u=(x+B)*.5,A=(B-x)*.5,{fgx:O,fgy:M}=Hi(u,A,e.cam.viewRot??0),d=Math.max(0,Math.min(Lt-1,O)),h=Math.max(0,Math.min(Lt-1,M));e.rideCamUid=null,ke(e.cam,d,h)};let I=!1;e.minimapCanvas.addEventListener("pointerdown",l=>{I=!0,S(l)}),window.addEventListener("pointermove",l=>{I&&S(l)}),window.addEventListener("pointerup",()=>{I=!1}),e.root.querySelectorAll("[data-cat]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.cat;if(!Pt.includes(y))return;const L=e.activeCategory===y&&!(y==="decor"&&e.christmasTabActive);le(e),e.inspectSelection=null,e.christmasTabActive=!1,L?e.activeCategory=null:(e.activeCategory=y,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,y==="decor"&&!["all","recent","stashed","houses","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)&&(e.activeDecorFilter="all")),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelectorAll("[data-decor-event]").forEach(l=>{l.addEventListener("click",()=>{const y=e.activeCategory==="decor"&&e.christmasTabActive;le(e),e.inspectSelection=null,y?(e.activeCategory=null,e.christmasTabActive=!1):(e.activeCategory="decor",e.christmasTabActive=!0,e.buildSheetOpen=!0,e.mapToolsExpanded=!0),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelector("#btnMoveTool")?.addEventListener("click",()=>{const l=!e.moveModeActive;le(e),l&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("Chế độ Di Dời liên hoàn: Chạm từng công trình để dời chỗ (0 Sickle)!","✋")),e.refreshAll()}),e.root.querySelector("#btnRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnBulldoze")?.addEventListener("click",()=>{const l=!e.bulldozerActive;le(e),l&&(e.bulldozerActive=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("🧹 Chế độ Xóa: Kéo lướt để xóa đường/rào hoặc chạm công trình cần dọn!","🧹")),e.refreshAll()}),e.root.querySelector("#btnBuildUndo")?.addEventListener("click",l=>{if(l.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể hoàn tác thao tác của bạn bè!","🏡");return}const L=e.sim.undoBuild();e.showToast(L?"↶ Đã hoàn tác thao tác xây dựng gần nhất.":"Không có thao tác nào để hoàn tác.","↶"),e.refreshAll()}),e.root.querySelector("#btnBuildRedo")?.addEventListener("click",l=>{if(l.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể làm lại thao tác của bạn bè!","🏡");return}const L=e.sim.redoBuild();e.showToast(L?"↷ Đã làm lại thao tác xây dựng.":"Không có thao tác nào để làm lại.","↷"),e.refreshAll()}),e.root.querySelector("#btnBuildDone")?.addEventListener("click",()=>{e.collapseBuildDock(),le(e),e.refreshAll()}),e.root.querySelector("#btnMenuRotateCam")?.addEventListener("click",()=>{At(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn bản đồ: ${yt[e.cam.viewRot??0]} (Phím Q/E)`,"🧭")}),e.root.querySelector("#btnMenuCutaway")?.addEventListener("click",()=>{e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.closeHudPopovers(),e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Đã bật Nhìn Xuyên Nhà Cao — dễ dàng lát đường khuất phía sau!":"Đã tắt chế độ Nhìn Xuyên Nhà Cao","👁️")}),e.root.querySelector("#btnMenuGrid")?.addEventListener("click",()=>{e.sim.state.settings.showGrid=!e.sim.state.settings.showGrid,e.sim.saveToStorage(),e.closeHudPopovers(),e.refreshAll()}),window.addEventListener("keydown",l=>{if(!(e.root.querySelector("dialog[open]")||document.querySelector("dialog[open]"))&&!(l.target instanceof HTMLInputElement||l.target instanceof HTMLTextAreaElement||l.target instanceof HTMLSelectElement||l.target instanceof HTMLElement&&(l.target.isContentEditable||l.target.classList.contains("drag-handle")||l.target.closest('button, a, summary, [role="button"], [popover]')))){if(l.ctrlKey||l.metaKey||l.altKey){(l.ctrlKey||l.metaKey)&&(l.key==="z"||l.key==="Z")?(l.preventDefault(),l.shiftKey?e.sim.redoBuild():e.sim.undoBuild(),e.refreshAll()):(l.ctrlKey||l.metaKey)&&(l.key==="y"||l.key==="Y")&&(l.preventDefault(),e.sim.redoBuild(),e.refreshAll());return}if(l.key==="n"||l.key==="N")e.openNeighborDialog();else if(l.key==="r"||l.key==="R"){if(e.sim.isVisitingNeighbor)return;e.triggerRotateAction()}else if(l.key==="q"||l.key==="Q")At(e.cam,-1),e.refreshDock(),e.showToast(`Góc nhìn: ${yt[e.cam.viewRot??0]}`,"🧭");else if(l.key==="e"||l.key==="E")At(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn: ${yt[e.cam.viewRot??0]}`,"🧭");else if(l.key==="v"||l.key==="V")e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Bật Nhìn Xuyên Nhà Cao (V)":"Tắt Nhìn Xuyên Nhà Cao","👁️");else if(l.key==="m"||l.key==="M"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể di dời công trình của bạn bè!","🏡");return}const y=!e.moveModeActive;le(e),y&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock(),e.showToast("✋ Chạm chọn từng công trình để di dời liên hoàn (0 Sickle)!","✋")),e.refreshAll()}else if(l.key==="b"||l.key==="B"){if(e.sim.isVisitingNeighbor||e.sim.isHeadmasterPreview){e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Vali Thú nhé!","🧳");return}e.openSuitcaseDialog()}else if(l.key==="j"||l.key==="J")e.openMatch3Dialog();else if(l.key==="k"||l.key==="K")e.openPuzzleArcadeDialog();else if(l.key==="l"||l.key==="L")e.openLeaderboardDialog();else if(l.key==="h"||l.key==="H")e.toggleHudRollup();else if(l.key==="p"||l.key==="P")e.togglePhotoMode();else if(l.key==="x"||l.key==="X"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể phá dỡ tại vườn bạn bè!","🏡");return}const y=!e.bulldozerActive;le(e),y&&(e.bulldozerActive=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock()),e.refreshAll()}else if(l.key==="Escape"){if(e.sim.pendingBuildStroke&&e.sim.cancelBuildStroke(),e.manageMenuOpen||e.weatherPopoverOpen){e.closeHudPopovers();return}if(e.photoModeActive){e.togglePhotoMode(!1);return}if(e.sim.isVisitingNeighbor){e.exitVisitFromHud();return}e.rideCamUid=null,le(e),e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.inspectSelection=null,e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1),e.refreshAll()}else l.key===" "&&(e.rideCamUid=null,ke(e.cam,18,24.5),e.refreshFloatingBanner())}})}function Xo(e,t){e.photoModeActive=typeof t=="boolean"?t:!e.photoModeActive,typeof document<"u"&&(document.body.dataset.photoMode=e.photoModeActive?"true":"false");const n=e.sim.isVisitingNeighbor;e.root.querySelector("#hudFrameTop").classList.toggle("hidden",e.photoModeActive),e.root.querySelector("#bottomDockWrap").classList.toggle("hidden",e.photoModeActive||n),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||n);const s=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,i=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||n||s||i),e.root.querySelector("#visitorDockBar")?.classList.toggle("hidden",e.photoModeActive||!n),e.root.querySelector("#inspectorPanel")?.classList.toggle("hidden",e.photoModeActive||!e.inspectSelection),e.root.querySelector("#minimapWrap").classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible),e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.root.querySelector("#photoModeBar").classList.toggle("hidden",!e.photoModeActive),Sa(e),$a(e),Vt(e),e.renderTutorialCoach()}function Ni(e){return e.photoModeActive?!1:!!e.inspectSelection||e.seedTrayOpen&&!!e.pendingSowPlotUid||e.pastureTrayOpen&&!!e.pendingStockPastureUid}function Yo(e,t){e.hudRolledUp=t!==void 0?t:!e.hudRolledUp,e.hudRolledUp&&(xt(e),Xe(e),e.closeSeedTray(),e.closePastureTray()),Vt(e)}function Vt(e){const t=e.root.querySelector(".hud-shell-root");if(!t)return;const n=Ni(e),s=e.hudRolledUp&&!e.photoModeActive&&!n,i=e.sim.isVisitingNeighbor,a=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,g=!e.photoModeActive&&!i&&(e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen);t.classList.toggle("hud-building-focus",n),t.classList.toggle("hud-compact-rolled",s),t.classList.toggle("hud-sheet-or-tray-open",g),e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||i||a||g);const o=e.root.querySelector("#btnToggleHudRollup");o&&(o.setAttribute("aria-pressed",String(e.hudRolledUp)),o.dataset.active=String(e.hudRolledUp),o.title=e.hudRolledUp?"Mở rộng lại các thanh HUD quanh màn hình (Phím H)":"Cuộn gọn các thanh HUD quanh màn hình để nhìn thoáng nông trại (Phím H)");const r=e.root.querySelector("#svgHudRollupChevron");r&&r.setAttribute("d",e.hudRolledUp?"M13.5 19.5 L18 24 L22.5 19.5":"M13.5 23 L18 18.5 L22.5 23");const c=e.root.querySelector("#btnManageToggleHudRollup");c&&(c.textContent=e.hudRolledUp?"Mở HUD":"Ẩn HUD",c.setAttribute("aria-pressed",String(e.hudRolledUp)));const b=e.root.querySelector("#btnHudRoundOrb");b&&(b.classList.toggle("hidden",!e.hudRolledUp||e.photoModeActive||n),b.setAttribute("aria-pressed",String(e.hudRolledUp)),b.dataset.rolled=String(e.hudRolledUp));const S=e.root.querySelector("#lblHudRoundOrbTag");S&&(S.textContent="Hiện HUD");const I=e.root.querySelector("#svgRoundOrbChevron");I&&I.setAttribute("d",e.hudRolledUp?"M16 19.8 L20 23.8 L24 19.8":"M16 23.2 L20 19.2 L24 23.2"),n&&(xt(e),Xe(e),e.root.querySelector("#bottomDockWrap")?.classList.remove("ts-dock-open"),e.root.querySelector("#buildDrawer")?.classList.add("hidden"),e.root.querySelector("#buildDrawerSwipeBar")?.classList.add("hidden"),e.root.querySelector("#decorCollectionFilterBar")?.classList.add("hidden"),e.root.querySelector("#secondaryMapToolsBar")?.classList.add("hidden"))}function xt(e){const t=e.manageMenuOpen||e.weatherPopoverOpen;e.manageMenuOpen=!1,e.weatherPopoverOpen=!1;const n=e.root.querySelector("#managePopoverMenu"),s=e.root.querySelector("#weatherPopoverMenu"),i=e.root.querySelector("#btnToggleManageMenu"),a=e.root.querySelector("#lblClock");n?.classList.add("hidden"),s?.classList.add("hidden"),i&&(i.setAttribute("aria-expanded","false"),i.setAttribute("data-active","false")),a&&a.setAttribute("aria-expanded","false"),t&&e.renderTutorialCoach()}function Xe(e){e.buildSheetOpen=!1,e.activeCategory=null,e.christmasTabActive=!1,e.mapToolsExpanded=!1}function Oi(e){return e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen}function Vi(e){Xe(e),e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.activeSeedCropId=null,e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.activePastureAnimalId=null}let Ue=null;function Fi(){const e=typeof getComputedStyle=="function"&&typeof document<"u"?getComputedStyle(document.documentElement):null,t=g=>{if(!e)return 0;const o=e.getPropertyValue(g).trim();if(!o||o.includes("env(")||o.includes("var(")||o.includes("calc(")||o.includes("max("))return 0;const r=Number.parseFloat(o);return Number.isFinite(r)?r:0};let n=t("--host-inset-top"),s=t("--host-inset-right"),i=Math.max(t("--host-inset-bottom"),t("--hpvn-safe-bottom"),t("--hpvn-dock")),a=t("--host-inset-left");if(typeof document<"u"&&document.body&&typeof getComputedStyle=="function"){(!Ue||!Ue.isConnected)&&(Ue=document.createElement("div"),Ue.setAttribute("aria-hidden","true"),Ue.style.cssText=["position:fixed","inset:0","width:0","height:0","visibility:hidden","pointer-events:none","box-sizing:content-box","padding-top:max(0px, var(--host-inset-top, 0px))","padding-right:max(0px, var(--host-inset-right, 0px))","padding-bottom:max(0px, var(--host-inset-bottom, 0px), var(--hpvn-safe-bottom, 0px), var(--hpvn-dock, 0px))","padding-left:max(0px, var(--host-inset-left, 0px))"].join(";"),document.body.appendChild(Ue));const g=getComputedStyle(Ue),o=Number.parseFloat(g.paddingTop),r=Number.parseFloat(g.paddingRight),c=Number.parseFloat(g.paddingBottom),b=Number.parseFloat(g.paddingLeft);Number.isFinite(o)&&(n=Math.max(n,o)),Number.isFinite(r)&&(s=Math.max(s,r)),Number.isFinite(c)&&(i=Math.max(i,c)),Number.isFinite(b)&&(a=Math.max(a,b))}return{top:Math.max(8,n),right:Math.max(8,s),bottom:Math.max(8,i),left:Math.max(8,a)}}function va(e,t,n,s){if(!t&&!s||!n)return;const i=s??t?.getBoundingClientRect(),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!(i&&(i.width>0||i.height>0||i.right>0||i.bottom>0))?i:a?.getBoundingClientRect()??i,r=Fi(),c=r.top,b=r.right,S=r.left,I=r.bottom,l=Math.min(window.innerWidth-S-b,Math.max(248,n.offsetWidth||336)),y=Math.min(n.offsetHeight||420,window.innerHeight-c-I),L=o.left<window.innerWidth*.5?o.left:o.right-l,H=Math.max(S,Math.min(L,window.innerWidth-l-b)),w=Math.max(c,Math.min(o.bottom+8,window.innerHeight-I-y));n.style.left=`${Math.round(H)}px`,n.style.top=`${Math.round(w)}px`}function Zo(e,t){if(e.sim.isVisitingNeighbor){xt(e),e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Menu Khu Vườn nhé!","🦉");return}const n=typeof t=="boolean"?t:!e.manageMenuOpen;if(xt(e),!n)return;(Oi(e)||e.inspectSelection)&&(Vi(e),e.inspectSelection=null,e.refreshAll()),e.manageMenuOpen=!0;const s=e.root.querySelector("#managePopoverMenu"),i=e.root.querySelector("#btnToggleManageMenu");s&&i&&(ws(e),s.classList.remove("hidden"),i.setAttribute("aria-expanded","true"),i.setAttribute("data-active","true"),va(e,i,s)),e.renderTutorialCoach()}function Jo(e,t){const n=typeof t=="boolean"?t:!e.weatherPopoverOpen,s=e.root.querySelector("#weatherPopoverMenu"),i=e.root.querySelector("#lblClock"),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!i?.closest("#managePopoverMenu")&&a?a:i??a,r=o?o.getBoundingClientRect():null;xt(e),n&&(e.weatherPopoverOpen=!0,s&&o&&(ha(e),s.classList.remove("hidden"),i?.setAttribute("aria-expanded","true"),va(e,o,s,r)),e.renderTutorialCoach())}function ha(e){const t=e.root.querySelector("#weatherPopoverMenu");if(!t)return;const n=Date.now(),s=e.sim.getCurrentWeather(n),i=e.sim.getWeatherForecast(4,n),a=e.sim.state.settings.weatherOverride==="auto";t.innerHTML=`
      <div class="hud-popover-title">
        <span>🌦️ Thời Tiết</span>
        <span class="weather-slot-meta">${a?"Tự động":"Khóa"}</span>
      </div>
      <div class="weather-current-banner">
        <div class="weather-current-head">${s.icon} ${p(s.labelVi)}</div>
        <div class="weather-current-buff">✨ ${p(s.buffVi)}</div>
      </div>
      
      <div class="weather-forecast-list">
        ${i.map((g,o)=>{const r=o===0?"Nay":`+${ne(Math.max(1,g.startsInSec))}`;return`
              <div class="weather-slot-row ${o===0?"is-now":""}">
                <span>${g.icon} ${p(g.labelVi)}</span>
                <span class="weather-slot-meta">${p(r)}</span>
              </div>
            `}).join("")}
      </div>
    `}function Qs(e,t,n=!0){const s=t.toLocaleString("vi-VN");e.textContent=window.matchMedia("(max-width: 599px)").matches?Ga(t):s,n&&(e.title=`${s} Sickle`,e.closest("button")?.setAttribute("aria-label",`${s} Sickle — Mở Sổ Cái & Quầy Gringotts`))}function Gi(e,t){const n=e.root.querySelector("#lblSickle");if(!n)return;if(e.sim.state.sandboxMode){e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0),n.textContent="∞",e.displayedSickle=t;return}const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(e.displayedSickle<0||s||Math.abs(t-e.displayedSickle)<=1){e.displayedSickle=t,Qs(n,Math.round(t));return}e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0);const i=e.displayedSickle,a=performance.now(),g=420,o=r=>{const c=Math.min(1,(r-a)/g),b=1-Math.pow(1-c,3),S=Math.round(i+(t-i)*b);e.displayedSickle=S,Qs(n,S,c>=1),c<1?e.galleonRollRaf=requestAnimationFrame(o):(e.displayedSickle=t,e.galleonRollRaf=0)};e.galleonRollRaf=requestAnimationFrame(o)}function el(e,t,n,s,i){const a=e.root.querySelector(`[data-fly-target="${t}"]`),g=e.root.querySelector("#flyRewardLayer");if(!a||!g)return;const o=()=>{a.classList.remove("hud-chip-pulse"),a.offsetWidth,a.classList.add("hud-chip-pulse")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||e.photoModeActive){o(),e.sim.audio.playFlyTick(0);return}const r=a.getBoundingClientRect();if(r.width<=0&&r.height<=0)return;const c=r.left+r.width*.5,b=r.top+r.height*.5,S=typeof s=="number"&&Number.isFinite(s)?Math.max(24,Math.min(window.innerWidth-24,s)):window.innerWidth*.5,I=typeof i=="number"&&Number.isFinite(i)?Math.max(24,Math.min(window.innerHeight-24,i)):window.innerHeight*.54,l={galleons:"🪙",stars:"🌟",sand:"⏳",xp:"✨"},y=t==="stars"||t==="sand"?Math.min(5,Math.max(1,Math.round(n))):Math.min(7,Math.max(2,Math.ceil(Math.log2(Math.max(2,n)))));for(let L=0;L<y;L++){const H=document.createElement("div");H.className="fly-reward-token",H.dataset.kind=t,H.textContent=l[t],g.appendChild(H);const w=L/Math.max(1,y)*Math.PI*2+(Math.random()-.5)*.5,f=14+L%3*9,x=S+Math.cos(w)*f,B=I+Math.sin(w)*f*.7,u=(x+c)*.5+(L%2===0?-42:42),A=Math.min(B,b)-(48+L%3*18),O=560+L*48,M=L*52,d=H.animate([{transform:`translate3d(${x}px, ${B}px, 0) scale(0.55)`,opacity:.25,offset:0},{transform:`translate3d(${x}px, ${B-12}px, 0) scale(1.14)`,opacity:1,offset:.18},{transform:`translate3d(${u}px, ${A}px, 0) scale(1.04)`,opacity:1,offset:.58},{transform:`translate3d(${c}px, ${b}px, 0) scale(0.68)`,opacity:.92,offset:1}],{duration:O,delay:M,easing:"cubic-bezier(0.22, 0.88, 0.36, 1)",fill:"forwards"});d.onfinish=()=>{H.remove(),o(),e.sim.audio.playFlyTick(L)}}}function ls(e,t=""){const n=e.trim();return n.replace(/^(?:[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]|\s)+/u,"")||n}const zi=1200,Oe=[];let Xs=0,Qt=0,_t=null;function Re(e,t,n="🦉"){const s=ls(t,n);if(s){if(_t?.isConnected&&_t.dataset.msg===s)return fa(_t);s!==Oe[Oe.length-1]&&(Oe.length>=3&&Oe.shift(),Oe.push(s),rs(e))}}let Ys=0;function fa(e,t){window.clearTimeout(Ys),Ys=window.setTimeout(()=>{const n=t??e.parentElement;e.remove();const s=n;if(s&&!s.childElementCount&&typeof s.hidePopover=="function")try{s.matches(":popover-open")&&s.hidePopover()}catch{}},3500)}function Ui(e){const t=e.root.querySelector("#toastStack")??(typeof document<"u"?document.getElementById("toastStack"):null);if(!t)return null;const n=Array.from(e.root.querySelectorAll("dialog[open]")),s=n.length>0?n[n.length-1]:null;return s?t.parentElement!==s&&(s.appendChild(t),s.addEventListener("close",()=>{const i=Array.from(e.root.querySelectorAll("dialog[open]")),a=i.length>0?i[i.length-1]:e.root;t.parentElement!==a&&a.appendChild(t)},{once:!0})):t.parentElement!==e.root&&e.root.appendChild(t),t}function rs(e){if(Qt)return;const t=Ui(e);if(!t){Oe.length=0;return}const n=t.childElementCount?Xs+zi-Date.now():0;if(n>0){Qt=window.setTimeout(()=>{Qt=0,rs(e)},n);return}const s=Oe.shift();if(!s)return;const i=document.createElement("div");i.className="parchment-dark owl-toast",i.dataset.msg=s,i.appendChild(document.createElement("span")).textContent=s,t.replaceChildren(i);const a=t;if(typeof a.showPopover=="function")try{t.hasAttribute("popover")||t.setAttribute("popover","manual"),t.matches(":popover-open")&&a.hidePopover?.(),a.showPopover()}catch{}_t=i,Xs=Date.now(),fa(i,t),Oe.length&&rs(e)}function tl(e,t){const n=Math.max(1,Math.round(t.awaySeconds/60)),s=e.root.querySelector("#offlineDialogContent");s.innerHTML=`
      <dl class="hs-rows">
        <div><dt>Vắng mặt</dt><dd>${n.toLocaleString("vi-VN")} phút</dd></div>
        <div><dt>Sickle</dt><dd>+${t.galleonsEarned.toLocaleString("vi-VN")} Sickle</dd></div>
        <div><dt>XP</dt><dd>+${t.xpEarned.toLocaleString("vi-VN")}</dd></div>
        <div><dt>Công trình xong</dt><dd>${t.buildingsFinished}</dd></div>
      </dl>
      <form method="dialog" class="hs-dlg-actions"><button type="submit" class="brass-btn gold-cta">Nhận</button></form>
    `,e.root.querySelector("#offlineDialog").showModal()}function Sa(e){const t=e.root.querySelector("#floatingModeBanner"),n=e.root.querySelector("#floatingBannerText"),s=e.root.querySelector("#btnFloatingAutoPlace"),i=e.root.querySelector("#btnFloatingSecondary"),a=e.root.querySelector("#btnFloatingSwap"),g=e.root.querySelector("#btnFloatingExit");if(e.root.classList.toggle("is-pincer-mode",e.pincerActive&&!e.photoModeActive),!(!t||!n||!i||!a||!g)){if(s?.classList.add("hidden"),a.classList.add("hidden"),g.classList.add("gold-cta"),e.photoModeActive){t.classList.add("hidden");return}if(e.rideCamUid){const o=e.sim.state.buildings.find(c=>c.uid===e.rideCamUid),r=o?J(o.itemId):void 0;if(!o||!r)e.rideCamUid=null;else{t.classList.remove("hidden"),n.textContent=`🎥 ${r.name}${e.rideCamSpeedText?` • ${e.rideCamSpeedText}`:""}`,i.textContent="🧭 90°",i.classList.remove("hidden"),g.textContent="✕";return}}if(e.pincerActive){t.classList.remove("hidden"),n.textContent=e.pincerPicked?`🤏 Đang gắp ${e.pincerPicked.label} — Chạm ô để thả`:"🤏 Điều phối nhân sự — Chạm ô để thả • Esc hủy",i.classList.add("hidden"),g.textContent="✕";return}if(e.quickStashBrushActive){t.classList.remove("hidden"),n.textContent="📦 Cất 1 chạm — Chạm công trình/trang trí để cất vào Kho (0 Sickle)",i.classList.add("hidden"),g.textContent="✕";return}if(e.moveModeActive){if(t.classList.remove("hidden"),e.movingBuildingUid){const o=e.sim.state.buildings.find(c=>c.uid===e.movingBuildingUid),r=o?J(o.itemId):void 0;n.textContent=`✋ ${r?.name??"Dời chỗ"}`,i.textContent=`🔄 ${e.rotation*90}°`,i.classList.remove("hidden"),g.textContent="✕"}else n.textContent="✋ Chọn công trình để dời",i.classList.add("hidden"),g.textContent="✕";return}if(e.bulldozerActive){t.classList.remove("hidden"),n.textContent="🧹 Phá dỡ",i.classList.add("hidden"),g.textContent="✕";return}if(e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory){const o=e.selectedCatalogItem,r=o.category!=="path"&&o.category!=="terrain"&&!o.isFarmlandPlot&&!o.connectableGroup&&!o.isZooFence,c=o.category!=="path"&&o.category!=="terrain"&&!o.isCoasterTrackPiece&&!o.isZooFence&&!o.elevationDelta,b=e.sim.getEffectiveItemStarCost(o),S=b>0?`🌟 ${b}`:o.cost===0?"0 Sickle":`${o.cost.toLocaleString("vi-VN")} Sickle`;t.classList.remove("hidden"),n.textContent=`🏗️ ${o.name} • ${S}`,c&&s&&(s.textContent="⚡ Đặt Ngay",s.classList.remove("hidden"),g.classList.remove("gold-cta")),r?(i.textContent=`🔄 ${e.rotation*90}°`,i.classList.remove("hidden")):i.classList.add("hidden"),a.textContent="📦 Đổi",a.classList.remove("hidden"),g.textContent="✕";return}if(e.activeSeedCropId&&!e.seedTrayOpen){const o=ye[e.activeSeedCropId],r=e.sim.getSeedCount(e.activeSeedCropId);t.classList.remove("hidden"),n.textContent=`🌱 ${o.emoji} ${o.name} (${r})`,i.textContent="🌱 Đổi",i.classList.remove("hidden"),g.textContent="✕";return}if(e.activePastureAnimalId&&!e.pastureTrayOpen){const o=De[e.activePastureAnimalId];t.classList.remove("hidden"),n.textContent=`🐾 ${o.emoji} ${o.name} (${o.cost.toLocaleString("vi-VN")} Sickle)`,i.textContent="🐾 Đổi",i.classList.remove("hidden"),g.textContent="✕";return}if(e.sim.strollModeActive&&!e.sim.isVisitingNeighbor){t.classList.remove("hidden"),n.textContent="🧙 Đi dạo · Chạm đường hoặc WASD",i.textContent="🪄 Chăm quanh",i.classList.remove("hidden"),a.textContent="✨ Đổi áo",a.classList.remove("hidden"),g.textContent="✕";return}if(e.sim.state.settings.cutawayMode){t.classList.remove("hidden"),n.textContent="👁️ Nhìn xuyên",i.classList.add("hidden"),g.textContent="✕";return}t.classList.add("hidden")}}function $a(e){const t=e.root.querySelector("#touchConfirmBar"),n=e.root.querySelector("#lblTouchConfirm"),s=e.root.querySelector("#btnTouchRotate"),i=e.root.querySelector("#btnTouchStash");if(!t||!n)return;if(e.photoModeActive||!e.pendingTouchTile){t.classList.add("hidden");return}const a=e.selectedCatalogItem??(e.moveModeActive&&e.movingBuildingUid?J(e.sim.state.buildings.find(r=>r.uid===e.movingBuildingUid)?.itemId??"")??null:null),g=!!(a&&a.category!=="path"&&a.category!=="terrain"&&!a.isFarmlandPlot&&!a.connectableGroup&&!a.isZooFence),o=!!(e.moveModeActive&&e.movingBuildingUid&&e.sim.canStashBuilding(e.movingBuildingUid));s?.classList.toggle("hidden",!g),i?.classList.toggle("hidden",!o),t.classList.remove("hidden"),n.textContent=`📍 ${e.pendingTouchTile.label}`}function ji(e){const t=e.root.querySelector("#yuleEventBanner"),n=e.root.querySelector("#yuleEventBannerTitle"),s=e.root.querySelector("#yuleEventBannerTask"),i=e.root.querySelector("#yuleEventBannerProgress");if(!t||!n||!s||!i)return;const a=e.sim.getYuleEventStatus();if(e.photoModeActive||e.sim.isVisitingNeighbor||!a.active||!a.dayDef){t.classList.add("hidden");return}const g=a.dayDef.main,o=e.sim.getYuleTaskProgress(g.id),r=e.sim.getYuleTaskTarget(g.id),c=a.claimedMainDays.includes(a.day);n.textContent=`🎄 Yule • Ngày ${a.day}/36`,s.textContent=c?"Đã nhận phần thưởng":g.titleVi,i.textContent=c?"✓":`${Math.min(o,r)}/${r}`,t.classList.remove("hidden")}function Wi(e){const t=e.sim.getYuleEventStatus();if(!t.active||!t.dayDef||e.photoModeActive||e.sim.isVisitingNeighbor){e.yuleReadySig="";return}const s=[t.dayDef.main,...t.dayDef.side].filter(a=>!(a===t.dayDef.main?t.claimedMainDays.includes(t.day):t.claimedSideTaskIds.includes(a.id))&&e.sim.getYuleTaskProgress(a.id)>=a.amount);if(s.length===0){e.yuleReadySig="";return}const i=s.map(a=>a.id).join("|");e.yuleReadySig!==i&&(e.yuleReadySig=i,e.showToast(`🎄 Yule: ${s.length} nhiệm vụ sẵn sàng — mở bảng Nhiệm Vụ để nhận!`,"🎄"))}function ht(e){const t=e.sim.isVisitingNeighbor;t&&(le(e),e.inspectSelection=null,e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null),Qi(e),ji(e),Wi(e),Xi(e),cs(e),e.renderSeedTray(),e.renderPastureTray(),e.renderVisitorDockBar(),e.root.querySelector("#bottomDockWrap")?.classList.toggle("hidden",e.photoModeActive||t),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||t);const n=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,s=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||t||n||s),e.root.querySelector("#btnOpenSeedSilo")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenPastureTray")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenHarvestFeast")?.classList.toggle("hidden",t),e.refreshHarvestFeastBadges(),ws(e),e.root.querySelector("#harvestFeastDialog")?.open&&e.renderHarvestFeastDialog(),document.activeElement?.id!=="inpBuildingPrice"&&e.renderInspector(),Sa(e),$a(e),Vt(e),e.renderTutorialCoach()}function Ki(e){const t=new Date,n=String(t.getHours()).padStart(2,"0"),s=String(t.getMinutes()).padStart(2,"0");e.sim.getRealTimePeriod(t);const i=e.sim.getCurrentWeather(t.getTime()),a=e.root.querySelector("#lblClock");if(a){const l=`${n}:${s}|${e.sim.simSpeed}|${i.labelVi}`;if(a.dataset.clockSig!==l){a.dataset.clockSig=l;const y=e.sim.simSpeed===2?' <span class="speed-mini-tag">2×</span>':"";a.innerHTML=`<span>${n}:${s}</span>${y}`,a.setAttribute("aria-label",`${n}:${s} · ${i.labelVi}`),a.title=i.labelVi}}e.weatherPopoverOpen&&ha(e);const g=e.sim.getActiveFestival(t),o=typeof e.sim.isWinterMainMapActive=="function"&&e.sim.isWinterMainMapActive();if(typeof document<"u"){const l=e.sim.isYuleVisualThemeActive(t)||o?"true":"false";document.documentElement.dataset.yuleTheme!==l&&(document.documentElement.dataset.yuleTheme=l)}const r=e.root.querySelector("#lblFestival");r&&(g==="lunar_tet"?(r.classList.remove("hidden"),r.textContent="🏮 Tết Việt +15% 🪙"):g==="mid_autumn"?(r.classList.remove("hidden"),r.textContent="🥮 Trung Thu +Hoa"):g==="halloween"?(r.classList.remove("hidden"),r.textContent="🎃 +35% XP"):g==="christmas"?(r.classList.remove("hidden"),r.textContent="🎄 Giáng Sinh +25% 🪙"):g==="quidditch_cup"&&!o?(r.classList.remove("hidden"),r.textContent="🏆 Quidditch +Cúp"):o?(r.classList.remove("hidden"),r.textContent="🎄 Đồi Tuyết Giáng Sinh"):r.classList.add("hidden")),e.sim.tickMatch3Hearts(Date.now());const c=e.sim.state,b=e.root.querySelector("#lblPuzzleHearts");if(b&&c.match3)if(c.sandboxMode)b.textContent="∞";else if(c.match3.hearts>=Rt)b.textContent=`${c.match3.hearts}/${Rt}`;else{const l=Math.max(0,Math.ceil((c.match3.nextHeartAt-Date.now())/1e3)),y=Math.floor(l/60),L=String(l%60).padStart(2,"0");b.textContent=`${c.match3.hearts} (${y}:${L})`}const S=e.root.querySelector("#btnHudActiveBuilds"),I=e.root.querySelector("#lblActiveBuilds");if(S&&I){const l=e.sim.getActiveConstructions(Date.now());if(l.length===0)S.classList.add("hidden");else{S.classList.remove("hidden");const y=Math.max(1,Math.ceil((l[0].constructEndsAt-Date.now())/1e3));I.textContent=String(l.length),S.title=`Đang xây (${ne(y)})`}}}function Qi(e){const t=e.sim.state,n=e.sim.getRequiredLevelTrial(),s=_a(t.level),i=typeof t.farmChestXp=="number"&&Number.isFinite(t.farmChestXp)?Math.max(0,Math.min(s,Math.floor(t.farmChestXp))):Math.max(0,Math.floor(t.xp))%s,a=Math.max(6,Math.min(100,i/s*100)),g=e.root.querySelector("#lblLevelNum");g.textContent=t.level>=1e4?`${Math.floor(t.level/1e3)}k`:String(t.level),g.dataset.compact=t.level>=1e3?"1":"0",e.root.querySelector("#lblTitle").textContent=(e.sim.isHeadmasterPreview?"🔮 [Xem Thử] ":"")+Ss(t.level),e.root.querySelector("#barXpFill").style.width=`${a}%`,e.root.querySelector("#xpBarShell")?.classList.remove("trial-waiting");const r=e.root.querySelector("#lblParkRibbonName");if(r){const W=e.sim.getActiveVisitingNeighbor();r.textContent=W?`🚂 Thăm: ${W.avatarEmoji} ${W.parkName}`:t.parkName||"Trang Trại Hang Sóc"}e.refreshNeighborBadges();const c=e.sim.getWinsProgressForCurrentLevel(),b=e.sim.getTotalTowerClearedStages(),S=t.level>=Ee?100:Math.min(100,Math.max(8,Math.round(c.current/Math.max(1,c.required)*100))),I=e.root.querySelector("#btnOpenRoadmap");I&&(I.style.setProperty("--hg-lvl-pct",String(S)),I.title=t.level>=Ee?`👑 Cấp Tối Đa ${Ee.toLocaleString("vi-VN")} • Rương XP: ${i.toLocaleString("vi-VN")}/${s.toLocaleString("vi-VN")} • Tháp 6 Môn: ${b.cleared.toLocaleString("vi-VN")}/${b.total.toLocaleString("vi-VN")} Màn`:`Cấp ${t.level.toLocaleString("vi-VN")} → ${(t.level+1).toLocaleString("vi-VN")}: Tiến độ ${c.current}/${c.required} • Rương XP: ${i.toLocaleString("vi-VN")}/${s.toLocaleString("vi-VN")}`);const l=e.root.querySelector("#barLevelTopFill");l&&(l.style.width=`${S}%`,l.parentElement&&(l.parentElement.title=t.level>=Ee?`👑 Đã đạt Cấp Tối Đa ${Ee.toLocaleString("vi-VN")} • Tháp 6 Môn: ${b.cleared.toLocaleString("vi-VN")}/${b.total.toLocaleString("vi-VN")} Màn`:`Cấp Điền Trang ${t.level.toLocaleString("vi-VN")} → ${(t.level+1).toLocaleString("vi-VN")}: Tiến độ ${c.current}/${c.required} • Tháp 6 Môn: ${b.cleared.toLocaleString("vi-VN")}/${b.total.toLocaleString("vi-VN")} Màn`));const y=e.root.querySelector("#lblXpFraction");y&&(y.textContent=`🎁 ${i.toLocaleString("vi-VN")}/${s.toLocaleString("vi-VN")}`);const L=e.sim.ensureFarmBarn(),H=e.sim.getBarnTotalUsed(),w=e.root.querySelector("#lblStorageBarn");if(w){const W=Y=>{if(Y<1e4)return Y.toLocaleString("vi-VN");const oe=Math.floor(Y/100),re=Math.floor(oe/10),fe=oe%10;return fe===0?`${re}k`:`${re},${fe}k`};w.textContent=`${W(H)}/${W(L.capacity)}`}Gi(e,t.galleons);const f=t.sandboxMode?"∞":String(t.match3?.stars??0),x=e.root.querySelector("#lblPuzzleStars");x&&t.match3&&(x.textContent=f);const B=e.root.querySelector("#lblHudHubStars");B&&(B.textContent=f);const u=e.root.querySelector("#lblHudHubTrial");u&&(t.level>=Ee||t.sandboxMode||e.sim.isHeadmasterPreview||!n?u.textContent=`🌟 ${b.cleared}/${b.total}`:u.textContent=`🔥 ${n.icon} ${c.current}/${c.required}`),e.root.querySelector("#btnHudMinigameHub")?.classList.remove("trial-urgent");const A=e.sim.getDisciplineStageInfo("match3"),O=e.sim.getLastPlayedMinigame(),M=O==="farm"?n?.kind??"match3":O;let d="🍬 Bùa Gặt",h="/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp",m=A.isMaxed?`👑 ${A.maxStage}`:`Màn ${A.currentStage}`;if(M==="caro"){const W=e.sim.getDisciplineStageInfo("caro");d="🧨 Dò Mìn",h="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(M==="sudoku"){const W=e.sim.getDisciplineStageInfo("sudoku");d="🔢 Số Học",h="/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(M==="blocks"){const W=e.sim.getDisciplineStageInfo("blocks");d="🦄 Sinh Vật",h="/game/trang-trai-hang-soc/sprites/beast_niffler.webp",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(M==="chess"){const W=e.sim.getDisciplineStageInfo("chess");d="🎯 Bắn Cá",h="/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(M==="jigsaw"){const W=e.sim.getDisciplineStageInfo("jigsaw");d="🧩 Tranh Ghép",h="/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(M==="block_blast"){const W=e.sim.getBonusArcadeRecord("block_blast"),Y=Math.max(1,Math.min(st,W.unlockedStage));d="🧱 Khảm Ngọc",h="/game/trang-trai-hang-soc/sprites/res_brick.webp",m=Y>=st?`👑 ${st}`:`Màn ${Y}`}else if(M==="pvz"){const W=e.sim.getBonusArcadeRecord("pvz"),Y=Math.max(1,Math.min(st,W.unlockedStage));d="🌱 Vườn Thủ",h="/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",m=Y>=st?`👑 ${st}`:`Màn ${Y}`}else if(M==="bubble_shooter"){const W=e.sim.getBonusArcadeRecord("bubble_shooter"),Y=Math.max(1,Math.min(Kt,W.unlockedStage));d="🫧 Bắn Bóng",h="/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp",m=Y>=Kt?`👑 ${Kt}`:`Màn ${Y}`}else M==="seedquiz"&&(d="🪄 Thần Chú",h="/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",m="Ôn Tập");const k=e.root.querySelector("#imgCornerPlayIcon");k&&k.getAttribute("src")!==h&&k.setAttribute("src",h);const D=ls(d),R=ls(m.replace("👑","Màn"));let N=0;if(!t.sandboxMode&&M==="match3"&&t.level<Ee){const W=t.match3?.stars??0,Y=new Set(t.buildings.map(re=>re.itemId)),oe=new Set(t.unlockedZones);for(const re of Ke){if(oe.has(re.id)||t.level<re.unlockLevel)continue;const fe=$s(re)-W;fe>=1&&fe<=25&&(N===0||fe<N)&&(N=fe)}for(const re of lt){if(re.isThemeParkLegacy||Y.has(re.id)||!e.sim.isCatalogItemUnlocked(re))continue;const fe=e.sim.getEffectiveItemStarCost(re),ee=fe-W;fe>0&&ee>=1&&ee<=25&&(N===0||ee<N)&&(N=ee)}}const U=t.level>=Ee?`Cấp ${Ee.toLocaleString("vi-VN")}`:N>0?`Cần +${N} Sao`:`${c.current}/${c.required} màn`,v=t.level>=Ee?`Cấp ${Ee.toLocaleString("vi-VN")}`:N>0?`Cần thêm ${N} Sao · Lên cấp ${(t.level+1).toLocaleString("vi-VN")}: ${c.current}/${c.required} màn`:`Lên cấp ${(t.level+1).toLocaleString("vi-VN")}: ${c.current}/${c.required} màn`,P=e.root.querySelector("#badgeCornerPlayBonus");P&&(P.textContent=D,P.classList.remove("hidden"));const C=e.root.querySelector("#lblCornerPlayStage");C&&(C.textContent=R);const q=e.root.querySelector("#lblCornerPlaySub");q&&(q.textContent=U);const $=e.root.querySelector("#btnCornerPlayPuzzle");if($){const W=`Chơi tiếp ${D} — ${R} · ${v}`;$.title=W,$.setAttribute("aria-label",W)}e.root.querySelectorAll("[data-switch-minigame]").forEach(W=>{const Y=W.dataset.switchMinigame===M;W.dataset.active=String(Y),Y?W.setAttribute("aria-current","true"):W.removeAttribute("aria-current")});const V=e.root.querySelector("#badgeBuildReadyCount");if(V){const W=new Set(t.buildings.map(re=>re.itemId)),Y=t.sandboxMode?999:t.match3?.stars??0,oe=lt.filter(re=>{if(re.isThemeParkLegacy)return!1;const fe=e.sim.getEffectiveItemStarCost(re);return fe<=0||!e.sim.isCatalogItemUnlocked(re)?!1:!W.has(re.id)&&Y>=fe}).length;oe>0&&!e.sim.isHeadmasterPreview?(V.textContent=String(oe),V.classList.remove("hidden")):V.classList.add("hidden"),V.closest("button")?.setAttribute("aria-label",oe>0&&!e.sim.isHeadmasterPreview?`Xây Dựng · ${oe} bản vẽ đủ sao`:"Xây Dựng")}const z=e.root.querySelector("#lblMatch3Lv");z&&t.match3&&(z.textContent=A.isMaxed?`👑${A.maxStage}`:`${A.currentStage}/${A.maxStage}`);const j=e.root.querySelector("#lblArcadeTowerLv");if(j){const W=Math.max(0,b.cleared-A.clearedStages),Y=qe*5;j.textContent=W>=Y?`👑${Y}`:`${W}/${Y}`}e.root.querySelector("#lblSand").textContent=t.sandboxMode?"∞":String(t.timeSand),e.root.querySelector("#lblWonder").textContent=e.sim.getParkWonderScore().toFixed(1);const Q=e.sim.getActiveStoryQuest(),T=e.sim.getReadyOwlOrdersCount(),E=e.sim.getGardenQuestSummary(),_=(Q?.completed?1:0)+E.readyCount+t.owlQuests.filter(W=>W.completed&&!W.claimed).length+t.dailyQuests.filter(W=>W.completed&&!W.claimed).length,F=T+_,G=F>0?F:L.owlOrders.length,K=e.root.querySelector("#badgeQuestCount");G>0?(K.textContent=String(G),K.classList.toggle("is-ready-green",T>0),K.classList.remove("hidden")):K.classList.add("hidden"),K.closest("button")?.setAttribute("aria-label",F>0?`Đơn Hàng Cú & Nhiệm Vụ · ${F} xong`:G>0?`Đơn Hàng Cú & Nhiệm Vụ · ${G} đơn`:"Đơn Hàng Cú & Nhiệm Vụ");const se=e.sim.ensureMarketFairState().deals.filter(W=>!W.claimed&&(t.sandboxMode||e.sim.getFarmItemCount(W.inputItemId)>=W.inputQty)).length,ie=t.supply.cargoCrates.filter(W=>e.sim.getCargoCrateStockInfo(W).canFulfill).length+se,pe=e.root.querySelector("#badgeWorkshopCount");pe&&(ie>0?(pe.textContent=String(ie),pe.classList.remove("hidden")):pe.classList.add("hidden"));const ve=e.sim.getClaimableRetentionCount().total,$e=e.root.querySelector("#badgeCardCount");$e&&(ve>0?($e.textContent=String(ve),$e.classList.remove("hidden")):$e.classList.add("hidden")),e.refreshSuitcaseBadge();const he=aa(t,e.sim.isHeadmasterPreview).eventsAndSocial,me=e.root.querySelector("#badgeSuitcaseCount"),Ae=he&&me&&!me.classList.contains("hidden")?Math.max(0,Number.parseInt(me.textContent||"0",10)||0):0,xe=he?e.sim.getClaimableHarvestFeastCount():0,Ge=Ia(e.sim),Ce=Da(e.sim),Ye=Ra(Na(e.sim)),Ze=(W,Y)=>{const oe=e.root.querySelector(W);oe&&(Y>0?(oe.textContent=String(Y),oe.classList.remove("hidden")):oe.classList.add("hidden"))};Ze("#badgeProphetCount",Ge),Ze("#badgeExpressCount",Ce),Ze("#badgeDobbyCount",Ye);const ge=e.root.querySelector("#badgeManageMenuDot");if(ge){const Y=(he?ie:0)+ve+xe+Ae+Ge+Ce+(Ye>0?1:0);Y>0?(ge.textContent=String(Y),ge.classList.remove("hidden")):ge.classList.add("hidden")}ws(e);const we=e.root.querySelector("#btnCycleHeatmap");if(we){const W=vt.find(oe=>oe.mode===e.sim.heatmapMode)??vt[0],Y=e.sim.heatmapMode!=="none";we.textContent=W.label,we.dataset.active=String(Y),we.setAttribute("aria-pressed",String(Y))}Ki(e)}function ws(e){const t=e.sim.state,n=aa(t,e.sim.isHeadmasterPreview),s=(t.match3?.hearts??Rt)>=Rt&&!t.sandboxMode;e.sim.getActiveConstructions(Date.now()).length>0,e.root.querySelector("#btnHudHeartChip")?.classList.toggle("hidden",s),e.root.querySelector("#btnOpenPuzzleArcade")?.classList.remove("hidden"),e.root.querySelector("#btnOpenSuitcase")?.classList.remove("hidden");const i=e.root.querySelector("#hgMenuNextUnlock"),a=e.root.querySelector("#hgMenuNextUnlockText");if(i)if(n.nextUnlock){const o=`✨ Cấp ${n.nextUnlock.unlockLevel} mở khóa: ${n.nextUnlock.titleVi}`;a?a.textContent=o:i.textContent=o,i.classList.remove("hidden")}else i.classList.add("hidden");if(e.root.querySelectorAll("[data-unlock-feature]")?.forEach(o=>{const r=o.dataset.unlockFeature;if(!r)return;const b=!Oa(t,r,e.sim.isHeadmasterPreview),I=`Cấp ${o.dataset.unlockLevel||String(Va(r).unlockLevel)}`;o.classList.toggle("is-tier-preview",b),b?(o.dataset.unlockBadge=I,o.style&&(o.style.opacity="0.82")):(delete o.dataset.unlockBadge,o.style&&(o.style.opacity=""));const l=o.querySelector(".hg-tier-lock-pill");l&&(l.textContent=I,l.classList.toggle("hidden",!b))}),n.eventsAndSocial||(e.root.querySelector("#badgeFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeSuitcaseCount")?.classList.add("hidden")),e.sim.isHeadmasterPreview&&e.minimapCollapsed){e.minimapCollapsed=!1,e.minimapHudVisible=!0,e.minimapCanvas?.classList.remove("hidden");const o=e.root.querySelector("#btnToggleMinimap");o&&(o.textContent="–",o.setAttribute("aria-expanded","true"))}}function Xi(e){if(e.root.querySelector("#questTrackerPanel")?.classList.contains("hidden"))return;const n=e.root.querySelector("#questTrackerBody");if(!n)return;const s=e.sim.state,i=e.sim.getRequiredLevelTrial();e.sim.isCurrentLevelTrialPassed(),e.sim.isWaitingOnLevelTrial();const a=e.sim.getActiveStoryQuest(),g=e.sim.getGardenQuestSummary(),o=[...g.quests].sort((c,b)=>Number(b.completed&&!b.claimed)-Number(c.completed&&!c.claimed)).slice(0,2);let r="";if(i&&!s.sandboxMode&&!e.sim.isHeadmasterPreview){const c=e.sim.getWinsProgressForCurrentLevel(),b=e.sim.getDisciplineStageInfo(i.kind);r+=`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;font-weight:700;">
            <span>🔥 ${i.icon} ${p(i.shortVi)} (${b.currentStage}/${b.maxStage}) • ${c.current}/${c.required}</span>
            <button type="button" data-open-trial="${i.kind}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">
              ▶️ Chơi
            </button>
          </div>
        </div>
      `}if(a){const c=Math.min(100,Math.round(a.progress/Math.max(1,a.targetAmount)*100)),b=e.sim.getStoryAutoActionPreview();r+=`
        <div class="quest-card-mini" style="border-color:var(--brand-color);background:var(--quest-accent-bg);">
          <div style="font-size:12px;font-weight:700;color:var(--ink);">${p(a.giverEmoji)} ${p(a.title)}</div>
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${c}%"></div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:12px;font-weight:700;">
            <span>${Math.min(a.progress,a.targetAmount)}/${a.targetAmount}</span>
            ${a.completed?`<button type="button" data-claim="${p(a.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 +${a.rewardSickle} Sickle</button>`:`<button type="button" data-star-story="1" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;" title="${p(b.longLabel)}">${p(b.shortLabel)}</button>`}
          </div>
        </div>
      `}if(g.dailyLimitReached)r+=`
        <div class="quest-card-mini" style="font-size:12px;font-weight:700;color:var(--ink-soft);">
          🌾 Làm Vườn: Đã xong ${g.dailyClaimed}/${g.dailyLimit} hôm nay · ⏳ 00:00
        </div>
      `;else for(const c of o){const b=Math.min(100,Math.round(c.progress/Math.max(1,c.targetAmount)*100));r+=`
          <div class="quest-card-mini">
            <div style="font-size:12px;font-weight:700;">${p(c.giverEmoji)} ${p(c.title)}</div>
            <div class="quest-bar"><div class="quest-bar-fill" style="width:${b}%"></div></div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
              <span>${Math.min(c.progress,c.targetAmount)}/${c.targetAmount}</span>
              ${c.completed?`<button type="button" data-claim="${p(c.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 Nhận</button>`:`<span>+${c.rewardSickle}🪙 +${c.rewardXp}⭐</span>`}
            </div>
          </div>
        `}n.innerHTML=r,n.querySelectorAll("[data-claim]").forEach(c=>{c.addEventListener("click",()=>{e.sim.claimQuest(c.dataset.claim)})}),n.querySelectorAll("[data-open-trial]").forEach(c=>{c.addEventListener("click",()=>{e.openTrialMinigame(c.dataset.openTrial)})}),n.querySelectorAll("[data-star-story]").forEach(c=>{c.addEventListener("click",()=>{const b=e.sim.completeStoryStepWithStar();e.handleStoryStepResult(b,!1)})})}function cs(e){const t=(v,P)=>{v&&(v.setAttribute("data-active",String(P)),v.setAttribute("aria-pressed",String(P)))},n=e.activeCategory==="decor"&&!!e.christmasTabActive;e.root.querySelectorAll("[data-cat]").forEach(v=>{const P=v.dataset.cat,C=P===e.activeCategory&&!(P==="decor"&&n);t(v,C)}),e.root.querySelectorAll("[data-decor-event]").forEach(v=>{t(v,n)}),t(e.root.querySelector("#btnMoveTool"),e.moveModeActive),t(e.root.querySelector("#btnBulldoze"),e.bulldozerActive);const s=e.root.querySelector("#btnRotate");if(s){const v=(e.rotation??0)*90;s.textContent=v>0?`🔄 Xoay ${v}°`:"🔄 Xoay"}const i=e.root.querySelector("#btnMenuRotateCam");if(i){const v=e.cam.viewRot??0;i.textContent=yt[v]}t(e.root.querySelector("#btnMenuCutaway"),!!e.sim.state.settings.cutawayMode),t(e.root.querySelector("#btnMenuGrid"),e.sim.state.settings.showGrid);const a=e.sim.isLayoutEditModeActive();t(e.root.querySelector("#btnToggleLayoutEdit"),a),t(e.root.querySelector("#btnMenuLayoutEdit"),a),t(e.root.querySelector("#btnMenuStrollMode"),e.sim.strollModeActive);const g=e.root.querySelector("#layoutEditBar");if(g){g.classList.toggle("hidden",!a||e.photoModeActive||e.sim.isVisitingNeighbor);const v=g.querySelector("#btnEditQuickStash");if(v){const z=!!e.quickStashBrushActive;v.classList.toggle("gold-cta",z),v.setAttribute("aria-pressed",String(z))}const P=g.querySelector("#btnEditOpenStash");if(P){const z=Object.values(e.sim.state.stashedDecorInventory??{}).reduce((j,Q)=>j+(Number(Q)||0),0);P.textContent=`🎒 Kho (${z})`}const C=g.querySelector("#btnEditUndo"),q=g.querySelector("#btnEditRedo"),$=!e.sim.isVisitingNeighbor&&(typeof e.sim.canUndoBuild=="function"?e.sim.canUndoBuild():!1),V=!e.sim.isVisitingNeighbor&&(typeof e.sim.canRedoBuild=="function"?e.sim.canRedoBuild():!1);C&&(C.disabled=!$),q&&(q.disabled=!V),g.querySelectorAll("[data-edit-preset]").forEach(z=>{const j=z.dataset.editPreset,Q=e.sim.activePresetSlot===j,T=e.sim.state.layoutPresets?.[j],E=!!T;z.classList.toggle("gold-cta",Q),z.setAttribute("aria-pressed",String(Q));const _=j==="layout_1"?1:j==="layout_2"?2:3;z.textContent=E?`Bản ${_} ✓`:`Bản ${_}`,z.title=T?`${T.label} (${T.placements.length} công trình) — nhấn để áp dụng`:`Bản ${_} (chưa lưu) — nhấn để lưu bố cục hiện tại`})}const o=e.root.querySelector("#btnBuildUndo"),r=e.root.querySelector("#btnBuildRedo"),c=e.sim.isVisitingNeighbor||(typeof e.sim.canUndoBuild=="function"?!e.sim.canUndoBuild():!0),b=e.sim.isVisitingNeighbor||(typeof e.sim.canRedoBuild=="function"?!e.sim.canRedoBuild():!0);o&&o.setAttribute("aria-disabled",String(c)),r&&r.setAttribute("aria-disabled",String(b));const S=e.root.querySelector("#btnAccioAll");S&&(S.disabled=e.sim.isVisitingNeighbor);const I=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,l=e.root.querySelector("#secondaryMapToolsBar");l&&l.classList.toggle("hidden",!I);const y=I||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive;e.root.querySelector("#bottomDockWrap")?.classList.toggle("ts-dock-open",I),Vt(e),t(e.root.querySelector("#btnToggleBuildDock"),y);const H=e.root.querySelector("#buildDrawer"),w=e.root.querySelector("#buildDrawerSwipeBar"),f=e.root.querySelector("#decorCollectionFilterBar"),x=e.root.querySelector("#minimapWrap");if(!e.activeCategory||!Pt.includes(e.activeCategory)){e.activeCategory=null,e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null,H.classList.add("hidden"),w?.classList.add("hidden"),f?.classList.add("hidden"),x.classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible);return}H.classList.remove("hidden"),H.dataset&&(H.dataset.christmasDrawer=String(n)),x.classList.add("hidden");const B=e.recentDecorIds??[],u=new Map(B.map((v,P)=>[v,P])),A=new Map;for(const v of e.sim.state.buildings)A.set(v.itemId,(A.get(v.itemId)??0)+1);let O=0;for(const v of Object.values(e.sim.state.tileOverrides))v?.zooFence&&O++;O>0&&A.set("burrow_stone_rune_fence",O);const M=lt.reduce((v,P)=>P.category==="decor"&&!P.isThemeParkLegacy&&_e(P)?v+et(e.sim,P):v,0),d=lt.reduce((v,P)=>P.category==="decor"&&!P.isThemeParkLegacy&&!_e(P)?v+et(e.sim,P):v,0);if(f)if(e.activeCategory==="decor"&&n){f.classList.remove("hidden");const v=B.filter($=>{const V=J($);return!!(V&&_e(V))}).length,P=lt.filter($=>$.category==="decor"&&!$.isThemeParkLegacy&&_e($)).length,C=e.activeChristmasFilter??"all",q=[{id:"all",label:`✨ Tất cả (${P})`},{id:"recent",label:v>0?`Gần đây (${v})`:"Gần đây"},{id:"stashed",label:M>0?`📦 Trong kho (${M})`:"📦 Trong kho"},{id:"vietnam_noel",label:"🏮 Noel Việt Nam"},{id:"yule_trees",label:"🌲 Cây tuyết"},{id:"yule_flowers",label:"🌺 Hoa đông"},{id:"modular",label:"❄️ Hàng rào"},{id:"landmarks",label:"🏰 Địa danh"},{id:"hogwarts_crests",label:"🦁 4 Nhà"},{id:"burrow",label:"Hang Sóc"},{id:"hogwarts",label:"🕯️ Dạ vũ"},{id:"hogsmeade",label:"🍺 Hogsmeade"},{id:"express",label:"🚂 Cú & Tàu"},{id:"creatures",label:"🦌 Sinh vật"},{id:"book_lore",label:"📖 Điển tích"}];f.innerHTML=q.map($=>{const V=C===$.id;return`<button type="button" role="tab" aria-selected="${V}" data-decor-filter="${$.id}" class="decor-filter-chip ${V?"active is-active":""}">${$.label}</button>`}).join(""),f.querySelectorAll("[data-decor-filter]").forEach($=>{$.addEventListener("click",()=>{e.activeChristmasFilter=$.dataset.decorFilter??"all",H.scrollLeft=0,cs(e)})})}else if(e.activeCategory==="decor"){f.classList.remove("hidden");const v=B.filter($=>{const V=J($);return!!(V&&V.category==="decor"&&V.id!=="farmland_plot"&&!_e(V))}).length,C=["all","recent","stashed","houses","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)?e.activeDecorFilter:"all",q=[{id:"all",label:"✨ Tất cả"},{id:"recent",label:v>0?`Gần đây (${v})`:"Gần đây"},{id:"stashed",label:d>0?`📦 Trong kho (${d})`:"📦 Trong kho"},{id:"houses",label:"🏠 Nhà cửa"},{id:"nature",label:"🌿 Cây & Hoa"},{id:"fences",label:"🚧 Rào & Cổng"},{id:"lights",label:"🕯️ Đèn & Ghế"},{id:"landmarks",label:"⛲ Tiểu cảnh"}];f.innerHTML=q.map($=>{const V=C===$.id;return`<button type="button" role="tab" aria-selected="${V}" data-decor-filter="${$.id}" class="decor-filter-chip ${V?"active is-active":""}">${$.label}</button>`}).join(""),f.querySelectorAll("[data-decor-filter]").forEach($=>{$.addEventListener("click",()=>{e.activeDecorFilter=$.dataset.decorFilter??"all",H.scrollLeft=0,cs(e)})})}else f.classList.add("hidden");const h=e.activeCategory==="decor"&&(n?(e.activeChristmasFilter??"all")==="recent":e.activeDecorFilter==="recent"),m=e.activeCategory==="decor"&&(n?(e.activeChristmasFilter??"all")==="stashed":e.activeDecorFilter==="stashed"),k=["farmland_plot","farmland_plot_organic_meadow","farmland_plot_rice_paddy","farmland_plot_storybook_fairy","farmland_plot_raised_lantern","farmland_plot_stone","farmland_plot_brick","farmland_plot_herb","farmland_plot_bamboo","farmland_plot_marble","farmland_plot_white_picket","farmland_plot_terracotta","farmland_plot_moss_log","farmland_plot_slate_blue","farmland_plot_brass_gear","farmland_plot_sakura_wood","farmland_plot_wattle","farmland_plot_amethyst","farmland_plot_sandstone","farmland_plot_coral_shell","farmland_plot_copper_patina","farmland_plot_autumn_hay","farmland_plot_crystal_ice","farmland_plot_red_lacquer","farmland_plot_pebble_river","farmland_plot_candy_wafer","farmland_plot_volcanic","farmland_plot_clover_hedge","burrow_animal_pasture","burrow_flower_garden","burrow_chicken_coop","burrow_pumpkin_gnomes","burrow_apple_orchard"],D=lt.filter(v=>{if(v.category==="terrain"||v.isThemeParkLegacy)return!1;if(e.activeCategory==="creature")return v.category==="creature"||!!v.isFarmlandPlot||k.includes(v.id);if(e.activeCategory==="shop")return v.category==="shop"||v.id.startsWith("house_");if(v.category!==e.activeCategory)return!1;if(e.activeCategory==="decor"){const P=_e(v);if(n){if(!P)return!1;const q=e.activeChristmasFilter??"all";return q==="recent"?u.has(v.id):q==="stashed"?et(e.sim,v)>0:q==="all"?!0:v.id==="snowy_pines"?q==="yule_trees"||q==="hogsmeade":v.yuleCollection===q}if(P||v.id==="farmland_plot")return!1;const C=e.activeDecorFilter;return C==="recent"?u.has(v.id):C==="stashed"?et(e.sim,v)>0:C==="houses"||C==="nature"||C==="fences"||C==="lights"||C==="landmarks"?_i(v)===C:!0}return!0});h?D.sort((v,P)=>(u.get(v.id)??999)-(u.get(P.id)??999)):e.activeCategory==="creature"&&D.sort((v,P)=>{const C=k.indexOf(v.id),q=k.indexOf(P.id);return C!==-1||q!==-1?(C===-1?999:C)-(q===-1?999:q):v.unlockLevel-P.unlockLevel});const R=e.sim.state.sandboxMode,N=e.sim.state.match3?.stars??0,U=e.sim.state.galleons;if(D.length===0&&(h||m)){H.innerHTML=`
        <div class="catalog-empty-hint">
          ${m?"Kho Trang Trí hiện đang trống — bấm vào món trang trí ngoài sân rồi chọn <strong>Cất</strong> để lưu giữ nhé!":"Chưa có vật phẩm vừa đặt gần đây — hãy chọn một món trong <strong>✨ Tất cả</strong> nhé!"}
        </div>
      `,Zs(e,H);return}H.innerHTML=D.map(v=>{const P=et(e.sim,v),C=P===0&&!e.sim.isCatalogItemUnlocked(v),q=e.selectedCatalogItem?.id===v.id,$=v.elevationDelta?v.elevationDelta>0?"⛰️":"⛏️":v.isCoasterTrackPiece?"🛤️":v.isZooFence?"🚧":v.isBench?"🪑":v.category==="path"?"🛣️":v.category==="terrain"?"🌿":"🕯️",V=ya(v),z=V?`<img src="${V}" alt="${p(v.name)}" class="catalog-card-img" />`:`<div style="height:64px;display:flex;align-items:center;justify-content:center;font-size:28px;">${$}</div>`,j=e.sim.getEffectiveItemStarCost(v),T=j>0&&!v.connectableGroup&&v.category!=="decor"&&e.sim.state.buildings.some($e=>$e.itemId===v.id),E=P===0&&!R&&!C&&j>0&&N<j,_=P===0&&!R&&!C&&j===0&&U<v.cost,F=P===0&&(E&&!T||_),G=Si(v),K=G>0?` • ⏱️ ${de(G)}`:"",X=j>0?`🌟 ${j}`:`🪙 ${v.cost.toLocaleString("vi-VN")} Sickle`,se=P>0?`📦 Kho: ${P} • 0 Sickle`:C?`🔒 Cấp ${v.unlockLevel} • ${X}${K}`:T?E?`✅ Đã xây • 🌟 ${N}/${j}`:`✅ Đã xây • 🌟 ${j}`:E?`🌟 ${N}/${j}${K}`:j>0?`🌟 ${j}${K}`:_?`🪙 ${U.toLocaleString("vi-VN")}/${v.cost.toLocaleString("vi-VN")} Sickle${K}`:`🪙 ${v.cost.toLocaleString("vi-VN")} Sickle${K}`,ie=n&&_e(v),pe=A.get(v.id)??0,ve=pe>0&&(!T||pe>1)?`<span class="catalog-card-placed-badge">Đã đặt ${pe}</span>`:"";return`
          <button
            type="button"
            class="catalog-card ${ie?"yule-festive-card":""} ${C?"locked":""} ${F?"short-resource":""}"
            data-item-id="${v.id}"
            data-selected="${q}"
            aria-pressed="${q}"
            ${C||F?'aria-disabled="true"':""}
          >
            ${ve}
            ${ie?'<span class="yule-card-twinkle" aria-hidden="true">❄</span>':""}
            ${z}
            <div class="catalog-card-title">${p(v.name)}</div>
            <div class="catalog-card-sub ${F?"is-short":""}">${se}</div>
          </button>
        `}).join(""),H.querySelectorAll("[data-item-id]").forEach(v=>{v.addEventListener("click",()=>{const P=J(v.dataset.itemId);if(!P)return;const C=e.sim.getEffectiveItemStarCost(P),q=e.sim.state.match3?.stars??0,$=et(e.sim,P)>0;if(!$&&!e.sim.isCatalogItemUnlocked(P)){const j=e.sim.getWinsProgressForCurrentLevel();let Q=Math.max(1,j.required-j.current);for(let E=e.sim.state.level+1;E<P.unlockLevel;E++)Q+=$i(E);const T=C>0?` hoặc ${C} Sao (${q}/${C})`:"";Re(e,`Mở ở Cấp ${P.unlockLevel}${T} · cần thêm ${Q.toLocaleString("vi-VN")} màn.`,"🔒");return}if(!$&&!e.sim.state.sandboxMode&&C>0&&q<C){const j=!P.connectableGroup&&P.category!=="decor"?e.sim.state.buildings.find(T=>T.itemId===P.id):void 0;if(j){le(e),e.inspectSelection={kind:"building",uid:j.uid},ke(e.cam,j.gx+P.width*.5,j.gy+P.height*.5),e.onCameraJump?.(),Xe(e),ht(e),Re(e,`Đã chọn "${P.name}" · bấm "✋ Dời" để đổi vị trí.`,"✋");return}const Q=C-q;Re(e,`Thiếu ${Q} Sao (${q}/${C}).`,"🌟");return}if(!$&&!e.sim.state.sandboxMode&&C===0&&e.sim.state.galleons<P.cost){const j=P.cost-e.sim.state.galleons;Re(e,`🪙 Thiếu ${j.toLocaleString("vi-VN")} Sickle (hiện có ${e.sim.state.galleons.toLocaleString("vi-VN")}/${P.cost.toLocaleString("vi-VN")} Sickle) để dựng "${P.name}"!`,"🪙");return}le(e),e.selectedCatalogItem=P,e.inspectSelection=null,Xe(e),ht(e),e.onSelectCatalogItem?.(P);const V=Fa(P),z=typeof window<"u"&&!!window.matchMedia?.("(pointer: coarse)")?.matches;Re(e,V?`🏗️ Đã chọn "${P.name}" — Chạm hoặc kéo liên tục trên bản đồ để đặt!`:z?`🏗️ Đã chọn "${P.name}" — Kéo/chạm ô chỉnh vị trí rồi bấm ✓ Đặt (hoặc bấm ⚡ Đặt Ngay)!`:`🏗️ Đã chọn "${P.name}" — Chạm một lần vào ô xanh để đặt ngay (hoặc bấm ⚡ Đặt Ngay)!`,"🔨")})}),Zs(e,H)}function Yi(e,t){const n=[{key:"caretaker",icon:"🧹",name:"Lao Công Phép Thuật",desc:"Tự động dọn vũng bùa chú lỗi và giữ đường đi sạch đẹp.",baseCost:gt.caretaker},{key:"artificer",icon:"🔧",name:"Phù Thủy Bảo Trì",desc:"Tự động niệm Reparo sửa trò chơi hỏng và bảo trì đường ray.",baseCost:gt.artificer},{key:"magizoologist",icon:"🥩",name:"Nhà Sinh Vật Học",desc:"Tự động cho Niffler, Bằng Mã & Rồng ăn khi chúng đói.",baseCost:gt.magizoologist},{key:"auror",icon:"⚡",name:"Thần Sáng Bảo An",desc:"Đuổi bắt thú sổng chuồng và thu hồi vàng Sickle về két.",baseCost:gt.auror},{key:"house_elf",icon:"🧦",name:"Gia Tinh Tình Nguyện",desc:"Tự gom bong bóng vàng trên mái nhà cả khi Online lẫn Offline!",baseCost:gt.house_elf}],s=new Set(e.sim.state.unlockedZones),i=o=>`<option value="all" ${o==="all"?"selected":""}>🗺️ Toàn công viên</option>`+Ke.filter(r=>e.sim.state.sandboxMode||s.has(r.id)).map(r=>`<option value="${r.id}" ${o===r.id?"selected":""}>📍 ${r.name}</option>`).join(""),a=n.map(o=>{const r=e.sim.state.staffHired[o.key],c=r>=Ct,b=o.baseCost*(1+r);return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 156px;">
            <div style="font-size:18px;">${o.icon} <span style="font-size:12px;font-weight:700;">${r}/${Ct}</span></div>
            <div style="font-size:13px;font-weight:700;">${o.name}</div>
            <button
              type="button"
              data-hire="${o.key}"
              class="brass-btn ${c?"":"gold-cta"}"
              ${c?"disabled":""}
              style="width:100%;padding:5px 8px;font-size:12px;"
            >
              ${c?`✓ ${Ct}/${Ct}`:`+ 🪙 ${b}`}
            </button>
            ${r>0?`<button type="button" data-dismiss="${o.key}" class="brass-btn" style="width:100%;margin-top:4px;padding:4px 8px;font-size:12px;">Cho nghỉ</button>`:""}
          </div>
        `}).join(""),g=e.sim.staff.map(o=>{const r=e.sim.state.staffPatrolZones?.[o.id]??o.patrolZoneId??"all";return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 170px;background:rgba(254,243,199,0.92);">
            <div style="font-size:12px;font-weight:700;color:#7c2d12;">🧙 <span class="hs-raw">${p(o.name)}</span></div>
            <select data-patrol-staff="${p(o.id)}" aria-label="Khu tuần tra" style="width:100%;margin-top:2px;padding:3px 5px;border-radius:6px;border:1px solid #9a5b1e;font-size:12px;background:#fffdf7;color:#3a2615;">
              ${i(r)}
            </select>
            <button type="button" data-pick-staff="${p(o.id)}" class="brass-btn" style="width:100%;padding:4px 8px;font-size:12px;">
              🤏 Gắp
            </button>
          </div>
        `}).join("");t.innerHTML=a+g,t.querySelectorAll("[data-hire]").forEach(o=>{o.addEventListener("click",()=>{const r=o.dataset.hire;e.sim.hireStaff(r)&&(Xe(e),ht(e),Re(e,"Đã đón nhân sự mới gia nhập công viên!","🧙"))})}),t.querySelectorAll("[data-dismiss]").forEach(o=>{o.addEventListener("click",()=>{const r=o.dataset.dismiss;e.sim.dismissStaff(r)&&(ht(e),Yi(e,t),Re(e,"Đã cho phụ tá tạm nghỉ ngơi!","🧙"))})}),t.querySelectorAll("[data-patrol-staff]").forEach(o=>{o.addEventListener("change",()=>{const r=o.dataset.patrolStaff;e.sim.setStaffPatrolZone(r,o.value),Re(e,"Đã cập nhật khu vực tuần tra cho nhân sự!","📍")})}),t.querySelectorAll("[data-pick-staff]").forEach(o=>{o.addEventListener("click",()=>{const r=e.sim.staff.find(c=>c.id===o.dataset.pickStaff);r&&(le(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:r.id,label:r.name},Xe(e),ht(e),Re(e,`Đang gắp ${r.name} — Chạm vào ô bất kỳ trên bản đồ để thả xuống!`,"🤏"))})})}const Zi={path:"🛣️ Đường Đá & Lối Dạo",shop:"🏠 Nhà & Xưởng Chế Biến",creature:"🌾 Sản Xuất, Đồng Cỏ & Thú",decor:"🌳 Vườn Hoa & Trang Trí",staff:"🧙 Phụ Tá Điền Trang"};function Zs(e,t){const n=e.root.querySelector("#buildDrawerSwipeBar"),s=e.root.querySelector("#buildDrawerCatLabel"),i=e.root.querySelector("#btnDrawerScrollPrev"),a=e.root.querySelector("#btnDrawerScrollNext"),g=e.root.querySelector("#buildDrawerSwipeHint");e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null;const o=Array.from(t.querySelectorAll(".catalog-card"));if(!n||o.length===0||!e.activeCategory){n?.classList.add("hidden");return}if(s){const y=e.activeCategory==="decor"&&e.christmasTabActive?"🎄 Giáng Sinh & Mùa Đông":Zi[e.activeCategory]??"🏗️ Danh Mục Xây Dựng",L=e.sim.state.sandboxMode?"∞":String(e.sim.state.match3?.stars??0),H=e.sim.state.sandboxMode?"∞":`${e.sim.state.galleons.toLocaleString("vi-VN")} Sickle`;s.textContent=`${y} (${o.length}) • 🌟 ${L} • 🪙 ${H}`}n.classList.remove("hidden");const r=t.querySelector('.catalog-card[data-selected="true"]');r&&typeof r.scrollIntoView=="function"&&r.scrollIntoView({block:"nearest",inline:"nearest",container:"nearest"});const c=o[0],b=o[o.length-1];let S=!0,I=o.length<=2;const l=()=>{const y=!S||!I||t.scrollWidth>t.clientWidth+6;i&&(i.disabled=S,i.classList.toggle("hidden",!y)),a&&(a.disabled=I,a.classList.toggle("hidden",!y)),g&&g.classList.toggle("hidden",!y),t.dataset.scrollStart=String(!S),t.dataset.scrollEnd=String(!I)};if(typeof IntersectionObserver<"u"){const y=new IntersectionObserver(L=>{for(const H of L)H.target===c&&(S=H.intersectionRatio>=1),H.target===b&&(I=H.intersectionRatio>=1);l()},{root:t,threshold:1,rootMargin:"2px"});y.observe(c),b!==c&&y.observe(b),e.drawerEdgeObserver=y}l()}function sl(e){const t=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,n=e.root.querySelector("#secondaryMapToolsBar");n&&n.classList.toggle("hidden",!t)}function ae(e){e.syncContextualMapToolsBar();const t=e.root.querySelector("#inspectorPanel");if(!e.inspectSelection){e.lastInspectedKey="",e.inspectorCollapsed=!1,delete t.dataset.inspSig,t.classList.add("hidden"),t.classList.remove("inspector-collapsed"),e.syncHudFocusVisibility();return}const n=e.inspectSelection.kind==="building"?`b:${e.inspectSelection.uid}`:e.inspectSelection.kind==="staff"?`s:${e.inspectSelection.id}`:`z:${e.inspectSelection.zoneId}`,s=n===e.lastInspectedKey;if(s||(e.lastInspectedKey=n),e.inspectorCollapsed=!1,t.classList.remove("inspector-collapsed"),e.inspectSelection.kind==="building"){const i=e.inspectSelection.uid,a=e.sim.state.buildings.find(T=>T.uid===i);if(!a){e.inspectSelection=null,delete t.dataset.inspSig,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const g=J(a.itemId),o=Date.now(),r=o<a.constructEndsAt,c=Math.max(0,Math.ceil((a.constructEndsAt-o)/1e3)),b=e.sim.getBuildingProductionPerCycle(a,g),S=za(g,a.stars),I=(e.sim.rideQueues.get(a.uid)??[]).length,l=e.sim.isBuildingConnected(a.uid),y=e.sim.activeSynergies.buildingGoldMult.get(a.uid)??1,L=g.category==="ride"&&!g.isCoasterTrackPiece,H=!!g.isCustomCoasterStation&&!r;let w="none",f="",x=0;if(g.isFarmlandPlot&&!r){const T=e.sim.getPlotEffectiveSoilTier(a),E=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),F=e.sim.getPlotSoilUpgradeCostInfo(a.uid)?.canAfford?1:0;if(a.cropId){const G=ye[a.cropId],K=a.cropReadyAt??o,X=e.sim.state.cropMastery?.[G.id]??0,se=Ht(0,!1,X,G.growSec).growSec,ie=a.cropPlantedAt??K-se*1e3,pe=Math.max(0,Math.ceil((K-o)/1e3)),ve=pe<=0;x=ve?100:Math.max(6,Math.min(98,Math.round((o-ie)/Math.max(1e3,K-ie)*100))),f=`${ve?"Chín":ne(pe)}${a.cropRotatedBonus?" · ×2":""}`,w=`${G.id}:${ve?1:0}:${a.cropWateredBoost?1:0}:${a.cropRotatedBonus?1:0}:${T}:${a.cropCompostBoost?1:0}:${E}:${F}:${e.sim.state.morningDewPhials??0}:${a.cropFavoriteLock?1:0}:${a.cropVariant??"normal"}:${(a.cropMutations??[]).join(".")}:${a.cropBatchIndex??0}`}else{const G=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],K=Object.keys(ye).map(X=>e.sim.getSeedCount(X)).join(".");w=`empty:${e.seedFilterMode}:${e.activeSeedCropId??""}:${G?.lastFamily??""}:${a.harvestCycleCount??0}:${T}:${a.cropCompostBoost?1:0}:${E}:${F}:${K}`}}let B="none",u="",A=0;if(g.isAnimalPasturePlot&&!r)if(!a.pastureAnimalId)B="empty";else{const T=De[a.pastureAnimalId],E=a.pastureReadyAt??o,_=a.pastureStockedAt??E-T.cycleSec*1e3,F=Math.max(0,Math.ceil((E-o)/1e3)),G=F<=0;A=G?100:Math.max(6,Math.min(98,Math.round((o-_)/Math.max(1e3,E-_)*100)));const K=T.goodId?ce(T.goodId):null,X=a.pastureGourmetBoost?2:1,se=a.pastureGourmetBoost?1.5:1,ie=Math.round(T.sellValue*se),pe=T.yieldQty*X,ve=a.pastureGourmetBoost?2:1;u=G?`🧺 +${ie} Sickle${K?` +${pe} ${K.name}`:""} +${ve} 🌿`:`⏱️ ${ne(F)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`;const $e=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),Le=e.sim.getAvailableGourmetFeedCrop()??"none";B=`${a.pastureAnimalId}:${G?1:0}:${a.pastureFedBoost?1:0}:${a.pastureGourmetBoost?1:0}:${$e}:${Le}:${e.sim.state.morningDewPhials??0}`}let O="none",M="";if(g.workshopGroupId&&!r){const T=e.sim.getWorkshopRecipesForBuilding(g),E=a.workshopQueue??[],_=a.readyFarmGoods??[],F=T.map(he=>{const me=!e.sim.state.sandboxMode&&e.sim.state.level<he.unlockLevel,Ae=!me&&(e.sim.state.sandboxMode||he.inputs.every(xe=>e.sim.getFarmItemCount(xe.itemId)>=xe.qty));return`${he.id}:${me?"L":Ae?"Y":"N"}:${he.inputs.map(xe=>e.sim.state.sandboxMode?"X":e.sim.getFarmItemCount(xe.itemId)).join(".")}`}).join(","),G=E[0],K=G?Math.max(0,Math.ceil((G.endsAt-o)/1e3)):0,X=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid).reductionPct:0,se=e.sim.getActiveSeasonFarmSynergy().seasonId,ie=e.sim.getCurrentWeather(o).kind,pe=e.sim.state.workshopMastery?.[g.workshopGroupId]??0,ve=e.sim.getHarvestFeastActivePerks().workshopSpeedMult,$e=_.length>=Mt?1:0,Le=G&&K<=0?1:0;M=G?ne(K):"Trống",O=`${_.join(",")}|${E.map(he=>`${he.goodId}:${he.recipeId??""}`).join(",")}|${e.sim.state.morningDewPhials??0}|${X}|${se}|${ie}|${a.harvestCycleCount??0}|${pe}|${ve}|${$e}:${Le}|${F}`}let d="done",h=100,m="",k="";if(r){const T=Math.max(0,a.buildReducedSec??0),E=Math.max(1e3,g.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+T*1e3);h=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/E)*100)));const _=e.sim.getBuildingMinFloorSec(a),F=Math.max(0,c-_),G=F<=0&&e.sim.getActiveConstructions(o).some(X=>X.uid!==a.uid&&Math.ceil((X.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(X)),K=F>0||G;m=`${ne(c)}${T>0?` (−${de(T)})`:""}`,k=`${h}%`,d=`1:${T}:${F>0?1:0}:${K?1:0}:${e.sim.state.morningDewPhials??0}`}let D="";if(!r&&!a.awaitingUnveil&&g.baseIncome>0&&g.cycleSec>0&&!g.isFarmlandPlot&&!g.isAnimalPasturePlot){const T=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,E=js(a,g),_=Math.max(1,E*T),F=Math.max(0,(o-(a.lastTickAt||o))/1e3),G=Math.max(1,Math.ceil(_-F%_));D=ne(G)}const R=g.isCreatureHabitat?e.sim.biomeCache.get(a.uid):void 0,N=g.isBackstage?e.sim.backstageCache.get(a.uid):void 0,U=[a.uid,a.itemId,a.stars,a.rotation,a.awaitingUnveil?1:0,l?1:0,y.toFixed(2),a.visitorsServed,I,a.storedSickle,b.galleons,b.xp,Math.round(a.durability),a.isBrokenDown?1:0,a.needsTreeRevival?1:0,a.lastPlantedCropId??"",(a.readyFruitCrops??[]).length,a.creatureBondLevel??1,a.creatureStage??"",Math.round(a.creatureHunger??90),R?.score??50,N?`${N.shieldCount}/${N.needed}`:"",e.sim.state.level,e.sim.state.sandboxMode?1:0,e.sim.isVisitingNeighbor?1:0,!r&&e.sim.canStashBuilding(a.uid)?1:0,e.sim.getActiveFestival(),d,w,B,O].join("#");if(!t.classList.contains("hidden")&&t.dataset.inspSig===U){const T=(E,_)=>{const F=t.querySelector(`[data-insp-live="${E}"]`);F&&F.textContent!==_&&(F.textContent=_)};if(f){T("crop-timer",f);const E=t.querySelector('[data-insp-live="crop-bar"]');E&&(E.style.width=`${x}%`)}if(u){T("pasture-timer",u);const E=t.querySelector('[data-insp-live="pasture-bar"]');E&&(E.style.width=`${A}%`)}if(O!=="none"&&T("ws-timer",M),r){T("build-timer",m),T("build-pct",k);const E=t.querySelector('[data-insp-live="build-bar"]');E&&(E.value=h)}D&&T("prod-cycle",D);return}t.dataset.inspSig=U;const v={egg:"🥚 Trứng",baby:"🐣 Non",adult:"🦄 Trưởng thành",legendary:"🌟 Huyền thoại"};Ua(g),e.sim.getEffectivePrice(a,g),e.sim.getPriceValueVerdict(a,g);const P=g.isFarmlandPlot&&!r?(()=>{const T=e.sim.getPlotEffectiveSoilTier(a),E=Mi(T),_=e.sim.getPlotSoilUpgradeCostInfo(a.uid),F=e.sim.getActiveSeasonFarmSynergy(),G=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),K=!a.cropCompostBoost&&(!!e.sim.state.sandboxMode||G>=1),X=`
                <div class="soil-tier-banner">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>🌱 Bậc ${E.labelRom} · ${p(E.nameVi)}</strong>
                    <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 ×${e.sim.state.sandboxMode?"∞":G}</span>
                  </div>
                  <div class="hs-stat-pills">
                    <span class="hs-stat-pill" title="Sản lượng cộng thêm mỗi vụ">🌱 +${E.yieldBonus}</span>
                    <span class="hs-stat-pill" title="Hệ số thưởng Sickle và XP khi thu hoạch">🪙 ×${E.harvestGoldXpMult.toFixed(2)}</span>
                    <span class="hs-stat-pill hs-season-synergy-pill" title="Lợi Thế Mùa (${p(F.nameVi)}): ${p(F.cropBonusSummaryVi)}">${p(F.shortBadgeVi)}</span>
                    ${E.rejuvenateOnRotate?'<span class="hs-stat-pill" title="Luân canh khác họ giúp hồi sức đất">🍀 Hồi đất</span>':""}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Đã bón Phân Ủ Thảo Dược: cộng 2 nông sản vụ này">🌿 +2</span>':""}
                  </div>
                  <div class="soil-tier-actions">
                    ${_?.nextTier&&_.nextMeta?`<button type="button" class="brass-btn ${_.canAfford?"gold-cta":""}" data-insp-upgrade-soil="1" title="${_.unlockedByLevel?`Nâng cấp lên Đất Bậc ${_.nextMeta.labelRom}`:`Mở khoá Đất Bậc ${_.nextMeta.labelRom} tại Cấp ${_.nextMeta.unlockLevel}`}" ${_.unlockedByLevel?"":"disabled"}>${_.unlockedByLevel?e.sim.state.sandboxMode?`Bậc ${_.nextMeta.labelRom} · 0 Sickle`:`Nâng Bậc ${_.nextMeta.labelRom} · ${_.compostCost}🌿 · 🪙${_.effectiveSickleCost.toLocaleString("vi-VN")}`:`🔒 Bậc ${_.nextMeta.labelRom} (Cấp ${_.nextMeta.unlockLevel})`}</button>`:'<span class="hs-stat-pill is-active" title="Đất canh tác đã đạt cấp tối đa Bậc V">⭐ Bậc V</span>'}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Thửa đất đã bón Phân Ủ vụ này">🌿 Đã bón</span>':`<button type="button" class="brass-btn" data-insp-compost-plot="1" title="Bón 1 Phân Ủ Thảo Dược: cộng 2 nông sản và xoá mỏi đất" ${K?"":"disabled"}>🌿 Bón đất (+2)</button>`}
                  </div>
                </div>
              `;if(!a.cropId){const Ce=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],Ye=Math.max(a.harvestCycleCount??0,Ce?.fatigueStep??0),ge=Object.values(ye).sort((ee,Se)=>ee.unlockLevel-Se.unlockLevel||ee.growSec-Se.growSec).filter(ee=>e.seedFilterMode==="flowers"?!!ee.isFlowerCrop:e.seedFilterMode==="crops"?!ee.isFlowerCrop:!0),we=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(ee=>`
                      <button
                        type="button"
                        class="seed-filter-pill ${e.seedFilterMode===ee.id?"active":""}"
                        data-insp-seed-filter="${ee.id}"
                        aria-pressed="${e.seedFilterMode===ee.id}"
                      >${ee.label}</button>
                    `).join(""),W=ge.map(ee=>{const Se=!e.sim.state.sandboxMode&&e.sim.state.level<ee.unlockLevel,Je=e.sim.getPlantableSeedCount(ee.id),kt=wi(ee.id),Ms=!!(Ce&&Ce.lastFamily!==kt),qa=e.sim.state.cropMastery?.[ee.id]??0,Ls=Ht(Ye,Ms,qa,ee.growSec),Pa=`${de(Ls.growSec)}${Ls.isRotatedBonus?" · 🍀 ×2":""}`,As=e.activeSeedCropId===ee.id;return`
                      <div class="seed-card-slot ${Se?"locked":""} ${As?"selected":""} ${!Se&&Je<=0?"out-of-seeds":""}">
                        <button
                          type="button"
                          class="seed-card seed-tray-card ${Se?"locked":""} ${As?"selected":""} ${!Se&&Je<=0?"out-of-seeds":""}"
                          data-plant-crop="${ee.id}"
                          ${Se?"disabled":""}
                        >
                          <span class="seed-card-seed-badge ${Se?"is-locked":Je>0?"has-seed":"no-seed"}">
                            ${Se?`Cấp ${ee.unlockLevel}`:`×${Je}`}
                          </span>
                          <img src="${Tt(ee.id)}" alt="${p(ee.name)}" class="seed-card-img" />
                          <span class="seed-card-name">${p(ee.name)}</span>
                          <span class="seed-card-meta">${Pa}</span>
                        </button>
                        ${Se?"":`<button type="button" class="seed-card-add-btn" data-insp-buy-seed="${ee.id}" aria-label="Mua 1 hạt ${p(ee.name)} (${ee.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${p(ee.name)} (${ee.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":ee.seedCost.toLocaleString("vi-VN")}</button>`}
                      </div>
                    `}).join(""),Y={grain:"Lúa mạch/Ngũ cốc",produce:"Rau củ quả",flower:"Hoa cảnh",magical:"Thảo dược phép"},oe=Ce?.lastFamily?`<div class="hs-insp-note">Luân canh ×2 · Khác họ <strong>${Y[Ce.lastFamily]??Ce.lastFamily}</strong></div>`:"",re=a.lastPlantedCropId??e.sim.ensureFarmBarn().lastPlantedCropId,fe=re?ye[re]:null;return`
                  <div class="ws-inspector-board">
                    ${X}
                    <div class="ws-board-title" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <span>Chọn hạt</span>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        ${fe?`<button id="btnInspReplantLast" type="button" class="brass-btn gold-cta" title="Gieo lại ${p(fe.name)}">🌱 Gieo lại ${p(fe.name)}</button>`:""}
                        <button id="btnInspOpenSeedQuiz" type="button" class="brass-btn sq-tray-quiz-cta">
                          Đố nhận hạt
                        </button>
                      </div>
                    </div>
                    ${oe}
                    <div class="seed-filter-bar" role="group" aria-label="Bộ lọc hạt giống" style="margin-bottom:6px;">${we}</div>
                    <div class="seed-picker-grid">${W}</div>
                  </div>
                `}const se=ye[a.cropId],ie=a.cropReadyAt??o,pe=e.sim.state.cropMastery?.[se.id]??0,ve=Ht(0,!1,pe,se.growSec).growSec,$e=a.cropPlantedAt??ie-ve*1e3,Le=Math.max(0,Math.ceil((ie-o)/1e3)),he=Le<=0,me=Li(pe),Ae=Math.max(0,e.sim.state.morningDewPhials??0),xe=se.yieldQty*(a.cropRotatedBonus?2:1)+E.yieldBonus+(a.cropRotatedBonus?E.extraRotateYield:0)+(a.cropCompostBoost?2:0),Ge=he?100:Math.max(6,Math.min(98,Math.round((o-$e)/Math.max(1e3,ie-$e)*100)));return`
                <div class="ws-inspector-board">
                  ${X}
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${Tt(se.id)}" alt="${p(se.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div class="hs-insp-name">${p(se.name)} <span class="hs-insp-meta">· Bậc ${me.labelRom}</span></div>
                      <div class="hs-insp-stat" data-insp-live="crop-timer">
                        ${he?"Chín":ne(Le)}${a.cropRotatedBonus?" · ×2":""}
                      </div>
                      <div class="hs-insp-meta">${pe} vụ${typeof a.cropWeightKg=="number"&&a.cropWeightKg>0?` · ⚖️ ${a.cropWeightKg.toFixed(2)} kg`:""}${a.cropVariant&&a.cropVariant!=="normal"?` · ✨ ${na[a.cropVariant].labelVi}`:""}${a.cropMutations&&a.cropMutations.length>0?` · ${a.cropMutations.map(Ce=>ss[Ce].labelVi).join(", ")}`:""}${se.multiHarvest?` · ♻️ Nhiều vụ (${a.cropBatchIndex??0})`:""}</div>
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
                    <div class="quest-bar-fill" data-insp-live="crop-bar" style="width:${Ge}%"></div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    ${he?`
                          <button id="btnInspHarvestCrop" type="button" class="owl-green-send-btn" style="width:100%;">
                            <img src="/game/trang-trai-hang-soc/sprites/ui_icon_golden_sickle.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                            Gặt +${xe}
                          </button>
                        `:a.cropWateredBoost?'<div class="hs-insp-meta" style="flex:1;text-align:center;padding:8px 4px;">Đã tưới</div>':`
                            <button id="btnInspWaterCrop" type="button" class="brass-btn gold-cta" style="flex:1;">
                              <img src="/game/trang-trai-hang-soc/sprites/ui_icon_watering_can.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                              Tưới −30%
                            </button>
                          `}
                    ${!he&&(Ae>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            Sương Mai ×${Ae}
                          </button>`:""}
                  </div>
                </div>
              `})():"",C=g.workshopGroupId&&!r?(()=>{const T=e.sim.getWorkshopRecipesForBuilding(g),E=a.workshopQueue??[],_=a.readyFarmGoods??[],F=e.sim.getEffectiveWorkshopQueueCapacity(a),G=e.sim.getNextWorkshopExtraSlotCost(a),K=e.sim.getWorkshopMastery(g.workshopGroupId),X=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid):null,se=e.sim.getActiveSeasonFarmSynergy(),ie=e.sim.getSeasonWorkshopSpeedMult(g.workshopGroupId),pe=K.nextTarget?Math.min(100,Math.round(K.completedCount/K.nextTarget*100)):100,ve=Math.max(0,Math.floor(e.sim.state.morningDewPhials??0)),$e=!e.sim.isVisitingNeighbor&&(ve>0||!!e.sim.state.sandboxMode),Le=`
                <div class="hs-stat-pills" style="margin-top:5px;">
                  ${X?`<span class="hs-stat-pill hs-apiary-pill ${X.reductionPct>0?"is-active":""}" title="${p(X.summaryVi)}">🍯 Thụ Phấn −${X.reductionPct}% (${X.countedSources}/${X.maxCountedSources})</span>`:""}
                  <span class="hs-stat-pill hs-season-synergy-pill ${ie<1?"is-active":""}" title="Lợi Thế Mùa (${p(se.nameVi)}): ${p(se.workshopBonusSummaryVi??se.cropBonusSummaryVi)}">${p(se.shortBadgeVi)}</span>
                </div>
              `,he=`
                <div class="quest-card-mini" style="margin-bottom:8px;padding:7px 9px;font-size:12px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>Thông Thạo Xưởng: <span class="hs-insp-stars-inline">${K.starsLabel}</span></strong>
                    <span style="font-weight:700;opacity:0.86;">${K.nextTarget?`${K.completedCount}/${K.nextTarget} mẻ`:`${K.completedCount} mẻ · Tối đa`}</span>
                  </div>
                  <div class="quest-bar" style="height:6px;margin:5px 0 4px;">
                    <div class="quest-bar-fill" style="width:${pe}%"></div>
                  </div>
                  <div style="font-size:11px;opacity:0.84;">${p(K.perkSummaryVi)}</div>
                  ${Le}
                </div>
              `,me=_.length>0?`
                    <div class="ws-ready-shelf">
                      <div class="ws-ready-icons">
                        ${_.slice(0,5).map(ge=>{const we=Ve[ge];return`<img src="/game/trang-trai-hang-soc/sprites/${we.iconKey}.webp" alt="${p(we.name)}" title="${p(we.name)}" class="ws-ready-good-img" />`}).join("")}
                        ${_.length>5?`<span class="hs-glance-chip" style="font-size:11px;padding:1px 6px;">+${_.length-5}</span>`:""}
                      </div>
                      <button id="btnInspCollectGoods" type="button" class="owl-green-send-btn ws-collect-btn">
                        🧺 Thu (${_.length})
                      </button>
                    </div>
                  `:"",Ae=T.map(ge=>{const we=Ve[ge.goodId],W=ge.name??we.name,Y=ge.name&&ge.name!==we.name?`title="Ra lò thành phẩm: ${p(we.name)}"`:"",oe=!e.sim.state.sandboxMode&&e.sim.state.level<ge.unlockLevel,re=!oe&&(e.sim.state.sandboxMode||ge.inputs.every(Se=>e.sim.getFarmItemCount(Se.itemId)>=Se.qty)),fe=ge.inputs.map(Se=>{const Je=ce(Se.itemId),kt=e.sim.getFarmItemCount(Se.itemId);return`<span class="ws-ing-chip ${e.sim.state.sandboxMode||kt>=Se.qty?"ok":"lack"}">${p(Je.name)} ${e.sim.state.sandboxMode?"∞":kt}/${Se.qty}</span>`}).join(" "),ee=ge.chainTier===3?'<span class="ws-chain-badge is-tier3" title="Công thức Chuỗi Nghệ Nhân Bậc 3: +40% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 3 (+40%)</span>':ge.chainTier===2?'<span class="ws-chain-badge is-tier2" title="Công thức Chuỗi Nghệ Nhân Bậc 2: +25% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 2 (+25%)</span>':"";return`
                    <button
                      type="button"
                      class="ws-recipe-card ${re?"craftable":""} ${oe?"locked":""} ${ge.chainTier?"is-chain-recipe":""}"
                      data-ws-enqueue="${ge.id}"
                      ${Y}
                      ${oe?"disabled":""}
                    >
                      ${ee}
                      <div class="ws-recipe-name">${p(W)}</div>
                      <div class="ws-recipe-art-wrap">
                        <img src="/game/trang-trai-hang-soc/sprites/${we.iconKey}.webp" alt="${p(W)}" class="ws-recipe-img" />
                        ${re?'<span class="ws-check-dot">✓</span>':""}
                      </div>
                      <div class="ws-recipe-ings">
                        ${oe?`🔒 Lv.${ge.unlockLevel}`:fe}
                      </div>
                      <div class="ws-recipe-time">⏱️ ${de(e.sim.getWorkshopRecipeDurationSec(a.uid,ge.id,o))}</div>
                    </button>
                  `}).join(""),xe=E[0],Ge=xe?Math.max(0,Math.ceil((xe.endsAt-o)/1e3)):0,Ce=xe?Ve[xe.goodId]:null,Ye=Array.from({length:Math.max(1,F-1)},(ge,we)=>{const W=we+1,Y=E[W];if(Y){const oe=Ve[Y.goodId];return`
                    <div class="ws-slot-card filled has-cancel" title="Đang chờ khay #${W+1}: ${p(oe.name)}">
                      <img src="/game/trang-trai-hang-soc/sprites/${oe.iconKey}.webp" alt="${p(oe.name)}" class="ws-slot-img" />
                      ${e.sim.isVisitingNeighbor?'<span class="ws-check-dot">✓</span>':`<button type="button" class="ws-slot-cancel-btn" data-ws-cancel-slot="${W}" title="Huỷ khay chờ #${W+1} — hoàn 100% nguyên liệu vào Kho Đỏ" aria-label="Huỷ khay chờ ${W+1} (hoàn 100%)">✕ Huỷ</button>`}
                      <div class="ws-slot-bar"></div>
                    </div>
                  `}return we===E.length-(xe?1:0)?`
                    <div class="ws-slot-plus" title="Thêm vào khay">
                      <span>+</span>
                    </div>
                  `:`
                  <div class="ws-slot-card empty" title="Trống">
                    <span style="font-size:11px;font-weight:700;opacity:0.65;">Trống</span>
                  </div>
                `}).join(""),Ze=G!==null&&!e.sim.isVisitingNeighbor?`
                    <button
                      id="btnInspExpandWsSlot"
                      type="button"
                      class="ws-slot-card empty"
                      title="Mở thêm +1 khay hàng đợi vĩnh viễn (${G.toLocaleString("vi-VN")} Sickle)"
                      style="cursor:pointer;border-style:dashed;padding:4px 6px;"
                    >
                      <span style="font-size:11px;font-weight:800;line-height:1.2;">+1 Khay<br/>🪙${e.sim.state.sandboxMode?0:G.toLocaleString("vi-VN")}</span>
                    </button>
                  `:"";return`
                <div class="ws-inspector-board">
                  ${he}
                  ${me}
                  <div class="ws-recipe-grid">${Ae}</div>
                  <div class="ws-oven-strip">
                    <div class="ws-oven-hearth ${xe?"baking":""}">
                      <div class="ws-oven-arch">
                        ${Ce?`<img src="/game/trang-trai-hang-soc/sprites/${Ce.iconKey}.webp" alt="${p(Ce.name)}" class="ws-oven-good-img" />`:'<span style="font-size:18px;">🪵</span>'}
                      </div>
                      <div class="ws-oven-caption">
                        ${xe?`<strong data-insp-live="ws-timer">${ne(Ge)}</strong>`:'<strong data-insp-live="ws-timer">Trống</strong>'}
                      </div>
                      ${xe?_.length>=Mt?`<div class="ws-hearth-actions">
                                <span class="hs-glance-chip" title="Thu hoạch bớt thành phẩm trên khay trước khi ra lò mẻ tiếp theo">🥧 Khay đầy ${Mt}/${Mt}</span>
                              </div>`:Ge>0?`<div class="ws-hearth-actions">
                                  <button id="btnInspSpeedSlot" type="button" class="ws-speed-pill" title="Dùng 1 Cát">⚡ 1⏳</button>
                                  ${$e?'<button type="button" class="ws-dew-pill" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút mẻ đang chế biến">🧪 Sương Mai (−15p)</button>':""}
                                </div>`:"":""}
                    </div>
                    <div class="ws-queue-slots">${Ye}${Ze}</div>
                  </div>
                </div>
              `})():"",q=g.isAnimalPasturePlot&&!r?(()=>{if(!a.pastureAnimalId)return`
                  <div class="ws-inspector-board">
                    <div class="ws-board-title">
                      <span>Chọn thú</span>
                    </div>
                    <div class="seed-picker-grid">${Object.values(De).map(me=>{const Ae=!e.sim.state.sandboxMode&&e.sim.state.level<me.unlockLevel;return`
                      <button
                        type="button"
                        class="seed-card ${Ae?"locked":""}"
                        data-stock-animal="${me.id}"
                        ${Ae?"disabled":""}
                      >
                        <span class="seed-card-seed-badge ${Ae?"is-locked":"has-seed"}">
                          ${Ae?`Cấp ${me.unlockLevel}`:`🪙${me.cost.toLocaleString("vi-VN")}`}
                        </span>
                        <img src="/game/trang-trai-hang-soc/sprites/${me.spritePair[0]}.webp" alt="${p(me.name)}" class="seed-card-img pasture-card-img" />
                        <span class="seed-card-name">${p(me.name)}</span>
                        <span class="seed-card-meta">${de(me.cycleSec)} · +🪙${me.sellValue}</span>
                      </button>
                    `}).join("")}</div>
                  </div>
                `;const T=De[a.pastureAnimalId],E=a.pastureReadyAt??o,_=a.pastureStockedAt??E-T.cycleSec*1e3,F=Math.max(0,Math.ceil((E-o)/1e3)),G=F<=0,K=G?100:Math.max(6,Math.min(98,Math.round((o-_)/Math.max(1e3,E-_)*100))),X=T.goodId?ce(T.goodId):null,se=e.sim.getAvailableGourmetFeedCrop(),ie=se?ye[se]:null,pe=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),ve=a.pastureGourmetBoost?2:1,$e=Math.round(T.sellValue*(a.pastureGourmetBoost?1.5:1)),Le=a.pastureGourmetBoost?2:1;return`
                <div class="ws-inspector-board">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                    <img src="/game/trang-trai-hang-soc/sprites/${T.spritePair[0]}.webp" alt="${p(T.name)}" style="width:46px;height:46px;object-fit:contain;" />
                    <div style="flex:1;">
                      <div class="hs-insp-title">${p(T.name)}</div>
                      <div style="font-size:12px;font-weight:700;opacity:0.86;" data-insp-live="pasture-timer">
                        ${G?`🧺 +${$e} Sickle${X?` +${T.yieldQty*ve} ${p(X.name)}`:""} +${Le} 🌿`:`⏱️ ${ne(F)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`}
                      </div>
                      <div class="hs-stat-pills">
                        <span class="hs-stat-pill" title="Thu hoạch nhận thêm Phân Ủ Thảo Dược">🌿 +${Le} (Kho: ×${e.sim.state.sandboxMode?"∞":pe})</span>
                      </div>
                    </div>
                  </div>
                  <div class="quest-bar" style="height:8px;margin-bottom:8px;">
                    <div class="quest-bar-fill" data-insp-live="pasture-bar" style="width:${K}%"></div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${G?`
                          <button id="btnInspHarvestPasture" type="button" class="owl-green-send-btn" style="flex:1;padding:8px 12px;font-size:13px;">
                            🧺 Thu (+${$e} Sickle · +${Le}🌿)
                          </button>
                        `:`
                          ${a.pastureFedBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho thú ăn cỏ thường">🌾 Đã cho ăn</span>':`
                                <button id="btnInspFeedPasture" type="button" class="brass-btn gold-cta" style="flex:1;" title="Cho thú ăn cỏ giúp rút ngắn 35% thời gian chờ">
                                  🌾 Cho ăn (-35%)
                                </button>
                              `}
                          ${a.pastureGourmetBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho ăn khẩu phần thượng hạng: nhân đôi sản vật và nhận 2 Phân Ủ">🌿 Đã ăn (×2 · +2🌿)</span>':`<button id="btnInspFeedPastureGourmet" type="button" class="brass-btn ${ie||e.sim.state.sandboxMode?"gold-cta":""}" style="flex:1;" title="Cho ăn ${e.sim.state.sandboxMode?0:Ti} nông sản để nhân đôi sản vật và nhận 2 Phân Ủ">${ie?ie.emoji:"🌽"} Thượng hạng (×2 · +2🌿)</button>`}
                        `}
                    <button id="btnInspClearPasture" type="button" class="brass-btn" title="Đổi thú">
                      🔄 Đổi
                    </button>
                    ${!G&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            🧪 -15p (×${e.sim.state.morningDewPhials??0})
                          </button>`:""}
                  </div>
                </div>
              `})():"",$=`${g.isFarmlandPlot?"Ruộng":g.isAnimalPasturePlot?"Đồng cỏ":g.connectableGroup==="flower_garden"?"Vườn hoa":g.workshopGroupId?"Xưởng":`${a.visitorsServed} lượt`}${L?` · ${I}/${ja}`:""}`;t.classList.remove("hidden"),t.classList.toggle("inspector-wide-ws",!!((g.workshopGroupId||g.isFarmlandPlot||g.isAnimalPasturePlot)&&!r)),e.syncHudFocusVisibility();const V=ya(g),z=s?t.scrollTop:0;t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-head-main">
            ${V?`<img src="${V}" alt="${p(g.name)}" class="inspector-thumb" />`:""}
            <div class="hs-insp-head-copy">
              <div class="hs-insp-title">${p(g.name)}</div>
              <div class="hs-insp-meta"><span class="hs-insp-stars-inline">${"★".repeat(a.stars)}${"☆".repeat(5-a.stars)}</span> · ${$}${l?"":' · <span class="hs-insp-warn">Chưa nối đường</span>'}${y>1?` · +${Math.round((y-1)*100)}%`:""}</div>
            </div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        ${P}
        ${q}
        ${C}
        ${g.id==="burrow_apple_orchard"&&!r?a.needsTreeRevival?`<div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                  <div style="font-weight:700;margin-bottom:6px;">🍎 Cây táo cần hồi sinh sau 3 vụ (bón 1 🌿 Phân Ủ hoặc nhờ bạn bè chăm giúp)</div>
                  <button id="btnInspReviveTree" type="button" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">🌿 Hồi sinh Vườn Táo (+2 🍎)</button>
                </div>`:`<div class="hs-insp-drop-meta">🍎 Mùa trái cây lâu năm: còn <strong>${Math.max(0,3-(a.orchardHarvestsUsed??0))}/3</strong> vụ trước khi cần hồi sinh</div>`:""}

        ${g.producesIngredient&&!r?`<div class="hs-insp-drop-meta">Rơi: <strong>${os[g.producesIngredient].name}</strong></div>`:""}

        ${r?(()=>{const T=Math.max(0,a.buildReducedSec??0),E=Math.max(1e3,g.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+T*1e3),_=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/E)*100))),F=e.sim.getBuildingMinFloorSec(a),G=Math.max(0,c-F),K=G<=0&&e.sim.getActiveConstructions(o).some(ie=>ie.uid!==a.uid&&Math.ceil((ie.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(ie)),X=G>0||K,se=g.isCreatureHabitat?"Tiến độ ấp trứng":"Tiến độ xây dựng";return`
                  <div class="hs-insp-build-wrap">
                    <div class="hs-insp-build-head">
                      <span>${g.isCreatureHabitat?"Đang ấp":"Đang xây"} · <strong data-insp-live="build-timer">${ne(c)}${T>0?` (−${de(T)})`:""}</strong></span>
                      <span data-insp-live="build-pct">${_}%</span>
                    </div>
                    <progress class="ts-build-progress" data-insp-live="build-bar" max="100" value="${_}" aria-label="${se}"></progress>
                    <div class="hs-insp-actions-row">
                      <button id="btnInspPlayMinigameSpeed" type="button" class="brass-btn gold-cta hs-insp-speed-btn" ${X?"":"disabled"} title="Thắng 1 màn trừ 30–75p giờ xây">Khảo thí −30p</button>
                      <button id="btnInspQuizSpeed" type="button" class="brass-btn hs-insp-speed-btn" ${X?"":"disabled"} title="Đố ngoại ngữ trừ 10–25p giờ xây">Thần chú −10p</button>
                      ${G>0&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">−15p ×${e.sim.state.morningDewPhials??0}</button>`:""}
                      ${e.sim.state.sandboxMode?'<button id="btnFinishNowSand" type="button" class="brass-btn" title="Hoàn tất ngay">Xong</button>':G>0&&(e.sim.state.timeSand??0)>0?`<button id="btnUseOneSand" type="button" class="brass-btn" title="Dùng 1 Cát Xoay Thời Gian rút ngắn 15 phút">⏳ −15p (×${e.sim.state.timeSand})</button>`:""}
                    </div>
                  </div>
                `})():a.awaitingUnveil?`
                <div class="hs-insp-actions-row">
                  <button id="btnInspUnveilBuilding" type="button" class="brass-btn gold-cta" style="flex:1;">Cắt băng khánh thành</button>
                </div>
              `:g.baseIncome>0?(()=>{const T=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,E=js(a,g),_=g.isAnimalPasturePlot&&a.pastureAnimalId?De[a.pastureAnimalId]:null,F=Math.max(1,E*T),G=Math.max(0,(o-(a.lastTickAt||o))/1e3),K=Math.max(1,Math.ceil(F-G%F));return`
                    <div class="hs-insp-prod-row">
                      <div class="hs-insp-prod-copy">
                        <strong id="lblBuildingProdVal">+${_?.sellValue??b.galleons}🪙 +${_?.xp??b.xp}⭐</strong> / ${de(_?.cycleSec??E)}${g.cycleSec>0&&!g.isFarmlandPlot&&!g.isAnimalPasturePlot?` · <span data-insp-live="prod-cycle">${ne(K)}</span>`:""} · Kho: <strong>${a.storedSickle}🪙</strong>
                      </div>
                      ${a.storedSickle>0?`<button id="btnCollectSingle" type="button" class="brass-btn gold-cta">Thu +${a.storedSickle} Sickle</button>`:""}
                    </div>
                  `})():""}

        ${L&&!r&&!g.isFlooPortal&&a.isBrokenDown?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:4px;">
                  <span>Độ bền</span>
                  <span style="color:${a.isBrokenDown?"#dc2626":a.durability<50?"#b45309":"#15803d"};">${Math.round(a.durability)}%</span>
                </div>
                <progress max="100" value="${Math.round(a.durability)}" aria-label="Độ bền"></progress>
                ${a.isBrokenDown||a.durability<98?`<button id="btnRepairRide" type="button" class="brass-btn ${a.isBrokenDown?"gold-cta":""}" style="width:100%;margin-top:6px;">Sửa (0 Sickle)</button>`:""}
              </div>
            `:""}

        

        ${g.isCustomCoasterStation&&a.coasterStats&&!r?`
              <div class="hs-insp-prod-row">
                <span class="hs-insp-prod-copy">Ray ${a.coasterStats.lengthMeters}m · Hứng khởi ${a.coasterStats.excitement}/10</span>
                <button id="btnAutoLoopCoaster" type="button" class="brass-btn gold-cta">Tự lắp ray</button>
              </div>
            `:""}

        ${H?`
              <button id="btnEnterRideCam" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Ride Cam</button>
            `:""}

        ${(g.isWorkshopBrewery||g.producesIngredient||g.isFireworksLauncher)&&!r?`
              <div class="hs-insp-actions-row" style="margin-bottom:6px;">
                <button id="btnInspOpenWorkshop" type="button" class="brass-btn gold-cta" style="flex:1;">Xưởng</button>
                ${g.isFireworksLauncher?'<button id="btnInspFireworks" type="button" class="brass-btn" style="flex:1;">Pháo hoa</button>':""}
              </div>
            `:""}

        ${g.isCreatureHabitat&&!r?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong>${p(a.creatureNickname||g.creatureName||g.name)}</strong>
                  <span class="morph-pill ${a.creatureMorph==="radiant"?"radiant":a.creatureMorph==="mystic"?"mystic":""}">
                    ${xi[a.creatureMorph??"normal"].badge}
                  </span>
                </div>
                <div>Lv.${a.creatureBondLevel??1}/${ki} · ${v[a.creatureStage??"baby"]} · Môi trường ${R?.score??50}% · No ${Math.round(a.creatureHunger??90)}%</div>
                <div class="hs-insp-actions-row" style="margin-top:6px;">
                  <button id="btnFeedBeast" type="button" class="brass-btn" style="flex:1;">Cho ăn</button>
                  <button id="btnInspOpenSuitcase" type="button" class="brass-btn gold-cta" style="flex:1;">Vali</button>
                </div>
              </div>
            `:""}

        ${g.isBackstage&&N&&!r?`
              <div class="hs-insp-drop-meta" style="color:${N.isShielded?"#15803d":"#dc2626"};">
                Che chắn: ${N.shieldCount}/${N.needed} ${N.isShielded?"✓ (+25% Sickle)":""}
              </div>
            `:""}

        ${g.id==="burrow_honeydukes_canon"&&!r?`
              <button id="btnInspOpenHoneydukesMatch3" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Vào Bùa Gặt Honeydukes</button>
            `:""}

        ${(g.id==="burrow_owl_post"||g.id==="eeylops_owl_emporium")&&!r?'<button id="btnInspOpenOwlOrders" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Bảng Đơn Hàng Cú</button>':""}
        ${g.id==="burrow_feast_marquee"&&!r?'<button id="btnInspOpenFeastMarquee" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Đại Tiệc Mùa Gặt</button>':""}
        ${g.id==="floo_fireplace_gate"&&!r?'<button id="btnInspOpenNeighbors" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Sổ Hàng Xóm &amp; Cổng Floo</button>':""}
        ${g.id==="hp_shipping_bin_stall"&&!r?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenGardenScale" type="button" class="brass-btn gold-cta" style="flex:1;">✨ Quầy Cân &amp; Sạp 5p</button>
                <button id="btnInspOpenMineForge" type="button" class="brass-btn" style="flex:1;">📦 Thùng Xuất Hàng</button>
              </div>`:""}
        ${g.id==="hp_mineral_mine_entrance"&&!r?'<button id="btnInspOpenMineForge" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">⛏ Vào Hầm Mỏ 2 Tầng &amp; Lò Rèn 6 Bậc</button>':""}
        ${g.id==="hp_lotus_koi_pavilion"&&!r?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenLotusFishing" type="button" class="brass-btn gold-cta" style="flex:1;">🐟 Câu Cá Hồ Sen Ngọc</button>
                <button id="btnInspOpenMineForge" type="button" class="brass-btn" style="flex:1;">🪷 Hồ Tiên Sen Ngọc</button>
              </div>`:""}
        ${g.id==="hp_seaside_harbor_pier"&&!r?'<button id="btnInspOpenSeaFishing" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">⚓ Câu Cá Biển Cornish &amp; Lồng Tôm Hùm</button>':""}
        ${g.id==="hp_cornish_lighthouse"&&!r?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenSeaFishing" type="button" class="brass-btn gold-cta" style="flex:1;">🌊 Câu Biển Cornish</button>
                <button id="btnInspOpenGardenScale" type="button" class="brass-btn" style="flex:1;">☄️ Quầy Đột Biến</button>
              </div>`:""}
        ${r?"":`<div class="hs-insp-actions-row">
                ${a.stars<5?`<button id="btnUpgStar" type="button" class="brass-btn hs-insp-upg-btn">${g.workshopGroupId?`Nâng ${a.stars+1}★ (+1 khay, −8% giờ lò)`:`Nâng ${a.stars+1}★`} · 🌟${Ci(a.stars)} + 🪙${S.toLocaleString("vi-VN")}</button>`:'<span class="hs-insp-max-stars">5★ Tối đa</span>'}
              </div>`}
        ${!a.isIndestructible&&!e.sim.isVisitingNeighbor?`<div class="inspector-build-actions ${!r&&e.sim.canStashBuilding(a.uid)?"has-stash":""}" role="group" aria-label="Thao tác công trình">
                <button id="btnMoveThis" type="button" class="brass-btn hs-insp-move-btn" title="Dời công trình miễn phí (0 Sickle)">Dời</button>
                <button id="btnRotateThis" type="button" class="brass-btn" title="Xoay hướng công trình 90°">Xoay</button>
                ${!r&&e.sim.canStashBuilding(a.uid)?'<button id="btnStashThis" type="button" class="brass-btn hs-insp-stash-btn" title="Cất vào Kho Trang Trí (đặt lại miễn phí 0 Sickle)">Cất</button>':""}
                <button id="btnDeleteThis" type="button" class="brass-btn inspector-delete-btn" title="Xóa công trình">Xóa</button>
              </div>`:""}
      `,z>0&&(t.scrollTop=z);const j=t.querySelector("#inpBuildingPrice");j&&(e.wireRangeProgressFallback(j),j.addEventListener("input",()=>{const T=Number(j.value);e.sim.setBuildingCustomPrice(a.uid,T);const E=e.sim.getEffectivePrice(a,g),_=t.querySelector("#lblBuildingPriceVal");_&&(_.textContent=`${E} Sickle`);const F=e.sim.getPriceValueVerdict(a,g),G=t.querySelector("#lblPriceVerdict");G&&(G.textContent=F.label,G.style.color=F.color);const K=e.sim.getBuildingProductionPerCycle(a,g),X=t.querySelector("#lblBuildingProdVal");X&&(X.textContent=`+${K.galleons} 🪙 & +${K.xp} ⭐`)})),t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ae(e)}),t.querySelector("#btnInspUnveilBuilding")?.addEventListener("click",()=>{e.sim.unveilBuilding(a.uid),e.inspectSelection=null,e.refreshAll()}),t.querySelector("#btnInspPlayMinigameSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openTrialMinigame()}),t.querySelector("#btnInspQuizSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat")}),t.querySelector("#btnFinishNowSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!0),ae(e)}),t.querySelector("#btnUseOneSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!1),ae(e),e.refreshHeader()}),t.querySelectorAll("[data-use-morning-dew]").forEach(T=>{T.addEventListener("click",()=>{const E=e.sim.useMorningDewPhial(a.uid);e.showToast(E.msg,E.ok?"🧪":"⏳"),ae(e),e.refreshHeader()})}),t.querySelector("#btnCollectSingle")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),ae(e)}),t.querySelector("#btnInspOpenSeedQuiz")?.addEventListener("click",()=>{const T=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat",T)}),t.querySelector("#btnInspReplantLast")?.addEventListener("click",()=>{const T=e.sim.replantPlotLastCrop(a.uid);if(T.needSeedAcquire&&T.cropId){const E=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(T.cropId,E);return}e.showToast(T.msg,T.ok?"🌱":"🪙"),T.ok?(e.inspectSelection=null,e.refreshAll()):ae(e)}),t.querySelector("#btnInspReviveTree")?.addEventListener("click",()=>{const T=e.sim.reviveFruitTree(a.uid);e.showToast(T.msg,T.ok?"🍎":"🌿"),ae(e),e.refreshHeader()}),t.querySelectorAll("[data-plant-crop]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.plantCrop,_=e.sim.plantCropOnPlot(a.uid,E);if(_.needSeedAcquire){const F=a.uid;e.activeSeedCropId=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(E,F);return}if(e.showToast(_.msg,_.ok?"🌱":"🪙"),_.ok){const F=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(E)>0;e.activeSeedCropId=F?E:null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}ae(e),e.renderSeedTray(),e.refreshFloatingBanner()})}),t.querySelectorAll("[data-insp-buy-seed]").forEach(T=>{T.addEventListener("click",E=>{E.stopPropagation();const _=T.dataset.inspBuySeed,F=e.sim.buyCropSeedWithGold(_,1);e.showToast(F.msg,F.ok?"🌱":"🪙"),F.ok&&(e.activeSeedCropId=_,ae(e),e.renderSeedTray(),e.refreshHeader(),e.refreshFloatingBanner())})}),t.querySelectorAll("[data-insp-seed-filter]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.inspSeedFilter;(E==="all"||E==="flowers"||E==="crops")&&(e.seedFilterMode=E,ae(e))})}),t.querySelectorAll("[data-stock-animal]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.stockAnimal,_=e.sim.stockAnimalOnPasture(a.uid,E);if(e.showToast(_.msg,_.ok?De[E]?.emoji??"🐾":"🪙"),_.ok){e.activePastureAnimalId=null,e.pastureTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}ae(e)})}),t.querySelector("#btnInspFeedPasture")?.addEventListener("click",()=>{const T=e.sim.feedAnimalPasture(a.uid);e.showToast(T.msg,T.ok?"🌾":"⏳"),ae(e)}),t.querySelector("#btnInspFeedPastureGourmet")?.addEventListener("click",()=>{const T=e.sim.feedAnimalPastureGourmet(a.uid);e.showToast(T.msg,T.ok?"🌽":"🧺"),ae(e),e.refreshHeader()}),t.querySelectorAll("[data-insp-upgrade-soil]").forEach(T=>{T.addEventListener("click",()=>{const E=e.sim.upgradePlotSoilTier(a.uid);e.showToast(E.msg,E.ok?"🌱":"🪙"),ae(e),e.refreshHeader()})}),t.querySelectorAll("[data-insp-compost-plot]").forEach(T=>{T.addEventListener("click",()=>{const E=e.sim.fertilizeCropPlotWithCompost(a.uid);e.showToast(E.msg,E.ok?"🌿":"🧺"),ae(e),e.refreshHeader()})}),t.querySelector("#btnInspHarvestPasture")?.addEventListener("click",()=>{const T=e.sim.harvestAnimalPasture(a.uid);e.showToast(T.msg,T.ok?"🧺":"⏳"),ae(e)}),t.querySelector("#btnInspClearPasture")?.addEventListener("click",()=>{const T=e.sim.clearAnimalFromPasture(a.uid);e.showToast(T.msg,T.ok?"🐾":"⚠️"),ae(e)}),t.querySelector("#btnInspWaterCrop")?.addEventListener("click",()=>{const T=e.sim.waterCropPlot(a.uid);e.showToast(T.msg,T.ok?"💧":"⏳"),ae(e)}),t.querySelector("#btnInspHarvestCrop")?.addEventListener("click",()=>{const T=e.sim.harvestCropPlot(a.uid);e.showToast(T.msg,T.ok?"🌾":"🏡"),ae(e)}),t.querySelector("#btnInspCollectGoods")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),ae(e)}),t.querySelectorAll("[data-ws-enqueue]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.wsEnqueue,_=e.sim.enqueueWorkshopRecipe(a.uid,E);e.showToast(_.msg,_.ok?"🔥":"🧺"),ae(e)})}),t.querySelector("#btnInspSpeedSlot")?.addEventListener("click",()=>{e.sim.speedUpWorkshopSlot(a.uid),ae(e)}),t.querySelectorAll("[data-ws-cancel-slot]").forEach(T=>{T.addEventListener("click",E=>{E.stopPropagation();const _=Number(T.dataset.wsCancelSlot);if(!Number.isInteger(_)||_<1)return;const F=e.sim.cancelWorkshopQueueSlot(a.uid,_);F.ok||e.showToast(F.msg,"⚠️"),ae(e),e.refreshHeader()})}),t.querySelector("#btnInspExpandWsSlot")?.addEventListener("click",()=>{const T=e.sim.expandWorkshopQueueSlot(a.uid);T.ok||e.showToast(T.msg,"🪙"),ae(e),e.refreshHeader()}),t.querySelector("#btnRepairRide")?.addEventListener("click",()=>{e.sim.repairBuilding(a.uid),ae(e)}),t.querySelector("#btnAutoLoopCoaster")?.addEventListener("click",()=>{e.sim.autoBuildCoasterForStation(a.uid),ae(e)}),t.querySelector("#btnEnterRideCam")?.addEventListener("click",()=>{e.rideCamUid=a.uid,e.inspectSelection=null,ae(e),e.refreshFloatingBanner(),e.showToast(`🎥 Đang ngồi thử trên "${g.name}"! Nhấn Esc hoặc nút Rời Tàu để thoát.`,"🎢")}),t.querySelector("#btnInspOpenWorkshop")?.addEventListener("click",()=>{e.openWorkshopDialog("brew")}),t.querySelector("#btnInspFireworks")?.addEventListener("click",()=>{e.sim.launchFireworksShow(10),e.showToast("🎆 Rồng Lửa bay vút lên bầu trời đêm!","🎆")}),t.querySelector("#btnFeedBeast")?.addEventListener("click",()=>{e.sim.feedCreature(a.uid),ae(e)}),t.querySelector("#btnInspOpenSuitcase")?.addEventListener("click",()=>{e.openSuitcaseDialog("care",a.uid)}),t.querySelector("#btnInspOpenHoneydukesMatch3")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openMatch3Dialog()}),t.querySelector("#btnInspOpenOwlOrders")?.addEventListener("click",()=>{e.inspectSelection=null,e.activeQuestTab="orders",e.refreshAll(),e.renderQuestDialog(),e.root.querySelector("#questDialog")?.showModal()}),t.querySelector("#btnInspOpenFeastMarquee")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openHarvestFeastDialog()}),t.querySelector("#btnInspOpenNeighbors")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openNeighborDialog("friends")}),t.querySelector("#btnInspTogglePlotLock")?.addEventListener("click",()=>{const T=Wa(e.sim,a.uid);e.showToast(T.msg,T.locked?"🔒":"🔓"),ae(e)}),t.querySelector("#btnInspOpenGardenScale")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("garden")}),t.querySelector("#btnInspOpenMineForge")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("mine")}),t.querySelector("#btnInspOpenLotusFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("lotus_lake")}),t.querySelector("#btnInspOpenSeaFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("cornish_sea")}),t.querySelector("#btnUpgStar")?.addEventListener("click",()=>{const T=e.sim.upgradeBuildingStar(a.uid);e.showToast(T.msg,T.ok?"🌟":"🪙"),ae(e)}),t.querySelector("#btnMoveThis")?.addEventListener("click",()=>{le(e),e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!1,e.movingBuildingUid=a.uid,e.rotation=a.rotation,e.inspectSelection=null,e.collapseBuildDock(),e.onStartMoveBuilding?.(a.uid),e.refreshAll(),e.showToast(`✋ Đang nhấc "${g.name}" — chạm ô đất mới trên bản đồ để đặt xuống!`,"✋")}),t.querySelector("#btnStashThis")?.addEventListener("click",()=>{const T=e.sim.stashBuilding(a.uid);T.ok&&(e.inspectSelection=null,e.refreshAll()),e.showToast(T.msg,T.ok?"📦":"⚠️")}),t.querySelector("#btnRotateThis")?.addEventListener("click",()=>{const T=e.sim.rotatePlacedBuilding(a.uid);if(!T.ok){e.showToast(T.reason??"Không thể xoay công trình tại vị trí này!","⚠️");return}e.rotation=T.newRotation??a.rotation,ae(e),e.refreshHeader(),e.refreshDock(),e.showToast(`🔄 Đã xoay "${g.name}" (${(T.newRotation??0)*90}°)`,"🔄")}),t.querySelector("#btnDeleteThis")?.addEventListener("click",()=>{const T=e.sim.getRemovalLossText(a.gx,a.gy);T?e.askConfirm(T).then(E=>{E&&Q()}):Q()});const Q=()=>{e.sim.beginBuildStroke();let T=!1;try{T=e.sim.removeAtTile(a.gx,a.gy)}finally{e.sim.commitBuildStroke()}T&&(e.inspectSelection=null,e.refreshAll(),e.showToast(`🧹 Đã xóa "${g.name}" (có thể bấm ↶ Hoàn tác trong Xây Dựng nếu nhầm).`,"🧹"))};return}if(e.inspectSelection.kind==="staff"){delete t.dataset.inspSig;const i=e.inspectSelection.id,a=e.sim.staff.find(r=>r.id===i);if(!a){e.inspectSelection=null,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const g=e.sim.state.staffPatrolZones?.[a.id]??a.patrolZoneId??"all",o=new Set(e.sim.state.unlockedZones);t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-title">${p(a.name)}</div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        <div class="hs-insp-drop-meta">"${p(a.actionText)}"</div>

        <div class="hs-insp-actions-row">
          <select id="selInspPatrolZone" aria-label="Khu vực tuần tra" style="flex:1;min-height:40px;padding:6px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:#3a2615;font-weight:700;">
            <option value="all" ${g==="all"?"selected":""}>Toàn bộ</option>
            ${Ke.filter(r=>e.sim.state.sandboxMode||o.has(r.id)).map(r=>`<option value="${r.id}" ${g===r.id?"selected":""}>${r.name}</option>`).join("")}
          </select>
          <button id="btnPickInspStaff" type="button" class="brass-btn gold-cta">Gắp</button>
        </div>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ae(e)}),t.querySelector("#selInspPatrolZone")?.addEventListener("change",r=>{const c=r.currentTarget.value;e.sim.setStaffPatrolZone(a.id,c),e.showToast(`Đã phân công ${a.name}.`,"📍")}),t.querySelector("#btnPickInspStaff")?.addEventListener("click",()=>{le(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:a.id,label:a.name},e.inspectSelection=null,e.refreshAll()});return}if(e.inspectSelection.kind==="zone"){delete t.dataset.inspSig;const i=ua(e.inspectSelection.zoneId),a=$s(i),g=i.unlockCost>0?` · ${i.unlockCost.toLocaleString("vi-VN")} Sickle`:"",o=e.sim.state.level>=i.unlockLevel||e.sim.state.sandboxMode;t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div>
            <div class="hs-insp-title">${p(i.name)}</div>
            <div class="hs-insp-meta">Cấp ${i.unlockLevel} · 🌟 ${a}${g}</div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>
        <button id="btnConfirmUnlockZone" type="button" class="brass-btn ${o?"gold-cta":""}" style="width:100%;">Mở khu vực · 🌟 ${a}${g}</button>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ae(e)}),t.querySelector("#btnConfirmUnlockZone")?.addEventListener("click",()=>{const r=e.sim.unlockZone(i.id);e.showToast(r.msg,r.ok?"✨":"🔒"),r.ok&&(e.inspectSelection=null,e.refreshAll())})}}const mt=300,Ji=[1,2,3,4,5,6,7];function Ts(e,t=Date.now()){const n=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),i=!!e.sim.state.sandboxMode;let a=0;for(const r of n.baskets)!r.fulfilled&&(i||e.sim.getFarmItemCount(r.itemId)>=r.qty)&&(a+=1);for(const r of ia)!n.claimedRibbonTiers.includes(r.tier)&&(i||n.dailyRibbons>=r.ribbonsRequired)&&(a+=1);for(const r of oa)!n.claimedStampMilestones.includes(r.dayTarget)&&(i||n.calendarStamps>=r.dayTarget)&&(a+=1);const g=la(s,i);let o=0;for(const r of s.slots)!!!(r.trashedUntilAt&&r.trashedUntilAt>t)&&(i||r.progress>=r.target)&&(o+=1);return a+=i?o:Math.min(o,g.dailyRemaining),a}function eo(e,t=Date.now()){const n=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),i=!!e.sim.state.sandboxMode,a=Math.max(0,Math.floor(n.dailyRibbons??0)),g=Math.min(100,Math.round(a/mt*100)),o=n.dailyStampedDayKey===n.dayKey,r=ia.map(w=>{const f=n.claimedRibbonTiers.includes(w.tier),x=i||a>=w.ribbonsRequired,B=!f&&x,u=f?"is-claimed":B?"is-ready":"is-locked",A=f?"✓ Đã nhận":B?"🎁 Nhận":`🔒 ${w.ribbonsRequired} 🎀`;return`
      <button
        type="button"
        class="hs-cf-ms-pill ${u}"
        data-cf-claim-ribbon="${w.tier}"
        ${B?"":"disabled"}
        title="${p(w.labelVi)}: ${p(w.rewardLabelVi)}"
      >
        <span class="hs-cf-ms-tier">${w.ribbonsRequired} 🎀 Ruy-băng</span>
        <span class="hs-cf-ms-rew">${p(w.rewardLabelVi)}</span>
        <span class="hs-cf-ms-cta">${A}</span>
      </button>
    `}).join(""),c=n.baskets.map(w=>{const f=ce(w.itemId),x=e.sim.getFarmItemCount(w.itemId),B=!w.fulfilled&&(i||x>=w.qty),u=i?`∞/${w.qty}`:`${x}/${w.qty}`,A=w.fulfilled?'<span class="hs-cf-done-pill">✓ Đã giao xong</span>':B?`<button type="button" class="hs-cf-btn is-green" data-cf-fulfill-basket="${p(w.id)}">🎁 Giao Giỏ</button>`:`<button type="button" class="hs-cf-btn is-paper" data-cf-find-item="${p(w.itemId)}" title="Đi tới ruộng hoặc xưởng sản xuất ${p(f.name)}">→ Tìm nguồn</button>`;return`
        <article class="hs-cf-basket-card ${w.fulfilled?"is-done":B?"is-ready":""}">
          <div class="hs-cf-basket-head">
            <span class="hs-cf-basket-title">${p(w.titleVi)}</span>
            <span class="hs-cf-ribbon-tag">+${w.rewardRibbons} 🎀</span>
          </div>
          <div class="hs-cf-basket-item">
            <img src="${f.iconSrc}" alt="${p(f.name)}" class="hs-cf-basket-img" draggable="false" />
            <div class="hs-cf-basket-meta">
              <div class="hs-cf-basket-name">${p(f.name)}</div>
              <div class="hs-cf-basket-stock ${B||w.fulfilled?"is-ok":"is-lack"}">Kho: ${u}</div>
            </div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip">+🪙${w.rewardSickle} Sickle</span>
            <span class="hs-cf-rew-chip">+⭐${w.rewardXp}</span>
          </div>
          <div class="hs-cf-basket-cta">${A}</div>
        </article>
      `}).join(""),b=Ji.map(w=>{const f=w<=n.calendarStamps,x=!f&&w===n.calendarStamps+1,B=w===3||w===5||w===7;return`
      <div class="hs-cf-stamp-cell ${f?"is-stamped":""} ${x?"is-next":""} ${B?"is-milestone":""}" role="listitem">
        <span class="hs-cf-stamp-day">Ngày ${w}</span>
        <span class="hs-cf-stamp-mark" aria-hidden="true">${f?"✓":B?"🎁":"·"}</span>
      </div>
    `}).join(""),S=oa.map(w=>{const f=n.claimedStampMilestones.includes(w.dayTarget),x=!f&&(i||n.calendarStamps>=w.dayTarget);return`
      <div class="hs-cf-stamp-chest ${f?"is-claimed":x?"is-ready":"is-locked"}">
        <div class="hs-cf-stamp-chest-info">
          <div class="hs-cf-stamp-chest-title">🏆 Mốc Ngày ${w.dayTarget}</div>
          <div class="hs-cf-stamp-chest-rew">${p(w.rewardLabelVi)}</div>
        </div>
        ${f?'<span class="hs-cf-done-pill">✓ Đã mở</span>':`<button type="button" class="hs-cf-btn ${x?"is-gold":"is-muted"}" data-cf-claim-stamp="${w.dayTarget}" ${x?"":"disabled"}>${x?"🎁 Mở rương":`🔒 ${n.calendarStamps}/${w.dayTarget}`}</button>`}
      </div>
    `}).join(""),I=la(s,i),l=s.slots.filter(w=>!(w.trashedUntilAt&&w.trashedUntilAt>t)).length,y=s.slots.filter(w=>!!!(w.trashedUntilAt&&w.trashedUntilAt>t)&&(i||w.progress>=w.target)).length,L=i?y:Math.min(y,I.dailyRemaining),H=s.slots.map(w=>{if(!!(w.trashedUntilAt&&w.trashedUntilAt>t)){const u=Math.max(1,Math.ceil((w.trashedUntilAt-t)/1e3));return`
          <article class="hs-mt-card is-trashed" data-mt-slot="${w.slotIndex}">
            <div class="hs-mt-head">
              <span class="hs-mt-slot-tag">Ô #${w.slotIndex+1}</span>
              <span class="hs-mt-cd-pill">⏳ <span data-mt-trash-end="${w.trashedUntilAt}">${ne(u)}</span></span>
            </div>
            <div class="hs-mt-trashed-copy">
              <strong>Đang đổi việc…</strong>
              <span>🧹 Miễn phí · 5p</span>
            </div>
          </article>
        `}const x=i||w.progress>=w.target,B=Math.min(100,Math.round(w.progress/Math.max(1,w.target)*100));return`
        <article class="hs-mt-card ${x?"is-ready":""}" data-mt-slot="${w.slotIndex}">
          <div class="hs-mt-head">
            <span class="hs-mt-slot-tag">Ô #${w.slotIndex+1}</span>
            <span class="hs-mt-prog-num ${x?"is-done":""}">${Math.min(w.progress,w.target)}/${w.target}</span>
          </div>
          <div class="hs-mt-title">${w.emoji} ${p(w.titleVi)}</div>
          <div class="hs-mt-bar" role="progressbar" aria-label="${p(w.titleVi)}" aria-valuemin="0" aria-valuemax="${w.target}" aria-valuenow="${Math.min(w.progress,w.target)}">
            <div class="hs-mt-bar-fill ${x?"is-done":""}" style="width:${B}%"></div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip is-ribbon">+${w.rewardRibbons} 🎀 Ruy-băng</span>
            <span class="hs-cf-rew-chip">+🪙${w.rewardSickle}</span>
            <span class="hs-cf-rew-chip">+⭐${w.rewardXp}</span>
          </div>
          <div class="hs-mt-actions">
            ${I.limitReached?'<span class="hs-mt-running-pill">⏳ Hẹn 00:00</span>':`${x?`<button type="button" class="hs-cf-btn is-green" data-mt-claim-slot="${w.slotIndex}">🎁 Nhận</button>`:'<span class="hs-mt-running-pill">Đang chạy song song</span>'}
            <button
              type="button"
              class="hs-cf-btn is-trash"
              data-mt-trash-slot="${w.slotIndex}"
              title="Đổi miễn phí nhiệm vụ này — việc mới về sau 5 phút"
            >🧹 Đổi (5p)</button>`}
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
              <span class="hs-glance-chip ${o?"is-ok":""}">📅 Tem 7 ngày ${n.calendarStamps}/7</span>
            </div>
          </div>
          <div class="hs-cf-ribbon-counter">
            <strong class="hs-cf-ribbon-val">${a}/${mt}</strong>
            <span class="hs-cf-ribbon-unit">Ruy-băng</span>
          </div>
        </div>

        <div class="hs-cf-progress-wrap">
          <div class="hs-cf-progress-bar" role="progressbar" aria-label="Tiến độ Ruy-băng Hội Chợ" aria-valuemin="0" aria-valuemax="${mt}" aria-valuenow="${Math.min(a,mt)}">
            <div class="hs-cf-progress-fill" style="width:${g}%"></div>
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
          <span class="hs-cf-stamp-status ${o?"is-ok":""}" title="Giao ít nhất 1 giỏ mỗi ngày để đóng dấu lịch 7 ngày">${o?`✓ Tem ${n.calendarStamps}/7`:"📌 +1 giỏ → 1 tem"}</span>
        </div>
        <div class="hs-cf-basket-grid">${c}</div>

        <div class="hs-cf-subhead">
          <span>📅 Tem 7 Ngày (${n.calendarStamps}/7)</span>
          <span class="hs-cf-stamp-hint">🎁 Ngày 3 · 5 · 7</span>
        </div>
        <div class="hs-cf-stamp-strip" role="list" aria-label="Lịch đóng dấu 7 ngày Hội Chợ">${b}</div>
        <div class="hs-cf-stamp-chests">${S}</div>
      </div>

      <div class="hs-cf-card hs-mt-section">
        <div class="hs-cf-header">
          <div class="hs-cf-header-copy">
            <h3 class="hs-cf-title">⭐ Bảng Sự Kiện Đa Nhiệm (4 Ô)</h3>
            <div class="hs-cf-sub hs-glance-strip" title="Tối đa ${I.dailyLimit} việc Đa Nhiệm/ngày (làm mới lúc 00:00 giờ VN) · Đổi việc miễn phí mỗi 5 phút">
              <span class="hs-glance-chip ${I.limitReached?"is-gold":"is-ok"}">⭐ Hôm nay ${i?"∞":`${I.dailyClaimed}/${I.dailyLimit}`}</span>
              <span class="hs-glance-chip">⚡ ${l}/4 ô</span>
            </div>
          </div>
          <span class="hs-cf-badge-pill ${L>0?"is-ready":""}">
            ${I.limitReached?"⏳ 00:00":L>0?`🎁 ${L} sẵn sàng`:`Tổng xong: ${s.completedCount}`}
          </span>
        </div>
        ${I.limitReached?`<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${I.dailyLimit}/${I.dailyLimit} việc Đa Nhiệm hôm nay · Làm mới sau ${ne(as(t))}</div>`:""}
        <div class="hs-mt-grid">${H}</div>
      </div>
    </section>
  `}function to(e,t=Date.now()){const n=e.sim.getRiverBoatForecastInfo(t),s=!!e.sim.state.sandboxMode,i=n.boatArrivedAt+n.earlyBirdWindowSec*1e3,a=n.earlyBirdActive?`
      <div class="hs-boat-early-pill is-active">
        <span>⚡ Xuất Bến Sớm (${p(n.earlyBirdBonusLabelVi)})</span>
        <strong class="hs-boat-early-cd">⏳ <span data-boat-early-end="${i}">${ne(n.earlyBirdLeftSec)}</span></strong>
      </div>
    `:`
      <div class="hs-boat-early-pill is-expired" title="Đã qua khung Xuất Bến Sớm 2 giờ — chuyến kế tiếp sẽ mở lại thưởng +30% Sickle và +1 Phân Ủ">
        <span>⏳ Hết khung 2h · Chuyến sau: +30% 🪙 +1 🌿</span>
      </div>
    `,g=n.nextCargoPreview.map(r=>{const c=s||r.haveInBarn>=r.qtyRequired;return`
        <div class="hs-boat-forecast-item ${c?"is-ok":""}">
          <img src="${r.iconSrc}" alt="${p(r.nameVi)}" class="hs-boat-forecast-img" draggable="false" />
          <div class="hs-boat-forecast-copy">
            <div class="hs-boat-forecast-name">${p(r.nameVi)} ×${r.qtyRequired}</div>
            <div class="hs-boat-forecast-stock ${c?"is-ok":"is-short"}">
              Kho: ${s?"∞":r.haveInBarn}/${r.qtyRequired}
            </div>
          </div>
          ${c?'<span class="hs-boat-forecast-ok">✓ Đủ</span>':`<button type="button" class="brass-btn hs-boat-prep-btn" data-jump-cargo-item="${p(r.farmItemId)}" title="Chuẩn bị trước ${p(r.nameVi)} cho chuyến tàu sau">→ Chuẩn bị</button>`}
        </div>
      `}).join(""),o=`
    <section class="hs-boat-forecast-card" aria-label="Dự báo hàng chuyến tàu kế tiếp">
      <div class="hs-boat-forecast-head">
        <strong class="hs-boat-forecast-title">🗺️ Dự Báo Tàu #${n.nextTrainIndex}</strong>
        <span class="hs-boat-forecast-sub" title="Chuẩn bị sẵn hàng trong Kho Đỏ để ăn trọn thưởng Xuất Bến Sớm (+30% Sickle và +1 Phân Ủ)">⚡ Gom sớm → +30% 🪙 +1 🌿</span>
      </div>
      <div class="hs-boat-forecast-grid">${g}</div>
    </section>
  `;return{earlyBirdBannerHtml:a,forecastSectionHtml:o}}function wa(e,t,n){if(e.dataset.cfFulfillBasket){const s=t.sim.fulfillCountyFairBasket(e.dataset.cfFulfillBasket);return s.ok||t.showToast(s.msg,"📦"),n(),t.refreshHeader(),t.refreshHarvestFeastBadges(),!0}if(e.dataset.cfFindItem){const s=e.dataset.cfFindItem;return t.root.querySelector("#harvestFeastDialog")?.close(),t.root.querySelector("#workshopDialog")?.close(),t.jumpToMissingFarmItem(s),!0}if(e.dataset.cfClaimRibbon){const s=Number(e.dataset.cfClaimRibbon);if(s===100||s===200||s===300){const i=t.sim.claimCountyFairRibbonMilestone(s);i.ok||t.showToast(i.msg,"🎁"),n(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.cfClaimStamp){const s=Number(e.dataset.cfClaimStamp);if(s===3||s===5||s===7){const i=t.sim.claimCountyFairStampMilestone(s);i.ok||t.showToast(i.msg,"🏆"),n(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtClaimSlot!==void 0){const s=Number(e.dataset.mtClaimSlot);if(Number.isInteger(s)){const i=t.sim.claimMultitaskSlot(s);i.ok||t.showToast(i.msg,"⭐"),n(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtTrashSlot!==void 0){const s=Number(e.dataset.mtTrashSlot);if(Number.isInteger(s)){const i=t.sim.trashMultitaskSlot(s);i.ok||t.showToast(i.msg,"🧹"),n(),t.refreshHarvestFeastBadges()}return!0}return!1}function so(e,t,n){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cf-fulfill-basket], [data-cf-find-item], [data-cf-claim-ribbon], [data-cf-claim-stamp], [data-mt-claim-slot], [data-mt-trash-slot]").forEach(s=>{s.addEventListener("click",()=>{s.disabled||wa(s,t,n)})})}function ao(e,t,n=Date.now()){if(t.sim.tickMultitaskBoard(n))return!0;let s=!1;return e.querySelectorAll("[data-mt-trash-end]").forEach(i=>{const a=Number(i.dataset.mtTrashEnd);if(!Number.isFinite(a))return;const g=Math.max(0,Math.ceil((a-n)/1e3));i.textContent=ne(g),g<=0&&(s=!0)}),s}function Js(e,t,n=Date.now()){let s=!1;return t.activeWorkshopTab==="market"?ao(e,t,n):(t.activeWorkshopTab==="cargo"&&e.querySelectorAll("[data-boat-early-end]").forEach(i=>{const a=Number(i.dataset.boatEarlyEnd);if(!Number.isFinite(a))return;const g=Math.max(0,Math.ceil((a-n)/1e3));i.textContent=ne(g),g<=0&&(s=!0)}),s)}const It="/game/trang-trai-hang-soc/sprites/";function no(e,t=Date.now()){const n=e.sim,s=n.state,i=vs(n),a=Ka(n,t),g=Qa(n,t),o=kn(t),r=n.getCurrentWeather(t),c=i.trophyHarvests.filter(f=>!f.locked),b=c.reduce((f,x)=>f+Es(x.cropId,x.weightKg,x.variant,x.mutations,s.level),0),S=a.offers.map(f=>{const x=ye[f.cropId],B=!s.sandboxMode&&s.level<x.unlockLevel,u=!s.sandboxMode&&(!f.inStock||f.qtyLeft<=0),A=!B&&!u&&(s.sandboxMode||s.galleons>=f.unitCost);return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${Tt(f.cropId)}" alt="${p(x.name)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${p(x.name)}</div>
              <div style="font-size:11px;opacity:0.82;">
                ${f.isRareMultiHarvest?"♻️ Thu nhiều vụ":"🌱 Một vụ"} · Còn <strong>${s.sandboxMode?"∞":f.qtyLeft}/${f.qtyTotal}</strong>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="brass-btn ${A?"gold-cta":""}"
            data-gg-buy-seed="${f.cropId}"
            ${B||u?"disabled":""}
            style="width:100%;padding:5px 8px;font-size:12px;"
          >
            ${B?`🔒 Mở ở Cấp ${x.unlockLevel}`:u?"Hết lô phiên này":`🪙 Mua 1 hạt (${s.sandboxMode?"0":f.unitCost.toLocaleString("vi-VN")} Sickle)`}
          </button>
        </div>
      `}).join(""),I=g.offers.map(f=>{const x=Ft[f.kind],B=i.gearInventory[f.kind]??0,u=!s.sandboxMode&&s.level<x.unlockLevel,A=!s.sandboxMode&&(!f.inStock||f.qtyLeft<=0),O=!u&&!A&&(s.sandboxMode||s.galleons>=f.unitCost),M=f.kind==="sprinkler_basic"||f.kind==="sprinkler_silver"||f.kind==="sprinkler_master"||f.kind==="lightning_rod"||f.kind==="star_caller";return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${It}${x.iconKey}.webp" alt="${p(x.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${p(x.nameVi)}</div>
              <div style="font-size:11px;opacity:0.82;">${p(x.descVi)}</div>
              <div style="font-size:11px;font-weight:700;color:#92400e;">Túi: ×${B} · Kho phiên: ${s.sandboxMode?"∞":f.qtyLeft}/${f.qtyTotal}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button
              type="button"
              class="brass-btn ${O?"gold-cta":""}"
              data-gg-buy-gear="${f.kind}"
              ${u||A?"disabled":""}
              style="flex:1;padding:5px 8px;font-size:12px;"
            >
              ${u?`🔒 Cấp ${x.unlockLevel}`:A?"Hết":`🪙 ${s.sandboxMode?"0":f.unitCost.toLocaleString("vi-VN")}`}
            </button>
            ${M&&(B>0||s.sandboxMode)?`<button type="button" class="brass-btn" data-gg-deploy-gear="${f.kind}" style="padding:5px 8px;font-size:12px;" title="Đặt nhanh cạnh luống đất">📍 Đặt ruộng</button>`:""}
          </div>
        </div>
      `}).join(""),l=i.placedGear.length===0?'<div style="font-size:12px;opacity:0.78;">Chưa đặt Vòi Phun / Cột Thu Sét / Đèn Sao Băng nào trên vườn. Mua ở Sạp Dụng Cụ rồi bấm "Đặt ruộng"!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${i.placedGear.map(f=>{const x=Ft[f.kind],B=f.expiresAt>0?de(Math.max(0,Math.ceil((f.expiresAt-t)/1e3))):`${f.chargesLeft} lần`;return`<span class="hs-glance-chip is-ok">${p(x.nameVi)} (${f.gx},${f.gy}) · ${B}</span>`}).join("")}
        </div>`,y=i.trophyHarvests.length===0?`<div class="quest-card-mini" style="font-size:12px;opacity:0.84;">
          Tủ Quý đang trống. Khi thu hoạch cây có <strong>Đột Biến thời tiết</strong>, <strong>Biến Thể (Bạc/Hoàng Kim/Cầu Vồng)</strong> hoặc <strong>Quả Ngoại Cỡ</strong>, nông sản sẽ tự cân ký (kg) và trưng bày tại đây!
        </div>`:`<div class="grid-2col">
          ${i.trophyHarvests.map(f=>{const x=ye[f.cropId],B=Xa(f.variant,f.mutations),u=Es(f.cropId,f.weightKg,f.variant,f.mutations,s.level),A=na[f.variant],O=f.mutations.map(M=>`<span class="hs-glance-chip" style="border-color:${ss[M].color};">${p(ss[M].labelVi)}</span>`).join("");return`
                <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                  <div style="display:flex;align-items:flex-start;gap:8px;">
                    <img src="${Tt(f.cropId)}" alt="${p(x.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                        <span class="hs-card-title" style="font-size:13px;">${p(x.name)}</span>
                        <span style="font-size:11px;font-weight:700;color:#b45309;">${f.weightKg.toFixed(2)} kg</span>
                      </div>
                      <div class="hs-glance-strip" style="margin-top:4px;">
                        <span class="hs-glance-chip is-gold">${p(Ya(f.sizeRank))}</span>
                        ${f.variant!=="normal"?`<span class="hs-glance-chip is-gold">${p(A.labelVi)} ×${A.mult}</span>`:""}
                        <span class="hs-glance-chip">Hệ số ×${B}</span>
                        ${O}
                      </div>
                    </div>
                  </div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    <button type="button" class="brass-btn" data-gg-lock-trophy="${p(f.id)}" style="padding:4px 8px;font-size:11px;" title="Khóa chống bán nhầm">
                      ${f.locked?"🔒 Đã khóa":"🔓 Khóa"}
                    </button>
                    <button type="button" class="brass-btn" data-gg-seedmaker-trophy="${p(f.id)}" data-gg-seedmaker-crop="${f.cropId}" ${f.locked?"disabled":""} style="padding:4px 8px;font-size:11px;" title="Ép thành 3 hạt mang Gen Tinh Tuyển">
                      🌱 Ép 3 hạt
                    </button>
                    <button type="button" class="brass-btn" data-gg-contest-trophy="${p(f.id)}" style="padding:4px 8px;font-size:11px;" title="Đem trái này dự Hội Thi Mùa Vụ">
                      🏆 Dự thi
                    </button>
                    <button type="button" class="brass-btn gold-cta" data-gg-sell-trophy="${p(f.id)}" ${f.locked?"disabled":""} style="flex:1;padding:4px 8px;font-size:12px;">
                      🪙 Bán +${u.toLocaleString("vi-VN")}
                    </button>
                  </div>
                </div>
              `}).join("")}
        </div>`,L=Za.filter(f=>(i.gearInventory[f]??0)>0),H=L.length>0?L.map(f=>`${Ft[f].nameVi} ×${i.gearInventory[f]}`).join(" · "):"Chưa có dụng cụ dự trữ",w=Object.values(i.cropMaxWeightKg).reduce((f,x)=>Math.max(f,Number(x)||0),0);return`
    <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="hs-card-title">✨ Quầy Cân Đột Biến &amp; Sạp Hạt 5 Phút (Grow a Garden)</div>
        <div style="font-size:12px;opacity:0.84;">
          Thời tiết: <strong>${p(r.labelVi)}</strong> ·
          ${o.active?`<strong style="color:#7c3aed;">☄️ Mưa Sao Băng đang rơi (${ne(o.remainingSec)})!</strong>`:`Đổi kho Sạp Hạt &amp; Dụng Cụ sau <strong>${ne(a.remainingSec)}</strong>`}
        </div>
      </div>
      <div class="hs-glance-strip">
        <span class="hs-glance-chip is-gold">⚖️ Kỷ lục: ${w.toFixed(2)} kg</span>
        <span class="hs-glance-chip">✨ Đột biến: ${i.totalMutationsHarvested}</span>
        <span class="hs-glance-chip">🏆 Ngoại cỡ: ${i.totalGiantHarvests}</span>
      </div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🏆 Tủ Nông Sản Quý &amp; Quầy Cân (${i.trophyHarvests.length}/${Ja})</div>
        <button
          type="button"
          class="brass-btn ${c.length>0?"gold-cta":""}"
          data-gg-sell-all="1"
          ${c.length===0?"disabled":""}
          style="padding:5px 10px;font-size:12px;"
        >
          🪙 Bán tất cả chưa khóa (${c.length} món · +${b.toLocaleString("vi-VN")} Sickle)
        </button>
      </div>
      ${y}
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🌱 Sạp Hạt Xoay Vòng 5 Phút (gồm Cây Thu Nhiều Vụ)</div>
        <span class="hs-glance-chip">⏱️ Làm mới sau ${ne(a.remainingSec)}</span>
      </div>
      <div class="grid-2col">${S}</div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">⚡ Tiệm Dụng Cụ &amp; Vòi Phun (${i.placedGear.length}/${en} đang đặt)</div>
        <span style="font-size:11px;opacity:0.82;">${p(H)}</span>
      </div>
      <div class="grid-2col" style="margin-bottom:8px;">${I}</div>
      ${l}
    </div>
  `}function io(e,t=Date.now()){const n=e.sim,s=n.state,i=ra(n),a=vs(n),g=tn(n,t),o=ca(i),r=Math.max(0,Math.min(100,Math.round(g.current/Math.max(1,o)*100))),c=Math.max(0,Math.ceil((sn-(t-i.lastHotSpringAt))/1e3)),b=s.sandboxMode||c<=0,S=s.sandboxMode||s.unlockedZones.includes("ho_sen_ngoc")||s.level>=12,I=Bs.map(d=>{const h=Gt[d],m=i.ores[d]??0;return`
      <span class="hs-glance-chip ${m>0?"is-gold":""}">
        <img src="${It}ui_icon_mineral_ore.webp" alt="${p(h.nameVi)}" style="width:16px;height:16px;vertical-align:middle;" />
        ${p(h.nameVi)}: <strong>×${m}</strong>
      </span>
    `}).join(""),l=Object.keys(Hs).filter(d=>s.sandboxMode||n.getFarmItemCount(d)>0).slice(0,4),y=l.length>0?l.map(d=>{const h=Ve[d],m=Hs[d]??20,k=n.getFarmItemCount(d);return`
              <button type="button" class="brass-btn" data-hm-eat-dish="${d}" style="padding:4px 8px;font-size:12px;">
                🥧 ${p(h.name)} (+${m}⚡ · ×${s.sandboxMode?"∞":k})
              </button>
            `}).join(""):'<span style="font-size:11px;opacity:0.78;">Nấu đặc sản ở Lò Bánh / Quán Biển để ăn hồi Thể Lực Hầm Mỏ!</span>',L=Object.keys(qs).map(d=>{const h=i.powerBerries.includes(d),m=qs[d];return`
        <span class="hs-glance-chip ${h?"is-ok":""}" title="${p(m.hintVi)}">
          <img src="${It}ui_icon_power_berry.webp" alt="${p(m.nameVi)}" style="width:15px;height:15px;vertical-align:middle;opacity:${h?"1":"0.35"};" />
          ${h?"✓ ":""}${p(m.nameVi)}
        </span>
      `}).join(""),H=an.map(d=>{const h=nn[d],m=i.toolTiers[d],k=Cn(m),D=Mn(m),R=!!k&&(s.sandboxMode||s.galleons>=(k?.sickleCost??0)&&(!k?.oreId||(i.ores[k.oreId]??0)>=k.oreQty));return`
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <img src="${It}${h.iconKey}.webp" alt="${p(h.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
          <div style="flex:1;min-width:0;">
            <div class="hs-card-title" style="font-size:13px;">${p(h.nameVi)}</div>
            <div style="font-size:12px;font-weight:700;color:#b45309;">${p(on[m])} ${d!=="fishing_rod"?`· Vùng ${D.labelVi}`:""}</div>
            <div style="font-size:11px;opacity:0.82;">${p(h.benefitSummaryVi)}</div>
          </div>
        </div>
        ${k?`<button type="button" class="brass-btn ${R?"gold-cta":""}" data-hm-upgrade-tool="${d}" style="width:100%;padding:5px 8px;font-size:12px;">
                🔨 ${p(k.labelVi)} (${s.sandboxMode?"0":k.sickleCost.toLocaleString("vi-VN")} Sickle${k.oreId?` + ${k.oreQty} ${p(Gt[k.oreId].nameVi)}`:""})
              </button>`:'<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;">✓ Đạt cấp Thần Khí Tối Thượng!</div>'}
      </div>
    `}).join(""),w=Object.keys(ye).filter(d=>s.sandboxMode||n.getFarmItemCount(d)>0).slice(0,4),f=w[0]??"ottery_wheat",x=ye[f],B=i.shippingBin.length===0?'<div style="font-size:12px;opacity:0.78;">Thùng Xuất Hàng đang trống. Bỏ nông sản hoặc quặng vào để chốt sổ cuối ngày (+15% giá bán Sickle)!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          ${i.shippingBin.map(d=>`<span class="hs-glance-chip is-gold">${p(d.labelVi)} ×${d.qty} (${(d.qty*d.unitSickle).toLocaleString("vi-VN")} Sickle)</span>`).join("")}
        </div>`,u=[];for(const d of w.slice(0,3))u.push({id:d,label:ye[d].name,qty:n.getFarmItemCount(d)});for(const d of Bs){const h=i.ores[d]??0;if((h>0||s.sandboxMode)&&(u.push({id:d,label:Gt[d].nameVi,qty:h}),u.length>=5))break}const A=ln(n),O=a.trophyHarvests[0]??null,M=da.slice(0,6).map(d=>{const h=d.id,m=rn(n,h),k=cn(n,h),D=dn[h],R=[3,6,10].find(U=>!i.claimedHeartEvents.includes(`${h}:${U}`)),N=!!(R&&(s.sandboxMode||m>=R));return`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <div>
            <div class="hs-card-title" style="font-size:13px;">
              ${p(d.nameVi)} ${k?'<span class="hs-glance-chip is-gold">🎁 Sinh nhật ×3!</span>':""}
            </div>
            <div style="font-size:11px;opacity:0.84;">
              ❤ ${m}/10 Tim ${D?`· ${p(D.heartPerkVi)}`:""}
            </div>
          </div>
          ${R?`<button type="button" class="brass-btn ${N?"gold-cta":""}" data-hm-heart-event="${h}:${R}" ${N?"":"disabled"} style="padding:4px 8px;font-size:11px;">
                  ❤ Mở Sự Kiện ${R} Tim
                </button>`:'<span class="hs-glance-chip is-ok">✓ Đủ 10 Tim</span>'}
        </div>
      `}).join("");return`
    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
        <div class="hs-card-title">⛏ Hầm Mỏ 2 Tầng &amp; Thể Lực Hầm Mỏ (Harvest Moon)</div>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip is-gold">⚡ Thể lực: ${g.current}/${o}</span>
          <span class="hs-glance-chip">⛏ Đã đào: ${i.totalOresMined} quặng</span>
        </div>
      </div>
      <div class="quest-bar" style="height:9px;margin-bottom:8px;">
        <div class="quest-bar-fill" style="width:${r}%;"></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" class="brass-btn gold-cta" data-hm-mine="spring_mine" style="flex:1;padding:6px 10px;font-size:12px;">
          ⛏ Đào Mỏ Mùa Xuân · Tầng ${i.springMineFloor} (−${Ps}⚡)
        </button>
        <button type="button" class="brass-btn ${S?"gold-cta":""}" data-hm-mine="lake_abyss_mine" ${S?"":"disabled"} style="flex:1;padding:6px 10px;font-size:12px;">
          ${S?`❄️ Đào Mỏ Hồ Băng · Tầng ${i.lakeMineFloor} (−${Ps}⚡)`:"🔒 Mỏ Hồ Băng (Mở Hồ Sen Cấp 12)"}
        </button>
        <button type="button" class="brass-btn ${b?"gold-cta":""}" data-hm-hotspring="1" ${b?"":"disabled"} style="padding:6px 10px;font-size:12px;">
          💧 ${b?"Ngâm Suối Nước Nóng (+50%⚡)":`Suối chờ ${de(c)}`}
        </button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${I}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${y}</div>
      <div style="font-size:11px;font-weight:700;margin-bottom:4px;">🍓 Quả Sức Mạnh (${i.powerBerries.length}/5 · mỗi quả +20 Thể Lực tối đa):</div>
      <div class="hs-glance-strip">${L}</div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:8px;">🔨 Lò Rèn Nông Cụ 6 Bậc (Gỗ → Đồng → Bạc → Hoàng Kim → Mithril → Cổ Vật → Thần Khí)</div>
      <div class="grid-2col">${H}</div>
    </div>

    <div class="grid-2col">
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">📦 Thùng Xuất Hàng Harvest Moon (+15% Sickle)</div>
          <div style="font-size:11px;opacity:0.82;margin-bottom:6px;">
            Tổng đã xuất: <strong>${i.totalShippedItems} món</strong> · <strong>${i.totalShippedSickle.toLocaleString("vi-VN")} Sickle</strong>
            ${i.lastShippingSummary?` · Lần gần nhất: +${i.lastShippingSummary.totalSickle.toLocaleString("vi-VN")} Sickle`:""}
          </div>
          ${B}
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
            ${u.map(d=>`<button type="button" class="brass-btn" data-hm-ship-add="${d.id}" style="padding:4px 8px;font-size:11px;">+1 ${p(d.label)} (×${s.sandboxMode?"∞":d.qty})</button>`).join("")}
          </div>
        </div>
        <button type="button" class="owl-green-send-btn" data-hm-ship-settle="1" ${i.shippingBin.length===0?"disabled":""} style="width:100%;padding:7px 10px;font-size:12px;">
          🪙 Chốt Sổ Xuất Hàng (${i.shippingBin.reduce((d,h)=>d+h.qty*h.unitSickle,0).toLocaleString("vi-VN")} Sickle)
        </button>
      </div>

      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">🪷 Hồ Tiên Sen Ngọc &amp; 🌱 Máy Ép Hạt</div>
          <div style="font-size:12px;opacity:0.84;margin:4px 0;">
            Lễ vật dâng Hồ Tiên: <strong>${i.goddessOfferingsCount}/10</strong> (đủ 10 nhận Quả Sức Mạnh Hồ Tiên!)
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="brass-btn gold-cta" data-hm-goddess-offer="${f}" style="flex:1;padding:5px 8px;font-size:12px;">
              🪷 Dâng 1 ${p(x.name)}
            </button>
            <button type="button" class="brass-btn" data-hm-seedmaker-crop="${f}" style="flex:1;padding:5px 8px;font-size:12px;">
              🌱 Ép 1 ${p(x.name)} → +2 hạt
            </button>
          </div>
          <div class="hs-card-title" style="font-size:13px;">🏆 ${p(A.festival.titleVi)}</div>
          <div style="font-size:11px;opacity:0.84;margin:3px 0;">
            ${p(A.seasonNameVi)} · Ngày ${A.dayInSeason}/15 · Đã đoạt giải: <strong>${i.contestWinsCount}</strong> lần
          </div>
          ${i.lastContestResult?`<div style="font-size:11px;font-weight:700;color:#15803d;">Kết quả gần nhất: ${p(i.lastContestResult.entryLabelVi)} (${i.lastContestResult.score}/100)</div>`:""}
        </div>
        <button
          type="button"
          class="brass-btn gold-cta"
          data-hm-enter-contest="${O?`trophy:${O.id}`:`crop:${f}`}"
          style="width:100%;padding:6px 10px;font-size:12px;"
        >
          🏆 Dự Thi Bằng ${O?p(ye[O.cropId].name)+` (${O.weightKg.toFixed(1)}kg)`:p(x.name)}
        </button>
      </div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:6px;">❤ Dân Làng 10 Tim &amp; Sinh Nhật Bốn Mùa (Tặng quà ngày sinh nhật ×3 Tim!)</div>
      <div class="grid-2col">${M}</div>
    </div>
  `}function oo(e,t,n){const s=t.sim;if(e.dataset.ggBuySeed){const i=pn(s,e.dataset.ggBuySeed);return t.showToast(i.msg,i.ok?"🌱":"🪙"),n(),t.refreshHeader(),!0}if(e.dataset.ggBuyGear){const i=gn(s,e.dataset.ggBuyGear);return t.showToast(i.msg,i.ok?"⚡":"🪙"),n(),t.refreshHeader(),!0}if(e.dataset.ggDeployGear){const i=e.dataset.ggDeployGear;if(i==="sprinkler_basic"||i==="sprinkler_silver"||i==="sprinkler_master"||i==="lightning_rod"||i==="star_caller"){const a=mn(s,i);t.showToast(a.msg,a.ok?"📍":"⚠️"),n()}return!0}if(e.dataset.ggLockTrophy){const i=bn(s,e.dataset.ggLockTrophy);return t.showToast(i.msg,i.locked?"🔒":"🔓"),n(),!0}if(e.dataset.ggSellTrophy){const i=un(s,e.dataset.ggSellTrophy);return t.showToast(i.msg,i.ok?"🪙":"🔒"),n(),t.refreshHeader(),!0}if(e.dataset.ggSellAll){const i=yn(s);return t.showToast(i.msg,i.ok?"🪙":"🔒"),n(),t.refreshHeader(),!0}if(e.dataset.ggSeedmakerTrophy&&e.dataset.ggSeedmakerCrop){const i=_s(s,e.dataset.ggSeedmakerCrop,e.dataset.ggSeedmakerTrophy);return t.showToast(i.msg,i.ok?"🌱":"⚠️"),n(),!0}if(e.dataset.ggContestTrophy){const i=zt(s,{trophyId:e.dataset.ggContestTrophy});return t.showToast(i.msg,i.ok?"🏆":"⚠️"),n(),t.refreshHeader(),!0}if(e.dataset.hmMine){const i=vn(s,e.dataset.hmMine);return t.showToast(i.msg,i.ok?"⛏":"⚡"),n(),t.refreshHeader(),!0}if(e.dataset.hmHotspring){const i=hn(s);return t.showToast(i.msg,i.ok?"💧":"⏱️"),n(),!0}if(e.dataset.hmEatDish){const i=fn(s,e.dataset.hmEatDish);return t.showToast(i.msg,i.ok?"🥧":"⚠️"),n(),!0}if(e.dataset.hmUpgradeTool){const i=Sn(s,e.dataset.hmUpgradeTool);return t.showToast(i.msg,i.ok?"🔨":"⚠️"),n(),t.refreshHeader(),!0}if(e.dataset.hmShipAdd){const i=$n(s,e.dataset.hmShipAdd,1);return t.showToast(i.msg,i.ok?"📦":"⚠️"),n(),!0}if(e.dataset.hmShipSettle){const i=wn(s);return t.showToast(i.msg,i.ok?"🪙":"⚠️"),n(),t.refreshHeader(),!0}if(e.dataset.hmGoddessOffer){const i=Tn(s,e.dataset.hmGoddessOffer);return t.showToast(i.msg,i.ok?"🪷":"⚠️"),n(),!0}if(e.dataset.hmSeedmakerCrop){const i=_s(s,e.dataset.hmSeedmakerCrop);return t.showToast(i.msg,i.ok?"🌱":"⚠️"),n(),!0}if(e.dataset.hmEnterContest){const i=e.dataset.hmEnterContest,a=i.startsWith("trophy:")?zt(s,{trophyId:i.slice(7)}):zt(s,{cropId:i.slice(5)});return t.showToast(a.msg,a.ok?"🏆":"⚠️"),n(),t.refreshHeader(),!0}if(e.dataset.hmHeartEvent){const[i,a]=e.dataset.hmHeartEvent.split(":"),g=Number(a),o=xn(s,i,g);return t.showToast(o.msg,o.ok?"❤":"⚠️"),n(),t.refreshHeader(),!0}return!1}function ds(e,t){t&&(e.activeWorkshopTab=t),te(e);const n=e.root.querySelector("#workshopDialog");n.open||n.showModal()}function lo(e,t,n){e.collapseBuildDock(),ft(e),le(e),e.inspectSelection=null,e.pendingSowPlotUid=n??null,e.seedTrayOpen=!0,t&&(e.activeSeedCropId=t),e.refreshAll()}function rt(e){e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null}function al(e){e.seedTrayOpen?(rt(e),e.refreshAll()):lo(e,e.activeSeedCropId??void 0)}function ro(e,t,n){e.collapseBuildDock(),rt(e),le(e),e.inspectSelection=null,e.pendingStockPastureUid=n??null,e.pastureTrayOpen=!0,t&&(e.activePastureAnimalId=t),e.refreshAll()}function ft(e){e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null}function nl(e){e.pastureTrayOpen?(ft(e),e.refreshAll()):ro(e,e.activePastureAnimalId??void 0)}function co(e){const t=e.root.querySelector("#seedBrushTray"),n=e.root.querySelector("#btnOpenSeedSilo");if(n){const u=e.seedTrayOpen||!!e.activeSeedCropId;n.dataset.active=String(u),n.setAttribute("aria-pressed",String(u))}if(!t)return;if(e.photoModeActive||!e.seedTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(u=>J(u.itemId)?.isFarmlandPlot&&!u.cropId&&Date.now()>=u.constructEndsAt).length,i=e.sim.state.buildings.filter(u=>J(u.itemId)?.isFarmlandPlot).length,a=e.activeSeedCropId?ye[e.activeSeedCropId]:null,o=Object.values(ye).sort((u,A)=>u.unlockLevel-A.unlockLevel||u.growSec-A.growSec).filter(u=>e.seedFilterMode==="flowers"?!!u.isFlowerCrop:e.seedFilterMode==="crops"?!u.isFlowerCrop:!0),r=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(u=>`
          <button
            type="button"
            class="seed-filter-pill ${e.seedFilterMode===u.id?"active":""}"
            data-seed-filter="${u.id}"
            aria-pressed="${e.seedFilterMode===u.id}"
          >${u.label}</button>
        `).join(""),c=o.map(u=>{const A=!e.sim.state.sandboxMode&&e.sim.state.level<u.unlockLevel,O=e.activeSeedCropId===u.id,M=e.sim.getPlantableSeedCount(u.id),d=e.sim.state.cropMastery?.[u.id]??0,h=Ht(0,!1,d,u.growSec).growSec,m=de(h);return`
          <div class="seed-card-slot ${A?"locked":""} ${O?"selected":""} ${!A&&M<=0?"out-of-seeds":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${A?"locked":""} ${O?"selected":""} ${!A&&M<=0?"out-of-seeds":""}"
              data-seed-brush="${u.id}"
              aria-pressed="${O}"
              ${A?"disabled":""}
            >
              <span class="seed-card-seed-badge ${A?"is-locked":M>0?"has-seed":"no-seed"}">
                ${A?`Cấp ${u.unlockLevel}`:`×${M}`}
              </span>
              <img src="${Tt(u.id)}" alt="${p(u.name)}" class="seed-card-img" />
              <span class="seed-card-name">${p(u.name)}</span>
              <span class="seed-card-meta">${m}${u.multiHarvest?" · ♻️":""}</span>
            </button>
            ${A?"":`<button type="button" class="seed-card-add-btn" data-acquire-seed="${u.id}" aria-label="Mua 1 hạt ${p(u.name)} (${u.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${p(u.name)} (${u.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":u.seedCost.toLocaleString("vi-VN")}</button>`}
          </div>
        `}).join(""),b=t.querySelector(".seed-tray-scroll")?.scrollLeft??0;t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?`${p(a.name)} · ×${e.sim.getPlantableSeedCount(a.id)}`:"Hạt Giống & Hoa"}</span>
            <span class="seed-tray-sub">Trống ${s}/${i}</span>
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
          <div class="seed-filter-bar" role="group" aria-label="Bộ lọc nhóm hạt giống">${r}</div>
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
      <div class="seed-tray-scroll">${c}</div>
    `;const S=t.querySelector(".seed-tray-scroll");S&&b>0&&(S.scrollLeft=b);const I=Date.now(),l=e.sim.state.buildings.filter(u=>J(u.itemId)?.isFarmlandPlot),y=l.map(u=>u.uid),L=l.filter(u=>u.cropId&&u.cropReadyAt&&I>=u.cropReadyAt),H=l.filter(u=>u.cropId&&u.cropReadyAt&&I<u.cropReadyAt&&!u.cropWateredBoost),w=l.filter(u=>!u.cropId&&Date.now()>=u.constructEndsAt),f=t.querySelector("#btnSeedTrayPlantAll"),x=t.querySelector("#btnSeedTrayWaterAll"),B=t.querySelector("#btnSeedTrayHarvestAll");if(f){const u=w.length;f.disabled=u===0,f.textContent=`Gieo tất cả${u?` (${u})`:""}`,f.addEventListener("click",()=>{const A=e.activeSeedCropId;if(!A){e.showToast("🌱 Chọn một hạt giống trước để Gieo Tất Cả!","🪄");return}const O=e.sim.batchPlantCropPlots(w.map(M=>M.uid),A);e.showToast(O.msg,O.ok?"🌱":"🪄"),e.activeSeedCropId=null,e.refreshAll()})}if(x){const u=H.length;x.disabled=u===0,x.textContent=`Tưới tất cả${u?` (${u})`:""}`,x.addEventListener("click",()=>{const A=e.sim.batchWaterCropPlots(y);e.showToast(A.msg,A.ok?"💧":"🌱"),e.refreshAll()})}if(B){const u=L.length;B.disabled=u===0,B.textContent=`Gặt tất cả${u?` (${u})`:""}`,B.addEventListener("click",()=>{const A=e.sim.batchHarvestCropPlots(y);e.showToast(A.msg,A.ok?"🌾":"🌱"),e.refreshAll()})}t.querySelector("#btnSeedTrayReplantLast")?.addEventListener("click",()=>{const u=e.sim.batchReplantLastCrops();e.showToast(u.msg,u.ok?"🌱":"🪙"),e.refreshAll()}),t.querySelectorAll("[data-seed-filter]").forEach(u=>{u.addEventListener("click",A=>{A.stopPropagation();const O=u.dataset.seedFilter;(O==="all"||O==="flowers"||O==="crops")&&(e.seedFilterMode=O,co(e))})}),t.querySelectorAll("[data-acquire-seed]").forEach(u=>{u.addEventListener("click",A=>{A.stopPropagation();const O=u.dataset.acquireSeed,M=e.sim.buyCropSeedWithGold(O,1);e.showToast(M.msg,M.ok?"🌱":"🪙"),M.ok&&(e.activeSeedCropId=O,e.refreshAll())})}),t.querySelector("#btnSeedTrayOpenQuiz")?.addEventListener("click",()=>{const u=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null),A=e.activeSeedCropId??"ottery_wheat";e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(A,u)}),t.querySelectorAll("[data-seed-brush]").forEach(u=>{u.addEventListener("click",()=>{const A=u.dataset.seedBrush,O=ye[A],M=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(!e.sim.state.sandboxMode&&e.sim.getPlantableSeedCount(A)<=0){e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(A,M);return}if(e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,M){const d=e.sim.state.buildings.find(h=>h.uid===M);if(d&&J(d.itemId)?.isFarmlandPlot&&!d.cropId){const h=e.sim.plantCropOnPlot(d.uid,A);if(h.needSeedAcquire){e.activeSeedCropId=null,e.refreshAll(),e.openSeedQuizDialog(A,d.uid);return}const m=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(A)>0;e.activeSeedCropId=h.ok&&m?A:null,e.showToast(h.msg,h.ok?"🌱":"🪙"),e.refreshAll();return}}e.activeSeedCropId=A,e.refreshAll(),e.showToast(`${O.name} · ${e.sim.getPlantableSeedCount(A)} giống (gieo 1 thu 2)`,O.emoji)})}),t.querySelector("#btnSeedTrayMovePlot")?.addEventListener("click",()=>{const u=e.pendingSowPlotUid,A=u?e.sim.state.buildings.find(M=>M.uid===u):void 0;if(!A||A.isIndestructible)return;const O=J(A.itemId);rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=A.uid,e.rotation=A.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${O?.name??"Thửa đất"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnSeedTrayBuyPlot")?.addEventListener("click",()=>{const u=J("farmland_plot");u&&(rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=u,e.refreshAll(),e.showToast(`Thửa đất · ${u.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌱"))}),t.querySelector("#btnSeedTrayBuyFlowerGarden")?.addEventListener("click",()=>{const u=J("burrow_flower_garden");u&&(rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=u,e.refreshAll(),e.showToast(`Vườn hoa · ${u.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌸"))}),t.querySelector("#btnSeedTrayOpenGardenShop")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),ds(e,"garden")}),t.querySelector("#btnSeedTrayOpenBarn")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),ds(e,"barn")}),t.querySelector("#btnCloseSeedTray")?.addEventListener("click",()=>{const u=e.activeSeedCropId;if(u&&(e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(u)>0)){const A=e.pendingSowPlotUid;if(e.seedTrayOpen=!1,e.pendingSowPlotUid=null,A){const O=e.sim.state.buildings.find(M=>M.uid===A);if(O&&J(O.itemId)?.isFarmlandPlot&&!O.cropId){const M=e.sim.plantCropOnPlot(O.uid,u),d=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(u)>0;e.activeSeedCropId=M.ok&&d?u:null,e.showToast(M.msg,M.ok?"🌱":"🪙")}}e.refreshAll();return}rt(e),e.refreshAll()})}function il(e){const t=e.root.querySelector("#pastureBrushTray"),n=e.root.querySelector("#btnOpenPastureTray");if(n){const l=e.pastureTrayOpen||!!e.activePastureAnimalId;n.dataset.active=String(l),n.setAttribute("aria-pressed",String(l))}if(!t)return;if(e.photoModeActive||!e.pastureTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(l=>J(l.itemId)?.isAnimalPasturePlot&&!l.pastureAnimalId&&Date.now()>=l.constructEndsAt).length,i=e.sim.state.buildings.filter(l=>J(l.itemId)?.isAnimalPasturePlot).length,a=e.activePastureAnimalId?De[e.activePastureAnimalId]:null,g=Object.values(De).map(l=>{const y=!e.sim.state.sandboxMode&&e.sim.state.level<l.unlockLevel,L=e.activePastureAnimalId===l.id;return`
          <div class="seed-card-slot pasture-card-slot ${y?"locked":""} ${L?"selected":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${y?"locked":""} ${L?"selected":""}"
              data-pasture-brush="${l.id}"
              aria-pressed="${L}"
              ${y?"disabled":""}
            >
              <span class="seed-card-seed-badge ${y?"is-locked":"has-seed"}">
                ${y?`Cấp ${l.unlockLevel}`:`🪙${l.cost.toLocaleString("vi-VN")}`}
              </span>
              <img src="/game/trang-trai-hang-soc/sprites/${l.spritePair[0]}.webp" alt="${p(l.name)}" class="seed-card-img pasture-card-img" />
              <span class="seed-card-name">${p(l.name)}</span>
              <span class="seed-card-meta">${de(l.cycleSec)} · +🪙${l.sellValue}</span>
            </button>
          </div>
        `}).join("");t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?p(a.name):"Chăn Thả"}</span>
            <span class="seed-tray-sub">Trống ${s}/${i}</span>
          </div>
          <button id="btnPastureTrayBuyPlot" type="button" class="brass-btn" title="Đặt Đồng Cỏ (${(J("burrow_animal_pasture")?.cost??4500).toLocaleString("vi-VN")} Sickle)">
            + Đồng cỏ 🪙${(J("burrow_animal_pasture")?.cost??4500).toLocaleString("vi-VN")}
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
      <div class="seed-tray-scroll pasture-tray-scroll">${g}</div>
    `;const o=e.sim.state.buildings.filter(l=>J(l.itemId)?.isAnimalPasturePlot).map(l=>l.uid),r=t.querySelector("#btnPastureFeedAll"),c=t.querySelector("#btnPastureCollectAll"),b=Date.now(),S=e.sim.state.buildings.filter(l=>J(l.itemId)?.isAnimalPasturePlot&&l.pastureAnimalId&&l.pastureReadyAt&&b<l.pastureReadyAt&&!l.pastureFedBoost).length,I=e.sim.state.buildings.filter(l=>J(l.itemId)?.isAnimalPasturePlot&&l.pastureAnimalId&&l.pastureReadyAt&&b>=l.pastureReadyAt).length;r&&(r.disabled=S===0,r.textContent=`Cho ăn tất cả${S?` (${S})`:""}`,r.addEventListener("click",()=>{const l=e.sim.batchFeedAnimalPastures(o);e.showToast(l.msg,l.ok?"🌾":"✨"),e.refreshAll()})),c&&(c.disabled=I===0,c.textContent=`Thu hoạch tất cả${I?` (${I})`:""}`,c.addEventListener("click",()=>{const l=e.sim.batchHarvestAnimalPastures(o);e.showToast(l.msg,l.ok?"🐾":"✨"),e.refreshAll()})),t.querySelectorAll("[data-pasture-brush]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.pastureBrush,L=De[y];if(!L)return;const H=e.pendingStockPastureUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(e.pendingStockPastureUid=null,e.pastureTrayOpen=!1,e.inspectSelection=null,H){const w=e.sim.state.buildings.find(f=>f.uid===H);if(w&&J(w.itemId)?.isAnimalPasturePlot&&!w.pastureAnimalId){const f=e.sim.stockAnimalOnPasture(w.uid,y);e.activePastureAnimalId=null,e.showToast(f.msg,f.ok?L.emoji:"🪙"),e.refreshAll();return}}e.activePastureAnimalId=y,e.refreshAll(),e.showToast(`${L.name} · ${L.cost.toLocaleString("vi-VN")} Sickle/ô`,L.emoji)})}),t.querySelector("#btnPastureTrayMovePlot")?.addEventListener("click",()=>{const l=e.pendingStockPastureUid,y=l?e.sim.state.buildings.find(H=>H.uid===l):void 0;if(!y||y.isIndestructible)return;const L=J(y.itemId);ft(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=y.uid,e.rotation=y.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${L?.name??"Đồng cỏ"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnPastureTrayBuyPlot")?.addEventListener("click",()=>{const l=J("burrow_animal_pasture");l&&(ft(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=l,e.refreshAll(),e.showToast(`Đồng cỏ · ${l.cost.toLocaleString("vi-VN")} Sickle/ô`,"🐾"))}),t.querySelector("#btnPastureTrayOpenBarn")?.addEventListener("click",()=>{e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.refreshAll(),ds(e,"barn")}),t.querySelector("#btnClosePastureTray")?.addEventListener("click",()=>{ft(e),e.refreshAll()})}function ol(e){const t=e.root.querySelector("#workshopDialogContent");if(!t)return;const n=e.sim.state,s=Date.now();if((n.supply.activeBrew?.goodId??null)!==e.lastWsBrewId){te(e);return}if(e.activeWorkshopTab==="cargo"){const a=n.supply.cargoCrates.map(g=>`${g.id}:${g.fulfilled?1:0}:${g.helpRequestedAt?1:0}:${g.helpedByNeighborName??""}`).join("|");if(t.dataset.cargoSig&&t.dataset.cargoSig!==a){te(e);return}if(Js(t,e,s)){te(e);return}}if(e.activeWorkshopTab==="market"&&Js(t,e,s)){te(e);return}if(e.activeWorkshopTab==="brew"){const a=t.querySelector("#btnWsQuickHerb");if(a){const r=Math.max(0,Math.ceil((2e4-(s-(n.supply.lastHerbPlotHarvestAt||0)))/1e3)),c=r===0||n.sandboxMode;a.classList.toggle("gold-cta",c),a.textContent=c?"🌿 Hái Thảo Dược":`🌱 (${de(r)})`}const g=t.querySelector("[data-ws-brew-left]");if(g&&n.supply.activeBrew){const r=qt.find(b=>b.id===n.supply.activeBrew?.goodId),c=Math.max(0,Math.ceil((n.supply.activeBrew.endsAt-s)/1e3));r&&(g.textContent=`🔥 ${r.emoji} ${r.name} (còn ${ne(c)})`)}const o=t.querySelector("[data-ws-buff-banner]");if(o){const r=Math.max(0,Math.ceil(((n.supply.butterbeerBoostEndsAt||0)-s)/1e3)),c=Math.max(0,Math.ceil(((n.supply.felixBoostEndsAt||0)-s)/1e3));if(r<=0&&c<=0)o.classList.add("hidden");else{o.classList.remove("hidden");const b=[];r>0&&b.push(`🍻 +85% Sickle (${ne(r)})`),c>0&&b.push(`🧪 +35%XP (${ne(c)})`),o.textContent=`✨ ${b.join(" • ")}`}}}}const Xt=new WeakMap;let je=5;function po(e,t){Xt.set(e,t),e.dataset.wsDelegated!=="1"&&(e.dataset.wsDelegated="1",e.addEventListener("change",n=>{const s=Xt.get(e);if(!s)return;const i=n.target;i&&i.id==="selStandItem"&&(s.selectedStandItemId=i.value,te(s))}),e.addEventListener("click",n=>{const s=Xt.get(e);if(!s)return;const a=n.target?.closest("button");if(!a||a.disabled)return;const g=s.sim.state;if(a.dataset.pouchHint){s.showToast(a.dataset.pouchHint,a.dataset.pouchIcon||"✨");return}if(!oo(a,s,()=>te(s))){if(a.dataset.wsTab){s.activeWorkshopTab=a.dataset.wsTab,te(s),e.querySelector(`[data-ws-tab="${s.activeWorkshopTab}"]`)?.scrollIntoView?.({block:"nearest",inline:"nearest",container:"nearest"});return}if(a.dataset.openFeastTab){const o=a.dataset.openFeastTab==="fair"?"fair":"feast";s.root.querySelector("#workshopDialog")?.close(),s.openHarvestFeastDialog(o);return}if(a.dataset.starAlchemy){const o=a.dataset.starAlchemy,r=s.sim.transmuteMagicStars(o);s.showToast(r.msg,r.ok?"🌟":"🔒"),te(s),s.refreshHeader();return}if(a.dataset.sellSpotlight){const o=a.dataset.sellSpotlight==="good"?"good":"crop",r=s.sim.sellMarketSpotlightLot(o);r.ok||s.showToast(r.msg,"🎪"),te(s),s.refreshHeader();return}if(a.dataset.claimMarketDeal){const o=s.sim.fulfillMarketFairDeal(a.dataset.claimMarketDeal);o.ok||s.showToast(o.msg,"🎪"),te(s),s.refreshHeader();return}if(a.id==="btnRerollMarketFair"){const o=s.sim.rerollMarketFairDeals();o.ok||s.showToast(o.msg,"🎪"),te(s);return}if(!wa(a,s,()=>te(s))){if(a.id==="btnUpgradeFarmBarn"){const o=s.sim.upgradeFarmBarn();s.showToast(o.msg,o.ok?"🏡":"🔌"),te(s),s.refreshHeader();return}if(a.id==="btnCraftPhoenixTalisman"){const o=s.sim.craftPhoenixTalismanFromBarn();s.showToast(o.msg,o.ok?"🔥":"🧺"),te(s),s.refreshHeader();return}if(a.dataset.sellFarmItem){const o=s.sim.sellFarmItemFromBarn(a.dataset.sellFarmItem,1);o.ok||s.showToast(o.msg,"🧺"),te(s),s.refreshHeader();return}if(a.id==="btnWsQuickHerb"){const o=s.sim.quickHarvestHerbs();s.showToast(o.msg,o.ok?"🌿":"⏳"),te(s);return}if(a.id==="btnWsSpeedBrew"){s.sim.speedUpBrewing()&&te(s);return}if(a.dataset.brewGood){const o=s.sim.startBrewing(a.dataset.brewGood);s.showToast(o.msg,o.ok?"🧪":"⚠️"),te(s);return}if(a.dataset.useGood){const o=a.dataset.useGood,r=s.sim.useCraftedGood(o);r.ok?o==="dragon_firework"?s.root.querySelector("#workshopDialog")?.close():te(s):s.showToast(r.msg,"⚠️");return}if(a.dataset.fulfillCrate){const o=s.sim.fulfillCargoCrate(a.dataset.fulfillCrate);s.showToast(o.msg,o.ok?"📦":"⚠️"),te(s),s.refreshHeader();return}if(a.dataset.departCargoTrain){s.sim.checkAndDepartCargoTrain().departed&&(s.sim.saveToStorage(),s.sim.onUiChange?.()),te(s),s.refreshHeader();return}if(a.dataset.helpCargoCrate){const o=s.sim.requestCargoCrateHelp(a.dataset.helpCargoCrate);s.showToast(o.msg,o.ok?"🤝":"🚂"),te(s),s.refreshHeader();return}if(a.dataset.gotoBrew!==void 0){s.activeWorkshopTab="brew",te(s);return}if(a.dataset.jumpCargoItem){const o=a.dataset.jumpCargoItem;s.root.querySelector("#workshopDialog")?.close(),s.jumpToMissingFarmItem(o);return}if(a.dataset.activateHelper){const o=a.dataset.activateHelper,r=s.sim.activateFarmHelper(o);s.showToast(r.msg,r.ok?"🧙":"🪙"),te(s),s.refreshHeader();return}if(a.dataset.standTier){s.selectedStandPriceTier=a.dataset.standTier,te(s);return}if(a.dataset.standQtyCap){const o=Number(a.dataset.standQtyCap);(o===1||o===3||o===5||o===10)&&(je=o,te(s));return}if(a.dataset.standList){const o=Number(a.dataset.standList),r=s.sim.getFarmItemCount(s.selectedStandItemId),c=Math.max(1,Math.min(je,g.sandboxMode?je:r)),b=s.sim.listOnRoadsideStand(o,s.selectedStandItemId,c,s.selectedStandPriceTier);s.showToast(b.msg,b.ok?"🧺":"⚠️"),te(s),s.refreshHeader();return}if(a.dataset.standAdvertise){const o=Number(a.dataset.standAdvertise),r=s.sim.advertiseRoadsideStandSlot(o);s.showToast(r.msg,r.ok?"📰":"⏳"),te(s);return}if(a.dataset.standClaim){const o=Number(a.dataset.standClaim),r=s.sim.claimRoadsideStandSlot(o);s.showToast(r.msg,r.ok?"🪙":"🧺"),te(s),s.refreshHeader();return}if(a.dataset.visitorAccept){const o=s.sim.acceptFarmVisitorOffer(a.dataset.visitorAccept);o.ok||s.showToast(o.msg,"🧺"),te(s),s.refreshHeader();return}if(a.dataset.visitorDismiss){const o=s.sim.dismissFarmVisitorOffer(a.dataset.visitorDismiss);o.ok||s.showToast(o.msg,"🦉"),te(s);return}if(a.dataset.newspaperBuy){const o=s.sim.buyNewspaperClassifiedAd(a.dataset.newspaperBuy);o.ok||s.showToast(o.msg,"🪙"),te(s),s.refreshHeader();return}if(a.id==="btnNewspaperRefreshEarly"){const o=s.sim.refreshDailyProphetNewspaperEarly();o.ok||s.showToast(o.msg,"⏳"),te(s),s.refreshHeader()}}}}))}function go(e,t){if(t.activeWorkshopTab!=="barn"||e.dataset.activeWsTab!=="barn"||!e.querySelector('[data-barn-root="1"]'))return!1;const n=t.sim.state,s=Date.now(),i=t.sim.ensureFarmBarn(),a=t.sim.getEffectiveBarnCapacity(),g=t.sim.getBarnTotalUsed(),o=t.sim.ensureMarketFairState(),r=Math.max(0,Math.floor(n.herbalCompost??0)),c=Math.max(0,3-o.spotlightLotsSold),b=o.deals.filter(E=>!E.claimed&&(n.sandboxMode||t.sim.getFarmItemCount(E.inputItemId)>=E.inputQty)).length,S=c>0&&(n.sandboxMode||t.sim.getFarmItemCount(o.spotlightCropId)>=2||t.sim.getFarmItemCount(o.spotlightGoodId)>=1),I=b+(S?1:0),l=t.sim.ensureRoadsideStand(),y=l.slots.filter(E=>!!(E.itemId&&E.soldAt)).length,L=l.slots.filter(E=>!!E.itemId).length,H=n.supply.cargoCrates.filter(E=>E.fulfilled).length,w=t.sim.activeSynergies.activeIds.size,f=(E,_)=>{const F=e.querySelector(E);F&&F.textContent!==_&&(F.textContent=_)},x=g.toLocaleString("vi-VN"),B=a.toLocaleString("vi-VN");f("#wsTabBarn .nb-tab-badge",`${x}/${B}`),f("#wsTabStand .nb-tab-badge",y>0?`${y} xong`:`${L}/${l.slots.length}`),f("#wsTabMarket .nb-tab-badge",I>0?`${I} sẵn`:`${c}/3`),f("#wsTabCargo .nb-tab-badge",`${H}/3`),f("#wsTabSynergy .nb-tab-badge",`${w}/12`);const u=t.sim.getHayDayWheatingProgress(),A=e.querySelector("[data-wheating-meter]");A&&(A.innerHTML=`<span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${u.current}/${u.threshold}</span><span class="hs-glance-chip">🎁 ${Z("ui_icon_muggle_plug")}${Z("res_herb")}${Z("ui_icon_herb_elixir")}${Z("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${u.totalDrops}</span>`);const O=Math.min(100,Math.round(g/Math.max(1,a)*100)),M=t.sim.getBarnUpgradeCostInfo(),d=M.maxCapacity.toLocaleString("vi-VN"),h=`+${M.slotsGain.toLocaleString("vi-VN")} Ô`,m=M.isMaxed?`✓ Tối đa ${d} Ô`:n.sandboxMode?`${h} (Miễn phí)`:M.hasPlug?`${h} (1 🔌 + ${M.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`${h} (${M.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,k=M.isMaxed?`🔌 ×${M.plugsInBarn} · Đạt tối đa ${d} ô`:M.hasPlug?`🔌 ×${M.plugsInBarn} · Tối đa ${d} ô`:`🔌 ×0 (bù +${M.plugShortageBuyout.toLocaleString("vi-VN")} Sickle) · Tối đa ${d} ô`;f("[data-barn-cap-label]",`🏡 Kho Đỏ (${x}/${B})`),f("[data-barn-sub-meta]",`🦉 ${i.ordersDelivered} · ${k}`);const D=e.querySelector("[data-barn-cap-bar]");D&&(D.style.width=`${O}%`);const R=e.querySelector("#btnUpgradeFarmBarn");R&&(R.disabled=!M.canAfford,R.textContent=m,R.style.opacity=M.canAfford?"":"0.55",R.style.cursor=M.canAfford?"":"not-allowed");const N=t.sim.getPhoenixTalismanCount(),U=t.sim.getPhoenixTalismanDailyStatus(),v=t.sim.getCraftablePhoenixBarnGood(),P=v?ce(v):null,C=n.sandboxMode||N<We&&!!v&&n.galleons>=Dt,q={dew:n.sandboxMode?"∞":`×${Math.max(0,Math.floor(n.morningDewPhials??0))}`,compost:n.sandboxMode?"∞":`×${r}`,sand:n.sandboxMode?"∞":`×${Math.max(0,Math.floor(n.timeSand??0))}`,plug:n.sandboxMode?"∞":`×${M.plugsInBarn}`,talisman:n.sandboxMode?"∞":`${N}/${We}`,tokens:`×${Math.max(0,Math.floor(t.sim.ensureNeighborSocial().friendshipTokens??0))}`};for(const[E,_]of Object.entries(q))f(`[data-pouch-id="${E}"] [data-pouch-qty]`,_);const $=t.sim.getStarAlchemySummary(s),V=e.querySelector("[data-star-alchemy-root]");if(V){if(V.dataset.alchemyUnlocked==="1"!==$.unlocked)return!1;if(f("[data-star-alchemy-stars]",n.sandboxMode?"∞":$.starsAvailable.toLocaleString("vi-VN")),$.unlocked)for(const _ of $.recipes){const F=V.querySelector(`[data-star-alchemy="${_.def.id}"]`);if(!F)continue;F.disabled=!_.canTransmute,F.classList.toggle("is-ready",_.canTransmute);const G=F.querySelector("[data-alchemy-quota]");G&&(G.textContent=_.atResourceCap?`Đầy ${_.currentResourceQty}/${_.resourceCap}`:`${_.remainingToday}/${_.def.dailyLimit} lượt`)}}const z=e.querySelector("[data-helper-status]");z&&(i.farmHelperEndsAt&&i.farmHelperEndsAt>s?z.innerHTML=`<span class="hs-glance-chip is-ok">✓ Trực ${de(Math.ceil((i.farmHelperEndsAt-s)/1e3))}</span>`:z.innerHTML='<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>');const j=e.querySelector('[data-activate-helper="free_daily"]');j&&i.farmHelperFreeDayKey===hs()&&j.remove();const Q=e.querySelector("[data-talisman-title]");Q&&(Q.innerHTML=`${Z("beast_phoenix")} Bùa Phượng Hoàng (${n.sandboxMode?"∞":`${N}/${We}`})`),f("[data-talisman-sub]",`Hôm nay: ${U.usedCount}/${U.maxDaily} môn`);const T=e.querySelector("#btnCraftPhoenixTalisman");return T&&(T.disabled=!C,T.innerHTML=`${Z("beast_phoenix")} Rèn +1 (${P?`1 ${p(P.name)}`:"1 Đặc sản"} + ${Dt.toLocaleString("vi-VN")} Sickle)`),e.querySelectorAll("[data-barn-card]").forEach(E=>{const _=E.dataset.barnCard,F=t.sim.getFarmItemCount(_),G=F>0||n.sandboxMode;E.classList.toggle("in-stock",F>0),E.classList.toggle("empty",F<=0);const K=E.querySelector("[data-barn-qty]"),X=`×${n.sandboxMode?"∞":F}`;K&&K.textContent!==X&&(K.textContent=X,E.classList.remove("is-patched-pop"),E.offsetWidth,E.classList.add("is-patched-pop"));const se=E.querySelector("[data-sell-farm-item]");se&&(se.disabled=!G,se.classList.toggle("gold-cta",G))}),!0}function te(e){const t=e.root.querySelector("#workshopDialogContent");if(!t)return;po(t,e);const n=e.sim.state;if(!e.sim.isVisitingNeighbor&&n.supply.cargoCrates.length>0&&n.supply.cargoCrates.every(d=>d.fulfilled)&&e.sim.checkAndDepartCargoTrain().departed&&(e.sim.saveToStorage(),e.refreshHeader()),go(t,e))return;const s=t.dataset.activeWsTab??"",i=pt(t),a=Date.now();e.lastWsBrewId=n.supply.activeBrew?.goodId??null;const g=e.sim.activeSynergies.activeIds.size,o=n.supply.cargoCrates.filter(d=>d.fulfilled).length,r=e.sim.ensureFarmBarn(),c=e.sim.getEffectiveBarnCapacity(),b=e.sim.getBarnTotalUsed(),S=e.sim.ensureMarketFairState(),I=Math.max(0,Math.floor(n.herbalCompost??0)),l=Math.max(0,3-S.spotlightLotsSold),y=S.deals.filter(d=>!d.claimed&&(n.sandboxMode||e.sim.getFarmItemCount(d.inputItemId)>=d.inputQty)).length,L=l>0&&(n.sandboxMode||e.sim.getFarmItemCount(S.spotlightCropId)>=2||e.sim.getFarmItemCount(S.spotlightGoodId)>=1),H=y+(L?1:0),w=e.sim.ensureRoadsideStand(),f=w.slots.filter(d=>!!(d.itemId&&d.soldAt)).length,x=w.slots.filter(d=>!!d.itemId).length,B=vs(e.sim),u=ra(e.sim),A=ca(u),O=`
      <div class="workshop-tabs" role="tablist" aria-label="Kho, Sạp Ngõ, Chợ Phiên, Quầy Cân, Hầm Mỏ &amp; Xưởng">
        <button type="button" role="tab" id="wsTabBarn" data-ws-tab="barn" data-active="${e.activeWorkshopTab==="barn"}" aria-selected="${e.activeWorkshopTab==="barn"}" class="brass-btn">
          <span class="nb-tab-ico">🏡</span> Kho <span class="nb-tab-badge">${b.toLocaleString("vi-VN")}/${c.toLocaleString("vi-VN")}</span>
        </button>
        <button type="button" role="tab" id="wsTabGarden" data-ws-tab="garden" data-active="${e.activeWorkshopTab==="garden"}" aria-selected="${e.activeWorkshopTab==="garden"}" class="brass-btn">
          <span class="nb-tab-ico">✨</span> <span class="hs-long">Quầy Cân</span><span class="hs-short">Đột biến</span> <span class="nb-tab-badge">${B.trophyHarvests.length}</span>
        </button>
        <button type="button" role="tab" id="wsTabMine" data-ws-tab="mine" data-active="${e.activeWorkshopTab==="mine"}" aria-selected="${e.activeWorkshopTab==="mine"}" class="brass-btn">
          <span class="nb-tab-ico">⛏</span> <span class="hs-long">Mỏ &amp; Rèn</span><span class="hs-short">Mỏ</span> <span class="nb-tab-badge">${u.mineStamina}/${A}</span>
        </button>
        <button type="button" role="tab" id="wsTabStand" data-ws-tab="stand" data-active="${e.activeWorkshopTab==="stand"}" aria-selected="${e.activeWorkshopTab==="stand"}" class="brass-btn">
          <span class="nb-tab-ico">🧺</span> <span class="hs-long">Sạp Ngõ</span><span class="hs-short">Sạp</span> <span class="nb-tab-badge">${f>0?`${f} xong`:`${x}/${w.slots.length}`}</span>
        </button>
        <button type="button" role="tab" id="wsTabMarket" data-ws-tab="market" data-active="${e.activeWorkshopTab==="market"}" aria-selected="${e.activeWorkshopTab==="market"}" class="brass-btn">
          <span class="nb-tab-ico">🎪</span> <span class="hs-long">Chợ Phiên</span><span class="hs-short">Chợ</span> <span class="nb-tab-badge">${H>0?`${H} sẵn`:`${l}/3`}</span>
        </button>
        <button type="button" role="tab" id="wsTabCargo" data-ws-tab="cargo" data-active="${e.activeWorkshopTab==="cargo"}" aria-selected="${e.activeWorkshopTab==="cargo"}" class="brass-btn">
          <span class="nb-tab-ico">🚂</span> Tàu <span class="nb-tab-badge">${o}/3</span>
        </button>
        <button type="button" role="tab" id="wsTabBrew" data-ws-tab="brew" data-active="${e.activeWorkshopTab==="brew"}" aria-selected="${e.activeWorkshopTab==="brew"}" class="brass-btn">
          <span class="nb-tab-ico">🧪</span> <span class="hs-long">Vạc Phép</span><span class="hs-short">Vạc</span>
        </button>
        <button type="button" role="tab" id="wsTabSynergy" data-ws-tab="synergy" data-active="${e.activeWorkshopTab==="synergy"}" aria-selected="${e.activeWorkshopTab==="synergy"}" class="brass-btn">
          <span class="nb-tab-ico">🌟</span> Combo <span class="nb-tab-badge">${g}/12</span>
        </button>
      </div>
    `;let M="";if(e.activeWorkshopTab==="barn"){const d=Math.min(100,Math.round(b/Math.max(1,c)*100)),h=e.sim.getBarnUpgradeCostInfo(),m=h.maxCapacity.toLocaleString("vi-VN"),k=`+${h.slotsGain.toLocaleString("vi-VN")} Ô`,D=h.isMaxed?`✓ Tối đa ${m} Ô`:n.sandboxMode?`${k} (Miễn phí)`:h.hasPlug?`${k} (1 🔌 + ${h.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`${k} (${h.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,R=h.isMaxed?`🔌 ×${h.plugsInBarn} · Đạt tối đa ${m} ô`:h.hasPlug?`🔌 ×${h.plugsInBarn} · Tối đa ${m} ô`:`🔌 ×0 (bù +${h.plugShortageBuyout.toLocaleString("vi-VN")} Sickle) · Tối đa ${m} ô`,N=ce(S.spotlightCropId),U=ce(S.spotlightGoodId),v=E=>E.map(_=>{const F=ce(_),G=e.sim.getFarmItemCount(_),K=e.sim.isItemMarketSpotlight(_);return`
              <div class="barn-stock-card ${G>0?"in-stock":"empty"}" data-barn-card="${_}">
                <img src="${F.iconSrc}" alt="${p(F.name)}" class="barn-stock-img" />
                <div class="barn-stock-name">${p(F.name)} ${K?'<span class="owl-spotlight-tag">🎪 Tiêu điểm</span>':""}</div>
                <div class="barn-stock-qty"><strong data-barn-qty>×${n.sandboxMode?"∞":G}</strong></div>
                <button
                  type="button"
                  class="brass-btn ${G>0||n.sandboxMode?"gold-cta":""}"
                  data-sell-farm-item="${_}"
                  ${G<=0&&!n.sandboxMode?"disabled":""}
                  style="width:100%;padding:4px 8px;font-size:12px;"
                >
                  🪙 +${F.sellValue} Sickle
                </button>
              </div>
            `}).join(""),P=e.sim.getPhoenixTalismanCount(),C=e.sim.getPhoenixTalismanDailyStatus(),q=e.sim.getCraftablePhoenixBarnGood(),$=q?ce(q):null,V=n.sandboxMode||P<We&&!!q&&n.galleons>=Dt,z=Math.max(0,Math.floor(n.morningDewPhials??0)),j=Math.max(0,Math.floor(n.timeSand??0)),Q=Math.max(0,Math.floor(e.sim.ensureNeighborSocial().friendshipTokens??0)),T=[{id:"dew",icon:"💧",iconMarkup:Z("ui_icon_herb_elixir"),label:"Sương Mai",qty:n.sandboxMode?"∞":`×${z}`,hint:"Bình Sương Mai rút ngắn 15 phút giờ chờ xây dựng, ruộng & đồng cỏ — kiếm từ Hộp Mười Vụ, Hộp Quà Đồi Sương, Quà Dân Làng, Mốc Lễ Hội & Bách Khoa!"},{id:"compost",icon:"🌿",iconMarkup:Z("res_herb"),label:"Phân Ủ",qty:n.sandboxMode?"∞":`×${I}`,hint:"Phân Ủ Thảo Dược tăng +2 sản lượng thu hoạch & phục hồi đất/cây táo — kiếm từ Sạp Tiêu Điểm, Đơn Cú Tiêu Điểm, Hộp Mười Vụ & Kiện Hàng Chung!"},{id:"sand",icon:"⏳",iconMarkup:Z("res_time_sand"),label:"Cát",qty:n.sandboxMode?"∞":`×${j}`,hint:"Cát Xoay Thời Gian rút ngắn giờ chờ chế biến tại xưởng — kiếm từ Đại Tiệc, Chợ Phiên, Thành Tựu & Kiện Hàng Chung!"},{id:"plug",icon:"🔌",iconMarkup:Z("ui_icon_muggle_plug"),label:"Phích Cắm",qty:n.sandboxMode?"∞":`×${h.plugsInBarn}`,hint:"Phích Cắm Muggle mở rộng sức chứa Kho Đỏ — kiếm từ Đơn Cú, Kỷ Vật Ông Arthur & Thương Vụ Chợ Phiên!"},{id:"talisman",icon:"🌟",iconMarkup:Z("beast_phoenix"),label:"Bùa",qty:n.sandboxMode?"∞":`${P}/${We}`,hint:"Bùa Phượng Hoàng vượt nhanh 1 màn khảo thí — rèn ngay tại Kho Đỏ, nhận từ Đơn Cú, Rương Tình Bạn & Điểm Danh 7 Ngày!"},{id:"tokens",icon:"🍀",iconMarkup:Z("res_clover_luck"),label:"Tình Bạn",qty:`×${Q}`,hint:"Huy Hiệu Tình Bạn (gom 10 cái mở Rương Tình Bạn) — kiếm từ Thăm Bạn Cổng Floo, Thả Tim, Kiện Hàng Chung & Bưu Thiếp!"}];M=`
        <div class="barn-header-card" data-barn-root="1">
          <div class="barn-head-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="barn-head-text">
              <div class="hs-card-title" data-barn-cap-label>🏡 Kho Đỏ (${b.toLocaleString("vi-VN")}/${c.toLocaleString("vi-VN")})</div>
              <div data-barn-sub-meta style="font-size:12px;font-weight:700;opacity:0.86;">
                🦉 ${r.ordersDelivered} · ${R}
              </div>
            </div>
            <button
              id="btnUpgradeFarmBarn"
              type="button"
              class="owl-green-send-btn"
              ${h.canAfford?"":"disabled"}
              style="padding:7px 14px;font-size:13px;${h.canAfford?"":"opacity:0.55;cursor:not-allowed;"}"
            >
              ${D}
            </button>
          </div>
          <div class="quest-bar" style="height:8px;margin-top:8px;">
            <div class="quest-bar-fill" data-barn-cap-bar style="width:${d}%"></div>
          </div>
          ${(()=>{const E=e.sim.getHayDayWheatingProgress();return`<div class="hs-glance-strip" data-wheating-meter style="margin-top:6px;" title="Mỗi ${E.threshold} lần thu hoạch ruộng rơi ngẫu nhiên Phích Cắm, Phân Ủ, Sương Mai hoặc Cát Thời Gian"><span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${E.current}/${E.threshold}</span><span class="hs-glance-chip">🎁 ${Z("ui_icon_muggle_plug")}${Z("res_herb")}${Z("ui_icon_herb_elixir")}${Z("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${E.totalDrops}</span></div>`})()}
        </div>

        <div class="hs-utility-pouch" role="group" aria-label="Túi Vật Tư Phép Thuật — bấm từng món xem cách kiếm">
          <div class="hs-utility-pouch-head">
            <span>${Z("ui_icon_suitcase")} Túi Vật Tư Phép Thuật</span>
            <span class="hs-glance-chip" title="Chạm từng vật tư để xem nguồn kiếm nhanh">💡 Chạm xem nguồn</span>
          </div>
          <div class="hs-utility-pouch-grid">
            ${T.map(E=>`
                <button
                  type="button"
                  class="hs-pouch-chip"
                  data-pouch-id="${E.id}"
                  data-pouch-hint="${p(E.hint)}"
                  data-pouch-icon="${E.icon}"
                  title="${p(E.hint)}"
                >
                  <span class="hs-pouch-ico" aria-hidden="true">${E.iconMarkup}</span>
                  <span class="hs-pouch-name">${E.label}</span>
                  <strong class="hs-pouch-qty" data-pouch-qty>${E.qty}</strong>
                </button>`).join("")}
          </div>
        </div>

        ${(()=>{const E=e.sim.getStarAlchemySummary(a),_=n.sandboxMode?"∞":E.starsAvailable.toLocaleString("vi-VN");if(!E.unlocked)return`
              <section class="hs-star-alchemy-card is-locked" data-star-alchemy-root="1" data-alchemy-unlocked="0" aria-label="Đài Tinh Luyện Sao">
                <div class="hs-star-alchemy-head">
                  <span class="hs-star-alchemy-title">${Z("m3_icon_star")} Đài Tinh Luyện Sao</span>
                  <span class="hs-star-alchemy-stars">${Z("ui_lock")} Chưa mở</span>
                </div>
                <div class="hs-star-alchemy-lock-note hs-glance-strip" title="Mở khoá khi đạt 1 trong 3 điều kiện: Cấp 50, mở đủ 10 vùng đất, hoặc vượt Màn 777 ở bất kỳ môn nào">
                  <span class="hs-glance-chip">⭐ Lv.${E.progress.level}/50</span>
                  <span class="hs-glance-chip">🗺️ ${E.progress.zonesUnlocked}/${Ke.length} vùng</span>
                  <span class="hs-glance-chip">👑 ${E.progress.maxClearedStage}/777 màn</span>
                </div>
              </section>
            `;const F=E.recipes.map(G=>{const K=G.atResourceCap?`Đầy ${G.currentResourceQty}/${G.resourceCap}`:`${G.remainingToday}/${G.def.dailyLimit} lượt`,X=G.atResourceCap?`${G.def.nameVi} đã đạt giới hạn tối đa (${G.resourceCap})`:G.atDailyCap?`Đã hết lượt tinh luyện ${G.def.nameVi} hôm nay`:`Đổi ${G.def.starCost} Sao Phép Thuật lấy ${G.def.rewardLabelVi}`;return`
                <button
                  type="button"
                  class="hs-star-alchemy-btn ${G.canTransmute?"is-ready":""}"
                  data-star-alchemy="${G.def.id}"
                  ${G.canTransmute?"":"disabled"}
                  title="${p(X)}"
                >
                  <span class="hs-star-alchemy-btn-top">
                    <span class="hs-star-alchemy-ico" aria-hidden="true">${Z(G.def.spriteKey)}</span>
                    <span class="hs-star-alchemy-rew">${p(G.def.rewardLabelVi)}</span>
                  </span>
                  <span class="hs-star-alchemy-btn-meta">
                    <span class="hs-star-alchemy-cost">${Z("m3_icon_star")} ${G.def.starCost}</span>
                    <span class="hs-star-alchemy-quota" data-alchemy-quota>${K}</span>
                  </span>
                </button>
              `}).join("");return`
            <section class="hs-star-alchemy-card" data-star-alchemy-root="1" data-alchemy-unlocked="1" aria-label="Đài Tinh Luyện Sao">
              <div class="hs-star-alchemy-head">
                <span class="hs-star-alchemy-title">${Z("m3_icon_star")} Đài Tinh Luyện Sao</span>
                <span class="hs-star-alchemy-stars hs-glance-strip">
                  <span class="hs-glance-chip is-gold">${Z("m3_icon_star")} <strong data-star-alchemy-stars>${_}</strong></span>
                  <span class="hs-glance-chip" title="Giới hạn lượt tinh luyện làm mới mỗi ngày theo giờ Việt Nam">📅 Theo ngày</span>
                </span>
              </div>
              <div class="hs-star-alchemy-grid">${F}</div>
            </section>
          `})()}

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;white-space:normal;overflow-wrap:break-word;">
            🎪 <strong>Tiêu Điểm Hôm Nay:</strong> ${N.emoji} ${p(N.name)} &amp; ${U.emoji} ${p(U.name)}
          </div>
          <button type="button" class="brass-btn gold-cta" data-ws-tab="market" style="padding:5px 10px;font-size:12px;">
            🎪 Vào Chợ Phiên (+60%)
          </button>
        </div>

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;" title="Tự động tưới luống mới và gom thành phẩm xưởng vào Kho Đỏ">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;">
            <div>🧙 <strong>Phụ Tá Gia Tinh</strong></div>
            <div class="hs-glance-strip" data-helper-status style="margin-top:4px;">${r.farmHelperEndsAt&&r.farmHelperEndsAt>a?`<span class="hs-glance-chip is-ok">✓ Trực ${de(Math.ceil((r.farmHelperEndsAt-a)/1e3))}</span>`:'<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>'}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${r.farmHelperFreeDayKey!==hs()?'<button type="button" class="brass-btn gold-cta" data-activate-helper="free_daily" style="padding:5px 10px;font-size:12px;">🎁 30p Miễn phí</button>':""}
            <button type="button" class="brass-btn" data-activate-helper="feast_points" style="padding:5px 10px;font-size:12px;">🍁 2h (20 điểm)</button>
            <button type="button" class="brass-btn" data-activate-helper="sickle" style="padding:5px 10px;font-size:12px;">🪙 2h (${Ln.toLocaleString("vi-VN")} Sickle)</button>
          </div>
        </div>

        <div class="barn-talisman-forge">
          <div class="barn-talisman-forge-meta">
            <h3 class="barn-talisman-forge-title" data-talisman-title>
              ${Z("beast_phoenix")} Bùa Phượng Hoàng (${n.sandboxMode?"∞":`${P}/${We}`})
            </h3>
            <div class="barn-talisman-forge-sub" data-talisman-sub style="margin-top:2px;">
              Hôm nay: ${C.usedCount}/${C.maxDaily} môn
            </div>
          </div>
          <button
            id="btnCraftPhoenixTalisman"
            type="button"
            class="brass-btn pa-tool-btn talisman"
            ${V?"":"disabled"}
            style="padding:8px 12px;font-size:12px;"
          >
            ${Z("beast_phoenix")} Rèn +1 (${$?`1 ${p($.name)}`:"1 Đặc sản"} + ${Dt.toLocaleString("vi-VN")} Sickle)
          </button>
        </div>

        <h3 class="hs-section-title" style="margin:12px 0 6px;">Nông sản (${Object.keys(ye).length})</h3>
        <div class="barn-stock-grid">
          ${v(Object.keys(ye))}
        </div>

        <h3 class="hs-section-title" style="margin:14px 0 6px;">Đặc sản (${Object.keys(Ve).length})</h3>
        <div class="barn-stock-grid">
          ${v(Object.keys(Ve))}
        </div>
      `}else if(e.activeWorkshopTab==="stand"){const h=[...Object.keys(ye),...Object.keys(Ve)].filter(C=>n.sandboxMode||e.sim.getFarmItemCount(C)>0);h.length>0&&!h.includes(e.selectedStandItemId)&&(e.selectedStandItemId=h[0]);const m=ce(e.selectedStandItemId),k=e.sim.getFarmItemCount(e.selectedStandItemId),D=An(e.selectedStandItemId,e.selectedStandPriceTier),R=Math.max(1,Math.min(je,n.sandboxMode?je:k)),N=w.lastAdPublishedAt&&a-w.lastAdPublishedAt<Is?Math.ceil((Is-(a-w.lastAdPublishedAt))/1e3):0,U=e.sim.getFarmVisitors(a),v=e.sim.getDailyProphetNewspaper(a),P=Math.max(0,Math.ceil((v.nextRefreshAt-a)/1e3));M=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <div class="hs-card-title">🧺 Sạp Đầu Ngõ</div>
            <div class="hs-glance-strip" title="Bày nông sản dư lấy Sickle — bấm Đăng báo miễn phí mỗi 3 phút để khách mua nhanh gấp 3 lần">
              <span class="hs-glance-chip">📦 ${w.slots.length} ô · ≤×10</span>
              <span class="hs-glance-chip ${N>0?"":"is-ok"}">📰 ${N>0?de(N):"×3 miễn phí"}</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selStandItem" aria-label="Chọn nông sản bày sạp" style="flex:1;min-width:160px;min-height:38px;padding:4px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:var(--ink);font-weight:700;">
              ${(h.length>0?h:["ottery_wheat"]).map(C=>{const q=ce(C),$=e.sim.getFarmItemCount(C);return`<option value="${C}" ${C===e.selectedStandItemId?"selected":""}>${p(q.name)} (×${n.sandboxMode?"∞":$})</option>`}).join("")}
            </select>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[1,3,5,10].map(C=>`<button type="button" data-stand-qty-cap="${C}" aria-pressed="${je===C}" class="brass-btn ${je===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">×${C}</button>`).join("")}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[["bargain","Giá hời (nhanh)"],["fair","Chuẩn (+15%)"],["premium","Cao (+35%)"]].map(([C,q])=>`<button type="button" data-stand-tier="${C}" data-active="${e.selectedStandPriceTier===C}" aria-pressed="${e.selectedStandPriceTier===C}" class="brass-btn ${e.selectedStandPriceTier===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">${q}</button>`).join("")}
            </div>
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:6px;">
            Lô bày: <strong>${R} × ${p(m.name)}</strong> → <strong>+${D*R} Sickle</strong>${N>0?` · 📰 Đăng báo tiếp sau ${de(N)}`:" · 📰 Sẵn sàng Đăng báo ×3 miễn phí"}
          </div>
        </div>

        <div class="market-deal-grid" style="margin-top:8px;">
          ${w.slots.map(C=>{if(!C.itemId){const Q=n.sandboxMode||k>=1;return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · Trống</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin:4px 0;">Sẵn sàng bày ${R} ${p(m.name)}</div>
                    <button type="button" data-stand-list="${C.slotIndex}" ${Q?"":"disabled"} class="brass-btn ${Q?"gold-cta":""}" style="width:100%;">
                      🧺 Bày bán (+${D*R} Sickle)
                    </button>
                  </div>
                `}const q=ce(C.itemId),$=C.qty*C.unitPrice;if(C.soldAt)return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">${p(C.buyerEmoji??"🍺")} ${p(C.buyerName??"Khách lữ hành")} đã mua!</div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${q.iconSrc}" alt="${p(q.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">${C.qty} × ${p(q.name)}</div>
                    </div>
                    <button type="button" data-stand-claim="${C.slotIndex}" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">
                      🪙 Thu +${$} Sickle
                    </button>
                  </div>
                `;const V=En(C.unitPrice,q.sellValue,!!C.advertised),z=Math.max(1,Math.ceil((C.listedAt+V-a)/1e3)),j=!C.advertised&&(n.sandboxMode||N<=0);return`
                <div class="market-deal-card">
                  <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · ${C.advertised?"📰 Đang lên báo ×3":"Đang rao"}</div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    <img src="${q.iconSrc}" alt="${p(q.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div>
                      <div style="font-size:13px;font-weight:700;">${C.qty} × ${p(q.name)}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">Giá ${$} Sickle · khách ghé ~${de(z)}</div>
                    </div>
                  </div>
                  ${C.advertised?'<div style="font-size:12px;font-weight:700;color:#15803d;">✓ Đã đăng lên Nhật Báo (tốc độ ×3)</div>':`<button type="button" data-stand-advertise="${C.slotIndex}" ${j?"":"disabled"} class="brass-btn ${j?"gold-cta":""}" style="width:100%;font-size:12px;padding:5px 8px;">
                          ${N>0&&!n.sandboxMode?`📰 Chờ ${de(N)}`:"📰 Đăng báo (×3 tốc độ)"}
                        </button>`}
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">🦉 Khách Dạo Cổng</h3>
          <span class="hs-glance-chip is-gold" title="Khách ghé cổng trả giá cao hơn giá gốc từ 18% đến 32%">🪙 +18%~+32%</span>
        </div>
        <div class="market-deal-grid">
          ${U.map(C=>{if(C.arrivesAt&&C.arrivesAt>a){const z=Math.max(1,Math.ceil((C.arrivesAt-a)/1e3));return`
                  <div class="market-deal-card" style="opacity:0.78;">
                    <div class="hs-card-title">🦉 Đang đón vị khách mới...</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;">Sẽ ghé cổng Hang Sóc sau ${ne(z)}</div>
                  </div>
                `}const q=ce(C.itemId),$=e.sim.getFarmItemCount(C.itemId),V=n.sandboxMode||$>=C.qty;return`
                <div class="market-deal-card">
                  <div class="hs-card-title">${p(C.visitorEmoji)} ${p(C.visitorName)}</div>
                  <div style="font-size:12px;color:var(--ink-soft);margin:2px 0 6px;">"${p(C.quoteVi)}"</div>
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${q.iconSrc}" alt="${p(q.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div style="font-size:13px;font-weight:700;">
                      Mua ${C.qty} ${p(q.name)} <span style="opacity:0.8;">(Kho: ${n.sandboxMode?"∞":$})</span>
                    </div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" data-visitor-accept="${p(C.id)}" ${V?"":"disabled"} class="owl-green-send-btn" style="flex:1;padding:6px 8px;font-size:12px;${V?"":"opacity:0.55;"}">
                      ✓ Bán +🪙${C.offerSickle} · +⭐${C.offerXp}
                    </button>
                    <button type="button" data-visitor-dismiss="${p(C.id)}" class="brass-btn" style="padding:6px 10px;font-size:12px;" title="Hẹn dịp khác (đổi khách mới sau 90 giây)">
                      ✕
                    </button>
                  </div>
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">📰 Nhật Báo Tiên Tri — Số #${v.editionId} (đổi sau ${de(P)})</h3>
          <button id="btnNewspaperRefreshEarly" type="button" class="brass-btn" style="padding:4px 10px;font-size:12px;" title="Gọi Cú giao số báo mới sớm (1 Cát)">
            ⏳ Số mới (1 Cát)
          </button>
        </div>
        <div class="market-deal-grid">
          ${v.ads.map(C=>{const q=C.kind==="farm_item"&&C.itemId?`${C.qty} × ${ce(C.itemId).name}`:C.kind==="muggle_plug"?`${C.qty} × 🔌 Bộ Phích Cắm Muggle`:C.kind==="compost"?`${C.qty} × 🌿 Phân Ủ Thảo Dược`:`${C.qty} × 🧪 Bình Sương Mai`,$=C.kind==="farm_item"&&C.itemId?`<img src="${ce(C.itemId).iconSrc}" alt="${p(q)}" style="width:32px;height:32px;object-fit:contain;" />`:`<span style="font-size:24px;line-height:1;">${C.kind==="muggle_plug"?"🔌":C.kind==="compost"?"🌿":"🧪"}</span>`,V=!C.sold&&(n.sandboxMode||n.galleons>=C.priceSickle);return`
                <div class="market-deal-card ${C.sold?"claimed":""}" style="${C.isRareDeal?"border-color:#d97706;":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <div class="hs-card-title">${p(C.sellerEmoji)} ${p(C.sellerName)}</div>
                    ${C.isRareDeal?'<span class="owl-spotlight-tag">✨ Hàng hiếm</span>':""}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    ${$}
                    <div style="font-size:13px;font-weight:700;">${p(q)}</div>
                  </div>
                  <button type="button" data-newspaper-buy="${p(C.id)}" ${V?"":"disabled"} class="brass-btn ${V?"gold-cta":""}" style="width:100%;padding:5px 8px;font-size:12px;">
                    ${C.sold?"✓ Đã mua":`🪙 Mua (${C.priceSickle.toLocaleString("vi-VN")} Sickle)`}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="market"){const d=ce(S.spotlightCropId),h=ce(S.spotlightGoodId),m=e.sim.getFarmItemCount(S.spotlightCropId),k=e.sim.getFarmItemCount(S.spotlightGoodId),D=Math.max(16,Math.round(d.sellValue*2*1.6)+12),R=Math.max(16,Math.round(h.sellValue*1*1.6)+12),N=l>0&&(n.sandboxMode||m>=2),U=l>0&&(n.sandboxMode||k>=1),v=Math.max(0,1-S.rerollsUsed),P=e.sim.ensureCountyFair(a),C=Ts(e,a);M=`
        ${`
        <div class="hs-market-fair-hub-banner" data-market-fair-hub-banner="1">
          <div class="hs-market-fair-hub-copy">
            <div class="hs-market-fair-hub-title" title="Hội Chợ Mùa Gặt &amp; Bảng Đa Nhiệm đã quy tụ về Lễ Hội">
              ${Z("prop_ribbon_unveil")} Hội Chợ &amp; Đa Nhiệm
            </div>
            <div class="hs-market-fair-hub-meta">
              <span class="hs-stat-pill">🎀 ${P.dailyRibbons}/300</span>
              <span class="hs-stat-pill">📅 ${P.calendarStamps}/7 ngày</span>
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
                <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 Kho: ×${n.sandboxMode?"∞":I}</span>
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
              <button type="button" class="brass-btn ${N?"gold-cta":""}" data-sell-spotlight="crop" title="Bán 2 nông sản Tiêu Điểm lấy ${D} Sickle và 1 Phân Ủ" ${N?"":"disabled"} style="width:100%;">
                🪙 +${D} · +1 🌿
              </button>
            </div>

            <div class="market-deal-card">
              <div style="display:flex;align-items:center;gap:8px;">
                <img src="${h.iconSrc}" alt="${p(h.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">1 × ${p(h.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":k}/1</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${U?"gold-cta":""}" data-sell-spotlight="good" title="Bán 1 đặc sản Tiêu Điểm lấy ${R} Sickle và 1 Phân Ủ" ${U?"":"disabled"} style="width:100%;">
                🪙 +${R} · +1 🌿
              </button>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:10px 0 8px;">
          <h3 class="hs-section-title" style="margin:0;">3 Thương Vụ Thương Lái Hogsmeade</h3>
          <button id="btnRerollMarketFair" type="button" class="brass-btn" ${v<=0&&!n.sandboxMode?"disabled":""}>
            🔄 Đổi Sạp (${n.sandboxMode?"∞":`${v}/1`})
          </button>
        </div>

        <div class="market-deal-grid">
          ${S.deals.map($=>{const V=ce($.inputItemId),z=e.sim.getFarmItemCount($.inputItemId),j=!$.claimed&&(n.sandboxMode||z>=$.inputQty),Q=[{label:`🪙 +${$.rewardSickle}`,tip:`Thưởng ${$.rewardSickle} Sickle`},{label:`⭐ +${$.rewardXp}`,tip:`Thưởng ${$.rewardXp} XP`}];if($.rewardCompost&&Q.push({label:`🌿 +${$.rewardCompost}`,tip:`Thưởng ${$.rewardCompost} Phân Ủ Thảo Dược`}),$.rewardSeedCropId&&$.rewardSeedQty){const T=ye[$.rewardSeedCropId];Q.push({label:`🌱 +${$.rewardSeedQty} ${p(T.name)}`,tip:`Tặng ${$.rewardSeedQty} hạt ${p(T.name)}`})}return $.rewardMorningDew&&Q.push({label:`💧 +${$.rewardMorningDew}`,tip:`Thưởng ${$.rewardMorningDew} Bình Sương Mai`}),$.rewardMugglePlug&&Q.push({label:`🔌 +${$.rewardMugglePlug}`,tip:`Thưởng ${$.rewardMugglePlug} Phích Cắm`}),$.rewardTimeSand&&Q.push({label:`⏳ +${$.rewardTimeSand}`,tip:`Thưởng ${$.rewardTimeSand} Cát Xoay Thời Gian`}),`
                <div class="market-deal-card ${$.claimed?"claimed":""}">
                  <div>
                    <div class="hs-card-title" style="margin-bottom:6px;">${$.merchantEmoji} ${p($.merchantName)}</div>
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                      <img src="${V.iconSrc}" alt="${p(V.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">
                        ${p(V.name)} (${n.sandboxMode?"∞":z}/${$.inputQty})
                      </div>
                    </div>
                    <div class="hs-stat-pills">
                      ${Q.map(T=>`<span class="hs-stat-pill" title="${T.tip}">${T.label}</span>`).join("")}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="brass-btn ${j?"gold-cta":""}"
                    data-claim-market-deal="${p($.id)}"
                    title="${$.claimed?"Đã giao dịch thương vụ này hôm nay":`Đổi ${$.inputQty} ${p(V.name)} lấy thương vụ`}"
                    ${$.claimed||!j?"disabled":""}
                    style="width:100%;"
                  >
                    ${$.claimed?"✓ Đã chốt":"🪙 Chốt đơn"}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="brew"){const d=Math.max(0,Math.ceil((2e4-(a-(n.supply.lastHerbPlotHarvestAt||0)))/1e3)),h=Math.max(0,Math.ceil(((n.supply.butterbeerBoostEndsAt||0)-a)/1e3)),m=Math.max(0,Math.ceil(((n.supply.felixBoostEndsAt||0)-a)/1e3)),k=n.supply.activeBrew,D=k?qt.find($=>$.id===k.goodId):void 0,R=k?Math.max(0,Math.ceil((k.endsAt-a)/1e3)):0,N=Math.max(0,n.supply.brewCompletedCount??0),U=N+1,v=n.buildings.some($=>J($.itemId)?.isWorkshopBrewery&&a>=$.constructEndsAt),P=e.sim.activeSynergies.activeIds.has("combo_herb_brewery"),C=N===0?"Mẻ #1 (1h)":N===1?"Mẻ #2 (2h)":N===2?"Mẻ #3 (4h)":`Mẻ #${U} (6h)`,q=["mandrake_leaf","sweet_pumpkin","starlight_dust","magic_cacao"];M=`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div class="hs-card-title">🌿 Luống Thảo Dược</div>
          <button id="btnWsQuickHerb" type="button" class="brass-btn ${d===0||n.sandboxMode?"gold-cta":""}">
            ${d>0&&!n.sandboxMode?`🌱 (${de(d)})`:"🌿 Hái Thảo Dược"}
          </button>
        </div>

        <div class="quest-card-mini" title="Thời gian nấu tăng theo chu kỳ 1h → 2h → 4h → 6h; dựng Xưởng giảm 45%, kích Combo giảm thêm 22%">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-size:13px;font-weight:700;color:var(--brand-strong);">🔥 Nhiệt Vạc · ${C}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip">⏱️ 1→2→4→6h</span>
              <span class="hs-glance-chip ${v?"is-ok":""}">${v?"✓":"🏗️"} −45% Xưởng</span>
              ${P?'<span class="hs-glance-chip is-ok">✓ −22% Combo</span>':""}
            </div>
          </div>
        </div>

        <div class="ingredient-bar">
          ${q.map($=>{const V=os[$],z=n.supply.ingredients[$]??0;return`
                <div class="ingredient-pill">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
                    <span>${V.emoji} ${V.name}</span>
                    <span style="color:#b45309;">×${n.sandboxMode?"∞":z}</span>
                  </div>
                </div>
              `}).join("")}
        </div>

        ${h>0||m>0?`
              <div data-ws-buff-banner="1" class="quest-card-mini" style="font-size:12px;font-weight:700;color:#15803d;">
                ✨ ${h>0?`🍻 +85% Sickle (${ne(h)}) `:""}${m>0?`• 🧪 +35% XP (${ne(m)})`:""}
              </div>
            `:""}

        ${k&&D?`
              <div class="quest-card-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div data-ws-brew-left="1" style="font-size:13px;font-weight:700;color:#6b21a8;">
                    🔥 ${D.emoji} ${p(D.name)} (${ne(R)})
                  </div>
                  <button id="btnWsSpeedBrew" type="button" class="brass-btn gold-cta" style="padding:4px 10px;">
                    ⏳ 1 Cát
                  </button>
                </div>
              </div>
            `:""}

        <div class="grid-2col">
          ${qt.map($=>{const V=n.supply.goods[$.id]??0,z=e.sim.getBrewDurationSec($),j=de(z),Q=Object.entries($.inputs).map(([T,E])=>{const _=os[T],F=n.supply.ingredients[T]??0;return`<span style="color:${n.sandboxMode||F>=(E??0)?"#15803d":"#dc2626"};font-weight:700;">${_.emoji} ${F}/${E}</span>`}).join(" • ");return`
              <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:7px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="hs-card-title">${$.emoji} ${$.name}</span>
                    <span style="font-size:12px;font-weight:700;color:#7c2d12;">×${n.sandboxMode?"∞":V}</span>
                  </div>
                  <div style="font-size:12px;margin:4px 0;">${Q}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" data-brew-good="${$.id}" class="brass-btn gold-cta" style="flex:1;">
                    🔥 Nấu (${j})
                  </button>
                  <button type="button" data-use-good="${$.id}" class="brass-btn" style="flex:1;">
                    ${$.directUseLabel}
                  </button>
                </div>
              </div>
            `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="cargo"){const d=n.supply.cargoCrates.length>0&&n.supply.cargoCrates.every(N=>N.fulfilled),h=Math.max(1,Math.round((240+n.level*40)/5)),m=Math.round(160+n.level*25),k=n.supply.cargoCrates.some(N=>!!(N.helpRequestedAt||N.helpedByNeighborName)),{earlyBirdBannerHtml:D,forecastSectionHtml:R}=to(e,a);M=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="hs-card-title">
              🚂 Tàu #${n.supply.cargoTrainIndex}
            </div>
            <div class="hs-glance-strip" title="Thưởng hoàn tất cả 3 kiện hàng chuyến tàu hiện tại">
              <span class="hs-glance-chip is-gold">🪙 +${h.toLocaleString("vi-VN")}</span>
              <span class="hs-glance-chip">⭐ +${m}</span>
              <span class="hs-glance-chip is-gold">⏳ +2</span>
            </div>
          </div>
          ${D}
          ${d?'<button type="button" data-depart-cargo-train="1" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">🚂 Cho Tàu Xuất Bến Ngay</button>':""}
        </div>

        <div class="crate-grid">
          ${n.supply.cargoCrates.map((N,U)=>{const v=e.sim.getCargoCrateStockInfo(N),P=ce(v.barnItemId),C=qt.find(q=>q.id===N.goodId);return`
                <div class="crate-card ${N.fulfilled?"done":""}">
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#92400e;">
                      <span>#${U+1}</span>
                      <span>${N.fulfilled?"✓":`${n.sandboxMode?"∞":v.haveBarn}/${N.qtyRequired}`}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${P.iconSrc}" alt="${p(P.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div>
                        <div class="hs-card-title">${p(P.name)} ×${N.qtyRequired}</div>
                        ${v.allowBrewEquiv&&C&&v.haveBrew>0?`<div style="font-size:11px;opacity:0.8;">+ ${v.haveBrew} mẻ ${p(C.name)} (Vạc Phép)</div>`:""}
                      </div>
                    </div>
                    <div style="font-size:12px;font-weight:700;color:#15803d;">
                      +${N.rewardSickle} Sickle · +${N.rewardXp} ⭐ · +${N.rewardTimeSand} ⏳
                    </div>
                  </div>
                  ${N.fulfilled?`<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;padding:6px 0;">${N.helpedByNeighborName?`✓ ${p(N.helpedByNeighborEmoji??"🤝")} ${p(N.helpedByNeighborName)} đóng hộ`:"✓ Đã chất"}</div>`:v.canFulfill?`<button type="button" data-fulfill-crate="${p(N.id)}" class="brass-btn gold-cta" style="width:100%;">📦 Chất hàng</button>`:`<div style="display:flex;flex-direction:column;gap:6px;">
                            <button type="button" data-jump-cargo-item="${p(v.barnItemId)}" class="brass-btn gold-cta" style="width:100%;">→ Tìm / Sản xuất</button>
                            ${N.helpRequestedAt?'<div style="font-size:12px;font-weight:700;color:var(--brand-strong);text-align:center;padding:4px 0;">🦉 Đang gọi...</div>':`<button type="button" data-help-cargo-crate="${p(N.id)}" class="brass-btn" style="width:100%;" title="Nhờ hàng xóm đóng hộ kiện hàng này (tối đa 1 kiện mỗi chuyến tàu)" ${k?"disabled":""}>🦉 Nhờ đóng hộ (1/tàu)</button>`}
                            ${v.allowBrewEquiv?'<button type="button" data-goto-brew="1" class="brass-btn" style="width:100%;">🧪 Nấu ở Vạc Phép</button>':""}
                          </div>`}
                </div>
              `}).join("")}
        </div>

        ${R}
      `}else e.activeWorkshopTab==="garden"?M=no(e,a):e.activeWorkshopTab==="mine"?M=io(e,a):M=`
        <div class="grid-2col">
          ${Ai.map(d=>{const h=e.sim.activeSynergies.activeIds.has(d.id),m=d.requiredItems.map(k=>J(k)?.name??k).join(" + ");return`
              <div class="quest-card-mini" style="border-color:${h?"#d97706":"rgba(176, 125, 67, 0.45)"};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="hs-card-title">${d.emoji} ${p(d.name)}</span>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;color:${h?"#15803d":"#78350f"};">
                    ${h?"✓":`≤${d.maxRadius} ô`}
                  </span>
                </div>
                <div style="font-size:12px;font-weight:700;color:#92400e;margin:4px 0;">${m}</div>
                <div style="font-size:12px;font-weight:700;color:#15803d;">
                  +${d.goldBonusPct}% Sickle · +${d.xpBonusPct}% XP
                </div>
              </div>
            `}).join("")}
        </div>
      `;t.innerHTML=O+M,t.dataset.activeWsTab=e.activeWorkshopTab,Qe(t,i,!!(s&&s!==e.activeWorkshopTab)),t.dataset.cargoSig=n.supply.cargoCrates.map(d=>`${d.id}:${d.fulfilled?1:0}:${d.helpRequestedAt?1:0}:${d.helpedByNeighborName??""}`).join("|")}const ea="/game/trang-trai-hang-soc/sprites/",bt=new WeakMap;function ue(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ta(e){switch(e){case"harvest_crop":return"🌾";case"owl_order":return"🦉";case"workshop_batch":return"🥧";case"visitor_sale":return"🪙";case"cargo_crate":return"📦";case"pasture_harvest":return"🐾";case"minigame_win":return"🏆";case"molly_supply":return"🧺"}}function mo(e){switch(e){case"harvest_crop":return{ctaLabel:"→ Ra ruộng",hintVi:"Gợi ý: Thu hoạch các thửa ruộng chín ngoài thung lũng để cộng tiến độ ngay."};case"owl_order":return{ctaLabel:"→ Mở Đơn Cú",hintVi:"Gợi ý: Chuyển sang tab Đơn Cú ngay bên trên để gửi đơn giao hàng."};case"workshop_batch":return{ctaLabel:"→ Ra xưởng",hintVi:"Gợi ý: Thu hoạch mẻ bánh hoặc đặc sản đã chín tại các xưởng chế biến."};case"visitor_sale":return{ctaLabel:"→ Đón khách",hintVi:"Gợi ý: Chạm Khách Ghé Cổng đứng gần Quầy Ven Đường để bán nhanh."};case"cargo_crate":return{ctaLabel:"→ Mở Tàu Hàng",hintVi:"Gợi ý: Mở kho Tàu Tốc Hành để đóng kiện tiếp tế nhận điểm."};case"pasture_harvest":return{ctaLabel:"→ Ra đồng cỏ",hintVi:"Gợi ý: Thu hoạch trứng, sữa, lông tại Đồng Cỏ Thú ngoài trang trại."};case"minigame_win":return{ctaLabel:"→ Chơi Mini Game",hintVi:"Gợi ý: Thắng bất kỳ màn Bùa Gặt hoặc Đại Sảnh Khảo Thí để ghi tiến độ."};case"molly_supply":return{ctaLabel:"→ Vào ván dùng Gói",hintVi:"Gợi ý: Dùng Gói Tiếp Tế Bà Molly trong lúc chơi Mini Game."}}}function bo(e){return!!(e.completedAt||e.objectives.length>0&&e.objectives.every(t=>t.progress>=t.target))}function uo(e){const t=[];return e.rewardSickle>0&&t.push(`<span class="hs-derby-rew-chip is-sickle">🪙 +${e.rewardSickle.toLocaleString("vi-VN")}</span>`),e.rewardPlug&&e.rewardPlug>0&&t.push(`<span class="hs-derby-rew-chip">🔌 +${e.rewardPlug}</span>`),e.rewardCompost&&e.rewardCompost>0&&t.push(`<span class="hs-derby-rew-chip">🌿 +${e.rewardCompost}</span>`),e.rewardDew&&e.rewardDew>0&&t.push(`<span class="hs-derby-rew-chip">🧪 +${e.rewardDew} Sương</span>`),e.rewardSand&&e.rewardSand>0&&t.push(`<span class="hs-derby-rew-chip">⏳ +${e.rewardSand}</span>`),e.rewardTalisman&&e.rewardTalisman>0&&t.push(`<span class="hs-derby-rew-chip is-fire">🔥 +${e.rewardTalisman} Bùa</span>`),e.rewardStars&&e.rewardStars>0&&t.push(`<span class="hs-derby-rew-chip is-star">🌟 +${e.rewardStars}</span>`),t.join("")}function yo(e,t,n){const s=new Set(t),i=ze[ze.length-1]?.pointsRequired??2e3,a=Math.min(100,Math.round(e/Math.max(1,i)*100)),g=ze.filter(S=>s.has(S.tier)).length,o=ze.filter(S=>!s.has(S.tier)&&(n||e>=S.pointsRequired)).length,r=ze.map(S=>{const I=s.has(S.tier),l=n||e>=S.pointsRequired,y=I?"is-claimed":l?"is-ready":"is-locked",L=S.pointsRequired>=1e3?`${(S.pointsRequired/1e3).toFixed(1).replace(/\.0$/,"")}k`:String(S.pointsRequired);return`
      <div class="hs-derby-track-node ${y}">
        <span class="hs-derby-track-dot" aria-hidden="true">${I?"✓":S.tier}</span>
        <span class="hs-derby-track-pts">${L}</span>
      </div>
    `}).join(""),c=ze.map(S=>{const I=s.has(S.tier),l=n||e>=S.pointsRequired,y=!I&&l,L=I?"is-claimed":y?"is-ready":"is-locked",H=S.tier===5?" is-grand":"",w=Math.max(0,S.pointsRequired-e),f=I?'<span class="hs-derby-ms-status is-claimed">✓ Đã nhận</span>':y?`<button type="button" class="hs-derby-btn hs-derby-btn-green hs-derby-ms-claim" data-derby-claim-milestone="${S.tier}">🎁 Nhận</button>`:`<span class="hs-derby-ms-status is-locked">🔒 Còn ${w.toLocaleString("vi-VN")} đ</span>`;return`
      <article class="hs-derby-ms-card ${L}${H}">
        <div class="hs-derby-ms-top">
          <div class="hs-derby-ms-head">
            <span class="hs-derby-ms-tier">Mốc ${S.tier}</span>
            <strong class="hs-derby-ms-title">${ue(S.labelVi)}</strong>
          </div>
          <span class="hs-derby-ms-pts">🏆 ${S.pointsRequired.toLocaleString("vi-VN")} đ</span>
        </div>
        <div class="hs-derby-ms-body">
          <div class="hs-derby-ms-rewards">${uo(S)}</div>
          <div class="hs-derby-ms-cta">${f}</div>
        </div>
      </article>
    `}).join("");return`
    <section class="hs-derby-section hs-derby-milestones" aria-label="5 Rương Mốc Derby">
      <div class="hs-derby-sec-head">
        <h3 class="hs-derby-sec-title">🎁 5 Rương Mốc Derby</h3>
        ${o>0?`<span class="hs-derby-sec-pill is-ready">🎁 ${o} rương chờ mở</span>`:`<span class="hs-derby-sec-pill">${g}/${ze.length} đã nhận</span>`}
      </div>
      <div class="hs-derby-track-wrap">
        <div class="hs-derby-track-bar" role="progressbar" aria-label="Tiến độ Rương Mốc Derby" aria-valuemin="0" aria-valuemax="${i}" aria-valuenow="${Math.min(e,i)}">
          <div class="hs-derby-track-fill" style="width:${a}%"></div>
        </div>
        <div class="hs-derby-track-nodes">${r}</div>
      </div>
      <div class="hs-derby-ms-grid">${c}</div>
    </section>
  `}function vo(e,t,n,s,i){if(!e){const S=n>=s,I=S?i?`Bạn đã hoàn thành toàn bộ ${s}/${s} nhiệm vụ Derby tuần này — thành tích tuyệt vời cho Nhà!`:`Bạn đã hoàn thành đủ ${ns}/${ns} nhiệm vụ tuần này! Có thể mở thêm nhiệm vụ #8 bằng ${pa} ⏳ Cát ở đầu trang.`:"Chọn 1 nhiệm vụ từ bảng 8 việc bên dưới để bắt đầu ghi điểm Derby cho Nhà!";return`
      <section class="hs-derby-section hs-derby-active-sec" aria-label="Nhiệm Vụ Đang Làm">
        <div class="hs-derby-sec-head">
          <h3 class="hs-derby-sec-title">⭐ Nhiệm Vụ Đang Làm</h3>
          <span class="hs-derby-sec-pill">${S?"✓ Đủ định mức":"Trống"}</span>
        </div>
        <div class="hs-derby-active-empty${S?" is-capped":""}">
          <span class="hs-derby-empty-ico" aria-hidden="true">${S?"🏆":"🌾"}</span>
          <p class="hs-derby-empty-text">${ue(I)}</p>
        </div>
      </section>
    `}const a=bo(e),g=Math.max(0,Math.ceil((e.expiresAt-t)/1e3)),o=e.objectives.find(S=>S.progress<S.target)??e.objectives[0],r=o?mo(o.eventKind):null,c=e.objectives.map(S=>{const I=S.progress>=S.target,l=Math.min(100,Math.round(S.progress/Math.max(1,S.target)*100)),y=Ta(S.eventKind);return`
        <div class="hs-derby-obj-row${I?" is-done":""}">
          <div class="hs-derby-obj-top">
            <span class="hs-derby-obj-label">${y} ${ue(S.labelVi)}</span>
            <span class="hs-derby-obj-count">${I?"✓ ":""}${Math.min(S.progress,S.target)}/${S.target}</span>
          </div>
          <div class="hs-derby-obj-bar" aria-hidden="true">
            <div class="hs-derby-obj-fill${I?" is-done":""}" style="width:${l}%"></div>
          </div>
        </div>
      `}).join(""),b=a?`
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
          ${a?"✓ Sẵn sàng nộp":`⏳ <span data-derby-countdown-end="${e.expiresAt}">${ne(g)}</span>`}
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
        <div class="hs-derby-obj-list">${c}</div>
        ${b}
      </div>
    </section>
  `}function ho(e,t,n,s){if(!!(e.trashedUntilAt&&e.trashedUntilAt>t)){const r=Math.max(1,Math.ceil((e.trashedUntilAt-t)/1e3));return`
      <article class="hs-derby-task-card is-trashed" data-derby-slot="${e.slotIndex}">
        <div class="hs-derby-card-top">
          <span class="hs-derby-slot-tag">Ô #${e.slotIndex+1}</span>
          <span class="hs-derby-dur-pill">⏳ <span data-derby-countdown-end="${e.trashedUntilAt}" data-derby-countdown-trash="1">${ne(r)}</span></span>
        </div>
        <div class="hs-derby-trashed-body">
          <strong class="hs-derby-trashed-title">Đang gọi nhiệm vụ mới…</strong>
          <p class="hs-derby-trashed-sub">Tự động hồi miễn phí sau thời gian chờ 15 phút.</p>
        </div>
        <div class="hs-derby-card-actions is-single">
          <button type="button" class="hs-derby-btn hs-derby-btn-gold" data-derby-restore="${ue(e.id)}">
            ⏳ Gọi việc mới (${Vn} Cát)
          </button>
        </div>
      </article>
    `}const a=n||s,g=n?"Hãy hoàn thành hoặc hủy nhiệm vụ đang làm trước":s?"Bạn đã hoàn thành hết định mức nhiệm vụ tuần này":`Nhận nhiệm vụ ${e.titleVi}`,o=e.objectives.map(r=>`
        <li class="hs-derby-card-obj">
          <span class="hs-derby-card-obj-name">${Ta(r.eventKind)} ${ue(r.labelVi)}</span>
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
          <span class="hs-derby-dur-pill">⏳ ${de(e.durationSec)}</span>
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
          title="${ue(g)}"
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
  `}function fo(e,t=Date.now()){const n=Bn(e.sim,t),s=Hn(e.sim,t),i=e.sim.getFarmScoreSummary(t),a=e.sim.getPlayerHouse(),o=$t()?.house===null,r=o?`${ea}ui_trophy_cup.webp`:`${ea}crest-${a.toLowerCase()}.webp`,c=Math.min(100,Math.round(s.points/Math.max(1,qn)*100)),b=s.tasksCompleted>=ns&&!s.bonusSlotUnlocked,S=!!n.activeTask,I=s.tasksCompleted>=s.maxTasks,l=!!e.sim.state.sandboxMode,y=n.boardTasks.map(L=>ho(L,t,S,I)).join("");return`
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
              Nộp việc mở 5 Rương Móng Ngựa &amp; thưởng lớn XP cho môn Nông Trại (Mốc #${i.currentMilestone} · ${i.weeklyMilestonesCleared}/${i.minMilestonesForHouseCup} mốc tuần)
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
              <div class="hs-derby-score-fill" style="width:${c}%"></div>
            </div>
          </div>
          <div class="hs-derby-quota-pill">
            <span class="hs-derby-quota-k">Nhiệm vụ</span>
            <strong class="hs-derby-quota-v">${s.tasksCompleted}/${s.maxTasks}</strong>
          </div>
        </div>

        ${i.qualifiedForHouseCup?`<div class="hs-derby-qualify-note is-ok">✓ Đã đạt ${i.weeklyMilestonesCleared} mốc Nông Trại tuần (${i.weeklyWeightedScore.toLocaleString("vi-VN")} đ) — đủ điều kiện ghi điểm Nhà &amp; quỹ Liên Minh!</div>`:`<div class="hs-derby-qualify-note">Chơi nông trại hoặc nộp việc Derby để vượt ${i.minMilestonesForHouseCup} Mốc Vụ Mùa/tuần ghi điểm Cúp Nhà (hiện ${i.weeklyMilestonesCleared}/${i.minMilestonesForHouseCup} mốc).</div>`}

        <div class="hs-derby-hero-actions">
          <button type="button" id="btnDerbyOpenFarmLb" class="hs-derby-btn hs-derby-btn-paper">
            🌾 BXH Nông Trại
          </button>
          <button type="button" id="btnDerbyOpenHouseCup" class="hs-derby-btn hs-derby-btn-paper">
            🏆 Bảng Cúp 4 Nhà
          </button>
          ${b?`<button type="button" id="btnDerbyUnlockBonus" class="hs-derby-btn hs-derby-btn-gold">⏳ Mở thêm nhiệm vụ #8 (${pa} Cát)</button>`:""}
        </div>
      </header>

      ${yo(s.points,n.claimedMilestones,l)}

      ${vo(n.activeTask,t,s.tasksCompleted,s.maxTasks,s.bonusSlotUnlocked)}

      <section class="hs-derby-section hs-derby-board-sec" aria-label="Bảng 8 Nhiệm Vụ Tuần">
        <div class="hs-derby-sec-head">
          <h3 class="hs-derby-sec-title">📰 Bảng 8 Nhiệm Vụ Tuần</h3>
          <span class="hs-derby-sec-pill">🔥 2 việc Liên Môn</span>
        </div>
        <div class="hs-derby-board-grid">
          ${y}
        </div>
      </section>
    </div>
  `}function So(e,t,n){const s=e.root.querySelector("#questDialog");switch(t){case"owl_order":e.activeQuestTab="orders",n();return;case"cargo_crate":s?.close(),e.openWorkshopDialog("cargo");return;case"minigame_win":case"molly_supply":s?.close(),e.openLastPlayedMinigame();return;case"harvest_crop":s?.close(),e.showToast("🌾 Chạm các thửa ruộng chín ngoài thung lũng để thu hoạch!","🌾");return;case"pasture_harvest":s?.close(),e.showToast("🐾 Chạm Đồng Cỏ Thú đã sẵn sàng trên bản đồ để thu hoạch!","🐾");return;case"workshop_batch":s?.close(),e.showToast("🥧 Chạm các Xưởng Chế Biến trên bản đồ để thu hoạch mẻ bánh!","🥧");return;case"visitor_sale":s?.close(),e.showToast("🪙 Chạm Khách Ghé Cổng gần Quầy Ven Đường để bán hàng!","🪙");return}}function $o(e,t){if(typeof window>"u"||typeof window.setInterval!="function")return;const n=bt.get(e);if(n&&(window.clearInterval(n),bt.delete(e)),!(e.querySelector("[data-derby-countdown-end]")!==null))return;const i=window.setInterval(()=>{const a=e.closest("dialog");if(!e.isConnected||!e.querySelector(".hs-derby-panel")||a&&!a.open){window.clearInterval(i),bt.delete(e);return}const g=Date.now();let o=!1;e.querySelectorAll("[data-derby-countdown-end]").forEach(r=>{const c=Number(r.dataset.derbyCountdownEnd);if(!Number.isFinite(c))return;const b=Math.max(0,Math.ceil((c-g)/1e3));r.textContent=ne(b),b<=0&&(o=!0)}),o&&(window.clearInterval(i),bt.delete(e),t())},1e3);bt.set(e,i)}function wo(e,t,n){e.querySelector("#btnDerbyOpenFarmLb")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openLeaderboardDialog("farm","valley")}),e.querySelector("#btnDerbyOpenHouseCup")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openHouseCupIntroDialog()}),e.querySelector("#btnDerbyUnlockBonus")?.addEventListener("click",()=>{const s=Pn(t.sim);s.ok||t.showToast(s.msg,"⏳"),t.refreshHeader(),n()}),e.querySelectorAll("[data-derby-claim-milestone]").forEach(s=>{s.addEventListener("click",()=>{const i=Number(s.dataset.derbyClaimMilestone);if(i!==1&&i!==2&&i!==3&&i!==4&&i!==5)return;const a=_n(t.sim,i);a.ok||t.showToast(a.msg,"🎁"),t.refreshHeader(),n()})}),e.querySelector("#btnDerbyCompleteActive")?.addEventListener("click",()=>{const s=In(t.sim);s.ok||t.showToast(s.msg,"🏆"),t.refreshHeader(),n()}),e.querySelector("#btnDerbyAbandonActive")?.addEventListener("click",()=>{const s=Dn(t.sim);s.ok||t.showToast(s.msg,"✕"),n()}),e.querySelectorAll("[data-derby-jump]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.derbyJump;i&&So(t,i,n)})}),e.querySelectorAll("[data-derby-accept]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.derbyAccept??"";if(!i)return;const a=Rn(t.sim,i);a.ok||t.showToast(a.msg,"🏆"),n()})}),e.querySelectorAll("[data-derby-trash]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.derbyTrash??"";if(!i)return;const a=Nn(t.sim,i);a.ok||t.showToast(a.msg,"🧹"),n()})}),e.querySelectorAll("[data-derby-restore]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.derbyRestore??"";if(!i)return;const a=On(t.sim,i);a.ok||t.showToast(a.msg,"⏳"),t.refreshHeader(),n()})}),$o(e,n)}function ll(e,t){t&&(e.activeFeastTab=t),e.closeHudPopovers(),ps(e);const n=e.root.querySelector("#harvestFeastDialog");n&&!n.open&&n.showModal()}function rl(e){const t=e.sim.getHarvestFeastActivePerks().endlessChestsAvailable,n=Ts(e),s=e.sim.getClaimableHarvestFeastCount()+t+n,i=e.root.querySelector("#badgeFeastCount");i&&(s>0?(i.textContent=String(s),i.classList.remove("hidden")):i.classList.add("hidden"));const a=e.root.querySelector("#badgeManageFeastCount");a&&(s>0?(a.textContent=String(s),a.classList.remove("hidden")):a.classList.add("hidden"))}function cl(e,t){const n=e.root.querySelector("#ribbonUnveilToastCard");n&&(n.innerHTML=`
      <div class="ribbon-unveil-banner-inner">
        <img src="/game/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="ribbon-unveil-banner-art" />
        <div class="ribbon-unveil-banner-body">
          <div class="ribbon-unveil-banner-kicker">🎀 ${p(t.speakerEmoji)} ${p(t.speakerName)}</div>
          <div class="ribbon-unveil-banner-title">${p(t.buildingName)}</div>
          <div class="ribbon-unveil-banner-rewards">${t.bonusSickle>0?`+${t.bonusSickle.toLocaleString("vi-VN")} 🪙 • +${t.bonusXp.toLocaleString("vi-VN")} ⭐ • +${t.feastPoints} 🍁`:"Thưởng khánh thành chỉ nhận một lần cho mỗi loại công trình"}</div>
        </div>
      </div>
    `,n.classList.remove("hidden"),e.ribbonBannerTimer&&window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=window.setTimeout(()=>{n.classList.add("hidden"),e.ribbonBannerTimer=0},5200))}const To={"🔥":"beast_phoenix","🎀":"prop_ribbon_unveil","🎄":"yule_blue_spruce_starlight","💰":"ui_icon_golden_sickle","🐸":"ui_icon_frog_choc","👑":"ui_trophy_cup","🧪":"ui_icon_herb_elixir"};function Yt(e){const t=To[e];return t?Z(t):p(e)}const xo={luna:"crest-ravenclaw",dumbledore:"staff_wizard"};function ps(e){const t=e.root.querySelector("#harvestFeastDialogContent");if(!t)return;const n=t.dataset.activeFeastTab??"",s=pt(t),i=Date.now(),a=e.activeFeastTab==="fair"?"fair":"feast",g=e.sim.ensureHarvestFeast(),o=e.sim.getHarvestFeastActivePerks(),r=new Set(g.claimedTiers),c=at[at.length-1]?.pointsRequired??3e3,b=Math.min(100,Math.round(g.points/Math.max(1,c)*100)),S=e.sim.getClaimableHarvestFeastCount(),I=S+o.endlessChestsAvailable,l=e.sim.ensureCountyFair(i),y=Ts(e,i),L=`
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
          <span class="nb-tab-badge">${I>0?`${I} sẵn`:`${g.points}/${c}`}</span>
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
          <span class="nb-tab-badge">${y>0?`${y} sẵn`:`${l.dailyRibbons}/300`}</span>
        </button>
      </div>
    `,H=()=>{t.querySelectorAll("[data-feast-tab]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.feastTab==="fair"?"fair":"feast";e.activeFeastTab!==h&&(e.activeFeastTab=h,ps(e))})})};if(a==="fair"){t.innerHTML=`${L}${eo(e,i)}`,t.dataset.activeFeastTab="fair",Qe(t,s,!!(n&&n!=="fair")),H(),so(t,e,()=>ps(e));return}const w=at.every(d=>r.has(d.tier)),f=at.find(d=>g.points<d.pointsRequired),x=f??at.find(d=>!r.has(d.tier)),B=`
      <section class="hs-feast-perks-card" aria-label="Đặc quyền Đại Tiệc Mùa Gặt">
        <div class="hs-feast-perks-head">
          <strong>⭐ 3 Đặc Quyền Mùa Tiệc</strong>
          <span class="hs-glance-chip" title="Mở tự động khi nhận thưởng các bậc 10, 20 và 30">🔓 Bậc 10 · 20 · 30</span>
        </div>
        <div class="hs-feast-perks-grid">
          ${o.perks.map(d=>`
              <div class="hs-feast-perk-pill ${d.active?"is-active":"is-locked"}" title="${p(d.descVi)}">
                <div class="hs-feast-perk-top">
                  <span class="hs-feast-perk-tier">${d.tierRequired===20?Z("molly_apple_bakery"):Yt(d.icon)} Bậc ${d.tierRequired}</span>
                  <span class="hs-feast-perk-state">${d.active?"✓ Đang bật":"🔒 Chưa mở"}</span>
                </div>
                <div class="hs-feast-perk-desc">${p(d.descVi)}</div>
              </div>
            `).join("")}
        </div>
      </section>
    `,u=Math.min(100,Math.round(o.endlessPoints/Math.max(1,o.endlessChestCost)*100)),A=o.endlessUnlocked&&(o.endlessChestsAvailable>0||!!e.sim.state.sandboxMode),O=o.endlessUnlocked?`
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
              class="brass-btn ${A?"gold-cta":""}"
              ${A?"":"disabled"}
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
      `:"",M=at.map(d=>{const h=r.has(d.tier),k=g.points>=d.pointsRequired&&!h,D=Fn(d),R=d.tier%5===0;return`
        <article class="feast-tier-card ${h?"is-claimed":k?"is-claimable":"is-locked"} ${R?"is-grand":""}">
          <div class="feast-tier-badge">
            <span class="feast-tier-num">#${d.tier}</span>
            <span class="feast-tier-pts">🍁 ${d.pointsRequired.toLocaleString("vi-VN")}</span>
          </div>
          <div class="feast-tier-main">
            <div class="feast-tier-title">
              <span>${Yt(d.icon)} ${p(d.titleVi)}</span>
              ${R?'<span class="feast-grand-pill">Mốc lớn</span>':""}
            </div>
            <div class="feast-tier-reward">${p(D)}</div>
          </div>
          <div class="feast-tier-cta">
            ${h?'<span class="feast-claimed-pill">✓</span>':k?`<button type="button" data-claim-feast-tier="${d.tier}" class="brass-btn gold-cta">🎁 Nhận</button>`:`<span class="feast-need-pill">Còn ${(d.pointsRequired-g.points).toLocaleString("vi-VN")} 🍁</span>`}
          </div>
        </article>
      `}).join("");t.innerHTML=`
      ${L}
      <div class="feast-hero-banner">
        <div class="feast-hero-top">
          <div>
            <div class="feast-hero-kicker">🍲 MÙA ${g.seasonCycle}</div>
            <div class="feast-hero-points">🍁 ${g.points.toLocaleString("vi-VN")} / ${c.toLocaleString("vi-VN")}</div>
            <div class="feast-hero-sub hs-glance-strip">
              ${w?'<span class="hs-glance-chip is-ok">🎉 30/30 Bậc</span>':f?`<span class="hs-glance-chip is-gold">🎯 #${f.tier} · 🍁 ${f.pointsRequired.toLocaleString("vi-VN")}</span>`:x?`<span class="hs-glance-chip is-ok">🎁 Sẵn nhận #${x.tier}</span>`:""}
            </div>
          </div>
          <div class="feast-hero-actions">
            ${S>0?`<button id="btnFeastClaimAll" type="button" class="brass-btn gold-cta">🎁 Nhận (${S})</button>`:""}
            ${w?`<button id="btnFeastNextSeason" type="button" class="brass-btn gold-cta">✨ Mùa ${g.seasonCycle+1}</button>`:""}
          </div>
        </div>
        <progress class="ts-build-progress feast-progress-bar" max="100" value="${b}" aria-label="Tiến độ Đại Tiệc Mùa Gặt"></progress>
        <div class="feast-earn-guide hs-glance-strip" aria-label="Điểm Đại Tiệc theo hoạt động">
          <span class="hs-glance-chip" title="Thu hoạch ruộng &amp; đồng cỏ: +5 đến +7 điểm">🌾 +5~7🍁</span>
          <span class="hs-glance-chip" title="Thu hoạch mẻ bánh &amp; đặc sản xưởng: +10 điểm">🥧 +10🍁</span>
          <span class="hs-glance-chip" title="Trả lời đúng tại Học Viện Thần Chú: +12 điểm">🪄 +12🍁</span>
          <span class="hs-glance-chip" title="Giao Đơn Hàng Cú: +22 điểm">🦉 +22🍁</span>
          <span class="hs-glance-chip" title="Lễ Cắt Băng Khánh Thành công trình mới: +25 điểm">${Z("prop_ribbon_unveil")} +25🍁</span>
          <span class="hs-glance-chip" title="Thắng ván Bùa Gặt hoặc Khảo Thí: +28 đến +40 điểm">🧩 +28~40🍁</span>
        </div>
      </div>

      ${B}
      ${O}

      ${(()=>{const d=e.sim.getActiveSeasonalFestivalDef()??Gn.lunar_tet,h=zn(e.sim.state),m=Un(),k=h.lastLiXiClaimDayKey===m,D=e.sim.getActiveFestival()===d.festival,R=[["lunar_tet","🏮 Tết Việt"],["mid_autumn","🥮 Trung Thu"],["halloween","🎃 Halloween"],["christmas",`${Z("yule_blue_spruce_starlight")} Giáng Sinh`]].map(([U,v])=>{const P=d.festival===U;return`<button type="button" data-feast-switch-fest="${U}" class="brass-btn ${P?"gold-cta":""}" style="font-size:12px;padding:3px 8px;">${v}</button>`}).join(""),N=d.tasks.map(U=>{const v=h.claimedTaskIds.includes(U.id),P=e.sim.getSeasonalFestivalTaskProgress(U.id),C=!v&&(e.sim.state.sandboxMode||P>=U.target);return`
              <div class="quest-card-mini" style="margin-top:6px;" title="${p(U.descVi)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${Yt(d.icon)} ${p(U.titleVi)}</div>
                    <div class="hs-glance-strip" style="margin-top:3px;">
                      <span class="hs-glance-chip ${P>=U.target?"is-ok":""}">${Math.min(P,U.target)}/${U.target}</span>
                      <span class="hs-glance-chip is-gold">🪙 +${U.rewardSickle}</span>
                      ${U.rewardStars?`<span class="hs-glance-chip is-gold">🌟 +${U.rewardStars}</span>`:""}
                    </div>
                  </div>
                  ${v?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-seasonal-task="${U.id}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận</button>`}
                </div>
              </div>
            `}).join("");return`
          <section class="quest-card-mini" style="margin-bottom:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div>
                <div style="font-size:13px;font-weight:700;">${p(d.kickerVi)}</div>
                <div style="font-size:12px;color:var(--ink-soft);">${p(d.buffSummaryVi)}</div>
              </div>
              ${d.hasDailyLiXi&&D?`<button id="btnClaimTetLiXi" type="button" ${k?"disabled":""} class="brass-btn ${k?"":"gold-cta"}" style="font-size:12px;padding:4px 10px;">${k?"✓ Đã nhận Lộc Xuân":"🏮 Nhận Lộc Xuân (+68 Sickle)"}</button>`:""}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;">${R}</div>
            ${N}
          </section>
        `})()}

      <div class="feast-tier-list" role="list">
        ${M}
      </div>
    `,t.dataset.activeFeastTab="feast",Qe(t,s,!!(n&&n!=="feast")),H(),t.querySelector("#btnFeastClaimAll")?.addEventListener("click",()=>{const d=e.sim.claimAllHarvestFeastTiers();e.showToast(d.msg,d.ok?"🍁":"⏳"),e.refreshAll()}),t.querySelector("#btnFeastNextSeason")?.addEventListener("click",()=>{const d=e.sim.startNextHarvestFeastCycle();e.showToast(d.msg,d.ok?"✨":"🍁"),e.refreshAll()}),t.querySelector("#btnClaimEndlessFeastChest")?.addEventListener("click",()=>{const d=e.sim.claimEndlessHarvestFeastChest();d.ok||e.showToast(d.msg,"🍁"),e.refreshAll()}),t.querySelectorAll("[data-claim-feast-tier]").forEach(d=>{d.addEventListener("click",()=>{const h=Number(d.dataset.claimFeastTier);if(!Number.isFinite(h))return;const m=e.sim.claimHarvestFeastTier(h);e.showToast(m.msg,m.ok?"🎁":"🍁"),e.refreshAll()})}),t.querySelectorAll("[data-feast-switch-fest]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.feastSwitchFest;e.sim.state.settings.activeFestival=h,e.sim.saveToStorage(),e.refreshAll()})}),t.querySelectorAll("[data-claim-seasonal-task]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.claimSeasonalTask??"";if(!h)return;const m=e.sim.claimSeasonalFestivalTask(h);e.showToast(m.msg,m.ok?"🏮":"⏳"),e.refreshAll()})}),t.querySelector("#btnClaimTetLiXi")?.addEventListener("click",()=>{const d=e.sim.claimDailyTetLiXi();e.showToast(d.msg,d.ok?"🏮":"⏳"),e.refreshAll()})}function dl(e){const t=e.root.querySelector("#financeDialogContent"),n=e.sim.state.finance,s=n.gateRevenue+n.ticketRevenue+n.shopRevenue+n.harvestRevenue,i=n.staffWagesPaid+n.constructionSpent,a=s-i,g=e.sim.getHourlyStaffWage();t.innerHTML=`
      <div class="grid-2col" style="margin-bottom:16px;">
        <div class="quest-card-mini">
          <h3 class="hs-section-title" style="color:#15803d;">📈 Thu</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;"><span>🌾 Nông sản &amp; Đơn Cú</span><strong>+${n.harvestRevenue.toLocaleString("vi-VN")} Sickle</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>🍻 Cửa tiệm</span><strong>+${(n.shopRevenue+n.ticketRevenue+n.gateRevenue).toLocaleString("vi-VN")} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:#15803d;"><span>Tổng thu</span><strong>+${s.toLocaleString("vi-VN")} Sickle</strong></div>
          </div>
        </div>

        <div class="quest-card-mini">
          <h3 class="hs-section-title" style="color:#9a3412;">📉 Chi</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;"><span>🏗️ Xây &amp; Nâng sao</span><strong>-${n.constructionSpent.toLocaleString("vi-VN")} Sickle</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>🧦 Phụ tá (${g}/ca)</span><strong>-${n.staffWagesPaid.toLocaleString("vi-VN")} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:${a>=0?"#15803d":"#b45309"};">
              <span>Ròng</span><strong>${a>=0?"+":""}${a.toLocaleString("vi-VN")} Sickle</strong>
            </div>
          </div>
        </div>
      </div>
      <div id="hpvnExchange"></div>
    `,jn(t.querySelector("#hpvnExchange"),e)}function xa(e){const t=$t();return Jn().then(n=>{const s=e.root.querySelector("#albumDialog");n!==t&&s?.open&&e.activeAlbumTab==="cup"&&He(e);const i=e.root.querySelector("#houseCupIntroDialog");return n!==t&&i?.open&&Aa(e),n})}const ka={match3:{nameVi:"Bùa Gặt",spriteIcon:"/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp"},caro:{nameVi:"Dò Mìn",spriteIcon:"/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1"},sudoku:{nameVi:"Số Học",spriteIcon:"/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp"},chess:{nameVi:"Bắn Cá",spriteIcon:"/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2"},blocks:{nameVi:"Sinh Vật",spriteIcon:"/game/trang-trai-hang-soc/sprites/beast_niffler.webp"},jigsaw:{nameVi:"Tranh Ghép",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp"},block_blast:{nameVi:"Khảm Ngọc",spriteIcon:"/game/trang-trai-hang-soc/sprites/res_brick.webp"},pvz:{nameVi:"Vườn Thủ",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp"},bubble_shooter:{nameVi:"Bắn Bóng",spriteIcon:"/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp"},farm:{nameVi:"Nông Trại",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"},derby:{nameVi:"Nông Trại",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"}};function gs(e,t){if(t==="match3")e.openMatch3Dialog();else if(t==="farm"){const n=e.sim.getFarmScoreSummary();e.showToast(`🌾 Nông Trại · Mốc #${n.currentMilestone} (${n.milestoneXp}/${n.milestoneXpRequired} XP) · Mốc tuần ${n.weeklyMilestonesCleared}/${n.minMilestonesForHouseCup}!`,"🌾")}else if(t==="derby"){e.activeQuestTab="derby",Te(e);const n=e.root.querySelector("#questDialog");n&&!n.open&&n.showModal()}else e.openPuzzleArcadeDialog(t)}function ko(e,t,n,s=!1){const i=fs();if(i.length===0)return"";const a=ii(),g=i.map(o=>{const r=ka[o.id],c=o.id==="derby",b=o.id==="farm",S=c?oi:a,I=c?"việc tuần":b?"mốc tuần":"màn tuần",l=c?"việc":b?"mốc":"màn",y=o.byHouse[e],L=Math.max(0,Math.floor(n?.[o.id]??0)),H=!t&&o.leaderHouse!==null&&y?.rank===1&&y.rawPoints>0,w=o.leaderHouse?`<span class="hs-cup-disc-lead" data-house="${o.leaderHouse}">
            <img class="hs-cup-disc-crest" src="/game/trang-trai-hang-soc/sprites/crest-${o.leaderHouse.toLowerCase()}.webp" alt="" width="16" height="16">
            <span>${o.leaderHouse}</span>
            <strong>${o.leaderRawPoints.toLocaleString("vi-VN")}</strong>
          </span>`:'<span class="hs-cup-disc-lead is-empty">Chưa có đội dẫn đầu</span>';let f="Chưa phân Nhà";return!t&&y&&(y.rawPoints<=0?L>0&&L<S?f=s?`Bạn: ${L}/${S} ${I} · +0 đ`:`Bạn: ${L}/${S} ${I} · +0 Cúp`:L>=S?f=`Nhà bạn: 0 đ · Bạn ${L} ${I}`:f=s?"Nhà bạn: 0 đ":"Nhà bạn: 0 đ (+0 Cúp)":y.rank===1?s?f=L>0&&L<S?`Hạng 1 · ${y.rawPoints.toLocaleString("vi-VN")} đ · Bạn ${L}/${S} ${l}`:`Hạng 1 · ${y.rawPoints.toLocaleString("vi-VN")} đ`:f=L>0&&L<S?`Hạng 1 · +${y.cupPoints} đ · Bạn ${L}/${S} ${l}`:`Hạng 1 · +${y.cupPoints} đ Cúp`:f=s?`Hạng ${y.rank} (${y.rawPoints.toLocaleString("vi-VN")} đ) · Kém ${y.gapToFirst.toLocaleString("vi-VN")}`:`Hạng ${y.rank} (+${y.cupPoints} đ) · Kém ${y.gapToFirst.toLocaleString("vi-VN")}`),`
        <button type="button" class="hs-cup-disc-card${H?" is-leading":""}" data-cup-play="${o.id}">
          <span class="hs-cup-disc-head">
            <img class="hs-cup-disc-ico" src="${r.spriteIcon}" alt="" width="22" height="22">
            <strong class="hs-cup-disc-name">${r.nameVi}</strong>
            <span class="hs-cup-disc-cta">Đua</span>
          </span>
          ${w}
          <span class="hs-cup-disc-me">${f}</span>
        </button>`}).join("");return`
    <div class="hs-cup-disciplines">
      <div class="hs-cup-disc-title-row hs-glance-strip">
        <span class="hs-cup-kicker">⚔️ ${i.length} môn Cúp Nhà</span>
        <span class="hs-glance-chip" title="Chạm vào từng môn để vào thi đấu ghi điểm cho Nhà">👆 Chạm để đua</span>
      </div>
      <div class="hs-cup-disc-grid">${g}</div>
    </div>`}function Ca(e,t,n){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cup-play]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.cupPlay;!i||!(i in ka)||(n.root.querySelector(t)?.close(),gs(n,i))})})}function Co(e,t,n){const[s,i]=ga(t?null:e),a=s.isPlayerAlliance?s:i.isPlayerAlliance?i:null,g=ni(),o=g?.windowWeeks??3,r=Ns(g?.multiplierCap??2.5),c=(I,l)=>{const[y,L]=I.houses,H=I.balanceMultiplier>1.005,w=H?Ns(I.balanceMultiplier):"",f=H?`<span class="hs-cup-ally-mult" title="Hệ số cân bằng quân số khóa đầu tuần (TB ${o} tuần, tối đa ${r}×)">×${w} cân quân số</span>`:"",x=n&&H&&I.rawPoints>0?` · Gốc ${I.rawPoints.toLocaleString("vi-VN")} đ`:"";return`
      <div class="hs-cup-ally-side${I.isPlayerAlliance?" is-mine":""}" data-slot="${l}">
        <div class="hs-cup-ally-head">
          <span class="hs-cup-ally-crests">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${y.toLowerCase()}.webp" alt="${y}" width="22" height="22">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${L.toLowerCase()}.webp" alt="${L}" width="22" height="22">
          </span>
          <strong class="hs-cup-ally-pts">${n?`${I.points.toLocaleString("vi-VN")} đ`:"…"}</strong>
        </div>
        <div class="hs-cup-ally-name">${p(I.nameVi)}${I.isPlayerAlliance?'<span class="hs-cup-ally-badge">Liên minh bạn</span>':""}${f}</div>
        <div class="hs-cup-ally-houses">${y} + ${L}${x}</div>
      </div>`},b=Math.max(12,Math.min(88,s.sharePercent)),S=a?.allyHouse?`<div class="hs-cup-ally-foot hs-glance-strip"><span class="hs-glance-chip is-ok">🤝 Đồng minh tuần này: Nhà ${a.allyHouse}</span></div>`:"";return`
    <div class="hs-cup-alliances">
      <div class="hs-cup-ally-title-row">
        <span class="hs-cup-kicker">Liên Minh Tuần Này (2 vs 2)</span>
      </div>
      <div class="hs-cup-ally-vs">
        ${c(s,"a")}
        <span class="hs-cup-ally-divider" aria-hidden="true">VS</span>
        ${c(i,"b")}
      </div>
      <div class="hs-cup-tugbar" aria-hidden="true">
        <i class="is-a" style="width:${b}%"></i>
        <i class="is-b" style="width:${100-b}%"></i>
      </div>
      ${S}
    </div>`}function Ma(e,t,n){const s={},i=si();if(e){const a=["match3","caro","sudoku","chess","blocks","jigsaw","block_blast","pvz","bubble_shooter","farm"];for(const g of a){const o=e[g]?.weekly;o&&o.weekKey===i&&o.stagesCleared>0&&(s[g]=Math.floor(o.stagesCleared))}}return n&&n.weeklyWeekKey===i&&n.weeklyMilestonesCleared>0&&(s.farm=Math.max(s.farm??0,Math.floor(n.weeklyMilestonesCleared))),t&&t.weekKey===i&&t.tasksCompleted>0&&(s.derby=Math.floor(t.tasksCompleted)),s}function La(e,t,n,s){const i=fs(),a=t?.mode==="f2",g=a||t?.mode==="medals"||i.length>0,o=g?ai():null,r=["Gryffindor","Slytherin","Ravenclaw","Hufflepuff"].map(u=>({house:u,pts:ei(u),firsts:o?.[u]??0})).sort((u,A)=>A.pts-u.pts||A.firsts-u.firsts),c=Math.max(1,r[0].pts),b=t?.house===null,S=u=>`${u.toLocaleString("vi-VN")} đ`,I=r.map(u=>{const A=!b&&u.house===e,O=g&&u.firsts>0?`<span class="hs-cup-medals">${u.firsts} nhất môn</span>`:"",M=`${u.house}${A?'<span class="hs-cup-you">Nhà bạn</span>':""}${O}`,d=`<img class="hs-cup-crest" src="/game/trang-trai-hang-soc/sprites/crest-${u.house.toLowerCase()}.webp" alt="" width="32" height="32">`,h=Math.round(u.pts/c*100);return`
        <li class="hs-cup-row" data-house="${u.house}" data-mine="${A}">
          ${d}
          <span class="hs-cup-name">${M}</span>
          <span class="hs-cup-pts">${t?S(u.pts):"…"}</span>
          <span class="hs-cup-bar"><i style="width:${h}%"></i></span>
        </li>`}).join(""),l=t?.perTier??300,y=Math.min(l,t?.memberBank??0),L=Co(e,b,t),[H,w]=ga(b?null:e),f=H.isPlayerAlliance?H:w.isPlayerAlliance?w:null,x=ti({cup:t,leadingAlliance:H,playerAlliance:f,noHouse:b,localPlays:n}),B=g?ko(e,b,s,a):"";return{alliancesHtml:L,prizeBannerHtml:x,listHtml:I,disciplinesHtml:B,isMedalMode:g,noHouse:b,perTier:l,bank:y}}function Mo(e){e.hasShownHouseCupIntro=!0,e.closeHudPopovers(),Aa(e);const t=e.root.querySelector("#houseCupIntroDialog");t&&!t.open&&t.showModal()}function Aa(e){const t=e.root.querySelector("#houseCupIntroDialogContent");if(!t)return;const n=e.sim.getPlayerHouse(),s=$t();xa(e).catch(()=>{});const{alliancesHtml:i,prizeBannerHtml:a,listHtml:g,disciplinesHtml:o,isMedalMode:r,noHouse:c,perTier:b,bank:S}=La(n,s,e.sim.state.minigamePlays,Ma(e.sim.state.minigameLeaderboard?.records,e.sim.state.weeklyDerby,e.sim.state.farmScore)),I=s?.memberTier??1,l=s?.memberDailyCap??0,y=s?.memberTodayPoints??0,L=fs(),H=L.some(B=>B.id==="farm"||B.id==="derby"),w=c?"/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/game/trang-trai-hang-soc/sprites/crest-${n.toLowerCase()}.webp`,f=r&&(s?.unlimited||l===0)?`Hôm nay: ${y.toLocaleString("vi-VN")} đ`:`Hôm nay: ${y.toLocaleString("vi-VN")}${l>0?`/${l.toLocaleString("vi-VN")}`:""} đ`,x=c?"Chưa phân Nhà":s?`${f} · Cúp Đợt ${I}: ${S.toLocaleString("vi-VN")}/${b.toLocaleString("vi-VN")} đ`:"Đang tải…";t.innerHTML=`
    <div class="hs-cup hs-cup-intro">
      <div class="hs-cup-intro-hero" data-house="${c?"":p(n)}">
        <img class="hs-cup-intro-crest" src="${w}" alt="" width="40" height="40" />
        <div class="hs-cup-intro-copy">
          <span class="hs-cup-kicker">${s?.weekKey?`Mùa giải Tuần ${p(s.weekKey)}`:"Cúp 4 Nhà"}</span>
          <strong class="hs-cup-intro-title">${c?"Chưa phân Nhà trên HPVN":`Nhà ${p(n)}`}</strong>
          <span class="hs-cup-intro-sub">${x}</span>
        </div>
      </div>

      ${i}
      ${a}
      <ol class="hs-cup-list hs-cup-intro-standings">${g}</ol>
      ${o}

      <div class="hs-dlg-actions">
        <button id="btnCupIntroPlay" type="button" class="brass-btn">Thi đấu ngay</button>
        ${H?"":'<button type="button" data-cup-play="derby" class="brass-btn">🏆 Derby</button>'}
        <button id="btnCupIntroClose" type="button" class="brass-btn gold-cta">Vào trang trại</button>
      </div>
    </div>
  `,t.querySelector("#btnCupIntroClose")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close()}),t.querySelector("#btnCupIntroPlay")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close();const B=e.sim.getLastPlayedMinigame();if(r){const u=new Set(L.map(A=>A.id));if(B!=="seedquiz"&&u.has(B)){gs(e,B);return}if(!c&&L.length>0){const A=L.filter(O=>(O.byHouse[n]?.rank??4)>1).sort((O,M)=>(O.byHouse[n]?.gapToFirst??0)-(M.byHouse[n]?.gapToFirst??0));if(A.length>0){gs(e,A[0].id);return}}}B==="caro"||B==="sudoku"||B==="chess"||B==="blocks"||B==="jigsaw"||B==="block_blast"||B==="pvz"||B==="bubble_shooter"?e.openPuzzleArcadeDialog(B):e.openMatch3Dialog()}),Ca(t,"#houseCupIntroDialog",e)}function He(e){const t=e.root.querySelector("#albumDialogContent"),n=t.dataset.activeAlbumTabSig??"",s=`${e.activeAlbumTab}:${e.activeProfileSubTab}`,i=pt(t),a=e.sim.homeStateWhileVisiting??e.sim.state;e.sim.checkAndToastAchievements();const g=Ds(a),o=Wn(a),r=Ut.filter(x=>{const B=g.achievements[x.id];return!!(B?.unlockedAt&&!B?.claimedAt)}).length,c=e.sim.getUnlockedLoginDayMax(a),b=jt.filter(x=>x.day<=c&&!g.claimedLoginDays.includes(x.day)).length,S=e.sim.evaluateCollectionAlmanac(),I=e.sim.getDecoCollectionBookSets(),l=I.filter(x=>x.canClaim).length,y=S.claimableCount+l,L=r+b+y,H=(x,B,u=0)=>`<button type="button" role="tab" data-atab="${x}" aria-selected="${e.activeAlbumTab===x}" class="hs-tab">${B}${u>0?`<span class="hs-tab-badge">${u}</span>`:""}</button>`,w=`
      <div class="hs-tabs" role="tablist" aria-label="Hồ Sơ, Cúp &amp; Xếp Hạng">
        ${H("profile","Hồ sơ",L)}${H("cup","Cúp Nhà")}${H("leaderboard","Xếp hạng")}
      </div>
    `;let f="";if(e.activeAlbumTab==="cup"){const x=e.sim.getPlayerHouse(),B=$t();xa(e).catch(()=>{});const{alliancesHtml:u,prizeBannerHtml:A,listHtml:O,disciplinesHtml:M,noHouse:d,perTier:h,bank:m}=La(x,B,a.minigamePlays,Ma(a.minigameLeaderboard?.records,a.weeklyDerby,a.farmScore)),k=N=>`${N.toLocaleString("vi-VN")} đ`,D=(N,U,v,P,C="",q=!1)=>`
        <li class="hs-cup-row"${C?` data-house="${C}" data-mine="${q}"`:""}>
          <span></span>
          <span class="hs-cup-name">${U}</span>
          <span class="hs-cup-pts">${v}</span>
          ${P===null?"":`<span class="hs-cup-bar"><i style="width:${P}%"></i></span>`}
        </li>`,R=B?d?D("","Chưa phân Nhà trên HPVN","0 đ",null):D("","Hôm nay",k(B.memberTodayPoints),null)+D("",`Đợt ${B.memberTier}`,`${m} / ${k(h)}`,Math.round(m/h*100)):"";f=`
        <div class="hs-cup">
          <div class="hs-cup-kicker hs-cup-kicker-row hs-glance-strip">
            <span class="hs-glance-chip">📅 ${B?.weekKey?`Tuần ${p(B.weekKey)}`:"Đang tải…"}</span>
            ${!d&&B?`<span class="hs-glance-chip is-gold">🔥 ${k(B.memberTodayPoints)} hôm nay</span>`:""}
            ${!d&&B?`<span class="hs-glance-chip">🏆 Đợt ${B.memberTier}: ${m}/${h}</span>`:""}
            <button type="button" id="btnOpenLeaderboardFromCup" class="brass-btn hs-cup-info-btn" title="Mở Bảng Xếp Hạng chi tiết từng môn">🏆 BXH từng môn</button>
          </div>
          ${u}
          ${A}
          <ol class="hs-cup-list">${O}</ol>
          ${M}
          ${R?`<ul class="hs-cup-me">${R}</ul>`:""}
        </div>
      `}else if(e.activeAlbumTab==="leaderboard")f='<div id="leaderboardTabMount"></div>';else{const x=e.sim.getPlayerHouse(),u=$t()?.house===null,A=u?"/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/game/trang-trai-hang-soc/sprites/crest-${x.toLowerCase()}.webp`,O=u?"Chưa phân Nhà":x,M=(k,D,R=0)=>`<button type="button" role="tab" data-psub="${k}" aria-selected="${e.activeProfileSubTab===k}" class="lb-scope-pill ${e.activeProfileSubTab===k?"active":""}">${D}${R>0?`<span class="hs-tab-badge">${R}</span>`:""}</button>`;let d="";if(e.activeProfileSubTab==="achievements"){const k=Date.now(),D={farm:tt(a,"farm",k),building:tt(a,"building",k),puzzle:tt(a,"puzzle",k),language:tt(a,"language",k),social:tt(a,"social",k),collection:tt(a,"collection",k)},R=[["all","Tất cả"],["farm","Mùa vụ"],["building","Kiến trúc"],["puzzle","Khảo thí"],["language","Đa ngữ"],["social","Xã hội"],["collection","Sưu tầm"]],N=e.activeAchievementFilterCat??"all",U=Ut.filter(v=>N==="all"||v.category===N).slice().sort((v,P)=>{const C=q=>g.achievements[q]?.unlockedAt&&!g.achievements[q]?.claimedAt?1:0;return C(P.id)-C(v.id)});d=`
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <h3 class="hs-section-title" style="margin:0;">52 Thành tựu</h3>
              <span style="font-size:12px;font-weight:700;color:var(--ink-gold);">${o.unlocked}/${o.total} (${o.completionPct}%)</span>
              ${r>0?`<button id="btnClaimAllAchievements" type="button" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận tất cả (${r})</button>`:""}
            </div>
            <progress max="${o.total}" value="${o.unlocked}" style="width:100%;margin-bottom:8px;"></progress>
            <div class="lb-scope-pills" role="group" aria-label="Lọc thành tựu theo nhóm">
              ${R.map(([v,P])=>`<button type="button" data-ach-cat="${v}" aria-pressed="${N===v}" class="lb-scope-pill ${N===v?"active":""}">${P}</button>`).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${U.map(v=>{const P=g.achievements[v.id],C=!!P?.unlockedAt,q=!!P?.claimedAt,$=Math.min(v.target,Math.max(0,D[v.category]??0)),V=$.toLocaleString("vi-VN"),z=v.target.toLocaleString("vi-VN");return`
                <div class="aaa-ach-card" data-ach-card="${v.id}" data-unlocked="${C}">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                    <div style="min-width:0;flex:1;">
                      <div class="hs-card-title">${v.titleVi}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">${v.descVi} · <strong>+${v.rewardSickle} Sickle, +${v.rewardStars} 🌟</strong></div>
                      ${C?"":`<progress max="${v.target}" value="${$}" style="width:100%;max-width:220px;height:6px;margin-top:4px;"></progress>`}
                    </div>
                  </div>
                  <div data-ach-cta style="flex-shrink:0;text-align:right;">
                    ${q?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':C?`<button type="button" data-claim-ach="${v.id}" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận</button>`:`<span style="font-size:11px;font-weight:700;color:var(--ink-soft);">${V}/${z}</span>`}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="friendship"){const k=e.sim.getRealTimePeriod(),D=hs();d=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Phim cốt truyện</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
              ${Kn.map(R=>{const N=a.level>=R.unlockLevel||e.sim.isHeadmasterPreview;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${R.titleVi}</div>
                    <div style="font-size:11px;color:var(--ink-soft);">Cấp ${R.unlockLevel}</div>
                    <button type="button" data-play-cutscene="${R.id}" ${N?"":"disabled"} class="brass-btn ${N?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${N?"Xem":`Cấp ${R.unlockLevel}`}
                    </button>
                  </div>
                `}).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${da.map(R=>{const N=Qn(R.id,k),U=g.npcFriendship[R.id]??{villagerId:R.id,level:1,xp:0},v=U.level*60,P=U.lastTalkedDayKey===D,C=U.lastGiftedDayKey===D,q=Xn[R.id],$=!!U.claimedMilestones?.includes(5),V=!$&&(U.level>=5||a.sandboxMode);return`
                <div class="aaa-slot-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <strong class="hs-card-title">${R.nameVi}</strong>
                      <span style="font-size:12px;color:var(--ink-soft);"> · ${R.titleVi}</span>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:var(--berry);">Cấp ${U.level}/10 (${U.xp}/${v})</span>
                  </div>
                  <div style="font-size:12px;color:var(--ink-soft);">${N.activityVi}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" data-npc-talk="${R.id}" data-choice="0" ${P?"disabled":""} class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${P?"✓ Đã trò chuyện":"Trò chuyện (+35 XP)"}
                    </button>
                    ${P?"":`<button type="button" data-npc-talk="${R.id}" data-choice="1" class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">Gợi chuyện (+25 XP)</button>`}
                    ${$?`<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);align-self:center;">✓ ${p(q.keepsakeNameVi)}</span>`:`<button type="button" data-npc-keepsake="${R.id}" ${V?"":"disabled"} class="brass-btn ${V?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;" title="${p(q.keepsakeBonusVi)}">🎁 Kỷ vật Lv.5</button>`}
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                    ${C&&!a.sandboxMode?'<span style="font-size:11px;font-weight:700;color:var(--farm-green-text);">✓ Hôm nay đã tặng quà thân thiết</span>':q.favoriteGifts.map(z=>{const j=ce(z),Q=e.sim.getFarmItemCount(z),T=a.sandboxMode||Q>=1;return`<button type="button" data-npc-gift="${R.id}" data-gift-item="${z}" ${T?"":"disabled"} class="brass-btn ${T?"gold-cta":""}" style="min-height:34px;font-size:11px;padding:2px 8px;">💝 Tặng ${p(j.name)} (${a.sandboxMode?"∞":Q})</button>`}).join("")}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="almanac"){const k=S,D=k.chapters.map(v=>{const P=Math.min(100,Math.round(v.discoveredCount/Math.max(1,v.totalCount)*100)),C=v.sampleEntries.map(q=>`<span class="owl-rew-pill ${q.unlocked?"xp":""}" style="opacity:${q.unlocked?"1":"0.45"};font-size:11px;">${q.icon} ${p(q.nameVi)}</span>`).join("");return`
              <div class="quest-card-mini" style="margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${v.icon} ${p(v.titleVi)}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">${p(v.subtitleVi)} · ${p(v.rewardLabelVi)}</div>
                  </div>
                  ${v.claimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-almanac="${v.id}" ${v.canClaim?"":"disabled"} class="brass-btn ${v.canClaim?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận chương</button>`}
                </div>
                <div class="quest-bar" style="margin:6px 0;"><div class="quest-bar-fill" style="width:${P}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;">${C}</div>
              </div>
            `}).join(""),R=`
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
        `,U=`
          <section class="hs-deco-book-section" aria-label="Sổ Bộ Sưu Tập Trang Trí">
            <div class="hs-deco-book-head">
              <h3 class="hs-section-title" style="margin:0;">🏆 Bộ Sưu Tập Trang Trí (${I.filter(v=>v.claimed).length}/${I.length})</h3>
              <span class="hs-glance-chip" title="Sở hữu đủ mốc trang trí của từng bộ để mở thưởng">🎁 Đủ mốc → Nhận thưởng</span>
            </div>
            <div class="hs-deco-book-grid">
              ${I.map(v=>{const P=Math.min(100,Math.round(v.owned/Math.max(1,v.milestoneTarget)*100));return`
                    <article class="hs-deco-book-card ${v.claimed?"is-claimed":v.canClaim?"is-ready":""}">
                      <div class="hs-deco-book-top">
                        <strong class="hs-deco-book-name">${v.emoji} ${p(v.titleVi)}</strong>
                        <span class="hs-deco-book-count">${v.owned}/${v.total}</span>
                      </div>
                      <div class="quest-bar" style="height:6px;margin:4px 0;">
                        <div class="quest-bar-fill" style="width:${P}%"></div>
                      </div>
                      <div class="hs-deco-book-foot">
                        <span class="hs-deco-book-rew">${p(v.rewardLabelVi)}</span>
                        ${v.claimed?'<span class="hs-deco-status is-claimed">✓ Đã nhận</span>':v.canClaim?`<button type="button" class="brass-btn gold-cta hs-deco-claim-btn" data-claim-deco-set="${p(v.id)}">🎁 Nhận Thưởng Bộ</button>`:`<span class="hs-deco-status is-locked">${v.owned}/${v.milestoneTarget} món</span>`}
                      </div>
                    </article>
                  `}).join("")}
            </div>
          </section>
        `;d=R+D+U}else d=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Điểm danh 7 ngày</h3>
            <div class="aaa-slot-grid">
              ${jt.map(k=>{const D=g.claimedLoginDays.includes(k.day),R=!D&&k.day<=c;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${k.titleVi}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">
                      +${k.galleons} Sickle · +${k.magicStars} 🌟${k.phoenixTalismans>0?` · +${k.phoenixTalismans} Bùa`:""}
                    </div>
                    ${D?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-login="${k.day}" ${R?"":"disabled"} class="brass-btn ${R?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                            ${R?"Nhận":"Chờ mở"}
                          </button>`}
                  </div>
                `}).join("")}
            </div>
          </div>
        `;const h=a.settings.strollRobeId??"burrow_classic",m=Yn.map(k=>{const D=Zn[k],R=k===h;return`
          <button
            type="button"
            class="hs-robe-pill ${R?"is-active":""}"
            data-stroll-robe="${k}"
            aria-pressed="${R}"
          >
            <span class="hs-robe-swatch" style="background:${D.scarfPrimary};border-color:${D.scarfAccent};" aria-hidden="true"></span>
            <span>${p(D.labelVi)}</span>
          </button>
        `}).join("");f=`
        <div class="hs-profile-card" data-house="${p(x)}">
          <img class="hs-profile-crest" src="${A}" alt="" width="36" height="36" />
          <div class="hs-profile-info">
            <div class="hs-profile-head">
              <strong class="hs-profile-name">${p(a.parkName)}</strong>
              <span class="hs-profile-house">${p(O)}</span>
            </div>
            <div class="hs-profile-meta hs-glance-strip">
              <span class="hs-glance-chip">⭐ Lv.${a.level}</span>
              <span class="hs-glance-chip">${p(Ss(a.level))}</span>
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
          ${M("login7","Điểm danh",b)}${M("achievements","Thành tựu",r)}${M("friendship","Dân làng")}${M("almanac","Bách khoa",y)}
        </div>
        ${d}
      `}if(t.innerHTML=w+f,t.dataset.activeAlbumTabSig=s,Qe(t,i,!!(n&&n!==s)),e.activeAlbumTab==="leaderboard"){const x=t.querySelector("#leaderboardTabMount");e.leaderboardModal?e.leaderboardModal.render(x):(x&&(x.innerHTML='<p class="hs-lb-note">Đang tải…</p>'),e.getLeaderboardModal().then(B=>{B.configure(e.sim.getLastPlayedMinigame()),e.activeAlbumTab==="leaderboard"&&(B.render(),B.syncCloud())},()=>{}))}t.querySelector("#btnOpenLeaderboardFromCup")?.addEventListener("click",()=>{e.openLeaderboardDialog()}),t.querySelector("#btnOpenCupIntroFromTab")?.addEventListener("click",()=>{e.root.querySelector("#albumDialog")?.close(),Mo(e)}),Ca(t,"#albumDialog",e),t.querySelectorAll("[data-atab]").forEach(x=>{x.addEventListener("click",()=>{const B=x.dataset.atab;e.activeAlbumTab=B,He(e),B==="leaderboard"&&e.leaderboardModal&&e.leaderboardModal.syncCloud()})}),t.querySelectorAll("[data-psub]").forEach(x=>{x.addEventListener("click",()=>{e.activeProfileSubTab=x.dataset.psub,He(e)})}),t.querySelectorAll("[data-stroll-robe]").forEach(x=>{x.addEventListener("click",()=>{const B=x.dataset.strollRobe,u=e.sim.setStrollRobe(B);e.showToast(u.msg,"✨"),t.querySelectorAll("[data-stroll-robe]").forEach(A=>{const O=A.dataset.strollRobe===u.robe.id;A.classList.toggle("is-active",O),A.setAttribute("aria-pressed",String(O))})})}),t.querySelector("#btnClaimAllAchievements")?.addEventListener("click",()=>{const x=e.sim.claimAllAchievements();e.showToast(x.msg,x.ok?"🎖️":"⚠️"),He(e)}),t.querySelectorAll("[data-ach-cat]").forEach(x=>{x.addEventListener("click",()=>{e.activeAchievementFilterCat=x.dataset.achCat||"all",He(e)})}),t.querySelectorAll("[data-claim-ach]").forEach(x=>{x.addEventListener("click",()=>{const B=String(x.dataset.claimAch),u=e.sim.claimAchievement(B);if(e.showToast(u.msg,u.ok?"🎖️":"⚠️"),!u.ok)return;const A=t.querySelector(`[data-ach-card="${B}"]`),O=A?.querySelector("[data-ach-cta]");if(A&&O){O.innerHTML='<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>',A.classList.remove("is-patched-pop"),A.offsetWidth,A.classList.add("is-patched-pop");const M=e.sim.homeStateWhileVisiting??e.sim.state,d=Ds(M),h=Ut.filter(U=>{const v=d.achievements[U.id];return!!(v?.unlockedAt&&!v?.claimedAt)}).length,m=t.querySelector("#btnClaimAllAchievements");m&&(h>0?m.textContent=`Nhận tất cả (${h})`:m.remove());const k=t.querySelector('[data-psub="achievements"] .hs-tab-badge');k&&(h>0?k.textContent=String(h):k.remove());const D=e.sim.getUnlockedLoginDayMax(M),R=jt.filter(U=>U.day<=D&&!d.claimedLoginDays.includes(U.day)).length,N=t.querySelector('[data-atab="profile"] .hs-tab-badge');N&&(h+R>0?N.textContent=String(h+R):N.remove()),e.refreshHeader();return}He(e)})}),t.querySelectorAll("[data-play-cutscene]").forEach(x=>{x.addEventListener("click",()=>{e.playStoryCutscene(String(x.dataset.playCutscene))})}),t.querySelectorAll("[data-npc-talk]").forEach(x=>{x.addEventListener("click",()=>{const B=x.dataset.npcTalk,u=Number(x.dataset.choice)===1?1:0,A=e.sim.talkWithVillagerChoice(B,u);e.showToast(A.msg,A.ok?"💝":"☕"),He(e)})}),t.querySelectorAll("[data-npc-gift]").forEach(x=>{x.addEventListener("click",()=>{const B=x.dataset.npcGift,u=x.dataset.giftItem,A=e.sim.giftItemToVillager(B,u);e.showToast(A.msg,A.ok?"💝":"🧺"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-npc-keepsake]").forEach(x=>{x.addEventListener("click",()=>{const B=x.dataset.npcKeepsake,u=e.sim.claimVillagerKeepsake(B);e.showToast(u.msg,u.ok?"🎁":"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-almanac]").forEach(x=>{x.addEventListener("click",()=>{const B=x.dataset.claimAlmanac,u=e.sim.claimAlmanacChapterReward(B);e.showToast(u.msg,u.ok?"📚":"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-deco-set]").forEach(x=>{x.addEventListener("click",()=>{const B=x.dataset.claimDecoSet;if(!B)return;const u=e.sim.claimDecoCollectionSetReward(B);u.ok||e.showToast(u.msg,"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-login]").forEach(x=>{x.addEventListener("click",()=>{const B=e.sim.claimLoginDayReward(Number(x.dataset.claimLogin));e.showToast(B.msg,B.ok?"📅":"🔒"),He(e)})})}function Te(e){Pi("quest");const t=e.root.querySelector("#questDialogContent");if(!t)return;const n=e.sim.ensureFarmBarn(),s=e.sim.getActiveStoryQuest(),i=e.sim.getStoryAutoActionPreview(),a=e.sim.getGardenQuestSummary(),g=e.sim.getReadyOwlOrdersCount(),o=(s?.completed?1:0)+a.readyCount+e.sim.state.owlQuests.filter(m=>m.completed&&!m.claimed).length+e.sim.state.dailyQuests.filter(m=>m.completed&&!m.claimed).length,r=e.sim.getWeeklyDerbySummary(),c=r.claimableMilestonesCount+(r.activeTaskReady?1:0);if(!e.selectedOwlOrderId||!n.owlOrders.some(m=>m.id===e.selectedOwlOrderId)){const m=n.owlOrders.find(k=>e.sim.canFulfillFarmOwlOrder(k));e.selectedOwlOrderId=(m??n.owlOrders[0])?.id??null}const b=`
      <div class="workshop-tabs" role="group" aria-label="Đơn Hàng Cú, Nhiệm Vụ &amp; Derby" style="margin-bottom:12px;">
        <button type="button" data-qtab="orders" data-active="${e.activeQuestTab==="orders"}" aria-pressed="${e.activeQuestTab==="orders"}" class="brass-btn">
          Đơn Cú <span class="nb-tab-badge">${g}/${n.owlOrders.length}</span>
        </button>
        <button type="button" data-qtab="quests" data-active="${e.activeQuestTab==="quests"}" aria-pressed="${e.activeQuestTab==="quests"}" class="brass-btn">
          Nhiệm Vụ ${o>0?`<span class="nb-tab-badge">${o}</span>`:""}
        </button>
        <button type="button" data-qtab="derby" data-active="${e.activeQuestTab==="derby"}" aria-pressed="${e.activeQuestTab==="derby"}" class="brass-btn">
          🏆 Derby ${c>0?`<span class="nb-tab-badge">${c}</span>`:""}
        </button>
      </div>
    `;if(e.activeQuestTab==="derby"){const m=t.dataset?.activeQuestTab,k=typeof t.scrollTop=="number"?t.scrollTop:0;t.innerHTML=b+fo(e),t.dataset&&(t.dataset.activeQuestTab="derby"),typeof t.scrollTop=="number"&&(t.scrollTop=m==="derby"?k:0),t.querySelectorAll("[data-qtab]").forEach(D=>{D.addEventListener("click",()=>{e.activeQuestTab=D.dataset.qtab,Te(e)})}),wo(t,e,()=>Te(e));return}if(t.dataset&&(t.dataset.activeQuestTab=e.activeQuestTab),e.activeQuestTab==="orders"){const m=Date.now();e.sim.tickTrashedOwlOrders(m);const k=n.owlOrders.find(q=>q.id===e.selectedOwlOrderId)??n.owlOrders[0],D=!!(k?.trashedUntilAt&&k.trashedUntilAt>m),R=k?e.sim.canFulfillFarmOwlOrder(k):!1,N=(n.deliveryStreak??0)%3,U=n.owlOrders.map(q=>{const $=k?.id===q.id,V=!!(q.trashedUntilAt&&q.trashedUntilAt>m),z=!V&&e.sim.canFulfillFarmOwlOrder(q),j=V?Math.max(1,Math.ceil((q.trashedUntilAt-m)/1e3)):0,Q=q.portraitSprite||xo[q.senderId]||(q.senderName.includes("Luna")?"crest-ravenclaw":void 0),T=Q&&/^[a-z0-9_-]+$/i.test(Q)?Q:null,E=T?`<img src="/game/trang-trai-hang-soc/sprites/${T}.webp" alt="${p(q.senderName)}" class="owl-note-portrait" />`:`<span class="owl-note-emoji">${p(Ie(q.portraitEmoji,q.senderName))}</span>`,_=V?`<span style="font-size:11px;font-weight:700;opacity:0.78;">⏳ ${de(j)}</span>`:q.requirements.slice(0,3).map(G=>{const K=ce(G.itemId);return`<img src="${K.iconSrc}" alt="${p(K.name)}" title="${G.qty} ${p(K.name)}" class="owl-note-mini-item" />`}).join(""),F=e.sim.getOwlOrderSpotlightBonus(q);return`
            <button
              type="button"
              class="owl-pin-note ${$?"selected":""} ${z?"ready":""}"
              style="${V?"opacity:0.68;":""}"
              data-select-owl="${p(q.id)}"
            >
              <div class="owl-note-avatar-box">${E}</div>
              <div class="owl-note-info">
                <div class="owl-note-sender">${V?"Đang gọi đơn mới":p(q.senderName)}</div>
                <div class="owl-note-mini-row">${_}</div>
                ${!V&&q.isFeastMarquee?'<span class="owl-feast-tag">🎪 Tiệc</span>':""}
                ${!V&&F.hasSpotlight?'<span class="owl-spotlight-tag">🎪 +1🌿</span>':""}
              </div>
              ${z?'<span class="owl-ready-tick" aria-label="Đủ hàng">✓</span>':""}
            </button>
          `}).join(""),v=q=>{if(!q)return"";const $=Date.now();if(!!(q.trashedUntilAt&&q.trashedUntilAt>$)){const j=Math.max(1,Math.ceil((q.trashedUntilAt-$)/1e3));return`
            <div class="owl-detail-sheet">
              <div class="owl-detail-head">
                <div>
                  <div class="owl-detail-title">🦉 Đơn Đang Làm Mới</div>
                  <div class="owl-detail-sub hs-glance-strip" title="Xé đơn khó miễn phí không giới hạn lượt — đơn mới tự về sau 5 phút hoặc gọi ngay bằng 1 Cát Thời Gian">
                    <span class="hs-glance-chip">⏳ ${ne(j)}</span>
                    <span class="hs-glance-chip is-ok">🧹 Miễn phí</span>
                    <span class="hs-glance-chip is-gold">⚡ 1 ⏳ gọi gấp</span>
                  </div>
                </div>
              </div>
              <button type="button" id="btnRestoreTrashedOwlOrder" class="brass-btn gold-cta" style="width:100%;margin-top:10px;padding:8px 12px;">
                ⏳ Gọi đơn mới ngay (1 Cát)
              </button>
            </div>
          `}const z=e.sim.getOwlOrderSpotlightBonus(q);return`
          <div class="owl-detail-sheet">
            <div class="owl-detail-head">
              <div class="owl-detail-head-copy">
                <div class="owl-detail-title">${p(q.senderName)}</div>
                <div class="owl-detail-sub hs-glance-strip">
                  <span class="hs-glance-chip">🦉 ${p(q.owlName)}</span>
                  <span class="hs-glance-chip is-gold" title="Giao liên tiếp 3 đơn nhận thưởng chuỗi +20% Sickle và +1 Phân Ủ Thảo Dược">🔥 ${N}/3 · +20%🪙 +1🌿</span>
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
              ${q.requirements.map((j,Q)=>{const T=ce(j.itemId),E=e.sim.getFarmItemCount(j.itemId),_=e.sim.ensureNeighborSocial(),F=Math.max(0,is-_.dailyOwlHelpRequestedCount),G=e.sim.getOwlRequirementHelpState(q.id,Q),K=!!G?.fulfilledAt,X=e.sim.state.sandboxMode||K||E>=j.qty,se=K?`<span class="owl-help-tag done">✓ ${p(G?.helperEmoji??"🦉")}</span>`:G?'<span class="owl-help-tag waiting">🦉 Đang gọi...</span>':X?'<span class="owl-req-status">✓</span>':`<div class="owl-req-actions">
                            <button type="button" class="brass-btn owl-ask-help-btn" data-jump-owl-item="${p(j.itemId)}" title="Dẫn tới ruộng hoặc xưởng sản xuất món này">→ Tìm</button>
                            <button type="button" class="brass-btn owl-ask-help-btn" data-ask-owl-help="${Q}" ${F<=0?"disabled":""} title="Nhờ bạn">🤝 Nhờ (${F})</button>
                          </div>`;return`
                    <div class="owl-req-row ${X?"ok":"lack"}">
                      <img src="${T.iconSrc}" alt="${p(T.name)}" class="owl-req-img" />
                      <div class="owl-req-meta">
                        <div class="owl-req-name">${p(T.name)}</div>
                        <div class="owl-req-count">${K?"✓":`${e.sim.state.sandboxMode?"∞":E}/${j.qty}`}</div>
                      </div>
                      ${se}
                    </div>
                  `}).join("")}
            </div>

            <div class="owl-reward-box">
              <div class="owl-reward-pills">
                <span class="owl-rew-pill gold">🪙 +${q.rewardSickle}</span>
                <span class="owl-rew-pill xp">⭐ +${q.rewardXp+(z?.bonusXp??0)}</span>
                ${z?.hasSpotlight?`<span class="owl-rew-pill plug">${Z("prop_ribbon_unveil")} +${z.bonusCompost}🌿</span>`:""}
                ${q.rewardMugglePlug?`<span class="owl-rew-pill plug">🔌 +${q.rewardMugglePlug}</span>`:""}
                ${(q.isFeastMarquee||(n.ordersDelivered+1)%3===0)&&e.sim.getPhoenixTalismanCount()<We?`<span class="owl-rew-pill plug">${Z("beast_phoenix")} +1</span>`:""}
              </div>
            </div>
          </div>
        `},P=(q,$)=>{q.querySelector("#btnTrashOwlOrder")?.addEventListener("click",()=>{if($){const V=e.sim.trashFarmOwlOrder($.id);e.showToast(V.msg,V.ok?"🧹":"⚠️"),Te(e)}}),q.querySelector("#btnRestoreTrashedOwlOrder")?.addEventListener("click",()=>{if($){const V=e.sim.instantRestoreTrashedOwlOrder($.id);e.showToast(V.msg,V.ok?"🦉":"⏳"),Te(e),e.refreshHeader()}}),q.querySelector("#btnRefreshOwlOrder")?.addEventListener("click",()=>{$&&(e.sim.refreshFarmOwlOrder($.id),e.selectedOwlOrderId=null,Te(e))}),q.querySelectorAll("[data-ask-owl-help]").forEach(V=>{V.addEventListener("click",()=>{if(!$)return;const z=Number(V.dataset.askOwlHelp);if(!Number.isFinite(z))return;const j=e.sim.requestPlayerOwlCrateHelp($.id,z);j.ok||e.showToast(j.msg,"⚠️"),Te(e)})}),q.querySelectorAll("[data-jump-owl-item]").forEach(V=>{V.addEventListener("click",()=>{const z=V.dataset.jumpOwlItem;e.root.querySelector("#questDialog")?.close(),e.jumpToMissingFarmItem(z)})})},C=v(k);t.innerHTML=`
        ${b}
        <div class="owl-pinboard-shell">
          <div class="owl-pinboard-grid">
            <div class="owl-pin-notes-col">${U}</div>
            ${C}
          </div>
          <div class="owl-cta-bar">
            <button
              type="button"
              id="btnSendOwlOrder"
              class="owl-green-send-btn ${R?"ready":"not-ready"}"
            >
              ${D?"⏳ Gọi đơn (1 Cát)":R?"Giao hàng":"Mở Kho"}
            </button>
          </div>
        </div>
      `,t.querySelectorAll("[data-qtab]").forEach(q=>{q.addEventListener("click",()=>{e.activeQuestTab=q.dataset.qtab,Te(e)})}),t.querySelectorAll("[data-select-owl]").forEach(q=>{q.addEventListener("click",()=>{const $=q.dataset.selectOwl??null;if(!$||$===e.selectedOwlOrderId)return;e.selectedOwlOrderId=$;const z=e.sim.ensureFarmBarn().owlOrders.find(T=>T.id===$),j=t.querySelector(".owl-detail-sheet"),Q=t.querySelector("#btnSendOwlOrder");if(z&&j&&Q){t.querySelectorAll("[data-select-owl]").forEach(F=>{F.classList.toggle("selected",F.dataset.selectOwl===$)}),j.outerHTML=v(z);const T=t.querySelector(".owl-detail-sheet");T&&P(T,z);const E=!!(z.trashedUntilAt&&z.trashedUntilAt>Date.now()),_=!E&&e.sim.canFulfillFarmOwlOrder(z);Q.classList.toggle("ready",_),Q.classList.toggle("not-ready",!_),Q.textContent=E?"⏳ Gọi đơn (1 Cát)":_?"Giao hàng":"Mở Kho";return}Te(e)})}),P(t,k),t.querySelector("#btnSendOwlOrder")?.addEventListener("click",()=>{const q=e.sim.ensureFarmBarn(),$=q.owlOrders.find(z=>z.id===e.selectedOwlOrderId)??q.owlOrders[0];if(!$)return;if($.trashedUntilAt&&$.trashedUntilAt>Date.now()){const z=e.sim.instantRestoreTrashedOwlOrder($.id);e.showToast(z.msg,z.ok?"🦉":"⏳"),Te(e),e.refreshHeader();return}if(!e.sim.canFulfillFarmOwlOrder($)){const z=e.sim.fulfillFarmOwlOrder($.id);e.showToast(z.msg,"🧺"),e.root.querySelector("#questDialog").close(),e.openWorkshopDialog("barn");return}const V=e.sim.fulfillFarmOwlOrder($.id);V.ok&&(qi(),e.showToast(V.msg,"🦉")),e.selectedOwlOrderId=null,Te(e)});return}const S=Date.now(),I=(m,k,D=!1,R=!1)=>{const N=Math.min(100,Math.round(m.progress/Math.max(1,m.targetAmount)*100)),U=D&&m.dialogue?m.dialogue.length>72?`<details class="hs-glance-details"><summary>${Z("m3_piece_scroll")} Lời nhắn cốt truyện</summary><p>${p(m.dialogue)}</p></details>`:`<div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.35;">${p(m.dialogue)}</div>`:"",v=R&&!m.completed&&!m.claimed&&m.rerollCooldownUntil&&m.rerollCooldownUntil>S?Math.ceil((m.rerollCooldownUntil-S)/1e3):0,P=R&&a.dailyLimitReached,C=R&&!P&&!m.completed&&!m.claimed?`<button type="button" data-garden-reroll="${p(m.id)}" class="brass-btn" ${v>0?"disabled":""} style="padding:4px 9px;font-size:11px;min-height:30px;margin-top:6px;" title="Đổi sang một nhiệm vụ làm vườn khác (hồi chiêu 2 phút)">${v>0?`⏳ ${de(v)}`:"↻ Đổi việc"}</button>`:"";return`
        <div class="quest-card-mini" style="color:var(--ink);${P?"opacity:0.78;":""}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <span class="hs-card-title" style="color:var(--ink);">${p(m.giverEmoji)} ${p(m.title)}</span>
            <span class="hs-glance-chip">${p(k)}</span>
          </div>
          ${U}
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${N}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
            <span class="hs-glance-chip ${m.completed?"is-ok":""}">${Math.min(m.progress,m.targetAmount)}/${m.targetAmount}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip is-gold">🪙 +${m.rewardSickle}</span>
              <span class="hs-glance-chip">⭐ +${m.rewardXp}</span>
              ${m.rewardFarmXp&&m.rewardFarmXp>0?`<span class="hs-glance-chip is-ok">🌾 +${m.rewardFarmXp}</span>`:""}
              ${m.rewardTimeSand>0?`<span class="hs-glance-chip is-gold">⏳ +${m.rewardTimeSand}</span>`:""}
            </div>
          </div>
          ${P?`<div style="margin-top:6px;font-size:12px;color:var(--ink-soft);font-weight:700;">⏳ Đã đủ ${a.dailyLimit}/${a.dailyLimit} hôm nay · Hẹn 00:00</div>`:m.claimed?'<div style="margin-top:6px;font-size:12px;color:#15803d;font-weight:700;">✓ Đã nhận</div>':m.completed?`<button type="button" data-modal-claim="${p(m.id)}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">🎁 Nhận</button>`:D?`<button id="btnModalStarStory" type="button" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">${p(i.shortLabel)}</button>`:C}
        </div>
      `},l=e.sim.getRequiredLevelTrial(),y=e.sim.getWinsProgressForCurrentLevel(),L=m=>{const k=e.sim.getDisciplineStageInfo(m);return k.isMaxed?`👑${k.maxStage}`:`${k.currentStage}/${k.maxStage}`},H=l&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="hs-card-title">
              🔥 Đề Cử (${y.current}/${y.required}): ${l.icon} ${p(l.shortVi)} (${L(l.kind)})
            </div>
            <button type="button" data-modal-open-trial="${l.kind}" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">▶️ Chơi</button>
          </div>
        </div>
      `:"",w=s?`Ch.${s.chapter??1} · ${e.sim.state.storyQuestIndex+1}/${Ei.length}`:"",f=e.sim.getYuleEventStatus(),x=f.dayDef?.main,B=f.day>0&&f.claimedMainDays.includes(f.day),u=x?Rs(e.sim.state,x):0,A=!!(x&&u>=x.amount),O=x?Math.min(100,Math.round(u/Math.max(1,x.amount)*100)):0,M=f.dayDef?.side.map(m=>{const k=f.claimedSideTaskIds.includes(m.id),D=Rs(e.sim.state,m),R=D>=m.amount;return`<div class="quest-card-mini" style="padding:9px;margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:12px;font-weight:700;">${p(m.titleVi)} <span style="color:var(--ink-soft);">(${Math.min(D,m.amount)}/${m.amount} • +${m.rewardSickles.toLocaleString("vi-VN")} 🪙)</span></span>${k?'<span style="color:#15803d;font-weight:800;">✓</span>':`<button type="button" class="brass-btn ${R?"gold-cta":""}" data-yule-side="${p(m.id)}" style="padding:4px 8px;font-size:11px;${R?"":"opacity:0.62;"}">Nhận</button>`}</div>`}).join("")??"",d=f.active&&x?`<div class="quest-card-mini" style="padding:12px;border:1px solid #d97706;background:linear-gradient(135deg,rgba(254,243,199,.9),rgba(219,234,254,.8));"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;"><strong>${Z("yule_blue_spruce_starlight")} Yule • Ngày ${f.day}/36</strong><span class="hs-glance-chip">${p(f.dayDef?.titleVi??"")}</span></div><div style="font-size:13px;font-weight:800;margin-top:7px;">${p(x.titleVi)}</div><div class="quest-bar"><div class="quest-bar-fill" style="width:${O}%"></div></div><div style="font-size:11px;color:var(--ink-soft);margin-top:3px;">${Math.min(u,x.amount)}/${x.amount}</div>${B?'<div style="margin-top:7px;color:#15803d;font-weight:800;">✓ Đã nhận phần thưởng ngày</div>':`<button type="button" data-yule-main="${f.day}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;${A?"":"opacity:0.65;"}">🎁 Nhận phần thưởng ngày</button>`}<div class="hs-glance-strip" style="margin-top:9px;"><span class="hs-glance-chip">🎄 NV phụ</span><span class="hs-glance-chip is-gold" title="Mỗi nhiệm vụ phụ thưởng tối đa 5.000 Sickle">🪙 ≤5.000/việc</span></div>${M}</div>`:"",h=o>0?`<button type="button" id="btnClaimAllReadyQuests" class="brass-btn gold-cta" style="width:100%;margin-bottom:10px;padding:10px 14px;font-size:14px;">🎁 Nhận Tất Cả (${o})</button>`:"";t.innerHTML=`
      ${b}
      ${h}
      ${d}
      ${H}
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px;margin-bottom:6px;">
        <h3 class="hs-section-title" style="margin:0;">🌾 Làm Vườn Liên Hoàn</h3>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip ${a.dailyLimitReached?"is-gold":"is-ok"}" title="Mỗi ngày hoàn thành tối đa ${a.dailyLimit} Nhiệm Vụ Làm Vườn (làm mới lúc 00:00 giờ VN)">🌱 Hôm nay ${e.sim.state.sandboxMode?"∞":`${a.dailyClaimed}/${a.dailyLimit}`}</span>
          <span class="hs-glance-chip is-gold" title="Cứ hoàn thành 5 Nhiệm Vụ Làm Vườn nhận ngay +2 Sao Phép Thuật, Sương Mai, Phân Ủ &amp; Cát Thời Gian">🎁 Rương ${a.streakToChest}/${a.milestoneEvery} · +2🌟</span>
          ${a.completedTotal>0?`<span class="hs-glance-chip">✓ ${a.completedTotal}</span>`:""}
        </div>
      </div>
      ${a.dailyLimitReached?`<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${a.dailyLimit}/${a.dailyLimit} Nhiệm Vụ Làm Vườn hôm nay · Làm mới sau ${ne(as())}</div>`:""}
      <div class="grid-2col" data-garden-quests-grid="1">
        ${a.quests.map(m=>I(m,"Làm vườn",!1,!0)).join("")}
      </div>

      <h3 class="hs-section-title" style="margin-top:14px;">📖 Cốt Truyện</h3>
      ${s?I(s,w,!0):'<div class="quest-card-mini">🎉 Đã hoàn thành!</div>'}

      ${e.sim.state.owlQuests.length>0?`<h3 class="hs-section-title" style="margin-top:14px;">✉️ Thư Nhờ Cú (${e.sim.state.owlQuests.length} việc)</h3>
      <div class="grid-2col" data-owl-quests-grid="1">
        ${e.sim.state.owlQuests.map(m=>I(m,"Thư Cú")).join("")}
      </div>`:""}

      <h3 class="hs-section-title" style="margin-top:14px;">📰 Hàng Ngày (${e.sim.state.dailyQuests.length} việc)</h3>
      <div class="grid-2col">
        ${e.sim.state.dailyQuests.map(m=>I(m,`⏳ ${ne(as())}`)).join("")}
      </div>
    `,t.querySelector("#btnClaimAllReadyQuests")?.addEventListener("click",()=>{e.sim.claimAllReadyQuests().claimedCount>0&&(Te(e),e.refreshHeader())}),t.querySelectorAll("[data-qtab]").forEach(m=>{m.addEventListener("click",()=>{e.activeQuestTab=m.dataset.qtab,Te(e)})}),t.querySelectorAll("[data-modal-open-trial]").forEach(m=>{m.addEventListener("click",()=>{const k=m.dataset.modalOpenTrial;e.root.querySelector("#questDialog")?.close(),e.openTrialMinigame(k)})}),t.querySelector("[data-yule-main]")?.addEventListener("click",()=>{const m=Number(t.querySelector("[data-yule-main]")?.dataset.yuleMain),k=e.sim.claimYuleMainDay(m);e.showToast(k.msg,k.ok?"🎄":"⚠️"),Te(e)}),t.querySelectorAll("[data-yule-side]").forEach(m=>{m.addEventListener("click",()=>{const k=e.sim.claimYuleSideTask(m.dataset.yuleSide);e.showToast(k.msg,k.ok?"🪙":"⚠️"),Te(e)})}),t.querySelectorAll("[data-modal-claim]").forEach(m=>{m.addEventListener("click",()=>{e.sim.claimQuest(m.dataset.modalClaim),Te(e),e.refreshHeader()})}),t.querySelectorAll("[data-garden-reroll]").forEach(m=>{m.addEventListener("click",()=>{const k=e.sim.rerollGardenQuest(m.dataset.gardenReroll);e.showToast(k.msg,k.ok?"🌱":"⏳"),Te(e)})}),t.querySelector("#btnModalStarStory")?.addEventListener("click",()=>{const m=e.sim.completeStoryStepWithStar();Lo(e,m,!0)})}function Lo(e,t,n=!1){const s=e.root.querySelector("#questDialog");if(t.ok){typeof t.placedGx=="number"&&typeof t.placedGy=="number"&&(ke(e.cam,t.placedGx,t.placedGy),e.onCameraJump?.()),s?.open&&Te(e);return}const i=t.reason==="missing_gold"?"🪙":t.reason==="locked_level"?"🔒":t.reason==="go_workshop"?"🥧":t.reason==="go_farm"?"🌾":t.reason==="go_pasture"?"🐑":t.reason==="open_orders"?"🦉":t.reason==="open_cargo"?"📦":t.reason==="open_stand"?"🪙":t.reason==="open_fishing"?"🐟":t.reason==="open_mine"?"⛏️":t.reason==="go_upgrade"?"⬆️":"🌟";e.showToast(t.msg,i);const a=()=>{typeof t.placedGx=="number"&&typeof t.placedGy=="number"&&(ke(e.cam,t.placedGx,t.placedGy),e.onCameraJump?.())};switch(t.reason){case"open_match3":n&&s?.close(),e.openTrialMinigame();break;case"go_workshop":n&&s?.close(),t.targetUid?(a(),e.inspectSelection={kind:"building",uid:t.targetUid},e.renderInspector()):e.openWorkshopDialog("brew");break;case"go_farm":n&&s?.close(),a(),e.openSeedTray(void 0,t.targetUid);break;case"go_pasture":n&&s?.close(),a(),e.openPastureTray(void 0,t.targetUid);break;case"open_orders":e.activeQuestTab="orders",e.renderQuestDialog(),s&&!s.open&&s.showModal();break;case"open_cargo":n&&s?.close(),e.openWorkshopDialog("cargo");break;case"open_stand":n&&s?.close(),e.openWorkshopDialog("stand");break;case"open_fishing":n&&s?.close(),e.openRiverFishingDialog();break;case"open_mine":n&&s?.close(),e.openWorkshopDialog("mine");break;case"go_upgrade":n&&s?.close(),a(),t.targetUid&&(e.inspectSelection={kind:"building",uid:t.targetUid},e.renderInspector());break}}let nt="zones",Zt="all";function Jt(e){const t=e.root.querySelector("#roadmapDialogContent"),n=t.dataset.activeRmTab??"",s=pt(t),i=new Set(e.sim.state.unlockedZones),a=e.sim.getRequiredLevelTrial(),g=Ke.filter(b=>i.has(b.id)||e.sim.state.sandboxMode).length,o=`
      <div class="hs-tabs" role="tablist" aria-label="Bản Đồ &amp; Lộ Trình">
        <button type="button" role="tab" data-rmtab="zones" aria-selected="${nt==="zones"}" class="hs-tab">Vùng đất <span class="hs-tab-badge">${g}/${Ke.length}</span></button>
        <button type="button" role="tab" data-rmtab="milestones" aria-selected="${nt==="milestones"}" class="hs-tab">Cột mốc <span class="hs-tab-badge">Lv.${e.sim.state.level.toLocaleString("vi-VN")}/${Ee.toLocaleString("vi-VN")}</span></button>
      </div>
    `,r=a&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?(()=>{const b=e.sim.getWinsProgressForCurrentLevel();return`<div class="quest-card-mini trial-quest-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="hs-card-title">
                🔥 Đề Cử Lv.${e.sim.state.level} (${b.current}/${b.required}): ${a.icon} ${p(a.shortVi)}
              </div>
              <button type="button" id="btnRoadmapPlayTrial" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">
                ▶️ Chơi
              </button>
            </div>`})():"";let c="";if(nt==="zones"){const b=Ke.map(S=>{const I=i.has(S.id)||e.sim.state.sandboxMode,l=!I&&e.sim.state.level>=S.unlockLevel,y=$s(S);return`
          <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div class="hs-card-title">${I?"✅":"🌫️"} ${S.name}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
              <span>Lv.${S.unlockLevel} · ${y>0?`🌟 ${y}`:"✓"}</span>
              <div style="display:flex;gap:5px;">
                <button type="button" data-cam-zone="${S.id}" class="brass-btn" style="padding:4px 8px;font-size:12px;">👁️ Xem</button>
                ${l?`<button type="button" data-unlock-zone="${S.id}" class="brass-btn gold-cta" style="padding:4px 8px;font-size:12px;">🔓 Mở</button>`:""}
              </div>
            </div>
          </div>
        `}).join("");c=`${r}<div class="grid-2col">${b}</div>`}else{const b=Bi(e.sim.state.level,Zt);c=`
        ${`
        <div class="hs-tabs" role="tablist" aria-label="Lọc chặng cấp độ" style="margin-block-end:8px;">
          ${[{id:"all",label:"Tất cả mốc lớn"},{id:"classic",label:"Lv.1–100"},{id:"prestige",label:"Lv.101–1.000"},{id:"legend",label:"Lv.1.001–777.777"}].map(l=>`<button type="button" role="tab" data-rmera="${l.id}" aria-selected="${Zt===l.id}" class="hs-tab">${l.label}</button>`).join("")}
        </div>
      `}
        <div class="hs-card-list">
          ${b.map(l=>{const y=e.sim.state.level>=l.level,L=l.unlockedItemIds.map(w=>J(w)?.name).filter(Boolean).join(", "),H=l.titleUnlock?`${l.titleUnlock}${L?` · ${L}`:""}`:L||l.milestoneNote||"";return`
                <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:10px;opacity:${y?"1":"0.78"};">
                  <div style="min-inline-size:0;">
                    <span style="font-weight:700;font-size:13px;">${y?"🌟":"🔒"} Lv.${l.level.toLocaleString("vi-VN")}</span>
                    ${H?`<span style="font-size:12px;margin-left:6px;">${p(H)}</span>`:""}
                  </div>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;">+🪙${l.rewardSickle.toLocaleString("vi-VN")}${l.rewardTimeSand>0?` · +⏳${l.rewardTimeSand}`:""}</span>
                </div>
              `}).join("")}
        </div>
      `}t.innerHTML=o+c,t.dataset.activeRmTab=nt,Qe(t,s,!!(n&&n!==nt)),t.querySelectorAll("[data-rmtab]").forEach(b=>{b.addEventListener("click",()=>{nt=b.dataset.rmtab==="milestones"?"milestones":"zones",Jt(e)})}),t.querySelectorAll("[data-rmera]").forEach(b=>{b.addEventListener("click",()=>{const S=b.dataset.rmera;Zt=S==="classic"||S==="prestige"||S==="legend"?S:"all",Jt(e)})}),t.querySelector("#btnRoadmapPlayTrial")?.addEventListener("click",()=>{e.root.querySelector("#roadmapDialog")?.close(),e.openTrialMinigame()}),t.querySelectorAll("[data-cam-zone]").forEach(b=>{b.addEventListener("click",()=>{const S=ua(b.dataset.camZone);ke(e.cam,(S.x1+S.x2)*.5,(S.y1+S.y2)*.5),e.root.querySelector("#roadmapDialog").close()})}),t.querySelectorAll("[data-unlock-zone]").forEach(b=>{b.addEventListener("click",()=>{const S=e.sim.unlockZone(b.dataset.unlockZone);e.showToast(S.msg,S.ok?"✨":"🔒"),Jt(e)})})}function Ne(e,t,n,s,i=n.length,a=n.length){const g=n.map(([o,r])=>`<button type="button" data-${t}="${o}" data-active="${o===s}" aria-pressed="${o===s}">${r}</button>`).join("");return`<div class="hs-set-row"><span class="hs-set-k">${e}</span><div class="hs-seg" role="group" aria-label="${e}" style="--hs-seg-cols:${i};--hs-seg-wide:${a}">${g}</div></div>`}function Me(e){const t=e.root.querySelector("#settingsDialogContent"),n=pt(t),s=e.sim.state,i=e.sprites?e.sprites.isToonEnabled():!0,a=e.getEffectiveA11ySettings(),g=typeof window<"u"&&!1,o=[{key:"master",label:"Tổng"},{key:"music",label:"Nhạc nền"},{key:"sfx",label:"Hiệu ứng"},{key:"voice",label:"Giọng đọc"}],r=Object.values(s.stashedDecorInventory??{}).reduce((c,b)=>c+b,0);t.innerHTML=`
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
          ${o.map(c=>{const b=Math.round((a.volumes[c.key]??.85)*100);return`
                <label class="aaa-slider-row" style="font-size:12px;font-weight:700;">
                  <span>${c.label}</span>
                  <input type="range" min="0" max="100" value="${b}" data-vol-bus="${c.key}" />
                  <span data-vol-val="${c.key}">${b}%</span>
                </label>
              `}).join("")}
        </div>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Hiển thị &amp; Trợ năng</h3>
        ${Ne("Kiểu vẽ","toon",[["on","Viền nâu"],["off","2.5D"]],i?"on":"off")}
        ${Ne("Đồ hoạ","renderer-mode",[["webgl2","WebGL2"],["canvas","Cổ điển"]],s.settings.rendererMode??"webgl2")}
        ${Ne("Giáng Sinh","yule-theme-mode",[["auto","Tự động"],["on","Luôn bật"],["off","Tắt"]],s.settings.yuleThemeMode??"auto")}
        ${Ne("Chế độ màu","cb-mode",[["none","Mặc định"],["protanopia","Đỏ-Lục"],["deuteranopia","Lục-Đỏ"],["tritanopia","Xanh-Vàng"]],a.colorblindMode,2,4)}
        ${Ne("Cỡ chữ","font-scale",[["100","100%"],["125","125%"],["150","150%"]],String(a.fontScale))}
        <label class="switch-row">
          <span>Tương phản cao</span>
          <input id="swHighContrast" type="checkbox" switch ${a.highContrast?"checked":""} />
        </label>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Bầu trời &amp; Nhịp độ</h3>
        ${Ne("Giờ","time",[["realtime","Tự động"],["dawn","Bình minh"],["day","Ngày"],["dusk","Chiều"],["night","Đêm"]],s.settings.timeOverride,3)}
        ${Ne("Lễ hội","fest",[["auto","Tự động"],["lunar_tet","Tết Việt"],["mid_autumn","Trung Thu"],["halloween","Halloween"],["christmas","Giáng Sinh"],["quidditch_cup","Quidditch"]],s.settings.activeFestival,3,6)}
        ${Ne("Thời tiết","weather",[["auto","Tự động"],["clear","Nắng"],["cloudy","Mây"],["rain","Mưa"],["storm","Giông"],["snow","Tuyết"],["fog","Sương"]],s.settings.weatherOverride,4,7)}
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Điền trang &amp; Cẩm nang</h3>
        <div class="aaa-slot-grid" style="margin-bottom:8px;">
          ${["layout_1","layout_2","layout_3"].map((c,b)=>{const S=s.layoutPresets?.[c];return`
                <div class="aaa-slot-card">
                  <div style="font-size:12px;font-weight:700;">${S?p(S.label):`Bản vẽ #${b+1}`}</div>
                  <div style="font-size:11px;color:var(--ink-soft);">${S?`${S.placements.length} công trình`:"Trống"}</div>
                  <div style="display:flex;gap:5px;">
                    <button type="button" data-save-layout="${c}" class="brass-btn" style="flex:1;padding:4px 6px;font-size:12px;">Lưu</button>
                    <button type="button" data-load-layout="${c}" ${S?"":"disabled"} class="brass-btn ${S?"gold-cta":""}" style="flex:1;padding:4px 6px;font-size:12px;">Dùng</button>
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
        ${g?`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                <label class="switch-row" style="width:100%;">
                  <span>Sandbox (Dev)</span>
                  <input id="swSandbox" type="checkbox" switch ${s.sandboxMode?"checked":""} />
                </label>
                <button id="btnPreview100" type="button" class="brass-btn" style="font-size:12px;">${e.sim.isHeadmasterPreview?"Về Save":"Xem Lv.777.777"}</button>
                <button id="btnTestFireworks" type="button" class="brass-btn" style="font-size:12px;">Pháo hoa</button>
                <button id="btnTestEscape" type="button" class="brass-btn" style="font-size:12px;">Thả Niffler</button>
              </div>`:""}
      </div>
    `,Qe(t,n),"switch"in HTMLInputElement.prototype||Be(()=>import("./vendor-CRKmi7r_.js").then(c=>c.i),[]).catch(()=>{}),t.querySelector("#swBgm")?.addEventListener("change",c=>{s.settings.bgmEnabled=c.currentTarget.checked,e.sim.audio.bgmEnabled=s.settings.bgmEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSfx")?.addEventListener("change",c=>{s.settings.soundEnabled=c.currentTarget.checked,e.sim.audio.enabled=s.settings.soundEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSandbox")?.addEventListener("change",c=>{typeof window<"u"}),t.querySelectorAll("[data-time]").forEach(c=>{c.addEventListener("click",()=>{s.settings.timeOverride=c.dataset.time,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-fest]").forEach(c=>{c.addEventListener("click",()=>{s.settings.activeFestival=c.dataset.fest,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-weather]").forEach(c=>{c.addEventListener("click",()=>{s.settings.weatherOverride=c.dataset.weather,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-toon]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.toon==="on";e.sim.state.settings.toonEnabled=b,e.sim.saveToStorage(),Me(e),(e.sprites?e.sprites.setToonEnabledAsync(b):Promise.resolve()).then(()=>{e.sim.state.settings.toonEnabled===b&&(typeof window<"u"&&window.dispatchEvent(new CustomEvent("hangsoc:toon-changed")),e.refreshAll())})})}),t.querySelectorAll("[data-renderer-mode]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.rendererMode;(b==="webgl2"||b==="canvas")&&(s.settings.rendererMode=b,e.sim.saveToStorage(),e.refreshAll(),Me(e))})}),t.querySelectorAll("[data-yule-theme-mode]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.yuleThemeMode;(b==="auto"||b==="on"||b==="off")&&(s.settings.yuleThemeMode=b,typeof document<"u"&&(document.documentElement.dataset.yuleTheme=e.sim.isYuleVisualThemeActive()||e.sim.isWinterMainMapActive()?"true":"false"),e.sim.saveToStorage(),e.refreshAll(),Me(e))})}),t.querySelector("#btnReplayTutorial")?.addEventListener("click",()=>{e.root.querySelector("#settingsDialog").close(),e.tutorialMinimized=!1,e.lastFocusedTutorialStepKey="",e.sim.restartTutorial(),e.panCameraToTutorialTarget(),e.refreshAll()}),t.querySelector("#btnPreview100")?.addEventListener("click",()=>{e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.toggleHeadmasterPreview(Ee),e.refreshAll(),Me(e)}),t.querySelector("#btnResetPark")?.addEventListener("click",()=>{e.askConfirm("Bạn có chắc muốn khởi tạo lại Trang Trại Hang Sóc từ đầu không?").then(c=>{c&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.resetNewGame(),ke(e.cam,18,24.5),e.root.querySelector("#settingsDialog")?.close(),e.showToast("Chào mừng trở lại Trang Trại Hang Sóc bình yên!","🏡"))})}),t.querySelectorAll("[data-vol-bus]").forEach(c=>{c.addEventListener("input",()=>{const b=c.dataset.volBus,S=Math.max(0,Math.min(1,Number(c.value)/100)),I=e.getEffectiveA11ySettings();I.volumes[b]=S,s.a11ySettings=I;const l=t.querySelector(`[data-vol-val="${b}"]`);l&&(l.textContent=`${Math.round(S*100)}%`),e.applyStoredA11ySettings(),e.sim.saveToStorage()})}),t.querySelectorAll("[data-cb-mode]").forEach(c=>{c.addEventListener("click",()=>{const b=e.getEffectiveA11ySettings();b.colorblindMode=c.dataset.cbMode,s.a11ySettings=b,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Me(e)})}),t.querySelectorAll("[data-font-scale]").forEach(c=>{c.addEventListener("click",()=>{const b=e.getEffectiveA11ySettings();b.fontScale=Number(c.dataset.fontScale),s.a11ySettings=b,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Me(e)})}),t.querySelector("#swHighContrast")?.addEventListener("change",c=>{const b=e.getEffectiveA11ySettings();b.highContrast=c.currentTarget.checked,s.a11ySettings=b,e.applyStoredA11ySettings(),e.sim.saveToStorage()}),t.querySelectorAll("[data-save-layout]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.saveLayout,S=e.sim.saveLayoutPreset(b);e.showToast(`📐 Đã lưu "${S.label}" (${S.placements.length} công trình)!`,"📐"),Me(e)})}),t.querySelectorAll("[data-load-layout]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.loadLayout,S=e.sim.applyLayoutPreset(b);e.showToast(S.msg,S.ok?"📐":"⚠️"),e.refreshAll(),Me(e)})}),t.querySelector("#btnStashDecor")?.addEventListener("click",()=>{const c=e.sim.stashAllDecorItems();e.showToast(c.msg,c.ok?"📦":"⚠️"),e.refreshAll(),Me(e)}),t.querySelector("#btnRestoreDecor")?.addEventListener("click",()=>{const c=e.sim.restoreAllStashedDecor();e.showToast(c.msg,c.ok?"🌸":"⚠️"),e.refreshAll(),Me(e)}),t.querySelectorAll("[data-save-slot]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.saveSlot,S=e.sim.saveNamedProfileSlot(b);e.showToast(`💾 Đã ghi ${S.label} (Cấp ${S.level})!`,"💾"),Me(e)})}),t.querySelectorAll("[data-load-slot]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.loadSlot,S=e.sim.loadNamedProfileSlot(b);S.ok&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.applyStoredA11ySettings(),e.refreshAll(),e.root.querySelector("#settingsDialog").close()),e.showToast(S.msg,S.ok?"📂":"⚠️")})})}async function Ao(e){return!1}const Ea=()=>li?.uid??"hpvn-local",Eo=e=>{},Bo=e=>!1,St={Gryffindor:"🦁 Gryffindor",Ravenclaw:"🦅 Ravenclaw",Hufflepuff:"🦡 Hufflepuff",Slytherin:"🐍 Slytherin"},ta={clear:"Nắng ấm",cloudy:"Mây nhẹ",rain:"Mưa phùn",storm:"Giông phép",snow:"Tuyết rơi",fog:"Sương mù",fireflies:"Đom đóm",dawn:"Bình minh",day:"Ngày",dusk:"Chiều",night:"Đêm"},ms={Gryffindor:"🦁",Ravenclaw:"🦅",Hufflepuff:"🦡",Slytherin:"🐍"};function xs(e){return e.sim.getPlayerHouse()}function ct(e,t,n=""){const s=fi(e),i=(t||"🧙").trim().slice(0,2);return s?`<span class="floo-avatar-shell ${n}"><img src="${p(s)}" alt="" class="floo-avatar-img" loading="lazy" /><span class="floo-avatar-fallback hidden">${p(i)}</span></span>`:`<span class="floo-avatar-shell ${n}"><span class="floo-avatar-fallback">${p(i)}</span></span>`}function Ba(e){e.querySelectorAll("img.floo-avatar-img").forEach(t=>{t.addEventListener("error",()=>{t.classList.add("hidden"),t.nextElementSibling?.classList.remove("hidden")},{once:!0})})}function bs(e){const t=e.sim.ensureNeighborSocial(),n=xs(e),s=t.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";return{parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",playerName:s,level:e.sim.state.level,house:n,keeperTitle:Ss(e.sim.state.level),magicStars:e.sim.state.match3?.stars??0,buildingsCount:e.sim.state.buildings.length,unlockedZonesCount:e.sim.state.unlockedZones.length,weatherMode:e.sim.state.settings.weatherOverride||"clear",atmosphereMode:e.sim.state.settings.timeOverride||"day",theme:t.postcardTheme||"classic_burrow"}}function ks(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0),le(e),e.inspectSelection=null,e.rideCamUid=null,e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.closeHudPopovers()}function Ho(e,t){if(!t||typeof t!="object")return;const n=t,s=e.sim.ensureNeighborSocial();let i=!1;typeof n.uid=="string"&&n.uid.trim()&&Eo(n.uid);const a=typeof n.garden?.progression?.friendCode=="string"&&n.garden.progression.friendCode.trim()||(n.profile&&typeof n.profile=="object"&&typeof n.profile.friendCode=="string"?String(n.profile.friendCode).trim():"");if(a&&s.playerFriendCode!==a&&(s.playerFriendCode=a,i=!0),n.wallet&&typeof n.wallet.spendable=="number"&&Number.isFinite(n.wallet.spendable)){const r=e.sim.homeStateWhileVisiting??e.sim.state,c=Math.max(0,Math.floor(n.wallet.spendable));if(!r.sandboxMode&&!r.sandboxTainted&&!e.sim.isHeadmasterPreview){const b=!!n.receipt,S=Bo();(b||S||c>=r.galleons)&&r.galleons!==c&&(c>r.galleons&&(e.sim.pendingInboxSickles+=c-r.galleons),r.galleons=c,e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=c),i=!0)}}const g=n.profile&&typeof n.profile=="object"?n.profile:null;if(g){const r=typeof g.username=="string"?g.username.trim():"";r&&r!=="Phù Thủy Hang Sóc"&&r!=="Trang Trại Hang Sóc"&&!s.playerDisplayName&&(s.playerDisplayName=r,i=!0);const c=typeof g.avatarUrl=="string"?g.avatarUrl.trim():"";c&&s.playerAvatarUrl!==c&&(s.playerAvatarUrl=c,i=!0)}const o=n.daily&&typeof n.daily=="object"?n.daily:null;if(o&&typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(Pe,Math.floor(o.helpsLeft)));const r=Math.max(0,Pe-e.flooHelpsLeft);r>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=r,i=!0)}if(Array.isArray(n.helpers)&&n.helpers.length>0){e.flooHelpersToday=n.helpers.map(c=>({uid:String(c.uid||""),name:String(c.name||"Bạn HPVN"),avatarEmoji:c.avatarEmoji,avatarUrl:c.avatarUrl,at:Number(c.at||0)}));const r=di(e.flooHelpersToday,s.lastSeenHelperAt??0);r&&r.textVi&&r.seenAt>(s.lastSeenHelperAt??0)&&(s.lastSeenHelperAt=r.seenAt,i=!0,e.showToast(r.textVi,"🤝"))}i&&(e.sim.saveToStorage(),e.refreshAll())}async function Nt(e,t=!1){if(e.flooLoading)return;const n=Date.now();if(!t&&e.flooLastLoadedAt>0&&n-e.flooLastLoadedAt<8e3)return;e.flooLoading=!0;const s=e.sim.ensureNeighborSocial(),i=xs(e),a=s.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";try{const g=!!e.sim.state.sandboxMode||!!e.sim.state.sandboxTainted||!!e.sim.isHeadmasterPreview;g||Ao(e.sim.state).catch(()=>{}),!e.sim.isVisitingNeighbor&&!g&&await Fe.authoritativeClient.syncProfile({playerName:a,parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",avatarUrl:s.playerAvatarUrl||"",avatarEmoji:ms[i],house:i,level:e.sim.state.level,scene:{weather:e.sim.state.settings.weatherOverride==="auto"?"clear":e.sim.state.settings.weatherOverride,atmosphere:e.sim.state.settings.timeOverride==="realtime"?"day":e.sim.state.settings.timeOverride,event:"harvest_feast"}}).then(b=>Ho(e,b)).catch(()=>{});const o=await Fe.authoritativeClient.visit({});if(typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(Pe,Math.floor(o.helpsLeft)));const b=Math.max(0,Pe-e.flooHelpsLeft);b>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=b)}const r=Array.isArray(o.visits)?o.visits:[],c=Bt(r,Date.now());e.flooDirectoryRows=c,e.flooQueueRows.length===0&&(e.flooQueueRows=c),e.flooLastLoadedAt=Date.now(),e.sim.syncFlooDirectoryMembers(c,Ea())}catch{}finally{e.flooLoading=!1;const g=e.root.querySelector("#neighborDialog"),o=document.activeElement?.id??"";g?.open&&o!=="inpFlooDisplayName"&&be(e),e.renderVisitorDockBar()}}let es=!1;function us(e){if(es)return;es=!0;const t=e.root.querySelectorAll("#btnPostcardShareFloo, #btnFlooQuickInvite, #btnHonorShareFloo");t.forEach(s=>s.disabled=!0);const n=bs(e);ma().then(()=>ts(ba(e.gameCanvas,n),`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`)).then(()=>{const s=e.sim.recordFlooShareOrPostcard("shareFloo");e.showToast(s.msg,"🔥")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{es=!1,t.forEach(s=>s.disabled=!1),e.refreshAll(),e.root.querySelector("#neighborDialog")?.open&&be(e)})}function qo(e,t,n){e.closeHudPopovers(),t&&(e.activeNeighborTab=t),n&&(e.focusedNeighborId=n),(e.sim.state.level>=it||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview)&&Nt(e),be(e);const i=e.root.querySelector("#neighborDialog");i&&!i.open&&i.showModal(),n&&requestAnimationFrame(()=>{e.root.querySelector(`[data-neighbor-card="${n}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}function Po(e,t){e.closeHudPopovers();const n=e.root.querySelector("#neighborDialog");n?.open&&n.close(),t.kind==="match3"?e.getMatch3Modal().then(s=>s.openRescue(t)):e.getPuzzleArcadeModal().then(s=>s.openRescue(t))}function Cs(e,t){ks(e);const n=e.root.querySelector("#neighborDialog");n?.open&&n.close();const s=e.sim.enterHonorGardenTour(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),ke(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function dt(e,t,n){const s=String(t||"").trim();if(!s)return;if(s.startsWith("tour_")){Cs(e,s);return}n&&n.length>0?e.flooQueueRows=[...n]:e.flooQueueRows.length===0&&e.flooDirectoryRows.length>0&&(e.flooQueueRows=[...e.flooDirectoryRows]),ks(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const a=s.startsWith("player_")?s:`player_${s}`,g=s.startsWith("player_")?s.slice(7):s;(async()=>{try{const r=await Fe.authoritativeClient.visit({hostUid:g});typeof r.helpsLeft=="number"&&(e.flooHelpsLeft=Math.max(0,Math.min(Pe,Math.floor(r.helpsLeft))));const c=r.visit&&typeof r.visit=="object"?r.visit:null;if(c){const b=c.progression&&typeof c.progression=="object"?c.progression:void 0,S=Date.now(),I=Array.isArray(b?.timers)?b.timers.filter(w=>Number(w.readyAt||0)>S).length:0,l=c.decorations&&typeof c.decorations=="object"?c.decorations:void 0,y={uid:String(c.uid||g),friendCode:typeof c.friendCode=="string"?c.friendCode:void 0,username:String(c.username||"Thành Viên HPVN"),parkName:String(c.parkName||"Thung Lũng Phép Thuật"),house:typeof c.house=="string"&&c.house in St?c.house:"Gryffindor",avatarEmoji:typeof c.avatarEmoji=="string"?c.avatarEmoji:void 0,avatarUrl:typeof c.avatarUrl=="string"?c.avatarUrl:void 0,level:Math.max(1,Number(c.level||1)),growing:I,helped:!!c.helped,hostHelpsLeft:typeof c.hostHelpsLeft=="number"?c.hostHelpsLeft:10,fire:c.fire&&typeof c.fire=="object"?c.fire:null,scene:l?.scene},L=e.sim.syncFlooDirectoryMembers([y],Ea()),H=c.rawClientSave&&typeof c.rawClientSave=="object"?c.rawClientSave:null;if(L[0]&&H){if(Array.isArray(H.buildings)&&H.buildings.length>0){const B=H.buildings.filter(u=>u&&typeof u.itemId=="string"&&!!J(u.itemId));B.length>0&&(L[0].valleyBuildings=B)}H.tileOverrides&&typeof H.tileOverrides=="object"&&(L[0].valleyTileOverrides=H.tileOverrides),Array.isArray(H.unlockedZones)&&H.unlockedZones.length>0&&(L[0].valleyUnlockedZones=H.unlockedZones);const w=H.roadsideStand&&typeof H.roadsideStand=="object"?ri(H.roadsideStand):void 0,f=H.neighborSocial&&typeof H.neighborSocial=="object"?H.neighborSocial:null,x=f?.coopSupplyCrate&&typeof f.coopSupplyCrate=="object"?f.coopSupplyCrate:null;ci(L[0],{roadsideStand:w,coopWeekKey:typeof x?.weekKey=="string"?x.weekKey:void 0,coopPoints:typeof x?.contributedPoints=="number"?x.contributedPoints:void 0})}}}catch{}const o=e.sim.enterNeighborVisit(a);o.ok&&typeof o.focusGx=="number"&&typeof o.focusGy=="number"?(e.onCameraJump?.(),ke(e.cam,o.focusGx,o.focusGy)):o.ok||e.showToast(o.msg,"⚠️"),e.refreshAll()})()}function _o(e,t){if(t.startsWith("tour_")){Cs(e,t);return}ks(e);const n=e.root.querySelector("#neighborDialog");n?.open&&n.close();const s=e.sim.enterNeighborVisit(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),ke(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function ys(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0);const t=e.sim.exitNeighborVisit(!1);if(t.ok&&(e.inspectSelection=null,e.rideCamUid=null,e.onCameraJump?.(),ke(e.cam,t.focusGx,t.focusGy),typeof window<"u"&&window.location?.search)){const n=new URLSearchParams(window.location.search);if(n.has("visit")||n.has("tour")){n.delete("visit"),n.delete("tour");const s=n.toString();window.history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}e.refreshAll()}function pl(e){const t=e.sim.ensureNeighborSocial(),n=t.playerOwlHelpRequests.filter(c=>!!c.fulfilledAt).length,s=t.playerMinigameSos?.rescuedAt??0,i=!!t.playerMinigameSos?.claimed,a=`${t.lastSocialResetKey}|${t.friendshipTokens}|${n}|${s}|${i}|${t.homeLanternMarks.length}|${t.dailyRescuesGivenIds.length}|${t.dailyGardenHelpsCount??0}`;if(a===e.lastSocialLiveSig)return;e.lastSocialLiveSig=a,Io(e),e.root.querySelector("#questDialog")?.open&&e.activeQuestTab==="orders"&&e.renderQuestDialog();const o=e.root.querySelector("#neighborDialog"),r=document.activeElement?.id??"";o?.open&&r!=="inpFlooDisplayName"&&be(e)}function Io(e){const t=e.sim.ensureNeighborSocial(),n=Math.floor(t.friendshipTokens/ot),s=t.playerMinigameSos&&!t.playerMinigameSos.claimed&&t.playerMinigameSos.rescuedAt?1:0,i=t.homeLanternMarks.length,a=n+s+i,o=Math.max(0,ut-t.dailyRescuesGivenIds.length)>0?t.neighbors.filter(S=>S.minigameSos&&!S.minigameSos.rescuedToday&&!t.dailyRescuesGivenIds.includes(S.id)).length:0,r=e.sim.state.level>=it&&(t.dailyGardenHelpsCount??0)<Pe?e.flooDirectoryRows.filter(S=>wt(S)).length:0,c=e.root.querySelector("#badgeNeighborCount");if(c){const S=a>0?a:o>0?o:r;S>0?(c.textContent=String(S),c.classList.toggle("is-ready-green",a>0),c.classList.remove("hidden")):c.classList.add("hidden")}const b=e.root.querySelector("#badgeManageNeighborCount");b&&(a>0?(b.textContent=String(a),b.classList.remove("hidden")):b.classList.add("hidden"))}function gl(e){const t=e.root.querySelector("#visitorDockBar");if(!t)return;if(e.photoModeActive){t.classList.add("hidden"),t.innerHTML="";return}const n=e.sim.getActiveHonorGardenTour();if(n){t.classList.remove("hidden"),t.innerHTML=`
      <div class="visitor-dock-head">
        <span class="visitor-avatar-pill" aria-hidden="true">${p(Ie(n.avatarEmoji,n.titleVi))}</span>
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong>${p(n.titleVi)}</strong>
            <span class="visitor-lv-tag">🏛️ Vườn Mẫu · Lv.${n.level}</span>
          </div>
          <div class="visitor-sub-row">
            <span><span class="hs-raw">${p(n.ownerName)}</span> · ${p(St[n.house])}</span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        <button id="btnHonorPrev" type="button" class="brass-btn" title="Vườn mẫu trước">‹</button>
        <button id="btnHonorNext" type="button" class="brass-btn gold-cta" title="Sang Vườn Mẫu kế tiếp">🏛️ Vườn mẫu tiếp ›</button>
        <button id="btnHonorShareFloo" type="button" class="brass-btn" title="Khoe vườn trên Mạng Floo">🔥 Khoe Floo</button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Về vườn nhà">🏡 Về vườn</button>
      </div>
    `,t.querySelector("#btnHonorPrev")?.addEventListener("click",()=>{const M=e.sim.cycleHonorGardenTour(-1);M.ok&&typeof M.focusGx=="number"&&typeof M.focusGy=="number"&&(e.onCameraJump?.(),ke(e.cam,M.focusGx,M.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorNext")?.addEventListener("click",()=>{const M=e.sim.cycleHonorGardenTour(1);M.ok&&typeof M.focusGx=="number"&&typeof M.focusGy=="number"&&(e.onCameraJump?.(),ke(e.cam,M.focusGx,M.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorShareFloo")?.addEventListener("click",()=>{us(e)}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{ys(e)});return}const s=e.sim.getActiveVisitingNeighbor();if(!s){t.classList.add("hidden"),t.innerHTML="";return}const i=e.sim.ensureNeighborSocial(),a=Date.now(),g=Math.min(Pe,Math.max(i.dailyGardenHelpsCount??0,s.helpedViaFlooToday?1:s.helpedMarksToday.length)),o=Math.max(0,Pe-g),r=!!(s.helpedViaFlooToday||s.helpedMarksToday.length>0),c=(s.hostHelpsLeft??10)<=0,b=!!(s.fireUntilMs&&s.fireUntilMs>a),S=!r&&o>0&&!c,I=i.dailyLikedNeighborIds.includes(s.id),l=i.dailyMysteryClaimedIds.includes(s.id),y=s.owlHelpCrates.filter(M=>!M.fulfilledByPlayerToday).length,L=e.sim.canRescueNeighborMinigame(s.id).ok,H=y+(L?1:0),w=e.flooQueueRows.length>0?e.flooQueueRows:e.flooDirectoryRows,f=s.remoteUserId||s.id.replace(/^player_/,""),x=w.length>1?`
        <div class="floo-visit-strip" role="list" aria-label="Hàng đợi Cổng Bay Floo">
          ${w.slice(0,12).map(M=>{const d=M.uid===f,h=wt(M,a),m=!!(M.fire&&M.fire.until>a);return`
                <button
                  type="button"
                  class="floo-strip-dot ${d?"is-current":""} ${h?"is-helpable":""} ${m?"is-fire":""}"
                  data-floo-jump="${p(M.uid)}"
                  title="${p(M.username)} (Lv.${M.level})"
                >
                  ${ct(M.avatarUrl,Ie(M.avatarEmoji,M.username),"floo-strip-avatar")}
                  ${m?'<span class="floo-mini-fire" aria-hidden="true">🔥</span>':""}
                </button>
              `}).join("")}
        </div>
      `:"",B=r?"✓ Đã giúp (-15p)":o<=0?"Hết lượt (5/5)":c?"Đủ lượt nhận":"🔥 Chăm giúp (-15p)";t.classList.remove("hidden"),t.innerHTML=`
    ${x}
    <div class="visitor-dock-main-row">
      <div class="visitor-dock-head">
        ${ct(s.avatarUrl,Ie(s.avatarEmoji,s.name),"visitor-avatar-pill")}
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong class="hs-raw">${p(s.name)}</strong>
            <span class="visitor-lv-tag">Lv.${s.level}</span>
            ${b?'<span class="floo-fire-tag">🔥 Đang cháy</span>':""}
          </div>
          <div class="visitor-sub-row">
            <span>🔥 Còn <strong>${o}/${Pe}</strong> lượt</span>
            <span>•</span>
            <span>Rương Tình Bạn <strong>${i.friendshipTokens}/${ot}</strong></span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        ${w.length>1?'<button id="btnVisitorPrevFriend" type="button" class="brass-btn" title="Vườn trước">‹</button>':""}
        <button id="btnVisitorFlooHelp" type="button" class="brass-btn ${S?"gold-cta":""}" ${S?"":"disabled"} title="Chăm giúp toàn thung lũng (-15 phút chờ)">
          ${B}
        </button>
        ${b?'<button id="btnVisitorExtinguish" type="button" class="brass-btn gold-cta" title="Dập lửa giúp hàng xóm">🧯 Dập lửa</button>':""}
        <button id="btnVisitorLike" type="button" class="brass-btn" ${I?"disabled":""} title="Thả tim khen vườn">
          ${I?"✓ Tim":"❤️ +1🍀"}
        </button>
        <button id="btnVisitorLocateGift" type="button" class="brass-btn" ${l?"disabled":""} title="Tìm Giỏ Quà Bí Ẩn">
          ${l?"✓ Quà":"🎁 Quà"}
        </button>
        <button id="btnVisitorLeaveGift" type="button" class="brass-btn" ${(i.dailyMysterySentIds??[]).includes(s.id)?"disabled":""} title="Giấu Rương Quà Bất Ngờ tặng chủ vườn (+2 🍀)">
          ${(i.dailyMysterySentIds??[]).includes(s.id)?"✓ Đã tặng":"🎁 Giấu quà"}
        </button>
        ${(()=>{const M=!!(e.sim.homeStateWhileVisiting??e.sim.state).roadsideStand?.dailyFriendBoughtIds?.includes(s.id),d=e.sim.getNeighborRoadsideOffer(s),h=ce(d.itemId),m=d.isRealFriendListing?`Sạp thật của ${s.name}: ${d.qty} ${h.name} (${d.totalSickle} Sickle)`:`Mua ${d.qty} ${h.name} ưu đãi từ Sạp Đầu Ngõ (${d.totalSickle} Sickle)`;return`<button id="btnVisitorBuyStand" type="button" class="brass-btn ${!M&&d.isRealFriendListing?"gold-cta":""}" ${M?"disabled":""} title="${p(m)}">
          ${M?"✓ Sạp":d.isRealFriendListing?`🧺 Sạp (${d.qty})`:"🧺 Sạp"}
        </button>`})()}
        ${H>0?`<button id="btnVisitorCoopBook" type="button" class="brass-btn gold-cta" title="Đóng Đơn Cú & Giải Cứu Màn Khó">📦 (${H})</button>`:""}
        <button id="btnVisitorNextFriend" type="button" class="brass-btn" title="Sang thung lũng tiếp theo">
          Vườn tiếp ›
        </button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Trở về vườn nhà">
          🏡 Về vườn
        </button>
      </div>
    </div>
  `,Ba(t),t.querySelectorAll("[data-floo-jump]").forEach(M=>{M.addEventListener("click",()=>{const d=M.dataset.flooJump;d&&d!==f&&dt(e,d,w)})});const u=`${s.id}:help`;t.querySelector("#btnVisitorFlooHelp")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===u)return;t.dataset.flooBusy=u;const M=t.querySelector("#btnVisitorFlooHelp");M&&(M.disabled=!0);try{let d;if(s.remoteUserId)try{const k=pi(i.selectedPresetNoteId),D=await Fe.authoritativeClient.visit({hostUid:s.remoteUserId,help:!0,kind:"water_crop",noteText:k.textVi});typeof D.helpsLeft=="number"&&(d=D.helpsLeft,e.flooHelpsLeft=D.helpsLeft)}catch(k){const D=Os(k);e.showToast(`${D.icon} ${D.text}`,D.icon),Nt(e,!0),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){const k=D=>D.map(R=>R.uid===f?{...R,helped:!0}:R);e.flooDirectoryRows=k(e.flooDirectoryRows),e.flooQueueRows=k(e.flooQueueRows),e.refreshAll();return}const h=e.sim.helpVisitedFlooMemberWholeGarden({serverHelpsLeft:d});if(!h.ok){e.showToast(h.msg,"🤝"),e.refreshAll();return}const m=k=>k.map(D=>D.uid===f?{...D,helped:!0}:D);if(e.flooDirectoryRows=m(e.flooDirectoryRows),e.flooQueueRows=m(e.flooQueueRows),e.refreshAll(),h.helpsLeft>0&&e.flooQueueRows.length>1){const k=Wt(e.flooQueueRows,f,1);k&&k.uid!==f&&wt(k)&&(e.flooAutoAdvanceTimer&&window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=window.setTimeout(()=>{e.flooAutoAdvanceTimer=0,e.sim.getActiveVisitingNeighbor()?.id===s.id&&dt(e,k.uid,e.flooQueueRows)},1600))}}finally{t.dataset.flooBusy===u&&delete t.dataset.flooBusy}});const A=`${s.id}:fire`;t.querySelector("#btnVisitorExtinguish")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===A)return;t.dataset.flooBusy=A;const M=t.querySelector("#btnVisitorExtinguish");M&&(M.disabled=!0);try{let d=0;if(s.remoteUserId){const m=await Fe.authoritativeClient.fireOut({hostUid:s.remoteUserId});d=Math.max(0,Math.floor(Number(m?.price||0)))}if(d>0){const m=e.sim.homeStateWhileVisiting??e.sim.state;m.galleons=Math.max(0,m.galleons-d),e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=m.galleons)}s.fireUntilMs=0;const h=m=>m.map(k=>k.uid===f?{...k,fire:null}:k);e.flooDirectoryRows=h(e.flooDirectoryRows),e.flooQueueRows=h(e.flooQueueRows),e.showToast(d>0?`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name} (-${d} Sickle)!`:`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name}!`,"🧯"),e.sim.saveToStorage(),e.refreshAll()}catch(d){const h=Os(d);e.showToast(`${h.icon} ${h.text}`,h.icon),M&&(M.disabled=!1)}finally{t.dataset.flooBusy===A&&delete t.dataset.flooBusy}}),t.querySelector("#btnVisitorLike")?.addEventListener("click",()=>{const M=e.sim.likeVisitedNeighborFarm();M.ok||e.showToast(M.msg,"❤️"),e.refreshAll()}),t.querySelector("#btnVisitorLocateGift")?.addEventListener("click",()=>{l||(e.rideCamUid=null,e.onCameraJump?.(),ke(e.cam,s.mysteryGiftGx+.5,s.mysteryGiftGy+.5),e.showToast("🎁 Giỏ Quà Bí Ẩn đang lấp lánh tại đây — nhấp trực tiếp vào hộp quà để nhận +1 🍀!","🎁"))}),t.querySelector("#btnVisitorCoopBook")?.addEventListener("click",()=>{qo(e,"friends",s.id)}),t.querySelector("#btnVisitorPrevFriend")?.addEventListener("click",()=>{const M=Wt(w,f,-1);M&&M.uid!==f&&dt(e,M.uid,w)}),t.querySelector("#btnVisitorNextFriend")?.addEventListener("click",()=>{if(w.length>1){const d=Wt(w,f,1);if(d&&d.uid!==f){dt(e,d.uid,w);return}}const M=e.sim.cycleNextNeighborVisit();M.ok&&typeof M.focusGx=="number"&&typeof M.focusGy=="number"&&(e.rideCamUid=null,e.onCameraJump?.(),ke(e.cam,M.focusGx,M.focusGy)),e.refreshAll()}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{ys(e)});const O=`${s.id}:stand`;t.querySelector("#btnVisitorBuyStand")?.addEventListener("click",()=>{if(t.dataset.flooBusy===O)return;const M=t.querySelector("#btnVisitorBuyStand"),d=e.sim.getNeighborRoadsideOffer(s);if(s.remoteUserId&&d.isRealFriendListing&&typeof d.slotIndex=="number"){const m=e.sim.homeStateWhileVisiting??e.sim.state;if(!m.sandboxMode&&m.galleons<d.totalSickle){e.showToast(`Cần ${d.totalSickle.toLocaleString("vi-VN")} Sickle để mua Quầy Ven Đường này!`,"🧺");return}const k=e.sim.getBarnTotalUsed(),D=m.farmBarn?.capacity??60;if(k+d.qty>D){e.showToast(`Kho Đỏ cần còn trống ít nhất ${d.qty} ô trước khi mua!`,"🧺");return}const R=d.slotIndex;t.dataset.flooBusy=O,M&&(M.disabled=!0);const N=`stand_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Fe.authoritativeClient.buyRoadsideStand({hostUid:s.remoteUserId,slotIndex:R,itemId:d.itemId,qty:d.qty,totalSickle:d.totalSickle,requestId:N}).then(U=>{if(U.status==="refused"){Vs(s,R,"Bạn HPVN"),e.showToast(`🧺 ${U.msg}`,"🧺"),e.refreshAll();return}if(U.status!=="ok"){e.showToast("🧺 Không thể kết nối máy chủ HPVN để xác thực giao dịch Quầy Ven Đường!","🧺"),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){Vs(s,R,"Bạn HPVN"),e.refreshAll();return}const v=e.sim.buyVisitedNeighborRoadsideOffer({atomicServerVerified:!0,expectedSlotIndex:R});v.ok?gi():e.showToast(v.msg,"🧺"),e.refreshAll()}).finally(()=>{t.dataset.flooBusy===O&&delete t.dataset.flooBusy});return}const h=e.sim.buyVisitedNeighborRoadsideOffer();h.ok||e.showToast(h.msg,"🧺"),e.refreshAll()}),t.querySelector("#btnVisitorLeaveGift")?.addEventListener("click",()=>{const M=e.sim.leaveMysteryGiftForNeighbor();M.ok||e.showToast(M.msg,"🎁"),e.refreshAll()})}function be(e){const t=e.root.querySelector("#neighborDialogContent");if(!t)return;const n=t.dataset.activeNbTab??"",s=pt(t),i=e.sim.ensureNeighborSocial(),a=e.sim.getActiveVisitingNeighbor(),g=e.sim.getActiveHonorGardenTour(),o=Date.now(),r=xs(e),c=i.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc",b=Math.min(Pe,Math.max(0,i.dailyGardenHelpsCount??0)),S=Math.max(0,Pe-b),I=Math.max(0,ut-i.dailyRescuesGivenIds.length),l=Math.max(0,ut-i.dailyRescuesReceivedCount),y=Math.max(0,is-i.dailyOwlHelpRequestedCount),L=i.friendshipTokens>=ot,H=Math.min(100,Math.round(i.friendshipTokens/ot*100)),w=i.playerMinigameSos&&!i.playerMinigameSos.claimed?i.playerMinigameSos:null,f=e.sim.state.level>=it||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview,x=`
    <div class="workshop-tabs nb-tabs" role="group" aria-label="Cổng Floo">
      <button type="button" data-nbtab="friends" data-active="${e.activeNeighborTab==="friends"}" aria-pressed="${e.activeNeighborTab==="friends"}" class="brass-btn">
        <span class="hs-long">Cổng Floo</span><span class="hs-short">Floo</span>
      </button>
      <button type="button" data-nbtab="postcard" data-active="${e.activeNeighborTab==="postcard"}" aria-pressed="${e.activeNeighborTab==="postcard"}" class="brass-btn">
        Bưu Thiếp ${i.dailyFlooShareClaimed?"":'<span class="nb-tab-badge" aria-label="có quà">!</span>'}
      </button>
      <button type="button" data-nbtab="chest" data-active="${e.activeNeighborTab==="chest"}" aria-pressed="${e.activeNeighborTab==="chest"}" class="brass-btn">
        <span class="hs-long">Rương &amp; SOS</span><span class="hs-short">Rương</span> ${L||w?.rescuedAt?'<span class="nb-tab-badge" aria-label="có quà">!</span>':""}
      </button>
      <button type="button" data-nbtab="log" data-active="${e.activeNeighborTab==="log"}" aria-pressed="${e.activeNeighborTab==="log"}" class="brass-btn">
        Lưu Bút ${i.activityLog.length?`<span class="nb-tab-badge">${i.activityLog.length}</span>`:""}
      </button>
    </div>
  `;let B="";if(e.activeNeighborTab==="friends"){const d=[];(i.homeVisitorGifts?.length??0)>0&&d.push(`
        <div class="nb-alert-banner ready">
          <span>🎁 <strong>${i.homeVisitorGifts.length} Rương Quà Bạn Bè</strong> tại sân</span>
          <button id="btnNbClaimVisitorGift" type="button" class="brass-btn gold-cta nb-mini-cta">Mở quà</button>
        </div>
      `),i.homeLanternMarks.length>0&&d.push(`
        <div class="nb-alert-banner ready">
          <span>🏮 <strong>${i.homeLanternMarks.length} Đèn Lồng</strong> tại vườn</span>
          <button id="btnNbClaimAllLanterns" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận +${i.homeLanternMarks.length} 🍀</button>
        </div>
      `);const h=`
      <section class="floo-identity-card">
        <div class="floo-identity-main">
          ${ct(i.playerAvatarUrl,ms[r],"floo-identity-avatar")}
          <div class="floo-identity-fields">
            <strong class="hs-card-title hs-raw">${p(c)}</strong>
            <div class="floo-identity-badges">
              <span class="nb-badge-pill">Lv.${e.sim.state.level}</span>
              <span class="nb-badge-pill house">${St[r]}</span>
              <span class="floo-verified-tag">HPVN</span>
            </div>
          </div>
        </div>
      </section>
    `;let m="";if(f){const D=Bt(e.flooDirectoryRows,o),R=D.filter($=>wt($,o)).length,N=[...e.flooHelpersToday,...i.homeLanternMarks.map($=>({uid:$.helperId,name:$.helperName,avatarEmoji:$.helperEmoji,avatarUrl:$.helperAvatarUrl,at:$.createdAt}))],U=Array.from(new Map(N.map($=>[$.uid||$.name,$])).values()),v=U.length>0?`
            <div class="floo-helpers-strip">
              <div class="floo-helpers-avatars">
                ${U.slice(0,6).map($=>ct($.avatarUrl,Ie($.avatarEmoji,$.name),"floo-helper-chip")).join("")}
              </div>
              <div class="floo-helpers-text">
                <strong>${p(mi(U))}</strong> đã giúp · −${U.length*15} phút
              </div>
            </div>
          `:"",P=D.length>0?`
            <div class="floo-portal-grid" role="list">
              ${D.map($=>{const V=!!($.fire&&$.fire.until>o),z=wt($,o),j=a?.remoteUserId===$.uid||a?.id===`player_${$.uid}`,Q=V?"🔥 Đang cháy":$.helped?"✓ Đã giúp":$.growing>0?`🌱 ${$.growing} mẻ`:"🌿 Yên bình";return`
                    <button
                      type="button"
                      role="listitem"
                      class="floo-portal-tile ${V?"is-fire":""} ${z?"is-helpable":""} ${$.helped?"is-helped":""} ${j?"is-visiting":""}"
                      data-floo-portal="${p($.uid)}"
                    >
                      <div class="floo-portal-ring">
                        ${ct($.avatarUrl,Ie($.avatarEmoji,$.username),"floo-portal-avatar")}
                        ${V?'<span class="floo-portal-fire-badge" aria-hidden="true">🔥</span>':""}
                        <span class="floo-portal-lv">Lv.${$.level}</span>
                      </div>
                      <strong class="floo-portal-name hs-raw">${p($.username)}</strong>
                      <span class="floo-portal-park">${p(($.house?ms[$.house]:"")||"🪄")} ${p($.parkName||"")}</span>
                      <span class="floo-portal-status">${Q}</span>
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="nb-panel-card">
              ${e.flooLoading?"Đang kết nối Cổng Floo…":"Chưa có vườn trực tuyến."}
            </div>
          `,C=i.neighbors.filter($=>$.owlHelpCrates.some(V=>!V.fulfilledByPlayerToday)||!!($.minigameSos&&!$.minigameSos.rescuedToday)),q=C.length>0?`
            <section class="floo-coop-board">
              <h3 class="nb-section-title">Tương trợ</h3>
              <div class="nb-friends-list">
                ${C.slice(0,6).map($=>{const V=e.sim.canRescueNeighborMinigame($.id),z=$.minigameSos,j=z?bi(z.kind):null,Q=!!(z&&(z.rescuedToday||i.dailyRescuesGivenIds.includes($.id))),T=$.owlHelpCrates.filter(_=>!_.fulfilledByPlayerToday).map(_=>{const F=ce(_.itemId),G=e.sim.getFarmItemCount(_.itemId),K=e.sim.state.sandboxMode||G>=_.qty;return`
                          <div class="nb-crate-item">
                            <img src="${F.iconSrc}" alt="${p(F.name)}" class="nb-crate-icon" />
                            <div class="nb-crate-info">
                              <div class="nb-crate-title">${_.qty} ${p(F.name)} <span class="nb-crate-stock">(${e.sim.state.sandboxMode?"∞":G}/${_.qty})</span></div>
                              <div class="nb-crate-rew">+${_.rewardTokens} 🍀 · +${_.rewardSickle} Sickle</div>
                            </div>
                            <button type="button" class="brass-btn ${K?"gold-cta":""} nb-mini-cta" data-nb-crate="${p($.id)}|${p(_.id)}" ${K?"":"disabled"}>Đóng giúp</button>
                          </div>
                        `}).join(""),E=z&&j&&!Q?`
                          <div class="nb-coop-section sos">
                            <div class="nb-sos-row">
                              <div class="nb-sos-info">
                                <div class="nb-sos-title">${j.icon} ${p(j.nameVi)} · <strong>Màn ${z.stage}</strong></div>
                              </div>
                              <button type="button" class="brass-btn gold-cta nb-mini-cta" data-nb-rescue="${p($.id)}" ${V.ok?"":"disabled"}>Cứu hộ</button>
                            </div>
                          </div>
                        `:"";return`
                      <article class="nb-friend-card ${e.focusedNeighborId===$.id?"focused":""}" data-neighbor-card="${p($.id)}">
                        <div class="nb-card-head">
                          ${ct($.avatarUrl,Ie($.avatarEmoji,$.name),"nb-avatar-circle")}
                          <div class="nb-head-info">
                            <div class="nb-name-row">
                              <strong class="nb-friend-name hs-raw">${p($.name)}</strong>
                              <span class="nb-badge-pill">Lv.${$.level}</span>
                              <span class="nb-badge-pill house">${St[$.house]??p(String($.house??"Hogwarts"))}</span>
                            </div>
                          </div>
                          <button type="button" class="brass-btn nb-mini-cta" data-nb-visit="${p($.id)}">Bay tới</button>
                        </div>
                        ${T?`<div class="nb-coop-section"><div class="nb-crate-list">${T}</div></div>`:""}
                        ${E}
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
                Giúp vườn: ${S}/${Pe} · ${R} vườn chờ (−15p)
              </div>
            </div>
            <div class="floo-hearth-actions">
              <button id="btnFlooRefreshDir" type="button" class="brass-btn nb-mini-cta" aria-label="Làm mới" ${e.flooLoading?"disabled":""}>
                ${e.flooLoading?"…":"Làm mới"}
              </button>
              <button id="btnFlooQuickJump" type="button" class="brass-btn gold-cta" ${D.length===0?"disabled":""}>
                Bay Floo
              </button>
            </div>
          </div>
          ${v}
        </section>
        ${P}
        ${q}
      `}else{const D=Math.min(100,Math.round(e.sim.state.level/it*100));m=`
        <section class="floo-hearth-hero is-locked">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng · Mở Cấp ${it}</h3>
              <div class="floo-hearth-sub">
                Cấp ${e.sim.state.level}/${it} · Tự kết nối vườn thành viên HPVN
              </div>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${D}%"></div>
              </div>
            </div>
          </div>
        </section>
      `}const k=`
      <section class="honor-gardens-section">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Vườn mẫu</h3>
          <span class="honor-daily-pill">
            ${i.dailyHonorTourClaimed?"✓ Đã nhận hôm nay":"+8 Sickle · +15 XP/ngày"}
          </span>
        </div>
        <div class="honor-gardens-grid">
          ${ui.map(D=>{const R=g?.id===D.id;return`
              <article class="honor-garden-card ${R?"visiting":""}">
                <div class="honor-garden-top">
                  <span class="honor-garden-emoji" aria-hidden="true">${p(Ie(D.avatarEmoji,D.ownerName))}</span>
                  <div class="honor-garden-meta">
                    <strong class="honor-garden-title">${p(D.titleVi)}</strong>
                    <span class="honor-garden-owner"><span class="hs-raw">${p(D.ownerName)}</span> · Lv.${D.level} · ${St[D.house]}</span>
                  </div>
                </div>
                <div class="honor-garden-foot">
                  <span class="nb-badge-pill">${p(ta[D.weather]??D.weather)} · ${p(ta[D.atmosphere]??D.atmosphere)}</span>
                  ${R?'<button type="button" id="btnNbExitCurrentVisit" class="brass-btn visitor-home-cta nb-mini-cta">Về vườn</button>':`<button type="button" class="brass-btn gold-cta nb-mini-cta" data-honor-tour="${p(D.id)}">Tham quan</button>`}
                </div>
              </article>
            `}).join("")}
        </div>
      </section>
    `;B=`
      ${d.join("")}
      ${h}
      ${f?`${m}${k}`:`${k}${m}`}
    `}else if(e.activeNeighborTab==="postcard"){const d=bs(e),h=yi(d),m=i.postcardTheme||"classic_burrow",k=Object.keys(Fs).map(D=>{const R=Fs[D],N=D===m;return`<button type="button" data-postcard-theme="${D}" data-active="${N}" aria-pressed="${N}" class="brass-btn ${N?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">${R.badgeVi} · ${p(R.labelVi)}</button>`}).join("");B=`
      <section class="nb-panel-card highlight floo-postcard-wrap">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Bưu thiếp</h3>
          <span class="honor-daily-pill">
            ${i.dailyFlooShareClaimed?"✓ Đã nhận hôm nay":"+10 Sickle · +1 🍀"}
          </span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;" role="group" aria-label="Chủ đề khung bưu thiếp">
          ${k}
        </div>
        <div class="floo-postcard-stage">
          <canvas id="flooPostcardCanvas" width="640" height="380" class="floo-postcard-canvas"></canvas>
        </div>
        <div class="floo-postcard-caption">${p(h)}</div>
        <div class="floo-postcard-actions">
          <button id="btnPostcardShareFloo" type="button" class="brass-btn gold-cta">
            Chia sẻ lên Floo
          </button>
        </div>
      </section>
    `}else if(e.activeNeighborTab==="chest"){const d=i.playerOwlHelpRequests.length>0?i.playerOwlHelpRequests.map(h=>{const m=ce(h.itemId);return`
                <div class="nb-crate-item ${h.fulfilledAt?"done":""}">
                  <img src="${m.iconSrc}" alt="${p(m.name)}" class="nb-crate-icon" />
                  <div class="nb-crate-info">
                    <div class="nb-crate-title">${h.qty} ${p(m.name)}</div>
                    <div class="nb-crate-rew">${h.fulfilledAt?`✓ ${p(h.helperEmoji??"🦉")} <span class="hs-raw">${p(h.helperName??"Bạn HPVN")}</span>`:"Đang chờ bạn giúp"}</div>
                  </div>
                </div>
              `}).join(""):'<div class="floo-muted-note">Chưa có đơn nhờ giúp.</div>';B=`
      <div class="nb-chest-grid">
        <section class="nb-panel-card highlight">
          <h3 class="nb-section-title">Rương Tình Bạn (${i.friendshipTokens}/${ot})</h3>
          <div class="quest-bar floo-lv-bar">
            <div class="quest-bar-fill" style="width:${H}%"></div>
          </div>
          <div class="nb-chest-rewards">
            <span class="owl-rew-pill gold">🌟 +2</span>
            <span class="owl-rew-pill plug"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/beast_phoenix.webp" alt="" aria-hidden="true" draggable="false"> +1 Bùa</span>
            <span class="owl-rew-pill xp">🌱 +2</span>
            <span class="owl-rew-pill gold">🪙 +150 Sickle</span>
          </div>
          <div class="floo-chest-foot">
            <span class="floo-chest-count">Đã mở: ${i.chestsOpened}</span>
            <button id="btnNbOpenFriendshipChest" type="button" class="brass-btn gold-cta" ${L?"":"disabled"}>
              Mở rương (🍀 ${ot})
            </button>
          </div>
        </section>

        <section class="nb-panel-card">
          ${(()=>{const h=e.sim.ensureCoopSupplyCrate(),m=e.sim.getNeighborhoodCoopSummary(),k=Math.min(100,Math.round(m.totalPoints/500*100)),R=["ottery_wheat","honey_carrot","garden_pumpkin","burrow_apple","cinnamon_apple_pie","farm_egg_wool"].map(v=>{const P=e.sim.getFarmItemCount(v),C=(e.sim.state.sandboxMode||P>=2)&&(e.sim.state.sandboxMode||h.playerContributedToday<Gs),q=ce(v);return`<button type="button" data-coop-contrib="${v}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">Góp 2 ${p(q.name)} (${e.sim.state.sandboxMode?"∞":P})</button>`}).join(""),N=vi.map(v=>{const P=h.claimedMilestones.includes(v.step),C=!P&&(e.sim.state.sandboxMode||m.totalPoints>=v.target);return`<button type="button" data-coop-milestone="${v.step}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">${P?`✓ Mốc ${v.step}`:`🎁 Mốc ${v.step} (${v.target}đ)`}</button>`}).join(""),U=m.syncedContributors.length>0?`<div class="hs-coop-roster">
                    <span class="hs-coop-roster-label">${m.isServerAuthoritative?`✨ Quỹ Liên Minh HPVN (+${m.syncedFriendPoints}đ):`:`🔥 Bạn Floo tuần này (+${m.syncedFriendPoints}đ):`}</span>
                    ${m.syncedContributors.slice(0,6).map(v=>`<span class="hs-coop-chip">${p(Ie(v.avatarEmoji||"🦉",v.displayName))} <span class="hs-raw">${p(v.displayName)}</span> +${v.points}đ</span>`).join("")}
                  </div>`:'<div class="hs-coop-roster is-empty">Ghé thăm vườn bạn qua Cổng Floo để cộng dồn điểm Kiện Hàng tuần này cùng xóm!</div>';return`
              <h3 class="nb-section-title">Kiện Hàng Tương Trợ Chung (${m.totalPoints}/500)</h3>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${k}%"></div>
              </div>
              <div style="font-size:12px;color:var(--ink-soft);margin:4px 0 6px;">
                Đã góp hôm nay: ${h.playerContributedToday}/${Gs} lượt · Vườn nhà ${m.localPoints}đ${m.syncedFriendPoints>0?` + Bạn Floo ${m.syncedFriendPoints}đ`:""}
              </div>
              ${U}
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${N}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">${R}</div>
            `})()}
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">SOS &amp; Đơn Cú</h3>
          <div class="floo-sos-wrap">
            ${w?`
                  <div class="nb-alert-banner ${w.rescuedAt?"ready":""}">
                    <span>${w.rescuedAt?`<strong>${p(w.rescuerEmoji??"🦉")} ${p(w.rescuerName??"Bạn HPVN")}</strong> đã cứu <strong>Màn ${w.stage}</strong>`:`Đang gọi cứu <strong>Màn ${w.stage}</strong>`}</span>
                    ${w.rescuedAt?'<button id="btnNbClaimMySos" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận</button>':""}
                  </div>
                `:`<div class="floo-muted-note">Cứu hộ: ${I}/${ut} · Nhận cứu: ${l}/${ut}</div>`}
          </div>
          <div>
            <div class="floo-sub-heading">Đơn Cú nhờ bạn (${y}/${is})</div>
            <div class="nb-crate-list">${d}</div>
          </div>
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">Lời nhắn thăm vườn</h3>
          <div class="nb-preset-notes">
            ${hi.map(h=>{const m=h.id===i.selectedPresetNoteId;return`
                <button type="button" data-nb-note="${h.id}" data-active="${m}" aria-pressed="${m}" class="brass-btn nb-note-btn">
                  ${h.emoji} ${p(h.shortVi)}
                </button>
              `}).join("")}
          </div>
        </section>
      </div>
    `}else B=`<div class="nb-log-list">${i.activityLog.length>0?i.activityLog.map(h=>{const m=new Date(h.timestamp),k=String(m.getHours()).padStart(2,"0"),D=String(m.getMinutes()).padStart(2,"0");return`
                <div class="nb-log-row">
                  <span class="nb-log-icon" aria-hidden="true">${p(h.icon)}</span>
                  <span class="nb-log-msg">${p(h.textVi)}</span>
                  <span class="nb-log-time">${k}:${D}</span>
                </div>
              `}).join(""):'<div class="nb-panel-card">Chưa có lưu bút.</div>'}</div>`;t.innerHTML=`
    ${x}
    ${B}
  `,t.dataset.activeNbTab=e.activeNeighborTab,Qe(t,s,!!(n&&n!==e.activeNeighborTab)),Ba(t);const u=t.querySelector("#flooPostcardCanvas");if(u){const d=bs(e);ma().then(()=>ba(e.gameCanvas,d,u))}if(t.querySelectorAll("[data-nbtab]").forEach(d=>{d.addEventListener("click",()=>{e.activeNeighborTab=d.dataset.nbtab,be(e)})}),t.querySelector("#btnFlooOpenPostcardTab")?.addEventListener("click",()=>{e.activeNeighborTab="postcard",be(e)}),t.querySelector("#btnFlooQuickInvite")?.addEventListener("click",()=>{us(e),be(e)}),t.querySelector("#btnPostcardShareFloo")?.addEventListener("click",()=>{us(e),be(e)}),t.querySelectorAll("[data-postcard-theme]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.postcardTheme;e.sim.setPostcardFrameTheme(h),be(e)})}),t.querySelector("#btnNbClaimVisitorGift")?.addEventListener("click",()=>{const d=e.sim.claimHomeVisitorMysteryGift();d.ok||e.showToast(d.msg,"🎁"),e.refreshAll(),be(e)}),e.activeNeighborTab==="chest"){const d=e.sim.ensureCoopSupplyCrate().weekKey,h=Number(t.dataset.coopSyncedAt??0);Date.now()-h>3e4&&(t.dataset.coopSyncedAt=String(Date.now()),Fe.authoritativeClient.fetchCoopCrate({weekKey:d}).then(m=>{if(m.status!=="ok")return;zs({weekKey:m.weekKey,totalPoints:m.totalPoints,contributors:m.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&be(e)}))}t.querySelectorAll("[data-coop-contrib]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.coopContrib,m=e.sim.contributeToCoopSupplyCrate(h,2);if(e.showToast(m.msg,m.ok?"📦":"🧺"),m.ok&&m.addedPoints>0){const k=e.sim.ensureCoopSupplyCrate().weekKey,D=`coop_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Fe.authoritativeClient.contributeCoopCrate({weekKey:k,itemId:h,qty:2,points:m.addedPoints,requestId:D}).then(R=>{if(R.status!=="ok")return;zs({weekKey:R.weekKey,totalPoints:R.totalPoints,contributors:R.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&be(e)})}e.refreshAll(),be(e)})}),t.querySelectorAll("[data-coop-milestone]").forEach(d=>{d.addEventListener("click",()=>{const h=Number(d.dataset.coopMilestone),m=e.sim.claimCoopCrateMilestone(h);e.showToast(m.msg,m.ok?"🎁":"📦"),e.refreshAll(),be(e)})}),t.querySelector("#frmFlooIdentityName")?.addEventListener("submit",d=>{d.preventDefault();const m=(t.querySelector("#inpFlooDisplayName")?.value??"").trim().slice(0,32);m&&(i.playerDisplayName=m,e.sim.saveToStorage(),Nt(e,!0),e.showToast(`🔥 Đã cập nhật biệt danh Cổng Floo: "${m}"!`,"🔥"),be(e))}),t.querySelector("#btnFlooRefreshDir")?.addEventListener("click",()=>{Nt(e,!0)}),t.querySelector("#btnFlooQuickJump")?.addEventListener("click",()=>{const d=Bt(e.flooDirectoryRows,Date.now());d.length>0&&dt(e,d[0].uid,d)}),t.querySelectorAll("[data-floo-portal]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.flooPortal;if(!h)return;const m=Bt(e.flooDirectoryRows,Date.now());dt(e,h,m)})}),t.querySelectorAll("[data-honor-tour]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.honorTour;h&&Cs(e,h)})});const O=()=>{const d=e.sim.openFriendshipChest();d.ok||e.showToast(d.msg,"🍀"),e.refreshAll(),be(e)};t.querySelector("#btnNbQuickOpenChest")?.addEventListener("click",O),t.querySelector("#btnNbOpenFriendshipChest")?.addEventListener("click",O);const M=e.root.querySelector("#btnNbOpenFriendsLeaderboard");M&&(M.onclick=()=>{e.sim.audio.playClick(),e.openLeaderboardDialog(void 0,"overall")}),t.querySelectorAll("#btnNbClaimMySos").forEach(d=>{d.addEventListener("click",()=>{const h=e.sim.claimPlayerMinigameSosRescue();h.ok||e.showToast(h.msg,"⚠️"),e.refreshAll(),be(e)})}),t.querySelector("#btnNbClaimAllLanterns")?.addEventListener("click",()=>{const d=[...e.sim.ensureNeighborSocial().homeLanternMarks];for(const h of d)e.sim.claimHomeLanternMark(h.id);e.refreshAll(),be(e)}),t.querySelectorAll("[data-nb-visit]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbVisit;h&&_o(e,h)})}),t.querySelector("#btnNbExitCurrentVisit")?.addEventListener("click",()=>{e.root.querySelector("#neighborDialog")?.close(),ys(e)}),t.querySelectorAll("[data-nb-crate]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbCrate??"",[m,k]=h.split("|");if(!m||!k)return;const D=e.sim.fulfillNeighborOwlCrate(m,k);D.ok||e.showToast(D.msg,"🧺"),e.refreshAll(),be(e)})}),t.querySelectorAll("[data-nb-rescue]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbRescue;if(!h)return;const m=e.sim.canRescueNeighborMinigame(h);if(!m.ok||!m.neighbor||!m.sos){e.showToast(m.reason??"Không thể giải cứu màn này lúc này!","🦉");return}Po(e,{neighborId:m.neighbor.id,neighborName:m.neighbor.name,neighborEmoji:m.neighbor.avatarEmoji,kind:m.sos.kind,stage:m.sos.stage})})}),t.querySelectorAll("[data-nb-note]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbNote;h&&(e.sim.setNeighborPresetNote(h),e.showToast("Đã cập nhật lời chúc treo Đèn Lồng Cú Đưa Thư!","🏮"),be(e))})})}function Et(e){const t=e.sim.getTutorialWorldTarget();if(!t)return;e.cam.zoom<.85&&(e.cam.zoom=.98);const s=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory?-.35:e.tutorialMinimized?0:.95;ke(e.cam,t.gx+t.bw*.5+s,t.gy+t.bh*.5+s),e.onCameraJump?.()}function Do(e){const t=e.sim.getCurrentTutorialStep();if(!t)return{el:null,label:""};if(t.id==="harvest_wheat")return!e.sim.getTutorialWorldTarget()?{el:e.root.querySelector("#btnOpenSeedSilo"),label:"👇 Đặt ruộng"}:{el:null,label:""};if(t.id==="sow_and_merge_plot")return e.activeSeedCropId?{el:null,label:""}:e.seedTrayOpen?{el:e.root.querySelector('[data-seed-brush="english_rose"]:not([disabled])')??e.root.querySelector("[data-seed-brush]:not([disabled])"),label:"🌸 Chọn Hoa"}:{el:e.root.querySelector("#btnOpenSeedSilo"),label:"🌱 Kho Hạt"};if(t.id==="pasture_harvest_and_stock"){const n=Date.now();return e.sim.state.buildings.some(i=>J(i.itemId)?.isAnimalPasturePlot&&i.pastureAnimalId&&i.pastureReadyAt&&n>=i.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3?{el:null,label:""}:e.activePastureAnimalId?{el:null,label:""}:e.pastureTrayOpen?{el:e.root.querySelector('[data-pasture-brush="ottery_sheep"]:not([disabled])')??e.root.querySelector('[data-pasture-brush="burrow_hen"]:not([disabled])'),label:"🐾 Chọn thú"}:{el:e.root.querySelector("#btnOpenPastureTray"),label:"🐾 Chăn Thả"}}if(t.id==="seed_quiz_or_buy")return e.seedTrayOpen?{el:e.root.querySelector("#btnSeedTrayOpenQuiz"),label:"🪄 Nhận 0 Sickle"}:{el:e.root.querySelector("#btnTutorialPrimaryCta"),label:"🪄 Thần Chú"};if(t.id==="earn_magic_star")return{el:e.root.querySelector("#btnCornerPlayPuzzle"),label:"🍓 Chơi!"};if(t.id==="build_and_owl_order"){if(e.selectedCatalogItem)return{el:null,label:""};if(e.buildSheetOpen||e.activeCategory){const n=e.root.querySelector('[data-item-id="burrow_house_canon"]')??e.root.querySelector('[data-item-id="molly_apple_bakery"]');if(n)return{el:n,label:"✨ Chọn dựng!"}}return e.sim.getReadyOwlOrdersCount()>0?{el:e.root.querySelector("#btnOpenQuests"),label:"🦉 Giao Đơn!"}:{el:e.root.querySelector("#btnToggleBuildDock"),label:"🔨 Xây Dựng"}}return{el:null,label:""}}function sa(e){const t=e.root.querySelector("#tutorialHudSpotlight"),n=e.root.querySelector("#tutorialHudSpotlightLabel");if(e.root.querySelectorAll('[data-tutorial-anchor="true"]').forEach(c=>c.removeAttribute("data-tutorial-anchor")),!t)return;const s=!!document.querySelector("dialog[open]");if(e.photoModeActive||s||!e.sim.isTutorialActive()){t.classList.add("hidden");return}const{el:i,label:a}=Do(e);if(!i||i.id==="btnTutorialPrimaryCta"){t.classList.add("hidden");return}const g=i.getBoundingClientRect();if(g.width<8||g.height<8){t.classList.add("hidden");return}const o=!!i.closest("#seedBrushTray, #pastureBrushTray, #visitorDockBar");o||i.setAttribute("data-tutorial-anchor","true"),t.classList.toggle("use-css-anchor",!o);const r=6;t.style.setProperty("--spot-left",`${Math.round(g.left-r)}px`),t.style.setProperty("--spot-top",`${Math.round(g.top-r)}px`),t.style.setProperty("--spot-w",`${Math.round(g.width+r*2)}px`),t.style.setProperty("--spot-h",`${Math.round(g.height+r*2)}px`),t.classList.toggle("pill-below",g.top<110),n&&(n.textContent=a||"👇 Bấm"),t.classList.remove("hidden")}function Ha(){return typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover")&&typeof HTMLElement.prototype.showPopover=="function"}function Ro(e,t){if(Ha())try{t.matches(":popover-open")&&t.hidePopover()}catch{}t.classList.remove("is-legacy-open")}function No(e,t){if(Ha())try{t.matches(":popover-open")||t.showPopover();return}catch{}t.classList.add("is-legacy-open")}function Ot(e){const t=e.root.querySelector("#tutorialCoachCard");if(!t)return;const n=!!document.querySelector("dialog[open]"),s=e.manageMenuOpen||e.weatherPopoverOpen,i=e.sim.getCurrentTutorialStep();if(e.photoModeActive||n||s||!i){Ro(e,t),sa(e);return}e.sim.state.tutorial&&typeof e.sim.state.tutorial.minimized=="boolean"&&(e.tutorialMinimized=e.sim.state.tutorial.minimized);const a=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory||!!e.selectedCatalogItem;t.classList.toggle("docked-top",a),t.classList.toggle("is-minimized",e.tutorialMinimized);const g=e.sim.getReadyOwlOrdersCount(),o=`${i.index}:${i.id}:${e.tutorialMinimized?1:0}:${a?1:0}:${g}`;if(e.lastRenderedTutorialSig!==o){e.lastRenderedTutorialSig=o;const c=Ws.map(b=>`<span class="tutorial-step-dot ${b.index<i.index?"done":b.index===i.index?"current":"upcoming"}" aria-hidden="true"></span>`).join("");if(e.tutorialMinimized)t.innerHTML=`
          <div class="tutorial-mini-bar">
            <img src="/game/trang-trai-hang-soc/sprites/${i.pose}.webp" alt="" class="tutorial-mini-avatar" />
            <div class="tutorial-mini-info">
              <h2 id="tutorialCoachTitle" class="tutorial-mini-title">${p(i.title)}</h2>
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
        `;else{const b=i.id==="earn_magic_star"?'<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">5 Môn</button>':i.id==="build_and_owl_order"?`<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">${g>0?"Xây":"Đơn Cú"}</button>`:"",S=i.id==="build_and_owl_order"?g>0?"Giao đơn":"Xây dựng":i.ctaLabel;t.innerHTML=`
          <div class="tutorial-portrait-col">
            <img src="/game/trang-trai-hang-soc/sprites/${i.pose}.webp" alt="" class="tutorial-molly-img" />
            <div
              class="tutorial-step-dots"
              role="progressbar"
              aria-valuemin="1"
              aria-valuemax="${Ws.length}"
              aria-valuenow="${i.index+1}"
              aria-label="Tiến độ hướng dẫn Hang Sóc"
            >
              ${c}
            </div>
          </div>
          <div class="tutorial-body-col">
            <div class="tutorial-top-row">
              <div class="tutorial-speaker-pill">${p(i.speakerName)}</div>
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
            <h2 id="tutorialCoachTitle" class="tutorial-coach-title">${p(i.title)}</h2>
            <div class="tutorial-hint-strip">${p(i.hintVi)}</div>
            <div class="tutorial-footer-row">
              <span class="tutorial-reward-pill">Thưởng: ${p(i.rewardLabel)}</span>
              <div class="tutorial-cta-group">
                ${b}
                <button
                  id="btnTutorialPrimaryCta"
                  type="button"
                  data-tutorial-focus
                  class="brass-btn gold-cta tutorial-primary-cta"
                >${p(S)}</button>
              </div>
            </div>
          </div>
        `}t.querySelector("#btnTutorialExpand")?.addEventListener("click",()=>{e.tutorialMinimized=!1,e.sim.ensureTutorialState().minimized=!1,e.sim.saveToStorage(),Ot(e)}),t.querySelector("#btnTutorialMinimize")?.addEventListener("click",()=>{e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),Ot(e)}),t.querySelector("#btnTutorialSkip")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialSkipMini")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialPrimaryCta")?.addEventListener("click",()=>{Oo(e,i.id)}),t.querySelector("#btnTutorialSecondaryCta")?.addEventListener("click",()=>{i.id==="earn_magic_star"?e.openPuzzleArcadeDialog():i.id==="build_and_owl_order"&&(g>0?(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()):(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()))})}No(e,t);const r=`${i.index}:${i.id}`;e.lastFocusedTutorialStepKey!==r&&(e.lastFocusedTutorialStepKey=r,requestAnimationFrame(()=>{t.querySelector("[data-tutorial-focus]")?.focus({preventScroll:!0})})),sa(e)}function Oo(e,t){if(t==="harvest_wheat"){const n=e.sim.getTutorialWorldTarget();if(n)e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Et(e),e.sim.onBuildingTactile?.(n.uid),Ot(e),e.showToast("Chạm vào ô Lúa Mì chín vàng để gặt!","🌾");else{const s=J("farmland_plot");s&&(e.selectedCatalogItem=s,e.refreshAll())}return}if(t==="sow_and_merge_plot"){Et(e),e.seedFilterMode="flowers",e.openSeedTray("english_rose");return}if(t==="pasture_harvest_and_stock"){const n=Date.now();if(e.sim.state.buildings.some(i=>J(i.itemId)?.isAnimalPasturePlot&&i.pastureAnimalId&&i.pastureReadyAt&&n>=i.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3){const i=e.sim.getTutorialWorldTarget();e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Et(e),i&&e.sim.onBuildingTactile?.(i.uid),Ot(e),e.showToast("Chạm vào ô Đồng Cỏ có trứng để thu hoạch!","🥚")}else Et(e),e.openPastureTray("ottery_sheep");return}if(t==="seed_quiz_or_buy"){e.openSeedQuizDialog("meadow_daisy",null);return}if(t==="earn_magic_star"){e.openMatch3Dialog();return}t==="build_and_owl_order"&&(e.sim.getReadyOwlOrdersCount()>0?(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()):(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()))}export{ws as $,Ui as A,xt as B,Xe as C,Oi as D,Vi as E,va as F,Zo as G,Jo as H,ha as I,Gi as J,el as K,Qo as L,Re as M,tl as N,Sa as O,lo as P,rt as Q,al as R,ro as S,ft as T,nl as U,co as V,il as W,$a as X,ht as Y,Ki as Z,Qi as _,Wi as a,Xi as a0,cs as a1,Yi as a2,sl as a3,ae as a4,dl as a5,Mo as a6,Aa as a7,He as a8,Te as a9,Lo as aa,Jt as ab,ol as ac,te as ad,Me as ae,pl as af,Io as ag,gl as ah,be as ai,Et as aj,Do as ak,sa as al,Ro as am,No as an,Ot as ao,Oo as ap,Ba as aq,ct as ar,Xo as b,le as c,Pi as d,p as e,qo as f,rl as g,ji as h,cl as i,ps as j,Po as k,jo as l,_o as m,Cs as n,dt as o,Wo as p,ll as q,Nt as r,Ko as s,Ho as t,ao as u,ys as v,Ni as w,Yo as x,Vt as y,ds as z};
