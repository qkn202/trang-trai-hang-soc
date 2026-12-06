const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/harvestFeastModal-DRk_JFT7.css","assets/farmModalsExtended-sshP2nrc.css","assets/megaSystems-PScsc0vd.css","assets/neighborModal-D-BxFdFR.css","assets/suitcaseModal-YuLThPBP.css","assets/albumModal-5t1pBufK.css","assets/questModal-BuezjwQh.css","assets/weeklyDerby-Cd49pmAI.css","assets/settingsModal-BEaKZifw.css"])))=>i.map(i=>d[i]);
import{_ as Be,o as es,p as Pa,q as X,h as $t,t as _a,u as De,v as Ia,e as Da,w as sa,x as Ra,g as Na,y as ys,z as Oa,A as Va,B as As,d as Fa,H as Ga,i as za,C as Ge,D as Es,f as Ua,E as ja,F as aa,G as na}from"./hpvn-platform-fFPtn9QD.js";import{M as Bs,d as qe,g as Y,G as Ct,q as ae,F as ye,P as Re,B as Dt,aP as vs,x as Ee,e as _e,Z as Ke,t as hs,p as it,aI as Wa,h as ce,y as Ka,ar as Bt,b as le,r as Hs,i as Qa,aQ as wt,c as Fe,av as Xa,U as ts,a9 as Ya,ap as Za,aB as Ja,a3 as ia,aw as en,ax as tn,a2 as Ht,aJ as sn,H as tt,V as an,aR as nn,an as qs}from"./game-data-DqF11jq7.js";import{c0 as Te,c1 as Mt,c2 as ut,c3 as on,ao as oa,c4 as ln,c5 as rn,M as Lt,c6 as la,c7 as ra,c8 as ca,c9 as ss,k as fs,ca as cn,cb as dn,cc as Ps,cd as pn,b5 as gn,b6 as mn,ce as bn,cf as as,cg as da,bc as un,bd as yn,bb as vn,ba as hn,b7 as fn,b8 as Sn,b9 as $n,ch as wn,ci as Ue,l as _s,cj as xn,aY as Ft,ck as Gt,cl as st,aX as Tn,cm as kn,al as Is,a7 as ns,cn as ot,a2 as Pe,bI as Cn,co as Mn,cp as qt,cq as Ln,a5 as lt,a4 as yt,cr as xt,d as An,cs as zt,ct as Ds,cu as En,G as Bn,aa as Hn,cv as qn,cw as Pn}from"./sim-foundation-B9qdCC9e.js";import{F as _n,G as In,H as Dn,I as Rn,C as pa,b as is,J as Nn,K as Ss,L as On,M as Vn,N as Rs,P as Ut,Q as Fn,D as Gn,R as zn,S as Un,T as jn,y as ga,U as Wn,V as ma,W as Kn,X as Ns,Y as jt,Z as Os,_ as Vs,$ as Qn,a0 as Xn,a1 as Yn,a2 as Zn,a3 as Jn,v as ei,a4 as ti,a5 as Fs,a6 as si,a7 as ai,a8 as ni,a9 as ii,aa as oi,ab as li,ac as Gs,ad as Wt,ae as ri,af as ci,ag as di,ah as pi,ai as gi,aj as mi,ak as bi,al as ui,am as yi,an as vi,E as hi}from"./sim-core-WdohNC2K.js";import{g as fi,k as At,p as Si,o as $i,q as wi,V as ba,M as Qe,a as Rt,f as xi,h as Ti}from"./sim-data-nqZZb3yU.js";import{bl as at,bm as ki,bn as gt,bo as Ci,bp as Mi,bq as Li,br as Ai,S as Ei,bs as zs,bt as Us,bu as Bi,bv as js}from"./sim-world-DsWIxpot.js";import{t as Hi}from"./engine-C5ZjLj_g.js";const Ws=new Map;function qi(e){const t=Ws.get(e);if(t)return t;let i;switch(e){case"events":i=Promise.all([Be(()=>Promise.resolve({}),__vite__mapDeps([0])),Be(()=>Promise.resolve({}),__vite__mapDeps([1]))]);break;case"workshop":i=Be(()=>Promise.resolve({}),__vite__mapDeps([1]));break;case"megaSystems":i=Be(()=>Promise.resolve({}),__vite__mapDeps([2]));break;case"neighbor":i=Be(()=>Promise.resolve({}),__vite__mapDeps([3]));break;case"suitcase":i=Be(()=>Promise.resolve({}),__vite__mapDeps([4]));break;case"album":i=Promise.all([Be(()=>Promise.resolve({}),__vite__mapDeps([5])),Be(()=>Promise.resolve({}),__vite__mapDeps([1]))]);break;case"quest":i=Promise.all([Be(()=>Promise.resolve({}),__vite__mapDeps([6])),Be(()=>Promise.resolve({}),__vite__mapDeps([7]))]);break;case"settings":i=Be(()=>Promise.resolve({}),__vite__mapDeps([8]));break}return Ws.set(e,i),i}function p(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Pt=["path","shop","creature","decor"];function Pi(e){return e.id.startsWith("house_")?"houses":e.isZooFence||e.id.startsWith("fence_")||e.id==="burrow_stone_rune_fence"||e.id==="burrow_oak_picket_fence"||e.id==="burrow_boxwood_hedge_fence"||e.id==="burrow_cobble_wall_fence"||e.id==="burrow_flower_arch_gate"||e.id==="halloween_arch"||e.id==="hogsmeade_stone_bridge"||e.id==="floo_fireplace_gate"?"fences":e.isBench||e.id==="floating_candles_post"||e.id==="patronus_ward_lantern"||e.id==="burrow_stone_bench_lantern"?"lights":e.isFarmlandPlot||e.connectableGroup||e.id.startsWith("tree_")||e.id==="burrow_apple_orchard"||e.id==="whomping_willow"||e.id==="burrow_oak_tree"||e.id==="burrow_pine_tree"||e.id==="burrow_magic_tree"||e.id==="burrow_sakura_tree"||e.id==="burrow_autumn_maple_tree"||e.id==="burrow_weeping_willow_tree"||e.id==="burrow_golden_birch_tree"||e.id==="burrow_lemon_citrus_tree"||e.id==="burrow_lavender_stone_bush"?"nature":"landmarks"}const _i=new Set(["path_cobble","path_snow_brick","path_wood_pier","path_terracotta_brick","path_sakura_flagstone","path_moss_stepping","path_golden_yellow_brick","path_blue_slate","path_bamboo_boardwalk","path_marble_checker","path_sandstone_mosaic","path_autumn_leaf_trail","path_river_pebble","path_red_carpet_royal","path_hex_honeycomb","path_amethyst_rune","path_pastel_candy","path_basalt_ember","path_beach_shell_sand","path_lavender_cobble","path_timber_log_slices","path_crystal_ice_tile","path_emerald_garden_tile","marble_bench","floating_candles_post","patronus_ward_lantern","burrow_stone_rune_fence"]);function Ie(e){return!!e.yuleCollection||e.id.startsWith("yule_")||e.id==="snowy_pines"}function ua(e){return e.spriteKey?`/game/trang-trai-hang-soc/sprites/${e.spriteKey}.webp`:_i.has(e.id)?`/game/trang-trai-hang-soc/paintings/catalog/${e.id}.webp`:null}function oe(e){e.selectedCatalogItem=null,e.moveModeActive=!1,e.moveKeepActiveAfterDrop=!1,e.quickStashBrushActive=!1,e.movingBuildingUid=null,e.bulldozerActive=!1,e.pincerActive=!1,e.pincerPicked=null,e.pendingTouchTile=null,e.onBuildStateReset?.()}const Ii=12;function Wo(){return[]}function Ko(e,t){return[t,...e.filter(s=>s!==t)].slice(0,Ii)}const vt=[{mode:"none",label:"Nhiệt"},{mode:"cleanliness",label:"Vệ Sinh"},{mode:"wonder",label:"Kỳ Diệu"},{mode:"biome",label:"Sinh Thái"}],Di=[".aaa-codex-scroll",".feast-tier-list",".nb-log-list"];function pt(e){if(!e)return{boxTop:0,parentTop:0,dialogTop:0,innerScrollTops:[]};const t=e.parentElement,i=e.closest("dialog"),s=[];for(const n of Di){const a=e.querySelector(n);a&&a.scrollTop>0&&s.push({selector:n,top:a.scrollTop})}return{boxTop:e.scrollTop,parentTop:t?t.scrollTop:0,dialogTop:i?i.scrollTop:0,innerScrollTops:s}}function Xe(e,t,i=!1){if(!e)return;const s=e.parentElement,n=e.closest("dialog");if(i){e.scrollTop=0,s&&(s.scrollTop=0),n&&(n.scrollTop=0);return}t.boxTop>0&&(e.scrollTop=t.boxTop),s&&t.parentTop>0&&(s.scrollTop=t.parentTop),n&&t.dialogTop>0&&(n.scrollTop=t.dialogTop);for(const a of t.innerScrollTops){const g=e.querySelector(a.selector);g&&(g.scrollTop=a.top)}}function Qo(e){const t=document.createElement("div");t.className="hud-shell-root",t.innerHTML=`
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
            <button id="btnOpenMatch3" type="button" data-switch-minigame="match3" class="hg-game-pill" title="Bùa Gặt Honeydukes — ${Bs.toLocaleString("vi-VN")} Màn (Phím J)">
              Bùa Gặt <small id="lblMatch3Lv" class="sr-only-hud">1/${Bs}</small>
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

    `,e.root.appendChild(t),e.minimapCanvas=e.root.querySelector("#minimapCanvas")}function Xo(e){const t=()=>{e.openLastPlayedMinigame()};e.root.querySelectorAll("[data-switch-minigame]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.switchMinigame;e.closeHudPopovers(),!y||y==="match3"?e.openMatch3Dialog():y==="farm"?(e.root.querySelector("#match3Dialog")?.close(),e.root.querySelector("#puzzleArcadeDialog")?.close(),e.root.querySelector("#seedQuizDialog")?.close(),e.openLeaderboardDialog("farm","valley")):y==="seedquiz"?e.openSeedQuizDialog():e.openPuzzleArcadeDialog(y)})});const i=()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog")?.showModal()};e.root.querySelector("#btnCornerPlayPuzzle")?.addEventListener("click",t),e.root.querySelector("#chipHudSickle")?.addEventListener("click",i),e.root.querySelector("#xpBarShell")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.renderRoadmapDialog();const y=e.root.querySelector("#roadmapDialog");y&&!y.open&&y.showModal()}),e.root.querySelector("#btnOpenMenuSeedQuiz")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSeedQuizDialog(void 0,null,void 0,void 0,void 0,"codex")});const s=l=>{l?.stopPropagation(),e.closeHudPopovers(),e.openWorkshopDialog("barn")};e.root.querySelector("#btnOpenSeedSilo")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.toggleSeedTray()}),e.root.querySelector("#btnOpenPastureTray")?.addEventListener("click",l=>{l.stopPropagation(),e.closeHudPopovers(),e.togglePastureTray()}),e.root.querySelector("#btnOpenStorageBarn")?.addEventListener("click",s),e.root.querySelector("#chipHudBarn")?.addEventListener("click",s),e.root.querySelector("#btnHappySmiley")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnToggleBuildDock")?.addEventListener("click",()=>{if(e.closeHudPopovers(),e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive)e.collapseBuildDock(),oe(e);else{const y=e.selectedCatalogItem,L=!!(y&&Ie(y)),H=y?.category;e.closeSeedTray(),e.closePastureTray(),oe(e),e.inspectSelection=null,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=L,e.activeCategory=L?"decor":H&&Pt.includes(H)?H:"shop"}e.refreshAll()}),e.root.querySelector("#btnToggleMinimapHud")?.addEventListener("click",()=>{e.closeHudPopovers(),e.minimapHudVisible=!e.minimapHudVisible,e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.minimapHudVisible&&(e.minimapCollapsed=!1,e.minimapCanvas.classList.remove("hidden")),e.refreshDock()}),e.root.querySelector("#btnToggleQuestTrackerHud")?.addEventListener("click",()=>{e.closeHudPopovers();const l=e.root.querySelector("#questTrackerPanel"),y=l?!l.classList.toggle("hidden"):!1;e.root.querySelector("#btnToggleQuestTrackerHud")?.setAttribute("aria-pressed",String(y)),y&&e.refreshQuestTracker()}),e.root.querySelector("#btnHudActiveBuilds")?.addEventListener("click",()=>{e.closeHudPopovers();const l=e.sim.getActiveConstructions(Date.now());if(l.length===0)return;e.activeBuildCycleIdx=(e.activeBuildCycleIdx+1)%l.length;const y=l[e.activeBuildCycleIdx],L=Y(y.itemId),H=y.gx+(L?.width??1)*.5,w=y.gy+(L?.height??1)*.5;oe(e),e.onFocusGridSmooth?e.onFocusGridSmooth(H,w,Math.max(e.cam.zoom,.95)):Te(e.cam,H,w),e.inspectSelection={kind:"building",uid:y.uid},e.renderInspector()}),e.root.querySelector("#btnToggleManageMenu")?.addEventListener("click",l=>{l.stopPropagation(),e.toggleManagePopover()}),e.root.querySelector("#btnToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnManageToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnHudRoundOrb")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#lblClock")?.addEventListener("click",l=>{l.stopPropagation(),e.toggleWeatherPopover()});const n=()=>{if(e.closeHudPopovers(),e.sim.isLayoutEditModeActive()){const l=e.sim.commitLayoutEditMode();oe(e),e.showToast(l.msg,"🔨")}else{const l=e.sim.enterLayoutEditMode();l.ok&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0),e.showToast(l.msg,l.ok?"🔨":"⚠️")}e.refreshAll()};e.root.querySelector("#btnToggleLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuStrollMode")?.addEventListener("click",()=>{e.closeHudPopovers(),oe(e);const l=e.sim.toggleStrollMode();e.showToast(l.msg,"🧙"),e.refreshAll()}),e.root.querySelector("#btnOpenDailyProphet")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDailyProphetDialog()}),e.root.querySelector("#btnOpenHogwartsExpress")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openHogwartsExpressDialog()}),e.root.querySelector("#btnOpenDobbyHelper")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDobbyHelperDialog()}),e.root.querySelector("#btnOpenRiverFishing")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openRiverFishingDialog()}),e.root.querySelector("#btnEditQuickStash")?.addEventListener("click",()=>{if(!e.sim.isLayoutEditModeActive())return;const l=!e.quickStashBrushActive;e.quickStashBrushActive=l,l?(e.moveModeActive=!1,e.movingBuildingUid=null,e.selectedCatalogItem=null,e.showToast("📦 Cọ Cất 1 chạm: chạm vào công trình/trang trí để cất nhanh vào Kho!","📦")):(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.showToast("✋ Đã chuyển lại chế độ Dời công trình 1 chạm.","✋")),e.refreshAll()}),e.root.querySelector("#btnEditOpenStash")?.addEventListener("click",()=>{e.quickStashBrushActive=!1,e.moveModeActive=!1,e.movingBuildingUid=null,e.buildSheetOpen=!0,e.christmasTabActive=!1,e.activeCategory="decor",e.activeDecorFilter="stashed",e.refreshAll()}),e.root.querySelector("#btnEditUndo")?.addEventListener("click",()=>{e.sim.undoBuild()?(e.showToast("↩ Đã hoàn tác thao tác quy hoạch.","↩"),e.refreshAll()):e.showToast("Chưa có thao tác nào để hoàn tác.","⚠️")}),e.root.querySelector("#btnEditRedo")?.addEventListener("click",()=>{e.sim.redoBuild()?(e.showToast("↪ Đã làm lại thao tác quy hoạch.","↪"),e.refreshAll()):e.showToast("Chưa có thao tác nào để làm lại.","⚠️")}),e.root.querySelector("#btnEditCommit")?.addEventListener("click",()=>{const l=e.sim.commitLayoutEditMode();oe(e),e.showToast(l.msg,"🔨"),e.refreshAll()}),e.root.querySelector("#btnEditCancel")?.addEventListener("click",()=>{const l=e.sim.cancelLayoutEditMode();oe(e),e.showToast(l.msg,"↩"),e.refreshAll()}),e.root.querySelector("#btnEditStashAll")?.addEventListener("click",()=>{const l=e.sim.stashAllDecorItems();e.showToast(l.msg,l.ok?"📦":"⚠️"),e.refreshAll()}),e.root.querySelector("#btnEditRestoreAll")?.addEventListener("click",()=>{const l=e.sim.restoreAllStashedDecor();e.showToast(l.msg,l.ok?"🌸":"⚠️"),e.refreshAll()}),e.root.querySelectorAll("[data-edit-preset]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.editPreset;if(e.sim.activePresetSlot=y,e.sim.state.layoutPresets?.[y]){const L=e.sim.applyLayoutPreset(y);e.showToast(L.msg,L.ok?"🔨":"⚠️")}else{const L=e.sim.saveLayoutPreset(y);e.showToast(`Đã lưu "${L.label}" (${L.placements.length} công trình)!`,"🔨")}e.refreshAll()})}),e.root.querySelector("#btnEditSavePreset")?.addEventListener("click",()=>{const l=e.sim.activePresetSlot||"layout_1",y=e.sim.saveLayoutPreset(l);e.showToast(`Đã cập nhật "${y.label}" (${y.placements.length} công trình)!`,"🔨"),e.refreshAll()});const a=e.root.querySelector("#secondaryMapToolsBar");if(a&&typeof HTMLElement<"u"&&!("focusGroup"in HTMLElement.prototype)){const l=Array.from(a.querySelectorAll("button"));l.forEach((y,L)=>{y.tabIndex=L===0?0:-1}),a.addEventListener("focusin",({target:y})=>{y instanceof HTMLButtonElement&&l.includes(y)&&l.forEach(L=>{L.tabIndex=L===y?0:-1})}),a.addEventListener("keydown",y=>{if(l.length===0)return;const L=Math.max(0,l.findIndex(f=>f===document.activeElement)),H=typeof getComputedStyle=="function"&&getComputedStyle(a).direction==="rtl";let w=-1;y.key==="ArrowRight"?w=(L+(H?-1:1)+l.length)%l.length:y.key==="ArrowLeft"?w=(L+(H?1:-1)+l.length)%l.length:y.key==="Home"?w=0:y.key==="End"&&(w=l.length-1),w>=0&&(y.preventDefault(),l[w]?.focus())})}const g=l=>{const y=e.root.querySelector("#buildDrawer");if(!y)return;const L=Math.max(180,Math.round(y.clientWidth*.68))*l,H=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;y.scrollBy({left:L,behavior:H?"auto":"smooth"})};e.root.querySelector("#btnDrawerScrollPrev")?.addEventListener("click",()=>{g(-1)}),e.root.querySelector("#btnDrawerScrollNext")?.addEventListener("click",()=>{g(1)});const o=(l,y)=>{l?.addEventListener("wheel",L=>{const H=y?l.querySelector(y):l;H&&H.scrollWidth>H.clientWidth+4&&Math.abs(L.deltaY)>Math.abs(L.deltaX)&&L.deltaY!==0&&(H.scrollLeft+=L.deltaY,L.preventDefault())},{passive:!1})};o(e.root.querySelector("#buildDrawer")),o(e.root.querySelector("#decorCollectionFilterBar")),o(e.root.querySelector("#seedBrushTray"),".seed-tray-scroll"),o(e.root.querySelector("#pastureBrushTray"),".seed-tray-scroll"),window.addEventListener("pointerdown",l=>{if(!e.manageMenuOpen&&!e.weatherPopoverOpen)return;const y=l.target;if(!y)return;const L=e.root.querySelector("#managePopoverMenu"),H=e.root.querySelector("#weatherPopoverMenu"),w=e.root.querySelector("#btnToggleManageMenu"),f=e.root.querySelector("#lblClock");L?.contains(y)||H?.contains(y)||w?.contains(y)||f?.contains(y)||e.closeHudPopovers()}),window.addEventListener("resize",()=>{e.manageMenuOpen?e.positionFloatingPopover(e.root.querySelector("#btnToggleManageMenu"),e.root.querySelector("#managePopoverMenu")):e.weatherPopoverOpen&&e.positionFloatingPopover(e.root.querySelector("#lblClock"),e.root.querySelector("#weatherPopoverMenu"))}),e.root.querySelector("#btnCloseManageMenu")?.addEventListener("click",()=>e.closeHudPopovers()),e.root.querySelector("#btnAccioAll")?.addEventListener("click",()=>{e.closeHudPopovers(),e.sim.castAccioHarvestAll()}),e.root.querySelector("#btnOpenWorkshop")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openWorkshopDialog()}),e.root.querySelector("#btnOpenSuitcase")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSuitcaseDialog()}),e.root.querySelector("#btnOpenQuests")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()}),e.root.querySelector("#yuleEventBanner")?.addEventListener("click",()=>{e.activeQuestTab="quests",e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()});const r=()=>{e.openNeighborDialog()};e.root.querySelector("#btnOpenNeighbors")?.addEventListener("click",r),e.root.querySelector("#btnManageOpenNeighbors")?.addEventListener("click",r);const c=()=>{e.openHarvestFeastDialog()};e.root.querySelector("#btnOpenHarvestFeast")?.addEventListener("click",c),e.root.querySelector("#btnManageOpenFeast")?.addEventListener("click",c),e.root.querySelector("#ribbonUnveilToastCard")?.addEventListener("click",()=>{const l=e.root.querySelector("#ribbonUnveilToastCard");l&&l.classList.add("hidden"),e.ribbonBannerTimer&&(window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=0)});const b=()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog").showModal()};e.root.querySelector("#btnOpenRoadmap")?.addEventListener("click",b),e.root.querySelector("#btnOpenZones")?.addEventListener("click",b),e.root.querySelector("#btnOpenWorldMap")?.addEventListener("click",b),e.root.querySelector("#btnOpenFinance")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnHudHouseCup")?.addEventListener("click",()=>{e.openHouseCupAndLeaderboardDialog("cup")}),e.root.querySelector("#btnOpenAlbum")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderAlbumDialog(),e.root.querySelector("#albumDialog").showModal()}),e.root.querySelector("#btnCycleHeatmap")?.addEventListener("click",()=>{const l=vt.findIndex(w=>w.mode===e.sim.heatmapMode),y=vt[(l+1)%vt.length];e.sim.heatmapMode=y.mode;const L=e.root.querySelector("#btnCycleHeatmap"),H=y.mode!=="none";L.textContent=y.label,L.setAttribute("data-active",String(H)),L.setAttribute("aria-pressed",String(H)),H&&e.showToast(`Đã bật ${y.label}!`,"🌡️")}),e.root.querySelector("#btnPhotoMode")?.addEventListener("click",()=>{e.closeHudPopovers(),e.togglePhotoMode(!0)}),e.root.querySelector("#btnExitPhoto")?.addEventListener("click",()=>{e.togglePhotoMode(!1)}),e.root.querySelector("#btnSavePhotoPng")?.addEventListener("click",l=>{const y=l.currentTarget;y.disabled||(y.disabled=!0,es(e.gameCanvas,`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`).then(()=>e.showToast("Ảnh đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🔥")).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{y.disabled=!1}))}),e.root.querySelector("#btnSaveYulePostcard")?.addEventListener("click",l=>{const y=l.currentTarget;if(y.disabled)return;const L=e.gameCanvas,H=document.getElementById("gpuWorldCanvas"),w=document.createElement("canvas");w.width=Math.max(640,L.width),w.height=Math.max(360,L.height);const f=w.getContext("2d");if(!f)return;H&&H.style.display!=="none"&&H.width>0&&H.height>0&&f.drawImage(H,0,0,w.width,w.height),f.drawImage(L,0,0,w.width,w.height);const T=Math.max(640,w.width),E=Math.max(360,w.height),u=document.createElement("canvas");u.width=T,u.height=E;const k=u.getContext("2d");if(!k)return;k.drawImage(w,0,0,T,E);const O=Math.max(18,Math.round(Math.min(T,E)*.032));k.save(),k.strokeStyle="#14532d",k.lineWidth=O*1.15,k.strokeRect(O*.5,O*.5,T-O,E-O),k.strokeStyle="#f59e0b",k.lineWidth=Math.max(3,O*.18),k.strokeRect(O*.92,O*.92,T-O*1.84,E-O*1.84);const A=["#ef4444","#fbbf24","#34d399","#38bdf8"],d=Math.max(44,Math.round(T/18));for(let V=O*2,z=0;V<=T-O*2;V+=d,z++){const v=A[z%A.length];k.fillStyle=v,k.beginPath(),k.arc(V,O*.92,Math.max(4,O*.24),0,Math.PI*2),k.fill()}const h=Math.min(T-O*4,Math.max(360,Math.round(T*.62))),m=Math.max(44,Math.round(E*.078)),M=Math.round((T-h)*.5),I=E-O*1.4-m;k.fillStyle="rgba(20, 42, 32, 0.9)",k.strokeStyle="#fbbf24",k.lineWidth=2.5,k.beginPath(),k.roundRect(M,I,h,m,14),k.fill(),k.stroke();const B=Math.max(15,Math.round(m*.42));k.font=`700 ${B}px "Be Vietnam Pro", system-ui, sans-serif`,k.fillStyle="#fef3c7",k.textAlign="center",k.textBaseline="middle",k.fillText(`🎄 Giáng Sinh An Lành • ${e.sim.state.parkName} (Cấp ${e.sim.state.level}) ✨`,T*.5,I+m*.52),k.restore(),y.disabled=!0,es(u,`Thiệp Giáng Sinh từ ${e.sim.state.parkName}, cấp ${e.sim.state.level}!`).then(()=>{e.sim.recordFlooShareOrPostcard?.("postcard"),e.showToast("Thiệp đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🎄")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{y.disabled=!1})}),e.root.querySelector("#btnOpenSettings")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderSettingsDialog(),e.root.querySelector("#settingsDialog").showModal()}),e.root.querySelector("#btnToggleQuestCollapse")?.addEventListener("click",l=>{e.questCollapsed=!e.questCollapsed,e.root.querySelector("#questTrackerBody").classList.toggle("hidden",e.questCollapsed);const L=l.currentTarget;L.textContent=e.questCollapsed?"+":"–",L.setAttribute("aria-expanded",String(!e.questCollapsed))}),e.root.querySelector("#btnToggleMinimap")?.addEventListener("click",l=>{e.minimapCollapsed=!e.minimapCollapsed,e.minimapCanvas.classList.toggle("hidden",e.minimapCollapsed);const y=l.currentTarget;y.textContent=e.minimapCollapsed?"+":"–",y.setAttribute("aria-expanded",String(!e.minimapCollapsed))}),e.root.querySelector("#btnFloatingAutoPlace")?.addEventListener("click",()=>{e.onAutoPlaceSelected?.()}),e.root.querySelector("#btnFloatingSecondary")?.addEventListener("click",()=>{if(e.rideCamUid)Mt(e.cam,1),e.refreshDock(),e.showToast(`Đã xoay góc nhìn bản đồ sang ${ut[e.cam.viewRot??0]}!`,"🧭");else if(e.sim.strollModeActive){const l=e.sim.castStrollCareWave();l.msg&&e.showToast(l.msg,"🪄"),e.refreshAll()}else e.moveModeActive&&e.movingBuildingUid||e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory?e.triggerRotateAction():e.activeSeedCropId&&!e.seedTrayOpen?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&!e.pastureTrayOpen&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingSwap")?.addEventListener("click",()=>{if(e.sim.strollModeActive&&!e.selectedCatalogItem){const l=e.sim.cycleStrollRobe();e.showToast(l.msg,"✨"),e.refreshAll();return}if(e.selectedCatalogItem){const l=e.selectedCatalogItem,y=Ie(l),L=l.category;oe(e),e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=y,e.activeCategory=y?"decor":Pt.includes(L)?L:"shop",e.refreshAll()}else e.activeSeedCropId?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingExit")?.addEventListener("click",()=>{e.rideCamUid?(e.rideCamUid=null,e.refreshFloatingBanner()):e.pincerActive||e.moveModeActive||e.bulldozerActive||e.selectedCatalogItem?(oe(e),e.refreshAll()):e.activeSeedCropId||e.seedTrayOpen?(e.closeSeedTray(),e.refreshAll()):e.activePastureAnimalId||e.pastureTrayOpen?(e.closePastureTray(),e.refreshAll()):e.sim.strollModeActive?(e.sim.toggleStrollMode(!1),e.refreshAll()):e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1,e.sim.saveToStorage(),e.refreshAll())}),e.root.querySelector("#btnTouchConfirmOk")?.addEventListener("click",()=>{e.onTouchConfirmPlace?.()}),e.root.querySelector("#btnTouchRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnTouchStash")?.addEventListener("click",()=>{e.onTouchStashActiveBuilding?.()}),e.root.querySelector("#btnTouchCancel")?.addEventListener("click",()=>{if(e.moveModeActive&&e.moveKeepActiveAfterDrop&&e.movingBuildingUid){e.movingBuildingUid=null,e.pendingTouchTile=null,e.onTouchCancelPlace?.(),e.refreshAll();return}oe(e),e.onTouchCancelPlace?.(),e.refreshAll()});const S=l=>{const y=e.minimapCanvas.getBoundingClientRect(),L=(l.clientX-y.left)/y.width*e.minimapCanvas.width,H=(l.clientY-y.top)/y.height*e.minimapCanvas.height,w=e.minimapCanvas.width*.46/Ct,f=e.minimapCanvas.height*.44/Ct,T=(L-e.minimapCanvas.width*.5)/w,E=(H-8)/f,u=(T+E)*.5,k=(E-T)*.5,{fgx:O,fgy:A}=on(u,k,e.cam.viewRot??0),d=Math.max(0,Math.min(Ct-1,O)),h=Math.max(0,Math.min(Ct-1,A));e.rideCamUid=null,Te(e.cam,d,h)};let D=!1;e.minimapCanvas.addEventListener("pointerdown",l=>{D=!0,S(l)}),window.addEventListener("pointermove",l=>{D&&S(l)}),window.addEventListener("pointerup",()=>{D=!1}),e.root.querySelectorAll("[data-cat]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.cat;if(!Pt.includes(y))return;const L=e.activeCategory===y&&!(y==="decor"&&e.christmasTabActive);oe(e),e.inspectSelection=null,e.christmasTabActive=!1,L?e.activeCategory=null:(e.activeCategory=y,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,y==="decor"&&!["all","recent","stashed","houses","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)&&(e.activeDecorFilter="all")),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelectorAll("[data-decor-event]").forEach(l=>{l.addEventListener("click",()=>{const y=e.activeCategory==="decor"&&e.christmasTabActive;oe(e),e.inspectSelection=null,y?(e.activeCategory=null,e.christmasTabActive=!1):(e.activeCategory="decor",e.christmasTabActive=!0,e.buildSheetOpen=!0,e.mapToolsExpanded=!0),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelector("#btnMoveTool")?.addEventListener("click",()=>{const l=!e.moveModeActive;oe(e),l&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("Chế độ Di Dời liên hoàn: Chạm từng công trình để dời chỗ (0 Sickle)!","✋")),e.refreshAll()}),e.root.querySelector("#btnRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnBulldoze")?.addEventListener("click",()=>{const l=!e.bulldozerActive;oe(e),l&&(e.bulldozerActive=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("🧹 Chế độ Xóa: Kéo lướt để xóa đường/rào hoặc chạm công trình cần dọn!","🧹")),e.refreshAll()}),e.root.querySelector("#btnBuildUndo")?.addEventListener("click",l=>{if(l.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể hoàn tác thao tác của bạn bè!","🏡");return}const L=e.sim.undoBuild();e.showToast(L?"↶ Đã hoàn tác thao tác xây dựng gần nhất.":"Không có thao tác nào để hoàn tác.","↶"),e.refreshAll()}),e.root.querySelector("#btnBuildRedo")?.addEventListener("click",l=>{if(l.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể làm lại thao tác của bạn bè!","🏡");return}const L=e.sim.redoBuild();e.showToast(L?"↷ Đã làm lại thao tác xây dựng.":"Không có thao tác nào để làm lại.","↷"),e.refreshAll()}),e.root.querySelector("#btnBuildDone")?.addEventListener("click",()=>{e.collapseBuildDock(),oe(e),e.refreshAll()}),e.root.querySelector("#btnMenuRotateCam")?.addEventListener("click",()=>{Mt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn bản đồ: ${ut[e.cam.viewRot??0]} (Phím Q/E)`,"🧭")}),e.root.querySelector("#btnMenuCutaway")?.addEventListener("click",()=>{e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.closeHudPopovers(),e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Đã bật Nhìn Xuyên Nhà Cao — dễ dàng lát đường khuất phía sau!":"Đã tắt chế độ Nhìn Xuyên Nhà Cao","👁️")}),e.root.querySelector("#btnMenuGrid")?.addEventListener("click",()=>{e.sim.state.settings.showGrid=!e.sim.state.settings.showGrid,e.sim.saveToStorage(),e.closeHudPopovers(),e.refreshAll()}),window.addEventListener("keydown",l=>{if(!(e.root.querySelector("dialog[open]")||document.querySelector("dialog[open]"))&&!(l.target instanceof HTMLInputElement||l.target instanceof HTMLTextAreaElement||l.target instanceof HTMLSelectElement||l.target instanceof HTMLElement&&(l.target.isContentEditable||l.target.classList.contains("drag-handle")||l.target.closest('button, a, summary, [role="button"], [popover]')))){if(l.ctrlKey||l.metaKey||l.altKey){(l.ctrlKey||l.metaKey)&&(l.key==="z"||l.key==="Z")?(l.preventDefault(),l.shiftKey?e.sim.redoBuild():e.sim.undoBuild(),e.refreshAll()):(l.ctrlKey||l.metaKey)&&(l.key==="y"||l.key==="Y")&&(l.preventDefault(),e.sim.redoBuild(),e.refreshAll());return}if(l.key==="n"||l.key==="N")e.openNeighborDialog();else if(l.key==="r"||l.key==="R"){if(e.sim.isVisitingNeighbor)return;e.triggerRotateAction()}else if(l.key==="q"||l.key==="Q")Mt(e.cam,-1),e.refreshDock(),e.showToast(`Góc nhìn: ${ut[e.cam.viewRot??0]}`,"🧭");else if(l.key==="e"||l.key==="E")Mt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn: ${ut[e.cam.viewRot??0]}`,"🧭");else if(l.key==="v"||l.key==="V")e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Bật Nhìn Xuyên Nhà Cao (V)":"Tắt Nhìn Xuyên Nhà Cao","👁️");else if(l.key==="m"||l.key==="M"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể di dời công trình của bạn bè!","🏡");return}const y=!e.moveModeActive;oe(e),y&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock(),e.showToast("✋ Chạm chọn từng công trình để di dời liên hoàn (0 Sickle)!","✋")),e.refreshAll()}else if(l.key==="b"||l.key==="B"){if(e.sim.isVisitingNeighbor||e.sim.isHeadmasterPreview){e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Vali Thú nhé!","🧳");return}e.openSuitcaseDialog()}else if(l.key==="j"||l.key==="J")e.openMatch3Dialog();else if(l.key==="k"||l.key==="K")e.openPuzzleArcadeDialog();else if(l.key==="l"||l.key==="L")e.openLeaderboardDialog();else if(l.key==="h"||l.key==="H")e.toggleHudRollup();else if(l.key==="p"||l.key==="P")e.togglePhotoMode();else if(l.key==="x"||l.key==="X"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể phá dỡ tại vườn bạn bè!","🏡");return}const y=!e.bulldozerActive;oe(e),y&&(e.bulldozerActive=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock()),e.refreshAll()}else if(l.key==="Escape"){if(e.sim.pendingBuildStroke&&e.sim.cancelBuildStroke(),e.manageMenuOpen||e.weatherPopoverOpen){e.closeHudPopovers();return}if(e.photoModeActive){e.togglePhotoMode(!1);return}if(e.sim.isVisitingNeighbor){e.exitVisitFromHud();return}e.rideCamUid=null,oe(e),e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.inspectSelection=null,e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1),e.refreshAll()}else l.key===" "&&(e.rideCamUid=null,Te(e.cam,18,24.5),e.refreshFloatingBanner())}})}function Yo(e,t){e.photoModeActive=typeof t=="boolean"?t:!e.photoModeActive,typeof document<"u"&&(document.body.dataset.photoMode=e.photoModeActive?"true":"false");const i=e.sim.isVisitingNeighbor;e.root.querySelector("#hudFrameTop").classList.toggle("hidden",e.photoModeActive),e.root.querySelector("#bottomDockWrap").classList.toggle("hidden",e.photoModeActive||i),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||i);const s=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,n=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||i||s||n),e.root.querySelector("#visitorDockBar")?.classList.toggle("hidden",e.photoModeActive||!i),e.root.querySelector("#inspectorPanel")?.classList.toggle("hidden",e.photoModeActive||!e.inspectSelection),e.root.querySelector("#minimapWrap").classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible),e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.root.querySelector("#photoModeBar").classList.toggle("hidden",!e.photoModeActive),fa(e),Sa(e),Vt(e),e.renderTutorialCoach()}function Ri(e){return e.photoModeActive?!1:!!e.inspectSelection||e.seedTrayOpen&&!!e.pendingSowPlotUid||e.pastureTrayOpen&&!!e.pendingStockPastureUid}function Zo(e,t){e.hudRolledUp=t!==void 0?t:!e.hudRolledUp,e.hudRolledUp&&(Tt(e),Ye(e),e.closeSeedTray(),e.closePastureTray()),Vt(e)}function Vt(e){const t=e.root.querySelector(".hud-shell-root");if(!t)return;const i=Ri(e),s=e.hudRolledUp&&!e.photoModeActive&&!i,n=e.sim.isVisitingNeighbor,a=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,g=!e.photoModeActive&&!n&&(e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen);t.classList.toggle("hud-building-focus",i),t.classList.toggle("hud-compact-rolled",s),t.classList.toggle("hud-sheet-or-tray-open",g),e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||n||a||g);const o=e.root.querySelector("#btnToggleHudRollup");o&&(o.setAttribute("aria-pressed",String(e.hudRolledUp)),o.dataset.active=String(e.hudRolledUp),o.title=e.hudRolledUp?"Mở rộng lại các thanh HUD quanh màn hình (Phím H)":"Cuộn gọn các thanh HUD quanh màn hình để nhìn thoáng nông trại (Phím H)");const r=e.root.querySelector("#svgHudRollupChevron");r&&r.setAttribute("d",e.hudRolledUp?"M13.5 19.5 L18 24 L22.5 19.5":"M13.5 23 L18 18.5 L22.5 23");const c=e.root.querySelector("#btnManageToggleHudRollup");c&&(c.textContent=e.hudRolledUp?"Mở HUD":"Ẩn HUD",c.setAttribute("aria-pressed",String(e.hudRolledUp)));const b=e.root.querySelector("#btnHudRoundOrb");b&&(b.classList.toggle("hidden",!e.hudRolledUp||e.photoModeActive||i),b.setAttribute("aria-pressed",String(e.hudRolledUp)),b.dataset.rolled=String(e.hudRolledUp));const S=e.root.querySelector("#lblHudRoundOrbTag");S&&(S.textContent="Hiện HUD");const D=e.root.querySelector("#svgRoundOrbChevron");D&&D.setAttribute("d",e.hudRolledUp?"M16 19.8 L20 23.8 L24 19.8":"M16 23.2 L20 19.2 L24 23.2"),i&&(Tt(e),Ye(e),e.root.querySelector("#bottomDockWrap")?.classList.remove("ts-dock-open"),e.root.querySelector("#buildDrawer")?.classList.add("hidden"),e.root.querySelector("#buildDrawerSwipeBar")?.classList.add("hidden"),e.root.querySelector("#decorCollectionFilterBar")?.classList.add("hidden"),e.root.querySelector("#secondaryMapToolsBar")?.classList.add("hidden"))}function Tt(e){const t=e.manageMenuOpen||e.weatherPopoverOpen;e.manageMenuOpen=!1,e.weatherPopoverOpen=!1;const i=e.root.querySelector("#managePopoverMenu"),s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu"),a=e.root.querySelector("#lblClock");i?.classList.add("hidden"),s?.classList.add("hidden"),n&&(n.setAttribute("aria-expanded","false"),n.setAttribute("data-active","false")),a&&a.setAttribute("aria-expanded","false"),t&&e.renderTutorialCoach()}function Ye(e){e.buildSheetOpen=!1,e.activeCategory=null,e.christmasTabActive=!1,e.mapToolsExpanded=!1}function Ni(e){return e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen}function Oi(e){Ye(e),e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.activeSeedCropId=null,e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.activePastureAnimalId=null}let je=null;function Vi(){const e=typeof getComputedStyle=="function"&&typeof document<"u"?getComputedStyle(document.documentElement):null,t=g=>{if(!e)return 0;const o=e.getPropertyValue(g).trim();if(!o||o.includes("env(")||o.includes("var(")||o.includes("calc(")||o.includes("max("))return 0;const r=Number.parseFloat(o);return Number.isFinite(r)?r:0};let i=t("--host-inset-top"),s=t("--host-inset-right"),n=Math.max(t("--host-inset-bottom"),t("--hpvn-safe-bottom"),t("--hpvn-dock")),a=t("--host-inset-left");if(typeof document<"u"&&document.body&&typeof getComputedStyle=="function"){(!je||!je.isConnected)&&(je=document.createElement("div"),je.setAttribute("aria-hidden","true"),je.style.cssText=["position:fixed","inset:0","width:0","height:0","visibility:hidden","pointer-events:none","box-sizing:content-box","padding-top:max(0px, var(--host-inset-top, 0px))","padding-right:max(0px, var(--host-inset-right, 0px))","padding-bottom:max(0px, var(--host-inset-bottom, 0px), var(--hpvn-safe-bottom, 0px), var(--hpvn-dock, 0px))","padding-left:max(0px, var(--host-inset-left, 0px))"].join(";"),document.body.appendChild(je));const g=getComputedStyle(je),o=Number.parseFloat(g.paddingTop),r=Number.parseFloat(g.paddingRight),c=Number.parseFloat(g.paddingBottom),b=Number.parseFloat(g.paddingLeft);Number.isFinite(o)&&(i=Math.max(i,o)),Number.isFinite(r)&&(s=Math.max(s,r)),Number.isFinite(c)&&(n=Math.max(n,c)),Number.isFinite(b)&&(a=Math.max(a,b))}return{top:Math.max(8,i),right:Math.max(8,s),bottom:Math.max(8,n),left:Math.max(8,a)}}function ya(e,t,i,s){if(!t&&!s||!i)return;const n=s??t?.getBoundingClientRect(),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!(n&&(n.width>0||n.height>0||n.right>0||n.bottom>0))?n:a?.getBoundingClientRect()??n,r=Vi(),c=r.top,b=r.right,S=r.left,D=r.bottom,l=Math.min(window.innerWidth-S-b,Math.max(248,i.offsetWidth||336)),y=Math.min(i.offsetHeight||420,window.innerHeight-c-D),L=o.left<window.innerWidth*.5?o.left:o.right-l,H=Math.max(S,Math.min(L,window.innerWidth-l-b)),w=Math.max(c,Math.min(o.bottom+8,window.innerHeight-D-y));i.style.left=`${Math.round(H)}px`,i.style.top=`${Math.round(w)}px`}function Jo(e,t){if(e.sim.isVisitingNeighbor){Tt(e),e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Menu Khu Vườn nhé!","🦉");return}const i=typeof t=="boolean"?t:!e.manageMenuOpen;if(Tt(e),!i)return;(Ni(e)||e.inspectSelection)&&(Oi(e),e.inspectSelection=null,e.refreshAll()),e.manageMenuOpen=!0;const s=e.root.querySelector("#managePopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu");s&&n&&($s(e),s.classList.remove("hidden"),n.setAttribute("aria-expanded","true"),n.setAttribute("data-active","true"),ya(e,n,s)),e.renderTutorialCoach()}function el(e,t){const i=typeof t=="boolean"?t:!e.weatherPopoverOpen,s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#lblClock"),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!n?.closest("#managePopoverMenu")&&a?a:n??a,r=o?o.getBoundingClientRect():null;Tt(e),i&&(e.weatherPopoverOpen=!0,s&&o&&(va(e),s.classList.remove("hidden"),n?.setAttribute("aria-expanded","true"),ya(e,o,s,r)),e.renderTutorialCoach())}function va(e){const t=e.root.querySelector("#weatherPopoverMenu");if(!t)return;const i=Date.now(),s=e.sim.getCurrentWeather(i),n=e.sim.getWeatherForecast(4,i),a=e.sim.state.settings.weatherOverride==="auto";t.innerHTML=`
      <div class="hud-popover-title">
        <span>🌦️ Thời Tiết</span>
        <span class="weather-slot-meta">${a?"Tự động":"Khóa"}</span>
      </div>
      <div class="weather-current-banner">
        <div class="weather-current-head">${s.icon} ${p(s.labelVi)}</div>
        <div class="weather-current-buff">✨ ${p(s.buffVi)}</div>
      </div>
      
      <div class="weather-forecast-list">
        ${n.map((g,o)=>{const r=o===0?"Nay":`+${ae(Math.max(1,g.startsInSec))}`;return`
              <div class="weather-slot-row ${o===0?"is-now":""}">
                <span>${g.icon} ${p(g.labelVi)}</span>
                <span class="weather-slot-meta">${p(r)}</span>
              </div>
            `}).join("")}
      </div>
    `}function Ks(e,t,i=!0){const s=t.toLocaleString("vi-VN");e.textContent=window.matchMedia("(max-width: 599px)").matches?Pa(t):s,i&&(e.title=`${s} Sickle`,e.closest("button")?.setAttribute("aria-label",`${s} Sickle — Mở Sổ Cái & Quầy Gringotts`))}function Fi(e,t){const i=e.root.querySelector("#lblSickle");if(!i)return;if(e.sim.state.sandboxMode){e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0),i.textContent="∞",e.displayedSickle=t;return}const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(e.displayedSickle<0||s||Math.abs(t-e.displayedSickle)<=1){e.displayedSickle=t,Ks(i,Math.round(t));return}e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0);const n=e.displayedSickle,a=performance.now(),g=420,o=r=>{const c=Math.min(1,(r-a)/g),b=1-Math.pow(1-c,3),S=Math.round(n+(t-n)*b);e.displayedSickle=S,Ks(i,S,c>=1),c<1?e.galleonRollRaf=requestAnimationFrame(o):(e.displayedSickle=t,e.galleonRollRaf=0)};e.galleonRollRaf=requestAnimationFrame(o)}function tl(e,t,i,s,n){const a=e.root.querySelector(`[data-fly-target="${t}"]`),g=e.root.querySelector("#flyRewardLayer");if(!a||!g)return;const o=()=>{a.classList.remove("hud-chip-pulse"),a.offsetWidth,a.classList.add("hud-chip-pulse")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||e.photoModeActive){o(),e.sim.audio.playFlyTick(0);return}const r=a.getBoundingClientRect();if(r.width<=0&&r.height<=0)return;const c=r.left+r.width*.5,b=r.top+r.height*.5,S=typeof s=="number"&&Number.isFinite(s)?Math.max(24,Math.min(window.innerWidth-24,s)):window.innerWidth*.5,D=typeof n=="number"&&Number.isFinite(n)?Math.max(24,Math.min(window.innerHeight-24,n)):window.innerHeight*.54,l={galleons:"🪙",stars:"🌟",sand:"⏳",xp:"✨"},y=t==="stars"||t==="sand"?Math.min(5,Math.max(1,Math.round(i))):Math.min(7,Math.max(2,Math.ceil(Math.log2(Math.max(2,i)))));for(let L=0;L<y;L++){const H=document.createElement("div");H.className="fly-reward-token",H.dataset.kind=t,H.textContent=l[t],g.appendChild(H);const w=L/Math.max(1,y)*Math.PI*2+(Math.random()-.5)*.5,f=14+L%3*9,T=S+Math.cos(w)*f,E=D+Math.sin(w)*f*.7,u=(T+c)*.5+(L%2===0?-42:42),k=Math.min(E,b)-(48+L%3*18),O=560+L*48,A=L*52,d=H.animate([{transform:`translate3d(${T}px, ${E}px, 0) scale(0.55)`,opacity:.25,offset:0},{transform:`translate3d(${T}px, ${E-12}px, 0) scale(1.14)`,opacity:1,offset:.18},{transform:`translate3d(${u}px, ${k}px, 0) scale(1.04)`,opacity:1,offset:.58},{transform:`translate3d(${c}px, ${b}px, 0) scale(0.68)`,opacity:.92,offset:1}],{duration:O,delay:A,easing:"cubic-bezier(0.22, 0.88, 0.36, 1)",fill:"forwards"});d.onfinish=()=>{H.remove(),o(),e.sim.audio.playFlyTick(L)}}}function os(e,t=""){const i=e.trim();return i.replace(/^(?:[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]|\s)+/u,"")||i}const Gi=1200,Ve=[];let Qs=0,Kt=0,_t=null;function Ne(e,t,i="🦉"){const s=os(t,i);if(s){if(_t?.isConnected&&_t.dataset.msg===s)return ha(_t);s!==Ve[Ve.length-1]&&(Ve.length>=3&&Ve.shift(),Ve.push(s),ls(e))}}let Xs=0;function ha(e,t){window.clearTimeout(Xs),Xs=window.setTimeout(()=>{const i=t??e.parentElement;e.remove();const s=i;if(s&&!s.childElementCount&&typeof s.hidePopover=="function")try{s.matches(":popover-open")&&s.hidePopover()}catch{}},3500)}function zi(e){const t=e.root.querySelector("#toastStack")??(typeof document<"u"?document.getElementById("toastStack"):null);if(!t)return null;const i=Array.from(e.root.querySelectorAll("dialog[open]")),s=i.length>0?i[i.length-1]:null;return s?t.parentElement!==s&&(s.appendChild(t),s.addEventListener("close",()=>{const n=Array.from(e.root.querySelectorAll("dialog[open]")),a=n.length>0?n[n.length-1]:e.root;t.parentElement!==a&&a.appendChild(t)},{once:!0})):t.parentElement!==e.root&&e.root.appendChild(t),t}function ls(e){if(Kt)return;const t=zi(e);if(!t){Ve.length=0;return}const i=t.childElementCount?Qs+Gi-Date.now():0;if(i>0){Kt=window.setTimeout(()=>{Kt=0,ls(e)},i);return}const s=Ve.shift();if(!s)return;const n=document.createElement("div");n.className="parchment-dark owl-toast",n.dataset.msg=s,n.appendChild(document.createElement("span")).textContent=s,t.replaceChildren(n);const a=t;if(typeof a.showPopover=="function")try{t.hasAttribute("popover")||t.setAttribute("popover","manual"),t.matches(":popover-open")&&a.hidePopover?.(),a.showPopover()}catch{}_t=n,Qs=Date.now(),ha(n,t),Ve.length&&ls(e)}function sl(e,t){const i=Math.max(1,Math.round(t.awaySeconds/60)),s=e.root.querySelector("#offlineDialogContent");s.innerHTML=`
      <dl class="hs-rows">
        <div><dt>Vắng mặt</dt><dd>${i.toLocaleString("vi-VN")} phút</dd></div>
        <div><dt>Sickle</dt><dd>+${t.galleonsEarned.toLocaleString("vi-VN")} Sickle</dd></div>
        <div><dt>XP</dt><dd>+${t.xpEarned.toLocaleString("vi-VN")}</dd></div>
        <div><dt>Công trình xong</dt><dd>${t.buildingsFinished}</dd></div>
      </dl>
      <form method="dialog" class="hs-dlg-actions"><button type="submit" class="brass-btn gold-cta">Nhận</button></form>
    `,e.root.querySelector("#offlineDialog").showModal()}function fa(e){const t=e.root.querySelector("#floatingModeBanner"),i=e.root.querySelector("#floatingBannerText"),s=e.root.querySelector("#btnFloatingAutoPlace"),n=e.root.querySelector("#btnFloatingSecondary"),a=e.root.querySelector("#btnFloatingSwap"),g=e.root.querySelector("#btnFloatingExit");if(e.root.classList.toggle("is-pincer-mode",e.pincerActive&&!e.photoModeActive),!(!t||!i||!n||!a||!g)){if(s?.classList.add("hidden"),a.classList.add("hidden"),g.classList.add("gold-cta"),e.photoModeActive){t.classList.add("hidden");return}if(e.rideCamUid){const o=e.sim.state.buildings.find(c=>c.uid===e.rideCamUid),r=o?Y(o.itemId):void 0;if(!o||!r)e.rideCamUid=null;else{t.classList.remove("hidden"),i.textContent=`🎥 ${r.name}${e.rideCamSpeedText?` • ${e.rideCamSpeedText}`:""}`,n.textContent="🧭 90°",n.classList.remove("hidden"),g.textContent="✕";return}}if(e.pincerActive){t.classList.remove("hidden"),i.textContent=e.pincerPicked?`🤏 Đang gắp ${e.pincerPicked.label} — Chạm ô để thả`:"🤏 Điều phối nhân sự — Chạm ô để thả • Esc hủy",n.classList.add("hidden"),g.textContent="✕";return}if(e.quickStashBrushActive){t.classList.remove("hidden"),i.textContent="📦 Cất 1 chạm — Chạm công trình/trang trí để cất vào Kho (0 Sickle)",n.classList.add("hidden"),g.textContent="✕";return}if(e.moveModeActive){if(t.classList.remove("hidden"),e.movingBuildingUid){const o=e.sim.state.buildings.find(c=>c.uid===e.movingBuildingUid),r=o?Y(o.itemId):void 0;i.textContent=`✋ ${r?.name??"Dời chỗ"}`,n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden"),g.textContent="✕"}else i.textContent="✋ Chọn công trình để dời",n.classList.add("hidden"),g.textContent="✕";return}if(e.bulldozerActive){t.classList.remove("hidden"),i.textContent="🧹 Phá dỡ",n.classList.add("hidden"),g.textContent="✕";return}if(e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory){const o=e.selectedCatalogItem,r=o.category!=="path"&&o.category!=="terrain"&&!o.isFarmlandPlot&&!o.connectableGroup&&!o.isZooFence,c=o.category!=="path"&&o.category!=="terrain"&&!o.isCoasterTrackPiece&&!o.isZooFence&&!o.elevationDelta,b=e.sim.getEffectiveItemStarCost(o),S=b>0?`🌟 ${b}`:o.cost===0?"0 Sickle":`${o.cost.toLocaleString("vi-VN")} Sickle`;t.classList.remove("hidden"),i.textContent=`🏗️ ${o.name} • ${S}`,c&&s&&(s.textContent="⚡ Đặt Ngay",s.classList.remove("hidden"),g.classList.remove("gold-cta")),r?(n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden")):n.classList.add("hidden"),a.textContent="📦 Đổi",a.classList.remove("hidden"),g.textContent="✕";return}if(e.activeSeedCropId&&!e.seedTrayOpen){const o=ye[e.activeSeedCropId],r=e.sim.getSeedCount(e.activeSeedCropId);t.classList.remove("hidden"),i.textContent=`🌱 ${o.emoji} ${o.name} (${r})`,n.textContent="🌱 Đổi",n.classList.remove("hidden"),g.textContent="✕";return}if(e.activePastureAnimalId&&!e.pastureTrayOpen){const o=Re[e.activePastureAnimalId];t.classList.remove("hidden"),i.textContent=`🐾 ${o.emoji} ${o.name} (${o.cost.toLocaleString("vi-VN")} Sickle)`,n.textContent="🐾 Đổi",n.classList.remove("hidden"),g.textContent="✕";return}if(e.sim.strollModeActive&&!e.sim.isVisitingNeighbor){t.classList.remove("hidden"),i.textContent="🧙 Đi dạo · Chạm đường hoặc WASD",n.textContent="🪄 Chăm quanh",n.classList.remove("hidden"),a.textContent="✨ Đổi áo",a.classList.remove("hidden"),g.textContent="✕";return}if(e.sim.state.settings.cutawayMode){t.classList.remove("hidden"),i.textContent="👁️ Nhìn xuyên",n.classList.add("hidden"),g.textContent="✕";return}t.classList.add("hidden")}}function Sa(e){const t=e.root.querySelector("#touchConfirmBar"),i=e.root.querySelector("#lblTouchConfirm"),s=e.root.querySelector("#btnTouchRotate"),n=e.root.querySelector("#btnTouchStash");if(!t||!i)return;if(e.photoModeActive||!e.pendingTouchTile){t.classList.add("hidden");return}const a=e.selectedCatalogItem??(e.moveModeActive&&e.movingBuildingUid?Y(e.sim.state.buildings.find(r=>r.uid===e.movingBuildingUid)?.itemId??"")??null:null),g=!!(a&&a.category!=="path"&&a.category!=="terrain"&&!a.isFarmlandPlot&&!a.connectableGroup&&!a.isZooFence),o=!!(e.moveModeActive&&e.movingBuildingUid&&e.sim.canStashBuilding(e.movingBuildingUid));s?.classList.toggle("hidden",!g),n?.classList.toggle("hidden",!o),t.classList.remove("hidden"),i.textContent=`📍 ${e.pendingTouchTile.label}`}function Ui(e){const t=e.root.querySelector("#yuleEventBanner"),i=e.root.querySelector("#yuleEventBannerTitle"),s=e.root.querySelector("#yuleEventBannerTask"),n=e.root.querySelector("#yuleEventBannerProgress");if(!t||!i||!s||!n)return;const a=e.sim.getYuleEventStatus();if(e.photoModeActive||e.sim.isVisitingNeighbor||!a.active||!a.dayDef){t.classList.add("hidden");return}const g=a.dayDef.main,o=e.sim.getYuleTaskProgress(g.id),r=e.sim.getYuleTaskTarget(g.id),c=a.claimedMainDays.includes(a.day);i.textContent=`🎄 Yule • Ngày ${a.day}/36`,s.textContent=c?"Đã nhận phần thưởng":g.titleVi,n.textContent=c?"✓":`${Math.min(o,r)}/${r}`,t.classList.remove("hidden")}function ji(e){const t=e.sim.getYuleEventStatus();if(!t.active||!t.dayDef||e.photoModeActive||e.sim.isVisitingNeighbor){e.yuleReadySig="";return}const s=[t.dayDef.main,...t.dayDef.side].filter(a=>!(a===t.dayDef.main?t.claimedMainDays.includes(t.day):t.claimedSideTaskIds.includes(a.id))&&e.sim.getYuleTaskProgress(a.id)>=a.amount);if(s.length===0){e.yuleReadySig="";return}const n=s.map(a=>a.id).join("|");e.yuleReadySig!==n&&(e.yuleReadySig=n,e.showToast(`🎄 Yule: ${s.length} nhiệm vụ sẵn sàng — mở bảng Nhiệm Vụ để nhận!`,"🎄"))}function ht(e){const t=e.sim.isVisitingNeighbor;t&&(oe(e),e.inspectSelection=null,e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null),Ki(e),Ui(e),ji(e),Qi(e),rs(e),e.renderSeedTray(),e.renderPastureTray(),e.renderVisitorDockBar(),e.root.querySelector("#bottomDockWrap")?.classList.toggle("hidden",e.photoModeActive||t),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||t);const i=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,s=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||t||i||s),e.root.querySelector("#btnOpenSeedSilo")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenPastureTray")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenHarvestFeast")?.classList.toggle("hidden",t),e.refreshHarvestFeastBadges(),$s(e),e.root.querySelector("#harvestFeastDialog")?.open&&e.renderHarvestFeastDialog(),document.activeElement?.id!=="inpBuildingPrice"&&e.renderInspector(),fa(e),Sa(e),Vt(e),e.renderTutorialCoach()}function Wi(e){const t=new Date,i=String(t.getHours()).padStart(2,"0"),s=String(t.getMinutes()).padStart(2,"0");e.sim.getRealTimePeriod(t);const n=e.sim.getCurrentWeather(t.getTime()),a=e.root.querySelector("#lblClock");if(a){const l=`${i}:${s}|${e.sim.simSpeed}|${n.labelVi}`;if(a.dataset.clockSig!==l){a.dataset.clockSig=l;const y=e.sim.simSpeed===2?' <span class="speed-mini-tag">2×</span>':"";a.innerHTML=`<span>${i}:${s}</span>${y}`,a.setAttribute("aria-label",`${i}:${s} · ${n.labelVi}`),a.title=n.labelVi}}e.weatherPopoverOpen&&va(e);const g=e.sim.getActiveFestival(t),o=typeof e.sim.isWinterMainMapActive=="function"&&e.sim.isWinterMainMapActive();if(typeof document<"u"){const l=e.sim.isYuleVisualThemeActive(t)||o?"true":"false";document.documentElement.dataset.yuleTheme!==l&&(document.documentElement.dataset.yuleTheme=l)}const r=e.root.querySelector("#lblFestival");r&&(g==="lunar_tet"?(r.classList.remove("hidden"),r.textContent="🏮 Tết Việt +15% 🪙"):g==="mid_autumn"?(r.classList.remove("hidden"),r.textContent="🥮 Trung Thu +Hoa"):g==="halloween"?(r.classList.remove("hidden"),r.textContent="🎃 +35% XP"):g==="christmas"?(r.classList.remove("hidden"),r.textContent="🎄 Giáng Sinh +25% 🪙"):g==="quidditch_cup"&&!o?(r.classList.remove("hidden"),r.textContent="🏆 Quidditch +Cúp"):o?(r.classList.remove("hidden"),r.textContent="🎄 Đồi Tuyết Giáng Sinh"):r.classList.add("hidden")),e.sim.tickMatch3Hearts(Date.now());const c=e.sim.state,b=e.root.querySelector("#lblPuzzleHearts");if(b&&c.match3)if(c.sandboxMode)b.textContent="∞";else if(c.match3.hearts>=Dt)b.textContent=`${c.match3.hearts}/${Dt}`;else{const l=Math.max(0,Math.ceil((c.match3.nextHeartAt-Date.now())/1e3)),y=Math.floor(l/60),L=String(l%60).padStart(2,"0");b.textContent=`${c.match3.hearts} (${y}:${L})`}const S=e.root.querySelector("#btnHudActiveBuilds"),D=e.root.querySelector("#lblActiveBuilds");if(S&&D){const l=e.sim.getActiveConstructions(Date.now());if(l.length===0)S.classList.add("hidden");else{S.classList.remove("hidden");const y=Math.max(1,Math.ceil((l[0].constructEndsAt-Date.now())/1e3));D.textContent=String(l.length),S.title=`Đang xây (${ae(y)})`}}}function Ki(e){const t=e.sim.state,i=e.sim.getRequiredLevelTrial(),s=fi(t.level),n=typeof t.farmChestXp=="number"&&Number.isFinite(t.farmChestXp)?Math.max(0,Math.min(s,Math.floor(t.farmChestXp))):Math.max(0,Math.floor(t.xp))%s,a=Math.max(6,Math.min(100,n/s*100)),g=e.root.querySelector("#lblLevelNum");g.textContent=t.level>=1e4?`${Math.floor(t.level/1e3)}k`:String(t.level),g.dataset.compact=t.level>=1e3?"1":"0",e.root.querySelector("#lblTitle").textContent=(e.sim.isHeadmasterPreview?"🔮 [Xem Thử] ":"")+vs(t.level),e.root.querySelector("#barXpFill").style.width=`${a}%`,e.root.querySelector("#xpBarShell")?.classList.remove("trial-waiting");const r=e.root.querySelector("#lblParkRibbonName");if(r){const W=e.sim.getActiveVisitingNeighbor();r.textContent=W?`🚂 Thăm: ${W.avatarEmoji} ${W.parkName}`:t.parkName||"Trang Trại Hang Sóc"}e.refreshNeighborBadges();const c=e.sim.getWinsProgressForCurrentLevel(),b=e.sim.getTotalTowerClearedStages(),S=t.level>=Ee?100:Math.min(100,Math.max(8,Math.round(c.current/Math.max(1,c.required)*100))),D=e.root.querySelector("#btnOpenRoadmap");D&&(D.style.setProperty("--hg-lvl-pct",String(S)),D.title=t.level>=Ee?`👑 Cấp Tối Đa ${Ee.toLocaleString("vi-VN")} • Rương XP: ${n.toLocaleString("vi-VN")}/${s.toLocaleString("vi-VN")} • Tháp 6 Môn: ${b.cleared.toLocaleString("vi-VN")}/${b.total.toLocaleString("vi-VN")} Màn`:`Cấp ${t.level.toLocaleString("vi-VN")} → ${(t.level+1).toLocaleString("vi-VN")}: Tiến độ ${c.current}/${c.required} • Rương XP: ${n.toLocaleString("vi-VN")}/${s.toLocaleString("vi-VN")}`);const l=e.root.querySelector("#barLevelTopFill");l&&(l.style.width=`${S}%`,l.parentElement&&(l.parentElement.title=t.level>=Ee?`👑 Đã đạt Cấp Tối Đa ${Ee.toLocaleString("vi-VN")} • Tháp 6 Môn: ${b.cleared.toLocaleString("vi-VN")}/${b.total.toLocaleString("vi-VN")} Màn`:`Cấp Điền Trang ${t.level.toLocaleString("vi-VN")} → ${(t.level+1).toLocaleString("vi-VN")}: Tiến độ ${c.current}/${c.required} • Tháp 6 Môn: ${b.cleared.toLocaleString("vi-VN")}/${b.total.toLocaleString("vi-VN")} Màn`));const y=e.root.querySelector("#lblXpFraction");y&&(y.textContent=`🎁 ${n.toLocaleString("vi-VN")}/${s.toLocaleString("vi-VN")}`);const L=e.sim.ensureFarmBarn(),H=e.sim.getBarnTotalUsed(),w=e.root.querySelector("#lblStorageBarn");w&&(w.textContent=`${H}/${L.capacity}`),Fi(e,t.galleons);const f=t.sandboxMode?"∞":String(t.match3?.stars??0),T=e.root.querySelector("#lblPuzzleStars");T&&t.match3&&(T.textContent=f);const E=e.root.querySelector("#lblHudHubStars");E&&(E.textContent=f);const u=e.root.querySelector("#lblHudHubTrial");u&&(t.level>=Ee||t.sandboxMode||e.sim.isHeadmasterPreview||!i?u.textContent=`🌟 ${b.cleared}/${b.total}`:u.textContent=`🔥 ${i.icon} ${c.current}/${c.required}`),e.root.querySelector("#btnHudMinigameHub")?.classList.remove("trial-urgent");const k=e.sim.getDisciplineStageInfo("match3"),O=e.sim.getLastPlayedMinigame(),A=O==="farm"?i?.kind??"match3":O;let d="🍬 Bùa Gặt",h="/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp",m=k.isMaxed?`👑 ${k.maxStage}`:`Màn ${k.currentStage}`;if(A==="caro"){const W=e.sim.getDisciplineStageInfo("caro");d="🧨 Dò Mìn",h="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(A==="sudoku"){const W=e.sim.getDisciplineStageInfo("sudoku");d="🔢 Số Học",h="/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(A==="blocks"){const W=e.sim.getDisciplineStageInfo("blocks");d="🦄 Sinh Vật",h="/game/trang-trai-hang-soc/sprites/beast_niffler.webp",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(A==="chess"){const W=e.sim.getDisciplineStageInfo("chess");d="🎯 Bắn Cá",h="/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(A==="jigsaw"){const W=e.sim.getDisciplineStageInfo("jigsaw");d="🧩 Tranh Ghép",h="/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp",m=W.isMaxed?`👑 ${qe}`:`Màn ${W.currentStage}`}else if(A==="block_blast"){const W=e.sim.getBonusArcadeRecord("block_blast"),J=Math.max(1,Math.min(_e,W.unlockedStage));d="🧱 Khảm Ngọc",h="/game/trang-trai-hang-soc/sprites/res_brick.webp",m=J>=_e?`👑 ${_e}`:`Màn ${J}`}else if(A==="pvz"){const W=e.sim.getBonusArcadeRecord("pvz"),J=Math.max(1,Math.min(_e,W.unlockedStage));d="🌱 Vườn Thủ",h="/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",m=J>=_e?`👑 ${_e}`:`Màn ${J}`}else if(A==="bubble_shooter"){const W=e.sim.getBonusArcadeRecord("bubble_shooter"),J=Math.max(1,Math.min(_e,W.unlockedStage));d="🫧 Bắn Bóng",h="/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp",m=J>=_e?`👑 ${_e}`:`Màn ${J}`}else A==="seedquiz"&&(d="🪄 Thần Chú",h="/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",m="Ôn Tập");const M=e.root.querySelector("#imgCornerPlayIcon");M&&M.getAttribute("src")!==h&&M.setAttribute("src",h);const I=os(d),B=os(m.replace("👑","Màn"));let V=0;if(!t.sandboxMode&&A==="match3"&&t.level<Ee){const W=t.match3?.stars??0,J=new Set(t.buildings.map(ge=>ge.itemId)),re=new Set(t.unlockedZones);for(const ge of Ke){if(re.has(ge.id)||t.level<ge.unlockLevel)continue;const ke=hs(ge)-W;ke>=1&&ke<=25&&(V===0||ke<V)&&(V=ke)}for(const ge of it){if(ge.isThemeParkLegacy||J.has(ge.id)||!e.sim.isCatalogItemUnlocked(ge))continue;const ke=e.sim.getEffectiveItemStarCost(ge),ee=ke-W;ke>0&&ee>=1&&ee<=25&&(V===0||ee<V)&&(V=ee)}}const z=t.level>=Ee?`Cấp ${Ee.toLocaleString("vi-VN")}`:V>0?`Cần +${V} Sao`:`${c.current}/${c.required} màn`,v=t.level>=Ee?`Cấp ${Ee.toLocaleString("vi-VN")}`:V>0?`Cần thêm ${V} Sao · Lên cấp ${(t.level+1).toLocaleString("vi-VN")}: ${c.current}/${c.required} màn`:`Lên cấp ${(t.level+1).toLocaleString("vi-VN")}: ${c.current}/${c.required} màn`,_=e.root.querySelector("#badgeCornerPlayBonus");_&&(_.textContent=I,_.classList.remove("hidden"));const C=e.root.querySelector("#lblCornerPlayStage");C&&(C.textContent=B);const q=e.root.querySelector("#lblCornerPlaySub");q&&(q.textContent=z);const $=e.root.querySelector("#btnCornerPlayPuzzle");if($){const W=`Chơi tiếp ${I} — ${B} · ${v}`;$.title=W,$.setAttribute("aria-label",W)}e.root.querySelectorAll("[data-switch-minigame]").forEach(W=>{const J=W.dataset.switchMinigame===A;W.dataset.active=String(J),J?W.setAttribute("aria-current","true"):W.removeAttribute("aria-current")});const F=e.root.querySelector("#badgeBuildReadyCount");if(F){const W=new Set(t.buildings.map(ge=>ge.itemId)),J=t.sandboxMode?999:t.match3?.stars??0,re=it.filter(ge=>{if(ge.isThemeParkLegacy)return!1;const ke=e.sim.getEffectiveItemStarCost(ge);return ke<=0||!e.sim.isCatalogItemUnlocked(ge)?!1:!W.has(ge.id)&&J>=ke}).length;re>0&&!e.sim.isHeadmasterPreview?(F.textContent=String(re),F.classList.remove("hidden")):F.classList.add("hidden"),F.closest("button")?.setAttribute("aria-label",re>0&&!e.sim.isHeadmasterPreview?`Xây Dựng · ${re} bản vẽ đủ sao`:"Xây Dựng")}const N=e.root.querySelector("#lblMatch3Lv");N&&t.match3&&(N.textContent=k.isMaxed?`👑${k.maxStage}`:`${k.currentStage}/${k.maxStage}`);const G=e.root.querySelector("#lblArcadeTowerLv");if(G){const W=Math.max(0,b.cleared-k.clearedStages),J=qe*5;G.textContent=W>=J?`👑${J}`:`${W}/${J}`}e.root.querySelector("#lblSand").textContent=t.sandboxMode?"∞":String(t.timeSand),e.root.querySelector("#lblWonder").textContent=e.sim.getParkWonderScore().toFixed(1);const U=e.sim.getActiveStoryQuest(),x=e.sim.getReadyOwlOrdersCount(),R=e.sim.getGardenQuestSummary(),P=(U?.completed?1:0)+R.readyCount+t.owlQuests.filter(W=>W.completed&&!W.claimed).length+t.dailyQuests.filter(W=>W.completed&&!W.claimed).length,j=x+P,K=j>0?j:L.owlOrders.length,Q=e.root.querySelector("#badgeQuestCount");K>0?(Q.textContent=String(K),Q.classList.toggle("is-ready-green",x>0),Q.classList.remove("hidden")):Q.classList.add("hidden"),Q.closest("button")?.setAttribute("aria-label",j>0?`Đơn Hàng Cú & Nhiệm Vụ · ${j} xong`:K>0?`Đơn Hàng Cú & Nhiệm Vụ · ${K} đơn`:"Đơn Hàng Cú & Nhiệm Vụ");const ne=e.sim.ensureMarketFairState().deals.filter(W=>!W.claimed&&(t.sandboxMode||e.sim.getFarmItemCount(W.inputItemId)>=W.inputQty)).length,ie=t.supply.cargoCrates.filter(W=>e.sim.getCargoCrateStockInfo(W).canFulfill).length+ne,de=e.root.querySelector("#badgeWorkshopCount");de&&(ie>0?(de.textContent=String(ie),de.classList.remove("hidden")):de.classList.add("hidden"));const ve=e.sim.getClaimableRetentionCount().total,Se=e.root.querySelector("#badgeCardCount");Se&&(ve>0?(Se.textContent=String(ve),Se.classList.remove("hidden")):Se.classList.add("hidden")),e.refreshSuitcaseBadge();const he=oa(t,e.sim.isHeadmasterPreview).eventsAndSocial,me=e.root.querySelector("#badgeSuitcaseCount"),Ae=he&&me&&!me.classList.contains("hidden")?Math.max(0,Number.parseInt(me.textContent||"0",10)||0):0,xe=he?e.sim.getClaimableHarvestFeastCount():0,ze=_n(e.sim),Ce=In(e.sim),Ze=Dn(Rn(e.sim)),Je=(W,J)=>{const re=e.root.querySelector(W);re&&(J>0?(re.textContent=String(J),re.classList.remove("hidden")):re.classList.add("hidden"))};Je("#badgeProphetCount",ze),Je("#badgeExpressCount",Ce),Je("#badgeDobbyCount",Ze);const pe=e.root.querySelector("#badgeManageMenuDot");if(pe){const J=(he?ie:0)+ve+xe+Ae+ze+Ce+(Ze>0?1:0);J>0?(pe.textContent=String(J),pe.classList.remove("hidden")):pe.classList.add("hidden")}$s(e);const $e=e.root.querySelector("#btnCycleHeatmap");if($e){const W=vt.find(re=>re.mode===e.sim.heatmapMode)??vt[0],J=e.sim.heatmapMode!=="none";$e.textContent=W.label,$e.dataset.active=String(J),$e.setAttribute("aria-pressed",String(J))}Wi(e)}function $s(e){const t=e.sim.state,i=oa(t,e.sim.isHeadmasterPreview),s=(t.match3?.hearts??Dt)>=Dt&&!t.sandboxMode;e.sim.getActiveConstructions(Date.now()).length>0,e.root.querySelector("#btnHudHeartChip")?.classList.toggle("hidden",s),e.root.querySelector("#btnOpenPuzzleArcade")?.classList.remove("hidden"),e.root.querySelector("#btnOpenSuitcase")?.classList.remove("hidden");const n=e.root.querySelector("#hgMenuNextUnlock"),a=e.root.querySelector("#hgMenuNextUnlockText");if(n)if(i.nextUnlock){const o=`✨ Cấp ${i.nextUnlock.unlockLevel} mở khóa: ${i.nextUnlock.titleVi}`;a?a.textContent=o:n.textContent=o,n.classList.remove("hidden")}else n.classList.add("hidden");if(e.root.querySelectorAll("[data-unlock-feature]")?.forEach(o=>{const r=o.dataset.unlockFeature;if(!r)return;const b=!ln(t,r,e.sim.isHeadmasterPreview),D=`Cấp ${o.dataset.unlockLevel||String(rn(r).unlockLevel)}`;o.classList.toggle("is-tier-preview",b),b?(o.dataset.unlockBadge=D,o.style&&(o.style.opacity="0.82")):(delete o.dataset.unlockBadge,o.style&&(o.style.opacity=""));const l=o.querySelector(".hg-tier-lock-pill");l&&(l.textContent=D,l.classList.toggle("hidden",!b))}),i.eventsAndSocial||(e.root.querySelector("#badgeFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeSuitcaseCount")?.classList.add("hidden")),e.sim.isHeadmasterPreview&&e.minimapCollapsed){e.minimapCollapsed=!1,e.minimapHudVisible=!0,e.minimapCanvas?.classList.remove("hidden");const o=e.root.querySelector("#btnToggleMinimap");o&&(o.textContent="–",o.setAttribute("aria-expanded","true"))}}function Qi(e){if(e.root.querySelector("#questTrackerPanel")?.classList.contains("hidden"))return;const i=e.root.querySelector("#questTrackerBody");if(!i)return;const s=e.sim.state,n=e.sim.getRequiredLevelTrial();e.sim.isCurrentLevelTrialPassed(),e.sim.isWaitingOnLevelTrial();const a=e.sim.getActiveStoryQuest(),g=e.sim.getGardenQuestSummary(),o=[...g.quests].sort((c,b)=>Number(b.completed&&!b.claimed)-Number(c.completed&&!c.claimed)).slice(0,2);let r="";if(n&&!s.sandboxMode&&!e.sim.isHeadmasterPreview){const c=e.sim.getWinsProgressForCurrentLevel(),b=e.sim.getDisciplineStageInfo(n.kind);r+=`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;font-weight:700;">
            <span>🔥 ${n.icon} ${p(n.shortVi)} (${b.currentStage}/${b.maxStage}) • ${c.current}/${c.required}</span>
            <button type="button" data-open-trial="${n.kind}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">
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
        `}i.innerHTML=r,i.querySelectorAll("[data-claim]").forEach(c=>{c.addEventListener("click",()=>{e.sim.claimQuest(c.dataset.claim)})}),i.querySelectorAll("[data-open-trial]").forEach(c=>{c.addEventListener("click",()=>{e.openTrialMinigame(c.dataset.openTrial)})}),i.querySelectorAll("[data-star-story]").forEach(c=>{c.addEventListener("click",()=>{const b=e.sim.completeStoryStepWithStar();e.handleStoryStepResult(b,!1)})})}function rs(e){const t=(v,_)=>{v&&(v.setAttribute("data-active",String(_)),v.setAttribute("aria-pressed",String(_)))},i=e.activeCategory==="decor"&&!!e.christmasTabActive;e.root.querySelectorAll("[data-cat]").forEach(v=>{const _=v.dataset.cat,C=_===e.activeCategory&&!(_==="decor"&&i);t(v,C)}),e.root.querySelectorAll("[data-decor-event]").forEach(v=>{t(v,i)}),t(e.root.querySelector("#btnMoveTool"),e.moveModeActive),t(e.root.querySelector("#btnBulldoze"),e.bulldozerActive);const s=e.root.querySelector("#btnRotate");if(s){const v=(e.rotation??0)*90;s.textContent=v>0?`🔄 Xoay ${v}°`:"🔄 Xoay"}const n=e.root.querySelector("#btnMenuRotateCam");if(n){const v=e.cam.viewRot??0;n.textContent=ut[v]}t(e.root.querySelector("#btnMenuCutaway"),!!e.sim.state.settings.cutawayMode),t(e.root.querySelector("#btnMenuGrid"),e.sim.state.settings.showGrid);const a=e.sim.isLayoutEditModeActive();t(e.root.querySelector("#btnToggleLayoutEdit"),a),t(e.root.querySelector("#btnMenuLayoutEdit"),a),t(e.root.querySelector("#btnMenuStrollMode"),e.sim.strollModeActive);const g=e.root.querySelector("#layoutEditBar");if(g){g.classList.toggle("hidden",!a||e.photoModeActive||e.sim.isVisitingNeighbor);const v=g.querySelector("#btnEditQuickStash");if(v){const N=!!e.quickStashBrushActive;v.classList.toggle("gold-cta",N),v.setAttribute("aria-pressed",String(N))}const _=g.querySelector("#btnEditOpenStash");if(_){const N=Object.values(e.sim.state.stashedDecorInventory??{}).reduce((G,U)=>G+(Number(U)||0),0);_.textContent=`🎒 Kho (${N})`}const C=g.querySelector("#btnEditUndo"),q=g.querySelector("#btnEditRedo"),$=!e.sim.isVisitingNeighbor&&(typeof e.sim.canUndoBuild=="function"?e.sim.canUndoBuild():!1),F=!e.sim.isVisitingNeighbor&&(typeof e.sim.canRedoBuild=="function"?e.sim.canRedoBuild():!1);C&&(C.disabled=!$),q&&(q.disabled=!F),g.querySelectorAll("[data-edit-preset]").forEach(N=>{const G=N.dataset.editPreset,U=e.sim.activePresetSlot===G,x=e.sim.state.layoutPresets?.[G],R=!!x;N.classList.toggle("gold-cta",U),N.setAttribute("aria-pressed",String(U));const P=G==="layout_1"?1:G==="layout_2"?2:3;N.textContent=R?`Bản ${P} ✓`:`Bản ${P}`,N.title=x?`${x.label} (${x.placements.length} công trình) — nhấn để áp dụng`:`Bản ${P} (chưa lưu) — nhấn để lưu bố cục hiện tại`})}const o=e.root.querySelector("#btnBuildUndo"),r=e.root.querySelector("#btnBuildRedo"),c=e.sim.isVisitingNeighbor||(typeof e.sim.canUndoBuild=="function"?!e.sim.canUndoBuild():!0),b=e.sim.isVisitingNeighbor||(typeof e.sim.canRedoBuild=="function"?!e.sim.canRedoBuild():!0);o&&o.setAttribute("aria-disabled",String(c)),r&&r.setAttribute("aria-disabled",String(b));const S=e.root.querySelector("#btnAccioAll");S&&(S.disabled=e.sim.isVisitingNeighbor);const D=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,l=e.root.querySelector("#secondaryMapToolsBar");l&&l.classList.toggle("hidden",!D);const y=D||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive;e.root.querySelector("#bottomDockWrap")?.classList.toggle("ts-dock-open",D),Vt(e),t(e.root.querySelector("#btnToggleBuildDock"),y);const H=e.root.querySelector("#buildDrawer"),w=e.root.querySelector("#buildDrawerSwipeBar"),f=e.root.querySelector("#decorCollectionFilterBar"),T=e.root.querySelector("#minimapWrap");if(!e.activeCategory||!Pt.includes(e.activeCategory)){e.activeCategory=null,e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null,H.classList.add("hidden"),w?.classList.add("hidden"),f?.classList.add("hidden"),T.classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible);return}H.classList.remove("hidden"),H.dataset&&(H.dataset.christmasDrawer=String(i)),T.classList.add("hidden");const E=e.recentDecorIds??[],u=new Map(E.map((v,_)=>[v,_])),k=new Map;for(const v of e.sim.state.buildings)k.set(v.itemId,(k.get(v.itemId)??0)+1);let O=0;for(const v of Object.values(e.sim.state.tileOverrides))v?.zooFence&&O++;O>0&&k.set("burrow_stone_rune_fence",O);const A=it.reduce((v,_)=>_.category==="decor"&&!_.isThemeParkLegacy&&Ie(_)?v+at(e.sim,_):v,0),d=it.reduce((v,_)=>_.category==="decor"&&!_.isThemeParkLegacy&&!Ie(_)?v+at(e.sim,_):v,0);if(f)if(e.activeCategory==="decor"&&i){f.classList.remove("hidden");const v=E.filter($=>{const F=Y($);return!!(F&&Ie(F))}).length,_=it.filter($=>$.category==="decor"&&!$.isThemeParkLegacy&&Ie($)).length,C=e.activeChristmasFilter??"all",q=[{id:"all",label:`✨ Tất cả (${_})`},{id:"recent",label:v>0?`Gần đây (${v})`:"Gần đây"},{id:"stashed",label:A>0?`📦 Trong kho (${A})`:"📦 Trong kho"},{id:"vietnam_noel",label:"🏮 Noel Việt Nam"},{id:"yule_trees",label:"🌲 Cây tuyết"},{id:"yule_flowers",label:"🌺 Hoa đông"},{id:"modular",label:"❄️ Hàng rào"},{id:"landmarks",label:"🏰 Địa danh"},{id:"hogwarts_crests",label:"🦁 4 Nhà"},{id:"burrow",label:"Hang Sóc"},{id:"hogwarts",label:"🕯️ Dạ vũ"},{id:"hogsmeade",label:"🍺 Hogsmeade"},{id:"express",label:"🚂 Cú & Tàu"},{id:"creatures",label:"🦌 Sinh vật"},{id:"book_lore",label:"📖 Điển tích"}];f.innerHTML=q.map($=>{const F=C===$.id;return`<button type="button" role="tab" aria-selected="${F}" data-decor-filter="${$.id}" class="decor-filter-chip ${F?"active is-active":""}">${$.label}</button>`}).join(""),f.querySelectorAll("[data-decor-filter]").forEach($=>{$.addEventListener("click",()=>{e.activeChristmasFilter=$.dataset.decorFilter??"all",H.scrollLeft=0,rs(e)})})}else if(e.activeCategory==="decor"){f.classList.remove("hidden");const v=E.filter($=>{const F=Y($);return!!(F&&F.category==="decor"&&F.id!=="farmland_plot"&&!Ie(F))}).length,C=["all","recent","stashed","houses","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)?e.activeDecorFilter:"all",q=[{id:"all",label:"✨ Tất cả"},{id:"recent",label:v>0?`Gần đây (${v})`:"Gần đây"},{id:"stashed",label:d>0?`📦 Trong kho (${d})`:"📦 Trong kho"},{id:"houses",label:"🏠 Nhà cửa"},{id:"nature",label:"🌿 Cây & Hoa"},{id:"fences",label:"🚧 Rào & Cổng"},{id:"lights",label:"🕯️ Đèn & Ghế"},{id:"landmarks",label:"⛲ Tiểu cảnh"}];f.innerHTML=q.map($=>{const F=C===$.id;return`<button type="button" role="tab" aria-selected="${F}" data-decor-filter="${$.id}" class="decor-filter-chip ${F?"active is-active":""}">${$.label}</button>`}).join(""),f.querySelectorAll("[data-decor-filter]").forEach($=>{$.addEventListener("click",()=>{e.activeDecorFilter=$.dataset.decorFilter??"all",H.scrollLeft=0,rs(e)})})}else f.classList.add("hidden");const h=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="recent":e.activeDecorFilter==="recent"),m=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="stashed":e.activeDecorFilter==="stashed"),M=["farmland_plot","farmland_plot_organic_meadow","farmland_plot_rice_paddy","farmland_plot_storybook_fairy","farmland_plot_raised_lantern","farmland_plot_stone","farmland_plot_brick","farmland_plot_herb","farmland_plot_bamboo","farmland_plot_marble","farmland_plot_white_picket","farmland_plot_terracotta","farmland_plot_moss_log","farmland_plot_slate_blue","farmland_plot_brass_gear","farmland_plot_sakura_wood","farmland_plot_wattle","farmland_plot_amethyst","farmland_plot_sandstone","farmland_plot_coral_shell","farmland_plot_copper_patina","farmland_plot_autumn_hay","farmland_plot_crystal_ice","farmland_plot_red_lacquer","farmland_plot_pebble_river","farmland_plot_candy_wafer","farmland_plot_volcanic","farmland_plot_clover_hedge","burrow_animal_pasture","burrow_flower_garden","burrow_chicken_coop","burrow_pumpkin_gnomes","burrow_apple_orchard"],I=it.filter(v=>{if(v.category==="terrain"||v.isThemeParkLegacy)return!1;if(e.activeCategory==="creature")return v.category==="creature"||!!v.isFarmlandPlot||M.includes(v.id);if(e.activeCategory==="shop")return v.category==="shop"||v.id.startsWith("house_");if(v.category!==e.activeCategory)return!1;if(e.activeCategory==="decor"){const _=Ie(v);if(i){if(!_)return!1;const q=e.activeChristmasFilter??"all";return q==="recent"?u.has(v.id):q==="stashed"?at(e.sim,v)>0:q==="all"?!0:v.id==="snowy_pines"?q==="yule_trees"||q==="hogsmeade":v.yuleCollection===q}if(_||v.id==="farmland_plot")return!1;const C=e.activeDecorFilter;return C==="recent"?u.has(v.id):C==="stashed"?at(e.sim,v)>0:C==="houses"||C==="nature"||C==="fences"||C==="lights"||C==="landmarks"?Pi(v)===C:!0}return!0});h?I.sort((v,_)=>(u.get(v.id)??999)-(u.get(_.id)??999)):e.activeCategory==="creature"&&I.sort((v,_)=>{const C=M.indexOf(v.id),q=M.indexOf(_.id);return C!==-1||q!==-1?(C===-1?999:C)-(q===-1?999:q):v.unlockLevel-_.unlockLevel});const B=e.sim.state.sandboxMode,V=e.sim.state.match3?.stars??0,z=e.sim.state.galleons;if(I.length===0&&(h||m)){H.innerHTML=`
        <div class="catalog-empty-hint">
          ${m?"Kho Trang Trí hiện đang trống — bấm vào món trang trí ngoài sân rồi chọn <strong>Cất</strong> để lưu giữ nhé!":"Chưa có vật phẩm vừa đặt gần đây — hãy chọn một món trong <strong>✨ Tất cả</strong> nhé!"}
        </div>
      `,Ys(e,H);return}H.innerHTML=I.map(v=>{const _=at(e.sim,v),C=_===0&&!e.sim.isCatalogItemUnlocked(v),q=e.selectedCatalogItem?.id===v.id,$=v.elevationDelta?v.elevationDelta>0?"⛰️":"⛏️":v.isCoasterTrackPiece?"🛤️":v.isZooFence?"🚧":v.isBench?"🪑":v.category==="path"?"🛣️":v.category==="terrain"?"🌿":"🕯️",F=ua(v),N=F?`<img src="${F}" alt="${p(v.name)}" class="catalog-card-img" />`:`<div style="height:64px;display:flex;align-items:center;justify-content:center;font-size:28px;">${$}</div>`,G=e.sim.getEffectiveItemStarCost(v),x=G>0&&!v.connectableGroup&&v.category!=="decor"&&e.sim.state.buildings.some(Se=>Se.itemId===v.id),R=_===0&&!B&&!C&&G>0&&V<G,P=_===0&&!B&&!C&&G===0&&z<v.cost,j=_===0&&(R&&!x||P),K=Wa(v),Q=K>0?` • ⏱️ ${ce(K)}`:"",Z=G>0?`🌟 ${G}`:`🪙 ${v.cost.toLocaleString("vi-VN")} Sickle`,ne=_>0?`📦 Kho: ${_} • 0 Sickle`:C?`🔒 Cấp ${v.unlockLevel} • ${Z}${Q}`:x?R?`✅ Đã xây • 🌟 ${V}/${G}`:`✅ Đã xây • 🌟 ${G}`:R?`🌟 ${V}/${G}${Q}`:G>0?`🌟 ${G}${Q}`:P?`🪙 ${z.toLocaleString("vi-VN")}/${v.cost.toLocaleString("vi-VN")} Sickle${Q}`:`🪙 ${v.cost.toLocaleString("vi-VN")} Sickle${Q}`,ie=i&&Ie(v),de=k.get(v.id)??0,ve=de>0&&(!x||de>1)?`<span class="catalog-card-placed-badge">Đã đặt ${de}</span>`:"";return`
          <button
            type="button"
            class="catalog-card ${ie?"yule-festive-card":""} ${C?"locked":""} ${j?"short-resource":""}"
            data-item-id="${v.id}"
            data-selected="${q}"
            aria-pressed="${q}"
            ${C||j?'aria-disabled="true"':""}
          >
            ${ve}
            ${ie?'<span class="yule-card-twinkle" aria-hidden="true">❄</span>':""}
            ${N}
            <div class="catalog-card-title">${p(v.name)}</div>
            <div class="catalog-card-sub ${j?"is-short":""}">${ne}</div>
          </button>
        `}).join(""),H.querySelectorAll("[data-item-id]").forEach(v=>{v.addEventListener("click",()=>{const _=Y(v.dataset.itemId);if(!_)return;const C=e.sim.getEffectiveItemStarCost(_),q=e.sim.state.match3?.stars??0,$=at(e.sim,_)>0;if(!$&&!e.sim.isCatalogItemUnlocked(_)){const G=e.sim.getWinsProgressForCurrentLevel();let U=Math.max(1,G.required-G.current);for(let R=e.sim.state.level+1;R<_.unlockLevel;R++)U+=Ka(R);const x=C>0?` hoặc ${C} Sao (${q}/${C})`:"";Ne(e,`Mở ở Cấp ${_.unlockLevel}${x} · cần thêm ${U.toLocaleString("vi-VN")} màn.`,"🔒");return}if(!$&&!e.sim.state.sandboxMode&&C>0&&q<C){const G=!_.connectableGroup&&_.category!=="decor"?e.sim.state.buildings.find(x=>x.itemId===_.id):void 0;if(G){oe(e),e.inspectSelection={kind:"building",uid:G.uid},Te(e.cam,G.gx+_.width*.5,G.gy+_.height*.5),e.onCameraJump?.(),Ye(e),ht(e),Ne(e,`Đã chọn "${_.name}" · bấm "✋ Dời" để đổi vị trí.`,"✋");return}const U=C-q;Ne(e,`Thiếu ${U} Sao (${q}/${C}).`,"🌟");return}if(!$&&!e.sim.state.sandboxMode&&C===0&&e.sim.state.galleons<_.cost){const G=_.cost-e.sim.state.galleons;Ne(e,`🪙 Thiếu ${G.toLocaleString("vi-VN")} Sickle (hiện có ${e.sim.state.galleons.toLocaleString("vi-VN")}/${_.cost.toLocaleString("vi-VN")} Sickle) để dựng "${_.name}"!`,"🪙");return}oe(e),e.selectedCatalogItem=_,e.inspectSelection=null,Ye(e),ht(e),e.onSelectCatalogItem?.(_);const F=ki(_),N=typeof window<"u"&&!!window.matchMedia?.("(pointer: coarse)")?.matches;Ne(e,F?`🏗️ Đã chọn "${_.name}" — Chạm hoặc kéo liên tục trên bản đồ để đặt!`:N?`🏗️ Đã chọn "${_.name}" — Kéo/chạm ô chỉnh vị trí rồi bấm ✓ Đặt (hoặc bấm ⚡ Đặt Ngay)!`:`🏗️ Đã chọn "${_.name}" — Chạm một lần vào ô xanh để đặt ngay (hoặc bấm ⚡ Đặt Ngay)!`,"🔨")})}),Ys(e,H)}function Xi(e,t){const i=[{key:"caretaker",icon:"🧹",name:"Lao Công Phép Thuật",desc:"Tự động dọn vũng bùa chú lỗi và giữ đường đi sạch đẹp.",baseCost:gt.caretaker},{key:"artificer",icon:"🔧",name:"Phù Thủy Bảo Trì",desc:"Tự động niệm Reparo sửa trò chơi hỏng và bảo trì đường ray.",baseCost:gt.artificer},{key:"magizoologist",icon:"🥩",name:"Nhà Sinh Vật Học",desc:"Tự động cho Niffler, Bằng Mã & Rồng ăn khi chúng đói.",baseCost:gt.magizoologist},{key:"auror",icon:"⚡",name:"Thần Sáng Bảo An",desc:"Đuổi bắt thú sổng chuồng và thu hồi vàng Sickle về két.",baseCost:gt.auror},{key:"house_elf",icon:"🧦",name:"Gia Tinh Tình Nguyện",desc:"Tự gom bong bóng vàng trên mái nhà cả khi Online lẫn Offline!",baseCost:gt.house_elf}],s=new Set(e.sim.state.unlockedZones),n=o=>`<option value="all" ${o==="all"?"selected":""}>🗺️ Toàn công viên</option>`+Ke.filter(r=>e.sim.state.sandboxMode||s.has(r.id)).map(r=>`<option value="${r.id}" ${o===r.id?"selected":""}>📍 ${r.name}</option>`).join(""),a=i.map(o=>{const r=e.sim.state.staffHired[o.key],c=r>=At,b=o.baseCost*(1+r);return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 156px;">
            <div style="font-size:18px;">${o.icon} <span style="font-size:12px;font-weight:700;">${r}/${At}</span></div>
            <div style="font-size:13px;font-weight:700;">${o.name}</div>
            <button
              type="button"
              data-hire="${o.key}"
              class="brass-btn ${c?"":"gold-cta"}"
              ${c?"disabled":""}
              style="width:100%;padding:5px 8px;font-size:12px;"
            >
              ${c?`✓ ${At}/${At}`:`+ 🪙 ${b}`}
            </button>
            ${r>0?`<button type="button" data-dismiss="${o.key}" class="brass-btn" style="width:100%;margin-top:4px;padding:4px 8px;font-size:12px;">Cho nghỉ</button>`:""}
          </div>
        `}).join(""),g=e.sim.staff.map(o=>{const r=e.sim.state.staffPatrolZones?.[o.id]??o.patrolZoneId??"all";return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 170px;background:rgba(254,243,199,0.92);">
            <div style="font-size:12px;font-weight:700;color:#7c2d12;">🧙 <span class="hs-raw">${p(o.name)}</span></div>
            <select data-patrol-staff="${p(o.id)}" aria-label="Khu tuần tra" style="width:100%;margin-top:2px;padding:3px 5px;border-radius:6px;border:1px solid #9a5b1e;font-size:12px;background:#fffdf7;color:#3a2615;">
              ${n(r)}
            </select>
            <button type="button" data-pick-staff="${p(o.id)}" class="brass-btn" style="width:100%;padding:4px 8px;font-size:12px;">
              🤏 Gắp
            </button>
          </div>
        `}).join("");t.innerHTML=a+g,t.querySelectorAll("[data-hire]").forEach(o=>{o.addEventListener("click",()=>{const r=o.dataset.hire;e.sim.hireStaff(r)&&(Ye(e),ht(e),Ne(e,"Đã đón nhân sự mới gia nhập công viên!","🧙"))})}),t.querySelectorAll("[data-dismiss]").forEach(o=>{o.addEventListener("click",()=>{const r=o.dataset.dismiss;e.sim.dismissStaff(r)&&(ht(e),Xi(e,t),Ne(e,"Đã cho phụ tá tạm nghỉ ngơi!","🧙"))})}),t.querySelectorAll("[data-patrol-staff]").forEach(o=>{o.addEventListener("change",()=>{const r=o.dataset.patrolStaff;e.sim.setStaffPatrolZone(r,o.value),Ne(e,"Đã cập nhật khu vực tuần tra cho nhân sự!","📍")})}),t.querySelectorAll("[data-pick-staff]").forEach(o=>{o.addEventListener("click",()=>{const r=e.sim.staff.find(c=>c.id===o.dataset.pickStaff);r&&(oe(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:r.id,label:r.name},Ye(e),ht(e),Ne(e,`Đang gắp ${r.name} — Chạm vào ô bất kỳ trên bản đồ để thả xuống!`,"🤏"))})})}const Yi={path:"🛣️ Đường Đá & Lối Dạo",shop:"🏠 Nhà & Xưởng Chế Biến",creature:"🌾 Sản Xuất, Đồng Cỏ & Thú",decor:"🌳 Vườn Hoa & Trang Trí",staff:"🧙 Phụ Tá Điền Trang"};function Ys(e,t){const i=e.root.querySelector("#buildDrawerSwipeBar"),s=e.root.querySelector("#buildDrawerCatLabel"),n=e.root.querySelector("#btnDrawerScrollPrev"),a=e.root.querySelector("#btnDrawerScrollNext"),g=e.root.querySelector("#buildDrawerSwipeHint");e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null;const o=Array.from(t.querySelectorAll(".catalog-card"));if(!i||o.length===0||!e.activeCategory){i?.classList.add("hidden");return}if(s){const y=e.activeCategory==="decor"&&e.christmasTabActive?"🎄 Giáng Sinh & Mùa Đông":Yi[e.activeCategory]??"🏗️ Danh Mục Xây Dựng",L=e.sim.state.sandboxMode?"∞":String(e.sim.state.match3?.stars??0),H=e.sim.state.sandboxMode?"∞":`${e.sim.state.galleons.toLocaleString("vi-VN")} Sickle`;s.textContent=`${y} (${o.length}) • 🌟 ${L} • 🪙 ${H}`}i.classList.remove("hidden");const r=t.querySelector('.catalog-card[data-selected="true"]');r&&typeof r.scrollIntoView=="function"&&r.scrollIntoView({block:"nearest",inline:"nearest",container:"nearest"});const c=o[0],b=o[o.length-1];let S=!0,D=o.length<=2;const l=()=>{const y=!S||!D||t.scrollWidth>t.clientWidth+6;n&&(n.disabled=S,n.classList.toggle("hidden",!y)),a&&(a.disabled=D,a.classList.toggle("hidden",!y)),g&&g.classList.toggle("hidden",!y),t.dataset.scrollStart=String(!S),t.dataset.scrollEnd=String(!D)};if(typeof IntersectionObserver<"u"){const y=new IntersectionObserver(L=>{for(const H of L)H.target===c&&(S=H.intersectionRatio>=1),H.target===b&&(D=H.intersectionRatio>=1);l()},{root:t,threshold:1,rootMargin:"2px"});y.observe(c),b!==c&&y.observe(b),e.drawerEdgeObserver=y}l()}function al(e){const t=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,i=e.root.querySelector("#secondaryMapToolsBar");i&&i.classList.toggle("hidden",!t)}function te(e){e.syncContextualMapToolsBar();const t=e.root.querySelector("#inspectorPanel");if(!e.inspectSelection){e.lastInspectedKey="",e.inspectorCollapsed=!1,delete t.dataset.inspSig,t.classList.add("hidden"),t.classList.remove("inspector-collapsed"),e.syncHudFocusVisibility();return}const i=e.inspectSelection.kind==="building"?`b:${e.inspectSelection.uid}`:e.inspectSelection.kind==="staff"?`s:${e.inspectSelection.id}`:`z:${e.inspectSelection.zoneId}`,s=i===e.lastInspectedKey;if(s||(e.lastInspectedKey=i),e.inspectorCollapsed=!1,t.classList.remove("inspector-collapsed"),e.inspectSelection.kind==="building"){const n=e.inspectSelection.uid,a=e.sim.state.buildings.find(x=>x.uid===n);if(!a){e.inspectSelection=null,delete t.dataset.inspSig,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const g=Y(a.itemId),o=Date.now(),r=o<a.constructEndsAt,c=Math.max(0,Math.ceil((a.constructEndsAt-o)/1e3)),b=e.sim.getBuildingProductionPerCycle(a,g),S=Si(g,a.stars),D=(e.sim.rideQueues.get(a.uid)??[]).length,l=e.sim.isBuildingConnected(a.uid),y=e.sim.activeSynergies.buildingGoldMult.get(a.uid)??1,L=g.category==="ride"&&!g.isCoasterTrackPiece,H=!!g.isCustomCoasterStation&&!r;let w="none",f="",T=0;if(g.isFarmlandPlot&&!r){const x=e.sim.getPlotEffectiveSoilTier(a),R=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),j=e.sim.getPlotSoilUpgradeCostInfo(a.uid)?.canAfford?1:0;if(a.cropId){const K=ye[a.cropId],Q=a.cropReadyAt??o,Z=e.sim.state.cropMastery?.[K.id]??0,ne=Bt(0,!1,Z,K.growSec).growSec,ie=a.cropPlantedAt??Q-ne*1e3,de=Math.max(0,Math.ceil((Q-o)/1e3)),ve=de<=0;T=ve?100:Math.max(6,Math.min(98,Math.round((o-ie)/Math.max(1e3,Q-ie)*100))),f=`${ve?"Chín":ae(de)}${a.cropRotatedBonus?" · ×2":""}`,w=`${K.id}:${ve?1:0}:${a.cropWateredBoost?1:0}:${a.cropRotatedBonus?1:0}:${x}:${a.cropCompostBoost?1:0}:${R}:${j}:${e.sim.state.morningDewPhials??0}:${a.cropFavoriteLock?1:0}:${a.cropVariant??"normal"}:${(a.cropMutations??[]).join(".")}:${a.cropBatchIndex??0}`}else{const K=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],Q=Object.keys(ye).map(Z=>e.sim.getSeedCount(Z)).join(".");w=`empty:${e.seedFilterMode}:${e.activeSeedCropId??""}:${K?.lastFamily??""}:${a.harvestCycleCount??0}:${x}:${a.cropCompostBoost?1:0}:${R}:${j}:${Q}`}}let E="none",u="",k=0;if(g.isAnimalPasturePlot&&!r)if(!a.pastureAnimalId)E="empty";else{const x=Re[a.pastureAnimalId],R=a.pastureReadyAt??o,P=a.pastureStockedAt??R-x.cycleSec*1e3,j=Math.max(0,Math.ceil((R-o)/1e3)),K=j<=0;k=K?100:Math.max(6,Math.min(98,Math.round((o-P)/Math.max(1e3,R-P)*100)));const Q=x.goodId?le(x.goodId):null,Z=a.pastureGourmetBoost?2:1,ne=a.pastureGourmetBoost?1.5:1,ie=Math.round(x.sellValue*ne),de=x.yieldQty*Z,ve=a.pastureGourmetBoost?2:1;u=K?`🧺 +${ie} Sickle${Q?` +${de} ${Q.name}`:""} +${ve} 🌿`:`⏱️ ${ae(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`;const Se=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),Le=e.sim.getAvailableGourmetFeedCrop()??"none";E=`${a.pastureAnimalId}:${K?1:0}:${a.pastureFedBoost?1:0}:${a.pastureGourmetBoost?1:0}:${Se}:${Le}:${e.sim.state.morningDewPhials??0}`}let O="none",A="";if(g.workshopGroupId&&!r){const x=e.sim.getWorkshopRecipesForBuilding(g),R=a.workshopQueue??[],P=a.readyFarmGoods??[],j=x.map(he=>{const me=!e.sim.state.sandboxMode&&e.sim.state.level<he.unlockLevel,Ae=!me&&(e.sim.state.sandboxMode||he.inputs.every(xe=>e.sim.getFarmItemCount(xe.itemId)>=xe.qty));return`${he.id}:${me?"L":Ae?"Y":"N"}:${he.inputs.map(xe=>e.sim.state.sandboxMode?"X":e.sim.getFarmItemCount(xe.itemId)).join(".")}`}).join(","),K=R[0],Q=K?Math.max(0,Math.ceil((K.endsAt-o)/1e3)):0,Z=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid).reductionPct:0,ne=e.sim.getActiveSeasonFarmSynergy().seasonId,ie=e.sim.getCurrentWeather(o).kind,de=e.sim.state.workshopMastery?.[g.workshopGroupId]??0,ve=e.sim.getHarvestFeastActivePerks().workshopSpeedMult,Se=P.length>=Lt?1:0,Le=K&&Q<=0?1:0;A=K?ae(Q):"Trống",O=`${P.join(",")}|${R.map(he=>`${he.goodId}:${he.recipeId??""}`).join(",")}|${e.sim.state.morningDewPhials??0}|${Z}|${ne}|${ie}|${a.harvestCycleCount??0}|${de}|${ve}|${Se}:${Le}|${j}`}let d="done",h=100,m="",M="";if(r){const x=Math.max(0,a.buildReducedSec??0),R=Math.max(1e3,g.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+x*1e3);h=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/R)*100)));const P=e.sim.getBuildingMinFloorSec(a),j=Math.max(0,c-P),K=j<=0&&e.sim.getActiveConstructions(o).some(Z=>Z.uid!==a.uid&&Math.ceil((Z.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(Z)),Q=j>0||K;m=`${ae(c)}${x>0?` (−${ce(x)})`:""}`,M=`${h}%`,d=`1:${x}:${j>0?1:0}:${Q?1:0}:${e.sim.state.morningDewPhials??0}`}let I="";if(!r&&!a.awaitingUnveil&&g.baseIncome>0&&g.cycleSec>0&&!g.isFarmlandPlot&&!g.isAnimalPasturePlot){const x=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,R=Hs(a,g),P=Math.max(1,R*x),j=Math.max(0,(o-(a.lastTickAt||o))/1e3),K=Math.max(1,Math.ceil(P-j%P));I=ae(K)}const B=g.isCreatureHabitat?e.sim.biomeCache.get(a.uid):void 0,V=g.isBackstage?e.sim.backstageCache.get(a.uid):void 0,z=[a.uid,a.itemId,a.stars,a.rotation,a.awaitingUnveil?1:0,l?1:0,y.toFixed(2),a.visitorsServed,D,a.storedSickle,b.galleons,b.xp,Math.round(a.durability),a.isBrokenDown?1:0,a.needsTreeRevival?1:0,a.lastPlantedCropId??"",(a.readyFruitCrops??[]).length,a.creatureBondLevel??1,a.creatureStage??"",Math.round(a.creatureHunger??90),B?.score??50,V?`${V.shieldCount}/${V.needed}`:"",e.sim.state.level,e.sim.state.sandboxMode?1:0,e.sim.isVisitingNeighbor?1:0,!r&&e.sim.canStashBuilding(a.uid)?1:0,e.sim.getActiveFestival(),d,w,E,O].join("#");if(!t.classList.contains("hidden")&&t.dataset.inspSig===z){const x=(R,P)=>{const j=t.querySelector(`[data-insp-live="${R}"]`);j&&j.textContent!==P&&(j.textContent=P)};if(f){x("crop-timer",f);const R=t.querySelector('[data-insp-live="crop-bar"]');R&&(R.style.width=`${T}%`)}if(u){x("pasture-timer",u);const R=t.querySelector('[data-insp-live="pasture-bar"]');R&&(R.style.width=`${k}%`)}if(O!=="none"&&x("ws-timer",A),r){x("build-timer",m),x("build-pct",M);const R=t.querySelector('[data-insp-live="build-bar"]');R&&(R.value=h)}I&&x("prod-cycle",I);return}t.dataset.inspSig=z;const v={egg:"🥚 Trứng",baby:"🐣 Non",adult:"🦄 Trưởng thành",legendary:"🌟 Huyền thoại"};$i(g),e.sim.getEffectivePrice(a,g),e.sim.getPriceValueVerdict(a,g);const _=g.isFarmlandPlot&&!r?(()=>{const x=e.sim.getPlotEffectiveSoilTier(a),R=en(x),P=e.sim.getPlotSoilUpgradeCostInfo(a.uid),j=e.sim.getActiveSeasonFarmSynergy(),K=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),Q=!a.cropCompostBoost&&(!!e.sim.state.sandboxMode||K>=1),Z=`
                <div class="soil-tier-banner">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>🌱 Bậc ${R.labelRom} · ${p(R.nameVi)}</strong>
                    <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 ×${e.sim.state.sandboxMode?"∞":K}</span>
                  </div>
                  <div class="hs-stat-pills">
                    <span class="hs-stat-pill" title="Sản lượng cộng thêm mỗi vụ">🌱 +${R.yieldBonus}</span>
                    <span class="hs-stat-pill" title="Hệ số thưởng Sickle và XP khi thu hoạch">🪙 ×${R.harvestGoldXpMult.toFixed(2)}</span>
                    <span class="hs-stat-pill hs-season-synergy-pill" title="Lợi Thế Mùa (${p(j.nameVi)}): ${p(j.cropBonusSummaryVi)}">${p(j.shortBadgeVi)}</span>
                    ${R.rejuvenateOnRotate?'<span class="hs-stat-pill" title="Luân canh khác họ giúp hồi sức đất">🍀 Hồi đất</span>':""}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Đã bón Phân Ủ Thảo Dược: cộng 2 nông sản vụ này">🌿 +2</span>':""}
                  </div>
                  <div class="soil-tier-actions">
                    ${P?.nextTier&&P.nextMeta?`<button type="button" class="brass-btn ${P.canAfford?"gold-cta":""}" data-insp-upgrade-soil="1" title="${P.unlockedByLevel?`Nâng cấp lên Đất Bậc ${P.nextMeta.labelRom}`:`Mở khoá Đất Bậc ${P.nextMeta.labelRom} tại Cấp ${P.nextMeta.unlockLevel}`}" ${P.unlockedByLevel?"":"disabled"}>${P.unlockedByLevel?e.sim.state.sandboxMode?`Bậc ${P.nextMeta.labelRom} · 0 Sickle`:`Nâng Bậc ${P.nextMeta.labelRom} · ${P.compostCost}🌿 · 🪙${P.effectiveSickleCost.toLocaleString("vi-VN")}`:`🔒 Bậc ${P.nextMeta.labelRom} (Cấp ${P.nextMeta.unlockLevel})`}</button>`:'<span class="hs-stat-pill is-active" title="Đất canh tác đã đạt cấp tối đa Bậc V">⭐ Bậc V</span>'}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Thửa đất đã bón Phân Ủ vụ này">🌿 Đã bón</span>':`<button type="button" class="brass-btn" data-insp-compost-plot="1" title="Bón 1 Phân Ủ Thảo Dược: cộng 2 nông sản và xoá mỏi đất" ${Q?"":"disabled"}>🌿 Bón đất (+2)</button>`}
                  </div>
                </div>
              `;if(!a.cropId){const Ce=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],Ze=Math.max(a.harvestCycleCount??0,Ce?.fatigueStep??0),pe=Object.values(ye).sort((ee,fe)=>ee.unlockLevel-fe.unlockLevel||ee.growSec-fe.growSec).filter(ee=>e.seedFilterMode==="flowers"?!!ee.isFlowerCrop:e.seedFilterMode==="crops"?!ee.isFlowerCrop:!0),$e=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(ee=>`
                      <button
                        type="button"
                        class="seed-filter-pill ${e.seedFilterMode===ee.id?"active":""}"
                        data-insp-seed-filter="${ee.id}"
                        aria-pressed="${e.seedFilterMode===ee.id}"
                      >${ee.label}</button>
                    `).join(""),W=pe.map(ee=>{const fe=!e.sim.state.sandboxMode&&e.sim.state.level<ee.unlockLevel,et=e.sim.getPlantableSeedCount(ee.id),kt=Qa(ee.id),Cs=!!(Ce&&Ce.lastFamily!==kt),Ha=e.sim.state.cropMastery?.[ee.id]??0,Ms=Bt(Ze,Cs,Ha,ee.growSec),qa=`${ce(Ms.growSec)}${Ms.isRotatedBonus?" · 🍀 ×2":""}`,Ls=e.activeSeedCropId===ee.id;return`
                      <div class="seed-card-slot ${fe?"locked":""} ${Ls?"selected":""} ${!fe&&et<=0?"out-of-seeds":""}">
                        <button
                          type="button"
                          class="seed-card seed-tray-card ${fe?"locked":""} ${Ls?"selected":""} ${!fe&&et<=0?"out-of-seeds":""}"
                          data-plant-crop="${ee.id}"
                          ${fe?"disabled":""}
                        >
                          <span class="seed-card-seed-badge ${fe?"is-locked":et>0?"has-seed":"no-seed"}">
                            ${fe?`Cấp ${ee.unlockLevel}`:`×${et}`}
                          </span>
                          <img src="${wt(ee.id)}" alt="${p(ee.name)}" class="seed-card-img" />
                          <span class="seed-card-name">${p(ee.name)}</span>
                          <span class="seed-card-meta">${qa}</span>
                        </button>
                        ${fe?"":`<button type="button" class="seed-card-add-btn" data-insp-buy-seed="${ee.id}" aria-label="Mua 1 hạt ${p(ee.name)} (${ee.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${p(ee.name)} (${ee.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":ee.seedCost.toLocaleString("vi-VN")}</button>`}
                      </div>
                    `}).join(""),J={grain:"Lúa mạch/Ngũ cốc",produce:"Rau củ quả",flower:"Hoa cảnh",magical:"Thảo dược phép"},re=Ce?.lastFamily?`<div class="hs-insp-note">Luân canh ×2 · Khác họ <strong>${J[Ce.lastFamily]??Ce.lastFamily}</strong></div>`:"",ge=a.lastPlantedCropId??e.sim.ensureFarmBarn().lastPlantedCropId,ke=ge?ye[ge]:null;return`
                  <div class="ws-inspector-board">
                    ${Z}
                    <div class="ws-board-title" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <span>Chọn hạt</span>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        ${ke?`<button id="btnInspReplantLast" type="button" class="brass-btn gold-cta" title="Gieo lại ${p(ke.name)}">🌱 Gieo lại ${p(ke.name)}</button>`:""}
                        <button id="btnInspOpenSeedQuiz" type="button" class="brass-btn sq-tray-quiz-cta">
                          Đố nhận hạt
                        </button>
                      </div>
                    </div>
                    ${re}
                    <div class="seed-filter-bar" role="group" aria-label="Bộ lọc hạt giống" style="margin-bottom:6px;">${$e}</div>
                    <div class="seed-picker-grid">${W}</div>
                  </div>
                `}const ne=ye[a.cropId],ie=a.cropReadyAt??o,de=e.sim.state.cropMastery?.[ne.id]??0,ve=Bt(0,!1,de,ne.growSec).growSec,Se=a.cropPlantedAt??ie-ve*1e3,Le=Math.max(0,Math.ceil((ie-o)/1e3)),he=Le<=0,me=tn(de),Ae=Math.max(0,e.sim.state.morningDewPhials??0),xe=ne.yieldQty*(a.cropRotatedBonus?2:1)+R.yieldBonus+(a.cropRotatedBonus?R.extraRotateYield:0)+(a.cropCompostBoost?2:0),ze=he?100:Math.max(6,Math.min(98,Math.round((o-Se)/Math.max(1e3,ie-Se)*100)));return`
                <div class="ws-inspector-board">
                  ${Z}
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${wt(ne.id)}" alt="${p(ne.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div class="hs-insp-name">${p(ne.name)} <span class="hs-insp-meta">· Bậc ${me.labelRom}</span></div>
                      <div class="hs-insp-stat" data-insp-live="crop-timer">
                        ${he?"Chín":ae(Le)}${a.cropRotatedBonus?" · ×2":""}
                      </div>
                      <div class="hs-insp-meta">${de} vụ${typeof a.cropWeightKg=="number"&&a.cropWeightKg>0?` · ⚖️ ${a.cropWeightKg.toFixed(2)} kg`:""}${a.cropVariant&&a.cropVariant!=="normal"?` · ✨ ${pa[a.cropVariant].labelVi}`:""}${a.cropMutations&&a.cropMutations.length>0?` · ${a.cropMutations.map(Ce=>is[Ce].labelVi).join(", ")}`:""}${ne.multiHarvest?` · ♻️ Nhiều vụ (${a.cropBatchIndex??0})`:""}</div>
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
              `})():"",C=g.workshopGroupId&&!r?(()=>{const x=e.sim.getWorkshopRecipesForBuilding(g),R=a.workshopQueue??[],P=a.readyFarmGoods??[],j=e.sim.getEffectiveWorkshopQueueCapacity(a),K=e.sim.getNextWorkshopExtraSlotCost(a),Q=e.sim.getWorkshopMastery(g.workshopGroupId),Z=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid):null,ne=e.sim.getActiveSeasonFarmSynergy(),ie=e.sim.getSeasonWorkshopSpeedMult(g.workshopGroupId),de=Q.nextTarget?Math.min(100,Math.round(Q.completedCount/Q.nextTarget*100)):100,ve=Math.max(0,Math.floor(e.sim.state.morningDewPhials??0)),Se=!e.sim.isVisitingNeighbor&&(ve>0||!!e.sim.state.sandboxMode),Le=`
                <div class="hs-stat-pills" style="margin-top:5px;">
                  ${Z?`<span class="hs-stat-pill hs-apiary-pill ${Z.reductionPct>0?"is-active":""}" title="${p(Z.summaryVi)}">🍯 Thụ Phấn −${Z.reductionPct}% (${Z.countedSources}/${Z.maxCountedSources})</span>`:""}
                  <span class="hs-stat-pill hs-season-synergy-pill ${ie<1?"is-active":""}" title="Lợi Thế Mùa (${p(ne.nameVi)}): ${p(ne.workshopBonusSummaryVi??ne.cropBonusSummaryVi)}">${p(ne.shortBadgeVi)}</span>
                </div>
              `,he=`
                <div class="quest-card-mini" style="margin-bottom:8px;padding:7px 9px;font-size:12px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>Thông Thạo Xưởng: <span class="hs-insp-stars-inline">${Q.starsLabel}</span></strong>
                    <span style="font-weight:700;opacity:0.86;">${Q.nextTarget?`${Q.completedCount}/${Q.nextTarget} mẻ`:`${Q.completedCount} mẻ · Tối đa`}</span>
                  </div>
                  <div class="quest-bar" style="height:6px;margin:5px 0 4px;">
                    <div class="quest-bar-fill" style="width:${de}%"></div>
                  </div>
                  <div style="font-size:11px;opacity:0.84;">${p(Q.perkSummaryVi)}</div>
                  ${Le}
                </div>
              `,me=P.length>0?`
                    <div class="ws-ready-shelf">
                      <div class="ws-ready-icons">
                        ${P.slice(0,5).map(pe=>{const $e=Fe[pe];return`<img src="/game/trang-trai-hang-soc/sprites/${$e.iconKey}.webp" alt="${p($e.name)}" title="${p($e.name)}" class="ws-ready-good-img" />`}).join("")}
                        ${P.length>5?`<span class="hs-glance-chip" style="font-size:11px;padding:1px 6px;">+${P.length-5}</span>`:""}
                      </div>
                      <button id="btnInspCollectGoods" type="button" class="owl-green-send-btn ws-collect-btn">
                        🧺 Thu (${P.length})
                      </button>
                    </div>
                  `:"",Ae=x.map(pe=>{const $e=Fe[pe.goodId],W=pe.name??$e.name,J=pe.name&&pe.name!==$e.name?`title="Ra lò thành phẩm: ${p($e.name)}"`:"",re=!e.sim.state.sandboxMode&&e.sim.state.level<pe.unlockLevel,ge=!re&&(e.sim.state.sandboxMode||pe.inputs.every(fe=>e.sim.getFarmItemCount(fe.itemId)>=fe.qty)),ke=pe.inputs.map(fe=>{const et=le(fe.itemId),kt=e.sim.getFarmItemCount(fe.itemId);return`<span class="ws-ing-chip ${e.sim.state.sandboxMode||kt>=fe.qty?"ok":"lack"}">${p(et.name)} ${e.sim.state.sandboxMode?"∞":kt}/${fe.qty}</span>`}).join(" "),ee=pe.chainTier===3?'<span class="ws-chain-badge is-tier3" title="Công thức Chuỗi Nghệ Nhân Bậc 3: +40% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 3 (+40%)</span>':pe.chainTier===2?'<span class="ws-chain-badge is-tier2" title="Công thức Chuỗi Nghệ Nhân Bậc 2: +25% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 2 (+25%)</span>':"";return`
                    <button
                      type="button"
                      class="ws-recipe-card ${ge?"craftable":""} ${re?"locked":""} ${pe.chainTier?"is-chain-recipe":""}"
                      data-ws-enqueue="${pe.id}"
                      ${J}
                      ${re?"disabled":""}
                    >
                      ${ee}
                      <div class="ws-recipe-name">${p(W)}</div>
                      <div class="ws-recipe-art-wrap">
                        <img src="/game/trang-trai-hang-soc/sprites/${$e.iconKey}.webp" alt="${p(W)}" class="ws-recipe-img" />
                        ${ge?'<span class="ws-check-dot">✓</span>':""}
                      </div>
                      <div class="ws-recipe-ings">
                        ${re?`🔒 Lv.${pe.unlockLevel}`:ke}
                      </div>
                      <div class="ws-recipe-time">⏱️ ${ce(e.sim.getWorkshopRecipeDurationSec(a.uid,pe.id,o))}</div>
                    </button>
                  `}).join(""),xe=R[0],ze=xe?Math.max(0,Math.ceil((xe.endsAt-o)/1e3)):0,Ce=xe?Fe[xe.goodId]:null,Ze=Array.from({length:Math.max(1,j-1)},(pe,$e)=>{const W=$e+1,J=R[W];if(J){const re=Fe[J.goodId];return`
                    <div class="ws-slot-card filled has-cancel" title="Đang chờ khay #${W+1}: ${p(re.name)}">
                      <img src="/game/trang-trai-hang-soc/sprites/${re.iconKey}.webp" alt="${p(re.name)}" class="ws-slot-img" />
                      ${e.sim.isVisitingNeighbor?'<span class="ws-check-dot">✓</span>':`<button type="button" class="ws-slot-cancel-btn" data-ws-cancel-slot="${W}" title="Huỷ khay chờ #${W+1} — hoàn 100% nguyên liệu vào Kho Đỏ" aria-label="Huỷ khay chờ ${W+1} (hoàn 100%)">✕ Huỷ</button>`}
                      <div class="ws-slot-bar"></div>
                    </div>
                  `}return $e===R.length-(xe?1:0)?`
                    <div class="ws-slot-plus" title="Thêm vào khay">
                      <span>+</span>
                    </div>
                  `:`
                  <div class="ws-slot-card empty" title="Trống">
                    <span style="font-size:11px;font-weight:700;opacity:0.65;">Trống</span>
                  </div>
                `}).join(""),Je=K!==null&&!e.sim.isVisitingNeighbor?`
                    <button
                      id="btnInspExpandWsSlot"
                      type="button"
                      class="ws-slot-card empty"
                      title="Mở thêm +1 khay hàng đợi vĩnh viễn (${K.toLocaleString("vi-VN")} Sickle)"
                      style="cursor:pointer;border-style:dashed;padding:4px 6px;"
                    >
                      <span style="font-size:11px;font-weight:800;line-height:1.2;">+1 Khay<br/>🪙${e.sim.state.sandboxMode?0:K.toLocaleString("vi-VN")}</span>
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
                        ${xe?`<strong data-insp-live="ws-timer">${ae(ze)}</strong>`:'<strong data-insp-live="ws-timer">Trống</strong>'}
                      </div>
                      ${xe?P.length>=Lt?`<div class="ws-hearth-actions">
                                <span class="hs-glance-chip" title="Thu hoạch bớt thành phẩm trên khay trước khi ra lò mẻ tiếp theo">🥧 Khay đầy ${Lt}/${Lt}</span>
                              </div>`:ze>0?`<div class="ws-hearth-actions">
                                  <button id="btnInspSpeedSlot" type="button" class="ws-speed-pill" title="Dùng 1 Cát">⚡ 1⏳</button>
                                  ${Se?'<button type="button" class="ws-dew-pill" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút mẻ đang chế biến">🧪 Sương Mai (−15p)</button>':""}
                                </div>`:"":""}
                    </div>
                    <div class="ws-queue-slots">${Ze}${Je}</div>
                  </div>
                </div>
              `})():"",q=g.isAnimalPasturePlot&&!r?(()=>{if(!a.pastureAnimalId)return`
                  <div class="ws-inspector-board">
                    <div class="ws-board-title">
                      <span>Chọn thú</span>
                    </div>
                    <div class="seed-picker-grid">${Object.values(Re).map(me=>{const Ae=!e.sim.state.sandboxMode&&e.sim.state.level<me.unlockLevel;return`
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
                        <span class="seed-card-meta">${ce(me.cycleSec)} · +🪙${me.sellValue}</span>
                      </button>
                    `}).join("")}</div>
                  </div>
                `;const x=Re[a.pastureAnimalId],R=a.pastureReadyAt??o,P=a.pastureStockedAt??R-x.cycleSec*1e3,j=Math.max(0,Math.ceil((R-o)/1e3)),K=j<=0,Q=K?100:Math.max(6,Math.min(98,Math.round((o-P)/Math.max(1e3,R-P)*100))),Z=x.goodId?le(x.goodId):null,ne=e.sim.getAvailableGourmetFeedCrop(),ie=ne?ye[ne]:null,de=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),ve=a.pastureGourmetBoost?2:1,Se=Math.round(x.sellValue*(a.pastureGourmetBoost?1.5:1)),Le=a.pastureGourmetBoost?2:1;return`
                <div class="ws-inspector-board">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                    <img src="/game/trang-trai-hang-soc/sprites/${x.spritePair[0]}.webp" alt="${p(x.name)}" style="width:46px;height:46px;object-fit:contain;" />
                    <div style="flex:1;">
                      <div class="hs-insp-title">${p(x.name)}</div>
                      <div style="font-size:12px;font-weight:700;opacity:0.86;" data-insp-live="pasture-timer">
                        ${K?`🧺 +${Se} Sickle${Z?` +${x.yieldQty*ve} ${p(Z.name)}`:""} +${Le} 🌿`:`⏱️ ${ae(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`}
                      </div>
                      <div class="hs-stat-pills">
                        <span class="hs-stat-pill" title="Thu hoạch nhận thêm Phân Ủ Thảo Dược">🌿 +${Le} (Kho: ×${e.sim.state.sandboxMode?"∞":de})</span>
                      </div>
                    </div>
                  </div>
                  <div class="quest-bar" style="height:8px;margin-bottom:8px;">
                    <div class="quest-bar-fill" data-insp-live="pasture-bar" style="width:${Q}%"></div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${K?`
                          <button id="btnInspHarvestPasture" type="button" class="owl-green-send-btn" style="flex:1;padding:8px 12px;font-size:13px;">
                            🧺 Thu (+${Se} Sickle · +${Le}🌿)
                          </button>
                        `:`
                          ${a.pastureFedBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho thú ăn cỏ thường">🌾 Đã cho ăn</span>':`
                                <button id="btnInspFeedPasture" type="button" class="brass-btn gold-cta" style="flex:1;" title="Cho thú ăn cỏ giúp rút ngắn 35% thời gian chờ">
                                  🌾 Cho ăn (-35%)
                                </button>
                              `}
                          ${a.pastureGourmetBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho ăn khẩu phần thượng hạng: nhân đôi sản vật và nhận 2 Phân Ủ">🌿 Đã ăn (×2 · +2🌿)</span>':`<button id="btnInspFeedPastureGourmet" type="button" class="brass-btn ${ie||e.sim.state.sandboxMode?"gold-cta":""}" style="flex:1;" title="Cho ăn ${e.sim.state.sandboxMode?0:Xa} nông sản để nhân đôi sản vật và nhận 2 Phân Ủ">${ie?ie.emoji:"🌽"} Thượng hạng (×2 · +2🌿)</button>`}
                        `}
                    <button id="btnInspClearPasture" type="button" class="brass-btn" title="Đổi thú">
                      🔄 Đổi
                    </button>
                    ${!K&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            🧪 -15p (×${e.sim.state.morningDewPhials??0})
                          </button>`:""}
                  </div>
                </div>
              `})():"",$=`${g.isFarmlandPlot?"Ruộng":g.isAnimalPasturePlot?"Đồng cỏ":g.connectableGroup==="flower_garden"?"Vườn hoa":g.workshopGroupId?"Xưởng":`${a.visitorsServed} lượt`}${L?` · ${D}/${wi}`:""}`;t.classList.remove("hidden"),t.classList.toggle("inspector-wide-ws",!!((g.workshopGroupId||g.isFarmlandPlot||g.isAnimalPasturePlot)&&!r)),e.syncHudFocusVisibility();const F=ua(g),N=s?t.scrollTop:0;t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-head-main">
            ${F?`<img src="${F}" alt="${p(g.name)}" class="inspector-thumb" />`:""}
            <div class="hs-insp-head-copy">
              <div class="hs-insp-title">${p(g.name)}</div>
              <div class="hs-insp-meta"><span class="hs-insp-stars-inline">${"★".repeat(a.stars)}${"☆".repeat(5-a.stars)}</span> · ${$}${l?"":' · <span class="hs-insp-warn">Chưa nối đường</span>'}${y>1?` · +${Math.round((y-1)*100)}%`:""}</div>
            </div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        ${_}
        ${q}
        ${C}
        ${g.id==="burrow_apple_orchard"&&!r?a.needsTreeRevival?`<div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                  <div style="font-weight:700;margin-bottom:6px;">🍎 Cây táo cần hồi sinh sau 3 vụ (bón 1 🌿 Phân Ủ hoặc nhờ bạn bè chăm giúp)</div>
                  <button id="btnInspReviveTree" type="button" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">🌿 Hồi sinh Vườn Táo (+2 🍎)</button>
                </div>`:`<div class="hs-insp-drop-meta">🍎 Mùa trái cây lâu năm: còn <strong>${Math.max(0,3-(a.orchardHarvestsUsed??0))}/3</strong> vụ trước khi cần hồi sinh</div>`:""}

        ${g.producesIngredient&&!r?`<div class="hs-insp-drop-meta">Rơi: <strong>${ts[g.producesIngredient].name}</strong></div>`:""}

        ${r?(()=>{const x=Math.max(0,a.buildReducedSec??0),R=Math.max(1e3,g.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+x*1e3),P=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/R)*100))),j=e.sim.getBuildingMinFloorSec(a),K=Math.max(0,c-j),Q=K<=0&&e.sim.getActiveConstructions(o).some(ie=>ie.uid!==a.uid&&Math.ceil((ie.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(ie)),Z=K>0||Q,ne=g.isCreatureHabitat?"Tiến độ ấp trứng":"Tiến độ xây dựng";return`
                  <div class="hs-insp-build-wrap">
                    <div class="hs-insp-build-head">
                      <span>${g.isCreatureHabitat?"Đang ấp":"Đang xây"} · <strong data-insp-live="build-timer">${ae(c)}${x>0?` (−${ce(x)})`:""}</strong></span>
                      <span data-insp-live="build-pct">${P}%</span>
                    </div>
                    <progress class="ts-build-progress" data-insp-live="build-bar" max="100" value="${P}" aria-label="${ne}"></progress>
                    <div class="hs-insp-actions-row">
                      <button id="btnInspPlayMinigameSpeed" type="button" class="brass-btn gold-cta hs-insp-speed-btn" ${Z?"":"disabled"} title="Thắng 1 màn trừ 30–75p giờ xây">Khảo thí −30p</button>
                      <button id="btnInspQuizSpeed" type="button" class="brass-btn hs-insp-speed-btn" ${Z?"":"disabled"} title="Đố ngoại ngữ trừ 10–25p giờ xây">Thần chú −10p</button>
                      ${K>0&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">−15p ×${e.sim.state.morningDewPhials??0}</button>`:""}
                      ${e.sim.state.sandboxMode?'<button id="btnFinishNowSand" type="button" class="brass-btn" title="Hoàn tất ngay">Xong</button>':K>0&&(e.sim.state.timeSand??0)>0?`<button id="btnUseOneSand" type="button" class="brass-btn" title="Dùng 1 Cát Xoay Thời Gian rút ngắn 15 phút">⏳ −15p (×${e.sim.state.timeSand})</button>`:""}
                    </div>
                  </div>
                `})():a.awaitingUnveil?`
                <div class="hs-insp-actions-row">
                  <button id="btnInspUnveilBuilding" type="button" class="brass-btn gold-cta" style="flex:1;">Cắt băng khánh thành</button>
                </div>
              `:g.baseIncome>0?(()=>{const x=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,R=Hs(a,g),P=g.isAnimalPasturePlot&&a.pastureAnimalId?Re[a.pastureAnimalId]:null,j=Math.max(1,R*x),K=Math.max(0,(o-(a.lastTickAt||o))/1e3),Q=Math.max(1,Math.ceil(j-K%j));return`
                    <div class="hs-insp-prod-row">
                      <div class="hs-insp-prod-copy">
                        <strong id="lblBuildingProdVal">+${P?.sellValue??b.galleons}🪙 +${P?.xp??b.xp}⭐</strong> / ${ce(P?.cycleSec??R)}${g.cycleSec>0&&!g.isFarmlandPlot&&!g.isAnimalPasturePlot?` · <span data-insp-live="prod-cycle">${ae(Q)}</span>`:""} · Kho: <strong>${a.storedSickle}🪙</strong>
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
                    ${Ya[a.creatureMorph??"normal"].badge}
                  </span>
                </div>
                <div>Lv.${a.creatureBondLevel??1}/${Za} · ${v[a.creatureStage??"baby"]} · Môi trường ${B?.score??50}% · No ${Math.round(a.creatureHunger??90)}%</div>
                <div class="hs-insp-actions-row" style="margin-top:6px;">
                  <button id="btnFeedBeast" type="button" class="brass-btn" style="flex:1;">Cho ăn</button>
                  <button id="btnInspOpenSuitcase" type="button" class="brass-btn gold-cta" style="flex:1;">Vali</button>
                </div>
              </div>
            `:""}

        ${g.isBackstage&&V&&!r?`
              <div class="hs-insp-drop-meta" style="color:${V.isShielded?"#15803d":"#dc2626"};">
                Che chắn: ${V.shieldCount}/${V.needed} ${V.isShielded?"✓ (+25% Sickle)":""}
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
                ${a.stars<5?`<button id="btnUpgStar" type="button" class="brass-btn hs-insp-upg-btn">${g.workshopGroupId?`Nâng ${a.stars+1}★ (+1 khay, −8% giờ lò)`:`Nâng ${a.stars+1}★`} · 🌟${Ja(a.stars)} + 🪙${S.toLocaleString("vi-VN")}</button>`:'<span class="hs-insp-max-stars">5★ Tối đa</span>'}
              </div>`}
        ${!a.isIndestructible&&!e.sim.isVisitingNeighbor?`<div class="inspector-build-actions ${!r&&e.sim.canStashBuilding(a.uid)?"has-stash":""}" role="group" aria-label="Thao tác công trình">
                <button id="btnMoveThis" type="button" class="brass-btn hs-insp-move-btn" title="Dời công trình miễn phí (0 Sickle)">Dời</button>
                <button id="btnRotateThis" type="button" class="brass-btn" title="Xoay hướng công trình 90°">Xoay</button>
                ${!r&&e.sim.canStashBuilding(a.uid)?'<button id="btnStashThis" type="button" class="brass-btn hs-insp-stash-btn" title="Cất vào Kho Trang Trí (đặt lại miễn phí 0 Sickle)">Cất</button>':""}
                <button id="btnDeleteThis" type="button" class="brass-btn inspector-delete-btn" title="Xóa công trình">Xóa</button>
              </div>`:""}
      `,N>0&&(t.scrollTop=N);const G=t.querySelector("#inpBuildingPrice");G&&(e.wireRangeProgressFallback(G),G.addEventListener("input",()=>{const x=Number(G.value);e.sim.setBuildingCustomPrice(a.uid,x);const R=e.sim.getEffectivePrice(a,g),P=t.querySelector("#lblBuildingPriceVal");P&&(P.textContent=`${R} Sickle`);const j=e.sim.getPriceValueVerdict(a,g),K=t.querySelector("#lblPriceVerdict");K&&(K.textContent=j.label,K.style.color=j.color);const Q=e.sim.getBuildingProductionPerCycle(a,g),Z=t.querySelector("#lblBuildingProdVal");Z&&(Z.textContent=`+${Q.galleons} 🪙 & +${Q.xp} ⭐`)})),t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,te(e)}),t.querySelector("#btnInspUnveilBuilding")?.addEventListener("click",()=>{e.sim.unveilBuilding(a.uid),e.inspectSelection=null,e.refreshAll()}),t.querySelector("#btnInspPlayMinigameSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openTrialMinigame()}),t.querySelector("#btnInspQuizSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat")}),t.querySelector("#btnFinishNowSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!0),te(e)}),t.querySelector("#btnUseOneSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!1),te(e),e.refreshHeader()}),t.querySelectorAll("[data-use-morning-dew]").forEach(x=>{x.addEventListener("click",()=>{const R=e.sim.useMorningDewPhial(a.uid);e.showToast(R.msg,R.ok?"🧪":"⏳"),te(e),e.refreshHeader()})}),t.querySelector("#btnCollectSingle")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),te(e)}),t.querySelector("#btnInspOpenSeedQuiz")?.addEventListener("click",()=>{const x=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat",x)}),t.querySelector("#btnInspReplantLast")?.addEventListener("click",()=>{const x=e.sim.replantPlotLastCrop(a.uid);if(x.needSeedAcquire&&x.cropId){const R=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(x.cropId,R);return}e.showToast(x.msg,x.ok?"🌱":"🪙"),x.ok?(e.inspectSelection=null,e.refreshAll()):te(e)}),t.querySelector("#btnInspReviveTree")?.addEventListener("click",()=>{const x=e.sim.reviveFruitTree(a.uid);e.showToast(x.msg,x.ok?"🍎":"🌿"),te(e),e.refreshHeader()}),t.querySelectorAll("[data-plant-crop]").forEach(x=>{x.addEventListener("click",()=>{const R=x.dataset.plantCrop,P=e.sim.plantCropOnPlot(a.uid,R);if(P.needSeedAcquire){const j=a.uid;e.activeSeedCropId=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(R,j);return}if(e.showToast(P.msg,P.ok?"🌱":"🪙"),P.ok){const j=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(R)>0;e.activeSeedCropId=j?R:null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}te(e),e.renderSeedTray(),e.refreshFloatingBanner()})}),t.querySelectorAll("[data-insp-buy-seed]").forEach(x=>{x.addEventListener("click",R=>{R.stopPropagation();const P=x.dataset.inspBuySeed,j=e.sim.buyCropSeedWithGold(P,1);e.showToast(j.msg,j.ok?"🌱":"🪙"),j.ok&&(e.activeSeedCropId=P,te(e),e.renderSeedTray(),e.refreshHeader(),e.refreshFloatingBanner())})}),t.querySelectorAll("[data-insp-seed-filter]").forEach(x=>{x.addEventListener("click",()=>{const R=x.dataset.inspSeedFilter;(R==="all"||R==="flowers"||R==="crops")&&(e.seedFilterMode=R,te(e))})}),t.querySelectorAll("[data-stock-animal]").forEach(x=>{x.addEventListener("click",()=>{const R=x.dataset.stockAnimal,P=e.sim.stockAnimalOnPasture(a.uid,R);if(e.showToast(P.msg,P.ok?Re[R]?.emoji??"🐾":"🪙"),P.ok){e.activePastureAnimalId=null,e.pastureTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}te(e)})}),t.querySelector("#btnInspFeedPasture")?.addEventListener("click",()=>{const x=e.sim.feedAnimalPasture(a.uid);e.showToast(x.msg,x.ok?"🌾":"⏳"),te(e)}),t.querySelector("#btnInspFeedPastureGourmet")?.addEventListener("click",()=>{const x=e.sim.feedAnimalPastureGourmet(a.uid);e.showToast(x.msg,x.ok?"🌽":"🧺"),te(e),e.refreshHeader()}),t.querySelectorAll("[data-insp-upgrade-soil]").forEach(x=>{x.addEventListener("click",()=>{const R=e.sim.upgradePlotSoilTier(a.uid);e.showToast(R.msg,R.ok?"🌱":"🪙"),te(e),e.refreshHeader()})}),t.querySelectorAll("[data-insp-compost-plot]").forEach(x=>{x.addEventListener("click",()=>{const R=e.sim.fertilizeCropPlotWithCompost(a.uid);e.showToast(R.msg,R.ok?"🌿":"🧺"),te(e),e.refreshHeader()})}),t.querySelector("#btnInspHarvestPasture")?.addEventListener("click",()=>{const x=e.sim.harvestAnimalPasture(a.uid);e.showToast(x.msg,x.ok?"🧺":"⏳"),te(e)}),t.querySelector("#btnInspClearPasture")?.addEventListener("click",()=>{const x=e.sim.clearAnimalFromPasture(a.uid);e.showToast(x.msg,x.ok?"🐾":"⚠️"),te(e)}),t.querySelector("#btnInspWaterCrop")?.addEventListener("click",()=>{const x=e.sim.waterCropPlot(a.uid);e.showToast(x.msg,x.ok?"💧":"⏳"),te(e)}),t.querySelector("#btnInspHarvestCrop")?.addEventListener("click",()=>{const x=e.sim.harvestCropPlot(a.uid);e.showToast(x.msg,x.ok?"🌾":"🏡"),te(e)}),t.querySelector("#btnInspCollectGoods")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),te(e)}),t.querySelectorAll("[data-ws-enqueue]").forEach(x=>{x.addEventListener("click",()=>{const R=x.dataset.wsEnqueue,P=e.sim.enqueueWorkshopRecipe(a.uid,R);e.showToast(P.msg,P.ok?"🔥":"🧺"),te(e)})}),t.querySelector("#btnInspSpeedSlot")?.addEventListener("click",()=>{e.sim.speedUpWorkshopSlot(a.uid),te(e)}),t.querySelectorAll("[data-ws-cancel-slot]").forEach(x=>{x.addEventListener("click",R=>{R.stopPropagation();const P=Number(x.dataset.wsCancelSlot);if(!Number.isInteger(P)||P<1)return;const j=e.sim.cancelWorkshopQueueSlot(a.uid,P);j.ok||e.showToast(j.msg,"⚠️"),te(e),e.refreshHeader()})}),t.querySelector("#btnInspExpandWsSlot")?.addEventListener("click",()=>{const x=e.sim.expandWorkshopQueueSlot(a.uid);x.ok||e.showToast(x.msg,"🪙"),te(e),e.refreshHeader()}),t.querySelector("#btnRepairRide")?.addEventListener("click",()=>{e.sim.repairBuilding(a.uid),te(e)}),t.querySelector("#btnAutoLoopCoaster")?.addEventListener("click",()=>{e.sim.autoBuildCoasterForStation(a.uid),te(e)}),t.querySelector("#btnEnterRideCam")?.addEventListener("click",()=>{e.rideCamUid=a.uid,e.inspectSelection=null,te(e),e.refreshFloatingBanner(),e.showToast(`🎥 Đang ngồi thử trên "${g.name}"! Nhấn Esc hoặc nút Rời Tàu để thoát.`,"🎢")}),t.querySelector("#btnInspOpenWorkshop")?.addEventListener("click",()=>{e.openWorkshopDialog("brew")}),t.querySelector("#btnInspFireworks")?.addEventListener("click",()=>{e.sim.launchFireworksShow(10),e.showToast("🎆 Rồng Lửa bay vút lên bầu trời đêm!","🎆")}),t.querySelector("#btnFeedBeast")?.addEventListener("click",()=>{e.sim.feedCreature(a.uid),te(e)}),t.querySelector("#btnInspOpenSuitcase")?.addEventListener("click",()=>{e.openSuitcaseDialog("care",a.uid)}),t.querySelector("#btnInspOpenHoneydukesMatch3")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openMatch3Dialog()}),t.querySelector("#btnInspOpenOwlOrders")?.addEventListener("click",()=>{e.inspectSelection=null,e.activeQuestTab="orders",e.refreshAll(),e.renderQuestDialog(),e.root.querySelector("#questDialog")?.showModal()}),t.querySelector("#btnInspOpenFeastMarquee")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openHarvestFeastDialog()}),t.querySelector("#btnInspOpenNeighbors")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openNeighborDialog("friends")}),t.querySelector("#btnInspTogglePlotLock")?.addEventListener("click",()=>{const x=Nn(e.sim,a.uid);e.showToast(x.msg,x.locked?"🔒":"🔓"),te(e)}),t.querySelector("#btnInspOpenGardenScale")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("garden")}),t.querySelector("#btnInspOpenMineForge")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("mine")}),t.querySelector("#btnInspOpenLotusFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("lotus_lake")}),t.querySelector("#btnInspOpenSeaFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("cornish_sea")}),t.querySelector("#btnUpgStar")?.addEventListener("click",()=>{const x=e.sim.upgradeBuildingStar(a.uid);e.showToast(x.msg,x.ok?"🌟":"🪙"),te(e)}),t.querySelector("#btnMoveThis")?.addEventListener("click",()=>{oe(e),e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!1,e.movingBuildingUid=a.uid,e.rotation=a.rotation,e.inspectSelection=null,e.collapseBuildDock(),e.onStartMoveBuilding?.(a.uid),e.refreshAll(),e.showToast(`✋ Đang nhấc "${g.name}" — chạm ô đất mới trên bản đồ để đặt xuống!`,"✋")}),t.querySelector("#btnStashThis")?.addEventListener("click",()=>{const x=e.sim.stashBuilding(a.uid);x.ok&&(e.inspectSelection=null,e.refreshAll()),e.showToast(x.msg,x.ok?"📦":"⚠️")}),t.querySelector("#btnRotateThis")?.addEventListener("click",()=>{const x=e.sim.rotatePlacedBuilding(a.uid);if(!x.ok){e.showToast(x.reason??"Không thể xoay công trình tại vị trí này!","⚠️");return}e.rotation=x.newRotation??a.rotation,te(e),e.refreshHeader(),e.refreshDock(),e.showToast(`🔄 Đã xoay "${g.name}" (${(x.newRotation??0)*90}°)`,"🔄")}),t.querySelector("#btnDeleteThis")?.addEventListener("click",()=>{const x=e.sim.getRemovalLossText(a.gx,a.gy);x?e.askConfirm(x).then(R=>{R&&U()}):U()});const U=()=>{e.sim.beginBuildStroke();let x=!1;try{x=e.sim.removeAtTile(a.gx,a.gy)}finally{e.sim.commitBuildStroke()}x&&(e.inspectSelection=null,e.refreshAll(),e.showToast(`🧹 Đã xóa "${g.name}" (có thể bấm ↶ Hoàn tác trong Xây Dựng nếu nhầm).`,"🧹"))};return}if(e.inspectSelection.kind==="staff"){delete t.dataset.inspSig;const n=e.inspectSelection.id,a=e.sim.staff.find(r=>r.id===n);if(!a){e.inspectSelection=null,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const g=e.sim.state.staffPatrolZones?.[a.id]??a.patrolZoneId??"all",o=new Set(e.sim.state.unlockedZones);t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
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
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,te(e)}),t.querySelector("#selInspPatrolZone")?.addEventListener("change",r=>{const c=r.currentTarget.value;e.sim.setStaffPatrolZone(a.id,c),e.showToast(`Đã phân công ${a.name}.`,"📍")}),t.querySelector("#btnPickInspStaff")?.addEventListener("click",()=>{oe(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:a.id,label:a.name},e.inspectSelection=null,e.refreshAll()});return}if(e.inspectSelection.kind==="zone"){delete t.dataset.inspSig;const n=ia(e.inspectSelection.zoneId),a=hs(n),g=n.unlockCost>0?` · ${n.unlockCost.toLocaleString("vi-VN")} Sickle`:"",o=e.sim.state.level>=n.unlockLevel||e.sim.state.sandboxMode;t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div>
            <div class="hs-insp-title">${p(n.name)}</div>
            <div class="hs-insp-meta">Cấp ${n.unlockLevel} · 🌟 ${a}${g}</div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>
        <button id="btnConfirmUnlockZone" type="button" class="brass-btn ${o?"gold-cta":""}" style="width:100%;">Mở khu vực · 🌟 ${a}${g}</button>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,te(e)}),t.querySelector("#btnConfirmUnlockZone")?.addEventListener("click",()=>{const r=e.sim.unlockZone(n.id);e.showToast(r.msg,r.ok?"✨":"🔒"),r.ok&&(e.inspectSelection=null,e.refreshAll())})}}const mt=300,Zi=[1,2,3,4,5,6,7];function ws(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode;let a=0;for(const r of i.baskets)!r.fulfilled&&(n||e.sim.getFarmItemCount(r.itemId)>=r.qty)&&(a+=1);for(const r of la)!i.claimedRibbonTiers.includes(r.tier)&&(n||i.dailyRibbons>=r.ribbonsRequired)&&(a+=1);for(const r of ra)!i.claimedStampMilestones.includes(r.dayTarget)&&(n||i.calendarStamps>=r.dayTarget)&&(a+=1);const g=ca(s,n);let o=0;for(const r of s.slots)!!!(r.trashedUntilAt&&r.trashedUntilAt>t)&&(n||r.progress>=r.target)&&(o+=1);return a+=n?o:Math.min(o,g.dailyRemaining),a}function Ji(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode,a=Math.max(0,Math.floor(i.dailyRibbons??0)),g=Math.min(100,Math.round(a/mt*100)),o=i.dailyStampedDayKey===i.dayKey,r=la.map(w=>{const f=i.claimedRibbonTiers.includes(w.tier),T=n||a>=w.ribbonsRequired,E=!f&&T,u=f?"is-claimed":E?"is-ready":"is-locked",k=f?"✓ Đã nhận":E?"🎁 Nhận":`🔒 ${w.ribbonsRequired} 🎀`;return`
      <button
        type="button"
        class="hs-cf-ms-pill ${u}"
        data-cf-claim-ribbon="${w.tier}"
        ${E?"":"disabled"}
        title="${p(w.labelVi)}: ${p(w.rewardLabelVi)}"
      >
        <span class="hs-cf-ms-tier">${w.ribbonsRequired} 🎀 Ruy-băng</span>
        <span class="hs-cf-ms-rew">${p(w.rewardLabelVi)}</span>
        <span class="hs-cf-ms-cta">${k}</span>
      </button>
    `}).join(""),c=i.baskets.map(w=>{const f=le(w.itemId),T=e.sim.getFarmItemCount(w.itemId),E=!w.fulfilled&&(n||T>=w.qty),u=n?`∞/${w.qty}`:`${T}/${w.qty}`,k=w.fulfilled?'<span class="hs-cf-done-pill">✓ Đã giao xong</span>':E?`<button type="button" class="hs-cf-btn is-green" data-cf-fulfill-basket="${p(w.id)}">🎁 Giao Giỏ</button>`:`<button type="button" class="hs-cf-btn is-paper" data-cf-find-item="${p(w.itemId)}" title="Đi tới ruộng hoặc xưởng sản xuất ${p(f.name)}">→ Tìm nguồn</button>`;return`
        <article class="hs-cf-basket-card ${w.fulfilled?"is-done":E?"is-ready":""}">
          <div class="hs-cf-basket-head">
            <span class="hs-cf-basket-title">${p(w.titleVi)}</span>
            <span class="hs-cf-ribbon-tag">+${w.rewardRibbons} 🎀</span>
          </div>
          <div class="hs-cf-basket-item">
            <img src="${f.iconSrc}" alt="${p(f.name)}" class="hs-cf-basket-img" draggable="false" />
            <div class="hs-cf-basket-meta">
              <div class="hs-cf-basket-name">${p(f.name)}</div>
              <div class="hs-cf-basket-stock ${E||w.fulfilled?"is-ok":"is-lack"}">Kho: ${u}</div>
            </div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip">+🪙${w.rewardSickle} Sickle</span>
            <span class="hs-cf-rew-chip">+⭐${w.rewardXp}</span>
          </div>
          <div class="hs-cf-basket-cta">${k}</div>
        </article>
      `}).join(""),b=Zi.map(w=>{const f=w<=i.calendarStamps,T=!f&&w===i.calendarStamps+1,E=w===3||w===5||w===7;return`
      <div class="hs-cf-stamp-cell ${f?"is-stamped":""} ${T?"is-next":""} ${E?"is-milestone":""}" role="listitem">
        <span class="hs-cf-stamp-day">Ngày ${w}</span>
        <span class="hs-cf-stamp-mark" aria-hidden="true">${f?"✓":E?"🎁":"·"}</span>
      </div>
    `}).join(""),S=ra.map(w=>{const f=i.claimedStampMilestones.includes(w.dayTarget),T=!f&&(n||i.calendarStamps>=w.dayTarget);return`
      <div class="hs-cf-stamp-chest ${f?"is-claimed":T?"is-ready":"is-locked"}">
        <div class="hs-cf-stamp-chest-info">
          <div class="hs-cf-stamp-chest-title">🏆 Mốc Ngày ${w.dayTarget}</div>
          <div class="hs-cf-stamp-chest-rew">${p(w.rewardLabelVi)}</div>
        </div>
        ${f?'<span class="hs-cf-done-pill">✓ Đã mở</span>':`<button type="button" class="hs-cf-btn ${T?"is-gold":"is-muted"}" data-cf-claim-stamp="${w.dayTarget}" ${T?"":"disabled"}>${T?"🎁 Mở rương":`🔒 ${i.calendarStamps}/${w.dayTarget}`}</button>`}
      </div>
    `}).join(""),D=ca(s,n),l=s.slots.filter(w=>!(w.trashedUntilAt&&w.trashedUntilAt>t)).length,y=s.slots.filter(w=>!!!(w.trashedUntilAt&&w.trashedUntilAt>t)&&(n||w.progress>=w.target)).length,L=n?y:Math.min(y,D.dailyRemaining),H=s.slots.map(w=>{if(!!(w.trashedUntilAt&&w.trashedUntilAt>t)){const u=Math.max(1,Math.ceil((w.trashedUntilAt-t)/1e3));return`
          <article class="hs-mt-card is-trashed" data-mt-slot="${w.slotIndex}">
            <div class="hs-mt-head">
              <span class="hs-mt-slot-tag">Ô #${w.slotIndex+1}</span>
              <span class="hs-mt-cd-pill">⏳ <span data-mt-trash-end="${w.trashedUntilAt}">${ae(u)}</span></span>
            </div>
            <div class="hs-mt-trashed-copy">
              <strong>Đang đổi việc…</strong>
              <span>🧹 Miễn phí · 5p</span>
            </div>
          </article>
        `}const T=n||w.progress>=w.target,E=Math.min(100,Math.round(w.progress/Math.max(1,w.target)*100));return`
        <article class="hs-mt-card ${T?"is-ready":""}" data-mt-slot="${w.slotIndex}">
          <div class="hs-mt-head">
            <span class="hs-mt-slot-tag">Ô #${w.slotIndex+1}</span>
            <span class="hs-mt-prog-num ${T?"is-done":""}">${Math.min(w.progress,w.target)}/${w.target}</span>
          </div>
          <div class="hs-mt-title">${w.emoji} ${p(w.titleVi)}</div>
          <div class="hs-mt-bar" role="progressbar" aria-label="${p(w.titleVi)}" aria-valuemin="0" aria-valuemax="${w.target}" aria-valuenow="${Math.min(w.progress,w.target)}">
            <div class="hs-mt-bar-fill ${T?"is-done":""}" style="width:${E}%"></div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip is-ribbon">+${w.rewardRibbons} 🎀 Ruy-băng</span>
            <span class="hs-cf-rew-chip">+🪙${w.rewardSickle}</span>
            <span class="hs-cf-rew-chip">+⭐${w.rewardXp}</span>
          </div>
          <div class="hs-mt-actions">
            ${D.limitReached?'<span class="hs-mt-running-pill">⏳ Hẹn 00:00</span>':`${T?`<button type="button" class="hs-cf-btn is-green" data-mt-claim-slot="${w.slotIndex}">🎁 Nhận</button>`:'<span class="hs-mt-running-pill">Đang chạy song song</span>'}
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
          <span class="hs-cf-stamp-status ${o?"is-ok":""}" title="Giao ít nhất 1 giỏ mỗi ngày để đóng dấu lịch 7 ngày">${o?`✓ Tem ${i.calendarStamps}/7`:"📌 +1 giỏ → 1 tem"}</span>
        </div>
        <div class="hs-cf-basket-grid">${c}</div>

        <div class="hs-cf-subhead">
          <span>📅 Tem 7 Ngày (${i.calendarStamps}/7)</span>
          <span class="hs-cf-stamp-hint">🎁 Ngày 3 · 5 · 7</span>
        </div>
        <div class="hs-cf-stamp-strip" role="list" aria-label="Lịch đóng dấu 7 ngày Hội Chợ">${b}</div>
        <div class="hs-cf-stamp-chests">${S}</div>
      </div>

      <div class="hs-cf-card hs-mt-section">
        <div class="hs-cf-header">
          <div class="hs-cf-header-copy">
            <h3 class="hs-cf-title">⭐ Bảng Sự Kiện Đa Nhiệm (4 Ô)</h3>
            <div class="hs-cf-sub hs-glance-strip" title="Tối đa ${D.dailyLimit} việc Đa Nhiệm/ngày (làm mới lúc 00:00 giờ VN) · Đổi việc miễn phí mỗi 5 phút">
              <span class="hs-glance-chip ${D.limitReached?"is-gold":"is-ok"}">⭐ Hôm nay ${n?"∞":`${D.dailyClaimed}/${D.dailyLimit}`}</span>
              <span class="hs-glance-chip">⚡ ${l}/4 ô</span>
            </div>
          </div>
          <span class="hs-cf-badge-pill ${L>0?"is-ready":""}">
            ${D.limitReached?"⏳ 00:00":L>0?`🎁 ${L} sẵn sàng`:`Tổng xong: ${s.completedCount}`}
          </span>
        </div>
        ${D.limitReached?`<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${D.dailyLimit}/${D.dailyLimit} việc Đa Nhiệm hôm nay · Làm mới sau ${ae(ss(t))}</div>`:""}
        <div class="hs-mt-grid">${H}</div>
      </div>
    </section>
  `}function eo(e,t=Date.now()){const i=e.sim.getRiverBoatForecastInfo(t),s=!!e.sim.state.sandboxMode,n=i.boatArrivedAt+i.earlyBirdWindowSec*1e3,a=i.earlyBirdActive?`
      <div class="hs-boat-early-pill is-active">
        <span>⚡ Xuất Bến Sớm (${p(i.earlyBirdBonusLabelVi)})</span>
        <strong class="hs-boat-early-cd">⏳ <span data-boat-early-end="${n}">${ae(i.earlyBirdLeftSec)}</span></strong>
      </div>
    `:`
      <div class="hs-boat-early-pill is-expired" title="Đã qua khung Xuất Bến Sớm 2 giờ — chuyến kế tiếp sẽ mở lại thưởng +30% Sickle và +1 Phân Ủ">
        <span>⏳ Hết khung 2h · Chuyến sau: +30% 🪙 +1 🌿</span>
      </div>
    `,g=i.nextCargoPreview.map(r=>{const c=s||r.haveInBarn>=r.qtyRequired;return`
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
        <strong class="hs-boat-forecast-title">🗺️ Dự Báo Tàu #${i.nextTrainIndex}</strong>
        <span class="hs-boat-forecast-sub" title="Chuẩn bị sẵn hàng trong Kho Đỏ để ăn trọn thưởng Xuất Bến Sớm (+30% Sickle và +1 Phân Ủ)">⚡ Gom sớm → +30% 🪙 +1 🌿</span>
      </div>
      <div class="hs-boat-forecast-grid">${g}</div>
    </section>
  `;return{earlyBirdBannerHtml:a,forecastSectionHtml:o}}function $a(e,t,i){if(e.dataset.cfFulfillBasket){const s=t.sim.fulfillCountyFairBasket(e.dataset.cfFulfillBasket);return s.ok||t.showToast(s.msg,"📦"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges(),!0}if(e.dataset.cfFindItem){const s=e.dataset.cfFindItem;return t.root.querySelector("#harvestFeastDialog")?.close(),t.root.querySelector("#workshopDialog")?.close(),t.jumpToMissingFarmItem(s),!0}if(e.dataset.cfClaimRibbon){const s=Number(e.dataset.cfClaimRibbon);if(s===100||s===200||s===300){const n=t.sim.claimCountyFairRibbonMilestone(s);n.ok||t.showToast(n.msg,"🎁"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.cfClaimStamp){const s=Number(e.dataset.cfClaimStamp);if(s===3||s===5||s===7){const n=t.sim.claimCountyFairStampMilestone(s);n.ok||t.showToast(n.msg,"🏆"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtClaimSlot!==void 0){const s=Number(e.dataset.mtClaimSlot);if(Number.isInteger(s)){const n=t.sim.claimMultitaskSlot(s);n.ok||t.showToast(n.msg,"⭐"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtTrashSlot!==void 0){const s=Number(e.dataset.mtTrashSlot);if(Number.isInteger(s)){const n=t.sim.trashMultitaskSlot(s);n.ok||t.showToast(n.msg,"🧹"),i(),t.refreshHarvestFeastBadges()}return!0}return!1}function to(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cf-fulfill-basket], [data-cf-find-item], [data-cf-claim-ribbon], [data-cf-claim-stamp], [data-mt-claim-slot], [data-mt-trash-slot]").forEach(s=>{s.addEventListener("click",()=>{s.disabled||$a(s,t,i)})})}function so(e,t,i=Date.now()){if(t.sim.tickMultitaskBoard(i))return!0;let s=!1;return e.querySelectorAll("[data-mt-trash-end]").forEach(n=>{const a=Number(n.dataset.mtTrashEnd);if(!Number.isFinite(a))return;const g=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=ae(g),g<=0&&(s=!0)}),s}function Zs(e,t,i=Date.now()){let s=!1;return t.activeWorkshopTab==="market"?so(e,t,i):(t.activeWorkshopTab==="cargo"&&e.querySelectorAll("[data-boat-early-end]").forEach(n=>{const a=Number(n.dataset.boatEarlyEnd);if(!Number.isFinite(a))return;const g=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=ae(g),g<=0&&(s=!0)}),s)}const It="/game/trang-trai-hang-soc/sprites/";function ao(e,t=Date.now()){const i=e.sim,s=i.state,n=Ss(i),a=On(i,t),g=Vn(i,t),o=yi(t),r=i.getCurrentWeather(t),c=n.trophyHarvests.filter(f=>!f.locked),b=c.reduce((f,T)=>f+Rs(T.cropId,T.weightKg,T.variant,T.mutations,s.level),0),S=a.offers.map(f=>{const T=ye[f.cropId],E=!s.sandboxMode&&s.level<T.unlockLevel,u=!s.sandboxMode&&(!f.inStock||f.qtyLeft<=0),k=!E&&!u&&(s.sandboxMode||s.galleons>=f.unitCost);return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${wt(f.cropId)}" alt="${p(T.name)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${p(T.name)}</div>
              <div style="font-size:11px;opacity:0.82;">
                ${f.isRareMultiHarvest?"♻️ Thu nhiều vụ":"🌱 Một vụ"} · Còn <strong>${s.sandboxMode?"∞":f.qtyLeft}/${f.qtyTotal}</strong>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="brass-btn ${k?"gold-cta":""}"
            data-gg-buy-seed="${f.cropId}"
            ${E||u?"disabled":""}
            style="width:100%;padding:5px 8px;font-size:12px;"
          >
            ${E?`🔒 Mở ở Cấp ${T.unlockLevel}`:u?"Hết lô phiên này":`🪙 Mua 1 hạt (${s.sandboxMode?"0":f.unitCost.toLocaleString("vi-VN")} Sickle)`}
          </button>
        </div>
      `}).join(""),D=g.offers.map(f=>{const T=Ut[f.kind],E=n.gearInventory[f.kind]??0,u=!s.sandboxMode&&s.level<T.unlockLevel,k=!s.sandboxMode&&(!f.inStock||f.qtyLeft<=0),O=!u&&!k&&(s.sandboxMode||s.galleons>=f.unitCost),A=f.kind==="sprinkler_basic"||f.kind==="sprinkler_silver"||f.kind==="sprinkler_master"||f.kind==="lightning_rod"||f.kind==="star_caller";return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${It}${T.iconKey}.webp" alt="${p(T.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${p(T.nameVi)}</div>
              <div style="font-size:11px;opacity:0.82;">${p(T.descVi)}</div>
              <div style="font-size:11px;font-weight:700;color:#92400e;">Túi: ×${E} · Kho phiên: ${s.sandboxMode?"∞":f.qtyLeft}/${f.qtyTotal}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button
              type="button"
              class="brass-btn ${O?"gold-cta":""}"
              data-gg-buy-gear="${f.kind}"
              ${u||k?"disabled":""}
              style="flex:1;padding:5px 8px;font-size:12px;"
            >
              ${u?`🔒 Cấp ${T.unlockLevel}`:k?"Hết":`🪙 ${s.sandboxMode?"0":f.unitCost.toLocaleString("vi-VN")}`}
            </button>
            ${A&&(E>0||s.sandboxMode)?`<button type="button" class="brass-btn" data-gg-deploy-gear="${f.kind}" style="padding:5px 8px;font-size:12px;" title="Đặt nhanh cạnh luống đất">📍 Đặt ruộng</button>`:""}
          </div>
        </div>
      `}).join(""),l=n.placedGear.length===0?'<div style="font-size:12px;opacity:0.78;">Chưa đặt Vòi Phun / Cột Thu Sét / Đèn Sao Băng nào trên vườn. Mua ở Sạp Dụng Cụ rồi bấm "Đặt ruộng"!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${n.placedGear.map(f=>{const T=Ut[f.kind],E=f.expiresAt>0?ce(Math.max(0,Math.ceil((f.expiresAt-t)/1e3))):`${f.chargesLeft} lần`;return`<span class="hs-glance-chip is-ok">${p(T.nameVi)} (${f.gx},${f.gy}) · ${E}</span>`}).join("")}
        </div>`,y=n.trophyHarvests.length===0?`<div class="quest-card-mini" style="font-size:12px;opacity:0.84;">
          Tủ Quý đang trống. Khi thu hoạch cây có <strong>Đột Biến thời tiết</strong>, <strong>Biến Thể (Bạc/Hoàng Kim/Cầu Vồng)</strong> hoặc <strong>Quả Ngoại Cỡ</strong>, nông sản sẽ tự cân ký (kg) và trưng bày tại đây!
        </div>`:`<div class="grid-2col">
          ${n.trophyHarvests.map(f=>{const T=ye[f.cropId],E=Fn(f.variant,f.mutations),u=Rs(f.cropId,f.weightKg,f.variant,f.mutations,s.level),k=pa[f.variant],O=f.mutations.map(A=>`<span class="hs-glance-chip" style="border-color:${is[A].color};">${p(is[A].labelVi)}</span>`).join("");return`
                <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                  <div style="display:flex;align-items:flex-start;gap:8px;">
                    <img src="${wt(f.cropId)}" alt="${p(T.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                        <span class="hs-card-title" style="font-size:13px;">${p(T.name)}</span>
                        <span style="font-size:11px;font-weight:700;color:#b45309;">${f.weightKg.toFixed(2)} kg</span>
                      </div>
                      <div class="hs-glance-strip" style="margin-top:4px;">
                        <span class="hs-glance-chip is-gold">${p(Gn(f.sizeRank))}</span>
                        ${f.variant!=="normal"?`<span class="hs-glance-chip is-gold">${p(k.labelVi)} ×${k.mult}</span>`:""}
                        <span class="hs-glance-chip">Hệ số ×${E}</span>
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
        </div>`,L=zn.filter(f=>(n.gearInventory[f]??0)>0),H=L.length>0?L.map(f=>`${Ut[f].nameVi} ×${n.gearInventory[f]}`).join(" · "):"Chưa có dụng cụ dự trữ",w=Object.values(n.cropMaxWeightKg).reduce((f,T)=>Math.max(f,Number(T)||0),0);return`
    <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="hs-card-title">✨ Quầy Cân Đột Biến &amp; Sạp Hạt 5 Phút (Grow a Garden)</div>
        <div style="font-size:12px;opacity:0.84;">
          Thời tiết: <strong>${p(r.labelVi)}</strong> ·
          ${o.active?`<strong style="color:#7c3aed;">☄️ Mưa Sao Băng đang rơi (${ae(o.remainingSec)})!</strong>`:`Đổi kho Sạp Hạt &amp; Dụng Cụ sau <strong>${ae(a.remainingSec)}</strong>`}
        </div>
      </div>
      <div class="hs-glance-strip">
        <span class="hs-glance-chip is-gold">⚖️ Kỷ lục: ${w.toFixed(2)} kg</span>
        <span class="hs-glance-chip">✨ Đột biến: ${n.totalMutationsHarvested}</span>
        <span class="hs-glance-chip">🏆 Ngoại cỡ: ${n.totalGiantHarvests}</span>
      </div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🏆 Tủ Nông Sản Quý &amp; Quầy Cân (${n.trophyHarvests.length}/${Un})</div>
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
        <span class="hs-glance-chip">⏱️ Làm mới sau ${ae(a.remainingSec)}</span>
      </div>
      <div class="grid-2col">${S}</div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">⚡ Tiệm Dụng Cụ &amp; Vòi Phun (${n.placedGear.length}/${jn} đang đặt)</div>
        <span style="font-size:11px;opacity:0.82;">${p(H)}</span>
      </div>
      <div class="grid-2col" style="margin-bottom:8px;">${D}</div>
      ${l}
    </div>
  `}function no(e,t=Date.now()){const i=e.sim,s=i.state,n=ga(i),a=Ss(i),g=Wn(i,t),o=ma(n),r=Math.max(0,Math.min(100,Math.round(g.current/Math.max(1,o)*100))),c=Math.max(0,Math.ceil((Kn-(t-n.lastHotSpringAt))/1e3)),b=s.sandboxMode||c<=0,S=s.sandboxMode||s.unlockedZones.includes("ho_sen_ngoc")||s.level>=12,D=Ns.map(d=>{const h=jt[d],m=n.ores[d]??0;return`
      <span class="hs-glance-chip ${m>0?"is-gold":""}">
        <img src="${It}ui_icon_mineral_ore.webp" alt="${p(h.nameVi)}" style="width:16px;height:16px;vertical-align:middle;" />
        ${p(h.nameVi)}: <strong>×${m}</strong>
      </span>
    `}).join(""),l=Object.keys(Os).filter(d=>s.sandboxMode||i.getFarmItemCount(d)>0).slice(0,4),y=l.length>0?l.map(d=>{const h=Fe[d],m=Os[d]??20,M=i.getFarmItemCount(d);return`
              <button type="button" class="brass-btn" data-hm-eat-dish="${d}" style="padding:4px 8px;font-size:12px;">
                🥧 ${p(h.name)} (+${m}⚡ · ×${s.sandboxMode?"∞":M})
              </button>
            `}).join(""):'<span style="font-size:11px;opacity:0.78;">Nấu đặc sản ở Lò Bánh / Quán Biển để ăn hồi Thể Lực Hầm Mỏ!</span>',L=Object.keys(Vs).map(d=>{const h=n.powerBerries.includes(d),m=Vs[d];return`
        <span class="hs-glance-chip ${h?"is-ok":""}" title="${p(m.hintVi)}">
          <img src="${It}ui_icon_power_berry.webp" alt="${p(m.nameVi)}" style="width:15px;height:15px;vertical-align:middle;opacity:${h?"1":"0.35"};" />
          ${h?"✓ ":""}${p(m.nameVi)}
        </span>
      `}).join(""),H=Qn.map(d=>{const h=Xn[d],m=n.toolTiers[d],M=vi(m),I=hi(m),B=!!M&&(s.sandboxMode||s.galleons>=(M?.sickleCost??0)&&(!M?.oreId||(n.ores[M.oreId]??0)>=M.oreQty));return`
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <img src="${It}${h.iconKey}.webp" alt="${p(h.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
          <div style="flex:1;min-width:0;">
            <div class="hs-card-title" style="font-size:13px;">${p(h.nameVi)}</div>
            <div style="font-size:12px;font-weight:700;color:#b45309;">${p(Yn[m])} ${d!=="fishing_rod"?`· Vùng ${I.labelVi}`:""}</div>
            <div style="font-size:11px;opacity:0.82;">${p(h.benefitSummaryVi)}</div>
          </div>
        </div>
        ${M?`<button type="button" class="brass-btn ${B?"gold-cta":""}" data-hm-upgrade-tool="${d}" style="width:100%;padding:5px 8px;font-size:12px;">
                🔨 ${p(M.labelVi)} (${s.sandboxMode?"0":M.sickleCost.toLocaleString("vi-VN")} Sickle${M.oreId?` + ${M.oreQty} ${p(jt[M.oreId].nameVi)}`:""})
              </button>`:'<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;">✓ Đạt cấp Thần Khí Tối Thượng!</div>'}
      </div>
    `}).join(""),w=Object.keys(ye).filter(d=>s.sandboxMode||i.getFarmItemCount(d)>0).slice(0,4),f=w[0]??"ottery_wheat",T=ye[f],E=n.shippingBin.length===0?'<div style="font-size:12px;opacity:0.78;">Thùng Xuất Hàng đang trống. Bỏ nông sản hoặc quặng vào để chốt sổ cuối ngày (+15% giá bán Sickle)!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          ${n.shippingBin.map(d=>`<span class="hs-glance-chip is-gold">${p(d.labelVi)} ×${d.qty} (${(d.qty*d.unitSickle).toLocaleString("vi-VN")} Sickle)</span>`).join("")}
        </div>`,u=[];for(const d of w.slice(0,3))u.push({id:d,label:ye[d].name,qty:i.getFarmItemCount(d)});for(const d of Ns){const h=n.ores[d]??0;if((h>0||s.sandboxMode)&&(u.push({id:d,label:jt[d].nameVi,qty:h}),u.length>=5))break}const k=Zn(i),O=a.trophyHarvests[0]??null,A=ba.slice(0,6).map(d=>{const h=d.id,m=Jn(i,h),M=ei(i,h),I=ti[h],B=[3,6,10].find(z=>!n.claimedHeartEvents.includes(`${h}:${z}`)),V=!!(B&&(s.sandboxMode||m>=B));return`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <div>
            <div class="hs-card-title" style="font-size:13px;">
              ${p(d.nameVi)} ${M?'<span class="hs-glance-chip is-gold">🎁 Sinh nhật ×3!</span>':""}
            </div>
            <div style="font-size:11px;opacity:0.84;">
              ❤ ${m}/10 Tim ${I?`· ${p(I.heartPerkVi)}`:""}
            </div>
          </div>
          ${B?`<button type="button" class="brass-btn ${V?"gold-cta":""}" data-hm-heart-event="${h}:${B}" ${V?"":"disabled"} style="padding:4px 8px;font-size:11px;">
                  ❤ Mở Sự Kiện ${B} Tim
                </button>`:'<span class="hs-glance-chip is-ok">✓ Đủ 10 Tim</span>'}
        </div>
      `}).join("");return`
    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
        <div class="hs-card-title">⛏ Hầm Mỏ 2 Tầng &amp; Thể Lực Hầm Mỏ (Harvest Moon)</div>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip is-gold">⚡ Thể lực: ${g.current}/${o}</span>
          <span class="hs-glance-chip">⛏ Đã đào: ${n.totalOresMined} quặng</span>
        </div>
      </div>
      <div class="quest-bar" style="height:9px;margin-bottom:8px;">
        <div class="quest-bar-fill" style="width:${r}%;"></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" class="brass-btn gold-cta" data-hm-mine="spring_mine" style="flex:1;padding:6px 10px;font-size:12px;">
          ⛏ Đào Mỏ Mùa Xuân · Tầng ${n.springMineFloor} (−${Fs}⚡)
        </button>
        <button type="button" class="brass-btn ${S?"gold-cta":""}" data-hm-mine="lake_abyss_mine" ${S?"":"disabled"} style="flex:1;padding:6px 10px;font-size:12px;">
          ${S?`❄️ Đào Mỏ Hồ Băng · Tầng ${n.lakeMineFloor} (−${Fs}⚡)`:"🔒 Mỏ Hồ Băng (Mở Hồ Sen Cấp 12)"}
        </button>
        <button type="button" class="brass-btn ${b?"gold-cta":""}" data-hm-hotspring="1" ${b?"":"disabled"} style="padding:6px 10px;font-size:12px;">
          💧 ${b?"Ngâm Suối Nước Nóng (+50%⚡)":`Suối chờ ${ce(c)}`}
        </button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${D}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${y}</div>
      <div style="font-size:11px;font-weight:700;margin-bottom:4px;">🍓 Quả Sức Mạnh (${n.powerBerries.length}/5 · mỗi quả +20 Thể Lực tối đa):</div>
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
            Tổng đã xuất: <strong>${n.totalShippedItems} món</strong> · <strong>${n.totalShippedSickle.toLocaleString("vi-VN")} Sickle</strong>
            ${n.lastShippingSummary?` · Lần gần nhất: +${n.lastShippingSummary.totalSickle.toLocaleString("vi-VN")} Sickle`:""}
          </div>
          ${E}
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
            ${u.map(d=>`<button type="button" class="brass-btn" data-hm-ship-add="${d.id}" style="padding:4px 8px;font-size:11px;">+1 ${p(d.label)} (×${s.sandboxMode?"∞":d.qty})</button>`).join("")}
          </div>
        </div>
        <button type="button" class="owl-green-send-btn" data-hm-ship-settle="1" ${n.shippingBin.length===0?"disabled":""} style="width:100%;padding:7px 10px;font-size:12px;">
          🪙 Chốt Sổ Xuất Hàng (${n.shippingBin.reduce((d,h)=>d+h.qty*h.unitSickle,0).toLocaleString("vi-VN")} Sickle)
        </button>
      </div>

      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">🪷 Hồ Tiên Sen Ngọc &amp; 🌱 Máy Ép Hạt</div>
          <div style="font-size:12px;opacity:0.84;margin:4px 0;">
            Lễ vật dâng Hồ Tiên: <strong>${n.goddessOfferingsCount}/10</strong> (đủ 10 nhận Quả Sức Mạnh Hồ Tiên!)
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="brass-btn gold-cta" data-hm-goddess-offer="${f}" style="flex:1;padding:5px 8px;font-size:12px;">
              🪷 Dâng 1 ${p(T.name)}
            </button>
            <button type="button" class="brass-btn" data-hm-seedmaker-crop="${f}" style="flex:1;padding:5px 8px;font-size:12px;">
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
          data-hm-enter-contest="${O?`trophy:${O.id}`:`crop:${f}`}"
          style="width:100%;padding:6px 10px;font-size:12px;"
        >
          🏆 Dự Thi Bằng ${O?p(ye[O.cropId].name)+` (${O.weightKg.toFixed(1)}kg)`:p(T.name)}
        </button>
      </div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:6px;">❤ Dân Làng 10 Tim &amp; Sinh Nhật Bốn Mùa (Tặng quà ngày sinh nhật ×3 Tim!)</div>
      <div class="grid-2col">${A}</div>
    </div>
  `}function io(e,t,i){const s=t.sim;if(e.dataset.ggBuySeed){const n=si(s,e.dataset.ggBuySeed);return t.showToast(n.msg,n.ok?"🌱":"🪙"),i(),t.refreshHeader(),!0}if(e.dataset.ggBuyGear){const n=ai(s,e.dataset.ggBuyGear);return t.showToast(n.msg,n.ok?"⚡":"🪙"),i(),t.refreshHeader(),!0}if(e.dataset.ggDeployGear){const n=e.dataset.ggDeployGear;if(n==="sprinkler_basic"||n==="sprinkler_silver"||n==="sprinkler_master"||n==="lightning_rod"||n==="star_caller"){const a=ni(s,n);t.showToast(a.msg,a.ok?"📍":"⚠️"),i()}return!0}if(e.dataset.ggLockTrophy){const n=ii(s,e.dataset.ggLockTrophy);return t.showToast(n.msg,n.locked?"🔒":"🔓"),i(),!0}if(e.dataset.ggSellTrophy){const n=oi(s,e.dataset.ggSellTrophy);return t.showToast(n.msg,n.ok?"🪙":"🔒"),i(),t.refreshHeader(),!0}if(e.dataset.ggSellAll){const n=li(s);return t.showToast(n.msg,n.ok?"🪙":"🔒"),i(),t.refreshHeader(),!0}if(e.dataset.ggSeedmakerTrophy&&e.dataset.ggSeedmakerCrop){const n=Gs(s,e.dataset.ggSeedmakerCrop,e.dataset.ggSeedmakerTrophy);return t.showToast(n.msg,n.ok?"🌱":"⚠️"),i(),!0}if(e.dataset.ggContestTrophy){const n=Wt(s,{trophyId:e.dataset.ggContestTrophy});return t.showToast(n.msg,n.ok?"🏆":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmMine){const n=ri(s,e.dataset.hmMine);return t.showToast(n.msg,n.ok?"⛏":"⚡"),i(),t.refreshHeader(),!0}if(e.dataset.hmHotspring){const n=ci(s);return t.showToast(n.msg,n.ok?"💧":"⏱️"),i(),!0}if(e.dataset.hmEatDish){const n=di(s,e.dataset.hmEatDish);return t.showToast(n.msg,n.ok?"🥧":"⚠️"),i(),!0}if(e.dataset.hmUpgradeTool){const n=pi(s,e.dataset.hmUpgradeTool);return t.showToast(n.msg,n.ok?"🔨":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmShipAdd){const n=gi(s,e.dataset.hmShipAdd,1);return t.showToast(n.msg,n.ok?"📦":"⚠️"),i(),!0}if(e.dataset.hmShipSettle){const n=mi(s);return t.showToast(n.msg,n.ok?"🪙":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmGoddessOffer){const n=bi(s,e.dataset.hmGoddessOffer);return t.showToast(n.msg,n.ok?"🪷":"⚠️"),i(),!0}if(e.dataset.hmSeedmakerCrop){const n=Gs(s,e.dataset.hmSeedmakerCrop);return t.showToast(n.msg,n.ok?"🌱":"⚠️"),i(),!0}if(e.dataset.hmEnterContest){const n=e.dataset.hmEnterContest,a=n.startsWith("trophy:")?Wt(s,{trophyId:n.slice(7)}):Wt(s,{cropId:n.slice(5)});return t.showToast(a.msg,a.ok?"🏆":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmHeartEvent){const[n,a]=e.dataset.hmHeartEvent.split(":"),g=Number(a),o=ui(s,n,g);return t.showToast(o.msg,o.ok?"❤":"⚠️"),i(),t.refreshHeader(),!0}return!1}function cs(e,t){t&&(e.activeWorkshopTab=t),se(e);const i=e.root.querySelector("#workshopDialog");i.open||i.showModal()}function oo(e,t,i){e.collapseBuildDock(),ft(e),oe(e),e.inspectSelection=null,e.pendingSowPlotUid=i??null,e.seedTrayOpen=!0,t&&(e.activeSeedCropId=t),e.refreshAll()}function rt(e){e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null}function nl(e){e.seedTrayOpen?(rt(e),e.refreshAll()):oo(e,e.activeSeedCropId??void 0)}function lo(e,t,i){e.collapseBuildDock(),rt(e),oe(e),e.inspectSelection=null,e.pendingStockPastureUid=i??null,e.pastureTrayOpen=!0,t&&(e.activePastureAnimalId=t),e.refreshAll()}function ft(e){e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null}function il(e){e.pastureTrayOpen?(ft(e),e.refreshAll()):lo(e,e.activePastureAnimalId??void 0)}function ro(e){const t=e.root.querySelector("#seedBrushTray"),i=e.root.querySelector("#btnOpenSeedSilo");if(i){const u=e.seedTrayOpen||!!e.activeSeedCropId;i.dataset.active=String(u),i.setAttribute("aria-pressed",String(u))}if(!t)return;if(e.photoModeActive||!e.seedTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(u=>Y(u.itemId)?.isFarmlandPlot&&!u.cropId&&Date.now()>=u.constructEndsAt).length,n=e.sim.state.buildings.filter(u=>Y(u.itemId)?.isFarmlandPlot).length,a=e.activeSeedCropId?ye[e.activeSeedCropId]:null,o=Object.values(ye).sort((u,k)=>u.unlockLevel-k.unlockLevel||u.growSec-k.growSec).filter(u=>e.seedFilterMode==="flowers"?!!u.isFlowerCrop:e.seedFilterMode==="crops"?!u.isFlowerCrop:!0),r=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(u=>`
          <button
            type="button"
            class="seed-filter-pill ${e.seedFilterMode===u.id?"active":""}"
            data-seed-filter="${u.id}"
            aria-pressed="${e.seedFilterMode===u.id}"
          >${u.label}</button>
        `).join(""),c=o.map(u=>{const k=!e.sim.state.sandboxMode&&e.sim.state.level<u.unlockLevel,O=e.activeSeedCropId===u.id,A=e.sim.getPlantableSeedCount(u.id),d=e.sim.state.cropMastery?.[u.id]??0,h=Bt(0,!1,d,u.growSec).growSec,m=ce(h);return`
          <div class="seed-card-slot ${k?"locked":""} ${O?"selected":""} ${!k&&A<=0?"out-of-seeds":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${k?"locked":""} ${O?"selected":""} ${!k&&A<=0?"out-of-seeds":""}"
              data-seed-brush="${u.id}"
              aria-pressed="${O}"
              ${k?"disabled":""}
            >
              <span class="seed-card-seed-badge ${k?"is-locked":A>0?"has-seed":"no-seed"}">
                ${k?`Cấp ${u.unlockLevel}`:`×${A}`}
              </span>
              <img src="${wt(u.id)}" alt="${p(u.name)}" class="seed-card-img" />
              <span class="seed-card-name">${p(u.name)}</span>
              <span class="seed-card-meta">${m}${u.multiHarvest?" · ♻️":""}</span>
            </button>
            ${k?"":`<button type="button" class="seed-card-add-btn" data-acquire-seed="${u.id}" aria-label="Mua 1 hạt ${p(u.name)} (${u.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${p(u.name)} (${u.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":u.seedCost.toLocaleString("vi-VN")}</button>`}
          </div>
        `}).join(""),b=t.querySelector(".seed-tray-scroll")?.scrollLeft??0;t.innerHTML=`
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
          <div class="seed-filter-bar" role="group" aria-label="Bộ lọc nhóm hạt giống">${r}</div>
          <div class="seed-tray-actions">
            ${e.pendingSowPlotUid&&e.sim.state.buildings.some(u=>u.uid===e.pendingSowPlotUid&&!u.isIndestructible)?'<button id="btnSeedTrayMovePlot" type="button" class="brass-btn" title="Nhấc dời thửa đất này">Dời ô</button>':""}
            <button id="btnSeedTrayPlantAll" type="button" class="brass-btn" title="Gieo hạt giống đã chọn vào tất cả ô đất trống">Gieo tất cả</button>
            ${e.sim.ensureFarmBarn().lastPlantedCropId?'<button id="btnSeedTrayReplantLast" type="button" class="brass-btn" title="Gieo lại hạt giống vụ trước trên các ô đất trống">🌱 Gieo lại</button>':""}
            <button id="btnSeedTrayWaterAll" type="button" class="brass-btn" title="Tưới tất cả luống đang lớn chưa được tưới">Tưới tất cả</button>
            <button id="btnSeedTrayHarvestAll" type="button" class="brass-btn gold-cta" title="Gặt tất cả luống đã chín vàng">Gặt tất cả</button>
            <button id="btnSeedTrayBuyPlot" type="button" class="brass-btn" title="Đặt Thửa Đất (${(Y("farmland_plot")?.cost??3e3).toLocaleString("vi-VN")} Sickle)">
              + Đất 🪙${(Y("farmland_plot")?.cost??3e3).toLocaleString("vi-VN")}
            </button>
            <button id="btnSeedTrayBuyFlowerGarden" type="button" class="brass-btn" title="Đặt Vườn Hoa (${(Y("burrow_flower_garden")?.cost??5500).toLocaleString("vi-VN")} Sickle)">
              + Vườn 🪙${(Y("burrow_flower_garden")?.cost??5500).toLocaleString("vi-VN")}
            </button>
          </div>
        </div>
      </div>
      <div class="seed-tray-scroll">${c}</div>
    `;const S=t.querySelector(".seed-tray-scroll");S&&b>0&&(S.scrollLeft=b);const D=Date.now(),l=e.sim.state.buildings.filter(u=>Y(u.itemId)?.isFarmlandPlot),y=l.map(u=>u.uid),L=l.filter(u=>u.cropId&&u.cropReadyAt&&D>=u.cropReadyAt),H=l.filter(u=>u.cropId&&u.cropReadyAt&&D<u.cropReadyAt&&!u.cropWateredBoost),w=l.filter(u=>!u.cropId&&Date.now()>=u.constructEndsAt),f=t.querySelector("#btnSeedTrayPlantAll"),T=t.querySelector("#btnSeedTrayWaterAll"),E=t.querySelector("#btnSeedTrayHarvestAll");if(f){const u=w.length;f.disabled=u===0,f.textContent=`Gieo tất cả${u?` (${u})`:""}`,f.addEventListener("click",()=>{const k=e.activeSeedCropId;if(!k){e.showToast("🌱 Chọn một hạt giống trước để Gieo Tất Cả!","🪄");return}const O=e.sim.batchPlantCropPlots(w.map(A=>A.uid),k);e.showToast(O.msg,O.ok?"🌱":"🪄"),e.activeSeedCropId=null,e.refreshAll()})}if(T){const u=H.length;T.disabled=u===0,T.textContent=`Tưới tất cả${u?` (${u})`:""}`,T.addEventListener("click",()=>{const k=e.sim.batchWaterCropPlots(y);e.showToast(k.msg,k.ok?"💧":"🌱"),e.refreshAll()})}if(E){const u=L.length;E.disabled=u===0,E.textContent=`Gặt tất cả${u?` (${u})`:""}`,E.addEventListener("click",()=>{const k=e.sim.batchHarvestCropPlots(y);e.showToast(k.msg,k.ok?"🌾":"🌱"),e.refreshAll()})}t.querySelector("#btnSeedTrayReplantLast")?.addEventListener("click",()=>{const u=e.sim.batchReplantLastCrops();e.showToast(u.msg,u.ok?"🌱":"🪙"),e.refreshAll()}),t.querySelectorAll("[data-seed-filter]").forEach(u=>{u.addEventListener("click",k=>{k.stopPropagation();const O=u.dataset.seedFilter;(O==="all"||O==="flowers"||O==="crops")&&(e.seedFilterMode=O,ro(e))})}),t.querySelectorAll("[data-acquire-seed]").forEach(u=>{u.addEventListener("click",k=>{k.stopPropagation();const O=u.dataset.acquireSeed,A=e.sim.buyCropSeedWithGold(O,1);e.showToast(A.msg,A.ok?"🌱":"🪙"),A.ok&&(e.activeSeedCropId=O,e.refreshAll())})}),t.querySelector("#btnSeedTrayOpenQuiz")?.addEventListener("click",()=>{const u=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null),k=e.activeSeedCropId??"ottery_wheat";e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(k,u)}),t.querySelectorAll("[data-seed-brush]").forEach(u=>{u.addEventListener("click",()=>{const k=u.dataset.seedBrush,O=ye[k],A=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(!e.sim.state.sandboxMode&&e.sim.getPlantableSeedCount(k)<=0){e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(k,A);return}if(e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,A){const d=e.sim.state.buildings.find(h=>h.uid===A);if(d&&Y(d.itemId)?.isFarmlandPlot&&!d.cropId){const h=e.sim.plantCropOnPlot(d.uid,k);if(h.needSeedAcquire){e.activeSeedCropId=null,e.refreshAll(),e.openSeedQuizDialog(k,d.uid);return}const m=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(k)>0;e.activeSeedCropId=h.ok&&m?k:null,e.showToast(h.msg,h.ok?"🌱":"🪙"),e.refreshAll();return}}e.activeSeedCropId=k,e.refreshAll(),e.showToast(`${O.name} · ${e.sim.getPlantableSeedCount(k)} giống (gieo 1 thu 2)`,O.emoji)})}),t.querySelector("#btnSeedTrayMovePlot")?.addEventListener("click",()=>{const u=e.pendingSowPlotUid,k=u?e.sim.state.buildings.find(A=>A.uid===u):void 0;if(!k||k.isIndestructible)return;const O=Y(k.itemId);rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=k.uid,e.rotation=k.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${O?.name??"Thửa đất"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnSeedTrayBuyPlot")?.addEventListener("click",()=>{const u=Y("farmland_plot");u&&(rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=u,e.refreshAll(),e.showToast(`Thửa đất · ${u.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌱"))}),t.querySelector("#btnSeedTrayBuyFlowerGarden")?.addEventListener("click",()=>{const u=Y("burrow_flower_garden");u&&(rt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=u,e.refreshAll(),e.showToast(`Vườn hoa · ${u.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌸"))}),t.querySelector("#btnSeedTrayOpenGardenShop")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),cs(e,"garden")}),t.querySelector("#btnSeedTrayOpenBarn")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),cs(e,"barn")}),t.querySelector("#btnCloseSeedTray")?.addEventListener("click",()=>{const u=e.activeSeedCropId;if(u&&(e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(u)>0)){const k=e.pendingSowPlotUid;if(e.seedTrayOpen=!1,e.pendingSowPlotUid=null,k){const O=e.sim.state.buildings.find(A=>A.uid===k);if(O&&Y(O.itemId)?.isFarmlandPlot&&!O.cropId){const A=e.sim.plantCropOnPlot(O.uid,u),d=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(u)>0;e.activeSeedCropId=A.ok&&d?u:null,e.showToast(A.msg,A.ok?"🌱":"🪙")}}e.refreshAll();return}rt(e),e.refreshAll()})}function ol(e){const t=e.root.querySelector("#pastureBrushTray"),i=e.root.querySelector("#btnOpenPastureTray");if(i){const l=e.pastureTrayOpen||!!e.activePastureAnimalId;i.dataset.active=String(l),i.setAttribute("aria-pressed",String(l))}if(!t)return;if(e.photoModeActive||!e.pastureTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(l=>Y(l.itemId)?.isAnimalPasturePlot&&!l.pastureAnimalId&&Date.now()>=l.constructEndsAt).length,n=e.sim.state.buildings.filter(l=>Y(l.itemId)?.isAnimalPasturePlot).length,a=e.activePastureAnimalId?Re[e.activePastureAnimalId]:null,g=Object.values(Re).map(l=>{const y=!e.sim.state.sandboxMode&&e.sim.state.level<l.unlockLevel,L=e.activePastureAnimalId===l.id;return`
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
              <span class="seed-card-meta">${ce(l.cycleSec)} · +🪙${l.sellValue}</span>
            </button>
          </div>
        `}).join("");t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?p(a.name):"Chăn Thả"}</span>
            <span class="seed-tray-sub">Trống ${s}/${n}</span>
          </div>
          <button id="btnPastureTrayBuyPlot" type="button" class="brass-btn" title="Đặt Đồng Cỏ (${(Y("burrow_animal_pasture")?.cost??4500).toLocaleString("vi-VN")} Sickle)">
            + Đồng cỏ 🪙${(Y("burrow_animal_pasture")?.cost??4500).toLocaleString("vi-VN")}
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
    `;const o=e.sim.state.buildings.filter(l=>Y(l.itemId)?.isAnimalPasturePlot).map(l=>l.uid),r=t.querySelector("#btnPastureFeedAll"),c=t.querySelector("#btnPastureCollectAll"),b=Date.now(),S=e.sim.state.buildings.filter(l=>Y(l.itemId)?.isAnimalPasturePlot&&l.pastureAnimalId&&l.pastureReadyAt&&b<l.pastureReadyAt&&!l.pastureFedBoost).length,D=e.sim.state.buildings.filter(l=>Y(l.itemId)?.isAnimalPasturePlot&&l.pastureAnimalId&&l.pastureReadyAt&&b>=l.pastureReadyAt).length;r&&(r.disabled=S===0,r.textContent=`Cho ăn tất cả${S?` (${S})`:""}`,r.addEventListener("click",()=>{const l=e.sim.batchFeedAnimalPastures(o);e.showToast(l.msg,l.ok?"🌾":"✨"),e.refreshAll()})),c&&(c.disabled=D===0,c.textContent=`Thu hoạch tất cả${D?` (${D})`:""}`,c.addEventListener("click",()=>{const l=e.sim.batchHarvestAnimalPastures(o);e.showToast(l.msg,l.ok?"🐾":"✨"),e.refreshAll()})),t.querySelectorAll("[data-pasture-brush]").forEach(l=>{l.addEventListener("click",()=>{const y=l.dataset.pastureBrush,L=Re[y];if(!L)return;const H=e.pendingStockPastureUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(e.pendingStockPastureUid=null,e.pastureTrayOpen=!1,e.inspectSelection=null,H){const w=e.sim.state.buildings.find(f=>f.uid===H);if(w&&Y(w.itemId)?.isAnimalPasturePlot&&!w.pastureAnimalId){const f=e.sim.stockAnimalOnPasture(w.uid,y);e.activePastureAnimalId=null,e.showToast(f.msg,f.ok?L.emoji:"🪙"),e.refreshAll();return}}e.activePastureAnimalId=y,e.refreshAll(),e.showToast(`${L.name} · ${L.cost.toLocaleString("vi-VN")} Sickle/ô`,L.emoji)})}),t.querySelector("#btnPastureTrayMovePlot")?.addEventListener("click",()=>{const l=e.pendingStockPastureUid,y=l?e.sim.state.buildings.find(H=>H.uid===l):void 0;if(!y||y.isIndestructible)return;const L=Y(y.itemId);ft(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=y.uid,e.rotation=y.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${L?.name??"Đồng cỏ"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnPastureTrayBuyPlot")?.addEventListener("click",()=>{const l=Y("burrow_animal_pasture");l&&(ft(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=l,e.refreshAll(),e.showToast(`Đồng cỏ · ${l.cost.toLocaleString("vi-VN")} Sickle/ô`,"🐾"))}),t.querySelector("#btnPastureTrayOpenBarn")?.addEventListener("click",()=>{e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.refreshAll(),cs(e,"barn")}),t.querySelector("#btnClosePastureTray")?.addEventListener("click",()=>{ft(e),e.refreshAll()})}function ll(e){const t=e.root.querySelector("#workshopDialogContent");if(!t)return;const i=e.sim.state,s=Date.now();if((i.supply.activeBrew?.goodId??null)!==e.lastWsBrewId){se(e);return}if(e.activeWorkshopTab==="cargo"){const a=i.supply.cargoCrates.map(g=>`${g.id}:${g.fulfilled?1:0}:${g.helpRequestedAt?1:0}:${g.helpedByNeighborName??""}`).join("|");if(t.dataset.cargoSig&&t.dataset.cargoSig!==a){se(e);return}if(Zs(t,e,s)){se(e);return}}if(e.activeWorkshopTab==="market"&&Zs(t,e,s)){se(e);return}if(e.activeWorkshopTab==="brew"){const a=t.querySelector("#btnWsQuickHerb");if(a){const r=Math.max(0,Math.ceil((2e4-(s-(i.supply.lastHerbPlotHarvestAt||0)))/1e3)),c=r===0||i.sandboxMode;a.classList.toggle("gold-cta",c),a.textContent=c?"🌿 Hái Thảo Dược":`🌱 (${ce(r)})`}const g=t.querySelector("[data-ws-brew-left]");if(g&&i.supply.activeBrew){const r=Ht.find(b=>b.id===i.supply.activeBrew?.goodId),c=Math.max(0,Math.ceil((i.supply.activeBrew.endsAt-s)/1e3));r&&(g.textContent=`🔥 ${r.emoji} ${r.name} (còn ${ae(c)})`)}const o=t.querySelector("[data-ws-buff-banner]");if(o){const r=Math.max(0,Math.ceil(((i.supply.butterbeerBoostEndsAt||0)-s)/1e3)),c=Math.max(0,Math.ceil(((i.supply.felixBoostEndsAt||0)-s)/1e3));if(r<=0&&c<=0)o.classList.add("hidden");else{o.classList.remove("hidden");const b=[];r>0&&b.push(`🍻 +85% Sickle (${ae(r)})`),c>0&&b.push(`🧪 +35%XP (${ae(c)})`),o.textContent=`✨ ${b.join(" • ")}`}}}}const Qt=new WeakMap;let We=5;function co(e,t){Qt.set(e,t),e.dataset.wsDelegated!=="1"&&(e.dataset.wsDelegated="1",e.addEventListener("change",i=>{const s=Qt.get(e);if(!s)return;const n=i.target;n&&n.id==="selStandItem"&&(s.selectedStandItemId=n.value,se(s))}),e.addEventListener("click",i=>{const s=Qt.get(e);if(!s)return;const a=i.target?.closest("button");if(!a||a.disabled)return;const g=s.sim.state;if(a.dataset.pouchHint){s.showToast(a.dataset.pouchHint,a.dataset.pouchIcon||"✨");return}if(!io(a,s,()=>se(s))){if(a.dataset.wsTab){s.activeWorkshopTab=a.dataset.wsTab,se(s),e.querySelector(`[data-ws-tab="${s.activeWorkshopTab}"]`)?.scrollIntoView?.({block:"nearest",inline:"nearest",container:"nearest"});return}if(a.dataset.openFeastTab){const o=a.dataset.openFeastTab==="fair"?"fair":"feast";s.root.querySelector("#workshopDialog")?.close(),s.openHarvestFeastDialog(o);return}if(a.dataset.starAlchemy){const o=a.dataset.starAlchemy,r=s.sim.transmuteMagicStars(o);s.showToast(r.msg,r.ok?"🌟":"🔒"),se(s),s.refreshHeader();return}if(a.dataset.sellSpotlight){const o=a.dataset.sellSpotlight==="good"?"good":"crop",r=s.sim.sellMarketSpotlightLot(o);r.ok||s.showToast(r.msg,"🎪"),se(s),s.refreshHeader();return}if(a.dataset.claimMarketDeal){const o=s.sim.fulfillMarketFairDeal(a.dataset.claimMarketDeal);o.ok||s.showToast(o.msg,"🎪"),se(s),s.refreshHeader();return}if(a.id==="btnRerollMarketFair"){const o=s.sim.rerollMarketFairDeals();o.ok||s.showToast(o.msg,"🎪"),se(s);return}if(!$a(a,s,()=>se(s))){if(a.id==="btnUpgradeFarmBarn"){const o=s.sim.upgradeFarmBarn();s.showToast(o.msg,o.ok?"🏡":"🔌"),se(s),s.refreshHeader();return}if(a.id==="btnCraftPhoenixTalisman"){const o=s.sim.craftPhoenixTalismanFromBarn();s.showToast(o.msg,o.ok?"🔥":"🧺"),se(s),s.refreshHeader();return}if(a.dataset.sellFarmItem){const o=s.sim.sellFarmItemFromBarn(a.dataset.sellFarmItem,1);o.ok||s.showToast(o.msg,"🧺"),se(s),s.refreshHeader();return}if(a.id==="btnWsQuickHerb"){const o=s.sim.quickHarvestHerbs();s.showToast(o.msg,o.ok?"🌿":"⏳"),se(s);return}if(a.id==="btnWsSpeedBrew"){s.sim.speedUpBrewing()&&se(s);return}if(a.dataset.brewGood){const o=s.sim.startBrewing(a.dataset.brewGood);s.showToast(o.msg,o.ok?"🧪":"⚠️"),se(s);return}if(a.dataset.useGood){const o=a.dataset.useGood,r=s.sim.useCraftedGood(o);r.ok?o==="dragon_firework"?s.root.querySelector("#workshopDialog")?.close():se(s):s.showToast(r.msg,"⚠️");return}if(a.dataset.fulfillCrate){const o=s.sim.fulfillCargoCrate(a.dataset.fulfillCrate);s.showToast(o.msg,o.ok?"📦":"⚠️"),se(s),s.refreshHeader();return}if(a.dataset.helpCargoCrate){const o=s.sim.requestCargoCrateHelp(a.dataset.helpCargoCrate);s.showToast(o.msg,o.ok?"🤝":"🚂"),se(s),s.refreshHeader();return}if(a.dataset.gotoBrew!==void 0){s.activeWorkshopTab="brew",se(s);return}if(a.dataset.jumpCargoItem){const o=a.dataset.jumpCargoItem;s.root.querySelector("#workshopDialog")?.close(),s.jumpToMissingFarmItem(o);return}if(a.dataset.activateHelper){const o=a.dataset.activateHelper,r=s.sim.activateFarmHelper(o);s.showToast(r.msg,r.ok?"🧙":"🪙"),se(s),s.refreshHeader();return}if(a.dataset.standTier){s.selectedStandPriceTier=a.dataset.standTier,se(s);return}if(a.dataset.standQtyCap){const o=Number(a.dataset.standQtyCap);(o===1||o===3||o===5||o===10)&&(We=o,se(s));return}if(a.dataset.standList){const o=Number(a.dataset.standList),r=s.sim.getFarmItemCount(s.selectedStandItemId),c=Math.max(1,Math.min(We,g.sandboxMode?We:r)),b=s.sim.listOnRoadsideStand(o,s.selectedStandItemId,c,s.selectedStandPriceTier);s.showToast(b.msg,b.ok?"🧺":"⚠️"),se(s),s.refreshHeader();return}if(a.dataset.standAdvertise){const o=Number(a.dataset.standAdvertise),r=s.sim.advertiseRoadsideStandSlot(o);s.showToast(r.msg,r.ok?"📰":"⏳"),se(s);return}if(a.dataset.standClaim){const o=Number(a.dataset.standClaim),r=s.sim.claimRoadsideStandSlot(o);s.showToast(r.msg,r.ok?"🪙":"🧺"),se(s),s.refreshHeader();return}if(a.dataset.visitorAccept){const o=s.sim.acceptFarmVisitorOffer(a.dataset.visitorAccept);o.ok||s.showToast(o.msg,"🧺"),se(s),s.refreshHeader();return}if(a.dataset.visitorDismiss){const o=s.sim.dismissFarmVisitorOffer(a.dataset.visitorDismiss);o.ok||s.showToast(o.msg,"🦉"),se(s);return}if(a.dataset.newspaperBuy){const o=s.sim.buyNewspaperClassifiedAd(a.dataset.newspaperBuy);o.ok||s.showToast(o.msg,"🪙"),se(s),s.refreshHeader();return}if(a.id==="btnNewspaperRefreshEarly"){const o=s.sim.refreshDailyProphetNewspaperEarly();o.ok||s.showToast(o.msg,"⏳"),se(s),s.refreshHeader()}}}}))}function po(e,t){if(t.activeWorkshopTab!=="barn"||e.dataset.activeWsTab!=="barn"||!e.querySelector('[data-barn-root="1"]'))return!1;const i=t.sim.state,s=Date.now(),n=t.sim.ensureFarmBarn(),a=t.sim.getEffectiveBarnCapacity(),g=t.sim.getBarnTotalUsed(),o=t.sim.ensureMarketFairState(),r=Math.max(0,Math.floor(i.herbalCompost??0)),c=Math.max(0,3-o.spotlightLotsSold),b=o.deals.filter(N=>!N.claimed&&(i.sandboxMode||t.sim.getFarmItemCount(N.inputItemId)>=N.inputQty)).length,S=c>0&&(i.sandboxMode||t.sim.getFarmItemCount(o.spotlightCropId)>=2||t.sim.getFarmItemCount(o.spotlightGoodId)>=1),D=b+(S?1:0),l=t.sim.ensureRoadsideStand(),y=l.slots.filter(N=>!!(N.itemId&&N.soldAt)).length,L=l.slots.filter(N=>!!N.itemId).length,H=i.supply.cargoCrates.filter(N=>N.fulfilled).length,w=t.sim.activeSynergies.activeIds.size,f=(N,G)=>{const U=e.querySelector(N);U&&U.textContent!==G&&(U.textContent=G)};f("#wsTabBarn .nb-tab-badge",`${g}/${a}`),f("#wsTabStand .nb-tab-badge",y>0?`${y} xong`:`${L}/${l.slots.length}`),f("#wsTabMarket .nb-tab-badge",D>0?`${D} sẵn`:`${c}/3`),f("#wsTabCargo .nb-tab-badge",`${H}/3`),f("#wsTabSynergy .nb-tab-badge",`${w}/12`);const T=t.sim.getHayDayWheatingProgress(),E=e.querySelector("[data-wheating-meter]");E&&(E.innerHTML=`<span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${T.current}/${T.threshold}</span><span class="hs-glance-chip">🎁 ${X("ui_icon_muggle_plug")}${X("res_herb")}${X("ui_icon_herb_elixir")}${X("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${T.totalDrops}</span>`);const u=Math.min(100,Math.round(g/Math.max(1,a)*100)),k=t.sim.getBarnUpgradeCostInfo(),O=i.sandboxMode?"+20 Ô (Miễn phí)":k.hasPlug?`+20 Ô (1 🔌 + ${k.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`+20 Ô (${k.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,A=k.hasPlug?`🔌 ×${k.plugsInBarn}`:`🔌 ×0 (bù +${k.plugShortageBuyout.toLocaleString("vi-VN")} Sickle)`;f("[data-barn-cap-label]",`🏡 Kho Đỏ (${g}/${a})`),f("[data-barn-sub-meta]",`🦉 ${n.ordersDelivered} · ${A}`);const d=e.querySelector("[data-barn-cap-bar]");d&&(d.style.width=`${u}%`);const h=e.querySelector("#btnUpgradeFarmBarn");h&&(h.disabled=!k.canAfford,h.textContent=O,h.style.opacity=k.canAfford?"":"0.55",h.style.cursor=k.canAfford?"":"not-allowed");const m=t.sim.getPhoenixTalismanCount(),M=t.sim.getPhoenixTalismanDailyStatus(),I=t.sim.getCraftablePhoenixBarnGood(),B=I?le(I):null,V=i.sandboxMode||m<Qe&&!!I&&i.galleons>=Rt,z={dew:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.morningDewPhials??0))}`,compost:i.sandboxMode?"∞":`×${r}`,sand:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.timeSand??0))}`,plug:i.sandboxMode?"∞":`×${k.plugsInBarn}`,talisman:i.sandboxMode?"∞":`${m}/${Qe}`,tokens:`×${Math.max(0,Math.floor(t.sim.ensureNeighborSocial().friendshipTokens??0))}`};for(const[N,G]of Object.entries(z))f(`[data-pouch-id="${N}"] [data-pouch-qty]`,G);const v=t.sim.getStarAlchemySummary(s),_=e.querySelector("[data-star-alchemy-root]");if(_){if(_.dataset.alchemyUnlocked==="1"!==v.unlocked)return!1;if(f("[data-star-alchemy-stars]",i.sandboxMode?"∞":v.starsAvailable.toLocaleString("vi-VN")),v.unlocked)for(const G of v.recipes){const U=_.querySelector(`[data-star-alchemy="${G.def.id}"]`);if(!U)continue;U.disabled=!G.canTransmute,U.classList.toggle("is-ready",G.canTransmute);const x=U.querySelector("[data-alchemy-quota]");x&&(x.textContent=G.atResourceCap?`Đầy ${G.currentResourceQty}/${G.resourceCap}`:`${G.remainingToday}/${G.def.dailyLimit} lượt`)}}const C=e.querySelector("[data-helper-status]");C&&(n.farmHelperEndsAt&&n.farmHelperEndsAt>s?C.innerHTML=`<span class="hs-glance-chip is-ok">✓ Trực ${ce(Math.ceil((n.farmHelperEndsAt-s)/1e3))}</span>`:C.innerHTML='<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>');const q=e.querySelector('[data-activate-helper="free_daily"]');q&&n.farmHelperFreeDayKey===fs()&&q.remove();const $=e.querySelector("[data-talisman-title]");$&&($.innerHTML=`${X("beast_phoenix")} Bùa Phượng Hoàng (${i.sandboxMode?"∞":`${m}/${Qe}`})`),f("[data-talisman-sub]",`Hôm nay: ${M.usedCount}/${M.maxDaily} môn`);const F=e.querySelector("#btnCraftPhoenixTalisman");return F&&(F.disabled=!V,F.innerHTML=`${X("beast_phoenix")} Rèn +1 (${B?`1 ${p(B.name)}`:"1 Đặc sản"} + ${Rt.toLocaleString("vi-VN")} Sickle)`),e.querySelectorAll("[data-barn-card]").forEach(N=>{const G=N.dataset.barnCard,U=t.sim.getFarmItemCount(G),x=U>0||i.sandboxMode;N.classList.toggle("in-stock",U>0),N.classList.toggle("empty",U<=0);const R=N.querySelector("[data-barn-qty]"),P=`×${i.sandboxMode?"∞":U}`;R&&R.textContent!==P&&(R.textContent=P,N.classList.remove("is-patched-pop"),N.offsetWidth,N.classList.add("is-patched-pop"));const j=N.querySelector("[data-sell-farm-item]");j&&(j.disabled=!x,j.classList.toggle("gold-cta",x))}),!0}function se(e){const t=e.root.querySelector("#workshopDialogContent");if(!t||(co(t,e),po(t,e)))return;const i=t.dataset.activeWsTab??"",s=pt(t),n=e.sim.state,a=Date.now();e.lastWsBrewId=n.supply.activeBrew?.goodId??null;const g=e.sim.activeSynergies.activeIds.size,o=n.supply.cargoCrates.filter(d=>d.fulfilled).length,r=e.sim.ensureFarmBarn(),c=e.sim.getEffectiveBarnCapacity(),b=e.sim.getBarnTotalUsed(),S=e.sim.ensureMarketFairState(),D=Math.max(0,Math.floor(n.herbalCompost??0)),l=Math.max(0,3-S.spotlightLotsSold),y=S.deals.filter(d=>!d.claimed&&(n.sandboxMode||e.sim.getFarmItemCount(d.inputItemId)>=d.inputQty)).length,L=l>0&&(n.sandboxMode||e.sim.getFarmItemCount(S.spotlightCropId)>=2||e.sim.getFarmItemCount(S.spotlightGoodId)>=1),H=y+(L?1:0),w=e.sim.ensureRoadsideStand(),f=w.slots.filter(d=>!!(d.itemId&&d.soldAt)).length,T=w.slots.filter(d=>!!d.itemId).length,E=Ss(e.sim),u=ga(e.sim),k=ma(u),O=`
      <div class="workshop-tabs" role="tablist" aria-label="Kho, Sạp Ngõ, Chợ Phiên, Quầy Cân, Hầm Mỏ &amp; Xưởng">
        <button type="button" role="tab" id="wsTabBarn" data-ws-tab="barn" data-active="${e.activeWorkshopTab==="barn"}" aria-selected="${e.activeWorkshopTab==="barn"}" class="brass-btn">
          <span class="nb-tab-ico">🏡</span> Kho <span class="nb-tab-badge">${b}/${c}</span>
        </button>
        <button type="button" role="tab" id="wsTabGarden" data-ws-tab="garden" data-active="${e.activeWorkshopTab==="garden"}" aria-selected="${e.activeWorkshopTab==="garden"}" class="brass-btn">
          <span class="nb-tab-ico">✨</span> <span class="hs-long">Quầy Cân</span><span class="hs-short">Đột biến</span> <span class="nb-tab-badge">${E.trophyHarvests.length}</span>
        </button>
        <button type="button" role="tab" id="wsTabMine" data-ws-tab="mine" data-active="${e.activeWorkshopTab==="mine"}" aria-selected="${e.activeWorkshopTab==="mine"}" class="brass-btn">
          <span class="nb-tab-ico">⛏</span> <span class="hs-long">Mỏ &amp; Rèn</span><span class="hs-short">Mỏ</span> <span class="nb-tab-badge">${u.mineStamina}/${k}</span>
        </button>
        <button type="button" role="tab" id="wsTabStand" data-ws-tab="stand" data-active="${e.activeWorkshopTab==="stand"}" aria-selected="${e.activeWorkshopTab==="stand"}" class="brass-btn">
          <span class="nb-tab-ico">🧺</span> <span class="hs-long">Sạp Ngõ</span><span class="hs-short">Sạp</span> <span class="nb-tab-badge">${f>0?`${f} xong`:`${T}/${w.slots.length}`}</span>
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
    `;let A="";if(e.activeWorkshopTab==="barn"){const d=Math.min(100,Math.round(b/Math.max(1,c)*100)),h=e.sim.getBarnUpgradeCostInfo(),m=n.sandboxMode?"+20 Ô (Miễn phí)":h.hasPlug?`+20 Ô (1 🔌 + ${h.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`+20 Ô (${h.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,M=h.hasPlug?`🔌 ×${h.plugsInBarn}`:`🔌 ×0 (bù +${h.plugShortageBuyout.toLocaleString("vi-VN")} Sickle)`,I=le(S.spotlightCropId),B=le(S.spotlightGoodId),V=U=>U.map(x=>{const R=le(x),P=e.sim.getFarmItemCount(x),j=e.sim.isItemMarketSpotlight(x);return`
              <div class="barn-stock-card ${P>0?"in-stock":"empty"}" data-barn-card="${x}">
                <img src="${R.iconSrc}" alt="${p(R.name)}" class="barn-stock-img" />
                <div class="barn-stock-name">${p(R.name)} ${j?'<span class="owl-spotlight-tag">🎪 Tiêu điểm</span>':""}</div>
                <div class="barn-stock-qty"><strong data-barn-qty>×${n.sandboxMode?"∞":P}</strong></div>
                <button
                  type="button"
                  class="brass-btn ${P>0||n.sandboxMode?"gold-cta":""}"
                  data-sell-farm-item="${x}"
                  ${P<=0&&!n.sandboxMode?"disabled":""}
                  style="width:100%;padding:4px 8px;font-size:12px;"
                >
                  🪙 +${R.sellValue} Sickle
                </button>
              </div>
            `}).join(""),z=e.sim.getPhoenixTalismanCount(),v=e.sim.getPhoenixTalismanDailyStatus(),_=e.sim.getCraftablePhoenixBarnGood(),C=_?le(_):null,q=n.sandboxMode||z<Qe&&!!_&&n.galleons>=Rt,$=Math.max(0,Math.floor(n.morningDewPhials??0)),F=Math.max(0,Math.floor(n.timeSand??0)),N=Math.max(0,Math.floor(e.sim.ensureNeighborSocial().friendshipTokens??0)),G=[{id:"dew",icon:"💧",iconMarkup:X("ui_icon_herb_elixir"),label:"Sương Mai",qty:n.sandboxMode?"∞":`×${$}`,hint:"Bình Sương Mai rút ngắn 15 phút giờ chờ xây dựng, ruộng & đồng cỏ — kiếm từ Hộp Mười Vụ, Hộp Quà Đồi Sương, Quà Dân Làng, Mốc Lễ Hội & Bách Khoa!"},{id:"compost",icon:"🌿",iconMarkup:X("res_herb"),label:"Phân Ủ",qty:n.sandboxMode?"∞":`×${D}`,hint:"Phân Ủ Thảo Dược tăng +2 sản lượng thu hoạch & phục hồi đất/cây táo — kiếm từ Sạp Tiêu Điểm, Đơn Cú Tiêu Điểm, Hộp Mười Vụ & Kiện Hàng Chung!"},{id:"sand",icon:"⏳",iconMarkup:X("res_time_sand"),label:"Cát",qty:n.sandboxMode?"∞":`×${F}`,hint:"Cát Xoay Thời Gian rút ngắn giờ chờ chế biến tại xưởng — kiếm từ Đại Tiệc, Chợ Phiên, Thành Tựu & Kiện Hàng Chung!"},{id:"plug",icon:"🔌",iconMarkup:X("ui_icon_muggle_plug"),label:"Phích Cắm",qty:n.sandboxMode?"∞":`×${h.plugsInBarn}`,hint:"Phích Cắm Muggle mở rộng sức chứa Kho Đỏ — kiếm từ Đơn Cú, Kỷ Vật Ông Arthur & Thương Vụ Chợ Phiên!"},{id:"talisman",icon:"🌟",iconMarkup:X("beast_phoenix"),label:"Bùa",qty:n.sandboxMode?"∞":`${z}/${Qe}`,hint:"Bùa Phượng Hoàng vượt nhanh 1 màn khảo thí — rèn ngay tại Kho Đỏ, nhận từ Đơn Cú, Rương Tình Bạn & Điểm Danh 7 Ngày!"},{id:"tokens",icon:"🍀",iconMarkup:X("res_clover_luck"),label:"Tình Bạn",qty:`×${N}`,hint:"Huy Hiệu Tình Bạn (gom 10 cái mở Rương Tình Bạn) — kiếm từ Thăm Bạn Cổng Floo, Thả Tim, Kiện Hàng Chung & Bưu Thiếp!"}];A=`
        <div class="barn-header-card" data-barn-root="1">
          <div class="barn-head-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="barn-head-text">
              <div class="hs-card-title" data-barn-cap-label>🏡 Kho Đỏ (${b}/${c})</div>
              <div data-barn-sub-meta style="font-size:12px;font-weight:700;opacity:0.86;">
                🦉 ${r.ordersDelivered} · ${M}
              </div>
            </div>
            <button
              id="btnUpgradeFarmBarn"
              type="button"
              class="owl-green-send-btn"
              ${h.canAfford?"":"disabled"}
              style="padding:7px 14px;font-size:13px;${h.canAfford?"":"opacity:0.55;cursor:not-allowed;"}"
            >
              ${m}
            </button>
          </div>
          <div class="quest-bar" style="height:8px;margin-top:8px;">
            <div class="quest-bar-fill" data-barn-cap-bar style="width:${d}%"></div>
          </div>
          ${(()=>{const U=e.sim.getHayDayWheatingProgress();return`<div class="hs-glance-strip" data-wheating-meter style="margin-top:6px;" title="Mỗi ${U.threshold} lần thu hoạch ruộng rơi ngẫu nhiên Phích Cắm, Phân Ủ, Sương Mai hoặc Cát Thời Gian"><span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${U.current}/${U.threshold}</span><span class="hs-glance-chip">🎁 ${X("ui_icon_muggle_plug")}${X("res_herb")}${X("ui_icon_herb_elixir")}${X("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${U.totalDrops}</span></div>`})()}
        </div>

        <div class="hs-utility-pouch" role="group" aria-label="Túi Vật Tư Phép Thuật — bấm từng món xem cách kiếm">
          <div class="hs-utility-pouch-head">
            <span>${X("ui_icon_suitcase")} Túi Vật Tư Phép Thuật</span>
            <span class="hs-glance-chip" title="Chạm từng vật tư để xem nguồn kiếm nhanh">💡 Chạm xem nguồn</span>
          </div>
          <div class="hs-utility-pouch-grid">
            ${G.map(U=>`
                <button
                  type="button"
                  class="hs-pouch-chip"
                  data-pouch-id="${U.id}"
                  data-pouch-hint="${p(U.hint)}"
                  data-pouch-icon="${U.icon}"
                  title="${p(U.hint)}"
                >
                  <span class="hs-pouch-ico" aria-hidden="true">${U.iconMarkup}</span>
                  <span class="hs-pouch-name">${U.label}</span>
                  <strong class="hs-pouch-qty" data-pouch-qty>${U.qty}</strong>
                </button>`).join("")}
          </div>
        </div>

        ${(()=>{const U=e.sim.getStarAlchemySummary(a),x=n.sandboxMode?"∞":U.starsAvailable.toLocaleString("vi-VN");if(!U.unlocked)return`
              <section class="hs-star-alchemy-card is-locked" data-star-alchemy-root="1" data-alchemy-unlocked="0" aria-label="Đài Tinh Luyện Sao">
                <div class="hs-star-alchemy-head">
                  <span class="hs-star-alchemy-title">${X("m3_icon_star")} Đài Tinh Luyện Sao</span>
                  <span class="hs-star-alchemy-stars">${X("ui_lock")} Chưa mở</span>
                </div>
                <div class="hs-star-alchemy-lock-note hs-glance-strip" title="Mở khoá khi đạt 1 trong 3 điều kiện: Cấp 50, mở đủ 10 vùng đất, hoặc vượt Màn 777 ở bất kỳ môn nào">
                  <span class="hs-glance-chip">⭐ Lv.${U.progress.level}/50</span>
                  <span class="hs-glance-chip">🗺️ ${U.progress.zonesUnlocked}/${Ke.length} vùng</span>
                  <span class="hs-glance-chip">👑 ${U.progress.maxClearedStage}/777 màn</span>
                </div>
              </section>
            `;const R=U.recipes.map(P=>{const j=P.atResourceCap?`Đầy ${P.currentResourceQty}/${P.resourceCap}`:`${P.remainingToday}/${P.def.dailyLimit} lượt`,K=P.atResourceCap?`${P.def.nameVi} đã đạt giới hạn tối đa (${P.resourceCap})`:P.atDailyCap?`Đã hết lượt tinh luyện ${P.def.nameVi} hôm nay`:`Đổi ${P.def.starCost} Sao Phép Thuật lấy ${P.def.rewardLabelVi}`;return`
                <button
                  type="button"
                  class="hs-star-alchemy-btn ${P.canTransmute?"is-ready":""}"
                  data-star-alchemy="${P.def.id}"
                  ${P.canTransmute?"":"disabled"}
                  title="${p(K)}"
                >
                  <span class="hs-star-alchemy-btn-top">
                    <span class="hs-star-alchemy-ico" aria-hidden="true">${X(P.def.spriteKey)}</span>
                    <span class="hs-star-alchemy-rew">${p(P.def.rewardLabelVi)}</span>
                  </span>
                  <span class="hs-star-alchemy-btn-meta">
                    <span class="hs-star-alchemy-cost">${X("m3_icon_star")} ${P.def.starCost}</span>
                    <span class="hs-star-alchemy-quota" data-alchemy-quota>${j}</span>
                  </span>
                </button>
              `}).join("");return`
            <section class="hs-star-alchemy-card" data-star-alchemy-root="1" data-alchemy-unlocked="1" aria-label="Đài Tinh Luyện Sao">
              <div class="hs-star-alchemy-head">
                <span class="hs-star-alchemy-title">${X("m3_icon_star")} Đài Tinh Luyện Sao</span>
                <span class="hs-star-alchemy-stars hs-glance-strip">
                  <span class="hs-glance-chip is-gold">${X("m3_icon_star")} <strong data-star-alchemy-stars>${x}</strong></span>
                  <span class="hs-glance-chip" title="Giới hạn lượt tinh luyện làm mới mỗi ngày theo giờ Việt Nam">📅 Theo ngày</span>
                </span>
              </div>
              <div class="hs-star-alchemy-grid">${R}</div>
            </section>
          `})()}

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;white-space:normal;overflow-wrap:break-word;">
            🎪 <strong>Tiêu Điểm Hôm Nay:</strong> ${I.emoji} ${p(I.name)} &amp; ${B.emoji} ${p(B.name)}
          </div>
          <button type="button" class="brass-btn gold-cta" data-ws-tab="market" style="padding:5px 10px;font-size:12px;">
            🎪 Vào Chợ Phiên (+60%)
          </button>
        </div>

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;" title="Tự động tưới luống mới và gom thành phẩm xưởng vào Kho Đỏ">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;">
            <div>🧙 <strong>Phụ Tá Gia Tinh</strong></div>
            <div class="hs-glance-strip" data-helper-status style="margin-top:4px;">${r.farmHelperEndsAt&&r.farmHelperEndsAt>a?`<span class="hs-glance-chip is-ok">✓ Trực ${ce(Math.ceil((r.farmHelperEndsAt-a)/1e3))}</span>`:'<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>'}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${r.farmHelperFreeDayKey!==fs()?'<button type="button" class="brass-btn gold-cta" data-activate-helper="free_daily" style="padding:5px 10px;font-size:12px;">🎁 30p Miễn phí</button>':""}
            <button type="button" class="brass-btn" data-activate-helper="feast_points" style="padding:5px 10px;font-size:12px;">🍁 2h (20 điểm)</button>
            <button type="button" class="brass-btn" data-activate-helper="sickle" style="padding:5px 10px;font-size:12px;">🪙 2h (${cn.toLocaleString("vi-VN")} Sickle)</button>
          </div>
        </div>

        <div class="barn-talisman-forge">
          <div class="barn-talisman-forge-meta">
            <h3 class="barn-talisman-forge-title" data-talisman-title>
              ${X("beast_phoenix")} Bùa Phượng Hoàng (${n.sandboxMode?"∞":`${z}/${Qe}`})
            </h3>
            <div class="barn-talisman-forge-sub" data-talisman-sub style="margin-top:2px;">
              Hôm nay: ${v.usedCount}/${v.maxDaily} môn
            </div>
          </div>
          <button
            id="btnCraftPhoenixTalisman"
            type="button"
            class="brass-btn pa-tool-btn talisman"
            ${q?"":"disabled"}
            style="padding:8px 12px;font-size:12px;"
          >
            ${X("beast_phoenix")} Rèn +1 (${C?`1 ${p(C.name)}`:"1 Đặc sản"} + ${Rt.toLocaleString("vi-VN")} Sickle)
          </button>
        </div>

        <h3 class="hs-section-title" style="margin:12px 0 6px;">Nông sản (${Object.keys(ye).length})</h3>
        <div class="barn-stock-grid">
          ${V(Object.keys(ye))}
        </div>

        <h3 class="hs-section-title" style="margin:14px 0 6px;">Đặc sản (${Object.keys(Fe).length})</h3>
        <div class="barn-stock-grid">
          ${V(Object.keys(Fe))}
        </div>
      `}else if(e.activeWorkshopTab==="stand"){const h=[...Object.keys(ye),...Object.keys(Fe)].filter(C=>n.sandboxMode||e.sim.getFarmItemCount(C)>0);h.length>0&&!h.includes(e.selectedStandItemId)&&(e.selectedStandItemId=h[0]);const m=le(e.selectedStandItemId),M=e.sim.getFarmItemCount(e.selectedStandItemId),I=dn(e.selectedStandItemId,e.selectedStandPriceTier),B=Math.max(1,Math.min(We,n.sandboxMode?We:M)),V=w.lastAdPublishedAt&&a-w.lastAdPublishedAt<Ps?Math.ceil((Ps-(a-w.lastAdPublishedAt))/1e3):0,z=e.sim.getFarmVisitors(a),v=e.sim.getDailyProphetNewspaper(a),_=Math.max(0,Math.ceil((v.nextRefreshAt-a)/1e3));A=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <div class="hs-card-title">🧺 Sạp Đầu Ngõ</div>
            <div class="hs-glance-strip" title="Bày nông sản dư lấy Sickle — bấm Đăng báo miễn phí mỗi 3 phút để khách mua nhanh gấp 3 lần">
              <span class="hs-glance-chip">📦 ${w.slots.length} ô · ≤×10</span>
              <span class="hs-glance-chip ${V>0?"":"is-ok"}">📰 ${V>0?ce(V):"×3 miễn phí"}</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selStandItem" aria-label="Chọn nông sản bày sạp" style="flex:1;min-width:160px;min-height:38px;padding:4px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:var(--ink);font-weight:700;">
              ${(h.length>0?h:["ottery_wheat"]).map(C=>{const q=le(C),$=e.sim.getFarmItemCount(C);return`<option value="${C}" ${C===e.selectedStandItemId?"selected":""}>${p(q.name)} (×${n.sandboxMode?"∞":$})</option>`}).join("")}
            </select>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[1,3,5,10].map(C=>`<button type="button" data-stand-qty-cap="${C}" aria-pressed="${We===C}" class="brass-btn ${We===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">×${C}</button>`).join("")}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[["bargain","Giá hời (nhanh)"],["fair","Chuẩn (+15%)"],["premium","Cao (+35%)"]].map(([C,q])=>`<button type="button" data-stand-tier="${C}" data-active="${e.selectedStandPriceTier===C}" aria-pressed="${e.selectedStandPriceTier===C}" class="brass-btn ${e.selectedStandPriceTier===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">${q}</button>`).join("")}
            </div>
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:6px;">
            Lô bày: <strong>${B} × ${p(m.name)}</strong> → <strong>+${I*B} Sickle</strong>${V>0?` · 📰 Đăng báo tiếp sau ${ce(V)}`:" · 📰 Sẵn sàng Đăng báo ×3 miễn phí"}
          </div>
        </div>

        <div class="market-deal-grid" style="margin-top:8px;">
          ${w.slots.map(C=>{if(!C.itemId){const U=n.sandboxMode||M>=1;return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · Trống</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin:4px 0;">Sẵn sàng bày ${B} ${p(m.name)}</div>
                    <button type="button" data-stand-list="${C.slotIndex}" ${U?"":"disabled"} class="brass-btn ${U?"gold-cta":""}" style="width:100%;">
                      🧺 Bày bán (+${I*B} Sickle)
                    </button>
                  </div>
                `}const q=le(C.itemId),$=C.qty*C.unitPrice;if(C.soldAt)return`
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
                `;const F=pn(C.unitPrice,q.sellValue,!!C.advertised),N=Math.max(1,Math.ceil((C.listedAt+F-a)/1e3)),G=!C.advertised&&(n.sandboxMode||V<=0);return`
                <div class="market-deal-card">
                  <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · ${C.advertised?"📰 Đang lên báo ×3":"Đang rao"}</div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    <img src="${q.iconSrc}" alt="${p(q.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div>
                      <div style="font-size:13px;font-weight:700;">${C.qty} × ${p(q.name)}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">Giá ${$} Sickle · khách ghé ~${ce(N)}</div>
                    </div>
                  </div>
                  ${C.advertised?'<div style="font-size:12px;font-weight:700;color:#15803d;">✓ Đã đăng lên Nhật Báo (tốc độ ×3)</div>':`<button type="button" data-stand-advertise="${C.slotIndex}" ${G?"":"disabled"} class="brass-btn ${G?"gold-cta":""}" style="width:100%;font-size:12px;padding:5px 8px;">
                          ${V>0&&!n.sandboxMode?`📰 Chờ ${ce(V)}`:"📰 Đăng báo (×3 tốc độ)"}
                        </button>`}
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">🦉 Khách Dạo Cổng</h3>
          <span class="hs-glance-chip is-gold" title="Khách ghé cổng trả giá cao hơn giá gốc từ 18% đến 32%">🪙 +18%~+32%</span>
        </div>
        <div class="market-deal-grid">
          ${z.map(C=>{if(C.arrivesAt&&C.arrivesAt>a){const N=Math.max(1,Math.ceil((C.arrivesAt-a)/1e3));return`
                  <div class="market-deal-card" style="opacity:0.78;">
                    <div class="hs-card-title">🦉 Đang đón vị khách mới...</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;">Sẽ ghé cổng Hang Sóc sau ${ae(N)}</div>
                  </div>
                `}const q=le(C.itemId),$=e.sim.getFarmItemCount(C.itemId),F=n.sandboxMode||$>=C.qty;return`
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
                    <button type="button" data-visitor-accept="${p(C.id)}" ${F?"":"disabled"} class="owl-green-send-btn" style="flex:1;padding:6px 8px;font-size:12px;${F?"":"opacity:0.55;"}">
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
          <h3 class="hs-section-title" style="margin:0;">📰 Nhật Báo Tiên Tri — Số #${v.editionId} (đổi sau ${ce(_)})</h3>
          <button id="btnNewspaperRefreshEarly" type="button" class="brass-btn" style="padding:4px 10px;font-size:12px;" title="Gọi Cú giao số báo mới sớm (1 Cát)">
            ⏳ Số mới (1 Cát)
          </button>
        </div>
        <div class="market-deal-grid">
          ${v.ads.map(C=>{const q=C.kind==="farm_item"&&C.itemId?`${C.qty} × ${le(C.itemId).name}`:C.kind==="muggle_plug"?`${C.qty} × 🔌 Bộ Phích Cắm Muggle`:C.kind==="compost"?`${C.qty} × 🌿 Phân Ủ Thảo Dược`:`${C.qty} × 🧪 Bình Sương Mai`,$=C.kind==="farm_item"&&C.itemId?`<img src="${le(C.itemId).iconSrc}" alt="${p(q)}" style="width:32px;height:32px;object-fit:contain;" />`:`<span style="font-size:24px;line-height:1;">${C.kind==="muggle_plug"?"🔌":C.kind==="compost"?"🌿":"🧪"}</span>`,F=!C.sold&&(n.sandboxMode||n.galleons>=C.priceSickle);return`
                <div class="market-deal-card ${C.sold?"claimed":""}" style="${C.isRareDeal?"border-color:#d97706;":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <div class="hs-card-title">${p(C.sellerEmoji)} ${p(C.sellerName)}</div>
                    ${C.isRareDeal?'<span class="owl-spotlight-tag">✨ Hàng hiếm</span>':""}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    ${$}
                    <div style="font-size:13px;font-weight:700;">${p(q)}</div>
                  </div>
                  <button type="button" data-newspaper-buy="${p(C.id)}" ${F?"":"disabled"} class="brass-btn ${F?"gold-cta":""}" style="width:100%;padding:5px 8px;font-size:12px;">
                    ${C.sold?"✓ Đã mua":`🪙 Mua (${C.priceSickle.toLocaleString("vi-VN")} Sickle)`}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="market"){const d=le(S.spotlightCropId),h=le(S.spotlightGoodId),m=e.sim.getFarmItemCount(S.spotlightCropId),M=e.sim.getFarmItemCount(S.spotlightGoodId),I=Math.max(16,Math.round(d.sellValue*2*1.6)+12),B=Math.max(16,Math.round(h.sellValue*1*1.6)+12),V=l>0&&(n.sandboxMode||m>=2),z=l>0&&(n.sandboxMode||M>=1),v=Math.max(0,1-S.rerollsUsed),_=e.sim.ensureCountyFair(a),C=ws(e,a);A=`
        ${`
        <div class="hs-market-fair-hub-banner" data-market-fair-hub-banner="1">
          <div class="hs-market-fair-hub-copy">
            <div class="hs-market-fair-hub-title" title="Hội Chợ Mùa Gặt &amp; Bảng Đa Nhiệm đã quy tụ về Lễ Hội">
              ${X("prop_ribbon_unveil")} Hội Chợ &amp; Đa Nhiệm
            </div>
            <div class="hs-market-fair-hub-meta">
              <span class="hs-stat-pill">🎀 ${_.dailyRibbons}/300</span>
              <span class="hs-stat-pill">📅 ${_.calendarStamps}/7 ngày</span>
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
                <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 Kho: ×${n.sandboxMode?"∞":D}</span>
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
              <button type="button" class="brass-btn ${V?"gold-cta":""}" data-sell-spotlight="crop" title="Bán 2 nông sản Tiêu Điểm lấy ${I} Sickle và 1 Phân Ủ" ${V?"":"disabled"} style="width:100%;">
                🪙 +${I} · +1 🌿
              </button>
            </div>

            <div class="market-deal-card">
              <div style="display:flex;align-items:center;gap:8px;">
                <img src="${h.iconSrc}" alt="${p(h.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">1 × ${p(h.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":M}/1</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${z?"gold-cta":""}" data-sell-spotlight="good" title="Bán 1 đặc sản Tiêu Điểm lấy ${B} Sickle và 1 Phân Ủ" ${z?"":"disabled"} style="width:100%;">
                🪙 +${B} · +1 🌿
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
          ${S.deals.map($=>{const F=le($.inputItemId),N=e.sim.getFarmItemCount($.inputItemId),G=!$.claimed&&(n.sandboxMode||N>=$.inputQty),U=[{label:`🪙 +${$.rewardSickle}`,tip:`Thưởng ${$.rewardSickle} Sickle`},{label:`⭐ +${$.rewardXp}`,tip:`Thưởng ${$.rewardXp} XP`}];if($.rewardCompost&&U.push({label:`🌿 +${$.rewardCompost}`,tip:`Thưởng ${$.rewardCompost} Phân Ủ Thảo Dược`}),$.rewardSeedCropId&&$.rewardSeedQty){const x=ye[$.rewardSeedCropId];U.push({label:`🌱 +${$.rewardSeedQty} ${p(x.name)}`,tip:`Tặng ${$.rewardSeedQty} hạt ${p(x.name)}`})}return $.rewardMorningDew&&U.push({label:`💧 +${$.rewardMorningDew}`,tip:`Thưởng ${$.rewardMorningDew} Bình Sương Mai`}),$.rewardMugglePlug&&U.push({label:`🔌 +${$.rewardMugglePlug}`,tip:`Thưởng ${$.rewardMugglePlug} Phích Cắm`}),$.rewardTimeSand&&U.push({label:`⏳ +${$.rewardTimeSand}`,tip:`Thưởng ${$.rewardTimeSand} Cát Xoay Thời Gian`}),`
                <div class="market-deal-card ${$.claimed?"claimed":""}">
                  <div>
                    <div class="hs-card-title" style="margin-bottom:6px;">${$.merchantEmoji} ${p($.merchantName)}</div>
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                      <img src="${F.iconSrc}" alt="${p(F.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">
                        ${p(F.name)} (${n.sandboxMode?"∞":N}/${$.inputQty})
                      </div>
                    </div>
                    <div class="hs-stat-pills">
                      ${U.map(x=>`<span class="hs-stat-pill" title="${x.tip}">${x.label}</span>`).join("")}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="brass-btn ${G?"gold-cta":""}"
                    data-claim-market-deal="${p($.id)}"
                    title="${$.claimed?"Đã giao dịch thương vụ này hôm nay":`Đổi ${$.inputQty} ${p(F.name)} lấy thương vụ`}"
                    ${$.claimed||!G?"disabled":""}
                    style="width:100%;"
                  >
                    ${$.claimed?"✓ Đã chốt":"🪙 Chốt đơn"}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="brew"){const d=Math.max(0,Math.ceil((2e4-(a-(n.supply.lastHerbPlotHarvestAt||0)))/1e3)),h=Math.max(0,Math.ceil(((n.supply.butterbeerBoostEndsAt||0)-a)/1e3)),m=Math.max(0,Math.ceil(((n.supply.felixBoostEndsAt||0)-a)/1e3)),M=n.supply.activeBrew,I=M?Ht.find($=>$.id===M.goodId):void 0,B=M?Math.max(0,Math.ceil((M.endsAt-a)/1e3)):0,V=Math.max(0,n.supply.brewCompletedCount??0),z=V+1,v=n.buildings.some($=>Y($.itemId)?.isWorkshopBrewery&&a>=$.constructEndsAt),_=e.sim.activeSynergies.activeIds.has("combo_herb_brewery"),C=V===0?"Mẻ #1 (1h)":V===1?"Mẻ #2 (2h)":V===2?"Mẻ #3 (4h)":`Mẻ #${z} (6h)`,q=["mandrake_leaf","sweet_pumpkin","starlight_dust","magic_cacao"];A=`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div class="hs-card-title">🌿 Luống Thảo Dược</div>
          <button id="btnWsQuickHerb" type="button" class="brass-btn ${d===0||n.sandboxMode?"gold-cta":""}">
            ${d>0&&!n.sandboxMode?`🌱 (${ce(d)})`:"🌿 Hái Thảo Dược"}
          </button>
        </div>

        <div class="quest-card-mini" title="Thời gian nấu tăng theo chu kỳ 1h → 2h → 4h → 6h; dựng Xưởng giảm 45%, kích Combo giảm thêm 22%">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-size:13px;font-weight:700;color:var(--brand-strong);">🔥 Nhiệt Vạc · ${C}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip">⏱️ 1→2→4→6h</span>
              <span class="hs-glance-chip ${v?"is-ok":""}">${v?"✓":"🏗️"} −45% Xưởng</span>
              ${_?'<span class="hs-glance-chip is-ok">✓ −22% Combo</span>':""}
            </div>
          </div>
        </div>

        <div class="ingredient-bar">
          ${q.map($=>{const F=ts[$],N=n.supply.ingredients[$]??0;return`
                <div class="ingredient-pill">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
                    <span>${F.emoji} ${F.name}</span>
                    <span style="color:#b45309;">×${n.sandboxMode?"∞":N}</span>
                  </div>
                </div>
              `}).join("")}
        </div>

        ${h>0||m>0?`
              <div data-ws-buff-banner="1" class="quest-card-mini" style="font-size:12px;font-weight:700;color:#15803d;">
                ✨ ${h>0?`🍻 +85% Sickle (${ae(h)}) `:""}${m>0?`• 🧪 +35% XP (${ae(m)})`:""}
              </div>
            `:""}

        ${M&&I?`
              <div class="quest-card-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div data-ws-brew-left="1" style="font-size:13px;font-weight:700;color:#6b21a8;">
                    🔥 ${I.emoji} ${p(I.name)} (${ae(B)})
                  </div>
                  <button id="btnWsSpeedBrew" type="button" class="brass-btn gold-cta" style="padding:4px 10px;">
                    ⏳ 1 Cát
                  </button>
                </div>
              </div>
            `:""}

        <div class="grid-2col">
          ${Ht.map($=>{const F=n.supply.goods[$.id]??0,N=e.sim.getBrewDurationSec($),G=ce(N),U=Object.entries($.inputs).map(([x,R])=>{const P=ts[x],j=n.supply.ingredients[x]??0;return`<span style="color:${n.sandboxMode||j>=(R??0)?"#15803d":"#dc2626"};font-weight:700;">${P.emoji} ${j}/${R}</span>`}).join(" • ");return`
              <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:7px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="hs-card-title">${$.emoji} ${$.name}</span>
                    <span style="font-size:12px;font-weight:700;color:#7c2d12;">×${n.sandboxMode?"∞":F}</span>
                  </div>
                  <div style="font-size:12px;margin:4px 0;">${U}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" data-brew-good="${$.id}" class="brass-btn gold-cta" style="flex:1;">
                    🔥 Nấu (${G})
                  </button>
                  <button type="button" data-use-good="${$.id}" class="brass-btn" style="flex:1;">
                    ${$.directUseLabel}
                  </button>
                </div>
              </div>
            `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="cargo"){const d=Math.max(1,Math.round((240+n.level*40)/5)),h=Math.round(160+n.level*25),m=n.supply.cargoCrates.some(B=>!!(B.helpRequestedAt||B.helpedByNeighborName)),{earlyBirdBannerHtml:M,forecastSectionHtml:I}=eo(e,a);A=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="hs-card-title">
              🚂 Tàu #${n.supply.cargoTrainIndex}
            </div>
            <div class="hs-glance-strip" title="Thưởng hoàn tất cả 3 kiện hàng chuyến tàu hiện tại">
              <span class="hs-glance-chip is-gold">🪙 +${d.toLocaleString("vi-VN")}</span>
              <span class="hs-glance-chip">⭐ +${h}</span>
              <span class="hs-glance-chip is-gold">⏳ +2</span>
            </div>
          </div>
          ${M}
        </div>

        <div class="crate-grid">
          ${n.supply.cargoCrates.map((B,V)=>{const z=e.sim.getCargoCrateStockInfo(B),v=le(z.barnItemId),_=Ht.find(C=>C.id===B.goodId);return`
                <div class="crate-card ${B.fulfilled?"done":""}">
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#92400e;">
                      <span>#${V+1}</span>
                      <span>${B.fulfilled?"✓":`${n.sandboxMode?"∞":z.haveBarn}/${B.qtyRequired}`}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${v.iconSrc}" alt="${p(v.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div>
                        <div class="hs-card-title">${p(v.name)} ×${B.qtyRequired}</div>
                        ${z.allowBrewEquiv&&_&&z.haveBrew>0?`<div style="font-size:11px;opacity:0.8;">+ ${z.haveBrew} mẻ ${p(_.name)} (Vạc Phép)</div>`:""}
                      </div>
                    </div>
                    <div style="font-size:12px;font-weight:700;color:#15803d;">
                      +${B.rewardSickle} Sickle · +${B.rewardXp} ⭐ · +${B.rewardTimeSand} ⏳
                    </div>
                  </div>
                  ${B.fulfilled?`<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;padding:6px 0;">${B.helpedByNeighborName?`✓ ${p(B.helpedByNeighborEmoji??"🤝")} ${p(B.helpedByNeighborName)} đóng hộ`:"✓ Đã chất"}</div>`:z.canFulfill?`<button type="button" data-fulfill-crate="${p(B.id)}" class="brass-btn gold-cta" style="width:100%;">📦 Chất hàng</button>`:`<div style="display:flex;flex-direction:column;gap:6px;">
                            <button type="button" data-jump-cargo-item="${p(z.barnItemId)}" class="brass-btn gold-cta" style="width:100%;">→ Tìm / Sản xuất</button>
                            ${B.helpRequestedAt?'<div style="font-size:12px;font-weight:700;color:var(--brand-strong);text-align:center;padding:4px 0;">🦉 Đang gọi...</div>':`<button type="button" data-help-cargo-crate="${p(B.id)}" class="brass-btn" style="width:100%;" title="Nhờ hàng xóm đóng hộ kiện hàng này (tối đa 1 kiện mỗi chuyến tàu)" ${m?"disabled":""}>🦉 Nhờ đóng hộ (1/tàu)</button>`}
                            ${z.allowBrewEquiv?'<button type="button" data-goto-brew="1" class="brass-btn" style="width:100%;">🧪 Nấu ở Vạc Phép</button>':""}
                          </div>`}
                </div>
              `}).join("")}
        </div>

        ${I}
      `}else e.activeWorkshopTab==="garden"?A=ao(e,a):e.activeWorkshopTab==="mine"?A=no(e,a):A=`
        <div class="grid-2col">
          ${sn.map(d=>{const h=e.sim.activeSynergies.activeIds.has(d.id),m=d.requiredItems.map(M=>Y(M)?.name??M).join(" + ");return`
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
      `;t.innerHTML=O+A,t.dataset.activeWsTab=e.activeWorkshopTab,Xe(t,s,!!(i&&i!==e.activeWorkshopTab)),t.dataset.cargoSig=n.supply.cargoCrates.map(d=>`${d.id}:${d.fulfilled?1:0}:${d.helpRequestedAt?1:0}:${d.helpedByNeighborName??""}`).join("|")}const Js="/game/trang-trai-hang-soc/sprites/",bt=new WeakMap;function ue(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function wa(e){switch(e){case"harvest_crop":return"🌾";case"owl_order":return"🦉";case"workshop_batch":return"🥧";case"visitor_sale":return"🪙";case"cargo_crate":return"📦";case"pasture_harvest":return"🐾";case"minigame_win":return"🏆";case"molly_supply":return"🧺"}}function go(e){switch(e){case"harvest_crop":return{ctaLabel:"→ Ra ruộng",hintVi:"Gợi ý: Thu hoạch các thửa ruộng chín ngoài thung lũng để cộng tiến độ ngay."};case"owl_order":return{ctaLabel:"→ Mở Đơn Cú",hintVi:"Gợi ý: Chuyển sang tab Đơn Cú ngay bên trên để gửi đơn giao hàng."};case"workshop_batch":return{ctaLabel:"→ Ra xưởng",hintVi:"Gợi ý: Thu hoạch mẻ bánh hoặc đặc sản đã chín tại các xưởng chế biến."};case"visitor_sale":return{ctaLabel:"→ Đón khách",hintVi:"Gợi ý: Chạm Khách Ghé Cổng đứng gần Quầy Ven Đường để bán nhanh."};case"cargo_crate":return{ctaLabel:"→ Mở Tàu Hàng",hintVi:"Gợi ý: Mở kho Tàu Tốc Hành để đóng kiện tiếp tế nhận điểm."};case"pasture_harvest":return{ctaLabel:"→ Ra đồng cỏ",hintVi:"Gợi ý: Thu hoạch trứng, sữa, lông tại Đồng Cỏ Thú ngoài trang trại."};case"minigame_win":return{ctaLabel:"→ Chơi Mini Game",hintVi:"Gợi ý: Thắng bất kỳ màn Bùa Gặt hoặc Đại Sảnh Khảo Thí để ghi tiến độ."};case"molly_supply":return{ctaLabel:"→ Vào ván dùng Gói",hintVi:"Gợi ý: Dùng Gói Tiếp Tế Bà Molly trong lúc chơi Mini Game."}}}function mo(e){return!!(e.completedAt||e.objectives.length>0&&e.objectives.every(t=>t.progress>=t.target))}function bo(e){const t=[];return e.rewardSickle>0&&t.push(`<span class="hs-derby-rew-chip is-sickle">🪙 +${e.rewardSickle.toLocaleString("vi-VN")}</span>`),e.rewardPlug&&e.rewardPlug>0&&t.push(`<span class="hs-derby-rew-chip">🔌 +${e.rewardPlug}</span>`),e.rewardCompost&&e.rewardCompost>0&&t.push(`<span class="hs-derby-rew-chip">🌿 +${e.rewardCompost}</span>`),e.rewardDew&&e.rewardDew>0&&t.push(`<span class="hs-derby-rew-chip">🧪 +${e.rewardDew} Sương</span>`),e.rewardSand&&e.rewardSand>0&&t.push(`<span class="hs-derby-rew-chip">⏳ +${e.rewardSand}</span>`),e.rewardTalisman&&e.rewardTalisman>0&&t.push(`<span class="hs-derby-rew-chip is-fire">🔥 +${e.rewardTalisman} Bùa</span>`),e.rewardStars&&e.rewardStars>0&&t.push(`<span class="hs-derby-rew-chip is-star">🌟 +${e.rewardStars}</span>`),t.join("")}function uo(e,t,i){const s=new Set(t),n=Ue[Ue.length-1]?.pointsRequired??2e3,a=Math.min(100,Math.round(e/Math.max(1,n)*100)),g=Ue.filter(S=>s.has(S.tier)).length,o=Ue.filter(S=>!s.has(S.tier)&&(i||e>=S.pointsRequired)).length,r=Ue.map(S=>{const D=s.has(S.tier),l=i||e>=S.pointsRequired,y=D?"is-claimed":l?"is-ready":"is-locked",L=S.pointsRequired>=1e3?`${(S.pointsRequired/1e3).toFixed(1).replace(/\.0$/,"")}k`:String(S.pointsRequired);return`
      <div class="hs-derby-track-node ${y}">
        <span class="hs-derby-track-dot" aria-hidden="true">${D?"✓":S.tier}</span>
        <span class="hs-derby-track-pts">${L}</span>
      </div>
    `}).join(""),c=Ue.map(S=>{const D=s.has(S.tier),l=i||e>=S.pointsRequired,y=!D&&l,L=D?"is-claimed":y?"is-ready":"is-locked",H=S.tier===5?" is-grand":"",w=Math.max(0,S.pointsRequired-e),f=D?'<span class="hs-derby-ms-status is-claimed">✓ Đã nhận</span>':y?`<button type="button" class="hs-derby-btn hs-derby-btn-green hs-derby-ms-claim" data-derby-claim-milestone="${S.tier}">🎁 Nhận</button>`:`<span class="hs-derby-ms-status is-locked">🔒 Còn ${w.toLocaleString("vi-VN")} đ</span>`;return`
      <article class="hs-derby-ms-card ${L}${H}">
        <div class="hs-derby-ms-top">
          <div class="hs-derby-ms-head">
            <span class="hs-derby-ms-tier">Mốc ${S.tier}</span>
            <strong class="hs-derby-ms-title">${ue(S.labelVi)}</strong>
          </div>
          <span class="hs-derby-ms-pts">🏆 ${S.pointsRequired.toLocaleString("vi-VN")} đ</span>
        </div>
        <div class="hs-derby-ms-body">
          <div class="hs-derby-ms-rewards">${bo(S)}</div>
          <div class="hs-derby-ms-cta">${f}</div>
        </div>
      </article>
    `}).join("");return`
    <section class="hs-derby-section hs-derby-milestones" aria-label="5 Rương Mốc Derby">
      <div class="hs-derby-sec-head">
        <h3 class="hs-derby-sec-title">🎁 5 Rương Mốc Derby</h3>
        ${o>0?`<span class="hs-derby-sec-pill is-ready">🎁 ${o} rương chờ mở</span>`:`<span class="hs-derby-sec-pill">${g}/${Ue.length} đã nhận</span>`}
      </div>
      <div class="hs-derby-track-wrap">
        <div class="hs-derby-track-bar" role="progressbar" aria-label="Tiến độ Rương Mốc Derby" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Math.min(e,n)}">
          <div class="hs-derby-track-fill" style="width:${a}%"></div>
        </div>
        <div class="hs-derby-track-nodes">${r}</div>
      </div>
      <div class="hs-derby-ms-grid">${c}</div>
    </section>
  `}function yo(e,t,i,s,n){if(!e){const S=i>=s,D=S?n?`Bạn đã hoàn thành toàn bộ ${s}/${s} nhiệm vụ Derby tuần này — thành tích tuyệt vời cho Nhà!`:`Bạn đã hoàn thành đủ ${as}/${as} nhiệm vụ tuần này! Có thể mở thêm nhiệm vụ #8 bằng ${da} ⏳ Cát ở đầu trang.`:"Chọn 1 nhiệm vụ từ bảng 8 việc bên dưới để bắt đầu ghi điểm Derby cho Nhà!";return`
      <section class="hs-derby-section hs-derby-active-sec" aria-label="Nhiệm Vụ Đang Làm">
        <div class="hs-derby-sec-head">
          <h3 class="hs-derby-sec-title">⭐ Nhiệm Vụ Đang Làm</h3>
          <span class="hs-derby-sec-pill">${S?"✓ Đủ định mức":"Trống"}</span>
        </div>
        <div class="hs-derby-active-empty${S?" is-capped":""}">
          <span class="hs-derby-empty-ico" aria-hidden="true">${S?"🏆":"🌾"}</span>
          <p class="hs-derby-empty-text">${ue(D)}</p>
        </div>
      </section>
    `}const a=mo(e),g=Math.max(0,Math.ceil((e.expiresAt-t)/1e3)),o=e.objectives.find(S=>S.progress<S.target)??e.objectives[0],r=o?go(o.eventKind):null,c=e.objectives.map(S=>{const D=S.progress>=S.target,l=Math.min(100,Math.round(S.progress/Math.max(1,S.target)*100)),y=wa(S.eventKind);return`
        <div class="hs-derby-obj-row${D?" is-done":""}">
          <div class="hs-derby-obj-top">
            <span class="hs-derby-obj-label">${y} ${ue(S.labelVi)}</span>
            <span class="hs-derby-obj-count">${D?"✓ ":""}${Math.min(S.progress,S.target)}/${S.target}</span>
          </div>
          <div class="hs-derby-obj-bar" aria-hidden="true">
            <div class="hs-derby-obj-fill${D?" is-done":""}" style="width:${l}%"></div>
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
          ${a?"✓ Sẵn sàng nộp":`⏳ <span data-derby-countdown-end="${e.expiresAt}">${ae(g)}</span>`}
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
  `}function vo(e,t,i,s){if(!!(e.trashedUntilAt&&e.trashedUntilAt>t)){const r=Math.max(1,Math.ceil((e.trashedUntilAt-t)/1e3));return`
      <article class="hs-derby-task-card is-trashed" data-derby-slot="${e.slotIndex}">
        <div class="hs-derby-card-top">
          <span class="hs-derby-slot-tag">Ô #${e.slotIndex+1}</span>
          <span class="hs-derby-dur-pill">⏳ <span data-derby-countdown-end="${e.trashedUntilAt}" data-derby-countdown-trash="1">${ae(r)}</span></span>
        </div>
        <div class="hs-derby-trashed-body">
          <strong class="hs-derby-trashed-title">Đang gọi nhiệm vụ mới…</strong>
          <p class="hs-derby-trashed-sub">Tự động hồi miễn phí sau thời gian chờ 15 phút.</p>
        </div>
        <div class="hs-derby-card-actions is-single">
          <button type="button" class="hs-derby-btn hs-derby-btn-gold" data-derby-restore="${ue(e.id)}">
            ⏳ Gọi việc mới (${wn} Cát)
          </button>
        </div>
      </article>
    `}const a=i||s,g=i?"Hãy hoàn thành hoặc hủy nhiệm vụ đang làm trước":s?"Bạn đã hoàn thành hết định mức nhiệm vụ tuần này":`Nhận nhiệm vụ ${e.titleVi}`,o=e.objectives.map(r=>`
        <li class="hs-derby-card-obj">
          <span class="hs-derby-card-obj-name">${wa(r.eventKind)} ${ue(r.labelVi)}</span>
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
          <span class="hs-derby-dur-pill">⏳ ${ce(e.durationSec)}</span>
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
  `}function ho(e,t=Date.now()){const i=gn(e.sim,t),s=mn(e.sim,t),n=e.sim.getFarmScoreSummary(t),a=e.sim.getPlayerHouse(),o=$t()?.house===null,r=o?`${Js}ui_trophy_cup.webp`:`${Js}crest-${a.toLowerCase()}.webp`,c=Math.min(100,Math.round(s.points/Math.max(1,bn)*100)),b=s.tasksCompleted>=as&&!s.bonusSlotUnlocked,S=!!i.activeTask,D=s.tasksCompleted>=s.maxTasks,l=!!e.sim.state.sandboxMode,y=i.boardTasks.map(L=>vo(L,t,S,D)).join("");return`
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
              Nộp việc mở 5 Rương Móng Ngựa &amp; thưởng lớn XP cho môn Nông Trại (Mốc #${n.currentMilestone} · ${n.weeklyMilestonesCleared}/${n.minMilestonesForHouseCup} mốc tuần)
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

        ${n.qualifiedForHouseCup?`<div class="hs-derby-qualify-note is-ok">✓ Đã đạt ${n.weeklyMilestonesCleared} mốc Nông Trại tuần (${n.weeklyWeightedScore.toLocaleString("vi-VN")} đ) — đủ điều kiện ghi điểm Nhà &amp; quỹ Liên Minh!</div>`:`<div class="hs-derby-qualify-note">Chơi nông trại hoặc nộp việc Derby để vượt ${n.minMilestonesForHouseCup} Mốc Vụ Mùa/tuần ghi điểm Cúp Nhà (hiện ${n.weeklyMilestonesCleared}/${n.minMilestonesForHouseCup} mốc).</div>`}

        <div class="hs-derby-hero-actions">
          <button type="button" id="btnDerbyOpenFarmLb" class="hs-derby-btn hs-derby-btn-paper">
            🌾 BXH Nông Trại
          </button>
          <button type="button" id="btnDerbyOpenHouseCup" class="hs-derby-btn hs-derby-btn-paper">
            🏆 Bảng Cúp 4 Nhà
          </button>
          ${b?`<button type="button" id="btnDerbyUnlockBonus" class="hs-derby-btn hs-derby-btn-gold">⏳ Mở thêm nhiệm vụ #8 (${da} Cát)</button>`:""}
        </div>
      </header>

      ${uo(s.points,i.claimedMilestones,l)}

      ${yo(i.activeTask,t,s.tasksCompleted,s.maxTasks,s.bonusSlotUnlocked)}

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
  `}function fo(e,t,i){const s=e.root.querySelector("#questDialog");switch(t){case"owl_order":e.activeQuestTab="orders",i();return;case"cargo_crate":s?.close(),e.openWorkshopDialog("cargo");return;case"minigame_win":case"molly_supply":s?.close(),e.openLastPlayedMinigame();return;case"harvest_crop":s?.close(),e.showToast("🌾 Chạm các thửa ruộng chín ngoài thung lũng để thu hoạch!","🌾");return;case"pasture_harvest":s?.close(),e.showToast("🐾 Chạm Đồng Cỏ Thú đã sẵn sàng trên bản đồ để thu hoạch!","🐾");return;case"workshop_batch":s?.close(),e.showToast("🥧 Chạm các Xưởng Chế Biến trên bản đồ để thu hoạch mẻ bánh!","🥧");return;case"visitor_sale":s?.close(),e.showToast("🪙 Chạm Khách Ghé Cổng gần Quầy Ven Đường để bán hàng!","🪙");return}}function So(e,t){if(typeof window>"u"||typeof window.setInterval!="function")return;const i=bt.get(e);if(i&&(window.clearInterval(i),bt.delete(e)),!(e.querySelector("[data-derby-countdown-end]")!==null))return;const n=window.setInterval(()=>{const a=e.closest("dialog");if(!e.isConnected||!e.querySelector(".hs-derby-panel")||a&&!a.open){window.clearInterval(n),bt.delete(e);return}const g=Date.now();let o=!1;e.querySelectorAll("[data-derby-countdown-end]").forEach(r=>{const c=Number(r.dataset.derbyCountdownEnd);if(!Number.isFinite(c))return;const b=Math.max(0,Math.ceil((c-g)/1e3));r.textContent=ae(b),b<=0&&(o=!0)}),o&&(window.clearInterval(n),bt.delete(e),t())},1e3);bt.set(e,n)}function $o(e,t,i){e.querySelector("#btnDerbyOpenFarmLb")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openLeaderboardDialog("farm","valley")}),e.querySelector("#btnDerbyOpenHouseCup")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openHouseCupIntroDialog()}),e.querySelector("#btnDerbyUnlockBonus")?.addEventListener("click",()=>{const s=un(t.sim);s.ok||t.showToast(s.msg,"⏳"),t.refreshHeader(),i()}),e.querySelectorAll("[data-derby-claim-milestone]").forEach(s=>{s.addEventListener("click",()=>{const n=Number(s.dataset.derbyClaimMilestone);if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)return;const a=yn(t.sim,n);a.ok||t.showToast(a.msg,"🎁"),t.refreshHeader(),i()})}),e.querySelector("#btnDerbyCompleteActive")?.addEventListener("click",()=>{const s=vn(t.sim);s.ok||t.showToast(s.msg,"🏆"),t.refreshHeader(),i()}),e.querySelector("#btnDerbyAbandonActive")?.addEventListener("click",()=>{const s=hn(t.sim);s.ok||t.showToast(s.msg,"✕"),i()}),e.querySelectorAll("[data-derby-jump]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyJump;n&&fo(t,n,i)})}),e.querySelectorAll("[data-derby-accept]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyAccept??"";if(!n)return;const a=fn(t.sim,n);a.ok||t.showToast(a.msg,"🏆"),i()})}),e.querySelectorAll("[data-derby-trash]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyTrash??"";if(!n)return;const a=Sn(t.sim,n);a.ok||t.showToast(a.msg,"🧹"),i()})}),e.querySelectorAll("[data-derby-restore]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyRestore??"";if(!n)return;const a=$n(t.sim,n);a.ok||t.showToast(a.msg,"⏳"),t.refreshHeader(),i()})}),So(e,i)}function rl(e,t){t&&(e.activeFeastTab=t),e.closeHudPopovers(),ds(e);const i=e.root.querySelector("#harvestFeastDialog");i&&!i.open&&i.showModal()}function cl(e){const t=e.sim.getHarvestFeastActivePerks().endlessChestsAvailable,i=ws(e),s=e.sim.getClaimableHarvestFeastCount()+t+i,n=e.root.querySelector("#badgeFeastCount");n&&(s>0?(n.textContent=String(s),n.classList.remove("hidden")):n.classList.add("hidden"));const a=e.root.querySelector("#badgeManageFeastCount");a&&(s>0?(a.textContent=String(s),a.classList.remove("hidden")):a.classList.add("hidden"))}function dl(e,t){const i=e.root.querySelector("#ribbonUnveilToastCard");i&&(i.innerHTML=`
      <div class="ribbon-unveil-banner-inner">
        <img src="/game/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="ribbon-unveil-banner-art" />
        <div class="ribbon-unveil-banner-body">
          <div class="ribbon-unveil-banner-kicker">🎀 ${p(t.speakerEmoji)} ${p(t.speakerName)}</div>
          <div class="ribbon-unveil-banner-title">${p(t.buildingName)}</div>
          <div class="ribbon-unveil-banner-rewards">${t.bonusSickle>0?`+${t.bonusSickle.toLocaleString("vi-VN")} 🪙 • +${t.bonusXp.toLocaleString("vi-VN")} ⭐ • +${t.feastPoints} 🍁`:"Thưởng khánh thành chỉ nhận một lần cho mỗi loại công trình"}</div>
        </div>
      </div>
    `,i.classList.remove("hidden"),e.ribbonBannerTimer&&window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=window.setTimeout(()=>{i.classList.add("hidden"),e.ribbonBannerTimer=0},5200))}const wo={"🔥":"beast_phoenix","🎀":"prop_ribbon_unveil","🎄":"yule_blue_spruce_starlight","💰":"ui_icon_golden_sickle","🐸":"ui_icon_frog_choc","👑":"ui_trophy_cup","🧪":"ui_icon_herb_elixir"};function Xt(e){const t=wo[e];return t?X(t):p(e)}const xo={luna:"crest-ravenclaw",dumbledore:"staff_wizard"};function ds(e){const t=e.root.querySelector("#harvestFeastDialogContent");if(!t)return;const i=t.dataset.activeFeastTab??"",s=pt(t),n=Date.now(),a=e.activeFeastTab==="fair"?"fair":"feast",g=e.sim.ensureHarvestFeast(),o=e.sim.getHarvestFeastActivePerks(),r=new Set(g.claimedTiers),c=tt[tt.length-1]?.pointsRequired??3e3,b=Math.min(100,Math.round(g.points/Math.max(1,c)*100)),S=e.sim.getClaimableHarvestFeastCount(),D=S+o.endlessChestsAvailable,l=e.sim.ensureCountyFair(n),y=ws(e,n),L=`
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
          <span class="nb-tab-ico">${X("res_festival_leaf")}</span>
          <span>Đại Tiệc Mùa Gặt</span>
          <span class="nb-tab-badge">${D>0?`${D} sẵn`:`${g.points}/${c}`}</span>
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
          <span class="nb-tab-ico">${X("prop_ribbon_unveil")}</span>
          <span>Hội Chợ &amp; Đa Nhiệm</span>
          <span class="nb-tab-badge">${y>0?`${y} sẵn`:`${l.dailyRibbons}/300`}</span>
        </button>
      </div>
    `,H=()=>{t.querySelectorAll("[data-feast-tab]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.feastTab==="fair"?"fair":"feast";e.activeFeastTab!==h&&(e.activeFeastTab=h,ds(e))})})};if(a==="fair"){t.innerHTML=`${L}${Ji(e,n)}`,t.dataset.activeFeastTab="fair",Xe(t,s,!!(i&&i!=="fair")),H(),to(t,e,()=>ds(e));return}const w=tt.every(d=>r.has(d.tier)),f=tt.find(d=>g.points<d.pointsRequired),T=f??tt.find(d=>!r.has(d.tier)),E=`
      <section class="hs-feast-perks-card" aria-label="Đặc quyền Đại Tiệc Mùa Gặt">
        <div class="hs-feast-perks-head">
          <strong>⭐ 3 Đặc Quyền Mùa Tiệc</strong>
          <span class="hs-glance-chip" title="Mở tự động khi nhận thưởng các bậc 10, 20 và 30">🔓 Bậc 10 · 20 · 30</span>
        </div>
        <div class="hs-feast-perks-grid">
          ${o.perks.map(d=>`
              <div class="hs-feast-perk-pill ${d.active?"is-active":"is-locked"}" title="${p(d.descVi)}">
                <div class="hs-feast-perk-top">
                  <span class="hs-feast-perk-tier">${d.tierRequired===20?X("molly_apple_bakery"):Xt(d.icon)} Bậc ${d.tierRequired}</span>
                  <span class="hs-feast-perk-state">${d.active?"✓ Đang bật":"🔒 Chưa mở"}</span>
                </div>
                <div class="hs-feast-perk-desc">${p(d.descVi)}</div>
              </div>
            `).join("")}
        </div>
      </section>
    `,u=Math.min(100,Math.round(o.endlessPoints/Math.max(1,o.endlessChestCost)*100)),k=o.endlessUnlocked&&(o.endlessChestsAvailable>0||!!e.sim.state.sandboxMode),O=o.endlessUnlocked?`
        <section class="hs-feast-endless-card" aria-label="Rương Mùa Gặt Vô Tận">
          <div class="hs-feast-endless-top">
            <div>
              <div class="hs-feast-endless-title">🎁 Rương Mùa Gặt Vô Tận</div>
              <div class="hs-feast-endless-sub hs-glance-strip" title="Mỗi ${o.endlessChestCost} điểm Đại Tiệc dư mở 1 rương: +65 Sickle, +1 Phân Ủ, +1 Bình Sương Mai, +1 Cát Thời Gian">
                <span class="hs-glance-chip">🍁 ${o.endlessChestCost}/rương</span>
                <span class="hs-glance-chip is-gold">🪙 +65</span>
                <span class="hs-glance-chip">🌿 +1</span>
                <span class="hs-glance-chip">${X("ui_icon_herb_elixir")} +1</span>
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
      `:"",A=tt.map(d=>{const h=r.has(d.tier),M=g.points>=d.pointsRequired&&!h,I=xi(d),B=d.tier%5===0;return`
        <article class="feast-tier-card ${h?"is-claimed":M?"is-claimable":"is-locked"} ${B?"is-grand":""}">
          <div class="feast-tier-badge">
            <span class="feast-tier-num">#${d.tier}</span>
            <span class="feast-tier-pts">🍁 ${d.pointsRequired.toLocaleString("vi-VN")}</span>
          </div>
          <div class="feast-tier-main">
            <div class="feast-tier-title">
              <span>${Xt(d.icon)} ${p(d.titleVi)}</span>
              ${B?'<span class="feast-grand-pill">Mốc lớn</span>':""}
            </div>
            <div class="feast-tier-reward">${p(I)}</div>
          </div>
          <div class="feast-tier-cta">
            ${h?'<span class="feast-claimed-pill">✓</span>':M?`<button type="button" data-claim-feast-tier="${d.tier}" class="brass-btn gold-cta">🎁 Nhận</button>`:`<span class="feast-need-pill">Còn ${(d.pointsRequired-g.points).toLocaleString("vi-VN")} 🍁</span>`}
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
              ${w?'<span class="hs-glance-chip is-ok">🎉 30/30 Bậc</span>':f?`<span class="hs-glance-chip is-gold">🎯 #${f.tier} · 🍁 ${f.pointsRequired.toLocaleString("vi-VN")}</span>`:T?`<span class="hs-glance-chip is-ok">🎁 Sẵn nhận #${T.tier}</span>`:""}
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
          <span class="hs-glance-chip" title="Lễ Cắt Băng Khánh Thành công trình mới: +25 điểm">${X("prop_ribbon_unveil")} +25🍁</span>
          <span class="hs-glance-chip" title="Thắng ván Bùa Gặt hoặc Khảo Thí: +28 đến +40 điểm">🧩 +28~40🍁</span>
        </div>
      </div>

      ${E}
      ${O}

      ${(()=>{const d=e.sim.getActiveSeasonalFestivalDef()??Ci.lunar_tet,h=Mi(e.sim.state),m=Ti(),M=h.lastLiXiClaimDayKey===m,I=e.sim.getActiveFestival()===d.festival,B=[["lunar_tet","🏮 Tết Việt"],["mid_autumn","🥮 Trung Thu"],["halloween","🎃 Halloween"],["christmas",`${X("yule_blue_spruce_starlight")} Giáng Sinh`]].map(([z,v])=>{const _=d.festival===z;return`<button type="button" data-feast-switch-fest="${z}" class="brass-btn ${_?"gold-cta":""}" style="font-size:12px;padding:3px 8px;">${v}</button>`}).join(""),V=d.tasks.map(z=>{const v=h.claimedTaskIds.includes(z.id),_=e.sim.getSeasonalFestivalTaskProgress(z.id),C=!v&&(e.sim.state.sandboxMode||_>=z.target);return`
              <div class="quest-card-mini" style="margin-top:6px;" title="${p(z.descVi)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${Xt(d.icon)} ${p(z.titleVi)}</div>
                    <div class="hs-glance-strip" style="margin-top:3px;">
                      <span class="hs-glance-chip ${_>=z.target?"is-ok":""}">${Math.min(_,z.target)}/${z.target}</span>
                      <span class="hs-glance-chip is-gold">🪙 +${z.rewardSickle}</span>
                      ${z.rewardStars?`<span class="hs-glance-chip is-gold">🌟 +${z.rewardStars}</span>`:""}
                    </div>
                  </div>
                  ${v?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-seasonal-task="${z.id}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận</button>`}
                </div>
              </div>
            `}).join("");return`
          <section class="quest-card-mini" style="margin-bottom:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div>
                <div style="font-size:13px;font-weight:700;">${p(d.kickerVi)}</div>
                <div style="font-size:12px;color:var(--ink-soft);">${p(d.buffSummaryVi)}</div>
              </div>
              ${d.hasDailyLiXi&&I?`<button id="btnClaimTetLiXi" type="button" ${M?"disabled":""} class="brass-btn ${M?"":"gold-cta"}" style="font-size:12px;padding:4px 10px;">${M?"✓ Đã nhận Lộc Xuân":"🏮 Nhận Lộc Xuân (+68 Sickle)"}</button>`:""}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;">${B}</div>
            ${V}
          </section>
        `})()}

      <div class="feast-tier-list" role="list">
        ${A}
      </div>
    `,t.dataset.activeFeastTab="feast",Xe(t,s,!!(i&&i!=="feast")),H(),t.querySelector("#btnFeastClaimAll")?.addEventListener("click",()=>{const d=e.sim.claimAllHarvestFeastTiers();e.showToast(d.msg,d.ok?"🍁":"⏳"),e.refreshAll()}),t.querySelector("#btnFeastNextSeason")?.addEventListener("click",()=>{const d=e.sim.startNextHarvestFeastCycle();e.showToast(d.msg,d.ok?"✨":"🍁"),e.refreshAll()}),t.querySelector("#btnClaimEndlessFeastChest")?.addEventListener("click",()=>{const d=e.sim.claimEndlessHarvestFeastChest();d.ok||e.showToast(d.msg,"🍁"),e.refreshAll()}),t.querySelectorAll("[data-claim-feast-tier]").forEach(d=>{d.addEventListener("click",()=>{const h=Number(d.dataset.claimFeastTier);if(!Number.isFinite(h))return;const m=e.sim.claimHarvestFeastTier(h);e.showToast(m.msg,m.ok?"🎁":"🍁"),e.refreshAll()})}),t.querySelectorAll("[data-feast-switch-fest]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.feastSwitchFest;e.sim.state.settings.activeFestival=h,e.sim.saveToStorage(),e.refreshAll()})}),t.querySelectorAll("[data-claim-seasonal-task]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.claimSeasonalTask??"";if(!h)return;const m=e.sim.claimSeasonalFestivalTask(h);e.showToast(m.msg,m.ok?"🏮":"⏳"),e.refreshAll()})}),t.querySelector("#btnClaimTetLiXi")?.addEventListener("click",()=>{const d=e.sim.claimDailyTetLiXi();e.showToast(d.msg,d.ok?"🏮":"⏳"),e.refreshAll()})}function pl(e){const t=e.root.querySelector("#financeDialogContent"),i=e.sim.state.finance,s=i.gateRevenue+i.ticketRevenue+i.shopRevenue+i.harvestRevenue,n=i.staffWagesPaid+i.constructionSpent,a=s-n,g=e.sim.getHourlyStaffWage();t.innerHTML=`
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
            <div style="display:flex;justify-content:space-between;"><span>🧦 Phụ tá (${g}/ca)</span><strong>-${i.staffWagesPaid.toLocaleString("vi-VN")} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:${a>=0?"#15803d":"#b45309"};">
              <span>Ròng</span><strong>${a>=0?"+":""}${a.toLocaleString("vi-VN")} Sickle</strong>
            </div>
          </div>
        </div>
      </div>
      <div id="hpvnExchange"></div>
    `,_a(t.querySelector("#hpvnExchange"),e)}function xa(e){const t=$t();return Ia().then(i=>{const s=e.root.querySelector("#albumDialog");i!==t&&s?.open&&e.activeAlbumTab==="cup"&&He(e);const n=e.root.querySelector("#houseCupIntroDialog");return i!==t&&n?.open&&La(e),i})}const Ta={match3:{nameVi:"Bùa Gặt",spriteIcon:"/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp"},caro:{nameVi:"Dò Mìn",spriteIcon:"/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1"},sudoku:{nameVi:"Số Học",spriteIcon:"/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp"},chess:{nameVi:"Bắn Cá",spriteIcon:"/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2"},blocks:{nameVi:"Sinh Vật",spriteIcon:"/game/trang-trai-hang-soc/sprites/beast_niffler.webp"},jigsaw:{nameVi:"Tranh Ghép",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp"},block_blast:{nameVi:"Khảm Ngọc",spriteIcon:"/game/trang-trai-hang-soc/sprites/res_brick.webp"},pvz:{nameVi:"Vườn Thủ",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp"},bubble_shooter:{nameVi:"Bắn Bóng",spriteIcon:"/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp"},farm:{nameVi:"Nông Trại",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"},derby:{nameVi:"Nông Trại",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"}};function ps(e,t){if(t==="match3")e.openMatch3Dialog();else if(t==="farm"){const i=e.sim.getFarmScoreSummary();e.showToast(`🌾 Nông Trại · Mốc #${i.currentMilestone} (${i.milestoneXp}/${i.milestoneXpRequired} XP) · Mốc tuần ${i.weeklyMilestonesCleared}/${i.minMilestonesForHouseCup}!`,"🌾")}else if(t==="derby"){e.activeQuestTab="derby",we(e);const i=e.root.querySelector("#questDialog");i&&!i.open&&i.showModal()}else e.openPuzzleArcadeDialog(t)}function To(e,t,i,s=!1){const n=ys();if(n.length===0)return"";const a=Fa(),g=n.map(o=>{const r=Ta[o.id],c=o.id==="derby",b=o.id==="farm",S=c?Ga:a,D=c?"việc tuần":b?"mốc tuần":"màn tuần",l=c?"việc":b?"mốc":"màn",y=o.byHouse[e],L=Math.max(0,Math.floor(i?.[o.id]??0)),H=!t&&o.leaderHouse!==null&&y?.rank===1&&y.rawPoints>0,w=o.leaderHouse?`<span class="hs-cup-disc-lead" data-house="${o.leaderHouse}">
            <img class="hs-cup-disc-crest" src="/game/trang-trai-hang-soc/sprites/crest-${o.leaderHouse.toLowerCase()}.webp" alt="" width="16" height="16">
            <span>${o.leaderHouse}</span>
            <strong>${o.leaderRawPoints.toLocaleString("vi-VN")}</strong>
          </span>`:'<span class="hs-cup-disc-lead is-empty">Chưa có đội dẫn đầu</span>';let f="Chưa phân Nhà";return!t&&y&&(y.rawPoints<=0?L>0&&L<S?f=s?`Bạn: ${L}/${S} ${D} · +0 đ`:`Bạn: ${L}/${S} ${D} · +0 Cúp`:L>=S?f=`Nhà bạn: 0 đ · Bạn ${L} ${D}`:f=s?"Nhà bạn: 0 đ":"Nhà bạn: 0 đ (+0 Cúp)":y.rank===1?s?f=L>0&&L<S?`Hạng 1 · ${y.rawPoints.toLocaleString("vi-VN")} đ · Bạn ${L}/${S} ${l}`:`Hạng 1 · ${y.rawPoints.toLocaleString("vi-VN")} đ`:f=L>0&&L<S?`Hạng 1 · +${y.cupPoints} đ · Bạn ${L}/${S} ${l}`:`Hạng 1 · +${y.cupPoints} đ Cúp`:f=s?`Hạng ${y.rank} (${y.rawPoints.toLocaleString("vi-VN")} đ) · Kém ${y.gapToFirst.toLocaleString("vi-VN")}`:`Hạng ${y.rank} (+${y.cupPoints} đ) · Kém ${y.gapToFirst.toLocaleString("vi-VN")}`),`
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
        <span class="hs-cup-kicker">⚔️ ${n.length} môn Cúp Nhà</span>
        <span class="hs-glance-chip" title="Chạm vào từng môn để vào thi đấu ghi điểm cho Nhà">👆 Chạm để đua</span>
      </div>
      <div class="hs-cup-disc-grid">${g}</div>
    </div>`}function ka(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cup-play]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.cupPlay;!n||!(n in Ta)||(i.root.querySelector(t)?.close(),ps(i,n))})})}function ko(e,t,i){const[s,n]=sa(t?null:e),a=s.isPlayerAlliance?s:n.isPlayerAlliance?n:null,g=Va(),o=g?.windowWeeks??3,r=As(g?.multiplierCap??2.5),c=(D,l)=>{const[y,L]=D.houses,H=D.balanceMultiplier>1.005,w=H?As(D.balanceMultiplier):"",f=H?`<span class="hs-cup-ally-mult" title="Hệ số cân bằng quân số khóa đầu tuần (TB ${o} tuần, tối đa ${r}×)">×${w} cân quân số</span>`:"",T=i&&H&&D.rawPoints>0?` · Gốc ${D.rawPoints.toLocaleString("vi-VN")} đ`:"";return`
      <div class="hs-cup-ally-side${D.isPlayerAlliance?" is-mine":""}" data-slot="${l}">
        <div class="hs-cup-ally-head">
          <span class="hs-cup-ally-crests">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${y.toLowerCase()}.webp" alt="${y}" width="22" height="22">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${L.toLowerCase()}.webp" alt="${L}" width="22" height="22">
          </span>
          <strong class="hs-cup-ally-pts">${i?`${D.points.toLocaleString("vi-VN")} đ`:"…"}</strong>
        </div>
        <div class="hs-cup-ally-name">${p(D.nameVi)}${D.isPlayerAlliance?'<span class="hs-cup-ally-badge">Liên minh bạn</span>':""}${f}</div>
        <div class="hs-cup-ally-houses">${y} + ${L}${T}</div>
      </div>`},b=Math.max(12,Math.min(88,s.sharePercent)),S=a?.allyHouse?`<div class="hs-cup-ally-foot hs-glance-strip"><span class="hs-glance-chip is-ok">🤝 Đồng minh tuần này: Nhà ${a.allyHouse}</span></div>`:"";return`
    <div class="hs-cup-alliances">
      <div class="hs-cup-ally-title-row">
        <span class="hs-cup-kicker">Liên Minh Tuần Này (2 vs 2)</span>
      </div>
      <div class="hs-cup-ally-vs">
        ${c(s,"a")}
        <span class="hs-cup-ally-divider" aria-hidden="true">VS</span>
        ${c(n,"b")}
      </div>
      <div class="hs-cup-tugbar" aria-hidden="true">
        <i class="is-a" style="width:${b}%"></i>
        <i class="is-b" style="width:${100-b}%"></i>
      </div>
      ${S}
    </div>`}function Ca(e,t,i){const s={},n=Na();if(e){const a=["match3","caro","sudoku","chess","blocks","jigsaw","block_blast","pvz","bubble_shooter","farm"];for(const g of a){const o=e[g]?.weekly;o&&o.weekKey===n&&o.stagesCleared>0&&(s[g]=Math.floor(o.stagesCleared))}}return i&&i.weeklyWeekKey===n&&i.weeklyMilestonesCleared>0&&(s.farm=Math.max(s.farm??0,Math.floor(i.weeklyMilestonesCleared))),t&&t.weekKey===n&&t.tasksCompleted>0&&(s.derby=Math.floor(t.tasksCompleted)),s}function Ma(e,t,i,s){const n=ys(),a=t?.mode==="f2",g=a||t?.mode==="medals"||n.length>0,o=g?Oa():null,r=["Gryffindor","Slytherin","Ravenclaw","Hufflepuff"].map(u=>({house:u,pts:Da(u),firsts:o?.[u]??0})).sort((u,k)=>k.pts-u.pts||k.firsts-u.firsts),c=Math.max(1,r[0].pts),b=t?.house===null,S=u=>`${u.toLocaleString("vi-VN")} đ`,D=r.map(u=>{const k=!b&&u.house===e,O=g&&u.firsts>0?`<span class="hs-cup-medals">${u.firsts} nhất môn</span>`:"",A=`${u.house}${k?'<span class="hs-cup-you">Nhà bạn</span>':""}${O}`,d=`<img class="hs-cup-crest" src="/game/trang-trai-hang-soc/sprites/crest-${u.house.toLowerCase()}.webp" alt="" width="32" height="32">`,h=Math.round(u.pts/c*100);return`
        <li class="hs-cup-row" data-house="${u.house}" data-mine="${k}">
          ${d}
          <span class="hs-cup-name">${A}</span>
          <span class="hs-cup-pts">${t?S(u.pts):"…"}</span>
          <span class="hs-cup-bar"><i style="width:${h}%"></i></span>
        </li>`}).join(""),l=t?.perTier??300,y=Math.min(l,t?.memberBank??0),L=ko(e,b,t),[H,w]=sa(b?null:e),f=H.isPlayerAlliance?H:w.isPlayerAlliance?w:null,T=Ra({cup:t,leadingAlliance:H,playerAlliance:f,noHouse:b,localPlays:i}),E=g?To(e,b,s,a):"";return{alliancesHtml:L,prizeBannerHtml:T,listHtml:D,disciplinesHtml:E,isMedalMode:g,noHouse:b,perTier:l,bank:y}}function Co(e){e.hasShownHouseCupIntro=!0,e.closeHudPopovers(),La(e);const t=e.root.querySelector("#houseCupIntroDialog");t&&!t.open&&t.showModal()}function La(e){const t=e.root.querySelector("#houseCupIntroDialogContent");if(!t)return;const i=e.sim.getPlayerHouse(),s=$t();xa(e).catch(()=>{});const{alliancesHtml:n,prizeBannerHtml:a,listHtml:g,disciplinesHtml:o,isMedalMode:r,noHouse:c,perTier:b,bank:S}=Ma(i,s,e.sim.state.minigamePlays,Ca(e.sim.state.minigameLeaderboard?.records,e.sim.state.weeklyDerby,e.sim.state.farmScore)),D=s?.memberTier??1,l=s?.memberDailyCap??0,y=s?.memberTodayPoints??0,L=ys(),H=L.some(E=>E.id==="farm"||E.id==="derby"),w=c?"/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/game/trang-trai-hang-soc/sprites/crest-${i.toLowerCase()}.webp`,f=r&&(s?.unlimited||l===0)?`Hôm nay: ${y.toLocaleString("vi-VN")} đ`:`Hôm nay: ${y.toLocaleString("vi-VN")}${l>0?`/${l.toLocaleString("vi-VN")}`:""} đ`,T=c?"Chưa phân Nhà":s?`${f} · Cúp Đợt ${D}: ${S.toLocaleString("vi-VN")}/${b.toLocaleString("vi-VN")} đ`:"Đang tải…";t.innerHTML=`
    <div class="hs-cup hs-cup-intro">
      <div class="hs-cup-intro-hero" data-house="${c?"":p(i)}">
        <img class="hs-cup-intro-crest" src="${w}" alt="" width="40" height="40" />
        <div class="hs-cup-intro-copy">
          <span class="hs-cup-kicker">${s?.weekKey?`Mùa giải Tuần ${p(s.weekKey)}`:"Cúp 4 Nhà"}</span>
          <strong class="hs-cup-intro-title">${c?"Chưa phân Nhà trên HPVN":`Nhà ${p(i)}`}</strong>
          <span class="hs-cup-intro-sub">${T}</span>
        </div>
      </div>

      ${n}
      ${a}
      <ol class="hs-cup-list hs-cup-intro-standings">${g}</ol>
      ${o}

      <div class="hs-dlg-actions">
        <button id="btnCupIntroPlay" type="button" class="brass-btn">Thi đấu ngay</button>
        ${H?"":'<button type="button" data-cup-play="derby" class="brass-btn">🏆 Derby</button>'}
        <button id="btnCupIntroClose" type="button" class="brass-btn gold-cta">Vào trang trại</button>
      </div>
    </div>
  `,t.querySelector("#btnCupIntroClose")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close()}),t.querySelector("#btnCupIntroPlay")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close();const E=e.sim.getLastPlayedMinigame();if(r){const u=new Set(L.map(k=>k.id));if(E!=="seedquiz"&&u.has(E)){ps(e,E);return}if(!c&&L.length>0){const k=L.filter(O=>(O.byHouse[i]?.rank??4)>1).sort((O,A)=>(O.byHouse[i]?.gapToFirst??0)-(A.byHouse[i]?.gapToFirst??0));if(k.length>0){ps(e,k[0].id);return}}}E==="caro"||E==="sudoku"||E==="chess"||E==="blocks"||E==="jigsaw"||E==="block_blast"||E==="pvz"||E==="bubble_shooter"?e.openPuzzleArcadeDialog(E):e.openMatch3Dialog()}),ka(t,"#houseCupIntroDialog",e)}function He(e){const t=e.root.querySelector("#albumDialogContent"),i=t.dataset.activeAlbumTabSig??"",s=`${e.activeAlbumTab}:${e.activeProfileSubTab}`,n=pt(t),a=e.sim.homeStateWhileVisiting??e.sim.state;e.sim.checkAndToastAchievements();const g=_s(a),o=xn(a),r=Ft.filter(T=>{const E=g.achievements[T.id];return!!(E?.unlockedAt&&!E?.claimedAt)}).length,c=e.sim.getUnlockedLoginDayMax(a),b=Gt.filter(T=>T.day<=c&&!g.claimedLoginDays.includes(T.day)).length,S=e.sim.evaluateCollectionAlmanac(),D=e.sim.getDecoCollectionBookSets(),l=D.filter(T=>T.canClaim).length,y=S.claimableCount+l,L=r+b+y,H=(T,E,u=0)=>`<button type="button" role="tab" data-atab="${T}" aria-selected="${e.activeAlbumTab===T}" class="hs-tab">${E}${u>0?`<span class="hs-tab-badge">${u}</span>`:""}</button>`,w=`
      <div class="hs-tabs" role="tablist" aria-label="Hồ Sơ, Cúp &amp; Xếp Hạng">
        ${H("profile","Hồ sơ",L)}${H("cup","Cúp Nhà")}${H("leaderboard","Xếp hạng")}
      </div>
    `;let f="";if(e.activeAlbumTab==="cup"){const T=e.sim.getPlayerHouse(),E=$t();xa(e).catch(()=>{});const{alliancesHtml:u,prizeBannerHtml:k,listHtml:O,disciplinesHtml:A,noHouse:d,perTier:h,bank:m}=Ma(T,E,a.minigamePlays,Ca(a.minigameLeaderboard?.records,a.weeklyDerby,a.farmScore)),M=V=>`${V.toLocaleString("vi-VN")} đ`,I=(V,z,v,_,C="",q=!1)=>`
        <li class="hs-cup-row"${C?` data-house="${C}" data-mine="${q}"`:""}>
          <span></span>
          <span class="hs-cup-name">${z}</span>
          <span class="hs-cup-pts">${v}</span>
          ${_===null?"":`<span class="hs-cup-bar"><i style="width:${_}%"></i></span>`}
        </li>`,B=E?d?I("","Chưa phân Nhà trên HPVN","0 đ",null):I("","Hôm nay",M(E.memberTodayPoints),null)+I("",`Đợt ${E.memberTier}`,`${m} / ${M(h)}`,Math.round(m/h*100)):"";f=`
        <div class="hs-cup">
          <div class="hs-cup-kicker hs-cup-kicker-row hs-glance-strip">
            <span class="hs-glance-chip">📅 ${E?.weekKey?`Tuần ${p(E.weekKey)}`:"Đang tải…"}</span>
            ${!d&&E?`<span class="hs-glance-chip is-gold">🔥 ${M(E.memberTodayPoints)} hôm nay</span>`:""}
            ${!d&&E?`<span class="hs-glance-chip">🏆 Đợt ${E.memberTier}: ${m}/${h}</span>`:""}
            <button type="button" id="btnOpenLeaderboardFromCup" class="brass-btn hs-cup-info-btn" title="Mở Bảng Xếp Hạng chi tiết từng môn">🏆 BXH từng môn</button>
          </div>
          ${u}
          ${k}
          <ol class="hs-cup-list">${O}</ol>
          ${A}
          ${B?`<ul class="hs-cup-me">${B}</ul>`:""}
        </div>
      `}else if(e.activeAlbumTab==="leaderboard")f='<div id="leaderboardTabMount"></div>';else{const T=e.sim.getPlayerHouse(),u=$t()?.house===null,k=u?"/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/game/trang-trai-hang-soc/sprites/crest-${T.toLowerCase()}.webp`,O=u?"Chưa phân Nhà":T,A=(M,I,B=0)=>`<button type="button" role="tab" data-psub="${M}" aria-selected="${e.activeProfileSubTab===M}" class="lb-scope-pill ${e.activeProfileSubTab===M?"active":""}">${I}${B>0?`<span class="hs-tab-badge">${B}</span>`:""}</button>`;let d="";if(e.activeProfileSubTab==="achievements"){const M=Date.now(),I={farm:st(a,"farm",M),building:st(a,"building",M),puzzle:st(a,"puzzle",M),language:st(a,"language",M),social:st(a,"social",M),collection:st(a,"collection",M)},B=[["all","Tất cả"],["farm","Mùa vụ"],["building","Kiến trúc"],["puzzle","Khảo thí"],["language","Đa ngữ"],["social","Xã hội"],["collection","Sưu tầm"]],V=e.activeAchievementFilterCat??"all",z=Ft.filter(v=>V==="all"||v.category===V).slice().sort((v,_)=>{const C=q=>g.achievements[q]?.unlockedAt&&!g.achievements[q]?.claimedAt?1:0;return C(_.id)-C(v.id)});d=`
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <h3 class="hs-section-title" style="margin:0;">52 Thành tựu</h3>
              <span style="font-size:12px;font-weight:700;color:var(--ink-gold);">${o.unlocked}/${o.total} (${o.completionPct}%)</span>
              ${r>0?`<button id="btnClaimAllAchievements" type="button" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận tất cả (${r})</button>`:""}
            </div>
            <progress max="${o.total}" value="${o.unlocked}" style="width:100%;margin-bottom:8px;"></progress>
            <div class="lb-scope-pills" role="group" aria-label="Lọc thành tựu theo nhóm">
              ${B.map(([v,_])=>`<button type="button" data-ach-cat="${v}" aria-pressed="${V===v}" class="lb-scope-pill ${V===v?"active":""}">${_}</button>`).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${z.map(v=>{const _=g.achievements[v.id],C=!!_?.unlockedAt,q=!!_?.claimedAt,$=Math.min(v.target,Math.max(0,I[v.category]??0)),F=$.toLocaleString("vi-VN"),N=v.target.toLocaleString("vi-VN");return`
                <div class="aaa-ach-card" data-ach-card="${v.id}" data-unlocked="${C}">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                    <div style="min-width:0;flex:1;">
                      <div class="hs-card-title">${v.titleVi}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">${v.descVi} · <strong>+${v.rewardSickle} Sickle, +${v.rewardStars} 🌟</strong></div>
                      ${C?"":`<progress max="${v.target}" value="${$}" style="width:100%;max-width:220px;height:6px;margin-top:4px;"></progress>`}
                    </div>
                  </div>
                  <div data-ach-cta style="flex-shrink:0;text-align:right;">
                    ${q?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':C?`<button type="button" data-claim-ach="${v.id}" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận</button>`:`<span style="font-size:11px;font-weight:700;color:var(--ink-soft);">${F}/${N}</span>`}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="friendship"){const M=e.sim.getRealTimePeriod(),I=fs();d=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Phim cốt truyện</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
              ${Tn.map(B=>{const V=a.level>=B.unlockLevel||e.sim.isHeadmasterPreview;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${B.titleVi}</div>
                    <div style="font-size:11px;color:var(--ink-soft);">Cấp ${B.unlockLevel}</div>
                    <button type="button" data-play-cutscene="${B.id}" ${V?"":"disabled"} class="brass-btn ${V?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${V?"Xem":`Cấp ${B.unlockLevel}`}
                    </button>
                  </div>
                `}).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${ba.map(B=>{const V=kn(B.id,M),z=g.npcFriendship[B.id]??{villagerId:B.id,level:1,xp:0},v=z.level*60,_=z.lastTalkedDayKey===I,C=z.lastGiftedDayKey===I,q=Li[B.id],$=!!z.claimedMilestones?.includes(5),F=!$&&(z.level>=5||a.sandboxMode);return`
                <div class="aaa-slot-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <strong class="hs-card-title">${B.nameVi}</strong>
                      <span style="font-size:12px;color:var(--ink-soft);"> · ${B.titleVi}</span>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:var(--berry);">Cấp ${z.level}/10 (${z.xp}/${v})</span>
                  </div>
                  <div style="font-size:12px;color:var(--ink-soft);">${V.activityVi}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" data-npc-talk="${B.id}" data-choice="0" ${_?"disabled":""} class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${_?"✓ Đã trò chuyện":"Trò chuyện (+35 XP)"}
                    </button>
                    ${_?"":`<button type="button" data-npc-talk="${B.id}" data-choice="1" class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">Gợi chuyện (+25 XP)</button>`}
                    ${$?`<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);align-self:center;">✓ ${p(q.keepsakeNameVi)}</span>`:`<button type="button" data-npc-keepsake="${B.id}" ${F?"":"disabled"} class="brass-btn ${F?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;" title="${p(q.keepsakeBonusVi)}">🎁 Kỷ vật Lv.5</button>`}
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                    ${C&&!a.sandboxMode?'<span style="font-size:11px;font-weight:700;color:var(--farm-green-text);">✓ Hôm nay đã tặng quà thân thiết</span>':q.favoriteGifts.map(N=>{const G=le(N),U=e.sim.getFarmItemCount(N),x=a.sandboxMode||U>=1;return`<button type="button" data-npc-gift="${B.id}" data-gift-item="${N}" ${x?"":"disabled"} class="brass-btn ${x?"gold-cta":""}" style="min-height:34px;font-size:11px;padding:2px 8px;">💝 Tặng ${p(G.name)} (${a.sandboxMode?"∞":U})</button>`}).join("")}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="almanac"){const M=S,I=M.chapters.map(v=>{const _=Math.min(100,Math.round(v.discoveredCount/Math.max(1,v.totalCount)*100)),C=v.sampleEntries.map(q=>`<span class="owl-rew-pill ${q.unlocked?"xp":""}" style="opacity:${q.unlocked?"1":"0.45"};font-size:11px;">${q.icon} ${p(q.nameVi)}</span>`).join("");return`
              <div class="quest-card-mini" style="margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${v.icon} ${p(v.titleVi)}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">${p(v.subtitleVi)} · ${p(v.rewardLabelVi)}</div>
                  </div>
                  ${v.claimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-almanac="${v.id}" ${v.canClaim?"":"disabled"} class="brass-btn ${v.canClaim?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận chương</button>`}
                </div>
                <div class="quest-bar" style="margin:6px 0;"><div class="quest-bar-fill" style="width:${_}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;">${C}</div>
              </div>
            `}).join(""),B=`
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
              ${M.grandTrophyClaimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Danh hiệu vĩnh viễn</span>':`<button type="button" data-claim-almanac="grand_trophy" ${M.allChaptersClaimed||a.sandboxMode?"":"disabled"} class="brass-btn ${M.allChaptersClaimed||a.sandboxMode?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🏆 Nhận Đại Cúp</button>`}
            </div>
          </div>
        `,z=`
          <section class="hs-deco-book-section" aria-label="Sổ Bộ Sưu Tập Trang Trí">
            <div class="hs-deco-book-head">
              <h3 class="hs-section-title" style="margin:0;">🏆 Bộ Sưu Tập Trang Trí (${D.filter(v=>v.claimed).length}/${D.length})</h3>
              <span class="hs-glance-chip" title="Sở hữu đủ mốc trang trí của từng bộ để mở thưởng">🎁 Đủ mốc → Nhận thưởng</span>
            </div>
            <div class="hs-deco-book-grid">
              ${D.map(v=>{const _=Math.min(100,Math.round(v.owned/Math.max(1,v.milestoneTarget)*100));return`
                    <article class="hs-deco-book-card ${v.claimed?"is-claimed":v.canClaim?"is-ready":""}">
                      <div class="hs-deco-book-top">
                        <strong class="hs-deco-book-name">${v.emoji} ${p(v.titleVi)}</strong>
                        <span class="hs-deco-book-count">${v.owned}/${v.total}</span>
                      </div>
                      <div class="quest-bar" style="height:6px;margin:4px 0;">
                        <div class="quest-bar-fill" style="width:${_}%"></div>
                      </div>
                      <div class="hs-deco-book-foot">
                        <span class="hs-deco-book-rew">${p(v.rewardLabelVi)}</span>
                        ${v.claimed?'<span class="hs-deco-status is-claimed">✓ Đã nhận</span>':v.canClaim?`<button type="button" class="brass-btn gold-cta hs-deco-claim-btn" data-claim-deco-set="${p(v.id)}">🎁 Nhận Thưởng Bộ</button>`:`<span class="hs-deco-status is-locked">${v.owned}/${v.milestoneTarget} món</span>`}
                      </div>
                    </article>
                  `}).join("")}
            </div>
          </section>
        `;d=B+I+z}else d=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Điểm danh 7 ngày</h3>
            <div class="aaa-slot-grid">
              ${Gt.map(M=>{const I=g.claimedLoginDays.includes(M.day),B=!I&&M.day<=c;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${M.titleVi}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">
                      +${M.galleons} Sickle · +${M.magicStars} 🌟${M.phoenixTalismans>0?` · +${M.phoenixTalismans} Bùa`:""}
                    </div>
                    ${I?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-login="${M.day}" ${B?"":"disabled"} class="brass-btn ${B?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                            ${B?"Nhận":"Chờ mở"}
                          </button>`}
                  </div>
                `}).join("")}
            </div>
          </div>
        `;const h=a.settings.strollRobeId??"burrow_classic",m=Ai.map(M=>{const I=Ei[M],B=M===h;return`
          <button
            type="button"
            class="hs-robe-pill ${B?"is-active":""}"
            data-stroll-robe="${M}"
            aria-pressed="${B}"
          >
            <span class="hs-robe-swatch" style="background:${I.scarfPrimary};border-color:${I.scarfAccent};" aria-hidden="true"></span>
            <span>${p(I.labelVi)}</span>
          </button>
        `}).join("");f=`
        <div class="hs-profile-card" data-house="${p(T)}">
          <img class="hs-profile-crest" src="${k}" alt="" width="36" height="36" />
          <div class="hs-profile-info">
            <div class="hs-profile-head">
              <strong class="hs-profile-name">${p(a.parkName)}</strong>
              <span class="hs-profile-house">${p(O)}</span>
            </div>
            <div class="hs-profile-meta hs-glance-strip">
              <span class="hs-glance-chip">⭐ Lv.${a.level}</span>
              <span class="hs-glance-chip">${p(vs(a.level))}</span>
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
          ${A("login7","Điểm danh",b)}${A("achievements","Thành tựu",r)}${A("friendship","Dân làng")}${A("almanac","Bách khoa",y)}
        </div>
        ${d}
      `}if(t.innerHTML=w+f,t.dataset.activeAlbumTabSig=s,Xe(t,n,!!(i&&i!==s)),e.activeAlbumTab==="leaderboard"){const T=t.querySelector("#leaderboardTabMount");e.leaderboardModal?e.leaderboardModal.render(T):(T&&(T.innerHTML='<p class="hs-lb-note">Đang tải…</p>'),e.getLeaderboardModal().then(E=>{E.configure(e.sim.getLastPlayedMinigame()),e.activeAlbumTab==="leaderboard"&&(E.render(),E.syncCloud())},()=>{}))}t.querySelector("#btnOpenLeaderboardFromCup")?.addEventListener("click",()=>{e.openLeaderboardDialog()}),t.querySelector("#btnOpenCupIntroFromTab")?.addEventListener("click",()=>{e.root.querySelector("#albumDialog")?.close(),Co(e)}),ka(t,"#albumDialog",e),t.querySelectorAll("[data-atab]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.atab;e.activeAlbumTab=E,He(e),E==="leaderboard"&&e.leaderboardModal&&e.leaderboardModal.syncCloud()})}),t.querySelectorAll("[data-psub]").forEach(T=>{T.addEventListener("click",()=>{e.activeProfileSubTab=T.dataset.psub,He(e)})}),t.querySelectorAll("[data-stroll-robe]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.strollRobe,u=e.sim.setStrollRobe(E);e.showToast(u.msg,"✨"),t.querySelectorAll("[data-stroll-robe]").forEach(k=>{const O=k.dataset.strollRobe===u.robe.id;k.classList.toggle("is-active",O),k.setAttribute("aria-pressed",String(O))})})}),t.querySelector("#btnClaimAllAchievements")?.addEventListener("click",()=>{const T=e.sim.claimAllAchievements();e.showToast(T.msg,T.ok?"🎖️":"⚠️"),He(e)}),t.querySelectorAll("[data-ach-cat]").forEach(T=>{T.addEventListener("click",()=>{e.activeAchievementFilterCat=T.dataset.achCat||"all",He(e)})}),t.querySelectorAll("[data-claim-ach]").forEach(T=>{T.addEventListener("click",()=>{const E=String(T.dataset.claimAch),u=e.sim.claimAchievement(E);if(e.showToast(u.msg,u.ok?"🎖️":"⚠️"),!u.ok)return;const k=t.querySelector(`[data-ach-card="${E}"]`),O=k?.querySelector("[data-ach-cta]");if(k&&O){O.innerHTML='<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>',k.classList.remove("is-patched-pop"),k.offsetWidth,k.classList.add("is-patched-pop");const A=e.sim.homeStateWhileVisiting??e.sim.state,d=_s(A),h=Ft.filter(z=>{const v=d.achievements[z.id];return!!(v?.unlockedAt&&!v?.claimedAt)}).length,m=t.querySelector("#btnClaimAllAchievements");m&&(h>0?m.textContent=`Nhận tất cả (${h})`:m.remove());const M=t.querySelector('[data-psub="achievements"] .hs-tab-badge');M&&(h>0?M.textContent=String(h):M.remove());const I=e.sim.getUnlockedLoginDayMax(A),B=Gt.filter(z=>z.day<=I&&!d.claimedLoginDays.includes(z.day)).length,V=t.querySelector('[data-atab="profile"] .hs-tab-badge');V&&(h+B>0?V.textContent=String(h+B):V.remove()),e.refreshHeader();return}He(e)})}),t.querySelectorAll("[data-play-cutscene]").forEach(T=>{T.addEventListener("click",()=>{e.playStoryCutscene(String(T.dataset.playCutscene))})}),t.querySelectorAll("[data-npc-talk]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcTalk,u=Number(T.dataset.choice)===1?1:0,k=e.sim.talkWithVillagerChoice(E,u);e.showToast(k.msg,k.ok?"💝":"☕"),He(e)})}),t.querySelectorAll("[data-npc-gift]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcGift,u=T.dataset.giftItem,k=e.sim.giftItemToVillager(E,u);e.showToast(k.msg,k.ok?"💝":"🧺"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-npc-keepsake]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcKeepsake,u=e.sim.claimVillagerKeepsake(E);e.showToast(u.msg,u.ok?"🎁":"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-almanac]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.claimAlmanac,u=e.sim.claimAlmanacChapterReward(E);e.showToast(u.msg,u.ok?"📚":"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-deco-set]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.claimDecoSet;if(!E)return;const u=e.sim.claimDecoCollectionSetReward(E);u.ok||e.showToast(u.msg,"🔒"),He(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-login]").forEach(T=>{T.addEventListener("click",()=>{const E=e.sim.claimLoginDayReward(Number(T.dataset.claimLogin));e.showToast(E.msg,E.ok?"📅":"🔒"),He(e)})})}function we(e){qi("quest");const t=e.root.querySelector("#questDialogContent");if(!t)return;const i=e.sim.ensureFarmBarn(),s=e.sim.getActiveStoryQuest(),n=e.sim.getStoryAutoActionPreview(),a=e.sim.getGardenQuestSummary(),g=e.sim.getReadyOwlOrdersCount(),o=(s?.completed?1:0)+a.readyCount+e.sim.state.owlQuests.filter(m=>m.completed&&!m.claimed).length+e.sim.state.dailyQuests.filter(m=>m.completed&&!m.claimed).length,r=e.sim.getWeeklyDerbySummary(),c=r.claimableMilestonesCount+(r.activeTaskReady?1:0);if(!e.selectedOwlOrderId||!i.owlOrders.some(m=>m.id===e.selectedOwlOrderId)){const m=i.owlOrders.find(M=>e.sim.canFulfillFarmOwlOrder(M));e.selectedOwlOrderId=(m??i.owlOrders[0])?.id??null}const b=`
      <div class="workshop-tabs" role="group" aria-label="Đơn Hàng Cú, Nhiệm Vụ &amp; Derby" style="margin-bottom:12px;">
        <button type="button" data-qtab="orders" data-active="${e.activeQuestTab==="orders"}" aria-pressed="${e.activeQuestTab==="orders"}" class="brass-btn">
          Đơn Cú <span class="nb-tab-badge">${g}/${i.owlOrders.length}</span>
        </button>
        <button type="button" data-qtab="quests" data-active="${e.activeQuestTab==="quests"}" aria-pressed="${e.activeQuestTab==="quests"}" class="brass-btn">
          Nhiệm Vụ ${o>0?`<span class="nb-tab-badge">${o}</span>`:""}
        </button>
        <button type="button" data-qtab="derby" data-active="${e.activeQuestTab==="derby"}" aria-pressed="${e.activeQuestTab==="derby"}" class="brass-btn">
          🏆 Derby ${c>0?`<span class="nb-tab-badge">${c}</span>`:""}
        </button>
      </div>
    `;if(e.activeQuestTab==="derby"){const m=t.dataset?.activeQuestTab,M=typeof t.scrollTop=="number"?t.scrollTop:0;t.innerHTML=b+ho(e),t.dataset&&(t.dataset.activeQuestTab="derby"),typeof t.scrollTop=="number"&&(t.scrollTop=m==="derby"?M:0),t.querySelectorAll("[data-qtab]").forEach(I=>{I.addEventListener("click",()=>{e.activeQuestTab=I.dataset.qtab,we(e)})}),$o(t,e,()=>we(e));return}if(t.dataset&&(t.dataset.activeQuestTab=e.activeQuestTab),e.activeQuestTab==="orders"){const m=Date.now();e.sim.tickTrashedOwlOrders(m);const M=i.owlOrders.find(q=>q.id===e.selectedOwlOrderId)??i.owlOrders[0],I=!!(M?.trashedUntilAt&&M.trashedUntilAt>m),B=M?e.sim.canFulfillFarmOwlOrder(M):!1,V=(i.deliveryStreak??0)%3,z=i.owlOrders.map(q=>{const $=M?.id===q.id,F=!!(q.trashedUntilAt&&q.trashedUntilAt>m),N=!F&&e.sim.canFulfillFarmOwlOrder(q),G=F?Math.max(1,Math.ceil((q.trashedUntilAt-m)/1e3)):0,U=q.portraitSprite||xo[q.senderId]||(q.senderName.includes("Luna")?"crest-ravenclaw":void 0),x=U&&/^[a-z0-9_-]+$/i.test(U)?U:null,R=x?`<img src="/game/trang-trai-hang-soc/sprites/${x}.webp" alt="${p(q.senderName)}" class="owl-note-portrait" />`:`<span class="owl-note-emoji">${p(De(q.portraitEmoji,q.senderName))}</span>`,P=F?`<span style="font-size:11px;font-weight:700;opacity:0.78;">⏳ ${ce(G)}</span>`:q.requirements.slice(0,3).map(K=>{const Q=le(K.itemId);return`<img src="${Q.iconSrc}" alt="${p(Q.name)}" title="${K.qty} ${p(Q.name)}" class="owl-note-mini-item" />`}).join(""),j=e.sim.getOwlOrderSpotlightBonus(q);return`
            <button
              type="button"
              class="owl-pin-note ${$?"selected":""} ${N?"ready":""}"
              style="${F?"opacity:0.68;":""}"
              data-select-owl="${p(q.id)}"
            >
              <div class="owl-note-avatar-box">${R}</div>
              <div class="owl-note-info">
                <div class="owl-note-sender">${F?"Đang gọi đơn mới":p(q.senderName)}</div>
                <div class="owl-note-mini-row">${P}</div>
                ${!F&&q.isFeastMarquee?'<span class="owl-feast-tag">🎪 Tiệc</span>':""}
                ${!F&&j.hasSpotlight?'<span class="owl-spotlight-tag">🎪 +1🌿</span>':""}
              </div>
              ${N?'<span class="owl-ready-tick" aria-label="Đủ hàng">✓</span>':""}
            </button>
          `}).join(""),v=q=>{if(!q)return"";const $=Date.now();if(!!(q.trashedUntilAt&&q.trashedUntilAt>$)){const G=Math.max(1,Math.ceil((q.trashedUntilAt-$)/1e3));return`
            <div class="owl-detail-sheet">
              <div class="owl-detail-head">
                <div>
                  <div class="owl-detail-title">🦉 Đơn Đang Làm Mới</div>
                  <div class="owl-detail-sub hs-glance-strip" title="Xé đơn khó miễn phí không giới hạn lượt — đơn mới tự về sau 5 phút hoặc gọi ngay bằng 1 Cát Thời Gian">
                    <span class="hs-glance-chip">⏳ ${ae(G)}</span>
                    <span class="hs-glance-chip is-ok">🧹 Miễn phí</span>
                    <span class="hs-glance-chip is-gold">⚡ 1 ⏳ gọi gấp</span>
                  </div>
                </div>
              </div>
              <button type="button" id="btnRestoreTrashedOwlOrder" class="brass-btn gold-cta" style="width:100%;margin-top:10px;padding:8px 12px;">
                ⏳ Gọi đơn mới ngay (1 Cát)
              </button>
            </div>
          `}const N=e.sim.getOwlOrderSpotlightBonus(q);return`
          <div class="owl-detail-sheet">
            <div class="owl-detail-head">
              <div class="owl-detail-head-copy">
                <div class="owl-detail-title">${p(q.senderName)}</div>
                <div class="owl-detail-sub hs-glance-strip">
                  <span class="hs-glance-chip">🦉 ${p(q.owlName)}</span>
                  <span class="hs-glance-chip is-gold" title="Giao liên tiếp 3 đơn nhận thưởng chuỗi +20% Sickle và +1 Phân Ủ Thảo Dược">🔥 ${V}/3 · +20%🪙 +1🌿</span>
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
              ${q.requirements.map((G,U)=>{const x=le(G.itemId),R=e.sim.getFarmItemCount(G.itemId),P=e.sim.ensureNeighborSocial(),j=Math.max(0,ns-P.dailyOwlHelpRequestedCount),K=e.sim.getOwlRequirementHelpState(q.id,U),Q=!!K?.fulfilledAt,Z=e.sim.state.sandboxMode||Q||R>=G.qty,ne=Q?`<span class="owl-help-tag done">✓ ${p(K?.helperEmoji??"🦉")}</span>`:K?'<span class="owl-help-tag waiting">🦉 Đang gọi...</span>':Z?'<span class="owl-req-status">✓</span>':`<div class="owl-req-actions">
                            <button type="button" class="brass-btn owl-ask-help-btn" data-jump-owl-item="${p(G.itemId)}" title="Dẫn tới ruộng hoặc xưởng sản xuất món này">→ Tìm</button>
                            <button type="button" class="brass-btn owl-ask-help-btn" data-ask-owl-help="${U}" ${j<=0?"disabled":""} title="Nhờ bạn">🤝 Nhờ (${j})</button>
                          </div>`;return`
                    <div class="owl-req-row ${Z?"ok":"lack"}">
                      <img src="${x.iconSrc}" alt="${p(x.name)}" class="owl-req-img" />
                      <div class="owl-req-meta">
                        <div class="owl-req-name">${p(x.name)}</div>
                        <div class="owl-req-count">${Q?"✓":`${e.sim.state.sandboxMode?"∞":R}/${G.qty}`}</div>
                      </div>
                      ${ne}
                    </div>
                  `}).join("")}
            </div>

            <div class="owl-reward-box">
              <div class="owl-reward-pills">
                <span class="owl-rew-pill gold">🪙 +${q.rewardSickle}</span>
                <span class="owl-rew-pill xp">⭐ +${q.rewardXp+(N?.bonusXp??0)}</span>
                ${N?.hasSpotlight?`<span class="owl-rew-pill plug">${X("prop_ribbon_unveil")} +${N.bonusCompost}🌿</span>`:""}
                ${q.rewardMugglePlug?`<span class="owl-rew-pill plug">🔌 +${q.rewardMugglePlug}</span>`:""}
                ${(q.isFeastMarquee||(i.ordersDelivered+1)%3===0)&&e.sim.getPhoenixTalismanCount()<Qe?`<span class="owl-rew-pill plug">${X("beast_phoenix")} +1</span>`:""}
              </div>
            </div>
          </div>
        `},_=(q,$)=>{q.querySelector("#btnTrashOwlOrder")?.addEventListener("click",()=>{if($){const F=e.sim.trashFarmOwlOrder($.id);e.showToast(F.msg,F.ok?"🧹":"⚠️"),we(e)}}),q.querySelector("#btnRestoreTrashedOwlOrder")?.addEventListener("click",()=>{if($){const F=e.sim.instantRestoreTrashedOwlOrder($.id);e.showToast(F.msg,F.ok?"🦉":"⏳"),we(e),e.refreshHeader()}}),q.querySelector("#btnRefreshOwlOrder")?.addEventListener("click",()=>{$&&(e.sim.refreshFarmOwlOrder($.id),e.selectedOwlOrderId=null,we(e))}),q.querySelectorAll("[data-ask-owl-help]").forEach(F=>{F.addEventListener("click",()=>{if(!$)return;const N=Number(F.dataset.askOwlHelp);if(!Number.isFinite(N))return;const G=e.sim.requestPlayerOwlCrateHelp($.id,N);G.ok||e.showToast(G.msg,"⚠️"),we(e)})}),q.querySelectorAll("[data-jump-owl-item]").forEach(F=>{F.addEventListener("click",()=>{const N=F.dataset.jumpOwlItem;e.root.querySelector("#questDialog")?.close(),e.jumpToMissingFarmItem(N)})})},C=v(M);t.innerHTML=`
        ${b}
        <div class="owl-pinboard-shell">
          <div class="owl-pinboard-grid">
            <div class="owl-pin-notes-col">${z}</div>
            ${C}
          </div>
          <div class="owl-cta-bar">
            <button
              type="button"
              id="btnSendOwlOrder"
              class="owl-green-send-btn ${B?"ready":"not-ready"}"
            >
              ${I?"⏳ Gọi đơn (1 Cát)":B?"Giao hàng":"Mở Kho"}
            </button>
          </div>
        </div>
      `,t.querySelectorAll("[data-qtab]").forEach(q=>{q.addEventListener("click",()=>{e.activeQuestTab=q.dataset.qtab,we(e)})}),t.querySelectorAll("[data-select-owl]").forEach(q=>{q.addEventListener("click",()=>{const $=q.dataset.selectOwl??null;if(!$||$===e.selectedOwlOrderId)return;e.selectedOwlOrderId=$;const N=e.sim.ensureFarmBarn().owlOrders.find(x=>x.id===$),G=t.querySelector(".owl-detail-sheet"),U=t.querySelector("#btnSendOwlOrder");if(N&&G&&U){t.querySelectorAll("[data-select-owl]").forEach(j=>{j.classList.toggle("selected",j.dataset.selectOwl===$)}),G.outerHTML=v(N);const x=t.querySelector(".owl-detail-sheet");x&&_(x,N);const R=!!(N.trashedUntilAt&&N.trashedUntilAt>Date.now()),P=!R&&e.sim.canFulfillFarmOwlOrder(N);U.classList.toggle("ready",P),U.classList.toggle("not-ready",!P),U.textContent=R?"⏳ Gọi đơn (1 Cát)":P?"Giao hàng":"Mở Kho";return}we(e)})}),_(t,M),t.querySelector("#btnSendOwlOrder")?.addEventListener("click",()=>{const q=e.sim.ensureFarmBarn(),$=q.owlOrders.find(N=>N.id===e.selectedOwlOrderId)??q.owlOrders[0];if(!$)return;if($.trashedUntilAt&&$.trashedUntilAt>Date.now()){const N=e.sim.instantRestoreTrashedOwlOrder($.id);e.showToast(N.msg,N.ok?"🦉":"⏳"),we(e),e.refreshHeader();return}if(!e.sim.canFulfillFarmOwlOrder($)){const N=e.sim.fulfillFarmOwlOrder($.id);e.showToast(N.msg,"🧺"),e.root.querySelector("#questDialog").close(),e.openWorkshopDialog("barn");return}const F=e.sim.fulfillFarmOwlOrder($.id);F.ok&&(Hi(),e.showToast(F.msg,"🦉")),e.selectedOwlOrderId=null,we(e)});return}const S=Date.now(),D=(m,M,I=!1,B=!1)=>{const V=Math.min(100,Math.round(m.progress/Math.max(1,m.targetAmount)*100)),z=I&&m.dialogue?m.dialogue.length>72?`<details class="hs-glance-details"><summary>${X("m3_piece_scroll")} Lời nhắn cốt truyện</summary><p>${p(m.dialogue)}</p></details>`:`<div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.35;">${p(m.dialogue)}</div>`:"",v=B&&!m.completed&&!m.claimed&&m.rerollCooldownUntil&&m.rerollCooldownUntil>S?Math.ceil((m.rerollCooldownUntil-S)/1e3):0,_=B&&a.dailyLimitReached,C=B&&!_&&!m.completed&&!m.claimed?`<button type="button" data-garden-reroll="${p(m.id)}" class="brass-btn" ${v>0?"disabled":""} style="padding:4px 9px;font-size:11px;min-height:30px;margin-top:6px;" title="Đổi sang một nhiệm vụ làm vườn khác (hồi chiêu 2 phút)">${v>0?`⏳ ${ce(v)}`:"↻ Đổi việc"}</button>`:"";return`
        <div class="quest-card-mini" style="color:var(--ink);${_?"opacity:0.78;":""}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <span class="hs-card-title" style="color:var(--ink);">${p(m.giverEmoji)} ${p(m.title)}</span>
            <span class="hs-glance-chip">${p(M)}</span>
          </div>
          ${z}
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${V}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
            <span class="hs-glance-chip ${m.completed?"is-ok":""}">${Math.min(m.progress,m.targetAmount)}/${m.targetAmount}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip is-gold">🪙 +${m.rewardSickle}</span>
              <span class="hs-glance-chip">⭐ +${m.rewardXp}</span>
              ${m.rewardFarmXp&&m.rewardFarmXp>0?`<span class="hs-glance-chip is-ok">🌾 +${m.rewardFarmXp}</span>`:""}
              ${m.rewardTimeSand>0?`<span class="hs-glance-chip is-gold">⏳ +${m.rewardTimeSand}</span>`:""}
            </div>
          </div>
          ${_?`<div style="margin-top:6px;font-size:12px;color:var(--ink-soft);font-weight:700;">⏳ Đã đủ ${a.dailyLimit}/${a.dailyLimit} hôm nay · Hẹn 00:00</div>`:m.claimed?'<div style="margin-top:6px;font-size:12px;color:#15803d;font-weight:700;">✓ Đã nhận</div>':m.completed?`<button type="button" data-modal-claim="${p(m.id)}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">🎁 Nhận</button>`:I?`<button id="btnModalStarStory" type="button" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">${p(n.shortLabel)}</button>`:C}
        </div>
      `},l=e.sim.getRequiredLevelTrial(),y=e.sim.getWinsProgressForCurrentLevel(),L=m=>{const M=e.sim.getDisciplineStageInfo(m);return M.isMaxed?`👑${M.maxStage}`:`${M.currentStage}/${M.maxStage}`},H=l&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="hs-card-title">
              🔥 Đề Cử (${y.current}/${y.required}): ${l.icon} ${p(l.shortVi)} (${L(l.kind)})
            </div>
            <button type="button" data-modal-open-trial="${l.kind}" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">▶️ Chơi</button>
          </div>
        </div>
      `:"",w=s?`Ch.${s.chapter??1} · ${e.sim.state.storyQuestIndex+1}/${an.length}`:"",f=e.sim.getYuleEventStatus(),T=f.dayDef?.main,E=f.day>0&&f.claimedMainDays.includes(f.day),u=T?Is(e.sim.state,T):0,k=!!(T&&u>=T.amount),O=T?Math.min(100,Math.round(u/Math.max(1,T.amount)*100)):0,A=f.dayDef?.side.map(m=>{const M=f.claimedSideTaskIds.includes(m.id),I=Is(e.sim.state,m),B=I>=m.amount;return`<div class="quest-card-mini" style="padding:9px;margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:12px;font-weight:700;">${p(m.titleVi)} <span style="color:var(--ink-soft);">(${Math.min(I,m.amount)}/${m.amount} • +${m.rewardSickles.toLocaleString("vi-VN")} 🪙)</span></span>${M?'<span style="color:#15803d;font-weight:800;">✓</span>':`<button type="button" class="brass-btn ${B?"gold-cta":""}" data-yule-side="${p(m.id)}" style="padding:4px 8px;font-size:11px;${B?"":"opacity:0.62;"}">Nhận</button>`}</div>`}).join("")??"",d=f.active&&T?`<div class="quest-card-mini" style="padding:12px;border:1px solid #d97706;background:linear-gradient(135deg,rgba(254,243,199,.9),rgba(219,234,254,.8));"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;"><strong>${X("yule_blue_spruce_starlight")} Yule • Ngày ${f.day}/36</strong><span class="hs-glance-chip">${p(f.dayDef?.titleVi??"")}</span></div><div style="font-size:13px;font-weight:800;margin-top:7px;">${p(T.titleVi)}</div><div class="quest-bar"><div class="quest-bar-fill" style="width:${O}%"></div></div><div style="font-size:11px;color:var(--ink-soft);margin-top:3px;">${Math.min(u,T.amount)}/${T.amount}</div>${E?'<div style="margin-top:7px;color:#15803d;font-weight:800;">✓ Đã nhận phần thưởng ngày</div>':`<button type="button" data-yule-main="${f.day}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;${k?"":"opacity:0.65;"}">🎁 Nhận phần thưởng ngày</button>`}<div class="hs-glance-strip" style="margin-top:9px;"><span class="hs-glance-chip">🎄 NV phụ</span><span class="hs-glance-chip is-gold" title="Mỗi nhiệm vụ phụ thưởng tối đa 5.000 Sickle">🪙 ≤5.000/việc</span></div>${A}</div>`:"",h=o>0?`<button type="button" id="btnClaimAllReadyQuests" class="brass-btn gold-cta" style="width:100%;margin-bottom:10px;padding:10px 14px;font-size:14px;">🎁 Nhận Tất Cả (${o})</button>`:"";t.innerHTML=`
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
      ${a.dailyLimitReached?`<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${a.dailyLimit}/${a.dailyLimit} Nhiệm Vụ Làm Vườn hôm nay · Làm mới sau ${ae(ss())}</div>`:""}
      <div class="grid-2col" data-garden-quests-grid="1">
        ${a.quests.map(m=>D(m,"Làm vườn",!1,!0)).join("")}
      </div>

      <h3 class="hs-section-title" style="margin-top:14px;">📖 Cốt Truyện</h3>
      ${s?D(s,w,!0):'<div class="quest-card-mini">🎉 Đã hoàn thành!</div>'}

      ${e.sim.state.owlQuests.length>0?`<h3 class="hs-section-title" style="margin-top:14px;">✉️ Thư Nhờ Cú (${e.sim.state.owlQuests.length} việc)</h3>
      <div class="grid-2col" data-owl-quests-grid="1">
        ${e.sim.state.owlQuests.map(m=>D(m,"Thư Cú")).join("")}
      </div>`:""}

      <h3 class="hs-section-title" style="margin-top:14px;">📰 Hàng Ngày (${e.sim.state.dailyQuests.length} việc)</h3>
      <div class="grid-2col">
        ${e.sim.state.dailyQuests.map(m=>D(m,`⏳ ${ae(ss())}`)).join("")}
      </div>
    `,t.querySelector("#btnClaimAllReadyQuests")?.addEventListener("click",()=>{e.sim.claimAllReadyQuests().claimedCount>0&&(we(e),e.refreshHeader())}),t.querySelectorAll("[data-qtab]").forEach(m=>{m.addEventListener("click",()=>{e.activeQuestTab=m.dataset.qtab,we(e)})}),t.querySelectorAll("[data-modal-open-trial]").forEach(m=>{m.addEventListener("click",()=>{const M=m.dataset.modalOpenTrial;e.root.querySelector("#questDialog")?.close(),e.openTrialMinigame(M)})}),t.querySelector("[data-yule-main]")?.addEventListener("click",()=>{const m=Number(t.querySelector("[data-yule-main]")?.dataset.yuleMain),M=e.sim.claimYuleMainDay(m);e.showToast(M.msg,M.ok?"🎄":"⚠️"),we(e)}),t.querySelectorAll("[data-yule-side]").forEach(m=>{m.addEventListener("click",()=>{const M=e.sim.claimYuleSideTask(m.dataset.yuleSide);e.showToast(M.msg,M.ok?"🪙":"⚠️"),we(e)})}),t.querySelectorAll("[data-modal-claim]").forEach(m=>{m.addEventListener("click",()=>{e.sim.claimQuest(m.dataset.modalClaim),we(e),e.refreshHeader()})}),t.querySelectorAll("[data-garden-reroll]").forEach(m=>{m.addEventListener("click",()=>{const M=e.sim.rerollGardenQuest(m.dataset.gardenReroll);e.showToast(M.msg,M.ok?"🌱":"⏳"),we(e)})}),t.querySelector("#btnModalStarStory")?.addEventListener("click",()=>{const m=e.sim.completeStoryStepWithStar();Mo(e,m,!0)})}function Mo(e,t,i=!1){const s=e.root.querySelector("#questDialog");if(t.ok){typeof t.placedGx=="number"&&typeof t.placedGy=="number"&&(Te(e.cam,t.placedGx,t.placedGy),e.onCameraJump?.()),s?.open&&we(e);return}const n=t.reason==="missing_gold"?"🪙":t.reason==="locked_level"?"🔒":t.reason==="go_workshop"?"🥧":t.reason==="go_farm"?"🌾":t.reason==="go_pasture"?"🐑":t.reason==="open_orders"?"🦉":t.reason==="open_cargo"?"📦":t.reason==="open_stand"?"🪙":t.reason==="open_fishing"?"🐟":t.reason==="open_mine"?"⛏️":t.reason==="go_upgrade"?"⬆️":"🌟";e.showToast(t.msg,n);const a=()=>{typeof t.placedGx=="number"&&typeof t.placedGy=="number"&&(Te(e.cam,t.placedGx,t.placedGy),e.onCameraJump?.())};switch(t.reason){case"open_match3":i&&s?.close(),e.openTrialMinigame();break;case"go_workshop":i&&s?.close(),t.targetUid?(a(),e.inspectSelection={kind:"building",uid:t.targetUid},e.renderInspector()):e.openWorkshopDialog("brew");break;case"go_farm":i&&s?.close(),a(),e.openSeedTray(void 0,t.targetUid);break;case"go_pasture":i&&s?.close(),a(),e.openPastureTray(void 0,t.targetUid);break;case"open_orders":e.activeQuestTab="orders",e.renderQuestDialog(),s&&!s.open&&s.showModal();break;case"open_cargo":i&&s?.close(),e.openWorkshopDialog("cargo");break;case"open_stand":i&&s?.close(),e.openWorkshopDialog("stand");break;case"open_fishing":i&&s?.close(),e.openRiverFishingDialog();break;case"open_mine":i&&s?.close(),e.openWorkshopDialog("mine");break;case"go_upgrade":i&&s?.close(),a(),t.targetUid&&(e.inspectSelection={kind:"building",uid:t.targetUid},e.renderInspector());break}}let nt="zones",Yt="all";function Zt(e){const t=e.root.querySelector("#roadmapDialogContent"),i=t.dataset.activeRmTab??"",s=pt(t),n=new Set(e.sim.state.unlockedZones),a=e.sim.getRequiredLevelTrial(),g=Ke.filter(b=>n.has(b.id)||e.sim.state.sandboxMode).length,o=`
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
            </div>`})():"";let c="";if(nt==="zones"){const b=Ke.map(S=>{const D=n.has(S.id)||e.sim.state.sandboxMode,l=!D&&e.sim.state.level>=S.unlockLevel,y=hs(S);return`
          <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div class="hs-card-title">${D?"✅":"🌫️"} ${S.name}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
              <span>Lv.${S.unlockLevel} · ${y>0?`🌟 ${y}`:"✓"}</span>
              <div style="display:flex;gap:5px;">
                <button type="button" data-cam-zone="${S.id}" class="brass-btn" style="padding:4px 8px;font-size:12px;">👁️ Xem</button>
                ${l?`<button type="button" data-unlock-zone="${S.id}" class="brass-btn gold-cta" style="padding:4px 8px;font-size:12px;">🔓 Mở</button>`:""}
              </div>
            </div>
          </div>
        `}).join("");c=`${r}<div class="grid-2col">${b}</div>`}else{const b=nn(e.sim.state.level,Yt);c=`
        ${`
        <div class="hs-tabs" role="tablist" aria-label="Lọc chặng cấp độ" style="margin-block-end:8px;">
          ${[{id:"all",label:"Tất cả mốc lớn"},{id:"classic",label:"Lv.1–100"},{id:"prestige",label:"Lv.101–1.000"},{id:"legend",label:"Lv.1.001–777.777"}].map(l=>`<button type="button" role="tab" data-rmera="${l.id}" aria-selected="${Yt===l.id}" class="hs-tab">${l.label}</button>`).join("")}
        </div>
      `}
        <div class="hs-card-list">
          ${b.map(l=>{const y=e.sim.state.level>=l.level,L=l.unlockedItemIds.map(w=>Y(w)?.name).filter(Boolean).join(", "),H=l.titleUnlock?`${l.titleUnlock}${L?` · ${L}`:""}`:L||l.milestoneNote||"";return`
                <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:10px;opacity:${y?"1":"0.78"};">
                  <div style="min-inline-size:0;">
                    <span style="font-weight:700;font-size:13px;">${y?"🌟":"🔒"} Lv.${l.level.toLocaleString("vi-VN")}</span>
                    ${H?`<span style="font-size:12px;margin-left:6px;">${p(H)}</span>`:""}
                  </div>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;">+🪙${l.rewardSickle.toLocaleString("vi-VN")}${l.rewardTimeSand>0?` · +⏳${l.rewardTimeSand}`:""}</span>
                </div>
              `}).join("")}
        </div>
      `}t.innerHTML=o+c,t.dataset.activeRmTab=nt,Xe(t,s,!!(i&&i!==nt)),t.querySelectorAll("[data-rmtab]").forEach(b=>{b.addEventListener("click",()=>{nt=b.dataset.rmtab==="milestones"?"milestones":"zones",Zt(e)})}),t.querySelectorAll("[data-rmera]").forEach(b=>{b.addEventListener("click",()=>{const S=b.dataset.rmera;Yt=S==="classic"||S==="prestige"||S==="legend"?S:"all",Zt(e)})}),t.querySelector("#btnRoadmapPlayTrial")?.addEventListener("click",()=>{e.root.querySelector("#roadmapDialog")?.close(),e.openTrialMinigame()}),t.querySelectorAll("[data-cam-zone]").forEach(b=>{b.addEventListener("click",()=>{const S=ia(b.dataset.camZone);Te(e.cam,(S.x1+S.x2)*.5,(S.y1+S.y2)*.5),e.root.querySelector("#roadmapDialog").close()})}),t.querySelectorAll("[data-unlock-zone]").forEach(b=>{b.addEventListener("click",()=>{const S=e.sim.unlockZone(b.dataset.unlockZone);e.showToast(S.msg,S.ok?"✨":"🔒"),Zt(e)})})}function Oe(e,t,i,s,n=i.length,a=i.length){const g=i.map(([o,r])=>`<button type="button" data-${t}="${o}" data-active="${o===s}" aria-pressed="${o===s}">${r}</button>`).join("");return`<div class="hs-set-row"><span class="hs-set-k">${e}</span><div class="hs-seg" role="group" aria-label="${e}" style="--hs-seg-cols:${n};--hs-seg-wide:${a}">${g}</div></div>`}function Me(e){const t=e.root.querySelector("#settingsDialogContent"),i=pt(t),s=e.sim.state,n=e.sprites?e.sprites.isToonEnabled():!0,a=e.getEffectiveA11ySettings(),g=typeof window<"u"&&!1,o=[{key:"master",label:"Tổng"},{key:"music",label:"Nhạc nền"},{key:"sfx",label:"Hiệu ứng"},{key:"voice",label:"Giọng đọc"}],r=Object.values(s.stashedDecorInventory??{}).reduce((c,b)=>c+b,0);t.innerHTML=`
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
    `,Xe(t,i),"switch"in HTMLInputElement.prototype||Be(()=>import("./vendor-B68GU3Ns.js"),[]).catch(()=>{}),t.querySelector("#swBgm")?.addEventListener("change",c=>{s.settings.bgmEnabled=c.currentTarget.checked,e.sim.audio.bgmEnabled=s.settings.bgmEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSfx")?.addEventListener("change",c=>{s.settings.soundEnabled=c.currentTarget.checked,e.sim.audio.enabled=s.settings.soundEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSandbox")?.addEventListener("change",c=>{typeof window<"u"}),t.querySelectorAll("[data-time]").forEach(c=>{c.addEventListener("click",()=>{s.settings.timeOverride=c.dataset.time,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-fest]").forEach(c=>{c.addEventListener("click",()=>{s.settings.activeFestival=c.dataset.fest,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-weather]").forEach(c=>{c.addEventListener("click",()=>{s.settings.weatherOverride=c.dataset.weather,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-toon]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.toon==="on";e.sim.state.settings.toonEnabled=b,e.sim.saveToStorage(),Me(e),(e.sprites?e.sprites.setToonEnabledAsync(b):Promise.resolve()).then(()=>{e.sim.state.settings.toonEnabled===b&&(typeof window<"u"&&window.dispatchEvent(new CustomEvent("hangsoc:toon-changed")),e.refreshAll())})})}),t.querySelectorAll("[data-renderer-mode]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.rendererMode;(b==="webgl2"||b==="canvas")&&(s.settings.rendererMode=b,e.sim.saveToStorage(),e.refreshAll(),Me(e))})}),t.querySelectorAll("[data-yule-theme-mode]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.yuleThemeMode;(b==="auto"||b==="on"||b==="off")&&(s.settings.yuleThemeMode=b,typeof document<"u"&&(document.documentElement.dataset.yuleTheme=e.sim.isYuleVisualThemeActive()||e.sim.isWinterMainMapActive()?"true":"false"),e.sim.saveToStorage(),e.refreshAll(),Me(e))})}),t.querySelector("#btnReplayTutorial")?.addEventListener("click",()=>{e.root.querySelector("#settingsDialog").close(),e.tutorialMinimized=!1,e.lastFocusedTutorialStepKey="",e.sim.restartTutorial(),e.panCameraToTutorialTarget(),e.refreshAll()}),t.querySelector("#btnPreview100")?.addEventListener("click",()=>{e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.toggleHeadmasterPreview(Ee),e.refreshAll(),Me(e)}),t.querySelector("#btnResetPark")?.addEventListener("click",()=>{e.askConfirm("Bạn có chắc muốn khởi tạo lại Trang Trại Hang Sóc từ đầu không?").then(c=>{c&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.resetNewGame(),Te(e.cam,18,24.5),e.root.querySelector("#settingsDialog")?.close(),e.showToast("Chào mừng trở lại Trang Trại Hang Sóc bình yên!","🏡"))})}),t.querySelectorAll("[data-vol-bus]").forEach(c=>{c.addEventListener("input",()=>{const b=c.dataset.volBus,S=Math.max(0,Math.min(1,Number(c.value)/100)),D=e.getEffectiveA11ySettings();D.volumes[b]=S,s.a11ySettings=D;const l=t.querySelector(`[data-vol-val="${b}"]`);l&&(l.textContent=`${Math.round(S*100)}%`),e.applyStoredA11ySettings(),e.sim.saveToStorage()})}),t.querySelectorAll("[data-cb-mode]").forEach(c=>{c.addEventListener("click",()=>{const b=e.getEffectiveA11ySettings();b.colorblindMode=c.dataset.cbMode,s.a11ySettings=b,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Me(e)})}),t.querySelectorAll("[data-font-scale]").forEach(c=>{c.addEventListener("click",()=>{const b=e.getEffectiveA11ySettings();b.fontScale=Number(c.dataset.fontScale),s.a11ySettings=b,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Me(e)})}),t.querySelector("#swHighContrast")?.addEventListener("change",c=>{const b=e.getEffectiveA11ySettings();b.highContrast=c.currentTarget.checked,s.a11ySettings=b,e.applyStoredA11ySettings(),e.sim.saveToStorage()}),t.querySelectorAll("[data-save-layout]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.saveLayout,S=e.sim.saveLayoutPreset(b);e.showToast(`📐 Đã lưu "${S.label}" (${S.placements.length} công trình)!`,"📐"),Me(e)})}),t.querySelectorAll("[data-load-layout]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.loadLayout,S=e.sim.applyLayoutPreset(b);e.showToast(S.msg,S.ok?"📐":"⚠️"),e.refreshAll(),Me(e)})}),t.querySelector("#btnStashDecor")?.addEventListener("click",()=>{const c=e.sim.stashAllDecorItems();e.showToast(c.msg,c.ok?"📦":"⚠️"),e.refreshAll(),Me(e)}),t.querySelector("#btnRestoreDecor")?.addEventListener("click",()=>{const c=e.sim.restoreAllStashedDecor();e.showToast(c.msg,c.ok?"🌸":"⚠️"),e.refreshAll(),Me(e)}),t.querySelectorAll("[data-save-slot]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.saveSlot,S=e.sim.saveNamedProfileSlot(b);e.showToast(`💾 Đã ghi ${S.label} (Cấp ${S.level})!`,"💾"),Me(e)})}),t.querySelectorAll("[data-load-slot]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.loadSlot,S=e.sim.loadNamedProfileSlot(b);S.ok&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.applyStoredA11ySettings(),e.refreshAll(),e.root.querySelector("#settingsDialog").close()),e.showToast(S.msg,S.ok?"📂":"⚠️")})})}async function Lo(e){return!1}const Aa=()=>za?.uid??"hpvn-local",Ao=e=>{},Eo=e=>!1,St={Gryffindor:"🦁 Gryffindor",Ravenclaw:"🦅 Ravenclaw",Hufflepuff:"🦡 Hufflepuff",Slytherin:"🐍 Slytherin"},ea={clear:"Nắng ấm",cloudy:"Mây nhẹ",rain:"Mưa phùn",storm:"Giông phép",snow:"Tuyết rơi",fog:"Sương mù",fireflies:"Đom đóm",dawn:"Bình minh",day:"Ngày",dusk:"Chiều",night:"Đêm"},gs={Gryffindor:"🦁",Ravenclaw:"🦅",Hufflepuff:"🦡",Slytherin:"🐍"};function xs(e){return e.sim.getPlayerHouse()}function ct(e,t,i=""){const s=Pn(e),n=(t||"🧙").trim().slice(0,2);return s?`<span class="floo-avatar-shell ${i}"><img src="${p(s)}" alt="" class="floo-avatar-img" loading="lazy" /><span class="floo-avatar-fallback hidden">${p(n)}</span></span>`:`<span class="floo-avatar-shell ${i}"><span class="floo-avatar-fallback">${p(n)}</span></span>`}function Ea(e){e.querySelectorAll("img.floo-avatar-img").forEach(t=>{t.addEventListener("error",()=>{t.classList.add("hidden"),t.nextElementSibling?.classList.remove("hidden")},{once:!0})})}function ms(e){const t=e.sim.ensureNeighborSocial(),i=xs(e),s=t.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";return{parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",playerName:s,level:e.sim.state.level,house:i,keeperTitle:vs(e.sim.state.level),magicStars:e.sim.state.match3?.stars??0,buildingsCount:e.sim.state.buildings.length,unlockedZonesCount:e.sim.state.unlockedZones.length,weatherMode:e.sim.state.settings.weatherOverride||"clear",atmosphereMode:e.sim.state.settings.timeOverride||"day",theme:t.postcardTheme||"classic_burrow"}}function Ts(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0),oe(e),e.inspectSelection=null,e.rideCamUid=null,e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.closeHudPopovers()}function Bo(e,t){if(!t||typeof t!="object")return;const i=t,s=e.sim.ensureNeighborSocial();let n=!1;typeof i.uid=="string"&&i.uid.trim()&&Ao(i.uid);const a=typeof i.garden?.progression?.friendCode=="string"&&i.garden.progression.friendCode.trim()||(i.profile&&typeof i.profile=="object"&&typeof i.profile.friendCode=="string"?String(i.profile.friendCode).trim():"");if(a&&s.playerFriendCode!==a&&(s.playerFriendCode=a,n=!0),i.wallet&&typeof i.wallet.spendable=="number"&&Number.isFinite(i.wallet.spendable)){const r=e.sim.homeStateWhileVisiting??e.sim.state,c=Math.max(0,Math.floor(i.wallet.spendable));if(!r.sandboxMode&&!r.sandboxTainted&&!e.sim.isHeadmasterPreview){const b=!!i.receipt,S=Eo();(b||S||c>=r.galleons)&&r.galleons!==c&&(c>r.galleons&&(e.sim.pendingInboxSickles+=c-r.galleons),r.galleons=c,e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=c),n=!0)}}const g=i.profile&&typeof i.profile=="object"?i.profile:null;if(g){const r=typeof g.username=="string"?g.username.trim():"";r&&r!=="Phù Thủy Hang Sóc"&&r!=="Trang Trại Hang Sóc"&&!s.playerDisplayName&&(s.playerDisplayName=r,n=!0);const c=typeof g.avatarUrl=="string"?g.avatarUrl.trim():"";c&&s.playerAvatarUrl!==c&&(s.playerAvatarUrl=c,n=!0)}const o=i.daily&&typeof i.daily=="object"?i.daily:null;if(o&&typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(Pe,Math.floor(o.helpsLeft)));const r=Math.max(0,Pe-e.flooHelpsLeft);r>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=r,n=!0)}if(Array.isArray(i.helpers)&&i.helpers.length>0){e.flooHelpersToday=i.helpers.map(c=>({uid:String(c.uid||""),name:String(c.name||"Bạn HPVN"),avatarEmoji:c.avatarEmoji,avatarUrl:c.avatarUrl,at:Number(c.at||0)}));const r=Ln(e.flooHelpersToday,s.lastSeenHelperAt??0);r&&r.textVi&&r.seenAt>(s.lastSeenHelperAt??0)&&(s.lastSeenHelperAt=r.seenAt,n=!0,e.showToast(r.textVi,"🤝"))}n&&(e.sim.saveToStorage(),e.refreshAll())}async function Nt(e,t=!1){if(e.flooLoading)return;const i=Date.now();if(!t&&e.flooLastLoadedAt>0&&i-e.flooLastLoadedAt<8e3)return;e.flooLoading=!0;const s=e.sim.ensureNeighborSocial(),n=xs(e),a=s.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";try{const g=!!e.sim.state.sandboxMode||!!e.sim.state.sandboxTainted||!!e.sim.isHeadmasterPreview;g||Lo(e.sim.state).catch(()=>{}),!e.sim.isVisitingNeighbor&&!g&&await Ge.authoritativeClient.syncProfile({playerName:a,parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",avatarUrl:s.playerAvatarUrl||"",avatarEmoji:gs[n],house:n,level:e.sim.state.level,scene:{weather:e.sim.state.settings.weatherOverride==="auto"?"clear":e.sim.state.settings.weatherOverride,atmosphere:e.sim.state.settings.timeOverride==="realtime"?"day":e.sim.state.settings.timeOverride,event:"harvest_feast"}}).then(b=>Bo(e,b)).catch(()=>{});const o=await Ge.authoritativeClient.visit({});if(typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(Pe,Math.floor(o.helpsLeft)));const b=Math.max(0,Pe-e.flooHelpsLeft);b>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=b)}const r=Array.isArray(o.visits)?o.visits:[],c=qt(r,Date.now());e.flooDirectoryRows=c,e.flooQueueRows.length===0&&(e.flooQueueRows=c),e.flooLastLoadedAt=Date.now(),e.sim.syncFlooDirectoryMembers(c,Aa())}catch{}finally{e.flooLoading=!1;const g=e.root.querySelector("#neighborDialog"),o=document.activeElement?.id??"";g?.open&&o!=="inpFlooDisplayName"&&be(e),e.renderVisitorDockBar()}}let Jt=!1;function bs(e){if(Jt)return;Jt=!0;const t=e.root.querySelectorAll("#btnPostcardShareFloo, #btnFlooQuickInvite, #btnHonorShareFloo");t.forEach(s=>s.disabled=!0);const i=ms(e);aa().then(()=>es(na(e.gameCanvas,i),`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`)).then(()=>{const s=e.sim.recordFlooShareOrPostcard("shareFloo");e.showToast(s.msg,"🔥")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{Jt=!1,t.forEach(s=>s.disabled=!1),e.refreshAll(),e.root.querySelector("#neighborDialog")?.open&&be(e)})}function Ho(e,t,i){e.closeHudPopovers(),t&&(e.activeNeighborTab=t),i&&(e.focusedNeighborId=i),(e.sim.state.level>=ot||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview)&&Nt(e),be(e);const n=e.root.querySelector("#neighborDialog");n&&!n.open&&n.showModal(),i&&requestAnimationFrame(()=>{e.root.querySelector(`[data-neighbor-card="${i}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}function qo(e,t){e.closeHudPopovers();const i=e.root.querySelector("#neighborDialog");i?.open&&i.close(),t.kind==="match3"?e.getMatch3Modal().then(s=>s.openRescue(t)):e.getPuzzleArcadeModal().then(s=>s.openRescue(t))}function ks(e,t){Ts(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterHonorGardenTour(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),Te(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function dt(e,t,i){const s=String(t||"").trim();if(!s)return;if(s.startsWith("tour_")){ks(e,s);return}i&&i.length>0?e.flooQueueRows=[...i]:e.flooQueueRows.length===0&&e.flooDirectoryRows.length>0&&(e.flooQueueRows=[...e.flooDirectoryRows]),Ts(e);const n=e.root.querySelector("#neighborDialog");n?.open&&n.close();const a=s.startsWith("player_")?s:`player_${s}`,g=s.startsWith("player_")?s.slice(7):s;(async()=>{try{const r=await Ge.authoritativeClient.visit({hostUid:g});typeof r.helpsLeft=="number"&&(e.flooHelpsLeft=Math.max(0,Math.min(Pe,Math.floor(r.helpsLeft))));const c=r.visit&&typeof r.visit=="object"?r.visit:null;if(c){const b=c.progression&&typeof c.progression=="object"?c.progression:void 0,S=Date.now(),D=Array.isArray(b?.timers)?b.timers.filter(w=>Number(w.readyAt||0)>S).length:0,l=c.decorations&&typeof c.decorations=="object"?c.decorations:void 0,y={uid:String(c.uid||g),friendCode:typeof c.friendCode=="string"?c.friendCode:void 0,username:String(c.username||"Thành Viên HPVN"),parkName:String(c.parkName||"Thung Lũng Phép Thuật"),house:typeof c.house=="string"&&c.house in St?c.house:"Gryffindor",avatarEmoji:typeof c.avatarEmoji=="string"?c.avatarEmoji:void 0,avatarUrl:typeof c.avatarUrl=="string"?c.avatarUrl:void 0,level:Math.max(1,Number(c.level||1)),growing:D,helped:!!c.helped,hostHelpsLeft:typeof c.hostHelpsLeft=="number"?c.hostHelpsLeft:10,fire:c.fire&&typeof c.fire=="object"?c.fire:null,scene:l?.scene},L=e.sim.syncFlooDirectoryMembers([y],Aa()),H=c.rawClientSave&&typeof c.rawClientSave=="object"?c.rawClientSave:null;if(L[0]&&H){if(Array.isArray(H.buildings)&&H.buildings.length>0){const E=H.buildings.filter(u=>u&&typeof u.itemId=="string"&&!!Y(u.itemId));E.length>0&&(L[0].valleyBuildings=E)}H.tileOverrides&&typeof H.tileOverrides=="object"&&(L[0].valleyTileOverrides=H.tileOverrides),Array.isArray(H.unlockedZones)&&H.unlockedZones.length>0&&(L[0].valleyUnlockedZones=H.unlockedZones);const w=H.roadsideStand&&typeof H.roadsideStand=="object"?Cn(H.roadsideStand):void 0,f=H.neighborSocial&&typeof H.neighborSocial=="object"?H.neighborSocial:null,T=f?.coopSupplyCrate&&typeof f.coopSupplyCrate=="object"?f.coopSupplyCrate:null;Mn(L[0],{roadsideStand:w,coopWeekKey:typeof T?.weekKey=="string"?T.weekKey:void 0,coopPoints:typeof T?.contributedPoints=="number"?T.contributedPoints:void 0})}}}catch{}const o=e.sim.enterNeighborVisit(a);o.ok&&typeof o.focusGx=="number"&&typeof o.focusGy=="number"?(e.onCameraJump?.(),Te(e.cam,o.focusGx,o.focusGy)):o.ok||e.showToast(o.msg,"⚠️"),e.refreshAll()})()}function Po(e,t){if(t.startsWith("tour_")){ks(e,t);return}Ts(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterNeighborVisit(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),Te(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function us(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0);const t=e.sim.exitNeighborVisit(!1);if(t.ok&&(e.inspectSelection=null,e.rideCamUid=null,e.onCameraJump?.(),Te(e.cam,t.focusGx,t.focusGy),typeof window<"u"&&window.location?.search)){const i=new URLSearchParams(window.location.search);if(i.has("visit")||i.has("tour")){i.delete("visit"),i.delete("tour");const s=i.toString();window.history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}e.refreshAll()}function gl(e){const t=e.sim.ensureNeighborSocial(),i=t.playerOwlHelpRequests.filter(c=>!!c.fulfilledAt).length,s=t.playerMinigameSos?.rescuedAt??0,n=!!t.playerMinigameSos?.claimed,a=`${t.lastSocialResetKey}|${t.friendshipTokens}|${i}|${s}|${n}|${t.homeLanternMarks.length}|${t.dailyRescuesGivenIds.length}|${t.dailyGardenHelpsCount??0}`;if(a===e.lastSocialLiveSig)return;e.lastSocialLiveSig=a,_o(e),e.root.querySelector("#questDialog")?.open&&e.activeQuestTab==="orders"&&e.renderQuestDialog();const o=e.root.querySelector("#neighborDialog"),r=document.activeElement?.id??"";o?.open&&r!=="inpFlooDisplayName"&&be(e)}function _o(e){const t=e.sim.ensureNeighborSocial(),i=Math.floor(t.friendshipTokens/lt),s=t.playerMinigameSos&&!t.playerMinigameSos.claimed&&t.playerMinigameSos.rescuedAt?1:0,n=t.homeLanternMarks.length,a=i+s+n,o=Math.max(0,yt-t.dailyRescuesGivenIds.length)>0?t.neighbors.filter(S=>S.minigameSos&&!S.minigameSos.rescuedToday&&!t.dailyRescuesGivenIds.includes(S.id)).length:0,r=e.sim.state.level>=ot&&(t.dailyGardenHelpsCount??0)<Pe?e.flooDirectoryRows.filter(S=>xt(S)).length:0,c=e.root.querySelector("#badgeNeighborCount");if(c){const S=a>0?a:o>0?o:r;S>0?(c.textContent=String(S),c.classList.toggle("is-ready-green",a>0),c.classList.remove("hidden")):c.classList.add("hidden")}const b=e.root.querySelector("#badgeManageNeighborCount");b&&(a>0?(b.textContent=String(a),b.classList.remove("hidden")):b.classList.add("hidden"))}function ml(e){const t=e.root.querySelector("#visitorDockBar");if(!t)return;if(e.photoModeActive){t.classList.add("hidden"),t.innerHTML="";return}const i=e.sim.getActiveHonorGardenTour();if(i){t.classList.remove("hidden"),t.innerHTML=`
      <div class="visitor-dock-head">
        <span class="visitor-avatar-pill" aria-hidden="true">${p(De(i.avatarEmoji,i.titleVi))}</span>
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong>${p(i.titleVi)}</strong>
            <span class="visitor-lv-tag">🏛️ Vườn Mẫu · Lv.${i.level}</span>
          </div>
          <div class="visitor-sub-row">
            <span><span class="hs-raw">${p(i.ownerName)}</span> · ${p(St[i.house])}</span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        <button id="btnHonorPrev" type="button" class="brass-btn" title="Vườn mẫu trước">‹</button>
        <button id="btnHonorNext" type="button" class="brass-btn gold-cta" title="Sang Vườn Mẫu kế tiếp">🏛️ Vườn mẫu tiếp ›</button>
        <button id="btnHonorShareFloo" type="button" class="brass-btn" title="Khoe vườn trên Mạng Floo">🔥 Khoe Floo</button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Về vườn nhà">🏡 Về vườn</button>
      </div>
    `,t.querySelector("#btnHonorPrev")?.addEventListener("click",()=>{const A=e.sim.cycleHonorGardenTour(-1);A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.onCameraJump?.(),Te(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorNext")?.addEventListener("click",()=>{const A=e.sim.cycleHonorGardenTour(1);A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.onCameraJump?.(),Te(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorShareFloo")?.addEventListener("click",()=>{bs(e)}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{us(e)});return}const s=e.sim.getActiveVisitingNeighbor();if(!s){t.classList.add("hidden"),t.innerHTML="";return}const n=e.sim.ensureNeighborSocial(),a=Date.now(),g=Math.min(Pe,Math.max(n.dailyGardenHelpsCount??0,s.helpedViaFlooToday?1:s.helpedMarksToday.length)),o=Math.max(0,Pe-g),r=!!(s.helpedViaFlooToday||s.helpedMarksToday.length>0),c=(s.hostHelpsLeft??10)<=0,b=!!(s.fireUntilMs&&s.fireUntilMs>a),S=!r&&o>0&&!c,D=n.dailyLikedNeighborIds.includes(s.id),l=n.dailyMysteryClaimedIds.includes(s.id),y=s.owlHelpCrates.filter(A=>!A.fulfilledByPlayerToday).length,L=e.sim.canRescueNeighborMinigame(s.id).ok,H=y+(L?1:0),w=e.flooQueueRows.length>0?e.flooQueueRows:e.flooDirectoryRows,f=s.remoteUserId||s.id.replace(/^player_/,""),T=w.length>1?`
        <div class="floo-visit-strip" role="list" aria-label="Hàng đợi Cổng Bay Floo">
          ${w.slice(0,12).map(A=>{const d=A.uid===f,h=xt(A,a),m=!!(A.fire&&A.fire.until>a);return`
                <button
                  type="button"
                  class="floo-strip-dot ${d?"is-current":""} ${h?"is-helpable":""} ${m?"is-fire":""}"
                  data-floo-jump="${p(A.uid)}"
                  title="${p(A.username)} (Lv.${A.level})"
                >
                  ${ct(A.avatarUrl,De(A.avatarEmoji,A.username),"floo-strip-avatar")}
                  ${m?'<span class="floo-mini-fire" aria-hidden="true">🔥</span>':""}
                </button>
              `}).join("")}
        </div>
      `:"",E=r?"✓ Đã giúp (-15p)":o<=0?"Hết lượt (5/5)":c?"Đủ lượt nhận":"🔥 Chăm giúp (-15p)";t.classList.remove("hidden"),t.innerHTML=`
    ${T}
    <div class="visitor-dock-main-row">
      <div class="visitor-dock-head">
        ${ct(s.avatarUrl,De(s.avatarEmoji,s.name),"visitor-avatar-pill")}
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong class="hs-raw">${p(s.name)}</strong>
            <span class="visitor-lv-tag">Lv.${s.level}</span>
            ${b?'<span class="floo-fire-tag">🔥 Đang cháy</span>':""}
          </div>
          <div class="visitor-sub-row">
            <span>🔥 Còn <strong>${o}/${Pe}</strong> lượt</span>
            <span>•</span>
            <span>Rương Tình Bạn <strong>${n.friendshipTokens}/${lt}</strong></span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        ${w.length>1?'<button id="btnVisitorPrevFriend" type="button" class="brass-btn" title="Vườn trước">‹</button>':""}
        <button id="btnVisitorFlooHelp" type="button" class="brass-btn ${S?"gold-cta":""}" ${S?"":"disabled"} title="Chăm giúp toàn thung lũng (-15 phút chờ)">
          ${E}
        </button>
        ${b?'<button id="btnVisitorExtinguish" type="button" class="brass-btn gold-cta" title="Dập lửa giúp hàng xóm">🧯 Dập lửa</button>':""}
        <button id="btnVisitorLike" type="button" class="brass-btn" ${D?"disabled":""} title="Thả tim khen vườn">
          ${D?"✓ Tim":"❤️ +1🍀"}
        </button>
        <button id="btnVisitorLocateGift" type="button" class="brass-btn" ${l?"disabled":""} title="Tìm Giỏ Quà Bí Ẩn">
          ${l?"✓ Quà":"🎁 Quà"}
        </button>
        <button id="btnVisitorLeaveGift" type="button" class="brass-btn" ${(n.dailyMysterySentIds??[]).includes(s.id)?"disabled":""} title="Giấu Rương Quà Bất Ngờ tặng chủ vườn (+2 🍀)">
          ${(n.dailyMysterySentIds??[]).includes(s.id)?"✓ Đã tặng":"🎁 Giấu quà"}
        </button>
        ${(()=>{const A=!!(e.sim.homeStateWhileVisiting??e.sim.state).roadsideStand?.dailyFriendBoughtIds?.includes(s.id),d=e.sim.getNeighborRoadsideOffer(s),h=le(d.itemId),m=d.isRealFriendListing?`Sạp thật của ${s.name}: ${d.qty} ${h.name} (${d.totalSickle} Sickle)`:`Mua ${d.qty} ${h.name} ưu đãi từ Sạp Đầu Ngõ (${d.totalSickle} Sickle)`;return`<button id="btnVisitorBuyStand" type="button" class="brass-btn ${!A&&d.isRealFriendListing?"gold-cta":""}" ${A?"disabled":""} title="${p(m)}">
          ${A?"✓ Sạp":d.isRealFriendListing?`🧺 Sạp (${d.qty})`:"🧺 Sạp"}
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
  `,Ea(t),t.querySelectorAll("[data-floo-jump]").forEach(A=>{A.addEventListener("click",()=>{const d=A.dataset.flooJump;d&&d!==f&&dt(e,d,w)})});const u=`${s.id}:help`;t.querySelector("#btnVisitorFlooHelp")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===u)return;t.dataset.flooBusy=u;const A=t.querySelector("#btnVisitorFlooHelp");A&&(A.disabled=!0);try{let d;if(s.remoteUserId)try{const M=An(n.selectedPresetNoteId),I=await Ge.authoritativeClient.visit({hostUid:s.remoteUserId,help:!0,kind:"water_crop",noteText:M.textVi});typeof I.helpsLeft=="number"&&(d=I.helpsLeft,e.flooHelpsLeft=I.helpsLeft)}catch(M){const I=Es(M);e.showToast(`${I.icon} ${I.text}`,I.icon),Nt(e,!0),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){const M=I=>I.map(B=>B.uid===f?{...B,helped:!0}:B);e.flooDirectoryRows=M(e.flooDirectoryRows),e.flooQueueRows=M(e.flooQueueRows),e.refreshAll();return}const h=e.sim.helpVisitedFlooMemberWholeGarden({serverHelpsLeft:d});if(!h.ok){e.showToast(h.msg,"🤝"),e.refreshAll();return}const m=M=>M.map(I=>I.uid===f?{...I,helped:!0}:I);if(e.flooDirectoryRows=m(e.flooDirectoryRows),e.flooQueueRows=m(e.flooQueueRows),e.refreshAll(),h.helpsLeft>0&&e.flooQueueRows.length>1){const M=zt(e.flooQueueRows,f,1);M&&M.uid!==f&&xt(M)&&(e.flooAutoAdvanceTimer&&window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=window.setTimeout(()=>{e.flooAutoAdvanceTimer=0,e.sim.getActiveVisitingNeighbor()?.id===s.id&&dt(e,M.uid,e.flooQueueRows)},1600))}}finally{t.dataset.flooBusy===u&&delete t.dataset.flooBusy}});const k=`${s.id}:fire`;t.querySelector("#btnVisitorExtinguish")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===k)return;t.dataset.flooBusy=k;const A=t.querySelector("#btnVisitorExtinguish");A&&(A.disabled=!0);try{let d=0;if(s.remoteUserId){const m=await Ge.authoritativeClient.fireOut({hostUid:s.remoteUserId});d=Math.max(0,Math.floor(Number(m?.price||0)))}if(d>0){const m=e.sim.homeStateWhileVisiting??e.sim.state;m.galleons=Math.max(0,m.galleons-d),e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=m.galleons)}s.fireUntilMs=0;const h=m=>m.map(M=>M.uid===f?{...M,fire:null}:M);e.flooDirectoryRows=h(e.flooDirectoryRows),e.flooQueueRows=h(e.flooQueueRows),e.showToast(d>0?`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name} (-${d} Sickle)!`:`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name}!`,"🧯"),e.sim.saveToStorage(),e.refreshAll()}catch(d){const h=Es(d);e.showToast(`${h.icon} ${h.text}`,h.icon),A&&(A.disabled=!1)}finally{t.dataset.flooBusy===k&&delete t.dataset.flooBusy}}),t.querySelector("#btnVisitorLike")?.addEventListener("click",()=>{const A=e.sim.likeVisitedNeighborFarm();A.ok||e.showToast(A.msg,"❤️"),e.refreshAll()}),t.querySelector("#btnVisitorLocateGift")?.addEventListener("click",()=>{l||(e.rideCamUid=null,e.onCameraJump?.(),Te(e.cam,s.mysteryGiftGx+.5,s.mysteryGiftGy+.5),e.showToast("🎁 Giỏ Quà Bí Ẩn đang lấp lánh tại đây — nhấp trực tiếp vào hộp quà để nhận +1 🍀!","🎁"))}),t.querySelector("#btnVisitorCoopBook")?.addEventListener("click",()=>{Ho(e,"friends",s.id)}),t.querySelector("#btnVisitorPrevFriend")?.addEventListener("click",()=>{const A=zt(w,f,-1);A&&A.uid!==f&&dt(e,A.uid,w)}),t.querySelector("#btnVisitorNextFriend")?.addEventListener("click",()=>{if(w.length>1){const d=zt(w,f,1);if(d&&d.uid!==f){dt(e,d.uid,w);return}}const A=e.sim.cycleNextNeighborVisit();A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.rideCamUid=null,e.onCameraJump?.(),Te(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{us(e)});const O=`${s.id}:stand`;t.querySelector("#btnVisitorBuyStand")?.addEventListener("click",()=>{if(t.dataset.flooBusy===O)return;const A=t.querySelector("#btnVisitorBuyStand"),d=e.sim.getNeighborRoadsideOffer(s);if(s.remoteUserId&&d.isRealFriendListing&&typeof d.slotIndex=="number"){const m=e.sim.homeStateWhileVisiting??e.sim.state;if(!m.sandboxMode&&m.galleons<d.totalSickle){e.showToast(`Cần ${d.totalSickle.toLocaleString("vi-VN")} Sickle để mua Quầy Ven Đường này!`,"🧺");return}const M=e.sim.getBarnTotalUsed(),I=m.farmBarn?.capacity??60;if(M+d.qty>I){e.showToast(`Kho Đỏ cần còn trống ít nhất ${d.qty} ô trước khi mua!`,"🧺");return}const B=d.slotIndex;t.dataset.flooBusy=O,A&&(A.disabled=!0);const V=`stand_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ge.authoritativeClient.buyRoadsideStand({hostUid:s.remoteUserId,slotIndex:B,itemId:d.itemId,qty:d.qty,totalSickle:d.totalSickle,requestId:V}).then(z=>{if(z.status==="refused"){Ds(s,B,"Bạn HPVN"),e.showToast(`🧺 ${z.msg}`,"🧺"),e.refreshAll();return}if(z.status!=="ok"){e.showToast("🧺 Không thể kết nối máy chủ HPVN để xác thực giao dịch Quầy Ven Đường!","🧺"),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){Ds(s,B,"Bạn HPVN"),e.refreshAll();return}const v=e.sim.buyVisitedNeighborRoadsideOffer({atomicServerVerified:!0,expectedSlotIndex:B});v.ok?Ua():e.showToast(v.msg,"🧺"),e.refreshAll()}).finally(()=>{t.dataset.flooBusy===O&&delete t.dataset.flooBusy});return}const h=e.sim.buyVisitedNeighborRoadsideOffer();h.ok||e.showToast(h.msg,"🧺"),e.refreshAll()}),t.querySelector("#btnVisitorLeaveGift")?.addEventListener("click",()=>{const A=e.sim.leaveMysteryGiftForNeighbor();A.ok||e.showToast(A.msg,"🎁"),e.refreshAll()})}function be(e){const t=e.root.querySelector("#neighborDialogContent");if(!t)return;const i=t.dataset.activeNbTab??"",s=pt(t),n=e.sim.ensureNeighborSocial(),a=e.sim.getActiveVisitingNeighbor(),g=e.sim.getActiveHonorGardenTour(),o=Date.now(),r=xs(e),c=n.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc",b=Math.min(Pe,Math.max(0,n.dailyGardenHelpsCount??0)),S=Math.max(0,Pe-b),D=Math.max(0,yt-n.dailyRescuesGivenIds.length),l=Math.max(0,yt-n.dailyRescuesReceivedCount),y=Math.max(0,ns-n.dailyOwlHelpRequestedCount),L=n.friendshipTokens>=lt,H=Math.min(100,Math.round(n.friendshipTokens/lt*100)),w=n.playerMinigameSos&&!n.playerMinigameSos.claimed?n.playerMinigameSos:null,f=e.sim.state.level>=ot||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview,T=`
    <div class="workshop-tabs nb-tabs" role="group" aria-label="Cổng Floo">
      <button type="button" data-nbtab="friends" data-active="${e.activeNeighborTab==="friends"}" aria-pressed="${e.activeNeighborTab==="friends"}" class="brass-btn">
        <span class="hs-long">Cổng Floo</span><span class="hs-short">Floo</span>
      </button>
      <button type="button" data-nbtab="postcard" data-active="${e.activeNeighborTab==="postcard"}" aria-pressed="${e.activeNeighborTab==="postcard"}" class="brass-btn">
        Bưu Thiếp ${n.dailyFlooShareClaimed?"":'<span class="nb-tab-badge" aria-label="có quà">!</span>'}
      </button>
      <button type="button" data-nbtab="chest" data-active="${e.activeNeighborTab==="chest"}" aria-pressed="${e.activeNeighborTab==="chest"}" class="brass-btn">
        <span class="hs-long">Rương &amp; SOS</span><span class="hs-short">Rương</span> ${L||w?.rescuedAt?'<span class="nb-tab-badge" aria-label="có quà">!</span>':""}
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
      `);const h=`
      <section class="floo-identity-card">
        <div class="floo-identity-main">
          ${ct(n.playerAvatarUrl,gs[r],"floo-identity-avatar")}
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
    `;let m="";if(f){const I=qt(e.flooDirectoryRows,o),B=I.filter($=>xt($,o)).length,V=[...e.flooHelpersToday,...n.homeLanternMarks.map($=>({uid:$.helperId,name:$.helperName,avatarEmoji:$.helperEmoji,avatarUrl:$.helperAvatarUrl,at:$.createdAt}))],z=Array.from(new Map(V.map($=>[$.uid||$.name,$])).values()),v=z.length>0?`
            <div class="floo-helpers-strip">
              <div class="floo-helpers-avatars">
                ${z.slice(0,6).map($=>ct($.avatarUrl,De($.avatarEmoji,$.name),"floo-helper-chip")).join("")}
              </div>
              <div class="floo-helpers-text">
                <strong>${p(En(z))}</strong> đã giúp · −${z.length*15} phút
              </div>
            </div>
          `:"",_=I.length>0?`
            <div class="floo-portal-grid" role="list">
              ${I.map($=>{const F=!!($.fire&&$.fire.until>o),N=xt($,o),G=a?.remoteUserId===$.uid||a?.id===`player_${$.uid}`,U=F?"🔥 Đang cháy":$.helped?"✓ Đã giúp":$.growing>0?`🌱 ${$.growing} mẻ`:"🌿 Yên bình";return`
                    <button
                      type="button"
                      role="listitem"
                      class="floo-portal-tile ${F?"is-fire":""} ${N?"is-helpable":""} ${$.helped?"is-helped":""} ${G?"is-visiting":""}"
                      data-floo-portal="${p($.uid)}"
                    >
                      <div class="floo-portal-ring">
                        ${ct($.avatarUrl,De($.avatarEmoji,$.username),"floo-portal-avatar")}
                        ${F?'<span class="floo-portal-fire-badge" aria-hidden="true">🔥</span>':""}
                        <span class="floo-portal-lv">Lv.${$.level}</span>
                      </div>
                      <strong class="floo-portal-name hs-raw">${p($.username)}</strong>
                      <span class="floo-portal-park">${p(($.house?gs[$.house]:"")||"🪄")} ${p($.parkName||"")}</span>
                      <span class="floo-portal-status">${U}</span>
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="nb-panel-card">
              ${e.flooLoading?"Đang kết nối Cổng Floo…":"Chưa có vườn trực tuyến."}
            </div>
          `,C=n.neighbors.filter($=>$.owlHelpCrates.some(F=>!F.fulfilledByPlayerToday)||!!($.minigameSos&&!$.minigameSos.rescuedToday)),q=C.length>0?`
            <section class="floo-coop-board">
              <h3 class="nb-section-title">Tương trợ</h3>
              <div class="nb-friends-list">
                ${C.slice(0,6).map($=>{const F=e.sim.canRescueNeighborMinigame($.id),N=$.minigameSos,G=N?Bn(N.kind):null,U=!!(N&&(N.rescuedToday||n.dailyRescuesGivenIds.includes($.id))),x=$.owlHelpCrates.filter(P=>!P.fulfilledByPlayerToday).map(P=>{const j=le(P.itemId),K=e.sim.getFarmItemCount(P.itemId),Q=e.sim.state.sandboxMode||K>=P.qty;return`
                          <div class="nb-crate-item">
                            <img src="${j.iconSrc}" alt="${p(j.name)}" class="nb-crate-icon" />
                            <div class="nb-crate-info">
                              <div class="nb-crate-title">${P.qty} ${p(j.name)} <span class="nb-crate-stock">(${e.sim.state.sandboxMode?"∞":K}/${P.qty})</span></div>
                              <div class="nb-crate-rew">+${P.rewardTokens} 🍀 · +${P.rewardSickle} Sickle</div>
                            </div>
                            <button type="button" class="brass-btn ${Q?"gold-cta":""} nb-mini-cta" data-nb-crate="${p($.id)}|${p(P.id)}" ${Q?"":"disabled"}>Đóng giúp</button>
                          </div>
                        `}).join(""),R=N&&G&&!U?`
                          <div class="nb-coop-section sos">
                            <div class="nb-sos-row">
                              <div class="nb-sos-info">
                                <div class="nb-sos-title">${G.icon} ${p(G.nameVi)} · <strong>Màn ${N.stage}</strong></div>
                              </div>
                              <button type="button" class="brass-btn gold-cta nb-mini-cta" data-nb-rescue="${p($.id)}" ${F.ok?"":"disabled"}>Cứu hộ</button>
                            </div>
                          </div>
                        `:"";return`
                      <article class="nb-friend-card ${e.focusedNeighborId===$.id?"focused":""}" data-neighbor-card="${p($.id)}">
                        <div class="nb-card-head">
                          ${ct($.avatarUrl,De($.avatarEmoji,$.name),"nb-avatar-circle")}
                          <div class="nb-head-info">
                            <div class="nb-name-row">
                              <strong class="nb-friend-name hs-raw">${p($.name)}</strong>
                              <span class="nb-badge-pill">Lv.${$.level}</span>
                              <span class="nb-badge-pill house">${St[$.house]??p(String($.house??"Hogwarts"))}</span>
                            </div>
                          </div>
                          <button type="button" class="brass-btn nb-mini-cta" data-nb-visit="${p($.id)}">Bay tới</button>
                        </div>
                        ${x?`<div class="nb-coop-section"><div class="nb-crate-list">${x}</div></div>`:""}
                        ${R}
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
                Giúp vườn: ${S}/${Pe} · ${B} vườn chờ (−15p)
              </div>
            </div>
            <div class="floo-hearth-actions">
              <button id="btnFlooRefreshDir" type="button" class="brass-btn nb-mini-cta" aria-label="Làm mới" ${e.flooLoading?"disabled":""}>
                ${e.flooLoading?"…":"Làm mới"}
              </button>
              <button id="btnFlooQuickJump" type="button" class="brass-btn gold-cta" ${I.length===0?"disabled":""}>
                Bay Floo
              </button>
            </div>
          </div>
          ${v}
        </section>
        ${_}
        ${q}
      `}else{const I=Math.min(100,Math.round(e.sim.state.level/ot*100));m=`
        <section class="floo-hearth-hero is-locked">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng · Mở Cấp ${ot}</h3>
              <div class="floo-hearth-sub">
                Cấp ${e.sim.state.level}/${ot} · Tự kết nối vườn thành viên HPVN
              </div>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${I}%"></div>
              </div>
            </div>
          </div>
        </section>
      `}const M=`
      <section class="honor-gardens-section">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Vườn mẫu</h3>
          <span class="honor-daily-pill">
            ${n.dailyHonorTourClaimed?"✓ Đã nhận hôm nay":"+8 Sickle · +15 XP/ngày"}
          </span>
        </div>
        <div class="honor-gardens-grid">
          ${Hn.map(I=>{const B=g?.id===I.id;return`
              <article class="honor-garden-card ${B?"visiting":""}">
                <div class="honor-garden-top">
                  <span class="honor-garden-emoji" aria-hidden="true">${p(De(I.avatarEmoji,I.ownerName))}</span>
                  <div class="honor-garden-meta">
                    <strong class="honor-garden-title">${p(I.titleVi)}</strong>
                    <span class="honor-garden-owner"><span class="hs-raw">${p(I.ownerName)}</span> · Lv.${I.level} · ${St[I.house]}</span>
                  </div>
                </div>
                <div class="honor-garden-foot">
                  <span class="nb-badge-pill">${p(ea[I.weather]??I.weather)} · ${p(ea[I.atmosphere]??I.atmosphere)}</span>
                  ${B?'<button type="button" id="btnNbExitCurrentVisit" class="brass-btn visitor-home-cta nb-mini-cta">Về vườn</button>':`<button type="button" class="brass-btn gold-cta nb-mini-cta" data-honor-tour="${p(I.id)}">Tham quan</button>`}
                </div>
              </article>
            `}).join("")}
        </div>
      </section>
    `;E=`
      ${d.join("")}
      ${h}
      ${f?`${m}${M}`:`${M}${m}`}
    `}else if(e.activeNeighborTab==="postcard"){const d=ms(e),h=ja(d),m=n.postcardTheme||"classic_burrow",M=Object.keys(zs).map(I=>{const B=zs[I],V=I===m;return`<button type="button" data-postcard-theme="${I}" data-active="${V}" aria-pressed="${V}" class="brass-btn ${V?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">${B.badgeVi} · ${p(B.labelVi)}</button>`}).join("");E=`
      <section class="nb-panel-card highlight floo-postcard-wrap">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Bưu thiếp</h3>
          <span class="honor-daily-pill">
            ${n.dailyFlooShareClaimed?"✓ Đã nhận hôm nay":"+10 Sickle · +1 🍀"}
          </span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;" role="group" aria-label="Chủ đề khung bưu thiếp">
          ${M}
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
    `}else if(e.activeNeighborTab==="chest"){const d=n.playerOwlHelpRequests.length>0?n.playerOwlHelpRequests.map(h=>{const m=le(h.itemId);return`
                <div class="nb-crate-item ${h.fulfilledAt?"done":""}">
                  <img src="${m.iconSrc}" alt="${p(m.name)}" class="nb-crate-icon" />
                  <div class="nb-crate-info">
                    <div class="nb-crate-title">${h.qty} ${p(m.name)}</div>
                    <div class="nb-crate-rew">${h.fulfilledAt?`✓ ${p(h.helperEmoji??"🦉")} <span class="hs-raw">${p(h.helperName??"Bạn HPVN")}</span>`:"Đang chờ bạn giúp"}</div>
                  </div>
                </div>
              `}).join(""):'<div class="floo-muted-note">Chưa có đơn nhờ giúp.</div>';E=`
      <div class="nb-chest-grid">
        <section class="nb-panel-card highlight">
          <h3 class="nb-section-title">Rương Tình Bạn (${n.friendshipTokens}/${lt})</h3>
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
            <span class="floo-chest-count">Đã mở: ${n.chestsOpened}</span>
            <button id="btnNbOpenFriendshipChest" type="button" class="brass-btn gold-cta" ${L?"":"disabled"}>
              Mở rương (🍀 ${lt})
            </button>
          </div>
        </section>

        <section class="nb-panel-card">
          ${(()=>{const h=e.sim.ensureCoopSupplyCrate(),m=e.sim.getNeighborhoodCoopSummary(),M=Math.min(100,Math.round(m.totalPoints/500*100)),B=["ottery_wheat","honey_carrot","garden_pumpkin","burrow_apple","cinnamon_apple_pie","farm_egg_wool"].map(v=>{const _=e.sim.getFarmItemCount(v),C=(e.sim.state.sandboxMode||_>=2)&&(e.sim.state.sandboxMode||h.playerContributedToday<Us),q=le(v);return`<button type="button" data-coop-contrib="${v}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">Góp 2 ${p(q.name)} (${e.sim.state.sandboxMode?"∞":_})</button>`}).join(""),V=Bi.map(v=>{const _=h.claimedMilestones.includes(v.step),C=!_&&(e.sim.state.sandboxMode||m.totalPoints>=v.target);return`<button type="button" data-coop-milestone="${v.step}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">${_?`✓ Mốc ${v.step}`:`🎁 Mốc ${v.step} (${v.target}đ)`}</button>`}).join(""),z=m.syncedContributors.length>0?`<div class="hs-coop-roster">
                    <span class="hs-coop-roster-label">${m.isServerAuthoritative?`✨ Quỹ Liên Minh HPVN (+${m.syncedFriendPoints}đ):`:`🔥 Bạn Floo tuần này (+${m.syncedFriendPoints}đ):`}</span>
                    ${m.syncedContributors.slice(0,6).map(v=>`<span class="hs-coop-chip">${p(De(v.avatarEmoji||"🦉",v.displayName))} <span class="hs-raw">${p(v.displayName)}</span> +${v.points}đ</span>`).join("")}
                  </div>`:'<div class="hs-coop-roster is-empty">Ghé thăm vườn bạn qua Cổng Floo để cộng dồn điểm Kiện Hàng tuần này cùng xóm!</div>';return`
              <h3 class="nb-section-title">Kiện Hàng Tương Trợ Chung (${m.totalPoints}/500)</h3>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${M}%"></div>
              </div>
              <div style="font-size:12px;color:var(--ink-soft);margin:4px 0 6px;">
                Đã góp hôm nay: ${h.playerContributedToday}/${Us} lượt · Vườn nhà ${m.localPoints}đ${m.syncedFriendPoints>0?` + Bạn Floo ${m.syncedFriendPoints}đ`:""}
              </div>
              ${z}
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${V}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">${B}</div>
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
                `:`<div class="floo-muted-note">Cứu hộ: ${D}/${yt} · Nhận cứu: ${l}/${yt}</div>`}
          </div>
          <div>
            <div class="floo-sub-heading">Đơn Cú nhờ bạn (${y}/${ns})</div>
            <div class="nb-crate-list">${d}</div>
          </div>
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">Lời nhắn thăm vườn</h3>
          <div class="nb-preset-notes">
            ${qn.map(h=>{const m=h.id===n.selectedPresetNoteId;return`
                <button type="button" data-nb-note="${h.id}" data-active="${m}" aria-pressed="${m}" class="brass-btn nb-note-btn">
                  ${h.emoji} ${p(h.shortVi)}
                </button>
              `}).join("")}
          </div>
        </section>
      </div>
    `}else E=`<div class="nb-log-list">${n.activityLog.length>0?n.activityLog.map(h=>{const m=new Date(h.timestamp),M=String(m.getHours()).padStart(2,"0"),I=String(m.getMinutes()).padStart(2,"0");return`
                <div class="nb-log-row">
                  <span class="nb-log-icon" aria-hidden="true">${p(h.icon)}</span>
                  <span class="nb-log-msg">${p(h.textVi)}</span>
                  <span class="nb-log-time">${M}:${I}</span>
                </div>
              `}).join(""):'<div class="nb-panel-card">Chưa có lưu bút.</div>'}</div>`;t.innerHTML=`
    ${T}
    ${E}
  `,t.dataset.activeNbTab=e.activeNeighborTab,Xe(t,s,!!(i&&i!==e.activeNeighborTab)),Ea(t);const u=t.querySelector("#flooPostcardCanvas");if(u){const d=ms(e);aa().then(()=>na(e.gameCanvas,d,u))}if(t.querySelectorAll("[data-nbtab]").forEach(d=>{d.addEventListener("click",()=>{e.activeNeighborTab=d.dataset.nbtab,be(e)})}),t.querySelector("#btnFlooOpenPostcardTab")?.addEventListener("click",()=>{e.activeNeighborTab="postcard",be(e)}),t.querySelector("#btnFlooQuickInvite")?.addEventListener("click",()=>{bs(e),be(e)}),t.querySelector("#btnPostcardShareFloo")?.addEventListener("click",()=>{bs(e),be(e)}),t.querySelectorAll("[data-postcard-theme]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.postcardTheme;e.sim.setPostcardFrameTheme(h),be(e)})}),t.querySelector("#btnNbClaimVisitorGift")?.addEventListener("click",()=>{const d=e.sim.claimHomeVisitorMysteryGift();d.ok||e.showToast(d.msg,"🎁"),e.refreshAll(),be(e)}),e.activeNeighborTab==="chest"){const d=e.sim.ensureCoopSupplyCrate().weekKey,h=Number(t.dataset.coopSyncedAt??0);Date.now()-h>3e4&&(t.dataset.coopSyncedAt=String(Date.now()),Ge.authoritativeClient.fetchCoopCrate({weekKey:d}).then(m=>{if(m.status!=="ok")return;js({weekKey:m.weekKey,totalPoints:m.totalPoints,contributors:m.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&be(e)}))}t.querySelectorAll("[data-coop-contrib]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.coopContrib,m=e.sim.contributeToCoopSupplyCrate(h,2);if(e.showToast(m.msg,m.ok?"📦":"🧺"),m.ok&&m.addedPoints>0){const M=e.sim.ensureCoopSupplyCrate().weekKey,I=`coop_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ge.authoritativeClient.contributeCoopCrate({weekKey:M,itemId:h,qty:2,points:m.addedPoints,requestId:I}).then(B=>{if(B.status!=="ok")return;js({weekKey:B.weekKey,totalPoints:B.totalPoints,contributors:B.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&be(e)})}e.refreshAll(),be(e)})}),t.querySelectorAll("[data-coop-milestone]").forEach(d=>{d.addEventListener("click",()=>{const h=Number(d.dataset.coopMilestone),m=e.sim.claimCoopCrateMilestone(h);e.showToast(m.msg,m.ok?"🎁":"📦"),e.refreshAll(),be(e)})}),t.querySelector("#frmFlooIdentityName")?.addEventListener("submit",d=>{d.preventDefault();const m=(t.querySelector("#inpFlooDisplayName")?.value??"").trim().slice(0,32);m&&(n.playerDisplayName=m,e.sim.saveToStorage(),Nt(e,!0),e.showToast(`🔥 Đã cập nhật biệt danh Cổng Floo: "${m}"!`,"🔥"),be(e))}),t.querySelector("#btnFlooRefreshDir")?.addEventListener("click",()=>{Nt(e,!0)}),t.querySelector("#btnFlooQuickJump")?.addEventListener("click",()=>{const d=qt(e.flooDirectoryRows,Date.now());d.length>0&&dt(e,d[0].uid,d)}),t.querySelectorAll("[data-floo-portal]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.flooPortal;if(!h)return;const m=qt(e.flooDirectoryRows,Date.now());dt(e,h,m)})}),t.querySelectorAll("[data-honor-tour]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.honorTour;h&&ks(e,h)})});const O=()=>{const d=e.sim.openFriendshipChest();d.ok||e.showToast(d.msg,"🍀"),e.refreshAll(),be(e)};t.querySelector("#btnNbQuickOpenChest")?.addEventListener("click",O),t.querySelector("#btnNbOpenFriendshipChest")?.addEventListener("click",O);const A=e.root.querySelector("#btnNbOpenFriendsLeaderboard");A&&(A.onclick=()=>{e.sim.audio.playClick(),e.openLeaderboardDialog(void 0,"overall")}),t.querySelectorAll("#btnNbClaimMySos").forEach(d=>{d.addEventListener("click",()=>{const h=e.sim.claimPlayerMinigameSosRescue();h.ok||e.showToast(h.msg,"⚠️"),e.refreshAll(),be(e)})}),t.querySelector("#btnNbClaimAllLanterns")?.addEventListener("click",()=>{const d=[...e.sim.ensureNeighborSocial().homeLanternMarks];for(const h of d)e.sim.claimHomeLanternMark(h.id);e.refreshAll(),be(e)}),t.querySelectorAll("[data-nb-visit]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbVisit;h&&Po(e,h)})}),t.querySelector("#btnNbExitCurrentVisit")?.addEventListener("click",()=>{e.root.querySelector("#neighborDialog")?.close(),us(e)}),t.querySelectorAll("[data-nb-crate]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbCrate??"",[m,M]=h.split("|");if(!m||!M)return;const I=e.sim.fulfillNeighborOwlCrate(m,M);I.ok||e.showToast(I.msg,"🧺"),e.refreshAll(),be(e)})}),t.querySelectorAll("[data-nb-rescue]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbRescue;if(!h)return;const m=e.sim.canRescueNeighborMinigame(h);if(!m.ok||!m.neighbor||!m.sos){e.showToast(m.reason??"Không thể giải cứu màn này lúc này!","🦉");return}qo(e,{neighborId:m.neighbor.id,neighborName:m.neighbor.name,neighborEmoji:m.neighbor.avatarEmoji,kind:m.sos.kind,stage:m.sos.stage})})}),t.querySelectorAll("[data-nb-note]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.nbNote;h&&(e.sim.setNeighborPresetNote(h),e.showToast("Đã cập nhật lời chúc treo Đèn Lồng Cú Đưa Thư!","🏮"),be(e))})})}function Et(e){const t=e.sim.getTutorialWorldTarget();if(!t)return;e.cam.zoom<.85&&(e.cam.zoom=.98);const s=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory?-.35:e.tutorialMinimized?0:.95;Te(e.cam,t.gx+t.bw*.5+s,t.gy+t.bh*.5+s),e.onCameraJump?.()}function Io(e){const t=e.sim.getCurrentTutorialStep();if(!t)return{el:null,label:""};if(t.id==="harvest_wheat")return!e.sim.getTutorialWorldTarget()?{el:e.root.querySelector("#btnOpenSeedSilo"),label:"👇 Đặt ruộng"}:{el:null,label:""};if(t.id==="sow_and_merge_plot")return e.activeSeedCropId?{el:null,label:""}:e.seedTrayOpen?{el:e.root.querySelector('[data-seed-brush="english_rose"]:not([disabled])')??e.root.querySelector("[data-seed-brush]:not([disabled])"),label:"🌸 Chọn Hoa"}:{el:e.root.querySelector("#btnOpenSeedSilo"),label:"🌱 Kho Hạt"};if(t.id==="pasture_harvest_and_stock"){const i=Date.now();return e.sim.state.buildings.some(n=>Y(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3?{el:null,label:""}:e.activePastureAnimalId?{el:null,label:""}:e.pastureTrayOpen?{el:e.root.querySelector('[data-pasture-brush="ottery_sheep"]:not([disabled])')??e.root.querySelector('[data-pasture-brush="burrow_hen"]:not([disabled])'),label:"🐾 Chọn thú"}:{el:e.root.querySelector("#btnOpenPastureTray"),label:"🐾 Chăn Thả"}}if(t.id==="seed_quiz_or_buy")return e.seedTrayOpen?{el:e.root.querySelector("#btnSeedTrayOpenQuiz"),label:"🪄 Nhận 0 Sickle"}:{el:e.root.querySelector("#btnTutorialPrimaryCta"),label:"🪄 Thần Chú"};if(t.id==="earn_magic_star")return{el:e.root.querySelector("#btnCornerPlayPuzzle"),label:"🍓 Chơi!"};if(t.id==="build_and_owl_order"){if(e.selectedCatalogItem)return{el:null,label:""};if(e.buildSheetOpen||e.activeCategory){const i=e.root.querySelector('[data-item-id="burrow_house_canon"]')??e.root.querySelector('[data-item-id="molly_apple_bakery"]');if(i)return{el:i,label:"✨ Chọn dựng!"}}return e.sim.getReadyOwlOrdersCount()>0?{el:e.root.querySelector("#btnOpenQuests"),label:"🦉 Giao Đơn!"}:{el:e.root.querySelector("#btnToggleBuildDock"),label:"🔨 Xây Dựng"}}return{el:null,label:""}}function ta(e){const t=e.root.querySelector("#tutorialHudSpotlight"),i=e.root.querySelector("#tutorialHudSpotlightLabel");if(e.root.querySelectorAll('[data-tutorial-anchor="true"]').forEach(c=>c.removeAttribute("data-tutorial-anchor")),!t)return;const s=!!document.querySelector("dialog[open]");if(e.photoModeActive||s||!e.sim.isTutorialActive()){t.classList.add("hidden");return}const{el:n,label:a}=Io(e);if(!n||n.id==="btnTutorialPrimaryCta"){t.classList.add("hidden");return}const g=n.getBoundingClientRect();if(g.width<8||g.height<8){t.classList.add("hidden");return}const o=!!n.closest("#seedBrushTray, #pastureBrushTray, #visitorDockBar");o||n.setAttribute("data-tutorial-anchor","true"),t.classList.toggle("use-css-anchor",!o);const r=6;t.style.setProperty("--spot-left",`${Math.round(g.left-r)}px`),t.style.setProperty("--spot-top",`${Math.round(g.top-r)}px`),t.style.setProperty("--spot-w",`${Math.round(g.width+r*2)}px`),t.style.setProperty("--spot-h",`${Math.round(g.height+r*2)}px`),t.classList.toggle("pill-below",g.top<110),i&&(i.textContent=a||"👇 Bấm"),t.classList.remove("hidden")}function Ba(){return typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover")&&typeof HTMLElement.prototype.showPopover=="function"}function Do(e,t){if(Ba())try{t.matches(":popover-open")&&t.hidePopover()}catch{}t.classList.remove("is-legacy-open")}function Ro(e,t){if(Ba())try{t.matches(":popover-open")||t.showPopover();return}catch{}t.classList.add("is-legacy-open")}function Ot(e){const t=e.root.querySelector("#tutorialCoachCard");if(!t)return;const i=!!document.querySelector("dialog[open]"),s=e.manageMenuOpen||e.weatherPopoverOpen,n=e.sim.getCurrentTutorialStep();if(e.photoModeActive||i||s||!n){Do(e,t),ta(e);return}e.sim.state.tutorial&&typeof e.sim.state.tutorial.minimized=="boolean"&&(e.tutorialMinimized=e.sim.state.tutorial.minimized);const a=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory||!!e.selectedCatalogItem;t.classList.toggle("docked-top",a),t.classList.toggle("is-minimized",e.tutorialMinimized);const g=e.sim.getReadyOwlOrdersCount(),o=`${n.index}:${n.id}:${e.tutorialMinimized?1:0}:${a?1:0}:${g}`;if(e.lastRenderedTutorialSig!==o){e.lastRenderedTutorialSig=o;const c=qs.map(b=>`<span class="tutorial-step-dot ${b.index<n.index?"done":b.index===n.index?"current":"upcoming"}" aria-hidden="true"></span>`).join("");if(e.tutorialMinimized)t.innerHTML=`
          <div class="tutorial-mini-bar">
            <img src="/game/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-mini-avatar" />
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
        `;else{const b=n.id==="earn_magic_star"?'<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">5 Môn</button>':n.id==="build_and_owl_order"?`<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">${g>0?"Xây":"Đơn Cú"}</button>`:"",S=n.id==="build_and_owl_order"?g>0?"Giao đơn":"Xây dựng":n.ctaLabel;t.innerHTML=`
          <div class="tutorial-portrait-col">
            <img src="/game/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-molly-img" />
            <div
              class="tutorial-step-dots"
              role="progressbar"
              aria-valuemin="1"
              aria-valuemax="${qs.length}"
              aria-valuenow="${n.index+1}"
              aria-label="Tiến độ hướng dẫn Hang Sóc"
            >
              ${c}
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
        `}t.querySelector("#btnTutorialExpand")?.addEventListener("click",()=>{e.tutorialMinimized=!1,e.sim.ensureTutorialState().minimized=!1,e.sim.saveToStorage(),Ot(e)}),t.querySelector("#btnTutorialMinimize")?.addEventListener("click",()=>{e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),Ot(e)}),t.querySelector("#btnTutorialSkip")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialSkipMini")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialPrimaryCta")?.addEventListener("click",()=>{No(e,n.id)}),t.querySelector("#btnTutorialSecondaryCta")?.addEventListener("click",()=>{n.id==="earn_magic_star"?e.openPuzzleArcadeDialog():n.id==="build_and_owl_order"&&(g>0?(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()):(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()))})}Ro(e,t);const r=`${n.index}:${n.id}`;e.lastFocusedTutorialStepKey!==r&&(e.lastFocusedTutorialStepKey=r,requestAnimationFrame(()=>{t.querySelector("[data-tutorial-focus]")?.focus({preventScroll:!0})})),ta(e)}function No(e,t){if(t==="harvest_wheat"){const i=e.sim.getTutorialWorldTarget();if(i)e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Et(e),e.sim.onBuildingTactile?.(i.uid),Ot(e),e.showToast("Chạm vào ô Lúa Mì chín vàng để gặt!","🌾");else{const s=Y("farmland_plot");s&&(e.selectedCatalogItem=s,e.refreshAll())}return}if(t==="sow_and_merge_plot"){Et(e),e.seedFilterMode="flowers",e.openSeedTray("english_rose");return}if(t==="pasture_harvest_and_stock"){const i=Date.now();if(e.sim.state.buildings.some(n=>Y(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3){const n=e.sim.getTutorialWorldTarget();e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Et(e),n&&e.sim.onBuildingTactile?.(n.uid),Ot(e),e.showToast("Chạm vào ô Đồng Cỏ có trứng để thu hoạch!","🥚")}else Et(e),e.openPastureTray("ottery_sheep");return}if(t==="seed_quiz_or_buy"){e.openSeedQuizDialog("meadow_daisy",null);return}if(t==="earn_magic_star"){e.openMatch3Dialog();return}t==="build_and_owl_order"&&(e.sim.getReadyOwlOrdersCount()>0?(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()):(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()))}export{$s as $,zi as A,Tt as B,Ye as C,Ni as D,Oi as E,ya as F,Jo as G,el as H,va as I,Fi as J,tl as K,Xo as L,Ne as M,sl as N,fa as O,oo as P,rt as Q,nl as R,lo as S,ft as T,il as U,ro as V,ol as W,Sa as X,ht as Y,Wi as Z,Ki as _,ji as a,Qi as a0,rs as a1,Xi as a2,al as a3,te as a4,pl as a5,Co as a6,La as a7,He as a8,we as a9,Mo as aa,Zt as ab,ll as ac,se as ad,Me as ae,gl as af,_o as ag,ml as ah,be as ai,Et as aj,Io as ak,ta as al,Do as am,Ro as an,Ot as ao,No as ap,Ea as aq,ct as ar,Yo as b,oe as c,qi as d,p as e,Ho as f,cl as g,Ui as h,dl as i,ds as j,qo as k,Wo as l,Po as m,ks as n,dt as o,Ko as p,rl as q,Nt as r,Qo as s,Bo as t,so as u,us as v,Ri as w,Zo as x,Vt as y,cs as z};
